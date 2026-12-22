# Audited uploads — German audio, public-domain / free films on YouTube

Measured 2026-12-22 with faster-whisper `base` on a 45 s clip from the 40 % mark.
Verdict column is what the transcript actually said. Re-measure before trusting: uploads get
replaced, and a 403 today says nothing about the audio.

| Film | video id | German audio | Quality seen | Note |
|---|---|---|---|---|
| M — Eine Stadt sucht einen Moerder (1931) | `zAJyVnKJ9_8` | German original (TV-Klassiker) | 1080p, m3u8 5759k / https 2592k | German sound film, no dub needed |
| Der blaue Engel (1930) | `t8NKM1D3hUY` | German original | 1080p, https 1301k | The Classic Reel |
| Das Testament des Dr. Mabuse (1933) | `BnFk7WCo5mc` | German original | 1080p, m3u8 5285k / https 1586k | TV-Klassiker |
| Charade (1963) | `1b5sGs-ws9M` | **de 0.96 confirmed** | 1080p ~4.8 Mbps | labelled "Deutscher Dub" |
| Die Nacht der lebenden Toten (1968) | `d0GizmA6lgI` | **de 0.97 confirmed** | 1080p 5189k | "deutsche Fassung" |
| Sein Maedchen fuer besondere Faelle (1940) | `wEx-z1TYPKU` | pending | 1080p 4415k | Sony official DE upload is only 480p |
| Umleitung / Detour (1945) | `G3zN9cP91cw` | pending (Cult upload) | 1080p 3638k | see rejection below |
| Plan 9 aus dem Weltall (1959) | `gvfIH5QZfbY` | pending | 1080p | colourised version, German |
| Sintel — Die Glut (2010) | `rO0yXC0oyIA` | unproven (film is nearly wordless) | 872p | STT unreliable: almost no dialogue |
| Zoe (2018) | `KRWW1RnP9EI` | **de 0.98 confirmed** (2nd sample de 0.90) | 720p HLS `232` 2048k (~1.42 GB), audio `140` | `-F` labels the audio `[en-US] English (US) original` — label is wrong; 99 min, *Utopja – Sci-Fi Filme* |

## Rejected — title says German, audio is not

| Upload | id | STT verdict |
|---|---|---|
| Cult Cinema Classics "Scharade (1963)" | `VhGNhwOtbVs` | en 0.98 |
| BlimeyTV "Umweg (1945)" | `7nRZgt2U_UM` | en 0.98 (restored, English track) |
| LordSteinchen "Tears of Steel" | `9hL6uTWbvYY` | en 0.95 (German only in the description) |

## Silent films are not "deutsch synchronisiert"

Nosferatu (1922), Metropolis (1927), Der General (1926) exist only with intertitles + music; STT
returns `la`/music. When the user asks for "komplette Filme mit Ton", replace them with German-language
sound films (M 1931, Der blaue Engel 1930, Das Testament des Dr. Mabuse 1933) instead of shipping a
silent film as a dub.

## Delivered on request — Zoe (2018), 720p, German

`Zoe (2018) [720p, deutsch].mp4` in `C:\Users\damir\Downloads` — 301,586,373 bytes, 1280x720 h264
(format `232`, HLS 2048k) + AAC stereo (format `140`), duration 5945.96 s of 5946 s.
Video half 224 MB came in one HLS run (10:23 at ~350 KiB/s); the audio half then 403'd and was
fetched separately (format `140`, second attempt) and muxed with `ffmpeg -c copy -movflags +faststart`.

Language evidence on the final file: 7 timestamps, 5 confident German (`de 0.95-0.99`), 2 music
stretches detected as low-confidence English — see the sampling rule in SKILL.md.
