//! openamer-embed — numpy-exact char-n-gram embedding core, in Rust.
//!
//! Isolated Rust port of `scripts/embeddings.py`. The Python original stays
//! untouched; this crate can be called from Python through a C ABI
//! (`ctypes`) so the embedding hot path runs natively.
//!
//! Algorithm (identical to the Python original):
//!   lowercase -> overlapping char n-grams (3..=6) -> per-gram deterministic
//!   vector (sha256 first-8-bytes seed -> numpy SeedSequence -> PCG64 ->
//!   384-dim standard-normal via the ziggurat) -> mean of gram vectors ->
//!   L2-normalise.
//!
//! The RNG reproduces `numpy.random.default_rng(seed).standard_normal(n)`
//! BIT-EXACTLY (verified in tests). The L2 norm uses pairwise summation; numpy
//! routes it through BLAS ddot, whose accumulation order is CPU/build specific,
//! so the normalised vector may differ by <=2 ULP. Behaviourally identical.
#![allow(dead_code)]
#![allow(clippy::unreadable_literal)]

mod zig_tables;
use zig_tables::{FI, KI, WI, ZIG_R, ZIG_R_INV};

use sha2::{Digest, Sha256};

pub const DIM: usize = 384;
pub const NMIN: usize = 3;
pub const NMAX: usize = 6;

/// A 384-dimensional embedding vector.
pub type Vector = [f64; DIM];

// --- numpy-exact RNG: SeedSequence + PCG64 + ziggurat ----------------------

const INIT_A: u32 = 0x43b0d7e5;
const MULT_A: u32 = 0x931e8875;
const INIT_B: u32 = 0x8b51f9dd;
const MULT_B: u32 = 0x58f38ded;
const MIX_MULT_L: u32 = 0xca01f9dd;
const MIX_MULT_R: u32 = 0x4973f715;
const XSHIFT: u32 = 16;

fn hashmix(mut value: u32, hc: &mut u32) -> u32 {
    value ^= *hc;
    *hc = hc.wrapping_mul(MULT_A);
    value = value.wrapping_mul(*hc);
    value ^ (value >> XSHIFT)
}

fn mix(x: u32, y: u32) -> u32 {
    let mut r = MIX_MULT_L.wrapping_mul(x).wrapping_sub(MIX_MULT_R.wrapping_mul(y));
    r ^= r >> XSHIFT;
    r
}

fn seed_entropy(seed: u64) -> Vec<u32> {
    let mut e = Vec::new();
    let mut s = seed;
    loop {
        e.push((s & 0xffff_ffff) as u32);
        s >>= 32;
        if s == 0 {
            break;
        }
    }
    e
}

fn generate_state(entropy: &[u32], n_words: usize) -> Vec<u64> {
    let mut pool = [0u32; 4];
    let mut hc = INIT_A;
    for i in 0..4 {
        let v = if i < entropy.len() { entropy[i] } else { 0 };
        pool[i] = hashmix(v, &mut hc);
    }
    for is in 0..4 {
        for id in 0..4 {
            if is != id {
                let hv = hashmix(pool[is], &mut hc);
                pool[id] = mix(pool[id], hv);
            }
        }
    }
    if entropy.len() > 4 {
        for is in 4..entropy.len() {
            for id in 0..4 {
                let hv = hashmix(entropy[is], &mut hc);
                pool[id] = mix(pool[id], hv);
            }
        }
    }
    let n = n_words * 2;
    hc = INIT_B;
    let mut words = Vec::with_capacity(n);
    for i in 0..n {
        let mut d = pool[i % 4];
        d ^= hc;
        hc = hc.wrapping_mul(MULT_B);
        d = d.wrapping_mul(hc);
        d ^= d >> XSHIFT;
        words.push(d);
    }
    (0..n_words)
        .map(|k| (words[2 * k] as u64) | ((words[2 * k + 1] as u64) << 32))
        .collect()
}

struct Pcg64 {
    state: u128,
    inc: u128,
}

impl Pcg64 {
    fn new(initstate: u128, initseq: u128) -> Self {
        let mut p = Pcg64 { state: 0, inc: (initseq << 1) | 1 };
        p.step();
        p.state = p.state.wrapping_add(initstate);
        p.step();
        p
    }
    fn step(&mut self) {
        const MULT: u128 = 0x2360_ed05_1fc6_5da4_4385_df64_9fcc_f645;
        self.state = self.state.wrapping_mul(MULT).wrapping_add(self.inc);
    }
    fn next64(&mut self) -> u64 {
        self.step();
        let hi = (self.state >> 64) as u64;
        let lo = self.state as u64;
        let x = hi ^ lo;
        let rot = hi >> 58;
        x.rotate_right(rot as u32)
    }
    fn next_double(&mut self) -> f64 {
        (self.next64() >> 11) as f64 * (1.0 / 9007199254740992.0)
    }
}

