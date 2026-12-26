#!/usr/bin/env bash
# Build the OpenAmer Android APK without Gradle.
#
# aapt2 (resources + manifest) -> javac (against android.jar) -> d8 (dex)
# -> classes.dex into the apk -> zipalign -> apksigner (debug key).
#
# Runs on Linux (GitHub ubuntu-latest: ANDROID_HOME is preinstalled) and on
# Windows git-bash (cygpath unwraps the SDK path and gives the JDK/SDK tools
# Windows-style paths). No network needed.
#
#   bash apps/android/scripts/build-apk.sh
#   -> apps/android/build/OpenAmer-<version>-android.apk
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$HERE"

PYBIN="$(command -v python3 || command -v python)"

# Windows git-bash: JDK/SDK binaries need C:/... paths, not /c/...
WIN=0
if command -v cygpath >/dev/null 2>&1; then WIN=1; fi
w() { if [ "$WIN" = 1 ]; then cygpath -m "$1"; else printf '%s' "$1"; fi; }

# The version the desktop app carries is the daily release version.
VERSION="${OPENAMER_VERSION:-}"
if [ -z "$VERSION" ]; then
  VERSION="$("$PYBIN" -c 'import json,sys;print(json.load(open(sys.argv[1]))["version"])' ../desktop/package.json)"
fi
# 2026.12.26 -> 20261226 (versionCode is a 32-bit int, max 2100000000)
VERSION_CODE="$(printf '%s' "$VERSION" | tr -d '.')"

if [ -z "${ANDROID_HOME:-}" ]; then
  for candidate in "$HOME/AppData/Local/Android/Sdk" /usr/local/lib/android/sdk "$HOME/Android/Sdk" "$HOME/Library/Android/sdk"; do
    if [ -d "$candidate" ]; then ANDROID_HOME="$candidate"; break; fi
  done
fi
[ -n "${ANDROID_HOME:-}" ] || { echo "[android] ANDROID_HOME is not set and no SDK was found" >&2; exit 1; }
SDK="$ANDROID_HOME"
if [ "$WIN" = 1 ]; then SDK="$(cygpath -u "$SDK")"; fi

BT_NAME="$(ls -1 "$SDK/build-tools" | sort -V | tail -1)"
BT="$SDK/build-tools/$BT_NAME"
PLATFORM="$(ls -1 "$SDK/platforms" | grep '^android-' | sort -V | tail -1)"
ANDROID_JAR="$SDK/platforms/$PLATFORM/android.jar"
[ -f "$ANDROID_JAR" ] || { echo "[android] android.jar not found under $SDK/platforms" >&2; exit 1; }

AAPT2="$BT/aapt2"; [ -x "$BT/aapt2.exe" ] && AAPT2="$BT/aapt2.exe"
ZIPALIGN="$BT/zipalign"; [ -x "$BT/zipalign.exe" ] && ZIPALIGN="$BT/zipalign.exe"

BUILD="$HERE/build"
OUT="$BUILD/OpenAmer-${VERSION}-android.apk"
rm -rf "$BUILD"
mkdir -p "$BUILD/gen" "$BUILD/classes" "$BUILD/dex"

echo "[android] sdk=$SDK build-tools=$BT_NAME platform=$PLATFORM version=$VERSION code=$VERSION_CODE"

# 1. resources
"$AAPT2" compile --dir "$(w "$HERE/res")" -o "$(w "$BUILD/res.zip")"

# 2. resources + manifest -> apk skeleton; R.java lands in build/gen
"$AAPT2" link \
  -o "$(w "$BUILD/base.apk")" \
  -I "$(w "$ANDROID_JAR")" \
  --manifest "$(w "$HERE/AndroidManifest.xml")" \
  "$(w "$BUILD/res.zip")" \
  --java "$(w "$BUILD/gen")" \
  --min-sdk-version 24 \
  --target-sdk-version 36 \
  --version-code "$VERSION_CODE" \
  --version-name "$VERSION"

# 3. java: MainActivity + generated R.java, compiled against android.jar
# the @argfile goes to a Windows javac on git-bash: write the paths in its own form
find "$HERE/src" "$BUILD/gen" -name '*.java' | while IFS= read -r f; do w "$f"; printf '\n'; done > "$BUILD/sources.txt"
javac --release 8 -nowarn -encoding UTF-8 \
  -classpath "$(w "$ANDROID_JAR")" \
  -d "$(w "$BUILD/classes")" \
  @"$(w "$BUILD/sources.txt")"

# 4. dex
( cd "$BUILD/classes" && jar cf "$(w "$BUILD/classes.jar")" . )
java -cp "$(w "$BT/lib/d8.jar")" com.android.tools.r8.D8 \
  --release --min-api 24 --lib "$(w "$ANDROID_JAR")" \
  --output "$(w "$BUILD/dex")" "$(w "$BUILD/classes.jar")"

# 5. classes.dex into the apk skeleton (an apk is a zip; dex sits at its root)
"$PYBIN" - "$(w "$BUILD/base.apk")" "$(w "$BUILD/dex/classes.dex")" <<'PY'
import sys, zipfile

apk, dex = sys.argv[1], sys.argv[2]
with zipfile.ZipFile(apk, "a", zipfile.ZIP_DEFLATED) as z:
    z.write(dex, "classes.dex")
PY

# 6. align (4-byte) — required for uncompressed resources.arsc on modern Android
"$ZIPALIGN" -f 4 "$(w "$BUILD/base.apk")" "$(w "$BUILD/aligned.apk")"

# 7. sign with the checked-in shared debug keystore: same signature on every
#    build, so an update installs over the previous version. Public by design —
#    not a secret, not for Play. Falls back to an ephemeral key if it is absent.
KEYSTORE="${OPENAMER_ANDROID_KEYSTORE:-$HERE/debug.keystore}"
if [ ! -f "$KEYSTORE" ]; then
  KEYSTORE="$BUILD/debug.keystore"
  keytool -genkeypair -keystore "$(w "$KEYSTORE")" -storepass android \
    -alias androiddebugkey -keypass android -keyalg RSA -keysize 2048 -validity 10000 \
    -dname "CN=OpenAmer Android Debug,O=OpenAmer,C=DE" >/dev/null 2>&1
fi
java -jar "$(w "$BT/lib/apksigner.jar")" sign \
  --ks "$(w "$KEYSTORE")" --ks-pass pass:android --key-pass pass:android \
  --ks-key-alias androiddebugkey \
  --out "$(w "$OUT")" "$(w "$BUILD/aligned.apk")"

# 8. prove it: signature valid, manifest facts, dex inside
java -jar "$(w "$BT/lib/apksigner.jar")" verify --print-certs "$(w "$OUT")" | head -3
"$AAPT2" dump badging "$(w "$OUT")" | grep -E "^package|^launchable-activity|^uses-permission" | head -6
"$PYBIN" - "$(w "$OUT")" <<'PY'
import os, sys, zipfile

with zipfile.ZipFile(sys.argv[1]) as z:
    names = set(z.namelist())
print("classes.dex:", "classes.dex" in names, "| entries:", len(names), "| size:", os.path.getsize(sys.argv[1]))
PY

echo "[android] built $OUT"