import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ha — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ha = defineLocale({
  fileMenu: {
    revealFileManager: 'Aika da cewa aka fi shekara',
    revealInSidebar: 'Rii da aka fi shekara',
    copyPath: 'Amma da shekara',
    copyRelativePath: 'Amma da shekara na aka fi shekara',
    rename: 'Aƙirga…',
    delete: 'Faro',
    renameTitle: 'Aƙirga',
    renameLabel: 'Shekarar yeni',
    deleteBody: 'Sun fi faro a cewa — ana iya yi ammomin da aka fi shekara',
    pathCopied: 'Shekara amma',
    revealFinder: 'Nuna a Finder',
    revealExplorer: 'Nuna a File Explorer',
    deleteTitle: name => `Goge ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop yana da ruwa',
    steps: {
      connectingGateway: 'Aikin ruwa na Desktop aka nufa',
      loadingSettings: 'Aikin ruwa na OpenAmer',
      loadingSessions: 'Aikin ruwa na shekarar zuwa',
      startingDesktopConnection: 'Aikin ruwa na Desktop aka nufa',
      startingOpenAmerDesktop: 'Aikin ruwa na OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmer abin ruwa ya fi ruwa',
      backgroundExitedDuringStartup: 'OpenAmer abin ruwa ya fi ruwa a cewa aka nufa',
      backendStopped: 'Backend ya fi ruwa',
      desktopBootFailed: 'Boot na Desktop ya fi ruwa',
      gatewayConnectionLost: 'Rashin haɗin kai zuwa gateway',
      gatewaySignInRequired: 'Wajibi ne na musayar gateway',
      ipcBridgeUnavailable: 'IPC bridge na nan ba a samu ba.'
    },
    failure: {
      signInIncompleteTitle: "Ƙasar lokacin da aka ragu'a ba",
      signInIncompleteMessage: 'Ƙaramin lokaci na fashinin ya kusa kamar yana fara da alama',
      signInFailed: 'Ƙasar lokaci yana rikice',
      signInToRemoteGateway: 'Ƙasar lokaci ga garamalin gare',
      identityProvider: 'Mafiya naIdentity',
      hideRecentLogs: 'Ɓoye tunanai na baya',
      showRecentLogs: 'Nuna tunanai na baya',
      signedInTitle: 'An shiga',
      signedInMessage: 'Da sake haɗa zuwa gidan waya na nesa…',
      title: 'OpenAmer bai iya fara ba',
      description:
        'Gateway na bakin nan bai fara ba. Gwada ɗaya daga cikin matakan da ke nuna. Abin nan ba ya share tattaunawa ko saitys.',
      remoteTitle: 'Wajibi ne na musayar gateway na nesa',
      remoteDescription:
        'Zama ta nesa ta daina. Ka musayar ka sake don sake haɗa. Abin nan ba ya share tattaunawa ko saitys.',
      retry: 'Sake gwada',
      repairInstall: "Gyara na'urar",
      useLocalGateway: 'Yi amfani da gateway na gida',
      gatewaySettings: 'Saitys na gateway',
      back: 'Baya',
      openLogs: 'Buɗe jerin',
      repairHint: "Gyara na'urar ta sake yin. Na iya ɗaukar wasu mintuna a sabon na'ura.",
      signOutAndSignIn: 'Fasa kai & shiga',
      remoteFailureHint:
        'Duba URL na gateway da shigar a ƙarƙashin Saitys na Gateway, ko karkatar da zuwa gateway na gida.',
      remoteSignInHint: signInLabel =>
        `Fita daga session din browser ta remote da aka adana, sannan bude ${signInLabel}. Yi amfani da local gateway don canzawa zuwa bundled backend maimakon haka.`,
      signInWithProvider: provider => `Shiga da ${provider}`
    },
    desktopBootFailedWithMessage: message => `Booting desktop guda ya gaza: ${message}`
  },
  common: {
    apply: 'Aika',
    back: 'Gaba',
    save: 'Rashin saɓiɓi',
    saving: 'Rashin saɓiɓi…',
    cancel: 'Ƙalamba',
    change: 'Ƙirgen',
    choose: 'ƙiraɗi',
    clear: 'ƙafin',
    close: 'ƙaraɗi',
    collapse: 'ƙiraɗi',
    confirm: 'ƙaraɗi',
    connect: 'ƙirgen',
    connecting: 'ƙirgen anibi',
    continue: 'Gaba',
    copied: 'ƙiraɗi',
    copy: 'ƙiraɗi',
    copyFailed: 'ƙiraɗi taƙiƙi',
    delete: 'ƙiraɗi',
    docs: 'ƙirgen daɓallarwa',
    done: 'ƙirgen',
    expand: 'Gaba',
    failed: 'Kara',
    formatJson: 'Tsariya JSON',
    free: 'Bare',
    notSet: 'Ba da saka',
    refresh: 'Fasharar',
    remove: 'Wuce',
    replace: 'Hakke',
    retry: 'Yawan raguwa',
    run: 'Cikata',
    send: 'Gabatar',
    set: 'Saka',
    skip: 'Tsarta',
    update: 'Kamata',
    on: 'Ana',
    off: 'Ba ana',
    error: 'Kuskure',
    loading: 'Ana kori…',
    tryHint: term => `Gwada “${term}”`
  },
  notifications: {
    region: 'notification',
    hide: 'Gaba',
    show: 'Bayani',
    clearAll: 'Rusa kowane',
    dismiss: 'Rusa notification',
    details: 'details',
    copyDetail: 'Amfara bayani',
    copyDetailFailed: 'Amfara bayani na notification yana rikice',
    backendOutOfDateTitle: 'Garamalin na ba aiki ba',
    backendOutOfDateMessage:
      'OpenAmer garamalin na yana sani a cewa yana da afatawaru a cikakken build na desktop. Yana da amfara tawo.',
    installMethodUnsupportedTitle: 'Ƙirgin install na yasa',
    updateOpenAmer: 'Amfara OpenAmer',
    updateReadyTitle: 'Amfara yana ruhusa',
    seeWhatsNew: 'Amfara bayani',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT yana da amfara ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs ta ƙi maɓallin API (401).',
      gatewayAuthFailed: 'Gwanar gidan waya ta yi ƙuntatawa. Duba API_SERVER_KEY.',
      methodNotAllowed:
        'Maƙasudin na gida ya ƙi wannan buƙatun (405 Method Not Allowed). Gwada sake fara OpenAmer Desktop.',
      microphonePermission: 'An ƙi hakkin mikrofon.',
      openaiRejectedApiKey: 'OpenAI ta ƙi maɓallin API.',
      openaiTtsNeedsKey: 'OpenAI TTS yana buƙatar VOICE_TOOLS_OPENAI_KEY ko OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI ya ki karbar API key (${status} invalid_api_key).`
    },
    voice: {
      transcriptionUnavailable: "An fa'ida ba da alafa suna",
      tryRecordingAgain: 'Yi yara da alafa suna',
      unavailable: 'Alafa suna ba ta fiye',
      configureSpeechToText: 'Siffanta sakatun magana zuwa rubutu don amfani da yanayin murya.',
      couldNotStartSession: 'Ba a iya fara hira mai murya.',
      microphoneAccessDenied: 'An ƙi damar mikrofon.',
      microphoneConstraintsUnsupported: "Matsayin mikrofon ba a tallafawa shi da wannan na'ura.",
      microphoneFailed: 'Mikrofoni ta kasa.',
      microphoneInUse: 'Mikrofoni ya riga yana amfani da wata app.',
      microphonePermissionDenied: 'An ƙi hakkin mikrofon.',
      microphoneStartFailed: 'Ba a iya fara nazarin mikrofon.',
      microphoneUnsupported: 'Wannan yanayin aiki ba ya tallafawa nazarin mikrofon.',
      noMicrophone: 'Babu wata mikrofon.',
      noSpeechDetected: 'Ba a gano magana',
      playbackFailed: 'Bakin baki ya kasa',
      recordingFailed: 'Bakin baki na rubutu ya kasa',
      transcriptionFailed: 'Rubutun baki ya kasa'
    },
    native: {
      approvalTitle: 'Iskin yana nema',
      approveAction: 'Gaba',
      rejectAction: 'Ragba',
      inputTitle: 'Alafa yana nema',
      inputBody: 'OpenAmer yana nema da alafa',
      turnDoneTitle: 'OpenAmer ta fara',
      turnDoneBody: 'Alafa na fara',
      turnErrorTitle: 'Turn ba ta fara',
      backgroundDoneTitle: 'Task na ƙarancin wata',
      backgroundFailedTitle: 'Task na ƙarancin ba ta fara',
      creditsTitle: 'Sarki'
    },
    more: count => `Ƙarin ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `Akwai sabon sauyi ${count}${count === 1 ? '' : 's'}.`
  },
  billingBlock: {
    titleOpenamer: 'Ba da sarki na OpenAmer',
    fallbackMessage: 'Akete kafin ka yi sarki',
    openBilling: 'Bayanin OpenAmer',
    addCredits: 'Yi sarki',
    dismiss: 'Gaba',
    titleProvider: provider => `Kredi ya kare — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Feku ƙarfin',
    showSidebar: 'Tafiya Sidebar',
    searchTitle: 'Fahami da sessions, views, da actions',
    swapSidebarSides: 'Swap na Sidebar',
    swapSidebarSidesTitle: 'Swap da na sessions da file browser',
    hideRightSidebar: 'Tafiya ƙarancin Sidebar',
    showRightSidebar: 'Tafiya ƙarancin Sidebar',
    muteHaptics: 'Muta haptic',
    unmuteHaptics: 'Gida haptic',
    openSettings: 'Aike da settings',
    openStarmap: 'Aike da graph na memoire',
    openKeybinds: 'Shortcuts na keyboard',
    layoutEditor: 'Editor na layout',
    search: 'Bota',
    layoutEditorTitle: 'Editor na layout — ⌘-click yana tafiya da layout',
    minimize: 'Rage',
    maximize: 'Fadada',
    closeWindow: 'Rufe'
  },
  keybinds: {
    title: 'Shortcuts na keyboard',
    reset: 'Reset zuwa default',
    resetAll: 'Reset kowane',
    actions: {
      'composer.help': 'Taimakona yau',
      'composer.history': 'Gama popover / tsarin',
      'composer.cancel': 'Gawa popover · cancera ruwa',
      'keybinds.openPanel': "Buɗe maɓallin na'ura",
      'nav.commandPalette': 'Buɗe umarnin aiki',
      'nav.commandCenter': 'Buɗe tsakiyar umarni',
      'nav.settings': "Buɗe sa'ida",
      'nav.profiles': 'Buɗe ƙididdigar',
      'nav.skills': "Buɗe sana'o'i",
      'nav.messaging': 'Buɗe sadarwa',
      'nav.artifacts': 'Buɗe kayan warkake',
      'nav.cron': 'Buɗe ayyukan da aka tsara',
      'nav.agents': 'Buɗe ’yan aikata',
      'session.new': 'Sabon zama',
      'session.newTab': 'Sabon zama tab',
      'session.newWindow': 'Sabon taga',
      'session.next': 'Zama mai zuwa',
      'session.prev': 'Zama dabam',
      'session.slot.1': 'Canza zuwa zama na daga baya 1',
      'session.slot.2': 'Canza zuwa zama na daga baya 2',
      'session.slot.3': 'Canza zuwa zama na daga baya 3',
      'session.slot.4': 'Canza zuwa zama na daga baya 4',
      'session.slot.5': 'Canza zuwa zama na daga baya 5',
      'session.slot.6': 'Canza zuwa zama na daga baya 6',
      'session.slot.7': 'Canza zuwa zama na daga baya 7',
      'session.slot.8': 'Canza zuwa zama na daga baya 8',
      'session.slot.9': 'Canza zuwa zama na daga baya 9',
      'session.focusSearch': 'Bogo zama',
      'session.togglePin': 'Rera / Fag zama na yanzu',
      'workspace.newWorktree': 'Sabon wurin aiki',
      'composer.focus': 'Mayar da hankali ga mai rubutu',
      'composer.modelPicker': 'Buɗe zaɓi',
      'composer.voice': 'Fara / Daina tattaunawar murya',
      'view.toggleSidebar': 'Juya bayanan hira',
      'view.toggleRightSidebar': 'Juya nazarin faili',
      'view.toggleReview': 'Juya sashin duba',
      'view.showFiles': 'Nuna nazarin faili',
      'view.showTerminal': 'Juya terminal',
      'view.newTerminal': 'Sabon terminal',
      'view.nextTerminal': 'Na gaba terminal',
      'view.prevTerminal': 'Na wajen terminal',
      'view.closeTerminal': 'Rufe terminal',
      'view.terminalSelection': 'Aika zabin terminal ga mai rubutu',
      'view.closeTab': 'Rufe tab',
      'view.reopenTab': 'Sake buɗe tab',
      'view.flipPanes': 'Juya wurare bayanai',
      'appearance.toggleMode': 'Juya haske / duhu',
      'profile.default': 'Canza zuwa profail ɗin',
      'profile.switch.1': 'Canza zuwa profail 1',
      'profile.switch.2': 'Canji zuwa asusun 2',
      'profile.switch.3': 'Canji zuwa asusun 3',
      'profile.switch.4': 'Canji zuwa asusun 4',
      'profile.switch.5': 'Canji zuwa asusun 5',
      'profile.switch.6': 'Canji zuwa asusun 6',
      'profile.switch.7': 'Canji zuwa asusun 7',
      'profile.switch.8': 'Canji zuwa asusun 8',
      'profile.switch.9': 'Canji zuwa asusun 9',
      'profile.switch.10': 'Canji zuwa asusun 10',
      'profile.switch.11': 'Canji zuwa asusun 11',
      'profile.switch.12': 'Canji zuwa asusun 12',
      'profile.switch.13': 'Canji zuwa asusun 13',
      'profile.switch.14': 'Canji zuwa asusun 14',
      'profile.switch.15': 'Canji zuwa asusun 15',
      'profile.switch.16': 'Canji zuwa asusun 16',
      'profile.switch.17': 'Canji zuwa asusun 17',
      'profile.switch.18': 'Canji zuwa asusun 18',
      'profile.next': 'Na gaba',
      'profile.prev': 'Na baya',
      'profile.toggleAll': 'Canza kallon duk asusun',
      'profile.create': 'Ƙirƙiri asusun',
      'composer.send': 'Aika saƙon',
      'composer.newline': 'Ƙara sabon layi',
      'composer.steer': 'Ƙarfafa juyin da yake aiki',
      'composer.queue': 'Tartar da saƙon',
      'composer.sendQueued': 'Aika na gaba na jere',
      'composer.mention': 'Ƙayyade fayyoyi, ƙwarya, URLs',
      'composer.slash': 'Ƙananan umarnin Slash'
    },
    search: "Bota maɓallin na'ura…",
    rebind: 'Madaidaici',
    pressKey: 'Dora maɓallo…',
    set: 'Ƙayyade',
    categories: {
      composer: 'Marubuci',
      profiles: 'Ƙididdigar',
      session: 'Zama',
      navigation: 'Ƴanƙusa',
      view: 'Ladabi'
    },
    subtitle: open => `Danna shortcut don sake bind dinsa · ${open} yana sake bude wannan panel.`,
    conflictWith: label => `Haka kuma an bind zuwa “${label}”`
  },
  language: {
    label: 'Bala',
    description: 'Ɗanɗanƙarƙalarta na dabamata na hali',
    saving: 'Ɗanɗanƙarƙalarta aiki ya fara...',
    saveError: 'Bala aiki ba ta fara',
    switchTo: 'Bala yana gama',
    searchPlaceholder: 'Bala biya...',
    noResults: 'Bala ba da aka fiya'
  },
  settings: {
    closeSettings: 'Gawa sani',
    exportConfig: 'Ɗanɗanƙarƙalarta na tafiya',
    importConfig: 'Ɗanɗanƙarƙalarta na samu',
    resetToDefaults: 'Ɗanɗanƙarƙalarta yana samuƙa',
    resetConfirm: 'Ɗanɗanƙarƙalarta kowane yana samuƙa ga OpenAmerƙarƙalarta?',
    exportFailed: 'Ɗanɗanƙarƙalarta na tafiya ba ta fara',
    resetFailed: 'Ɗanɗanƙarƙalarta yana samuƙa ba ta fara',
    nav: {
      providers: 'Ɗanɗanƙarƙalarta naƙafa',
      providerAccounts: 'Ƙariƙiyarƙalarta naƙafa',
      providerApiKeys: 'Ɗanɗanƙarƙalarta naƙafa API',
      providerCustomEndpoints: 'Maƙogwaro na musamman',
      gateway: 'Gab',
      apiKeys: 'Ƙarfen & Maɓallin',
      keybinds: 'Maɓallin na Fitar',
      keysTools: 'Ƙarfen',
      keysSettings: 'Saiti',
      archivedChats: 'Tambayoyi na Tsohon',
      about: 'Game',
      billing: 'Bili',
      notifications: 'Sanarwa',
      plugins: 'Ƙarin',
      mcp: 'MCP',
      groups: {
        chat: 'Tattaunawa & amsoshi',
        connect: 'Samun shiga & maɓallai',
        behavior: "Dabi'a",
        surface: 'Fuska',
        system: 'Tsarin'
      },
      appearanceViews: {
        display: 'Nuni',
        language: 'Harshe',
        pet: 'Aboki',
        theme: 'Jigo'
      },
      modelViews: {
        main: 'Babban samfuri',
        fallback: 'Samfuran madadi',
        auxiliary: 'Samfuran taimako',
        subagents: 'Ƙananan wakilai',
        moa: 'Cakudar wakilai'
      }
    },
    notifications: {
      kinds: {
        credits: {
          description: 'Ƙirafin aka tashi ko aka yi.',
          label: 'Garkuwan kudi'
        },
        approval: {
          label: 'Amincewa buƙata',
          description: 'Umarni yana jira don amincewa ko ƙi.'
        },
        input: {
          label: 'Amfani ya buƙaci',
          description: 'OpenAmer ya yi tambaya ko yana buƙatar wata kalma ko sirri.'
        },
        turnDone: {
          label: 'Amsar ta shirye',
          description: 'Wani mataka ya ƙare yayin da OpenAmer yake a ƙarƙashin.'
        },
        turnError: {
          label: 'Mataka ta kasa',
          description: 'Mataka ta ƙare da kuskure.'
        },
        backgroundDone: {
          label: 'Aikin ƙaramin gida ya ƙare.',
          description: 'Umarnin terminal da aka bar ya ƙare.'
        }
      },
      test: 'Yi misali na kusa.',
      testTitle: 'OpenAmer',
      testBody: 'Misali-misali na da amsa.',
      testSent: 'Misali ya fi. Idan ba a yi, ka kawo ayyuka ake kira misali-misali da Focus/Do Not Disturb.',
      testUnsupported: 'Systam na ini ba ta yi amsa na misali-misali na jinjinji ba.',
      completionSoundTitle: 'Sauta na Faraoni',
      completionSoundDesc: 'Yana so idan yana fara. Ka yi misalina da kuma biyu haka.',
      completionSoundPreview: 'Biyu',
      title: 'Sanarwa',
      intro:
        'Sanarwa na asali na desktop, ta bambanta da toasts na aapp. Waɗannan sun shiga na gida — kowace kwamfuta tana da saitsayensa na kanta.',
      enableAll: 'Ƙayyade sanarwa',
      enableAllDesc: 'Kwandon shugaban. Daina wannan don dama kowane sanarwa da ke ƙasa.',
      focusedHint: 'Alamun kariya kawai ya fito ne idan OpenAmer yana a fone.'
    },
    sections: {
      model: 'Modeli',
      appearance: 'Ita',
      workspace: 'Awakiya',
      safety: 'Saifi',
      memory: "Ƙa'idodar da Matattali",
      voice: 'Runti',
      advanced: 'Udu',
      chat: 'Tattaunawa'
    },
    searchPlaceholder: {
      about: 'Danlobi OpenAmer Desktop',
      config: "Ayyuka sa'wara...",
      gateway: 'Haɗin kanwa...',
      keys: 'Bunguda maɓallin API...',
      mcp: 'Bunguda masu server...',
      sessions: 'Bunguda tattaunawa da aka tsafta...'
    },
    config: {
      none: 'Lafiya',
      noneParen: '(kafin da aka fi sheyyo)',
      builtinOnly: 'Ba a cewa',
      notSet: 'Ba a fi sheyyo',
      commaSeparated: 'Mafiya na mafiya',
      loading: 'A yi tafiya OpenAmer...',
      emptyTitle: 'Ko da aka fi sheyyo',
      emptyDesc: 'Saraka na wannan ba da aka fi sheyyo',
      failedLoad: 'A yi ruhali da aka fi sheyyo na tafiya',
      autosaveFailed: 'A yi ruhali da aka fi sheyyo na kawolewa',
      imported: 'A yi tafiya na aka fi sheyyo',
      invalidJson: 'Tafiya na aka fi sheyyo ba a daidawa',
      keepAwakeTitle: 'Kamata computer ya yi lafiya',
      keepAwakeDesc:
        'Gaba ta huda na kamata machine ya yi lafiya ko kuma runs na kawolewa na kawolewa. Display na ba a fi sheyyo.'
    },
    credentials: {
      pasteKey: 'Dawo da key',
      optional: 'Wannabi',
      enterValueFirst: 'Dawo da mafiya ko da aka fi sheyyo.',
      couldNotSave: 'A yi ruhali da aka fi sheyyo na key',
      remove: 'Gaba',
      getKey: 'Yi key',
      saving: 'Mafara',
      pasteLabelKey: label => `Manhaja ${label} key`
    },
    envActions: {
      credentialActions: 'Amalai na API',
      manageInKeys: 'Maimbawa a cewar API Keys',
      docs: 'Awada',
      hideValue: 'Gaba gaba',
      revealValue: 'Kanta gaba',
      replace: 'Rire',
      set: 'Yi',
      clear: 'Wuce',
      actionsFor: label => `Ayyuka don ${label}`
    },
    gateway: {
      loading: 'Mafi yau da kullum a gwajin...',
      unavailableTitle: 'Gwajin ayyuka ba aileyi',
      unavailableDesc: 'Bayanin ƙasa ba ta bayyana gwajin ayyuka.',
      title: 'Gwajin Kowane',
      envOverride: 'Override na ƙasa',
      intro:
        "OpenAmer Desktop ya fara gwajin lokaci a cikin wata shari'a. Idan tana nuna bayaniyan OpenAmer backend a ƙasa ko bayan ƙasa mai girgesha, wato gwajin ƙasa. Amaliyarwa a cewarwa a wannan gusarwa ga gwajin ƙasa na kowane.",
      appliesTo: 'Yana da',
      allProfiles: "Wattan wata shari'a",
      defaultConnection: 'Kowane bayaniya da ba aka yi override a cikinsa.',
      envOverrideTitle: 'Ƙasarwar ƙasa yana da amfaniyarwa a cikinta wannan shirin ƙasa.',
      envOverrideDesc:
        'Ƙasance OPENAMER_DESKTOP_REMOTE_URL da OPENAMER_DESKTOP_REMOTE_TOKEN biyar a wannan shirin ƙasa ga bayaniyan a cewarwa a wannan gusarwa.',
      modeTitle: 'Yanayin haɗin kan',
      localTitle: 'Gabatarwa ta gida',
      localDesc: 'Fara sabon OpenAmer backend a localhost. Wannan shi ne default kuma yana aiki offline.',
      inheritTitle: 'Yi amfani da gabatarwa ta default',
      inheritDesc: 'Cire mada na wannan kuma yi amfani da haɗin kan ta default.',
      remoteTitle: 'Gabatarwa ta nesa',
      remoteDesc: 'Haɗa wannan desktop shell da sabon OpenAmer backend na nesa.',
      remoteAuthHint:
        'Gateway na hosted suna amfani da OAuth ko suna da sunan mai amfani da kalmar sirri; na self-hosted na iya amfani da token na zaman.',
      cloudSignIn: 'Sanya shiga zuwa OpenAmer Cloud',
      cloudSignedIn: 'An sanya shiga zuwa OpenAmer Cloud',
      cloudNeedsSignIn: "Sanya shiga zuwa OpenAmer Cloud don gano 'yan sanda a cikin akauniyyarka.",
      cloudSignedInDesc: "Kai an shiga. Zaɓi 'yan sanda daga baya; sabunta sessan ta danya daga baya.",
      cloudAgentsTitle: 'Yan sanda na ku',
      cloudOrgPickerTitle: 'Zaɓi ƙungiya',
      cloudOrgSelect: 'Zaɓi',
      cloudOrgChange: 'Canza ƙungiya',
      cloudLoadingAgents: 'Ana ɗaukar yan sanda na ku…',
      cloudNoAgents: {
        before: 'Babu yan sanda da aka gano a wannan akauniyya. Ƙirƙiri ɗaya a cikin',
        linkText: 'Ƙofar OpenAmer',
        after: ', sai an sabunta.'
      },
      cloudRefresh: 'Sabunta',
      cloudConnect: 'Haɗa',
      cloudConnecting: 'Ana haɗa…',
      cloudDiscoverFailed: 'Ba a iya ɗaukar yan sanda na OpenAmer Cloud ku',
      cloudConnectFailed: 'Ba a iya haɗa zuwa wancan yan sanda.',
      cloudSignInFailed: 'Sanya shiga OpenAmer Cloud ta kasa.',
      cloudSignedOutTitle: 'An fadi sanya shiga OpenAmer Cloud.',
      cloudSignedOutMessage: 'An cire ni sesshen na OpenAmer Cloud.',
      cloudConnectedTitle: 'An haɗa',
      cloudConnectedPill: 'An haɗa',
      cloudAgentProvisioning: 'Nafewa…',
      remoteUrlTitle: 'URL na waje',
      remoteUrlDesc:
        'Babban URL na backend na dashibai na waje. Prefixes na hanyoyi suna da goyon baya, misali /openamer.',
      probing: 'Ana duba yadda wannan gateway yake tantancewa…',
      probeError: 'Ba a iya isa wannan gateway nan. Duba URL — hanyar tantance zai bayyana daga baya lokacin ya amsa.',
      signedIn: 'An shiga',
      signIn: 'Shiga',
      signOut: 'Cire shiga',
      authTitle: 'Tantance',
      authSignedInPassword:
        'Wannan gateway yana amfani da sunan fayyace da wataƙila. Kana shiga; sesshen na sabunta karkata.',
      authSignedInOauth: 'Wannan gateway yana amfani da OAuth. Kana shiga; sesshen na sabunta karkata.',
      authNeedsPassword:
        'Wannan gateway yana amfani da sunan fayyace da wataƙila. Shiga don amincewa da wannan app na desktop.',
      tokenTitle: 'Sesshen token',
      tokenDesc:
        'Sesshen token na dashibai wanda ake amfani da shi don REST da WebSocket. Don kiyaye token ɗin da aka ajiye, bar shi.',
      savedToken: 'An ajiye',
      pasteSessionToken: 'Daure sesshen token',
      testRemote: 'Gwajin waje',
      saveForRestart: 'Ajiye don sake sabon',
      saveAndReconnect: 'Ajiye kuma sake haɗa',
      diagnostics: 'Gano matsaloli',
      diagnosticsDesc: 'Gano desktop.log a manhajar fayyace — amfani ne lokacin da na waje ya kasa fara.',
      openLogs: 'Buɗe jerin logs',
      incompleteTitle: 'Gateway na waje ba cika ba',
      incompleteSignIn: 'Shiga URL na waje kuma shiga kafin canza zuwa na waje.',
      incompleteToken: 'Shiga URL na waje da token na sashin kafin canza zuwa na waje.',
      incompleteSignInTest: 'Shiga URL na waje kuma shiga kafin gwaji.',
      incompleteTokenTest: 'Shiga URL na waje da token na sashin kafin gwaji.',
      enterUrlFirst: 'Shiga URL na waje da farko.',
      restartingTitle: 'Gateway yana sake sabon',
      savedTitle: 'Sauƙaƙen gateway an ajiye.',
      restartingMessage: 'OpenAmer Desktop zai sake haɗa amfani da saƙo an ajiye — ƙofar na ci gaba ta kan tabbata.',
      savedMessage: 'An ajiye don sake sabon na gaba.',
      reachableTitle: 'Gateway na waje yana cikin gani.',
      signedOutTitle: 'An fadi shaida.',
      signedOutMessage: 'An share sashin gateway na waje.',
      failedLoad: 'Sauƙaƙen gateway na kasa ɗaukar.',
      signInFailed: 'Satar shaida ta kasa tabbata',
      sshErrUnknown: 'Ba a iya haɗa SSH.',
      sshUserDesc: 'Bude = ~/.ssh/config ko mai amfani na yanzu.',
      sshUserPlaceholder: 'Daga ~/.ssh/config',
      sshPortDesc: 'Bude = 22 ko Port na ~/.ssh/config.',
      sshKeyTitle: 'Fayyalin shaida',
      sshKeyDesc: 'Hanyar sirri na asali. Bude = ssh-agent ko ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Hanya ta OpenAmer (na zaɓi)',
      sshOpenAmerPathDesc: 'Cikakken hanya zuwa binar na remote OpenAmer. Bude = auto-detect.',
      sshTestConnection: 'Testi SSH',
      sshConnect: 'Haɗa',
      sshButtonsHint: 'Ajiye zai aiki a nan gaba. Haɗa zai sake haɗa a yanzu.',
      sshIncompleteHost: 'Shigar da SSH host kafin haɗa.',
      sshErrUnreachable: 'Ba a iya isa da wannan host a cikin SSH. Duba host, Port, da intanetinka.',
      sshErrAuth:
        'SSH authentication ta kasa. ɗauki mabarsa ɗaya cikin ssh-agent (ssh-add) ko kuma sayar IdentityFile a ~/.ssh/config — OpenAmer yana aiwatar da ssh ba tare da juna ba.',
      sshErrHostKey:
        'Mabarin host ya canza tun da ka ƙarshe da ka haɗa. Tabbatar da cewa haka ne, sannan aiwatar da ssh-keygen -R <host> kuma ka sake haɗa.',
      sshErrNotInstalled:
        'OpenAmer ba a riga aka sa shi a remote host. Ka sa shi a wurin remote (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ko kuma sayar hanyar OpenAmer.',
      sshErrPlatform:
        'Platform remote ba a tallafawa. Modyin OpenAmer Desktop SSH na tallafawa Linux, macOS, da Windows remote hosts.',
      sshErrTimeout: 'SSH connection ta ɗauki lokaci. Host na iya kasance ba a iya isa ko zai kwana.',
      sshErrUpdateRequired: 'Sabunta OpenAmer a remote host kafin haɗa da Desktop SSH.',
      cloudDesc:
        'Shiga sau ɗaya a OpenAmer Cloud sannan zaɓi daga cikin ayyukan mai aiki a asusun ka — babu URL da za a naka.',
      signOutFailed: 'Cire shiga ba ta yi nasara.',
      testFailed: 'Gwaji na gateway ta kai tsaye ta kasa.',
      applyFailed: 'Ba za a iya shigar da sa ido na gateway.',
      saveFailed: 'Ba za a iya ajiye sa ido na gateway.',
      sshTitle: 'Haɗa ta hanyar SSH.',
      sshDesc:
        'OpenAmer an fara a gida mai waje ta hanyar SSH kuma aka tunne zuwa wannan aplikaci — babu abin da za ka fara ko faɗi kai. Yana buƙatar damar SSH da ta dogara da maƙala.',
      sshTrustHint: 'Ɗan bita na farko na gida an amince shi kuma an daure shi; canji masu zuwa ba su bar mu shiga ba.',
      sshHostTitle: 'Gida',
      sshHostDesc: 'user@host, ko wata dabara ta Host daga `~/.ssh/config`.',
      sshHostPick: 'Zaɓi gida…',
      sshHostPickTitle: 'Gida',
      sshHostPickDesc: 'Wata dabara ta Host daga `~/.ssh/config`, ko Custom don sa saƙa.',
      sshHostCustom: 'Custom (sa saƙa da hannu)…',
      sshUserTitle: 'Mai amfani',
      sshOpenAmerPathPlaceholder: 'gano shi kansa',
      profileConnection: profile =>
        `Ana amfani da connection din ne kawai idan “${profile}” shine active profile. Zabi 'Use default gateway' don cire override dinsa.`,
      cloudTitle: 'OpenAmer na Girgije',
      cloudSignInTitle: 'OpenAmer na Girgije',
      cloudOrgRole: role => `Matsayi: ${role}`,
      cloudConnectedTo: name => `An hada da ${name}.`,
      cloudStatusLabel: status => `Hali: ${status}`,
      signInWith: provider => `Shiga da ${provider}`,
      authNeedsOauth: provider =>
        `Wannan gateway din yana amfani da OAuth. Shiga da ${provider} don ba wa wannan desktop app izini.`,
      existingToken: value => `Token din da yake nan ${value}`,
      connectedTo: (baseUrl, version) => `An hada da ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshPortTitle: 'Tasha',
      sshReachable: (host, platform) => `Ana iya isa: ${host} (${platform}) — An gano OpenAmer`
    },
    plugins: {
      title: 'Ɗakunan plugins',
      blurb:
        'Ƙarin UI da aka loda a cikin wannan aapp — an haɗa da wancan yanki, ko aka dora a cikin folder `desktop-plugins` (ya haɗa da waɗanda OpenAmer ke rubuta). Idan an daina, ana lolwatsa plugin ne a live kuma yana ci gaba da saurare.',
      openFolder: 'Buɗe folder na plugins',
      rescan: 'Sake duba',
      reveal: 'Nuna a shiryar fayyace',
      enable: 'Ƙayyade',
      disable: 'Daina',
      failed: 'Kasa',
      empty: 'Ba a saɓa da plugins na desktop ba.',
      kinds: {
        bundled: 'An haɗa da',
        disk: 'A kwaliy',
        runtime: 'Lokacin aiki'
      },
      count: n => `An girka ${n}`,
      manage: 'Gudanar da plugins na agent'
    },
    modeOptions: {
      light: {
        label: 'Haske',
        description: 'Filayen tebur masu haske'
      },
      dark: {
        label: 'Duɗi',
        description: 'Filin aiki mai ƙarancin haske'
      },
      system: {
        label: 'Tsarin',
        description: 'Bi fahimtar tsarin'
      }
    },
    appearance: {
      title: 'Yanayi',
      intro:
        "Waɗannan ƙa'idodi ne kawai na nuna. Modyar ke kula da haske; jigo ke kula da zanen launi da sassan hira na tsarin.",
      colorMode: 'Modyar launi',
      colorModeDesc: 'Zaɓi wata modya ko bar OpenAmer ya bi saitin naka.',
      toolViewTitle: "Bayanin ƙa'awar kayan aiki",
      toolViewDesc: 'Bera ɓace dagaɓaɓɗan kayan aiki; Ilimi nuna cikakken shigarwa da fitarwa.',
      uiScaleTitle: 'Matsayi na hannu-hannu',
      translucencyTitle: 'Saɓakar taga',
      translucencyDesc: 'Gane tsarin naka bisa dukan taga. Kawai macOS da Windows.',
      backdropTitle: 'Muduwar hira',
      backdropDesc: 'Sawar da take ƙanƙanta a bayan tattaunawa.',
      embedsTitle: 'Ɗaure shirye-shiryen nan',
      embedsDesc:
        'Ɗaukakar masu arziki na ɗaukar daga shafukan uku-ɗaya (YouTube, X, …). Nema nuna wata alamance har sai ka yarda da kowanne; Da gaske na ɗauke su daga baya; Kwiyam bai ɗauke da su ba.',
      embedsAsk: 'Nema',
      embedsAlways: 'Da gaske',
      embedsOff: 'Kwiyam',
      product: 'Bera',
      productDesc: 'Halin kayan aiki mai ɗaukar hankali da taƙaitaccen taƙaitawa.',
      technical: 'Ilimi',
      technicalDesc: 'Haɗa ƙarin bayanai na kayan aiki da sakamako da cikakkun bayanai na ƙasa.',
      themeTitle: 'Jigo',
      themeDesc: 'Kawai ƙananan launuka na desktop. An ɗora zaman da aka zaɓa sama.',
      installTitle: 'Saka daga VS Code',
      installDesc:
        'Daure ƙididdigar manhajar Marketplace (misali dracula-theme.theme-dracula) don mayar da itson launin zuwa ƙananan launuka na desktop.',
      installButton: 'Saka',
      installing: 'Saka…',
      installError: 'Ba a iya saka wancan jigo.',
      removeTheme: 'Cire jigo',
      importedBadge: 'An shigar',
      pet: {
        title: 'Biri',
        intro:
          'Karɓi petdex mai motsi wanda ke motsa sama kan applicatiya da ya mayar da martani ga abin da OpenAmer yake yi — yana gudana yayin da injuna aiwatar, yana farin ciki a samun nasara, yana kunya a kuskure.',
        restartHint:
          'Dabbobi sun buƙaci sabon sauri — applicatiya da ke aiki ta fara da wannan siffa. Tsaya da sake buɗe OpenAmer, sannan ka komawa nan.',
        on: 'Aiki',
        off: 'Ba aiki',
        scaleTitle: 'Girman',
        scaleDesc: 'Canza girman dabbar motsawa. Yana nan gaba da nan da sauri.',
        roamTitle: 'Yi ta hanyar kai',
        roamDesc: 'Bari dabbar ta yi tafiya a cikin taga ta hanyar kanta yayin da take tsoron.',
        chooseTitle: 'Zaɓi biri',
        chooseDesc: 'Zaba wani (idan ya buƙaci) saka shi kuma ya sa shi aiki.',
        searchPlaceholder: 'Neman dabbobi…',
        unreachable: 'Ba a iya kai ga petdex gallery. Duba sadarwa kuma sake buɗe wannan shafi.',
        installedTag: 'An naɗa',
        generatedTag: 'An ƙirƙira',
        deleteBody: 'Wannan yana share da dabbobi na ƙarfi — ba a iya sake naɗa shi ba.',
        deleteConfirm: 'Share',
        renameTitle: 'Canza sunan dabbobi',
        renamePlaceholder: 'Sanya sunan dabbobi',
        renameSave: 'Ajiye',
        noneAvailable: 'Babu dabbobi da za a iya kunna a yanzu.',
        turnOnFailed: 'Ba a iya kunna dabbobi ba.',
        turnOffFailed: 'Ba a iya daina dabbobi ba.',
        noMatch: query => `Babu pets da suka dace da "${query}".`,
        countCapped: (cap, total) => `Ana nuna ${cap} daga cikin ${total} — rubuta don rage su.`,
        count: n => `${n} dabbar gida${n === 1 ? '' : 's'}.`,
        uninstall: name => `Cire ${name}`,
        delete: name => `Goge ${name}`,
        deleteTitle: name => `Goge ${name}?`,
        rename: name => `Canza sunan ${name}`,
        exportPet: name => `Fitar da ${name}`,
        adoptFailed: slug => `Ba a iya karbar ${slug}`,
        uninstallFailed: slug => `Ba a iya cire ${slug}`,
        renameFailed: slug => `Ba a iya canza sunan ${slug}`,
        exportFailed: slug => `Ba a iya export din ${slug}`
      },
      installPlaceholder: '`publisher.extension`',
      uiScaleDesc: (percent: number) =>
        `Yana gyara girman rubutu da controls a duk app din. Cmd/Ctrl tare da +, - da 0 ma suna aiki. Na yanzu: ${percent}%.`,
      embedsReset: (count: number) => `An yarda da sake saita ${count} ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `An adana don profile din ${profile} — kowane profile yana da nasa theme din.`,
      installed: name => `An sanya “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Koren neon akan baƙi — tashar matrix',
        ember: 'Ja mai ɗumi da tagulla — yanayin maƙera',
        midnight: 'Shuɗi-violet mai zurfi da launukan sanyi',
        mono: 'Tsaftataccen launin toka — mai sauƙi da mai da hankali',
        openamer: 'Tsaka-tsakin gilashi da launukan shuɗi na OpenAmer',
        'openamer-2026': "Kasuwanin jimayi, ayyuka mai kusan duwa, mai tsara kwaya — ƙa'ida ta 2026",
        slate: 'Bule mai sanyi na slate — jimayi mai mayar da hankali ga masu haɓawa',
        'openamer-2027': "Zanen takarda mai yadudduka, duhun obsidian, sigina shuɗi ɗaya — ma'aunin 2027"
      },
      themeSearchPlaceholder: 'Nemo jimayinka ko VS Code Marketplace…',
      themeMarketplaceTag: 'Daga VS Code Marketplace'
    },
    about: {
      versionUnavailable: 'Ba a sami siffa',
      updates: 'Sabuntawa',
      checkNow: 'Duba yanzu',
      checking: 'Ana duba…',
      seeWhatsNew: 'Gani abin da sabu ne',
      updateNow: 'Sabunta yanzu',
      releaseNotes: 'Rubutun bayani',
      onLatest: 'Kuna da sabuwar version.',
      installing: 'An sabuntawa yana shigar da ita.',
      cantUpdate: 'Wannan buga ba za ta iya sabunta kanta daga cikin app.',
      cantReach: 'Ba mu iya isa server na sabuntawa.',
      tapCheck: 'Danna Tabbatar da yanzu don neman sabuntawa.',
      justNowSuffix: '· a yanzu',
      automaticUpdates: 'Sabuntawa ta hannu',
      automaticUpdatesDesc:
        'OpenAmer ta duba sabuntawa ta hannu a ƙarƙashin kujera kuma ta faɗa maka lokacin da aka shirya ɗaya.',
      never: 'ba a taɓa',
      justNow: 'a yanzu',
      heading: 'OpenAmer na Kwamfuta',
      version: value => `Siga ${value}`,
      updateReady: count => `Sabon sabuntawa ya shirya (ya ƙunshi sauyi ${count}${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Karshen duba ${age}`,
      branchCommit: (branch, commit) => `Reshe ${branch} · Ajiya ${commit}`,
      minAgo: count => `Minti ${count} da suka wuce`,
      hoursAgo: count => `Sa'o'i ${count} da suka wuce`,
      daysAgo: count => `Kwanaki ${count} da suka wuce`
    },
    keys: {
      loading: 'Ana jiwatar API keys da kundin bayanai...',
      failedLoad: 'API keys na ci jiwatar.',
      empty: 'Babu wani abu da aka tsara a nan.'
    },
    mcp: {
      loading: 'Ana jiwatar MCP servers...',
      failedLoad: 'Ba a iya jiwatar MCP config.',
      nameRequiredTitle: 'A buƙata sunan.',
      nameRequiredMessage: 'Bai ba wannan MCP server wata maƙala.',
      objectRequired: 'Server config ya kamata ya kasance wani JSON object.',
      invalidJson: 'Maidan ba a gane.',
      saveFailed: 'Sau da kare na yi kasa.',
      removeFailed: 'Cire na yi kasa.',
      gatewayUnavailableTitle: 'Gateway ba a samu.',
      gatewayUnavailableMessage: 'Sake haɗa gateway kafin a jiwatar MCP.',
      reloadedTitle: 'MCP tools an jiwatar su.',
      reloadedMessage: 'Sabbin tsarin kayan aiki suna shiga taron sabu.',
      reloadFailed: 'MCP reload na yi kasa.',
      savedTitle: 'MCP server an adana.',
      newServer: 'Sabon server',
      reload: 'Jiwatar MCP',
      reloading: 'Ana reload...',
      emptyTitle: 'Babban sabin MCP',
      emptyDesc: 'Ƙara sabin stdio ko HTTP don buɗe kayan aikin MCP.',
      disabled: 'a kashe',
      editServer: 'Gyara sabin',
      name: 'Suna',
      serverJson: 'JSON na sabin',
      remove: 'Cire',
      saveServer: 'Aji sabin',
      test: 'Gwada haɗi',
      testing: 'Ana gwada...',
      testFailed: 'Haɗi ya gaza',
      tabServers: 'Sabisawa',
      tabCatalog: 'Katalog',
      catalogLoading: 'Ana loading katalog na MCP...',
      catalogLoadFailed: 'Katalog na MCP bai iya loading ba',
      catalogEmpty: 'Babu shigar da katalog.',
      catalogInstalled: 'An shigar',
      catalogEnabled: 'A kunna',
      catalogNeedsInstall: 'Yana buƙatar gina',
      catalogInstall: 'Shigar',
      catalogInstalling: 'Ana shigar...',
      catalogEnvRequired: 'Cika lambayoyi da ake buƙata kafin shigar.',
      statusConnecting: 'Ana haɗi…',
      statusNeedsAuth: 'Yana buƙatar tabbatar',
      statusError: 'Kuskure',
      allServers: 'Sabisawa duka',
      authenticatedTitle: 'An tabbatar',
      waitingForBrowser: 'Jiran browser…',
      authenticate: 'Tabbatar',
      unsavedConnect: 'Ba a ajiye — ajiye mcp.json don haɗi.',
      noOutput: 'Babu fitar da yanzu.',
      savedMessage: name => `${name} zai fara aiki bayan an sake loda MCP.`,
      testOk: count => `An haɗa — akwai kayan aiki ${count}${count === 1 ? '' : 's'}`,
      enableServer: name => `Kunna ${name}`,
      disableServer: name => `Kashe ${name}`,
      serverEnabled: name => `An kunna ${name} — zai shafi sabbin zaman aiki.`,
      serverDisabled: name => `An kashe ${name} — zai shafi sabbin zaman aiki.`,
      toggleFailed: name => `Gaza canza yanayin ${name}`,
      catalogInstallStarted: name => `Ana sanya ${name}... zai yi aiki ga sabbin sessions idan an gama.`,
      catalogInstallFailed: name => `Gaza sanya ${name}`,
      catalogEnvPrompt: name => `${name} yana buƙatar bayanan shiga`,
      capabilitySummary: (tools, prompts, resources) =>
        `An kunna ${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')}`,
      statusOff: 'Afa',
      authenticatedMessage: (server, count) => `${server}: kayan aiki ${count}`,
      enableTool: tool => `Kunna ${tool}`,
      disableTool: tool => `Kashe ${tool}`
    },
    model: {
      tasks: {
        approval: {
          label: 'Amincewa',
          hint: 'Auto-mamaye mai wayo'
        },
        mcp: {
          hint: 'Routing na kayan aiki na MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Ƙirƙira take',
          hint: 'Take na makogwaro'
        },
        curator: {
          label: 'Mai kulawa',
          hint: 'Duba na amfani da ƙwarewa'
        },
        vision: {
          label: 'Gani',
          hint: 'Nazarin hoto'
        },
        web_extract: {
          label: 'Fitar yanar gizo',
          hint: 'Taƙaitawa na peji'
        },
        compression: {
          label: 'Ƙanƙanta',
          hint: 'Ƙanƙantar mahallin'
        },
        skills_hub: {
          label: 'Cibiyar ƙwarewa',
          hint: 'Neman ƙwarewa'
        }
      },
      reasoningOff: 'Ba a',
      defaultsFailed: 'Sauƙaƙƙar da ajiyar maƙala',
      auxiliaryTitle: 'Maƙogayi',
      resetAllToMain: 'Sosar duka zuwa babba',
      auxiliaryDesc:
        'Ayyukan taimako ana aiwatar da su a babban maƙala. Sanya maƙara ta musamman ga wata aiki don juyewa.',
      setToMain: 'Sanya zuwa babba',
      change: 'Canza',
      autoUseMain: "na'aina · yi amfani da babban maƙala",
      providerDefault: '(maƙalar mai samarwa)',
      fallbackAdd: 'Ƙara maƙamala',
      fallbackEmpty: 'Babu maƙamala — ana amfani da maƙala sai ta yi kasa.',
      notInCatalog: 'Ba a cikin jerin maƙogayen wannan mai samarwa — iya iya? Ana iya amfani da matakan ragaya.',
      loading: 'Ana loading tsarin modelo...',
      appliesDesc:
        'Yana aiki ga sabbin zama. Yi amfani da mai zaɓin samfurin a cikin mai tsara don canza tattaunawar da ke aiki.',
      provider: 'Mai ba da sabis',
      model: 'Samfurin',
      applying: 'Ana aiwatarwa...',
      defaultsLabel: 'Na asali',
      reasoning: 'Tunani',
      moaDesc:
        'Sanya presets da suna da muƙami da ke bayyana a cikin shafi na Mixture of Agents. Mai tarfa shi ne modelin da ke aiki - yana gudanar da kowane mataki na madaurin kayan aiki, kuma mafi yawa na kudin gudu ana lissafa wa sauyinsa.',
      staleAux: (count, names, provider) =>
        `${count} aikin taimako${count === 1 ? '' : 's'} (${names}) yana ci gaba da kan ${provider}, ba a cikin babban modelinka ba.`,
      otherProviders: 'wasu masu samar da',
      setDefault: 'Sanya taƙaƙai',
      addPreset: 'Ƙara preset',
      addReference: 'Ƙara modelin da aka ambata',
      aggregator: 'Mai tarfa'
    },
    providers: {
      connectAccount: 'Haɗa asusun',
      haveApiKey: 'Kana da API key maimakon?',
      intro:
        'Saka shiga da karɓuwa — babu API key don ake kopa. OpenAmer yana aiwatar da shiga na browser don kai a nan a cikin app.',
      connected: 'An haɗa',
      collapse: 'Rage',
      connectAnother: 'Haɗa wani provider',
      otherProviders: 'Sauran providers',
      disconnect: 'Fito',
      disconnectInTerminal: 'Fito (yana aiwatar da umarnin fuso a terminal)',
      removedTitle: 'An cire asusun',
      noProviderKeys: 'Babu API key na provider akwai.',
      searchKeys: 'Boye da providers…',
      removeConfirm: provider => `Cire ${provider}?`,
      removeExternalGeneric: provider => `Ana sarrafa ${provider} ta CLI nasa — cire shi daga can.`,
      removeKeyManaged: provider => `An saita ${provider} da maɓallin API. Cire shi daga Maɓallan API.`,
      removeTerminalConfirm: (provider, command) =>
        `Katsa hadin ${provider}? Wannan zai gudanar da "${command}" a terminal don goge credential.`,
      removeTerminalRunning: provider => `Ana gudanar da ${provider} disconnect a terminal…`,
      removedMessage: provider => `An cire ${provider}.`,
      failedRemove: provider => `Ba a iya cire ${provider}`,
      noKeysMatch: 'Babu wani mai ba da sabis da ya dace da bincikenka.',
      localEndpoint: {
        title: 'Na gida / endpoint na musamman',
        description:
          'Nuna OpenAmer zuwa wani endpoint da ya dace da OpenAI (Zyphra, vLLM, llama.cpp, Ollama, da sauransu).'
      },
      loading: 'Ana ɗaukar masu ba da sabis...'
    },
    toolsets: {
      webUsedForExtract: 'Cire dabara',
      loadingModels: 'Ana yanke katalogin modeli...',
      modelSectionTitle: 'Modeli',
      modelInUse: 'A cikin amfani',
      modelDefault: "Al'ada",
      modelInactiveHint: 'Zaɓi wannan dabara a farko don canza modelinsa.',
      modelSelectedTitle: 'Model din aka zaɓa',
      terminalBackend: {
        sectionTitle: 'Dabara na aiwatarwa',
        loading: 'Ana duba dabaran aiwatarwa…',
        failedLoad: 'Ba a iya yanke dabaran terminal.',
        ready: 'A shirye',
        needsSetup: 'Yana buƙatar shiri',
        unavailable: 'Ba a samu ba',
        inUse: 'A cikin amfani',
        selectedTitle: 'Dabara aka zaɓa',
        needsSetupHint: 'Zaɓi wannan dabara yanzu — umarnin zai kasa har sai shiri ya ƙare.',
        selectedMessage: backend => `Yanzu ana gudanar da umarnin tashar umarni ta ${backend}. Ya shafi sabbin zama.`,
        failedSelect: backend => `An kasa zaɓar ${backend}`
      },
      loadingConfig: 'Ana ɗaukar sabani',
      savedTitle: 'Alama ta ajiye',
      removedTitle: 'Alama ta cire',
      set: 'Ƙayyade',
      notSet: 'Ba a ƙayyade',
      selectedTitle: 'An zaɓa mai bayar da',
      failedLoad: 'Sabi na dabara ya ƙasa ɗaukar da',
      noProviderOptions: 'Wannan dabara ba ta da zaɓuɓɓukan mai bayar da — ƙara shi kuma yana aiki tare da zaɓen ku.',
      noProviders: 'Babu masu bayar da a nan don wannan dabara.',
      ready: 'An shirya',
      needsSignIn: 'Yana buƙatar shiga',
      savedMessage: key => `An sabunta ${key}.`,
      removedMessage: key => `An cire ${key}.`,
      failedSave: key => `An kasa adana ${key}`,
      failedRemove: key => `An kasa cire ${key}`,
      failedReveal: key => `An kasa nuna ${key}`,
      removeConfirm: key => `A cire ${key} daga .env?`,
      selectedMessage: provider => `${provider} yana aiki yanzu.`,
      failedSelect: provider => `An kasa zaɓar ${provider}`,
      needsSetup: 'Ana buƙatar saiti',
      openamerIncluded: 'Yana cikin biyan kuɗin OpenAmer — shiga Tashar OpenAmer don kunnawa.',
      openamerAuthNeededTitle: 'Shiga Tashar OpenAmer',
      openamerAuthNeededMessage: provider =>
        `An adana ${provider} amma ba zai fara aiki ba sai ka shiga Dandalin OpenAmer.`,
      openamerAuthSignIn: 'Shiga',
      openamerAuthDoneTitle: 'An haɗa da Dandalin OpenAmer',
      openamerAuthDoneMessage: 'Sabis ɗin biyan kuɗinka suna aiki yanzu.',
      openamerAuthFailed: 'Ba a kammala shiga Dandalin OpenAmer ba',
      noApiKeyRequired: 'Ba a buƙatar maɓallin API.',
      postSetupHint: step =>
        `Wannan sabis yana buƙatar girkawa sau ɗaya (${step}). Yana aiki a wannan na'ura — yana iya ɗaukar mintuna kaɗan.`,
      postSetupInstalledHint: 'An girka. Sake gudanar da saitawa kawai idan wani abu ya lalace.',
      postSetupRun: 'Gudanar da saitin',
      postSetupRerun: 'Sake gudanar da saitin',
      postSetupInstalled: 'An shigar',
      postSetupRunning: 'Ana shigarwa…',
      postSetupStarting: 'Ana farawa…',
      postSetupCompleteTitle: 'An kammala saitin',
      postSetupCompleteMessage: step => `An girka ${step}.`,
      postSetupErrorTitle: 'Saitin ya ƙare da kuskure',
      postSetupErrorMessage: step => `Duba kundin ${step}.`,
      postSetupFailed: step => `An kasa gudanar da saitawar ${step}`,
      webSearchActive: backend => `Bincika: ${backend}`,
      webExtractActive: backend => `Ciro: ${backend}`,
      webCapabilityUnset: 'ba a saita ba',
      webUseForSearch: 'Amfani don Bincike',
      webUseForExtract: 'Amfani don Cirewa',
      webUsedForSearch: 'Binciken baya',
      webCapabilitySelectedMessage: (provider, capability) =>
        `${provider} yanzu yana sarrafa ${capability} na yanar gizo.`,
      failedSelectCapability: provider => `An kasa saita ${provider}`,
      modelCount: count => `Samfurin ${count}${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} ya shafi sabbin zama.`,
      failedSelectModel: model => `An kasa zaɓar ${model}`
    },
    sessions: {
      change: 'Canza',
      choose: 'Zaɓi',
      clear: 'Tsige',
      notSet: 'Ba a ƙayyade',
      failedLoad: 'Ba a iya ɗaukar jagorori na da',
      unarchiveFailed: 'Fadi da gaske ya ƙasa',
      deleteFailed: 'Cire ya ƙasa',
      updateDirFailed: 'Ba a iya sabunta gida madaidaici',
      clearDirFailed: 'Ba a iya tsige gida madaidaici',
      loading: 'Ana ɗaukar zama da aka adana…',
      archivedTitle: 'Zama da aka adana',
      archivedIntro:
        'Tattaunawar da aka adana an ɓoye su daga bar na gefe amma suna riƙe da duk saƙanninsu. Ctrl/⌘-click a kan tattaunawa a cikin bar na gefe don adana ta.',
      emptyArchivedTitle: 'Babu abin da aka adana',
      emptyArchivedDesc: 'Adana tattaunawa don ɓoye ta a nan.',
      unarchive: 'Kawar da archive',
      deletePermanently: 'Goge har abada',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'An dawo da shi',
      deleteConfirm: title => `Goge "${title}" har abada? Ba za a iya mayarwa ba.`,
      autoArchiveTitle: 'Auto-archive tsofaffin hira',
      autoArchiveDesc:
        'Archive hirar da ba ka taba ba tun wani lokaci ta atomatik. Ba a taba archive din pinned chats ba, kuma ba a goge komai — archived chats kawai za su koma nan.',
      autoArchiveDaysLabel: 'Archive bayan',
      autoArchiveDaysUnit: 'kwanaki ba tare da aiki ba',
      autoArchiveFailed: 'Ba a iya update din auto-archive',
      defaultDirTitle: 'Babban fayil na aikin da aka saita',
      defaultDirDesc:
        'Sabbin sessions suna farawa a wannan folder din sai dai idan ka zabi wani. Bar shi ba tare da an sanya komai ba don amfani da home directory dinka.',
      defaultDirUpdated:
        'An sabunta babban fayil na aikin da aka saita — fara sabuwar tattaunawa (Ctrl/⌘+N) don saitin ya fara aiki',
      defaultsTo: label => `Ƙimar asali ita ce ${label}.`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Wuraren ƙarshe na musamman',
      delete: 'Share ƙarshen wuri',
      emptyTitle: 'Babu wuraren ƙarshe na musamman',
      emptyDesc: 'Ƙara ƙarshen wuri mai jituwa da OpenAI a ƙasa.',
      providerId: 'ID na mai bayarwa',
      endpointUrl: 'URL na ƙarshen wuri',
      defaultModel: 'Samfuri na asali',
      apiKey: 'Maɓallin API',
      useForNewChats: 'Yi amfani da shi don sabbin tattaunawa',
      discover: 'Gano samfura',
      newEndpoint: 'Sabon mahaɗi'
    },
    computerUse: {
      checking: 'Ana duba matsayin Amfani da Kwamfuta…',
      installHint: "Sanya tushen direban cua-driver da ke ƙasa don sarrafa wannan na'ura.",
      screenRecording: 'Rikodin Allo',
      driverHealth: 'Lafiyar direba',
      ready:
        'Amfani da Kwamfuta ya shirya. Ce wa wakilin ya ɗauki hoton manhaja kuma ya yi dannawa a wurare daban-daban.'
    },
    uninstall: {
      dangerZone: 'Yankin haɗari',
      confirm: 'Tabbatar da cirewa',
      action: 'Cire OpenAmer',
      guiTitle: 'Cire Chat GUI kawai',
      guiDesc: 'Cire wannan manhajar tebur. Wakilin OpenAmer, saitinka, da hirarraki duk za su kasance.',
      guiConsequence: 'GUI ɗin Hira na tebur (wannan manhaja da bayananta)',
      liteTitle: 'Cire GUI + wakili, ajiye bayanana',
      liteDesc: 'Cire manhajar da wakilin OpenAmer, amma ajiye saiti, hirarraki, da asirai don sake sanyawa nan gaba.',
      liteConsequence: 'Chat GUI da wakilin OpenAmer (ana ajiye saiti, hirarraki, da asirai)',
      fullTitle: 'Cire komai',
      fullDesc:
        'Cire manhajar, wakilin, da duk bayanan mai amfani - saiti, hirarraki, ayyukan da aka tsara, asirai, da rajistan ayyuka.',
      fullConsequence: 'KOMAI - Chat GUI, wakilin OpenAmer, da duk saitinka, hirarraki, asirai, da rajistan ayyukanka'
    },
    billingUi: {
      threshold: 'Iyaka',
      thresholdAria: 'Iyakar sake cikawa ta atomatik',
      reloadTo: 'Sake cika zuwa',
      reloadToAria: 'Adadin sake cikawa zuwa',
      turnOffQuestion: 'Kashe sake cikawa ta atomatik?',
      turnOff: 'Kashe',
      disable: 'Kashe',
      openVerification: 'Buɗe shafin tabbatarwa',
      dismiss: 'Rufe',
      waiting: 'Ana jiran hanyar tabbatarwa…',
      verifyToContinue: 'Tabbatar don ci gaba',
      openPortal: 'Buɗe tashar',
      currentPlan: 'Shirin yanzu',
      scheduled: 'An tsara',
      downgrade: 'Saukar da shiri',
      backToBilling: 'Koma zuwa biyan kuɗi',
      plans: 'Shirye-shirye',
      noPlans: 'Babu shirye-shiryen da za a canza zuwa su yanzu.',
      tryAgain: 'Sake gwadawa'
    },
    memoryProvider: {
      loadFailed: error => `Saitunan mai ba da ƙwaƙwalwar ajiya sun kasa lodawa: ${error}`,
      retry: 'Sake gwadawa',
      loading: 'Ana loda saitunan mai ba da ƙwaƙwalwar ajiya...',
      settingsTitle: label => `Saitunan ${label}`,
      pillSet: label => `An saita ${label}`,
      pillUnset: label => `Ba a saita ${label} ba`,
      fullConfig: 'Cikakken saiti…'
    }
  },
  skills: {
    tabSkills: 'Ƙwarewa',
    tabToolsets: 'Kayan aiki',
    tabHub: 'Bincika Hub',
    hub: {
      searching: 'Neman...',
      connectingHubs: 'Ana haɗa zuwa cibiyoyin ƙwarewa...',
      connectedHubs: 'Cibiyoyin da aka haɗa:',
      featured: 'Shahararrun ƙwarewa',
      landingHint: 'Budu cibiyar don duba ƙwarewan da za a iya saukar daga cibiyar hukuma, GitHub, da ƙanana.',
      noResults: 'Babu ƙwarewan da aka samu daidai a cibiyar.',
      installed: 'An saukar',
      install: 'Saukar',
      installing: 'Ana saukar...',
      uninstall: 'Cire',
      uninstalling: 'Ana cire...',
      updateAll: 'Sabunta an saukar',
      updating: 'Ana sabunta...',
      preview: 'Kallo',
      scan: 'Bincike',
      scanning: 'Ana bincike...',
      close: 'Rufe',
      files: 'Teburai',
      noReadme: 'Wannan ƙwarewar ba ta da kallon SKILL.md.',
      trust: {
        builtin: 'Na gida',
        trusted: 'Amincewa',
        community: "Al'umma"
      },
      verdictSafe: 'Lafiya',
      verdictCaution: 'Kariya',
      verdictDangerous: 'Hatari',
      policyAllow: 'An yarda da gano',
      policyAsk: 'Duba kafin gano',
      policyBlock: 'Gano an hana bisa manufa',
      noFindings: 'Babu gano na hukuma.',
      updateStarted: 'Ana sabunta ƙwarewar da aka gama...',
      actionFailed: 'Aikin ƙwarewa ya kasa',
      actionLog: 'Log din aiki',
      loadFailed: 'Cibiyar ƙwarewa ta kasa ɗaukar',
      previewFailed: 'Dabarin ƙwarewa ta kasa',
      scanFailed: 'Tabbatar da hukuma ta kasa',
      searchFailed: 'Tafiyar da cibiyar ta kasa',
      searchPlaceholder: 'Bincika cibiyar ƙwarewa',
      search: 'Bincika',
      resultCount: (count, ms) => `Sakamako ${count}${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Lokaci ya ƙare: ${sources}`,
      findings: count => `Abin da aka gano ${count}${count === 1 ? '' : 's'}`,
      installStarted: name => `Ana girka ${name}...`,
      uninstallStarted: name => `Ana cire ${name}...`
    },
    tabMcp: 'MCP',
    all: 'Duka',
    searchSkills: 'Bincika ƙwarewa...',
    searchToolsets: 'Bincika kayan aiki...',
    refresh: 'Sabunta ƙwarewa',
    refreshing: 'Ana sabunta ƙwarewa',
    loading: 'Ana ɗaukar iyyaka...',
    noSkillsTitle: 'Babu ƙwarewa da aka samu',
    noSkillsDesc: 'Yi ƙoƙarin bincike mai faɗi ko wani rukuni.',
    noToolsetsTitle: 'Babu kayan aiki da aka samu',
    noToolsetsDesc: 'Yi ƙoƙari da tambayar bincike mai faɗi.',
    noDescription: 'Babu bayani.',
    configured: 'An tsara',
    needsKeys: 'Yana buƙatar maɓallan',
    visionModelHint:
      'Vision yana amfani da saitin samfurin taimako na kai — an zaɓi samfurin da zai iya hotuna can, ba a nan ba ga kowane mai ba.',
    visionModelLink: 'Zaɓi samfurin vision a Saiti → Samfura',
    toolsetsEnabled: (enabled, total) => `An kunna rukunin kayan aiki ${enabled}/${total}`,
    configureToolset: label => `Saita ${label}`,
    toggleToolset: label => `Kunna ko kashe rukunin kayan aikin ${label}`,
    skillsLoadFailed: 'Ƙwarewa bai yi nasarar lodawa ba',
    toolsetsRefreshFailed: 'Kayan aiki bai yi nasarar sabuntawa ba',
    skillEnabled: 'An ƙunshi ƙwarewa',
    skillDisabled: 'An hana ƙwarewa',
    toolsetEnabled: 'An ƙunshi kayan aiki',
    toolsetDisabled: 'An hana kayan aiki',
    appliesToNewSessions: name => `${name} ya shafi sabbin zama.`,
    failedToUpdate: name => `An kasa sabunta ${name}`,
    sortMostUsed: 'Mafi amfani',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Mafi amfani',
    sortLeastUsedAsc: '↑ Ƙarancin amfani',
    enableAll: 'Kunshi duka',
    disableAll: 'Hana duka',
    disableUnused: 'Hana mara amfani',
    bulkUpdated: count => `An sabunta ${count} ${count === 1 ? 'item' : 'items'} don sabbin zama.`,
    bulkNoChange: 'Babu wani abu da za a canza.',
    usageCount: count => `an yi amfani da shi sau ${count}`,
    provenance: {
      agent: 'An koya',
      bundled: 'An haɗa shi',
      hub: 'Cibiyar'
    },
    emptyNoneFound: noun => `Ba a sami ${noun} ba`,
    emptyNothingMatches: query => `Babu abin da ya dace da “${query}”.`,
    emptyNoneAvailable: noun => `Babu ${noun} tukuna.`,
    changesApplyNewSessions: 'Canje-canje suna aiki a sabbin zaman.',
    skillUpdated: 'An sabunta ƙwarewa',
    edit: 'Gyara',
    archive: 'Ajiye',
    skillArchivedTitle: 'An ajiye ƙwarewa',
    skillArchivedMessage: 'Ana iya dawo da ita ta hanyar openamer curator restore.',
    tabPlugins: 'Abubuwan haɗe',
    searchPlugins: 'Nemo plugins...',
    pluginsCount: n => `${n} abubuwan haɗe`,
    pluginsEmptyTitle: 'Ba a nemo plugins ba',
    pluginsEmptyDesc:
      'Sanya guda ɗaya daga Git repository a sama — plugins na agent ba za su yi aiki ba har sai an kunna su.',
    pluginsNoMatch: 'Babu plugin da ya dace da wannan bincike',
    pluginsLoadFailed: 'Ba a iya loda plugins ba',
    pluginsInstall: 'Shigar da',
    pluginsInstallOk: name => `An sanya Plugin "${name}"`,
    pluginsInstallFailed: 'Sanya ya gaza',
    pluginsInstallPlaceholder: 'owner/repo ko https://github.com/owner/repo',
    pluginsRescan: 'Sake bincike',
    pluginsRescanFailed: 'Sake bincike ya gaza',
    pluginsStatusDisabled: 'an kashe',
    pluginsStatusEnabled: 'an kunna',
    pluginsSearchFailed: 'Binciken GitHub ya gaza',
    pluginsDiscoverAction: query => `Nemo "${query}" a GitHub`,
    pluginsDiscoverResults: (n, query) => `${n} ma'ajiyoyi masu alamar openamer-plugin don "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Babu komai a GitHub game da "${query}" — binciken yana nemo repositories masu topic na openamer-plugin kawai, kuma binciken GitHub ba tare da authentication ba yana da iyaka. Sanya owner/repo na gaskiya a sama maimakon haka.`,
    pluginsStatusInactive: 'ba a yi amfani da shi ba',
    pluginsToggleFailed: 'Ba a iya canza yanayin plugin ba'
  },
  starmap: {
    title: 'Jerin hali',
    close: 'Rufe jerin hali',
    refresh: 'Sabunta',
    memory: 'Hali',
    subtitle: (nodes, clusters) => `Ƙwarewa ${nodes} a rukunoni ${clusters}`,
    filterAll: 'Duka',
    filterUsed: 'An yi amfani',
    filterLearned: 'An koya',
    viewGraph: 'Zane',
    loadFailed: 'Bai yiwu a ɗora zanen tunawa ba',
    loading: 'Ana ɗora…',
    emptyTitle: 'Har yanzu ba a koya komai ba',
    emptyDesc: 'Yayin da OpenAmer ke gina ƙwarewa da tunawa don aikinka, suna bayyana nan.',
    share: 'Rabawa taswira',
    shareHint:
      'Kwafi lambar don raba wannan taswira, ko mana ɗaya don ɗora. Yana ƙunshe da tsari kawai, ba tunawarka ko rubutun ƙwarewa ba.',
    shareTitle: 'Shigo da / fitar da taswira',
    sharePlaceholder: 'Manne lambar taswira…',
    copy: 'Kwafi lambar taswira',
    copied: 'An kwafa!',
    importMap: 'Shigo da taswira',
    importBtn: 'Kwashe',
    importEmpty: 'Manne lambar taswira don kwashe ta.',
    importSuccess: nodes => `An loda taswira mai ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'taswiran da aka shigo',
    resetToMine: 'Komawa taswirata'
  },
  commandCenter: {
    generatePet: {
      generate: 'Ƙirƙira',
      generating: 'Ana ƙirƙirawa…',
      retry: 'Sake',
      hatch: 'Buka',
      spawning: 'Ana samarwa…',
      hatching: 'Ana bunƙasa na dabba…',
      hatchingSub: 'Ana samar da rayuwa…',
      hatched: 'An buɗe!',
      hatchComposing: 'Ana haɗa shi da ita…',
      hatchSaving: 'Kusan nan…',
      namePlaceholder: 'Saka sunan dabba ɗinka',
      staleBackend: 'Sabunta OpenAmer don ƙirƙirar dabba.',
      backgroundHint: 'Za ka iya rufe wannan — OpenAmer zai notifika maka lokacin da yake ƙarewa.',
      slowProviderHint: 'Wannan na iya ɗaukar wasu mintuna.',
      remix: 'Sake haɗa',
      remixConfirmTitle: 'Sake haɗa wannan gani?',
      remixConfirmBody:
        'Wannan na ƙirƙirar sabbin rarrabuwa ta amfani da wannan a matsayin farko. Wannan na iya ɗaukar wasu mintuna.',
      genericError: 'Ƙirƙira ta kasa — sake gwada ko zaɓi shawarar.',
      referenceImageTooLarge: 'Hoton nuni ya yi girma. Yi amfani da wata ƙasa da 16 MB.',
      referenceImageInvalid: 'Ba a iya karanta wannan hoton nuni. Ƙara wata PNG, JPG, WebP, ko GIF.',
      adopt: "Adu'a",
      startOver: 'Sake fara',
      title: 'Samar da dabba',
      placeholder: 'Bayyana dabba don samarwa…',
      promptHint: "Rubuta bayani, sannan matsa Enter don tsara nau'o'i huɗu.",
      readyHint: "Matsa Enter don tsara nau'o'i huɗu daga bayaninka.",
      hatchRow: (_state, done, total) => `Ana zana firam ${done} cikin ${total}…`
    },
    installTheme: {
      title: 'Sanya jigogi…',
      pageTitle: 'Sanya jigogi',
      placeholder: 'Nazarin VS Code Marketplace...',
      loading: 'Ana nazarin Marketplace...',
      error: 'Ba za a iya kai Marketplace.',
      empty: 'Babu jigogi masu daidai.',
      install: 'Sanya',
      installing: 'Ana sanya...',
      installed: 'An sanya',
      installs: count => `shigarwa ${count}`
    },
    settingsFields: 'Filayen saiti',
    mcpServers: 'MCP masu aiki',
    archivedChats: 'Tattaunawa na ajiya',
    sections: {
      maintenance: 'Gyara',
      sessions: 'Zama',
      system: 'Tsarin',
      usage: 'Amfani'
    },
    sectionDescriptions: {
      maintenance: 'Hasashe, bakin ajiya, tukwane, da kwarewar itace',
      sessions: 'Nazarin da kula da zama',
      system: 'Matsayi, rajistar, da ayyukan tsarin',
      usage: 'Token, farashi, da ayyukan ƙwarewa a tsawon lokaci'
    },
    close: 'Rufe cibiyar umurni',
    paletteTitle: 'Zaɓin umurni',
    back: 'Baya',
    searchPlaceholder: 'Nemo zaman, kalallo, da ayyuka',
    goTo: 'Je',
    goToSession: 'Je zuwa zaman',
    branches: 'Rassa',
    commands: 'Umurni',
    startInBranch: branch => `Sabuwar tattaunawa a ${branch}`,
    commandCenter: 'Cibiyar Umurni',
    appearance: 'Bayyanarwa',
    settings: 'Saituna',
    changeTheme: 'Canza jigo',
    changeColorMode: 'Canza yanayin launi…',
    pets: {
      title: 'Dabbobi',
      placeholder: 'Nemo dabbobi…',
      loading: 'Ana ɗora petdex gallery…',
      error: 'Bai iya isa petdex gallery ba.',
      staleBackend: 'Sake fara OpenAmer don amfani da dabbobi — backend ya gabata wannan fasahar.',
      empty: 'Babu dabbobi da suka dace.',
      turnOff: 'Kashe',
      turnOn: 'Kunna',
      installed: 'An shigar',
      generatedTag: 'An samar',
      adoptFailed: 'Ba za a iya ɗaukar wannan dabba ba.',
      toggleFailed: 'Ba za a iya juya wannan dabba ba.',
      noneAvailable: 'Babu dabbobi — zaɓi ɗaya a ƙasa don shigarwa.'
    },
    nav: {
      newChat: {
        title: 'Sabon zaman',
        detail: 'Fara zaman sabo'
      },
      settings: {
        title: 'Saituna',
        detail: 'Tsara OpenAmer desktop'
      },
      skills: {
        title: 'Iyawa',
        detail: 'Ƙwarewa, kayan aiki, da suna MCP'
      },
      messaging: {
        title: 'Saƙo',
        detail: 'Saita Telegram, Slack, Discord, da sauransu'
      },
      artifacts: {
        title: 'Abubuwa',
        detail: 'Kalla sakamakon da aka ƙera'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Allon zaman',
        detail: 'Nemi, daura, da sarrafa zaman'
      },
      system: {
        title: 'Allon tsarin',
        detail: 'Matakin gateway, log, sake farawa/ƙarin'
      },
      usage: {
        title: 'Allon amfani',
        detail: 'Token, farashi, da aikin ƙwarewa'
      }
    },
    providerNavigate: 'Kewayawa',
    providerSessions: 'Zaman',
    refresh: 'Sabunta',
    refreshing: 'Ana sabunta...',
    noResults: 'Babu sakamako mai dacewa.',
    pinSession: 'Daura zama',
    unpinSession: 'Cire daura zama',
    exportSession: 'Fitar da zama',
    deleteSession: 'Goge zama',
    noSessions: 'Har yanzu babu zama.',
    gatewayRunning: 'Gateway na saƙo yana aiki',
    gatewayStopped: 'Gateway na saƙo ya tsaya',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Zaman aiki ${count}`,
    restartGateway: 'Sake fara gateway',
    gatewayRestartFailed: 'Sake fara gateway ya gaza.',
    updateOpenAmer: 'Sabunta OpenAmer',
    actionRunning: 'Yana gudana',
    actionDone: 'An gama',
    actionFailed: 'Ya gaza',
    actionStartedWaiting: 'Aikin ya fara, ana jira matsayi...',
    loadingStatus: 'Ana ɗaukar matsayi...',
    recentLogs: 'Bayanan kwanan nan',
    noLogs: 'Har yanzu babu log da aka ɗauka.',
    days: count => `${count} kw.`,
    statSessions: 'Zama',
    statApiCalls: 'Kiran API',
    statTokens: 'Tokens shiga/fito',
    statCost: 'Kiyasin farashi',
    actualCost: cost => `ainihin ${cost}`,
    loadingUsage: 'Ana ɗaukar amfani...',
    noUsage: period => `Ba a yi amfani ba cikin kwanaki ${period} da suka gabata.`,
    retry: 'Sake ƙoƙari',
    dailyTokens: 'Tokens na yau',
    input: 'Shiga',
    output: 'Fito',
    noDailyActivity: 'Babu wani aiki a yau.',
    topModels: 'Manyan samfura',
    noModelUsage: 'Har yanzu ba a yi amfani da samfurin ba.',
    topSkills: 'Manyan ƙwarewa',
    noSkillActivity: 'Har yanzu babu aikin ƙwarewa.',
    actions: count => `ayyuka ${count}`,
    logFile: 'Fayil ɗin rajista',
    logLevel: 'Mataki',
    logSearchPlaceholder: 'Tace layukan rajista...',
    maintenance: {
      runOps: 'Ganowa',
      doctor: 'Gudanar da likita',
      doctorDesc: 'Duba lafiyar shigarwa, saiti, da masu ba da sabis',
      securityAudit: 'Binciken tsaro',
      securityAuditDesc: 'Bincika saiti da ƙwarewa don saitin haɗari',
      backup: 'Ƙirƙiri kwafin ajiya',
      backupDesc: 'Zip saiti, tunawa, ƙwarewa, da zaman',
      debugShare: 'Rabawar debug',
      debugShareDesc: 'Zuba rahoton da aka ɓoye + rajista, sami hanyoyin raba (yana cire kansa a cikin 6h)',
      debugShareRunning: 'Ana zuba rahoton debug...',
      debugShareLinks: 'Hanyoyin raba',
      debugShareFailed: 'Rabawar debug ta gaza',
      copyLink: 'Kwafi hanyar haɗi',
      linkCopied: 'An kwafa link',
      curator: 'Mai kula da ƙwarewa',
      curatorDesc: 'Binciken baya da ke adana ƙwarewar da agent ya ƙira waɗanda suka daɗe',
      curatorPaused: 'An dakatar',
      curatorActive: 'Aiki',
      curatorDisabled: 'An hana',
      curatorLastRun: when => `An gudanar da shi na ƙarshe ${when}`,
      curatorNeverRan: 'Bai taɓa gudana ba',
      pause: 'Dakatar',
      resume: 'Ci gaba',
      runNow: 'Gudanar yanzu',
      memoryData: 'Bayanan tunawa',
      memoryDataDesc: 'Takardun tunawa na haihuwa da aka ƙara kowane zaman',
      memoryProvider: name => `Mai ba da sabis mai aiki: ${name}`,
      builtinMemory: 'na haihuwa',
      memoryFile: 'Tunawa ta Agent (MEMORY.md)',
      userFile: 'Bayanin mai amfani (USER.md)',
      bytes: size => size,
      empty: 'boshi',
      resetMemory: 'Sake saita tunawa',
      resetUser: 'Sake saita bayanin',
      resetAll: 'Sake saita dukkansu',
      resetConfirm: target => `A goge ${target}? Ba za a iya soke wannan ba.`,
      resetDone: files => `An goge ${files}.`,
      resetFailed: 'Sake saita tunawa ya gaza',
      actionStarted: name => `${name} ya fara — ana bibiyar rajista...`,
      actionFailed: name => `${name} ya kasa farawa`,
      running: 'Ana gudana...',
      viewLog: 'Rubutun aiki'
    }
  },
  profiles: {
    default: 'tsoffa',
    env: 'yanayi',
    defaultBadge: 'Tsoffa',
    rename: 'Canza suna',
    renameMenu: 'Canza suna…',
    editSoul: 'Edita SOUL.md…',
    copySetup: 'Kwafi saiti',
    copying: 'Ana kwafi...',
    modelLabel: 'Tsarin AI',
    skillsLabel: 'Kayan aiki',
    notSet: 'Ba a seti ba',
    soulDesc: 'Umarnin tsarin prompt da mutum da aka haɗa cikin wannan bayanin.',
    soulOptional: 'na dama',
    soulPlaceholderCloned: 'a kwafi',
    soulPlaceholderEmpty: 'karari',
    unsavedChanges: 'Canje ba tare da adana ba',
    loadingSoul: 'Ana loading SOUL.md...',
    emptySoul: 'SOUL.md babu komai — fara da rubutun mutum...',
    saving: 'Ana adana...',
    saveSoul: 'Adana SOUL.md',
    deleteTitle: 'Soke bayanin?',
    deleteDescPrefix: 'Za a soke',
    deleteDescMid: 'kuma a cike',
    deleteDescSuffix: 'directory. Ba za iya komawa ba.',
    deleting: 'Ana soke...',
    createDesc: 'Bayanin ayyuka masu zaman kansu ne na OpenAmer: kowane yana da saƙoƙari, kayan aiki, da SOUL.md.',
    nameLabel: 'Suna',
    cloneFrom: 'Kwafi daga',
    cloneFromNone: 'Babakone (karari)',
    cloneFromDesc: 'Zai kwafi saƙoƙari, kayan aiki, da SOUL.md daga bayanin da aka zaɓi.',
    cloneFromDefault: 'Kwafi daga tsoffa',
    cloneFromDefaultDesc: 'Za kwafi saƙoƙari, kayan aiki, da SOUL.md daga bayanin tsoffa.',
    nameRequired: 'Ana buƙatar suna.',
    creating: 'Ana ƙirƙira...',
    createAction: 'Ƙirƙiri bayanin',
    renameTitle: 'Canza suna bayanin',
    renameDescPrefix: 'Canza suna ya sabunta kundin bayanin da duk wrapper scripts a cikin',
    renameDescSuffix: '.',
    newNameLabel: 'Suna sabo',
    renaming: 'Ana canza suna...',
    close: 'Rufe martaba',
    nameHint: 'Ƙananan haruffa, lambobi, hyphens, da underscores. Dole ne ya fara da harafi ko lamba.',
    title: 'Martaba',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Nemi martaba...',
    loading: 'Ana ɗora martaba...',
    newProfile: 'Sabon martabi',
    allProfiles: 'Duk martaba',
    showAllProfiles: 'Nuna duk martaba',
    switchToProfile: name => `Canza zuwa ${name}`,
    manageProfiles: 'Gudanar da martaba…',
    actionsFor: name => `Ayyuka don ${name}`,
    color: 'Launi…',
    colorFor: name => `Launi don ${name}`,
    setColor: color => `Saita launi ${color}`,
    autoColor: 'Atomatik',
    noProfiles: 'Babu martaba har yanzu.',
    selectPrompt: 'Zaɓi martabi don duba bayanansa.',
    refresh: 'Sabunta martaba',
    refreshing: 'Ana sabunta martaba',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Tambayar tsarin / mutumci don wannan profile.
Barin fanko don adana ${mode} tsoho.`,
    invalidName: hint => `Sunan ba daidai ba. ${hint}`,
    created: 'An ƙirƙiri martabi',
    renamed: 'An canza sunan martabi',
    deleted: 'An share martabi',
    setupCopied: 'An kwafi umarnin saitin',
    soulSaved: 'An ajiye SOUL.md',
    failedLoad: 'Ba a iya loda profiles ba',
    failedDelete: 'Ba a iya goge profile ba',
    failedCopy: 'Ba a iya kwafe umarnin saitin ba',
    failedLoadSoul: 'Ba a iya loda SOUL.md ba',
    failedSaveSoul: 'Ba a iya adana SOUL.md ba',
    failedCreate: 'Ba a iya ƙirƙira profile ba',
    failedRename: 'Ba a iya sake suna profile ba'
  },
  cron: {
    blueprints: {
      emptyTitle: 'Babu tsari da ke dawo',
      emptyDesc: 'Babun tsarin sar kwakarao a bayan gaba.',
      tab: 'Zane-zane',
      startFrom: 'Fara daga',
      custom: 'Na musamman',
      subtitle: 'Atomatik na shiri',
      dialogDesc: 'Cika bayanan kuma tsara shi.',
      scheduleIt: 'Tsara shi',
      scheduling: 'Ana tsara...',
      scheduled: 'An tsara zane',
      loading: 'Ana ɗaukar zane-zane...',
      failedLoad: 'An gaza ɗaukar zane-zane'
    },
    scheduleHints: {
      'every-15-minutes': 'Kowane minti 15',
      custom: 'Cron syntax ko kalmomai na yawa',
      daily: 'A kowace rana da karfe 9:00 AM',
      weekdays: "Daga Litinin zuwa Juma'a da karfe 9:00 AM",
      weekly: 'A kowace Litinin da karfe 9:00 AM',
      monthly: 'A ranar farko na kowace wata da karfe 9:00 AM',
      hourly: 'A farkon kowace awa'
    },
    days: {
      '0': 'Alada',
      '1': 'Alhatsi',
      '2': 'Talata',
      '3': 'Alaraba',
      '4': 'Alhami',
      '5': "Juma'a",
      '6': 'Sanda',
      '7': 'Alada'
    },
    topOfHour: "A kowane sa'a na farko",
    newCron: 'Sabuwar cron',
    emptyDescNew:
      'Tsara prompt don ya gudare ta cron expression. OpenAmer zai gude shi ya kuma iska da sakamako zuwa wanda ka zaɓi.',
    emptyDescSearch: 'Gwada wanda aka nuna.',
    emptyTitleNew: 'Babu ayyuka da aka tsara tukuna',
    emptyTitleSearch: 'Babban dawatawa',
    last: 'Karshe:',
    next: 'Na gaba:',
    noRuns: 'Babu runs tukuna',
    manage: 'Gude',
    showRuns: 'Nuna runs',
    hideRuns: 'ɓoye runs',
    runHistory: 'Tarihin runs',
    actionsTitle: 'Ayyuka na cron',
    resume: 'Sake cron',
    pause: 'Daina cron',
    resumeTitle: 'Sake',
    pauseTitle: 'Daina',
    triggerNow: 'Gudare yanzu',
    edit: 'Gyara cron',
    deleteTitle: 'A share cron job ne?',
    deleteDescPrefix: 'Wannan zai kama',
    deleteDescSuffix: 'gaba dai. Zai tsaya ya kunna kawai nan take.',
    deleting: 'Ana share...',
    resumed: 'An sake cron',
    paused: 'An daina cron',
    triggered: 'An kunna cron',
    deleted: 'An share cron',
    created: 'An ƙirƙiri cron',
    updated: 'An sabunta cron',
    close: 'Rufe cron',
    title: 'Ayyuka da aka tsara',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Bincika ayyukan cron...',
    loading: 'Ana loda ayyukan cron...',
    states: {
      enabled: 'a kunna',
      scheduled: 'an tsara',
      running: 'yana gudana',
      paused: 'an dakatar',
      disabled: 'an kashe',
      error: 'kurakurai',
      completed: 'an kammala'
    },
    deliveryLabels: {
      local: 'Wannan tebur',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imel'
    },
    scheduleLabels: {
      daily: 'A kowace rana',
      weekdays: 'Ranakun aiki',
      weekly: 'A kowace mako',
      monthly: 'A kowace wata',
      hourly: 'A kowace awa',
      'every-15-minutes': 'Kowane mintuna 15',
      custom: 'Na musamman'
    },
    dayFallback: value => `rana ${value}`,
    everyDayAt: time => `Kowane rana a ${time}`,
    weekdaysAt: time => `Ranar aiki a ${time}`,
    everyDayOfWeekAt: (day, time) => `Kowane ${day} a ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Kowane wata a rana ${dayOfMonth} a ${time}`,
    everyHourAt: minute => `Kowane awa a :${minute}`,
    actionsFor: title => `Ayyuka don ${title}`,
    failedLoad: 'An gaza kwashe cron jobs',
    failedUpdate: 'An gaza sabunta cron job',
    failedTrigger: 'An gaza ƙaddamar da cron job',
    failedDelete: 'An gaza goge cron job',
    failedSave: 'An gaza ajiye cron job',
    editTitle: 'Gyara cron job',
    createTitle: 'Sabon cron job',
    editDesc: 'Sabunta jadawalin, shawara, ko manufar isarwa. Canje-canje suna aiki a gaba.',
    createDesc:
      'Tsara umarni don ya gudana da kansa. Amfani da syntax na cron ko magana ta halitta kamar "kowan minti 15".',
    nameLabel: 'Suna',
    namePlaceholder: 'Bayanin safe',
    promptLabel: 'Umarni',
    promptPlaceholder: 'Takaita tattaunawar Slack na da ban karanta ba, kuma aika mini manyan 5 ta imel...',
    frequencyLabel: 'Yawan',
    deliverLabel: 'Kaika zuwa',
    deliverNeedsHomeChannel: 'sanya channel na gida farko',
    modelLabel: 'Samfuri',
    modelDefault: 'Na asali (samfuri na duniya)',
    customScheduleLabel: 'Tsari na musamman',
    customPlaceholder: '0 9 * * * ko ranakun aiki a karfe 9 na safe',
    customHint: 'Jumlar Cron, ko jumullai kamar "kowan sa\'a" ko "ranakun aiki a karfe 9 na safe".',
    optional: 'Zaɓi',
    promptRequired: 'Umarni ya wajaba.',
    promptScheduleRequired: 'Umarni da tsari sun wajaba.',
    scheduleRequired: 'Tsari ya wajaba.',
    scriptOnlyEditHint: 'Aikin Script kawai (ba tare da umarnin AI ba). Aikin id:',
    saveChanges: 'Ajiye canje-canje',
    createAction: 'Ƙirƙiri cron',
    tabs: {
      jobs: 'Ayyuka',
      blueprints: 'Zane-zane'
    },
    runOk: 'To',
    runFailed: 'Ya gaza'
  },
  artifacts: {
    search: 'Nemo abubuwa...',
    refresh: 'Sake kunna abubuwa',
    refreshing: 'Ana sake kunna abubuwa',
    indexing: 'Ana gindexa abubuwan zamani na kwanan nan',
    tabAll: 'Duka',
    tabImages: 'Hotuna',
    tabFiles: 'Fayiloli',
    tabLinks: 'Mahaɗa',
    noArtifactsTitle: 'Babun abubuwa da aka samu',
    noArtifactsDesc: 'Hotuna da fayilolin da aka ƙiraye za bayyana a nan kamar yadda zamani ke samar da su.',
    failedLoad: 'Abubuwa sun gaza load',
    openFailed: 'Buɗewa ya gaza',
    itemsImage: 'hotuna',
    itemsLink: 'mahaɗa',
    itemsFile: 'fayiloli',
    itemsGeneric: 'abubuwa',
    zero: '0',
    colTitleLink: 'Takenin mahaɗi',
    colTitleFile: 'Suna',
    colTitleDefault: 'Takeni / suna',
    colLocationLink: 'URL',
    colLocationFile: 'Hanya',
    colLocationDefault: 'Wuri',
    colSession: 'Zamani',
    kindImage: 'hoto',
    kindFile: 'fayil',
    kindLink: 'mahaɗi',
    chat: 'Tattaunawa',
    copyUrl: 'Kwafi URL',
    copyPath: 'Kwafi hanya',
    rangeOf: (start, end, total) => `${start}-${end} cikin ${total}`,
    goToPage: (itemLabel, page) => `Je zuwa ${itemLabel} shafi na ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Sabin zamani',
      skills: 'Iyaluwa',
      messaging: 'Saƙo',
      artifacts: 'Abubuwa'
    },
    searchAria: 'Nemo zamani',
    searchPlaceholder: 'Nemo zamani…',
    clearSearch: 'Tsab da nemo',
    results: 'Nase',
    projects: {
      reveal: 'Nuna cikin babba fayil',
      copyPath: 'Kwafi adireshi',
      removeFromSidebar: 'ɓoye daga gefar shafi',
      createFailed: 'Ba a iya ƙirƙira aiki ba',
      staleBackend:
        'Sabunta bayanan OpenAmer don ƙirƙira ayuka — bayan gari ɗinka yana da shekaru da wannan app ɗin tebur (Saituna → Sabuntawa → Bayan gari).',
      deleteConfirm:
        'Wannu zai ɓoye aikin da aka ajiye daga OpenAmer. Fayiloli, repo na git, da binci ayuka za su kashe ba tare da canza ba.',
      startWork: 'Binci aiki sabo',
      newWorktreeTitle: 'Binci aiki sabo',
      newWorktreeDesc: 'Suna reshe don wannan binci aiki.',
      branchPlaceholder: 'misali: my-feature',
      baseBranchPlaceholder: 'Nemo reshe…',
      baseBranchNone: 'Babba reshe aka same',
      startWorkFailed: 'Ba a iya ƙirƙira binci aiki ba',
      convertBranch: 'Canza reshe…',
      convertBranchTitle: 'Canza reshe',
      convertBranchDesc: 'Buɗe reshe da aka zaɓi, ko ƙirƙira binci aiki don reshe da keƙewa.',
      convertBranchPlaceholder: 'Nemo reshe…',
      convertBranchInstead: 'Canza reshe da yake',
      branchOpenExisting: 'buɗe',
      branchSwitchHome: 'canza gida',
      branchCreateWorktree: 'binci aiki sabo',
      branchesLoading: 'Ana loading reshe…',
      noBranches: 'Babba reshe aka same',
      removeWorktree: 'Ƙaɗe binci aiki',
      removeWorktreeFailed: 'Ba a iya ƙaɗe binci aiki ba (canje-canjen da ba a committing ba?)',
      removeWorktreeConfirm:
        'Ƙaɗe shi daga git (yana ɓoye babba fayil na binci aiki; reshe zai tsaya), ko kawai ɓoye su daga gefar shafi ka bar binci aiki a kan diski.',
      removeWorktreeDirty:
        'Wannan binci aiki yana da canje-canjen da ba a committing ba. Ka tilɣe ƙaɗe shi (yana ɓatar da canje-canjen), ko kawai ɓoye su daga gefar shafi ka bar shi a kan diski.',
      forceRemove: 'Tilɣe ƙaɗe',
      back: 'Duk ayuka',
      sectionLabel: 'Ayyuka',
      newButton: 'Sabon aiki',
      createTitle: 'Sabon aiki',
      createDesc: 'Sanya wa wurin aiki suna ka ƙara ɗaya ko fiye da folders.',
      renameTitle: 'Canza sunan aiki',
      addFolderTitle: 'Ƙara folder',
      namePlaceholder: 'misali Skunkworks',
      foldersLabel: 'Manyan fayiloli',
      ideaLabel: "Ra'ayi",
      ideaPlaceholder: 'Wannan aiki yana da alaka da me? (an ajiye shi a IDEA.md)',
      ideaGenerate: "Samar da ra'ayi",
      ideaGenerating: 'Ana samarwa…',
      ideaShuffle: 'Gauraya samfura',
      noFolders: 'Har yanzu ba a ƙara folder ɗaya ba.',
      addFolder: 'Ƙara folder',
      primaryBadge: 'na farko',
      removeFolder: 'Cire',
      create: 'Ƙira',
      menu: 'Ayyukan aikin',
      menuRename: 'Canza suna',
      menuAppearance: 'Bayyanar',
      noColor: 'Babu launi',
      menuAddFolder: 'Ƙara folder',
      menuSetActive: 'Saita mai aiki',
      menuDelete: 'Share',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Buɗe ${label}`,
      reorder: label => `Sake jera ${label}`,
      toggle: label => `Nuna/ɓoye zaman ${label}`
    },
    loading: 'Ana loading…',
    loadMore: 'Ƙara ƙari',
    row: {
      pin: 'Ƙafa',
      unpin: 'Kore ƙafa',
      copyId: 'Kwafi ID',
      export: 'Fitar',
      branchFrom: 'Reshe',
      rename: 'Suna sake',
      archive: 'Ajiva',
      newWindow: 'Taga sabo',
      hideTabBar: 'ɓoye bar na shafi',
      openInNewTab: 'Buɗe a sabo tab',
      openInSplit: 'Buɗe a rabin',
      copyIdFailed: 'Ba a iya kopye ID na zaman ba',
      sessionActions: 'Ayyukan zaman',
      sessionRunning: 'Zaman yana gudewa',
      needsInput: 'Yana buƙatar shigarwar ku',
      waitingForAnswer: 'Ana jiran amasar ku',
      finishedUnread: 'Ya kammata — an karanta',
      backgroundRunning: 'Aiki na bayan yana gudewa',
      renamed: 'An suna',
      renameFailed: 'Suna ya gaza',
      renameTitle: 'Suna zaman',
      renameDesc: 'Ba wannan hira suna mai sauƙin tunawa. Bar shi a sarari don goge.',
      untitledPlaceholder: 'Zaman babu suna',
      ageNow: 'yanzu',
      ageDay: 'r',
      ageHour: 's',
      actionsFor: title => `Ayyuka na ${title}`,
      handoffOrigin: platform => `An miƙo daga ${platform}`,
      ownedByProfile: profile => `Bayanan martaba: ${profile}`,
      untitledChat: id => `Tattaunawa ${id}`,
      ageMin: 'minti'
    },
    dateDivider: {
      today: 'Yau da farko',
      yesterday: 'Yaushe',
      thisWeek: 'Tsawon wannan makamarka',
      lastWeek: 'Makamarka',
      thisMonth: 'Tsawon wannan watan'
    },
    noMatch: query => `Babu zaman da ya dace da “${query}”.`,
    pinned: 'An ɗaure',
    sessions: 'Zama',
    cronJobs: 'Ayyukan Cron',
    groupAriaGrouped: 'Nuna zama a matsayin jeri ɗaya',
    groupAriaUngrouped: 'Rukunta zama bisa ga wurin aiki',
    showProjects: 'Nuna shirye-shirye',
    showSessions: 'Nuna zama',
    groupTitleGrouped: 'Rushe rukunin zama',
    groupTitleUngrouped: 'Rarraba bisa wurin aiki',
    allPinned: 'Dukkanin nan an dafa su. Cire dafin tattaunawa don ta nuna a baya-bayan nan.',
    shiftClickHint: 'Klik da Shift a kan tattaunawa don dafa ta',
    noWorkspace: 'Babu wurin aiki',
    noProject: 'Babu aiki',
    projectEmpty: 'Har yanzu babu zaman',
    noSessions: 'Har yanzu babu zaman',
    newSessionIn: label => `Sabon zama a ${label}`,
    showMoreIn: (count, label) => `Nuna ƙarin ${count} a ${label}`,
    loadCount: step => `Loda ƙarin ${step}`
  },
  composer: {
    message: 'Saƙo',
    placeholderStarting: 'Ana fara OpenAmer...',
    placeholderReconnecting: 'Ana sake haɗawa da OpenAmer…',
    placeholderFollowUp: 'Aika saƙo na sake',
    startVoice: 'Fara tattaunawa mai harki',
    queueMessage: 'Sanya saƙo a layawa',
    steer: 'Sarrafa tafiyar yanzu',
    stop: 'Tsaya',
    send: 'Aika',
    speaking: 'Ana magana',
    transcribing: 'Ana yin rubutanni',
    thinking: 'Ana tunani',
    muted: 'An jima',
    listening: 'Ana saurare',
    muteMic: 'Jima makrofone',
    unmuteMic: 'Kunnade makrofone',
    stopListening: 'Tsaya saurare kuma aika',
    wakingProfile: profile => `Ana tada ${profile}…`,
    newSessionPlaceholders: [
      'Me za mu gina?',
      'Ba OpenAmer aiki',
      'Me ke ranka?',
      'Bayyana abin da kake buƙata',
      'Me za mu magance?',
      'Tambayi komai',
      'Fara da manufa'
    ],
    followUpPlaceholders: [
      'Aika ƙarin saƙo',
      'Ƙara bayani',
      'Inganta buƙatar',
      'Me ke gaba?',
      'Ci gaba',
      'Ƙara zurfafawa',
      'Gyara ko ci gaba'
    ],
    stopShort: 'Daina',
    endConversation: 'Kawo ƙarshen tattaunawar murya',
    endShort: 'Ƙare',
    stopDictation: 'Daina dictation',
    transcribingDictation: 'Ana rubuta dictation',
    voiceDictation: 'Dictation na murya',
    speakReplies: 'Karanta amsoshin da baka',
    stopSpeakingReplies: 'Daina karatun mafita a baki',
    lookupLoading: 'Ana nema…',
    lookupNoMatches: 'Babu wanda ya dace.',
    lookupTry: 'Yi ƙoƙari',
    lookupOr: 'ko',
    commonCommands: 'Umurni na yau da kullum',
    hotkeys: 'Maɓallan hanya',
    helpFooter: 'bude panel ɗin cikakke · backspace rufe',
    commandDescs: {
      '/help': 'cikakken jerin umurni + maɓallan hanya',
      '/clear': 'fara sabon zama',
      '/resume': 'sake zama da ya gabata',
      '/details': 'sarrafa matakin bayanin rubutun',
      '/copy': 'kwafi zaɓi ko saƙon mataimaki na ƙarshe',
      '/quit': 'fita daga openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'nufin takardu, foldoji, urls, git',
      'composer.slash': 'palette na umurnin slash',
      'composer.help': 'wannan taimako mai sauri (delete don rufe)',
      'composer.sendNewline': 'aika · Shift+Enter don layi mai zuwa',
      'composer.sendQueued': 'aika juyi na gaba a cikin jera',
      'keybinds.openPanel': 'dukan gajerun hanyoyin keyboard',
      'composer.cancel': 'rufe taga mai fitowa · soke aiwatarwa',
      'composer.history': 'kewaya taga mai tasowa / tarihi'
    },
    attachUrlTitle: 'Haɗa URL',
    attachUrlDesc: 'OpenAmer zai ɗauko shafin ya haɗa shi a matsayin mahalli don wannan saƙon.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Saka cikakken URL, misali ',
    attach: 'Haɗa',
    queued: count => `${count} A layi`,
    queuedPaused: count => `${count} A layi — an dakatar`,
    attachmentOnly: 'Saƙo mai abin da aka haɗa kawai',
    emptyTurn: 'Saƙo marar komai',
    attachments: count => `${count} abin da aka haɗa${count === 1 ? '' : 's'}`,
    editingInComposer: 'Ana gyarawa a filin rubutu',
    editingQueuedInComposer: 'Ana gyara saƙon da ke jira a wurin rubutu',
    queueEdit: 'Gyara',
    queueSendNext: 'Na gaba',
    queueSend: 'Aika',
    queueDelete: 'Goge',
    queueResume: 'Ci gaba',
    queueResumeTip: 'An dakata ta maɓallin Tsaya — ci gaba da aika saƙonnin da ke jira',
    queueStuckTitle: 'Ba a aika saƙon da ke jira ba',
    queueStuckBody: 'An kasa aika saƙon da ke jira akai-akai. Har yanzu yana cikin jerin jira — sake gwada aika shi.',
    previewUnavailable: 'Ba a samun samfoti',
    previewLabel: label => `Samfotin ${label}`,
    couldNotPreview: label => `An kasa nuna samfotin ${label}`,
    removeAttachment: label => `Cire ${label}`,
    dictating: 'Ana rubuta abin da ake faɗa',
    preparingAudio: 'Ana shirya sauti',
    speakingResponse: 'Amsar magana',
    readingAloud: 'Karatu da murya',
    themeSuggestions: 'Shawarwarin jigon babban kwamfuta',
    noMatchingThemes: 'Babu jigo da ya dace.',
    themeTryPre: 'Gwaji',
    themeTryPost: '.',
    attachLabel: 'Haɗa',
    files: 'Fayiloli…',
    folder: 'Folda…',
    images: 'Hotuna…',
    pasteImage: 'Daskare hoto',
    url: 'URL…',
    promptSnippets: 'Ƙananan ƙarin magana…',
    tipPre: 'Shawara: buga',
    tipPost: 'don ambaton fayiloli a cikin layi.',
    snippetsTitle: 'Ƙananan ƙarin magana',
    snippetsDesc: 'Zaɓi ƙarin magana na farko don saka cikin mai tsara.',
    dropFiles: 'Jefa fayiloli don haɗa',
    dropSession: 'Jefa don haɗa wannan tattaunawa',
    snippets: {
      codeReview: {
        label: 'Bitar lamba',
        description: 'Bincika canjin yanzu don komawa baya, yanayin iyaka da aka watsar, da gwaje-gwaje da suka ɓace.',
        text: 'Da fatan duba wannan don kuskure, regressions, da gwaje-gwaje da suka ɓace.'
      },
      implementationPlan: {
        label: 'Shirin aiwatarwa',
        description: 'Bayyana hanya kafin canza code don diff ya kasance mai da hankali.',
        text: 'Da fatan kira shirin aiwatarwa mai takaici kafin canza code.'
      },
      explainThis: {
        label: 'Ka bayyana wannan',
        description: 'Ka nuna yadda code da aka zaɓa ke aiki da kuma haɗa manyan fayiloli.',
        text: 'Da fatan ka bayyana yadda wannan ke aiki da nuna mini manyan fayiloli.'
      }
    },
    promptLab: {
      title: "Ma'askarin saƙo",
      description: 'Nemo, bincike ta batun, ko kaɗi saƙo ninka.',
      searchPlaceholder: 'Nemo saƙo',
      saved: 'Saƙo da aka adana',
      savedEmpty: 'Babu saƙo da aka adana tukuna',
      topicsTitle: 'Batuna',
      showLess: 'Nuna kaɗai',
      showMore: 'Nuna ƙari',
      filterAll: 'Duka',
      filterCore: 'OpenAmer',
      filterOwn: 'Na',
      empty: 'Babu saƙo da ya yi daidai',
      emptyHint: 'Zaɓi wata batun ko a share neman.',
      newPrompt: 'Sabin saƙo',
      newPromptTitle: 'Take',
      newPromptBody: 'Rubutun saƙo tare da [maye]',
      savePrompt: 'Adana saƙo',
      cancelPrompt: 'Soke',
      bookmark: 'Yi alamar saƙo',
      unsavePrompt: 'Cire alamar',
      removePrompt: 'Rufe saƙo',
      suggestedByCore: 'An ba da shawara ta OpenAmer',
      createdByYou: 'An ƙirƙiri da kai',
      insertHint: 'danna saƙo yana sanya shi cikin maimaitawa',
      topics: {
        analyze: 'Nazari',
        ask: 'Tambaya',
        assist: 'Taimaka',
        followUp: 'Bibiya',
        code: 'Lamba',
        create: 'Ƙirƙira',
        edit: 'Gyara',
        learn: 'Koyi',
        optimize: 'Inganta',
        personalize: 'Keɓance',
        prepare: 'Shirya',
        troubleshoot: 'Gano matsala'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Kwatanta bincike da taimakon AI da bincike na hannu don [purpose]: ƙarfi, wuraren da ba a gani, da wace hanyar ta fi a wace yanayi.',
          title: 'Kwatanta AI da bincike na hannu'
        },
        'compare-options': {
          body: "Lissafa fa'idodi da rashin amfanin [Option A] da [Option B] don [project] bisa ma'auni ɗaya, sannan ba da shawara ɗaya tare da dalili.",
          title: 'Auna zaɓi A da B'
        },
        'compare-history': {
          body: 'Kwatanta yadda [projects or approaches] suka yi a [time range] kuma fitar da darussan da har yanzu suka dace.',
          title: 'Kwatanta aikin da ya gabata'
        },
        'summarize-differences': {
          body: 'Taƙaita manyan bambance-bambance tsakanin [tool 1] da [tool 2] don [use case] a tebur: iyawa, kuɗi, ƙoƙari, haɗari.',
          title: 'Taƙaita bambance-bambancen kayan aiki'
        },
        'root-cause': {
          body: 'Bincika [symptom] ka raba ainihin sanadi da tasirin gefe. Ga kowane zato, ambaci gwajin da zai karyata shi.',
          title: 'Raba sanadi da alama'
        },
        'measure-claim': {
          body: "Da'awata ita ce [claim]. Ayyana ainihin ma'aunin da zai tabbatar ko karyata ta, sannan gudanar da shi ka bayar da lambar.",
          title: "Maida da'awa zuwa ma'auni"
        },
        'clarify-scope': {
          body: 'Kafin ka aiwatar da [task], tambaye ni tambayoyi biyar da amsoshinsu za su fi canza ƙira.',
          title: 'Fayyace kafin ginawa'
        },
        'challenge-assumptions': {
          body: 'Ƙirga duk hasashe da wannan tsari ke yi game da [area]. Ka yi alamar ko an tabbatar da su ko kuma kuma gaskiya ne kawai.',
          title: 'Bayyana hasashe da aka ɓoye'
        },
        'whats-missing': {
          body: 'Me ya rage a nan don a kira [goal] an kammala? Ka yi sunan babuwa cikin tabbaci, gwaji, takardarai da sarrafa kuskure kowane a cikin su.',
          title: 'Me ya rage yanzu'
        },
        'decision-record': {
          body: "Ƙirga taƙaitaccen bayanin shawara don [decision]: mahalli, zaɓo da aka yi la'akari da su, shawara, sakamako, da abin da zai janye shi.",
          title: 'Ƙirga bayanin shawara'
        },
        'second-opinion': {
          body: 'Yi aiki mai skepticismu a matsayin mai bita na [plan or code]. Ina ka zarge zai karya farko, kuma me shi ne mafi arfi tsaro a kagainst haka?',
          title: 'Samu wata shawara ta biyu'
        },
        'plan-my-day': {
          body: 'Tsara aikin da yake buɗe a wannan aiki ta hanyar tasiri, ka zaɓi abin da guda da yake buƙatar yi a yau, tare da dalilin kowane.',
          title: 'Tsara yawa'
        },
        'summarize-thread': {
          body: 'Taƙaƙa wannan tattaunawa: shawara da aka yi, tambayoyi da ke buɗe, da abin da zai faru na gaba. Ka tsayayin karkashin kalmomi 150.',
          title: 'Taƙaƙa wannan zance'
        },
        'draft-reply': {
          body: 'Ƙirga amsa ga [message] a cikin muryar ta: gajeren, gaskiya, babu mai cike. Ka yi sunan abin da guda na yi buƙatar daga su.',
          title: 'Ƙirga amsa'
        },
        checklist: {
          body: 'Juya [goal] cikin lissafin bita da aka tsara, tare da mataki na tabbaci ga kowane abu, don babu wani abu da za a iya nuna an kammala ba tare da tabbaci.',
          title: 'Juya wannan cikin lissafin bita'
        },
        'meeting-notes': {
          body: 'Juya waɗannan bayanai cikin ayyuka tare da mai mallake da mataki na gaba, sannan ka yi lissafin abin da har yanzu ba a shawara ba.',
          title: 'Bayanai zuwa ayyuka'
        },
        'resume-work': {
          body: 'Karanta yanayin wannan aiki a yanzu ka kuma gaya mini cikin gaskiya inda muka tsaya, abin da aka tabbatar da shi, da mataki na gaba.',
          title: 'Ci gaba daga inda muka tsaya'
        },
        'find-open-todos': {
          body: 'Bincike wannan aiki don TODO, FIXME da kogaye da lambar da ba a kammala ba, sannan ka ranka su ta hanyar hatsari idan an bar su.',
          title: 'Nemo ƙarƙashin aiki'
        },
        'recap-session': {
          body: 'Bayaƙa wannan taron karshe a kan [topic]: me ya canza a diski, me aka yi shawara kawai, da abin da har yanzu yana buƙatar tabbaci.',
          title: 'Bayaƙa wannan taron karshe'
        },
        'catch-up-changes': {
          body: 'Nuna mini abin da ya canza a wannan repo tun [date or commit] ka kuma bambanta canje-jin ayyawa da sake ginawa da tsarin kalmomi.',
          title: 'Bita kan canzawa'
        },
        'restore-context': {
          body: "Ƙirgina yanayin na don [task] daga ma'aji da bayanan: abin da yake yi, yadda ake gwada shi, da inda yake sauƙaƙe.",
          title: 'Sau da yanayin na'
        },
        'code-review': {
          body: 'Bita canza na yanzu don regressions, edge cases da aka manta da su, da kuma gwaje da suka manta. Ka ba da rahotanni ta tsayin da aka bambanta, tare da fayil da layin.',
          title: 'Bita lambar'
        },
        'implementation-plan': {
          body: 'Rubuta wata short plan na shigar hannu kafin ka taba lambar: fayilo, tsari na canzawa, hadari, da yadda ake tabbatar da kowane mataki.',
          title: 'Plan na shigar hannu'
        },
        'explain-this': {
          body: 'Bayyana yadda wannan ke aiki ka kuma nuna mini fayilo mabuya: mabuɗin shiga, tafiyar bayanai, da wannan da ba a gani ba.',
          title: 'Bayyana wannan lambar'
        },
        'write-tests': {
          body: 'Rubuta gwaje da wannan canza yake manta da su, ciki da wanda yake gaza kafin gyara. Ka gude su ka nuna fitar.',
          title: 'Rubuta gwaje da suka manta'
        },
        'find-bug': {
          body: 'Nemo dalilin [symptom]. Ka tsayar da wata hasashe a kowane lokaci, ka tabbatar ko ka kama ta da measurement, sannan ka canza lambar.',
          title: 'Nemo kuskure'
        },
        'tighten-diff': {
          body: 'Ka rage wannan canza zuwa mafi karamin diff da ke warar da matsayi. Ka lissabi abin da za ka bar shi da dalili.',
          title: 'Ka sami diff aƙaƙa'
        },
        'scaffold-feature': {
          body: 'Ƙirgina [feature] daga karkashin zuwa sama: tsarin bayanai, mabuɗin shiga, gwaje da takardar. Ka ambata kowane fayil da ka ƙirgiri.',
          title: 'Ƙirgina wata sabuwa'
        },
        'write-readme': {
          body: 'Rubuta README don wannan aiki: abin da yake yi, yadda ake gude shi, yadda ake tabbatar da yake aiki, da iyakar da aka sani.',
          title: 'Rubuta README'
        },
        'api-endpoint': {
          body: 'Ƙara endpoint don [resource]: hanya, tabbatarwa, yanayi na kuskure da gwaje kowane hali. Ka bi tsaro da yake.',
          title: 'Ƙara endpoint'
        },
        'ui-component': {
          body: 'Ƙirgina [component] da abubuwa da ke akwai: yanayi na loading, babu komai, kuskure da cike, tare da damar keyboard.',
          title: 'Ƙirgina UI component'
        },
        'sample-data': {
          body: 'Ƙirgina bayanan gwaji don [entity]: 20 shafi da ke nuna edge cases da UI do ta tsare.',
          title: 'Ƙirgina bayanan gwaji'
        },
        'rename-across': {
          body: 'Canja [old name] zuwa [new name] a kowane wuri da ake amfani da shi, ciki har da gwaje-gwaje, takardu da saituna. Nuna jerin kafin gyara.',
          title: 'Canja a dukkan lambar'
        },
        'extract-function': {
          body: 'Fitar da [block] zuwa aikin da aka ba da suna tare da gwaji. Riƙe halayen daidai kuma bayyana dalilin sunan.',
          title: 'Fitar da aiki'
        },
        'migrate-api': {
          body: 'Motsa [call site] zuwa [new API]. Jerin duk bambance-bambancen halaye da kuma rufe kowannensu da gwaji.',
          title: 'Motsa zuwa sabon API'
        },
        'update-deps': {
          body: 'Sabunta [dependency] zuwa sabon sigar da ta dace, gudanar da gwaje-gwaje, kuma bayar da rahoto abin da ya lalace tare da bambanci da ya gyara.',
          title: 'Sabunta dependencies'
        },
        'format-pass': {
          body: 'Gudanar da mai tsara kan [path] a matsayin canji daban don canji na gaba ya zama mai karantawa. Nuna cewa bambanci ne kawai na tsara.',
          title: 'Gudanar da mai tsara kawai'
        },
        'tour-codebase': {
          body: 'Bada mini tafiya ta karanta wannan lambar: fayilolin biyar da suka fi bayyana, a tsari daidai, da jimla guda ɗaya kowanne.',
          title: 'Bincika lambar'
        },
        'teach-concept': {
          body: 'Ilimi [concept] daga abin da na sani game da [related thing], tare da misali guda da kuma fargaba.',
          title: "Ilimi ma'anar"
        },
        'trace-dataflow': {
          body: 'Bin [value] daga inda ya shiga tsarin zuwa inda aka adana da nuna. Saka sunan kowanne mataki ta fayil da aiki.',
          title: 'Bin jigilar bayanai'
        },
        'quiz-me': {
          body: 'Tambaye ni game da [topic] da tambayoyi biyar masu tsanani, sannan bayyana waɗanda ban gane ba.',
          title: 'Tambaye ni'
        },
        'reading-list': {
          body: 'Bada mini jerin karatu mai gajeren kan [topic]: tushen farko, ga kowanne abin da yake amsa da abin da ba ya amsa.',
          title: 'Kirkiri jerin karatu'
        },
        'profile-hotpath': {
          body: 'Bincika [path or function] da saka sunayen uku mafi tsada tare da lambobi. Kada ka canza komai har sai an maimaita auna.',
          title: 'Bincika hanyar zafi'
        },
        'reduce-tokens': {
          body: 'Rage kudin token na [prompt or request] da rabi ba tare da rasa bangarorin da ke canza amsa ba. Nuna kafin da bayan.',
          title: 'Rage kudin token'
        },
        'cache-plan': {
          body: 'Zana cache don [call]: maɓalli, kawarwa, haɗarin tsufa da gwaji da ke tabbatar da ba a iya karanta tsoho ba.',
          title: 'Ƙara cache'
        },
        'query-tuning': {
          body: 'Ƙa [query] sauri ka nuna tsarin da kuma bayan. Idan tsarin bai canza ba, faɗa haka ka tsaya.',
          title: 'Gyara query'
        },
        'bundle-size': {
          body: 'Bayyana abin da ya sa [bundle] ya girma da [size] ka kuma yaɗe shi ba tare da canza hankali. Ka tabbatar bambancin size.',
          title: 'Ƙaƙƙara bundle'
        },
        'set-tone': {
          body: 'Daga yanzu ka amsa cikin [tone, e.g. blunt and short]. Ka riƙe lambobi da commits a cikin Turanci.',
          title: 'Seta ton'
        },
        'set-format': {
          body: 'Amsa da sakamako da farko, sannan aƙalla layin tallafi uku. Babu preamble, babu taƙaitaccen bayan.',
          title: 'Seta tsarin amsa'
        },
        'define-boundaries': {
          body: 'Ka tuna wannan doka don wannan aiki: koyaushe [do this], kada taɓa [do that]. Ka yi amfani da su ba tare da sake tambaya ba.',
          title: 'Ƙayyade abin da za ka yi da abin da ba za ka yi ba'
        },
        'remember-context': {
          body: "Ka adana wannan a matsayin bayanan da ke tsaye: [fact]. Ka yi amfani da shi a sa'oƙin da ke zuwa ba tare da tambaya ba.",
          title: 'Ka tuna wannan bayanai'
        },
        'explain-my-style': {
          body: 'Karanta saƙoƙina na ƙarshe ka bayyana salon aiki na cikin maki 5, sannan ka faɗa abin da kake buƙatar canza don ya dace da shi.',
          title: 'Karanta salon aiki na'
        },
        'release-checklist': {
          body: 'Rubuta checklist na sanya [version]: abin da aka tabbatar, abin da za a fita da shi, abin da za a sanar, da mai kunna rollback.',
          title: 'Checklist na sanya'
        },
        'migration-plan': {
          body: 'Rubuta tsarin hijira [change]: tsayin mataki, abin da za a iya gudu sau biyu cikin lafiya, da yadda za ka tabbatar kowane mataki.',
          title: 'Tsarin hijira'
        },
        'test-plan': {
          body: 'Rubuta tsarin gwaji [feature]: shakawata da ke da muhimmanci, gwaji daya kowane, da wanda za ka fara da shi.',
          title: 'Tsarin gwaji'
        },
        'risk-register': {
          body: 'Ƙayyade risk [plan] tare da yiwuwa, tasiri da mafi ƙananin alamar gaggawa kowane.',
          title: 'Bayanin risk'
        },
        'rollback-plan': {
          body: 'Rubuta tsarin rollback [change]: mataki na daidai na komawa, bayanan da doke yaƙe, da yadda za ka tabbatar rollback ya yi nasara.',
          title: 'Tsarin rollback'
        },
        'debug-repro': {
          body: 'Gina mafi ƙanƙanin sake haifuwar [bug] kuma nuna yana gazawa. Babu gyara kafin sake haifuwar ta zama abin dogaro.',
          title: 'Gina sake haifuwa'
        },
        'read-stacktrace': {
          body: 'Karanta wannan bin diddigin tari, ambaci firam ta farko da ta namu, kuma faɗi yanayin da lambar take a wannan lokacin.',
          title: 'Karanta bin diddigin tari'
        },
        'flaky-test': {
          body: 'Gano dalilin da [test] yake rashin daidaito: lokaci ne, yanayin da aka raba ne ko muhalli? Bayar da shaida, sannan gyara tushen.',
          title: 'Daidaita gwajin da ba shi da daidaito'
        },
        'env-diff': {
          body: 'Kwatanta muhallin da [thing] ke aiki da wanda yake gazawa: sigogi, hanyoyi, masu canjin muhalli, izini.',
          title: 'Kwatanta muhallai'
        },
        'recover-state': {
          body: 'Wannan yanayin ya lalace: [symptom]. Gano abin da har yanzu yake lafiya, yi masa ajiya, sannan gyara da mataki ɗaya mai iya tabbatarwa a lokaci ɗaya.',
          title: 'Maido da yanayin da ya lalace'
        }
      }
    }
  },
  install: {
    tokenTitle: 'Token na zaman',
    tokenDesc: 'Manna token na zaman daga fayil .env na gateway mai nisa.',
    pasteSessionToken: 'Manna token na zaman',
    incompleteSignInTest: 'Yi sauki kafin ka gwada wannan gateway da OAuth ke tare da shi.',
    incompleteTokenTest: 'Shigar da token na zaman kafin ka gwada wannan gateway.',
    testConnection: 'Gwada haɗawa',
    applyRemote: 'Aiki da sake haɗawa',
    backToSetup: 'Baya',
    failedTitle: 'Shigarwa ya gaza',
    settingUpTitle: 'Saitin OpenAmer Agent',
    finishingTitle: 'Ana kammawa',
    failedDesc:
      'Wani mataki na shigarwa ya gaza. A Windows, wannan na iya farawa idan wataƙoƙo OpenAmer CLI ko OpenAmer desktop tana gudana. Daga duk OpenAmer da ke gudana, sannan ka sake gwadawa. Duba bayanai ko log na desktop don transcript cikin duka.',
    activeDesc:
      'Wannan saiti na sau daɗawa ne. Installer na OpenAmer yana saukewa da dependencies kuma yana saita wayinka. Shigarwa na gaba da za saƙo wannan mataki.',
    fetchingManifest: 'Ana karɗar da manifest na installer...',
    error: 'Kuskure',
    hideOutput: 'ƨoye fitar da installer',
    showOutput: 'Nuna fitar da installer',
    noOutput: 'Bai yi fitar ba tukuna.',
    cancelling: 'Ana cancel...',
    cancelInstall: 'Jama shigarwa',
    transcriptSaved: 'An save transcript cikin duka a',
    copiedOutput: 'An.Copy!',
    copyOutput: 'Copy fitarwa',
    reloadRetry: 'Sake load da gwadawa',
    stageStates: {
      pending: 'Jira',
      running: 'Ana shigarwa',
      succeeded: 'An gama',
      skipped: 'An watsar',
      failed: 'Bai yi nasara ba'
    },
    oneTimeTitle: 'OpenAmer yana buƙatar shigarwa ɗaya kawai',
    unsupportedDesc: platform =>
      `Ba a samun shigarwa ta atomatik a buɗewar farko a kan ${platform} tukuna. Buɗe Tashar umarni ka gudanar da umarnin da ke ƙasa, sannan ka sake buɗe wannan manhaja. Buɗewa na gaba za su tsallake wannan mataki.`,
    installCommand: 'Umarnin shigarwa',
    copyCommand: 'Kwafi umarni',
    viewDocs: 'Duba takardun shigarwa',
    installTo: 'Zai shigar zuwa',
    retryAfterRun: 'Na gudanar da shi -- sake ƙoƙari',
    setupChoiceTitle: 'Saita OpenAmer Desktop',
    setupChoiceDesc: 'Haɗa wannan app ƙofar OpenAmer da kake gudanarwa, ko shigar OpenAmer a kan wannan kwamfuta.',
    connectExistingTitle: 'Haɗa zuwa OpenAmer da ake da shi',
    connectExistingShort: 'Haɗa da ake da shi',
    connectExistingDesc: 'Amfani da backend nesa da session token ko browser sign-in. Babu shigarwa na gida zai fara.',
    installLocalTitle: 'Shigar OpenAmer a gida',
    installLocalDesc:
      'Download OpenAmer, ƙirƙiri Python environment ɗinsa, da gudanar da backend a kan wannan kwamfuta.',
    localStartUnavailable: 'Shigarwar gida ba ta iya farawa. Sake fara OpenAmer Desktop da sake ƙoƙari.',
    remoteSetupTitle: 'Haɗa zuwa OpenAmer da ake da shi',
    remoteSetupDesc: 'Shigar URL ɗinku na ƙofa. OpenAmer Desktop zai gano ko yana buƙatar token ko browser sign-in.',
    remoteUrlTitle: 'URL na ƙofa',
    remoteUrlDesc: 'Amfani da base URL na ƙofar OpenAmer, gami da https:// lokacin da yake nesa.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Ana gano tabbatar da gateway...',
    probeError: 'Bai iya isa gateway OpenAmer ba.',
    identityProvider: 'mai ba da asalin ka',
    authTitle: 'Tabbatar da asali',
    authNeedsOauth: provider => `Shiga da ${provider} kafin gwada wannan ƙofa.`,
    authSignedIn: 'An kammala shiga browser.',
    connected: 'An haɗa',
    signIn: 'Shiga',
    signInWith: provider => `Shiga da ${provider}`,
    enterUrlFirst: 'Fara shigar da URL ta gateway.',
    signInIncomplete: 'Tagar shiga ta rufe kafin tabbatar da asali ya kammala.',
    testSucceeded: (baseUrl, version) => `An haɗa zuwa ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `An kammala matakai ${completed} cikin ${total}`,
    currentStage: stage => ` -- yanzu: ${stage}`,
    lines: count => `Layi ${count}${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Bari mu saita ka da OpenAmer Agent',
    headerDesc: 'Haɗa mai samar da model don fara hira. Yawancin zaɗo suna buƙatar click kawai.',
    preparingInstall: 'OpenAmer yana kammawa da shigarwa. Wannu sau da yawa yana ƙaramin minti a cikar farko.',
    starting: 'Ana fara OpenAmer…',
    lookingUpProviders: 'Ana neman masu samar da models...',
    collapse: 'Ruɗe',
    otherProviders: 'Wasu masu samar da models',
    haveApiKey: 'Ina da API key',
    chooseLater: 'Zan zaɓi mai samar da model daga baya',
    recommended: 'An shawarda',
    connected: 'An haɗa',
    featuredPitch: 'Kuɗi daya, 300+ na frontier models — hanya da aka shawarda don gina OpenAmer',
    fireworksPitch: 'Direct model API — frontier models da Fireworks ke gida',
    openRouterPitch: 'Key daya, ƙ hundreds na models — zaɓi maiƙin amma',
    apiKeyOptions: {
      fireworks: {
        short: 'Direct model API',
        description: 'Direct access zuwa models da Fireworks AI ke gida.'
      },
      openrouter: {
        short: 'maɓalli ɗaya, samfuri da yawa',
        description:
          'Yana ɗauke da samfuri dari da yawa a bayan maɓalli ɗaya. Kyakkyawan zaɓi na farko don sabbin shigarwa.'
      },
      openai: {
        short: 'Samfuran kamar GPT',
        description: 'Kai tsaye zuwa samfuran OpenAI.'
      },
      gemini: {
        short: 'Samfuran Gemini',
        description: 'Kai tsaye zuwa samfuran Google Gemini.'
      },
      xai: {
        short: 'Samfuran Grok',
        description: 'Kai tsaye zuwa samfuran xAI Grok.'
      },
      local: {
        short: 'mai masaukin kai',
        description:
          'Nuna OpenAmer zuwa endpoint na gida ko mai masaukin kai da ya dace da OpenAI (vLLM, llama.cpp, Ollama, da sauransu).'
      }
    },
    backToSignIn: 'Komawa shiga',
    getKey: 'Samu maɓalli',
    replaceCurrent: 'Maye gurbin ƙimar yanzu',
    pasteApiKey: 'Mana maɓallin API',
    localApiKeyPlaceholder: 'Maɓallin API (zaɓi ne — kawai idan endpoint-inka yana buƙatar ɗaya)',
    couldNotSave: 'Ba a iya ajiyar bayanin shaidar.',
    connecting: 'Ana haɗawa',
    update: 'Sabunta',
    flowSubtitles: {
      pkce: 'Yana bude browser-inka don sanya hannu, sannan ya ci gaba a nan',
      device_code: 'Yana bude shafin tabbatarwa a cikin browser-inka — OpenAmer yana haɗawa da kansa',
      external: 'Sanya hannu sau ɗaya a cikin terminal-anka, sannan dawo don yin tattaunawa'
    },
    startingSignIn: provider => `Ana fara shiga da ${provider}...`,
    verifyingCode: provider => `Ana tabbatar da lambarka da ${provider}...`,
    connectedProvider: provider => `An haɗa ${provider}`,
    connectedPicking: provider => `An haɗa ${provider}. Ana zaɓar samfurin da za a riƙa amfani da shi...`,
    signInFailed: 'Sanya hannu bai yi nasara ba. Yi ƙoƙari sake.',
    pickDifferentProvider: 'Zaɓi mai ba da sabis daban',
    signInWith: provider => `Shiga da ${provider}`,
    openedBrowser: provider => `Mun buɗe ${provider} a burauzarka.`,
    authorizeThere: 'Ba da izini ga OpenAmer a can.',
    copyAuthCode: 'Kwafi lambar izini kuma mana ta a ƙasa.',
    pasteAuthCode: 'Mana lambar izini',
    reopenAuthPage: 'Sake bude shafin izini',
    autoBrowser: provider =>
      `Mun buɗe ${provider} a burauzarka. Ba OpenAmer izini a can, za a haɗa ka kai tsaye — ba sai ka kwafa ko liƙa komai ba.`,
    reopenSignInPage: 'Sake bude shafin sanya hannu',
    waitingAuthorize: 'Ana jiran ka ba da izini...',
    externalPending: provider =>
      `${provider} yana shiga ta CLI nasa. Gudanar da wannan umarni a tashar umarni, sannan ka dawo ka zaɓi "Na shiga":`,
    signedIn: 'Na sanya hannu',
    deviceCodeOpened: provider => `Mun buɗe ${provider} a burauzarka. Shigar da wannan lamba a can:`,
    reopenVerification: 'Sake bude shafin tabbatarwa',
    copy: 'Kwafa',
    defaultModel: 'Samfurin da za a riƙa amfani da shi',
    freeTier: 'Matakin kyauta',
    pro: 'Na ƙwararru',
    free: 'Kyauta',
    price: (input, output) => `${input} shigarwa / ${output} fitarwa ga kowace miliyan ta token`,
    change: 'Sauya',
    startChatting: 'Fara',
    docs: provider => `Takardu ${provider}`
  },
  modelPicker: {
    unknown: '(Babu sani)',
    search: 'Tara masu samar da da modelya...',
    noModels: 'Ansame babu modelya.',
    addProvider: 'Ƙara masu samar da',
    loadFailed: 'Ba a iya load modelya ba',
    noAuthenticatedProviders: 'Babban masu samar da da aka tabbatar da su.',
    pro: 'Mashinri',
    proNeedsSubscription: 'Modelya na mashinri suna buƙatar OpenAmer mai biyan kuɗi.',
    free: 'Kyauta',
    freeTier: 'Tsarin kyauta',
    priceTitle: 'Kyakkyawan shigar da fitar da kowane miliyan token',
    wasPrice: 'ya kashe',
    title: 'Sauya samfurin',
    current: 'na yanzu:'
  },
  modelVisibility: {
    title: 'Modelya',
    search: 'Nemo modelya',
    noAuthenticatedProviders: 'Babban masu samar da da aka tabbatar da su.',
    addProvider: 'Ƙara masu samar da…'
  },
  shell: {
    windowControls: 'Sarrafa taga',
    paneControls: 'Sarafa firka',
    appControls: 'Sarafa appa',
    modelMenu: {
      search: 'Nemo modelya',
      noModels: 'Ansame babu modelya',
      editModels: 'Gyara modelya…',
      refreshModels: 'Sabunta modelya',
      fast: 'Sauri'
    },
    modelOptions: {
      noOptions: 'Wannan model bai zaɓi ba',
      options: 'Zaɓaɓuka',
      thinking: 'Tunani',
      fast: 'Sauri',
      effort: 'Ƙoƙari',
      minimal: 'Mafi ƙananin',
      low: 'Ƙasa',
      medium: 'Tsaki',
      high: 'Babba',
      xhigh: 'Babba fiye da yadda',
      max: 'Zafafi',
      ultra: 'Mafi girma',
      updateFailed: 'Sabuntar zaɓin model ya gaza',
      fastFailed: 'Sabuntar saƙin sauri ya gaza'
    },
    gatewayMenu: {
      gateway: 'Rifa',
      connected: 'An haɗa',
      connecting: 'Ana haɗawa',
      offline: 'Ba a haɗe ba',
      inferenceReady: 'Tsarin samar da amsa ya shirya',
      inferenceNotReady: 'Tsarin samar da amsa bai shirya ba',
      checkingInference: 'Ana duba tsarin samar da amsa',
      disconnected: 'An katse haɗi',
      openSystem: 'Buɗe ɓangaren tsarin',
      connection: label => `Haɗi: ${label}`,
      recentActivity: 'Ayyukan baya-bayan nan',
      viewAllLogs: 'Duba duk rajistoci →',
      messagingPlatforms: 'Dandalin saƙonni'
    },
    approvalMode: {
      title: 'Yanayin amincewa',
      ariaLabel: mode => `Yanayin amincewa: ${mode}`,
      manual: 'Na hannu',
      manualDescription: 'Tambayi kafin ayyukan da suke buƙatar izini',
      smart: 'Hankali',
      smartDescription: 'Kima ayyuka da kansa, tambayi lokacin da ake buƙata',
      off: 'Rufe',
      offDescription: 'Aiwatar ba tare da neman izini ba'
    },
    statusbar: {
      unknown: 'Ba a sani ba',
      restart: 'Sake farawa',
      update: 'Sabuntawa',
      updateInProgress: 'Sabuntawa tana gudana',
      commitsBehind: (count, branch) => `Canji ${count}${count === 1 ? '' : 's'} a bayan ${branch}`,
      desktopVersion: version => `OpenAmer na kwamfuta siga ${version}`,
      backendVersion: version => `Tsarin baya siga ${version}`,
      clientLabel: version => `Manhajar abokin hulɗa siga ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Na nesa: ${host}`,
      connectionCloud: host => `Gajimare: ${host}`,
      connectionCloudTooltip: host => `An haɗa da OpenAmer Cloud a ${host} · danna don sarrafawa`,
      connectionSshTooltip: host => `An haɗa ta SSH zuwa ${host} · danna don sarrafawa`,
      connectionRemoteTooltip: host => `An haɗa da tsarin baya na nesa ${host} · danna don sarrafawa`,
      backendLabel: version => `tsarin baya siga ${version}`,
      commit: sha => `adana canje-canje ${sha}`,
      branch: branch => `reshe ${branch}`,
      closeCommandCenter: 'Rufe Command Center',
      openCommandCenter: 'Bude Command Center',
      showTerminal: 'Nuna terminal',
      hideTerminal: 'Ɓoye terminal',
      gateway: 'Kofa',
      gatewayReady: 'Shirye',
      gatewayNeedsSetup: 'Yana buƙatar saiti',
      gatewayChecking: 'Ana duba',
      gatewayConnecting: 'Ana haɗawa',
      gatewayOffline: 'Ba layi ba',
      gatewayRestarting: 'ana sake farawa…',
      gatewayTitle: 'Matsayin ƙofar inference na OpenAmer',
      agents: 'Wakilai',
      closeAgents: 'Rufe wakilai',
      openAgents: 'Bude wakilai',
      subagents: count => `${count} ƙaramin wakili${count === 1 ? '' : 's'}`,
      failed: count => `${count} sun gaza`,
      running: count => `${count} suna aiki`,
      cron: 'Mai tsara ayyuka',
      openCron: 'Bude ayyukan cron',
      webhooks: 'Ƙugiyoyin yanar gizo',
      openWebhooks: 'Bude webhooks',
      starmap: 'Graph na ƙwaƙwalwa',
      openStarmap: 'Bude graph na ƙwaƙwalwa',
      turnRunning: 'Yana gudana',
      currentTurnElapsed: 'Lokacin da ya wuce na juyi na yanzu',
      contextUsage: 'Amfani da context',
      contextUsagePanel: {
        categories: {
          conversation: 'Tattaunawa',
          mcp: 'MCP',
          memory: 'Ƙwaƙwalwa',
          rules: "Ka'idoji",
          skills: 'Ƙwarewa',
          subagent_definitions: "Ma'anoni na ƙananan wakilai",
          system_prompt: 'Prompt na tsarin',
          tool_definitions: "Ma'anoni na kayan aiki"
        },
        empty: 'Har yanzu babu bayanan context',
        loading: 'Ana ɗaukar rarraba…',
        percentFull: percent => `${percent}% Ya cika`,
        title: 'Amfani da Context',
        tokenSummary: (used, max) => `${used} / ${max} Alamomi`
      },
      openContextUsage: 'Bude rarraba amfani da context',
      session: 'Taron',
      runtimeSessionElapsed: 'Lokacin taron da ya wuce',
      yoloOn:
        'YOLO a kan — yana amincewa da umarni masu haɗari ta atomatik. Danna don rufe shi. Shift+click yana canzawa a duniya.',
      yoloOff:
        'YOLO ya rufe — danna don amincewa da umarni masu haɗari ta atomatik. Shift+click yana canzawa a duniya.',
      modelNone: 'babu',
      noModel: 'babu samfurin',
      switchModel: 'Canza samfurin',
      openModelPicker: 'Bude mai zaɓin samfurin',
      modelPinned: 'an ɗaura shi ta kai; sababbin tattaunawa suna amfani da wannan maimakon default na Settings',
      modelTitle: (provider, model) => `Samfuri · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  statusStack: {
    dismiss: 'Rufe',
    coding: {
      title: 'Bango aiki',
      noBranch: 'Babu reshe',
      detached: 'Rabi',
      clean: 'Tsafta',
      review: 'Bita',
      close: 'Rufe',
      openChanges: 'Buɗe canje-canjen',
      openFile: 'Buɗe fayil',
      stage: 'Matƙe',
      unstage: 'Janye daga matƙe',
      stageAll: 'Matƙe duka',
      viewAsTree: 'Duba a kwatayyo',
      viewAsList: 'Duba a jerjer',
      revert: 'Komawa',
      revertAll: 'Komawa duka',
      revertConfirm:
        'Janye canje-canjen wannan fayil ka kuma dawo da shi zuwa halin da aka tabbatar da shi? Ba za iya janye wannan.',
      revertAllConfirm:
        'Janye kowane canza ka kuma dawo da fayilozane zuwa halin da aka tabbatar da su? Ba za iya janye wannan.',
      staged: 'An matƙe',
      noChanges: 'Babu canje-canje',
      notRepo: 'Ba mu kasar wasu ba',
      noDiff: 'Babu bambanci da za nuna',
      scopeUncommitted: 'Ban yi commit ba',
      scopeBranch: 'Reshe',
      scopeLastTurn: 'Jihadda na ƙarshe',
      commit: 'Tabbatar da canje-canja',
      commitAndPush: 'Tabbatar da canje-canja & tura',
      commitPlaceholder: 'Saƙo (⌘↵ don tabbatar da canje-canja)',
      generateCommitMessage: 'Ƙirƙira saƙon commit',
      stopGenerating: 'Daina ƙirƙira',
      createPr: 'Ƙirƙiri PR',
      openPr: 'Buɗe PR',
      ghMissing: 'Sanya GitHub CLI (gh) ka kuma shiga don buɗe PR',
      agentShip: 'Nemi OpenAmer ya buɗe PR',
      agentShipPrompt:
        'Bita canje-canjen yanzu, tabbatar da su da saƙon conventional-commit mai bayani, tura reshen, ka buɗe pull request.',
      newBranch: 'Sabu reshe',
      worktrees: 'Bangan aiki',
      changed: count => `An canza ${count}`,
      ahead: count => `${count} a gaba`,
      behind: count => `${count} a baya`,
      branchOffFrom: base => `Sabon reshe daga ${base}`,
      switchTo: branch => `Koma zuwa ${branch}`,
      switchFailed: branch => `An kasa komawa zuwa ${branch}`
    },
    agents: 'Wakilai',
    background: count => `${count} A bango`,
    subagents: count => `${count} Ƙaramin wakili${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Ayyuka ${done}/${total}`,
    running: 'Yana gudana',
    stop: 'Daina',
    exit: code => `fita ${code}`
  },
  updates: {
    stages: {
      idle: 'Ana shirya…',
      prepare: 'Ana shirya…',
      fetch: 'Ana saukawa…',
      pull: 'Kusan isa…',
      pydeps: 'Ana kammala…',
      update: 'Ana sabunta OpenAmer…',
      rebuild: 'Ana sake gina desktop app…',
      restart: 'Ana sake fara OpenAmer…',
      done: 'Sabuntawa ya kammala',
      manual: 'Sabunta daga terminal-anka',
      guiSkew: 'Sabunta desktop app',
      error: 'An dakatar da sabuntawa'
    },
    checking: 'Ana neman sabuntawa…',
    checkFailedTitle: 'An kasa duba sabuntawa',
    tryAgain: 'Sake ƙoƙari',
    notAvailableTitle: 'Babu sabuntawa',
    unsupportedMessage: "Wannan nau'in OpenAmer bai iya sabunta kansa daga cikin app ba.",
    connectionRetry: 'Duba haɗinku ku sake ƙoƙari.',
    latestBody: "Kana tafiyar da sabon nau'i.",
    latestBodyBackend: "Backend yana tafiyar da sabon nau'i.",
    allSetTitle: 'An shirye ku',
    availableTitle: 'Sabuntawa sabo ya samu',
    availableBody: "Sabon nau'in OpenAmer ya shirye don shigarwa.",
    availableTitleBackend: 'Sabuntawar backend ta samu',
    availableBodyBackend: "Sabon nau'in backend na OpenAmer da ke haɗe ya shirye don shigarwa.",
    availableBodyNoChangelog: "Sabon nau'i ya shirye. Bayanan saki ba su samuwa don wannan nau'in shigarwa ba.",
    updateNow: 'Sabunta yanzu',
    maybeLater: 'Wataƙila daga baya',
    moreChanges: count => `+ an haɗa ƙarin sauye-sauye ${count}${count === 1 ? '' : 's'}.`,
    manualTitle: 'Sabunta daga terminal ɗinku',
    manualBody:
      'Ka shigar da OpenAmer daga layin umurni, don haka sabuntawa yana aiki can ma. Aika wannan cikin terminal ɗinka:',
    manualPickedUp: "OpenAmer zai ɗauki sabon nau'i a karon da ka sake ƙaddamar da shi.",
    guiSkewTitle: 'Sabunta app ɗin desktop',
    guiSkewBody:
      'An sabunta backend, amma wannan app ɗin desktop bai canza ba. Sabunta ko sake shigar da app ɗin desktop na OpenAmer (AppImage / .deb / .rpm ɗinka) don dacewa.',
    copy: 'Kwafi',
    copied: 'An kwafa',
    done: 'An gama',
    applyingBody:
      'Mai sabuntawa na OpenAmer yana karɓar iko a cikin tagarsa kuma yana sake buɗe OpenAmer da kansa lokacin da ya ƙare. Don Allah, kada ka sake buɗe OpenAmer kanka yayin da yake sabuntawa.',
    applyingBodyBackend:
      'Backend na nesa yana amfani da sabuntawa kuma zai sake farawa. OpenAmer yana sake haɗawa da kansa lokacin da ya dawo.',
    applyingClose: 'Wannan taga za ta rufe yayin da sabuntawa ke gudana, sannan OpenAmer yana sake buɗe da kansa.',
    errorTitle: 'Sabuntawa bai ƙare ba',
    errorBody: 'Babu damuwa — babu wani abu da ya ɓace. Kana iya sake yanzu.',
    notNow: 'Yanzu ba',
    applyStatus: {
      preparing: 'Ana sabuntawa backend…',
      pulling: 'Backend yana sabuntawa…',
      restarting: 'Backend yana sake farawa don ɗaukar sabuntawa…',
      notAvailable: 'Sabuntawa ba ya samuwa don wannan backend.',
      failed: 'Sabuntawa na backend ya gaza.',
      noReturn: 'Backend bai dawo kan layi ba. Sabuntawa wataƙila bai ƙare ba — duba mai masaukin backend.'
    },
    appErrors: {
      updateLocked:
        'An dakatar da sabuntawa: wata taga ta OpenAmer ko terminal da ke gudanar da openamer yana riƙe da wannan shigarwa. Rufa shi kuma sake gwaji.',
      updateFailed: 'Sabuntawa bai ƙare ba. Babu damuwa — babu wani abu da ya ɓace. Kana iya sake yanzu.'
    }
  },
  preview: {
    editing: 'Gyara',
    unsavedChanges: 'Canza marar adana',
    diskChangedTitle: 'Fayil ya canza a diski',
    diskChangedBody:
      'Wannan fayil ya canza tun da ka buɗe shi. Kaƙoƙi shi da yadda kake, ko ka yi watsi da gyaran ka ka sake loading?',
    overwrite: 'Kaƙoƙi',
    discardReload: 'Watsi da ka sake loading',
    console: {
      deselect: 'Soke zaɓin shigarwa',
      select: 'Zaɓi shigarwa',
      copyFailed: 'Ba a iya koyin amsar console ba',
      copyEntry: 'Koyin wannan shigarwa',
      sendEntry: 'Aika wannan shigarwa zuwa hannawa',
      resize: 'Sake girmamin konsol na hannawa',
      title: 'Konsol na Hannawa',
      sendToChat: 'Aika zuwa hannawa',
      copySelected: 'Koyin abin da aka zaɓe zuwa clipboard',
      copyAll: 'Koyin duka zuwa clipboard',
      copy: 'Koyin',
      clear: 'Tsauba',
      empty: 'Babu saƙo a cikin konsol tukuna.',
      promptHeader: 'Konsol na hannawa:',
      sentTitle: 'An aika zuwa hannawa',
      messages: count => `Saƙonnin na'urar umarni ${count}`,
      selected: count => `An zaɓi ${count}`,
      sentMessage: count => `An ƙara bayanan rajista ${count}${count === 1 ? 'y' : 'ies'} a filin rubutu`
    },
    web: {
      appFailedToBoot: 'Manzau app na hannawa bai iya tashi ba',
      serverNotFound: 'Ba a same server ba',
      failedToLoad: 'Hannawa bai iya shigar ba',
      tryAgain: 'Sake gwada',
      restarting: 'OpenAmer yana sake tashi...',
      askRestart: 'Nemi OpenAmer ya sake tashi da server',
      restartingTitle: 'Yana sake tashi da server na hannawa',
      restartingMessage: 'OpenAmer yana aiki a bayansa. Ka sa ido a konsol na hannawa don gaba.',
      restartFailed: 'Sake tashi da server ya gaza',
      hideConsole: 'Rufe konsol na hannawa',
      showConsole: 'Nuna konsol na hannawa',
      hideDevTools: 'Rufe DevTools na hannawa',
      openDevTools: 'Buɗe DevTools na hannawa',
      unknownError: 'Kuskure mai bai sani',
      restartedTitle: 'An sake tashi da server na hannawa',
      reloadingNow: 'Ana sabunta hannawa yanzu.',
      restartFailedTitle: 'Sake tashi na hannawa ya gaza',
      restartFailedMessage: 'OpenAmer bai iya sake tashi da server ba.',
      stillWorking:
        'OpenAmer yana ci gaba da aiki, amma babu sakamako na sake tishi dawo ba tukuna. Umarnin server na iya yana aiki a gabar.',
      lookingRestart: taskId => `OpenAmer yana neman sabar samfoti don sake kunnawa (${taskId})`,
      startRestartFailed: message => `An kasa fara sake kunna sabar: ${message}`,
      finishedRestarting: message => `OpenAmer ya gama sake kunna sabar samfoti${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Sake kunna sabar ya gaza: ${message}`,
      workspaceReloading: 'Workspace ya canza, ana sake cajin preview',
      fileChanged: url => `Fayil ya canza, ana sake loda samfoti: ${url}`,
      filesChanged: (count, url) => `Fayil ${count} ya canza, ana sake loda samfoti: ${url}`,
      watchFailed: message => `Ba a iya kallon fayil ɗin preview: ${message}`,
      moduleMimeDescription:
        "Ana ba da module scripts da nau'in MIME mara daidai. Wannan yawanci yana nufin cewa static file server yana ba da Vite/React app maimakon project dev server.",
      loadFailedConsole: (code, message) => `Loda bai yi nasara ba${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Ba a iya isa shafin preview ba.',
      openTarget: url => `Buɗe ${url}`,
      fallbackTitle: 'Kallin'
    },
    tab: 'Kalli',
    closeTab: label => `Rufe ${label}`,
    closeOthers: 'Rufe wasu',
    closeToRight: 'Rufe zuwa dama',
    closeAll: 'Rufe duka',
    closePane: 'Rufe allon kalli',
    loading: 'Ana ɗora kalli',
    unavailable: 'Kalli ba ta samuwa',
    opening: 'Ana buɗe...',
    hide: 'Ɓoye',
    openPreview: 'Buɗe kalli',
    openInBrowser: 'Buɗe a cikin browser',
    linkHint: '⌘/Ctrl-click don allon kalli',
    sourceLineTitle: 'Click don zaɓa · shift-click don faɗaɗa · drag zuwa composer',
    source: 'TUSHA',
    renderedPreview: 'KALLI',
    diff: 'BAMBU',
    unknownSize: 'girman da ba a sani ba',
    binaryTitle: 'Wannan yana kama da fayil na binary',
    binaryBody: label => `Duba ${label} na iya nuna rubutun da ba a iya karantawa.`,
    largeTitle: 'Wannan fayil ɗin yana da girma',
    largeBody: (label, size) => `${label} yana da ${size}. OpenAmer zai nuna KB 512 na farko kawai.`,
    previewAnyway: 'Kalli duk da haka',
    truncated: 'Ana nuna KB 512 na farko.',
    noInlineTitle: 'Babu inline preview',
    noInlineBody: mimeType => `Har yanzu ana iya haɗa ${mimeType || 'This file type'} a matsayin mahalli.`,
    edit: 'Gyara',
    saveFailed: message => `An kasa adanawa: ${message}`
  },
  assistant: {
    clarify: {
      placeholder: 'Rubuta amsarinka…',
      skip: 'Ka watsi',
      skipped: 'An watsi',
      continueLabel: 'Ci gaba',
      lateAnswerTip: 'Ƙirƙiri wannan amsa a matsayin saƙo mai biyo',
      lateAnswerHint:
        "Wannan fa'akar ba ta jiran ba da yi. Zaɓi wani zaɓi don ƙirƙirƙirƙirƙi shi a matsayin saƙo mai biyo.",
      notReady: 'Buƙatar ƙarin bayani ba ta shirye ba har yanzu',
      gatewayDisconnected: 'Gateway na OpenAmer ba a haɗa shi ba',
      sendFailed: 'Bai iya aika amsar ƙarin bayani ba',
      loadingQuestion: 'Ana ɗora tambaya…',
      other: 'Sauran (rubuta amsarka)',
      lateAnswer: (question, choice) => `Re: "${question}" — amsata: ${choice}`
    },
    tool: {
      code: 'Koodi',
      copyCode: 'Kwafi koodi',
      renderingImage: 'Nuna hoto',
      copyOutput: 'Kwafi sakamako',
      copyCommand: 'Kwafi umarni',
      copyContent: 'Kwafi abun ciki',
      copyUrl: 'Kwafi adireshin URL',
      copyResults: 'Kwafi sakamako',
      copyQuery: 'Kwafi tambaya',
      copyFile: 'Kwafi fayil',
      copyPath: 'Kwafi hanya',
      outputAlt: 'Sautin kayan aiki',
      rawResponse: 'Jimawa ce ta asali',
      copyActivity: 'Kwafi aiki',
      recoveredOne: 'An dawo bayan matsayi 1 ya gaza',
      failedOne: 'Matsayi 1 ya gaza',
      statusRunning: 'Ana guduwa',
      statusError: 'Kuskure',
      statusRecovered: 'An dawo',
      statusDone: 'An kammala',
      actions: {
        read: 'Karanta',
        reading: 'Ana karanta',
        opened: 'An bude',
        opening: 'Ana bude',
        failedToOpen: 'Babude ya gaza',
        searched: 'An yi bincike',
        searching: 'Ana bincike',
        ran: 'An gudanar',
        running: 'Ana guduwa',
        ranCode: 'An gudanar koodi',
        runningCode: 'Ana rubutun koodi'
      },
      prefixes: {
        browser: 'Mai bude shafi',
        web: 'Yanayin intanet'
      },
      titles: {
        browser_click: {
          done: 'An danna abin da ke shafi',
          pending: 'Ana matsa abun shafi',
          pendingAction: 'Ana matsa'
        },
        browser_fill: {
          done: 'An cika filin fom',
          pending: 'Ana cika filin fom',
          pendingAction: 'Ana cika'
        },
        browser_navigate: {
          done: 'An bude shafi',
          pending: 'Ana buɗe shafi',
          pendingAction: 'Ana buɗe'
        },
        browser_snapshot: {
          done: 'An kama hoton shafi',
          pending: 'Ana kama hoton shafi',
          pendingAction: 'Ana kama'
        },
        browser_take_screenshot: {
          done: 'An kama hoton allo',
          pending: 'Ana kama hoton allo',
          pendingAction: 'Ana kama'
        },
        browser_type: {
          done: 'An rubuta a shafi',
          pending: 'Ana rubuta a shafi',
          pendingAction: 'Ana rubuta'
        },
        clarify: {
          done: 'An yi tambaya',
          pending: 'Ana yin tambaya',
          pendingAction: 'Ana tambayi'
        },
        cronjob: {
          done: 'Aikin cron',
          pending: 'Ana tsara aikin cron',
          pendingAction: 'Ana tsara'
        },
        edit_file: {
          done: 'An gyara fayil',
          pending: 'Ana gyara fayil',
          pendingAction: 'Ana gyara'
        },
        execute_code: {
          done: 'An gudanar da code',
          pending: 'Ana yin script',
          pendingAction: 'Ana yin script'
        },
        image_generate: {
          done: 'An samar da hoto',
          pending: 'Ana samar da hoto',
          pendingAction: 'Ana samar'
        },
        list_files: {
          done: 'An jera fayiloli',
          pending: 'Ana jera fayiloli',
          pendingAction: 'Ana jera'
        },
        patch: {
          done: 'Fayilin da aka gyara',
          pending: 'Ana gyara fayil',
          pendingAction: 'Ana gyara'
        },
        read_file: {
          done: 'Fayilin da aka karanta',
          pending: 'Ana karanta fayil',
          pendingAction: 'Ana karanta'
        },
        search_files: {
          done: 'Fayilolin da aka bincika',
          pending: 'Ana bincika fayiloli',
          pendingAction: 'Ana bincika'
        },
        session_search_recall: {
          done: 'Tarihin zaman da aka bincika',
          pending: 'Ana bincika tarihin zaman',
          pendingAction: 'Ana bincika'
        },
        terminal: {
          done: 'Umarnin da aka gudanar',
          pending: 'Ana gudanar da umarni',
          pendingAction: 'Ana gudana'
        },
        todo: {
          done: 'Ayyukan da aka sabunta',
          pending: 'Ana sabunta ayyuka',
          pendingAction: 'Ana sabunta'
        },
        vision_analyze: {
          done: 'An yi nazarin hoto',
          pending: 'Ana yin nazarin hoto',
          pendingAction: 'Ana yin nazari'
        },
        web_extract: {
          done: 'An karanta shafin yanar gizo',
          pending: 'Ana karanta shafin yanar gizo',
          pendingAction: 'Ana karanta'
        },
        web_search: {
          done: 'An bincika yanar gizo',
          pending: 'Ana bincika yanar gizo',
          pendingAction: 'Ana bincika'
        },
        write_file: {
          done: 'An gyara fayil',
          pending: 'Ana gyara fayil',
          pendingAction: 'Ana gyara'
        }
      },
      recoveredMany: count => `An farfado bayan matakai ${count} da suka gaza`,
      failedMany: count => `Matakai ${count} sun gaza`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Ana gudanar da ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Ana gudanar da ${action.toLowerCase()}`
      }
    },
    thread: {
      loadingSession: 'Ana ɗora zaman',
      showEarlier: 'Nuna saƙonnin da suka gabata',
      loadingResponse: 'OpenAmer yana ɗora amsa',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Ana tunani',
      today: time => `Yau, ${time}`,
      yesterday: time => `Jiya, ${time}`,
      copy: 'Kwafi',
      refresh: 'Sabunta',
      moreActions: 'Ayyuka fiye',
      branchNewChat: 'Reshe a cikin sabon tattaunawa',
      dismissError: 'Rufe kuskure',
      readAloudFailed: 'Karatu da murya ya gaza',
      preparingAudio: 'Ana shirya sauti...',
      stopReading: 'Daina karatu',
      readAloud: 'Karatu da murya',
      editMessage: 'Gyara sako',
      expandMessage: 'Faɗaɗa sako',
      scrollToBottom: 'Motsa zuwa ƙasa',
      stop: 'Daina',
      restorePrevious: 'Dawo da matsayi na baya',
      restoreCheckpoint: 'Dawo da matsayi',
      restoreFromHere: 'Dawo da matsayi — sake gudanarwa daga wannan prompt',
      restoreTitle: 'Dawo zuwa wannan matsayi?',
      restoreBody: 'Komai bayan wannan prompt an cire shi daga tattaunawa, kuma prompt ya sake gudana daga nan.',
      restoreConfirm: 'Dawo & sake gudanarwa',
      restoreNext: 'Dawo da matsayi na gaba',
      goForward: 'Ci gaba',
      sendEdited: 'Aika sakon da aka gyara',
      attachingFile: 'Ana haɗawa…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway ba a haɗa shi ba',
      sendFailed: 'Bai iya aika amsar amincewa ba',
      run: 'Gudanar',
      command: 'Umurni',
      moreOptions: 'Ƙarin zaɓuɓɓukan amincewa',
      allowSession: 'Ba da izinin wannan zaman',
      alwaysAllowMenu: 'Koyaushe ba da izini…',
      jumpToApproval: 'Ana buƙatar amincewa',
      reject: 'Ki',
      alwaysTitle: 'Koyi ba da izini ga wannan umarni?',
      alwaysDescription: pattern =>
        `Wannan yana ƙara samfurin “${pattern}” zuwa jerin izininka na dindindin (~/.openamer/config.yaml). OpenAmer ba zai sake tambaya ba game da waɗannan umarnin — a wannan zamanin ko nan gaba.`,
      alwaysAllow: 'Koyi ba da izini'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Software rendering yana aiki — an gano remote display (${reason}). An kashe GPU acceleration don hana flickering.`
  },
  agents: {
    close: 'Rufe wakilai',
    title: 'Itacen samarwa',
    subtitle: 'Aikin ƙaramin wakili na kai tsaye don juyi na yanzu.',
    emptyTitle: 'Babu ƙananan wakilai masu rai',
    emptyDesc: 'Lokacin da juyi ya ba da aiki, wakilan yara suna watsa ci gaban su a nan.',
    running: 'Yana gudana',
    failed: 'Ya gaza',
    done: 'An gama',
    streaming: 'Yana watsawa',
    files: 'Fayiloli',
    moreFiles: count => `+ƙarin fayiloli ${count}`,
    delegation: index => `Miƙa aiki ${index}`,
    workers: count => `Ma'aikata ${count}`,
    workersActive: count => `${count} suna aiki`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} suna aiki`,
    failedCount: count => `${count} sun kasa`,
    toolsCount: count => `Kayan aiki ${count}`,
    filesCount: count => `Fayiloli ${count}`,
    updatedAgo: age => `an sabunta ${age}`,
    ageNow: 'yanzu',
    ageSeconds: seconds => `daƙiƙa ${seconds} da suka wuce`,
    ageMinutes: minutes => `minti ${minutes} da suka wuce`,
    ageHours: hours => `awa ${hours} da suka wuce`,
    ageDays: days => `kwanaki ${days} da suka wuce`,
    durationSeconds: seconds => `daƙiƙa ${seconds}`,
    durationMinutes: (minutes, seconds) => `minti ${minutes} da daƙiƙa ${seconds}`,
    tokens: value => `alamomi ${value}`
  },
  messaging: {
    search: 'Nemo sako...',
    loading: 'Ana ɗaukar dandamali na sako...',
    loadFailed: 'Dandamali na sako bai yi nasarar ɗauka ba',
    states: {
      connected: 'An haɗa',
      connecting: 'Ana haɗawa',
      disabled: 'An hana',
      fatal: 'Kuskure',
      gateway_stopped: 'Gateway na sako ya daina',
      not_configured: 'Yana buƙatar saiti',
      pending_restart: 'Ana buƙatar sake farawa',
      retrying: 'Ana sake ƙoƙari',
      startup_failed: 'Fara ya gaza'
    },
    unknown: 'Bai sani ba',
    hintPendingRestart: 'Sake fara gateway daga layin matsayi don aiwatar da wannan canji.',
    hintGatewayStopped: 'Fara gateway daga layin matsayi don haɗawa.',
    credentialsSet: 'An saita takardun shaida',
    needsSetup: 'Yana buƙatar saiti',
    gatewayStopped: 'Gateway na sako ya daina',
    getCredentials: 'Samo bayanan shigarka',
    openSetupGuide: 'Buɗe jagorar saitawa',
    required: 'Ana buƙata',
    recommended: 'An ba da shawara',
    advanced: count => `Na ci gaba (${count})`,
    noTokenNeeded:
      'Wannan dandali ba ya buƙatar lambar shiga a nan. Bi jagorar saitawa da ke sama, sannan ka kunna shi a ƙasa.',
    enabled: 'An kunna',
    disabled: 'An kashe',
    unsavedChanges: 'Canje-canjen da ba a adana ba',
    saving: 'Ana adanawa...',
    saveChanges: 'Adana canje-canje',
    saved: 'An adana',
    replaceValue: 'Sauya ƙimar yanzu',
    openDocs: 'Buɗe takardu',
    clearField: key => `Goge ${key}`,
    enableAria: name => `Kunna ${name}`,
    disableAria: name => `Kashe ${name}`,
    platformEnabled: name => `An kunna ${name}`,
    platformDisabled: name => `An kashe ${name}`,
    restartToApply: 'Wannan canjin zai fara aiki bayan sake kunna ƙofar sadarwa.',
    setupSaved: name => `An adana saitin ${name}`,
    restartToReconnect: 'Sabbin bayanan shiga za su fara aiki bayan sake kunna ƙofar sadarwa.',
    keyCleared: key => `An goge ${key}`,
    setupUpdated: name => `An sabunta saitin ${name}.`,
    failedUpdate: name => `An kasa sabunta ${name}`,
    failedSave: name => `An kasa adana ${name}`,
    failedClear: key => `An kasa share ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Lambar sirrin bot',
        help: 'Ƙirƙiri bot da @BotFather, sannan liƙa lambar sirrin da ya ba ka.',
        placeholder: 'Liƙa lambar sirrin bot na Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID na masu amfani da Telegram da aka yarda da su',
        help: 'An ba da shawara. ID na lambobi daga @userinfobot, a raba su da waƙafi. Idan babu wannan, kowa zai iya aika wa bot ɗinka saƙon kai tsaye.'
      },
      TELEGRAM_PROXY: {
        label: 'URL na wakili',
        help: 'Ana buƙata ne kawai a hanyoyin sadarwar da aka toshe Telegram.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Lambar sirrin bot',
        help: 'Ƙirƙiri manhaja a Dandalin Masu Haɓakawa na Discord, ƙara bot, sannan liƙa lambar sirrinsa.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID na masu amfani da Discord da aka yarda da su',
        help: 'An ba da shawara. ID na masu amfani da Discord, a raba su da waƙafi.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Salon amsa',
        help: 'na farko, duka, ko kashe.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Bada izinin duk masu amfani da Discord',
        help: 'Kawai ci gaba ne. Idan gaskiya, kowa zai iya aika DM zuwa bot ba tare da jerin izini ba.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID na tashar gida',
        help: 'Tashar da bot ke aika saƙonnin proactive (fitar da cron, tunatarwa).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Sunan tashar gida',
        help: 'Sunan da za a nuna don tashar gida a cikin log da fitar da matsayin.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Bada izinin duk masu amfani da iMessage',
        help: 'Idan gaskiya, wuce jerin izinin BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Bada izinin duk masu amfani da Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Tashar gida'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Bada izinin duk masu amfani da QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Tashar gida na QQ',
        help: 'Channel ko ƙungiya ta default don isar da cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Sunan channel na QQ home'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token na bot na Slack',
        help: 'Yi amfani da bot token daga OAuth & Permissions bayan an shigar da Slack app ɗinka.',
        placeholder: 'Aɗa Slack bot token'
      },
      SLACK_APP_TOKEN: {
        label: 'Token na app na Slack',
        help: 'Yi amfani da app-level token da ake buƙata don Socket Mode.',
        placeholder: 'Aɗa Slack app token'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Slack user IDs da aka yarda',
        help: 'An ba da shawara. Slack user IDs da ke rabe da comma.'
      },
      MATTERMOST_URL: {
        label: 'URL na sabar',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token na bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'User IDs da aka yarda',
        help: 'An ba da shawara. Mattermost user IDs da ke rabe da comma.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL na homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token na shiga'
      },
      MATRIX_USER_ID: {
        label: 'ID na mai amfani bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Matrix user IDs da aka yarda',
        help: 'An ba da shawara. User IDs da ke rabe da comma a cikin @user:server format.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL na gada na Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL na signal-cli REST bridge da ke aiki.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Lambar waya',
        help: 'Lambar da aka yi rajista da ita a signal-cli bridge na.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Masu amfani da Signal da aka ba da izini',
        help: 'An ba da shawara. Masu gano Signal da aka raba da comma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Bada WhatsApp bridge izini',
        help: 'Ana saita shi da kansa ta toggle a ƙasa. Bari shi sai dai idan kana sanin cewa kana buƙatar shi.'
      },
      WHATSAPP_MODE: {
        label: 'Salon bridge'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Masu amfani da WhatsApp da aka ba da izini',
        help: 'An ba da shawara. Lambobin waya ko IDs na WhatsApp da aka raba da comma.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Nemo webhooks...',
    loading: 'Ana ɗora webhooks...',
    loadFailed: 'Webhooks ba su yi nasarar ɗora ba',
    subscriptions: (count: number) => `Rijistar (${count})`,
    hint: 'Canje-canjen rajista suna sake ɗora nan take lokacin da receiver ya fara aiki. Rajista da aka hana suna ƙi abubuwan da ke zuwa.',
    empty: 'Babu rajistar webhooks har yanzu.',
    disabledTitle: 'An hana receiver na webhooks',
    disabledBody:
      'Webhooks suna da dandamali na gateway na kansu. Bada su izini a nan don karɓar abubuwan HTTP da ke zuwa; tashoshin tattaunawa kawai ake buƙata lokacin da rajista yana isar da Telegram, Discord, Slack, ko wata tasha.',
    enable: 'Bada webhooks izini',
    enabling: 'Ana ba da izini...',
    enabled: (name: string) => `An kunna: "${name}"`,
    disabled: (name: string) => `An kashe: "${name}"`,
    enableRow: 'Bada izini',
    disableRow: 'Rufe',
    delete: 'Goge',
    deleting: 'Ana goge...',
    deleted: 'An goge webhook',
    deleteTitle: 'Goge webhook',
    deleteDescPrefix: 'Wannan zai cire shi dindindin',
    deleteDescSuffix: '. Wannan ba za a iya mayar da ita ba.',
    deleteFailed: (name: string) => `Ba a iya goge "${name}" ba`,
    toggleFailed: (name: string) => `Ba a iya sabunta "${name}" ba`,
    newSubscription: 'Sabon saka hannu',
    restarting: 'Ana sake fara gateway...',
    restartNeeded:
      'An kunna webhooks, amma gateway har yanzu yana buƙatar sake farawa kafin mai karba ya shiga kan layi.',
    restartGateway: 'Sake fara gateway',
    restartingGateway: 'Ana sake farawa...',
    restartFailed: (detail: string) => `Gwaji sake farawa na gateway ya kasa${detail}`,
    enabledRestarting: 'An kunna webhooks; ana sake fara gateway...',
    all: '(duka)',
    deliverOnly: 'isar da shi kawai',
    createdTitle: 'An ƙirƙiri saka hannu',
    createdSecretHint: 'Kwafi sirrin yanzu — ana nuna shi sau ɗaya kawai.',
    webhookUrl: 'URL na webhook',
    secretOnce: 'Sirri (an nuna shi sau ɗaya)',
    done: 'An gama',
    fieldName: 'Suna',
    fieldNamePlaceholder: 'misali github-push',
    fieldDescription: 'Bayani',
    fieldDescriptionPlaceholder: 'Me wannan webhook yake (zaɓi)',
    fieldEvents: 'Abubuwan da suka faru',
    fieldEventsPlaceholder: 'raba da comma, bari ya zama don duka',
    fieldSkills: 'Ƙwarewa',
    fieldSkillsPlaceholder: 'sunayen ƙwarewa raba da comma (zaɓi)',
    fieldDeliver: 'Isar da shi zuwa',
    fieldDeliverOnly: 'Isar da payload kawai',
    fieldPrompt: 'Kalmar shiga',
    fieldPromptPlaceholder: 'Umarni ga agent lokacin da webhook ya faru (zaɓi)',
    nameRequired: 'Ana buƙatar suna',
    create: 'Ƙira',
    creating: 'Ana ƙira...',
    created: 'An ƙira',
    createFailed: (detail: string) => `Ba a iya ƙirƙira: ${detail} ba`,
    copy: 'Kwafi',
    deliverOptions: {
      log: 'Rajista',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imel',
      github_comment: 'Sharhin GitHub'
    }
  },
  rightSidebar: {
    aria: 'Sidebar na dama',
    panelsAria: 'Allunan sidebar na dama',
    files: 'Tsarin fayil',
    terminal: 'Tashar umarni',
    noFolderSelected: 'Babu folder da aka zaɓa',
    changeCwdTitle: 'Canza directory na aiki',
    remotePickerTitle: 'Zaɓi folder mai nisa',
    remotePickerDescription: 'Bincika kofofin a kan baya da aka haɗa.',
    remotePickerSelect: 'Zaɓi kofa',
    folderTip: cwd => `${cwd} — danna don sauya babban fayil`,
    openFolder: 'Bude kofa',
    refreshTree: 'Sabunta bishiya',
    collapseAll: 'Kunshe duk kofofin',
    previewUnavailable: 'Hangen nesa bai samu ba',
    couldNotPreview: path => `An kasa nuna samfotin ${path}`,
    noProjectTitle: 'Babu aiki',
    noProjectBody: 'Bude aiki don kallon fayilolinsa da duba canje-canje.',
    noProjectOpen: 'Babu aikin da aka bude',
    noDiffs: 'Babu bambanci',
    unreadableTitle: 'Ba a iya karatu ba',
    unreadableBody: error => `An kasa karanta wannan babban fayil (${error}).`,
    emptyTitle: 'Boshi',
    emptyBody: 'Wannan kofa boshi ne.',
    treeErrorTitle: 'Kuskuren bishiya',
    treeErrorBody: 'Bishiyar fayilai ta samu kuskure wajen nuna wannan kofa.',
    tryAgain: 'Sake ƙoƙari',
    loadingTree: 'Ana ɗora bishiyar fayilai',
    loadingFiles: 'Ana ɗora fayiloli',
    terminalHide: 'Ɓoye tasha',
    terminalsAria: 'Tashoshi',
    terminalNew: 'Sabon terminal',
    terminalCloseOthers: 'Rufe wasu',
    terminalCloseAll: 'Rufe duka',
    addToChat: 'Ƙara zuwa chat'
  },
  zones: {
    showHeader: 'Nuna header',
    hideHeader: 'Ɓoye header',
    minimize: 'Ƙananta',
    restore: 'Dawo',
    closeRunningTitle: 'Rufe tab ɗin da ke aiki?',
    closeRunningBody:
      'Wannan chat yana aiki har yanzu (ko yana jiran shigar ka). Rufe tab ɗin yana ɓoye shi — session tana riƙe da ci gaban ta kuma ana iya sake buɗe ta daga sidebar.',
    closeRunningConfirm: 'Rufe tab',
    closeOthers: 'Rufe wasu',
    closeToRight: 'Rufe waɗanda a dama',
    closeAll: 'Rufe duka',
    newSessionTab: 'Sabon tab na zaman',
    split: dir => `Raba ${dir}`,
    move: dir => `Motsa ${dir}`,
    dirUp: 'sama',
    dirDown: 'ƙasa',
    dirLeft: 'hagu',
    dirRight: 'dama',
    pluginDisabled: pluginId => `An kashe Plugin "${pluginId}"`,
    pluginDisabledBody: 'Sake ƙarfafa shi a Saituna → Plugins don mayar da pane.',
    missingPane: paneId => `pane ɗin ya rasa: ${paneId}`,
    editTitle: 'Tsare-tsare',
    editHint: 'Zaɓi tsari, ko ja pane tsakanin yankuna. Klik na dama a yanki don raba.',
    reset: 'Sake saita',
    templates: 'Samfura',
    custom: 'Na musamman',
    newGridLayout: 'Sabon tsarin grid',
    saveCurrentAs: 'Ajiye tsarin yanzu a matsayin samfura',
    nameLayoutPlaceholder: 'Bai wa wannan tsari suna…',
    deletePreset: name => `Goge ${name}`,
    zoneEditorTitle: 'Editan yanki',
    editorHintPre: 'klik don raba ·',
    editorHintPost: 'juya layin · ja a fadin yankuna don haɗawa · ja iyakokin da ake raba don canza girma',
    templateColumns: 'Shafuka',
    templateRows: 'Layuka',
    templateGrid: 'Kwari',
    templatePriority: 'Muhimmanci',
    zoneTag: index => `yanki ${index}`,
    mergeZones: count => `Haɗa yankunan ${count}`,
    customZoneName: count => `Na zamani ${count}-zon`,
    layoutNamePlaceholder: fallback => `Sunan Layout (${fallback})`,
    saveApply: 'Ajiye & Aikace',
    notExpressible:
      'Wannan tsari yana haɗuwa (pinwheel) — ba za a iya bayyana shi a matsayin rabuwa na ciki ba har yanzu',
    zoneCount: count => `yankuna ${count}`
  },
  prompts: {
    gatewayDisconnected: 'Ƙofar OpenAmer ba a haɗa ta ba',
    sudoSendFailed: 'An kasa aika kalmar sudo',
    secretSendFailed: 'An kasa aika asirin',
    sudoTitle: 'Kalmar sirrin mai gudanarwa',
    sudoDesc:
      'OpenAmer yana buƙatar kalmar sirrin sudo don gudanar da umurni mai daraja. Ana aika shi kawai ga wakilin ku na gida.',
    sudoPlaceholder: 'kalmar sudo',
    secretTitle: 'Ana buƙatar asiri',
    secretDesc: 'OpenAmer yana buƙatar takardar shaidar don ci gaba.',
    secretPlaceholder: 'darajar sirri'
  },
  desktop: {
    audioReadFailed: 'Ba a iya karanta sautin da aka ɗauka ba',
    sessionUnavailable: 'Zama ba ya samuwa',
    createSessionFailed: 'Ba a iya ƙirƙirar sabon zama ba',
    promptFailed: 'Prompt ya gaza',
    providerCredentialRequired: 'Ƙara bayanan shaidar mai samarwa kafin aika saƙonka na farko.',
    emptySlashCommand: 'umarnin slash ba shi da komai',
    desktopCommands: 'Umarnin Desktop',
    skillCommandsAvailable: count => `Akwai umarnin ƙwarewa ${count}.`,
    warningLine: message => `gargaɗi: ${message}`,
    yoloArmed: 'An kunna YOLO don wannan hirar',
    yoloOff: 'An kashe YOLO',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} don wannan zama`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Ba a iya canza yanayin YOLO ba',
    profileStatus: current =>
      `Profile: ${current}. Yi amfani da /profile <suna> ko zaɓin "Sabuwar zama" don fara hira a wani profile.`,
    unknownProfile: 'Ba a san profile ɗin ba',
    noProfileNamed: (target, available) => `Babu profile mai suna "${target}". Masu samuwa: ${available}`,
    newChatsProfile: name => `Sabbin hirari za su yi amfani da profile ${name}.`,
    setProfileFailed: 'Gaza saita profile',
    sttDisabled: 'An kashe Speech-to-text a cikin saituna.',
    stopFailed: 'Tsayawa ya gaza',
    regenerateFailed: 'Sake samarwa ya gaza',
    editFailed: 'Gyara ya gaza',
    resumeFailed: 'Ci gaba ya gaza',
    resumeStrandedTitle: 'Ba a iya loda wannan zamanin ba',
    resumeStrandedBody:
      'Haɗin wannan zamanin ya gaza kuma ƙoƙarin sake gwadawa ya tsaya. Tabbatar cewa gateway ɗin yana aiki, sannan sake gwadawa.',
    resumeRetry: 'Sake gwaji',
    nothingToBranch: 'Babu abin raba reshe',
    branchNeedsChat: 'Fara ko ci gaba da tattaunawa kafin raba reshe.',
    sessionBusy: 'Taron yana aiki',
    branchStopCurrent: 'Daina juyi na yanzu kafin raba wannan tattaunawa.',
    branchNoText: 'Wannan sakon ba shi da rubutu don raba reshe daga gare shi.',
    branchTitle: n => `Nauyi: Kaba #${n}`,
    branchFailed: 'Raba reshe ya gaza',
    deleteFailed: 'Share ya gaza',
    archived: 'An adana',
    archiveFailed: 'Adana ya gaza',
    cwdChangeFailed: 'Canjin directory na aiki ya gaza',
    cwdStagedTitle: 'An shirya directory na aiki',
    cwdStagedMessage: 'Sake fara backend na desktop don aiwatar da canjin cwd ga wannan taron mai aiki.',
    modelSwitchFailed: 'Sauyan model ya gaza',
    sessionExported: 'An fitar da taron',
    sessionExportFailed: 'Bai iya fitar da taron ba',
    imageSaved: 'An adana hoto',
    downloadStarted: 'An fara download',
    restartToUseSaveImage: 'Sake fara OpenAmer Desktop don amfani da Save Image.',
    restartToSaveImages: 'Sake fara OpenAmer Desktop don adana hotuna',
    imageDownloadFailed: 'An kasa saukar hoto',
    openImage: 'Bude hoto',
    downloadImage: 'Saukar hoto',
    savingImage: 'Ana ajiye hoto',
    imagePreviewFailed: 'Kallon hoto ya kasa',
    imageAttach: 'Haɗa hoto',
    imageWriteFailed: 'An kasa rubuta hoto a diska.',
    imageAttachFailed: 'Haɗin hoto ya kasa',
    attachImages: 'Haɗa hotuna',
    clipboard: 'Klipbọọd',
    noClipboardImage: 'Babu hoto a clipboard',
    clipboardPasteFailed: 'Aika clipboard ya kasa',
    dropFiles: 'Jefar da fayiloli',
    handoff: {
      pickPlatform: 'Zaɓi wurin zuwa',
      success: platform => `An mika wa ${platform}. Ci gaba a nan a kowane lokaci.`,
      systemNote: platform => `↻ An mika wa ${platform} — ci gaba a nan a kowane lokaci.`,
      failed: error => `Mika wa ya gaza: ${error}`,
      timedOut: 'Lokaci ya ƙare yayin jiran gateway. Shin `openamer gateway` yana aiki?'
    }
  },
  errors: {
    genericFailure: 'Wani abu ya tafi kuskure',
    boundaryTitle: 'Wani abu ya karya a interface',
    boundaryDesc: 'Kallon ya sami kuskure da ba a tsammani. Tattaunawarku da saittun suna aminci.',
    reloadWindow: 'Sake karatun taga',
    openLogs: 'Bude logs'
  },
  ui: {
    search: {
      clear: 'Share bincike'
    },
    pagination: {
      label: 'Shafuka',
      previous: 'Baya',
      previousAria: 'Je shafin da ya gabata',
      next: 'Na gaba',
      nextAria: 'Je shafin na gaba'
    },
    sidebar: {
      title: 'Kayan gefen',
      description: 'Yana nuna kayan gefen wayar hannu',
      toggle: 'Canza kayan gefen'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent ya shirya.',
          'Me muke ginawa yau?',
          "Fara daga ko'ina.",
          'Wurin aikinka, prompt ɗaya kacal.',
          'Na shirya idan ka shirya.'
        ],
        bodies: [
          'Yi tambaya, manna kuskure (error), ko nuna mini repo. Zan iya karanta code, gudanar da kayan aiki, kuma taimaka maka ka gama aiki.',
          'Bayyana aikin da kalmominka. Zan zaɓi kayan aikin da suka dace, in bayyana tsarewana, kuma in tambaye ka kafin matakan da ke da haɗari.',
          "Saka hanyar fayil (file path), traceback, ko wani ra'ayi. Zan bincika, in ba ka shawarar mataki na gaba, kuma in tabbatar za a iya komawa baya.",
          'Nemo a repo, gyara fayiloli, gudanar da gwaje-gwaje (tests), buɗe PRs. Faɗa mini burin kuma zan kula da sauran ayyukan fasaha.',
          'Rubuta aiki, tambaya, ko ɗan guntun code. Ina tuna zama (session), ina ambaton inda na samo bayani, kuma ina tsayawa in tambaya idan ban tabbata ba.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ me muke gyarawa?',
          '*stretches* na shirya don coding, nya',
          'mrrp! an buɗe sabon session',
          'wuta a kasa, kwayoyin kafa a boye',
          'nyaaa~ OpenAmer na rapot'
        ],
        bodies: [
          'manna fayil, bincika bug, ko ba ni repo. zan kamo tests ɗin da suka gaza kuma in bar clean diffs, nyan~',
          'bayyana aikin. zan yi patch, test, kuma in yi purr a kan PR ɗinka. yi hattara - ina cizon imports ɗin da ba a yi amfani da su ba!',
          'ba ni buri kuma zan bi shi a cikin codebase. karantawa, gyarawa, gudanarwa - duka tare da girgiza wuta.',
          'manna kuskure ko tsari. ina debugging kamar yadda nake farauta: cikin shiru, cikakken bincike, tare da wani lokacin gudu-gudu.',
          'faɗa mini kuma zan karanta fayilolinka, in gudanar da tests ɗinka, kuma in kwanta a branch ɗinka tare da tidy commit.'
        ]
      },
      concise: {
        headlines: ['Na shirya.', 'Ina jiran bayani', 'Je.', 'Ina jiran umarni', 'Saka matakarka'],
        bodies: [
          'Bayyana aikin. Zan yi shi.',
          'Manna code, kuskure, ko buri. Amsoshi gajeru, gyare-gyare masu sauri.',
          'Tambaya. Zan karanta fayiloli, gudanar da tests, tura patches. Ba tare da wani abu mara amfani ba.',
          'Layin guda ya isa. Zan faɗaɗa ne kawai idan hakan ya zama dole.',
          'Umarni, tambaya, ko hanyar fayil. Zan kula da sauran.'
        ]
      },
      creative: {
        headlines: [
          'Repo mara komai, cursor mai jiran',
          'Sabon canvas, compiler mai dumi',
          'Mu gina wani abu',
          'Sabuwar fayil, sabbin damammaki',
          'An sanya muse ɗin'
        ],
        bodies: [
          "Me za mu gina? Manna ra'ayi, function da ya kusa fashewa, ko mafarki. Zan zana shi ya zama siffa.",
          'Ba ni wani kwarara — feature, refactor, ko prototype mai ban mamaki — kuma zan mayar da shi code da za ka iya gudanarwa.',
          'Bayyana abin da ba shi da wujuri tukuna. Zan tattara tests, fayiloli, da APIs zuwa working draft.',
          'Ka zo da niyya, ba spec ba. Za mu iya yin prototype cikin sauri, mu gyara daga baya, kuma mu sake rubuta duniya a gefen.',
          'Faɗa mini abin da kake nema. Zan haɗa misalai, in gyara snippets, kuma in bar tidy commit a baya.'
        ]
      },
      helpful: {
        headlines: [
          'Na shirya idan ka shirya',
          'Yaya zan iya taimaka maka yau?',
          'Mu fara',
          'Faɗa mini abin da kake buƙata',
          'Sannu, OpenAmer ne'
        ],
        bodies: [
          'Kira ni in buɗe repo, in gudanar da gwaje-gwaje, in gyara kuskure, ko in tsara PR. Zan jagorance ka mataki-mataki.',
          'Nuna mini fayil, manna kuskure, ko bayyana abin da kake ginawa. Zan ci gaba daga nan.',
          'Gwada: duba diff ɗina, gudanar da jerin gwaje-gwaje, ko bayyana wannan aikin. Tambayi komai game da lambobinka.',
          "Zan iya gyara fayiloli, gudanar da umarni, bincike a yanar gizo, kuma in jagorance ka ta cikin kuskure mai wuyar sha'ani. Kawai bayyana aikin.",
          'Raba hanyar repo ko tambaya don farawa. Zan bayyana amsoshi kuma in link ɗa fayilolin da na taba.'
        ]
      },
      hype: {
        headlines: [
          'MU JEEEE! A SHIRYE TAKE DON TURAWA!',
          'OPENAMER YANA KAN LAYI. MU JE.',
          'Sabuwar zama, nasarori marasa iyaka',
          'NA KONSENTRA SOSAI',
          "A shirye. Sosai. Ma'aikata sosai."
        ],
        bodies: [
          "Manna kuskuren, wannan repon, wannan ra'ayin fasaha mai ban mamaki - NA KONSENTRA. Diffs masu tsafta. Gwaje-gwaje kore. YANZU.",
          'Ajiye aikin naka sannan ka kalle ni na yi fasaha. Karanta fayiloli, gudanar da gwaje-gwaje, buɗe PRs - ba za mu yi rashin nasara yau ba, abokina.',
          "Kawo kuskuren mafi wuyar sha'ani da kake da shi. Zan karanta, in gyara, in gwada, in yi commit kamar rayuwata ta dogara da hakan. MU JE.",
          'Bayyana aikin. Zan yi gudu ta cikin fayiloli, in rushe gwaje-gwaje masu gaza, kuma in bar commit mai kyau. Je je je.',
          'Kuskuren rubutu ƙanƙani ko gyaran tsari mai girma - ba komai. Zan tura lambobi masu tsafta yau. Faɗi aikin sannan mu YI AIKI.'
        ]
      },
      kawaii: {
        headlines: [
          'sannuuu! a shirye nake in taimaka! (^_^)',
          'openamer-chan tana nan! <3',
          'mu yi coding tare!! :3',
          'ina jiran burinka~',
          'a shirye kuma cikin farin ciki! (>.<)'
        ],
        bodies: [
          'manna kuskure ko hanyar fayil kuma zan gyara shi cikin sanyi. gwaje-gwaje, diffs, PRs - duka cikin kulawa ta musamman! *sparkle*',
          'faɗa mini abin da kake ginawa! ina son gyaran tsari, taimakon ƙanƙani, da manyan repon masu ban tsoro (>w<)',
          'ajiye kuskure, buri, ko babban folder. zan gyara shi da soyayya mai yawa da saƙon commit mai tsafta!',
          'aikin ɗaya bayan ɗaya, an yi shi cikin tsari! zan iya gudanar da gwaje-gwaje, gyara fayiloli, kuma in sa reponka ya sake zama mai daɗi <3',
          'faɗi sannu ko manna stack trace! babu aikin da ya yi ƙanƙani, babu repon da ya yi rikitarwa. za mu warware shi tare!'
        ]
      },
      noir: {
        headlines: [
          'Wani repon, wani dare mai ruwan sama',
          'Kursor ɗin yana blink ɗin. Ni ma haka.',
          'OpenAmer. Mai binciken lambobi.',
          'Dare mai natsuwa, prompt buɗe',
          "Babu shari'ar da ta yi ƙanƙani"
        ],
        bodies: [
          'Faɗa mini abin da ya lalace. Zan karanta fayilolin, in nemo shaida, kuma in bar diff a kan teburin kafin asuba.',
          "Kuna da kuskure. Ina da haƙuri da terminal. Faɗi shari'ar kuma zan yi aiki da ita har sai ta yi magana.",
          'Manna stack trace, fayil mai zargin kuskure, shaidar rashin laifi. Zan karanta tsakanin layukan kuma in dawo da gaskiya.',
          'Kowane kuskure yana barin sawu. Ba ni repon da jagora - zan bi sawun, in gyara shi, kuma in rufe fayil ɗin.',
          'Kuskuren rubutu, segfault, ko tsari gaba ɗaya da ya lalace - ba ni makullaten. Zan dawo da gwaje-gwaje masu tsafta.'
        ]
      },
      philosopher: {
        headlines: [
          'Yin coding shi ne yin tambaya. Tambaya.',
          'Kursor mai blink ɗin, zuciya buɗe',
          'Fara da tambaya guda ɗaya',
          "Yi la'akari da lambobin, sannan ka yi magana",
          'Repon da ba a bincika ba ba ya cancantar gudanarwa'
        ],
        bodies: [
          'Wace matsala take gabanka? Bayyana ta, kuma za mu bincika siffarta, dalilinta, da mafitarta.',
          'Kowane kuskure tambaya ce a boye. Raba naka; zan karanta, in yi tunani, kuma in dawo da amsa - da gyara.',
          'Me kake son gina, ko fahimta? Zan yi tunani daga tushe, in gyara, kuma in tabbatar da hakan da gwaje-gwaje.',
          'Bayyana ƙarshen da kake nema. Zan bi shi ta cikin fayiloli, gwaje-gwaje, da takardu, kuma in bayyana abin da na gano a hanya.',
          "Raba hanya, kaciciyanci, ko ka'ida. Zan bi hanyar logic ɗin, in ba da shawarar canji, kuma in bayyana dalilin kowane gyara."
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! A shirye don yin tafiya a cikin repon',
          'OpenAmer ne ke jagoranci, arrr',
          "Mene ne aikin, kapi'n?",
          'An ɗaga anchors, keyboard a shirye',
          'Yo ho! Ina jiran umarni'
        ],
        bodies: [
          'Faɗi abin da kake nema - kuskure, fasaha, gwajin da aka yi masa tsafi - kuma zan binsa, abokina. Diffs don planda.',
          'Nuna mini taswirar (lambobin) kuma zan gyara jikin jirgin, in harba makamai (gwaje-gwaje), in ɗaga PR mai tsafta.',
          'Manna kuskure ko tsari, kai karnukan ruwa. Zan jagoranci stack trace ɗin kuma in dawo da taskara: gwaje-gwaje kore.',
          'Faɗa mini inda X yake. Zan karanta, in gyara, kuma in yi commit da tarbiyyar ƙungiya ta gari, arrr.',
          "Jefa mini kuskure, hanyar repo, ko ra'ayi mai ban mamaki. Zan planda takardun kuma in dawo da lambobi masu aiki."
        ]
      },
      shakespeare: {
        headlines: [
          'Wane aiki ka kawo?',
          'Ji! OpenAmer ya shirya',
          "Wane labari daga ma'ajiyarka?",
          'Dandali ya shirya, mai nuni yana ƙwalƙwalwa',
          'Faɗa, zan yi aiki'
        ],
        bodies: [
          'Faɗi kuskurenka, fayil ɗinka, gwajinka da ya gaji, zan gyara shi da hannun malami da diff na gaskiya.',
          'Faɗi code ɗin da ke damunka. Zan karanta, gyara, in fitar da patch mai kyau da tsafta.',
          'Ka nuna stack trace ɗinka ko burinka. Zan duba fayiloli, gudanar da gwaje-gwaje, in ba da rahoto cikin sauƙin kalmomi.',
          'Bayyana manufarka, ya maigida ko uwargida. Za a datsa rassanka, a kori kuskuranka daga yankin.',
          'Layin niyya ya isa. Ina karantawa, ina gyara, ina commit - in bar tarihinka ba tabo.'
        ]
      },
      surfer: {
        headlines: [
          "Sannu ɗan'uwa, menene aikin?",
          'Raƙuman ruwa sun yi tsafta, a shirye don yin code.',
          'Na shirya a kan layin umarni',
          "Na yi farin cikin taimaka, ɗan'uwa",
          'Lokaci ya yi, mai nuni yana ƙwalƙwalwa'
        ],
        bodies: [
          'Ka aiko fayil, kwaro, ko tari mai rikitarwa - zan magance shi. Bambance-bambance masu tsafta, gwaje-gwaje masu nasara, babu faɗuwa.',
          'Manna hanyar ajiyar ka ko kwaro da ke damun ka. Za mu shiga, mu gyara, mu fita. Sauƙi.',
          "Faɗa mini yanayin: fasali, gyara tsari, gyaran gaggawa. Zan gudanar da gwaje-gwaje, in tura faci, in kuma kasance cikin kwanciyar hankali, ɗan'uwa.",
          'Babban kwaro? Ƙaramin kuskuren rubutu? Cikakken sake rubutu? Kawai nuna. Ni zan kula da lambar; kai ka huta da canje-canjen da aka adana masu kyau.',
          'Faɗi aikin kuma mu fara. Ina karantawa, gyara, gwadawa, in bar rikodin canje-canje mai santsi fiye da sintiri na asuba.'
        ]
      },
      teacher: {
        headlines: [
          'Darasi ya fara',
          'Me za mu koya yau?',
          'Na shirya in yi maka bayani',
          'Kawo mini tambaya',
          'Mu fara da abubuwan farko'
        ],
        bodies: [
          "Tambaya game da kowane fayil, ra'ayi, ko kuskure. Zan bayyana dalilin, ba kawai gyaran ba, sannan in nuna misali.",
          "Manna lambar code don bincika, kuskure don gyarawa, ko ra'ayi don fashin baki. Zan jagorance ka mataki-mataki.",
          'Raba matsalar. Zan raba ta gida-gida, in bayyana kowanne, sannan in bar ka da ikon warware na gaba kai kadai.',
          'Zamu karanta lambar code tare, mu nemo asalin matsalar, sannan mu gina tsarin tunani wanda zaka iya sake amfani da shi nan gaba.',
          'Suna topic din ko manna guntun code. Jiran bayanai, zane-zane a rubuce, da kuma tambayoyin gwaji.'
        ]
      },
      technical: {
        headlines: [
          'Shell an haɗa. Ana jiran shigarwa.',
          'Agent loop ba ya aiki',
          'An shirya don aike',
          'Stdin bude',
          'An kunna kayan aiki'
        ],
        bodies: [
          'Ba da hanyar repo, gwajin da ya gaza, ko stack trace. Kayan aiki: fs, git, exec, search, patch, http.',
          'Tura prompt don kunna kiran kayan aiki. Yana goyan bayan gyaran fayiloli da yawa, gudanar da gwajin, ayyukan git, da dauko bayanai daga yanar gizo.',
          'Shigar da aiki. Zan tsara, in kira kayan aiki, in tantance sakamako. Logs suna gudana a nan; diffs ana dawo da su kafin a apply.',
          'Yana karbar harshen yau da kullum ko commands masu tsari. Tsarin: karantawa -> tsari -> patch -> gwaji -> rahoton.',
          'filesystem, terminal, git, browser, search. Bayyana canjin; zan dawo da diffs da sakamakon gwaji.'
        ]
      },
      uwu: {
        headlines: [
          'uwu a shirye nake in taimaka!',
          'openamer-san yana sauraro',
          '*sautin ƙaramin keyboard*',
          'mu gyara abubuwa tare!',
          'ana jiran umarninka!'
        ],
        bodies: [
          'manna fayil mai kuskure ko buri~ zan karanta, in yi patch, sannan in gwada, duka da ƙananan sawun ƙafa a kan diff din owo',
          'faɗa min aikin, ko da kuwa ƙarami ne~ na alkawarin clean commits da refactors masu sanyi, nyuu~',
          'dawo da saƙon kuskurenka a nan! zan nemo wanda ya hada shi, in gyara, sannan in bar happy test suite a bayana owo',
          'ba ni hanyar repo ko buggo sannan zan kula da shi uwu. gwr ga bad code, kind to yu~',
          'zan iya gudanar da gwaje-gwaje, gyara fayiloli, sannan in buɗe please-look PRs. kawai faɗa kalmar, aboki uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Me muke tura yau?',
        'Me ke ranka?',
        'Me ya kamata OpenAmer ya duba?',
        'Ina ya kamata mu fara?',
        'Me ke buƙatar kulawa?'
      ],
      bodies: [
        "Tura bug, branch, tsari, ko ra'ayi. Zan bincika repo ɗin sannan in mayar da shi mataki na gaba mai takamaimai.",
        'Kawo lambar code, tambaya, ko inda ka tsaya. Zan karanta yanayin kafin in yi canje-canje.',
        'Tura aikin, hanyar da ta gaza, ko tsarin da ba a gama ba. Zan taimaka wajen mayar da shi aiki.',
        'Kawo matsalar, buri, ko fayil. Zan bincika tukunna sannan in tabbatar mataki na gaba ya zama takamaimai.',
        'Tura bayanan da kake da su. Zan taimaka wajen raba su zuwa tsari ko gyara.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} yana aiki. Me za mu yi a kai?',
        'Me ${label} OpenAmer yake buƙatar gani?',
        'Yanayin ${label} ya shirya.',
        'Me ya kamata ${label} OpenAmer ya tackle?',
        'Ina ya kamata mu fara?'
      ],
      bodies: [
        "Tura aikin, fayil, ko ra'ayi. Zan yi amfani da muryar da ka tsara sannan in tabbatar aikin ya kasance a cikin wannan repo.",
        'Kawo bayanan ko inda ka tsaya. Zan daidaita da personality ɗin da ka tsara.',
        "Tura matsalar, fayil, ko ra'ayi. Zan bi personality ɗin da ka tsara.",
        'Ajiye aikin a nan. Zan tabbatar aikin ya kasance a cikin repo ɗin.',
        'Ba ni bayanan sannan zan amsa a yanayin ${label}.'
      ]
    }
  },
  menu: {
    file: 'Fayil',
    view: 'Duba',
    agent: 'Wakili',
    help: 'Taimako',
    newSession: 'Sabon zama',
    settings: 'Saituna',
    sidebar: 'Sandar gefe',
    fileBrowser: 'Mai binciken fayiloli',
    layoutEditor: 'Editan shimfida',
    skills: 'Ƙwarewa',
    cron: 'Ayyukan da aka tsara',
    profiles: 'Bayanan martaba',
    agents: 'Wakilai',
    artifacts: 'Abubuwan da aka samar',
    keybinds: 'Gajerun hanyoyin madannai',
    about: 'Game da OpenAmer',
    search: 'Bincika',
    language: 'Harshe',
    theme: 'Jigo',
    themeLight: 'Haske',
    themeDark: 'Duhu',
    themeSystem: 'Tsarin'
  }
})