fn rng_for_seed(seed: u64) -> Pcg64 {
    let v = generate_state(&seed_entropy(seed), 4);
    Pcg64::new(
        ((v[0] as u128) << 64) | (v[1] as u128),
        ((v[2] as u128) << 64) | (v[3] as u128),
    )
}

/// Debug helper: raw `standard_normal` values for a seed (numpy-exact target).
pub fn rng_raw(seed: u64, n: usize) -> Vec<f64> {
    let mut g = rng_for_seed(seed);
    (0..n).map(|_| standard_normal(&mut g)).collect()
}

/// numpy pairwise summation (matches numpy's add.reduce for float64).
fn pairwise_sum(a: &[f64]) -> f64 {
    let n = a.len();
    if n < 8 {
        let mut res = 0.0;
        for i in 0..n {
            res += a[i];
        }
        return res;
    } else if n <= 128 {
        let mut r = [0.0f64; 8];
        r[..8].copy_from_slice(&a[..8]);
        for i in 8..n {
            r[i & 7] += a[i];
        }
        ((r[0] + r[1]) + (r[2] + r[3])) + ((r[4] + r[5]) + (r[6] + r[7]))
    } else {
        let mut n2 = n / 2;
        n2 -= n2 % 8;
        pairwise_sum(&a[..n2]) + pairwise_sum(&a[n2..])
    }
}

const SIGN: [f64; 2] = [1.0, -1.0];

/// numpy `random_standard_normal` (ziggurat, 64-bit path).
fn standard_normal(g: &mut Pcg64) -> f64 {
    loop {
        let mut r = g.next64();
        let idx = (r & 0xff) as usize;
        r >>= 8;
        let rabs = (r >> 1) & 0x000f_ffff_ffff_ffff;
        let x = (rabs as f64) * WI[idx] * SIGN[(r & 0x1) as usize];
        if rabs < KI[idx] {
            return x;
        }
        if idx == 0 {
            loop {
                let xx = -ZIG_R_INV * (-g.next_double()).ln_1p();
                let yy = -(-g.next_double()).ln_1p();
                if yy + yy > xx * xx {
                    return if (rabs >> 8) & 0x1 == 1 { -(ZIG_R + xx) } else { ZIG_R + xx };
                }
            }
        } else if ((FI[idx - 1] - FI[idx]) * g.next_double() + FI[idx]) < (-0.5 * x * x).exp() {
            return x;
        }
    }
}

// --- embedding --------------------------------------------------------------

/// Seed for a gram: first 8 bytes of sha256(gram), big-endian.
/// Mirrors Python `int(sha256(gram).hexdigest()[:16], 16)`.
fn seed_from_gram(gram: &str) -> u64 {
    let mut h = Sha256::new();
    h.update(gram.as_bytes());
    let d = h.finalize();
    u64::from_be_bytes([d[0], d[1], d[2], d[3], d[4], d[5], d[6], d[7]])
}

/// Deterministic unit vector for a single n-gram (sha256 seed -> numpy PCG64).
pub fn gram_vector(gram: &str, out: &mut Vector) {
    let mut g = rng_for_seed(seed_from_gram(gram));
    let mut sq = [0.0f64; DIM];
    for i in 0..DIM {
        let v = standard_normal(&mut g);
        out[i] = v;
        sq[i] = v * v;
    }
    let n = pairwise_sum(&sq).sqrt();
    if n > 0.0 {
        for slot in out.iter_mut() {
            *slot /= n;
        }
    }
}

/// Embed a text into `vec`: mean of its n-gram vectors, L2-normalised.
/// Empty / too-short text yields the zero vector.
pub fn embed(text: &str, vec: &mut Vector) {
    for v in vec.iter_mut() {
        *v = 0.0;
    }
    let t = text.to_lowercase();
    let chars: Vec<char> = t.chars().collect();
    let mut count: usize = 0;
    let mut gv = [0.0f64; DIM];
    for n in NMIN..=NMAX {
        if chars.len() < n {
            continue;
        }
        for i in 0..=(chars.len() - n) {
            let gram: String = chars[i..i + n].iter().collect();
            gram_vector(&gram, &mut gv);
            for j in 0..DIM {
                vec[j] += gv[j];
            }
            count += 1;
        }
    }
    if count == 0 {
        return;
    }
    let inv = 1.0 / count as f64;
    let mut sq = [0.0f64; DIM];
    for (j, v) in vec.iter_mut().enumerate() {
        *v *= inv;
        sq[j] = *v * *v;
    }
    let nrm = pairwise_sum(&sq).sqrt();
    if nrm > 0.0 {
        for v in vec.iter_mut() {
            *v /= nrm;
        }
    }
}

