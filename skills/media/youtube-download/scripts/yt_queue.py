"""Resumable yt-dlp queue for a list of videos (one at a time, resume on restart).

Usage:  python yt_queue.py <list.json> [out_dir] [max_height]
list.json: [{"file": "<stem>", "id": "<11-char video id>"}, ...]
Writes <stem>.<ext> into out_dir plus progress.json next to the list.
Finished items (non-.part file > 1 MB) are skipped, so the script is safe to
re-run from a cron watchdog after a reboot.
"""
import glob
import json
import os
import subprocess
import sys
import time

LST = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else "films.json")
BASE = os.path.dirname(LST)
OUT = sys.argv[2] if len(sys.argv) > 2 else r"C:/Users/damir/Downloads"
H = int(sys.argv[3]) if len(sys.argv) > 3 else 720
ITEMS = json.load(open(LST, encoding="utf-8"))
STATE = os.path.join(BASE, "progress.json")
LOG = os.path.join(BASE, "queue.log")
FMT = ("bv*[height<=%d][protocol^=http]+ba[protocol^=http]/"
       "bv*[height<=%d]+ba/b" % (H, H))


def log(msg):
    line = time.strftime("%Y-%m-%d %H:%M:%S ") + msg
    print(line, flush=True)
    with open(LOG, "a", encoding="utf-8") as fh:
        fh.write(line + "\n")


def done(stem):
    return [p for p in glob.glob(os.path.join(OUT, glob.escape(stem) + ".*"))
            if not p.endswith(".part") and os.path.getsize(p) > 1_000_000]


try:
    st = json.load(open(STATE, encoding="utf-8"))
except Exception:
    st = {}

for it in ITEMS:
    stem, vid = it["file"], it["id"]
    if done(stem):
        st[stem] = {"status": "done", "id": vid}
    else:
        ok = False
        for attempt in (1, 2, 3):
            log("START %s (attempt %d)" % (stem, attempt))
            r = subprocess.run(["yt-dlp", "--no-warnings", "--continue", "--no-playlist",
                                "--retries", "8", "--fragment-retries", "8",
                                "-f", FMT, "-S", "res,tbr", "--merge-output-format", "mp4",
                                "-o", os.path.join(OUT, stem + ".%(ext)s"),
                                "https://www.youtube.com/watch?v=" + vid],
                               capture_output=True, text=True, encoding="utf-8", errors="replace")
            if r.returncode == 0 and done(stem):
                ok = True
                break
            log("FAIL %s rc=%s %s" % (stem, r.returncode,
                                      (r.stderr or "").strip()[-180:].replace("\n", " ")))
            time.sleep(20)
        st[stem] = {"status": "done" if ok else "failed", "id": vid}
        if not ok:
            log("GAVEUP %s" % stem)
    json.dump(st, open(STATE, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
log("QUEUE-FINISHED")
