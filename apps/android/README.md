# OpenAmer for Android (APK)

The phone-side OpenAmer runs in [Termux](../website/docs/getting-started/termux.md):
the CLI, the agent and the web dashboard all live there. This app is the Android
shell around that install:

- **Termux bridge** — one tap hands a command to Termux through its
  `RUN_COMMAND` service: run the official installer
  (`curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | bash`),
  start the dashboard (`openamer dashboard --no-open`) or run `openamer doctor`.
- **Dashboard view** — a WebView pointed at the OpenAmer web UI. The default is
  the phone-local dashboard on `http://127.0.0.1:9119`; any other gateway URL
  can be entered and is remembered.

## Prerequisites on the phone

1. Install Termux from F-Droid or GitHub (the Play Store build is outdated and
   does not support `RUN_COMMAND`).
2. Enable external commands in Termux: add
   `allow-external-apps = true` to `~/.termux/termux.properties` (and run
   `termux-reload-settings`).
3. Install this APK, then use **Install in Termux** once (runs the official
   Termux installer). After that **Start dashboard** serves the WebView.

## Build

No Gradle: `aapt2` → `javac` → `d8` → `zipalign` → `apksigner`, all from the
Android SDK build-tools.

```bash
bash apps/android/scripts/build-apk.sh
# -> apps/android/build/OpenAmer-<version>-android.apk
```

Needs `ANDROID_HOME` (SDK with build-tools + a platform) and a JDK. The version
comes from `apps/desktop/package.json`, so the APK carries the daily release
version. The build script is what the `android-apk` job in
`.github/workflows/desktop-platforms.yml` runs.

The APK is signed with a throwaway debug key (`CN=OpenAmer Android Debug`):
installable on any device, **not** publishable to the Play Store.