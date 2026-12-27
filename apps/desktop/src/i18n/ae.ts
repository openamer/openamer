import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ae — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ae = defineLocale({
  menu: {
    file: 'File',
    view: 'View',
    agent: 'Agent',
    help: 'Help',
    newSession: 'New session',
    settings: 'Settings',
    sidebar: 'Sidebar',
    fileBrowser: 'File browser',
    layoutEditor: 'Layout editor',
    skills: 'Skills',
    cron: 'Scheduled jobs',
    profiles: 'Profiles',
    agents: 'Agents',
    artifacts: 'Artifacts',
    keybinds: 'Keyboard shortcuts',
    about: 'About OpenAmer',
    search: 'Search',
    language: 'Language',
    theme: 'Theme',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeSystem: 'System'
  },
  common: {
    apply: 'Apply',
    back: 'Back',
    save: 'Save',
    saving: 'Saving…',
    cancel: 'Cancel',
    change: 'Change',
    choose: 'Choose',
    clear: 'Clear',
    close: 'Close',
    collapse: 'Collapse',
    confirm: 'Confirm',
    connect: 'Connect',
    connecting: 'Connecting',
    continue: 'Continue',
    copied: 'Copied',
    copy: 'Copy',
    copyFailed: 'Copy failed',
    delete: 'Delete',
    docs: 'Docs',
    done: 'Done',
    error: 'Error',
    expand: 'Expand',
    failed: 'Failed',
    formatJson: 'Format JSON',
    free: 'Free',
    loading: 'Loading…',
    notSet: 'Not set',
    refresh: 'Refresh',
    remove: 'Remove',
    replace: 'Replace',
    retry: 'Retry',
    run: 'Run',
    send: 'Send',
    set: 'Set',
    skip: 'Skip',
    update: 'Update',
    tryHint: term => `Try “${term}”`,
    on: 'On',
    off: 'Off'
  },
  fileMenu: {
    revealFinder: 'Reveal in Finder',
    revealExplorer: 'Reveal in File Explorer',
    revealFileManager: 'Open Containing Folder',
    revealInSidebar: 'Reveal in filetree',
    copyPath: 'Copy Path',
    copyRelativePath: 'Copy Relative Path',
    rename: 'Rename…',
    delete: 'Delete',
    renameTitle: 'Rename',
    renameLabel: 'New name',
    deleteTitle: name => `Delete ${name}?`,
    deleteBody: 'It will be moved to the Trash — you can restore it from there.',
    pathCopied: 'Path copied'
  },
  boot: {
    ready: 'OpenAmer Desktop is ready',
    desktopBootFailedWithMessage: message => `Desktop boot failed: ${message}`,
    steps: {
      connectingGateway: 'Connecting live desktop gateway',
      loadingSettings: 'Loading OpenAmer settings',
      loadingSessions: 'Loading recent sessions',
      startingDesktopConnection: 'Starting desktop connection',
      startingOpenAmerDesktop: 'Starting OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmer background process exited.',
      backgroundExitedDuringStartup: 'OpenAmer background process exited during startup.',
      backendStopped: 'Backend stopped',
      desktopBootFailed: 'Desktop boot failed',
      gatewayConnectionLost: 'Lost connection to the gateway',
      gatewaySignInRequired: 'Gateway sign-in required',
      ipcBridgeUnavailable: 'Desktop IPC bridge is unavailable.'
    },
    failure: {
      title: "OpenAmer couldn't start",
      description:
        "The background gateway didn't come up. Try one of the recovery steps below. Nothing here deletes your chats or settings.",
      remoteTitle: 'Remote gateway sign-in required',
      remoteDescription:
        'Your remote gateway session has expired. Sign in again to reconnect. Nothing here deletes your chats or settings.',
      retry: 'Retry',
      repairInstall: 'Repair install',
      useLocalGateway: 'Use local gateway',
      gatewaySettings: 'Gateway settings',
      back: 'Back',
      openLogs: 'Open logs',
      repairHint: 'Repair re-runs the installer and can take a few minutes on a fresh machine.',
      remoteSignInHint: signInLabel =>
        `Signs out of the saved remote browser session, then opens ${signInLabel}. Use local gateway to switch to the bundled backend instead.`,
      signOutAndSignIn: 'Sign out & sign in',
      remoteFailureHint: 'Check the gateway URL and sign-in under Gateway settings, or switch to the local gateway.',
      hideRecentLogs: 'Hide recent logs',
      showRecentLogs: 'Show recent logs',
      signedInTitle: 'Signed in',
      signedInMessage: 'Reconnecting to the remote gateway…',
      signInIncompleteTitle: 'Sign-in incomplete',
      signInIncompleteMessage: 'The login window closed before authentication finished.',
      signInFailed: 'Sign-in failed',
      signInToRemoteGateway: 'Sign in to remote gateway',
      signInWithProvider: provider => `Sign in with ${provider}`,
      identityProvider: 'your identity provider'
    }
  },
  notifications: {
    region: 'Notifications',
    hide: 'Hide',
    show: 'Show',
    more: count => `${count} more ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Clear all',
    dismiss: 'Dismiss notification',
    details: 'Details',
    copyDetail: 'Copy detail',
    copyDetailFailed: 'Could not copy notification detail',
    backendOutOfDateTitle: 'Backend out of date',
    backendOutOfDateMessage:
      'Your OpenAmer backend is older than this desktop build and may not work correctly. Update to align them.',
    installMethodUnsupportedTitle: 'Unsupported install method',
    updateOpenAmer: 'Update OpenAmer',
    updateReadyTitle: 'Update ready',
    updateReadyMessage: count => `${count} new change${count === 1 ? '' : 's'} available.`,
    seeWhatsNew: "See what's new",
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT needs ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs rejected the API key (401).',
      gatewayAuthFailed: 'Gateway authentication failed — check your API_SERVER_KEY.',
      methodNotAllowed:
        'The desktop backend rejected that request (405 Method Not Allowed). Try restarting OpenAmer Desktop.',
      microphonePermission: 'Microphone permission was denied.',
      openaiRejectedApiKey: 'OpenAI rejected the API key.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI rejected the API key (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS needs VOICE_TOOLS_OPENAI_KEY or OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Configure speech-to-text to use voice mode.',
      couldNotStartSession: 'Could not start voice session',
      microphoneAccessDenied: 'Microphone access denied.',
      microphoneConstraintsUnsupported: 'Microphone constraints are not supported by this device.',
      microphoneFailed: 'Microphone failed',
      microphoneInUse: 'Microphone is already in use by another app.',
      microphonePermissionDenied: 'Microphone permission was denied.',
      microphoneStartFailed: 'Could not start microphone recording.',
      microphoneUnsupported: 'This runtime does not support microphone recording.',
      noMicrophone: 'No microphone was found.',
      noSpeechDetected: 'No speech detected',
      playbackFailed: 'Voice playback failed',
      recordingFailed: 'Voice recording failed',
      transcriptionFailed: 'Voice transcription failed',
      transcriptionUnavailable: 'Voice transcription is not available yet.',
      tryRecordingAgain: 'Try recording again.',
      unavailable: 'Voice unavailable'
    },
    native: {
      approvalTitle: 'Approval needed',
      approveAction: 'Approve',
      rejectAction: 'Reject',
      inputTitle: 'Input needed',
      inputBody: 'OpenAmer is waiting for your response.',
      turnDoneTitle: 'OpenAmer finished',
      turnDoneBody: 'The response is ready.',
      turnErrorTitle: 'Turn failed',
      backgroundDoneTitle: 'Background task finished',
      backgroundFailedTitle: 'Background task failed',
      creditsTitle: 'Credits'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Software rendering active — remote display detected (${reason}). GPU acceleration is disabled to prevent flickering.`
  },
  billingBlock: {
    titleOpenamer: 'Out of OpenAmer credits',
    titleProvider: provider => `Out of credits — ${provider}`,
    fallbackMessage: 'Your account is out of credits. Add credits to keep going.',
    openBilling: 'Open billing',
    addCredits: 'Add credits',
    dismiss: 'Dismiss'
  },
  titlebar: {
    minimize: 'Minimize',
    maximize: 'Maximize',
    closeWindow: 'Close',
    hideSidebar: 'Hide sidebar',
    showSidebar: 'Show sidebar',
    search: 'Search',
    searchTitle: 'Search sessions, views, and actions',
    swapSidebarSides: 'Swap sidebar sides',
    swapSidebarSidesTitle: 'Swap the sessions and file browser sides',
    hideRightSidebar: 'Hide right sidebar',
    showRightSidebar: 'Show right sidebar',
    muteHaptics: 'Mute haptics',
    unmuteHaptics: 'Unmute haptics',
    openSettings: 'Open settings',
    openStarmap: 'Open memory graph',
    openKeybinds: 'Keyboard shortcuts',
    layoutEditor: 'Layout editor',
    layoutEditorTitle: 'Layout editor — ⌘-click resets the layout'
  },
  keybinds: {
    title: 'Keyboard shortcuts',
    subtitle: open => `Click a shortcut to rebind it · ${open} reopens this panel.`,
    search: 'Search shortcuts…',
    rebind: 'Rebind',
    reset: 'Reset to default',
    resetAll: 'Reset all',
    pressKey: 'Press a key…',
    set: 'set',
    conflictWith: label => `Also bound to “${label}”`,
    categories: {
      composer: 'Composer',
      profiles: 'Profiles',
      session: 'Session',
      navigation: 'Navigation',
      view: 'View'
    },
    actions: {
      'keybinds.openPanel': 'Open keyboard shortcuts',
      'nav.commandPalette': 'Open command palette',
      'nav.commandCenter': 'Open command center',
      'nav.settings': 'Open settings',
      'nav.profiles': 'Open profiles',
      'nav.skills': 'Open skills',
      'nav.messaging': 'Open messaging',
      'nav.artifacts': 'Open artifacts',
      'nav.cron': 'Open scheduled jobs',
      'nav.agents': 'Open agents',
      'session.new': 'New session',
      'session.newTab': 'New session tab',
      'session.newWindow': 'New window',
      'session.next': 'Next session',
      'session.prev': 'Previous session',
      'session.slot.1': 'Switch to recent session 1',
      'session.slot.2': 'Switch to recent session 2',
      'session.slot.3': 'Switch to recent session 3',
      'session.slot.4': 'Switch to recent session 4',
      'session.slot.5': 'Switch to recent session 5',
      'session.slot.6': 'Switch to recent session 6',
      'session.slot.7': 'Switch to recent session 7',
      'session.slot.8': 'Switch to recent session 8',
      'session.slot.9': 'Switch to recent session 9',
      'session.focusSearch': 'Search sessions',
      'session.togglePin': 'Pin / unpin current session',
      'workspace.newWorktree': 'New worktree',
      'composer.focus': 'Focus composer',
      'composer.modelPicker': 'Open model picker',
      'composer.voice': 'Start / stop voice conversation',
      'view.toggleSidebar': 'Toggle sessions sidebar',
      'view.toggleRightSidebar': 'Toggle file browser',
      'view.toggleReview': 'Toggle review pane',
      'view.showFiles': 'Show file browser',
      'view.showTerminal': 'Toggle terminal',
      'view.newTerminal': 'New terminal',
      'view.nextTerminal': 'Next terminal',
      'view.prevTerminal': 'Previous terminal',
      'view.closeTerminal': 'Close terminal',
      'view.terminalSelection': 'Send terminal selection to composer',
      'view.closeTab': 'Close tab',
      'view.reopenTab': 'Reopen closed tab',
      'view.flipPanes': 'Swap sidebar sides',
      'appearance.toggleMode': 'Toggle light / dark',
      'profile.default': 'Switch to default profile',
      'profile.switch.1': 'Switch to profile 1',
      'profile.switch.2': 'Switch to profile 2',
      'profile.switch.3': 'Switch to profile 3',
      'profile.switch.4': 'Switch to profile 4',
      'profile.switch.5': 'Switch to profile 5',
      'profile.switch.6': 'Switch to profile 6',
      'profile.switch.7': 'Switch to profile 7',
      'profile.switch.8': 'Switch to profile 8',
      'profile.switch.9': 'Switch to profile 9',
      'profile.switch.10': 'Switch to profile 10',
      'profile.switch.11': 'Switch to profile 11',
      'profile.switch.12': 'Switch to profile 12',
      'profile.switch.13': 'Switch to profile 13',
      'profile.switch.14': 'Switch to profile 14',
      'profile.switch.15': 'Switch to profile 15',
      'profile.switch.16': 'Switch to profile 16',
      'profile.switch.17': 'Switch to profile 17',
      'profile.switch.18': 'Switch to profile 18',
      'profile.next': 'Next profile',
      'profile.prev': 'Previous profile',
      'profile.toggleAll': 'Toggle all-profiles view',
      'profile.create': 'Create profile',
      'composer.send': 'Send message',
      'composer.newline': 'Insert newline',
      'composer.steer': 'Steer the running turn',
      'composer.queue': 'Queue message',
      'composer.sendQueued': 'Send next queued turn',
      'composer.mention': 'Reference files, folders, URLs',
      'composer.slash': 'Slash command palette',
      'composer.help': 'Quick help',
      'composer.history': 'Cycle popover / history',
      'composer.cancel': 'Close popover · cancel run'
    }
  },
  language: {
    label: 'Language',
    description: 'Choose the language for the desktop interface.',
    saving: 'Saving language…',
    saveError: 'Language update failed',
    switchTo: 'Switch language',
    searchPlaceholder: 'Search languages…',
    noResults: 'No languages found'
  },
  settings: {
    closeSettings: 'Close settings',
    exportConfig: 'Export config',
    importConfig: 'Import config',
    resetToDefaults: 'Reset to defaults',
    resetConfirm: 'Reset all settings to OpenAmer defaults?',
    exportFailed: 'Export failed',
    resetFailed: 'Reset failed',
    nav: {
      groups: {
        chat: 'Chat & answers',
        connect: 'Access & keys',
        behavior: 'Behavior',
        surface: 'Interface',
        system: 'System'
      },
      appearanceViews: {
        display: 'Display',
        language: 'Language',
        pet: 'Companion',
        theme: 'Theme'
      },
      modelViews: {
        main: 'Main model',
        fallback: 'Fallback models',
        auxiliary: 'Auxiliary models',
        subagents: 'Subagents',
        moa: 'Mixture of Agents'
      },
      providers: 'Providers',
      providerAccounts: 'Accounts',
      providerApiKeys: 'API keys',
      providerCustomEndpoints: 'Custom Endpoints',
      gateway: 'Gateway',
      apiKeys: 'Tools & Keys',
      keybinds: 'Keyboard Shortcuts',
      keysTools: 'Tools',
      keysSettings: 'Settings',
      mcp: 'MCP',
      archivedChats: 'Archived Chats',
      about: 'About',
      billing: 'Billing',
      notifications: 'Notifications',
      plugins: 'Plugins'
    },
    plugins: {
      title: 'Desktop plugins',
      blurb:
        'UI extensions loaded into this app — bundled with the build, or dropped into the desktop-plugins folder (including ones OpenAmer writes). Disabling unloads a plugin live and survives restarts.',
      count: n => `${n} installed`,
      openFolder: 'Open plugins folder',
      manage: 'Manage agent plugins',
      rescan: 'Rescan',
      reveal: 'Reveal in file manager',
      enable: 'Enable',
      disable: 'Disable',
      failed: 'failed',
      empty: 'No desktop plugins installed yet.',
      kinds: {
        bundled: 'bundled',
        disk: 'on disk',
        runtime: 'runtime'
      }
    },
    notifications: {
      title: 'Notifications',
      intro:
        'Native desktop notifications, separate from in-app toasts. These are device-local — each computer keeps its own settings.',
      enableAll: 'Enable notifications',
      enableAllDesc: 'Master switch. Turn this off to silence every notification below.',
      focusedHint: 'Completion alerts only fire while OpenAmer is in the background.',
      kinds: {
        approval: {
          label: 'Approval needed',
          description: 'A command is waiting for you to approve or reject it.'
        },
        input: {
          label: 'Input needed',
          description: 'OpenAmer asked a question or needs a password or secret.'
        },
        turnDone: {
          label: 'Response ready',
          description: 'A turn finished while OpenAmer was in the background.'
        },
        turnError: {
          label: 'Turn failed',
          description: 'A turn ended with an error.'
        },
        backgroundDone: {
          label: 'Background task finished',
          description: 'A backgrounded terminal command completed.'
        },
        credits: {
          label: 'Credit alerts',
          description: 'Credit access is paused or restored.'
        }
      },
      test: 'Send test notification',
      testTitle: 'OpenAmer',
      testBody: 'Notifications are working.',
      testSent: 'Test sent. If nothing appears, check your OS notification permissions and Focus/Do Not Disturb.',
      testUnsupported: 'This system does not support native notifications.',
      completionSoundTitle: 'Completion Sound',
      completionSoundDesc: 'Plays when an agent turn finishes. Pick a preset and preview it here.',
      completionSoundPreview: 'Preview'
    },
    sections: {
      model: 'Model',
      chat: 'Chat',
      appearance: 'Appearance',
      workspace: 'Workspace',
      safety: 'Safety',
      memory: 'Memory & Context',
      voice: 'Voice',
      advanced: 'Advanced'
    },
    searchPlaceholder: {
      about: 'About OpenAmer Desktop',
      config: 'Search settings...',
      gateway: 'Gateway connection...',
      keys: 'Search API keys...',
      mcp: 'Search MCP servers...',
      sessions: 'Search archived sessions...'
    },
    modeOptions: {
      light: {
        label: 'Light',
        description: 'Bright desktop surfaces'
      },
      dark: {
        label: 'Dark',
        description: 'Low-glare workspace'
      },
      system: {
        label: 'System',
        description: 'Follow OS appearance'
      }
    },
    customEndpoints: {
      title: 'Custom Endpoints',
      delete: 'Delete endpoint',
      emptyTitle: 'No custom endpoints',
      emptyDesc: 'Add an OpenAI-compatible endpoint below.',
      providerId: 'Provider ID',
      endpointUrl: 'Endpoint URL',
      defaultModel: 'Default Model',
      apiKey: 'API Key',
      useForNewChats: 'Use for new chats',
      discover: 'Discover models',
      newEndpoint: 'New endpoint'
    },
    computerUse: {
      checking: 'Checking Computer Use status…',
      installHint: 'Install the cua-driver backend below to drive this machine.',
      screenRecording: 'Screen Recording',
      driverHealth: 'Driver health',
      ready: 'Computer Use is ready. Ask the agent to capture an app and click around.'
    },
    uninstall: {
      dangerZone: 'Danger zone',
      confirm: 'Confirm uninstall',
      action: 'Uninstall OpenAmer',
      guiTitle: 'Uninstall Chat GUI only',
      guiDesc: 'Remove this desktop app. The OpenAmer agent, your config, and chats all stay.',
      guiConsequence: 'the desktop Chat GUI (this app and its data)',
      liteTitle: 'Uninstall GUI + agent, keep my data',
      liteDesc: 'Remove the app and the OpenAmer agent, but keep config, chats, and secrets for a future reinstall.',
      liteConsequence: 'the Chat GUI and the OpenAmer agent (config, chats, and secrets are kept)',
      fullTitle: 'Uninstall everything',
      fullDesc: 'Remove the app, the agent, and all user data - config, chats, scheduled jobs, secrets, logs.',
      fullConsequence: 'EVERYTHING - the Chat GUI, the OpenAmer agent, and all of your config, chats, secrets, and logs'
    },
    billingUi: {
      threshold: 'Threshold',
      thresholdAria: 'Auto-refill threshold',
      reloadTo: 'Reload to',
      reloadToAria: 'Auto-refill reload-to amount',
      turnOffQuestion: 'Turn off auto-refill?',
      turnOff: 'Turn off',
      disable: 'Disable',
      openVerification: 'Open verification page',
      dismiss: 'Dismiss',
      waiting: 'Waiting for verification link…',
      verifyToContinue: 'Verify to continue',
      openPortal: 'Open portal',
      currentPlan: 'Current plan',
      scheduled: 'Scheduled',
      downgrade: 'Downgrade',
      backToBilling: 'Back to billing',
      plans: 'Plans',
      noPlans: 'No plans are available to change to right now.',
      tryAgain: 'Try again'
    },
    memoryProvider: {
      loadFailed: error => `Memory provider settings failed to load: ${error}`,
      retry: 'Retry',
      loading: 'Loading memory provider settings...',
      settingsTitle: label => `${label} settings`,
      pillSet: label => `${label} set`,
      pillUnset: label => `${label} not set`,
      fullConfig: 'Full config…'
    },
    appearance: {
      title: 'Appearance',
      intro:
        'These are desktop-only display preferences. Mode controls brightness; theme controls the accent palette and chat surface styling.',
      colorMode: 'Color Mode',
      colorModeDesc: 'Pick a fixed mode or let OpenAmer follow your system setting.',
      toolViewTitle: 'Tool Call Display',
      toolViewDesc: 'Product hides raw tool payloads; Technical shows full input/output.',
      uiScaleTitle: 'UI Scale',
      uiScaleDesc: (percent: number) =>
        `Scales text and controls across the whole app. Cmd/Ctrl with +, - and 0 also works. Current: ${percent}%.`,
      translucencyTitle: 'Window Translucency',
      translucencyDesc: 'See your desktop through the whole window. macOS and Windows only.',
      backdropTitle: 'Chat Backdrop',
      backdropDesc: 'The faint statue image behind the conversation.',
      embedsTitle: 'Inline Embeds',
      embedsDesc:
        'Rich previews load from third-party sites (YouTube, X, …). Ask shows a placeholder until you allow each one; Always loads them automatically; Off keeps plain links.',
      embedsAsk: 'Ask',
      embedsAlways: 'Always',
      embedsOff: 'Off',
      embedsReset: (count: number) => `Reset ${count} allowed ${count === 1 ? 'service' : 'services'}`,
      product: 'Product',
      productDesc: 'Human-friendly tool activity with concise summaries.',
      technical: 'Technical',
      technicalDesc: 'Include raw tool args/results and low-level details.',
      themeTitle: 'Theme',
      themeDescriptions: {
        cyberpunk: 'Neon green on black — matrix terminal',
        ember: 'Warm crimson and bronze — forge vibes',
        midnight: 'Deep blue-violet with cool accents',
        mono: 'Clean grayscale — minimal and focused',
        openamer: 'Glass neutrals with OpenAmer blue accents',
        'openamer-2026': 'Neutral greys, near-black actions, pill composer — the 2026 standard',
        'openamer-2027': 'Layered paper canvas, obsidian dark, one blue signal — the 2027 standard',
        slate: 'Cool slate blue — focused developer theme'
      },
      themeDesc: 'Desktop palettes only. The selected mode is applied on top.',
      themeSearchPlaceholder: 'Search your themes or the VS Code Marketplace…',
      themeMarketplaceTag: 'From the VS Code Marketplace',
      themeProfileNote: profile => `Saved for the ${profile} profile — each profile keeps its own theme.`,
      installTitle: 'Install from VS Code',
      installDesc:
        'Paste a Marketplace extension id (e.g. dracula-theme.theme-dracula) to convert its color theme into a desktop palette.',
      installPlaceholder: 'publisher.extension',
      installButton: 'Install',
      installing: 'Installing…',
      installError: 'Could not install that theme.',
      installed: name => `Installed “${name}”.`,
      removeTheme: 'Remove theme',
      importedBadge: 'Imported',
      pet: {
        title: 'Pet',
        intro:
          'Adopt an animated petdex mascot that floats over the app and reacts to what OpenAmer is doing — running while tools execute, celebrating on success, sulking on errors.',
        restartHint:
          'Pets need a quick restart — the running app started before this feature was added. Quit and reopen OpenAmer, then come back here.',
        on: 'On',
        off: 'Off',
        scaleTitle: 'Size',
        scaleDesc: 'Resize the floating mascot. Applies everywhere instantly.',
        roamTitle: 'Roam',
        roamDesc: 'Let the pet wander the window on its own while idle.',
        chooseTitle: 'Choose a pet',
        chooseDesc: 'Picking one installs it (if needed) and makes it active.',
        searchPlaceholder: 'Search pets…',
        unreachable: "Couldn't reach the petdex gallery. Check your connection and reopen this page.",
        noMatch: query => `No pets match "${query}".`,
        installedTag: 'installed',
        generatedTag: 'Generated',
        countCapped: (cap, total) => `Showing ${cap} of ${total} — type to narrow it down.`,
        count: n => `${n} pet${n === 1 ? '' : 's'}.`,
        uninstall: name => `Uninstall ${name}`,
        delete: name => `Delete ${name}`,
        deleteTitle: name => `Delete ${name}?`,
        deleteBody: "This permanently deletes the pet — it can't be reinstalled.",
        deleteConfirm: 'Delete',
        rename: name => `Rename ${name}`,
        renameTitle: 'Rename pet',
        renamePlaceholder: 'Name your pet',
        renameSave: 'Save',
        exportPet: name => `Export ${name}`,
        adoptFailed: slug => `Could not adopt ${slug}`,
        uninstallFailed: slug => `Could not uninstall ${slug}`,
        renameFailed: slug => `Could not rename ${slug}`,
        exportFailed: slug => `Could not export ${slug}`,
        noneAvailable: 'No pets available to turn on right now.',
        turnOnFailed: 'Could not turn the pet on.',
        turnOffFailed: 'Could not turn the pet off.'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Desktop',
      version: value => `Version ${value}`,
      versionUnavailable: 'Version unavailable',
      updates: 'Updates',
      checkNow: 'Check now',
      checking: 'Checking…',
      seeWhatsNew: "See what's new",
      updateNow: 'Update now',
      releaseNotes: 'Release notes',
      onLatest: "You're on the latest version.",
      installing: 'An update is currently installing.',
      cantUpdate: "This build can't update itself from inside the app.",
      cantReach: "We couldn't reach the update server.",
      tapCheck: 'Tap "Check now" to look for updates.',
      updateReady: count => `A new update is ready (${count} change${count === 1 ? '' : 's'} included).`,
      lastChecked: age => `Last checked ${age}`,
      justNowSuffix: ' · just now',
      automaticUpdates: 'Automatic updates',
      automaticUpdatesDesc:
        'OpenAmer checks for updates automatically in the background and lets you know when one is ready.',
      branchCommit: (branch, commit) => `Branch ${branch} · Commit ${commit}`,
      never: 'never',
      justNow: 'just now',
      minAgo: count => `${count} min ago`,
      hoursAgo: count => `${count} hours ago`,
      daysAgo: count => `${count} days ago`
    },
    config: {
      none: 'None',
      noneParen: '(none)',
      builtinOnly: 'Built-in only',
      notSet: 'Not set',
      commaSeparated: 'comma-separated values',
      loading: 'Loading OpenAmer configuration...',
      emptyTitle: 'Nothing to configure',
      emptyDesc: 'This section has no adjustable settings.',
      failedLoad: 'Settings failed to load',
      autosaveFailed: 'Autosave failed',
      imported: 'Config imported',
      invalidJson: 'Invalid config JSON',
      keepAwakeTitle: 'Keep computer awake',
      keepAwakeDesc: 'Stop this machine from sleeping so long or overnight runs keep going. The display can still dim.'
    },
    credentials: {
      pasteKey: 'Paste key',
      pasteLabelKey: label => `Paste ${label} key`,
      optional: 'Optional',
      enterValueFirst: 'Enter a value first.',
      couldNotSave: 'Could not save credential.',
      remove: 'Remove',
      getKey: 'Get a key',
      saving: 'Saving'
    },
    envActions: {
      actionsFor: label => `Actions for ${label}`,
      credentialActions: 'Credential actions',
      manageInKeys: 'Manage in API Keys',
      docs: 'Docs',
      hideValue: 'Hide value',
      revealValue: 'Reveal value',
      replace: 'Replace',
      set: 'Set',
      clear: 'Clear'
    },
    gateway: {
      loading: 'Loading gateway settings...',
      unavailableTitle: 'Gateway settings unavailable',
      unavailableDesc: 'The desktop IPC bridge does not expose gateway settings.',
      title: 'Gateway Connection',
      envOverride: 'env override',
      intro:
        'OpenAmer Desktop starts its own local gateway by default. Use a remote gateway when you want this app to control an already-running OpenAmer backend on another machine or behind a trusted proxy. Pick a profile below to give it its own remote host.',
      appliesTo: 'Applies to',
      allProfiles: 'All profiles',
      defaultConnection: 'Default connection for every profile that has no override of its own.',
      profileConnection: profile =>
        `Connection used only when “${profile}” is the active profile. Choose Use default gateway to remove its override.`,
      envOverrideTitle: 'Environment variables are controlling this desktop session.',
      envOverrideDesc:
        'Unset OPENAMER_DESKTOP_REMOTE_URL and OPENAMER_DESKTOP_REMOTE_TOKEN to use the saved setting below.',
      modeTitle: 'Connection mode',
      localTitle: 'Local gateway',
      localDesc: 'Start a private OpenAmer backend on localhost. This is the default and works offline.',
      inheritTitle: 'Use default gateway',
      inheritDesc: "Remove this profile's override and use the default connection.",
      remoteTitle: 'Remote gateway',
      remoteDesc: 'Connect this desktop shell to a remote OpenAmer backend.',
      remoteAuthHint: 'Hosted gateways use OAuth or a username and password; self-hosted ones may use a session token.',
      cloudTitle: 'OpenAmer Cloud',
      cloudDesc: 'Sign in once to OpenAmer Cloud and pick from the agents on your account — no URL to paste.',
      cloudSignInTitle: 'OpenAmer Cloud',
      cloudSignIn: 'Sign in to OpenAmer Cloud',
      cloudSignedIn: 'Signed in to OpenAmer Cloud',
      cloudNeedsSignIn: 'Sign in to OpenAmer Cloud to discover the agents on your account.',
      cloudSignedInDesc: 'You are signed in. Pick an agent below; the session refreshes automatically.',
      cloudAgentsTitle: 'Your agents',
      cloudOrgPickerTitle: 'Choose an organization',
      cloudOrgSelect: 'Select',
      cloudOrgChange: 'Change org',
      cloudOrgRole: role => `Role: ${role}`,
      cloudLoadingAgents: 'Loading your agents…',
      cloudNoAgents: {
        before: 'No agents found on this account. Create one in the ',
        linkText: 'OpenAmer portal',
        after: ', then refresh.'
      },
      cloudRefresh: 'Refresh',
      cloudConnect: 'Connect',
      cloudConnecting: 'Connecting…',
      cloudDiscoverFailed: 'Could not load your OpenAmer Cloud agents',
      cloudConnectFailed: 'Could not connect to that agent',
      cloudSignInFailed: 'OpenAmer Cloud sign-in failed',
      cloudSignedOutTitle: 'Signed out of OpenAmer Cloud',
      cloudSignedOutMessage: 'Cleared the OpenAmer Cloud session.',
      cloudConnectedTitle: 'Connected',
      cloudConnectedPill: 'Connected',
      cloudConnectedTo: name => `Connected to ${name}.`,
      cloudAgentProvisioning: 'Provisioning…',
      cloudStatusLabel: status => `Status: ${status}`,
      remoteUrlTitle: 'Remote URL',
      remoteUrlDesc: 'Base URL for the remote dashboard backend. Path prefixes are supported, for example /openamer.',
      probing: 'Checking how this gateway authenticates…',
      probeError: 'Could not reach this gateway yet. Check the URL — the auth method will appear once it responds.',
      signedIn: 'Signed in',
      signIn: 'Sign in',
      signOut: 'Sign out',
      signInWith: provider => `Sign in with ${provider}`,
      authTitle: 'Authentication',
      authSignedInPassword:
        'This gateway uses a username and password. You are signed in; the session refreshes automatically.',
      authSignedInOauth: 'This gateway uses OAuth. You are signed in; the session refreshes automatically.',
      authNeedsPassword: 'This gateway uses a username and password. Sign in to authorize this desktop app.',
      authNeedsOauth: provider => `This gateway uses OAuth. Sign in with ${provider} to authorize this desktop app.`,
      tokenTitle: 'Session token',
      tokenDesc: 'The dashboard session token used for REST and WebSocket access. Leave blank to keep the saved token.',
      existingToken: value => `Existing token ${value}`,
      savedToken: 'saved',
      pasteSessionToken: 'Paste session token',
      testRemote: 'Test remote',
      saveForRestart: 'Save for next restart',
      saveAndReconnect: 'Save and reconnect',
      diagnostics: 'Diagnostics',
      diagnosticsDesc: 'Reveal desktop.log in your file manager — useful when the gateway fails to start.',
      openLogs: 'Open logs',
      incompleteTitle: 'Remote gateway incomplete',
      incompleteSignIn: 'Enter a remote URL and sign in before switching to remote.',
      incompleteToken: 'Enter a remote URL and session token before switching to remote.',
      incompleteSignInTest: 'Enter a remote URL and sign in before testing.',
      incompleteTokenTest: 'Enter a remote URL and session token before testing.',
      enterUrlFirst: 'Enter a remote URL first.',
      restartingTitle: 'Gateway connection restarting',
      savedTitle: 'Gateway settings saved',
      restartingMessage: 'OpenAmer Desktop will reconnect using the saved settings — the shell stays open.',
      savedMessage: 'Saved for the next restart.',
      connectedTo: (baseUrl, version) => `Connected to ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Remote gateway reachable',
      signedOutTitle: 'Signed out',
      signedOutMessage: 'Cleared the remote gateway session.',
      failedLoad: 'Gateway settings failed to load',
      signInFailed: 'Sign-in failed',
      signOutFailed: 'Sign-out failed',
      testFailed: 'Remote gateway test failed',
      applyFailed: 'Could not apply gateway settings',
      saveFailed: 'Could not save gateway settings',
      sshTitle: 'Connect via SSH',
      sshDesc:
        'OpenAmer is launched on the remote over SSH and tunneled to this app — nothing to start or expose yourself. Requires working key-based SSH access to the host.',
      sshTrustHint: 'The first presented host key is trusted and pinned; later changes fail closed.',
      sshHostTitle: 'Host',
      sshHostDesc: 'user@host, or a Host alias from ~/.ssh/config.',
      sshHostPick: 'Select a host…',
      sshHostPickTitle: 'Host',
      sshHostPickDesc: 'A Host alias from ~/.ssh/config, or Custom to type one.',
      sshHostCustom: 'Custom (enter manually)…',
      sshUserTitle: 'User',
      sshUserDesc: 'Blank = ~/.ssh/config or your current user.',
      sshUserPlaceholder: 'from ~/.ssh/config',
      sshPortTitle: 'Port',
      sshPortDesc: 'Blank = 22 or the ~/.ssh/config port.',
      sshKeyTitle: 'Identity file',
      sshKeyDesc: 'Private key path. Blank = ssh-agent or ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer path (optional)',
      sshOpenAmerPathDesc: 'Full path to the remote openamer binary. Blank = auto-detect.',
      sshOpenAmerPathPlaceholder: 'auto-detect',
      sshTestConnection: 'Test SSH',
      sshConnect: 'Connect',
      sshButtonsHint: 'Save applies on the next launch. Connect reconnects now.',
      sshReachable: (host, platform) => `Reachable: ${host} (${platform}) — OpenAmer found`,
      sshIncompleteHost: 'Enter an SSH host before connecting.',
      sshErrUnreachable: 'Could not reach that host over SSH. Check the host, port, and your network.',
      sshErrAuth:
        'SSH authentication failed. Load your key into the ssh-agent (ssh-add) or set an IdentityFile in ~/.ssh/config — OpenAmer runs ssh non-interactively.',
      sshErrHostKey:
        'The host key has CHANGED since you last connected. Verify this is expected, then run ssh-keygen -R <host> and reconnect.',
      sshErrNotInstalled:
        'OpenAmer is not installed on the remote host. Install it there (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) or set the OpenAmer path.',
      sshErrPlatform:
        'Unsupported remote platform. OpenAmer Desktop SSH mode supports Linux, macOS, and Windows remote hosts.',
      sshErrTimeout: 'SSH connection timed out. The host may be unreachable or asleep.',
      sshErrUpdateRequired: 'Update OpenAmer on the remote host before connecting with Desktop SSH.',
      sshErrUnknown: 'SSH connection failed.'
    },
    keys: {
      loading: 'Loading API keys and credentials...',
      failedLoad: 'API keys failed to load',
      empty: 'Nothing configured in this category yet.'
    },
    mcp: {
      loading: 'Loading MCP servers...',
      failedLoad: 'MCP config failed to load',
      nameRequiredTitle: 'Name required',
      nameRequiredMessage: 'Give this MCP server a config key.',
      objectRequired: 'Server config must be a JSON object',
      invalidJson: 'Invalid MCP JSON',
      saveFailed: 'Save failed',
      removeFailed: 'Remove failed',
      gatewayUnavailableTitle: 'Gateway unavailable',
      gatewayUnavailableMessage: 'Reconnect the gateway before reloading MCP.',
      reloadedTitle: 'MCP tools reloaded',
      reloadedMessage: 'New tool schemas apply to fresh turns.',
      reloadFailed: 'MCP reload failed',
      savedTitle: 'MCP server saved',
      savedMessage: name => `${name} applies after MCP reload.`,
      newServer: 'New server',
      reload: 'Reload MCP',
      reloading: 'Reloading...',
      emptyTitle: 'No MCP servers',
      emptyDesc: 'Add a stdio or HTTP server to expose MCP tools.',
      disabled: 'disabled',
      editServer: 'Edit server',
      name: 'Name',
      serverJson: 'Server JSON',
      remove: 'Remove',
      saveServer: 'Save server',
      test: 'Test connection',
      testing: 'Testing...',
      testOk: count => `Connected — ${count} tool${count === 1 ? '' : 's'} available`,
      testFailed: 'Connection failed',
      enableServer: name => `Enable ${name}`,
      disableServer: name => `Disable ${name}`,
      serverEnabled: name => `${name} enabled — applies to new sessions.`,
      serverDisabled: name => `${name} disabled — applies to new sessions.`,
      toggleFailed: name => `Failed to toggle ${name}`,
      tabServers: 'Servers',
      tabCatalog: 'Catalog',
      catalogLoading: 'Loading MCP catalog...',
      catalogLoadFailed: 'MCP catalog failed to load',
      catalogEmpty: 'No catalog entries available.',
      catalogInstalled: 'Installed',
      catalogEnabled: 'Enabled',
      catalogNeedsInstall: 'Needs build',
      catalogInstall: 'Install',
      catalogInstalling: 'Installing...',
      catalogInstallStarted: name => `Installing ${name}... applies to new sessions when done.`,
      catalogInstallFailed: name => `Failed to install ${name}`,
      catalogEnvPrompt: name => `${name} requires credentials`,
      catalogEnvRequired: 'Fill in the required values before installing.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} enabled`,
      statusConnecting: 'Connecting…',
      statusNeedsAuth: 'Needs authentication',
      statusError: 'Error',
      statusOff: 'Off',
      allServers: 'All servers',
      authenticatedTitle: 'Authenticated',
      authenticatedMessage: (server, count) => `${server}: ${count} tools`,
      waitingForBrowser: 'Waiting for browser…',
      authenticate: 'Authenticate',
      unsavedConnect: 'Unsaved — save mcp.json to connect.',
      enableTool: tool => `Enable ${tool}`,
      disableTool: tool => `Disable ${tool}`,
      noOutput: 'No output yet.'
    },
    model: {
      loading: 'Loading model configuration...',
      appliesDesc: 'Applies to new sessions. Use the model picker in the composer to hot-swap the active chat.',
      provider: 'Provider',
      model: 'Model',
      applying: 'Applying...',
      defaultsLabel: 'Defaults',
      reasoning: 'Reasoning',
      reasoningOff: 'Off',
      defaultsFailed: 'Failed to save model defaults',
      auxiliaryTitle: 'Auxiliary models',
      resetAllToMain: 'Reset all to main',
      moaDesc:
        'Configure named presets that appear as models under the Mixture of Agents provider. The aggregator is the acting model - it runs every step of the tool loop and most of the run cost is billed to its provider.',
      staleAux: (count, names, provider) =>
        `${count} auxiliary task${count === 1 ? '' : 's'} (${names}) still run on ${provider}, not your main model.`,
      otherProviders: 'other providers',
      setDefault: 'Set default',
      addPreset: 'Add preset',
      addReference: 'Add reference model',
      aggregator: 'Aggregator',
      auxiliaryDesc: 'Helper tasks run on the main model by default. Assign a dedicated model to any task to override.',
      setToMain: 'Set to main',
      change: 'Change',
      autoUseMain: 'auto · use main model',
      providerDefault: '(provider default)',
      fallbackAdd: 'Add fallback',
      fallbackEmpty: 'No fallback models — the default model is used unless it fails.',
      notInCatalog: "isn't in this provider's model list — calls may fall back to a backup.",
      tasks: {
        vision: {
          label: 'Vision',
          hint: 'Image analysis'
        },
        web_extract: {
          label: 'Web extract',
          hint: 'Page summarization'
        },
        compression: {
          label: 'Compression',
          hint: 'Context compaction'
        },
        skills_hub: {
          label: 'Skills hub',
          hint: 'Skill search'
        },
        approval: {
          label: 'Approval',
          hint: 'Smart auto-approve'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP tool routing'
        },
        title_generation: {
          label: 'Title gen',
          hint: 'Session titles'
        },
        curator: {
          label: 'Curator',
          hint: 'Skill-usage review'
        }
      }
    },
    providers: {
      connectAccount: 'Connect an account',
      haveApiKey: 'Have an API key instead?',
      intro:
        'Sign in with a subscription — no API key to copy. OpenAmer runs the browser sign-in for you, right here in the app.',
      connected: 'Connected',
      collapse: 'Collapse',
      connectAnother: 'Connect another provider',
      otherProviders: 'Other providers',
      disconnect: 'Disconnect',
      disconnectInTerminal: 'Disconnect (runs the removal command in the terminal)',
      removeConfirm: provider => `Remove ${provider}?`,
      removeExternalGeneric: provider => `${provider} is managed by its own CLI — remove it there.`,
      removeKeyManaged: provider => `${provider} is configured from an API key. Remove it from API Keys.`,
      removeTerminalConfirm: (provider, command) =>
        `Disconnect ${provider}? This runs "${command}" in the terminal to clear the credential.`,
      removeTerminalRunning: provider => `Running ${provider} disconnect in the terminal…`,
      removedTitle: 'Account removed',
      removedMessage: provider => `${provider} was removed.`,
      failedRemove: provider => `Could not remove ${provider}`,
      noProviderKeys: 'No provider API keys available.',
      searchKeys: 'Search providers…',
      noKeysMatch: 'No providers match your search.',
      localEndpoint: {
        title: 'Local / custom endpoint',
        description: 'Point OpenAmer at any OpenAI-compatible endpoint (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Loading providers...'
    },
    sessions: {
      loading: 'Loading archived sessions…',
      archivedTitle: 'Archived sessions',
      archivedIntro:
        'Archived chats are hidden from the sidebar but keep all their messages. Ctrl/⌘-click a chat in the sidebar to archive it.',
      emptyArchivedTitle: 'Nothing archived',
      emptyArchivedDesc: 'Archive a chat to hide it here.',
      unarchive: 'Unarchive',
      deletePermanently: 'Delete permanently',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Restored',
      deleteConfirm: title => `Permanently delete "${title}"? This cannot be undone.`,
      autoArchiveTitle: 'Auto-archive stale chats',
      autoArchiveDesc:
        "Automatically archive chats you haven't touched in a while. Pinned chats are never archived, and nothing is deleted — archived chats just move here.",
      autoArchiveDaysLabel: 'Archive after',
      autoArchiveDaysUnit: 'days of inactivity',
      autoArchiveFailed: 'Could not update auto-archive',
      defaultDirTitle: 'Default project directory',
      defaultDirDesc:
        'New sessions start in this folder unless you pick another. Leave it unset to use your home directory.',
      defaultDirUpdated: 'Default project directory updated — start a new chat (Ctrl/⌘+N) for it to take effect',
      defaultsTo: label => `Defaults to ${label}.`,
      change: 'Change',
      choose: 'Choose',
      clear: 'Clear',
      notSet: 'Not set',
      failedLoad: 'Could not load archived sessions',
      unarchiveFailed: 'Unarchive failed',
      deleteFailed: 'Delete failed',
      updateDirFailed: 'Could not update default directory',
      clearDirFailed: 'Could not clear default directory'
    },
    toolsets: {
      loadingConfig: 'Loading configuration',
      savedTitle: 'Credential saved',
      savedMessage: key => `${key} updated.`,
      removedTitle: 'Credential removed',
      removedMessage: key => `${key} removed.`,
      failedSave: key => `Failed to save ${key}`,
      failedRemove: key => `Failed to remove ${key}`,
      failedReveal: key => `Failed to reveal ${key}`,
      removeConfirm: key => `Remove ${key} from .env?`,
      set: 'Set',
      notSet: 'Not set',
      selectedTitle: 'Provider selected',
      selectedMessage: provider => `${provider} is now active.`,
      failedSelect: provider => `Failed to select ${provider}`,
      failedLoad: 'Tool configuration failed to load',
      noProviderOptions: 'This toolset has no provider options — enable it and it works with your current setup.',
      noProviders: 'No providers are available for this toolset right now.',
      ready: 'Ready',
      needsSignIn: 'Needs sign-in',
      needsSetup: 'Needs setup',
      openamerIncluded: 'Included with a OpenAmer subscription — sign in to OpenAmer Portal to activate.',
      openamerAuthNeededTitle: 'Sign in to OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} is saved but won't activate until you sign in to OpenAmer Portal.`,
      openamerAuthSignIn: 'Sign in',
      openamerAuthDoneTitle: 'OpenAmer Portal connected',
      openamerAuthDoneMessage: 'Your subscription backends are now active.',
      openamerAuthFailed: 'OpenAmer Portal sign-in did not complete',
      noApiKeyRequired: 'No API key required.',
      postSetupHint: step =>
        `This backend needs a one-time install (${step}). Runs on this machine — may take a few minutes.`,
      postSetupInstalledHint: 'Installed. Re-run setup only if something is broken.',
      postSetupRun: 'Run setup',
      postSetupRerun: 'Re-run setup',
      postSetupInstalled: 'Installed',
      postSetupRunning: 'Installing…',
      postSetupStarting: 'Starting…',
      postSetupCompleteTitle: 'Setup complete',
      postSetupCompleteMessage: step => `${step} installed.`,
      postSetupErrorTitle: 'Setup finished with errors',
      postSetupErrorMessage: step => `Check the ${step} log.`,
      postSetupFailed: step => `Failed to run ${step} setup`,
      webSearchActive: backend => `Search: ${backend}`,
      webExtractActive: backend => `Extract: ${backend}`,
      webCapabilityUnset: 'not set',
      webUseForSearch: 'Use for Search',
      webUseForExtract: 'Use for Extract',
      webUsedForSearch: 'Search backend',
      webUsedForExtract: 'Extract backend',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} now handles web ${capability}.`,
      failedSelectCapability: provider => `Failed to set ${provider}`,
      loadingModels: 'Loading model catalog...',
      modelSectionTitle: 'Model',
      modelCount: count => `${count} model${count === 1 ? '' : 's'}`,
      modelInUse: 'In use',
      modelDefault: 'default',
      modelInactiveHint: 'Select this backend first to change its model.',
      modelSelectedTitle: 'Model selected',
      modelSelectedMessage: model => `${model} applies to new sessions.`,
      failedSelectModel: model => `Failed to select ${model}`,
      terminalBackend: {
        sectionTitle: 'Execution backend',
        loading: 'Checking execution backends…',
        failedLoad: 'Could not load terminal backends',
        ready: 'Ready',
        needsSetup: 'Needs setup',
        unavailable: 'Unavailable',
        inUse: 'In use',
        selectedTitle: 'Backend selected',
        selectedMessage: backend => `Terminal commands now run via ${backend}. Applies to new sessions.`,
        failedSelect: backend => `Failed to select ${backend}`,
        needsSetupHint: 'You can select this backend now — commands will fail until setup is complete.'
      }
    }
  },
  skills: {
    tabSkills: 'Skills',
    tabToolsets: 'Tools',
    tabPlugins: 'Plugins',
    tabMcp: 'MCP',
    tabHub: 'Browse Hub',
    all: 'All',
    searchSkills: 'Search skills...',
    searchToolsets: 'Search tools...',
    searchPlugins: 'Search plugins...',
    pluginsCount: n => `${n} plugins`,
    pluginsEmptyTitle: 'No plugins found',
    pluginsEmptyDesc: 'Install one from a Git repository above — agent plugins stay inert until enabled.',
    pluginsNoMatch: 'No plugin matches this search',
    pluginsLoadFailed: 'Could not load plugins',
    pluginsInstall: 'Install',
    pluginsInstallOk: name => `Plugin "${name}" installed`,
    pluginsInstallFailed: 'Install failed',
    pluginsInstallPlaceholder: 'owner/repo or https://github.com/owner/repo',
    pluginsRescan: 'Rescan',
    pluginsRescanFailed: 'Rescan failed',
    pluginsStatusDisabled: 'disabled',
    pluginsStatusEnabled: 'enabled',
    pluginsSearchFailed: 'GitHub search failed',
    pluginsDiscoverAction: query => `Search GitHub for "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositories tagged openamer-plugin for "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Nothing on GitHub for "${query}" — the search only finds repositories carrying the openamer-plugin topic, and unauthenticated GitHub search is rate limited. Install an exact owner/repo above instead.`,
    pluginsStatusInactive: 'inactive',
    pluginsToggleFailed: 'Could not change the plugin state',
    refresh: 'Refresh skills',
    refreshing: 'Refreshing skills',
    loading: 'Loading capabilities...',
    noSkillsTitle: 'No skills found',
    noSkillsDesc: 'Try a broader search or different category.',
    noToolsetsTitle: 'No toolsets found',
    noToolsetsDesc: 'Try a broader search query.',
    noDescription: 'No description.',
    configured: 'Configured',
    needsKeys: 'Needs keys',
    visionModelHint:
      'Vision uses your auxiliary model configuration — the image-capable model is picked there, not per-provider here.',
    visionModelLink: 'Choose vision model in Settings → Models',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} toolsets enabled`,
    configureToolset: label => `Configure ${label}`,
    toggleToolset: label => `Toggle ${label} toolset`,
    skillsLoadFailed: 'Skills failed to load',
    toolsetsRefreshFailed: 'Toolsets failed to refresh',
    skillEnabled: 'Skill enabled',
    skillDisabled: 'Skill disabled',
    toolsetEnabled: 'Toolset enabled',
    toolsetDisabled: 'Toolset disabled',
    appliesToNewSessions: name => `${name} applies to new sessions.`,
    failedToUpdate: name => `Failed to update ${name}`,
    sortMostUsed: 'Most used',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Most used',
    sortLeastUsedAsc: '↑ Least used',
    enableAll: 'Enable all',
    disableAll: 'Disable all',
    disableUnused: 'Disable unused',
    bulkUpdated: count => `Updated ${count} ${count === 1 ? 'item' : 'items'} for new sessions.`,
    bulkNoChange: 'Nothing to change.',
    usageCount: count => `used ${count}×`,
    provenance: {
      agent: 'Learned',
      bundled: 'Built-in',
      hub: 'Hub'
    },
    emptyNoneFound: noun => `No ${noun} found`,
    emptyNothingMatches: query => `Nothing matches “${query}”.`,
    emptyNoneAvailable: noun => `No ${noun} available yet.`,
    changesApplyNewSessions: 'Changes apply to new sessions.',
    skillUpdated: 'Skill updated',
    edit: 'Edit',
    archive: 'Archive',
    skillArchivedTitle: 'Skill archived',
    skillArchivedMessage: 'Restorable via openamer curator restore.',
    hub: {
      searchPlaceholder: 'Search the skill hub',
      search: 'Search',
      searching: 'Searching...',
      connectingHubs: 'Connecting to skill hubs...',
      connectedHubs: 'Connected hubs:',
      featured: 'Featured skills',
      landingHint:
        'Search the hub to browse installable skills from the official index, GitHub, and community sources.',
      noResults: 'No matching skills found in the hub.',
      resultCount: (count, ms) => `${count} result${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Timed out: ${sources}`,
      installed: 'Installed',
      install: 'Install',
      installing: 'Installing...',
      uninstall: 'Uninstall',
      uninstalling: 'Uninstalling...',
      updateAll: 'Update installed',
      updating: 'Updating...',
      preview: 'Preview',
      scan: 'Scan',
      scanning: 'Scanning...',
      close: 'Close',
      files: 'Files',
      noReadme: 'This skill has no SKILL.md preview.',
      trust: {
        builtin: 'builtin',
        trusted: 'trusted',
        community: 'community'
      },
      verdictSafe: 'Safe',
      verdictCaution: 'Caution',
      verdictDangerous: 'Dangerous',
      policyAllow: 'Install allowed',
      policyAsk: 'Review before installing',
      policyBlock: 'Install blocked by policy',
      findings: count => `${count} finding${count === 1 ? '' : 's'}`,
      noFindings: 'No security findings.',
      installStarted: name => `Installing ${name}...`,
      uninstallStarted: name => `Uninstalling ${name}...`,
      updateStarted: 'Updating installed skills...',
      actionFailed: 'Skill action failed',
      actionLog: 'Action log',
      loadFailed: 'Skill hub failed to load',
      previewFailed: 'Skill preview failed',
      scanFailed: 'Security scan failed',
      searchFailed: 'Hub search failed'
    }
  },
  starmap: {
    title: 'Memory Graph',
    subtitle: (nodes, clusters) => `${nodes} skills across ${clusters} categories`,
    close: 'Close memory graph',
    refresh: 'Refresh',
    memory: 'Memory',
    filterAll: 'All',
    filterUsed: 'Used',
    filterLearned: 'Learned',
    viewGraph: 'Graph',
    loadFailed: 'Could not load memory graph',
    loading: 'Loading…',
    emptyTitle: 'Nothing learned yet',
    emptyDesc: 'As OpenAmer builds skills and memories for your work, they appear here.',
    share: 'Share map',
    shareHint:
      'Copy the code to share this map, or paste one to load. It only includes the layout, not your memory or skill text.',
    shareTitle: 'Import / export map',
    sharePlaceholder: 'Paste a map code…',
    copy: 'Copy map code',
    copied: 'Copied!',
    importMap: 'Import a map',
    importBtn: 'Load',
    importEmpty: 'Paste a map code to load it.',
    importSuccess: nodes => `Loaded a map with ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'imported map',
    resetToMine: 'Back to my map'
  },
  agents: {
    close: 'Close agents',
    title: 'Spawn tree',
    subtitle: 'Live subagent activity for the current turn.',
    emptyTitle: 'No live subagents',
    emptyDesc: 'When a turn delegates work, child agents stream their progress here.',
    running: 'Running',
    failed: 'Failed',
    done: 'Done',
    streaming: 'Streaming',
    files: 'Files',
    moreFiles: count => `+${count} more files`,
    delegation: index => `Delegation ${index}`,
    workers: count => `${count} workers`,
    workersActive: count => `${count} active`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} active`,
    failedCount: count => `${count} failed`,
    toolsCount: count => `${count} tools`,
    filesCount: count => `${count} files`,
    updatedAgo: age => `updated ${age}`,
    ageNow: 'now',
    ageSeconds: seconds => `${seconds}s ago`,
    ageMinutes: minutes => `${minutes}m ago`,
    ageHours: hours => `${hours}h ago`,
    ageDays: days => `${days}d ago`,
    durationSeconds: seconds => `${seconds}s`,
    durationMinutes: (minutes, seconds) => `${minutes}m ${seconds}s`,
    tokens: value => `${value} tok`
  },
  commandCenter: {
    close: 'Close command center',
    paletteTitle: 'Command palette',
    back: 'Back',
    searchPlaceholder: 'Search sessions, views, and actions',
    goTo: 'Go to',
    goToSession: 'Go to session',
    branches: 'Branches',
    commands: 'Commands',
    startInBranch: branch => `New conversation in ${branch}`,
    commandCenter: 'Command Center',
    appearance: 'Appearance',
    settings: 'Settings',
    changeTheme: 'Change theme',
    changeColorMode: 'Change color mode…',
    pets: {
      title: 'Pets',
      placeholder: 'Search pets…',
      loading: 'Loading petdex gallery…',
      error: 'Could not reach the petdex gallery.',
      staleBackend: 'Restart OpenAmer to use pets — the backend predates this feature.',
      empty: 'No matching pets.',
      turnOff: 'Turn off',
      turnOn: 'Turn on',
      installed: 'Installed',
      generatedTag: 'Generated',
      adoptFailed: 'Could not adopt that pet.',
      toggleFailed: 'Could not toggle the pet.',
      noneAvailable: 'No pets available — pick one below to install.'
    },
    generatePet: {
      title: 'Generate a pet',
      placeholder: 'Describe a pet to generate…',
      promptHint: 'Type a description, then press Enter to draft four looks.',
      readyHint: 'Press Enter to draft four looks from your description.',
      generate: 'Generate',
      generating: 'Generating…',
      retry: 'Retry',
      hatch: 'Hatch',
      spawning: 'Spawning…',
      hatching: 'Hatching your pet…',
      hatchingSub: 'Bringing it to life…',
      hatched: 'It hatched!',
      hatchRow: (_state, done, total) => `Sketching frame ${done} of ${total}…`,
      hatchComposing: 'Piecing it together…',
      hatchSaving: 'Almost there…',
      namePlaceholder: 'Name your pet',
      staleBackend: 'Update OpenAmer to generate pets.',
      backgroundHint: 'You can close this — OpenAmer will notify you when it’s done.',
      slowProviderHint: 'This can take several minutes',
      remix: 'Remix',
      remixConfirmTitle: 'Remix this look?',
      remixConfirmBody:
        'This generates a fresh set of drafts using this one as the starting point. It can take several minutes.',
      genericError: 'Generation failed — try again or pick a suggestion.',
      referenceImageTooLarge: 'Reference image is too large. Use one under 16 MB.',
      referenceImageInvalid: 'Could not read that reference image. Try a PNG, JPG, WebP, or GIF.',
      adopt: 'Adopt',
      startOver: 'Start over'
    },
    installTheme: {
      title: 'Install theme…',
      pageTitle: 'Install theme',
      placeholder: 'Search the VS Code Marketplace...',
      loading: 'Searching the Marketplace...',
      error: 'Could not reach the Marketplace.',
      empty: 'No matching themes.',
      install: 'Install',
      installing: 'Installing...',
      installed: 'Installed',
      installs: count => `${count} installs`
    },
    settingsFields: 'Settings fields',
    mcpServers: 'MCP servers',
    archivedChats: 'Archived chats',
    sections: {
      maintenance: 'Maintenance',
      sessions: 'Sessions',
      system: 'System',
      usage: 'Usage'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostics, backups, curator, and memory data',
      sessions: 'Search and manage sessions',
      system: 'Status, logs, and system actions',
      usage: 'Token, cost, and skill activity over time'
    },
    nav: {
      newChat: {
        title: 'New session',
        detail: 'Start a fresh session'
      },
      settings: {
        title: 'Settings',
        detail: 'Configure OpenAmer desktop'
      },
      skills: {
        title: 'Capabilities',
        detail: 'Skills, tools, and MCP servers'
      },
      messaging: {
        title: 'Messaging',
        detail: 'Set up Telegram, Slack, Discord, and more'
      },
      artifacts: {
        title: 'Artifacts',
        detail: 'Browse generated outputs'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Sessions panel',
        detail: 'Search, pin, and manage sessions'
      },
      system: {
        title: 'System panel',
        detail: 'Gateway status, logs, restart/update'
      },
      usage: {
        title: 'Usage panel',
        detail: 'Token, cost, and skill activity'
      }
    },
    providerNavigate: 'Navigate',
    providerSessions: 'Sessions',
    refresh: 'Refresh',
    refreshing: 'Refreshing...',
    noResults: 'No matching results found.',
    pinSession: 'Pin session',
    unpinSession: 'Unpin session',
    exportSession: 'Export session',
    deleteSession: 'Delete session',
    noSessions: 'No sessions yet.',
    gatewayRunning: 'Messaging gateway running',
    gatewayStopped: 'Messaging gateway stopped',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Active sessions ${count}`,
    restartGateway: 'Restart gateway',
    gatewayRestartFailed: 'Gateway restart failed.',
    updateOpenAmer: 'Update OpenAmer',
    actionRunning: 'running',
    actionDone: 'done',
    actionFailed: 'failed',
    actionStartedWaiting: 'Action started, waiting for status...',
    loadingStatus: 'Loading status...',
    recentLogs: 'Recent logs',
    noLogs: 'No logs loaded yet.',
    days: count => `${count}d`,
    statSessions: 'Sessions',
    statApiCalls: 'API calls',
    statTokens: 'Tokens in/out',
    statCost: 'Est. cost',
    actualCost: cost => `actual ${cost}`,
    loadingUsage: 'Loading usage...',
    noUsage: period => `No usage in the last ${period} days.`,
    retry: 'Retry',
    dailyTokens: 'Daily tokens',
    input: 'input',
    output: 'output',
    noDailyActivity: 'No daily activity.',
    topModels: 'Top models',
    noModelUsage: 'No model usage yet.',
    topSkills: 'Top skills',
    noSkillActivity: 'No skill activity yet.',
    actions: count => `${count} actions`,
    logFile: 'Log file',
    logLevel: 'Level',
    logSearchPlaceholder: 'Filter log lines...',
    maintenance: {
      runOps: 'Diagnostics',
      doctor: 'Run doctor',
      doctorDesc: 'Health-check the install, config, and providers',
      securityAudit: 'Security audit',
      securityAuditDesc: 'Scan config and skills for risky settings',
      backup: 'Create backup',
      backupDesc: 'Zip config, memories, skills, and sessions',
      debugShare: 'Debug share',
      debugShareDesc: 'Upload a redacted report + logs, get shareable links (auto-deletes in 6h)',
      debugShareRunning: 'Uploading debug report...',
      debugShareLinks: 'Share links',
      debugShareFailed: 'Debug share failed',
      copyLink: 'Copy link',
      linkCopied: 'Link copied',
      curator: 'Skill curator',
      curatorDesc: 'Background review that archives stale agent-created skills',
      curatorPaused: 'Paused',
      curatorActive: 'Active',
      curatorDisabled: 'Disabled',
      curatorLastRun: when => `Last run ${when}`,
      curatorNeverRan: 'Never ran',
      pause: 'Pause',
      resume: 'Resume',
      runNow: 'Run now',
      memoryData: 'Memory data',
      memoryDataDesc: 'Built-in memory files injected into every session',
      memoryProvider: name => `Active provider: ${name}`,
      builtinMemory: 'built-in',
      memoryFile: 'Agent memory (MEMORY.md)',
      userFile: 'User profile (USER.md)',
      bytes: size => size,
      empty: 'empty',
      resetMemory: 'Reset memory',
      resetUser: 'Reset profile',
      resetAll: 'Reset both',
      resetConfirm: target => `Delete ${target}? This cannot be undone.`,
      resetDone: files => `Deleted ${files}.`,
      resetFailed: 'Memory reset failed',
      actionStarted: name => `${name} started — tailing log...`,
      actionFailed: name => `${name} failed to start`,
      running: 'Running...',
      viewLog: 'Action log'
    }
  },
  messaging: {
    search: 'Search messaging...',
    loading: 'Loading messaging platforms...',
    loadFailed: 'Messaging platforms failed to load',
    states: {
      connected: 'Connected',
      connecting: 'Connecting',
      disabled: 'Disabled',
      fatal: 'Error',
      gateway_stopped: 'Messaging gateway stopped',
      not_configured: 'Needs setup',
      pending_restart: 'Restart needed',
      retrying: 'Retrying',
      startup_failed: 'Startup failed'
    },
    unknown: 'Unknown',
    hintPendingRestart: 'Restart the gateway from the status bar to apply this change.',
    hintGatewayStopped: 'Start the gateway from the status bar to connect.',
    credentialsSet: 'Credentials set',
    needsSetup: 'Needs setup',
    gatewayStopped: 'Messaging gateway stopped',
    getCredentials: 'Get your credentials',
    openSetupGuide: 'Open setup guide',
    required: 'Required',
    recommended: 'Recommended',
    advanced: count => `Advanced (${count})`,
    noTokenNeeded: 'This platform does not need a token here. Use the setup guide above, then enable it below.',
    enabled: 'Enabled',
    disabled: 'Disabled',
    unsavedChanges: 'Unsaved changes',
    saving: 'Saving...',
    saveChanges: 'Save changes',
    saved: 'Saved',
    replaceValue: 'Replace current value',
    openDocs: 'Open docs',
    clearField: key => `Clear ${key}`,
    enableAria: name => `Enable ${name}`,
    disableAria: name => `Disable ${name}`,
    platformEnabled: name => `${name} enabled`,
    platformDisabled: name => `${name} disabled`,
    restartToApply: 'This change takes effect after a gateway restart.',
    setupSaved: name => `${name} setup saved`,
    restartToReconnect: 'New credentials take effect after a gateway restart.',
    keyCleared: key => `${key} cleared`,
    setupUpdated: name => `${name} setup was updated.`,
    failedUpdate: name => `Failed to update ${name}`,
    failedSave: name => `Failed to save ${name}`,
    failedClear: key => `Failed to clear ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot token',
        help: 'Create a bot with @BotFather, then paste the token it gives you.',
        placeholder: 'Paste Telegram bot token'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Allowed Telegram user IDs',
        help: 'Recommended. Comma-separated numeric IDs from @userinfobot. Without this, anyone can DM your bot.'
      },
      TELEGRAM_PROXY: {
        label: 'Proxy URL',
        help: 'Only needed on networks where Telegram is blocked.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bot token',
        help: 'Create an application in the Discord Developer Portal, add a bot, then paste its token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Allowed Discord user IDs',
        help: 'Recommended. Comma-separated Discord user IDs.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Reply style',
        help: 'first, all, or off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Allow all Discord users',
        help: 'Development only. When true, anyone can DM the bot without an allowlist.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Home channel ID',
        help: 'Channel where the bot sends proactive messages (cron output, reminders).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Home channel name',
        help: 'Display name for the home channel in logs and status output.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Allow all iMessage users',
        help: 'When true, skip the BlueBubbles allowlist.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Allow all Mattermost users'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Home channel'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Allow all QQ users'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ home channel',
        help: 'Default channel or group for cron delivery.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ home channel name'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack bot token',
        help: 'Use the bot token from OAuth & Permissions after installing your Slack app.',
        placeholder: 'Paste Slack bot token'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack app token',
        help: 'Use the app-level token required for Socket Mode.',
        placeholder: 'Paste Slack app token'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Allowed Slack user IDs',
        help: 'Recommended. Comma-separated Slack user IDs.'
      },
      MATTERMOST_URL: {
        label: 'Server URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot token'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Allowed user IDs',
        help: 'Recommended. Comma-separated Mattermost user IDs.'
      },
      MATRIX_HOMESERVER: {
        label: 'Homeserver URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Access token'
      },
      MATRIX_USER_ID: {
        label: 'Bot user ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Allowed Matrix user IDs',
        help: 'Recommended. Comma-separated user IDs in @user:server format.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal bridge URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL of a running signal-cli REST bridge.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Phone number',
        help: 'The number registered with your signal-cli bridge.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Allowed Signal users',
        help: 'Recommended. Comma-separated Signal identifiers.'
      },
      WHATSAPP_ENABLED: {
        label: 'Enable WhatsApp bridge',
        help: 'Set automatically by the toggle below. Leave alone unless you know you need it.'
      },
      WHATSAPP_MODE: {
        label: 'Bridge mode'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Allowed WhatsApp users',
        help: 'Recommended. Comma-separated phone numbers or WhatsApp IDs.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Search webhooks...',
    loading: 'Loading webhooks...',
    loadFailed: 'Webhooks failed to load',
    subscriptions: (count: number) => `Subscriptions (${count})`,
    hint: 'Subscription changes hot-reload once the receiver is running. Disabled subscriptions reject incoming events.',
    empty: 'No webhook subscriptions yet.',
    disabledTitle: 'Webhook receiver disabled',
    disabledBody:
      'Webhooks are their own gateway platform. Enable them here to accept incoming HTTP events; chat channels are only needed when a subscription delivers to Telegram, Discord, Slack, or another channel.',
    enable: 'Enable webhooks',
    enabling: 'Enabling...',
    enabled: (name: string) => `Enabled: "${name}"`,
    disabled: (name: string) => `Disabled: "${name}"`,
    enableRow: 'Enable',
    disableRow: 'Disable',
    delete: 'Delete',
    deleting: 'Deleting...',
    deleted: 'Webhook deleted',
    deleteTitle: 'Delete webhook',
    deleteDescPrefix: 'This will permanently remove ',
    deleteDescSuffix: '. This cannot be undone.',
    deleteFailed: (name: string) => `Failed to delete "${name}"`,
    toggleFailed: (name: string) => `Failed to update "${name}"`,
    newSubscription: 'New subscription',
    restarting: 'Gateway restarting...',
    restartNeeded: 'Webhooks are enabled, but the gateway still needs a restart before the receiver can come online.',
    restartGateway: 'Restart gateway',
    restartingGateway: 'Restarting...',
    restartFailed: (detail: string) => `Gateway restart failed${detail}`,
    enabledRestarting: 'Webhooks enabled; gateway restarting...',
    all: '(all)',
    deliverOnly: 'deliver only',
    createdTitle: 'Subscription created',
    createdSecretHint: 'Copy the secret now — it is only shown once.',
    webhookUrl: 'Webhook URL',
    secretOnce: 'Secret (shown once)',
    done: 'Done',
    fieldName: 'Name',
    fieldNamePlaceholder: 'e.g. github-push',
    fieldDescription: 'Description',
    fieldDescriptionPlaceholder: 'What this webhook does (optional)',
    fieldEvents: 'Events',
    fieldEventsPlaceholder: 'comma-separated, leave empty for all',
    fieldSkills: 'Skills',
    fieldSkillsPlaceholder: 'comma-separated skill names (optional)',
    fieldDeliver: 'Deliver to',
    fieldDeliverOnly: 'Deliver payload only',
    fieldPrompt: 'Prompt',
    fieldPromptPlaceholder: 'Instructions for the agent when this webhook fires (optional)',
    nameRequired: 'Name required',
    create: 'Create',
    creating: 'Creating...',
    created: 'Created',
    createFailed: (detail: string) => `Failed to create: ${detail}`,
    copy: 'Copy',
    deliverOptions: {
      log: 'Log',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Email',
      github_comment: 'GitHub comment'
    }
  },
  profiles: {
    close: 'Close profiles',
    nameHint: 'Lowercase letters, digits, hyphens, and underscores. Must start with a letter or digit.',
    title: 'Profiles',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Search profiles...',
    loading: 'Loading profiles...',
    newProfile: 'New profile',
    allProfiles: 'All profiles',
    showAllProfiles: 'Show all profiles',
    switchToProfile: name => `Switch to ${name}`,
    manageProfiles: 'Manage profiles…',
    actionsFor: name => `Actions for ${name}`,
    color: 'Color…',
    colorFor: name => `Color for ${name}`,
    setColor: color => `Set color ${color}`,
    autoColor: 'Auto',
    noProfiles: 'No profiles yet.',
    selectPrompt: 'Select a profile to view its details.',
    refresh: 'Refresh profiles',
    refreshing: 'Refreshing profiles',
    default: 'default',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'env',
    defaultBadge: 'Default',
    rename: 'Rename',
    renameMenu: 'Rename…',
    editSoul: 'Edit SOUL.md…',
    copySetup: 'Copy setup',
    copying: 'Copying...',
    modelLabel: 'Model',
    skillsLabel: 'Skills',
    notSet: 'Not set',
    soulDesc: 'The system prompt and persona instructions baked into this profile.',
    soulOptional: 'optional',
    soulPlaceholder: mode => `The system prompt / persona for this profile.
Leave blank to keep the ${mode} default.`,
    soulPlaceholderCloned: 'cloned',
    soulPlaceholderEmpty: 'empty',
    unsavedChanges: 'Unsaved changes',
    loadingSoul: 'Loading SOUL.md...',
    emptySoul: 'Empty SOUL.md — start writing the persona...',
    saving: 'Saving...',
    saveSoul: 'Save SOUL.md',
    deleteTitle: 'Delete profile?',
    deleteDescPrefix: 'This will delete ',
    deleteDescMid: ' and remove its ',
    deleteDescSuffix: ' directory. This cannot be undone.',
    deleting: 'Deleting...',
    createDesc: 'Profiles are independent OpenAmer environments: separate config, skills, and SOUL.md.',
    nameLabel: 'Name',
    cloneFrom: 'Clone from',
    cloneFromNone: 'None (blank)',
    cloneFromDesc: 'Copies config, skills, and SOUL.md from the selected source profile.',
    cloneFromDefault: 'Clone from default',
    cloneFromDefaultDesc: 'Copy config, skills, and SOUL.md from your default profile.',
    invalidName: hint => `Invalid name. ${hint}`,
    nameRequired: 'Name is required.',
    creating: 'Creating...',
    createAction: 'Create profile',
    renameTitle: 'Rename profile',
    renameDescPrefix: 'Renaming updates the profile directory and any wrapper scripts in ',
    renameDescSuffix: '.',
    newNameLabel: 'New name',
    renaming: 'Renaming...',
    created: 'Profile created',
    renamed: 'Profile renamed',
    deleted: 'Profile deleted',
    setupCopied: 'Setup command copied',
    soulSaved: 'SOUL.md saved',
    failedLoad: 'Failed to load profiles',
    failedDelete: 'Failed to delete profile',
    failedCopy: 'Failed to copy setup command',
    failedLoadSoul: 'Failed to load SOUL.md',
    failedSaveSoul: 'Failed to save SOUL.md',
    failedCreate: 'Failed to create profile',
    failedRename: 'Failed to rename profile'
  },
  cron: {
    close: 'Close cron',
    title: 'Scheduled jobs',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Search cron jobs...',
    loading: 'Loading cron jobs...',
    states: {
      enabled: 'enabled',
      scheduled: 'scheduled',
      running: 'running',
      paused: 'paused',
      disabled: 'disabled',
      error: 'error',
      completed: 'completed'
    },
    deliveryLabels: {
      local: 'This desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Email'
    },
    scheduleLabels: {
      daily: 'Daily',
      weekdays: 'Weekdays',
      weekly: 'Weekly',
      monthly: 'Monthly',
      hourly: 'Hourly',
      'every-15-minutes': 'Every 15 minutes',
      custom: 'Custom'
    },
    scheduleHints: {
      daily: 'Every day at 9:00 AM',
      weekdays: 'Monday through Friday at 9:00 AM',
      weekly: 'Every Monday at 9:00 AM',
      monthly: 'The first day of each month at 9:00 AM',
      hourly: 'At the top of every hour',
      'every-15-minutes': 'Every 15 minutes',
      custom: 'Cron syntax or natural language'
    },
    days: {
      '0': 'Sunday',
      '1': 'Monday',
      '2': 'Tuesday',
      '3': 'Wednesday',
      '4': 'Thursday',
      '5': 'Friday',
      '6': 'Saturday',
      '7': 'Sunday'
    },
    dayFallback: value => `day ${value}`,
    everyDayAt: time => `Every day at ${time}`,
    weekdaysAt: time => `Weekdays at ${time}`,
    everyDayOfWeekAt: (day, time) => `Every ${day} at ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Monthly on day ${dayOfMonth} at ${time}`,
    topOfHour: 'At the top of every hour',
    everyHourAt: minute => `Every hour at :${minute}`,
    newCron: 'New cron',
    emptyDescNew:
      'Schedule a prompt to run on a cron expression. OpenAmer will run it and deliver results to the destination you pick.',
    emptyDescSearch: 'Try a broader search query.',
    emptyTitleNew: 'No scheduled jobs yet',
    emptyTitleSearch: 'No matches',
    last: 'Last:',
    next: 'Next:',
    noRuns: 'No runs yet',
    manage: 'Manage',
    showRuns: 'Show runs',
    hideRuns: 'Hide runs',
    runHistory: 'Run history',
    actionsFor: title => `Actions for ${title}`,
    actionsTitle: 'Cron job actions',
    resume: 'Resume cron',
    pause: 'Pause cron',
    resumeTitle: 'Resume',
    pauseTitle: 'Pause',
    triggerNow: 'Trigger now',
    edit: 'Edit cron',
    deleteTitle: 'Delete cron job?',
    deleteDescPrefix: 'This will remove ',
    deleteDescSuffix: ' permanently. It will stop firing immediately.',
    deleting: 'Deleting...',
    resumed: 'Cron resumed',
    paused: 'Cron paused',
    triggered: 'Cron triggered',
    deleted: 'Cron deleted',
    created: 'Cron created',
    updated: 'Cron updated',
    failedLoad: 'Failed to load cron jobs',
    failedUpdate: 'Failed to update cron job',
    failedTrigger: 'Failed to trigger cron job',
    failedDelete: 'Failed to delete cron job',
    failedSave: 'Failed to save cron job',
    editTitle: 'Edit cron job',
    createTitle: 'New cron job',
    editDesc: 'Update the schedule, prompt, or delivery target. Changes apply on next run.',
    createDesc: 'Schedule a prompt to run automatically. Use cron syntax or a natural phrase like "every 15 minutes".',
    nameLabel: 'Name',
    namePlaceholder: 'Morning briefing',
    promptLabel: 'Prompt',
    promptPlaceholder: 'Summarize my unread Slack threads and email me the top 5...',
    frequencyLabel: 'Frequency',
    deliverLabel: 'Deliver to',
    deliverNeedsHomeChannel: 'set a home channel first',
    modelLabel: 'Model',
    modelDefault: 'Default (global model)',
    customScheduleLabel: 'Custom schedule',
    customPlaceholder: '0 9 * * * or weekdays at 9am',
    customHint: 'Cron expression, or phrases like "every hour" or "weekdays at 9am".',
    optional: 'Optional',
    promptRequired: 'Prompt is required.',
    promptScheduleRequired: 'Prompt and schedule are required.',
    scheduleRequired: 'Schedule is required.',
    scriptOnlyEditHint: 'Script-only job (no AI prompt). Job id:',
    saveChanges: 'Save changes',
    createAction: 'Create cron',
    tabs: {
      jobs: 'Jobs',
      blueprints: 'Blueprints'
    },
    blueprints: {
      tab: 'Blueprints',
      startFrom: 'Start from',
      custom: 'Custom',
      subtitle: 'Ready-made automations',
      dialogDesc: 'Fill in the details and schedule it.',
      scheduleIt: 'Schedule it',
      scheduling: 'Scheduling...',
      scheduled: 'Blueprint scheduled',
      loading: 'Loading blueprints...',
      failedLoad: 'Failed to load blueprints',
      emptyTitle: 'No blueprints available',
      emptyDesc: 'No automation blueprints are available on this backend.'
    }
  },
  artifacts: {
    search: 'Search artifacts...',
    refresh: 'Refresh artifacts',
    refreshing: 'Refreshing artifacts',
    indexing: 'Indexing recent session artifacts',
    tabAll: 'All',
    tabImages: 'Images',
    tabFiles: 'Files',
    tabLinks: 'Links',
    noArtifactsTitle: 'No artifacts found',
    noArtifactsDesc: 'Generated images and file outputs will appear here as sessions produce them.',
    failedLoad: 'Artifacts failed to load',
    openFailed: 'Open failed',
    itemsImage: 'images',
    itemsLink: 'links',
    itemsFile: 'files',
    itemsGeneric: 'items',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} of ${total}`,
    goToPage: (itemLabel, page) => `Go to ${itemLabel} page ${page}`,
    colTitleLink: 'Link title',
    colTitleFile: 'Name',
    colTitleDefault: 'Title / name',
    colLocationLink: 'URL',
    colLocationFile: 'Path',
    colLocationDefault: 'Location',
    colSession: 'Session',
    kindImage: 'image',
    kindFile: 'file',
    kindLink: 'link',
    chat: 'Chat',
    copyUrl: 'Copy URL',
    copyPath: 'Copy path'
  },
  sidebar: {
    nav: {
      'new-session': 'New session',
      skills: 'Capabilities',
      messaging: 'Messaging',
      artifacts: 'Artifacts'
    },
    searchAria: 'Search sessions',
    searchPlaceholder: 'Search sessions…',
    clearSearch: 'Clear search',
    noMatch: query => `No sessions match “${query}”.`,
    results: 'Results',
    pinned: 'Pinned',
    sessions: 'Sessions',
    cronJobs: 'Cron jobs',
    groupAriaGrouped: 'Show sessions as a single list',
    groupAriaUngrouped: 'Group sessions by workspace',
    showProjects: 'Show projects',
    showSessions: 'Show sessions',
    groupTitleGrouped: 'Ungroup sessions',
    groupTitleUngrouped: 'Group by workspace',
    allPinned: 'Everything here is pinned. Unpin a chat to show it in recents.',
    shiftClickHint: 'Shift-click a chat to pin',
    noWorkspace: 'No workspace',
    noProject: 'No project',
    projectEmpty: 'No sessions yet',
    noSessions: 'No sessions yet',
    projects: {
      sectionLabel: 'Projects',
      newButton: 'New project',
      createTitle: 'New project',
      createDesc: 'Name a workspace and add one or more folders.',
      renameTitle: 'Rename project',
      addFolderTitle: 'Add folder',
      namePlaceholder: 'e.g. Skunkworks',
      foldersLabel: 'Folders',
      ideaLabel: 'Idea',
      ideaPlaceholder: "What's this project about? (saved to IDEA.md)",
      ideaGenerate: 'Generate idea',
      ideaGenerating: 'Generating…',
      ideaShuffle: 'Shuffle templates',
      noFolders: 'No folders added yet.',
      addFolder: 'Add folder',
      primaryBadge: 'primary',
      removeFolder: 'Remove',
      create: 'Create',
      menu: 'Project actions',
      menuRename: 'Rename',
      menuAppearance: 'Appearance',
      noColor: 'No color',
      menuAddFolder: 'Add folder',
      menuSetActive: 'Set active',
      menuDelete: 'Delete',
      reveal: 'Reveal in folder',
      copyPath: 'Copy path',
      removeFromSidebar: 'Hide from sidebar',
      createFailed: 'Could not create project',
      staleBackend:
        'Update the OpenAmer backend to create projects — your backend is older than this desktop app (Settings → Updates → Backend).',
      deleteConfirm: 'This removes the saved project from OpenAmer. Files, git repos, and worktrees stay untouched.',
      startWork: 'New worktree',
      newWorktreeTitle: 'New worktree',
      newWorktreeDesc: 'Name the branch for this worktree.',
      branchPlaceholder: 'e.g. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Search branches…',
      baseBranchNone: 'No branches found',
      startWorkFailed: 'Could not create worktree',
      convertBranch: 'Convert a branch…',
      convertBranchTitle: 'Convert a branch',
      convertBranchDesc: 'Open checked-out branches, or create a worktree for a free branch.',
      convertBranchPlaceholder: 'Search branches…',
      convertBranchInstead: 'Convert an existing branch',
      branchOpenExisting: 'open',
      branchSwitchHome: 'switch home',
      branchCreateWorktree: 'new worktree',
      branchesLoading: 'Loading branches…',
      noBranches: 'No branches found',
      removeWorktree: 'Remove worktree',
      removeWorktreeFailed: 'Could not remove worktree (uncommitted changes?)',
      removeWorktreeConfirm:
        'Remove it from git (deletes the worktree directory; the branch stays), or just hide the lane from the sidebar and leave the worktree on disk.',
      removeWorktreeDirty:
        'This worktree has uncommitted changes. Force-remove it (discards those changes), or just hide the lane and keep it on disk.',
      forceRemove: 'Force remove',
      enter: label => `Open ${label}`,
      reorder: label => `Reorder ${label}`,
      toggle: label => `Toggle ${label} sessions`,
      back: 'All projects'
    },
    newSessionIn: label => `New session in ${label}`,
    showMoreIn: (count, label) => `Show ${count} more in ${label}`,
    loading: 'Loading…',
    loadMore: 'Load more',
    loadCount: step => `Load ${step} more`,
    row: {
      pin: 'Pin',
      unpin: 'Unpin',
      copyId: 'Copy ID',
      export: 'Export',
      branchFrom: 'Branch',
      rename: 'Rename',
      archive: 'Archive',
      newWindow: 'New window',
      hideTabBar: 'Hide tab bar',
      openInNewTab: 'Open in new tab',
      openInSplit: 'Open in split',
      copyIdFailed: 'Could not copy session ID',
      actionsFor: title => `Actions for ${title}`,
      sessionActions: 'Session actions',
      sessionRunning: 'Session running',
      needsInput: 'Needs your input',
      waitingForAnswer: 'Waiting for your answer',
      finishedUnread: 'Finished — unread',
      backgroundRunning: 'Background task running',
      handoffOrigin: platform => `Handed off from ${platform}`,
      ownedByProfile: profile => `Profile: ${profile}`,
      renamed: 'Renamed',
      renameFailed: 'Rename failed',
      renameTitle: 'Rename session',
      renameDesc: 'Give this chat a memorable title. Leave empty to clear.',
      untitledPlaceholder: 'Untitled session',
      untitledChat: id => `Chat ${id}`,
      ageNow: 'now',
      ageDay: 'd',
      ageHour: 'h',
      ageMin: 'm'
    },
    dateDivider: {
      today: 'Earlier today',
      yesterday: 'Yesterday',
      thisWeek: 'Earlier this week',
      lastWeek: 'Last week',
      thisMonth: 'Earlier this month'
    }
  },
  composer: {
    message: 'Message',
    wakingProfile: profile => `Waking up ${profile}…`,
    placeholderStarting: 'Starting OpenAmer...',
    placeholderReconnecting: 'Reconnecting to OpenAmer…',
    placeholderFollowUp: 'Send follow-up',
    newSessionPlaceholders: [
      'What are we building?',
      'Give OpenAmer a task',
      "What's on your mind?",
      'Describe what you need',
      'What should we tackle?',
      'Ask anything',
      'Start with a goal'
    ],
    followUpPlaceholders: [
      'Send a follow-up',
      'Add more context',
      'Refine the request',
      "What's next?",
      'Keep it going',
      'Push it further',
      'Adjust or continue'
    ],
    startVoice: 'Start voice conversation',
    queueMessage: 'Queue message',
    steer: 'Steer the current run',
    stop: 'Stop',
    send: 'Send',
    speaking: 'Speaking',
    transcribing: 'Transcribing',
    thinking: 'Thinking',
    muted: 'Muted',
    listening: 'Listening',
    muteMic: 'Mute microphone',
    unmuteMic: 'Unmute microphone',
    stopListening: 'Stop listening and send',
    stopShort: 'Stop',
    endConversation: 'End voice conversation',
    endShort: 'End',
    stopDictation: 'Stop dictation',
    transcribingDictation: 'Transcribing dictation',
    voiceDictation: 'Voice dictation',
    speakReplies: 'Read replies aloud',
    stopSpeakingReplies: 'Stop reading replies aloud',
    lookupLoading: 'Looking up…',
    lookupNoMatches: 'No matches.',
    lookupTry: 'Try',
    lookupOr: 'or',
    commonCommands: 'Common commands',
    hotkeys: 'Hotkeys',
    helpFooter: 'opens the full panel · backspace dismisses',
    commandDescs: {
      '/help': 'full list of commands + hotkeys',
      '/clear': 'start a new session',
      '/resume': 'resume a prior session',
      '/details': 'control transcript detail level',
      '/copy': 'copy selection or last assistant message',
      '/quit': 'exit openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'reference files, folders, urls, git',
      'composer.slash': 'slash command palette',
      'composer.help': 'this quick help (delete to dismiss)',
      'composer.sendNewline': 'send · Shift+Enter for newline',
      'composer.sendQueued': 'send next queued turn',
      'keybinds.openPanel': 'all keyboard shortcuts',
      'composer.cancel': 'close popover · cancel run',
      'composer.history': 'cycle popover / history'
    },
    attachUrlTitle: 'Attach a URL',
    attachUrlDesc: 'OpenAmer will fetch the page and include it as context for this turn.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Include the full URL, e.g. ',
    attach: 'Attach',
    queued: count => `${count} Queued`,
    queuedPaused: count => `${count} Queued — paused`,
    attachmentOnly: 'Attachment-only turn',
    emptyTurn: 'Empty turn',
    attachments: count => `${count} attachment${count === 1 ? '' : 's'}`,
    editingInComposer: 'Editing in composer',
    editingQueuedInComposer: 'Editing queued turn in composer',
    queueEdit: 'Edit',
    queueSendNext: 'Next',
    queueSend: 'Send',
    queueDelete: 'Delete',
    queueResume: 'Resume',
    queueResumeTip: 'Paused by Stop — resume sending the queued turns',
    queueStuckTitle: 'Queued message not sent',
    queueStuckBody: 'A queued turn kept failing to send. It is still in the queue — try sending it again.',
    previewUnavailable: 'Preview unavailable',
    previewLabel: label => `Preview ${label}`,
    couldNotPreview: label => `Could not preview ${label}`,
    removeAttachment: label => `Remove ${label}`,
    dictating: 'Dictating',
    preparingAudio: 'Preparing audio',
    speakingResponse: 'Speaking response',
    readingAloud: 'Reading aloud',
    themeSuggestions: 'Desktop theme suggestions',
    noMatchingThemes: 'No matching themes.',
    themeTryPre: 'Try ',
    themeTryPost: '.',
    attachLabel: 'Attach',
    files: 'Files…',
    folder: 'Folder…',
    images: 'Images…',
    pasteImage: 'Paste image',
    url: 'URL…',
    promptSnippets: 'Prompt lab…',
    tipPre: 'Tip: type ',
    tipPost: ' to reference files inline.',
    snippetsTitle: 'Prompt snippets',
    snippetsDesc: 'Pick a starter prompt to drop into the composer.',
    dropFiles: 'Drop files to attach',
    dropSession: 'Drop to link this chat',
    snippets: {
      codeReview: {
        label: 'Code review',
        description: 'Audit the current change for regressions, dropped edge cases, and missing tests.',
        text: 'Please review this for bugs, regressions, and missing tests.'
      },
      implementationPlan: {
        label: 'Implementation plan',
        description: 'Outline an approach before touching code so the diff stays focused.',
        text: 'Please make a concise implementation plan before changing code.'
      },
      explainThis: {
        label: 'Explain this',
        description: 'Walk through how the selected code works and link to the key files.',
        text: 'Please explain how this works and point me to the key files.'
      }
    },
    promptLab: {
      title: 'Prompt lab',
      description: 'Search, browse by topic, or save your own prompts.',
      searchPlaceholder: 'Find prompts',
      saved: 'Saved prompts',
      savedEmpty: 'No saved prompts yet',
      topicsTitle: 'Topics',
      showLess: 'Show less',
      showMore: 'Show more',
      filterAll: 'All',
      filterCore: 'OpenAmer',
      filterOwn: 'Mine',
      empty: 'No prompt matches',
      emptyHint: 'Pick another topic or clear the search.',
      newPrompt: 'New prompt',
      newPromptTitle: 'Title',
      newPromptBody: 'Prompt text with [placeholders]',
      savePrompt: 'Save prompt',
      cancelPrompt: 'Cancel',
      bookmark: 'Bookmark prompt',
      unsavePrompt: 'Remove bookmark',
      removePrompt: 'Delete prompt',
      suggestedByCore: 'Suggested by OpenAmer',
      createdByYou: 'Created by you',
      insertHint: 'on a prompt inserts it into the composer',
      topics: {
        analyze: 'Analyze',
        ask: 'Ask',
        assist: 'Assist',
        followUp: 'Follow-up',
        code: 'Code',
        create: 'Create',
        edit: 'Edit',
        learn: 'Learn',
        optimize: 'Optimize',
        personalize: 'Personalize',
        prepare: 'Prepare',
        troubleshoot: 'Troubleshoot'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Compare AI-assisted analysis with manual analysis for [purpose]: strengths, blind spots, and which method wins for which case.',
          title: 'Compare AI with manual analysis'
        },
        'compare-options': {
          body: 'List pros and cons of [Option A] and [Option B] for [project] against the same criteria, then recommend one with the reason.',
          title: 'Weigh options A and B'
        },
        'compare-history': {
          body: 'Compare how [projects or approaches] performed over [time range] and extract the lessons that still apply.',
          title: 'Compare past performance'
        },
        'summarize-differences': {
          body: 'Summarize the key differences between [tool 1] and [tool 2] for [use case] in a table: capability, cost, effort, risk.',
          title: 'Summarize tool differences'
        },
        'root-cause': {
          body: 'Analyze [symptom] and separate root cause from side effect. For each hypothesis name the check that would falsify it.',
          title: 'Separate cause from symptom'
        },
        'measure-claim': {
          body: 'My claim is [claim]. Define the exact measurement that would prove or disprove it, then run it and report the number.',
          title: 'Turn a claim into a measurement'
        },
        'clarify-scope': {
          body: 'Before you implement [task], ask me the five questions whose answers would most change the design.',
          title: 'Clarify before building'
        },
        'challenge-assumptions': {
          body: 'List every assumption this plan makes about [area]. Mark which ones are verified and which are guesses.',
          title: 'Expose hidden assumptions'
        },
        'whats-missing': {
          body: 'What is missing here to call [goal] done? Name gaps in evidence, tests, docs and error handling separately.',
          title: 'What is still missing'
        },
        'decision-record': {
          body: 'Write a short decision record for [decision]: context, options considered, choice, consequences, and what would reverse it.',
          title: 'Write a decision record'
        },
        'second-opinion': {
          body: 'Act as a skeptical reviewer of [plan or code]. Where would you bet it breaks first, and what is the cheapest guard against that?',
          title: 'Get a second opinion'
        },
        'plan-my-day': {
          body: 'Sort the open work in this project by impact and pick the three things I should do today, with the reason for each.',
          title: 'Plan my day'
        },
        'summarize-thread': {
          body: 'Summarize this conversation: decisions made, open questions, and what happens next. Keep it under 150 words.',
          title: 'Summarize this thread'
        },
        'draft-reply': {
          body: 'Draft a reply to [message] in my voice: short, factual, no filler. Name the one thing I still need from them.',
          title: 'Draft a reply'
        },
        checklist: {
          body: 'Turn [goal] into an ordered checklist with a verification step per item, so nothing can be marked done without evidence.',
          title: 'Turn this into a checklist'
        },
        'meeting-notes': {
          body: 'Turn these notes into action items with owner and next step, then list what is still undecided.',
          title: 'Notes into actions'
        },
        'resume-work': {
          body: 'Read the current state of this project and tell me exactly where we stopped, what is verified, and the single next step.',
          title: 'Resume where we stopped'
        },
        'find-open-todos': {
          body: 'Search this project for TODO, FIXME and half-finished code paths, then rank them by risk if left alone.',
          title: 'Find open ends'
        },
        'recap-session': {
          body: 'Recap the last session on [topic]: what changed on disk, what was only claimed, and what still needs proof.',
          title: 'Recap the last session'
        },
        'catch-up-changes': {
          body: 'Show me what changed in this repo since [date or commit] and separate behaviour changes from refactors and formatting.',
          title: 'Catch up on changes'
        },
        'restore-context': {
          body: 'Rebuild my context for [task] from the repo and the notes: what it does, how it is tested, and where it usually breaks.',
          title: 'Restore my context'
        },
        'code-review': {
          body: 'Review the current change for regressions, dropped edge cases and missing tests. Report findings by severity, with the file and line.',
          title: 'Code review'
        },
        'implementation-plan': {
          body: 'Write a short implementation plan before touching code: files, order of changes, risks, and how each step is verified.',
          title: 'Implementation plan'
        },
        'explain-this': {
          body: 'Explain how this works and point me to the key files: entry point, data flow, and the non-obvious part.',
          title: 'Explain this code'
        },
        'write-tests': {
          body: 'Write the tests this change is missing, including one that fails before the fix. Run them and show the output.',
          title: 'Write the missing tests'
        },
        'find-bug': {
          body: 'Find why [symptom] happens. Form one hypothesis at a time, prove or kill it with a measurement, and only then change code.',
          title: 'Find the bug'
        },
        'tighten-diff': {
          body: 'Reduce this change to the smallest diff that solves the problem. List what you would leave out and why.',
          title: 'Keep the diff small'
        },
        'scaffold-feature': {
          body: 'Scaffold [feature] end to end: data model, entry point, tests and docs. Name every file you create.',
          title: 'Scaffold a feature'
        },
        'write-readme': {
          body: 'Write a README for this project: what it does, how to run it, how to verify it works, and the known limits.',
          title: 'Write the README'
        },
        'api-endpoint': {
          body: 'Add an endpoint for [resource]: route, validation, error cases and a test per case. Follow the existing patterns.',
          title: 'Add an endpoint'
        },
        'ui-component': {
          body: 'Build [component] with the existing primitives: states for loading, empty, error and full, plus keyboard access.',
          title: 'Build a UI component'
        },
        'sample-data': {
          body: 'Generate realistic sample data for [entity]: 20 rows that expose the edge cases the UI must survive.',
          title: 'Generate sample data'
        },
        'rename-across': {
          body: 'Rename [old name] to [new name] everywhere it is used, including tests, docs and config. Show the list before editing.',
          title: 'Rename across the codebase'
        },
        'extract-function': {
          body: 'Extract [block] into a named function with a test. Keep behaviour identical and say why the name is right.',
          title: 'Extract a function'
        },
        'migrate-api': {
          body: 'Migrate [call site] to [new API]. List every behaviour difference and cover each one with a test.',
          title: 'Migrate to the new API'
        },
        'update-deps': {
          body: 'Update [dependency] to the newest compatible version, run the checks, and report what broke with the diff that fixed it.',
          title: 'Update dependencies'
        },
        'format-pass': {
          body: 'Run the formatter on [path] as a separate commit so the next real change is readable. Prove the diff is formatting only.',
          title: 'Formatter-only pass'
        },
        'tour-codebase': {
          body: 'Give me a reading tour of this codebase: the five files that explain most of it, in the right order, with one sentence each.',
          title: 'Tour the codebase'
        },
        'teach-concept': {
          body: 'Teach me [concept] starting from what I already know about [related thing], with one worked example and one trap.',
          title: 'Teach me the concept'
        },
        'trace-dataflow': {
          body: 'Trace [value] from where it enters the system to where it is stored and rendered. Name each hop by file and function.',
          title: 'Trace the data flow'
        },
        'quiz-me': {
          body: 'Quiz me on [topic] with five questions that get harder, then explain the ones I miss.',
          title: 'Quiz me'
        },
        'reading-list': {
          body: 'Give me a short reading list on [topic]: primary sources first, for each one what it answers and what it does not.',
          title: 'Curate a reading list'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] and name the top three costs with numbers. Change nothing until the measurement is repeated.',
          title: 'Profile the hot path'
        },
        'reduce-tokens': {
          body: 'Cut the token cost of [prompt or request] by half without losing the parts that change the answer. Show the before and after.',
          title: 'Reduce token cost'
        },
        'cache-plan': {
          body: 'Design the cache for [call]: key, invalidation, staleness risk and the test that proves a stale read cannot happen.',
          title: 'Add a cache'
        },
        'query-tuning': {
          body: 'Make [query] faster and show the plan before and after. If the plan does not change, say so and stop.',
          title: 'Tune the query'
        },
        'bundle-size': {
          body: 'Explain what made [bundle] grow by [size] and remove it without changing behaviour. Prove the size difference.',
          title: 'Shrink the bundle'
        },
        'set-tone': {
          body: 'From now on answer in [tone, e.g. blunt and short]. Keep code and commits in English.',
          title: 'Set the tone'
        },
        'set-format': {
          body: 'Answer with the result first, then at most three supporting lines. No preamble, no summary at the end.',
          title: 'Set the answer format'
        },
        'define-boundaries': {
          body: 'Remember these rules for this project: always [do this], never [do that]. Apply them without asking again.',
          title: 'Define do and do not'
        },
        'remember-context': {
          body: 'Store this as durable context: [fact]. Use it in future sessions without asking.',
          title: 'Remember this context'
        },
        'explain-my-style': {
          body: 'Read my last messages and describe my working style in five points, then tell me what you should change to fit it.',
          title: 'Read my style'
        },
        'release-checklist': {
          body: 'Write the release checklist for [version]: what is verified, what ships, what is announced, and the rollback trigger.',
          title: 'Release checklist'
        },
        'migration-plan': {
          body: 'Write the migration plan for [change]: order of steps, what runs twice safely, and how to verify each stage.',
          title: 'Migration plan'
        },
        'test-plan': {
          body: 'Write the test plan for [feature]: the cases that matter, one test each, and which one you would write first.',
          title: 'Test plan'
        },
        'risk-register': {
          body: 'List the risks of [plan] with likelihood, impact and the cheapest early signal for each.',
          title: 'Risk register'
        },
        'rollback-plan': {
          body: 'Write the rollback plan for [change]: exact steps back, what data must be preserved, and how to prove the rollback worked.',
          title: 'Rollback plan'
        },
        'debug-repro': {
          body: 'Build the smallest reproduction of [bug] and show it failing. No fix before the repro is reliable.',
          title: 'Build a reproduction'
        },
        'read-stacktrace': {
          body: 'Read this stack trace, name the first frame that belongs to us, and say what state the code was in at that point.',
          title: 'Read the stack trace'
        },
        'flaky-test': {
          body: 'Find out why [test] is flaky: is it timing, shared state or the environment? Report the evidence, then fix the cause.',
          title: 'Tame a flaky test'
        },
        'env-diff': {
          body: 'Compare the environment where [thing] works with the one where it fails: versions, paths, env vars, permissions.',
          title: 'Compare environments'
        },
        'recover-state': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Recover a broken state'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agents',
    background: count => `${count} Background`,
    subagents: count => `${count} Subagent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Tasks ${done}/${total}`,
    running: 'Running',
    stop: 'Stop',
    dismiss: 'Dismiss',
    exit: code => `exit ${code}`,
    coding: {
      title: 'Working tree',
      noBranch: 'No branch',
      detached: 'detached',
      clean: 'Clean',
      changed: count => `${count} changed`,
      ahead: count => `${count} ahead`,
      behind: count => `${count} behind`,
      review: 'Review',
      close: 'Close',
      openChanges: 'Open Changes',
      openFile: 'Open File',
      stage: 'Stage',
      unstage: 'Unstage',
      stageAll: 'Stage all',
      viewAsTree: 'View as tree',
      viewAsList: 'View as list',
      revert: 'Revert',
      revertAll: 'Revert all',
      revertConfirm: 'Discard changes to this file and restore it to the committed state? This cannot be undone.',
      revertAllConfirm: 'Discard every change and restore files to the committed state? This cannot be undone.',
      staged: 'Staged',
      noChanges: 'No changes',
      notRepo: 'Not a git repository',
      noDiff: 'No diff to show',
      scopeUncommitted: 'Uncommitted',
      scopeBranch: 'Branch',
      scopeLastTurn: 'Last turn',
      commit: 'Commit',
      commitAndPush: 'Commit & Push',
      commitPlaceholder: 'Message (⌘↵ to commit)',
      generateCommitMessage: 'Generate commit message',
      stopGenerating: 'Stop generating',
      createPr: 'Create PR',
      openPr: 'Open PR',
      ghMissing: 'Install the GitHub CLI (gh) and sign in to open PRs',
      agentShip: 'Ask OpenAmer to open PR',
      agentShipPrompt:
        'Review the current changes, commit them with a clear conventional-commit message, push the branch, and open a pull request.',
      newBranch: 'New branch',
      branchOffFrom: base => `New branch from ${base}`,
      switchTo: branch => `Switch to ${branch}`,
      switchFailed: branch => `Could not switch to ${branch}`,
      worktrees: 'Worktrees'
    }
  },
  updates: {
    stages: {
      idle: 'Getting ready…',
      prepare: 'Getting ready…',
      fetch: 'Downloading…',
      pull: 'Almost there…',
      pydeps: 'Finishing up…',
      update: 'Updating OpenAmer…',
      rebuild: 'Rebuilding the desktop app…',
      restart: 'Restarting OpenAmer…',
      done: 'Update complete',
      manual: 'Update from your terminal',
      guiSkew: 'Update the desktop app',
      error: 'Update paused'
    },
    checking: 'Looking for updates…',
    checkFailedTitle: 'Couldn’t check for updates',
    tryAgain: 'Try again',
    notAvailableTitle: 'Update not available',
    unsupportedMessage: 'This version of OpenAmer can’t update itself from inside the app.',
    connectionRetry: 'Check your connection and try again.',
    latestBody: 'You’re running the latest version.',
    latestBodyBackend: 'The backend is running the latest version.',
    allSetTitle: 'You’re all set',
    availableTitle: 'New update available',
    availableBody: 'A new version of OpenAmer is ready to install.',
    availableTitleBackend: 'Backend update available',
    availableBodyBackend: 'A newer version of the connected OpenAmer backend is ready to install.',
    availableBodyNoChangelog: 'A newer version is ready. Release notes aren’t available for this install type.',
    updateNow: 'Update now',
    maybeLater: 'Maybe later',
    moreChanges: count => `+ ${count} more change${count === 1 ? '' : 's'} included.`,
    manualTitle: 'Update from your terminal',
    manualBody:
      'You installed OpenAmer from the command line, so updates run there too. Paste this into your terminal:',
    manualPickedUp: 'OpenAmer will pick up the new version next time you launch it.',
    guiSkewTitle: 'Update the desktop app',
    guiSkewBody:
      'The backend was updated, but this desktop app package wasn’t changed. Update or reinstall the OpenAmer desktop app (your AppImage / .deb / .rpm) to match.',
    copy: 'Copy',
    copied: 'Copied',
    done: 'Done',
    applyingBody:
      'The OpenAmer updater takes over in its own window and reopens OpenAmer automatically when it’s done. Please don’t reopen OpenAmer yourself while it’s updating.',
    applyingBodyBackend:
      'The remote backend is applying the update and will restart. OpenAmer reconnects automatically when it’s back.',
    applyingClose: 'This window will close while the update runs, then OpenAmer reopens on its own.',
    errorTitle: 'Update didn’t finish',
    errorBody: 'No worries — nothing was lost. You can try again now.',
    notNow: 'Not now',
    applyStatus: {
      preparing: 'Updating backend…',
      pulling: 'Backend updating…',
      restarting: 'Backend restarting to load the update…',
      notAvailable: 'Update not available for this backend.',
      failed: 'Backend update failed.',
      noReturn: 'Backend didn’t come back online. The update may not have completed — check the backend host.'
    },
    appErrors: {
      updateLocked:
        'Update aborted: another OpenAmer window or a terminal running openamer is holding this install open. Close it and retry.',
      updateFailed: 'The update didn’t complete. No worries — nothing was lost. You can try again now.'
    }
  },
  install: {
    stageStates: {
      pending: 'Pending',
      running: 'Installing',
      succeeded: 'Done',
      skipped: 'Skipped',
      failed: 'Failed'
    },
    oneTimeTitle: 'OpenAmer needs a one-time install',
    unsupportedDesc: platform =>
      `Automated first-launch install isn’t available on ${platform} yet. Open Terminal and run the command below, then relaunch this app. Subsequent launches will skip this step.`,
    installCommand: 'Install command',
    copyCommand: 'Copy command',
    viewDocs: 'View install docs',
    installTo: 'Will install to',
    retryAfterRun: 'I’ve run it -- retry',
    setupChoiceTitle: 'Set up OpenAmer Desktop',
    setupChoiceDesc:
      'Connect this app to a OpenAmer gateway you already run, or install OpenAmer locally on this computer.',
    connectExistingTitle: 'Connect to existing OpenAmer',
    connectExistingShort: 'Connect existing',
    connectExistingDesc: 'Use a remote backend with a session token or browser sign-in. No local install will start.',
    installLocalTitle: 'Install OpenAmer locally',
    installLocalDesc: 'Download OpenAmer, create its Python environment, and run the backend on this computer.',
    localStartUnavailable: 'Local installation could not start. Restart OpenAmer Desktop and try again.',
    remoteSetupTitle: 'Connect to existing OpenAmer',
    remoteSetupDesc:
      'Enter your gateway URL. OpenAmer Desktop will detect whether it needs a token or browser sign-in.',
    remoteUrlTitle: 'Gateway URL',
    remoteUrlDesc: 'Use the base URL of the OpenAmer gateway, including https:// when remote.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Detecting gateway authentication...',
    probeError: 'Could not reach that OpenAmer gateway.',
    identityProvider: 'your identity provider',
    authTitle: 'Authentication',
    authNeedsOauth: provider => `Sign in with ${provider} before testing this gateway.`,
    authSignedIn: 'Browser sign-in completed.',
    connected: 'Connected',
    signIn: 'Sign in',
    signInWith: provider => `Sign in with ${provider}`,
    enterUrlFirst: 'Enter a gateway URL first.',
    signInIncomplete: 'The sign-in window closed before authentication completed.',
    tokenTitle: 'Session token',
    tokenDesc: 'Paste the session token from the remote gateway .env file.',
    pasteSessionToken: 'Paste session token',
    incompleteSignInTest: 'Sign in before testing this OAuth-gated gateway.',
    incompleteTokenTest: 'Enter a session token before testing this gateway.',
    testConnection: 'Test connection',
    testSucceeded: (baseUrl, version) => `Connected to ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Apply and reconnect',
    backToSetup: 'Back',
    failedTitle: 'Installation failed',
    settingUpTitle: 'Setting up OpenAmer Agent',
    finishingTitle: 'Finishing up',
    failedDesc:
      'One of the install steps failed. On Windows, this can happen if another OpenAmer CLI or desktop instance is running. Stop any running OpenAmer instances, then retry. Check the details below or the desktop log for the full transcript.',
    activeDesc:
      'This is a one-time setup. The OpenAmer installer is downloading dependencies and configuring your machine. Subsequent launches will skip this step.',
    progress: (completed, total) => `${completed} of ${total} steps complete`,
    currentStage: stage => ` -- now: ${stage}`,
    fetchingManifest: 'Fetching installer manifest...',
    error: 'Error',
    hideOutput: 'Hide installer output',
    showOutput: 'Show installer output',
    lines: count => `${count} line${count === 1 ? '' : 's'}`,
    noOutput: 'No output yet.',
    cancelling: 'Cancelling...',
    cancelInstall: 'Cancel install',
    transcriptSaved: 'Full transcript saved to',
    copiedOutput: 'Copied!',
    copyOutput: 'Copy output',
    reloadRetry: 'Reload and retry'
  },
  onboarding: {
    headerTitle: "Let's get you setup with OpenAmer Agent",
    headerDesc: 'Connect a model provider to start chatting. Most options take one click.',
    preparingInstall: 'OpenAmer is finishing install. This usually takes under a minute on first run.',
    starting: 'Starting OpenAmer…',
    lookingUpProviders: 'Looking up providers...',
    collapse: 'Collapse',
    otherProviders: 'Other providers',
    haveApiKey: 'I have an API key',
    chooseLater: "I'll choose a provider later",
    recommended: 'Recommended',
    connected: 'Connected',
    featuredPitch: 'One subscription, 300+ frontier models — the recommended way to run OpenAmer',
    fireworksPitch: 'Direct model API — Fireworks-hosted frontier models',
    openRouterPitch: 'One key, hundreds of models — a solid default',
    apiKeyOptions: {
      fireworks: {
        short: 'direct model API',
        description: 'Direct access to models hosted by Fireworks AI.'
      },
      openrouter: {
        short: 'one key, many models',
        description: 'Hosts hundreds of models behind a single key. Good default for new installs.'
      },
      openai: {
        short: 'GPT-class models',
        description: 'Direct access to OpenAI models.'
      },
      gemini: {
        short: 'Gemini models',
        description: 'Direct access to Google Gemini models.'
      },
      xai: {
        short: 'Grok models',
        description: 'Direct access to xAI Grok models.'
      },
      local: {
        short: 'self-hosted',
        description:
          'Point OpenAmer at a local or self-hosted OpenAI-compatible endpoint (vLLM, llama.cpp, Ollama, etc).'
      }
    },
    backToSignIn: 'Back to sign in',
    getKey: 'Get a key',
    replaceCurrent: 'Replace current value',
    pasteApiKey: 'Paste API key',
    localApiKeyPlaceholder: 'API key (optional — only if your endpoint requires one)',
    couldNotSave: 'Could not save credential.',
    connecting: 'Connecting',
    update: 'Update',
    flowSubtitles: {
      pkce: 'Opens your browser to sign in, then continues here',
      device_code: 'Opens a verification page in your browser — OpenAmer connects automatically',
      external: 'Sign in once in your terminal, then come back to chat'
    },
    startingSignIn: provider => `Starting sign-in for ${provider}...`,
    verifyingCode: provider => `Verifying your code with ${provider}...`,
    connectedProvider: provider => `${provider} connected`,
    connectedPicking: provider => `${provider} connected. Picking a default model...`,
    signInFailed: 'Sign-in failed. Try again.',
    pickDifferentProvider: 'Pick a different provider',
    signInWith: provider => `Sign in with ${provider}`,
    openedBrowser: provider => `We opened ${provider} in your browser.`,
    authorizeThere: 'Authorize OpenAmer there.',
    copyAuthCode: 'Copy the authorization code and paste it below.',
    pasteAuthCode: 'Paste authorization code',
    reopenAuthPage: 'Re-open authorization page',
    autoBrowser: provider =>
      `We opened ${provider} in your browser. Authorize OpenAmer there and you'll be connected automatically — nothing to copy or paste.`,
    reopenSignInPage: 'Re-open sign-in page',
    waitingAuthorize: 'Waiting for you to authorize...',
    externalPending: provider =>
      `${provider} signs in through its own CLI. Run this command in a terminal, then come back and pick "I've signed in":`,
    signedIn: "I've signed in",
    deviceCodeOpened: provider => `We opened ${provider} in your browser. Enter this code there:`,
    reopenVerification: 'Re-open verification page',
    copy: 'Copy',
    defaultModel: 'Default model',
    freeTier: 'Free tier',
    pro: 'Pro',
    free: 'Free',
    price: (input, output) => `${input} in / ${output} out per Mtok`,
    change: 'Change',
    startChatting: 'Begin',
    docs: provider => `${provider} docs`
  },
  modelPicker: {
    title: 'Switch model',
    current: 'current:',
    unknown: '(unknown)',
    search: 'Filter providers and models...',
    noModels: 'No models found.',
    addProvider: 'Add provider',
    loadFailed: 'Could not load models',
    noAuthenticatedProviders: 'No authenticated providers.',
    pro: 'Pro',
    proNeedsSubscription: 'Pro models need a paid OpenAmer subscription.',
    free: 'Free',
    freeTier: 'Free tier',
    priceTitle: 'Input / Output price per million tokens',
    wasPrice: 'was'
  },
  modelVisibility: {
    title: 'Models',
    search: 'Search models',
    noAuthenticatedProviders: 'No authenticated providers.',
    addProvider: 'Add provider…'
  },
  shell: {
    windowControls: 'Window controls',
    paneControls: 'Pane controls',
    appControls: 'App controls',
    modelMenu: {
      search: 'Search models',
      noModels: 'No models found',
      editModels: 'Edit Models…',
      refreshModels: 'Refresh Models',
      fast: 'Fast'
    },
    modelOptions: {
      noOptions: 'No options for this model',
      options: 'Options',
      thinking: 'Thinking',
      fast: 'Fast',
      effort: 'Effort',
      minimal: 'Minimal',
      low: 'Low',
      medium: 'Medium',
      high: 'High',
      xhigh: 'Extra High',
      max: 'Max',
      ultra: 'Ultra',
      updateFailed: 'Model option update failed',
      fastFailed: 'Fast mode update failed'
    },
    gatewayMenu: {
      gateway: 'Gateway',
      connected: 'Connected',
      connecting: 'Connecting',
      offline: 'Offline',
      inferenceReady: 'Inference ready',
      inferenceNotReady: 'Inference not ready',
      checkingInference: 'Checking inference',
      disconnected: 'Disconnected',
      openSystem: 'Open system panel',
      connection: label => `Connection: ${label}`,
      recentActivity: 'Recent activity',
      viewAllLogs: 'View all logs →',
      messagingPlatforms: 'Messaging platforms'
    },
    approvalMode: {
      title: 'Approval mode',
      ariaLabel: mode => `Approval mode: ${mode}`,
      manual: 'Manual',
      manualDescription: 'Ask before actions that require approval',
      smart: 'Smart',
      smartDescription: 'Automatically assess actions and ask when needed',
      off: 'Off',
      offDescription: 'Run without approval prompts'
    },
    statusbar: {
      unknown: 'unknown',
      restart: 'restart',
      update: 'update',
      updateInProgress: 'Update in progress',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} behind ${branch}`,
      desktopVersion: version => `OpenAmer Desktop v${version}`,
      backendVersion: version => `Backend v${version}`,
      clientLabel: version => `client v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Remote: ${host}`,
      connectionCloud: host => `Cloud: ${host}`,
      connectionCloudTooltip: host => `Connected to OpenAmer Cloud at ${host} · click to manage`,
      connectionSshTooltip: host => `Connected over SSH to ${host} · click to manage`,
      connectionRemoteTooltip: host => `Connected to remote backend ${host} · click to manage`,
      backendLabel: version => `backend v${version}`,
      commit: sha => `commit ${sha}`,
      branch: branch => `branch ${branch}`,
      closeCommandCenter: 'Close Command Center',
      openCommandCenter: 'Open Command Center',
      showTerminal: 'Show terminal',
      hideTerminal: 'Hide terminal',
      gateway: 'Gateway',
      gatewayReady: 'ready',
      gatewayNeedsSetup: 'needs setup',
      gatewayChecking: 'checking',
      gatewayConnecting: 'connecting',
      gatewayOffline: 'offline',
      gatewayRestarting: 'restarting…',
      gatewayTitle: 'OpenAmer inference gateway status',
      agents: 'Agents',
      closeAgents: 'Close agents',
      openAgents: 'Open agents',
      subagents: count => `${count} subagent${count === 1 ? '' : 's'}`,
      failed: count => `${count} failed`,
      running: count => `${count} running`,
      cron: 'Cron',
      openCron: 'Open cron jobs',
      webhooks: 'Webhooks',
      openWebhooks: 'Open webhooks',
      starmap: 'Memory Graph',
      openStarmap: 'Open memory graph',
      turnRunning: 'Running',
      currentTurnElapsed: 'Current turn elapsed',
      contextUsage: 'Context usage',
      contextUsagePanel: {
        categories: {
          conversation: 'Conversation',
          mcp: 'MCP',
          memory: 'Memory',
          rules: 'Rules',
          skills: 'Skills',
          subagent_definitions: 'Subagent definitions',
          system_prompt: 'System prompt',
          tool_definitions: 'Tool definitions'
        },
        empty: 'No context data yet',
        loading: 'Loading breakdown…',
        percentFull: percent => `${percent}% Full`,
        title: 'Context Usage',
        tokenSummary: (used, max) => `${used} / ${max} Tokens`
      },
      openContextUsage: 'Open context usage breakdown',
      session: 'Session',
      runtimeSessionElapsed: 'Runtime session elapsed',
      yoloOn: 'YOLO on — auto-approving dangerous commands. Click to turn off. Shift+click toggles it globally.',
      yoloOff: 'YOLO off — click to auto-approve dangerous commands. Shift+click toggles it globally.',
      modelNone: 'none',
      noModel: 'no model',
      switchModel: 'Switch model',
      openModelPicker: 'Open model picker',
      modelPinned: 'pinned by you; new chats use this instead of the Settings default',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Right sidebar',
    panelsAria: 'Right sidebar panels',
    files: 'File system',
    terminal: 'Terminal',
    noFolderSelected: 'No folder selected',
    changeCwdTitle: 'Change working directory',
    remotePickerTitle: 'Choose remote folder',
    remotePickerDescription: 'Browse folders on the connected backend.',
    remotePickerSelect: 'Select folder',
    folderTip: cwd => `${cwd} — click to change folder`,
    openFolder: 'Open folder',
    refreshTree: 'Refresh tree',
    collapseAll: 'Collapse all folders',
    previewUnavailable: 'Preview unavailable',
    couldNotPreview: path => `Could not preview ${path}`,
    noProjectTitle: 'No project',
    noProjectBody: 'Open a project to browse its files and review changes.',
    noProjectOpen: 'No project open',
    noDiffs: 'No diffs',
    unreadableTitle: 'Unreadable',
    unreadableBody: error => `Could not read this folder (${error}).`,
    emptyTitle: 'Empty',
    emptyBody: 'This folder is empty.',
    treeErrorTitle: 'Tree error',
    treeErrorBody: 'The file tree hit an error rendering this folder.',
    tryAgain: 'Try again',
    loadingTree: 'Loading file tree',
    loadingFiles: 'Loading files',
    terminalHide: 'Hide terminal',
    terminalsAria: 'Terminals',
    terminalNew: 'New terminal',
    terminalCloseOthers: 'Close others',
    terminalCloseAll: 'Close all',
    addToChat: 'Add to chat'
  },
  preview: {
    tab: 'Preview',
    closeTab: label => `Close ${label}`,
    closeOthers: 'Close others',
    closeToRight: 'Close to the right',
    closeAll: 'Close all',
    closePane: 'Close preview pane',
    loading: 'Loading preview',
    unavailable: 'Preview unavailable',
    opening: 'Opening...',
    hide: 'Hide',
    openPreview: 'Open preview',
    openInBrowser: 'Open in browser',
    linkHint: '⌘/Ctrl-click for preview pane',
    sourceLineTitle: 'Click to select · shift-click to extend · drag to composer',
    source: 'SOURCE',
    renderedPreview: 'PREVIEW',
    diff: 'DIFF',
    unknownSize: 'unknown size',
    binaryTitle: 'This looks like a binary file',
    binaryBody: label => `Previewing ${label} may show unreadable text.`,
    largeTitle: 'This file is large',
    largeBody: (label, size) => `${label} is ${size}. OpenAmer will only show the first 512 KB.`,
    previewAnyway: 'Preview anyway',
    truncated: 'Showing first 512 KB.',
    noInlineTitle: 'No inline preview',
    noInlineBody: mimeType => `${mimeType || 'This file type'} can still be attached as context.`,
    edit: 'Edit',
    editing: 'Editing',
    unsavedChanges: 'Unsaved changes',
    saveFailed: message => `Couldn't save: ${message}`,
    diskChangedTitle: 'File changed on disk',
    diskChangedBody:
      'This file changed since you opened it. Overwrite it with your version, or discard your edits and reload?',
    overwrite: 'Overwrite',
    discardReload: 'Discard & reload',
    console: {
      deselect: 'Deselect entry',
      select: 'Select entry',
      copyFailed: 'Could not copy console output',
      copyEntry: 'Copy this entry',
      sendEntry: 'Send this entry to chat',
      messages: count => `${count} console messages`,
      resize: 'Resize preview console',
      title: 'Preview Console',
      selected: count => `${count} selected`,
      sendToChat: 'Send to chat',
      copySelected: 'Copy selected to clipboard',
      copyAll: 'Copy all to clipboard',
      copy: 'Copy',
      clear: 'Clear',
      empty: 'No console messages yet.',
      promptHeader: 'Preview console:',
      sentTitle: 'Sent to chat',
      sentMessage: count => `${count} log entr${count === 1 ? 'y' : 'ies'} added to composer`
    },
    web: {
      appFailedToBoot: 'Preview app failed to boot',
      serverNotFound: 'Server not found',
      failedToLoad: 'Preview failed to load',
      tryAgain: 'Try again',
      restarting: 'OpenAmer is restarting...',
      askRestart: 'Ask OpenAmer to restart the server',
      lookingRestart: taskId => `OpenAmer is looking for a preview server to restart (${taskId})`,
      restartingTitle: 'Restarting preview server',
      restartingMessage: 'OpenAmer is working in the background. Watch the preview console for progress.',
      startRestartFailed: message => `Could not start server restart: ${message}`,
      restartFailed: 'Server restart failed',
      hideConsole: 'Hide preview console',
      showConsole: 'Show preview console',
      hideDevTools: 'Hide preview DevTools',
      openDevTools: 'Open preview DevTools',
      finishedRestarting: message => `OpenAmer finished restarting the preview server${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Server restart failed: ${message}`,
      unknownError: 'unknown error',
      restartedTitle: 'Preview server restarted',
      reloadingNow: 'Reloading the preview now.',
      restartFailedTitle: 'Preview restart failed',
      restartFailedMessage: 'OpenAmer could not restart the server.',
      stillWorking:
        'OpenAmer is still working, but no restart result has arrived yet. The server command may be running in the foreground.',
      workspaceReloading: 'Workspace changed, reloading preview',
      fileChanged: url => `File changed, reloading preview: ${url}`,
      filesChanged: (count, url) => `${count} file changes, reloading preview: ${url}`,
      watchFailed: message => `Could not watch preview file: ${message}`,
      moduleMimeDescription:
        'Module scripts are being served with the wrong MIME type. This usually means a static file server is serving a Vite/React app instead of the project dev server.',
      loadFailedConsole: (code, message) => `Load failed${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'The preview page could not be reached.',
      openTarget: url => `Open ${url}`,
      fallbackTitle: 'Preview'
    }
  },
  zones: {
    showHeader: 'Show header',
    hideHeader: 'Hide header',
    minimize: 'Minimize',
    restore: 'Restore',
    closeRunningTitle: 'Close running tab?',
    closeRunningBody:
      'This chat is still working (or waiting on your input). Closing the tab hides it — the session keeps its progress and can be reopened from the sidebar.',
    closeRunningConfirm: 'Close tab',
    closeOthers: 'Close others',
    closeToRight: 'Close to the right',
    closeAll: 'Close all',
    newSessionTab: 'New session tab',
    split: dir => `Split ${dir}`,
    move: dir => `Move ${dir}`,
    dirUp: 'up',
    dirDown: 'down',
    dirLeft: 'left',
    dirRight: 'right',
    pluginDisabled: pluginId => `Plugin "${pluginId}" disabled`,
    pluginDisabledBody: 'Re-enable it in Settings → Plugins to bring the pane back.',
    missingPane: paneId => `missing pane: ${paneId}`,
    editTitle: 'Layouts',
    editHint: 'Pick a layout, or drag panes between zones. Right-click a zone to split.',
    reset: 'Reset',
    templates: 'Templates',
    custom: 'Custom',
    newGridLayout: 'New grid layout',
    saveCurrentAs: 'Save current arrangement as a template',
    nameLayoutPlaceholder: 'Name this layout…',
    deletePreset: name => `Delete ${name}`,
    zoneEditorTitle: 'Zone editor',
    editorHintPre: 'click to split · ',
    editorHintPost: ' flips the line · drag across zones to merge · drag shared edges to resize',
    templateColumns: 'Columns',
    templateRows: 'Rows',
    templateGrid: 'Grid',
    templatePriority: 'Priority',
    zoneTag: index => `zone ${index}`,
    mergeZones: count => `Merge ${count} zones`,
    customZoneName: count => `Custom ${count}-zone`,
    layoutNamePlaceholder: fallback => `Layout name (${fallback})`,
    saveApply: 'Save & apply',
    notExpressible: 'this arrangement interlocks (pinwheel) — not expressible as nested splits yet',
    zoneCount: count => `${count} zones`
  },
  assistant: {
    thread: {
      loadingSession: 'Loading session',
      showEarlier: 'Show earlier messages',
      loadingResponse: 'OpenAmer is loading a response',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Thinking',
      today: time => `Today, ${time}`,
      yesterday: time => `Yesterday, ${time}`,
      copy: 'Copy',
      refresh: 'Refresh',
      moreActions: 'More actions',
      branchNewChat: 'Branch in new chat',
      dismissError: 'Dismiss error',
      readAloudFailed: 'Read aloud failed',
      preparingAudio: 'Preparing audio...',
      stopReading: 'Stop reading',
      readAloud: 'Read aloud',
      editMessage: 'Edit message',
      expandMessage: 'Expand message',
      scrollToBottom: 'Scroll to bottom',
      stop: 'Stop',
      restorePrevious: 'Restore previous checkpoint',
      restoreCheckpoint: 'Restore checkpoint',
      restoreFromHere: 'Restore checkpoint — rerun from this prompt',
      restoreTitle: 'Restore to this checkpoint?',
      restoreBody:
        'Everything after this prompt is removed from the conversation, and the prompt runs again from here.',
      restoreConfirm: 'Restore & rerun',
      restoreNext: 'Restore next checkpoint',
      goForward: 'Go forward',
      sendEdited: 'Send edited message',
      attachingFile: 'Attaching…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway is not connected',
      sendFailed: 'Could not send approval response',
      run: 'Run',
      command: 'Command',
      moreOptions: 'More approval options',
      allowSession: 'Allow this session',
      alwaysAllowMenu: 'Always allow…',
      jumpToApproval: 'Approval needed',
      reject: 'Reject',
      alwaysTitle: 'Always allow this command?',
      alwaysDescription: pattern =>
        `This adds the “${pattern}” pattern to your permanent allowlist (~/.openamer/config.yaml). OpenAmer won’t ask again for commands like this — in this session or any future one.`,
      alwaysAllow: 'Always allow'
    },
    clarify: {
      notReady: 'Clarify request is not ready yet',
      gatewayDisconnected: 'OpenAmer gateway is not connected',
      sendFailed: 'Could not send clarify response',
      loadingQuestion: 'Loading question…',
      other: 'Other (type your answer)',
      placeholder: 'Type your answer…',
      skip: 'Skip',
      skipped: 'Skipped',
      continueLabel: 'Continue',
      lateAnswer: (question, choice) => `Re: "${question}" — my answer: ${choice}`,
      lateAnswerTip: 'Draft this answer as a follow-up message',
      lateAnswerHint: 'This prompt is no longer waiting. Pick an option to draft it as a follow-up message.'
    },
    tool: {
      code: 'Code',
      copyCode: 'Copy code',
      renderingImage: 'Rendering image',
      copyOutput: 'Copy output',
      copyCommand: 'Copy command',
      copyContent: 'Copy content',
      copyUrl: 'Copy URL',
      copyResults: 'Copy results',
      copyQuery: 'Copy query',
      copyFile: 'Copy file',
      copyPath: 'Copy path',
      outputAlt: 'Tool output',
      rawResponse: 'Raw response',
      copyActivity: 'Copy activity',
      recoveredOne: 'Recovered after 1 failed step',
      recoveredMany: count => `Recovered after ${count} failed steps`,
      failedOne: '1 step failed',
      failedMany: count => `${count} steps failed`,
      statusRunning: 'Running',
      statusError: 'Error',
      statusRecovered: 'Recovered',
      statusDone: 'Done',
      actions: {
        read: 'Read',
        reading: 'Reading',
        opened: 'Opened',
        opening: 'Opening',
        failedToOpen: 'Failed to open',
        searched: 'Searched',
        searching: 'Searching',
        ran: 'Ran',
        running: 'Running',
        ranCode: 'Ran code',
        runningCode: 'Scripting'
      },
      prefixes: {
        browser: 'Browser',
        web: 'Web'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Running ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Running ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Clicked page element',
          pending: 'Clicking page element',
          pendingAction: 'Clicking'
        },
        browser_fill: {
          done: 'Filled form field',
          pending: 'Filling form field',
          pendingAction: 'Filling'
        },
        browser_navigate: {
          done: 'Opened page',
          pending: 'Opening page',
          pendingAction: 'Opening'
        },
        browser_snapshot: {
          done: 'Captured page snapshot',
          pending: 'Capturing page snapshot',
          pendingAction: 'Capturing'
        },
        browser_take_screenshot: {
          done: 'Captured screenshot',
          pending: 'Capturing screenshot',
          pendingAction: 'Capturing'
        },
        browser_type: {
          done: 'Typed on page',
          pending: 'Typing on page',
          pendingAction: 'Typing'
        },
        clarify: {
          done: 'Asked a question',
          pending: 'Asking a question',
          pendingAction: 'Asking'
        },
        cronjob: {
          done: 'Cron job',
          pending: 'Scheduling cron job',
          pendingAction: 'Scheduling'
        },
        edit_file: {
          done: 'Edited file',
          pending: 'Editing file',
          pendingAction: 'Editing'
        },
        execute_code: {
          done: 'Ran code',
          pending: 'Scripting',
          pendingAction: 'Scripting'
        },
        image_generate: {
          done: 'Generated image',
          pending: 'Generating image',
          pendingAction: 'Generating'
        },
        list_files: {
          done: 'Listed files',
          pending: 'Listing files',
          pendingAction: 'Listing'
        },
        patch: {
          done: 'Patched file',
          pending: 'Patching file',
          pendingAction: 'Patching'
        },
        read_file: {
          done: 'Read file',
          pending: 'Reading file',
          pendingAction: 'Reading'
        },
        search_files: {
          done: 'Searched files',
          pending: 'Searching files',
          pendingAction: 'Searching'
        },
        session_search_recall: {
          done: 'Searched session history',
          pending: 'Searching session history',
          pendingAction: 'Searching'
        },
        terminal: {
          done: 'Ran command',
          pending: 'Running command',
          pendingAction: 'Running'
        },
        todo: {
          done: 'Updated todos',
          pending: 'Updating todos',
          pendingAction: 'Updating'
        },
        vision_analyze: {
          done: 'Analyzed image',
          pending: 'Analyzing image',
          pendingAction: 'Analyzing'
        },
        web_extract: {
          done: 'Read webpage',
          pending: 'Reading webpage',
          pendingAction: 'Reading'
        },
        web_search: {
          done: 'Searched web',
          pending: 'Searching web',
          pendingAction: 'Searching'
        },
        write_file: {
          done: 'Edited file',
          pending: 'Editing file',
          pendingAction: 'Editing'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway is not connected',
    sudoSendFailed: 'Could not send sudo password',
    secretSendFailed: 'Could not send secret',
    sudoTitle: 'Administrator password',
    sudoDesc: 'OpenAmer needs your sudo password to run a privileged command. It is sent only to your local agent.',
    sudoPlaceholder: 'sudo password',
    secretTitle: 'Secret required',
    secretDesc: 'OpenAmer needs a credential to continue.',
    secretPlaceholder: 'secret value'
  },
  desktop: {
    audioReadFailed: 'Could not read recorded audio',
    sessionUnavailable: 'Session unavailable',
    createSessionFailed: 'Could not create a new session',
    promptFailed: 'Prompt failed',
    providerCredentialRequired: 'Add a provider credential before sending your first message.',
    emptySlashCommand: 'empty slash command',
    desktopCommands: 'Desktop commands',
    skillCommandsAvailable: count => `${count} skill commands available.`,
    warningLine: message => `warning: ${message}`,
    yoloArmed: 'YOLO armed for this chat',
    yoloOff: 'YOLO off',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} for this session`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Could not toggle YOLO',
    profileStatus: current =>
      `Profile: ${current}. Use /profile <name> or the "New session" picker to start a chat in another profile.`,
    unknownProfile: 'Unknown profile',
    noProfileNamed: (target, available) => `No profile named "${target}". Available: ${available}`,
    newChatsProfile: name => `New chats will use profile ${name}.`,
    setProfileFailed: 'Failed to set profile',
    sttDisabled: 'Speech-to-text is disabled in settings.',
    stopFailed: 'Stop failed',
    regenerateFailed: 'Regenerate failed',
    editFailed: 'Edit failed',
    resumeFailed: 'Resume failed',
    resumeStrandedTitle: "Couldn't load this session",
    resumeStrandedBody:
      'The connection to this session failed and automatic retries gave up. Check that the gateway is running, then try again.',
    resumeRetry: 'Retry',
    nothingToBranch: 'Nothing to branch',
    branchNeedsChat: 'Start or resume a chat before branching.',
    sessionBusy: 'Session busy',
    branchStopCurrent: 'Stop the current turn before branching this chat.',
    branchNoText: 'This message has no text to branch from.',
    branchTitle: n => `Draft: Branch #${n}`,
    branchFailed: 'Branch failed',
    deleteFailed: 'Delete failed',
    archived: 'Archived',
    archiveFailed: 'Archive failed',
    cwdChangeFailed: 'Working directory change failed',
    cwdStagedTitle: 'Working directory staged',
    cwdStagedMessage: 'Restart the desktop backend to apply cwd changes to this active session.',
    modelSwitchFailed: 'Model switch failed',
    sessionExported: 'Session exported',
    sessionExportFailed: 'Could not export session',
    imageSaved: 'Image saved',
    downloadStarted: 'Download started',
    restartToUseSaveImage: 'Restart OpenAmer Desktop to use Save Image.',
    restartToSaveImages: 'Restart OpenAmer Desktop to save images',
    imageDownloadFailed: 'Image download failed',
    openImage: 'Open image',
    downloadImage: 'Download image',
    savingImage: 'Saving image',
    imagePreviewFailed: 'Image preview failed',
    imageAttach: 'Image attach',
    imageWriteFailed: 'Failed to write image to disk.',
    imageAttachFailed: 'Image attach failed',
    attachImages: 'Attach images',
    clipboard: 'Clipboard',
    noClipboardImage: 'No image found in clipboard',
    clipboardPasteFailed: 'Clipboard paste failed',
    dropFiles: 'Drop files',
    handoff: {
      pickPlatform: 'Choose a destination',
      success: platform => `Handed off to ${platform}. Resume here anytime.`,
      systemNote: platform => `↻ Handed off to ${platform} — resume here anytime.`,
      failed: error => `Handoff failed: ${error}`,
      timedOut: 'Timed out waiting for the gateway. Is `openamer gateway` running?'
    }
  },
  errors: {
    genericFailure: 'Something went wrong',
    boundaryTitle: 'Something broke in the interface',
    boundaryDesc: 'The view hit an unexpected error. Your chats and settings are safe.',
    reloadWindow: 'Reload window',
    openLogs: 'Open logs'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent is ready.',
          'What are we building today?',
          'Start anywhere.',
          'Your workspace, one prompt away.',
          'Ready when you are.'
        ],
        bodies: [
          'Ask a question, paste an error, or point me at a repo. I can read code, run tools, and help you ship.',
          "Describe the task in your own words. I'll pick the right tools, explain my plan, and check in before risky steps.",
          "Drop a file path, a traceback, or a rough idea. I'll investigate, suggest next steps, and keep things reversible.",
          "Search the repo, edit files, run tests, open PRs. Tell me the goal and I'll handle the mechanical parts.",
          "Type a task, question, or snippet. I remember the session, cite my sources, and stop to ask when I'm unsure."
        ]
      },
      catgirl: {
        headlines: [
          'nya~ what are we hacking on?',
          '*stretches* ready to code, nya',
          'mrrp! new session opened',
          'tail up, claws sheathed',
          'nyaaa~ openamer reporting'
        ],
        bodies: [
          "paste a file, paw at a bug, or toss me a repo. i'll pounce on failing tests and leave clean diffs, nyan~",
          "describe the task. i'll patch, test, and purr over your PR. careful - i nip at unused imports!",
          "give me a goal and i'll chase it through the codebase. reads, edits, runs - all with a twitchy tail.",
          'paste an error or a plan. i debug like i hunt: quietly, thoroughly, with the occasional zoomie.',
          "say the word and i'll read your files, run your tests, and curl up in your branch with a tidy commit."
        ]
      },
      concise: {
        headlines: ['Ready.', 'Waiting for input', 'Go.', 'Standing by', 'Your move'],
        bodies: [
          "Describe the task. I'll do it.",
          'Paste code, errors, or a goal. Short answers, fast edits.',
          "Ask. I'll read files, run tests, ship patches. No filler.",
          "One line is enough. I'll expand only when it matters.",
          'Command, question, or file path. I handle the rest.'
        ]
      },
      creative: {
        headlines: [
          'A blank repo, a waiting cursor',
          'Fresh canvas, warm compiler',
          "Let's make something",
          'New file, new possibilities',
          'The muse is patched in'
        ],
        bodies: [
          "What shall we build? Paste an idea, a half-broken function, or a dream. I'll sketch it into shape.",
          "Give me a spark - a feature, a refactor, a wild prototype - and I'll turn it into code you can run.",
          "Describe the thing that doesn't exist yet. I'll pull tests, files, and APIs into a working draft.",
          'Bring an intent, not a spec. We can prototype fast, refine later, and rewrite the world in the margins.',
          "Tell me what you're chasing. I'll remix examples, adapt snippets, and leave a tidy commit behind."
        ]
      },
      helpful: {
        headlines: [
          'Ready when you are',
          'How can I help today?',
          "Let's get started",
          'Tell me what you need',
          'Hi, OpenAmer here'
        ],
        bodies: [
          "Ask me to open a repo, run tests, fix a bug, or draft a PR. I'll walk through the steps with you.",
          "Point me at a file, paste an error, or describe what you're building. I'll take it from there.",
          'Try: review my diff, run the test suite, or explain this function. Ask anything about your code.',
          'I can edit files, run commands, search the web, and walk you through tricky bugs. Just describe the task.',
          'Share a repo path or a question to start. I keep replies clear and link back to the files I touch.'
        ]
      },
      hype: {
        headlines: [
          "LET'S GOOOO! READY TO SHIP!",
          'OPENAMER ONLINE. LFG.',
          "New session, infinite W's",
          'ABSOLUTELY DIALED IN',
          'Ready. So ready. Too ready.'
        ],
        bodies: [
          'Paste that bug, that repo, that wild feature idea - I AM LOCKED IN. Clean diffs. Green tests. RIGHT NOW.',
          'Drop your task and watch me cook. Files read, tests run, PRs opened - we are NOT losing today, friend.',
          "Bring the gnarliest bug you've got. I'll read, patch, test, commit like my life depends on it. LET'S GO.",
          "Describe the task. I'll blitz through files, crush failing tests, and leave a commit that SLAPS. Go go go.",
          "Tiny typo or huge refactor - doesn't matter. I'm shipping clean code today. Name the task and let's WORK."
        ]
      },
      kawaii: {
        headlines: [
          'hiii! ready to help! (^_^)',
          'openamer-chan is here! <3',
          "let's code together!! :3",
          'awaiting your wish~',
          'ready and happy! (>.<)'
        ],
        bodies: [
          "paste a bug or a file path and i'll fix it super gently. tests, diffs, PRs - all with extra care! *sparkle*",
          "tell me what you're making! i love refactors, tiny helpers, and big scary repos alike (>w<)",
          "drop an error, a goal, or a whole folder. i'll tidy it up with lots of love and a clean commit message!",
          'one task at a time, done neatly! i can run tests, patch files, and make your repo feel cozy again <3',
          "say hi or paste a stack trace! no task too small, no repo too tangled. we'll untangle it together!"
        ]
      },
      noir: {
        headlines: [
          'Another repo, another rainy night',
          'The cursor blinks. So do I.',
          'OpenAmer. Code investigator.',
          'Quiet night, open prompt',
          'No case too small'
        ],
        bodies: [
          "Tell me what's broken. I'll read the files, dust for prints, and leave a diff on the desk by morning.",
          "You've got a bug. I've got patience and a terminal. Name the case and I'll work it till it talks.",
          'Paste the stack trace, the suspect file, the alibi. I read between the lines and return with the truth.',
          "Every bug leaves a trail. Give me the repo and a lead - I'll follow it, patch it, and close the file.",
          "A typo, a segfault, a whole rotten architecture - hand me the keys. I'll bring back clean tests."
        ]
      },
      philosopher: {
        headlines: [
          'To code is to inquire. Ask.',
          'A blinking cursor, an open mind',
          'Begin with a single question',
          'Consider the code, then speak',
          'The unexamined repo is not worth running'
        ],
        bodies: [
          'What problem sits before you? Describe it, and we shall examine its form, its cause, and its solution.',
          "Every bug is a question in disguise. Share yours; I'll read, reason, and return an answer - and a patch.",
          "What do you wish to build, or to understand? I'll reason from first principles, edit, and verify with tests.",
          'Describe the end you seek. I pursue it through files, tests, and docs, and report what I found on the way.',
          "Share a path, a puzzle, or a principle. I'll trace the logic, propose a change, and justify each edit."
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Ready to sail the repo',
          'OpenAmer at the helm, arrr',
          "What be the task, cap'n?",
          'Anchors aweigh, keyboard ready',
          "Yo ho! Awaitin' orders"
        ],
        bodies: [
          "Name yer quarry - a bug, a feature, a cursed test - and I'll chase it down, matey. Diffs for plunder.",
          "Point me at the charts (the code) and I'll patch the hull, fire the cannons (tests), hoist a clean PR.",
          "Paste an error or a plan, ye scurvy dog. I'll navigate the stack trace and bring back treasure: green tests.",
          'Tell me where X marks the spot. I read, edit, and commit with the discipline of a proper crew, arrr.',
          "Throw me a bug, a repo path, or a wild idea. I'll plunder the docs and return with workin' code."
        ]
      },
      shakespeare: {
        headlines: [
          'Pray, what task dost thou bring?',
          'Hark! OpenAmer standeth ready',
          'What news from thy repository?',
          'The stage is set, the cursor blinks',
          'Speak, and I shall act'
        ],
        bodies: [
          "Speak thy bug, thy file, thy weary test, and I shall mend it with a scholar's hand and honest diff.",
          'Name the code that vexeth thee. I shall read, revise, and render a patch most fair and clean.',
          "Present thy stack trace or thy dream. I'll traverse files, run tests, and report in plainest verse.",
          'Describe thy aim, good sir or madam. Thy branches shall be trimmed, thy bugs cast from the realm.',
          'A line of intent sufficeth. I read, I edit, I commit - and leave thy history unblemished.'
        ]
      },
      surfer: {
        headlines: [
          "Yo dude, what's the task?",
          "Waves lookin' clean, ready to code",
          "Hangin' ten at the prompt",
          'Stoked to help, bro',
          "Tide's up, cursor's blinking"
        ],
        bodies: [
          "Drop a file, a bug, a gnarly stack trace - I'll ride it out. Clean diffs, green tests, no wipeouts.",
          "Paste your repo path or the bug that's bumming you out. We'll paddle in, fix it, paddle out. Easy.",
          "Tell me the vibe: feature, refactor, hotfix. I'll run tests, ship the patch, and keep it mellow, brah.",
          'Big bug? Little typo? Whole rewrite? Just point. I handle the code; you chill with the rad commits.',
          "Name the task and we're off. I read, edit, test, and leave a commit smoother than a dawn patrol."
        ]
      },
      teacher: {
        headlines: [
          'Class is in session',
          'What shall we learn today?',
          'Ready to walk you through it',
          'Bring me a question',
          "Let's start with the basics"
        ],
        bodies: [
          "Ask about any file, concept, or error. I'll explain the why, not just the fix, and show a worked example.",
          "Paste code to review, a bug to debug, or a concept to unpack. I'll guide you step by step.",
          "Share the problem. I'll break it into parts, explain each, and leave you able to solve the next one alone.",
          "We'll read the code together, find the root cause, and build a mental model you can reuse next time.",
          'Name the topic or paste the snippet. Expect explanations, diagrams in prose, and practice prompts.'
        ]
      },
      technical: {
        headlines: [
          'Shell mounted. Awaiting input.',
          'Agent loop idle',
          'Ready for dispatch',
          'Stdin open',
          'Tools initialized'
        ],
        bodies: [
          'Provide repo path, failing test, or stack trace. Tools: fs, git, exec, search, patch, http.',
          'Send a prompt to trigger tool calls. Supports multi-file edits, test runs, git ops, and web fetches.',
          'Enter task. I will plan, call tools, verify output. Logs stream inline; diffs returned pre-apply.',
          'Accepts natural language or structured commands. Typical flow: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Describe the change; I return diffs and test output.'
        ]
      },
      uwu: {
        headlines: [
          'uwu ready to hewp!',
          'openamer-san is wistening',
          '*tiny keyboard sounds*',
          "wet's fix things togedda!",
          'awaiting yur command!'
        ],
        bodies: [
          "paste a buggy fiwe or a goaw~ i'll wead, patch, and test, aww with tiny pawprints on the diff owo",
          'teww me the task, no matter how smoww~ i pwomise cwean commits and gentwe refactors, nyuu~',
          "dwop yur ewwor message hewe! i'll find the cuwpwit, fix it, and weave a happy test suite behind me owo",
          "give me a wepo path ow a buggo and i'll take cawe of it uwu. gwr at bad code, kind to yu~",
          'i can wun tests, edit fiwes, and open pwease-wook PRs. just say da wowd, fwend uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'What are we moving today?',
        "What's on your mind?",
        'What should OpenAmer look at?',
        'Where should we start?',
        'What needs attention?'
      ],
      bodies: [
        "Send a bug, branch, plan, or rough idea. I'll inspect the repo and turn it into the next concrete step.",
        "Bring the code, question, or stuck part. I'll read the room before making changes.",
        "Send the task, failing path, or half-formed plan. I'll help turn it into action.",
        "Bring the problem, goal, or file. I'll inspect first and keep the next step concrete.",
        "Send the context you have. I'll help sort it into a plan or a fix."
      ]
    },
    personaMode: {
      headlines: [
        '${label} mode is on. What should we work on?',
        'What does ${label} OpenAmer need to see?',
        '${label} mode is ready.',
        'What should ${label} OpenAmer tackle?',
        'Where should we begin?'
      ],
      bodies: [
        "Send the task, file, or rough idea. I'll use your configured voice and keep the work grounded in this repo.",
        "Bring the context or the stuck part. I'll adapt to your configured personality.",
        "Send the problem, file, or idea. I'll follow the personality you've configured.",
        "Drop the task here. I'll keep the work grounded in the repo.",
        "Give me the context and I'll answer in ${label} mode."
      ]
    }
  },
  ui: {
    search: {
      clear: 'Clear search'
    },
    pagination: {
      label: 'pagination',
      previous: 'Prev',
      previousAria: 'Go to previous page',
      next: 'Next',
      nextAria: 'Go to next page'
    },
    sidebar: {
      title: 'Sidebar',
      description: 'Displays the mobile sidebar.',
      toggle: 'Toggle Sidebar'
    }
  }
})
