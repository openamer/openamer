/**
 * linux-package-update.ts — reinstall the .deb/.rpm package an install came from.
 *
 * `applyUpdatesPosixInApp` rebuilds `release/linux-unpacked` and can only swap
 * the GUI when the running binary lives there (or when it is an AppImage, which
 * replaces itself). A .deb/.rpm install lives under /opt and belongs to the
 * package manager, so the update ends in `guiSkew`: backend new, GUI old.
 *
 * The package manager owns those files: download the new package from the
 * release and hand it to `pkexec dpkg -i` / `pkexec rpm -U` (polkit raises the
 * desktop auth prompt). The pure helpers live here so they are unit-testable.
 */

import { releaseTagForVersion } from './linux-appimage-update'

type LinuxPackageKind = 'deb' | 'rpm'

function linuxPackageAssetName(version: string, kind: LinuxPackageKind): string {
  return kind === 'deb'
    ? `OpenAmer-${version}-linux-amd64.deb`
    : `OpenAmer-${version}-linux-x86_64.rpm`
}

function linuxPackageDownloadUrl(version: string, kind: LinuxPackageKind): string {
  const tag = releaseTagForVersion(version)

  if (!tag) {
    return ''
  }

  return `https://github.com/openamer/openamer/releases/download/${tag}/${linuxPackageAssetName(version, kind)}`
}

/** Arguments pkexec runs to reinstall the downloaded package. */
function linuxPackageInstallArgs(kind: LinuxPackageKind, packagePath: string): string[] {
  return kind === 'deb' ? ['dpkg', '-i', packagePath] : ['rpm', '-U', '--replacepkgs', packagePath]
}

/**
 * Which package manager owns the running executable. `dpkg-query -S` / `rpm -qf`
 * answer that directly, so this works whatever the package is called.
 */
function detectLinuxPackageKind(
  execPath: string,
  run: (command: string, args: string[]) => boolean
): LinuxPackageKind | null {
  if (run('dpkg-query', ['-S', execPath])) {
    return 'deb'
  }

  if (run('rpm', ['-qf', execPath])) {
    return 'rpm'
  }

  return null
}

export { detectLinuxPackageKind, linuxPackageAssetName, linuxPackageDownloadUrl, linuxPackageInstallArgs }
export type { LinuxPackageKind }
