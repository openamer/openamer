/**
 * windows-updater-download.ts — fetch the staged setup binary for a CLI install.
 *
 * `resolveUpdaterBinary()` looks for OPENAMER_HOME/openamer-setup.exe, which the
 * Tauri installer copies there on install. A Windows install created from the
 * command line (`openamer desktop`, `openamer update`) never runs that
 * installer, so the file is missing and the update button falls back to the
 * "update from your terminal" card — a dead end, because `openamer update` from
 * that terminal refuses while the app holds the venv shim.
 *
 * The daily release publishes the same setup window as
 * `OpenAmer-Setup-<yymmdd>-win-x64.exe`. The desktop downloads it, stages it at
 * the path resolveUpdaterBinary() reads, and the normal hand-off continues.
 * Pure helpers live here so they are unit-testable without electron.
 */

import { releaseTagForVersion } from './linux-appimage-update'

function windowsUpdaterAssetName(version: string): string {
  const tag = releaseTagForVersion(version)

  if (!tag) {
    return ''
  }

  return `OpenAmer-Setup-${tag.slice(1)}-win-x64.exe`
}

function windowsUpdaterDownloadUrl(version: string): string {
  const tag = releaseTagForVersion(version)

  if (!tag) {
    return ''
  }

  return `https://github.com/openamer/openamer/releases/download/${tag}/${windowsUpdaterAssetName(version)}`
}

export { windowsUpdaterAssetName, windowsUpdaterDownloadUrl }
