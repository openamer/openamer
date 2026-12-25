#!/usr/bin/env python3
"""oa_studio - offline music production engine (numpy + scipy).

No GPU, no key, no network, no license fee. Renders a fully arranged,
mixed and mastered instrumental track from a seed: drums, bass, harmony,
melody, reverb, delay, compression, limiting, 44.1 kHz stereo.

Design goals: deterministic, inspectable, ownable, tunable per genre.
"""
import argparse
import json
import wave
from functools import lru_cache
from pathlib import Path

import numpy as np

try:
    from scipy import signal
except ImportError as exc:  # scipy is declared in the [dev] extra, not the base install
    raise ImportError(
        "oa_studio needs scipy for its filters (signal.butter / sosfilt / "
        "fftconvolve / lfilter). numpy is a core dependency, scipy is not: "
        "install it with `pip install scipy` (or `pip install -e .[dev]` from a "
        f"repo checkout). Original error: {exc}"
    ) from exc

SR = 44100


# ---------------------------------------------------------------- helpers
def note_hz(m):
    return 440.0 * (2.0 ** ((m - 69) / 12.0))


def db2lin(d):
    return 10.0 ** (d / 20.0)


def nsamp(sec):
    return round(sec * SR)


def t_axis(n):
    return np.arange(n, dtype=np.float64) / SR


def adsr(n, a=0.01, d=0.1, s=0.7, r=0.2, curve=2.0):
    """ADSR in seconds, s = sustain level, returns exactly n samples."""
    a = max(nsamp(a), 1)
    d = max(nsamp(d), 1)
    r = max(nsamp(r), 1)
    sus = max(n - a - d - r, 1)
    env = np.concatenate([
        np.linspace(0.0, 1.0, a) ** curve,
        np.linspace(1.0, s, d),
        np.full(sus, s),
        np.linspace(s, 0.0, r) ** (1.0 / curve),
    ])
    if len(env) < n:
        env = np.concatenate([env, np.zeros(n - len(env))])
    return env[:n]


def fade(x, fin=0.004, fout=0.01):
    n = len(x)
    a, b = nsamp(fin), nsamp(fout)
    if a > 0 and a * 2 < n:
        x[:a] *= np.linspace(0.0, 1.0, a)
    if b > 0 and b * 2 < n:
        x[-b:] *= np.linspace(1.0, 0.0, b)
    return x


@lru_cache(maxsize=512)
def _sos(kind, fc, order):
    return signal.butter(order, min(max(fc, 20.0), SR * 0.45) / (SR / 2),
                         btype=kind, output="sos")


@lru_cache(maxsize=512)
def _sos2(kind, lo, hi, order):
    return signal.butter(order, [max(lo, 20.0) / (SR / 2), min(hi, SR * 0.45) / (SR / 2)],
                         btype=kind, output="sos")


def lp(x, fc, order=2):
    fc = min(max(fc, 20.0), SR * 0.45)
    return signal.sosfilt(_sos("low", round(fc), order), x)


def hp(x, fc, order=2):
    fc = min(max(fc, 10.0), SR * 0.45)
    return signal.sosfilt(_sos("high", round(fc), order), x)


def bp(x, f1, f2, order=2):
    lo = max(f1, 20.0)
    hi = min(f2, SR * 0.45)
    sos = _sos2("band", round(lo), round(hi), order)
    return signal.sosfilt(sos, x)


def peak(x):
    return float(np.max(np.abs(x))) if len(x) else 0.0


# ------------------------------------------------------------ oscillators
def osc_sine(f, n, phase=0.0):
    return np.sin(2 * np.pi * float(f) * t_axis(n) + phase)


_TBL_CACHE = {}


