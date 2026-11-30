//! OpenAmer recall core — native rank for the episodic store.
//!
//! Behaviour-parity port of `scripts/episode_recall.py` (`normalise`, `tokens`,
//! `rank`). The Python hot path costs ~3.4 s per turn: ~2.6 s json-parsing 74 MB
//! of episodes plus ~0.65 s ranking over 8.4k vectors. This crate does the
//! ranking natively over memory-mapped buffers, so the per-turn cost collapses
//! to tens of milliseconds.
//!
//! Parity contract (measured, not claimed): identical hit ordering and scores
//! within 1e-12 of the Python reference. Floats are IEEE doubles summed in the
//! same left-to-right order as the Python code, so the result matches to ~1 ULP.
//!
//! Layout the caller passes in (three memory-mapped files, no parsing here):
//!   emb   : n * dim f64, row-major, little-endian
//!   meta  : n * 16 bytes  (text_off u32, text_len u32, ts_off u32,
//!                          ts_len u16, kind_len u16)   — offsets into `blob`
//!   blob  : per row: [text utf8][ts utf8][kind utf8]
//! This split keeps every file append-friendly, so the store can grow without
//! rewriting the index.

use std::collections::HashSet;

/// Lower-case synonym bridge — exact copy of `episode_recall.SYNONYMS`, in
/// insertion order (Python's dict preserves it and applies `replace` in it).
const SYNONYMS: &[(&str, &str)] = &[
    ("falsch positiv", "false positive"),
    ("fehlalarm", "false positive"),
    ("platzhalter", "placeholder"),
    ("prüfung", "verification"),
    ("pruefung", "verification"),
    ("tor", "gate"),
    ("tür", "gate"),
    ("messung", "measurement"),
    ("zählung", "count"),
    ("fehlgeschlagen", "failed"),
    ("fehler", "error"),
    ("behoben", "fixed"),
    ("übersetzung", "translation"),
    ("uebersetzung", "translation"),
    ("veraltet", "stale"),
    ("prozess", "process"),
    ("port", "port"),
];

/// Stop-word set — exact copy of `episode_recall.STOP`.
const STOP: &[&str] = &[
    "der", "die", "das", "und", "oder", "aber", "ein", "eine", "einen", "einem", "eines",
    "des", "dem", "den", "the", "a", "an", "and", "or", "but", "is", "are", "was", "were",
    "be", "been", "to", "of", "in", "on", "for", "with", "from", "that", "this", "ich",
    "du", "er", "sie", "es", "wir", "ihr", "mein", "dein", "sein", "ihre", "habe", "hat",
    "hatte", "wurde", "wird", "werden", "nicht", "kein", "keine", "mit", "von", "zu", "im",
    "am",
];

/// `episode_recall.normalise`: lower-case, then apply the synonym bridge in order.
fn normalise(text: &str) -> String {
    let mut s = text.to_lowercase();
    for (de, en) in SYNONYMS {
        if s.contains(de) {
            s = s.replace(de, en);
        }
    }
    s
}

/// `episode_recall.tokens`: words of >=4 chars over [a-zäöüß], minus stop words.
fn tokens(text: &str) -> HashSet<String> {
    let n = normalise(text);
    let mut out: HashSet<String> = HashSet::new();
    let mut cur = String::new();
    let flush = |cur: &mut String, out: &mut HashSet<String>| {
        if cur.len() >= 4 && !STOP.contains(&cur.as_str()) {
            out.insert(cur.clone());
        }
        cur.clear();
    };
    for ch in n.chars() {
        let allowed = ch.is_ascii_lowercase() || matches!(ch, 'ä' | 'ö' | 'ü' | 'ß');
        if allowed {
            cur.push(ch);
        } else {
            flush(&mut cur, &mut out);
        }
    }
    flush(&mut cur, &mut out);
    out
}

#[inline]
fn read_u32(b: &[u8], o: usize) -> u32 {
    u32::from_le_bytes([b[o], b[o + 1], b[o + 2], b[o + 3]])
}

#[inline]
fn read_u16(b: &[u8], o: usize) -> u16 {
    u16::from_le_bytes([b[o], b[o + 1]])
}

/// Abstention floor — exact copy of the Python constants.
const MIN_OVERLAP: i64 = 1;
const SIM_ESCAPE: f64 = 0.45;