/// Convenience: embed a text and return the vector by value.
pub fn embed_new(text: &str) -> Vector {
    let mut v = [0.0f64; DIM];
    embed(text, &mut v);
    v
}

/// Cosine similarity of two vectors.
pub fn cosine(a: &Vector, b: &Vector) -> f64 {
    let mut dot = 0.0;
    let mut na = 0.0;
    let mut nb = 0.0;
    for i in 0..DIM {
        dot += a[i] * b[i];
        na += a[i] * a[i];
        nb += b[i] * b[i];
    }
    dot / (na.sqrt() * nb.sqrt())
}

/// L2 norm of a vector.
pub fn norm(v: &Vector) -> f64 {
    v.iter().map(|x| x * x).sum::<f64>().sqrt()
}

/// Deterministic pseudo-random text, for benchmarking.
pub fn rand_text(len: usize, seed: u64) -> String {
    let mut g = rng_for_seed(seed);
    let alpha: Vec<char> = "abcdefghijklmnopqrstuvwxyz ".chars().collect();
    (0..len)
        .map(|_| alpha[(g.next64() % alpha.len() as u64) as usize])
        .collect()
}

// --- C ABI (for Python ctypes) ---------------------------------------------

fn write_out(out: *mut f64, v: &Vector) -> i32 {
    if out.is_null() {
        return -1;
    }
    unsafe {
        std::ptr::copy_nonoverlapping(v.as_ptr(), out, DIM);
    }
    0
}

/// Embed `text` (UTF-8) into `out` (384 f64). Returns 0 on success.
#[no_mangle]
pub extern "C" fn oa_embed(text: *const u8, tlen: usize, out: *mut f64, dim: usize) -> i32 {
    if dim != DIM || (text.is_null() && tlen != 0) {
        return -2;
    }
    let bytes = if tlen == 0 { &[][..] } else { unsafe { std::slice::from_raw_parts(text, tlen) } };
    let s = match std::str::from_utf8(bytes) {
        Ok(s) => s,
        Err(_) => return -3,
    };
    write_out(out, &embed_new(s))
}

/// Unit vector for a single gram into `out` (384 f64). Returns 0 on success.
#[no_mangle]
pub extern "C" fn oa_gram(gram: *const u8, glen: usize, out: *mut f64, dim: usize) -> i32 {
    if dim != DIM || (gram.is_null() && glen != 0) {
        return -2;
    }
    let bytes = if glen == 0 { &[][..] } else { unsafe { std::slice::from_raw_parts(gram, glen) } };
    let s = match std::str::from_utf8(bytes) {
        Ok(s) => s,
        Err(_) => return -3,
    };
    let mut v = [0.0f64; DIM];
    gram_vector(s, &mut v);
    write_out(out, &v)
}

/// Returns the embedding dimension (384) — lets the caller verify the ABI.
#[no_mangle]
pub extern "C" fn oa_dim() -> usize {
    DIM
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn rng_is_bit_exact_vs_numpy() {
        // Reference: numpy default_rng(13364270806629457050).standard_normal(384)[..6]
        let mut g = rng_for_seed(13364270806629457050);
        let got: Vec<u64> = (0..6).map(|_| standard_normal(&mut g).to_bits()).collect();
        let want: [u64; 3] = [
            4609152951167287949, 13826689471781328113, 4593986393670824416,
        ];
        assert_eq!(&got[..3], &want[..3], "raw RNG mismatch");
    }

    #[test]
    fn embed_is_deterministic_and_unit() {
        let a = embed_new("wie speichere ich erinnerungen dauerhaft");
        let b = embed_new("wie speichere ich erinnerungen dauerhaft");
        assert_eq!(a, b);
        assert!((norm(&a) - 1.0).abs() < 1e-9);
    }

    #[test]
    fn similar_beats_unrelated() {
        let s = cosine(&embed_new("python installieren windows"), &embed_new("python installation windows"));
        let u = cosine(&embed_new("cooking pasta recipe"), &embed_new("quantum physics calculation"));
        assert!(s > u);
    }

    #[test]
    fn c_abi_roundtrip() {
        let t = b"wie speichere ich erinnerungen dauerhaft";
        let mut out = [0.0f64; DIM];
        let rc = oa_embed(t.as_ptr(), t.len(), out.as_mut_ptr(), DIM);
        assert_eq!(rc, 0);
        assert_eq!(out, embed_new("wie speichere ich erinnerungen dauerhaft"));
        assert_eq!(oa_dim(), DIM);
    }
}