def _tbl(kind, nh, size=4096):
    """Band-limited wavetable, cached. Additive synthesis done once, not per note."""
    key = (kind, nh, size)
    if key in _TBL_CACHE:
        return _TBL_CACHE[key]
    x = 2 * np.pi * np.arange(size) / size
    out = np.zeros(size)
    if kind == "saw":
        for k in range(1, nh + 1):
            out += np.sin(k * x) / k
        out *= 2.0 / np.pi
    elif kind == "square":
        for k in range(1, nh + 1, 2):
            out += np.sin(k * x) / k
        out *= 4.0 / np.pi
    elif kind == "tri":
        for k in range(1, nh + 1, 2):
            out += ((-1) ** ((k - 1) // 2)) * np.sin(k * x) / (k * k)
        out *= 8.0 / np.pi ** 2
    else:
        out = np.sin(x)
    _TBL_CACHE[key] = out
    return out


def osc_table(kind, f, n, phase=0.0, nh=32, fm=None):
    """Wavetable oscillator with linear interpolation, optional FM/vibrato curve."""
    tbl = _tbl(kind, max(int(nh), 1))
    size = len(tbl)
    f = np.full(n, float(f)) if np.isscalar(f) else np.asarray(f, dtype=np.float64)
    if fm is not None:
        f = f * (1.0 + fm)
    ph = phase * size + np.cumsum(f) * (size / SR)
    fl = np.floor(ph)
    i0 = fl.astype(np.int64) % size
    i1 = (i0 + 1) % size
    fr = ph - fl
    return tbl[i0] * (1.0 - fr) + tbl[i1] * fr


def _nh_for(f):
    """Harmonics that stay below Nyquist for this fundamental."""
    return int(np.clip(SR * 0.45 / max(float(f), 1.0), 2, 64))


def osc_saw(f, n, phase=0.0, nh=None, fm=None):
    return osc_table("saw", f, n, phase, nh or _nh_for(f), fm)


def osc_square(f, n, phase=0.0, nh=None, fm=None):
    return osc_table("square", f, n, phase, nh or _nh_for(f), fm)


def vibrato(n, rate=5.2, depth=0.006, delay=0.18):
    """Phase-modulation curve for vibrato that fades in."""
    tt = t_axis(n)
    ramp = np.clip((tt - delay) / 0.25, 0.0, 1.0)
    return depth * ramp * np.sin(2 * np.pi * rate * tt)

# ---------------------------------------------------------------- drums
def drum_kick(vel=1.0, rng=None, dur=0.5, tune=1.0):
    n = nsamp(dur)
    tt = t_axis(n)
    f = (46.0 + 118.0 * np.exp(-tt / 0.028)) * tune
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.19)
    click = rng.standard_normal(n) * np.exp(-tt / 0.0035) * 0.30
    x = np.tanh((body + lp(click, 6500)) * 1.7)
    return fade(x * vel * 0.92, 0.001, 0.02)


def drum_snare(vel=1.0, rng=None, dur=0.32):
    n = nsamp(dur)
    tt = t_axis(n)
    noise = rng.standard_normal(n) * np.exp(-tt / 0.085)
    noise = bp(noise, 900.0, 9200.0)
    tone = osc_sine(196.0, n) * np.exp(-tt / 0.045) * 0.55
    tone += osc_sine(392.0, n) * np.exp(-tt / 0.028) * 0.22
    body = hp(rng.standard_normal(n) * np.exp(-tt / 0.02), 3500.0) * 0.25
    x = noise + tone + body
    return fade(np.tanh(x * 1.25) * vel * 0.7, 0.001, 0.015)


def drum_hat(vel=1.0, open_=False, rng=None):
    dur = 0.30 if open_ else 0.075
    n = nsamp(dur)
    tt = t_axis(n)
    tau = 0.11 if open_ else 0.019
    noise = rng.standard_normal(n) * np.exp(-tt / tau)
    x = hp(bp(noise, 6000.0, 19000.0), 6600.0)
    x += 0.45 * hp(rng.standard_normal(n) * np.exp(-tt / (tau * 0.55)), 11500.0)
    return fade(x * vel * (0.34 if open_ else 0.30), 0.0005, 0.01)


def drum_ride(vel=1.0, rng=None):
    n = nsamp(0.9)
    tt = t_axis(n)
    noise = rng.standard_normal(n) * np.exp(-tt / 0.32)
    x = hp(bp(noise, 3500.0, 14000.0), 3200.0)
    for f in (523.0, 787.0, 1147.0, 1613.0):
        x += 0.05 * osc_square(f, n) * np.exp(-tt / 0.25)
    return fade(x * vel * 0.20, 0.001, 0.05)


def drum_crash(vel=1.0, rng=None, dur=1.9):
    n = nsamp(dur)
    tt = t_axis(n)
    noise = rng.standard_normal(n) * np.exp(-tt / 0.75)
    x = hp(noise, 2800.0)
    x = np.tanh(x * 1.1)
    return fade(x * vel * 0.26, 0.002, 0.25)


def drum_tom(vel=1.0, midi=48, rng=None):
    n = nsamp(0.4)
    tt = t_axis(n)
    f0 = note_hz(midi)
    f = f0 * (1.0 + 0.35 * np.exp(-tt / 0.05))
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.16)
    x = body + 0.06 * lp(rng.standard_normal(n) * np.exp(-tt / 0.01), 3000.0)
    return fade(x * vel * 0.6, 0.001, 0.02)


# ------------------------------------------------------------ instruments
def inst_shaker(vel=0.4, rng=None):
    """Hi shaker / tambourine layer: the 'air' of a modern mix."""
    n = nsamp(0.10)
    tt = t_axis(n)
    x = rng.standard_normal(n) * np.exp(-tt / 0.021)
    x = hp(bp(x, 8000.0, 19500.0), 8600.0)
    return fade(x * vel * 0.42, 0.0005, 0.012)


def inst_piano(midi, dur, vel=0.8, rng=None, bright=1.0):
    """Additive piano: inharmonic partials, per-partial decay, hammer noise."""
    f = note_hz(midi)
    n = nsamp(dur)
    tt = t_axis(n)
    out = np.zeros(n)
    for k in range(1, 13):
        fk = k * f * np.sqrt(1.0 + 0.00045 * k * k)
        if fk > SR * 0.44:
            break
        decay = np.exp(-tt / (1.9 / (1.0 + 0.45 * k)))
        out += (1.0 / (k ** 1.25)) * decay * osc_table("sine", fk, n, 0.13 * k, 4)
    out *= (1.0 + 0.5 * (bright - 1.0))
    ham = lp(rng.standard_normal(n) * np.exp(-tt / 0.005), 3800.0) * 0.05
    env = adsr(n, 0.004, 0.06, 0.82, min(0.5, dur * 0.35), 1.6)
    return fade((out + ham) * env * vel * 0.42, 0.002, 0.03)


