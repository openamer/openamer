# yt-dlp on YouTube: measured behaviour (2026-12, Windows, yt-dlp 2026.10.26)

Measured on a ~0.4–0.9 MB/s Wi-Fi laptop; numbers are from real runs, not docs.

## Client / auth

- Default player client (the one yt-dlp picks by itself, `visionos` in that
  build) downloads fine.
- Forcing `--extractor-args "youtube:player_client=tv|web_safari|android_vr|mweb|ios"`
  made it worse: "The page needs to be reloaded" or "Requested format is not
  available". Do not "fix" a 403 by switching clients first — retry the default.
- `HTTP Error 403: Forbidden` arrives in bursts. Pattern that worked:
  retry the identical command (`--continue`), and for audio step through
  `140 → 251 → 250 → 249 → ba`.
- `yt-dlp -g` gives a signed googlevideo URL that **ffmpeg cannot fetch** (403,
  range param missing). Use the small itag instead of hand-feeding ffmpeg.

## Throughput and real sizes

| protocol | format | advertised | real download | speed |
|---|---|---|---|---|
| HLS (m3u8) | 232 (720p avc1) | ~1.42 GiB | **214 MiB** | 0.28–0.35 MB/s |
| DASH https | 398 (720p av01) | 230 MiB | 230 MiB | 0.6–0.9 MB/s |
| DASH https | 137 (1080p avc1) | 784 MiB | matches | 0.6 MB/s |

The HLS rows' "premium" bitrates (3–10× the DASH row) are nominal: the file
ends up the same size at half the speed. Prefer `[protocol^=http]`.

Finished evidence (720p film, 99:06): 301,586,373 bytes = 224 MiB video (f232,
1280×720 h264, duration 5945.88 s) + 92 MiB audio (140, aac stereo) merged with
`ffmpeg -c copy -movflags +faststart`.

## Language verification

`-F` audio rows carry a language tag, e.g.
`140 m4a audio only ... [en-US] English (US) original (default)`, while the
actual speech was German (`de 0.98`). The mp4 URL also shows
`xtags=acont%3Doriginal%3Alang%3Den` — a hint, never proof.

`automatic_captions` keys start at `aa, ab, af, …` for every video (YouTube
auto-translation); `auto_de: True` is meaningless as evidence.

Whisper (`faster_whisper`, model `base`, cpu int8, ~40 s audio per sample):

| sample | result |
|---|---|
| German dub, 900 s / 1500 s / 2400 s / 5200 s | `de 0.95–0.99`, clear German text |
| English upload, 40 % mark | `en 0.98` — reject that source |
| music-only stretch, 2990–3050 s | `en 0.42` with looping/empty text → hallucination, not English |

Rule: trust the majority of samples, not the single low-confidence one. When a
forced-language pass (`language="de"`) returns `... ... ...`, there is no
dialogue there.

## Cheap audio sample command sequence

```bash
yt-dlp --no-warnings -f 139 -o aud.m4a "https://www.youtube.com/watch?v=<id>"   # ~35 MB / 100 min
ffmpeg -v error -ss 1500 -t 45 -i aud.m4a -ac 1 -ar 16000 s.wav
```

`--download-sections "*1800-1890"` is the obvious alternative but hung until
timeout (`ffmpeg exited with code 143`) on this link — do not build a workflow on it.

## Duration windows used for "ganzer Film" screening

85–100 min: 5100–6100 s · Detour 4077 s · Sintel 889 s · Tears of Steel 735 s.
A candidate far outside the window is a trailer, a reaction or a part 1 of N.
