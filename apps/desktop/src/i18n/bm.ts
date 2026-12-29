import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// bm — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const bm = defineLocale({
  common: {
    error: 'Fili',
    expand: 'Jiya',
    failed: 'A ma ɲɛ',
    formatJson: 'JSON labɛn',
    free: 'Gratis',
    loading: 'A bɛ dan…',
    notSet: 'A ma sigi',
    refresh: 'A kura',
    remove: 'Bɔ',
    replace: 'Yɛlɛ',
    retry: 'Kokura',
    run: 'Boli',
    send: 'Ci',
    set: 'Sigi',
    skip: 'Tɛmɛ',
    update: 'A kura',
    on: 'A bɛ',
    off: 'A tɛ',
    apply: 'A ta',
    back: 'Kɔ',
    save: 'Mara',
    saving: 'Marali…',
    cancel: 'Bila',
    change: 'Yɛlɛma',
    choose: 'Sugandi',
    clear: 'Jɔsi',
    close: 'Da',
    collapse: 'Bin',
    confirm: 'Sɔsɔ',
    connect: 'Jɔ',
    connecting: 'Jɔli…',
    continue: 'Taa ɲɛ',
    copied: 'Kɔpira',
    copy: 'Kɔpi',
    copyFailed: 'Kɔpi ma ɲɛ',
    delete: 'Bɔ',
    docs: 'Sɛbɛnw',
    done: 'A ban',
    tryHint: term => `“${term}” lajɛ`
  },
  fileMenu: {
    revealFinder: 'A jira Finder kɔnɔ',
    revealExplorer: 'A jira File Explorer kɔnɔ',
    revealFileManager: "Da dosie min b'a la",
    revealInSidebar: 'A jira fayili yiri kɔnɔ',
    copyPath: 'Sira kɔpi',
    copyRelativePath: 'Sira relatif kɔpi',
    rename: 'Tɔgɔ yɛlɛma…',
    delete: 'Bɔ',
    renameTitle: 'Tɔgɔ yɛlɛma',
    renameLabel: 'Tɔgɔ kura',
    deleteBody: 'A bɛna taa Bɔyɔrɔ la — i bɛ se ka a segin yen.',
    pathCopied: 'Sira kɔpilen',
    deleteTitle: name => `${name} jɔsi?`
  },
  boot: {
    ready: 'OpenAmer Desktop labɛnnen.',
    steps: {
      connectingGateway: 'Kɔnɛkti live desktop gateway la',
      loadingSettings: 'OpenAmer paramɛtrw bɛ don',
      loadingSessions: 'Sesiɔn kuraw bɛ don',
      startingDesktopConnection: 'Desktop kɔnɛksɔn bɛ daminɛ',
      startingOpenAmerDesktop: 'OpenAmer Desktop bɛ daminɛ…'
    },
    errors: {
      backgroundExited: 'OpenAmer background baara bɔra.',
      backgroundExitedDuringStartup: 'OpenAmer background baara bɔra daminɛ waati.',
      backendStopped: 'Backend jɔra',
      desktopBootFailed: 'Desktop boot falen',
      gatewayConnectionLost: 'Gateway jɔli tunten',
      gatewaySignInRequired: 'Gateway dɔnni wajibiyalen',
      ipcBridgeUnavailable: 'Desktop IPC bridge tɛ yen.'
    },
    failure: {
      title: 'OpenAmer man se ka daminɛ',
      description:
        'Background gateway ma wuli. Aw ye lakɔli taabolo dɔ kɛ nin jiginna. Foyi tɛ aw ka barokɛw walima paramɛtiriw bɔ yen.',
      remoteTitle: 'Remote gateway dɔnni wajibiyalen',
      remoteDescription:
        'Aw ka remote gateway waati tɛmɛnen. Aw ye dɔn tugun walisa ka jɔli segin. Foyi tɛ aw ka barokɛw walima paramɛtiriw bɔ yen.',
      retry: 'Seginka',
      repairInstall: 'Instalasi lakɔlɔ',
      useLocalGateway: 'Local gateway baara',
      gatewaySettings: 'Gateway paramɛtiriw',
      back: 'Segin',
      openLogs: 'Logs da',
      repairHint: 'Lakɔlɔ bɛ installer segin ka kɛ, a bɛ se ka miniti dama ta masin kura kan.',
      signOutAndSignIn: 'Bɔ & dɔn',
      remoteFailureHint: 'Aw ye gateway URL ni dɔnni lajɛ Gateway paramɛtiriw kɔnɔ, walima aw ye ta local gateway la.',
      hideRecentLogs: 'Logs kura dogo',
      showRecentLogs: 'Logs kura jira',
      signedInTitle: 'Dɔnnen',
      signedInMessage: 'Ka jɔli segin remote gateway la…',
      signInIncompleteTitle: 'Doni man dafa',
      signInIncompleteMessage: 'Doni fɛnɛrɛ datugura ka yɛrɛdɔn ban.',
      signInFailed: 'Doni ma ɲɛ',
      signInToRemoteGateway: 'Doni ka taa janya gateway la',
      identityProvider: 'i yɛrɛdɔn di baga',
      remoteSignInHint: signInLabel =>
        `A bɛ bɔ yɔrɔjan ɛntɛrinɛti lajɛlan ka donni maralen na, ka sɔrɔ ka ${signInLabel} da wuli. Aw ka sigiyɔrɔ tɛmɛsira kɛ ka taa kɔfɛ baarakɛlan faralen kan.`,
      signInWithProvider: provider => `I ka don ${provider} fɛ`
    },
    desktopBootFailedWithMessage: message => `Biro porogaramu daminɛ ma se: ${message}`
  },
  notifications: {
    region: 'Kibaru',
    hide: 'Dogɔ',
    show: 'Jira',
    clearAll: 'Bɛɛ jɔsi',
    dismiss: 'Kibaru dogɔ',
    details: 'Kunnafoni',
    copyDetail: 'Kunnafoni kopi',
    copyDetailFailed: 'Kibaru kunnafoni kopi ma se',
    backendOutOfDateTitle: 'Backend man kura',
    backendOutOfDateMessage: 'I ka OpenAmer backend kɔrɔnen don nin desktop build ye; a tɛ baara ɲɛ. A kura la ka bɛn.',
    installMethodUnsupportedTitle: 'Installɔ cɔgɔ tɛ dɛmɛ',
    updateOpenAmer: 'OpenAmer kura la',
    updateReadyTitle: 'Update sɔrɔla',
    seeWhatsNew: 'Ye kura ye',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT bɛ ELEVENLABS_API_KEY la.',
      elevenLabsRejectedKey: 'ElevenLabs ma API key sɔn (401).',
      gatewayAuthFailed: 'Gateway sɔnni ma ɲɛ — i ka API_SERVER_KEY lajɛ.',
      methodNotAllowed: 'Desktop backend ma o ɲinini sɔn (405 Method Not Allowed). OpenAmer Desktop segin a kan.',
      microphonePermission: 'Microphone yɔrɔ sɔnni bali.',
      openaiRejectedApiKey: 'OpenAI ma API key sɔn.',
      openaiTtsNeedsKey: 'OpenAI TTS mago bɛ VOICE_TOOLS_OPENAI_KEY walima OPENAI_API_KEY la.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI banna API kilisi ma (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Speech-to-text labɛn ka voice mode baara.',
      couldNotStartSession: 'Voice session ma se ka daminɛ.',
      microphoneAccessDenied: 'Microphone yɔrɔ sɔnni bali.',
      microphoneConstraintsUnsupported: 'Nin ɲɛ ma microphone constraints dɛmɛ.',
      microphoneFailed: 'Microphone ma ɲɛ.',
      microphoneInUse: 'Microphone bɛ baara la app wɛrɛ fɛ.',
      microphonePermissionDenied: 'Microphone yɔrɔ sɔnni bali.',
      microphoneStartFailed: 'Microphone recording daminɛ ma se.',
      microphoneUnsupported: 'Nin runtime ma microphone recording dɛmɛ.',
      noMicrophone: 'Microphone ma sɔrɔ.',
      noSpeechDetected: 'Kuma ma sɔrɔ.',
      playbackFailed: 'Voice playback ma ɲɛ.',
      recordingFailed: 'Voice recording ma ɲɛ.',
      transcriptionFailed: 'Voice transcription ma ɲɛ.',
      transcriptionUnavailable: 'Kan sɛbɛnli tɛ yen fɔlɔ.',
      tryRecordingAgain: 'Aw bɛ kan jɛli lajɛ tugun.',
      unavailable: 'Kan tɛ yen'
    },
    native: {
      approvalTitle: 'Sɔnni wajibi',
      approveAction: 'Sɔn',
      rejectAction: 'Bɔ',
      inputTitle: 'Donni wajibi',
      inputBody: 'OpenAmer bɛ aw ka jaabi kɔnɔ.',
      turnDoneTitle: 'OpenAmer banna',
      turnDoneBody: 'Jaabi labɛnna.',
      turnErrorTitle: 'Kumadon man ɲɛ',
      backgroundDoneTitle: 'Kɔfɛ baara banna',
      backgroundFailedTitle: 'Kɔfɛ baara man ɲɛ',
      creditsTitle: 'Kredi'
    },
    more: count => `${count} wɛrɛ ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `Yɛlɛma kura ${count}${count === 1 ? '' : 's'} bɛ sɔrɔ.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer kredi banna',
    fallbackMessage: 'Aw ka konti kredi banna. Kredi fara a kan ka tɛmɛ.',
    openBilling: 'Sara da',
    addCredits: 'Kredi fara',
    dismiss: 'A bɔ',
    titleProvider: provider => `Kredi banna — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Sidebar dogo',
    showSidebar: 'Sidebar jira',
    search: 'Ɲini',
    searchTitle: 'Sesiyɔn, jirali ani baarakɛcogo ɲini',
    swapSidebarSides: 'Sidebar ɲɛfɛw falen',
    swapSidebarSidesTitle: 'Sesiyɔn ni fichye browser ɲɛfɛw falen',
    hideRightSidebar: 'Sidebar kinin dogɔ',
    showRightSidebar: 'Sidebar kinin jira',
    muteHaptics: 'Haptics mute',
    unmuteHaptics: 'Haptics unmute',
    openSettings: 'Paramɛtiri da',
    openStarmap: 'Hakili girafu da',
    openKeybinds: 'Klavye raccourcis',
    layoutEditor: 'Layout éditeur',
    layoutEditorTitle: 'Labɛnna yɛlɛmalan — ⌘-klikili bɛ labɛnna lasegin a fɔlɔ kan',
    minimize: 'Dɔgɔya',
    maximize: 'Caya',
    closeWindow: 'Tila'
  },
  keybinds: {
    set: 'Sigi',
    categories: {
      composer: 'Sɛbɛnni',
      profiles: 'Profilw',
      session: 'Sesiɔn',
      navigation: 'Taabolo',
      view: 'Yeli'
    },
    actions: {
      'keybinds.openPanel': 'Klavye surunyanw da',
      'nav.commandPalette': 'Commande palɛt da',
      'nav.commandCenter': 'Commande cɛmɛ da',
      'nav.settings': 'Paramɛtrw da',
      'nav.profiles': 'Profilw da',
      'nav.skills': 'Dɔnniw da',
      'nav.messaging': 'Kumaw da',
      'nav.artifacts': 'Artifakw da',
      'nav.cron': 'Baara labɛnnenw da',
      'nav.agents': 'Ajanw da',
      'session.new': 'Sesiɔn kura',
      'session.newTab': 'Sesiɔn kura tab',
      'session.newWindow': 'Fɛnɛtr kura',
      'session.next': 'Sesiɔn nata',
      'session.prev': 'Session tɛmɛnen',
      'session.slot.1': 'Ta session 1 la',
      'session.slot.2': 'Ta session 2 la',
      'session.slot.3': 'Ta session 3 la',
      'session.slot.4': 'Ta session 4 la',
      'session.slot.5': 'Ta session 5 la',
      'session.slot.6': 'Ta session 6 la',
      'session.slot.7': 'Ta session 7 la',
      'session.slot.8': 'Ta session 8 la',
      'session.slot.9': 'Ta session 9 la',
      'session.focusSearch': 'Sessions ɲini',
      'session.togglePin': 'Session sisan pin/unpin',
      'workspace.newWorktree': 'Worktree kura',
      'composer.focus': 'Composer focus',
      'composer.modelPicker': 'Model picker open',
      'composer.voice': 'Kan baro dan/jɔ',
      'view.toggleSidebar': 'Sessions sidebar toggle',
      'view.toggleRightSidebar': 'File browser toggle',
      'view.toggleReview': 'Review pane toggle',
      'view.showFiles': 'File browser jira',
      'view.showTerminal': 'Terminal yɛlɛma',
      'view.newTerminal': 'Terminal kura',
      'view.nextTerminal': 'Terminal nɔfɛ',
      'view.prevTerminal': 'Terminal tɛmɛnen',
      'view.closeTerminal': 'Terminal datugu',
      'view.terminalSelection': 'Terminal sugandili ci composer ma',
      'view.closeTab': 'Tab datugu',
      'view.reopenTab': 'Tab datugunnen da',
      'view.flipPanes': 'Sidebar ɲɛfɛ/kɔfɛ yɛlɛma',
      'appearance.toggleMode': 'Yeelen/dibi yɛlɛma',
      'profile.default': 'Taa profile default la',
      'profile.switch.1': 'Taa profile 1 la',
      'profile.switch.2': 'Taa profile 2 la',
      'profile.switch.3': 'Taa profile 3 la',
      'profile.switch.4': 'Taa profile 4 la',
      'profile.switch.5': 'Taa profile 5 la',
      'profile.switch.6': 'Taa profile 6 la',
      'profile.switch.7': 'Taa profile 7 la',
      'profile.switch.8': 'Taa profile 8 la',
      'profile.switch.9': 'Taa profile 9 la',
      'profile.switch.10': 'Yɛlɛ profil 10 la',
      'profile.switch.11': 'Yɛlɛ profil 11 la',
      'profile.switch.12': 'Yɛlɛ profil 12 la',
      'profile.switch.13': 'Yɛlɛ profil 13 la',
      'profile.switch.14': 'Yɛlɛ profil 14 la',
      'profile.switch.15': 'Yɛlɛ profil 15 la',
      'profile.switch.16': 'Yɛlɛ profil 16 la',
      'profile.switch.17': 'Yɛlɛ profil 17 la',
      'profile.switch.18': 'Yɛlɛ profil 18 la',
      'profile.next': 'Profil nɔgɔndan',
      'profile.prev': 'Profil tɛmɛnen',
      'profile.toggleAll': 'Profil bɛɛ lajɛ yɛlɛ',
      'profile.create': 'Profil dilan',
      'composer.send': 'Messaji ci',
      'composer.newline': 'Layini kura don',
      'composer.steer': 'Turn taamala ɲɛmɔgɔ',
      'composer.queue': 'Messaji bila kɔ',
      'composer.sendQueued': 'Turn bila kɔ nɔgɔndan ci',
      'composer.mention': 'Fichye, dosye, URLw fɔ',
      'composer.slash': 'Slash komandi palti',
      'composer.help': 'Dɛmɛ joona',
      'composer.history': 'Popover sirkili / tari',
      'composer.cancel': 'Popover datugu · run dabila'
    },
    title: 'Klavye raccourcis',
    search: 'Raccourcis ɲini…',
    rebind: 'Tugun ligi',
    reset: 'Reset default la',
    resetAll: 'Bɛɛ reset',
    pressKey: 'Touche dɔ digi…',
    subtitle: open => `I ka surunyasira dɔ digi walasa k'a tɛrɛw yɛlɛma · ${open} bɛ nin pano da wuli kokura.`,
    conflictWith: label => `A sirilen bɛ « ${label} » fana na`
  },
  language: {
    label: 'Kan',
    description: 'Desktop interface kan sugandi.',
    saving: 'Kan bɛ mara…',
    saveError: 'Kan update man ɲɛ',
    switchTo: 'Kan falen',
    searchPlaceholder: 'Kan ɲini…',
    noResults: 'Kan ma sɔtɔ'
  },
  settings: {
    closeSettings: 'Paramɛti datugu',
    exportConfig: 'Config bɔ',
    importConfig: 'Config don',
    resetToDefaults: 'Defaults ma segin',
    resetConfirm: 'Paramɛti bɛɛ segin OpenAmer defaults ma?',
    exportFailed: 'Export man ɲɛ',
    resetFailed: 'Reset man ɲɛ',
    nav: {
      providers: 'Providerw',
      providerAccounts: 'Akɔntiw',
      providerApiKeys: 'API kiliw',
      providerCustomEndpoints: 'Endpoint kɛrɛnkɛrɛnnenw',
      gateway: 'Bɔyɔrɔ',
      apiKeys: 'Baarakɛminɛnw & Sɔgɔsɔgɔw',
      keybinds: 'Klaviye surunw',
      keysTools: 'Baarakɛminɛnw',
      keysSettings: 'Labɛnw',
      archivedChats: 'Baro maralenw',
      about: 'Kunnafoni',
      billing: 'Sarali',
      notifications: 'Kɔlɔsilikɛw',
      plugins: 'Pluginw',
      mcp: 'MCP',
      groups: {
        chat: 'Baro & jaabi',
        connect: 'Donni & kille',
        behavior: 'Jɔcogo',
        surface: 'Interfasi',
        system: 'Sisitemi'
      },
      appearanceViews: {
        display: 'Jirali',
        language: 'Kan',
        pet: 'Fɛmɔgɔ',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Modɛli cɛmancɛ',
        fallback: 'Modɛli seginw',
        auxiliary: 'Modɛli dɛmɛw',
        subagents: 'Subagentw',
        moa: 'Agentw farali'
      }
    },
    plugins: {
      title: 'Desktop pluginw',
      blurb:
        'UI ɛkstansɔnw donnen nin aplikasi kɔnɔ — u bɛ build la, walima u bɛ don desktop-plugins dosiye kɔnɔ (OpenAmer bɛ minw sɛbɛn, olu fɔlɔ). A baara bɔli bɛ plugin bɔ sisɛ, a tɛ bɔ restart kɔ.',
      openFolder: 'Pluginw dosiye da',
      rescan: 'Scan kura',
      reveal: 'A jira fichye manejɛri kɔnɔ',
      enable: 'A baara',
      disable: 'A baara bɔ',
      failed: 'A ma ɲɛ',
      count: n => `${n} sigilen don`,
      empty: 'Biro farankan si ma sigi fɔlɔ.',
      kinds: {
        bundled: 'a bɛ pake kɔnɔ',
        disk: 'a bɛ disiki kan',
        runtime: 'boli waati'
      },
      manage: 'Jaga agent plugin-u'
    },
    notifications: {
      kinds: {
        credits: {
          description: 'Kredi se jɔsira walima seginna.',
          label: 'Kredi lasɔmiliw'
        },
        approval: {
          label: 'Yamaruya ka kan',
          description: 'Cikan dɔ bɛ i makɔnɔ walasa i ka a yamaruya walima ka a banna.'
        },
        input: {
          label: 'Donni ka kan',
          description: 'OpenAmer ye ɲininkali kɛ walima a mago bɛ daɲɛ dogolen walima gundo la.'
        },
        turnDone: {
          label: 'Jaabi labɛnnen don',
          description: 'Kuma taama dɔ banna ka OpenAmer to kɔfɛ.'
        },
        turnError: {
          label: 'Kuma taama ma ɲɛ',
          description: 'Kuma taama dɔ banna ni fili ye.'
        },
        backgroundDone: {
          label: 'Kɔfɛ baara banna',
          description: 'Cikan min tun bɛ boli kɔfɛ cikan yɔrɔ la, o banna.'
        }
      },
      test: 'Test kunnafoni ci',
      testTitle: 'OpenAmer',
      testBody: 'Kunnafoniw bɛ baara kɛ.',
      testSent: 'Test cira. Ni foyi ma jira, i OS kunnafoni yɔrɔw ni Focus/Do Not Disturb lajɛ.',
      testUnsupported: 'Nin sisitemu tɛ kunnafoni danbe dɛmɛ.',
      completionSoundTitle: 'Dafara kulu',
      completionSoundDesc: 'A bɛ kɛ ni agent turn dafara. Preye dɔ sugandi, a jira yan.',
      completionSoundPreview: 'Jirali',
      title: 'Lasanniliw',
      intro:
        'Ordinatɛri yɛrɛ ka lasanniliw, u danfara bɛ porogaramu kɔnɔ waatifulen kunnafoniw ma. Ninw bɛ to masin kelen-kelenna kan — ordinatɛri kelen-kelenna bɛ a yɛrɛ ka labɛncogow mara.',
      enableAll: 'Lasanniliw bla ka baara kɛ',
      enableAllDesc: 'Kuntigi wulilan. Nin faga walasa ka lasannili minnu bɛ duguma, olu bɛɛ makun.',
      focusedHint: 'Bannali lasanniliw bɛ bila dɔrɔn ni OpenAmer bɛ baara kɛ kɔfɛ.'
    },
    sections: {
      model: 'Modɛli',
      chat: 'Kumalikɛ',
      appearance: 'Cogo',
      workspace: 'Baara yɔrɔ',
      safety: 'Sabatili',
      memory: 'Hakili & Kɔnɔkow',
      voice: 'Kan',
      advanced: 'Kɔrɔbɔli'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop kunnafoni',
      config: 'Labɛnw ɲini...',
      gateway: 'Gateway jɔli...',
      keys: 'API kɛyiw ɲini...',
      mcp: 'MCP serveriw ɲini...',
      sessions: 'Sessioni taralenw ɲini...'
    },
    modeOptions: {
      light: {
        label: 'Yeelen',
        description: 'Desktop ɲɛw yeelenman'
      },
      dark: {
        label: 'Dibi',
        description: 'Baarakɛyɔrɔ yeelen dɔgɔman'
      },
      system: {
        label: 'Sistɛmu',
        description: 'OS ɲɛcogo lasɔmi'
      }
    },
    appearance: {
      title: 'Ɲɛcogo',
      intro: 'Nin ye desktop ɲɛcogo dɔrɔn ye. Mode bɛ yeelen hakɛ kɔlɔsi; theme bɛ accent kulɛr ni baro ɲɛcogo ɲɛ.',
      colorMode: 'Kulɛr cogo',
      colorModeDesc: 'Cogo sigilen sugandi walima OpenAmer ka sistɛmu cogo lasɔmi.',
      toolViewTitle: 'Tool Call Jira',
      toolViewDesc: 'Product bɛ tool payload raw dogo; Technical bɛ input/output bɛɛ jira.',
      uiScaleTitle: 'UI hakɛ',
      translucencyTitle: 'Fenɛtɛrɛ transparency',
      translucencyDesc: 'Desktop jira fenɛtɛrɛ bɛɛ la. macOS ni Windows dɔrɔn.',
      backdropTitle: 'Baro kɔfɛ',
      backdropDesc: 'Statue ja yeelenman min bɛ baro kɔfɛ.',
      embedsTitle: 'Embeds donkɔnɔ',
      embedsDesc:
        'Preview nafamaw bɛ bɔ site tɔsɔbɔw la (YouTube, X, …). Ɲininkali bɛ yɔrɔ jira fɔ i ka yamari a la; Waati bɛɛ bɛ a laden otomatiki; Bɔli bɛ link gansanw to.',
      embedsAsk: 'Ɲininkali',
      embedsAlways: 'Waati bɛɛ',
      embedsOff: 'Bɔli',
      product: 'Produit',
      productDesc: 'Tool activity min nɔgɔman don mɔgɔ ye, ni kunnafoni surunw.',
      technical: 'Tekiniki',
      technicalDesc: 'A bɛ tool args/results wɔɔlɔ ni baɲumanw jɔ.',
      themeTitle: 'Tem',
      themeDesc: 'Desktop palette dɔrɔn. Mode min labɛn, a bɛ a kunna.',
      installTitle: 'Don VS Code kɔnɔ',
      installDesc:
        'Marketplace extension id jɔ (misali: dracula-theme.theme-dracula) walima i bɛ a color theme yɛlɛma desktop palette ye.',
      installButton: 'Don',
      installing: 'Donni bɛ na…',
      installError: 'Tem nin tɛ se ka don.',
      removeTheme: 'Tem bɔ',
      importedBadge: 'A donnen',
      pet: {
        title: 'Bagan',
        intro:
          'Ta petdex mascot yɛlɛman min bɛ jigin app kan, ka jaabi OpenAmer ka baara la — a bɛ boli ni minɛnw bɛ baara kɛ, ka nɔgɔya ni a bɛ se a la, ka dimi ni fili bɛ yen.',
        restartHint:
          "Pets mago bɛ restart joona la — app baarakɛlen bɔra ka kɔn nin baara in kɔ. Bɔ OpenAmer la, ka a da, k'a na yan.",
        on: 'Da',
        off: 'Bɔ',
        scaleTitle: 'Bonya',
        scaleDesc: 'Mascot jiginlen bonya. A bɛ baara kɛ yɔrɔ bɛɛ joona.',
        roamTitle: 'Taama',
        roamDesc: 'Bila pet ka taama fɛnɛtɛrɛ kɔnɔ a yɛrɛ fɛ ni a man baara kɛ.',
        chooseTitle: 'Pet sugandi',
        chooseDesc: 'Ni i sugandi a, a bɛ a instale (ni a mago bɛ) ka a kɛ baarakɛmin.',
        searchPlaceholder: 'Pet ɲini…',
        unreachable: 'Petdex galeri ma se. I kɔnɛksɔn lɛgɛ, ka nin page da wɛrɛ.',
        installedTag: 'installen',
        generatedTag: 'Dilannen',
        deleteBody: 'Nin bɛ pet bɔ abada — a tɛ se ka instale wɛrɛ.',
        deleteConfirm: 'Bɔ',
        renameTitle: 'Pet tɔgɔ yɛlɛ',
        renamePlaceholder: 'I pet tɔgɔ',
        renameSave: 'Mara',
        noneAvailable: 'Pet si tɛ yen ka a da sisan.',
        turnOnFailed: 'A ma se ka bagan bila.',
        turnOffFailed: 'A ma se ka bagan faga.',
        noMatch: query => `Sokɔnɔbagan si ma bɛn "${query}" ma.`,
        countCapped: (cap, total) => `${cap} bɛ jira ${total} la — sɛbɛn walasa ka ɲini sɛgɛsɛgɛ.`,
        count: n => `${n} sokɔnɔbagan${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} bɔ yen`,
        delete: name => `${name} jɔsi`,
        deleteTitle: name => `Ka ${name} jɔsi?`,
        rename: name => `${name} tɔgɔ falen`,
        exportPet: name => `${name} labɔ`,
        adoptFailed: slug => `I tɛ se ka ${slug} ɲuman`,
        uninstallFailed: slug => `I tɛ se ka ${slug} bɔ`,
        renameFailed: slug => `I tɛ se ka ${slug} tɔgɔ banyan`,
        exportFailed: slug => `I tɛ se ka ${slug} sɔrɔ`
      },
      uiScaleDesc: (percent: number) =>
        `A bɛ sɛbɛnniw ni kɔntrɔliw bonya porogaramu bɛɛ la. Cmd/Ctrl ni +, - ani 0 fana bɛ baara kɛ. Sisan: ${percent}%.`,
      embedsReset: (count: number) =>
        `${count} lasegin a fɔlɔcogo la yamaruyalen don ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `A marala porofili ${profile} ye — porofili kelen-kelen bɛ a yɛrɛ ta ɲɛcogo mara.`,
      installPlaceholder: 'bɔlikɛla.farankan',
      installed: name => `“${name}” sigira.`,
      themeDescriptions: {
        cyberpunk: 'Neon kɛnɛrɛn ɲuman kan — matrix terminal',
        ember: 'Crimson jɔnivɛni ni bronze — forge vibe',
        midnight: 'Blue-violet gɛlɛn ni cool accent',
        mono: 'Grayscale clean — minimal ni focus',
        openamer: 'Glass neutre ni OpenAmer blue accent',
        'openamer-2026': 'Gris neɲi, aksɔn ɲɛn kɛnɛ, kompozɛr pil — ɲin ye 2026 ye jɔgɛn',
        slate: 'Ble slate frɛn — tema devlopɛr ka kɛnɛ yɔrɔ',
        'openamer-2027': 'Kɔ̃fɔlɔ́ ka kɔ́gɔ́lɔ́, obsidian du, un signali blou — standardi 2027'
      },
      themeSearchPlaceholder: 'Ɲɛrɛn tema ɲin walima VS Code Marketplace…',
      themeMarketplaceTag: 'Ji VS Code Marketplace'
    },
    about: {
      versionUnavailable: 'Version tɛ yen',
      updates: 'Yɛlɛmaw',
      checkNow: 'A lajɛ sisan',
      checking: 'A bɛ lajɛ…',
      seeWhatsNew: 'Kura minw ye',
      updateNow: 'Yɛlɛma sisan',
      releaseNotes: 'Bɔli kunnafoniw',
      onLatest: 'Aw bɛ version kura la.',
      installing: 'Yɛlɛmali bɛ kɛ sisan.',
      cantUpdate: 'Nin build tɛ se ka a yɛlɛma app kɔnɔ.',
      cantReach: 'An ma se yɛlɛma server la.',
      tapCheck: '"A lajɛ sisan" digi walisa yɛlɛmaw ɲini.',
      justNowSuffix: '· sisan',
      automaticUpdates: 'Yɛlɛmali otomatiki',
      automaticUpdatesDesc: 'OpenAmer bɛ yɛlɛmaw lajɛ otomatiki kɔfɛ, a bɛ aw kunnafoni ni yɛlɛma dɔ labɛnna.',
      never: 'abada',
      justNow: 'sisan',
      heading: 'OpenAmer biro',
      version: value => `Bɔli ${value}`,
      updateReady: count => `Kurayali kura labɛnnen don (${count} yɛlɛma${count === 1 ? '' : 's'} bɛ a kɔnɔ).`,
      lastChecked: age => `Sabu kɔrɔ ${age}`,
      branchCommit: (branch, commit) => `Bolofara ${branch} · Ladonni ${commit}`,
      minAgo: count => `Minuti ${count} bɔra a la`,
      hoursAgo: count => `Lɛrɛ ${count} bɔra a la`,
      daysAgo: count => `Don ${count} bɔra a la`
    },
    config: {
      none: 'Foyi',
      noneParen: '(foyi)',
      builtinOnly: 'A kɔnɔ dɔrɔn',
      notSet: 'A ma sigi',
      commaSeparated: 'Vale faralen virgul ye',
      loading: 'OpenAmer labɛn bɛ don...',
      emptyTitle: 'Foyi tɛ labɛn',
      emptyDesc: 'Nin yɔrɔ in kɔnɔ labɛn tɛ.',
      failedLoad: 'Labɛnw ma se ka don',
      autosaveFailed: 'A yɛrɛ mara ma ɲɛ',
      imported: 'Labɛn donnen',
      invalidJson: 'Labɛn JSON man ɲɛ',
      keepAwakeTitle: 'Kɔmputɛr to ɲɛ',
      keepAwakeDesc: 'Nin masin ma sunɔgɔ walima su baara ka ɲɛ. Ekran bɛ se ka dɔgɔya.'
    },
    credentials: {
      pasteKey: 'Kili fara',
      optional: 'A tɛ wajibi',
      enterValueFirst: 'Vale don fɔlɔ.',
      couldNotSave: 'Kunnafoni ma se ka mara.',
      remove: 'Bɔ',
      getKey: 'Kili ta',
      saving: 'Marali',
      pasteLabelKey: label => `${label} ka kilisi nɔrɔ`
    },
    gateway: {
      modeTitle: 'Jɔli cogo',
      localTitle: 'Yan bɔyɔrɔ',
      localDesc: 'Damina OpenAmer kɔkan gundo localhost kan. Nin ye default ye, a bɛ baara kɛ ntɛrɛnɛti tɛ.',
      inheritTitle: 'Baara default bɔyɔrɔ',
      inheritDesc: 'Bɔ nin profil ka override la, i baara default jɔli la.',
      remoteTitle: 'Yɔrɔjan bɔyɔrɔ',
      remoteDesc: 'Jɔ nin desktop shell la OpenAmer kɔkan yɔrɔjan kan.',
      remoteAuthHint:
        'Hosted bɔyɔrɔw bɛ OAuth walima yuzenɛm ni pasowɔri baara; self-hosted bɔyɔrɔw bɛ se ka session token baara.',
      cloudDesc: 'Don OpenAmer Cloud la siɲɛ kelen, i ka agentw sɔrɔ i ka konti la — URL tɛ kolɔn.',
      cloudSignIn: 'Don OpenAmer Cloud la',
      cloudSignedIn: 'I don OpenAmer Cloud la',
      cloudNeedsSignIn: 'Don OpenAmer Cloud la walisa i ka agentw sɔrɔ i ka konti la.',
      cloudSignedInDesc: 'I don. Agent dɔ sɔrɔ jukɔrɔ; session bɛ farila a yɛrɛ.',
      cloudAgentsTitle: 'I ka agentw',
      cloudOrgPickerTitle: 'Jɛkulu dɔ sɔrɔ',
      cloudOrgSelect: 'Sɔrɔ',
      cloudOrgChange: 'Jɛkulu falen',
      cloudLoadingAgents: 'I ka agentw bɛ jɔli…',
      loading: 'Gateway paramɛtiw bɛ don...',
      unavailableTitle: 'Gateway paramɛtiw tɛ sɔrɔ',
      unavailableDesc: 'Desktop IPC bridge tɛ gateway paramɛtiw jira.',
      title: 'Gateway konɛksɔn',
      envOverride: 'env yɛlɛma',
      intro:
        "OpenAmer Desktop bɛ a yɛrɛ local gateway daminɛ default ye. Remote gateway baara ni i b'a fɛ nin app ka OpenAmer backend baara bɔ ani a bɛ baara kɛ machine wɛrɛ kan walima proxy danbe kɔrɔ. Profile dɔ sugandi jukɔrɔ walisa a ka remote host yɛrɛ ta.",
      appliesTo: 'A bɛ se',
      allProfiles: 'Profile bɛɛ',
      defaultConnection: 'Konɛksɔn default profile bɛɛ ye min tɛ yɛlɛma sɔrɔ.',
      envOverrideTitle: 'Environment variablew bɛ nin desktop session kontroli.',
      envOverrideDesc:
        'Bɔ OPENAMER_DESKTOP_REMOTE_URL ni OPENAMER_DESKTOP_REMOTE_TOKEN la walisa i ka maralen sigicogo jukɔrɔ baara.',
      cloudNoAgents: {
        before: 'Agen si ma sɔrɔ nin konti kan. Dɔ da',
        linkText: 'OpenAmer portal la',
        after: ', o kɔ, a kura.'
      },
      cloudRefresh: 'A kura',
      cloudConnect: 'Jɔsi',
      cloudConnecting: 'Jɔsili…',
      cloudDiscoverFailed: 'I ka OpenAmer Cloud agenw ma se ka load',
      cloudConnectFailed: 'A ma se ka jɔsi o agen ma',
      cloudSignInFailed: 'OpenAmer Cloud donni ma ɲɛ',
      cloudSignedOutTitle: 'I bɔra OpenAmer Cloud la',
      cloudSignedOutMessage: 'OpenAmer Cloud session bɔra.',
      cloudConnectedTitle: 'Jɔsira',
      cloudConnectedPill: 'Jɔsira',
      cloudAgentProvisioning: 'Labɛnli…',
      remoteUrlTitle: 'URL jan',
      remoteUrlDesc: 'URL base ye dashboard backend jan ye. Path prefixw bɛ dɛmɛ, misali /openamer.',
      probing: 'Gateway in bɛ danfɔ cogo sɛgɛsɛgɛ…',
      probeError: 'A ma se nin gateway ma fɔlɔ. URL lajɛ — auth cogo bɛna jira ni a jaabila.',
      signedIn: 'Donna',
      signIn: 'Don',
      signOut: 'Bɔ',
      authTitle: 'Sɛgɛsɛgɛli',
      authSignedInPassword: 'Nin gateway bɛ tɔgɔ ni gundɔli baara. I don don; session bɛ segin a yɛrɛ ma.',
      authSignedInOauth: 'Nin gateway bɛ OAuth baara. I don don; session bɛ segin a yɛrɛ ma.',
      authNeedsPassword: 'Nin gateway bɛ tɔgɔ ni gundɔli baara. Don ka nin desktop app sɔn.',
      tokenTitle: 'Session taamasiyɛn',
      tokenDesc:
        'Dashboard session taamasiyɛn min bɛ baara kɛ REST ni WebSocket donni kama. A to sa walisa maralen taamasiyɛn ka to.',
      savedToken: 'maralen',
      pasteSessionToken: 'Session taamasiyɛn bila yan',
      testRemote: 'Remote sɛgɛsɛgɛ',
      saveForRestart: 'Mara ka segen nata',
      saveAndReconnect: 'Mara ani ka kɔnɛkti tugun',
      diagnostics: 'Sɛgɛsɛgɛli',
      diagnosticsDesc: 'desktop.log jira i ka file manager kɔnɔ — a nafa bɛ ni gateway ma se ka damina.',
      openLogs: 'Logs da',
      incompleteTitle: 'Remote gateway man dafa',
      incompleteSignIn: 'Remote URL bila ani don sani i ka yɛlɛma remote la.',
      incompleteToken: 'Remote URL ni session taamasiyɛn bila sani i ka yɛlɛma remote la.',
      incompleteSignInTest: 'Remote URL bila ani don sani i ka sɛgɛsɛgɛ.',
      incompleteTokenTest: 'Remote URL ni session taamasiyɛn bila sani i ka sɛgɛsɛgɛ.',
      enterUrlFirst: 'URL yɔrɔjan bila fɔlɔ.',
      restartingTitle: 'Gateway jɔgɔli bɛ segin a kan.',
      savedTitle: 'Gateway labɛnw maralen.',
      restartingMessage: 'OpenAmer Desktop bɛ segin jɔgɔli la ni labɛnw maralen ye — shell bɛ da.',
      savedMessage: 'A maralen ye segin a kan nata ye.',
      reachableTitle: 'Gateway yɔrɔjan bɛ se a la.',
      signedOutTitle: 'Aw bɔra.',
      signedOutMessage: 'Gateway yɔrɔjan session faralen.',
      failedLoad: 'Gateway labɛnw ma se ka load.',
      signInFailed: 'Donni ma se.',
      signOutFailed: 'Bɔli ma se.',
      testFailed: 'Gateway yɔrɔjan test ma se.',
      applyFailed: 'Gateway labɛnw ma se ka apply.',
      saveFailed: 'Gateway labɛnw ma se ka mara.',
      sshTitle: 'SSH fɛ ka jɔgɔ.',
      sshDesc:
        'OpenAmer bɛ bɔ yɔrɔjan na SSH fɛ, a bɛ tunnel ka na nin app la — foyi tɛ i ka start walima i yɛrɛ jira. A bɛ key-based SSH jɔgɔli baara host la.',
      sshTrustHint: 'Host key fɔlɔ min jirara, a bɛ dan a la ani a bɛ pin; a yɛlɛma kɔfɛ bɛ fail closed.',
      sshHostDesc: 'user@host, walima Host alias min bɔra ~/.ssh/config.',
      sshHostPick: 'Host dɔ sugandi…',
      sshHostPickDesc: 'Host alias bɔ ~/.ssh/config la, walima Custom ka a sɛbɛn.',
      sshHostCustom: 'Custom (a sɛbɛn bolofɛla)…',
      sshUserTitle: 'Baarakɛla',
      sshUserDesc: 'Blank = ~/.ssh/config walima i ka baarakɛla sisan.',
      sshUserPlaceholder: 'bɔ ~/.ssh/config la',
      sshPortDesc: 'Blank = 22 walima ~/.ssh/config port.',
      sshKeyDesc: 'Private key sira. Blank = ssh-agent walima ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer sira (a mago tɛ)',
      sshOpenAmerPathDesc: 'Sira dafɛ min bɛ openamer binary jan yɔrɔ la. Blank = auto-detect.',
      sshTestConnection: 'SSH kɔlɔsi',
      sshConnect: 'Jɔ',
      sshButtonsHint: 'Save bɛ kɛ bɔli nata la. Connect bɛ jɔ sisan.',
      sshIncompleteHost: 'SSH host sɛbɛn jɔli kɔnɔ.',
      sshErrUnreachable: 'SSH ma se host nin ma. Host, port, ani i ka network lajɛ.',
      sshErrAuth:
        'SSH autentifikasi ma kɛ. I ka key don ssh-agent (ssh-add) kɔnɔ walima IdentityFile bila ~/.ssh/config la — OpenAmer bɛ ssh baara ka kuma tɛ.',
      sshErrHostKey:
        'Host key YƐRƐLA bɔ i ka jɔli laban la. A lajɛ ko a bɛna kɛ, o kɔ ssh-keygen -R <host> baara ani i jɔ kokura.',
      sshErrNotInstalled:
        'OpenAmer ma sigi host yɔrɔjan na. A sigi yen (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) walima OpenAmer sira labɛn.',
      sshErrPlatform:
        'Platform yɔrɔjan man dɛmɛ. OpenAmer Desktop SSH mode bɛ Linux, macOS, ni Windows host yɔrɔjanw dɛmɛ.',
      sshErrTimeout: 'SSH jɔli tɛmɛna waati kan. Host man se a la walima a bɛ sin.',
      sshErrUpdateRequired: 'OpenAmer yɛlɛma host yɔrɔjan na ani i ka Desktop SSH jɔ.',
      sshErrUnknown: 'SSH jɔli ma ɲɛ.',
      profileConnection: profile =>
        `Connection bɛ sɔrɔ k’a fɔ “${profile}” ye profile active. Sɔrɔ 'Use default gateway' ka o bɔ.`,
      cloudTitle: 'OpenAmer Sankaba',
      cloudSignInTitle: 'OpenAmer Sankaba',
      cloudOrgRole: role => `Jɔyɔrɔ: ${role}`,
      cloudConnectedTo: name => `A sɔrɔ ${name} la.`,
      cloudStatusLabel: status => `Cogoya: ${status}`,
      signInWith: provider => `Sɔrɔ ${provider} ma`,
      authNeedsOauth: provider => `Gateway inu bɛ OAuth sɔrɔ. Sɔrɔ ${provider} ma ka app in authorize`,
      existingToken: value => `Token kɔrɔ ${value}`,
      connectedTo: (baseUrl, version) => `A sɔrɔ ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshHostTitle: 'Jatigi',
      sshHostPickTitle: 'Jatigi',
      sshPortTitle: 'Donnada',
      sshKeyTitle: 'Dantigɛli filen',
      sshOpenAmerPathPlaceholder: 'A yɛrɛma labɛnni',
      sshReachable: (host, platform) => `Sɔrɔ: ${host} (${platform}) — OpenAmer sɔrɔ`
    },
    envActions: {
      credentialActions: 'Dɔnni baara',
      manageInKeys: 'API Keys ɲɛmɔgɔ',
      docs: 'Sɛbɛnw',
      hideValue: 'Girin dogɔ',
      revealValue: 'Girin jira',
      replace: 'Yɛlɛma',
      set: 'Sigi',
      clear: 'Jɔsi',
      actionsFor: label => `Kuma ${label} kan`
    },
    keys: {
      loading: 'API keys ni dɔnniw bɛ don...',
      failedLoad: 'API keys ma don.',
      empty: 'Fen ma labɛn nin kalasi kɔnɔ fɔlɔ.'
    },
    mcp: {
      loading: 'MCP serverw bɛ don...',
      failedLoad: 'MCP config ma don.',
      nameRequiredTitle: 'Tɔgɔ wajibi.',
      nameRequiredMessage: 'Nin MCP server ye config key di.',
      objectRequired: 'Server config ka kɛ JSON object ye.',
      invalidJson: 'MCP JSON ma ɲɛ.',
      saveFailed: 'Marabɔ ma ɲɛ.',
      removeFailed: 'Bɔli ma ɲɛ.',
      gatewayUnavailableTitle: 'Gateway tɛ yen.',
      gatewayUnavailableMessage: 'Gateway jɔ kokura ka MCP don kokura.',
      reloadedTitle: 'MCP tools don kokura.',
      reloadedMessage: 'Tool schema kura bɛ baara kɛ turn kura na.',
      reloadFailed: 'MCP ladɔgɔli ma ɲɛ',
      savedTitle: 'MCP server maralen',
      newServer: 'Server kura',
      reload: 'MCP ladɔgɔ',
      reloading: 'Ladɔgɔli...',
      emptyTitle: 'MCP server si tɛ',
      emptyDesc: 'Stdio walima HTTP server fara a la ka MCP minɛnw jira.',
      disabled: 'Disabli',
      editServer: 'Server ɲɛnabɔ',
      name: 'Tɔgɔ',
      remove: 'Bɔ',
      saveServer: 'Server mara',
      test: 'Kɔnɛksɔn test',
      testing: 'Test bɛ kɛ...',
      testFailed: 'Kɔnɛksɔn ma ɲɛ',
      tabServers: 'Serverw',
      tabCatalog: 'Katalɔgɔ',
      catalogLoading: 'MCP katalɔgɔ dɔgɔli...',
      catalogLoadFailed: 'MCP katalɔgɔ dɔgɔli ma ɲɛ',
      catalogEmpty: 'Katalɔgi fɛn tɛ yen.',
      catalogInstalled: 'Daralen',
      catalogEnabled: 'Danyalen',
      catalogNeedsInstall: 'Jɔli ka kan',
      catalogInstall: 'Da',
      catalogInstalling: 'A bɛ da...',
      catalogEnvRequired: 'Wajibi kunnafoniw sɛbɛn, kɔfɛ a da.',
      statusConnecting: 'A bɛ jɔsi…',
      statusNeedsAuth: 'Yɛrɛdɔnli ka kan',
      statusError: 'Fili',
      statusOff: 'Dinda',
      allServers: 'Sɛrvɛrɛw bɛɛ',
      authenticatedTitle: 'Yɛrɛdɔnlen',
      waitingForBrowser: 'A bɛ kɔnɔ browser la…',
      authenticate: 'Yɛrɛdɔn',
      unsavedConnect: 'A ma mara — mcp.json mara ka jɔsi.',
      noOutput: 'Bɔli tɛ yen fɔlɔ.',
      savedMessage: name => `${name} bɛ baarakɛ MCP kuraya kɔfɛ.`,
      serverJson: 'Sɛrɛwɛri ka JSON',
      testOk: count => `Jɛlen don — ${count} baarakɛminɛn${count === 1 ? '' : 's'} bɛ sɔrɔ`,
      enableServer: name => `${name} lawuli`,
      disableServer: name => `${name} dabɔ`,
      serverEnabled: name => `${name} lawulila — o bɛ kɛ baara daminɛ kura la.`,
      serverDisabled: name => `${name} dabɔra — o bɛ kɛ baara daminɛ kura la.`,
      toggleFailed: name => `I tɛ se ka ${name} toggle`,
      catalogInstallStarted: name => `Installing ${name}... a bɛ sɔrɔ session kura la k'a bon`,
      catalogInstallFailed: name => `I tɛ se ka ${name} install`,
      catalogEnvPrompt: name => `${name} mago bɛ donni kunnafoniw la`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} lawulila`,
      authenticatedMessage: (server, count) => `${server}: baarakɛminɛn ${count}`,
      enableTool: tool => `${tool} lawuli`,
      disableTool: tool => `${tool} dabɔ`
    },
    model: {
      loading: 'Modeli labɛn bɛ jigin...',
      appliesDesc: 'A bɛ kan sesiɔn kuraw la. Composer modeli picker la, chat sokɔnɔma falen.',
      provider: 'Furnisɛrɛ',
      model: 'Modɛli',
      applying: 'A bɛ kɛ...',
      defaultsLabel: 'Defaultw',
      reasoning: 'Miiri',
      reasoningOff: 'Temi',
      defaultsFailed: 'Modɛli defaultw mara man se',
      auxiliaryTitle: 'Modɛli dɛmɛw',
      resetAllToMain: 'Bɛɛ segi fɔlɔ kan',
      auxiliaryDesc:
        'Dɛmɛ baaraw bɛ ta modɛli fɔlɔ kan default la. Modɛli sugandilen bɛ se ka di baara o baara ma ka a yɛlɛ.',
      setToMain: 'A bila fɔlɔ kan',
      change: 'Yɛlɛ',
      autoUseMain: 'auto · modɛli fɔlɔ baara',
      providerDefault: '(fornisɛri default)',
      fallbackAdd: 'Fallback fara',
      fallbackEmpty: 'Fallback modɛli tɛ — default modɛli bɛ baara ni a ma se.',
      notInCatalog: 'A tɛ nin fornisɛri modɛli lisɛ la — wele bɛ se ka segi backup la.',
      tasks: {
        vision: {
          label: 'Yeli',
          hint: 'Ja sɛgɛsɛgɛli'
        },
        web_extract: {
          label: 'Web bɔli',
          hint: 'Ɲɛgɛn kunnafoni kuru'
        },
        compression: {
          label: 'Dɔgɔyali',
          hint: 'Kɔntɛks dɔgɔyali'
        },
        skills_hub: {
          label: 'Dɔnniya hub',
          hint: 'Dɔnniya ɲinini'
        },
        approval: {
          label: 'Sɔnni',
          hint: 'Auto-sɔnni hakili'
        },
        mcp: {
          hint: 'MCP minɛn sira',
          label: 'MCP'
        },
        title_generation: {
          label: 'Titiri jɔli',
          hint: 'Sesɔn titiriw'
        },
        curator: {
          label: 'Kuratɔri',
          hint: 'Dɔnniya baarakɛli lajɛli'
        }
      },
      moaDesc:
        'Ɲɛɲɛ ɲuman preset namɛw fɛn ye modelu dɔrɔn ye Mixture of Agents provider kɔn. Aggregator ye modelu bɛn ye bɛ kɛ — a bɛ ta tool loop bɛɛ ɲin bɛɛ lamɛn ye, ani mɔɲi run cost bɛ billed fɛn ye provider ye.',
      staleAux: (count, names, provider) =>
        `${count} ɲɛmɛgɛ ɲinɲana ${count === 1 ? '' : 's'} (${names}) bɛn tuma ${provider} kɔnɔ, i tɛmɛfɛn modɛli dɔɲɔni ma.`,
      otherProviders: 'provider ɲumanw',
      setDefault: 'Ɲɛ default',
      addPreset: 'Ɲa preset',
      addReference: 'Ɲa reference model',
      aggregator: 'Jɛla'
    },
    providers: {
      connectAccount: 'Kontu jɔsi',
      haveApiKey: 'API kili bɛ i bolo?',
      intro: 'Abɔnɛman fɛ don — API kili tɛ yen ka kopi. OpenAmer bɛ browser donni kɛ i ye, nin app kɔnɔ.',
      connected: 'Jɔsira',
      collapse: 'Dɔgɔya',
      connectAnother: 'Furnisɛr wɛrɛ jɔsi',
      otherProviders: 'Furnisɛr wɛrɛw',
      disconnect: 'Jɔsi bɔ',
      disconnectInTerminal: 'Bɔ (a bɛ bɔli kumand kɛ terminal kɔnɔ)',
      removedTitle: 'Kontu bɔra',
      noProviderKeys: 'Provider API kunci tɛ yen.',
      searchKeys: 'Provider ɲini…',
      noKeysMatch: 'Provider si tɛ ɲini in na.',
      localEndpoint: {
        title: 'Endpoint local / custom',
        description: 'OpenAmer bɛ bila OpenAI-compatible endpoint kan (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Provider bɛ ladon...',
      removeConfirm: provider => `Bɔ ${provider}?`,
      removeExternalGeneric: provider => `${provider} bɛ ɲɛnabɔ ni a yɛrɛ ka CLI ye — a bɔ yen.`,
      removeKeyManaged: provider => `${provider} labɛnnen don ni API kilisi ye. A bɔ API kilisiw la.`,
      removeTerminalConfirm: (provider, command) =>
        `Disconnect ${provider}? O bɛ "${command}" kuman terminal la ka credential bɔ`,
      removeTerminalRunning: provider => `Running ${provider} disconnect terminal la…`,
      removedMessage: provider => `${provider} bɔra.`,
      failedRemove: provider => `I tɛ se ka ${provider} bɔ`
    },
    sessions: {
      loading: 'Sesiɔn archived bɛ ladon…',
      archivedTitle: 'Sesiɔn archived',
      emptyArchivedTitle: 'Foyi ma archive',
      emptyArchivedDesc: 'Chat kɛ archive la walisa ka a dogo yan.',
      unarchive: 'Archive bɔ',
      deletePermanently: 'Bɔ a la abada',
      restored: 'Seginna',
      autoArchiveTitle: 'Auto-archive chat kɔrɔlen',
      autoArchiveDesc:
        'Chat minw i ma u la waati dɔ, a bɛ u archive otomatik. Chat pinned tɛ archive abada, foyi tɛ delete — chat archived bɛ taa yan.',
      autoArchiveDaysLabel: 'Archive kɔfɛ',
      autoArchiveDaysUnit: 'don minw kɔnɔ baara tɛ',
      autoArchiveFailed: 'A ma se ka oto-arkiv yɛlɛma',
      defaultDirTitle: 'Porozɛ dosiye fɔlɔ',
      defaultDirDesc:
        'Sesiyɔn kura bɛ daminɛ nin dosiye kɔnɔ, fo i ye dɔ sugandi. A to a ma sigi ka i ka so dosiye baara.',
      change: 'Yɛlɛma',
      choose: 'Sugandi',
      clear: 'Jɔsi',
      notSet: 'A ma sigi',
      failedLoad: 'Sesiyɔn arkive ma se ka doni',
      unarchiveFailed: 'Arkive bɔli ma se',
      deleteFailed: 'Bɔli ma se',
      updateDirFailed: 'Dosiye fɔlɔ ma se ka yɛlɛma',
      clearDirFailed: 'Dosiye fɔlɔ ma se ka jɔsi',
      archivedIntro:
        'Chat archived w bɛ sidebar la, nka u ka kuma bɛ o la. Ctrl/⌘-click chat kan sidebar la ka archive',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Bɔ "${title}" k'a sɔrɔ k'a bɔ sɔrɔ? O tɛ se ka kɔnɔ`,
      defaultDirUpdated: 'Default project directory banyan — sɔrɔ chat kura (Ctrl/⌘+N) ka o sɔrɔ',
      defaultsTo: label => `Default ye ${label}.`
    },
    toolsets: {
      loadingConfig: 'Kɔnfigurasi bɛ doni',
      savedTitle: 'Kredansiyɛl marala',
      removedTitle: 'Kredansiyɛl bɔra',
      set: 'Sigi',
      notSet: 'A ma sigi',
      selectedTitle: 'Provider sugandila',
      failedLoad: 'Minɛn kɔnfigurasi ma se ka doni',
      noProviderOptions: 'Nin baara-sɛtɛni in tɛ provider labɛnw sɔrɔ — a da, a bɛ baara kɛ ni i ka labɛn ye.',
      noProviders: 'Provider tɛ sɔrɔ nin baara-sɛtɛni in ye sisan.',
      ready: 'Labɛnna',
      needsSignIn: 'A bɛ i dɔn',
      needsSetup: 'A bɛ labɛn',
      openamerIncluded: 'OpenAmer abonma bɛ a la — i dɔn OpenAmer Portal la walisa a da.',
      openamerAuthNeededTitle: 'I dɔn OpenAmer Portal la',
      openamerAuthSignIn: 'I dɔn',
      openamerAuthDoneTitle: 'OpenAmer Portal kɔnɛktɛlen',
      openamerAuthDoneMessage: 'I ka abonma backendw bɛ baara sisan.',
      openamerAuthFailed: 'OpenAmer Portal dɔnniya ma ban',
      noApiKeyRequired: 'API key tɛ wajibi.',
      postSetupInstalledHint: 'A installen don. Labɛn segin fɔlɔ ni fɛn dɔ tiɲɛna.',
      postSetupRun: 'Labɛn kɛ',
      postSetupRerun: 'Labɛn segin',
      postSetupInstalled: 'Installen',
      postSetupRunning: 'A bɛ installi…',
      postSetupStarting: 'A bɛ daminɛ…',
      postSetupCompleteTitle: 'Labɛn banna',
      postSetupErrorTitle: 'Labɛn banna ni filiw ye',
      webCapabilityUnset: 'A ma sigi',
      webUseForSearch: 'A kɛ Ɲini kama',
      webUseForExtract: 'A kɛ Bɔli kama',
      webUsedForSearch: 'Ɲini backend',
      webUsedForExtract: 'Bɔli backend',
      loadingModels: 'Modɛli katalɔgɔ bɛ ladɔn...',
      modelSectionTitle: 'Modɛli',
      modelInUse: 'A bɛ baara kɛ',
      modelInactiveHint: 'Nin backend sugandi fɔlɔ walisa ka a ka modɛli yɛlɛma.',
      modelSelectedTitle: 'Modɛli sugandilen',
      terminalBackend: {
        sectionTitle: 'Baara kɛli backend',
        loading: 'Baara kɛli backendw sɛgɛsɛgɛli…',
        failedLoad: 'Terminal backendw ma se ka ladɔn.',
        ready: 'Labɛnnen',
        needsSetup: 'A mago bɛ labɛn na',
        unavailable: 'A tɛ sɔrɔ',
        inUse: 'A bɛ baara kɛ',
        selectedTitle: 'Backend sugandilen',
        needsSetupHint: 'I bɛ se ka nin backend sugandi sisanni — kɔmandiw tɛna baara fɔ labɛn bɛ dafa.',
        selectedMessage: backend => `Terminal commands bɛ run via ${backend}. A bɛ sɔrɔ session kura la.`,
        failedSelect: backend => `I tɛ se ka ${backend} select`
      },
      savedMessage: key => `${key} kurayalila.`,
      removedMessage: key => `${key} bɔra.`,
      failedSave: key => `I tɛ se ka ${key} save`,
      failedRemove: key => `I tɛ se ka ${key} bɔ`,
      failedReveal: key => `I tɛ se ka ${key} dɔn`,
      removeConfirm: key => `Bɔ ${key} .env la?`,
      selectedMessage: provider => `${provider} bɛ baara la sisan.`,
      failedSelect: provider => `I tɛ se ka ${provider} select`,
      openamerAuthNeededMessage: provider =>
        `${provider} maralen don, nka a tɛ baara kɛ fo i ka don OpenAmer Portal kɔnɔ.`,
      postSetupHint: step => `Backend inu bɛ install sɔrɔ (${step}). A bɛ machine in la — a bɛ se ka miniti kelen sɔrɔ`,
      postSetupCompleteMessage: step => `${step} sigilen don.`,
      postSetupErrorMessage: step => `Sɔrɔ ${step} log`,
      postSetupFailed: step => `I tɛ se ka ${step} setup run`,
      webSearchActive: backend => `Ɲini: ${backend}`,
      webExtractActive: backend => `Ka bolo: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} bɛ ɛntɛrinɛti ${capability} ɲɛnabɔ sisan.`,
      failedSelectCapability: provider => `I tɛ se ka ${provider} set`,
      modelCount: count => `${count} modɛli${count === 1 ? '' : 's'}`,
      modelDefault: 'dafɔlti',
      modelSelectedMessage: model => `${model} bɛ kɛ baara waati kuraw la.`,
      failedSelectModel: model => `I tɛ se ka ${model} select`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Endpoint yɛrɛmaw',
      delete: 'Endpoint bɔ',
      emptyTitle: 'Endpoint yɛrɛma tɛ',
      emptyDesc: 'OpenAI-bɛn endpoint fara duguma.',
      providerId: 'Furnisɔr ID',
      endpointUrl: 'Bɔyɔrɔ URL',
      defaultModel: 'Modɛli fɔlɔ',
      apiKey: 'API kille',
      useForNewChats: 'A baara baro kuraw la',
      discover: 'Sɛn ɲɛnɛw',
      newEndpoint: 'Endpoint kura'
    },
    computerUse: {
      checking: 'A bɛn ɲɛnɛ Computer Use la…',
      installHint: 'Installi cua-driver backend la fɔrɔ ni a sɛnɛ ɲɛnɛw.',
      screenRecording: 'Kɔnɔ ɛkrɛn',
      driverHealth: 'Driver la bonya',
      ready: 'Computer Use da bɛn kɔn. Jɔn agent ka sɛn app dɔɔ kisa kisa.'
    },
    uninstall: {
      dangerZone: 'Zone ɲanɲɛn',
      confirm: 'Maratɔ uninstall',
      action: 'Yɛlɛmɛ OpenAmer',
      guiTitle: 'Yɛlɛmɛ Chat GUI dɔɔ kɔn',
      guiDesc: 'Yɛlɛmɛ desktop app ɲin. OpenAmer agent, config ni chats bɛɛn bɛn kɔn.',
      guiConsequence: 'desktop Chat GUI ɲin (app ɲin ni a ka data)',
      liteTitle: 'Yɛlɛmɛ GUI + agent, data sɔrɔmɛ',
      liteDesc: 'Yɛlɛmɛ app ɲin ni OpenAmer agent, walima config, chats ni secrets bɛn sɔrɔmɛ kama a bɛn reinstall.',
      liteConsequence: 'Chat GUI ni OpenAmer agent (config, chats ni secrets bɛn sɔrɔmɛ)',
      fullTitle: 'Yɛlɛmɛ fɛnɛ bɛɛn',
      fullDesc: 'Yɛlɛmɛ app ɲin, agent ɲin ni user data bɛɛn - config, chats, scheduled jobs, secrets, logs.',
      fullConsequence: 'FƐNƐ BɛɛN - Chat GUI, OpenAmer agent, ni config, chats, secrets ni logs bɛɛn bɔ'
    },
    billingUi: {
      threshold: 'Sɛbɛn',
      thresholdAria: 'Auto-refill sɛbɛn',
      reloadTo: 'Reload kɔ',
      reloadToAria: 'Auto-refill reload-to hakɛ',
      turnOffQuestion: 'Auto-refill dʒa?',
      turnOff: 'Dʒa',
      disable: 'A bana',
      openVerification: 'Yɔrɔ nafa kɛsɛn na',
      dismiss: 'A bɔ',
      waiting: 'A bɛn ɲin kɛsɛn link la…',
      verifyToContinue: 'Kɛsɛn kɛ ko a bɛn na',
      openPortal: 'Yɔrɔ portal la',
      currentPlan: 'Plan na ɲɔnow',
      scheduled: 'A laban na',
      downgrade: 'A dɔgɔya',
      backToBilling: 'Segin ka fɛnɲɛn na',
      plans: 'Plan',
      noPlans: 'Plan dɔ fɛn na ɲɔn bɛn siɲɛn ɲuman na.',
      tryAgain: 'Segin kɛ'
    },
    memoryProvider: {
      loadFailed: error => `Hakili furnisɔr labɛnw ma se ka don: ${error}`,
      retry: 'Segin kɛ',
      loading: 'Mɛnɛri provider afɛnɛri na bɛn na…',
      settingsTitle: label => `${label} ɲinɲanaw`,
      pillSet: label => `${label} bɛn`,
      pillUnset: label => `${label} ma bɛn`,
      fullConfig: 'Config fɛn na…'
    }
  },
  skills: {
    tabSkills: 'Dɔnniw',
    tabToolsets: 'Minɛnw',
    tabHub: 'Hub lajɛ',
    all: 'Bɛɛ',
    searchSkills: 'Dɔnniw ɲini...',
    searchToolsets: 'Minɛnw ɲini...',
    refresh: 'Dɔnniw lakura',
    refreshing: 'Dɔnniw bɛ lakura',
    loading: 'Sekow bɛ don...',
    noSkillsTitle: 'Dɔnniw ma sɔrɔ',
    noSkillsDesc: 'Ɲini caya walima kulu wɛrɛ ɲini.',
    noToolsetsTitle: 'Minɛn kuluw ma sɔrɔ',
    noToolsetsDesc: 'Ɲini caya walima ɲini wɛrɛ kɛ.',
    noDescription: 'Ɲɛfɔli tɛ.',
    configured: 'Labɛnnen',
    needsKeys: 'Safɔlɔw bɛ a la',
    visionModelHint:
      'Vision bɛ i ka modelo dɛmɛ labɛnni baara kɛ — modelo min bɛ se ka ja ye, a bɛ sɔrɔ yen, a tɛ provider kɔnɔ yan.',
    visionModelLink: 'Vision modelo sugandi Ɲɛlabɛnni → Modelow',
    skillsLoadFailed: 'Dɔnniw ladonni faalina',
    hub: {
      connectedHubs: 'Hub ye kɛ bɛ:',
      featured: 'Sigi kɛlɛnw',
      landingHint: 'Hub ka lidi kɛnɛ installable sigiw ye official index, GitHub, ni jamana sources',
      noResults: 'Hub bɛ sigi kɛlɛn tɛ min bɛ fɛ.',
      installed: 'A install ye',
      install: 'Install kɛ',
      installing: 'A bɛ install...',
      uninstall: 'Uninstall kɛ',
      uninstalling: 'A bɛ uninstall...',
      updateAll: 'Install ye update kɛ',
      updating: 'A bɛ update...',
      preview: 'Kɛlɛn',
      scan: 'Lidi',
      scanning: 'A bɛ lidi...',
      close: 'Danna',
      files: 'Fichierw',
      noReadme: 'Sigi o bɛ SKILL.md kɛlɛn tɛ.',
      trust: {
        builtin: 'kɛlɛ',
        trusted: 'aminakɛ',
        community: 'jamana'
      },
      verdictSafe: 'Sɛgɛn',
      verdictCaution: 'Hakili',
      verdictDangerous: 'Hatɛ',
      policyAllow: 'Faa ye faamu',
      policyAsk: 'Kɛlɛkɛlɛsan na faa kɔnɔ',
      policyBlock: 'Faa bɔrɔ poliisikɛ',
      noFindings: 'Sɛgɛn sɔrɔ tɛ.',
      updateStarted: 'Faa don kɛlɛ...',
      actionFailed: 'Hɛrɛ bɛɛ kɔnɔ',
      actionLog: 'Bɛɛ kɔrɔ',
      loadFailed: 'Hɛrɛ daban bɛɛ kɔnɔ ka dɔn',
      previewFailed: 'Hɛrɛ kɛlɛkɛlɛsan bɛɛ kɔnɔ',
      scanFailed: 'Sɛgɛn kɛlɛkɛlɛsan bɛɛ kɔnɔ',
      searchFailed: 'Daban dɔgɔsɔrɔ bɛɛ kɔnɔ',
      searchPlaceholder: 'Hakili hakilidugu don',
      search: 'Ɲini',
      searching: 'Don...',
      connectingHubs: 'Hakili hakiliduguw kɔnɔ...',
      resultCount: (count, ms) => `${count} sɔrɔli${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Wati fini: ${sources}`,
      findings: count => `${count} sɔrɔli${count === 1 ? '' : 's'}`,
      installStarted: name => `Ka ${name} bɔ...`,
      uninstallStarted: name => `Ka ${name} bolo...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `Baarakɛminɛn kuru ${enabled}/${total} daminɛna`,
    configureToolset: label => `Konfigire ${label}`,
    toggleToolset: label => `Tɔgɔle ${label} toolset`,
    toolsetsRefreshFailed: 'Toolset refresh tɛ se ka sɔrɔ',
    skillEnabled: 'Hakili ye kɔnɔ',
    skillDisabled: 'Hakili te kɔnɔ',
    toolsetEnabled: 'Toolset ye kɔnɔ',
    toolsetDisabled: 'Toolset te kɔnɔ',
    appliesToNewSessions: name => `${name} bɛ kɛ baarakɛ waati kuraw la.`,
    failedToUpdate: name => `I tɛ se ka ${name} update`,
    sortMostUsed: 'Sɔrɔ kura',
    sortAlpha: 'A ka taa Z la',
    sortMostUsedDesc: '↓ Sɔrɔ kura',
    sortLeastUsedAsc: '↑ Dɔrɔ dɔrɔn ye',
    enableAll: 'Kɔnɔnin bɛɛ',
    disableAll: 'Te kɔnɔnin bɛɛ',
    disableUnused: 'Te kɔnɔnin te ye bɛ',
    bulkUpdated: count => `${count} ${count === 1 ? 'item' : 'items'} kurayara baarakɛ waati kuraw kama.`,
    bulkNoChange: 'Kɛlɛ te ye ka san.',
    usageCount: count => `ye ${count}×`,
    provenance: {
      agent: 'Kɛnɛ',
      bundled: 'Anw ka a bɔ',
      hub: 'Kunbɛnyɔrɔ'
    },
    emptyNoneFound: noun => `${noun} te bɛn`,
    emptyNothingMatches: query => `Kɛlɛ te fana “${query}” bɛ.`,
    emptyNoneAvailable: noun => `${noun} te bɛ kɔnɔ kɔnɔ.`,
    changesApplyNewSessions: 'Sanfoniw ye sanfoni sanfoniw kɔnɔ.',
    skillUpdated: 'Hakili sanfoni',
    edit: 'Sanfoni',
    archive: 'Arkiv',
    skillArchivedTitle: 'Hakili arkive',
    skillArchivedMessage: 'Ka a bɔ kɔnɔ openamer curator restore.',
    tabPlugins: 'Plugin-u',
    searchPlugins: 'Hali plugin-u...',
    pluginsCount: n => `${n} pluginw`,
    pluginsEmptyTitle: 'Plugin woma a  fanbase',
    pluginsEmptyDesc: 'Sali kelen Git repository kɔnɔ — plugin-u tɛ duman fo olu taga duman.',
    pluginsNoMatch: 'Plugin woma weleya in na',
    pluginsLoadFailed: 'Plugin-u tɛ duman',
    pluginsInstall: 'A don',
    pluginsInstallOk: name => `Plugin "${name}" sali`,
    pluginsInstallFailed: 'Sali tɛ duman',
    pluginsInstallPlaceholder: 'owner/repo walima https://github.com/owner/repo',
    pluginsRescan: "Hali k'a jigi",
    pluginsRescanFailed: 'Hali jigi tɛ duman',
    pluginsStatusDisabled: 'tɛ duman',
    pluginsStatusEnabled: 'duman',
    pluginsSearchFailed: 'GitHub weleya tɛ duman',
    pluginsDiscoverAction: query => `Hali GitHub na "${query}"`,
    pluginsDiscoverResults: (n, query) => `Repo ${n} tagen openamer-plugin la "${query}" kama`,
    pluginsDiscoverEmpty: query =>
      `GitHub na woma "${query}" — weleya in bɛ hali kosɛbɛ repository-u min bɛ openamer-plugin topic na, wa GitHub weleya min tɛ duman bɛ sago kɛ. Sali owner/repo kɛnɛ kɔnɔ.`,
    pluginsStatusInactive: 'tɛ duman',
    pluginsToggleFailed: 'Plugin sago tɛ bɔ'
  },
  starmap: {
    title: 'Kuma grafi',
    close: 'Kuma grafi daban',
    refresh: 'Dɔn fɔ',
    memory: 'Kuma',
    filterAll: 'Bɛɛ',
    filterUsed: 'Don',
    filterLearned: 'Kalan',
    viewGraph: 'Grafi',
    loadFailed: 'Hakili grafi ma se ka jɔ',
    loading: 'Jɔli…',
    emptyTitle: 'Foyi ma kalan fɔlɔ',
    emptyDesc: 'Ni OpenAmer bɛ dɔnni ni hakili jɔ i ka baara kama, u bɛ jira yan.',
    share: 'Mapa tila',
    shareHint:
      'Koodi kɔpi ka nin mapa tila, walima pasti ka a jɔ. A bɛ labɛn dɔrɔn jira, i ka hakili walima dɔnni sɛbɛn tɛ.',
    shareTitle: 'Mapa don / bɔ',
    sharePlaceholder: 'Mapa koodi pasti…',
    copy: 'Mapa koodi kɔpi',
    copied: 'A kɔpila!',
    importMap: 'Ka mapa don',
    importBtn: 'Jɔ',
    importEmpty: 'Mapa koodi pasti ka a jɔ.',
    importedBadge: 'Mapa donnen',
    resetToMine: 'Ka segin n ka mapa la',
    subtitle: (nodes, clusters) => `Seko ${nodes} bɛ kulu ${clusters} kɔnɔ`,
    importSuccess: nodes => `Kariti dɔ donnen don ni ${nodes} ${nodes === 1 ? 'node' : 'nodes'} ye.`
  },
  agents: {
    emptyTitle: 'Subagent baarakɛtɔ tɛ yen',
    emptyDesc: 'Ni taa bɛ baara di, den-agentw bɛ u ɲɛtaa jigin yan.',
    running: 'Bɛ baara la',
    failed: 'A ma ɲɛ',
    done: 'A ɲɛna',
    streaming: 'Bɛ jigin',
    files: 'Fayiliw',
    ageNow: 'sisan',
    close: 'Agɛn datugu',
    title: 'Yiri bɔli',
    subtitle: 'Subajɛn ka baara sisan waati kama.',
    moreFiles: count => `+${count} fayiri kɛlɛw`,
    delegation: index => `Baara kalifa ${index}`,
    workers: count => `Baarakɛla ${count}`,
    workersActive: count => `${count} bɛ baara la`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} bɛ baara la`,
    failedCount: count => `${count} dɛsɛra`,
    toolsCount: count => `Baarakɛminɛn ${count}`,
    filesCount: count => `Sɛbɛn ${count}`,
    updatedAgo: age => `sanfoni ${age}`,
    ageSeconds: seconds => `Sekondi ${seconds} tɛmɛnen`,
    ageMinutes: minutes => `Miniti ${minutes} tɛmɛnen`,
    ageHours: hours => `Lɛrɛ ${hours} tɛmɛnen`,
    ageDays: days => `Tile ${days} tɛmɛnen`,
    durationSeconds: seconds => `Segondi ${seconds}`,
    durationMinutes: (minutes, seconds) => `Miniti ${minutes} segondi ${seconds}`,
    tokens: value => `Daɲɛden ${value}`
  },
  commandCenter: {
    close: 'Kɔmandi sɛntɛrɛ da',
    paletteTitle: 'Kɔmandi palɛti',
    back: 'Segin',
    searchPlaceholder: 'Ɲini sessionw, ɲɛw, ni baaraw',
    goTo: 'Taa',
    goToSession: 'Taa session la',
    branches: 'Jɛw',
    commands: 'Kɔmandiw',
    commandCenter: 'Kɔmandi Sɛntɛrɛ',
    appearance: 'Nɔgɔya',
    settings: 'Labɛnw',
    changeTheme: 'Tema yɛlɛma',
    changeColorMode: 'Ka kolɔrɔ mɔd ka san…',
    pets: {
      title: 'Wuluw',
      placeholder: 'Wuluw tɛmɛ…',
      loading: 'Petdex galeri ka dɔn…',
      error: 'Petdex galeri tɛ bɛ sɔrɔ.',
      staleBackend: 'OpenAmer ka daminɛ fɔlɔ wuluw ye — backend bɛ yan feature o bɛ.',
      empty: 'Wuluw tɛ bɛ fana.',
      turnOff: 'Ka fisa',
      turnOn: 'Ka dɔn',
      installed: 'Don',
      generatedTag: 'San',
      adoptFailed: 'Wuluw o ka adopt tɛ bɛ.',
      toggleFailed: 'Wuluw o ka toggle tɛ bɛ.',
      noneAvailable: 'Wuluw tɛ bɛ — nɔgɔma don an ka don.'
    },
    generatePet: {
      title: 'Wuluw san',
      placeholder: 'Wuluw kɛlɛ ka san…',
      promptHint: 'Kɛlɛ san, un ka Enter don ka naanin kɔnɔ san.',
      readyHint: 'Enter don ka naanin kɔnɔ san i kɛlɛ.',
      generate: 'San',
      generating: 'Ka san…',
      retry: 'Saɣantigɛ',
      hatch: 'Bɔ',
      spawning: 'Bɔli…',
      hatching: 'I ka bagan bɔli…',
      hatchingSub: 'Ka a kɛ niinɛ…',
      hatched: 'A bɔra!',
      hatchComposing: 'Ka a ɲɔgɔn na…',
      hatchSaving: 'A surun…',
      namePlaceholder: 'I bagan tɔgɔ',
      staleBackend: 'OpenAmer kunnafoni walisa a ka baganw dilan.',
      backgroundHint: 'I bɛ se ka nin datugu — OpenAmer bɛ i kunnafoni ni a bannen don.',
      slowProviderHint: 'Nin bɛ se ka miniti caman ta.',
      remix: 'Faranfasi',
      remixConfirmTitle: 'Ka nin ɲɛcogo faranfasi?',
      remixConfirmBody: 'Nin bɛ bɔsɔnw kura dilan, ka nin ta a daminɛyɔrɔ ye. A bɛ se ka miniti caman ta.',
      genericError: 'Dilan ma ɲɛ — saɣantigɛ walima lajɛli dɔ sugandi.',
      referenceImageTooLarge: 'Ja jiralen bɛ bonya kojugu. Ta dɔ min bɛ 16 MB jukɔrɔ.',
      referenceImageInvalid: 'A ma se ka ja jiralen kalan. PNG, JPG, WebP, walima GIF dɔ ta.',
      adopt: 'Minɛ',
      startOver: 'Ka segin ka daminɛ',
      hatchRow: (_state, done, total) => `Ka skɛtʃe frame ${done} kɔnɔ ${total}…`
    },
    installTheme: {
      title: 'Tèma don…',
      pageTitle: 'Tèma don',
      placeholder: 'VS Code Marketplace ye san...',
      loading: 'Marketplace bɛ san...',
      error: 'Marketplace te se bɛ.',
      empty: 'Tèma fɛ ti ye.',
      install: 'Don',
      installing: 'Bɛ don...',
      installed: 'Don kɛ',
      installs: count => `Sigili ${count}`
    },
    settingsFields: 'Sɛtigi filan',
    mcpServers: 'MCP sɛrvɛru',
    archivedChats: 'Kɛlɛ arkive',
    sections: {
      maintenance: 'Kɔrɔ',
      sessions: 'Sɛsiyon',
      system: 'Sistɛm',
      usage: 'Donbaga'
    },
    sectionDescriptions: {
      maintenance: 'Diyagnostik, savgard, kuratɛr, e don dɔn',
      sessions: 'San e sɛsiyon kɔrɔ',
      system: 'Sitatis, lɔg, e sistɛm bɛrɛ',
      usage: 'Tɔkɛn, kɔst, e hakili bɛrɛ wati bɔ'
    },
    nav: {
      newChat: {
        title: 'Kura fɔlɔ',
        detail: 'Kura fɔlɔ bɔ'
      },
      settings: {
        title: 'Sɛtigi',
        detail: 'OpenAmer desktop sɛtigi'
      },
      skills: {
        title: 'Kɛlɛkɛlɛ',
        detail: 'Kɛlɛkɛlɛ, woloso, ni MCP sɛrvɛr'
      },
      messaging: {
        title: 'Kuma kuma',
        detail: 'Telegram, Slack, Discord, ni sɔrɔ sɛtigi'
      },
      artifacts: {
        title: 'Woloso fɛnw',
        detail: 'Woloso fɛnw ye'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Kura panɛl',
        detail: 'Mɔgɔ, pin, ni kura bɛɛrɛ'
      },
      system: {
        title: 'Sistɛm panɛl',
        detail: 'Gateway lafin, logs, restart/update'
      },
      usage: {
        title: 'Ka panɛl',
        detail: 'Token, wari, ni kɛlɛkɛlɛ bɛɛrɛ'
      }
    },
    providerNavigate: 'Kɛlɛ',
    providerSessions: 'Kura',
    refresh: 'Fɔlɔ',
    refreshing: 'Fɔlɔ bɛ bɔ...',
    noResults: 'Keleman ye te ye.',
    pinSession: 'Session kun',
    unpinSession: 'Session kun kɛ',
    exportSession: 'Session fɔ',
    deleteSession: 'Session bolo',
    noSessions: 'Session ye kɛ te.',
    gatewayRunning: 'Messaging gateway bɛ sɔrɔ',
    gatewayStopped: 'Messaging gateway kan',
    restartGateway: 'Gateway sanba',
    gatewayRestartFailed: 'Gateway sanba mana.',
    updateOpenAmer: 'OpenAmer sanba',
    actionRunning: 'bɛ sɔrɔ',
    actionDone: 'kɛ',
    actionFailed: 'mana',
    actionStartedWaiting: 'Kɛlɛsi don, status bɛ dɔrɔ...',
    loadingStatus: 'Status dɔrɔ...',
    recentLogs: 'Kɛlɛsi kɛnɛ',
    noLogs: 'Log ye dɔrɔ te.',
    statSessions: 'Session',
    statApiCalls: 'API kalan',
    statTokens: 'Tokeni ye/kɔ',
    statCost: 'Wari kɛlɛkɛli',
    loadingUsage: 'Donni don...',
    retry: 'Kɔnɔ',
    dailyTokens: 'Tile tokeniw',
    input: 'don',
    output: 'kɔ',
    noDailyActivity: 'Tile bɛɛrɛ te.',
    topModels: 'Mɔgɔw kulu',
    noModelUsage: 'Mɔgɔ don te kɔnɔ.',
    topSkills: 'Kɛnɛw kulu',
    noSkillActivity: 'Kɛnɛ bɛɛrɛ te kɔnɔ.',
    logFile: 'Lɔg fayiri',
    logLevel: 'Kɛlɛ',
    logSearchPlaceholder: 'Lɔg tɛrɛw sɔrɔ...',
    maintenance: {
      runOps: 'Diyagnɔstik',
      doctor: 'Dɔktɛr taa',
      doctorDesc: 'Lafi kɛlɛ instɔlasiyɔn, konfig, fɛnw',
      securityAudit: 'Sɛkiritɛ ɔditi',
      securityAuditDesc: 'Skan konfig e kɛnɛw hakili kɔnɔniw don',
      builtinMemory: 'kɛlɛkɛlɛ',
      memoryFile: 'Ajan memwar (MEMORY.md)',
      userFile: 'Mɔgɔ profil (USER.md)',
      empty: 'dara',
      resetMemory: 'Memwar fara',
      resetUser: 'Profil fara',
      resetAll: 'Falen fara',
      resetFailed: 'Memwar fara bɛɛ ko',
      running: 'Don...',
      viewLog: 'Bɛɛrɛ log',
      backup: 'Kɔpi labɛn',
      backupDesc: 'Zip konfigirasiyon, hakili, dɔn, ani sesɔn',
      debugShare: 'Debug jira',
      debugShareDesc: 'Rapɔri labɔ + logw ci, jira linkw sɔrɔ (a bɛ bɔ lɛrili 6 kɔnɔ)',
      debugShareRunning: 'Debug rapɔri bɛ ci...',
      debugShareLinks: 'Jira linkw',
      debugShareFailed: 'Debug jira man ɲɛ',
      copyLink: 'Link kɔpi',
      linkCopied: 'Link kɔpi kɛra',
      curator: 'Dɔn ɲɛmɔgɔ',
      curatorDesc: 'Kɔfɛ jɔyɔrɔ min bɛ dɔn kɔrɔw mara minnu agent ye da',
      curatorPaused: 'Jɔra',
      curatorActive: 'Baara la',
      curatorDisabled: 'Datilen',
      curatorNeverRan: 'A ma baara',
      pause: 'Jɔ',
      resume: 'Baara ta',
      runNow: 'Baara sisanni',
      memoryData: 'Hakili data',
      memoryDataDesc: 'Hakili failu kɔnɔw bɛ don session bɛɛ kɔnɔ',
      curatorLastRun: when => `Kɔtɔ don ${when}`,
      memoryProvider: name => `Ye kɔnɔ fɔlɔ: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} bolo? O te bɛ ka a bɔ kɔnɔ.`,
      resetDone: files => `${files} bolo.`,
      actionStarted: name => `${name} daminɛna — ka sɛbɛnniw labanw kɔlɔsi...`,
      actionFailed: name => `${name} ma se ka daminɛ`
    },
    startInBranch: branch => `Kuma kuma ${branch} bɔ`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Ye kɔnɔ sanfoniw ${count}`,
    days: count => `Tile ${count}`,
    actualCost: cost => `tilas ${cost}`,
    noUsage: period => `Ye te bɛ ${period} donw kɔnɔ.`,
    actions: count => `Kɛwale ${count}`
  },
  messaging: {
    search: 'Lajabi kuma...',
    loading: 'Lajabi plateform ye jɛ...',
    loadFailed: 'Lajabi plateform ye jɛ bɛɛ ko',
    states: {
      connected: 'Kɔnɔti',
      connecting: 'Ka kɔnɔ',
      disabled: 'Tɔgɔti',
      fatal: 'Masi',
      gateway_stopped: 'Lajabi gayatu don bɛɛ',
      not_configured: 'Sɛtigi bɛɛna',
      pending_restart: 'Fara bɛɛna',
      retrying: 'Bɛ sɔrɔ',
      startup_failed: 'Kɔnɔ mana'
    },
    unknown: 'Te kɛmɛn',
    hintPendingRestart: 'Kɔnɔ gateway sɔrɔ status bar kɔnɔ be ka hakili ye san.',
    hintGatewayStopped: 'Kɔnɔ gateway status bar kɔnɔ be ka kɔnɔ.',
    credentialsSet: 'Donniya ye kaɲi',
    needsSetup: 'Setup bɛna',
    gatewayStopped: 'Messaging gateway kan',
    getCredentials: 'Jɛ i donniya',
    openSetupGuide: 'Ka setup guide',
    required: 'Bɛna',
    recommended: 'Ye kɛlɛ',
    noTokenNeeded: 'Kelen platform ye token te bɛna kɛnɛ. Ye setup guide kɔrɔ, syannin a ye kɔnɔ kɔnɔ.',
    enabled: 'Ye kɔnɔ',
    disabled: 'Ye kan',
    unsavedChanges: 'Hakili ye te save',
    saving: 'Bɛ save...',
    saveChanges: 'Save hakili',
    saved: 'Ye save',
    replaceValue: 'Sɔrɔ kɛnɛ value',
    fieldCopy: {
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Kanali so tɔgɔ',
        help: 'Kanali so tɔgɔ jiralen log ni status kɔnɔ'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Sɔn iMessage baarakɛlaw bɛɛ ma',
        help: 'Ni a ye tiɲɛ ye, BlueBubbles sɔnli lisiti tɛmɛ'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Sɔn Mattermost baarakɛlaw bɛɛ ma'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Kanali so'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Sɔn QQ baarakɛlaw bɛɛ ma'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ kanali so',
        help: 'Kanali wali kulubu labɛnnen cron ka ci ye'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ kanali so tɔgɔ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack bot tɔken',
        help: 'Baara bot tɔken bɛ OAuth & Permissions kɔnɔ; i ka Slack app doni kɔ',
        placeholder: 'Slack bot tɔken bɔbi'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack app tɔken',
        help: 'Baara app tɔken min mago bɛ Socket Mode la',
        placeholder: 'Slack app tɔken bɔbi'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Slack baarakɛlaw ID sɔnnen',
        help: 'A ɲɛfɔra. Slack baarakɛlaw ID jɛgɛnnen ni virgul ye'
      },
      MATTERMOST_URL: {
        label: 'Sɛrvɛr URL',
        placeholder: 'https://mattermost.example.com'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'WhatsApp baaraw ye kɛlɛ',
        help: 'Kɛlɛ. Virgule bɛ sɔrɔ telefon nimero wala WhatsApp ID w.'
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot taamasi',
        help: 'Sɛn ɲɛmʊgɔ ɲina @BotFather ye, o dɔ bɛ taamasi lajɛ.',
        placeholder: 'Telegram bot taamasi lajɛ'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Telegram ɲumanen ID danwodenw',
        help: 'A bɛn ka kɛnɛ. @userinfobot bɛna kɛmɛnen ID danwodenw, koma yɔrɔma kɛmɛ. O bila, ɲuman bɛɛ ka ɲɛnɛ sɛn ko kɛnɛ minɛ bɛ faamu.'
      },
      TELEGRAM_PROXY: {
        label: 'Dɛmɛn URL',
        help: 'A bɛn ka kɛnɛ bɛ nɛmɔgɔw la Telegram sɛbɛn.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bot taamasi',
        help: 'Sɛn ɲɛmʊgɔ ɲina Discord Developer Portal, fara bot, o dɔ taamasi lajɛ.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Discord ɲumanen ID danwodenw',
        help: 'A bɛn ka kɛnɛ. Discord ɲumanen ID danwodenw, koma yɔrɔma kɛmɛ.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Jɔfɛni kɔrɔya',
        help: 'filan, bɛɛ, walima tana.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Discord ɲumanen bɛɛ danw',
        help: 'Kɛnɛya taabolo dɔrɔn. E ni marataba, ɲuman bɛɛ ka ɲɛnɛ sɛn ko kɛnɛ minɛ bɛ faamu, allowlist bila fɔ.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Kɛnɛya kɔnɔ ID',
        help: 'Kɔnɔ minɛ bot bɛ ka sɛn yɛrɛfɛ (cron yaɲɛli, sɛmɛntɔya).'
      },
      MATTERMOST_TOKEN: {
        label: 'Bɔti ka donni taamasiyɛn'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Ye kɔnɔ itekɛ IDw',
        help: 'A ye kɔnɔ. Virgule ka itekɛ Mattermost IDw fɛn.'
      },
      MATRIX_HOMESERVER: {
        label: 'Sosɛrɛwɛri ka URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Donni taamasiyɛn'
      },
      MATRIX_USER_ID: {
        label: 'Bot itekɛ ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Ye kɔnɔ Matrix itekɛ IDw',
        help: 'A ye kɔnɔ. Virgule ka itekɛ IDw @user:server fɔrmat bɔ.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal babilen ka URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Signal-cli REST bridge URL minna fana.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefoni numɛrɔ',
        help: 'Numɛrɔ min bɛ signal-cli bridge na.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Signal janya-la-ba',
        help: 'A bɛ kɛ kuman-kuman na. Signal identifier-w.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp bridge janya',
        help: "A bɛ kɛ k'a sɔrɔ n'a toggle bɛ. I k'a kura n'i tɛ a dɔn."
      },
      WHATSAPP_MODE: {
        label: 'Sɛbɛndilan cogoya'
      }
    },
    openDocs: 'Dɔgɔgu ʃugɛ',
    restartToApply: 'Ɲinɲɛna ɲɛmʊgɔ lajɛn ɲɛ gateway ɲɛmʊgɔ kɛnɛ sɛbɛn.',
    restartToReconnect: 'Nafa yɔrɔsen kɛlenelen lajɛn ɲɛ gateway ɲɛmʊgɔ kɛnɛ sɛbɛn.',
    advanced: count => `Kɛnɛkɛnɛ (${count})`,
    clearField: key => `Ka ${key} fara`,
    enableAria: name => `${name} kɔnɔ`,
    disableAria: name => `${name} te kɔnɔ`,
    platformEnabled: name => `${name} bilala baara la`,
    platformDisabled: name => `${name} bɔra baara la`,
    setupSaved: name => `${name} labɛncogo marala`,
    keyCleared: key => `${key} kolonnyara`,
    setupUpdated: name => `${name} labɛncogo lakurayara.`,
    failedUpdate: name => `Sanfoni ${name} mana`,
    failedSave: name => `Bolow ${name} mana`,
    failedClear: key => `Fara ${key} mana`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Webhooks tɛmɛ...',
    loading: 'Webhooks ka dɔn...',
    loadFailed: 'Webhooks mana dɔn bɛɛ ko',
    hint: 'Souscription changeman ye hot-reload be kɛ receiver ka baara don. Disabled souscription w ye incoming events tɔrɔ.',
    empty: 'Webhook souscription w tun tɛ.',
    disabledTitle: 'Webhook receiver disabled ye',
    disabledBody:
      'Webhooks ye ntaara gateway platform. Kɛlɛ ntaara kɛnɛ incoming HTTP events ka taa; chat channel w dɔrɔ n bɛɛ ka bɛ sɔrɔ nka souscription ka delivere Telegram, Discord, Slack, wala channel fɔlɔ.',
    enable: 'Webhooks kɛlɛ',
    enabling: 'Ka kɛlɛ...',
    enableRow: 'Kɛlɛ',
    disableRow: 'Tɔrɔ',
    delete: 'Sira',
    deleting: 'Ka sira...',
    deleted: 'Webhook sira',
    deleteTitle: 'Webhook sira',
    deleteDescPrefix: 'N bɛ nafa remove',
    deleteDescSuffix: '. N bɛ se ka undone tɛ.',
    newSubscription: 'Souscription fɔlɔ',
    restarting: 'ɲɔgɔma ka segin...',
    restartNeeded: 'Webhooks bɛ juru, ni ɲɔgɔma bɛ kan ka segin kɛ receiver bɛ ka fɛ ɲin na.',
    restartGateway: 'ɲɔgɔma ka segin',
    restartingGateway: 'A ka segin...',
    enabledRestarting: 'Webhooks bɛ juru; ɲɔgɔma ka segin...',
    all: '(bɛɛn)',
    deliverOnly: 'Ka deliver kɛnɛ',
    createdTitle: 'Abonneman dɔɔn',
    createdSecretHint: 'Kopiyɛ secret sisan — a cikan nɔgɔn kɛnɛ.',
    webhookUrl: 'Webhook ni URL',
    secretOnce: 'Secret (a cikan nɔgɔn kɛnɛ)',
    done: 'A dɔɔn',
    fieldName: 'Ɲin',
    fieldNamePlaceholder: 'Misali, github-push',
    fieldDescription: 'Baarakɛ',
    fieldDescriptionPlaceholder: 'Minnɛ ni webhook bɛ (hɔrɔɲɛ)',
    fieldEvents: 'Ɲɛnɛw',
    fieldEventsPlaceholder: 'Koma ni sɛbɛn ye; cɛ a bɛn tɛ yɔrɔ, bɛɛn ye',
    fieldSkills: 'Kansi',
    fieldSkillsPlaceholder: 'Kansi nomu sɛbɛn ni koma ye (hɔrɔɲɛ)',
    subscriptions: (count: number) => `Suku-ba (${count})`,
    enabled: (name: string) => `A bilalen don: "${name}"`,
    disabled: (name: string) => `A dalen don: "${name}"`,
    deleteFailed: (name: string) => `A tɛ sɔrɔ k'a fana "${name}"`,
    toggleFailed: (name: string) => `A tɛ sɔrɔ k'a sanu "${name}"`,
    restartFailed: (detail: string) => `Gateway restart tɛ sɔrɔ${detail}`,
    fieldDeliver: "Y'a duman na",
    fieldDeliverOnly: 'Payload ka kuman dɔrɔn',
    fieldPrompt: 'Yamaruya',
    fieldPromptPlaceholder: "Agent ka kuman n'webhook in bɔra (a bɛ kɛ k'a sɔrɔ)",
    nameRequired: 'Tɔgɔ bɛ sigi',
    create: "Y'a buat",
    creating: 'Bɛ buat...',
    created: 'Buata',
    createFailed: (detail: string) => `A tɛ sɔrɔ k'a buat: ${detail}`,
    copy: 'Kɔpi kɛ',
    deliverOptions: {
      log: 'Kɔlɔsili sɛbɛn',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Ɛntɛrinɛti bataki',
      github_comment: 'GitHub la kuma'
    }
  },
  profiles: {
    newProfile: 'Profil kura',
    allProfiles: 'Profil bɛɛ',
    showAllProfiles: 'Profil bɛɛ jira',
    manageProfiles: 'Profilw mara…',
    color: 'Kulɛr…',
    autoColor: 'Otomatik',
    noProfiles: 'Profil tɛ yen fɔlɔ.',
    selectPrompt: 'Profil dɔ sugandi ka a kunnafoniw ye.',
    refresh: 'Profilw lakura',
    refreshing: 'Profilw bɛ lakura',
    default: 'fɔlɔ',
    env: 'sigida',
    defaultBadge: 'Fɔlɔ',
    rename: 'Tɔgɔ yɛlɛma',
    renameMenu: 'Tɔgɔ yɛlɛma…',
    editSoul: 'SOUL.md yɛlɛma…',
    copySetup: 'Labɛn kɔpi',
    copying: 'Kɔpi bɛ a la...',
    modelLabel: 'Modɛli',
    skillsLabel: 'Dɔnniw',
    notSet: 'Te kɛlɛ',
    soulDesc: 'Misi kuma ka persona ladilikan ye bɛ profile ye san',
    soulOptional: 'Te fɛ',
    soulPlaceholderCloned: 'Kopi',
    soulPlaceholderEmpty: 'Dabɔ',
    unsavedChanges: 'Sanjinniw te ye bolo',
    loadingSoul: 'SOUL.md ka lɔdɔ...',
    emptySoul: 'Dabɔ SOUL.md — persona ka kuma...',
    saving: 'Ka bolow...',
    saveSoul: 'SOUL.md bolow',
    deleteTitle: 'Profile fa?',
    deleteDescPrefix: 'Nin bɛ fa',
    deleteDescMid: 'e a',
    deleteDescSuffix: 'directory. Nin te bɛ a kan.',
    deleting: 'Ka fa...',
    createDesc: 'Profilew ye OpenAmer kɛlɛkɛlɛw ye: config, skills, ka SOUL.md kɛlɛ.',
    nameLabel: 'Tɔgɔ',
    cloneFrom: 'Kopi kɛ',
    cloneFromNone: 'Kɛlɛman (dabɔ)',
    cloneFromDesc: 'A ka config, skills, ka SOUL.md kopi profile sɔrɔ ye san.',
    cloneFromDefault: 'Klononi kuma default la',
    cloneFromDefaultDesc: 'Kopi config, skills, ni SOUL.md kuma i default profil la.',
    nameRequired: 'Tɔgɔ te bɛɛ.',
    creating: 'Kɛrɛn...',
    createAction: 'Kɛrɛ profil',
    renameTitle: 'Tɔgɔ profil ka sɔrɔ',
    renameDescPrefix: 'Tɔgɔ sɔrɔ ka profil directory ni wrapper scripts kɛlɛ bɛ a la',
    renameDescSuffix: '.',
    newNameLabel: 'Tɔgɔ fɔlɔ',
    renaming: 'Tɔgɔ sɔrɔ...',
    created: 'Profil kɛrɛ',
    renamed: 'Profil tɔgɔ sɔrɔ',
    deleted: 'Profil fa',
    setupCopied: 'Setup command kopi',
    soulSaved: 'SOUL.md bolibali',
    failedLoad: 'Profiles lɔdɔ mana',
    failedDelete: 'Profil fa mana',
    failedCopy: 'Setup command kopi mana',
    failedLoadSoul: 'SOUL.md lɔdɔ mana',
    failedSaveSoul: 'SOUL.md bolibali mana',
    close: "Profil-w k'a fana",
    nameHint: 'Kuman-kuman, numɛrɔ, hyphen, ani underscore. A bɛ kɛ kuman walla numɛrɔ na.',
    title: 'Porofiliw',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Profil-w bɛnna...',
    loading: 'Profil-w bɛ na...',
    switchToProfile: name => `Y'a kɛ ${name} na`,
    actionsFor: name => `Action-w ${name} na`,
    colorFor: name => `Kula ${name} na`,
    setColor: color => `Sigi kula ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `System prompt / persona profil in na.
I k'a kura n'i b'a fɛ k'a sigi ${mode} default na.`,
    invalidName: hint => `Tɔgɔ tɛ bɛn. ${hint}`,
    failedCreate: 'Profil buat tɛ sɔrɔ',
    failedRename: 'Profil tɔgɔ sanu tɛ sɔrɔ'
  },
  cron: {
    scheduleLabels: {
      weekly: 'Sɔrɔ-sɔrɔ',
      monthly: 'Kalo-kalo',
      hourly: 'Lɛrɛ-lɛrɛ',
      'every-15-minutes': 'Miniti 15-miniti 15',
      custom: 'Nafa',
      daily: 'Kuma-kuma',
      weekdays: 'Sabu-w'
    },
    scheduleHints: {
      daily: 'Tile tile 9:00 AM',
      weekdays: 'Ntɛnɛ dugu Juma 9:00 AM',
      weekly: 'Ntɛnɛ kelen kelen 9:00 AM',
      monthly: 'Kalo kelen tile san 9:00 AM',
      hourly: 'Lɛrɛ kelen kelen san',
      'every-15-minutes': 'Miniti 15-miniti 15',
      custom: 'Cron syntax ni kuma kɛnɛ'
    },
    days: {
      '0': 'Kari',
      '1': 'Ntɛnɛ',
      '2': 'Tarata',
      '3': 'Araba',
      '4': 'Alamisa',
      '5': 'Juma',
      '6': 'Sibiri',
      '7': 'Kari'
    },
    topOfHour: 'Kulu lɔrɔ kɛlɛ kɔnɔ',
    newCron: 'Cron fɛ',
    emptyDescNew: "San kuma cron expression ye. OpenAmer b'a kɛ e ka fila ye de kuma i ye.",
    emptyDescSearch: 'Sanfara sanba kɛlɛ.',
    emptyTitleNew: 'Job san ye kɛlɛ kɛlɛ',
    emptyTitleSearch: 'Don kɛlɛ',
    last: 'Kɔfɛ:',
    next: 'Kɔnɔ:',
    noRuns: 'Kɛlɛ kɛlɛ ye kɛlɛ',
    manage: 'Dɔrɔ',
    showRuns: 'Kɛlɛ di',
    hideRuns: 'Kɛlɛ fɔ',
    runHistory: 'Kɛlɛ hakili',
    actionsTitle: 'Cron job bɛɛ',
    resume: 'Cron kan',
    pause: 'Cron dɔrɔ',
    resumeTitle: 'Kan',
    pauseTitle: 'Dɔrɔ',
    triggerNow: 'Sisan kɛ',
    edit: 'Cron kaa',
    deleteTitle: 'Fasa cron job la?',
    deleteDescPrefix: 'Nin bɛ a fasa',
    deleteDescSuffix: 'kɛlɛkɛlɛ. A bɛ kan kan bɔ kɔnɔ.',
    deleting: 'Fasa don...',
    resumed: 'Cron ye dama',
    paused: 'Cron ye jigi',
    triggered: 'Cron ye sɔrɔ',
    deleted: 'Cron ye fasa',
    created: 'Cron ye san',
    updated: 'Cron ye lasidan',
    failedLoad: 'Cron job wuli mana di',
    failedUpdate: 'Cron job lasidan mana di',
    failedTrigger: 'Cron job sɔrɔ mana di',
    failedDelete: 'Cron job fasa mana di',
    failedSave: 'Cron job boli mana di',
    editTitle: 'Cron job lasidan',
    createTitle: 'Cron job fɛn',
    editDesc: 'Lasidan jaduli, dalen, ne delivery cible la. Lasidan bɛ don kɔnɔ don.',
    createDesc: 'Jaduli dalen ye ka don automatik. Cron syntax ye ka don ka hakili kelen tɛmɛ bɛ "kɛlɛ 15 minit kɛlɛ".',
    nameLabel: 'Tɔgɔ',
    blueprints: {
      tab: 'Planw',
      startFrom: 'Damina',
      custom: 'Kɛlɛkɛlɛ',
      subtitle: 'Automatisasyonw tɛ bɛ ko',
      dialogDesc: 'Fen detalw ka a planla.',
      scheduleIt: 'Planla a',
      scheduling: 'Planlama...',
      scheduled: 'Plan ye planla',
      loading: 'Planw ka dumuni...',
      failedLoad: 'Planw dumuni mana',
      emptyTitle: 'Planw tɛ bɛ ko',
      emptyDesc: 'Automatisasyon planw tɛ bɛ ko backend kɔnɔ.'
    },
    namePlaceholder: 'Tile kɔnɔ',
    promptLabel: 'Kuma',
    promptPlaceholder: 'Sɛgɛsin min Slack kɔlɔnw minw te bɔ kɛ, n ka min top 5 ye...',
    frequencyLabel: 'Dɔnkɔrɔ',
    deliverLabel: 'Na... fɔ',
    deliverNeedsHomeChannel: 'sigida kanali ye san san',
    modelLabel: 'Modeli',
    modelDefault: 'Kɛlɛkɛlɛ (duniya modeli)',
    customScheduleLabel: 'I ye jaduli',
    customPlaceholder: '0 9 * * * nka duguw bɛ 9h',
    customHint: 'Cron sɛbɛn, nka mɔgɔw bɛ "kɔnɔ lɔn" nka "duguw bɛ 9h".',
    optional: 'Te bɛ se',
    promptRequired: 'Kuma bɛ se.',
    promptScheduleRequired: 'Kuma ni jaduli bɛ se.',
    scheduleRequired: 'Jaduli bɛ se.',
    scriptOnlyEditHint: 'Skripti-yɛrɛ (AI kuma te). Job id:',
    saveChanges: 'Bolow ye',
    createAction: 'Cron ye',
    tabs: {
      jobs: 'Yɛrɛw',
      blueprints: 'Patirɔnw'
    },
    close: "Cron k'a fana",
    title: 'Job-w min bɛ sigi',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Cron job-w bɛnna...',
    loading: 'Cron job-w bɛ na...',
    states: {
      enabled: 'janya',
      scheduled: 'sigi',
      running: 'bɛ jamana',
      paused: 'taga',
      disabled: 'tɛ janya',
      error: 'Fili',
      completed: 'tamati'
    },
    deliveryLabels: {
      local: 'Desktop in',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Bataki ɛlɛkitɔrɔniki'
    },
    dayFallback: value => `numɛrɔ ${value}`,
    everyDayAt: time => `Kuma-kuma ${time} na`,
    weekdaysAt: time => `Sabu-w ${time} na`,
    everyDayOfWeekAt: (day, time) => `Kuma-kuma ${day} ${time} na`,
    monthlyOnDayAt: (dayOfMonth, time) => `Kuma-kuma numɛrɔ ${dayOfMonth} ${time} na`,
    everyHourAt: minute => `Kuma-kuma lora-lora :${minute} na`,
    actionsFor: title => `Action-w ${title} na`,
    runOk: 'Awa',
    runFailed: 'A man ɲɛ'
  },
  artifacts: {
    search: 'Artifakw tɔgɔ...',
    refresh: 'Artifakw folɔ',
    refreshing: 'Artifakw ka folɔ...',
    indexing: 'Session kɔnɔ artifakw ka indexe',
    tabAll: 'Bɛɛ',
    tabImages: 'Surunw',
    tabFiles: 'Fichierw',
    tabLinks: 'Lienw',
    noArtifactsTitle: 'Artifak tɛ sɔrɔ',
    noArtifactsDesc: 'Ja dilenw ni faili bɔliw bɛna jira yan, ni sesiɔnw bɛ u bɔ.',
    failedLoad: 'Artifakw ma se ka da',
    openFailed: 'Da-li ma ɲɛ',
    itemsImage: 'jaw',
    itemsLink: 'liyenw',
    itemsFile: 'failiw',
    itemsGeneric: 'fɛnw',
    zero: '0',
    colTitleLink: 'Liyen kun',
    colTitleFile: 'Tɔgɔ',
    colTitleDefault: 'Kun / tɔgɔ',
    colLocationLink: 'URL',
    colLocationFile: 'Sira',
    colLocationDefault: 'Yɔrɔ',
    colSession: 'Sesiɔn',
    kindImage: 'ja',
    kindFile: 'faili',
    kindLink: 'liyen',
    chat: 'Baro',
    copyUrl: 'URL kɔpi',
    copyPath: 'Pati kɔpi',
    rangeOf: (start, end, total) => `${start}-${end} ka bɔ ${total} la`,
    goToPage: (itemLabel, page) => `Y'a taga ${itemLabel} page ${page} na`
  },
  sidebar: {
    shiftClickHint: 'Shift-clique yɛrɛ pin',
    noWorkspace: 'Workspace tɛ',
    noProject: 'Projet tɛ',
    projectEmpty: 'Sɛsi tɛ kɔnɔ',
    noSessions: 'Sɛsi tɛ kɔnɔ',
    projects: {
      sectionLabel: 'Projetw',
      newButton: 'Projet fɛ',
      createTitle: 'Projet fɛ',
      createDesc: 'Workspace bɔ dɔn kɛ folder kelen wala saba ye.',
      renameTitle: 'Projet bɔ dɔn',
      addFolderTitle: 'Folder ye',
      namePlaceholder: 'nimana: Skunkworks',
      foldersLabel: 'Folderw',
      ideaLabel: 'Fikirini',
      ideaPlaceholder: 'Projet min ye mun? (ka IDEA.md ra)',
      ideaGenerate: 'Idea fɔ',
      ideaGenerating: 'Fɔlɔ…',
      ideaShuffle: 'Templatew fɛrɛ',
      noFolders: 'Folder tɛ ye kɔnɔ.',
      addFolder: 'Folder ye',
      primaryBadge: 'jigi',
      removeFolder: 'kɛ',
      create: 'san',
      menu: 'pʀɔjɛt bɛɛtɛ',
      menuRename: 'tɔgɔ san',
      menuAppearance: 'kɛlɛ',
      noColor: 'kulɔ tɛ',
      menuAddFolder: 'fɔlɛdɛ san',
      menuSetActive: 'jigi ye',
      menuDelete: 'fara',
      reveal: 'fɔlɛdɛ bɛ fɛ',
      copyPath: 'pati kɔpi',
      removeFromSidebar: 'saidbɑr bɛ fɛman',
      createFailed: 'pʀɔjɛt san mana',
      staleBackend:
        'OpenAmer backend ye san pʀɔjɛt ye — i backend bɛ kɔnɔ nin desktop app bɛ (Settings → Updates → Backend).',
      deleteConfirm: 'Nin na OpenAmer bɛ pʀɔjɛt bɔlɔ ye fara. Fajil, git repos, ni worktrees bɛ kan.',
      startWork: 'worktree jigi',
      newWorktreeTitle: 'worktree jigi',
      newWorktreeDesc: 'worktree nin branc tɔgɔ san.',
      branchPlaceholder: 'misal: my-feature',
      baseBranchPlaceholder: 'Branch-lu ɲinini…',
      baseBranchNone: 'Branch si ma sɔrɔ',
      startWorkFailed: 'A ma se ka worktree dilan',
      convertBranch: 'Branch yɛlɛma…',
      convertBranchTitle: 'Branch yɛlɛma',
      convertBranchDesc: 'Ka branch-lu da minnu bɔra, walima ka worktree dilan branch bila ye.',
      convertBranchPlaceholder: 'Branch-lu ɲinini…',
      convertBranchInstead: 'Ka branch min bɛ yen yɛlɛma',
      branchOpenExisting: 'da',
      branchSwitchHome: 'Ka taa so',
      branchCreateWorktree: 'worktree kura',
      branchesLoading: 'Branch-lu bɛ ladon…',
      noBranches: 'Branch si ma sɔrɔ',
      removeWorktree: 'Worktree bɔ',
      removeWorktreeFailed: 'A ma se ka worktree bɔ (yɛlɛma ma dɔn?)',
      removeWorktreeConfirm:
        'Ka a bɔ git la (a bɛ worktree dossier bɔ; branch bɛ to yen), walima ka lane dogo sidebar la dɔrɔn, ka worktree to disk kan.',
      removeWorktreeDirty:
        'Yɛlɛma ma dɔn bɛ nin worktree la. Ka a bɔ ni fɔrɔ ye (a bɛ yɛlɛma ninnu bila), walima ka lane dogo dɔrɔn, ka a to disk kan.',
      forceRemove: 'Bɔ ni fɔrɔ ye',
      back: 'Projɛ bɛɛ',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `${label} dayɛlɛ`,
      reorder: label => `${label} labɛn kokura`,
      toggle: label => `${label} waatiw jira/liku`
    },
    nav: {
      'new-session': 'Sɛssiɔn fɔlɔ',
      skills: 'Kɛlɛkɛlɛw',
      messaging: 'Kuma kuma',
      artifacts: 'Artifaktiw'
    },
    searchAria: 'Sɛssiɔn yelela',
    searchPlaceholder: 'Sɛssiɔn yelela…',
    clearSearch: 'Yelela fara',
    results: 'Kɔrɔw',
    pinned: 'Kɔnɔn',
    sessions: 'Sɛssiɔnw',
    cronJobs: 'Kron jɔbw',
    groupAriaGrouped: 'Sɛssiɔnw di kɔnɔ listi ye',
    groupAriaUngrouped: 'Sɛssiɔnw gulu wɔrkespesi ka',
    showProjects: 'Pʁɔzɛw di',
    showSessions: 'Sɛssiɔnw di',
    groupTitleGrouped: 'Sɛssiɔnw gulu bolo',
    groupTitleUngrouped: 'Gulu wɔrkespesi ka',
    allPinned: 'Bɛɛ kɔnɔ ye. Kuma kɔnɔ bolo ka a di recents ye.',
    loading: 'A bɛ ladon…',
    loadMore: 'Ka fara a kan',
    row: {
      pin: 'Ka tikɛ',
      unpin: 'Ka tikɛ bɔ',
      copyId: 'Ka ID kopi',
      export: 'Ka bɔ',
      branchFrom: 'Jiribolo',
      rename: 'Ka tɔgɔ lasen',
      archive: 'Ka mara',
      newWindow: 'Fenɛtɛrɛ kura',
      hideTabBar: 'Ka tabi bar dogo',
      openInNewTab: 'Ka da tabi kura kɔnɔ',
      openInSplit: 'Ka da split kɔnɔ',
      copyIdFailed: 'A ma se ka session ID kopi',
      sessionActions: 'Session baara',
      sessionRunning: 'Session bɛ baara la',
      needsInput: 'A bɛ i ka donni mako',
      waitingForAnswer: 'A bɛ i ka jaabi makɔnɔ',
      finishedUnread: 'A laban — a man kalan',
      backgroundRunning: 'Kɔfɛ baara bɛ baara la',
      renamed: 'Tɔgɔ lasen',
      renameFailed: 'Tɔgɔlajɛrɛli ma ɲɛ',
      renameTitle: 'Kumadon tɔgɔlajɛrɛli',
      renameDesc: 'Di kumadon nin ma tɔgɔ hakilimaa. Bila gban na walima bɔ a la.',
      untitledPlaceholder: 'Kumadon tɔgɔ tɛ',
      ageNow: 'sisan',
      ageDay: 't',
      ageHour: 'l',
      ageMin: 'mn',
      actionsFor: title => `${title} ka kɛwaliw`,
      handoffOrigin: platform => `A bɔra ${platform} la ka di yan`,
      ownedByProfile: profile => `Porofili: ${profile}`,
      untitledChat: id => `Baro ${id}`
    },
    dateDivider: {
      today: 'Bi fɔlɔ',
      yesterday: 'Kunun',
      thisWeek: 'Dɔgɔkun nin fɔlɔ',
      lastWeek: 'Dɔgɔkun tɛmɛnen',
      thisMonth: 'Kalo nin fɔlɔ'
    },
    noMatch: query => `Waati si ma bɛn “${query}” ma.`,
    newSessionIn: label => `Waati kura ${label} kɔnɔ`,
    showMoreIn: (count, label) => `${count} wɛrɛ jira ${label} kɔnɔ`,
    loadCount: step => `${step} wɛrɛ doni`
  },
  composer: {
    stop: 'Kan',
    send: 'Don',
    speaking: 'Kuma',
    transcribing: 'Sɔrɔ kuma',
    thinking: 'Meŋ',
    muted: 'Kuma fɔ',
    listening: 'Dɔn',
    muteMic: 'Microphone fɔ',
    unmuteMic: 'Microphone kuma',
    stopListening: 'Kan dɔn, don',
    stopShort: 'Kan',
    endConversation: 'Kan kuma kɛlɛn',
    endShort: 'Fini',
    stopDictation: 'Kan diktasyon',
    transcribingDictation: 'Diktasyon sɔrɔ',
    voiceDictation: 'Kuma diktasyon',
    speakReplies: 'Donuma kuma',
    stopSpeakingReplies: 'Kan donuma kuma',
    lookupLoading: 'Lɔlɔ…',
    lookupNoMatches: 'Kɛlɛman bɛ.',
    message: 'Bataki',
    placeholderStarting: 'OpenAmer bɛ daminɛ...',
    placeholderReconnecting: 'Jɔsɔnli OpenAmer la…',
    placeholderFollowUp: 'Nɔfɛli ci',
    startVoice: 'Kuma daminɛ',
    queueMessage: 'Bataki bila ɲɔgɔn na',
    steer: 'Sira baara sisan',
    lookupTry: 'Sɔrɔ',
    lookupOr: 'Ka',
    commonCommands: 'Kɔmɑndɛw min bɛ kɔnɔ',
    hotkeys: 'Tilasin kɔnɔ',
    helpFooter: 'Fɔlɔ paneli kelen · backspace fɔ a',
    commandDescs: {
      '/help': 'Kɔmɑndɛw kelen + tilasin kɔnɔw',
      '/clear': 'Damini sɛbɛn fɔlɔ',
      '/resume': 'Dama damini kɔnɔ bɔ',
      '/details': 'Kontwɔl transkripsiyon dɛtɛl niwɛ',
      '/copy': 'Kɔpi sɛlɛksiyɔn ka waati kɔtɔ asistan mɔgɔ',
      '/quit': 'Ka OpenAmer fɔ'
    },
    hotkeyDescs: {
      'composer.mention': 'Rɛfɛrans fayiliw, fɔlɔdɛrw, URLw, git',
      'composer.slash': 'Slash kɔmɑnd palɛt',
      'composer.help': 'Nin kɔnɔ fɔlɔ (delete ka a fɔ)',
      'composer.sendNewline': 'Fɔ · Shift+Enter bɔ newline',
      'composer.sendQueued': 'Fɔ kɔnɔ kɔnɔ',
      'keybinds.openPanel': 'Tilasin kɔnɔw kelen',
      'composer.cancel': 'Fɔ popover · kanseli run',
      'composer.history': 'Sikili popover / istorik'
    },
    attachUrlTitle: 'Yɛrɛ URL',
    attachUrlDesc: 'OpenAmer bɛ na paginen ta a ka a don kontɛkstisɔn ye san kɔnɔ.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Don URL kelen don, misalen:',
    attach: 'Don',
    attachmentOnly: 'Don san',
    emptyTurn: 'San da',
    editingInComposer: 'Lasiran kompozer la',
    editingQueuedInComposer: 'Lasiran san ye fila la kompozer la',
    queueEdit: 'Lasiran',
    queueSendNext: 'Kɔnɔ',
    queueSend: 'Don',
    queueDelete: 'Sira',
    queueResume: 'Bɔ',
    queueResumeTip: 'Dugu Stop sababu — bɔ don san fila ye',
    queueStuckTitle: 'San fila ye mana don',
    queueStuckBody: 'San fila ye bɛ don kɔrɔ kɔrɔ. A bɛ fila la — waati don a kɔnɔ.',
    previewUnavailable: 'Previw te',
    dictating: 'Kuma',
    preparingAudio: 'Audio balanso',
    speakingResponse: 'Kuma don',
    snippets: {
      codeReview: {
        text: 'Aw ye nin lajɛ bugw, regressionw, ani test tɛnenw ye.',
        label: 'Kɔdi sɛgɛsɛgɛli',
        description:
          'A sisan yɛlɛma sɛgɛsɛgɛ ka kɔseginw, ko kɛrɛnkɛrɛnnen minnu ɲinɛna, ani sɛgɛsɛgɛli minnu dɛsɛra ɲini.'
      },
      implementationPlan: {
        label: 'Baarakɛyali ɲɛfɔli',
        description: "Aw ye cogo jira kode sɔrɔ kɔnɔ, walisa diff k'an bɛ kelen kan.",
        text: 'Aw ye baarakɛyali ɲɛfɔli surun kɛ kode falen kɔnɔ.'
      },
      explainThis: {
        label: 'Nin ɲɛfɔ',
        description: 'Aw ye a jira kode sugandilen bɛ baara kɛ cogo min na, ka link kɛ faarɛ nafamaw la.',
        text: 'Aw ye a ɲɛfɔ nin bɛ baara kɛ cogo min na, ani aw ye faarɛ nafamaw jira n ye.'
      }
    },
    wakingProfile: profile => `${profile} lakununni…`,
    newSessionPlaceholders: [
      'An bɛ mun jɔ?',
      'Baara dɔ di OpenAmer ma',
      'Mun bɛ i hakili la?',
      'I mago bɛ min na, o ɲɛfɔ',
      'An ka mun daminɛ?',
      'Fɛn o fɛn ɲininka',
      'Daminɛ ni laɲini dɔ ye'
    ],
    followUpPlaceholders: [
      'Ɲininkali wɛrɛ ci',
      'Ɲɛfɔli wɛrɛ fara a kan',
      'I ka ɲinini labɛn',
      'Mun bɛ na o kɔ?',
      'A to a ka taa ɲɛ',
      'A bila ka taa ɲɛ kosɛbɛ',
      'A labɛn walima ka taa ɲɛ'
    ],
    queued: count => `${count} Makɔnɔlisɛrɛ la`,
    queuedPaused: count => `${count} Makɔnɔlisɛrɛ la — a jɔlen don`,
    attachments: count => `${count} dosiye faralen${count === 1 ? '' : 's'}`,
    previewLabel: label => `${label} lajɛ fɔlɔ`,
    couldNotPreview: label => `${label} lajɛli fɔlɔ ma se ka kɛ`,
    removeAttachment: label => `${label} bɔ`,
    readingAloud: 'Kalan kanba la',
    themeSuggestions: 'Baarakɛyɔrɔ ɲɛcogo lasigilikanw',
    noMatchingThemes: 'Masiri bɛnnen si tɛ.',
    themeTryPre: 'A lajɛ ',
    themeTryPost: '.',
    attachLabel: 'Nɔrɔ',
    files: 'Dosiyew…',
    folder: 'Dosiyɛdonan…',
    images: 'Jaw…',
    pasteImage: 'Ja nɔrɔ',
    url: 'Siti ladirɛsi…',
    promptSnippets: 'Yamaruya kundunw…',
    tipPre: 'Ladilikan: a sɛbɛn ',
    tipPost: ' walasa ka dosiyew jira sɛbɛn kɔnɔ.',
    snippetsTitle: 'Cikan fitiniw',
    snippetsDesc: 'A daminɛcikan dɔ sugandi ka a don sɛbɛnɛyɔrɔ la.',
    dropFiles: 'A dosiyew bila yan ka u nɔrɔ',
    dropSession: 'A bila yan ka nin baro siri',
    promptLab: {
      title: 'Baara promptu',
      description: 'Ɲini, kɛnɛw kɔnɔ, walima wɛnɛ promptu dɔɔn mara.',
      searchPlaceholder: 'Promptu Ɲini',
      saved: 'Promptu dɔɔn',
      savedEmpty: 'Promptu dɔɔn fɔrɔntɔ yɛrɛ',
      topicsTitle: 'Kɛnɛw',
      showLess: 'A yɛrɛ cɔnɔ fɔlɔ',
      showMore: 'A yɛrɛ dɔɔ fɔlɔ',
      filterAll: 'Bɛɛ',
      filterCore: 'OpenAmer',
      filterOwn: 'Nɔn',
      empty: 'Promptu si fɛn ni',
      emptyHint: 'Kɛnɛ wɛrɛ ta wulilen walima Ɲini dɔɔn bɔ.',
      newPrompt: 'Promptu wɛrɛ',
      newPromptTitle: 'Ɲɔgɔma',
      newPromptBody: 'Promptu cɛmɛnti [placeholders] fara',
      savePrompt: 'Promptu mara',
      cancelPrompt: 'A bɔ',
      bookmark: 'Promptu sɛmɛntɛ',
      unsavePrompt: 'Sɛmɛntɛ bɔ',
      removePrompt: 'Promptu bɔ',
      suggestedByCore: 'OpenAmer bɛn na sɔgɔma',
      createdByYou: 'I ni dɔɔn',
      insertHint: 'Promptu kan bɛn na, a kɛnɛna kompozitɔri la.',
      topics: {
        analyze: 'Sɛnɛkɛ',
        ask: 'Nyinyë',
        assist: 'Démé',
        followUp: 'Sôrô-kuma',
        code: 'Kôdi',
        create: 'Yɛlɛma',
        edit: 'Waari',
        learn: 'Yaniman',
        optimize: 'Yɛlɛman',
        personalize: 'Sigi-kuma',
        prepare: 'Sabu',
        troubleshoot: 'Kunu-yɛlɛma'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'AI dɛmɛn kuman ni kuman-kuman taga [purpose] kan: fanga, kunu-yɛlɛma, ani munu bɛ se ka kɛ kuman-kuman taga k’a sôrô.',
          title: 'AI ni kuman-kuman taga kuman'
        },
        'compare-options': {
          body: '[Option A] ni [Option B] fanga ni kunu-yɛlɛma taga [project] kan, o k’a sôrô munu bɛ kɛ ka sôrô ni sabu.',
          title: 'Option A ni B kuman'
        },
        'compare-history': {
          body: '[projects or approaches] kuman taga [time range] kan ani yɛlɛma munu bɛ se ka kɛ kuman-kuman taga.',
          title: 'Sabu-kuman taga'
        },
        'summarize-differences': {
          body: '[tool 1] ni [tool 2] kuman taga [use case] kan tabulon na: fanga, sôrô, kuman, kunu-yɛlɛma.',
          title: 'Tool kuman taga'
        },
        'root-cause': {
          body: '[symptom] kuman ani sabu ni kunu-yɛlɛma taga. K’a sôrô munu bɛ se ka kɛ kuman-kuman taga.',
          title: 'Sabu ni symptom kuman'
        },
        'measure-claim': {
          body: 'N kuman ye [claim] ye. Sôrô munu bɛ se ka k’a sôrô, o k’a sôrô ani k’a kuman.',
          title: 'Kuman taga sôrô-kuman na'
        },
        'clarify-scope': {
          body: 'Sabu [task] k’a sôrô, nyinyë n ye kuman nuu (5) munu bɛ se ka yɛlɛma k’a sôrô.',
          title: 'Kuman sôrô sôrô-kuman sôrô'
        },
        'challenge-assumptions': {
          body: 'Nin ɲɛtaa bɛ danfara minnu jate [area] la, i bɛ u bɛɛ lisɛ. I bɛ minnu dafara ni minnu ye fili ye, u jira.',
          title: 'Danfara gundonw jira'
        },
        'whats-missing': {
          body: 'Mun bɛ yen walisa ka [goal] wele ka ba? I bɛ farali jira dalilu, sɛgɛsɛgɛli, gafew ni filiw kɔlɔsili la, u danfara.',
          title: 'Mun bɛ yen fɔlɔ'
        },
        'decision-record': {
          body: 'Sɛbɛn sabatidɔn gafe surun [decision] ye: kɔnɔkow, lajɛlen sugandiw, sugandi, kɔfɛta, ani mun bɛ se ka a dan.',
          title: 'Sɛbɛn sabatidɔn gafe'
        },
        'second-opinion': {
          body: 'Kɛ [ɲɛtaa walima koodi] lajɛbaga fili-fili ye. I bɛ a jate a bɛ tɛmɛ yɔrɔ jumɛn fɔlɔ, ani a kɔlɔsili min liwɛrɛ tɛmɛnen?',
          title: 'Ka hakili fila ta'
        },
        'plan-my-day': {
          body: 'Ka ba minnu bɛ yen nin porojɛti la, i bɛ u danfara nɔgɔya la, ka fɛn saba sugandi minnu n bɛ kɛ bi, ni u dalilu fɔɔ.',
          title: 'N ka don ɲɛtaa'
        },
        'summarize-thread': {
          body: 'Ka nin baro surun: sabatidɔnw minnu kɛra, nyinɛgɛli minnu bɛ yen, ani mun bɛ na a kɔ. Ka a kɛ kuma 150 kɔnɔ.',
          title: 'Sɔrɔmali ɲɛ sɛbɛn na'
        },
        'draft-reply': {
          body: 'Sɛbɛn kɛmɛ ɲɛ [message] na, bɛ nɲɔn ka fanga: makamugu, kɛfɛ, niɲɛn bɛrɛ. Wɛrɛ kelen ye bɛ fɔlɔ aw bɛ mɔgɔ ye.',
          title: 'Sɛbɛn kɛmɛ'
        },
        checklist: {
          body: "Ɯasi [goal] bɛ ka ɲuman listɛ, bɛnkan kɛnɛ dɔɔn kɛfɛyɛrɛ fɔlɔ, ka k'a sɛn dɔɔn bila fɔlɔ.",
          title: 'Ɯasi ɲɛ na bɛ ka listɛ'
        },
        'meeting-notes': {
          body: 'Ɯasi ɲɛ note ɲɛw bɛ ka kɛnɛ dɔɔn, bɛnkan kɛnɛ dɔɔn ka mɔgɔ sɛbɛn, o bɛna aw bɛ ka mɔgɔ bɛ minɛ sɛbɛn.',
          title: 'Note ɲɛw bɛ ka kɛnɛ dɔɔn'
        },
        'resume-work': {
          body: "Ɲɛ ɲɛ projet na ɲuman ɲɛw sɔrɔ, o bɛna fanga kɛnɛ wa n'an sɔrɔ, minɛ kɛfɛyɛrɛ la, o bɛna kɛnɛ kelen ye.",
          title: "Kontinwɛ ka wa n'an sɔrɔ"
        },
        'find-open-todos': {
          body: 'Ɲɛ ɲɛ projet na ɲɛw sɔrɔ TODO, FIXME ni code minɛ tɛmɛna, o bɛna minɛ ɲuman na fanga ka ɲɛnɲɛ.',
          title: 'Ɲɛ aw bɛ ka bɛ minɛ tɛmɛ'
        },
        'recap-session': {
          body: 'Sɔrɔmali ɲɛ sɛnsɛn kɛnɛna ɲɛ [topic]: minɛ bɛna fanga ɲɛ diski la, minɛ bɛna kɛmɛ dɔɔn dɔrɔn, o bɛna minɛ bɛ ka fɔlɔ kɛfɛyɛrɛ.',
          title: 'Ka session laban kɔsɛbɛn'
        },
        'catch-up-changes': {
          body: 'Ka jira n ye mun yɛlɛma nin repo kɔnɔ bɔ [donni wala commit] la, ka jɔyɔrɔ yɛlɛmaw ni koodi labɛnni ni sɛbɛnnikɛcogo yɛlɛmaw ka danfara.',
          title: 'Yiriwa nyininyala'
        },
        'restore-context': {
          body: "Ben n'ka contextu fura [task] ma repo ani notes kuma: mun be kɛ, cogo di ka a taga, ani minnu be kɛ k'a kaba.",
          title: 'Contextu fura'
        },
        'code-review': {
          body: "Yiriwa nyininyala k'a kura k'a kura k'a kura: minnu be kɛ, minnu t'a la, ani tests minnu t'a la. I bɛnna k'a fɔ cogo di, file ani line ma.",
          title: 'Koodi sɛgɛsɛgɛli'
        },
        'implementation-plan': {
          body: "Implementation plan kura k'a kura k'a kura sani k'a kɛ: files, yiriwa cogo, risks, ani cogo di ka k'a kura.",
          title: 'Kɛcogo ɲɛnabɔ'
        },
        'explain-this': {
          body: "I fɔ cogo di ka mun kɛ ani i yila key files ma: entry point, data flow, ani minnu t'a kura.",
          title: 'Code innu fɔ'
        },
        'write-tests': {
          body: "Tests minnu t'a la kura, n'a fana be kɛ sani k'a fura. I kɛ a ani i yila output ma.",
          title: "Tests minnu t'a la kura"
        },
        'find-bug': {
          body: "I yila minnu be [symptom] kɛ. I kura hypothesis kelen kelen, i fura a, ani o kuma k'a kura.",
          title: 'Bug yila'
        },
        'tighten-diff': {
          body: "Yiriwa nyininyala k'a kura k'a kura k'a kura k'a kura. I fɔ minnu i bɛ bɔ ani cogo di.",
          title: "Diff kura k'a kura"
        },
        'scaffold-feature': {
          body: 'Scaffold [feature] end to end: data model, entry point, tests ani docs. I fɔ file kelen kelen minnu i bɛ kura.',
          title: 'Feature scaffold kura'
        },
        'write-readme': {
          body: 'README kura project in ma: mun be kɛ, cogo di ka a kɛ, cogo di ka a fura, ani limits minnu be.',
          title: 'README kura'
        },
        'api-endpoint': {
          body: 'Endpoint kura [resource] ma: route, validation, error cases ani test kelen kelen. I kura patterns minnu be.',
          title: 'Endpoint kura'
        },
        'ui-component': {
          body: 'Build [component] primitives minnu be: states loading, empty, error ani full, ani keyboard access.',
          title: 'UI component build kura'
        },
        'sample-data': {
          body: 'Sample data kura [entity] ma: 20 rows minnu be edge cases yila minnu UI bɛ fura.',
          title: 'Sample data kura'
        },
        'rename-across': {
          body: "Banyi [old name] k'a kɛ [new name] ye yen fana a bɛ, tests, docs k'a kɛ config ma. A ɲumanya dɔn sate a banyi.",
          title: 'Banyi kɔrɔmakan bɛɛ la'
        },
        'extract-function': {
          body: "Jɛ [block] k'a kɛ function sumaya ye test ma. A kuma kɛnɛya k'a fɔ mun na sumaya nin ka ɲuman",
          title: 'Extract function'
        },
        'migrate-api': {
          body: "Yɛlɛma [call site] ka kɛ [new API] ye. A fɔ mun na a kɛra kuman, k'a kɛ test ma",
          title: 'Yɛlɛma API kura kan'
        },
        'update-deps': {
          body: "Update [dependency] ka kɛ version kura ye, a kɛ checks, k'a fɔ mun na a kɛra kuman",
          title: 'Ka dɛpandansiw yɛlɛma'
        },
        'format-pass': {
          body: "Kɛ formatter [path] kan k'a kɛ commit kelen ye. A dɔn ko formatting dɔn don",
          title: 'Ka sɛbɛnnikɛcogo dɔrɔn kɛ'
        },
        'tour-codebase': {
          body: "N'a dɔn k'a fɔ mun na codebase in bɛ kɛ: file duuta (5) min bɛ a dɔn, a kɛ a kɛnɛya la, sentence kelen kelen",
          title: 'Ka koodi kɔnɔ taama'
        },
        'teach-concept': {
          body: "N'a dɔn [concept] kan, k'a kɛ [related thing] kɔfɛ, example kelen na k'a fɔ mun na a bɛ kɛ",
          title: 'Ka n kalan kɔnɔkow la'
        },
        'trace-dataflow': {
          body: "A dɔn [value] k'a fɔ mun na a bɛ bɔ, yɛrɛ k'a fɔ mun na a bɛ kɛ. A fɔ file k'a fɔ function",
          title: 'Ka data bɔcogo nɔɔ ta'
        },
        'quiz-me': {
          body: "N'a kɛ quiz [topic] kan, question duuta (5) min bɛ kɛ kuman, k'a fɔ mun na n'ma",
          title: 'Ka n ɲininka'
        },
        'reading-list': {
          body: "N'a fɔ reading list [topic] kan: primary sources dɔn, k'a fɔ mun na a bɛ fɔ",
          title: 'Ka kalan listi labɛn'
        },
        'profile-hotpath': {
          body: "Profile [path or function] k'a fɔ top three costs. A kɛ mɔgɔ k'a dɔn k'a fɔ mun na a bɛ kɛ",
          title: 'Ka sira teli profili'
        },
        'reduce-tokens': {
          body: "Kɛ [prompt or request] token cost k'a kɛ a kuman ye, nka a kuman k'a fɔ. A dɔn sate a banyi",
          title: 'Jaabi token kɛra'
        },
        'cache-plan': {
          body: "Design cache [call]: key, invalidation, staleness risk k'a fɔ test min bɛ a dɔn",
          title: 'Ɲɛn cache dɔɔ'
        },
        'query-tuning': {
          body: 'Ɲɛn [query] ka fana nɔgɔ, o wa plan bɛɛ fɔ ni kɛn ɲɛ. Ni plan ma sɛmɛntɛ, i fo kɛn o dɔɔ ka stop.',
          title: 'Lajɛ query'
        },
        'bundle-size': {
          body: 'Kɛn [bundle] ka bon [size] la, o dɔn kɛn ye? O dɔn bɔ, ka comportement ma sɛmɛntɛ. Ka [size] difɛrɛnsi prove.',
          title: 'Jaabi bundle bon'
        },
        'set-tone': {
          body: 'Dɔɔnin ɲɛ, i na so jaabi [tone, e.g. blunt and short] la. Ka code ni commits kɛ English la.',
          title: 'Lajɛ ton'
        },
        'set-format': {
          body: 'So jaabi bɛɛ fɔ ni kɛn ɲɛ, o bɛɛ kɛn ɲɛw mɛn kɛn sɔbɔ ni tɛmɛnen. Ka preamble ni ka summary kɛn fin na.',
          title: 'Lajɛ jaabi format'
        },
        'define-boundaries': {
          body: 'Ɲɛn ka remember ye rules fɔ projeti sɔfɛma: [do this] bɛɛ bɛ, [do that] ma bɛ. O kɛ fɔ ka kɛn ɲɛntɛya.',
          title: 'Lajɛ ka bɛ ni ka ma bɛ'
        },
        'remember-context': {
          body: 'Nin mara kunnafoni bɛ jɛ la: [fact]. A baara don sesɔn nataw la, i kana ɲininka.',
          title: 'Nin kunnafoni hakili la'
        },
        'explain-my-style': {
          body: 'Kalan n ka mensaji labanw, ka n ka baarakɛcogo ɲɛfɔ ni kɔnɔmɔgɔ duuru ye, o kɔ, ka fɔ n ye i ka mun falen walisa a ka bɛn a ma.',
          title: 'Kalan n ka baarakɛcogo.'
        },
        'release-checklist': {
          body: 'Sɛbɛn bɔli sɛgɛsɛgɛli lisiti [version] ye: mun bɛ sɛgɛsɛgɛ, mun bɛ bɔ, mun bɛ jira, ani seginkɔli daminɛ.',
          title: 'Bɔli sɛgɛsɛgɛli lisiti'
        },
        'migration-plan': {
          body: 'Sɛbɛn migirasiyɔn ɲɛna [change] ye: taabolo ɲɔgɔn kɔ, mun bɛ kɛ siɲɛ fila la ka kisi, ani cogo min na i bɛ kɔnɔmɔgɔ sɛgɛsɛgɛ.',
          title: 'Migirasiyɔn ɲɛna'
        },
        'test-plan': {
          body: 'Sɛbɛn sɛgɛsɛgɛli ɲɛna [feature] ye: kɛsɛw minnu nafa bɛ, sɛgɛsɛgɛli kelen kelen, ani min na i bɛ sɛbɛn fɔlɔ.',
          title: 'Sɛgɛsɛgɛli ɲɛna'
        },
        'risk-register': {
          body: 'Lisiti faratiw [plan] la: a bɛ se ka kɛ cogo, a nɔgɔndili, ani jira fɔlɔ min sɔngɔ ka dɔgɔ kosɛbɛ, bɛɛ ye.',
          title: 'Faratiw sɛbɛn'
        },
        'rollback-plan': {
          body: 'Sɛbɛn seginkɔli ɲɛna [change] ye: seginkɔli taabolo tigitigi, data mun bɛ kan ka mara, ani cogo min na i bɛ jira seginkɔli baara kɛla.',
          title: 'Seginkɔli ɲɛna'
        },
        'debug-repro': {
          body: 'Kɛ [bug] minnu ka kuman kuman kɛ, ani sumunu ko a tɛ kɛ. Tɛ kɛnɛya kɛ sisan k’a sɔrɔ ko repro in ka bɛn.',
          title: 'Kɛ repro in'
        },
        'read-stacktrace': {
          body: 'Xanu stack trace in, hakili kɛ k’a sɔrɔ frame dɔrɔn min bɛ an na, ani hakili kɛ k’a sɔrɔ ko code in bɛ mun na sisan.',
          title: 'Xanu stack trace in'
        },
        'flaky-test': {
          body: 'A sɔrɔ mun na [test] in tɛ bɛn: timing don, shared state don, walima environment don? A fɔ, ani k’a kɛnɛya.',
          title: 'Kɛnɛya test min tɛ bɛn'
        },
        'env-diff': {
          body: 'Compare environment min na [thing] bɛ kɛ, ani environment min na a tɛ kɛ: versions, paths, env vars, permissions.',
          title: 'Sɛgɛnsiyɔnw ɲɔgɔn sɛgɛ'
        },
        'recover-state': {
          body: 'State in bɛ kɛnɛya tɛ: [symptom]. A sɔrɔ mun na ka bɛn, a kɛ backup, ani k’a kɛnɛya dɔrɔn dɔrɔn.',
          title: 'Kɛnɛya state min bɛ kɛnɛya tɛ'
        }
      }
    }
  },
  statusStack: {
    agents: 'Ajanw',
    running: 'Bɛ baara la',
    stop: 'Jɔ',
    dismiss: 'A bɔ',
    coding: {
      title: 'Baara yiri',
      noBranch: 'Jambe tɛ',
      detached: 'A bɔra',
      clean: 'Sani',
      review: 'Lajɛ',
      close: 'Da',
      openChanges: 'Falenw da',
      openFile: 'Faarɛ da',
      stage: 'A labɛn',
      unstage: 'Kɛlɛ',
      stageAll: 'Bɛɛ ye sɛbɛnin',
      viewAsTree: 'Tigi don bɔ',
      viewAsList: 'Lisi don bɔ',
      revert: 'Sira kɛlɛ',
      revertAll: 'Bɛɛ sira kɛlɛ',
      revertConfirm: 'Fara fɔlɔ kɛlɛ e ka a ye komiti ye? O tɛ bɛ kɛlɛ.',
      revertAllConfirm: 'Bɛɛ fɔlɔ kɛlɛ e ka fɛlɛ ye komiti ye? O tɛ bɛ kɛlɛ.',
      staged: 'Sɛbɛnin ye',
      noChanges: 'Fɔlɔ tɛ',
      notRepo: 'Git depo tɛ',
      noDiff: 'Diff bɔ tɛ',
      scopeUncommitted: 'Komiti tɛ',
      scopeBranch: 'Bɛlɛn',
      scopeLastTurn: 'Kɔtɔ',
      commit: 'Komiti',
      commitAndPush: 'Komiti & Push',
      generateCommitMessage: 'Komiti kuma da',
      stopGenerating: 'Da kɛlɛ',
      createPr: 'PR dilan',
      openPr: 'PR da',
      ghMissing: 'GitHub CLI (gh) don, ka i don ka PR-w da',
      agentShip: 'OpenAmer ɲininka ka PR da',
      agentShipPrompt:
        'Ka yɛlɛli min bɛ yen lajɛ, ka u commit ni conventional-commit kibaru jɛlen ye, ka branch push, ka PR da',
      newBranch: 'Branch kura',
      worktrees: 'Baara yɔrɔw',
      changed: count => `${count} yɛlɛmana`,
      ahead: count => `${count} ɲɛfɛ`,
      behind: count => `${count} kɔfɛ`,
      commitPlaceholder: 'Cikan (⌘↵ ka yɛlɛmaw mara)',
      branchOffFrom: base => `Bolofara kura ka bɔ ${base} la`,
      switchTo: branch => `Taa ${branch} la`,
      switchFailed: branch => `Taa ${branch} la ma se ka kɛ`
    },
    background: count => `${count} Kɔfɛ`,
    subagents: count => `${count} Dɛmɛbaga fitini${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Baara ${done}/${total}`,
    exit: code => `bɔ ${code}`
  },
  updates: {
    stages: {
      idle: 'Ka labɛn…',
      prepare: 'Ka labɛn…',
      fetch: 'Ka jigin…',
      pull: 'A bɛ ka ban…',
      pydeps: 'Ka laban…',
      update: 'Ka OpenAmer kurakɛ…',
      rebuild: 'Ka desktop app dilan kokura…',
      restart: 'Ka OpenAmer daminɛ kokura…',
      done: 'Kurakɛli ban',
      manual: 'Ka kurakɛ i terminal la',
      guiSkew: 'Ka desktop app kurakɛ',
      error: 'Kurakɛli jɔ'
    },
    checking: 'Ka kurakɛli ɲini…',
    checkFailedTitle: 'Mise à jour kɛlɛ mana',
    tryAgain: 'Kɔnɔ fɔ',
    notAvailableTitle: 'Mise à jour te',
    unsupportedMessage: 'OpenAmer kelen ni mana ka a mise à jour a cɛ',
    connectionRetry: 'Kɛlɛ kɔnɛksion kɔnɔ fɔ',
    latestBody: 'I bɛ kelen kɛnɛ',
    latestBodyBackend: 'Backend bɛ kelen kɛnɛ',
    allSetTitle: 'I ye kɛlɛ',
    availableTitle: 'Mise à jour fɔ bɛ',
    availableBody: 'OpenAmer kelen fɔ bɛ se dun',
    availableTitleBackend: 'Backend mise à jour bɛ',
    availableBodyBackend: 'OpenAmer backend kelen fɔ bɛ se dun',
    availableBodyNoChangelog: 'Kelen fɔ bɛ se. Release notes te kelen ni dun',
    updateNow: 'Mise à jour sisan',
    maybeLater: 'Nɛ bɛ kɔnɔ',
    manualTitle: 'Mise à jour terminal cɛ',
    manualBody: 'I dun OpenAmer command line, mise à jour bɛ ko a cɛ. Kɔ kelen ni terminal:',
    manualPickedUp: 'OpenAmer bɛ kelen fɔ ye i a ka kɛlɛ',
    guiSkewTitle: 'Desktop app mise à jour',
    guiSkewBody:
      'Backend mise à jour ye, nka desktop app package mana. Mise à jour ka ka OpenAmer desktop app dun fɔ (AppImage / .deb / .rpm) ka a fɛ',
    copy: 'Kopi',
    copied: 'Kopi ye',
    done: 'Kɛ',
    applyingBody:
      'Openamer sɔrɔdasokɛlɛ bɛ a fen kɔnɔn bɛ ka, a tun bɛ ka daminɛ san a fila. Openamer ma daminɛ i kɔnɔn san a bɛ sɔrɔdaso.',
    applyingBodyBackend: 'Backend kɛlɛkɛlɛ bɛ sɔrɔdaso ka, a bɛ daminɛ. Openamer bɛ ka tun konekte san a bɛ ka.',
    applyingClose: 'Fen o bɛ kan san sɔrɔdaso bɛ ka, openamer tun bɛ ka daminɛ a kɔnɔn.',
    errorTitle: 'Sɔrɔdaso ma fila',
    errorBody: 'Mana bɛ kɛ kɔnɔ — dɛ ma te ye. I ye kɔnɔ san baara.',
    notNow: 'Kɔnɔ mana',
    applyStatus: {
      preparing: 'Backend sɔrɔdaso bɛ ka…',
      pulling: 'Backend bɛ sɔrɔdaso…',
      restarting: 'Backend bɛ daminɛ san sɔrɔdaso min…',
      notAvailable: 'Sɔrɔdaso te backend o ka.',
      failed: 'Backend sɔrɔdaso mana fili.',
      noReturn: 'Backend mana bɛ ka kɔnɔ online. Sɔrɔdaso te bɛ se ka fila — backend host ye.'
    },
    appErrors: {
      updateLocked:
        'Sɔrɔdaso dama: openamer fen fɔrɔ ka terminal ye openamer bɛ ka ka instɔl o bɛ kan. A kan kɔnɔ san baara.',
      updateFailed: 'Sɔrɔdaso ma fila. Mana bɛ kɛ kɔnɔ — dɛ ma te ye. I ye kɔnɔ san baara.'
    },
    moreChanges: count => `+ Yɛlɛma wɛrɛ ${count}${count === 1 ? '' : 's'} farala a kan.`
  },
  install: {
    stageStates: {
      pending: 'Bɛ dɔrɔ',
      running: 'Bɛ instɔl',
      succeeded: 'Kɛ',
      skipped: 'A dabla',
      failed: 'A bɛ sɛbɛn'
    },
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Gateway jɛɛgɛdon bɛ jɛ...',
    probeError: 'A ma se OpenAmer gateway o la.',
    identityProvider: 'i ka dɔnni sɔrɔyɔrɔ',
    authTitle: 'Jɛɛgɛdon',
    authSignedIn: 'Browser donni dafa.',
    connected: 'A jɔlen',
    signIn: 'Dɔn',
    enterUrlFirst: 'Gateway URL don fɔlɔ.',
    signInIncomplete: 'Donni fɛnɛtɛrɛ datugura jɛɛgɛdon ma dafa.',
    tokenTitle: 'Session tɔkɛn',
    tokenDesc: 'Session tɔkɛn nɔgɔndon remote gateway .env file la.',
    pasteSessionToken: 'Session tɔkɛn nɔgɔndon',
    incompleteSignInTest: 'Dɔn fɔlɔ ka OAuth gateway nin jɛ.',
    incompleteTokenTest: 'Session tɔkɛn don fɔlɔ ka gateway nin jɛ.',
    testConnection: 'Kɔnɛksion jɛ',
    applyRemote: 'A kɛ ka kɔnɛktɛ bio',
    backToSetup: 'Kɔfɛ',
    failedTitle: 'Installation ma ɲɛ',
    settingUpTitle: 'OpenAmer Agent labɛn bɛ kɛ',
    finishingTitle: 'Kɔrɔfin',
    failedDesc:
      "Install kɛlɛyɛrɛn bɛ fali. Windows de, ɲɛ bɛ sɛbɛ n' OpenAmer CLI ka desktop instance bɛ kɛnɛ. Jɛ OpenAmer instances ye bɛ kɛnɛ, sɔnna gɛlɛn. Kɛlɛyɛrɛn min bɛn ka desktop log ye san kɔnɔ.",
    activeDesc:
      'Kɛlɛyɛ kelen ye. OpenAmer installer bɛ ka dependencies ye daunlɔdi ka machine wɔrɔ kɛnɛ. Kɔlɔ launches bɛ kɛlɛyɛ kelen bɛ taa.',
    fetchingManifest: 'Installer manifest bɛ ka don...',
    error: 'Kɛlɛ',
    hideOutput: 'Installer output fɔ',
    showOutput: 'Installer output san',
    noOutput: 'Output tɛ kɔnɔ.',
    cancelling: 'Kɛlɛ bɛ ka kɛ...',
    cancelInstall: 'Install kɛlɛ',
    transcriptSaved: 'Transcript kɛlɛn bɛ sɛbɛ',
    copiedOutput: 'Kopi ye!',
    copyOutput: 'Output kopi',
    reloadRetry: 'Reload ka gɛlɛn',
    oneTimeTitle: 'OpenAmer bɛ ka install a kelen fɛ',
    installCommand: 'Baara install',
    copyCommand: 'Baara kɔpɛ',
    viewDocs: 'Wɛ kɔrɔntɛyenw install',
    installTo: 'Bɛ install kɔnɔ',
    retryAfterRun: "N'i run a -- kɔrɔ a",
    setupChoiceTitle: 'OpenAmer Desktop daɲɛ',
    setupChoiceDesc:
      "Japp in connect ka OpenAmer gateway n'i bɛ run kɛfɛ, wallaye OpenAmer install local kɛn ɲɛna komputɛri in fɛ.",
    connectExistingTitle: 'Connect ka OpenAmer yen',
    connectExistingShort: 'Connect ka yen',
    connectExistingDesc:
      'I ni backend remote de fɛmugsɛ, session token walasa browser sign-in. Installation local ma fara.',
    installLocalTitle: 'OpenAmer install local fɛ',
    installLocalDesc: 'OpenAmer download, ka environment Python ye, ka backend run komputɛri in fɛ.',
    localStartUnavailable: 'Installation local ma fara. OpenAmer Desktop restart ka ɲɛna segin.',
    remoteSetupTitle: 'Connect ka OpenAmer yen',
    remoteSetupDesc: 'Gateway URL ɲini. OpenAmer Desktop bɛ minɛ token dɔɔnin walasa browser sign-in.',
    remoteUrlTitle: 'URL gateway',
    remoteUrlDesc: 'I ni URL base ye OpenAmer gateway, https:// included kɛn remote ye.',
    unsupportedDesc: platform =>
      `Fɔlɔ daminɛ sinji yɛrɛma tɛ se ka kɛ ${platform} kan fɔlɔ. Cikan yɔrɔ da yɛlɛ, ka cikan in boli, o kɔ, ka porogaramu in daminɛ tuguni. Daminɛ nataw bɛna taabolo in pan.`,
    authNeedsOauth: provider => `I don ni ${provider} ye sani ka donbɔda in kɔrɔbɔ.`,
    signInWith: provider => `I don ni ${provider} ye`,
    testSucceeded: (baseUrl, version) => `A ɲɔgɔn sɔrɔla ${baseUrl}${version ? ` (${version})` : ''} fɛ.`,
    progress: (completed, total) => `Taabolo ${completed} dafara ${total} la`,
    currentStage: stage => ` -- sisan: ${stage}`,
    lines: count => `${count} sɛbɛn-sira${count === 1 ? '' : 's'}`
  },
  onboarding: {
    otherProviders: 'Forow jigine',
    haveApiKey: 'API kili bɛ n bɔ',
    chooseLater: 'N bɛ foro do kɔnɔ',
    recommended: 'Ye kɛlɛkɛlɛ',
    connected: 'Kɔnɛ',
    featuredPitch: 'Sɔrɔ kelen, 300+ modelu — OpenAmer kɛlɛ',
    fireworksPitch: 'Modelu API sanfara — Fireworks modelu',
    openRouterPitch: 'Kili kelen, modelu cɛman — fɛrɛ kelen',
    apiKeyOptions: {
      fireworks: {
        short: 'modelu API sanfara',
        description: 'Fireworks AI modelu sanfara'
      },
      openrouter: {
        short: 'kili kelen, modelu cɛman',
        description: 'Kili kelen, modelu cɛman. Don don fɛrɛ.'
      },
      openai: {
        short: 'GPT-clas modelu',
        description: 'OpenAI modelu sanfara'
      },
      gemini: {
        short: 'Gemini modelu',
        description: 'Google Gemini modelu sanfara'
      },
      xai: {
        short: 'Grok modelu',
        description: 'xAI Grok modelu sanfara'
      },
      local: {
        short: 'mɔgɔ fɛrɛ',
        description: 'OpenAmer don local/mɔgɔ fɛrɛ OpenAI endpoint (vLLM, llama.cpp, Ollama, nka)'
      }
    },
    headerTitle: 'An bɛ i kɛnɛ OpenAmer Agent dɔ',
    headerDesc: 'Model provider ye daminɛ kɔnɔ kɛlɛn. Options bɛrɛbɛrɛ kelen click ye.',
    preparingInstall: 'OpenAmer bɛ install kɔrɔfin. Kɛlɛn bɛ na minute kelen don first run de.',
    starting: 'OpenAmer bɛ ka daminɛ…',
    lookingUpProviders: 'Providers bɛ ka lɛ...',
    collapse: 'Fɔ',
    backToSignIn: 'Kɔ sɔn',
    getKey: 'Jɛ kɛlɛ',
    replaceCurrent: 'Ka kɔnɔ kɛlɛ',
    pasteApiKey: 'API key ye paste',
    localApiKeyPlaceholder: 'API key (optional — nka i endpoint ye kɛlɛ)',
    couldNotSave: 'Credential bolo te.',
    connecting: 'Don',
    update: 'Misi',
    flowSubtitles: {
      pkce: 'Browser ye open i sɔn, syan kɔnɔ kɔ',
      device_code: 'Verification page ye browser open — OpenAmer don automatik',
      external: 'Terminal ye sɔn kelen, syan kɔ chat'
    },
    signInFailed: 'Sɔn mana. Kɔrɔ kelen.',
    pickDifferentProvider: 'Provider fɔlɔ jɛ',
    authorizeThere: 'OpenAmer ye authorize an ka.',
    copyAuthCode: 'Authorization code ye copy, syan an ka paste.',
    pasteAuthCode: 'Authorization code ye paste',
    reopenAuthPage: 'Authorization page ye kɔrɔ open',
    reopenSignInPage: 'Sign-in page ye kɔrɔ open',
    waitingAuthorize: 'Bɛ i authorize dɔrɔ...',
    signedIn: 'N sɔn',
    reopenVerification: 'Sɛkɔ a pɛjɛ bɔgɔsɛbaga',
    copy: 'Kɔpi',
    defaultModel: 'Modɛli dɔgɔman',
    freeTier: "Nivɔ n'iisa",
    pro: 'A bɔn',
    free: "N'iisa",
    change: 'Yɛlɛma',
    startChatting: 'Bɛɲɛ',
    startingSignIn: provider => `Donni daminɛna ${provider} la...`,
    verifyingCode: provider => `I ka sɛbɛnni-kɔdi sɛgɛsɛgɛli bɛ kɛ ${provider} fɛ...`,
    connectedProvider: provider => `${provider} farala`,
    connectedPicking: provider => `${provider} farala. Modɛli dafalen dɔ sugandili bɛ kɛ...`,
    signInWith: provider => `I don ni ${provider} ye`,
    openedBrowser: provider => `An ye ${provider} dayɛlɛ i ka ɛntɛrinɛti ɲininan na.`,
    autoBrowser: provider =>
      `An ye ${provider} dayɛlɛ i ka ɛntɛrinɛti ɲininan na. Yamaruya di OpenAmer ma yen, i bɛna fara a la yɛrɛma — foyi tɛ min bɛna kopi walima nɔrɔ.`,
    externalPending: provider =>
      `${provider} bɛ don a yɛrɛ ka CLI fɛ. Nin cikan in kɛ cikan-yɔrɔ dɔ la, o kɔ, segin ka "N donna" sugandi:`,
    deviceCodeOpened: provider => `An ye ${provider} dayɛlɛ i ka ɛntɛrinɛti ɲininan na. Nin sɛbɛnni-kɔdi don yen:`,
    price: (input, output) => `${input} donnen / ${output} bɔlen taamasiyɛn miliyɔn kelen o kelen na`,
    docs: provider => `${provider} sɛbɛnw`
  },
  modelPicker: {
    title: 'Sɛn modɛli',
    current: 'A bɔ:',
    unknown: '(ba kunn)',
    search: 'Ɲɛ ɲɛmɔgɔ ni modɛli...',
    noModels: 'Modɛli tɛ fɔ ni.',
    addProvider: 'Fara ɲɛmɔgɔ',
    loadFailed: 'Modɛli kɛra tɛ.',
    noAuthenticatedProviders: 'Ɲɛnugumɛtɔgɔ ɲɛmɔgɔ dɔ fɔ.',
    pro: 'A bɔn',
    proNeedsSubscription: 'Modɛli A bɔn ka bɛ a kɛsɛn abɔnni OpenAmer a bɔsan.',
    free: "N'iisa",
    freeTier: "Nivɔ n'iisa",
    priceTitle: 'Donni / Farafin sanji fila miliyon token cɛ',
    wasPrice: 'ye'
  },
  modelVisibility: {
    title: 'Modeluw',
    search: 'Modeluw tɛmɛ',
    noAuthenticatedProviders: 'Kɛlɛ provider ye authentication ye.',
    addProvider: 'Provider damin…'
  },
  shell: {
    windowControls: 'Fenetre kontroluw',
    paneControls: 'Panneau kontroluw',
    appControls: 'App kontroluw',
    modelMenu: {
      search: 'Modeluw tɛmɛ',
      noModels: 'Modeluw tɛ bɛ',
      editModels: 'Modeluw kaɲe…',
      refreshModels: 'Modeluw fɔlɔ',
      fast: 'Sɔrɔ'
    },
    modelOptions: {
      noOptions: 'Option ye tɛ model nin ye',
      options: 'Optionw',
      thinking: 'Mɛn',
      fast: 'Sɔrɔ',
      effort: 'Hakili',
      minimal: 'Minima',
      low: 'Dɔgɔ',
      medium: 'Cɛmancɛ',
      high: 'Jan',
      xhigh: 'Jan kosɛbɛ',
      max: 'Danbɛ',
      ultra: 'Tɛmɛn',
      updateFailed: 'Modeli ɲɛnajɛ kurabɔli ma ɲɛ',
      fastFailed: 'Teli mode kurabɔli ma ɲɛ'
    },
    approvalMode: {
      title: 'Kunnafaso kɛlɛ',
      manual: 'Lanbi',
      manualDescription: 'Kɛlɛ kunnafaso ye kɛlɛ bɛ kɔnɔ',
      smart: 'Hakili',
      smartDescription: 'Kɔrɔ hakili bɛ kɛlɛ kɛlɛ e kɛlɛ bɛ bɛso',
      off: 'Fara',
      offDescription: 'Kɔnɔ kunnafaso kɛlɛ bɛ',
      ariaLabel: mode => `Yamaruyali cogo: ${mode}`
    },
    statusbar: {
      unknown: 'Tɛmɛ',
      restart: 'Damisa',
      update: 'Sɔrɔ',
      updateInProgress: 'Sɔrɔ bɛ kɔnɔ',
      closeCommandCenter: 'Danna Command Center',
      openCommandCenter: 'Kɛlɛ Command Center',
      showTerminal: 'Dɔn terminal',
      hideTerminal: 'Fara terminal',
      gateway: 'Bulen',
      gatewayReady: 'Yɛrɛ',
      gatewayNeedsSetup: 'Sɛbɛn fɛ',
      gatewayChecking: 'Kɛlɛ',
      gatewayConnecting: 'Bɛlen',
      contextUsagePanel: {
        categories: {
          subagent_definitions: 'Subagent ka definisɔnw',
          system_prompt: 'Sistɛm prompt',
          tool_definitions: 'Minɛnw ka definisɔnw',
          conversation: 'Baro',
          mcp: 'MCP',
          memory: 'Hakilila',
          rules: 'Sariyaw',
          skills: 'Seɲaw'
        },
        empty: 'Kɔntɛkisi kunnafoni tɛ yen fɔlɔ',
        loading: 'Ɲɛfɔli ka jigin…',
        title: 'Kɔntɛkisi baara',
        percentFull: percent => `${percent}% fara`,
        tokenSummary: (used, max) => `${used} / ${max} daɲɛkunkurunw`
      },
      openContextUsage: 'Kɔntɛkisi baara ɲɛfɔli da',
      session: 'Sesiɔn',
      runtimeSessionElapsed: 'Sesiɔn baara waati tɛmɛnen',
      yoloOn: 'YOLO da — komandi faratiw dan otomatik. Ka klik ka a den. Shift+click bɛ a yɛlɛma diɲɛ fan bɛɛ.',
      yoloOff: 'YOLO den — ka klik ka komandi faratiw dan otomatik. Shift+click bɛ a yɛlɛma diɲɛ fan bɛɛ.',
      modelNone: 'foyi',
      noModel: 'modele tɛ',
      switchModel: 'Modele yɛlɛma',
      openModelPicker: 'Modele sɛgɛsɛgɛli da',
      modelPinned: 'Aw ye a pin; kumaw kura bɛ nin baara kɛ Settings default fɔlɔ',
      commitsBehind: (count, branch) => `${count} yɛlɛma maralen${count === 1 ? '' : 's'} bɛ ${branch} kɔfɛ`,
      desktopVersion: version => `OpenAmer òridinatɛri bɔcogo ${version}`,
      backendVersion: version => `Kɔfɛ baarakɛlan bɔcogo ${version}`,
      clientLabel: version => `Baarakɛɲinilan bɔcogo ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Yɔrɔjan: ${host}`,
      connectionCloud: host => `Sankaba: ${host}`,
      connectionCloudTooltip: host => `A jɔlen don OpenAmer Sankaba la ${host} la · a digi ka a ɲɛnabɔ`,
      connectionSshTooltip: host => `A jɔlen don ${host} la SSH fɛ · a digi ka a ɲɛnabɔ`,
      connectionRemoteTooltip: host => `A bɛ yɔrɔjan kɔfɛ baarakɛlan ${host} la · i digi ka a mara`,
      backendLabel: version => `kɔfɛ baarakɛlan bɔko ${version}`,
      commit: sha => `Yɛlɛmali lasagolen ${sha}`,
      branch: branch => `Bolon ${branch}`,
      gatewayOffline: 'A tɛ jɔnjɔn na',
      gatewayRestarting: 'A bɛ daminɛ kokura…',
      gatewayTitle: 'OpenAmer miiriya dondaw cogo',
      agents: 'Baarakɛlaw',
      closeAgents: 'Baarakɛlaw datugu',
      openAgents: 'Baarakɛlaw dayɛlɛ',
      subagents: count => `${count} baarakɛden${count === 1 ? '' : 's'}`,
      failed: count => `${count} ma se ka kɛ`,
      running: count => `${count} bɛ boli`,
      cron: 'Baara waatibolodalenw',
      openCron: 'Baara waatibolodalenw dayɛlɛ',
      webhooks: 'Entɛrinɛti weleliw',
      openWebhooks: 'Entɛrinɛti weleliw dayɛlɛ',
      starmap: 'Hakilina ja',
      openStarmap: 'Hakilina ja dayɛlɛ',
      turnRunning: 'Bɛ boli',
      currentTurnElapsed: 'Sisan kuma waati tɛmɛnen',
      contextUsage: 'Kumakɔrɔ latigɛli',
      modelTitle: (provider, model) => `Misali · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    gatewayMenu: {
      gateway: 'Bɔda',
      connected: 'Jɔlen',
      connecting: 'Jɔli la',
      offline: 'Ɔflayn',
      inferenceReady: 'Infɛrɛns labɛnnen',
      inferenceNotReady: 'Infɛrɛns ma labɛn',
      checkingInference: 'Infɛrɛns sɛgɛsɛgɛli la',
      disconnected: 'Jɔlen tɛ',
      openSystem: 'Sistɛm paneli dabli',
      recentActivity: 'Baara kuraw',
      viewAllLogs: 'Log bɛɛ lajɛ →',
      messagingPlatforms: 'Kibaru-ci platifɔm',
      connection: label => `Jɔɲɔgɔnya: ${label}`
    }
  },
  rightSidebar: {
    aria: 'Sidebar kinin',
    panelsAria: 'Sidebar kinin panɛlw',
    files: 'Fili sistɛm',
    terminal: 'Tɛminal',
    noFolderSelected: 'Fɔlɔdɛr sɛlɛktɛ tɛ',
    changeCwdTitle: 'Dirɛktɔri bilen',
    remotePickerTitle: 'Fɔlɔdɛr kelen sɔrɔ',
    remotePickerDescription: 'Backend don kɔnɔ fɔlɔdɛr hakili',
    remotePickerSelect: 'Fɔlɔdɛr sɛlɛktɛ',
    openFolder: 'Fɔlɔdɛr fɔ',
    refreshTree: 'Arbre fɔlɔni',
    collapseAll: 'Fɔlɔdɛr dugu fɛ',
    previewUnavailable: 'Previsualisation tɛ',
    noProjectTitle: 'Projet tɛ',
    noProjectBody: 'Projet fɔ hakili fɛlɛw e bilenw',
    noProjectOpen: 'Projet fɔ tɛ',
    noDiffs: 'Diff tɛ',
    unreadableTitle: 'Karamɔ tɛ',
    emptyTitle: 'Dɔgɔni',
    emptyBody: 'Fɔlɔdɛr o dɔgɔni',
    treeErrorTitle: 'Arbre kɔrɔ',
    treeErrorBody: 'Fichier arbre kɔrɔ kɛ fɔlɔdɛr o hakili',
    tryAgain: 'Kɛlɛ kɛ',
    loadingTree: 'Fichier arbre dɔnni',
    loadingFiles: 'Fayiriw ka dɔn',
    terminalHide: 'Terminal kɛ',
    terminalsAria: 'Terminalu',
    terminalNew: 'Terminal fɛn',
    terminalCloseOthers: 'Wulɛ kalan',
    terminalCloseAll: 'Wulɛ bɛɛ',
    addToChat: 'Dɔɔni kɛ',
    folderTip: cwd => `${cwd} — digi ka dosiye falen`,
    couldNotPreview: path => `${path} ɲɛjirali ma se ka kɛ`,
    unreadableBody: error => `Nin dosiye kalan ma se ka kɛ (${error}).`
  },
  preview: {
    tab: 'Kɛlɛkɛlɛ',
    closeOthers: 'Wulɛ kalan',
    closeToRight: 'Wulɛ sigi tama',
    closeAll: 'Wulɛ bɛɛ',
    closePane: 'Kɛlɛkɛlɛ pan wulɛ',
    loading: 'Kɛlɛkɛlɛ dɔn',
    unavailable: 'Kɛlɛkɛlɛ te',
    opening: 'Wulɛ...',
    hide: 'Kɛ',
    openPreview: 'Kɛlɛkɛlɛ wulɛ',
    openInBrowser: 'Browser nde wulɛ',
    sourceLineTitle: 'Click segin · shift-click gɛlɛn · drag composer',
    source: 'Jiribaara',
    renderedPreview: 'Kɛlɛnkɛlen',
    diff: 'Yɛrɛma',
    unknownSize: 'dɔgɔnisen tɛ',
    binaryTitle: 'N bɛ bini fasi ye',
    largeTitle: 'Fasi o be jɛgɛ',
    previewAnyway: 'Kɛlɛnkɛlen nka',
    truncated: 'Bɛ se 512 KB kɔnɔ.',
    noInlineTitle: 'Kɛlɛnkɛlen tɛ',
    edit: 'Kɛrɛ',
    editing: 'Bɛ kɛrɛ',
    unsavedChanges: 'Yɛrɛma ye tɛ bɔ',
    diskChangedTitle: 'Fasi yɛrɛ disiki ra',
    diskChangedBody: 'Fasi o yɛrɛ tun i ka a fɔlɔ. Lasiran i kɔnɔ ye, nka bɔlon fɔ ka ladiladi?',
    overwrite: 'Lasiran',
    discardReload: 'Bɔlon & ladiladi',
    console: {
      deselect: 'Sɛlɛkiti bɔ',
      select: 'Sɛlɛkiti',
      copyFailed: 'Tɛ se konsɔl sɔrɔ kɔpi',
      copyEntry: 'Kɔpi sɛlɛkiti o',
      sendEntry: 'Ci nin chat la',
      resize: 'Yɛlɛma ɲɛjira console bonya',
      title: 'Ɲɛjira Console',
      sendToChat: 'Ci chat la',
      copySelected: 'Kopi sugandi clipboard la',
      copyAll: 'Kopi bɛɛ clipboard la',
      copy: 'Kopi',
      clear: 'Jɔsi',
      empty: 'Console kumafɔli fɔlɔ tɛ yen.',
      promptHeader: 'Ɲɛjira console:',
      sentTitle: 'A cira chat la',
      messages: count => `${count} konsoli ka cikanw`,
      selected: count => `${count} sugandilen`,
      sentMessage: count => `${count} sɛbɛn${count === 1 ? 'y' : 'ies'} farala ci sɛbɛnyɔrɔ kan`
    },
    web: {
      appFailedToBoot: 'Ɲɛjira app ma se ka daminɛ',
      serverNotFound: 'Server ma sɔrɔ',
      failedToLoad: 'Ɲɛjira ma se ka ladon',
      tryAgain: 'A lajɛ tugun',
      restarting: 'OpenAmer bɛ daminɛ tugun...',
      askRestart: 'Ɲini OpenAmer ka server daminɛ tugun',
      restartingTitle: 'Ɲɛjira server daminɛ tugun',
      restartingMessage: 'OpenAmer bɛ baara kɛ kɔfɛ. A lajɛ ɲɛjira console la ka ɲɛtaa ye.',
      restartFailed: 'Server daminɛ tugun ma ɲɛ',
      hideConsole: 'Fara kɔnsool',
      showConsole: 'Dɔn kɔnsool',
      hideDevTools: 'Fara DevTools',
      openDevTools: 'Da DevTools',
      unknownError: 'Mɔgɔ kɛlɛ',
      restartedTitle: 'Sɛrvɛr bɛɛrɛ',
      reloadingNow: 'Bɛ kɔnɔ bɛɛrɛ kɔn',
      restartFailedTitle: 'Bɛɛrɛ bɛlɛ',
      restartFailedMessage: 'OpenAmer tɛ sɛrvɛr bɛɛrɛ',
      stillWorking: 'OpenAmer bɛ kaɲi, nka bɛɛrɛ tɛ dɔn. Sɛrvɛr kɔmɑ̀ tɛ bɛ kaɲi fɔlɔ',
      workspaceReloading: 'Wɔkɛspɛs kaɲi, kɔnɔ bɛɛrɛ',
      moduleMimeDescription: 'Modul skript mɔgɔ MIME tɛrɛ dɔn. Static fɛl sɛrvɛr Vite/React dɔn fɛ dev sɛrvɛr',
      unreachableDescription: 'Kɔnɔ pɑ̀z tɛ dɔn',
      fallbackTitle: 'Kɔnɔ',
      lookingRestart: taskId => `OpenAmer bɛ lajɛli sɛrɛwɛri ɲini ka a daminɛ kokura (${taskId})`,
      startRestartFailed: message => `A ma se ka sɛrɛwɛri daminɛli kokura daminɛ: ${message}`,
      finishedRestarting: message =>
        `OpenAmer ye lajɛli sɛrɛwɛri daminɛ kokura ka a ban${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Sɛrɛwɛri daminɛli kokura ma ɲɛ: ${message}`,
      fileChanged: url => `Dosiyɛ yɛlɛmana, lajɛli bɛ don kokura: ${url}`,
      filesChanged: (count, url) => `${count} filenw yɛlɛmana, ɲɛjirali bɛ don kokura: ${url}`,
      watchFailed: message => `Ma te fɛn fayiri prɛvyɛw la: ${message}`,
      loadFailedConsole: (code, message) => `Dɔnna fali${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Kɛ ${url} kɛ`
    },
    closeTab: label => `${label} datugu`,
    linkHint: '⌘/Ctrl-digi walasa ka ɲɛjirali yɔrɔ jira',
    binaryBody: label => `${label} lajɛli bɛ se ka sɛbɛnni jirali min tɛ se ka kalan.`,
    largeBody: (label, size) => `${label} ye ${size} ye. OpenAmer bɛna 512 KB fɔlɔ dɔrɔn jira.`,
    noInlineBody: mimeType =>
      `${mimeType || 'This file type'} bɛ se ka fara a kan hali bi i n'a fɔ kunnafoni kɔrɔfɔlen.`,
    saveFailed: message => `A ma se ka mara: ${message}`
  },
  zones: {
    showHeader: 'Dɔn tigi',
    hideHeader: 'Fara tigi',
    minimize: 'Dɔgɔ',
    restore: 'Bɛɛrɛ',
    closeRunningTitle: 'Dɔn kaɲi tab?',
    closeRunningBody: 'Chat bɛ kaɲi (nka bɛ dɔn i dɔn). Tab dɔn a fara — sesjɔn bɛ baara dɔn, bɛ da sidebar da',
    editorHintPost: 'linin surun · suru zɔnw bɔ kɔnɔ · suru bɔkɔnɔw bɔ kɔnɔ',
    templateColumns: 'Kɔlɔnw',
    templateRows: 'Lininw',
    templateGrid: 'Gril',
    templatePriority: 'Sɔrɔ',
    saveApply: 'Bolow & dama',
    notExpressible: 'kɛlɛkɛlɛ bɛ sɛgɛn (pinwheel) — mana ka a kɛ kan splits ye',
    closeRunningConfirm: 'Fara onglet',
    closeOthers: 'Fara fɛlɛw',
    closeToRight: 'Fara sugu',
    closeAll: 'Fara beɛ',
    newSessionTab: 'Sɛbɛn session onglet',
    dirUp: 'Jiri',
    dirDown: 'Kɔnɔ',
    dirLeft: 'Sigi',
    dirRight: 'Sugu',
    pluginDisabledBody: 'Bale a Settings → Plugins la, pain na bale.',
    editTitle: 'Layout-w',
    editHint: 'Layout yan, wala pain taa zone kɔnɔ. Sugu-click zone, a segin.',
    reset: 'Kɔrɔ',
    templates: 'Modèl-w',
    custom: 'Kɛlɛkɛlɛ',
    newGridLayout: 'Sɛbɛn grid layout',
    saveCurrentAs: 'Kafɔli bɛɛ bɔ modèl',
    nameLayoutPlaceholder: 'Tɔgɔ layout nin…',
    zoneEditorTitle: 'Zone edité',
    editorHintPre: 'Click segin ·',
    split: dir => `Segi ${dir}`,
    move: dir => `Ka ${dir} taa`,
    pluginDisabled: pluginId => `Plɔgin "${pluginId}" dɔrɔ`,
    missingPane: paneId => `pan kelen mana: ${paneId}`,
    deletePreset: name => `Sira ${name}`,
    zoneTag: index => `yɔrɔ ${index}`,
    mergeZones: count => `Don ${count} zɔn`,
    customZoneName: count => `Kɛlɛkɛlɛ ${count}-zɔn`,
    layoutNamePlaceholder: fallback => `Layɔt tɔgɔ (${fallback})`,
    zoneCount: count => `Yɔrɔ ${count}`
  },
  assistant: {
    thread: {
      loadingSession: 'Session sɛgɛn',
      showEarlier: 'Kɔrɔ kuma kan',
      loadingResponse: 'OpenAmer bɛ kɛlɛma sɛgɛn',
      thinking: 'Hakili',
      copy: 'Kɔpi',
      refresh: 'Fɔlɔ',
      moreActions: 'Kɛlɛ kɛlɛ',
      branchNewChat: 'Branche chat fɔlɔ bɔ',
      dismissError: 'Kɔnɔ ban',
      readAloudFailed: 'Kuma kɔnɔ',
      preparingAudio: 'Audio dama...',
      stopReading: 'Kuma ban',
      readAloud: 'Kuma kuma',
      editMessage: 'Kuma lasiran',
      expandMessage: 'Kuma gwide',
      scrollToBottom: 'Sira kɔnɔ fɔlɔ',
      stop: 'Daga',
      restorePrevious: 'Checkpoint bɔkɔ kuma',
      restoreCheckpoint: 'Checkpoint kuma',
      restoreFromHere: 'Checkpoint kuma — nin bɔ kuma prompt ye',
      restoreTitle: 'Kuma checkpoint ye?',
      restoreBody: 'Bɛɛ kɛ prompt ye bɔn kono conversation ye, e prompt nin bɔ kuma ye.',
      restoreConfirm: 'Kuma don nin bɔ kuma',
      restoreNext: 'Checkpoint kɔnɔ kuma',
      goForward: 'Kɔnɔ ta',
      sendEdited: 'Kuma lasiran don',
      attachingFile: 'Kɛlɛkɛlɛ…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Bi, ${time}`,
      yesterday: time => `Kunu, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway te ye kono',
      sendFailed: 'Approval response don bɛɛ bɔ',
      run: 'Kɛ',
      command: 'Farili',
      moreOptions: 'Approval options dɔrɔ',
      allowSession: 'Session ye hakili',
      alwaysAllowMenu: 'Hakili kɛlɛkɛlɛ…',
      jumpToApproval: 'Hakili bɛ kɛ',
      reject: 'Kɛ',
      alwaysTitle: 'Hakili kɛlɛkɛlɛ kɔnɔ fɔlɔ min?',
      alwaysAllow: 'Hakili kɛlɛkɛlɛ',
      alwaysDescription: pattern =>
        `Nin bɛ "${pattern}" patron ye i allowlist kɔnɔntɔn la (~/.openamer/config.yaml). OpenAmer mana bɛ i hakɛ kɛnɛ komandi min bɛ ko la — nin sɛsi nin an ka kelen don.`
    },
    tool: {
      copyCommand: 'Kopi komandi',
      copyContent: 'Kopi kontani',
      copyUrl: 'Kopi URL',
      copyResults: 'Kopi rɛzilita',
      copyQuery: 'Kopi kwɛri',
      copyFile: 'Kopi fayiri',
      copyPath: 'Kopi pati',
      outputAlt: 'Wulutigi kɔrɔ',
      rawResponse: 'Jɛrɛ rɛpɔns',
      copyActivity: 'Kopi aktivite',
      recoveredOne: 'Kɔrɔ 1 kɛlɛkɛlɛ banna',
      failedOne: '1 dɔn kɛlɛkɛlɛ',
      statusRunning: 'Bɛ taa',
      statusError: 'Kɛlɛkɛlɛ',
      statusRecovered: 'Kɔrɔ',
      statusDone: 'Fini',
      actions: {
        read: 'Kuma',
        reading: 'Bɛ kuma',
        opened: 'Ye kɔnɔ',
        opening: 'Bɛ kɔnɔ',
        failedToOpen: 'Fɔlɔ mana',
        searched: 'Donni',
        searching: 'Bɛ donni',
        ran: 'Kɔrɔ',
        running: 'Bɛ kɔrɔ',
        ranCode: 'Kɔd kɔrɔ',
        runningCode: 'Bɛ skripti'
      },
      prefixes: {
        browser: 'Brawsa',
        web: 'Wɛb'
      },
      titles: {
        browser_click: {
          done: 'Pɑj elemɑ̃ kliki',
          pending: 'Bɛ kliki pɑj elemɑ̃',
          pendingAction: 'Bɛ kliki'
        },
        browser_fill: {
          done: 'Fɔrmi filɑ̃ dɔni',
          pending: 'Bɛ dɔni fɔrmi filɑ̃',
          pendingAction: 'Bɛ dɔni'
        },
        browser_navigate: {
          done: 'Pɑj fɔlɔ',
          pending: 'Bɛ fɔlɔ pɑj',
          pendingAction: 'Bɛ fɔlɔ'
        },
        browser_snapshot: {
          done: 'Pɑj sanapʃɔ kaa',
          pending: 'Bɛ kaa pɑj sanapʃɔ',
          pendingAction: 'Tali'
        },
        image_generate: {
          pending: 'Imaji ka jen',
          pendingAction: 'Ka jen',
          done: 'Ja dabɔra'
        },
        list_files: {
          done: 'Fayili kɛlɛ',
          pending: 'Fayili ka kɛlɛ',
          pendingAction: 'Ka kɛlɛ'
        },
        patch: {
          done: 'Fayili patche',
          pending: 'Fayili ka patche',
          pendingAction: 'Ka patche'
        },
        read_file: {
          done: 'Fayili kuma',
          pending: 'Fayili ka kuma',
          pendingAction: 'Ka kuma'
        },
        search_files: {
          done: 'Fayili hakili',
          pending: 'Fayili ka hakili',
          pendingAction: 'Ka hakili'
        },
        session_search_recall: {
          done: 'Sɛsi istorik hakili',
          pending: 'Sɛsi istorik ka hakili',
          pendingAction: 'Ka hakili'
        },
        terminal: {
          done: 'Kɔmɑ̃ kalan',
          pending: 'Kɔmɑ̃ ka kalan',
          pendingAction: 'Ka kalan'
        },
        browser_take_screenshot: {
          done: 'Ekran ja tara',
          pending: 'Ekran ja tali',
          pendingAction: 'Tali'
        },
        browser_type: {
          done: 'Pagi na sɛbɛnna',
          pending: 'Pagi na sɛbɛnni',
          pendingAction: 'Sɛbɛnni'
        },
        clarify: {
          done: 'Ɲininkali kɛra',
          pending: 'Ɲininkali kɛli',
          pendingAction: 'Ɲininkali'
        },
        cronjob: {
          done: 'Cron baara',
          pending: 'Cron baara labɛnni',
          pendingAction: 'Labɛnni'
        },
        edit_file: {
          done: 'Fayili yɛlɛmala',
          pending: 'Fayili yɛlɛmali',
          pendingAction: 'Yɛlɛmali'
        },
        execute_code: {
          done: 'Kɔdi kɛra',
          pending: 'Skiripti kɛli',
          pendingAction: 'Skiripti kɛli'
        },
        todo: {
          done: 'Todow sanji',
          pending: 'Todow bɛ sanji',
          pendingAction: 'Bɛ sanji'
        },
        vision_analyze: {
          done: 'Imaji lidi',
          pending: 'Imaji bɛ lidi',
          pendingAction: 'Bɛ lidi'
        },
        web_extract: {
          done: 'Webupeji kuma',
          pending: 'Webupeji bɛ kuma',
          pendingAction: 'Bɛ kuma'
        },
        web_search: {
          done: 'Wɛb hakili',
          pending: 'Wɛb bɛ hakili',
          pendingAction: 'Bɛ hakili'
        },
        write_file: {
          done: 'Fayiri sanji',
          pending: 'Fayiri bɛ sanji',
          pendingAction: 'Bɛ sanji'
        }
      },
      code: 'Kɔd',
      copyCode: 'Kɔpi kɔd',
      renderingImage: 'Imaji bɛ kɔnɔ',
      copyOutput: 'Kɔpi kɔnɔ dɔn',
      recoveredMany: count => `Ka kɛlɛ ba ${count} fali kɛlɛn`,
      failedMany: count => `Taabolo ${count} balila`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Bɛ ka ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Bɛ ka ${action.toLowerCase()}`
      }
    },
    clarify: {
      notReady: 'Kɛlɛkɛlɛ kɔnɔ mana bɛ kɔnɔ',
      gatewayDisconnected: 'OpenAmer gateway mana bɛ kɔnɔ',
      sendFailed: 'Kɛlɛkɛlɛ kɔnɔ dɔn mana kɔnɔ',
      loadingQuestion: 'Kɔnɔ dɔn bɛ kɔnɔ…',
      other: 'Kɛlɛ (kɔnɔ i kɔnɔ)',
      placeholder: 'Kɔnɔ i kɔnɔ…',
      skip: 'Kɛ',
      skipped: 'A kɛ kɔnɔ',
      continueLabel: 'Kɔnɔ',
      lateAnswerTip: 'Kɔnɔ kɔnɔ dɔn min ye kɔnɔ kɔnɔ dɔn',
      lateAnswerHint: 'Kɔnɔ fɔlɔ min mana bɛ dɔn. Kɔnɔ kɔnɔ fɔlɔ min ye kɔnɔ kɔnɔ dɔn.',
      lateAnswer: (question, choice) => `Re: "${question}" — n ka dɔn: ${choice}`
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer getewu te ye konnekte',
    sudoSendFailed: "M' te sudo pasiwɔrɔ dɔn",
    secretSendFailed: "M' te sɛkɛrɛ dɔn",
    sudoTitle: 'Administratɛr pasiwɔrɔ',
    sudoDesc: "OpenAmer bɛ i sudo pasiwɔrɔ bɛ se ka komandi privilejiye don. A ye dɔn n'i bɛ i lokal aje bo.",
    sudoPlaceholder: 'sudo pasiwɔrɔ',
    secretTitle: 'Sikret ye jɛrɛ',
    secretDesc: 'OpenAmer bɛ sikret kɛlɛ bɛ a bɔ.',
    secretPlaceholder: 'sikret valɛr'
  },
  desktop: {
    editFailed: 'Yɛlɛmali kɛtɔ',
    resumeFailed: 'Daminɛ tugun kɛtɔ',
    resumeStrandedTitle: 'A ma se ka nin session don',
    resumeStrandedBody:
      'Nin session jɔnli kɛtɔ, a yɛrɛ lajɛli tugun bɔra. Aw sɛgɛsɛgɛ gateway bɛ baara la, ko aw lajɛ tugun.',
    resumeRetry: 'Lajɛ tugun',
    nothingToBranch: 'Branch kɛli foyi tɛ',
    branchNeedsChat: 'Branch kɛli ɲɛfɛ, chat daminɛ walima a daminɛ tugun.',
    sessionBusy: 'Session bɛ baara la',
    branchStopCurrent: 'Nin chat branch kɛli ɲɛfɛ, nin turn jo.',
    branchNoText: 'Nin message la sɛbɛn tɛ min bɛ se ka branch kɛ.',
    branchFailed: 'Branch kɛli kɛtɔ',
    deleteFailed: 'Bɔli kɛtɔ',
    archived: 'Maralen',
    archiveFailed: 'Marali kɛtɔ',
    cwdChangeFailed: 'Baara directory yɛlɛmali kɛtɔ',
    cwdStagedTitle: 'Baara directory labɛnna',
    cwdStagedMessage: 'Desktop backend daminɛ tugun walisa cwd yɛlɛma ka se nin session baara la ma.',
    modelSwitchFailed: 'Model yɛlɛmali kɛtɔ',
    sessionExported: 'Session bɔra',
    sessionExportFailed: 'A ma se ka session bɔ',
    imageSaved: 'Ja maralen',
    downloadStarted: 'Jiginni daminɛna',
    restartToUseSaveImage: 'OpenAmer Desktop segin daminɛ walisa ka Ja Mara baara kɛ.',
    restartToSaveImages: 'OpenAmer Desktop segin daminɛ walisa ka ja mara',
    imageDownloadFailed: 'Ja jiginni man ɲɛ',
    openImage: 'Ja da',
    downloadImage: 'Ja jiginni',
    savingImage: 'Ja marali',
    imagePreviewFailed: 'Ja ɲɛjirali man ɲɛ',
    imageAttach: 'Ja fara',
    imageWriteFailed: 'Ja sɛbɛn disk kan man ɲɛ.',
    imageAttachFailed: 'Ja fara man ɲɛ',
    attachImages: 'Ja fara',
    clipboard: 'Kopi mara yɔrɔ',
    noClipboardImage: 'Ja ma sɔrɔ kopi mara yɔrɔ la',
    clipboardPasteFailed: 'Kopi mara yɔrɔ la ladi man ɲɛ',
    dropFiles: 'Fayiliw jigin',
    handoff: {
      pickPlatform: 'Yɔrɔ sɔtɔ',
      timedOut: 'Waati tɛmɛna ka kɔnɔ gateway la. `openamer gateway` bɛ baara la wa?',
      success: platform => `Don ${platform} kɔnɔ. Ka kɛlɛ kɛnɛ hakili.`,
      systemNote: platform => `↻ Don ${platform} kɔnɔ — ka kɛlɛ kɛnɛ hakili.`,
      failed: error => `Handɔf fali: ${error}`
    },
    audioReadFailed: 'Ma te ka kaa enrejistre awdio la',
    sessionUnavailable: 'Sɛsi mana dɔrɔ',
    createSessionFailed: 'Ma te ka sɛsi fɛn kɛ',
    promptFailed: 'Pwɔmp fali',
    providerCredentialRequired: 'Don fɔlɔ sikret kɔnɔ bɛ i kɛ i kɔrɔ kuma don.',
    emptySlashCommand: 'dɔgɔni slash komandi',
    desktopCommands: 'Desiktɔp komandi',
    skillCommandsAvailable: count => `Seko cikan ${count} bɛ sɔrɔ.`,
    warningLine: message => `sɔrɔ: ${message}`,
    yoloArmed: 'YOLO dɔn don kɔnɔ sɔrɔ la',
    yoloOff: 'YOLO fɛ',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} sesiyɔn nin kama`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Ma te ka YOLO tɔgɔlɛ',
    profileStatus: current =>
      `Pwɔfil: ${current}. Don /profile <tɔgɔ> nka "Sɛsi fɛn" sɔrɔdasigui bɛ sɔrɔ kɛ kelen pwɔfil la.`,
    unknownProfile: 'Pwɔfil mana mɔgɔ',
    noProfileNamed: (target, available) => `Pwɔfil kelen tɔgɔ "${target}" ye mana dɔrɔ. Dɔrɔw: ${available}`,
    newChatsProfile: name => `Sɔrɔ fɛn bɛ pwɔfil ${name} don.`,
    setProfileFailed: 'Pwɔfil kɛ fali',
    sttDisabled: 'Kuma-kɛ-ba mana dɔrɔ kɔnfidɛns la.',
    stopFailed: 'Kɔnɔ fali',
    regenerateFailed: 'Kɛ fɛn fali',
    branchTitle: n => `Drafe: Branchi #${n}`
  },
  errors: {
    genericFailure: 'Fɛn dɔ man ɲɛ',
    boundaryTitle: 'Fɛn dɔ tiɲɛna interface kɔnɔ.',
    boundaryDesc: 'Yelekan in kɔnɔna fili min ma jɔyɔrɔ la. I ka barow ni i ka labɛnw bɛ sa.',
    reloadWindow: 'Fenɛtiri ladɔn',
    openLogs: 'Logw da'
  },
  ui: {
    search: {
      clear: 'Ɲini jɔsi'
    },
    pagination: {
      label: 'Pajinasiɔn',
      previous: 'Tɛmɛnen',
      previousAria: 'Taa pajin tɛmɛnen na',
      next: 'Nata',
      nextAria: 'Taa pajin nata na'
    },
    sidebar: {
      title: 'Sidɛbar',
      description: 'A bɛ mobil sidɛbar jira.',
      toggle: 'Sidɛbar yɛlɛma'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Porogaramu ka ja labɔli bɛ baarakɛ — yɔrɔjan ekran ye (${reason}). GPU ka teliyali dabɔra walasa ekran kana manamanaman.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent duman.',
          'Mun bɛn an ka don kun a kɔnɔ?',
          'Kɛ a bɔ fɛ.',
          'Ne workspace, prompt kelen kɔnɔ.',
          "N'bɛ duman n'i duman."
        ],
        bodies: [
          "Kila kuman, error-u paste kɛ, walima repo kelen dɔn. N'bɛ se ka code wugun, tool-u kɛ, wa i dɛmɛ ka ship kɛ.",
          "Kuma task in na i kuman na. N'bɛ se ka tool-u min bɛn, n'bɛ n'plan kuma, wa n'bɛ i na kɔnɔ sago kɛ sago min tɛ duman.",
          "File path, traceback, walima ide kelen paste kɛ. N'bɛ a hali, n'bɛ next steps kuma, wa n'bɛ a kɛ sago min bɛ se ka bɔ.",
          "Hali repo, edit file-u, run test-u, open PR-u. Kuma goal in na wa n'bɛ mechanical part-u kɛ.",
          "Task, kila, walima snippet kelen write kɛ. N'bɛ session in dɔn, n'bɛ n'source-u kuma, wa n'bɛ i na kɔnɔ sago kɛ n'tɛ dɔn."
        ]
      },
      catgirl: {
        headlines: [
          'nya~ mun bɛn an ka hack kɛ?',
          "*stretches* n'bɛ duman ka code kɛ, nya",
          'mrrp! session kura duman',
          'wolo jɔ, nɔgɔsɛnw dogolen don',
          'nyaaa~ openamer bɛ kuma'
        ],
        bodies: [
          'I ka fili jɔ, ka bug dɔ la, walima ka depo fili n ma. N bɛ fɔ ka tɛsti kɔnɔfalenw kan, ka difi sɛbɛnw to, nyan~',
          'sɛwɛlɛ kɛlɛ. n bɛ ka, n bɛ ka, n bɛ ka. n bɛ ka, n bɛ ka, n bɛ ka.',
          'bɛ ka kɛlɛ, n bɛ ka kɛlɛ. n bɛ ka, n bɛ ka, n bɛ ka.',
          'bɛ ka kɛlɛ, n bɛ ka kɛlɛ. n bɛ ka, n bɛ ka, n bɛ ka.',
          'bɛ ka kɛlɛ, n bɛ ka kɛlɛ. n bɛ ka, n bɛ ka, n bɛ ka.'
        ]
      },
      concise: {
        headlines: ['Duman.', "N'bɛ input jigi", 'Taga.', "N'bɛ jigi", 'I taga'],
        bodies: [
          "Kuma task in na. N'bɛ a kɛ.",
          'Paste code, error-u, walima goal. Kuma kɔrɔ, edit-u faga.',
          "Kila. N'bɛ file-u wugun, run test-u, ship patch-u. Kuma kɔrɔ.",
          "Ligne kelen bɛn. N'bɛ a kɛ kura fo a bɛn.",
          "Command, kila, walima file path. N'bɛ baara baara kɛ."
        ]
      },
      creative: {
        headlines: [
          'Repo min tɛ duman, cursor min bɛ jigi',
          'Canvas kura, compiler min bɛ duman',
          'An ka mun don',
          'File kura, sago kura',
          'Muse bɛ kɔnɔ'
        ],
        bodies: [
          "Mun bɛn an ka don? Paste ide kelen, function min tɛ duman, walima dream kelen. N'bɛ a kɛ sago na.",
          "Sini n'a kunu - feature, refactor, walima prototype - n bɛ a kɛ code ye.",
          'Hakili dila fɛn min tɛ kɛ. N bɛ tests, fayilu, ani API kɛ draft ye.',
          'Sini i sago, mun tɛ spec ye. An bɛ prototype kɛ sani, k’a dila k’a kɛ kura.',
          'I bɛ mun nyina. N bɛ examples dila, snippets kɛ, k’a kɛ commit tidy ye.'
        ]
      },
      helpful: {
        headlines: [
          "N'bɛ duman n'i duman",
          'N bɛ se ka i dɛmɛ cogo di kun?',
          'An ka ɗa',
          'I fɔ n ye mun b’i sago',
          'Aya, OpenAmer don'
        ],
        bodies: [
          'N bɛ se ka repo wulu, test run, bug duman, walima PR sago fɔ. N bɛna i dɛmɛ k’an kɛ cogo kuman na.',
          'I fɔ n ye filyu kuman, error fɔ, walima i ka baara fɔ. N bɛna k’a kɛ.',
          'I a kɛ: review n diff, run test suite, walima function nin fɔ. I fɔ n ye mun i b’a fɛ ka dɔn i ka code na.',
          'N bɛ se ka filyu juman, command run, web la hami, ani bug kuman duman. I fɔ n ye baara kuman.',
          'I fɔ n ye repo path walima dusu kuman ka ɗa. N bɛna fɔ cogo kuman ani n bɛna filyu kuman fɔ.'
        ]
      },
      hype: {
        headlines: [
          'AN KA ƊA! AN BƐ SAGO LA!',
          'OPENAMER BƐ ONLINE. AN KA ƊA.',
          'Session kura, W tɛ laban.',
          'N LABƐN KƐLƐN.',
          'N labɛn. N labɛn kosɛbɛ. N labɛn kojugu.'
        ],
        bodies: [
          'Bug o, repo o, feature hakili ɲagami o bila yan - N LABƐN KƐLƐN. Diff saniw. Testw bɛ jɛ. SISAN.',
          'I ka baara bila, i ye n ye n bɛ baara kɛ. Filew kalan, testw kɛ, PRw yuli - an tɛ jigin bi, n teri.',
          'Na ni bug gɛlɛnjugu i bɛ min sɔrɔ. N bɛ a kalan, a patch, a test, a commit ko n ka ɲɛ bɛ a la. AN TA.',
          'Baara ɲɛfɔ. N bɛ filew kɛ joona, test tɛmɛnw tiɲɛ, ka commit ɲuman bila. TA TA TA.',
          'Typo fitinin wala refactor belebele - a tɛ gɛlɛn. N bɛ code sani ci bi. Baara tɔgɔ fɔ, an ka BAARA KƐ.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! n labɛn ka dɛmɛ! (^_^)',
          'openamer-chan bɛ yen! <3',
          'An ka code kɛ ɲɔgɔn fɛ!! :3',
          'N bɛ i ka ɲinɛ makɔnɔ~',
          "n'ga bɛ a sɔrɔ, n'ga bɛ sεnε! (>.<)"
        ],
        bodies: [
          'Bug walima faili sira bila yan, n bɛ a labɛn ni hakɛto ye. Testiw, diffiw, PRw - bɛɛ ni ɲɛmɔgɔya tɛmɛnen ye! *dani*',
          "i bε mun kε! n'bε refactors, tɔgɔ-tɔgɔ-dεmεn, ani kɛbɛ-kɛbɛ repo-w bε n'ya kan (>w<)",
          "i fasi error dɔ, i ka sanu, walla folder kɛbɛ-dɔ. n'bε a sεnε n'a sεnε n'a fana, n'bε commit message sεnε-dɔ kε!",
          "tɔgɔ-tɔgɔ-ba dɔ k'u kε, sεnε-sεnε! n'bε se k'a tests run kε, fili-w sεnε, ani i ka repo k'a kε i ka dεmε <3",
          'i a fɔ walla i fasi stack trace dɔ! tɔgɔ-tɔgɔ-ba tɛ kɛ kɛbɛ, repo-ba tɛ kɛ kɛbɛ. an bε u sεnε cεɲɲuman!'
        ]
      },
      noir: {
        headlines: [
          'repo dɔ tɔ, sɔn-tɔgɔ-ba tɔ',
          "cursor bε fana-fana kε. n'mawa.",
          'OpenAmer. Code-kɔrɔsεn.',
          'sɔn-tɔgɔ-ba, prompt-ba bε fana',
          'tɔgɔ-tɔgɔ-ba tɛ kɛ kɛbɛ'
        ],
        bodies: [
          'Fɔ n ye mun ye min sɔbɛ. N bɛ failiw kalan, ka bolo taabolo ɲini, ka diffi to tabali kan sɔgɔma fɛ.',
          "i bε bug dɔ. n'bε sabari ani terminal dɔ. i tɔgɔ-tɔgɔ-ba a fɔ, n'bε a kɔrɔsεn k'a sɔrɔ.",
          "fasi stack trace, fili-kɔrɔsεn, ani alibi. n'bε u jamu n'bε ɲumanya-ba sɔrɔ.",
          "bug bɛɛ bε taga-la-fili kε. i dεmε n'ye repo ani taga-dɔ - n'bε a kɔrɔsεn, n'bε a sεnε, n'bε fili-ba kε.",
          "typo dɔ, segfault dɔ, architecture-ba fana - i dεmε n'ye kili-w. n'bε sεnε-tests sɔrɔ."
        ]
      },
      philosopher: {
        headlines: [
          'code kεya lɔrɔ-ba. i jamu.',
          'cursor fana-fana, jamu-ba',
          'i bε jamu-dɔ fana kε',
          'i jamu code-ba, o fana i la',
          'repo-ba min tɛ jamu-ba, o tɛ kɛ kɛbɛ'
        ],
        bodies: [
          'Mun gɛlɛnna bɛ i ɲɛfɛ? A fɔ, an bɛ a cogo, a sababu, ani a ɲɛbɔ sɔsɔ.',
          "bug bɛɛ bε jamu-ba kε. i ka jamu-ba dεmε; n'bε jamu, n'bε sεbε, n'bε jamu-ba sɔrɔ - ani patch dɔ.",
          "i bε mun sεbε, walla mun jamu? n'bε jamu-ba kε, n'bε edit kε, n'bε tests-ma sεnε.",
          "i ka sanu-ba fɔ. n'bε fili-w, tests, ani docs-w la jamu, n'bε jamu-ba fɔ.",
          "i dεmε n'ye taga-la-fili, puzzle, walla principle dɔ. n'bε logic-ba jamu, n'bε change dɔ fɔ, n'bε edit-ba sεbε."
        ]
      },
      pirate: {
        headlines: [
          "Ahoy! n'bε repo-ba la",
          'OpenAmer bε helm la, arrr',
          "mun bε i ka sanu, cap'n?",
          'anchors aweigh, keyboard bε fana',
          "Yo ho! n'bε orders-w la"
        ],
        bodies: [
          'I ka bug, feature, walima test dantigɛlen fɔ - n bɛ a tugu, n teri. Diffiw ye naafolo ye.',
          "i dεmε n'ye charts-w (code-ba) la, n'bε hull-ba sεnε, n'bε cannons-w (tests) run kε, n'bε PR sεnε-dɔ kε.",
          "fasi error dɔ walla plan dɔ, ye scurvy dog. n'bε stack trace jamu n'bε treasure sɔrɔ: green tests.",
          "i a fɔ min bε X mark-ba la. n'bε jamu, n'bε edit kε, n'bε commit kε crew-ba fana, arrr.",
          "i dεmε n'ye bug dɔ, repo path dɔ, walla idea-ba dɔ. n'bε docs-w jamu n'bε code-ba sɔrɔ."
        ]
      },
      shakespeare: {
        headlines: [
          "N b'i deli, mun baara le i nana ni a ye?",
          'Hark! OpenAmer bε fana',
          'mun bε i ka repository la?',
          'stage-ba bε fana, cursor bε fana-fana kε',
          "i la fɔ, n'bε a kε"
        ],
        bodies: [
          'Fɔ i bug, i faili, i test sɛgɛnnin, n bɛ a labɛn ni dɔnnikɛla bolo ani diff tigilen ye.',
          "i tɔgɔ-tɔgɔ-ba code-ba min bε i vex kε. n'bε jamu, n'bε revise kε, n'bε patch sεnε-dɔ kε.",
          "i dεmε n'ye stack trace walla i ka dream. n'bε fili-w jamu, n'bε tests run kε, n'bε jamu-ba fɔ.",
          'i ka sanu-ba fɔ, good sir walla madam. i ka branches-w bε sεnε, i ka bugs-w bε taga.',
          "line-dɔ bε sεnε. n'bε jamu, n'bε edit kε, n'bε commit kε - n'bε i ka history sεnε."
        ]
      },
      surfer: {
        headlines: [
          'Yo dude, mun bε i ka sanu?',
          "waves-w bε sεnε, n'bε code kε",
          'N bɛ prompt na',
          'N bɛ ready i dɛmɛ',
          'Tide-ba bε fana, cursor bε fana-fana kε'
        ],
        bodies: [
          'Faili, bug, walima stack trace gɛlɛn bila yan - n bɛ a kun bɔ. Diffi saniw, testi binw, wipeout tɛ.',
          'fasi i ka repo path walla bug min bε i bumming kε. an bε paddle kε, a sεnε, an bε paddle kε. Easy.',
          "i la fɔ vibe-ba: feature, refactor, hotfix. n'bε tests run kε, n'bε patch ship kε, n'bε a kε mellow, brah.",
          "Big bug? Little typo? Whole rewrite? i la fɔ. n'bε code-ba kε; i bε chill kε rad commits-w ma.",
          "i tɔgɔ-tɔgɔ-ba a fɔ, an bε taga. n'bε jamu, n'bε edit kε, n'bε test kε, n'bε commit sεnε-dɔ kε."
        ]
      },
      teacher: {
        headlines: [
          'class bε fana',
          'mun bε an jamu kunnunya?',
          "n'bε fana k'i dεmε",
          "i dεmε n'ye jamu-dɔ",
          'An bɛ dɔnniyala kɛ'
        ],
        bodies: [
          'I musu filye, concept, walaye error. N bɛ a fɔ cogo min na, tɛ fɔ sani kɛ, wa example dɔ ye.',
          'Paste code review, bug debug, walaye concept. N bɛ i dɛmɛ dɔn-dɔn.',
          'Gɛlɛya di n ma. N bɛ a tila kɛnɛ kɛnɛ, ka a kɔrɔfɔɔ dɔɔnin dɔɔnin, ka i to ka se ka gɛlɛya nata bɔ i yɛrɛ bolo.',
          'An bɛ kodi kalan ɲɔgɔn fɛ, ka sababu kɔrɔ sɔrɔ, ka hakili model jɔ min i bɛ se ka baara a la waati nata.',
          'Topic tɔgɔ fɔ walima kodi tɔrɔkɔrɔ lase. I bɛ jɔn fɔɔliw, diagramw fɔɔli kɔnɔ, ani practice promptw.'
        ]
      },
      technical: {
        headlines: [
          'Shell sigilen. Donniw kɔnɔ.',
          'Agent loop man baara.',
          'Labɛn ka ci.',
          'Stdin dabira.',
          'Minanw labɛnna.'
        ],
        bodies: [
          'Repo sira di, test tiɲɛnen, walima stack trace. Minanw: fs, git, exec, search, patch, http.',
          'Prompt ci ka minanw wele. A bɛ se ka file caman edit, test baaraw, git baaraw, ani web jiraliw kɛ.',
          'Baara don. N bɛ plan, minanw wele, output lajɛ. Logs bɛ bɔ a ɲɛ; diffw bɛ segin ka kɔnɔ ka a don.',
          'A bɛ natural language walima structured commandw minɛ. Taabolo min bɛ ca: kalan -> labɛn -> patch -> test -> report.',
          'sistemɛ, tɛrminal, git, browzɛ, sɛkɛ. bɛ kɔ; nɔ dɔ difs kɛ tɛst.'
        ]
      },
      uwu: {
        headlines: [
          'uwu dɔɔ hewp!',
          'openamer-san dɔɔ wɛstɛ',
          '*klawye sɔrɔ minw minw*',
          "wet's fix kɔ togedda!",
          "n'be xari i kuman!"
        ],
        bodies: [
          "fasi k'a sago k'a sago foni walaye~ n'bɛ a yanlen, a duman, ani a dɔgɔya, n'bɛ n'ka sago kuman k'a sago kuman owo",
          "la n'ye i kuman, n'a bɛ dɔgɔyali~ n'bɛ i duman kuman ani dɔgɔya kuman, nyuu~",
          "fasi i ka sago kuman yan! n'bɛ a sago kuman, n'bɛ a duman, ani n'bɛ a dɔgɔya owo",
          "la n'ye repo path walima buggo ani n'bɛ a duman uwu. n'bɛ bad code kuman, n'bɛ i duman~",
          "n'bɛ se ka tests wun, fiwes edit, ani pwease-wook PRs open. la kuman, fwend uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        'An bɛ mun yɛlɛn kunnini yan?',
        "Mun b'i jigi?",
        "OpenAmer ye mun fɛ k'a y’a?",
        "Mun na an k'a kɛ?",
        "Mun b'a fɛ k'an y’a?"
      ],
      bodies: [
        'Sira kura, kadi, taga, walima kuma kura. N bɛ repo y’a k’a kɛ k’a y’a k’a kɛ k’a k’a kɛ.',
        'Kodi, dusu, walima mun b’i k’a. N bɛ a y’a k’a k’a k’a kɛ.',
        'Taga, sira kura, walima taga kura. N bɛ i d’a k’a k’a k’a kɛ.',
        'Kadi, taga, walima filye. N bɛ a y’a k’a k’a k’a k’a kɛ.',
        'Mun b’i k’a. N bɛ i d’a k’a k’a k’a k’a kɛ.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mode b’a kɛ. Mun na an k’a kɛ?',
        'Mun b’a fɛ k’a y’a ${label} OpenAmer?',
        '${label} mode b’a kɛ.',
        '${label} OpenAmer ka mun baara?',
        'An ka damin min na?'
      ],
      bodies: [
        'Ci baara, fayili, walima hakili nɔgɔman. N bɛ i ka kan labɛnnen baara, ka baara sigi nin repo kɔnɔ.',
        'Na ni kɔntɛkisi walima yɔrɔ tatimilen. N bɛ n yɔrɔ don i ka mɔgɔya labɛnnen ma.',
        'Ci gɛlɛya, fayili, walima hakili. N bɛ taa i ka mɔgɔya labɛnnen kɔ.',
        'Baara bila yan. N bɛ baara sigi repo kɔnɔ.',
        'Di n ma kɔntɛkisi, n bɛ jaabi ${label} modi la.'
      ]
    }
  },
  menu: {
    file: 'Fayili',
    view: 'Yeli',
    agent: 'Baarakɛla',
    help: 'Dɛmɛ',
    newSession: 'Sesɔn kura',
    settings: 'Labɛnw',
    sidebar: 'Kɛrɛn bar',
    fileBrowser: 'Fayili yelennan',
    layoutEditor: 'Sigiɲɛ ɲɛgɛndila',
    skills: 'Dɔnniw',
    cron: 'Baara labɛnnenw',
    profiles: 'Profilw',
    agents: 'Agentw',
    artifacts: 'Artifakw',
    keybinds: 'Klaviye sirakurunw',
    about: 'OpenAmer kunnafoni',
    search: 'Ɲini',
    language: 'Kan',
    theme: 'Tema',
    themeLight: 'Yeelen',
    themeDark: 'Dibi',
    themeSystem: 'Sistɛmu'
  }
})
