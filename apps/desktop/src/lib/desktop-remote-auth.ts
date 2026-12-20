import type { DesktopAuthProvider } from '@/global'

export interface RemoteAuthProviderShape {
  isPassword: boolean
  providerLabel: string
}

/** A provider's human name, falling back to its machine name. */
function providerDisplayName(provider: DesktopAuthProvider): string {
  return provider.displayName || provider.name
}

/**
 * Summarise the configured identity providers for the remote sign-in copy.
 *
 * `isPassword` is true only when EVERY provider supports a password: one
 * passwordless provider (an SSO hand-off) is enough to make a password field a dead
 * end for that route, so the screen must not offer one.
 *
 * With nothing configured the fallback label is used and no password is offered --
 * guessing "password" there would point the user at a form that cannot authenticate
 * them.
 */
export function deriveRemoteAuthProviderShape(
  providers: DesktopAuthProvider[] | null | undefined,
  fallback = 'your identity provider'
): RemoteAuthProviderShape {
  if (!providers || providers.length === 0) {
    return { isPassword: false, providerLabel: fallback }
  }

  return {
    isPassword: providers.every(provider => Boolean(provider.supportsPassword)),
    providerLabel: providers.map(providerDisplayName).join(' / ')
  }
}
