#!/usr/bin/env python3
"""Prove the audio language of a downloaded video (or any yt-dlp URL).

Usage:
    python check_audio_language.py <file|url> [timestamp_seconds ...]

Downloads the lowest-bitrate audio track when given a URL, extracts 40 s
slices at the given timestamps with ffmpeg and transcribes each with
faster-whisper. A dialogue slice returns the language with probability >= 0.9.
Slices with probability ~0.4 and empty/repetitive text are music stretches,
not a language switch.
"""
from __future__ import annotations

import os
import subprocess
import sys
import tempfile

SLICE = 40
FALLBACK_FMTS = ("139", "249", "140", "ba")


def fetch_audio(src: str, workdir: str) -> str:
    if os.path.exists(src):
        return src
    out = os.path.join(workdir, "audio.%(ext)s")
    last = ""
    for fmt in FALLBACK_FMTS:
        for _ in range(3):
            r = subprocess.run(
                ["yt-dlp", "--no-warnings", "--no-playlist", "-f", fmt, "-o", out, src],
                capture_output=True, text=True, encoding="utf-8", errors="replace")
            if r.returncode == 0:
                for name in os.listdir(workdir):
                    if name.startswith("audio.") and not name.endswith(".part"):
                        return os.path.join(workdir, name)
            last = (r.stderr or "").strip()[-160:]
    raise SystemExit("could not fetch audio: " + last)


def main() -> int:
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    src = sys.argv[1]
    stamps = [int(x) for x in sys.argv[2:]] or [600, 1500, 2400]
    from faster_whisper import WhisperModel

    model = WhisperModel("base", device="cpu", compute_type="int8")
    with tempfile.TemporaryDirectory() as workdir:
        media = fetch_audio(src, workdir)
        for t in stamps:
            wav = os.path.join(workdir, "slice.wav")
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-t", str(SLICE),
                            "-i", media, "-ac", "1", "-ar", "16000", wav], check=True)
            segs, info = model.transcribe(wav, beam_size=1)
            text = " ".join(s.text.strip() for s in segs)[:120]
            verdict = "dialogue" if info.language_probability >= 0.85 and text else "no speech"
            print("%5ds  %s  p=%.2f  [%s]  %s" % (t, info.language, info.language_probability, verdict, text),
                  flush=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
