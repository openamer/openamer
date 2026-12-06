//! Tiny CLI for the recall crate: `openamer-recall --selftest`.
//!
//! Builds an in-memory index and checks that ranking picks the lexically
//! overlapping row, plus that the tokenizer matches the documented examples.

use std::collections::HashSet;

fn main() {
    let args: Vec<String> = std::env::args().collect();
    if args.iter().any(|a| a == "--selftest") {
        std::process::exit(selftest());
    }
    eprintln!("usage: openamer-recall --selftest");
    std::process::exit(2);
}

fn tok(text: &str) -> HashSet<String> {
    // Mirror the lib's tokenizer through the public C ABI to test the real path.
    let mut buf = vec![0u8; 4096];
    let n = unsafe {
        openamer_recall::oa_recall_tokens(
            text.as_ptr(),
            text.len(),
            buf.as_mut_ptr(),
            buf.len(),
        )
    };
    buf.truncate(n);
    String::from_utf8_lossy(&buf)
        .lines()
        .map(|s| s.to_string())
        .collect()
}

fn selftest() -> i32 {
    let mut fails = 0;

    // Tokenizer: "fehler"->"error", "behoben"->"fixed"; stop words dropped.
    let t = tok("Der Fehler ist behoben und funktioniert");
    for want in ["error", "fixed", "funktioniert"] {
        if !t.contains(want) {
            eprintln!("FAIL tokenizer missing {want:?} in {t:?}");
            fails += 1;
        }
    }
    for unwanted in ["der", "ist", "und"] {
        if t.contains(unwanted) {
            eprintln!("FAIL tokenizer kept stop word {unwanted:?}");
            fails += 1;
        }
    }
    // <4 chars are dropped.
    if t.contains("tor") {
        eprintln!("FAIL tokenizer kept short word");
        fails += 1;
    }

    // Rank: two rows, dim 2. Row 0 aligns with the query vector and shares a
    // word; row 1 is orthogonal and unrelated.
    let emb: [f64; 4] = [1.0, 0.0, 0.0, 1.0];
    // meta: text_off, text_len, ts_off, ts_len, kind_len  (16 bytes each)
    let texts = ["deployment rollback fixed", "cooking pasta recipe"];
    let mut blob = Vec::new();
    let mut meta = Vec::new();
    for (i, tx) in texts.iter().enumerate() {
        let off = blob.len() as u32;
        blob.extend_from_slice(tx.as_bytes());
        let ts_off = blob.len() as u32;
        blob.extend_from_slice(b"2026-11-30T00:00");
        meta.extend_from_slice(&off.to_le_bytes());
        meta.extend_from_slice(&(tx.len() as u32).to_le_bytes());
        meta.extend_from_slice(&ts_off.to_le_bytes());
        meta.extend_from_slice(&16u16.to_le_bytes());
        meta.extend_from_slice(&(if i == 0 { 4u16 } else { 5u16 }).to_le_bytes());
    }
    let q = [1.0f64, 0.0];
    let mut idx = [0i64; 5];
    let mut score = [0f64; 5];
    let mut sim = [0f64; 5];
    let mut ov = [0i64; 5];
    let hits = unsafe {
        openamer_recall::oa_recall_rank(
            emb.as_ptr(), 2, 2,
            meta.as_ptr(), meta.len(),
            blob.as_ptr(), blob.len(),
            q.as_ptr(),
            b"deployment rollback".as_ptr(), 19,
            5,
            idx.as_mut_ptr(), score.as_mut_ptr(), sim.as_mut_ptr(), ov.as_mut_ptr(),
        )
    };
    if hits != 1 || idx[0] != 0 || ov[0] != 2 {
        eprintln!("FAIL rank hits={hits} idx0={} overlap0={}", idx[0], ov[0]);
        fails += 1;
    }

    if fails == 0 {
        println!("openamer-recall selftest: OK");
        0
    } else {
        eprintln!("openamer-recall selftest: {fails} failure(s)");
        1
    }
}
