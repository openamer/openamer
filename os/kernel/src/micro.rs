//! The micro inference core: rank-s binary factorised layers on bare metal.
//!
//! LittleBit (and the OA-Micro variant) stores a dense weight matrix W of
//! shape m x n as a sum of `rank` outer products of binary sign vectors with
//! per-row and per-column scales:
//!
//! ```text
//!   y[i] = u1[i] * sum_k  alpha[k] * sign(U[k][i]) * sum_j ( x[j] * v2[j] * sign(V[k][j]) )
//! ```
//!
//! At rank 1 (the sub-0.1-bit regime) a layer needs no floating point
//! multiplication at all: one signed sum over the input, one signed write per
//! output row. That is what makes the model plausible inside a kernel: the
//! weights are bits, the arithmetic is addition and negation.
//!
//! This module is deliberately allocator-free -- the caller owns the input and
//! output buffers -- and it does not use any host facility.

/// The number of u64 words needed to hold `bits` sign bits (LSB first,
/// 1 = +1, 0 = -1).
pub const fn words(bits: usize) -> usize {
    (bits + 63) / 64
}

/// A rank-s binary layer in the OA-Micro layout.
///
/// The slice lengths the layout expects:
/// - `u_bits`: `rank * words(m)` words
/// - `v_bits`: `rank * words(n)` words
/// - `alpha`: `rank` values (the product of the two latent scales `v1 * u2`)
/// - `u1`: `m` values, `v2`: `n` values
pub struct BinaryLayer<'a> {
    pub m: usize,
    pub n: usize,
    pub rank: usize,
    pub u_bits: &'a [u64],
    pub v_bits: &'a [u64],
    pub alpha: &'a [f32],
    pub u1: &'a [f32],
    pub v2: &'a [f32],
}

#[inline]
fn sign_of(word: u64, i: usize) -> f32 {
    if (word >> (i & 63)) & 1 == 1 {
        1.0
    } else {
        -1.0
    }
}

impl BinaryLayer<'_> {
    /// `out[0..m] = W * x` for one rank-s binary layer.
    ///
    /// Panics when the slices are shorter than the layer dimensions demand --
    /// a wrong shape is a programming error, not a runtime condition.
    pub fn matvec(&self, x: &[f32], out: &mut [f32]) {
        assert!(x.len() >= self.n, "micro: input shorter than n");
        assert!(out.len() >= self.m, "micro: output shorter than m");
        let uw = words(self.m);
        let vw = words(self.n);
        assert!(self.u_bits.len() >= self.rank * uw, "micro: u_bits too short");
        assert!(self.v_bits.len() >= self.rank * vw, "micro: v_bits too short");
        assert!(self.alpha.len() >= self.rank, "micro: alpha too short");
        assert!(self.u1.len() >= self.m, "micro: u1 too short");
        assert!(self.v2.len() >= self.n, "micro: v2 too short");

        for i in 0..self.m {
            out[i] = 0.0;
        }
        for k in 0..self.rank {
            let vb = &self.v_bits[k * vw..(k + 1) * vw];
            let ub = &self.u_bits[k * uw..(k + 1) * uw];
            let mut t = 0.0f32;
            for j in 0..self.n {
                t += x[j] * self.v2[j] * sign_of(vb[j >> 6], j);
            }
            t *= self.alpha[k];
            for i in 0..self.m {
                out[i] += t * sign_of(ub[i >> 6], i);
            }
        }
        for i in 0..self.m {
            out[i] *= self.u1[i];
        }
    }
}

fn close(a: f32, b: f32) -> bool {
    let d = a - b;
    d < 1e-5 && d > -1e-5
}

/// Known-answer self test, run during boot.
///
/// Case 1: x = [1, 2, 3, 4], v signs [+, -, +, -], u signs [+, +, -, +],
/// all scales 1 -> t = 1 - 2 + 3 - 4 = -2, out = [-2, -2, 2, -2].
///
/// Case 2: same layer with v2 = [1, 2, 1, 2] and u1 = [1, 2, 1, 2]:
/// t = 1 - 4 + 3 - 8 = -8, out = [-8, -16, 8, -16].
///
/// Case 3: rank 2, the second rank adds a constant +1 for every row:
/// out = case-2 result + [-1, -2, -1, -2] * ... see the expected array below.
pub fn self_test() -> bool {
    // bit j of V_BITS is the sign of column j: 0b0101 -> j0=+, j1=-, j2=+, j3=-
    const V_BITS: u64 = 0b0101;
    // bit i of U_BITS is the sign of row i: 0b1011 -> i0=+, i1=+, i2=-, i3=+
    const U_BITS: u64 = 0b1011;

    let x = [1.0f32, 2.0, 3.0, 4.0];
    let ones = [1.0f32; 4];
    let v2_scaled = [1.0f32, 2.0, 1.0, 2.0];
    let u1_scaled = [1.0f32, 2.0, 1.0, 2.0];

    let mut out = [0.0f32; 4];

    // Case 1: rank 1, unit scales.
    let l1 = BinaryLayer {
        m: 4,
        n: 4,
        rank: 1,
        u_bits: &[U_BITS],
        v_bits: &[V_BITS],
        alpha: &[1.0],
        u1: &ones,
        v2: &ones,
    };
    l1.matvec(&x, &mut out);
    let want1 = [-2.0f32, -2.0, 2.0, -2.0];
    for i in 0..4 {
        if !close(out[i], want1[i]) {
            return false;
        }
    }

    // Case 2: rank 1, scaled v2 and u1.
    let l2 = BinaryLayer {
        m: 4,
        n: 4,
        rank: 1,
        u_bits: &[U_BITS],
        v_bits: &[V_BITS],
        alpha: &[1.0],
        u1: &u1_scaled,
        v2: &v2_scaled,
    };
    l2.matvec(&x, &mut out);
    let want2 = [-8.0f32, -16.0, 8.0, -16.0];
    for i in 0..4 {
        if !close(out[i], want2[i]) {
            return false;
        }
    }

    // Case 3: rank 2 -- second rank has all-positive signs and alpha = 0.25,
    // so t2 = 0.25 * (1*1 + 2*2 + 3*1 + 4*2) = 0.25 * 16 = 4 for every row.
    // out[i] = (t1 * sign(U[i]) + 4) * u1[i] with t1 = -8:
    // i0: (-8 + 4) * 1 = -4; i1: (-8 + 4) * 2 = -8;
    // i2: ( 8 + 4) * 1 = 12; i3: (-8 + 4) * 2 = -8.
    let all_ones_bits = u64::MAX;
    let u_bits2 = [U_BITS, all_ones_bits];
    let v_bits2 = [V_BITS, all_ones_bits];
    let l3 = BinaryLayer {
        m: 4,
        n: 4,
        rank: 2,
        u_bits: &u_bits2,
        v_bits: &v_bits2,
        alpha: &[1.0, 0.25],
        u1: &u1_scaled,
        v2: &v2_scaled,
    };
    l3.matvec(&x, &mut out);
    let want3 = [-4.0f32, -8.0, 12.0, -8.0];
    for i in 0..4 {
        if !close(out[i], want3[i]) {
            return false;
        }
    }

    true
}
