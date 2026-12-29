/**
 * linux-appimage-update.ts — self-update helpers for the Linux AppImage shell.
 *
 * `applyUpdatesPosixInApp` rebuilds the repo and swaps the GUI in place when the
 * running binary lives under `release/linux-unpacked`. An AppImage install does
 * NOT: its execPath is the mount under /tmp/.mount_..., so the rebuilt
 * `release/linux-unpacked` never reaches the running shell and the update ends
 * in the `guiSkew` terminal state ("the desktop app package was not changed").
 *
 * An AppImage exposes its own path via $APPIMAGE, so the shell can replace
 * itself: download the release AppImage of the new version, swap it in, relaunch.
 * The pure helpers live here (no electron import) so they are unit-testable.
 */

/** vYYMMDD tag for a `YYYY.MM.DD` OpenAmer version (mirrors the daily release). */
function releaseTagForVersion(version: string): string {
  const match = /^(\d{4})\.(\d{2})\.(\d{2})$/.exec(String(version || '').trim())

  if (!match) {
    return ''
  }

  return `v${match[1].slice(2)}${match[2]}${match[3]}`
}

function appImageAssetName(version: string): string {
  return `OpenAmer-${version}-linux-x86_64.AppImage`
}

function appImageDownloadUrl(version: string): string {
  const tag = releaseTagForVersion(version)

  if (!tag) {
    return ''
  }

  return `https://github.com/openamer/openamer/releases/download/${tag}/${appImageAssetName(version)}`
}

/** Only an AppImage can replace itself; .deb/.rpm need root and stay manual. */
function canSelfUpdateAppImage(facts: { platform?: string; appImagePath?: string }): boolean {
  return facts.platform === 'linux' && Boolean(facts.appImagePath)
}

export { appImageAssetName, appImageDownloadUrl, canSelfUpdateAppImage, releaseTagForVersion }