def inst_pad(midi, dur, vel=0.7, rng=None, cutoff=2600.0, voices=3, spread=0.008):
    """Detuned saw cluster (strings/pad) with slow attack, vibrato, lowpass."""
    f = note_hz(midi)
    n = nsamp(dur)
    vib = vibrato(n, 4.6, 0.004, 0.3)
    out = np.zeros(n)
    for i in range(voices):
        det = 1.0 + spread * (i - (voices - 1) / 2.0) * 2.0
        ph = rng.uniform(0, 2 * np.pi)
        out += osc_table("saw", f * det, n, ph / (2 * np.pi), 34, fm=vib)
    out /= max(voices, 1)
    out = lp(out, cutoff)
    env = adsr(n, min(0.45, dur * 0.3), 0.25, 0.78, min(0.6, dur * 0.4), 1.4)
    return fade(out * env * vel * 0.20, 0.004, 0.05)


def inst_bass(midi, dur, vel=0.85, rng=None, bright=0.45):
    """Sine+saw electric bass with pluck envelope and filter thump."""
    f = note_hz(midi)
    n = nsamp(dur)
    tt = t_axis(n)
    sine = osc_sine(f, n)
    saw = osc_saw(f, n, nh=18) * bright
    sub = osc_sine(f / 2.0, n) * 0.25
    x = sine * 0.8 + saw * 0.55 + sub
    cut = 260.0 + 1400.0 * np.exp(-tt / 0.09)
    out = np.zeros(n)
    seg = 1024
    for i in range(0, n, seg):
        e = min(i + seg, n)
        out[i:e] = lp(x[i:e], float(int(np.mean(cut[i:e]) // 100 * 100)))
    env = adsr(n, 0.006, 0.10, 0.72, min(0.35, dur * 0.3), 1.5)
    return fade(np.tanh(out * env * vel * 0.75), 0.002, 0.02)


def inst_pluck(midi, dur, vel=0.7, rng=None, bright=0.6):
    """Guitar-ish pluck: additive saw + fast filter decay + body resonance."""
    f = note_hz(midi)
    n = nsamp(dur)
    tt = t_axis(n)
    x = osc_saw(f, n, nh=24) * 0.7 + osc_square(f * 1.0, n, nh=12) * 0.18
    x = lp(x, 1200.0 + 5200.0 * bright)
    body = osc_sine(f * 2.0, n) * np.exp(-tt / 0.35) * 0.05
    env = np.exp(-tt / min(0.55, max(0.09, dur * 0.5)))
    return fade(np.tanh((x + body) * env * vel * 0.62), 0.001, 0.03)


def inst_lead(midi, dur, vel=0.7, rng=None, prev=None, glide=0.06):
    """Saw lead with glide from the previous note and delayed vibrato."""
    n = nsamp(dur)
    f = note_hz(midi)
    fm = np.full(n, f)
    if prev is not None:
        g = min(nsamp(glide), n)
        fm[:g] = np.linspace(note_hz(prev), f, g)
    vib = vibrato(n, 5.4, 0.007, 0.22)
    x = osc_table("saw", fm, n, 0.0, _nh_for(f), fm=vib)
    x = lp(x, 5200.0)
    env = adsr(n, 0.02, 0.08, 0.80, min(0.3, dur * 0.3), 1.4)
    return fade(x * env * vel * 0.30, 0.004, 0.03)

# ----------------------------------------------------------------- theory
SCALES = {
    "major": [0, 2, 4, 5, 7, 9, 11],
    "minor": [0, 2, 3, 5, 7, 8, 10],
    "dorian": [0, 2, 3, 5, 7, 9, 10],
    "mixolydian": [0, 2, 4, 5, 7, 9, 10],
    "lydian": [0, 2, 4, 6, 7, 9, 11],
}

# scale-degree progressions (0-based degrees, 7th chords where noted)
PROGRESSIONS = {
    "pop": [[0, 4, 5, 3], [0, 5, 3, 4], [5, 3, 0, 4]],
    "lofi": [[1, 4, 0, 5], [0, 5, 1, 4], [3, 4, 0, 5]],
    "cinematic": [[0, 5, 2, 6], [0, 3, 5, 4], [0, 6, 5, 4]],
    "house": [[0, 6, 5, 6], [0, 3, 5, 4], [5, 6, 0, 0]],
    "ballad": [[0, 4, 5, 2], [0, 2, 3, 4], [5, 3, 1, 4]],
}

GENRES = {
    "lofi": {"bpm": 78, "swing": 0.16, "reverb": 0.34, "delay": 0.16, "humanize": 0.020,
                 "swing_amt": 0.35, "brightness": 0.55, "drums": "lofi", "seed_shift": 11},
    "cinematic": {"bpm": 72, "swing": 0.0, "reverb": 0.52, "delay": 0.10, "humanize": 0.012,
                      "swing_amt": 0.0, "brightness": 0.70, "drums": "cinematic", "seed_shift": 23},
    "house": {"bpm": 124, "swing": 0.0, "reverb": 0.20, "delay": 0.12, "humanize": 0.004,
                  "swing_amt": 0.0, "brightness": 0.85, "drums": "house", "seed_shift": 37},
    "pop": {"bpm": 104, "swing": 0.06, "reverb": 0.26, "delay": 0.14, "humanize": 0.010,
                "swing_amt": 0.12, "brightness": 0.80, "drums": "pop", "seed_shift": 53},
    "ballad": {"bpm": 66, "swing": 0.0, "reverb": 0.44, "delay": 0.18, "humanize": 0.016,
                   "swing_amt": 0.0, "brightness": 0.55, "drums": "ballad", "seed_shift": 67},
}


def scale_notes(root_midi, mode="major"):
    sc = SCALES[mode]
    return [root_midi + sc[i % 7] + 12 * (i // 7) for i in range(21)]


def chord_tones(root_midi, mode, degree, seventh=False, octave=0):
    """Chord built on a scale degree; returns midi notes (root position)."""
    sc = SCALES[mode]
    steps = [0, 2, 4, 6] if seventh else [0, 2, 4]
    notes = []
    for s in steps:
        idx = degree + s
        notes.append(root_midi + sc[idx % 7] + 12 * (idx // 7) + 12 * octave)
    return notes


def voice_lead(chords, lo=55, hi=79):
    """Place chord tones in a register, choosing the inversion closest to prev."""
    out = []
    prev = None
    for ch in chords:
        best = None
        for inv in range(len(ch)):
            cand = ch[inv:] + [n + 12 for n in ch[:inv]]
            while min(cand) < lo:
                cand = [n + 12 for n in cand]
            while max(cand) > hi:
                cand = [n - 12 for n in cand]
            if min(cand) < lo or max(cand) > hi:
                continue
            if prev is None:
                cost = abs(np.mean(cand) - 64)
            else:
                cost = sum(abs(a - b) for a, b in zip(sorted(cand), sorted(prev)))
            if best is None or cost < best[0]:
                best = (cost, sorted(cand))
        out.append(best[1] if best else ch)
        prev = out[-1]
    return out


# ---------------------------------------------------------------- timeline


# ----------------------------------------------------------------- effects
def make_ir(rng, dur=2.4, decay=0.62, predelay=0.022, bright=7000.0):
    n = nsamp(dur)
    tt = t_axis(n)
    ir = rng.standard_normal(n) * np.exp(-tt / decay)
    ir = lp(ir, bright)
    for d, g in ((0.0091, 0.55), (0.0137, 0.42), (0.0211, 0.30),
                 (0.0299, 0.22), (0.0431, 0.15)):
        i = nsamp(d)
        if i < n:
            ir[i] += g
    ir[:nsamp(predelay)] = 0.0
    return ir / (np.max(np.abs(ir)) + 1e-9)


def reverb(st, ir, wet=0.3, hi_damp=9000.0):
    out = np.empty_like(st)
    for ch in range(2):
        ich = ir if ch == 0 else np.roll(ir, 53)
        w = signal.fftconvolve(st[ch], ich)[: st.shape[1]]
        out[ch] = st[ch] * (1.0 - wet) + w * wet
    return out


def pingpong(st, delay_sec, feedback=0.32, mix=0.18, damp=4200.0):
    d = nsamp(delay_sec)
    out = st.copy()
    tap = st.copy()
    for k in range(1, 5):
        g = feedback ** k
        if g < 0.02:
            break
        off = d * k
        if off >= st.shape[1]:
            break
        sh = np.zeros_like(st)
        sh[0, off:] = tap[1, : st.shape[1] - off] * g
        sh[1, off:] = tap[0, : st.shape[1] - off] * g
        for ch in range(2):
            sh[ch] = lp(sh[ch], damp)
        out += sh * mix
    return out


def compress(x, thresh_db=-18.0, ratio=2.6, block=1024, attack=0.006, release=0.18):
    """Block-RMS compressor with smoothed gain curve (mono or stereo)."""
    mono = np.mean(x, axis=0) if x.ndim == 2 else x
    nb = max(len(mono) // block, 1)
    rms = np.sqrt(np.mean(mono[: nb * block].reshape(nb, block) ** 2, axis=1) + 1e-12)
    lvl = 20.0 * np.log10(rms)
    over = np.maximum(lvl - thresh_db, 0.0)
    gain_db = -over * (1.0 - 1.0 / ratio)
    a = np.exp(-1.0 / (SR * attack / block))
    r = np.exp(-1.0 / (SR * release / block))
    g = np.zeros(nb)
    cur = 0.0
    for i in range(nb):
        coef = a if gain_db[i] < cur else r
        cur = coef * cur + (1.0 - coef) * gain_db[i]
        g[i] = cur
    curve = np.repeat(db2lin(g), block)
    if len(curve) < len(mono):
        curve = np.concatenate([curve, np.full(len(mono) - len(curve), curve[-1])])
    curve = curve[: len(mono)]
    return x * (curve if x.ndim == 1 else curve[None, :])


def eq_highpass(x, f0, q=0.5):
    """RBJ 2nd-order high-pass (BS.1770 RLB stage)."""
    w0 = 2 * np.pi * min(f0, SR * 0.45) / SR
    c, al = np.cos(w0), np.sin(w0) / (2.0 * q)
    b = np.array([(1 + c) / 2.0, -(1 + c), (1 + c) / 2.0])
    a = np.array([1 + al, -2 * c, 1 - al])
    return signal.lfilter(b / a[0], a / a[0], x)


def k_weight(x):
    """ITU-R BS.1770 K-weighting: high shelf then RLB high-pass."""
    y = eq_high_shelf(x, 1681.97, 3.99984, s=1.0)
    return eq_highpass(y, 38.1355, q=0.500327)


def lufs(st, block=0.4, hop=0.1):
    """Integrated loudness (LUFS) with BS.1770 gating. Mono or stereo."""
    if st.ndim == 1:
        st = st[None, :]
    y = np.stack([k_weight(ch) for ch in st])
    nb = int(block * SR)
    nh = int(hop * SR)
    if y.shape[1] < nb:
        return -70.0
    powers, loud = [], []
    for i in range(0, y.shape[1] - nb + 1, nh):
        seg = y[:, i:i + nb]
        p = float(np.mean(seg ** 2, axis=1).sum())
        powers.append(p)
        loud.append(-0.691 + 10.0 * np.log10(p + 1e-20))
    powers = np.array(powers)
    loud = np.array(loud)
    keep = loud > -70.0
    if not np.any(keep):
        return -70.0
    rel = -0.691 + 10.0 * np.log10(np.mean(powers[keep]) + 1e-20) - 10.0
    keep = keep & (loud > rel)
    if not np.any(keep):
        return -70.0
    return float(-0.691 + 10.0 * np.log10(np.mean(powers[keep]) + 1e-20))


def chorus(st, rate=0.5, depth_ms=3.2, mix=0.4, base_ms=15.0):
    """Modulated-delay chorus: turns a static pad into a moving ensemble."""
    n = st.shape[1]
    if n < 4:
        return st
    tt = np.arange(n) / SR
    grid = np.arange(n)
    out = st.copy()
    for ch in range(2):
        lfo = np.sin(2 * np.pi * rate * tt + ch * np.pi / 2)
        delay = (base_ms + depth_ms * lfo) * SR / 1000.0
        idx = np.clip(grid - delay, 0, n - 1)
        wet = np.interp(idx, grid, st[ch])
        out[ch] = st[ch] * (1.0 - mix) + wet * mix
    return out


def excite(st, amount=0.10, fc=3200.0):
    """Harmonic exciter: adds upper harmonics so the top end reads as 'open'."""
    h = hp_stereo(st, fc)
    return st + amount * np.stack([np.tanh(h[0] * 2.2), np.tanh(h[1] * 2.2)])


def master(st, target_lufs=-14.0, ceiling=-1.0):
    """Mastering chain: rumble cut, bus glue, then hit the loudness target."""
    c = db2lin(ceiling)
    st = np.stack([hp(st[0], 28.0), hp(st[1], 28.0)])
    st = compress(st, -20.0, 2.4)
    pk = peak(st)
    if pk > 0:
        st *= c / pk
    for _ in range(3):
        cur = lufs(st)
        diff = target_lufs - cur
        if abs(diff) < 0.15:
            break
        need = db2lin(diff)
        if peak(st) * need > c:
            st = np.tanh(st * need / c) * c
        else:
            st *= need
    pk = peak(st)
    if pk > c:
        st *= c / pk
    return st


def write_wav(path, st, dither=True):
    x = np.clip(st.T, -1.0, 1.0)
    if dither:
        dr = np.random.default_rng(20261225)
        x = x + (dr.random(x.shape) - dr.random(x.shape)) / 32768.0
    pcm = np.clip(x * 32767.0, -32768, 32767).astype("<i2")
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    return path

# -------------------------------------------------------------- arrangement
ROOT_MIDI = {"C": 48, "C#": 49, "D": 50, "D#": 51, "E": 52, "F": 53,
             "F#": 54, "G": 55, "G#": 56, "A": 57, "A#": 58, "B": 59}

DRUM_PATTERNS = {
    "lofi": {"kick": [0, 7, 10], "snare": [4, 12], "hat": [2, 6, 10, 14],
                 "hat_vel": 0.5, "open_hat": [], "ride": [], "swing": True},
    "cinematic": {"kick": [0, 8], "snare": [8], "hat": [], "hat_vel": 0.0,
                      "open_hat": [], "ride": [0, 4, 8, 12], "swing": False},
    "house": {"kick": [0, 4, 8, 12], "snare": [4, 12], "hat": list(range(1, 16, 2)),
                  "hat_vel": 0.26, "open_hat": [2, 6, 10, 14], "ride": [], "swing": False},
    "pop": {"kick": [0, 3, 8, 11], "snare": [4, 12], "hat": list(range(0, 16, 2)),
                "hat_vel": 0.36, "open_hat": [14], "ride": [], "swing": False},
    "ballad": {"kick": [0, 8], "snare": [8], "hat": list(range(0, 16, 2)),
                   "hat_vel": 0.2, "open_hat": [], "ride": [], "swing": False},
}

RHYTHMS = [
    [0, 4, 8, 12], [0, 3, 6, 10, 12], [0, 2, 4, 7, 10, 12],
    [0, 6, 10], [2, 6, 10, 14], [0, 4, 6, 10, 14], [0, 8],
]


def plan_sections(bars):
    """Energy-arc structure: intro, A, B, A', outro - scaled to the bar count."""
    if bars < 12:
        return [("A", bars)]
    intro = max(2, bars // 8)
    outro = max(2, bars // 8)
    body = max(bars - intro - outro, 3)
    a = max(body // 3, 1)
    b = max(body - 2 * a, 1)
    used = intro + a + b + a + outro
    if used != bars:
        b += bars - used
    return [("intro", intro), ("A", a), ("B", b), ("A2", a), ("outro", outro)]


def gen_melody(rng, scale, chords, lo, hi, density=0.5):
    """Motif-driven melody: chord tones on strong steps, stepwise elsewhere."""
    idx_lo = min(range(len(scale)), key=lambda i: abs(scale[i] - lo))
    idx_hi = max(range(len(scale)), key=lambda i: abs(scale[i] - hi))
    deg = (idx_lo + idx_hi) // 2
    notes = []
    for bar_i, ch in enumerate(chords):
        if rng.random() > density + 0.25:
            continue
        rhythm = RHYTHMS[int(rng.integers(0, len(RHYTHMS)))]
        pcs = {n % 12 for n in ch}
        for j, st in enumerate(rhythm):
            if rng.random() < 0.10:
                continue
            strong = st % 4 == 0
            if strong or rng.random() < 0.45:
                cands = [i for i in range(len(scale)) if scale[i] % 12 in pcs]
                if cands:
                    deg = min(cands, key=lambda i: abs(i - deg))
            else:
                deg = int(np.clip(deg + rng.choice([-2, -1, 1, 2]), idx_lo, idx_hi))
            deg = int(np.clip(deg, idx_lo, idx_hi))
            nxt = rhythm[j + 1] if j + 1 < len(rhythm) else 16
            dur_steps = max(nxt - st, 2)
            vel = 0.62 + (0.18 if strong else 0.0) + rng.normal(0, 0.05)
            notes.append({"bar": bar_i, "step": st, "steps": dur_steps,
                              "midi": int(scale[deg]), "vel": float(np.clip(vel, 0.3, 1.0))})
    return notes


def eq_peaking(x, f0, gain_db, q=1.0):
    """RBJ peaking EQ biquad (cut mud, add presence)."""
    A = 10.0 ** (gain_db / 40.0)
    w0 = 2 * np.pi * min(f0, SR * 0.45) / SR
    c, al = np.cos(w0), np.sin(w0) / (2.0 * q)
    b = np.array([1 + al * A, -2 * c, 1 - al * A])
    a = np.array([1 + al / A, -2 * c, 1 - al / A])
    return signal.lfilter(b / a[0], a / a[0], x)


def eq_high_shelf(x, f0, gain_db, s=1.0):
    """RBJ high shelf (air band)."""
    A = 10.0 ** (gain_db / 40.0)
    w0 = 2 * np.pi * min(f0, SR * 0.45) / SR
    c = np.cos(w0)
    al = np.sin(w0) / 2.0 * np.sqrt((A + 1.0 / A) * (1.0 / s - 1.0) + 2.0)
    sa = 2.0 * np.sqrt(A) * al
    b0 = A * ((A + 1) + (A - 1) * c + sa)
    b1 = -2 * A * ((A - 1) + (A + 1) * c)
    b2 = A * ((A + 1) + (A - 1) * c - sa)
    a0 = (A + 1) - (A - 1) * c + sa
    a1 = 2 * ((A - 1) - (A + 1) * c)
    a2 = (A + 1) - (A - 1) * c - sa
    return signal.lfilter(np.array([b0, b1, b2]) / a0, np.array([a0, a1, a2]) / a0, x)


def eq_low_shelf(x, f0, gain_db, s=1.0):
    """RBJ low shelf (body weight)."""
    A = 10.0 ** (gain_db / 40.0)
    w0 = 2 * np.pi * min(f0, SR * 0.45) / SR
    c = np.cos(w0)
    al = np.sin(w0) / 2.0 * np.sqrt((A + 1.0 / A) * (1.0 / s - 1.0) + 2.0)
    sa = 2.0 * np.sqrt(A) * al
    b0 = A * ((A + 1) - (A - 1) * c + sa)
    b1 = 2 * A * ((A - 1) - (A + 1) * c)
    b2 = A * ((A + 1) - (A - 1) * c - sa)
    a0 = (A + 1) + (A - 1) * c + sa
    a1 = -2 * ((A - 1) + (A + 1) * c)
    a2 = (A + 1) + (A - 1) * c - sa
    return signal.lfilter(np.array([b0, b1, b2]) / a0, np.array([a0, a1, a2]) / a0, x)


def hp_stereo(st, fc):
    return np.stack([hp(st[0], fc), hp(st[1], fc)])


def duck(st, times, depth_db=4.0, release=0.16, attack=0.006, hold=0.05):
    """Sidechain ducking: bass dips under every kick."""
    env = np.ones(st.shape[1])
    floor = db2lin(-abs(depth_db))
    att = max(nsamp(attack), 1)
    hol = max(nsamp(hold), 1)
    rel = max(nsamp(release), 1)
    curve = np.concatenate([np.linspace(1.0, floor, att),
                            np.full(hol, floor),
                            np.linspace(floor, 1.0, rel)])
    for t0 in times:
        i = nsamp(t0)
        if i >= len(env):
            continue
        e = min(i + len(curve), len(env))
        env[i:e] = np.minimum(env[i:e], curve[: e - i])
    return st * env[None, :]


def widen(st, amount=1.2):
    """Mid/side width control; keeps the mono sum intact."""
    m = (st[0] + st[1]) * 0.5
    s = (st[0] - st[1]) * 0.5 * amount
    return np.stack([m + s, m - s])


def render(out_wav, genre="lofi", bars=32, root="A", mode="minor", bpm=None,
           seed=7, target_lufs=-14.0, prog_name=None, mp3=False):
    g = dict(GENRES[genre])
    if bpm:
        g["bpm"] = int(bpm)
    rng = np.random.default_rng(seed)
    beat = 60.0 / g["bpm"]
    bar_sec = 4.0 * beat
    step_sec = bar_sec / 16.0
    root_midi = ROOT_MIDI[root] + 12

    prog_name = prog_name or genre
    variants = PROGRESSIONS[prog_name]
    prog = variants[int(rng.integers(0, len(variants)))]
    sections = plan_sections(bars)
    role = []
    for name, nb in sections:
        role += [name] * nb
    role = role[:bars]

    degrees = [prog[b % len(prog)] for b in range(bars)]
    raw = [chord_tones(root_midi, mode, d, seventh=True) for d in degrees]
    keys = voice_lead(raw, 55, 79)
    scale = scale_notes(root_midi + 12, mode)

    total_sec = bars * bar_sec + 2.5
    total_n = nsamp(total_sec) + nsamp(3.0)

    class Bus:
        """One mixer channel: stereo buffer plus pan-aware add()."""

        def __init__(self):
            self.buf = np.zeros((2, total_n))

        def add(self, mono, at, gain=1.0, pan=0.0):
            i = nsamp(max(at, 0.0))
            if i >= total_n or len(mono) == 0:
                return
            m = mono[: total_n - i]
            p = (np.clip(pan, -1.0, 1.0) + 1.0) * np.pi / 4.0
            self.buf[0, i:i + len(m)] += m * gain * np.cos(p)
            self.buf[1, i:i + len(m)] += m * gain * np.sin(p)

    drums, bass, keysb, pad, lead = Bus(), Bus(), Bus(), Bus(), Bus()
    kick_times = []
    brightness = g["brightness"]
    energy = {"intro": 0.42, "A": 0.82, "B": 1.0, "A2": 0.9, "outro": 0.38}
    pat = DRUM_PATTERNS[g["drums"]]

    melody = gen_melody(rng, scale, [keys[b] for b in range(bars)], 67, 86,
                        density=0.55 if genre != "cinematic" else 0.4)

    # ---- pads / keys / bass / drums, bar by bar
    for b in range(bars):
        t0 = b * bar_sec
        r = role[b]
        e = energy.get(r, 0.7)
        ch = keys[b]
        hum = g["humanize"]

        if r != "outro" or b < bars - 1:
            for n in ch:
                x = inst_pad(n, bar_sec * 1.05, 0.5 * e, rng,
                             cutoff=1500.0 + 2200.0 * brightness)
                pad.add(x, t0 + rng.normal(0, hum), 0.85, rng.uniform(-0.55, 0.55))

        if r in ("A", "B", "A2", "intro"):
            rh = [0, 6] if g["bpm"] < 95 else [0, 3, 8, 11]
            for st in rh:
                for n in ch[-2:]:
                    x = inst_piano(n, bar_sec * 0.5, 0.55 * e, rng, bright=brightness)
                    keysb.add(x, t0 + st * step_sec + rng.normal(0, hum), 0.75,
                              rng.uniform(-0.35, 0.35))

        if r != "intro" and r != "outro":
            root_n = ch[0]
            while root_n > 45:
                root_n -= 12
            while root_n < 28:
                root_n += 12
            bass_steps = [0, 6, 10] if g["bpm"] < 95 else [0, 3, 6, 10, 12]
            for st in bass_steps:
                n = root_n if st % 8 != 6 else root_n + 7
                x = inst_bass(n, step_sec * 3.4, 0.9 * e, rng, bright=0.35 + 0.3 * brightness)
                bass.add(x, t0 + st * step_sec + rng.normal(0, hum * 0.5), 0.95, 0.0)

        if r == "intro" and b >= 1:
            for st in (2, 6, 10, 14):
                drums.add(drum_hat(0.16 * e, False, rng),
                          t0 + st * step_sec, 1.0, rng.uniform(-0.2, 0.3))

        if r in ("A", "B", "A2"):
            for st in pat["kick"]:
                tk = t0 + st * step_sec
                kick_times.append(tk)
                drums.add(drum_kick(0.95 * e, rng), tk, 1.0, 0.0)
            for st in pat["snare"]:
                drums.add(drum_snare(0.72 * e, rng), t0 + st * step_sec
                          + (g["swing_amt"] * step_sec if (pat["swing"] and st % 2) else 0.0),
                          1.0, 0.05)
            for st in pat["hat"]:
                off = g["swing_amt"] * step_sec if (pat["swing"] and st % 2) else 0.0
                drums.add(drum_hat(pat["hat_vel"] * e * 1.35, False, rng),
                          t0 + st * step_sec + off, 1.0, rng.uniform(-0.35, 0.35))
            if g["drums"] in ("lofi", "pop", "house"):
                for st in (2, 6, 10, 14):
                    drums.add(inst_shaker(0.55 * e, rng),
                              t0 + st * step_sec + rng.normal(0, hum * 0.4),
                              1.0, rng.uniform(-0.6, -0.15))
            for st in pat["open_hat"]:
                drums.add(drum_hat(0.22 * e, True, rng), t0 + st * step_sec, 1.0, -0.15)
            for st in pat["ride"]:
                drums.add(drum_ride(0.5 * e, rng), t0 + st * step_sec, 1.0, 0.2)
            if b == 0 or role[b - 1] != r:
                drums.add(drum_crash(0.6 * e, rng), t0, 1.0, rng.uniform(-0.4, 0.4))
            if b == bars - 1 or role[b + 1] != r:
                for k, st in enumerate([12, 13, 14, 15]):
                    drums.add(drum_tom(0.6 * e, 48 - k * 2, rng),
                              t0 + st * step_sec, 1.0, rng.uniform(-0.5, 0.5))

    # ---- melody (A/B/A') + octave double in the chorus
    last = None
    for note in melody:
        b = note["bar"]
        r = role[b]
        if r not in ("A", "B", "A2"):
            continue
        e = energy.get(r, 0.8)
        t0 = b * bar_sec + note["step"] * step_sec + rng.normal(0, g["humanize"])
        dur = note["steps"] * step_sec
        x = inst_lead(note["midi"], dur, note["vel"] * e, rng, prev=last, glide=0.05)
        lead.add(x, t0, 0.9, 0.12)
        if r == "B":
            keysb.add(inst_piano(note["midi"] + 12, dur, 0.4 * e, rng, bright=brightness),
                      t0, 0.7, -0.25)
        last = note["midi"]

    # ---- mix bus: separate channels, then professional chain
    # rhythm: drums punchy, bass mono and sidechained under the kick
    b = bass.buf
    b = np.stack([lp(b[0], 3400), lp(b[1], 3400)])
    b = duck(b, kick_times, depth_db=4.5, release=0.15)
    b = np.stack([hp(b[0], 32), hp(b[1], 32)])
    d = compress(drums.buf, -15.0, 2.2)
    d = eq_peaking(d, 340.0, -2.0, 0.9)
    d = np.stack([eq_high_shelf(d[0], 7500.0, 2.5), eq_high_shelf(d[1], 7500.0, 2.5)])

    # music: reverb and delay only here, never on kick/bass, and low-cut the send
    pad.buf = chorus(hp_stereo(pad.buf, 175.0), 0.42, 3.4, 0.42)
    lead.buf = np.stack([eq_peaking(lead.buf[0], 3200.0, 2.2, 1.0),
                         eq_peaking(lead.buf[1], 3200.0, 2.2, 1.0)])
    keysb.buf = np.stack([eq_peaking(keysb.buf[0], 2600.0, 1.2, 1.0),
                          eq_peaking(keysb.buf[1], 2600.0, 1.2, 1.0)])
    mus = keysb.buf + pad.buf + lead.buf
    mus = np.stack([eq_peaking(mus[0], 420.0, -2.5, 1.0),
                    eq_peaking(mus[1], 420.0, -2.5, 1.0)])
    mus = np.stack([eq_high_shelf(mus[0], 7000.0, 3.2),
                    eq_high_shelf(mus[1], 7000.0, 3.2)])
    send = hp_stereo(mus, 300.0)
    ir = make_ir(rng, dur=2.6, decay=0.6 + 0.2 * g["reverb"],
                 bright=5500.0 + 2500.0 * brightness)
    mus = mus + reverb(send, ir, wet=g["reverb"]) - send * (1.0 - g["reverb"])
    if g["delay"] > 0.05:
        mus = pingpong(mus, beat * 0.75, feedback=0.3, mix=g["delay"] * 0.5)

    # gain staging: each bus is measured, not guessed, then summed
    def gain_to(x, target):
        cur = lufs(x)
        return x if cur <= -60.0 else x * db2lin(target - cur)

    d = gain_to(d, -12.0)
    b = gain_to(b, -17.0)
    mus = gain_to(mus, -14.0)
    bus_levels = {"drums": round(lufs(d), 1), "bass": round(lufs(b), 1),
                      "music": round(lufs(mus), 1)}
    st = d + b + mus
    st = np.stack([eq_peaking(st[0], 380.0, -2.0, 1.1),
                   eq_peaking(st[1], 380.0, -2.0, 1.1)])
    st = np.stack([eq_low_shelf(st[0], 110.0, 1.5), eq_low_shelf(st[1], 110.0, 1.5)])
    st = np.stack([eq_high_shelf(st[0], 9000.0, 2.8), eq_high_shelf(st[1], 9000.0, 2.8)])
    st = np.stack([eq_high_shelf(st[0], 12000.0, 3.0), eq_high_shelf(st[1], 12000.0, 3.0)])
    st = widen(st, 1.22)
    st = excite(st, 0.09, 4000.0)
    st = master(st, target_lufs=target_lufs, ceiling=-1.0)
    st = np.stack([fade(st[0], 0.02, 0.9), fade(st[1], 0.02, 0.9)])

    n_out = nsamp(bars * bar_sec + 1.2)
    st = st[:, :n_out]
    write_wav(out_wav, st)

    meta = {"genre": genre, "bars": bars, "bpm": g["bpm"], "root": root, "mode": mode,
                "seed": seed, "seconds": round(n_out / SR, 2), "sections": sections,
                "progression": prog, "notes": len(melody),
                "lufs": round(lufs(st), 2),
                "bus_levels": bus_levels,
                "peak_db": round(20 * np.log10(peak(st) + 1e-12), 2),
                "rms_db": round(20 * np.log10(np.sqrt(np.mean(st ** 2)) + 1e-12), 2),
                "wav": str(out_wav)}
    if mp3:
        import subprocess
        mp3_path = str(Path(out_wav).with_suffix(".mp3"))
        subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                        "-i", str(out_wav), "-codec:a", "libmp3lame",
                        "-b:a", "320k", mp3_path], check=False)
        meta["mp3"] = mp3_path
    return meta


def main():
    ap = argparse.ArgumentParser(description="oa_studio - offline music renderer")
    ap.add_argument("--out", required=True)
    ap.add_argument("--genre", default="lofi", choices=sorted(GENRES))
    ap.add_argument("--bars", type=int, default=32)
    ap.add_argument("--root", default="A", choices=sorted(ROOT_MIDI))
    ap.add_argument("--mode", default="minor", choices=sorted(SCALES))
    ap.add_argument("--bpm", type=int, default=None)
    ap.add_argument("--seed", type=int, default=7)
    ap.add_argument("--lufs", type=float, default=-14.0)
    ap.add_argument("--prog", default=None, choices=sorted(PROGRESSIONS))
    ap.add_argument("--mp3", action="store_true")
    a = ap.parse_args()
    meta = render(a.out, a.genre, a.bars, a.root, a.mode, a.bpm, a.seed,
                  a.lufs, a.prog, a.mp3)
    print(json.dumps(meta, indent=2))


if __name__ == "__main__":
    main()
# __END__