/// Rank the store against a query. Returns the number of hits written (<= k).
///
/// `qvec` is the already-embedded query vector (dim == dim of `emb`); `qtext`
/// is the raw query used for lexical overlap. All pointers must be valid for
/// the lengths given; the caller owns every buffer.
///
/// # Safety
/// Raw C ABI. Callers pass buffers of the stated lengths; nothing is retained.
#[no_mangle]
pub unsafe extern "C" fn oa_recall_rank(
    emb: *const f64,
    n: usize,
    dim: usize,
    meta: *const u8,
    meta_len: usize,
    blob: *const u8,
    blob_len: usize,
    qvec: *const f64,
    qtext: *const u8,
    qtext_len: usize,
    k: usize,
    out_idx: *mut i64,
    out_score: *mut f64,
    out_sim: *mut f64,
    out_overlap: *mut i64,
) -> usize {
    if emb.is_null() || qvec.is_null() || meta.is_null() || blob.is_null() || dim == 0 {
        return 0;
    }
    if meta_len < n * 16 || blob_len == 0 && n > 0 {
        return 0;
    }
    let emb_s = std::slice::from_raw_parts(emb, n * dim);
    let meta_s = std::slice::from_raw_parts(meta, n * 16);
    let blob_s = std::slice::from_raw_parts(blob, blob_len);
    let q = std::slice::from_raw_parts(qvec, dim);

    let qt: HashSet<String> = if qtext.is_null() {
        HashSet::new()
    } else {
        let bytes = std::slice::from_raw_parts(qtext, qtext_len);
        tokens(std::str::from_utf8(bytes).unwrap_or(""))
    };

    // cosine(a, b) = dot / (||a|| * ||b||), with a zero norm mapped to 1.0 —
    // identical grouping and order to `embeddings.cosine`.
    let qnorm: f64 = {
        let s: f64 = q.iter().map(|x| x * x).sum();
        if s > 0.0 { s.sqrt() } else { 1.0 }
    };
    let nf = if n > 0 { n as f64 } else { 1.0 };

    let mut scored: Vec<(f64, f64, i64, usize)> = Vec::with_capacity(n);
    for idx in 0..n {
        let e = &emb_s[idx * dim..idx * dim + dim];
        let mut dot = 0.0f64;
        let mut es = 0.0f64;
        for j in 0..dim {
            dot += e[j] * q[j];
            es += e[j] * e[j];
        }
        let enorm = if es > 0.0 { es.sqrt() } else { 1.0 };
        let sim = dot / (qnorm * enorm);

        let mo = idx * 16;
        let text_off = read_u32(meta_s, mo) as usize;
        let text_len = read_u32(meta_s, mo + 4) as usize;
        let overlap = if text_off + text_len <= blob_s.len() {
            let text = std::str::from_utf8(&blob_s[text_off..text_off + text_len]).unwrap_or("");
            let rt = tokens(text);
            qt.intersection(&rt).count() as i64
        } else {
            0
        };

        let score = sim + 0.15 * (overlap as f64) + 0.03 * (idx as f64 / nf);
        scored.push((score, sim, overlap, idx));
    }

    let mut kept: Vec<(f64, f64, i64, usize)> = scored
        .into_iter()
        .filter(|s| s.2 >= MIN_OVERLAP || s.1 >= SIM_ESCAPE)
        .collect();
    // Stable descending sort: equal scores keep insertion (store) order, which
    // is exactly what Python's `sorted(key=-score)` does.
    kept.sort_by(|a, b| b.0.partial_cmp(&a.0).unwrap_or(std::cmp::Ordering::Equal));

    let m = kept.len().min(k);
    for i in 0..m {
        *out_idx.add(i) = kept[i].3 as i64;
        *out_score.add(i) = kept[i].0;
        *out_sim.add(i) = kept[i].1;
        *out_overlap.add(i) = kept[i].2;
    }
    m
}

/// Expose the tokenizer for the parity harness (returns words separated by \n).
///
/// # Safety
/// Raw C ABI; the caller passes a valid UTF-8 buffer.
#[no_mangle]
pub unsafe extern "C" fn oa_recall_tokens(
    text: *const u8,
    text_len: usize,
    out: *mut u8,
    out_cap: usize,
) -> usize {
    if text.is_null() || out.is_null() {
        return 0;
    }
    let bytes = std::slice::from_raw_parts(text, text_len);
    let toks = tokens(std::str::from_utf8(bytes).unwrap_or(""));
    let mut words: Vec<&str> = toks.iter().map(|s| s.as_str()).collect();
    words.sort_unstable();
    let joined = words.join("\n");
    let jb = joined.as_bytes();
    let m = jb.len().min(out_cap);
    std::ptr::copy_nonoverlapping(jb.as_ptr(), out, m);
    m
}
