/**
 * Which update path an installed desktop app actually has.
 *
 * Three different writers can claim the same installation and today nothing
 * decides between them:
 *
 *  - the git checkout self-update (source installs only),
 *  - the staged Tauri bootstrapper (`openamer-setup.exe` in OPENAMER_HOME),
 *  - and — once the GitHub release publishes `latest.yml` — electron-updater.
 *
 * A packaged NSIS install is never a git checkout, so telling it to run
 * `openamer update` cannot work; and two updaters on one directory overwrite
 * each other. This module is the single decision point: pure, no imports, no
 * I/O, so both the main process and a test can ask it the same question.
 */

export type UpdateChannel = 'gui-feed' | 'staged-updater' | 'source-checkout' | 'unsupported'

export interface UpdateChannelFacts {
  /** `app.isPackaged`: false for `electron .` / a dev run from source. */
  isPackaged: boolean
  /** `resources/app-update.yml` exists (electron-builder writes it from build.publish). */
  hasAppUpdateYml: boolean
  /** A staged `openamer-setup.exe` is present in OPENAMER_HOME. */
  hasStagedUpdater: boolean
  /** The update root is a git checkout, i.e. the source-sync path can run. */
  hasGitCheckout: boolean
}

/**
 * Precedence, highest first:
 *
 *  1. Packaged + app-update.yml -> the feed (the only path that replaces an
 *     installed build).
 *  2. Packaged + staged bootstrapper -> staged updater.
 *  3. Not packaged + git checkout -> source checkout.
 *  4. Everything else -> unsupported (say so instead of guessing a command).
 */
export function decideUpdateChannel(facts: UpdateChannelFacts): UpdateChannel {
  if (facts.isPackaged) {
    if (facts.hasAppUpdateYml) {
      return 'gui-feed'
    }

    if (facts.hasStagedUpdater) {
      return 'staged-updater'
    }

    return 'unsupported'
  }

  return facts.hasGitCheckout ? 'source-checkout' : 'unsupported'
}

/** One line a log or an overlay can show without re-deriving the rules. */
export function describeUpdateChannel(channel: UpdateChannel): string {
  switch (channel) {
    case 'gui-feed':
      return 'updates come from the release feed'

    case 'staged-updater':
      return 'updates come from a staged installer'

    case 'source-checkout':
      return 'updates apply to a source checkout'

    default:
      return 'no update path'
  }
}
