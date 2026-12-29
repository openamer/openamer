import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// sm — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const sm = defineLocale({
  common: {
    error: 'Sese',
    expand: 'Fale',
    failed: 'Ua lepe',
    formatJson: "Fa'ava JSON",
    free: 'Tolea',
    loading: 'Ua loads…',
    notSet: "E le'i fa'ina",
    refresh: 'Fota fou',
    remove: "Ave'a",
    replace: 'Suia',
    retry: 'Toe faiga',
    run: "Fa'atuma",
    send: 'Auana',
    set: "Fa'ina",
    skip: 'Muta',
    update: "Fa'afou",
    on: 'I',
    off: "Fa'amuta",
    apply: "Fa'aafigi",
    back: "Toe fo'i",
    save: 'Teu',
    saving: 'Teu ana…',
    cancel: "Fa'atali",
    change: 'Suia',
    choose: 'Filifia',
    clear: "Fa'amolemole",
    close: 'Tapuni',
    collapse: "Fa'aititi",
    confirm: "Fa'amaonia",
    connect: "Fesoota'i",
    connecting: "Fesoota'i ana",
    continue: 'Tapea',
    copied: 'Ua fua',
    copy: 'Kopi',
    copyFailed: 'Nee fua',
    delete: "Po'a",
    docs: 'Tala',
    done: 'Ua faia',
    tryHint: term => `Taumafai “${term}”`
  },
  fileMenu: {
    revealFinder: "Fa'ia i Finder",
    revealExplorer: "Fa'ia i File Explorer",
    revealFileManager: 'Tatalo i toki e ia',
    revealInSidebar: 'Faasotu i toki faila',
    copyPath: 'Kopia le Ala',
    copyRelativePath: 'Kopia le Ala Faatulele',
    rename: 'Suʻi ia…',
    renameTitle: 'Suʻi ia',
    renameLabel: 'Igoa fou',
    deleteBody: 'E faʻatauleina i le ata ota — e faʻafu ai e faʻafo.',
    pathCopied: 'Ua kopia le ala',
    delete: 'Kamea',
    deleteTitle: name => `Kamea ${name}?`
  },
  boot: {
    ready: 'Ua sauni le OpenAmer Desktop',
    steps: {
      connectingGateway: "Fesoʻotai i le ata fa'apefea",
      loadingSettings: "O lo'o tau'ala OpenAmer settings",
      loadingSessions: "O lo'o tau'ala sesa talafeagai",
      startingDesktopConnection: "O lo'o amata le feso'ota'iga o le desktop",
      startingOpenAmerDesktop: "O lo'o amata le OpenAmer Desktop…"
    },
    errors: {
      backgroundExited: 'Ua faʻ exits le faʻagasoga o le OpenAmer.',
      backgroundExitedDuringStartup: 'Ua faʻ exits le faʻagasoga o le OpenAmer i le taimi e amu ai.',
      backendStopped: 'Ua taofio le backend',
      desktopBootFailed: 'Ua le manuia le boot o le desktop',
      gatewayConnectionLost: "Ua mālō le feso'otai i le punateway",
      gatewaySignInRequired: "E mana'ia le ulufau i le punateway",
      ipcBridgeUnavailable: "Ua le mana'ia le tadfa o le IPC o le desktop."
    },
    failure: {
      title: "Ua le mafai e OpenAmer ona fa'amata",
      description:
        "Ua le tu i le punateway o le aufafo. Taumafai i se tasi o laasaga o toe fa'afou. E leai se mea e tapeina ai ou talanoa po'o au fa'atupuga.",
      remoteTitle: "E mana'ia le ulufau i le punateway mamao",
      remoteDescription:
        "Ua expired le sesesame o le punateway mamao. Ulu mai fo'i e toe feso'otai. E leai se mea e tapeina ai ou talanoa po'o au fa'atupuga.",
      retry: "Toe fa'atatau",
      repairInstall: "Fa'afo'apia le fa'apisefea",
      useLocalGateway: "Fa'aaoga le punateway fa'apitonu",
      gatewaySettings: "Fa'atupuga o le punateway",
      back: "Fo'i",
      openLogs: 'Tatala riga',
      repairHint: "E toe fa'afu lea e le fa'apisefea le installer ma e ono tumau minute i se masini fou.",
      signOutAndSignIn: "Ulu mai fa'atosi & ulu mai",
      remoteFailureHint:
        "Siaki le URL o le punateway ma ulufau i lalo o Gateway settings, po'o switch i le punateway fa'apitonu.",
      hideRecentLogs: "Fa'itonu riga tafrecent",
      showRecentLogs: "Fa'atusa riga tafrecent",
      signedInTitle: 'Ua ulu mai',
      signedInMessage: "Toe feso'otai i le punateway mamao…",
      signInIncompleteTitle: 'Faʻaauauina le saini',
      signInIncompleteMessage: 'Tapuni le vaʻa login ae mae faʻaauauina le faʻamafuatanga.',
      signInFailed: 'Faʻaauauina le saini',
      signInToRemoteGateway: 'Sau i le gateway tuimotoga',
      identityProvider: 'lao iao',
      remoteSignInHint: signInLabel =>
        `Tu'ua le sesa o le browser remote na teu, ona tatala lea o le ${signInLabel}. Fa'aaoga le gateway local e sui i le bundled backend.`,
      signInWithProvider: provider => `Saini i totonu i le ${provider}`
    },
    desktopBootFailedWithMessage: message => `Ulutaga o le desktop na ListNode: ${message}`
  },
  notifications: {
    region: 'Fesoʻotaiga',
    hide: 'Tago',
    show: 'Faaa',
    clearAll: 'Maʻa uma',
    dismiss: 'Suʻe fesoʻotaiga',
    details: 'Faʻamatala',
    copyDetail: 'Kopi faʻamatala',
    copyDetailFailed: 'Faʻalavelaveina le kopiiina o faʻamatala fesoʻotaiga',
    backendOutOfDateTitle: 'Mua le backend',
    backendOutOfDateMessage:
      'Mua nui le OpenAmer backend o lau faʻapogai o desktop, ma e ono iai se faʻaogaga sesé. Faʻaupdateni e faʻalauteni.',
    installMethodUnsupportedTitle: 'E le faʻasaliaina le auala faʻapipii',
    updateOpenAmer: 'Faʻaupdateni OpenAmer',
    updateReadyTitle: 'Ua sauni le faʻaupdateni',
    seeWhatsNew: 'Vaʻa le mea fou',
    errors: {
      elevenLabsNeedsKey: 'E manaʻo ElevenLabs STT i le ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'Ua nafaʻia e ElevenLabs lau API key (401).',
      gatewayAuthFailed: 'Ua faili le faʻautautaga o le Gateway — siaki lau API_SERVER_KEY.',
      methodNotAllowed:
        'Ua nafaʻia e le tusa o OpenAmer Desktop lena talosaga (405 Hono Metodi E Taga Lafoa). Taumafai e toe fola OpenAmer Desktop.',
      microphonePermission: 'Ua faʻasitāina le permisiuna o le microphone.',
      openaiRejectedApiKey: 'Ua nafaʻia e OpenAI lau API key.',
      openaiTtsNeedsKey: 'E manaʻomia e OpenAI TTS se VOICE_TOOLS_OPENAI_KEY poʻo OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `Na te'a e le OpenAI le API key (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Faʻatonu le speech-to-text ina ia faʻaogā le aga leo.',
      couldNotStartSession: 'E le mafai ona amata le sesega leo',
      microphoneAccessDenied: 'Ua faʻasitāina le access o le microphone.',
      microphoneConstraintsUnsupported: 'E le lagāina e lenei masini ona constraints o le microphone.',
      microphoneFailed: 'Ua faʻaputa le microphone',
      microphoneInUse: 'Ua faʻaogā e se polokalama o isi le microphone.',
      microphonePermissionDenied: 'Ua faʻasitāina le permisiuna o le microphone.',
      microphoneStartFailed: 'E le mafai ona amata le faʻaogāna o le microphone.',
      microphoneUnsupported: 'E le lagāina e lenei runtime le faʻaogāna o le microphone.',
      noMicrophone: 'E le maua se microphone.',
      noSpeechDetected: 'E le maua se faʻalogo',
      playbackFailed: 'Ua faʻaputa le playback o le leo',
      recordingFailed: 'Ua faʻaputa le faʻaogāna o le leo',
      transcriptionFailed: 'Ua faʻaputa le transcription o le leo',
      transcriptionUnavailable: "Leai se fa'amatala leiseri.",
      tryRecordingAgain: 'Taumafai e toe recordi.',
      unavailable: 'Leai leiseri'
    },
    native: {
      approvalTitle: "E mana'ia se fa'atauiga",
      approveAction: "Fa'atauiga",
      rejectAction: 'Tuli',
      inputTitle: "E mana'ia se mea e ulufi",
      inputBody: 'Ua faatalitali OpenAmer ae e tali ai ou tali.',
      turnDoneTitle: 'Ua faamaonia OpenAmer',
      turnDoneBody: 'Ua sauni le tali.',
      turnErrorTitle: "Ua faife'olea le tusi",
      backgroundDoneTitle: 'Ua faamaonia le galuega o le tua',
      backgroundFailedTitle: "Ua faife'olea le galuega o le tua",
      creditsTitle: 'Nā paoa'
    },
    more: count => `${count} isi ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `Ua avanoa ${count} suiga fou${count === 1 ? '' : 's'}.`
  },
  billingBlock: {
    titleOpenamer: 'Ua sili OpenAmer i nā paoa',
    fallbackMessage: "Ua sili ou accounti i nā paoa. Fa'ae nā paoa e toe fa'aau ai.",
    openBilling: 'Tatala totogi',
    addCredits: "Fa'ae nā paoa",
    dismiss: 'Tutupu',
    titleProvider: provider => `Ua mae'a credit — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Natia le vaega o le tauava',
    showSidebar: "Faa'ita le vaea lateral",
    search: "Su'e",
    searchTitle: "Su'e sesii, vaafo, ma galuega",
    swapSidebarSides: 'Suia itu o le vaea lateral',
    swapSidebarSidesTitle: 'Suia itu o sesii ma le browser faila',
    hideRightSidebar: 'Tago le vaea lateral matae',
    showRightSidebar: "Faa'ita le vaea lateral matae",
    muteHaptics: "Fa'amuta le haptic",
    unmuteHaptics: "Fa'aola le haptic",
    openSettings: "Tatala le fa'atonu",
    openStarmap: 'Tatala le graafi o le manatua',
    openKeybinds: "Auala tu'ufa'oga o le keyboard",
    layoutEditor: "Fa'edit o le loutou",
    layoutEditorTitle: "Fa'atatau o le layout — ⌘-click e toe fa'aleleia le layout",
    minimize: "Fa'aitiiti",
    maximize: "Fa'atele",
    closeWindow: 'Tapuni'
  },
  keybinds: {
    title: "Auala tu'ufa'oga o le keyboard",
    search: "Su'e auala tu'ufa'oga…",
    rebind: "Toe fa'apina",
    reset: "Toe fa'afo i le tulaga masani",
    resetAll: "Toe fa'afo uma",
    pressKey: 'Pressa ki e ki…',
    set: 'Faʻa',
    categories: {
      composer: 'Tusa',
      profiles: 'Profale',
      session: 'Vaʻega',
      navigation: 'Faʻaga',
      view: 'Vaʻela'
    },
    actions: {
      'keybinds.openPanel': 'Tatala nā hifito o le keyboard',
      'nav.commandPalette': 'Tatala le paleti kauʻoga',
      'nav.commandCenter': 'Tatala le pulega kauʻoga',
      'nav.settings': 'Tatala nā faʻatūnuga',
      'nav.profiles': 'Tatala nā profale',
      'nav.skills': 'Tatala nā tomai',
      'nav.messaging': 'Tatala talofa',
      'nav.artifacts': 'Tatala nā mea fua',
      'nav.cron': 'Tatala nā galue faʻatūnuga',
      'nav.agents': 'Tatala nā agene',
      'session.new': 'Vaʻega fou',
      'session.newTab': 'Tab o vaʻega fou',
      'session.newWindow': 'Fale fou',
      'session.next': 'Vaʻega sosoo',
      'session.prev': 'Sesa talu ai',
      'session.slot.1': 'Suia i se sesa talu mai 1',
      'session.slot.2': 'Suia i se sesa talu mai 2',
      'session.slot.3': 'Suia i se sesa talu mai 3',
      'session.slot.4': 'Suia i se sesa talu mai 4',
      'session.slot.5': 'Suia i se sesa talu mai 5',
      'session.slot.6': 'Suia i se sesa talu mai 6',
      'session.slot.7': 'Suia i se sesa talu mai 7',
      'session.slot.8': 'Suia i se sesa talu mai 8',
      'session.slot.9': 'Suia i se sesa talu mai 9',
      'session.focusSearch': 'Suia i nga sesa',
      'session.togglePin': 'Pinia / unpinia le sesa o iai',
      'workspace.newWorktree': 'Worktree fou',
      'composer.focus': "Fa'afoki le composer",
      'composer.modelPicker': 'Tatala le filerifa model',
      'composer.voice': 'Amata / taofia le talanoa leo',
      'view.toggleSidebar': 'Fesootai le sidebar o nga sesa',
      'view.toggleRightSidebar': 'Fesootai le browser faili',
      'view.toggleReview': 'Fesootai le pane toe',
      'view.showFiles': 'Nunae le browser faili',
      'profile.switch.10': 'Suʻi i le poloa 10',
      'profile.switch.11': 'Suʻi i le poloa 11',
      'profile.switch.12': 'Suʻi i le poloa 12',
      'profile.switch.13': 'Suʻi i le poloa 13',
      'profile.switch.14': 'Suʻi i le poloa 14',
      'profile.switch.15': 'Suʻi i le poloa 15',
      'profile.switch.16': 'Suʻi i le poloa 16',
      'profile.switch.17': 'Suʻi i le poloa 17',
      'profile.switch.18': 'Suʻi i le poloa 18',
      'profile.next': 'Poloa e sosoo ai',
      'profile.prev': 'Poloa e mui ai',
      'profile.toggleAll': 'Fesitaili atauna o poloa uma',
      'profile.create': 'Faia poloa',
      'composer.send': 'Auina mesagi',
      'composer.newline': 'Faʻaputu laina',
      'composer.steer': 'Faʻataʻia le ega e faʻatonuina',
      'composer.queue': 'Tuʻuina le mesagi',
      'composer.sendQueued': 'Auina le ega e faasisitā',
      'composer.mention': 'Faʻasinato faili, fale, URL',
      'composer.slash': 'Palette o faʻatonu slash',
      'view.showTerminal': 'Fesituli termina',
      'view.newTerminal': 'Termina fou',
      'view.nextTerminal': 'Termina sosoo',
      'view.prevTerminal': 'Termina talu ai',
      'view.closeTerminal': 'Tapoia termina',
      'view.terminalSelection': 'Aufa filifiliga termina i le tusitala',
      'view.closeTab': "Tapoia ta'ua",
      'view.reopenTab': "Toe tatala ta'ua tapoia",
      'view.flipPanes': "Fesituli itu o le bar sa'o",
      'appearance.toggleMode': 'Fesituli mālamā / pouli',
      'profile.default': "Suia i le profile fa'apea",
      'profile.switch.1': 'Suia i le profile 1',
      'profile.switch.2': 'Suia i le profile 2',
      'profile.switch.3': 'Suia i le profile 3',
      'profile.switch.4': 'Suia i le profile 4',
      'profile.switch.5': 'Suia i le profile 5',
      'profile.switch.6': 'Suia i le profile 6',
      'profile.switch.7': 'Suia i le profile 7',
      'profile.switch.8': 'Suia i le profile 8',
      'profile.switch.9': 'Suia i le profile 9',
      'composer.help': 'Fesoasoani fafalie',
      'composer.history': "To'otai le popover / talafa'ina",
      'composer.cancel': "Tapena le popover · fa'cancelia le fa'running"
    },
    subtitle: open => `Kiliki i se shortcut e toe fa'avavalo ai · ${open} e toe tatala ai lenei panel.`,
    conflictWith: label => `Fa'avavalo foi i le “${label}”`
  },
  language: {
    label: 'Gagana',
    description: 'Filifia le gagana mo le interfisi o lau komekauta.',
    saving: 'E teuina le gagana…',
    saveError: "Ua faila le fa'atupdateina o le gagana",
    switchTo: 'Suia le gagana',
    searchPlaceholder: "Su'e gagana…",
    noResults: 'Ua leai se gagana'
  },
  settings: {
    closeSettings: "Tapena le fa'atonuga",
    exportConfig: "Fa'exporta le fa'aconfiguration",
    importConfig: "Fa'importa le fa'aconfiguration",
    resetToDefaults: "Toe fa'afo i le masani",
    resetConfirm: "Toe fa'afo ia te uma o fa'atonuga i le masani a OpenAmer?",
    exportFailed: "Ua faila le fa'exportina",
    resetFailed: "Ua faila le toe fa'afoina",
    nav: {
      providers: "Fa'usia",
      providerAccounts: 'Akausi',
      providerApiKeys: "Ki'i API",
      providerCustomEndpoints: "Punti Fa'apito",
      gateway: 'Teu',
      apiKeys: 'Mea Faigalomea & Kiagi',
      keybinds: "Lave Fa'apito",
      keysTools: 'Mea Faigalomea',
      keysSettings: 'Tulaga',
      archivedChats: "Talanoa Fa'archivio",
      about: "Fa'amataloga",
      billing: 'Totiga',
      notifications: "Fa'asosiliaga",
      plugins: "Fa'plugini",
      mcp: 'MCP',
      groups: {
        chat: 'Talanoaga & tali',
        connect: 'Avanoa & ki',
        behavior: 'Amio',
        surface: "Feso'ota'iga",
        system: 'Faiga'
      },
      appearanceViews: {
        display: "Fa'aaliga",
        language: 'Gagana',
        pet: 'Soa',
        theme: 'Autu'
      },
      modelViews: {
        main: "Fa'ata'ita'iga autu",
        fallback: "Fa'ata'ita'iga fa'asao",
        auxiliary: "Fa'ata'ita'iga fesoasoani",
        subagents: 'Sui laiti',
        moa: "Fa'afefiloi o Sui"
      }
    },
    plugins: {
      title: "Fa'plugini Talapolea",
      blurb:
        "Ua uta atu fa'extensions UI i lenei polokalema — ua fa'aputuina ma le polokalema, po'o ua tu'u i le folda desktop-plugins (e aofia ai na e tusa e OpenAmer). O le fa'amaloina e ave ese ai le fa'plugini i le taimi, ma e fa'asālaveina i toe fanauga.",
      openFolder: "Tatala le folda o fa'plugini",
      rescan: "Su'esega toe",
      reveal: "Fa'atala i le fa'atonuga faila",
      enable: "Fa'amolemole",
      disable: "Fa'amalo",
      failed: 'Ua fail',
      empty: "Leai ni fa'apisega desktop i fa'aputuina yeti.",
      kinds: {
        bundled: "e fa'aputuina",
        disk: 'i le disiki',
        runtime: "Taima fa'agaioina"
      },
      count: n => `Ua faapipii ${n}`,
      manage: "Fa'aputao plugin a le agent"
    },
    notifications: {
      title: "Fa'asosega",
      intro:
        "Fa'asosega masani a'oega desktop, fa'atusina ai i fa'alofa o ia lafo. E fa'apea ai i le masina — o ia komepuuta e ia ai ona lava.",
      enableAll: "E enabling fa'asosega",
      enableAllDesc: "Ki'i matua. Tumuli lenei e ia mute ai fa'asosega uma i lalo.",
      focusedHint: "O alafi fa'atumau na'o e fa'aleia ae ua fa'atali OpenAmer i le tua.",
      kinds: {
        approval: {
          label: "E mana'ia le fa'atauta",
          description: "E fa'atali se polopolo e fa'atau ai e te mana'ia pe tala'olea."
        },
        input: {
          label: "E mana'ia se fa'ulufi",
          description: "Ua fa'afesoka OpenAmer se fesogi, po'o e mana'ia se galue password po'o se sili fa'apa'apa'a."
        },
        turnDone: {
          label: 'Ua sauni le tali atu',
          description: "Ua mae se taimi e fa'atali ai OpenAmer i le tua."
        },
        turnError: {
          label: 'Ua faifea se taimi',
          description: "Ua fa'iga se taimi i se sesega."
        },
        backgroundDone: {
          label: 'Ua mae se galue i le tua',
          description: "Ua oti se polopolo o le ki'i i le tua."
        },
        credits: {
          label: "Alafi aiga'aitolia",
          description: "Ua momoe pe ua toe fa'atagalina le avaiga nafua."
        }
      },
      test: "Se'i fakamolemole",
      testTitle: 'OpenAmer',
      testBody: 'Ua galago lelei fakamolemole.',
      testSent:
        "Ua tonuina le su'ega. Afai e le fa'aali se mea, siaki pea ou fa'atagaina le fa'atagaina fakamolemole a laoga fesogi ai ma le Focus/Do Not Disturb.",
      testUnsupported: 'O leega fakamolemole e le lag Supported.',
      completionSoundTitle: "Togologo i le Fa'atutupu",
      completionSoundDesc: "Ua ta'ia aisea se fua a le agent. Filifili se preset ma si'i iinei.",
      completionSoundPreview: "Si'i"
    },
    sections: {
      model: "Fa'amodela",
      chat: 'Talanoa',
      appearance: 'Fofoa',
      workspace: 'Eega',
      safety: 'Saogatoga',
      memory: "Manatu & Fa'atonutonu",
      voice: 'Leoga',
      advanced: "Fa'avale"
    },
    searchPlaceholder: {
      about: 'Moe OpenAmer Desktop',
      config: "Su'e fa'atonutonu...",
      gateway: "Feso'otai gateway...",
      keys: 'Sauni i kiʻi API...',
      mcp: 'Sauni i servera MCP...',
      sessions: 'Sauni i sesaga teu maua...'
    },
    appearance: {
      embedsTitle: "Fa'aptona i fa'aau",
      embedsDesc:
        "Faafoaga auro mai mai fa'aptona o fa'aalu (YouTube, X, …). E aai le Fono se e fa'amolemole ai se ae ia taimai; e fa'apotopotoga mai taimai; e fa'amutu ai se e fa'atau ai.\nE fai lē fuafoaga a'o fa'apotopotoga manu ia tagata mana'a; e fa'amutu ai se e fa'atau ai.",
      embedsAsk: 'Fono',
      embedsAlways: 'Ia taimai',
      embedsOff: "Fa'amutu",
      product: 'Oloa',
      productDesc: "Galuega o mea faigofigo i tagata fa'atasi ma fa'afiofi poto.",
      technical: 'Tekisinia',
      technicalDesc: "Includa ia manu o mea faigofigo, fa'apiogo, ma fa'amatala au i lalo.",
      themeTitle: 'Autu',
      themeDesc: "Na palettes o desktop fa'apea. E fa'aogia le ata e filifia i luga.",
      installTitle: "Fa'apotopotoga mai mai VS Code",
      installDesc:
        "Fa'amuta se ID o fa'extension a Marketplace (e.g. dracula-theme.theme-dracula) i lona o luluina i se palette o desktop.",
      installButton: "Fa'apotopotoga",
      installing: "E fa'apotopotoga…",
      installError: "E le mafai ona fa'apotopotoga ai le autu.",
      removeTheme: "Ave'esua le autu",
      importedBadge: "Ua fa'apotopotoga",
      pet: {
        title: 'Manifi',
        intro:
          "Fa'apua se pusi a `petdex` e animatisi o fa'atasi i luga o le app ma fa'aloga i mea e fa'atutoua e `OpenAmer` — o fa'oso i taimi e fa'atonu lakiti, o fiafiafi pea ua manu, o fesago pea e sipi.",
        restartHint:
          "E mana'o se toe fa'amale vave o pusi — o le app o fa'oso e 'ua amua ona 'a fa'atauina lenei featuri. Ia kilogi ma toe tatala `OpenAmer`, ona toe fai mai iinei.",
        on: 'Ae',
        off: 'Le',
        scaleTitle: 'Tele',
        scaleDesc: "Suia le tele o le pusi e fa'atasi. E aoga i na'o e ia uma i taimi nei.",
        roamTitle: "Taa'ea",
        roamDesc: "Taga e 'ai e tafe ai le pusi i totonu o le va'a'a i le taimi e iti ai.",
        chooseTitle: 'Filifia se pusi',
        chooseDesc: "O le filifia o se pusi e fa'aputu (pe a e mana'o) ma fa'anauga.",
        searchPlaceholder: "Su'e pusi…",
        unreachable: "Le'i mafai ona au i le galeri o `petdex`. Va'ai lou feso'otai ma toe tatala lenei itulau.",
        installedTag: "ua fa'aputu",
        generatedTag: 'ua fua',
        deleteBody: "O le tapea lena e tapea maopoopo le pusi — e le mafai ona toe fa'aputuina.",
        deleteConfirm: 'Tapea',
        renameTitle: "Toe su'a igoa le pusi",
        renamePlaceholder: "Fa'asa'ina le igoa o le pusi",
        renameSave: 'Teu',
        noneAvailable: "E leai se pusi e mafai ona fa'anauga i taimi nei.",
        turnOnFailed: 'E le mafai e matou ona tafuina le fua.',
        turnOffFailed: 'E le mafai e matou ona mate le fua.',
        noMatch: query => `E leai ni pets e tutusa ma le "${query}".`,
        countCapped: (cap, total) => `O lo'o fa'aali le ${cap} mai le ${total} — tusi e fa'aitiitia ai.`,
        count: n => `${n} fagafao${n === 1 ? '' : 's'}.`,
        uninstall: name => `Aveese le ${name}`,
        delete: name => `Kamea le ${name}`,
        deleteTitle: name => `Kamea le ${name}?`,
        rename: name => `Sui igoa o le ${name}`,
        exportPet: name => `Auina atu ${name}`,
        adoptFailed: slug => `E le'i mafai ona fa'aumia le ${slug}`,
        uninstallFailed: slug => `E le'i mafai ona aveese le ${slug}`,
        renameFailed: slug => `E le'i mafai ona sui le igoa o le ${slug}`,
        exportFailed: slug => `E le'i mafai ona export le ${slug}`
      },
      title: 'Foliga',
      intro:
        'O niʻa faʻamolemole e faʻapefede ai faʻaoga o le desktop. O le pule e faʻaputuga le puputu; o le theme e faʻaputuga le palette o lanu ma te faʻaofiga o le chat surface.',
      colorMode: 'Ao Pule',
      colorModeDesc: 'Filifili se aiga poʻe faʻatagaina ai OpenAmer e mulimuli i te faʻasetupo o lau sistema.',
      toolViewTitle: 'Faʻaoga Faʻaputuga',
      toolViewDesc:
        'O le oloologa e natala ai faaputuga taʻitoʻi o faasomoaga; o le tekinia e faʻaofina ai input/output atoa.',
      uiScaleTitle: 'Fua UI',
      translucencyTitle: 'Panoasopano o le Faʻagiupi',
      translucencyDesc: 'Vaili toʻotou desktop e ala i le faʻagiupi atoa. macOS ma Windows ae.',
      backdropTitle: 'Teu o le Talatala',
      backdropDesc: 'O le ata o se statue e sili manao i tua o le talatala.',
      uiScaleDesc: (percent: number) =>
        `Fa'aloloto le tusitusiga ma fa'ata'ita'iga i totonu o le app. Cmd/Ctrl fa'atasi ai ma le +, - ma le 0 e mafai foi. O le taimi nei: ${percent}%.`,
      embedsReset: (count: number) => `Toe seti ${count} ua fa'atagaina ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Na teu mo le profile ${profile} — o le ta'itasi lava le profile e iai lona theme.`,
      installPlaceholder: 'tagata lomitusi.faʻaopoopoga',
      installed: name => `Ua fa'aputasi le “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Lanume e sili ona ata i luga o le uliuli — matafesimali',
        ember: 'Crimson mafana ma bronze — o le vibe o le forge',
        midnight: "Polū-liliuli loloto ma fa'amatalaga malulu",
        mono: "Grayscale mama — minimali ma fa'atau",
        openamer: "Neutrals tioa mea ma fa'amatalaga lanume o OpenAmer",
        'openamer-2026': 'Greys tuʻatuli, actions e sosoo lalo, composer pill — tulaga 2026',
        slate: 'Slate blue malulu — theme faʻatele mo faʻalautoga',
        'openamer-2027': "Tapoleni pepa fa'apapa, uliuli obsidian, tasi le fa'ailo lanu moana — le tulaga mo le 2027"
      },
      themeSearchPlaceholder: 'Search i au themes poʻo le VS Code Marketplace…',
      themeMarketplaceTag: 'Mai le VS Code Marketplace'
    },
    modeOptions: {
      light: {
        label: 'olite',
        description: 'Puputu e sili ile ile'
      },
      dark: {
        label: 'Tumuā',
        description: 'Sega e ita ai glare'
      },
      system: {
        label: 'Sistema',
        description: 'Mulimuli i te foliga o le OS'
      }
    },
    about: {
      versionUnavailable: 'E le faʻaaea le faʻamalamaga',
      updates: 'Faʻamalamaga',
      checkNow: 'Siaki i tēnei manu',
      checking: 'E siaki nei…',
      seeWhatsNew: 'Vaʻaiga mea fou',
      updateNow: 'Faʻamalamaga i tēnei manu',
      releaseNotes: 'O faʻamalamaga o lenei faʻamata',
      onLatest: 'O iaʻo i le faʻamalamaga sili ona fou.',
      installing: 'E faʻatupuina se faʻamalamaga i tēnei manu.',
      cantUpdate: 'E le mafai e ia nei foafoa ona faʻamalamaga ia i roto o ia app.',
      cantReach: 'E le mafai e matou ona sosoo i se server o faʻamalamaga.',
      tapCheck: 'Tapē "Siaki i tēnei manu" e vaʻai ai i faʻamalamaga.',
      justNowSuffix: '· tā vape',
      automaticUpdates: 'Faʻamalamaga faʻautauta',
      automaticUpdatesDesc: 'E siaki e OpenAmer faʻamalamaga i le background ma e faʻ informs atu ia oe pe a faʻa mae.',
      never: 'mō lati',
      justNow: 'tā vape',
      heading: 'OpenAmer mo le Komepiuta',
      version: value => `Lomiga ${value}`,
      updateReady: count => `Ua sauni se update fou (e aofai ai le ${count} suiga${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Na siaki mulimuli lava ${age}`,
      branchCommit: (branch, commit) => `Lālā ${branch} · Faamaumauga o suiga ${commit}`,
      minAgo: count => `${count} minute ua mavae`,
      hoursAgo: count => `${count} itula ua mavae`,
      daysAgo: count => `${count} aso ua mavae`
    },
    config: {
      none: 'Leai',
      noneParen: '(leai)',
      builtinOnly: 'Na o ia mai',
      notSet: "E le fa'atūina",
      commaSeparated: 'Avalefia i komisi',
      loading: "O lo uta o le fa'atinu OpenAmer...",
      emptyTitle: "Leai se mea e fa'aconfigure ai",
      emptyDesc: "E leai ni fa'afono e mafai ona suia i lenei vaega.",
      failedLoad: "Ula fa'ainuina",
      autosaveFailed: "Ula fa'ainuina o le teu",
      imported: 'Ula import o le config',
      invalidJson: "E fa'aigoa le JSON o le config",
      keepAwakeTitle: 'Taumafa e le moe le komeputa',
      keepAwakeDesc:
        "Pu'eina le komeputa mai ona moe ina ia faaauau pea i tau ma po'a umi. E mafai ona fa'ahiuli lava o le fa'ata."
    },
    credentials: {
      pasteKey: 'Tuu i le ki',
      optional: 'Filofai',
      enterValueFirst: "Fa'atau se taua muamua.",
      couldNotSave: 'Ula le teuina o le credential.',
      remove: "Ave'ese",
      getKey: 'Maua se ki',
      saving: 'Te teuina',
      pasteLabelKey: label => `Paste le ki ${label}`
    },
    envActions: {
      credentialActions: 'Gaitsi o tusi faamafai',
      manageInKeys: 'Pule i ki e API Keys',
      docs: 'Faasiga',
      hideValue: 'Natia le taufaa',
      revealValue: 'Faamatala le taufaa',
      replace: 'Suia',
      set: 'Faatupu',
      clear: 'Faamolemole',
      actionsFor: label => `Gaioiga mo le ${label}`
    },
    gateway: {
      loading: 'O loa faaputu ona tuigatoga o le gateway...',
      unavailableTitle: 'E le faaopoopoina nā tuigatoga o le gateway',
      unavailableDesc: 'E le faaopoopoina e le fesoai IPC o le desktop nā tuigatoga o le gateway.',
      title: 'Fesoai o le Gateway',
      envOverride: 'Faataiga o le siata',
      intro:
        'E amau ai e OpenAmer Desktop i le gateway sao i totona o le masina. Faʻaoga le gateway remote ua e manaia e faʻauu ma e faʻaau i se masina e faʻatatau poʻo i se proxy faʻatigāina. Filifili se profetale i lalo e faʻaulu ai i se host remote.',
      appliesTo: 'E amau i',
      allProfiles: 'Profetale uma',
      defaultConnection: 'Fesoai faʻaputu mo profetale uma e leai ana faʻataiga.',
      envOverrideTitle: 'O nā muagana o le siata o loa pulea i lenei sesibe o le desktop.',
      envOverrideDesc:
        'Faʻanoa OPENAMER_DESKTOP_REMOTE_URL ma OPENAMER_DESKTOP_REMOTE_TOKEN e faʻaoga ai nā tuigatoga o loa i lalo.',
      cloudNoAgents: {
        before: 'E leai se sofisituli i luga o lenei tala. Faaia se tasi i le',
        linkText: 'portal OpenAmer',
        after: ', ona toe fetii.'
      },
      cloudRefresh: 'Toe fetii',
      cloudConnect: "Feso'otai",
      cloudConnecting: "Feso'otai ana…",
      cloudDiscoverFailed: 'E le mafai ona uta i au sofisituli o le OpenAmer Cloud',
      cloudConnectFailed: "E le mafai ona feso'otai i lena sofisituli",
      cloudSignInFailed: 'E le mafai ona ulufili i le OpenAmer Cloud',
      cloudSignedOutTitle: "E ulu mai fa'amavae i le OpenAmer Cloud",
      cloudSignedOutMessage: "Ua fa'amolemole le sesisoni o le OpenAmer Cloud.",
      cloudConnectedTitle: "Ua feso'otai",
      cloudConnectedPill: "Ua feso'otai",
      cloudAgentProvisioning: 'E faataitai ana…',
      remoteUrlTitle: 'URL mamao',
      remoteUrlDesc:
        'URL faavaeia mo le backend tuimotagi o le dashboard mamao. E faaopoopo fa prefixes o le ala, mo se faataata /openamer.',
      probing: "E siaki pe faapefea ona fa'autautoga lenei gateway…",
      probeError:
        "E leai lava ina sosoo lenei gateway. Siaki le URL — o le aisea o le fa'autautoga o le ai ae ona tali mai.",
      signedIn: 'Ua ulufili',
      signIn: 'Ulufili',
      modeTitle: 'Fuafuaga',
      localTitle: "Gateway fa'apotopotoga",
      localDesc: "E start se backend OpenAmer tuma'privati i le localhost. O le taua lea ma e galue e a'oa i luga.",
      inheritTitle: 'Afea gateway taua',
      inheritDesc: "Ave'ese le fa'ata overrides a fa'asinoga lea ma afea ai le feso'otai taua.",
      remoteTitle: 'Gateway mamafa',
      remoteDesc: "Feso'otai le ie desktop lea i se backend OpenAmer mamafa.",
      remoteAuthHint:
        "E fa'aogia e gateway fa'atalitali le OAuth po'o se igoa fa'asinoga ma se upu fa'asinoga; e ono aofia i se token faiga.",
      cloudDesc: "Ulutau fa'once i le OpenAmer Cloud ma filifiga mai i agente i lau aka — e a'oa se URL e te fa'paste.",
      cloudSignIn: 'Ulutau i le OpenAmer Cloud',
      cloudSignedIn: 'Ua ulutau i le OpenAmer Cloud',
      cloudNeedsSignIn: "Ulutau i le OpenAmer Cloud e va 'ai'oa i agenti i lau aka.",
      cloudSignedInDesc: "Ua ulutau. Filifiga se agenti i lalo; e fa'afou fa'autometiko le sesisoni.",
      cloudAgentsTitle: 'Au agente',
      cloudOrgPickerTitle: "Filifiga se fa'apotopotoga",
      cloudOrgSelect: 'Filifiga',
      cloudOrgChange: "Suia fa'apotopotoga",
      cloudLoadingAgents: 'E loading au agente…',
      signOut: "Fa'amutu",
      authTitle: 'Autentiki',
      authSignedInPassword:
        "E fa'aogaina e le gateway lena se username ma se password. Ua ulufi mai; e ta'oina oti ia sesepa.",
      authSignedInOauth: "E fa'aogaina e le gateway lena le OAuth. Ua ulufi mai; e ta'oina oti ia sesepa.",
      authNeedsPassword:
        "E fa'aogaina e le gateway lena se username ma se password. Ulafy mai e fa'autōia ai lē fa'apilēlē.",
      tokenTitle: 'Toka o le sesepa',
      tokenDesc:
        "O le toka o le sesepa e fa'aogaina mo le dashboard, REST, ma WebSocket. Tu'u po'a e fa'atumau ai le toka.",
      savedToken: "Fa'atumau",
      pasteSessionToken: "Fa'apipii le toka o le sesepa",
      testRemote: "Su'e le mamao",
      saveForRestart: "Teu mo lē toe fa'amutu",
      saveAndReconnect: "Teu ma toe feso'otai",
      diagnostics: 'Diagnostic',
      diagnosticsDesc: "Fa'aatali le `desktop.log` i lou fa'apegia faila — aoga pe a fa'amava le gateway.",
      openLogs: 'Tatala log',
      incompleteTitle: "O le gateway mamao e le'i complete",
      incompleteSignIn: 'Siai se URL mamao ma ulufy mai ae sua i le gateway mamao.',
      incompleteToken: 'Siai se URL mamao ma se toka sesepa ae sua i le gateway mamao.',
      incompleteSignInTest: "Siai se URL mamao ma ulufy mai ae su'e.",
      incompleteTokenTest: "Siai se URL mamao ma se toka sesepa ae su'e.",
      enterUrlFirst: 'Enter seʻi URL mamao muamua.',
      restartingTitle: 'Fesoʻo gateway toe faʻamava.',
      savedTitle: 'Ua faʻasoa faʻatonuga gateway.',
      restartingMessage: 'OpenAmer Desktop o toe fesoʻoi faʻaigoa ia faʻatonuga i faʻasavinga — e toe tū pea le shell.',
      savedMessage: 'Ua faʻasoa mo le toe faʻamava.',
      reachableTitle: 'E faigata le gateway mamao.',
      signedOutTitle: 'Ua faʻamavae.',
      signedOutMessage: 'Ua faʻamaseka le sesisi gateway mamao.',
      failedLoad: 'Ua faʻotino le uta i faʻatonuga gateway.',
      signInFailed: 'Ua faʻotino le ulufili.',
      signOutFailed: 'Ua faʻotino le faʻamavae.',
      testFailed: 'Ua faʻotino le suʻega gateway mamao.',
      applyFailed: 'Ua faʻatonu faʻaoga ia faʻatonuga gateway.',
      saveFailed: 'Ua faʻasoa faʻatonuga gateway.',
      sshTitle: 'Fesoʻoi e SSH.',
      sshDesc:
        'E faʻamata OpenAmer i le mamao e SSH ma ua tuniaina i lenei app — e iai se mea e faʻamata pe faʻamatala oe. E manaʻomia se ulufilo SSH e faʻaigoa e galue i se host.',
      sshTrustHint: 'O faʻamanaa ma ua pinia le kiʻi e faʻaigoa muamua; o nisi suʻesuina e lē faʻatagaina.',
      sshHostDesc: 'user@host, po o se Host alias mai ~/.ssh/config.',
      sshHostPick: 'Filifia se host…',
      sshHostPickTitle: 'Masina host',
      sshHostPickDesc: 'Se alias o masina host mai ~/.ssh/config, poʻo Faʻapito e taʻu se.',
      sshHostCustom: 'Faʻapito (taʻu ae)…',
      sshUserTitle: 'Faʻagaao',
      sshUserDesc: 'Ga = ~/.ssh/config poʻo le faʻagaao o iai.',
      sshUserPlaceholder: 'mai ~/.ssh/config',
      sshPortTitle: 'Porta SSH',
      sshPortDesc: 'Ga = 22 poʻo le port o ~/.ssh/config.',
      sshKeyTitle: 'Faila identity',
      sshKeyDesc: 'Kiʻotega tuma. Ga = ssh-agent poʻo ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Amusa OpenAmer (fila)',
      sshOpenAmerPathDesc: 'Amusa ata o le openamer binary i luga o le masina remote. Ga = faʻautometi.',
      sshOpenAmerPathPlaceholder: 'Faʻautometi',
      sshTestConnection: 'Suʻe SSH',
      sshConnect: 'Fesoʻotai',
      sshButtonsHint: 'Teu: e faʻaogai i le faʻamaleaga e sosoo ai. Fesoʻotai: e toe fesoʻotai mai.',
      sshIncompleteHost: 'Taʻu se masina host SSH i mua o le fesoʻotai.',
      sshErrUnreachable: 'Le faʻaaea atu i le masina host i le SSH. Siʻi toʻa le host, port, ma lau fesoʻotai.',
      sshErrAuth:
        'Le moni atu o le faʻautuinga SSH. Uta le kiʻotega i le ssh-agent (ssh-add) poʻo seta se IdentityFile i ~/.ssh/config — OpenAmer e faʻaoga ssh e le faʻatalitali.',
      sshErrHostKey:
        'Ua SUIA le kiʻotega o le host talu ai fua. Siʻi toʻa ua faʻatalitali, ona fua le ssh-keygen -R <host> toe fesoʻotai.',
      sshErrNotInstalled:
        "OpenAmer e le'i fa'aputuia i se masina mamao. Fa'aputuia iina (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) po'o fa'afu le ala OpenAmer.",
      sshErrPlatform: "E le'i lagā le masina mamao. OpenAmer Desktop SSH mode e lagā manaoga Linux, macOS, ma Windows.",
      sshErrTimeout: "E fa'ai'a le feso'otai SSH. E ono le masina e fa'aigoa pe fa'amoe.",
      sshErrUpdateRequired: "Fa'afou OpenAmer i se masina mamao ae feso'otai ai ma Desktop SSH.",
      sshErrUnknown: "E le'i manuia le feso'otai SSH.",
      profileConnection: profile =>
        `Feso'ota'iga e fa'aaoga na'o le taimi e avea ai le “${profile}” ma le profile o lo'o fa'agaioi. Filifili le Use default gateway e aveese ai lona override.`,
      cloudTitle: 'Ao OpenAmer',
      cloudSignInTitle: 'Ao OpenAmer',
      cloudOrgRole: role => `Togā: ${role}`,
      cloudConnectedTo: name => `Ua feso'ota'i i le ${name}.`,
      cloudStatusLabel: status => `Tulaga: ${status}`,
      signInWith: provider => `Saini i totonu i le ${provider}`,
      authNeedsOauth: provider =>
        `O lenei gateway e fa'aaoga le OAuth. Saini i totonu i le ${provider} e fa'amaonia ai lenei desktop app.`,
      existingToken: value => `Token o lo'o ia ${value}`,
      connectedTo: (baseUrl, version) => `Ua feso'ota'i i le ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshHostTitle: 'Talimalo',
      sshReachable: (host, platform) => `E mafai ona fesootai: ${host} (${platform}) — ua maua le OpenAmer`
    },
    keys: {
      loading: "O lo'o utaina ki API ma fa'amaoniga...",
      failedLoad: "E le'i manuia le loadedina o API keys",
      empty: "E le'i fa'ausa se mea i lenei categoria."
    },
    mcp: {
      loading: "O lo'o utaina seva MCP...",
      failedLoad: "E le'i manuia le loadedina o MCP config",
      nameRequiredTitle: 'E manaoga le suafa',
      nameRequiredMessage: "Tu'uina le config key mo lenei MCP server.",
      objectRequired: 'E manaoga le server config i se JSON object',
      invalidJson: "E le'i aoga le MCP JSON",
      saveFailed: "E le'i manuia le fa'asa",
      removeFailed: "E le'i manuia le ave'esea",
      gatewayUnavailableTitle: "E le'i avala le gateway",
      gatewayUnavailableMessage: "Feso'otai toe le gateway ae toe uta'iina MCP.",
      reloadedTitle: "E toe uta'iina MCP tools",
      reloadedMessage: "E fa'aoga schemas fou o tools i feaiga fou.",
      reloadFailed: 'Fa failo le toe uta o MCP',
      savedTitle: 'Ua teuina le server MCP',
      newServer: 'Server fou',
      reload: 'Toe uta le MCP',
      reloading: 'Kei toe uta...',
      emptyTitle: 'Leai ni server MCP',
      emptyDesc: 'Faaopo e se server stdio poʻo HTTP e faʻa expose ai mea faigaloga MCP.',
      disabled: 'Ua faʻamuta',
      editServer: 'Faʻedit e server',
      name: 'Igoa',
      serverJson: 'JSON o le server',
      remove: 'Tavea',
      saveServer: 'Teuina e server',
      test: 'Suʻe faʻamala',
      testing: 'Kei suʻe faʻamala...',
      testFailed: 'Fa failo le faʻamala',
      tabServers: 'Server',
      tabCatalog: 'Kataloga',
      catalogLoading: 'Kei uta kataloga MCP...',
      catalogLoadFailed: 'Fa failo le uta o kataloga MCP',
      catalogEmpty: 'E leai se mea e faaau.',
      catalogInstalled: "Ua fa'aputu",
      catalogEnabled: 'Ua galue',
      catalogNeedsInstall: "E mana'ua le fa'aputu",
      catalogInstall: "Fa'aputu",
      catalogInstalling: "Fa'aputu...",
      catalogEnvRequired: "E fa'atumia i tau tusi e mana'ua i le fa'aputu.",
      statusConnecting: "Feso'otai…",
      statusNeedsAuth: "E mana'ua le fa'atusa",
      statusError: 'Sese',
      statusOff: 'Mole',
      allServers: 'Server uma',
      authenticatedTitle: "Ua fa'atusa",
      waitingForBrowser: 'E tatari mo le browser…',
      authenticate: "Fa'atusa",
      unsavedConnect: "E leai se mea e sa'o — fa'atau mcp.json e feso'otai.",
      noOutput: "E leai se fa'atinu.",
      savedMessage: name => `E aogā le ${name} pe a toe uta le MCP.`,
      testOk: count => `Ua feso'ota'i — o lo'o avai le ${count} tool${count === 1 ? '' : 's'}`,
      enableServer: name => `Fa'agaioi le ${name}`,
      disableServer: name => `Tape le ${name}`,
      serverEnabled: name => `Ua faʻaola le ${name} — e aogā i sauniga fou.`,
      serverDisabled: name => `Ua tape le ${name} — e aogā i sauniga fou.`,
      toggleFailed: name => `Na ListNode le toggle o le ${name}`,
      catalogInstallStarted: name => `O lo'o fa'aputasi le ${name}... e fa'aaoga i sesa fou pe a mae'a.`,
      catalogInstallFailed: name => `Na ListNode le fa'aputasi o le ${name}`,
      catalogEnvPrompt: name => `E manaʻomia e le ${name} faamatalaga e ulufale ai`,
      capabilitySummary: (tools, prompts, resources) =>
        `Ua faʻaola le ${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')}`,
      authenticatedMessage: (server, count) => `${server}: ${count} meafaigaluega`,
      enableTool: tool => `Fa'agaioi le ${tool}`,
      disableTool: tool => `Tape le ${tool}`
    },
    model: {
      loading: "Toe atu le fa'atinu...",
      appliesDesc: "E fa'aoga i sesia hou. Fa'aoga le filifilika model i le composer e fesu'i ai le chat galue.",
      provider: "Mo'oo taua",
      model: "Fa'amodelo",
      applying: "Fa'ao ana...",
      defaultsLabel: "Fa'apea'ina",
      reasoning: 'Faufto',
      reasoningOff: 'Mute',
      defaultsFailed: "Ua le ole se fa'asa lea fa'apea'ina o fa'amodelo",
      auxiliaryTitle: "Fa'amodelo feso'ota'i",
      resetAllToMain: "Toe fa'apea'ina uma i le auta",
      auxiliaryDesc:
        "O fa'apea'ina, e fa'atutū galuega lagitoa i fa'amodelo auta. Fa'agao ia galuega fa'apea'ina i se fa'amodelo fa'ato'a.",
      setToMain: 'Seti i le auta',
      change: 'Suia',
      autoUseMain: "otometi · fa'aaoga fa'amodelo auta",
      providerDefault: "(fa'apea'ina o fa'olataga)",
      fallbackAdd: "Fa'ae fa'apea'ina",
      fallbackEmpty: "O le ai ni fa'amodelo fa'apea'ina — o le fa'amodelo fa'apea'ina e fa'aogaina se 'e le 'faili.",
      notInCatalog: "e le'o i lisi fa'amodelo o lenei fa'olataga — e ono fa'apea'ina i se fa'amodelo fa'apa'apa'a.",
      tasks: {
        vision: {
          label: "Va'ai",
          hint: "Su'esu'ega o ata"
        },
        web_extract: {
          label: "Si'itia mai i le web",
          hint: "Fa'afua fa'apea'ina o itulau"
        },
        compression: {
          label: 'Faʻapopoga',
          hint: 'Faʻapopoga o le faʻamatala'
        },
        skills_hub: {
          label: 'Hub o tomai',
          hint: 'Suʻe tomai'
        },
        approval: {
          label: 'Faʻataga',
          hint: 'Faʻataga otomatika atamai'
        },
        mcp: {
          hint: 'Tuʻu atu o mea faigalue MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Genera tusi',
          hint: 'Titulus o sesione'
        },
        curator: {
          label: 'Kuratora',
          hint: 'Toe ilaina le faʻaogaina o tomai'
        }
      },
      moaDesc:
        'Faʻatupu presets ua faʻaigoa e faʻaalia i se models i lalo o le provider Mixture of Agents. O le aggregator o le model e faʻaogolona - e faʻaogolona ia vaega uma o le tool loop ma o le tele o le tau o le run e faʻasina i lona provider.',
      staleAux: (count, names, provider) =>
        `${count} galuega fesoasoani${count === 1 ? '' : 's'} (${names}) o lo'o fa'atinoina pea i le ${provider}, ae le o lou fa'ata'ita'iga autu.`,
      otherProviders: 'providers o isi',
      setDefault: 'Faʻaoga e le aoga',
      addPreset: 'Faʻaopoʻo preset',
      addReference: 'Faʻaopoʻo model faʻamatala',
      aggregator: "Fa'aputu"
    },
    providers: {
      connectAccount: 'Fesoʻai se account',
      haveApiKey: 'E iai se ki API?',
      intro:
        'Ulufale ma se saʻotinai — leai se ki API e kopi ai. E faʻasoa e OpenAmer le ulufale i le browser mo oe, iinei totoni i le app.',
      connected: 'Fesoʻai',
      collapse: 'Tapena',
      connectAnother: 'Fesoʻai se fua ano',
      otherProviders: 'Fua o isi',
      disconnect: 'Alsesi',
      disconnectInTerminal: "Mutea (e fa'amauina le poloaiga aveina i le terminal)",
      removedTitle: 'Ua aveina le aoga',
      noProviderKeys: "Leai e maua o aia API keys o se fa'avauga.",
      searchKeys: "Su'e fa'avauga…",
      noKeysMatch: "Leai se fa'avauga e fetaui ma lau su'esu'e.",
      localEndpoint: {
        title: "Endpoint fa'apitonotoga / custom",
        description: "Fa'atonu OpenAmer i se endpoint e fetaui ma OpenAI (Zyphra, vLLM, llama.cpp, Ollama, etc)."
      },
      loading: "Utua nei o fa'avauga...",
      removeConfirm: provider => `Aveese le ${provider}?`,
      removeExternalGeneric: provider => `E pulea ${provider} i lana lava CLI — aveese ai i inā.`,
      removeKeyManaged: provider => `Ua fa'atulaga ${provider} i se ki API. Aveese mai Ki API.`,
      removeTerminalConfirm: (provider, command) =>
        `Disconnect le ${provider}? O le a fa'atino le "${command}" i le terminal e fa'amamā ai le credential.`,
      removeTerminalRunning: provider => `O lo'o fa'atino le ${provider} disconnect i le terminal…`,
      removedMessage: provider => `Ua aveese ${provider}.`,
      failedRemove: provider => `E le'i mafai ona aveese le ${provider}`
    },
    sessions: {
      loading: "Utua nei o sesiona ua fa'apa'ina…",
      archivedTitle: "Sesiona ua fa'apa'ina",
      emptyArchivedTitle: "Leai se mea ua fa'apa'ina",
      emptyArchivedDesc: "Fa'apa'ina se talanoa ina ia hunoia iinei.",
      unarchive: "Ave'ese fa'apa'ina",
      deletePermanently: "Fa'amauina tapea",
      restored: "Ua toe fa'afoina",
      autoArchiveTitle: "Fa'apa'ina otometikiti talanoa taitagi",
      autoArchiveDesc:
        "Fa'apa'ina otometikiti talanoa e le'i touch mo se taimi. E le fa'apa'ina lava talanoa ua pinia, ma leai se mea e fa'amauina — talanoa ua fa'apa'ina e na'o ona moved iinei.",
      autoArchiveDaysLabel: "Fa'apa'ina i muri o",
      autoArchiveDaysUnit: "aso e le'i gaofia",
      autoArchiveFailed: "Ua faili le fa'afou o le fa'atumau otometika",
      defaultDirTitle: "O le poloketi fa'atonutaina",
      defaultDirDesc:
        "E amia sesaga fou i lenei o fa'atonutaina pe afai e filifia oe i se mea e ese. Fa'a tuli e iai iai se fa'afono o le fa'atonutaina.",
      change: 'Suia',
      choose: 'Filifia',
      clear: "Fa'a cleanses",
      notSet: "Fa'a fa'atuatia",
      failedLoad: "Ua faili le toe loaded o sesaga ua fa'atumau",
      unarchiveFailed: "Ua faili le toe fa'atumau",
      deleteFailed: 'Ua faili le delete',
      updateDirFailed: "Ua faili le fa'afou o le fa'atonutaina",
      clearDirFailed: "Ua faili le fa'a cleanses o le fa'atonutaina",
      archivedIntro:
        "O chat na teu ua efiafia mai le sidebar ae o lo'o tumau ai mea ua tusia. Ctrl/⌘-click i se chat i le sidebar e teu ai.",
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Kamea tumau le "${title}"? E le mafai ona toe fa'afo'i.`,
      defaultDirUpdated: 'Ua update le directory default o le poloketi — amata se chat fou (Ctrl/⌘+N) ina ia aoga',
      defaultsTo: label => `Default i le ${label}.`
    },
    toolsets: {
      loadingConfig: "Ke loa le fa'atonutaina",
      savedTitle: "Ua fa'atumau le fa'amanatu",
      removedTitle: "Ua ave'ese le fa'amanatu",
      set: "Fa'atuatia",
      notSet: "Fa'a fa'atuatia",
      selectedTitle: 'Ua filifia le provider',
      failedLoad: "Ua faili le toe loaded o le fa'atonutaina o la'aua",
      noProviderOptions:
        "E leai ni filifiliga tagata e fa'apea mo lenei seti fa'apara — fa'aoga ia ma lau fa'amalieina.",
      noProviders: "E leai ni tagata e fa'apea e maua mo lenei seti fa'apara i taimi nei.",
      ready: 'Ua sauni',
      needsSignIn: "E mana'omia le ulafi",
      needsSetup: "E mana'omia le setu",
      openamerIncluded: "E aofia i se subuscriptioni OpenAmer — ulafi i OpenAmer Portal e fa'aoga.",
      openamerAuthNeededTitle: 'Ulafi i OpenAmer Portal',
      openamerAuthSignIn: 'Ulafi',
      openamerAuthDoneTitle: "OpenAmer Portal ua feso'otai",
      openamerAuthDoneMessage: "Ua fa'aogaina aua subuscriptioni i fa'apea.",
      openamerAuthFailed: "Sa'e mae le ulafi i OpenAmer Portal",
      noApiKeyRequired: "E leai se ki'i API e mana'omia.",
      postSetupInstalledHint: "Ua fa'apara. Toe fa'amalieina pe afai ua fa'alino se mea.",
      postSetupRun: "Fa'amalieina",
      postSetupRerun: "Toe fa'amalieina",
      postSetupInstalled: "Ua fa'apara",
      postSetupRunning: "Ke fa'apara…",
      postSetupStarting: 'Ke amata…',
      postSetupCompleteTitle: 'Ua mae le setu',
      postSetupErrorTitle: 'Ua mae le setu i ni mea sesami',
      webCapabilityUnset: 'E leai se taua',
      webUseForSearch: "Mo faaaoga mo le Su'e",
      webUseForExtract: "Mo faaaoga mo le Si'i",
      webUsedForSearch: "Backend su'e",
      webUsedForExtract: "Backend si'i",
      loadingModels: 'E uta atuina lisi tauira...',
      modelSectionTitle: 'Tauira',
      modelInUse: 'E faaaogina',
      modelDefault: 'E masani',
      modelInactiveHint: "Filifili i lē backend muamua ina ia fa'awhana ai lona tauira.",
      modelSelectedTitle: 'Ua filifilia le tauira',
      terminalBackend: {
        sectionTitle: 'Backend faʻexecution',
        loading: 'E siakiina backend faʻexecution…',
        failedLoad: 'E leʻi mafai ona uta atuina backend terminal',
        ready: 'Ua sauni',
        needsSetup: 'E manaʻo faʻapotetele',
        unavailable: 'E leʻo avai',
        inUse: 'E faaaogina',
        selectedTitle: 'Ua filifilia le backend',
        needsSetupHint:
          'E mafai ona filifili lē backend ina nei — o le aiga o le faʻasau failua seia o maeʻa le faʻapotetele.',
        selectedMessage: backend =>
          `Ua faagaoioi nei poloaʻiga o le laina poloaʻiga e ala i ${backend}. E aogā i sauniga fou.`,
        failedSelect: backend => `Ua le mafai ona filifili ${backend}`
      },
      savedMessage: key => `Ua fa'afou le ${key}.`,
      removedMessage: key => `Ua aveese le ${key}.`,
      failedSave: key => `Na ListNode le teu o le ${key}`,
      failedRemove: key => `Ua lē mafai ona aveese le ${key}`,
      failedReveal: key => `Ua lē mafai ona fa'aali le ${key}`,
      removeConfirm: key => `Aveese le ${key} mai le .env?`,
      selectedMessage: provider => `Ua fa'agaoioia nei le ${provider}.`,
      failedSelect: provider => `Ua lē mafai ona filifili le ${provider}`,
      openamerAuthNeededMessage: provider =>
        `Ua teu le ${provider} ae e lē fa'agaoioia se'iloga e te saini i le faitoto'a o OpenAmer.`,
      postSetupHint: step =>
        `E manaʻomia ona faapipii tasi lenei auaunaga i tua (${step}). E faagaoioi i lenei masini — e ono alu ai ni nai minute.`,
      postSetupCompleteMessage: step => `Ua faapipii ${step}.`,
      postSetupErrorMessage: step => `Siaki le faamaumauga o ${step}.`,
      postSetupFailed: step => `Ua lē mafai ona faagaoioi le faatulagaina o ${step}`,
      webSearchActive: backend => `Suʻe: ${backend}`,
      webExtractActive: backend => `Aveese mai: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) =>
        `Ua taulimaina nei e ${provider} le ${capability} i le upega tafailagi.`,
      failedSelectCapability: provider => `Ua lē mafai ona seti ${provider}`,
      modelCount: count => `${count} faataʻitaʻiga${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `E aogā ${model} i sauniga fou.`,
      failedSelectModel: model => `Ua lē mafai ona filifili ${model}`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: "Fa'ai'uga Fa'apitoa",
      delete: "Tape le fa'ai'uga",
      emptyTitle: "Leai ni fa'ai'uga fa'apitoa",
      emptyDesc: "Fa'aopoopo se fa'ai'uga e fetaui ma OpenAI i lalo.",
      providerId: "ID o le tagata tu'uina atu",
      endpointUrl: "URL o le fa'ai'uga",
      defaultModel: "Fa'ata'ita'iga masani",
      apiKey: 'Ki API',
      useForNewChats: "Fa'aaoga mo talanoaga fou",
      discover: "Misa fa'amatala",
      newEndpoint: 'Endpoint fou'
    },
    computerUse: {
      checking: 'Siaki le tulaga o Computer Use…',
      installHint: "Fa'aputu le cua-driver backend o lo'o lalo e ia e fa'atonu lenei masini.",
      screenRecording: "Fa'amauina o le fa'afafa",
      driverHealth: 'Soifua o le driver',
      ready: "Ua sauni Computer Use. Fono ai le agent e ia e pu'eina se app ma kiliki i le atoa."
    },
    uninstall: {
      dangerZone: 'Vaega e sili lamatia',
      confirm: "Fa'amaonia le ave'ese",
      action: "Ave'ese OpenAmer",
      guiTitle: "Ave'ese na'o le Chat GUI",
      guiDesc: "Ave'ese lenei desktop app. E fa'atumauina le OpenAmer agent, lau config, ma fe'amatala.",
      guiConsequence: 'le desktop Chat GUI (lenei app ma ona data)',
      liteTitle: "Ave'ese le GUI + agent, fa'atumauina lau data",
      liteDesc:
        "Ave'ese le app ma le OpenAmer agent, ae fa'atumauina config, fe'amatala, ma secrets mo se reinstall i le luma'i.",
      liteConsequence: "le Chat GUI ma le OpenAmer agent (e fa'atumauina config, fe'amatala, ma secrets)",
      fullTitle: "Ave'ese uma",
      fullDesc:
        "Ave'ese le app, le agent, ma uma o data a le tagata - config, fe'amatala, galue fa'atautai, secrets, logs.",
      fullConsequence: "UMA - le Chat GUI, le OpenAmer agent, ma uma o lau config, fe'amatala, secrets, ma logs"
    },
    billingUi: {
      threshold: 'Etau',
      thresholdAria: "Etau o le toe fa'atumauina",
      reloadTo: 'Toe uta atu i',
      reloadToAria: "Aofaga o le toe fa'atumauina i le toe uta atu",
      turnOffQuestion: "Tofi le toe fa'atumauina?",
      turnOff: 'Tofi',
      disable: "Fa'amuta",
      openVerification: "Tatalo le itulau o le fa'amafuatanga",
      dismiss: 'Tapena',
      waiting: "Fua mo le feso'otai o le fa'amafuatanga…",
      verifyToContinue: "Fa'amafua ina ia fa'aauau",
      openPortal: 'Tatalo le portal',
      currentPlan: 'Le fuafuaga o iai',
      scheduled: "Fa'ataumau",
      downgrade: "Fa'aititi",
      backToBilling: 'Toe i le totogi',
      plans: 'Fuafuaga',
      noPlans: "E leai se fuafuaga e fa'aaia i le taimi nei.",
      tryAgain: "Fa'atau fo'i"
    },
    memoryProvider: {
      loadFailed: error => `Ua le mafai ona uta fa'atulagaga a le tagata e tu'uina atu le manatua: ${error}`,
      retry: "Fa'atau fo'i",
      loading: "E fa'atau ana uta o fa'atonuga o le provider o le manatu...",
      settingsTitle: label => `Fa'atulagaga ${label}`,
      pillSet: label => `Ua seti ${label}`,
      pillUnset: label => `E le'i seti ${label}`,
      fullConfig: "Fa'atonuga atoa…"
    }
  },
  skills: {
    tabSkills: 'Talafa',
    tabToolsets: "Mea fa'apitoa",
    tabHub: "Su'ei Hub",
    all: 'Uma',
    searchSkills: "Su'ei talafa...",
    searchToolsets: "Su'ei mea fa'apitoa...",
    refresh: "Toe fa'amatala talafa",
    refreshing: "E toe fa'amatala talafa",
    loading: "E uta la'avara...",
    noSkillsTitle: 'E leai talafa',
    noSkillsDesc: "Fa'amolemole e su'ei sila atu po'o se fa'atumamaga.",
    noToolsetsTitle: "E leai se mea fa'apitoa",
    noToolsetsDesc: "Fa'amolemole e su'ei fesili sili atu.",
    noDescription: "E leai se fa'amatala.",
    configured: "Ua fa'atulagaina",
    needsKeys: "E mana'o ki auai",
    visionModelHint:
      "E fa'aogaina e Vision la'au fua lagou — o le fa'ata'ina e fa'aogaina e tusa ai lea, ae fa'aaigo i se fa'avauga iinei.",
    visionModelLink: "Fa'afili e le tauina lagou i Fa'atonutai → Tauina",
    skillsLoadFailed: 'E nese le uta o talafa',
    toolsetsRefreshFailed: "Ua fa'afa'aga le toe fuafoaiga o seta o mea faigaloga.",
    skillEnabled: "Ua fa'amolemole le tomai",
    skillDisabled: "Ua fa'asila le tomai",
    toolsetEnabled: "Ua fa'amolemole le seta o mea faigaloga",
    toolsetDisabled: "Ua fa'asila le seta o mea faigaloga",
    sortMostUsed: "Fa'aigoa",
    sortMostUsedDesc: "↓ Fa'aigoa",
    sortLeastUsedAsc: '↑ E iti ona aoga',
    enableAll: "Fa'amolemole uma",
    disableAll: "Fa'asila uma",
    disableUnused: "Fa'asila e le'ausa",
    bulkNoChange: "Leai se fa'amanatu.",
    provenance: {
      agent: "Ua a'oa'o",
      bundled: "Fa'apopo",
      hub: "Pule'oga"
    },
    changesApplyNewSessions: "O fa'amau i sesia fou.",
    skillUpdated: "Ua fa'afou le tomai",
    edit: 'Faaogi',
    archive: "Fa'akina",
    skillArchivedTitle: "Tomai ua fa'archivea",
    skillArchivedMessage: "E fa'apefeso'i e fa'afo'oua via OpenAmer curator restore.",
    hub: {
      searchPlaceholder: "Su'e i le hub o tomai",
      search: "Su'e",
      searching: "Su'e...",
      connectingHubs: "Feso'otai i le hubs o tomai...",
      connectedHubs: "Hubs ua feso'otai:",
      featured: "Tomai e fa'amanatuina",
      landingHint: "Su'e i le hub e va'a ai tomai e fa'aputuina mai le index offisi, GitHub, ma nu'u-fa'asoa.",
      noResults: 'Ua leai se tomai e fetaui ai i le hub.',
      installed: "Ua fa'aputu",
      install: "Fa'aputu",
      installing: "Fa'aputuina...",
      uninstall: "Fa'amuta",
      uninstalling: "Fa'amutaina...",
      updateAll: "Fa'afou na ua fa'aputu",
      updating: "Fa'afouina...",
      preview: "Va'a luma",
      scan: "Su'e tau",
      scanning: "Su'e tauina...",
      close: 'Tapili',
      files: 'Faamatala',
      noReadme: 'E leai se faatafita o `SKILL.md` mo lenei skiili.',
      trust: {
        builtin: "Ua fa'apepesi",
        trusted: "Ua fa'atuatia",
        community: 'I le kauniunisi'
      },
      verdictSafe: 'Saogal',
      verdictCaution: "Fa'aeteete",
      verdictDangerous: 'Perilous',
      policyAllow: "E fa'atalia le fa'apetina",
      policyAsk: "Si'i asiga i luma o le fa'apetina",
      policyBlock: "Ua fa'blocked e le fa'avaopo",
      noFindings: 'E leai se mau e iloga ai le saogalo.',
      updateStarted: "Fa'fou ua fa'apetina ki...",
      actionFailed: 'Ua faili le gaosi o lenei skiili',
      actionLog: 'Tusiga o gaosi',
      loadFailed: 'Ua faili le loaded o le hub o skiili',
      previewFailed: 'Ua faili le faatafita o lenei skiili',
      scanFailed: "Ua faili le su'e saogalo",
      searchFailed: "Ua faili le su'e hub",
      resultCount: (count, ms) => `${count} i'uga${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Ua uma le taimi: ${sources}`,
      findings: count => `${count} mea na maua${count === 1 ? '' : 's'}`,
      installStarted: name => `O lo'o fa'apipi'i ${name}...`,
      uninstallStarted: name => `O lo'o aveese ${name}...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} seti o meafaigaluega ua fa'agaoioia`,
    configureToolset: label => `Fa'atulaga ${label}`,
    toggleToolset: label => `Fa'agaoioi pe tape le seti o meafaigaluega ${label}`,
    appliesToNewSessions: name => `E fa'atatau le ${name} i sauniga fou.`,
    failedToUpdate: name => `Ua le mafai ona fa'afou ${name}`,
    sortAlpha: 'A–Z',
    bulkUpdated: count => `Ua fa'afou ${count} ${count === 1 ? 'item' : 'items'} mo sauniga fou.`,
    usageCount: count => `fa'aaogā ${count}×`,
    emptyNoneFound: noun => `E leai se ${noun} na maua`,
    emptyNothingMatches: query => `E leai se mea e fetaui ma le “${query}”.`,
    emptyNoneAvailable: noun => `E le'i maua se ${noun}.`,
    tabPlugins: 'Plugin',
    searchPlugins: "Su'e plugin...",
    pluginsCount: n => `${n} fa'aopoopoga`,
    pluginsEmptyTitle: 'E leai ni plugin na maua',
    pluginsEmptyDesc: "Fa'aputao tasi mai se repository Git i luga — e le galue plugin se'ia vagana ua fa'amalosi.",
    pluginsNoMatch: "E leai se plugin e tutusa ma lenei su'esu'ega",
    pluginsLoadFailed: 'E leai se auala e utia ai plugin',
    pluginsInstall: "Fa'apipi'i",
    pluginsInstallOk: name => `Ua fa'aputao le Plugin "${name}"`,
    pluginsInstallFailed: "Ua ListNode le fa'aputao",
    pluginsInstallPlaceholder: 'owner/repo po o le https://github.com/owner/repo',
    pluginsRescan: "Su'e toe",
    pluginsRescanFailed: "Ua ListNode le toe su'e",
    pluginsStatusDisabled: "leai se fa'aaogā",
    pluginsStatusEnabled: "o lo'o fa'aaogā",
    pluginsSearchFailed: "Ua ListNode le su'esu'ega i GitHub",
    pluginsDiscoverAction: query => `Su'e i GitHub mo le "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} faleteuoloa ua fa'ailogaina openamer-plugin mo "${query}"`,
    pluginsDiscoverEmpty: query =>
      `E leai se mea i GitHub mo le "${query}" — o le su'esu'ega e maua na'o repository o lo'o i ai le topic openamer-plugin, ma o su'esu'ega e leai se fa'amaonia i GitHub e i ai le taputapu fa'atapula'ia. Fa'aputao le owner/repo sa'o i luga.`,
    pluginsStatusInactive: 'leai se gaioia',
    pluginsToggleFailed: 'E leai se auala e sui ai le tulaga o le plugin'
  },
  starmap: {
    title: 'Ataata manatua',
    close: 'Tapoie ataata manatua',
    refresh: 'Fouaia',
    memory: 'Manatua',
    filterAll: 'Uma',
    filterUsed: "Fa'aaogia",
    filterLearned: "Ua a'oa'oga",
    viewGraph: 'Ataata',
    loadFailed: "Le'i mafai ona uta ataata manatua",
    loading: 'Ua tu galue…',
    emptyTitle: "Ua le'i a'oa'oga se mea",
    emptyDesc: "Ae o OpenAmer e fa'amanaia tomaga ma manatua mo oe, e aliali iinei.",
    share: "Fa'aso ataata",
    shareHint:
      "Kopi le koodi e fa'aso ai lenei ataata, po'o fa'apeni se koodi e uta ai. E aofia na'o le faasiasia, ae le o oe manatua po'o tomaga.",
    shareTitle: 'Importa / exporta ataata',
    sharePlaceholder: "Fa'apeni koodi ataata…",
    copy: 'Kopi koodi ataata',
    copied: 'Ua kopi!',
    importMap: 'Importa se ataata',
    importBtn: 'Uta',
    importEmpty: 'U paste se code o le mapa e faapefea ai.',
    importedBadge: 'Ua importina le mapa',
    resetToMine: 'Toe fo i lau mapa',
    subtitle: (nodes, clusters) => `${nodes} tomai i vaega e ${clusters}`,
    importSuccess: nodes => `Ua utaina se fa'afanua e iai ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Tapuni agents',
    title: 'Atia se pusa',
    subtitle: "Galuega fa'aopoina o subagents mo le isi e tasi.",
    emptyTitle: "Leai ni subagents fa'aopoina",
    emptyDesc: "A'o pasia seisi se galuega, e fa'asolo ona latou molomaga iine.",
    running: 'Galue',
    failed: 'Moli',
    done: 'Ua mae',
    streaming: "E fa'asolo",
    files: 'Faila',
    ageNow: 'ina',
    moreFiles: count => `+${count} isi faila`,
    delegation: index => `Tuuina atu o galuega ${index}`,
    workers: count => `${count} tagata faigaluega`,
    workersActive: count => `${count} o lo'o galulue`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} o loo galue`,
    failedCount: count => `${count} ua lē taulau`,
    toolsCount: count => `${count} meafaigaluega`,
    filesCount: count => `${count} faila`,
    updatedAgo: age => `faafouina ${age}`,
    ageSeconds: seconds => `${seconds} sekone ua mavae`,
    ageMinutes: minutes => `${minutes} minute ua mavae`,
    ageHours: hours => `${hours} itula ua mavae`,
    ageDays: days => `${days} aso ua mavae`,
    durationSeconds: seconds => `${seconds} sekone`,
    durationMinutes: (minutes, seconds) => `${minutes} minute ${seconds} sekone`,
    tokens: value => `${value} fa'ailoga`
  },
  commandCenter: {
    close: "Tapuni le punisituali o fa'atonu",
    paletteTitle: "Palette o fa'atonu",
    back: 'Fo',
    searchPlaceholder: "Su'e sesiona, va'ao, ma ga fa'atau",
    goTo: 'E fea',
    goToSession: 'E fea i le sesiona',
    branches: 'Lafu',
    commands: 'Polpotu',
    commandCenter: 'Ae Polpotu',
    appearance: 'Foliga',
    settings: 'Faʻatoga',
    changeTheme: 'Suia i le tema',
    changeColorMode: 'Suia i le ata o lanu…',
    pets: {
      title: 'Manufe',
      placeholder: 'Suʻe manufe…',
      loading: 'Anaia o le petdex gallery…',
      error: 'Leʻi faʻatagaina le petdex gallery.',
      staleBackend: 'Toe faʻaulu OpenAmer e faʻaaoga ai manufe — e iai muamua le backend i lenei tuʻa.',
      empty: 'Leai manufe e fetaui.',
      turnOff: 'Mute',
      turnOn: 'Efi',
      installed: 'Ua faʻaputuina',
      generatedTag: 'Ua gaohi',
      adoptFailed: 'Leʻi mafai faʻaia e aua ai le manufe.',
      toggleFailed: 'Leʻi mafai suia le manufe.',
      noneAvailable: 'Leai manufe ava — filifili se i lalo e faʻaputuina.'
    },
    generatePet: {
      title: 'Sau se manu',
      placeholder: "Fa'amatala se manu e fa'atupu ai…",
      promptHint: "Tusi se fa'amatalaga, ona fa'amau le Enter e faaiulu faa fa'aiga.",
      readyHint: "Fa'amau le Enter e faaiulu faa fa'aiga mai lau fa'amatalaga.",
      generate: "Fa'atupu",
      generating: "Fa'atupu…",
      retry: 'Taumafua',
      hatch: "Fa'amuta",
      spawning: "Fana'oa…",
      hatching: "Fa'amutia lau manu…",
      hatchingSub: "Fa'apotopoto e ola ai…",
      hatched: "Ua fa'amuta!",
      hatchComposing: "Fa'aputopoto…",
      hatchSaving: 'E tosi mai…',
      namePlaceholder: "Fa'igoa lau manu",
      staleBackend: "Founu le OpenAmer e fa'atupu ai manu.",
      backgroundHint: "E mafai ona e tapuni lenei — o fa'alia le OpenAmer ae fa'uma.",
      slowProviderHint: 'E mafai ona e alu niute e faapea',
      remix: "Fa'afuina",
      remixConfirmTitle: "E fa'afuina lenei fa'aiga?",
      remixConfirmBody:
        "E fa'aofina se'i fa'ainuina e aofiga fou o fa'amatalaga e fa'apea ai. E mafai ona ave ni minute.",
      genericError: "E le mafai ona fa'aofina — toe faiga pe filifili se'i fautua.",
      referenceImageTooLarge: "E tele tele le ata e fa' referred. Fa'aoga se ata e ita i lalo o le 16 MB.",
      referenceImageInvalid: "Le mafai ona read le ata e fa' referred. Try a PNG, JPG, WebP, or GIF.",
      adopt: "Fa'aana",
      startOver: 'Toe amata',
      hatchRow: (_state, done, total) => `Tusia le ata ${done} mai le ${total}…`
    },
    installTheme: {
      title: "Fa'apopo'i le theme…",
      pageTitle: "Fa'apopo'i le theme",
      placeholder: "Su'e i le VS Code Marketplace...",
      loading: "E su'e i le Marketplace...",
      error: 'Le mafai ona reaches le Marketplace.',
      empty: 'Leai o themes e taua.',
      install: "Fa'apopo'i",
      installing: "E fa'apopo'i...",
      installed: "Ua fa'apopo'i",
      installs: count => `${count} fa'apipi'iga`
    },
    settingsFields: "Fanua o le fa'atonutonu",
    mcpServers: 'Servera MCP',
    archivedChats: "Talanoa fa'akonto",
    sections: {
      maintenance: "Ta'imali",
      sessions: 'Sesiga',
      system: 'Faiga',
      usage: "Fa'aiga"
    },
    sectionDescriptions: {
      maintenance: "Fuafuaga, teu puipinia, kura, ma fa'ainitonuga memoo",
      sessions: "Su'a ma pulea sesiji",
      system: 'Tulaga, logisina, ma gaiga a faiga',
      usage: "Fa'ainitonuga taua, tupu, ma tomai i le taimi"
    },
    nav: {
      newChat: {
        title: 'Sesiji fou',
        detail: 'Amata sesiji fou'
      },
      settings: {
        title: "Fa'atulaga",
        detail: "Fa'atulaga OpenAmer desktop"
      },
      skills: {
        title: 'Tomai',
        detail: "Tomai, mea faigaluega, ma lea fa'atauina MCP"
      },
      messaging: {
        title: 'Feiga',
        detail: "Fa'atulaga Telegram, Slack, Discord, ma isi"
      },
      artifacts: {
        title: "Fa'ainitonuga",
        detail: "Su'a o lea fa'aopoina"
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Ipu sesiji',
        detail: "Su'a, fesii, ma pulea sesiji"
      },
      system: {
        title: 'Ipu faiga',
        detail: "Tulaga, logisina, toe fa'amale/fa'update a le gateway"
      },
      usage: {
        title: "Paneeli fa'aiga",
        detail: 'Galuega o token, cost, ma tauagapiece'
      }
    },
    providerSessions: 'Vaiga',
    refresh: "Toe fa'afreshi",
    refreshing: "Toe fa'afreshi...",
    noResults: "Ta'e maua ni fa'amaiga e fetaui.",
    pinSession: "Fa'aia se vaiga",
    unpinSession: "Tafa'i se vaiga",
    exportSession: "Fa'exporta se vaiga",
    deleteSession: 'Delete se vaiga',
    noSessions: "Ta'e lava se vaiga.",
    gatewayRunning: "Gateway o fe'amolemole ua tasi",
    gatewayStopped: "Gateway o fe'amolemole ua fa'efeso",
    restartGateway: 'Toe amata le gateway',
    gatewayRestartFailed: 'Ua lepe le toe amata o le gateway.',
    updateOpenAmer: "Fa'update OpenAmer",
    actionRunning: 'ua tasi',
    actionDone: 'ua mae',
    actionFailed: 'ua lepe',
    actionStartedWaiting: "Ua amata le gaioiga, o fa'amatala mo le tulaga...",
    loadingStatus: "O lo'o utaia le tulaga...",
    recentLogs: 'Faamatalaga talu ai',
    noLogs: "Ua toe a'oina se fa'amatalaga.",
    statSessions: 'Sesiona',
    statApiCalls: 'Vala API',
    statTokens: 'Token i tofi/i fafo',
    statCost: "Galue fa'amaitamaga",
    loadingUsage: "O lo'o utaia le fa'aoga...",
    retry: 'Taumafua',
    dailyTokens: 'Token o le aso',
    input: 'uluga',
    output: 'fafo',
    noDailyActivity: 'E leai se faiga o le aso.',
    topModels: 'Modele pito i luga',
    noModelUsage: "Ua toe a'oina se'i ua fa'aogaina se modele.",
    topSkills: 'Mafaiga pito i luga',
    noSkillActivity: "Ua toe a'oina se'i ua fa'aogaina se mafaiga.",
    logFile: "Failu fa'amatalaga",
    logLevel: 'Maitai',
    maintenance: {
      curatorNeverRan: "Le'i fa'amata",
      pause: "Fa'aofia",
      resume: 'Toe faafo',
      runNow: "Fa'amata ata",
      memoryData: 'Faamatalaga manatu',
      memoryDataDesc: "Faili manatu o i fa'apitoa o fa'aputu i sesisi uma",
      builtinMemory: "i fa'apitoa",
      memoryFile: 'Manatu masina (MEMORY.md)',
      userFile: "Profaile o le tagata e fa'aaiga (USER.md)",
      empty: 'ava',
      resetMemory: "Toe fa'afrima le manatu",
      resetUser: "Toe fa'afrima le profaile",
      resetAll: "Toe fa'afrima uma",
      resetFailed: "Toe fa'afrima o le manatu",
      running: "E fa'amata...",
      viewLog: 'Tusiga o gaia',
      runOps: 'Diagnostika',
      doctor: 'Fola mai le suʻesuʻe',
      doctorDesc: "Siaki le fa'apefea, fa'amaua, ma e",
      securityAudit: 'Suʻesuʻega sao',
      securityAuditDesc: "Suʻesuʻe fa'amaua ma talafaʻoga mo ni fa'amaua lamatia",
      backup: 'Fatu fa backup',
      backupDesc: "Fa'akomoi fa'amaua, memorise, talafaʻoga, ma sesiona i se faila ZIP",
      debugShare: 'Faʻasoa foforo',
      debugShareDesc: 'Uploo atu se lipoti e fufuina ma loga, maua ni fesoga e mafai ona faʻasoa (e solo oe i le 6h)',
      debugShareRunning: 'Uploo atu le lipoti foforo...',
      debugShareLinks: 'Fesoga faʻasoa',
      debugShareFailed: 'Ua faifeʻole le faʻasoa foforo',
      copyLink: 'Kopi le fesoga',
      linkCopied: 'Ua kopi le fesoga',
      curator: 'Kurie talafaʻoga',
      curatorDesc: "Suʻesuʻega i le tuʻamā e fa'apa'ina ai talafaʻoga e faia e se agent ua tuai",
      curatorPaused: 'Faʻaopo',
      curatorActive: 'Gaʻo',
      curatorDisabled: 'Faʻatagaino',
      curatorLastRun: when => `Fa'agasologa mulimuli ${when}`,
      memoryProvider: name => `Auaunaga o lo'o fa'aaogā: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Tape ${target}? E lē mafai ona toe faaleaogāina.`,
      resetDone: files => `Ua tape ${files}.`,
      actionStarted: name => `Ua amata ${name} — o loo mataʻituina le ogalaau...`,
      actionFailed: name => `Ua lē mafai ona amata ${name}`
    },
    logSearchPlaceholder: 'Filtri laina logu...',
    startInBranch: branch => `Talanoaga fou i ${branch}`,
    providerNavigate: "Su'esu'e",
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sauniga o lo'o fa'agaoioi ${count}`,
    days: count => `${count} aso`,
    actualCost: cost => `moni ${cost}`,
    noUsage: period => `E le'i fa'aaogāina i aso e ${period} ua tuana'i.`,
    actions: count => `${count} gaioiga`
  },
  messaging: {
    search: "Su'e fe'amutega...",
    loading: "E uta fa'apalega fe'amutega...",
    loadFailed: "Faili uta fa'apalega fe'amutega",
    states: {
      connected: "Ua feso'otai",
      connecting: "Feso'oa",
      disabled: 'Ua leoa',
      fatal: 'Sogisega',
      gateway_stopped: 'Ua tu le gateway mesisi',
      not_configured: "E mana'o le fa'ainisinia",
      pending_restart: "E mana'o le toe fana",
      retrying: 'Toe taumafai',
      startup_failed: 'Ua fail le ulufala'
    },
    unknown: 'Mase e silia',
    hintPendingRestart: "Toe fana le gateway mai le barra o le tulaga e toe fa'aopoopo'i ai lenei su'alofa.",
    hintGatewayStopped: "Amata le gateway mai le barra o le tulaga e feso'ai ai.",
    credentialsSet: "Ua fa'atutu e mau fa'ainisinia",
    needsSetup: "E mana'o le fa'ainisinia",
    gatewayStopped: 'Ua tu le gateway mesisi',
    getCredentials: "Fa'ainisinia ou mau fa'ainisinia",
    openSetupGuide: "Tatala le guide o le fa'ainisinia",
    required: "Mana'omia",
    recommended: 'Fautuina',
    noTokenNeeded:
      "E le mana'o e lenei fa'ainisinia se token. Fa'aoga le guide o le fa'ainisinia i luga, ona fa'ia lea i lalo.",
    enabled: "Ua fa'ia",
    disabled: "Fa'aofina",
    unsavedChanges: "Suiga e le'i fa'alea",
    saving: "E fa'olaina...",
    saveChanges: "Fa'asa suiga",
    saved: "Ua fa'asa",
    replaceValue: 'Suia le taua o iai',
    openDocs: "Tatala fa'atonu",
    restartToApply: "O le aoga lea suiga i se ta'inafou o le gateway.",
    restartToReconnect: "O le aoga lea fa'ainuina uma i se ta'inafou o le gateway.",
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token o le bot',
        help: "Faaia se bot i le @BotFather, ona fa'apipi lea token e ia aiina.",
        placeholder: "Fa'apipi le token o le bot Telegram"
      },
      TELEGRAM_ALLOWED_USERS: {
        label: "ID o tagata Telegram e fa'atanaina",
        help: "Fautua. ID numera e fa'vae comma mai le @userinfobot. Aunoa ma nei, e fa'alagaina mai so'o se tagata e fa'afesitalai ai lau bot."
      },
      TELEGRAM_PROXY: {
        label: 'URL o le proxy',
        help: "E mana'o mo ona lagā ua le Telegram ai."
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token o le bot',
        help: "Faaia se talosega i le Discord Developer Portal, fa'aopo se bot, ona fa'apipi lea token."
      },
      DISCORD_ALLOWED_USERS: {
        label: "ID o tagata Discord e fa'atanaina",
        help: "Fautua. ID o tagata Discord e fa'vae comma."
      },
      SLACK_APP_TOKEN: {
        help: 'Use le token lvlela e manaia mo Socket Mode.',
        placeholder: "Fa'apefi le token o le applikashoni a Slack",
        label: 'Token o le polokalama Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: "IDs o fa'aoga a Slack e fa'atagaina",
        help: "Fautua. IDs o fa'aoga a Slack fa'asopopo i koma."
      },
      MATTERMOST_URL: {
        label: 'URL o le server',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token o le bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: "IDs o fa'aoga e fa'atagaina",
        help: "Fautua. IDs o fa'aoga a Mattermost fa'asopopo i koma."
      },
      MATRIX_HOMESERVER: {
        label: 'URL o le homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: "Token o le fa'atagaina"
      },
      MATRIX_USER_ID: {
        label: "ID o fa'aoga o le bot",
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: "IDs o fa'aoga a Matrix e fa'atagaina",
        help: "Fautua. IDs o fa'aoga fa'asopopo i koma i format @user:server."
      },
      SIGNAL_HTTP_URL: {
        label: 'URL o le Signal bridge',
        placeholder: 'http://127.0.0.1:8080',
        help: "URL o le signal-cli REST bridge o lo'o galue."
      },
      SIGNAL_ACCOUNT: {
        label: 'Numera o le telefoni',
        help: 'Le numera ua resisitara ma le `signal-cli` bridge.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Eiga o talitali',
        help: "muamua, uma, po'o e le."
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Taga ia tagata uma o Discord',
        help: "Fa'apito i le atina'e. A'o ki'i, e fa'atala'i e ia tagata botsi e aunoa'i se lisi."
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID o le fefu aute',
        help: "O le fefu e fa'afesega ai e le botsi ia ega fa'aopoopo (uga o cron, manatu)."
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Igoa o le fefu aute',
        help: "Igoa e fa'aigoa ai le fefu aute i tusa o fa'amauma ma fa'amatalaga."
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Taga ia tagata uma o iMessage',
        help: "A'o ki'i, fa'apea'i se lisi o tagata a BlueBubbles."
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Taga ia tagata uma o Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Fefu aute'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Taga ia tagata uma o QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Fefu aute o QQ',
        help: "Fefu po'o le grupe e tusa ai ma ua e saunia cron."
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Igoa o le fefu aute o QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token o le botsi o Slack',
        help: "Fa'aaoga le token o le botsi o Slack o ia muga i 'OAuth & Permissions' ina ua fa'apopo'i aua o le polokalama Slack.",
        placeholder: "Fa'apili le token o le botsi o Slack"
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Signal users taga atu',
        help: "Fautua. Identifiers a le Signal e fa'amava e commas."
      },
      WHATSAPP_ENABLED: {
        help: "E fa'aotiloga e le toggle lalo. Aua i'u ae fa'apolesa e le 'ua e mana'o ai.",
        label: "Fa'agaoioi le alalaupapa WhatsApp"
      },
      WHATSAPP_MODE: {
        label: 'Faiga o le alala'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'WhatsApp users taga atu',
        help: "Fautua. Numera telefoni po'o WhatsApp IDs e fa'amava e commas."
      }
    },
    advanced: count => `Tulaga maualuga (${count})`,
    clearField: key => `Faamama ${key}`,
    enableAria: name => `Faagaoioi ${name}`,
    disableAria: name => `Taofi ${name}`,
    platformEnabled: name => `Ua faagaoioia ${name}`,
    platformDisabled: name => `Ua taofia ${name}`,
    setupSaved: name => `Ua teu le faatulagaga o ${name}`,
    keyCleared: key => `Ua faamama ${key}`,
    setupUpdated: name => `Ua fa'afou le fa'atulagaga o ${name}.`,
    failedUpdate: name => `Ua lē mafai ona fa'afou ${name}`,
    failedSave: name => `Ua lē mafai ona teu ${name}`,
    failedClear: key => `Ua lē mafai ona fa'amama ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: "Su'esu'e webhooks...",
    loading: 'Lenei ona uta webhooks...',
    loadFailed: 'Ua le succeeds e uta webhooks',
    hint: "O suia o subscriptions e toe uta ai ina ua galue le receiver. O subscriptions e disabled e tetee ai mea e fa'amava.",
    empty: 'O le toe subscriptions o webhooks.',
    disabledTitle: 'Ua disabled le webhook receiver',
    disabledBody:
      "E ia mavao ia webhooks i se fa'amava platform. E fa'aenable ia iina e talia ai mea e fa'amava HTTP; o feiga o talanoa e na'o mana'o peafai a subscription e ai atu i Telegram, Discord, Slack, po'o se feiga eisi.",
    enabling: "E fa'aenable...",
    fieldDescription: "Fa'amatalaga",
    fieldDescriptionPlaceholder: "O le aha e fai ai le webhook (fa'alogo)",
    fieldEvents: 'Tumatagi',
    fieldEventsPlaceholder: "Fa'atusa, tu'u e ia mo le uma",
    fieldSkills: 'Tomai',
    fieldSkillsPlaceholder: "Igoa o tomai, fa'atusa (fa'alogo)",
    fieldDeliver: 'Auina i',
    fieldDeliverOnly: "Auina payload na'o",
    fieldPrompt: 'Poloa',
    fieldPromptPlaceholder: "Fa'atonuga mo le agent i le taimi e tata ai le webhook (fa'alogo)",
    nameRequired: "E mana'omia le suafa",
    create: 'Fua',
    creating: 'Fua ana...',
    created: 'Ua fua',
    copy: 'Kopi',
    deliverOptions: {
      log: 'Rēisitara',
      email: 'Imelēlē',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      github_comment: "Fa'amatalaga i le GitHub"
    },
    deleting: "O fa'amolemoleina...",
    deleted: "Ua fa'amolemoleina le webhook",
    deleteTitle: "Fa'amolemole le webhook",
    deleteDescPrefix: "O lenei e fa'amolemoleina",
    deleteDescSuffix: ". E le mafai ona toe fa'atau.",
    newSubscription: 'Fale resihi fou',
    restarting: "O toe fa'amaleina le gateway...",
    restartNeeded:
      "Ua fa'aga'ia webhook, ae fa'amolemoleina le toe fa'amaleina o le gateway i mua ai fa'aga ai le talaga.",
    restartGateway: "Toe fa'amaleina le gateway",
    restartingGateway: "O toe fa'amaleina...",
    enabledRestarting: "Ua fa'aga'ia webhook; o le toe fa'amaleina o le gateway...",
    all: '(atoa)',
    deliverOnly: "fa'atua na'o",
    createdTitle: 'Ua faia le fale resihi',
    createdSecretHint: "E kopiina le minumina i le taimi nei — e fa'ataa ona fa'aleshia.",
    webhookUrl: 'URL o le webhook',
    secretOnce: "Mumina (e fa'ataa ona fa'aleshia)",
    done: 'Ua mae',
    fieldName: 'Igoa',
    fieldNamePlaceholder: "fa'atae. github-push",
    subscriptions: (count: number) => `Lesitala (${count})`,
    enable: "Fa'agaoioi matau i le upega",
    enabled: (name: string) => `Ua fa'agaoioia: "${name}"`,
    disabled: (name: string) => `Ua fa'agata: "${name}"`,
    enableRow: "Fa'agaoioi",
    disableRow: "Fa'agata",
    delete: 'Aveese',
    deleteFailed: (name: string) => `Ua le mafai ona aveese "${name}"`,
    toggleFailed: (name: string) => `Ua le mafai ona fa'afou "${name}"`,
    restartFailed: (detail: string) => `Ua le mafai ona toe amata le faitoto'a${detail}`,
    createFailed: (detail: string) => `Ua le mafai ona fatu: ${detail}`
  },
  profiles: {
    renameMenu: 'Suia le igoa…',
    editSoul: 'Faʻavaʻa SOUL.md…',
    copySetup: 'Kopiina saʻa',
    copying: 'Kopiina...',
    modelLabel: 'Modalega',
    skillsLabel: 'Tomai',
    notSet: 'E le faʻapetia',
    soulDesc: 'O le polopolo a le sistema ma faʻatonuga o le persona ua faʻauuina i lenei profaile.',
    soulOptional: 'faʻoptionali',
    soulPlaceholderCloned: 'ua kopia',
    soulPlaceholderEmpty: 'avano',
    unsavedChanges: 'Suiga e faʻaogina',
    loadingSoul: 'Faʻatutū SOUL.md...',
    emptySoul: 'SOUL.md e avano — amata ia tusi le persona...',
    saving: 'Te teuina...',
    saveSoul: 'Teuina SOUL.md',
    deleteTitle: 'Deletea le profaile?',
    deleteDescPrefix: 'O lenei e faʻaonoina',
    deleteDescMid: 'ma aveʻesea lona',
    deleteDescSuffix: 'togina. E le mafai ona toe faʻaia.',
    close: 'Tapuni talaaga',
    nameHint:
      'Mataʻitusi laiti, numera, vase fesoʻotaʻi, ma vase lalo. E tatau ona amata i se mataʻitusi po o se numera.',
    title: 'Talaaga',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Suʻe talaaga...',
    loading: 'O loo utaina talaaga...',
    newProfile: 'Talaaga fou',
    allProfiles: 'Talaaga uma',
    showAllProfiles: 'Faʻaali talaaga uma',
    switchToProfile: name => `Sui i le ${name}`,
    manageProfiles: 'Pulea talaaga…',
    actionsFor: name => `Gaioiga mo ${name}`,
    color: 'Lanu…',
    colorFor: name => `Lanu mo ${name}`,
    setColor: color => `Seti le lanu ${color}`,
    autoColor: 'Otometi',
    noProfiles: "E le'i iai ni talaaga.",
    selectPrompt: "Filifili se talaaga e va'ai ai i ona fa'amatalaga.",
    refresh: "Toe fa'afou talaaga",
    refreshing: "O lo'o toe fa'afou talaaga",
    default: 'tulaga masani',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'siosiomaga',
    defaultBadge: 'Tulaga masani',
    rename: 'Toe faaigoa',
    soulPlaceholder: mode => `O le faatonuga autū / uiga mo lenei talaaga.
Tuu avanoa e faaaogā ai le tulaga masani o ${mode}.`,
    deleting: 'O loo tape...',
    createDesc: 'O talaaga o siosiomaga tutoatasi o OpenAmer: e tofu ma faatulagaga, tomai, ma le SOUL.md.',
    nameLabel: 'Igoa',
    cloneFrom: 'Kopi mai',
    cloneFromNone: 'Leai (avanoa)',
    cloneFromDesc: 'E kopi ai faatulagaga, tomai, ma le SOUL.md mai le talaaga ua filifilia.',
    cloneFromDefault: 'Kopi mai le talaaga masani',
    cloneFromDefaultDesc: 'Kopi faatulagaga, tomai, ma le SOUL.md mai lau talaaga masani.',
    invalidName: hint => `E lē aogā le igoa. ${hint}`,
    nameRequired: 'E manaomia se igoa.',
    creating: "O lo'o faia...",
    createAction: 'Fai se talaaga',
    renameTitle: "Toe fa'aigoa le talaaga",
    renameDescPrefix:
      "O le toe fa'aigoaina e fa'afou ai le pusa faila o le talaaga ma so'o se polokalame afifi i totonu o ",
    renameDescSuffix: '.',
    newNameLabel: 'Igoa fou',
    renaming: "O lo'o toe fa'aigoaina...",
    created: 'Ua faia le talaaga',
    renamed: "Ua toe fa'aigoaina le talaaga",
    deleted: 'Ua tape le talaaga',
    setupCopied: "Ua kopi le fa'atonuga mo le fa'atulagaina",
    soulSaved: 'Ua teu le SOUL.md',
    failedLoad: 'Failed le tauina mai o profile',
    failedDelete: 'Failed le tapeina o le profile',
    failedCopy: 'Failed le kopiina o le poloaiga setup',
    failedLoadSoul: 'Failed le tauina mai o le SOUL.md',
    failedSaveSoul: 'Failed le sefeina o le SOUL.md',
    failedCreate: 'Failed le faia o le profile',
    failedRename: 'Failed le suiina o le igoa o le profile'
  },
  cron: {
    deliveryLabels: {
      email: 'Imeli',
      local: 'Lenei komepiuta',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Asoaso',
      weekdays: 'Aso faigaloga',
      weekly: 'Vaiaso',
      monthly: 'Masina',
      hourly: 'Horas',
      'every-15-minutes': 'I lea 15 minute',
      custom: "Fa'apito"
    },
    scheduleHints: {
      daily: 'I aso uma i le 9:00 AM',
      weekdays: 'Aso Monite i le Aso Falaite i le 9:00 AM',
      weekly: 'I aso Monite uma i le 9:00 AM',
      monthly: 'I aso muamua o masina uma i le 9:00 AM',
      hourly: 'I le amatoga o itula uma',
      'every-15-minutes': 'I lea 15 minute',
      custom: 'Faasyntaxa Cron poo faaupuga masani'
    },
    days: {
      '0': 'Aso Sa',
      '1': 'Aso Monite',
      '2': 'Aso Tisai',
      '3': 'Aso Lulu',
      '4': 'Aso Tofi',
      '5': 'Aso Afiafi',
      '6': "Aso Toona'i",
      '7': 'Aso Sa'
    },
    resume: 'Toe faafo cron',
    pause: 'Puso cron',
    resumeTitle: 'Toe faafo',
    pauseTitle: 'Puso',
    triggerNow: 'Fasa ai ona',
    edit: 'Suia cron',
    deleteTitle: "Tape'a galuea cron?",
    deleteDescPrefix: "O lenei e tape'a",
    deleteDescSuffix: 'tele lava. O lenei e taofia ina ia.',
    deleting: "Fa'amata...",
    resumed: 'Cron toe faafo',
    paused: 'Cron pusia',
    triggered: 'Cron ua fasia',
    deleted: "Cron ua tape'a",
    created: 'Cron ua faia',
    updated: 'Cron ua suia',
    failedLoad: "Ua e le'i manuia le uta galuea cron",
    failedUpdate: "Ua e le'i manuia le suia galuea cron",
    failedTrigger: "Ua e le'i manuia le fasi galuea cron",
    failedDelete: "Ua e le'i manuia le tape'a galuea cron",
    scheduleRequired: "E fa'amutega taua.",
    scriptOnlyEditHint: 'Galue script-only (auno se prompt AI). ID galue:',
    saveChanges: "Teu i se'i atu",
    createAction: 'Fatu cron',
    tabs: {
      jobs: 'Galue',
      blueprints: 'Ihe ata'
    },
    blueprints: {
      tab: 'Ihe ata',
      startFrom: 'Amata mai i',
      custom: 'Manufa',
      subtitle: "Galue fa'auta",
      dialogDesc: "Fa'atumu i fa'amatalaga ma fa'aigoa i le taimeti.",
      scheduleIt: "Fa'aigoa i le taimeti",
      scheduling: "Fa'aigoa i le taimeti...",
      scheduled: "E fa'aigoa le ihe ata i le taimeti",
      loading: 'E loading ihe ata...',
      failedLoad: 'E le mafai e load ihe ata',
      emptyTitle: 'E leai ni ihe ata',
      emptyDesc: 'E leai ni ihe ata galue automation i lenei backend.'
    },
    close: 'Tapu le cron',
    title: 'Galuega ua faatulaga',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: "Su'e galuega cron...",
    loading: "O lo'o tauina mai galuega cron...",
    states: {
      enabled: "fa'aaoga",
      scheduled: 'ua faatulaga',
      running: "o lo'o savali",
      paused: "ua tu'u",
      disabled: "leai se fa'aaoga",
      error: 'elu',
      completed: "ua mae'a"
    },
    dayFallback: value => `aso ${value}`,
    everyDayAt: time => `Aso taitasi i le ${time}`,
    weekdaysAt: time => `Aso galue i le ${time}`,
    everyDayOfWeekAt: (day, time) => `Taitasi ${day} i le ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Masina taitasi i le aso ${dayOfMonth} i le ${time}`,
    topOfHour: 'I le amataga o le itula taitasi',
    everyHourAt: minute => `Itula taitasi i le :${minute}`,
    newCron: 'Cron fou',
    emptyDescNew:
      "Faatulaga se prompt e savali i se fa'ailoga cron. O le a faatino e le OpenAmer ma tu'u iwi i le mea na filifili e oe.",
    emptyDescSearch: "Taumafai se su'esu'ega lautele atu.",
    emptyTitleNew: 'Leleia se galuega ua faatulaga',
    emptyTitleSearch: 'Leai se mea na maua',
    last: 'Mulimuli:',
    next: 'Sui:',
    noRuns: "Leleia se fa'atinaga",
    manage: 'Pulega',
    showRuns: "Fa'aali fa'atinaga",
    hideRuns: "Fuli fa'atinaga",
    runHistory: "Tala fa'asolopito o fa'atinaga",
    actionsFor: title => `Gaioga mo le ${title}`,
    actionsTitle: 'Gaioga o le galuega cron',
    failedSave: 'Failed le sefeina o le galuega cron',
    editTitle: "Toe fetu'una'i le galuega cron",
    createTitle: 'Galuega cron fou',
    editDesc:
      "Toe fetu'una'i le faatulagaga, prompt, po o le mea e tu'u i ai. O suiga o le a fa'atino i le taimi e savali ai.",
    createDesc:
      'Faatulaga se prompt e savali otometi. Fa\'aaoga le syntax a le cron po o se fuaitau masani e pei o le "ta\'itasi le 15 minute".',
    nameLabel: 'Igoa',
    namePlaceholder: "Fa'amatalaga o le taeao",
    promptLabel: "Fa'atonuga",
    promptPlaceholder: "Fa'apuupuu au talutalu Slack e le'i faitau ma imeli mai le 5 sili ona taua...",
    frequencyLabel: 'Taimi',
    deliverLabel: "Tu'u i",
    deliverNeedsHomeChannel: "fa'atulaga muamua se channel autū",
    modelLabel: "Fa'ata'ita'iga",
    modelDefault: 'Maualuga (matagaluega aoao)',
    customScheduleLabel: "Faatulagaga fa'apitoa",
    customPlaceholder: '0 9 * * * po o aso galue i le 9am',
    customHint:
      'Fa\'amatalaga o taimi fa\'atulagaina, po o fuaitau e pei o le "itula ta\'itasi" po o le "Aso Gafua i le Aso Faraile i le 9 i le taeao".',
    optional: "E lē fa'amalosia",
    promptRequired: "E mana'omia se fa'atonuga.",
    promptScheduleRequired: "E mana'omia se fa'atonuga ma se fa'asologa o taimi.",
    runOk: 'Ua lelei',
    runFailed: 'Ua le manuia'
  },
  artifacts: {
    search: "Su'u mea...",
    refresh: 'Toe fafau mea',
    refreshing: "O lo'o fa'afouina mea na faia",
    indexing: "O lo'o fa'avasega mea na faia i sauniga talu ai nei",
    tabAll: 'Uma',
    tabImages: 'Ata',
    tabFiles: 'Faila',
    tabLinks: "So'oga",
    noArtifactsTitle: 'E leai ni mea na faia na maua',
    noArtifactsDesc: "O ata ma faila na faia o le a fa'aalia iinei pe a maua mai i sauniga.",
    failedLoad: 'Ua lē mafai ona uta mea na faia',
    openFailed: 'Ua lē mafai ona tatala',
    itemsImage: 'ata',
    itemsLink: 'sootaga',
    itemsFile: 'faila',
    itemsGeneric: 'aitema',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} mai le ${total}`,
    goToPage: (itemLabel, page) => `Alu i le ${itemLabel} itulau ${page}`,
    colTitleLink: 'Ulutala o le sootaga',
    colTitleFile: 'Igoa',
    colTitleDefault: 'Ulutala / igoa',
    colLocationLink: 'URL',
    colLocationFile: 'Ala',
    colLocationDefault: 'Nofoaga',
    colSession: 'Sauniga',
    kindImage: 'ata',
    kindFile: 'faila',
    kindLink: 'soʻotaga',
    chat: 'Talanoaga',
    copyUrl: 'Kopi le URL',
    copyPath: 'Kopi le ala'
  },
  sidebar: {
    groupAriaUngrouped: "Fa'aofia talanoa ma vaega galue",
    showProjects: 'Fale faila',
    showSessions: 'Fale talanoa',
    groupTitleGrouped: "Toe fa'ava'a talanoa",
    groupTitleUngrouped: "Fa'aofia ma vaega galue",
    allPinned: "E fa'apinia uma nei. Ave se talanoa mai i lona tuai.",
    shiftClickHint: "Shift-kilki se talanoa e fa'apinia",
    noWorkspace: 'Leai se vaega galue',
    noProject: 'Leai se polojeka',
    projectEmpty: 'Leai se talanoa iai',
    noSessions: 'Leai se talanoa iai',
    projects: {
      sectionLabel: 'Polojeka',
      newButton: 'Polojeka fou',
      createTitle: 'Polojeka fou',
      createDesc: "Fa'ainoa se vaega galue ma fa'ae se feia se lua a ni nes.",
      renameTitle: 'Toe suafa polojeka',
      addFolderTitle: "Fa'ae nes",
      namePlaceholder: "fa'ataa: Skunkworks",
      foldersLabel: 'Ni nes',
      ideaLabel: 'Fono',
      staleBackend:
        "Fa'afou le backend o OpenAmer i le faia o polopoto — o le backend o leo tu'aga'iti nifoaga tu'aga'iti (Fa'atonutonu → Fa'afouina → Pili Fa'afiafi).",
      deleteConfirm:
        "E fa'ave'ese le polopoto o lo'o sa'oina mai OpenAmer. E fa'apaaina pea ona taga'i ia faila, repositori git, ma galega.",
      startWork: 'Galega fou',
      newWorktreeTitle: 'Galega fou',
      newWorktreeDesc: "Fa'ainuina le vao o lenei galega.",
      baseBranchPlaceholder: "Su'esu'ia vao…",
      baseBranchNone: "Leai se vao i fa'amauina",
      startWorkFailed: "Le'i mafai faia se galega",
      convertBranch: 'Alisa se vao…',
      convertBranchTitle: 'Alisa se vao',
      convertBranchDesc: "Tatalo ia vao o fa'checkoutina, po faia se galega mo se vao e sa'o ai.",
      convertBranchPlaceholder: "Su'esu'ia vao…",
      convertBranchInstead: "Alisa se vao ia e fa'atala",
      branchOpenExisting: 'tatalo',
      branchSwitchHome: "su'a i le home",
      branchCreateWorktree: 'galega fou',
      branchesLoading: 'E uta ia vao…',
      noBranches: "Leai se vao i fa'amauina",
      removeWorktree: "Ave'ese le galega",
      removeWorktreeFailed: "Le mafai ona ave 'a'oga galuega (e iai ni suiga e le fa'commit?)",
      removeWorktreeConfirm:
        "Ave 'ia mai i se git (e tapea ai le fa'akomputa o galuega; e no'o atu le vao), pe fuli 'ole fa'asa'i le culuma i tafatafi ae 'ia no'o le galuega i le diski.",
      removeWorktreeDirty:
        "E iai ni suiga e le fa'commit i lenei 'a'oga galuega. Ave fa'force (e fa' Discard ai lea), pe fuli 'ole fa'asa'i le culuma ae 'ia no'o le galuega i le diski.",
      forceRemove: "Ave fa'force",
      back: 'Galuega uma',
      ideaPlaceholder: 'O le ā le autū o lenei poloketi? (teuina i le IDEA.md)',
      ideaGenerate: 'Fausia se manatu',
      ideaGenerating: 'O loo fausia…',
      ideaShuffle: 'Faafefiloi mamanu',
      noFolders: 'E leai ni faila ua faaopoopo.',
      addFolder: 'Faaopoopo se faila',
      primaryBadge: 'autū',
      removeFolder: 'Aveese',
      create: 'Fausia',
      menu: 'Gaioiga o le poloketi',
      menuRename: 'Toe faaigoa',
      menuAppearance: 'Foliga',
      noColor: 'Leai se lanu',
      menuAddFolder: 'Faʻaopoopo se faila teu',
      menuSetActive: 'Faʻaola',
      menuDelete: 'Aveese',
      reveal: 'Faʻaali i le faila teu',
      copyPath: 'Kopi le ala',
      removeFromSidebar: 'Nana mai le pa i autafa',
      createFailed: 'Ua lē mafai ona fai le poloketi',
      branchPlaceholder: 'faʻataʻitaʻiga: laʻu-vaega-fou',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Tatala ${label}`,
      reorder: label => `Toe faatulaga ${label}`,
      toggle: label => `Faʻaali pe nana sauniga o ${label}`
    },
    loading: 'E uta…',
    loadMore: 'Euta moe',
    row: {
      pin: 'Tufa',
      unpin: 'Ave le tufa',
      copyId: 'Kopi le ID',
      export: "Fa'atau atu",
      branchFrom: 'Vao',
      rename: 'Suia le igoa',
      archive: "Fa'atanano",
      newWindow: "Fale fa'apito",
      hideTabBar: "Fa'asa'i le laina o tab",
      openInNewTab: "Tatala i tab fa'apito",
      openInSplit: 'Tatala i vaelu',
      copyIdFailed: 'Le mafai ona kopi le ID a le sesepa',
      sessionActions: 'Talosaga o sesepa',
      sessionRunning: "Sesione fa'amaseina",
      needsInput: "E mana'omia lau galuega",
      waitingForAnswer: "O fa'amaseina mo oe e tali ai",
      finishedUnread: "Ua uma — e le'i faitau",
      backgroundRunning: "Galuega i tua o lona ata o lo'a",
      renamed: 'Ua suia igoa',
      renameFailed: "Ua faife'ese le suia igoa",
      renameTitle: 'Suia igoa o le sesione',
      renameDesc: "Fo'a i lona talanoa lenei se igoa e manatu. Tuai e fa'amamago ai.",
      untitledPlaceholder: 'Sesione e leai se igoa',
      ageNow: 'Anei',
      ageDay: 'a',
      actionsFor: title => `Gaioiga mo ${title}`,
      handoffOrigin: platform => `Tu'uina mai e ${platform}`,
      ownedByProfile: profile => `Tala'aga: ${profile}`,
      untitledChat: id => `Talanoaga ${id}`,
      ageHour: 'itula',
      ageMin: 'minute'
    },
    dateDivider: {
      today: 'Talu ai i le aso nei',
      yesterday: 'Aso nei',
      thisWeek: 'Talu ai i le vaiaso nei',
      lastWeek: 'Vaiaso talu ai',
      thisMonth: 'Talu ai i le masina nei'
    },
    nav: {
      'new-session': 'Sauniga fou',
      skills: 'Tomai',
      messaging: 'Fefaʻasoaaʻi feʻau',
      artifacts: 'Mea na faia'
    },
    searchAria: 'Suʻe sauniga',
    searchPlaceholder: 'Suʻe sauniga…',
    clearSearch: 'Faamama le sailiga',
    noMatch: query => `E leai ni sauniga e fetaui ma le “${query}”.`,
    results: 'Iʻuga',
    pinned: 'Faamau',
    sessions: 'Sauniga',
    cronJobs: 'Galuega faatulagaina',
    groupAriaGrouped: 'Faaali sauniga i se lisi e tasi',
    newSessionIn: label => `Sauniga fou i ${label}`,
    showMoreIn: (count, label) => `Fa'aali isi ${count} i le ${label}`,
    loadCount: step => `La'u mai isi ${step}`
  },
  composer: {
    message: "Fe'au",
    placeholderStarting: "Fa'amatala OpenAmer...",
    placeholderReconnecting: "Feso'otai ki OpenAmer…",
    placeholderFollowUp: "Tamafa fe'au",
    startVoice: 'Amata le talanoa leo',
    queueMessage: "Fa'atali le fe'au",
    steer: 'Tafea le faiga oloa',
    stop: 'Taofi',
    send: 'Tamafa',
    speaking: "Fa'amui",
    transcribing: "Fa'ata lea",
    thinking: 'Mafanauo',
    muted: "Fa'amupate",
    listening: 'Fono',
    muteMic: "Fa'amupate le microphone",
    unmuteMic: "Tatala le fa'amupataga o le microphone",
    stopListening: 'Taofi le fono ma tamafa',
    stopShort: 'Taofi',
    endConversation: "Fa'amuta le talanoaga leo",
    endShort: "Fa'amuta",
    stopDictation: 'Taofi le taofiga',
    transcribingDictation: 'Faʻatufia dictation',
    voiceDictation: 'Faʻatufia leoga',
    speakReplies: 'Faitauina o lea i tali',
    stopSpeakingReplies: 'Sesesi faʻatufia lea i tali',
    lookupLoading: 'Suʻe atu…',
    lookupNoMatches: 'E leai se faʻamatau.',
    lookupTry: 'Taumafana',
    lookupOr: 'poʻo',
    commonCommands: 'ʻŌʻiga masani',
    hotkeys: 'Laina keyboard',
    helpFooter: 'e tatala le paneli atoa · backspace e tapeʻe',
    commandDescs: {
      '/help': 'lisi atoa o ʻōʻiga + laina keyboard',
      '/clear': 'amata sesisi fou',
      '/resume': 'toe faʻaau sesisi mua',
      '/details': 'pulea le leuga o faʻamaumauga',
      '/copy': 'kopia filifilema poʻo le feʻe leʻo fesoʻani talu ai',
      '/quit': 'mouʻi i OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'faila, fole, URL, git o ia faʻasinoina',
      'composer.slash': 'paleti o ʻōʻiga /',
      'composer.help': 'ʻo lenei fesoʻanani vave (delete e tapeʻe)',
      'composer.sendNewline': 'aufo · Shift+Enter mo se newline',
      'composer.sendQueued': 'aufo le taga e sosoo ai',
      'keybinds.openPanel': 'nā lapisi keyboard uma',
      'composer.cancel': 'tapuni popover · faʻaia le faʻatinu',
      'composer.history': 'fesai popover / tala'
    },
    attachUrlTitle: 'Taumali se URL',
    attachUrlDesc: 'E faʻaigo e OpenAmer le itulau ma e faʻaofia o se faʻamatalaga mo lenei taga.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Faʻaofia se URL atoa, e.g.',
    attach: 'Taumali',
    attachmentOnly: 'Taga faʻapega faʻapea',
    emptyTurn: 'Taga gaʻo pe',
    editingInComposer: 'Ke faʻedituina i le composer',
    editingQueuedInComposer: 'Ke faʻedituina le taga e faʻatalai i le composer',
    queueEdit: 'Faʻeditu',
    queueSendNext: 'Sosoo ai',
    queueSend: 'Aufo',
    queueDelete: 'Tisama',
    queueResume: 'Toe faʻakataginotu',
    queueResumeTip: 'Ua faʻataonotu e Stop — toe aufo i nā taga e faʻatalai',
    queueStuckTitle: "E leai se fa'amutuina le fe'ava'ai",
    queueStuckBody:
      "Sa fa'ava'avaina pea se taumafu e le taumafu ona fa'amutuina le tusi o le fe'ava'ai. O stilu i le fa'ataupolotu — taumafai e toe fa'amutuina.",
    previewUnavailable: "Le mafai ona mata'i",
    dictating: "Fa'oa'ina",
    preparingAudio: 'Foafoi le aofiga',
    speakingResponse: "Fa'atalatala atu le tali",
    readingAloud: 'Faitau ma le leo',
    themeSuggestions: "E mana'o e fa'ana'ana fa'ie o le komuputa",
    noMatchingThemes: "Leai ni fa'ie e fetai.",
    themeTryPre: 'Faumafau',
    themeTryPost: '.',
    attachLabel: "Fa'apili",
    files: 'Faila…',
    folder: "Fe'a…",
    images: "Fa'ata…",
    pasteImage: "Fa'aputasi ata",
    promptSnippets: "Va'otipuli fa'atonuga…",
    tipPre: 'Aloia: tusi',
    tipPost: "e fa'asinoga faila i totonu.",
    snippetsTitle: "Fa'amatala muamua",
    snippetsDesc: "Filifili se fa'amatala muamua e fa'atu i totonu o le tusa fa'anunuga.",
    dropFiles: "Fa'aputu faili e feso'otai",
    dropSession: "Fa'aputu e feso'otai le talanoa",
    snippets: {
      codeReview: {
        label: "Toe'ililo koda",
        description: "Siaki le suiga o ia nei mo regressions, edge cases e tdropaia, ma fa'atupu e leai.",
        text: "Fa'amolemole le toe'ililo koda mo bugs, regressions, ma fa'atupu e leai."
      },
      implementationPlan: {
        label: "Fuafuaga fa'aoti",
        description: "Fa'aoti se aiga fa'apea ae tou'i le koda ina ia fa'apotopotoga le suiga.",
        text: "Fa'amolemole se fuafuaga fa'aoti fa'aotosi ae suia le koda."
      },
      explainThis: {
        label: "Fa'amatala lenei",
        description: "Fa'amatala le auala e galue ai le koda i filifiliga ma feso'otai i faili taua.",
        text: "Fa'amatala le auala e galue ai ma fa'asoa mai faili taua."
      }
    },
    wakingProfile: profile => `Fa'āla ${profile}…`,
    newSessionPlaceholders: [
      'O le ā tatou te fausia?',
      "Tu'u se galuega i le OpenAmer",
      'O le ā sou manatu?',
      'Faamatala le mea e te manaʻomia',
      'O le ā tatou te faia?',
      'Fesili i so o se mea',
      'Amata i se sini'
    ],
    followUpPlaceholders: [
      'Auina atu se feʻau tulitatao',
      'Faaopoopo nisi faamatalaga',
      'Faamanino le talosaga',
      'O le ā le isi laasaga?',
      'Faaauau pea',
      'Faalautele atili',
      'Fetuunai pe faaauau'
    ],
    queued: count => `${count} I le laina`,
    queuedPaused: count => `${count} I le laina — taofi`,
    attachments: count => `${count} faila faapipii${count === 1 ? '' : 's'}`,
    previewLabel: label => `Vaai muamua ${label}`,
    couldNotPreview: label => `E le mafai ona vaai muamua i le ${label}`,
    removeAttachment: label => `Aveese ${label}`,
    url: 'URL…',
    promptLab: {
      title: "Fale su'esu'e fa'atonuga",
      description: "Su'e, va'ava'ai i autu, pe fa'asao au lava fa'atonuga.",
      searchPlaceholder: "Su'e fa'atonuga",
      saved: "Fa'atonuga fa'asaoina",
      savedEmpty: "E leai ni fa'atonuga ua fa'asaoina",
      topicsTitle: 'Autu',
      showLess: "Fa'aali itiiti",
      showMore: "Fa'aali atili",
      filterAll: 'Uma',
      filterCore: 'OpenAmer',
      filterOwn: "A'u",
      empty: "E leai se fa'atonuga e fetaui",
      emptyHint: "Filifili se isi autu pe fa'amama le su'ega.",
      newPrompt: "Fa'atonuga fou",
      newPromptTitle: 'Ulutala',
      newPromptBody: "Tusitusiga fa'atonuga ma [fa'ailoga nofoaga]",
      savePrompt: "Fa'asao fa'atonuga",
      cancelPrompt: "Fa'aleaogaina",
      bookmark: "Fa'ailoga fa'atonuga",
      unsavePrompt: "Aveese fa'ailoga",
      removePrompt: "Tape fa'atonuga",
      suggestedByCore: 'Fautuaina e OpenAmer',
      createdByYou: 'Na e faia',
      insertHint: "i luga o se fa'atonuga e fa'aofi ai i le mea e tusi ai",
      topics: {
        analyze: 'Iloilo',
        ask: 'Fesili',
        assist: 'Fesoasoani',
        followUp: 'Tulitatao',
        code: 'Kote',
        create: 'Fausia',
        edit: "Fa'atonutonu",
        learn: "A'oa'o",
        optimize: "Fa'alelei",
        personalize: "Fa'apitoa",
        prepare: 'Sauni',
        troubleshoot: "Fofo fa'afitauli"
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "Fa'atusatusa le su'esu'ega fesoasoani a AI ma le su'esu'ega a le tagata mo [purpose]: malosiaga, vaega lilo, ma po'o lefea auala e sili mo lefea tulaga.",
          title: "Fa'atusatusa AI ma su'esu'ega a le tagata"
        },
        'compare-options': {
          body: "Lisi le lelei ma le leaga o [Option A] ma [Option B] mo [project] i tulaga tutusa, ona fautuaina lea o le tasi ma le mafua'aga.",
          title: 'Fua filifiliga A ma le B'
        },
        'compare-history': {
          body: "Fa'atusatusa le fa'atinoga o [projects or approaches] i [time range] ma aumai ai lesona o lo'o aoga pea.",
          title: "Fa'atusatusa fa'atinoga ua tuana'i"
        },
        'summarize-differences': {
          body: 'Aotelega o eseesega autu i le va o [tool 1] ma [tool 2] mo [use case] i se laulau: gafatia, tau, taumafaiga, tulaga lamatia.',
          title: 'Aotelega o eseesega o meafaigaluega'
        },
        'root-cause': {
          body: "Su'esu'e [symptom] ma vavae'ese le mafua'aga autu mai le a'afiaga. Mo manatu ta'itasi, ta'u le siaki o le a fa'aseseina ai.",
          title: "Vavae'ese le mafua'aga mai le fa'ailoga"
        },
        'measure-claim': {
          body: "O la'u manatu o [claim]. Fa'amatala le fua sa'o o le a fa'amaonia pe fa'afitia ai, ona fai lea ma lipoti le numera.",
          title: 'Suia se manatu i se fua'
        },
        'clarify-scope': {
          body: "A'o le'i fa'atinoina [task], fesili mai ia te a'u i fesili e lima o latou tali e sili ona suia ai le mamanu.",
          title: "Fa'amanino a'o le'i fausia"
        },
        'challenge-assumptions': {
          body: "Fa'amatala so'o fa'apa'apa o loo faia e lenei fuafuaga e uiga i [area]. Fa'amanuina o ia e fa'ama'ina ma o ia e fa'apepopo.",
          title: "Fa'aiga fa'apa'apa fufi"
        },
        'whats-missing': {
          body: "O le a le mea e tetee iinei e ai ona fa'ama'ina [goal]? Fa'amanuina le ava i fa'ama'ina, su'ega, tusi, ma taiga e taua ai.",
          title: 'O le a le mea e toe tetei'
        },
        'decision-record': {
          body: "Tusi se rekoti fa'aiuga puipui mo [decision]: tulaga, filifiga na faia'ina, filifiga, oloa, ma le mea e fa'amai ai.",
          title: "Tusi se rekoti fa'aiuga"
        },
        'second-opinion': {
          body: "Tuu e se fa'amatala skeptiki o [plan or code]. O fea e fa'apepopo ai e tetee ai, ma o le a le puipui sili ona taugata e puipui ai?",
          title: 'Mau se manatu lona lua'
        },
        'plan-my-day': {
          body: "Fa'atonu le galuega tatala o lenei fa'atonu e tusa ma le a'afi, ma filifia le mea e toru e fa'atau ona faia i le aso nei, ma se mafua'aga mo ia.",
          title: "Fa'atonu lau aso"
        },
        'summarize-thread': {
          body: "Fa'ata'ina lenei talanoa: fa'aiuga na faia, fesili tatala, ma le mea e sosoo ai. Fa'amutu i lalo o le 150 se upu.",
          title: "Fa'ata'ina lenei atu"
        },
        'draft-reply': {
          body: "Tusi se tali atu i [message] i lau leo: puipui, moni, e leai se mea fa'afoligo. E fa'amanuina le mea e tasi e toe mana'omia e latou.",
          title: 'Tusi se tali atu'
        },
        checklist: {
          body: "Liliu [goal] i se lisi fa'atonu o fa'ama'ina, ma se faiga fa'ama'ina mo ia po'o itema, ia e leai se mea e fa'amanuina e fa'atutuina e aunoa ma fa'ama'ina.",
          title: "Liliu lenei i se lisi fa'ama'ina"
        },
        'meeting-notes': {
          body: "Liliu lenei fua'aga i galuega fa'atino e ia ai se tagata e nafa ma le lau e sosoo ai, ona fa'amanuina ai o ia e tetei e le'i fa'aiuga.",
          title: "Fua'aga i galuega"
        },
        'resume-work': {
          body: "Faitau le tulaga o lenei fa'atonu ma fa'amanuina mai ia aua o fea na matou taofia, o le a le fa'ama'ina, ma le lau e sosoo ai.",
          title: "Toe fa'amina o fea na matou taofia"
        },
        'find-open-todos': {
          body: "Su'e lenei fa'atonu mo TODO, FIXME, ma ala koodi e le'i fa'auma, ona fa'atonu ia e tusa ma le lamaga pe a e tetee ai.",
          title: "Su'e oloa tatala"
        },
        'recap-session': {
          body: "Fa'ata'ina se fa'amanatu o le sesibe talu ai i [topic]: o le a na suia i le diski, o le a na fa'ama'ina fa'apea, ma o le a e toe mana'omia fa'ama'ina.",
          title: "Fa'ata'ina se fa'amanatu o le sesibe talu ai"
        },
        'catch-up-changes': {
          body: "Fa'aiga mai ia o le a na suia i lenei repo talu i [date or commit], ma vaelu suiga o amoga mai suiga toe fa'atonuina ma fa'afomala.",
          title: 'Faa i ga suʻiga'
        },
        'restore-context': {
          body: 'Foafoi loʻoku mo [task] mai le repo ma na mana: o le a e faia, po o le a e suʻina, ma o fea e masi ona male.',
          title: 'Foafoi loʻoku'
        },
        'code-review': {
          body: 'Siaki le suʻiga o ia nei mo mole, edge cases e faʻaigoa, ma suʻiga e toʻa. Lipoti na maua i le mamafa, ma le faila ma laina.',
          title: 'Siaki le code'
        },
        'implementation-plan': {
          body: 'Tusi se fuafuaga puʻipui o le faʻatinana ae oʻo i le code: faila, faasopoga o suʻiga, lamaga, ma pe faapefea e faamaonia ia vaʻiga taitasi.',
          title: 'Fuafuaga o le faʻatinana'
        },
        'explain-this': {
          body: 'Faamatala pe faapefea ona galue lenei, ma faasina mai ia au i na faila taua: puni amata, vasa o faamatalaga, ma le vaega e le mārama ai.',
          title: 'Faamatala lenei code'
        },
        'write-tests': {
          body: 'Tusi na suʻiga o ia nei e toʻa, e aofia se tasi e faila ae oʻo i le taʻiga. Faʻaoga ia, ma faasina atu i le faʻatupu.',
          title: 'Tusi na suʻiga e toʻa'
        },
        'find-bug': {
          body: 'O le a le mafua o [symptom]. Faia se faʻatupu i le taimi, faamaonia pe mate i ia ma se fua, ma toe suʻi le code.',
          title: 'O le bug'
        },
        'tighten-diff': {
          body: 'Faaititi lenei suʻiga i le diff itiiti e foai ai le faʻafita. Lisi mea e te faʻaigoa ai ma le mafua.',
          title: 'Faasa ia te diff iti'
        },
        'scaffold-feature': {
          body: 'Scaffold [feature] mai i le mua i le muli: ata o faamatalaga, puni amata, suʻiga ma pepa. Faʻaigoa ia faila uma e te faia.',
          title: 'Scaffold se feature'
        },
        'write-readme': {
          body: 'Tusi se README mo lenei poloketi: o le a e faia, pe faapefea ona faʻaogaina, pe faapefea e faamaonia, ma na faʻamatau e iai.',
          title: 'Tusi le README'
        },
        'api-endpoint': {
          body: 'Faʻaau se endpoint mo [resource]: ala, siʻiliga, tulaga o mea sesē, ma se suʻiga mo ia tulaga. Mulimuli i na ata e iai.',
          title: 'Faʻaau se endpoint'
        },
        'ui-component': {
          body: 'Faia [component] ma na mea e iai: tulaga o le loading, tuʻi, mea sesē, ma ato, ma le keyboard.',
          title: 'Faia se UI component'
        },
        'sample-data': {
          body: 'Foafoi faamatalaga faʻataʻitaʻiga moni mo [entity]: 20 laina e faasina atu i na edge cases e manaʻia e ono taufi ai le UI.',
          title: 'Foafoi faamatalaga faʻataʻitaʻiga'
        },
        'rename-across': {
          body: "Toe faaigoa [old name] i [new name] i soo se mea e faaaogaina ai, e aofia ai suega, pepa ma fetuutuunaiga. Faaali le lisi ae le'i suia.",
          title: 'Toe faaigoa i le codebase atoa'
        },
        'extract-function': {
          body: "Aveese [block] i se galuega ua faaigoa ma se suega. Tausia le amio tutusa ma tau mai pe aisea e sa'o ai le igoa.",
          title: 'Aveese se galuega'
        },
        'migrate-api': {
          body: 'Faasolo [call site] i [new API]. Lisi uma eseesega o amio ma ufiufi taitasi i se suega.',
          title: 'Faasolo i le API fou'
        },
        'update-deps': {
          body: 'Faafou [dependency] i le lomiga fou e fetaui, fai siaki, ma lipoti mai mea na malepe ma le diff na faaleleia ai.',
          title: 'Faafou mea faalagolago'
        },
        'format-pass': {
          body: 'Fai le formatter i [path] o se commit ese ina ia mafai ona faitau le isi suiga moni. Faaali o le diff ua na o le formatting.',
          title: "Na'o le formatter"
        },
        'tour-codebase': {
          body: "Tuu mai se taamilosaga faitau i lenei codebase: lima faila e faamatala ai le tele, i le faasologa sa'o, ma se fuaiupu tasi mo faila taitasi.",
          title: 'Taamilo i le codebase'
        },
        'teach-concept': {
          body: "Aoa'i mai [concept] amata mai mea ua ou iloa e uiga i [related thing], ma se faataitaiga faatino e tasi ma se mailei e tasi.",
          title: "Aoa'i mai le manatu"
        },
        'trace-dataflow': {
          body: "Su'e [value] mai le mea e ulu ai i le faiga e oo i le mea e teu ai ma faaali ai. Faaigoa laa taitasi i le faila ma le galuega.",
          title: "Su'e le tafe o faamatalaga"
        },
        'quiz-me': {
          body: "Fesili mai ia te a'u i [topic] i fesili e lima e faafaigata, ona faamatala ai lea o mea ou te misia.",
          title: 'Fesili mai'
        },
        'reading-list': {
          body: 'Tuu mai se lisi faitau puupuu i [topic]: muamua punaoa autu, mo taitasi mea e taliina ma mea e le taliina.',
          title: 'Saunia se lisi faitau'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] ma faaigoa tau e tolu pito i luga ma numera. Aua e te suia se mea seia toe fai le fua.',
          title: 'Profile le ala vevela'
        },
        'reduce-tokens': {
          body: 'Faaitiitia le tau o token o [prompt or request] i le afa e aunoa ma le leiloa o vaega e suia ai le tali. Faaali le muamua ma le mulimuli.',
          title: 'Faaitiitia le tau o token'
        },
        'cache-plan': {
          body: 'Mamanu le cache mo [call]: ki, faaleaogaina, lamatiaga o le tuai ma le suega e faamaonia ai e le mafai ona tupu se faitauga tuai.',
          title: 'Faa se cache'
        },
        'query-tuning': {
          body: 'Faa [query] e vave ai, ma faaia le plan i mua ma muli. Afai e le suia le plan, fia mai ma taofi.',
          title: 'Sautune le query'
        },
        'bundle-size': {
          body: "Faamatala mea na tupu ai [bundle] e [size], ma avea ae suia le amioiga. Faa'oti le esesega o le tele.",
          title: "Faa'ititi le bundle"
        },
        'set-tone': {
          body: 'Mai iai ona mai i [tone, e.g. blunt and short]. Faaauau le code ma le commits i le Peretania.',
          title: "Fa'atonu le tone"
        },
        'set-format': {
          body: "Tali ma le taasiga muamua, ona e tolu lava e lagā e fa'ama'ōlōina ai. Aua le mua'apa'apa, aua le aoteara i le mutiuga.",
          title: "Fa'atonu le ata o le tali"
        },
        'define-boundaries': {
          body: "Manatu ia rula nei mo lēnei fa'akātoga: faapea [do this], aua lava [do that]. Fa'apena ia e aunoa ai toe fesili.",
          title: "Fa'atau le mea e fai ma le mea e aua fai"
        },
        'remember-context': {
          body: "Teu i le anoanoa mautū: [fact]. Fa'aaoga i sesega i lumu ae aunoa ai fesili.",
          title: 'Manatu lēnei anoanoa'
        },
        'explain-my-style': {
          body: "Read au fe'otuli muli, ma fa'amatala la'u aiga o galue i lima e lima, ona ia mai ia au mea e suia e fetaui ai.",
          title: "Read la'u aiga"
        },
        'release-checklist': {
          body: "Tusi le lisi o fa'amafana o [version]: o mea ua fa'ama'ōlōina, o mea e fa'asoa, o mea e fa' announces, ma le fa' trigger o le rollback.",
          title: "Lisi o fa'amafana"
        },
        'migration-plan': {
          body: "Tusi le plan o le migration mo [change]: o le fa'atonutonu o iai, o mea e fa'afua fa'afua lelei, ma pe fa'a'ina e fa'ama'ōlōina ia vaega taitasi.",
          title: 'Plan o le migration'
        },
        'test-plan': {
          body: "Tusi le plan o le su'ega mo [feature]: o fa'ata'aga e taua, ia su'e taitasi, ma o ia e tusi muamua.",
          title: "Plan o le su'ega"
        },
        'risk-register': {
          body: "Lisi o fa'apopolega o [plan] ma le mālōlō, o a'afi, ma le fa'ailoga sili e ta'ofa fa'asea mo ia.",
          title: "Lisi o fa'apopolega"
        },
        'rollback-plan': {
          body: "Tusi le plan o le rollback mo [change]: ia sa'o e toe ai, o fa'ama'ōlōina e fa'atau ona fa'atauina, ma pe fa'a'ina e fa'ama'ōlōina ua sosoa le rollback.",
          title: 'Plan o le rollback'
        },
        'debug-repro': {
          body: "Fausia le fa'ata'ita'iga aupito la'ititi o [bug] ma fa'aali o lo'o toilalo. Aua le fa'aleleia a'o le'i mautu le fa'ata'ita'iga.",
          title: "Fausia se fa'ata'ita'iga"
        },
        'read-stacktrace': {
          body: "Faitau le fa'asologa o le fa'aputuga lea, ta'u le fa'avaa muamua e a tatou, ma ta'u le tulaga o le code i lena taimi.",
          title: "Faitau le fa'asologa o le fa'aputuga"
        },
        'flaky-test': {
          body: "Su'e pe aisea ua le mautu ai [test]: o le taimi, tulaga fefa'asoaa'i po'o le si'osi'omaga? Lipoti mai fa'amaoniga, ona fa'aleleia lea o le mafua'aga.",
          title: "Fa'afilemu se su'ega le mautu"
        },
        'env-diff': {
          body: "Fa'atusatusa le si'osi'omaga o lo'o galue ai [thing] ma le mea o lo'o toilalo ai: lomiga, ala, suiga o le si'osi'omaga, fa'atagaga.",
          title: "Fa'atusatusa si'osi'omaga"
        },
        'recover-state': {
          body: "Ua malepe lenei tulaga: [symptom]. Su'e po'o le a le mea o lo'o lelei pea, teu fa'asao, ona toe fa'aleleia lea i lea la'asaga e mafai ona fa'amaonia.",
          title: "Toe fa'aleleia se tulaga malepe"
        }
      }
    }
  },
  statusStack: {
    agents: "Fa'atonuina",
    running: "Fa'ava",
    stop: 'Taofea',
    dismiss: "Fa'-centered",
    coding: {
      title: "La'au galue",
      noBranch: 'E leai se aoa',
      detached: "Ua tu'esese",
      clean: "Fa'amolemole",
      review: 'Toe asiga',
      close: 'Tapē',
      openChanges: 'Tatala suiga',
      openFile: 'Tatala faili',
      stage: 'Faiga',
      unstage: 'Aluala faiga',
      stageAll: 'Faiga uma',
      viewAsTree: 'Tala e pe ai',
      viewAsList: 'Tala e pe ai',
      revert: 'Suia',
      revertAll: 'Suia uma',
      revertConfirm: "Te'aa suiga o lenei faili ma toe fa'afo i le tulaga i fa'amauina? E le'i mafai ona fa'alea'ia.",
      revertAllConfirm: "Te'aa suiga uma ma toe fa'afo faili i le tulaga i fa'amauina? E le'i mafai ona fa'alea'ia.",
      staged: 'Ua faigaina',
      noChanges: 'E leai suiga',
      notRepo: "O le se'e 'ai'ina a Git",
      noDiff: "E leai se fa'atusa e fa'aaso",
      scopeUncommitted: "E fa'amauina",
      scopeBranch: 'Lala',
      scopeLastTurn: 'Togi muli',
      commit: 'Teuina',
      commitAndPush: 'Teuina & Amuta',
      generateCommitMessage: 'Genera le messege o le teuina',
      stopGenerating: 'Taofia le genera',
      createPr: 'Fatu le PR',
      openPr: 'Tatala le PR',
      ghMissing: 'Installa le GitHub CLI (gh) ma ulufi e ia e tatala PR',
      agentShip: 'Polea OpenAmer e tatala le PR',
      agentShipPrompt:
        'Vaʻetituli suʻesitina o ia nei, teuina ia i se messege conventional-commit manino, amuta le branche, ma tatala se pull request.',
      newBranch: 'Branche fou',
      worktrees: 'Galue a galue',
      changed: count => `${count} ua suia`,
      ahead: count => `${count} i luma`,
      behind: count => `${count} i tua`,
      commitPlaceholder: 'Feʻau (⌘↵ e faamaumau ai)',
      branchOffFrom: base => `Lala fou mai le ${base}`,
      switchTo: branch => `Sui i le ${branch}`,
      switchFailed: branch => `Ua lē mafai ona sui i le ${branch}`
    },
    background: count => `${count} Talaaga`,
    subagents: count => `${count} Sui fesoasoani${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Galuega ${done}/${total}`,
    exit: code => `alu ese ${code}`
  },
  updates: {
    stages: {
      idle: 'Fasa…',
      prepare: 'Fasa…',
      fetch: 'Lagho…',
      pull: 'E toe iti…',
      pydeps: 'Faaia…',
      update: 'Faaia OpenAmer…',
      rebuild: 'toe faaia le desktop app…',
      restart: "Toe fa'afouina OpenAmer…",
      done: "Ua mae fa'afouina",
      manual: "Fa'afou mai le terminali",
      guiSkew: "Fa'afou le talosega desktop",
      error: "Ua fa'atali fa'afouina"
    },
    maybeLater: 'Muli pe a',
    manualTitle: "Fa'apega mai i le terminala",
    manualBody: "Ua e fa'apega OpenAmer mai i le laina fa'atonu, o lea fo'i ua fa'apega ai iina. Fa'alopo i le lea:",
    manualPickedUp: "OpenAmer o fa'agaoina le fo'i tusia ina e fa'amalieina.",
    guiSkewTitle: "Fa'afou le talosaga desktop",
    guiSkewBody:
      "Ua fa'afouina le backend, enga fa'ama'uma ona sui lenei. Fa'afou po'a fa'apega fo'i le OpenAmer desktop app (`AppImage` / `.deb` / `.rpm`) ina ia talova.",
    copy: 'Kopi',
    copied: 'Ua kopio',
    done: 'Ua mae',
    applyingBody:
      "Le fa'afouina OpenAmer e fa' takeover i lona ata tuma'a, ma e toe fa'amalieina OpenAmer pe a fa'amae'a. Fa'amolemole aua e toe fa'apega OpenAmer ia oe i le taimi o fa'afouina.",
    applyingBodyBackend:
      "O fa'apegaina e le backend mamao le fa'afouina ma o toe fa'amalieina. OpenAmer e feso'ota'i fo'i automatikoi ina ua toe mai.",
    applyingClose: "O taufa'o lenei tusa i le taimi o fa'afouina, ona toe fa'amalieina OpenAmer i lona taumafu.",
    errorTitle: "Ua le mae fa'afouina",
    errorBody: "Aua fa'amata — ua le naloga se mea. E mafai ona toe taumafu atu i le taimi nei.",
    notNow: 'Le atmou nei',
    applyStatus: {
      preparing: "Fa'afouina le backend…",
      pulling: "O fa'afouina le backend…",
      restarting: "O toe fa'amalieina le backend ina ia uta i le fa'afouina…",
      notAvailable: "E leai se fa'afouina o ava mo lenei backend.",
      failed: "Ua fa'ese'ese le fa'afouina o le backend.",
      noReturn: "E leai sa toe fa'online le backend. Fa'apea e le'i mae fa'amae le update — siaki le masina backend."
    },
    checking: "O le suʻeina fa'afou…",
    checkFailedTitle: "E le mafai ona suʻeina fa'afou",
    tryAgain: "Taumai fo'i",
    notAvailableTitle: "E leai se fa'afou e avai",
    unsupportedMessage: "O le lomouplinga OpenAmer nei e le mafai ona fa'afou mai i totonu o le talosega.",
    connectionRetry: 'Siʻi lau fesoʻotai ma taumai foʻi.',
    latestBody: 'O le lomouplinga pito i luga e faʻafouina.',
    latestBodyBackend: 'O le backend pito i luga e faʻafouina.',
    allSetTitle: 'Ua saʻo uma',
    availableTitle: "Avai se fa'afou fou",
    availableBody: "Ua sauni se lomouplinga fou o OpenAmer e fa'apipi'i.",
    availableTitleBackend: "Avai se fa'afou a le backend",
    availableBodyBackend: "Ua sauni se lomouplinga fou o le backend OpenAmer e feso'otai e fa'apipi'i.",
    availableBodyNoChangelog:
      "Ua sauni se lomouplinga fou. E leai se fa'amatalaga o le fa'ainisinia mo lenei ituaiga fa'apipiiga.",
    updateNow: "Fa'afou ata fo'i",
    appErrors: {
      updateLocked:
        "Ua fa'esea le update: o se fa'amatala OpenAmer po'o se terminal e fa'atuturu `openamer` o fa'lototoa ai le fa'aputu lenei. Kiʻe ma toe fa'atatauina.",
      updateFailed:
        "E le'i mae fa'amae le update. E leai popolega — e leai se mea na lost. E mafai ona toe fa'atatauina inaia nei."
    },
    moreChanges: count => `+ ${count} isi suiga${count === 1 ? '' : 's'} ua aofia ai.`
  },
  install: {
    stageStates: {
      pending: "O fa'atali",
      running: "O fa'aputu",
      succeeded: 'Ua oti',
      skipped: "Ua le'i faia",
      failed: "Ua fa'faila"
    },
    oneTimeTitle: "E mana'a e OpenAmer i se fa'aputu e fa'okotolu.",
    installCommand: "Fa'atonu fa'aputu",
    copyCommand: "Fa'atonu e fa'akopi",
    viewDocs: "Va'aoi tusia fa'aputu",
    installTo: "E fa'aputu i",
    retryAfterRun: "Ua galue au -- toe fa'atatauina",
    setupChoiceTitle: "Fa'afono OpenAmer Desktop",
    setupChoiceDesc:
      "Feso'i lenei app i se gateway OpenAmer e ua fa'ogea, po'o fa'aputu OpenAmer i le komepiutera lenei.",
    connectExistingTitle: "Feso'i ki OpenAmer e ua iai",
    connectExistingShort: "Feso'i le e iai",
    connectExistingDesc:
      "Fa'aaiga le backend mamao ma se session token po'o e fa'ainuina i le browser. E le fa'egino se fa'aputu i le lotoifale.",
    installLocalTitle: "Fa'aputu OpenAmer i le lotoifale",
    installLocalDesc: 'Download OpenAmer, faia le siosema Python, ma tapea le backend i lenei kumpiuta.',
    localStartUnavailable:
      'E le mafai ona amata le fa installation i totonu. Toe restart OpenAmer Desktop ma taumafai foʻi.',
    remoteSetupTitle: 'Faaogai se OpenAmer ua i ai',
    remoteSetupDesc:
      'Enera le URL o le gateway. OpenAmer Desktop o faʻaogaina le ua manaia pe o le manaia e fai i se token poo le saini i le browser.',
    remoteUrlTitle: 'URL o le gateway',
    remoteUrlDesc: 'Faʻaaoga le URL base o le gateway OpenAmer, e aofia ai le https:// pe a fārere.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'O faʻaogaina le auala o le gateway...',
    probeError: 'E le mafai ona reach le gateway OpenAmer ua tau mai.',
    identityProvider: 'o lau iafoga tofiuga',
    authTitle: 'Faʻamafina',
    authSignedIn: 'Ua mae le saini i le browser.',
    connected: 'Ua fai',
    signIn: 'Saini',
    enterUrlFirst: 'Enera muamua le URL o le gateway.',
    signInIncomplete: 'Ua tapu le vaʻafoʻo o le saini aʻo mae le faʻamafina.',
    tokenTitle: 'Tokena sesiti',
    tokenDesc: 'Paste le tokena sesiti mai le faila .env o le gateway remote.',
    pasteSessionToken: 'Paste le tokena sesiti',
    incompleteSignInTest: 'Saini muamua i le faʻaogaina o le gateway e faʻaofia ai le OAuth.',
    incompleteTokenTest: 'Sulu se token o sesitina i mua o le suʻega o lenei gateway.',
    testConnection: 'Suʻega fesoʻotai',
    applyRemote: 'Tulaga ma toe fesoʻotai',
    backToSetup: 'Toe',
    failedTitle: 'Ua faili le faʻaogaga',
    settingUpTitle: 'Faʻaogana OpenAmer Agent',
    finishingTitle: 'Faʻaia lava',
    failedDesc:
      'Ua faili se tasi o ia laʻasaga o le faʻaogaga. I Windows, e mafai ona tupu lenei pea o loo tumau seisi OpenAmer CLI poʻo se faʻaogaga desktop. Tapuna soʻo OpenAmer o loo tumau, ona toe faʻatau. Siakina lalo poʻo faʻasopologa o le desktop mo le transcript atoa.',
    activeDesc:
      'O se faʻaogana faʻatua. O loo maua e le installer a OpenAmer ia dependencies ma o loo faʻatonuina lau masina. O laʻasaga e sosoo ai o le ai o lenei laʻasaga.',
    fetchingManifest: 'Maua mai lisi faʻamatala a le installer...',
    error: 'Sila',
    hideOutput: 'Taga le output a le installer',
    showOutput: 'Faasiasia le output a le installer',
    noOutput: 'Eo le output lava.',
    cancelling: 'Faʻa cancel...',
    cancelInstall: 'Faʻa cancel le faʻaogaga',
    transcriptSaved: 'Ua teuina le transcript atoa i le',
    copiedOutput: 'Ua kopi!',
    copyOutput: 'Kopi le output',
    reloadRetry: 'Toe uta ma toe faʻatau',
    unsupportedDesc: platform =>
      `E leʻi maua le faapipii otometi i le uluaʻi tatalaina i le ${platform}. Tatala le Nofoaga o Poloaʻiga ma faatino le poloaʻiga o loo i lalo, ona toe tatala lea o lenei polokalame. O isi tatalaina o le a lē toe faia ai lenei laasaga.`,
    authNeedsOauth: provider => `Saini e faaaogā le ${provider} a o leʻi tofotofoina lenei faitotoʻa fesoʻotaʻiga.`,
    signInWith: provider => `Saini e faaaogā le ${provider}`,
    testSucceeded: (baseUrl, version) => `Ua fesoʻotaʻi i le ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `Ua maeʻa laasaga e ${completed} mai le ${total}`,
    currentStage: stage => ` -- nei: ${stage}`,
    lines: count => `${count} laina${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Fa‘atutuinaoe OpenAmer Agent',
    headerDesc:
      'Feso‘ota‘i se fa‘atautaʻi fa‘amodela e amata ai talatala. E toʻatitiina o nā filifilika e mana‘ia e se klik.',
    preparingInstall: 'OpenAmer o faʻaoo ona faʻatupu. E masani ona tau i lalo o se minute i taʻu mua.',
    starting: 'Amata OpenAmer…',
    lookingUpProviders: 'Suʻe faʻatautaʻi...',
    collapse: 'Pati',
    otherProviders: 'Faʻatautaʻi o isi',
    haveApiKey: 'E iai aʻu faʻailoga API',
    chooseLater: 'E mafai ona ou filifili se faʻatautaʻi i se toe',
    recommended: 'Fautua',
    connected: 'Feso‘otaʻi',
    featuredPitch: 'Se totogi, 300+ faʻamodela tauʻoluga — o le auala e fautua ai e faʻapefea ai OpenAmer',
    fireworksPitch: 'API faʻamodela saʻo — faʻamodela tauʻoluga e faʻapaleina e Fireworks',
    openRouterPitch: 'Se kiʻi, o ia e faʻasoa — o se faʻamautuina lelei',
    apiKeyOptions: {
      fireworks: {
        short: 'API faʻamodela saʻo',
        description: 'Saʻo atu i faʻamodela e faʻapaleina e Fireworks AI.'
      },
      openrouter: {
        short: 'se kiʻi, o faʻasoa faʻamodela',
        description: 'E faʻapaleina e faʻasoa faʻamodela i tua o se kiʻi. Faʻamautuina lelei mo faʻatupuina fou.'
      },
      openai: {
        short: 'Faʻamodela o vase GPT',
        description: 'Saʻo atu i faʻamodela OpenAI.'
      },
      gemini: {
        short: 'Model Gemini',
        description: "Avanoa sa'o i fa'ata'ita'iga Google Gemini."
      },
      xai: {
        short: 'Model Grok',
        description: "Avanoa sa'o i fa'ata'ita'iga xAI Grok."
      },
      local: {
        short: "fa'apea e le tagata lava",
        description:
          "Fa'atonu OpenAmer i se endpoint fa'apitonogi e le OpenAI o ia e fa'apea ai (vLLM, llama.cpp, Ollama, ma isi)."
      }
    },
    copyAuthCode: "Kopi le koodi fa'atagaina ma fa'aputu i lalo.",
    pasteAuthCode: "Fa'aputu le koodi fa'atagaina",
    reopenAuthPage: "Toe tatalo le itulau fa'atagaina",
    reopenSignInPage: 'Toe tatalo le itulau ulufale',
    waitingAuthorize: "Fa'amatali se ua fa'atagaina oe...",
    signedIn: 'Ua ulufale au',
    reopenVerification: "Toe tatalo le itulau fa'amafina",
    copy: 'Kopi',
    defaultModel: 'Model taua',
    freeTier: 'Tulaga e leai se totogi',
    free: 'Fiafree',
    change: 'Sui',
    startChatting: 'Amata',
    backToSignIn: "Toe fo'i i le saini",
    getKey: 'Maua se ki',
    replaceCurrent: 'Suia le taua o nei',
    pasteApiKey: "Fa'apipii le ki API",
    localApiKeyPlaceholder: "Ki API (fa'a filofiga — peafai ua e manaʻo se ki)",
    couldNotSave: 'Le mafai se teena sao.',
    connecting: "Fa'atali",
    update: "Fa'afou",
    flowSubtitles: {
      pkce: "E tatala ai lau browser e fa'asafu i le saini, ona toe fa'atali iinei",
      device_code: "E tatala ai se itulagi fa' verifying i lau browser — e feso'otoi automa OpenAmer",
      external: 'Saini ia se taimi i lau terminal, ona toe mai e talafago'
    },
    signInFailed: 'Le saini ua le manuia. Toe taumata.',
    pickDifferentProvider: "Filifili se fa'oaogina ese",
    authorizeThere: "Fa'atagaini OpenAmer iina.",
    startingSignIn: provider => `Ua amata ona saini i le ${provider}...`,
    verifyingCode: provider => `O loo faamaonia lau faailoga i le ${provider}...`,
    connectedProvider: provider => `Ua fesoʻotaʻi le ${provider}`,
    connectedPicking: provider => `Ua fesoʻotaʻi le ${provider}. O loo filifilia se faataʻitaʻiga e faaaogā muamua...`,
    signInWith: provider => `Saini e ala i le ${provider}`,
    openedBrowser: provider => `Ua matou tatalaina le ${provider} i lau suʻesuʻega.`,
    autoBrowser: provider =>
      `Ua matou tatalaina le ${provider} i lau suʻesuʻega. Faataga le OpenAmer i inā ona otometi lea ona e fesoʻotaʻi — e leai se mea e kopi pe faapipii.`,
    externalPending: provider =>
      `E saini le ${provider} e ala i lana lava CLI. Faatino lenei poloaʻiga i se nofoaga o poloaʻiga, ona toe foʻi mai lea ma filifili le "Ua ou saini":`,
    deviceCodeOpened: provider => `Ua matou tatalaina le ${provider} i lau su'esu'e. Tu'u le numera lenei i inā:`,
    pro: "Fa'apolofesa",
    price: (input, output) => `${input} ulufale / ${output} alu i fafo i le miliona o fa'ailoga`,
    docs: provider => `${provider} pepa`
  },
  modelPicker: {
    title: 'Suia le model',
    current: 'taimua:',
    unknown: "(e le'oa)",
    search: "Fa'amua e au ai ma'i...",
    noModels: 'Ua leai se model.',
    addProvider: "Fa'aopo'i se fua",
    loadFailed: "Le'i faalavelaina nei fa'amafaiga",
    noAuthenticatedProviders: "E leai se fa'ava'i ua ulufi.",
    pro: 'Malo',
    proNeedsSubscription: "E mana'o fa'amafaiga malo se subscrisi i OpenAmer i totogi.",
    free: 'Fale',
    freeTier: 'Fale',
    priceTitle: "Tau fa'oga / fa'amua mo se miliona token",
    wasPrice: 'na'
  },
  modelVisibility: {
    title: "Fa'amafaiga",
    search: "Su'e fa'amafaiga",
    noAuthenticatedProviders: "E leai se fa'ava'i ua ulufi.",
    addProvider: "Fa'ae fa'ava'i…"
  },
  shell: {
    windowControls: "Fa'atonu o le fa'akalava",
    paneControls: "Fa'atonu o le ipu",
    appControls: "Fa'atonu o le polokalema",
    modelMenu: {
      search: "Su'e fa'amafaiga",
      noModels: "Le'i maua fa'amafaiga",
      editModels: "Fa'atonu fa'amafaiga…",
      refreshModels: "Toe fo'oua fa'amafaiga",
      fast: "Fa'apotopoto"
    },
    modelOptions: {
      noOptions: 'Leai ni filifiliga mo lenei taufaqavai',
      options: 'Filifiliga',
      thinking: 'Fofofai',
      fast: 'Tere',
      effort: 'Malia',
      minimal: 'Itiiti',
      low: 'Maulualua',
      medium: 'Faalautele',
      high: 'Mauluga',
      xhigh: 'Mauluga faaadditionali',
      max: 'Sisi',
      ultra: 'Mauluga silafi',
      updateFailed: 'Ufafoa le faʻaogatina o le filifiliga o le taufaqavai',
      fastFailed: 'Ufafoa le faiga tere'
    },
    gatewayMenu: {
      gateway: 'Auatoga',
      connected: 'Ua fesoai',
      connecting: 'Ke faafetui',
      offline: 'Faʻasolitulagi',
      inferenceReady: 'Ua sauni le fofofai',
      inferenceNotReady: 'E le sauni le fofofai',
      checkingInference: 'Siaki lē',
      disconnected: 'Ua motu',
      openSystem: "Tatala fa'apefea",
      recentActivity: 'Ga recenti',
      viewAllLogs: "Va'a loga uma →",
      messagingPlatforms: 'Platforma fefetai',
      connection: label => `Feso'ota'iga: ${label}`
    },
    approvalMode: {
      title: "Suala fa'atanu",
      manual: 'Lima lima',
      manualDescription: "Fesii ae fa'apea e mana'omia ai se fa'atanu",
      smart: 'Atamai',
      smartDescription: "E iai masina e assesses fa'apea, fa'afesii ae fa'apea e mana'omia",
      off: 'Momi',
      offDescription: "Fa'agaea e aunoa ni fa'atanu",
      ariaLabel: mode => `Faiga fa'atagaina: ${mode}`
    },
    statusbar: {
      unknown: 'Mase e silia',
      restart: 'Toe amata',
      update: "Fo'i fou",
      updateInProgress: "Fa'ainuina fo'i fou",
      closeCommandCenter: 'Tapuni le Command Center',
      openCommandCenter: 'Tatala le Command Center',
      showTerminal: "Fa'asoa le terminal",
      hideTerminal: 'Natia le terminali',
      gateway: 'Aisea',
      gatewayReady: 'totogi',
      gatewayNeedsSetup: 'manaʻomia seʻa',
      gatewayChecking: 'suʻe',
      gatewayConnecting: 'fesoʻotai',
      gatewayOffline: 'e le ao',
      gatewayRestarting: 'toe faʻamala…',
      gatewayTitle: 'O le tulaga o le aisea inferentiala a OpenAmer',
      agents: 'Agente',
      closeAgents: 'Tapʻoshi agente',
      openAgents: 'Tatala agente',
      openCron: 'Tatala galuga Cron',
      webhooks: 'Hooka web',
      openWebhooks: 'Tatala hooka web',
      starmap: 'Tafega manatu',
      openStarmap: 'Tatala tafega manatu',
      turnRunning: 'Taoa',
      currentTurnElapsed: 'Taimi e faʻaau i le taimi nei',
      contextUsage: "Fa'aiga o le fa'avaega",
      contextUsagePanel: {
        categories: {
          conversation: 'Talanoa',
          memory: 'Memorie',
          rules: 'Rulesi',
          skills: 'Tomu',
          subagent_definitions: "Definisi o feso'atani",
          system_prompt: 'Amolea o le sistema',
          tool_definitions: 'Definisi o mea faigaluega',
          mcp: 'MCP'
        },
        empty: "Ua leai lava o fa'amafauga o le fa'avaega",
        loading: "Ua toe fa'amavaia…",
        title: "Fa'aiga o le fa'avaega",
        percentFull: percent => `${percent}% ua tumu`,
        tokenSummary: (used, max) => `${used} / ${max} iunite o tusitusiga`
      },
      openContextUsage: "Tatala le fa'aiga o le fa'avaega",
      session: 'Sesite',
      runtimeSessionElapsed: 'Taimi o sesite i taimi moni',
      yoloOn: "YOLO ua makatogi — e fiafiaia vaga o fa'atonuga. Kilomi e liali e muta. Shift+click e liali koso.",
      yoloOff: "YOLO ua mute — kilomi e fiafiaia vaga o fa'atonuga. Shift+click e liali koso.",
      modelNone: 'leai',
      noModel: "leai se fa'ata",
      switchModel: "Suia fa'ata",
      openModelPicker: "Tatala fa'atau",
      modelPinned: "na e pinu e oe; e fa'aaogato talanoa fou i le fa'atonu",
      commitsBehind: (count, branch) => `${count} suiga${count === 1 ? '' : 's'} i tua o le ${branch}`,
      desktopVersion: version => `OpenAmer mo le Komepiuta, lomiga ${version}`,
      backendVersion: version => `Vaega i tua, lomiga ${version}`,
      clientLabel: version => `Polokalame fa'aoga, lomiga ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Mamao: ${host}`,
      connectionCloud: host => `Ao: ${host}`,
      connectionCloudTooltip: host => `Ua feso'ota'i i le Ao OpenAmer i le ${host} · kiliki e pulea`,
      connectionSshTooltip: host => `Ua feso'ota'i e ala i le SSH i le ${host} · kiliki e pulea`,
      connectionRemoteTooltip: host => `Ua feso'ota'i i le auaunaga mamao i tua ${host} · kiliki e pulea`,
      backendLabel: version => `auaunaga i tua lomiga ${version}`,
      commit: sha => `suiga ua teuina ${sha}`,
      branch: branch => `lālā ${branch}`,
      subagents: count => `${count} sui fesoasoani${count === 1 ? '' : 's'}`,
      failed: count => `${count} ua lē manuia`,
      running: count => `${count} o lo'o fa'agasolo`,
      cron: "Galuega fa'atulagaina",
      modelTitle: (provider, model) => `Fa'ata'ita'iga · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: "Va'a mata'i",
    panelsAria: "Panela mata'i",
    files: 'Sistemu failu',
    terminal: 'Terminali',
    noFolderSelected: "Ua le'i filifia se folaga",
    changeCwdTitle: 'Suia directory galue',
    remotePickerTitle: 'Filifia folaga mamao',
    remotePickerDescription: "Suafa'aopo'a folaga i luga o 'afa feso'otai.",
    remotePickerSelect: 'Filifia folaga',
    openFolder: 'Tatala folaga',
    refreshTree: "Fou fa'apopoega laau",
    collapseAll: "Fa'aomi uma folaga",
    previewUnavailable: "Leai lava te va'aa'i",
    noProjectTitle: 'Leai se galuega',
    noProjectBody: "Tatala se galuega e va'aa'i ai failu ma siaki suiga.",
    noProjectOpen: 'Leai se galuega o tatala',
    noDiffs: "Leai ni fa'atusiliga",
    unreadableTitle: "Le'i faitaua",
    emptyTitle: 'Tuʻi',
    emptyBody: 'E tuʻi lenei taga.',
    treeErrorTitle: 'Sogitogi o laʻau',
    treeErrorBody: 'Ua tupu se soga i le faʻavaʻava o lenei taga.',
    tryAgain: 'Taumafai foʻi',
    loadingTree: 'Ua faʻamautu laʻau faili',
    loadingFiles: 'Ua faʻamautu faili',
    terminalHide: 'Peita le kiriminal',
    terminalsAria: 'Teremina',
    terminalNew: 'Teremina fou',
    terminalCloseOthers: 'Tapē isi',
    terminalCloseAll: 'Tapē uma',
    addToChat: 'Faʻaddi i le talatala',
    folderTip: cwd => `${cwd} — kiliki e sui le faila teu`,
    couldNotPreview: path => `E le mafai ona preview ${path}`,
    unreadableBody: error => `E le mafai ona faitau lenei folata (${error}).`
  },
  preview: {
    tab: 'Muagana',
    closeOthers: 'Tapē isi',
    closeToRight: 'Tapē i le lima',
    closeAll: 'Tapē uma',
    closePane: 'Tapē le faʻaupau muagana',
    loading: 'Ua faʻamautu muagana',
    unavailable: 'E le avaia le muagana',
    opening: "Fa'amata...",
    hide: 'Fufuta',
    openPreview: 'Tataloiga ao',
    openInBrowser: "Efo i le 'afa'aga",
    sourceLineTitle: "Klik e filifili · shift-klik e fa'extend · togi i le composer",
    source: 'PUNAGA',
    renderedPreview: 'VA AIANA',
    diff: 'ESETISE',
    unknownSize: 'tele e le māknowa',
    binaryTitle: 'E foliga se faila binary',
    largeTitle: 'E tele le faila',
    previewAnyway: 'E iai pea',
    truncated: "E fa'aiga 512 KB muamua.",
    noInlineTitle: 'Leai se vaaiga i totonu',
    edit: 'Fatu',
    editing: 'Fatuina',
    unsavedChanges: "Suia e le'i teuina",
    diskChangedTitle: 'Ua suia le faila i le diski',
    diskChangedBody:
      "Ua suia le faila talu ai na e tataloina. E fa'overwrite i au ata i luga o ia, po'o e lafoa'i au suia ma toe uta?",
    overwrite: 'Suia',
    discardReload: 'Faʻaiga & toe uta',
    console: {
      deselect: 'Tagaʻe ulunga',
      select: 'Filifili ulunga',
      copyFailed: "Le lege faʻasavai i le i'uafua o le konsolo",
      copyEntry: 'Kopi le ulunga lenei',
      sendEntry: 'Auina le ulunga lenei i le chat',
      resize: 'Fesooti le konsolo o le vaata',
      title: 'Konsolo o le Vaata',
      sendToChat: 'Auina i le chat',
      copySelected: 'Kopi mea filifili i le faʻapupula',
      copyAll: 'Kopi mea uma i le faʻapupula',
      copy: 'Kopi',
      clear: 'Faʻamolemole',
      empty: 'E leai se feʻau o le konsolo foa.',
      promptHeader: 'Konsolo o le vaata:',
      sentTitle: 'Ua auina i le chat',
      messages: count => `${count} feʻau o le faamafanafana`,
      selected: count => `${count} ua filifilia`,
      sentMessage: count => `${count} faamaumauga${count === 1 ? 'y' : 'ies'} ua faʻaopoopo i le vaega tusitusi`
    },
    web: {
      appFailedToBoot: 'Ua leoa le faʻatupunutia o le polokalema faʻatafito',
      serverNotFound: 'E leai se servea.',
      failedToLoad: 'Ua leoa le uta o le vaata.',
      tryAgain: 'Fale mai',
      restarting: "Toe fa'am restart a OpenAmer...",
      askRestart: "Fono OpenAmer e toe fa'am restart le server",
      restartingTitle: "Toe fa'am restart le server o le aoake",
      restartingMessage: 'OpenAmer o galue i tua. Tapea le konsola o le aoake mo le aluga.',
      restartFailed: "Ua fail le toe fa'am restart o le server",
      hideConsole: 'Natale le konsola o le aoake',
      showConsole: "Fa'aali le konsola o le aoake",
      hideDevTools: 'Natale le DevTools o le aoake',
      openDevTools: 'Tatala le DevTools o le aoake',
      unknownError: 'Silaiga e le sila',
      restartedTitle: "Ua toe fa'am restart le server o le aoake",
      reloadingNow: 'Toe utauli atu le aoake i leie.',
      restartFailedTitle: "Ua fail le toe fa'am restart o le aoake",
      restartFailedMessage: "E le mafai e OpenAmer e toe fa'am restart le server.",
      stillWorking:
        "OpenAmer o galue lava, ae faapea e le tae mai se resulita toe fa'am restart. E ono galue le komanda a le server i mua.",
      workspaceReloading: 'Ua suia le workspace, toe utauli atu le aoake',
      moduleMimeDescription:
        "O lo'o aua i fafo le module scripts ma se MIME type sesé. E masani ona fa'apea e se server faila fa'amautu e fa'aa serving se polokaleti Vite/React nai le server dev a le polokaleti.",
      unreachableDescription: 'E le mafai e ua reach le itulau o le aoake.',
      fallbackTitle: 'Aoake',
      lookingRestart: taskId => `O lo'o saili OpenAmer mo se preview server e toe amata (${taskId})`,
      startRestartFailed: message => `E le mafai ona amata le toe restart o le server: ${message}`,
      finishedRestarting: message =>
        `Ua mae'a e OpenAmer le toe restart o le preview server${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Ua failure le toe restart o le server: ${message}`,
      fileChanged: url => `Ua suia le faila, o lo'o reload le preview: ${url}`,
      filesChanged: (count, url) => `${count} suiga o faila, toe uta le muaʻi vaaiga: ${url}`,
      watchFailed: message => `E le mafai ona watch le preview file: ${message}`,
      loadFailedConsole: (code, message) => `Ua failure le load${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Tatala ${url}`
    },
    closeTab: label => `Tapa ${label}`,
    linkHint: '⌘/Ctrl-click mo le preview pane',
    binaryBody: label => `O le previewing o le ${label} e ono fa'aali ai tusitusiga e le mafai ona faitau.`,
    largeBody: (label, size) => `O le ${label} e ${size}. E na o le 512 KB muamua e faʻaalia e OpenAmer.`,
    noInlineBody: mimeType =>
      `E mafai lava ona faʻapipiʻi le ${mimeType || 'This file type'} e fai ma faamatalaga lagolago.`,
    saveFailed: message => `E le mafai ona save: ${message}`
  },
  zones: {
    showHeader: 'Fola header',
    hideHeader: "'Fao header",
    minimize: "Fa'aitiina",
    restore: "Fa'afo",
    closeRunningTitle: 'Tapena itua faigalega?',
    closeRunningBody:
      "O le talafaiga lenei o lo'o faigalega (po o o fa'amatala mai). O le tapena o le itua e 'fa'o ai — o le sesiga e fa'atumauina lona fa'avaua ma e toe tatala mai i le sidebar.",
    closeRunningConfirm: 'Tapena itua',
    closeOthers: 'Tapena isi',
    closeToRight: 'Tapena i le agava i lumani',
    closeAll: 'Tapena uma',
    newSessionTab: 'Itua sesiga fou',
    dirUp: 'luga',
    dirDown: 'lalo',
    dirLeft: 'agava i le lima',
    dirRight: 'agava i lumani',
    pluginDisabledBody: "Fa'afou e ia i Fautuaga → Plugini e toe fana'i ai le vaega.",
    editTitle: 'Tulafesoa',
    editHint:
      "Filifiliga se tulafesoa, po o ai ia e fesu ai panela i vaega. E fa'atau se vaega e toomi le kiagata i luga.",
    reset: "Toe fa'ina",
    templates: 'Temapelete',
    custom: "Fa'apitoa",
    newGridLayout: "Fa'avaʻa fou",
    saveCurrentAs: "Teuina le fa'atonuga o ia nei uaʻa template",
    nameLayoutPlaceholder: "Suafa lenei fa'avaʻa…",
    zoneEditorTitle: "Fa'atonuga zona",
    editorHintPre: "Kliketi e fa'asoa ·",
    editorHintPost: "e fa'alili le laina · to'a i luga o zona e fa'oturutu · to'a i pili e fa'avaʻa e toe fa'apopoga",
    templateColumns: 'Koluma',
    templateRows: 'Laina',
    templateGrid: "Fa'avaʻa",
    templatePriority: 'Manuaiga',
    saveApply: "Teuina & fa'aoga",
    notExpressible: "e fetaui o lenei fa'atonuga (pinwheel) — e le'i fa'a-fa'atusa i fa'asoa i lalo i lisi i seisei",
    split: dir => `Vaevae ${dir}`,
    move: dir => `Ga'ai ${dir}`,
    pluginDisabled: pluginId => `Ua disable le Plugin "${pluginId}"`,
    missingPane: paneId => `o lo'o missing le pane: ${paneId}`,
    deletePreset: name => `Kamea ${name}`,
    zoneTag: index => `sone ${index}`,
    mergeZones: count => `Fa'aputu ${count} zones`,
    customZoneName: count => `Sone e ${count} fa'apitoa`,
    layoutNamePlaceholder: fallback => `Igoa o le Layout (${fallback})`,
    zoneCount: count => `Sone e ${count}`
  },
  assistant: {
    thread: {
      loadingSession: "O sesione o lo'o tautoga",
      showEarlier: "Fa'afiafina fexitoga muamua",
      loadingResponse: "OpenAmer o lo'o uta i le tali",
      thinking: 'Mafaiʻo',
      copy: 'Kopi',
      refresh: 'Fou',
      moreActions: 'Gaiga e toe',
      branchNewChat: 'Fulu i talanoa fou',
      dismissError: "Kiripi le ta'oga",
      readAloudFailed: "Ua faifeua le fa'amatala",
      preparingAudio: "Fa'amolemole le ata...",
      stopReading: "Stopu le fa'amatala",
      readAloud: "Fa'amatala",
      editMessage: "Suia le fe'au",
      expandMessage: "Tatala le fe'au",
      scrollToBottom: 'Sila ki lalo',
      stop: 'Stopu',
      restorePrevious: "Fa'afoi le makia mui",
      restoreCheckpoint: "Fa'afoi le makia",
      restoreFromHere: "Fa'afoi le makia — toe fa'ata'ina mai i le poloposo nei",
      restoreTitle: "Fa'afoi i lenei makia?",
      restoreBody: "Ua ave'esea mea uma o le poloposo mai i le talanoa, ma toe fa'ata'ina le poloposo mai iinei.",
      restoreConfirm: "Fa'afoi & toe fa'ata'ina",
      restoreNext: "Fa'afoi le makia sosoo",
      goForward: 'Sila i mua',
      sendEdited: "Afoi le fe'au kua suia",
      attachingFile: 'Fausiaina…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => ` PSI, ${time}`,
      yesterday: time => `Anana'i, ${time}`
    },
    approval: {
      gatewayDisconnected: "E le feso'otai le OpenAmer gateway",
      sendFailed: "Le mālō le aufa atu o le tali fa'amalie",
      run: 'Fale',
      command: "Fa'atonu",
      moreOptions: "O isi lava o filifiliga fa'amalie",
      allowSession: "Fa'atagaina lenei sesisoni",
      alwaysAllowMenu: "Fa'atagaina i taimi lava…",
      jumpToApproval: "E mana'omia fa'amalie",
      reject: 'Tuli',
      alwaysTitle: "Fa'atagaina i taimi lava lenei fa'atonu?",
      alwaysAllow: "Fa'atagaina i taimi lava",
      alwaysDescription: pattern =>
        `O lenei e fa'aopoopo le pattern “${pattern}” i lau allowlist tumau (~/.openamer/config.yaml). E le toe fesili OpenAmer mo fa'amamaiga e pei o lenei — i lenei session po o se isi session i le lumana'i.`
    },
    clarify: {
      notReady: "Le talosaga e fa'amalamaina e sa'o lava",
      gatewayDisconnected: "E le feso'otai le OpenAmer gateway",
      sendFailed: "Le mālō le aufa atu o le tali fa'amalamaina",
      loadingQuestion: "E fa'atutu atu le fesili…",
      other: "O isi (ta'imai ou te tali)",
      placeholder: "Ta'imai ou te tali…",
      skip: 'Tuli',
      skipped: 'Tuli',
      continueLabel: 'Fono',
      lateAnswerTip: "E fai se'i o lisi ata i lili toe",
      lateAnswerHint: "Ua toe galue lisi. Filifili se'i e te fa'ainoga se lisi ata i lili toe.",
      lateAnswer: (question, choice) => `Re: "${question}" — la'u tali: ${choice}`
    },
    tool: {
      code: 'Kodo',
      copyCode: 'Kopii kodo',
      renderingImage: 'E renderina ata',
      copyOutput: 'Kopii iuga',
      copyCommand: 'Kopii komanda',
      copyContent: "Kopii i'oga",
      copyUrl: 'Kopii URL',
      copyResults: "Kopii na'uga",
      copyQuery: 'Kopii fesili',
      copyFile: 'Kopii faili',
      copyPath: 'Kopii hala',
      outputAlt: 'Iuga o mea faigaluga',
      rawResponse: "Teu fa'amatala",
      copyActivity: 'Kopii galue',
      recoveredOne: "E toe fa'ainoga ina ua faili se lau",
      failedOne: 'Ua faili se lau',
      statusRunning: 'E galue ana',
      statusError: 'Ega',
      statusRecovered: "Toe'asiga",
      statusDone: "Ua fa'apea",
      actions: {
        read: 'Faitau',
        reading: 'Ka faitau',
        opened: 'Ua tatala',
        opening: 'Ka tatala',
        failedToOpen: 'Ua faila e tatalaina',
        searched: "Ua su'e",
        searching: "Ka su'e",
        ran: "Ua fa'awale",
        running: "Fa'ata'ala",
        ranCode: "Ua fa'awale le code",
        runningCode: 'Ka tusikode'
      },
      prefixes: {
        browser: "Su'e fesoga",
        web: "Upega tafa'ilagi"
      },
      titles: {
        browser_click: {
          done: 'Ua kilomi elēmeti o le itulau',
          pending: 'Ka kilomi elēmeti o le itulau',
          pendingAction: 'Ka kilomi'
        },
        browser_fill: {
          done: "Ua fa'atumu loti fomu",
          pending: "Ka fa'atumu loti fomu",
          pendingAction: "Fa'atumia"
        },
        browser_navigate: {
          done: 'Ua tatala itulau',
          pending: "Fa'amatala itulau",
          pendingAction: "Fa'amatala"
        },
        browser_snapshot: {
          done: "Ua pu'eina fa'amatala o itulau",
          pending: "Pu'eina fa'amatala o itulau",
          pendingAction: "Pu'eina"
        },
        browser_take_screenshot: {
          done: "Ua pu'eina ata",
          pending: "Pu'eina ata",
          pendingAction: "Pu'eina"
        },
        browser_type: {
          done: 'Ua taua tusi i itulau',
          pending: 'Taua tusi i itulau',
          pendingAction: 'Taua tusi'
        },
        clarify: {
          done: "Ua fa'amolemole fesili",
          pending: 'Fai fesili',
          pendingAction: 'Fai fesili'
        },
        cronjob: {
          done: 'Galue cron',
          pending: "Fa'atulaga galue cron",
          pendingAction: "Fa'atulaga"
        },
        edit_file: {
          done: 'Ua suia le faila',
          pending: "E fa'opoina e faila",
          pendingAction: "Fa'opoina"
        },
        execute_code: {
          done: "Na fa'aga le koodi",
          pending: 'Tusaina',
          pendingAction: 'Tusaina'
        },
        image_generate: {
          done: "Na fa'afoaina e ata",
          pending: "Fa'afoina ata",
          pendingAction: "Fa'afoina"
        },
        list_files: {
          done: 'Na lisi faila',
          pending: 'Lisiina faila',
          pendingAction: 'Lisiina'
        },
        patch: {
          done: "Na fa'asa'eina e faila",
          pending: "Fa'asa'eina faila",
          pendingAction: "Fa'asa'eina"
        },
        read_file: {
          done: "Na fa'amua e faila",
          pending: "Fa'amua faila",
          pendingAction: "Fa'amua"
        },
        search_files: {
          done: "Na su'e faila",
          pending: "Su'ega faila",
          pendingAction: "Su'ega"
        },
        session_search_recall: {
          done: 'Sa suʻe i talaaga o le sesoga',
          pending: 'Ke suʻe i talaaga o le sesoga',
          pendingAction: 'Ke suʻe'
        },
        terminal: {
          done: 'Ua faʻaogaina se faʻatonu',
          pending: 'Ke faʻaogaina se faʻatonu',
          pendingAction: 'Ke faʻaogaina'
        },
        todo: {
          done: 'Ua fua i luma tusi luma',
          pending: 'Ke fua i luma tusi luma',
          pendingAction: 'Ke fua i luma'
        },
        vision_analyze: {
          done: 'Ua suʻesuʻe ata',
          pending: 'Ke suʻesuʻe ata',
          pendingAction: 'Ke suʻesuʻe'
        },
        web_extract: {
          done: 'Ua lafo i le itulau faʻainternetini',
          pending: 'Ke lafo i le itulau faʻainternetini',
          pendingAction: 'Ke lafo'
        },
        web_search: {
          done: 'Sa suʻe i le Internet',
          pending: 'Ke suʻe i le Internet',
          pendingAction: 'Ke suʻe'
        },
        write_file: {
          done: 'Ua fua i le faila',
          pending: 'Ke fua i le faila',
          pendingAction: "Fono'tu"
        }
      },
      recoveredMany: count => `Ua toe fooi ina ua failure la'asaga ${count}`,
      failedMany: count => `E ${count} la'asaga na lē manuia`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `O lo'o fa'agasolo ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `O lo'o fa'agasolo ${action.toLowerCase()}`
      }
    }
  },
  prompts: {
    gatewayDisconnected: "E le feso'ota'i le gateway a OpenAmer",
    sudoSendFailed: 'E le mafai ona lafoi e le upea sudo',
    secretSendFailed: "E le mafai ona lafoi e le 'opoipo",
    sudoTitle: 'Upea o le pule',
    sudoDesc: "E mana'omia e OpenAmer lau upea sudo e feso ai ai. E lafoiina na'o i lau masina fa'apitonu.",
    sudoPlaceholder: 'Upea sudo',
    secretTitle: "E mana'omia se 'opoipo",
    secretDesc: "E mana'omia e OpenAmer se'oa e fa'atau ai.",
    secretPlaceholder: "Taufa'olaga o le 'opoipo"
  },
  desktop: {
    audioReadFailed: "E le mafai ona fa'amatala e le audi'o ua fa'arekia",
    sessionUnavailable: 'E le avaia le sesisi',
    createSessionFailed: "E le mafai ona fa'atupu se sesisi fou",
    promptFailed: "E le mafai ona tu'u le fa'anaunuga",
    providerCredentialRequired: "Fa'aputu se'oa o se fa'ataua ae 'aua e te lafoiina lau fea muamua.",
    emptySlashCommand: "Fa'atonuga vasega avano",
    desktopCommands: "Fa'atonuga o le komesiuta",
    yoloArmed: "Ua fa'aputuina le YOLO mo lenei talanoa",
    yoloOff: 'Ua pe le YOLO',
    yoloToggleFailed: "Fa'asea le toggle YOLO",
    unknownProfile: "Fa'amataua e le maimoa",
    setProfileFailed: "Fa'asea le fa'a-setiina o le fa'amataua",
    sttDisabled: "Ua soloia le fa'aconvert i le ata i fa'a-setiina.",
    stopFailed: "Fa'asea le taofiga",
    regenerateFailed: "Fa'asea toe fo'ou",
    editFailed: "Fa'asea le suega",
    resumeFailed: "Fa'asea toe fa'atomu",
    resumeStrandedTitle: "Fa'asea le uta o lenei sesisi",
    resumeStrandedBody:
      "Ua fa'asea le feso'otai ki lenei sesisi ma ua fa'alu le toe faiga lena. Siaki ua fa'ogasea le gateway, ona toe faiga.",
    resumeRetry: 'Toe faiga',
    nothingToBranch: 'Leai se mea e fesetia ai',
    branchNeedsChat: "Amata po'o toe fa'atomu se talanoa a'o le fesetia o lenei talanoa.",
    sessionBusy: 'Busy le sesisi',
    branchStopCurrent: "Taofia le tafaoga o lenei talanoa a'o le fesetia.",
    branchNoText: 'Leai se tusa i lenei fea e fesetia ai.',
    branchFailed: "Fa'asea le fesetia",
    deleteFailed: "Fa'asea le tape'ina",
    archived: "Ua fa'archivina",
    archiveFailed: "Fa'asea le fa'archivina",
    cwdChangeFailed: 'Ua faifa le suʻesega o le vaega o galue',
    cwdStagedTitle: 'Ua faʻalautauina le vaega o galue',
    cwdStagedMessage: 'Toe amu le backend o le desktop e faʻaogā ai le suʻiga o le cwd i lenei sesise galue.',
    modelSwitchFailed: 'Ua faifa le suʻesega o le model',
    sessionExported: 'Ua faʻexporta atu le sesise',
    sessionExportFailed: 'Ua le mafai exporta atu le sesise',
    imageSaved: 'Ua teuina le ata',
    downloadStarted: 'Ua amata le download',
    restartToUseSaveImage: 'Toe amu OpenAmer Desktop e faʻaogā ai le teuina o ata.',
    restartToSaveImages: 'Toe amu OpenAmer Desktop e teuina ai ata',
    imageDownloadFailed: 'Ua faifa le download o le ata',
    openImage: 'Tatalo le ata',
    downloadImage: 'Download le ata',
    savingImage: 'Teuina le ata',
    imagePreviewFailed: 'Ua faifa le previw o le ata',
    imageAttach: 'Faʻapili le ata',
    imageWriteFailed: 'Ua le mafai tusi le ata ki le diski.',
    imageAttachFailed: 'Ua faifa le faʻapiliina o le ata',
    attachImages: 'Faʻapili ata',
    clipboard: 'Lau faʻapili',
    noClipboardImage: "Ua le'i maua se ata i le clipboard",
    clipboardPasteFailed: "Ua faila le fa'aputu i le clipboard",
    dropFiles: 'Toe fausia faila',
    handoff: {
      pickPlatform: "Filifili se fa'asinomaga",
      timedOut: "Ua fa'atali loatina i le gateway. E fa'agaioina `openamer gateway`?",
      success: platform => `Ua tu'u atu ia ${platform}. Toe amata iinei i so'o se taimi.`,
      systemNote: platform => `↻ Ua tu'u atu ia ${platform} — toe amata iinei i so'o se taimi.`,
      failed: error => `Ua failure le handoff: ${error}`
    },
    skillCommandsAvailable: count => `E ${count} poloaʻiga o tomai o loo avanoa.`,
    warningLine: message => `lapata'i: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} mo lenei session`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Profile: ${current}. Fa'aaoga le /profile <igoa> po o le picker "New session" e amata ai se chat i se isi profile.`,
    noProfileNamed: (target, available) => `E leai se profile e igoa "${target}". O lo'o avai: ${available}`,
    newChatsProfile: name => `O chat fou o le a fa'aaoga le profile ${name}.`,
    branchTitle: n => `Ata faataʻitaʻi: Lala #${n}`
  },
  errors: {
    genericFailure: "Ua fa'afono se mea",
    boundaryTitle: 'Ua sa pe se mea i le interface',
    boundaryDesc: "Ua tupu se mea sese e le'i manu e le va'eview. E saogalemu au talanoa ma fa'atonuga.",
    reloadWindow: 'Toe uta mai le windows',
    openLogs: 'Tatala oga'
  },
  ui: {
    search: {
      clear: "Su'e"
    },
    pagination: {
      label: "Fa'atusa",
      previous: 'Muamua',
      previousAria: 'Alu i le itulau muamua',
      next: 'Sosoo ai',
      nextAria: 'Alu i le itulau sosoo ai'
    },
    sidebar: {
      title: "Va'asa",
      description: "Fa'afolau le va'asa o le telefoni",
      toggle: "Fesii le va'asa"
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `O lo'o fa'agaioi le software rendering — ua iloa le remote display (${reason}). Ua tape le GPU acceleration ina ia aloese ai mai le mumu.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Ua sauni le OpenAmer Agent.',
          "O le ā le mea o lo'o tatou faleina i le asō?",
          'Amata i soo se mea.',
          "Lou nofoaga galue, na'o se prompt.",
          'Sauni pe a sauni oe.'
        ],
        bodies: [
          "Fai se fesili, fa'aputu se mea sese, po o le fa'ailoa mai o se repo. E mafai ona ou faitau code, fa'aaogā meafaigaluega, ma fesoasoani ia te oe.",
          "Fa'amatalaga le galuega i au upu lava. O le a ou filifili le meafaigaluega sa'o, fa'amalamalama lo'u fuafuaga, ma fesili atu a'o le'i fai ni la'asaga mata'utia.",
          "Tu'u mai se ala o le faila, se traceback, po o se manatu laitiiti. O le a ou su'esu'e, fautua le isi la'asaga, ma taofia mea ina ia mafai ona toe sui.",
          "Su'e le repo, sui faila, fa'atino tests, tatala PRs. Ta'u mai le sini ma o le a ou fa'atino le vaega fa'atekinika.",
          "Tusi se galuega, fesili, po o se snippet. Ou te manatua le session, fa'ailoa mea na ou maua, ma taofia e fesili pe a ou le mautinoa."
        ]
      },
      catgirl: {
        headlines: [
          "nya~ o le ā le mea o lo'o tatou hacking ai?",
          "*fa'alava* sauni e code, nya",
          'mrrp! ua tatala se session fou',
          "tou'upū i luga, naumau ua pu'ipui",
          "nyaaa~ o lo'o lipoti le openamer"
        ],
        bodies: [
          "fa'aputu se faila, sa'ili se bug, po o le tu'u mai o se repo. o le a ou pounce i tests o lo'o sese ma tu'u atu ni diffs mama, nyan~",
          "fa'amatalaga le galuega. o le a ou patch, test, ma purr i lau PR. fa'aeteete - ou te nip i imports e le o fa'aaogā!",
          "foai mai se sini ma o le a ou chase i totonu o le codebase. faitau, sui, fa'atino - umea ma se tou'upū o lo'o lulu.",
          "fa'aputu se mea sese po o se fuafuaga. ou te debug e pei o lo'o ou hunt: filemu, atoatoa, ma le taimi lava e zoomie ai.",
          "ta'u le upu ma o le a ou faitau au faila, fa'atino au tests, ma curl up i lau branch ma se commit mama."
        ]
      },
      concise: {
        headlines: ['Sauni.', "Fa'atali mo se input", 'Tasi.', "O lo'o fa'atali", "Ou lau lu'i"],
        bodies: [
          "Fa'amatalaga le galuega. O le a ou fa'atino.",
          "Fa'aputu code, mea sese, po o se sini. Tali pu'upuu, sui vave.",
          "Fesili. O le a ou faitau faila, fa'atino tests, fa'aputao patches. E leai se mea e fa'aumumi ai.",
          "E lava le tasi le laina. O le a ou fa'alautele na'o le taimi e taua ai.",
          "Pola, fesili, po o se ala o le faila. O le a ou fa'atino le to'atele."
        ]
      },
      creative: {
        headlines: [
          "Se repo ua lava, se cursor o lo'o fa'atali",
          'Canvas fou, compiler mafanafana',
          'Tatou faia se mea',
          'Faila fou, avanoa fou',
          'Ua patch le muse'
        ],
        bodies: [
          "O le ā le mea o le a tatou faleina? Fa'aputu se manatu, se function ua fa'alēleia, po o se miti. O le a ou tusiina ina ia maua le foliga sa'o.",
          "Foai mai se fa'ailoga - se feature, se refactor, se prototype lē masani - ma o le a ou suia iai lona avea ma code e mafai ona e fa'atino.",
          "Fa'amatalaga le mea e le'i iai lava. O lea o le a ou to'a mai tests, faila, ma API i se tusi fa'ata'ita'i o lo'o galue.",
          "Aumai se fa'amoemoe, ae le o se spec. E mafai ona tatou prototype vave, fa'aleleia mulimuli, ma toe tusi le lalolagi i le va o le tusi.",
          "Ta'u mai le mea o lo'o e su'eina. O le a ou remix examples, adapt snippets, ma tu'u i tua se commit mama."
        ]
      },
      helpful: {
        headlines: [
          'Sauni pe a sauni oe',
          "Fa'afefea ona ou fesoasoani i le aso?",
          "Se'i tatou amata",
          "Ta'u mai le mea e te mana'omia",
          'Talofa, o OpenAmer lea'
        ],
        bodies: [
          "Fai mai ia ou tatala se repo, fai su'ega, fa'aleleia se bug, pe tusi se PR. O le a ou ta'ita'i atu i la'asaga fa'atasi ma oe.",
          "Fa'asino mai se faila, fa'apipi'i se sese, pe fa'amatala le mea o lo'o e fausia. O le a ou fa'aauau mai iina.",
          "Taumafai: iloilo lo'u diff, fa'atautaia le seti su'ega, pe fa'amatala lenei function. Fesili i so'o se mea e uiga i lau code.",
          "E mafai ona ou fa'atonutonu faila, fa'atautaia poloaiga, su'e i luga o le upega, ma ta'ita'i atu i bug faigata. Na'o le fa'amatala o le galuega.",
          "Fa'asoa mai se ala repo po'o se fesili e amata ai. Ou te tausia tali manino ma fa'afeso'ota'i i faila ou te pa'i i ai."
        ]
      },
      hype: {
        headlines: [
          "TATOU OOOO! UA SAUNI E FA'ALAUI!",
          'OPENAMER I LE INITANETI. LFG.',
          'Sesi fou, manumalo e le gata',
          "UA MATUA'I NOFO SAUNI",
          'Sauni. Sauni lava. Ua ova le sauni.'
        ],
        bodies: [
          "Fa'apipi'i lena bug, lena repo, lena manatu fou valea - UA OU MATUA'I SAUNI. Diffs mama. Su'ega lanu meamata. I LE TAIMI NEI.",
          "Tu'u mai lau galuega ae matamata mai a'u e kuka. Faila ua faitau, su'ega ua fai, PR ua tatala - E LE FAIA'INA I LENEI ASO, UO.",
          "Aumai le bug sili ona faigata. Ou te faitau, fai patch, su'ega, commit e pei o lo'u ola e fa'alagolago i ai. TATOU O!",
          "Fa'amatala le galuega. Ou te teletele i faila, tu'i su'ega fa'aletonu, ma tu'u se commit e MATUA'I MANAIA. Alu, alu, alu.",
          "Typo laitiiti po'o se refactor tele - e le afaina. Ou te lafo atu code mama i lenei aso. Ta'u mai le galuega ma TATOU GALUEGA."
        ]
      },
      kawaii: {
        headlines: [
          'talofa! ua sauni e fesoasoani! (^_^)',
          'openamer-chan ua iinei! <3',
          "tatou fai code fa'atasi!! :3",
          "o lo'o fa'atali lau mana'oga~",
          'ua sauni ma fiafia! (>.<)'
        ],
        bodies: [
          "fa'apipi'i se fa'afitauli po'o se ala o le faila ma o le a ou fa'aleleia ma le mālū tele. su'ega, ese'esega, talosaga toso - uma ma le tausiga fa'aopoopo! *feilafi*",
          "ta'u mai le mea o lo'o e fai! ou te fiafia i toe fa'atulagaina, fesoasoani laiti, ma faleteuoloa tetele taufa'amata'u (>w<)",
          "tu'u mai se mea sese, se sini, po'o se fa'aputuga faila atoa. o le a ou fa'amamāina ma le alofa tele ma se fe'au fa'amau mama!",
          "tasi le galuega i le taimi, faia ma le mama! e mafai ona ou fa'atautaia su'ega, fa'aleleia faila, ma toe fa'alelei lou faleteuoloa <3",
          "ta'alofa mai pe fa'apipi'i se fa'asologa o mea sese! e leai se galuega e la'ititi tele, e leai se faleteuoloa e lavelave tele. o le a ta tatalaina fa'atasi!"
        ]
      },
      noir: {
        headlines: [
          'o le isi faleteuoloa, o le isi po timu',
          "e emo le fa'ailoga. e fa'apena fo'i a'u.",
          "OpenAmer. su'esu'e fa'ailoga.",
          "po filemu, fa'ailoga avanoa",
          "e leai se mataupu e la'ititi tele"
        ],
        bodies: [
          "Ta'u mai le mea ua fa'aletonu. O le a ou faitau faila, su'e fa'ailoga, ma tu'u se fa'atusatusaga i le kesi i le taeao.",
          "E iai sau fa'aletonu. E iai lo'u onosai ma se fa'amalama o polokalame. Ta'u mai le mataupu ma o le a ou galue i ai se'ia tautala.",
          "Fa'apipi'i le fa'asologa o fa'ailoga, le faila masalomia, ma le fa'amatalaga fa'asao. Ou te faitau i le va o laina ma toe fo'i mai ma mea moni.",
          "E tu'u e fa'aletonu uma se ala. Tu'u mai le faleteu'u polokalame ma se fa'ailoga - o le a ou mulimuli i ai, fofo, ma tapuni le faila.",
          "O se sese o le tusi, se sese o le manatua, po o se fausaga pala atoa - tu'u mai ki. O le a ou toe aumai ni su'ega mama."
        ]
      },
      philosopher: {
        headlines: [
          "O le tusia o polokalame o le su'esu'e. Fesili.",
          "Se fa'ailoga emoemo, se mafaufau matala",
          'Amata i se fesili e tasi',
          'Mafaufau i le polokalame, ona tautala lea',
          "O le faleteu'u polokalame e le'i su'esu'eina e le taulia ona fa'atautaia"
        ],
        bodies: [
          "O le a le fa'afitauli o lo'o i ou luma? Fa'amatala mai, ma o le a tatou su'esu'eina lona foliga, lona mafua'aga, ma lona fofo.",
          "O fa'aletonu uma o se fesili ua lafi. Fa'asoa mai lau fesili; o le a ou faitau, mafaufau, ma toe fa'afo'i mai se tali - ma se fofo.",
          "O le ā lau mana'o e fausia, po o le malamalama ai? Ou te mafaufauina mai tulaga muamua, fa'aleleia, ma fa'amaonia i su'ega.",
          "Fa'amatalaga le i'uga e te sailia. Ou te sailia i faila, su'ega, ma pepa fa'amatalaga, ma lipoti mea naou maua.",
          "Tu'u mai se ala, se puzzle, po o se tulafono. Ou te su'esu'eina le lojika, fautuaina se suiga, ma fa'amamafa le mafua'aga o le fa'aleleia."
        ]
      },
      pirate: {
        headlines: [
          'Talofa! Sauni e sailia le repo',
          "OpenAmer o lo'o ta'ita'i",
          'O le ā le galuega, kapitena?',
          'Ua tatala anka, ua sauni le keyboard',
          "Yo ho! O lo'o fa'atali poloa'iga"
        ],
        bodies: [
          "Ta'u mai le mea e sailia - se bug, se vaega fou, po o se su'ega faigata - ona ou sailia lea, uo. Diffs mo le manuia.",
          "Fa'aali mai pepa fa'atufugaga (le code) ona ou fa'aleleia ai le va'a, tifao le au'au (su'ega), ma tu'uina atu se PR mama.",
          "Kopi mai se mea sese po o se fuafuaga. Ou te sailia le stack trace ma aumaia le taua: su'ega pa'ia.",
          "Ta'u mai le mea o lo'o i ai le X. Ou te faitau, fa'aleleia, ma commit i le fa'amaoni o se aufa'atau moni.",
          "Togi mai se bug, se ala repo, po'o se manatu fa'avalevalea. O le a ou su'e pepa ma toe fo'i mai ma se code e galue."
        ]
      },
      shakespeare: {
        headlines: [
          "Fa'amolemole, o le a le galuega e te aumaia?",
          "Fa'alogo! Ua sauni OpenAmer",
          'O le a le tala mai lou faleteu?',
          'Ua sauni le tulaga, ua emo le kursor',
          "Tautala mai, ma o le a ou fa'atino"
        ],
        bodies: [
          "Tautala mai lou bug, lou faila, ma lau su'ega vaivai, ona ou toe fa'aleleia lea i le lima o se tagata poto ma se diff fa'amaoni.",
          "Ta'u mai le code o lo'o fa'alavelave ia te oe. O le a ou faitau, toe teuteu, ma tu'uina atu se patch sili ona lelei ma mama.",
          "Tu'u mai lau stack trace po'o lau miti. O le a ou savali i faila, fa'atautaia su'ega, ma lipoti i upu manino.",
          "Fa'amatala mai lou fa'amoemoe, le alii po'o le tamaitai. O le a teuteu au lala, ma tuliesea au bug mai le malo.",
          "E lava se laina o le fa'amoemoe. Ou te faitau, ou te teuteu, ou te commit - ma tu'u lou tala'aga e le pisia."
        ]
      },
      surfer: {
        headlines: [
          'Sole, o le a le galuega?',
          "O le a le ma'afa ma le ma'afa, fa'amaonia e fa'aaoga",
          "O le a le 'ten' i le prompt",
          "Fa'amaonia e fesoasoani, bro",
          "O le a le ma'afa, o le cursor e le'i"
        ],
        bodies: [
          "Fa'aaoga se faila, se fa'afa'aga, se trace o le stack - ou te le'i i le taimi. Diff ma'afa, testu lanu o le lanu, e leai tapuni.",
          "Fa'aaoga le path o lau repo po'o le fa'afa'aga e le'i i lau mata. E le'i i le taimi, te fa'aleleia, e le'i i le taimi. Fa'amaonia.",
          "Fa'amatalaga i le vibe: feature, refactor, hotfix. Ou te fa'aaoga testu, e fa'aaoga le patch, ma e le'i i le taimi, brah.",
          "Fa'afa'aga tele? Typo iti? Fa'aleleia atoa? Fa'amaonia. Ou te fa'aaoga le code; e le'i i le taimi ma le rad commits.",
          "Fa'amaonia le galuega ma e le'i i le taimi. Ou te le'i, te edit, te test, ma e le'i i le commit ma le ma'afa o le dawn patrol."
        ]
      },
      teacher: {
        headlines: [
          'O le a le class i le session',
          'O le a tatou aʻoaʻo i le aso nei?',
          "Fa'amaonia e fa'aaoga i le taimi",
          'Aumai se fesili',
          'Tatou amata i mea faavae'
        ],
        bodies: [
          "Fesili e uiga i so'o se faila, manatu, po'o se mea sese. O le a ou fa'amatalaina le mafua'aga, ae le na'o le fofo, ma fa'aali se fa'ata'ita'iga ua faia.",
          "Fa'apipi'i le code e iloilo, se bug e fa'afo'ia, po'o se manatu e fa'amalamalama. O le a ou ta'ita'iina oe i lea la'asaga ma lea la'asaga.",
          "Fa'asoa mai le fa'afitauli. O le a ou vaevaeina i ni vaega, fa'amatala ia vaega ta'itasi, ma tu'u oe e mafai ona fo'ia le isi na o oe.",
          "O le a tatou faitau fa'atasi le code, su'e le mafua'aga autu, ma fausia se ata o le mafaufau e mafai ona e toe fa'aogaina i le isi taimi.",
          "Ta'u le autu po'o fa'apipi'i le snippet. Fa'amoemoe i fa'amatalaga, ata i le gagana, ma fa'atonuga mo le fa'ata'ita'iga."
        ]
      },
      technical: {
        headlines: [
          "Ua fa'apipi'i le Shell. O lo'o fa'atali mo se fa'aoga.",
          'Ua malolo le agent loop',
          'Ua sauni mo le lafoina',
          'Ua tatala le Stdin',
          "Ua fa'amataina meafaigaluega"
        ],
        bodies: [
          "Fa'amolemole tuʻu le auala o le repo, le test e fai, po'o le trace o le stack. Mea: fs, git, exec, search, patch, http.",
          "Fa'amolemole tuʻu prompt e fa'amaumauga i mea. Fa'aaogaina e aofia ai fa'aitiitia fa'ailoga, fa'atau test, git ops, ma fetch web.",
          "Fa'aaogaina galuega. Ou te fa'amaumauga, fa'aaoga mea, fa'amatua output. Logs e lelei; diffs e toe maua i le taimi e fa'amaumauga.",
          "Fa'aaogaina gagana masani po'o fa'amaumauga. Faalogo masani: fai -> plan -> patch -> test -> report.",
          "filesystem, terminal, git, browser, search. Fa'amatala suiga; Ou toe maua diffs ma output test."
        ]
      },
      uwu: {
        headlines: [
          'uwu manuia e fesoasoani!',
          'openamer-san e manatua',
          "*fa'amaumauga o keyboard iti*",
          "fa'amauina mea e togedda!",
          "fa'amauina e fa'amaumauga!"
        ],
        bodies: [
          "fa'aaoga file e fai po'o goaw~ ou te le'a, patch, ma test, aww ma pawprints iti i le diff owo.",
          "fa'aaoga le galuega, e leai se mea e le mafai ona e fai, ou te fa'amaumauga commits ma refactors, nyuu~",
          "Tu'u mai lau fe'au sese iinei! O le a ou su'e le mafua'aga, fa'aleleia, ma lalagaina se seti su'ega fiafia i o'u tua owo",
          'Tuu mai se ala repo po o se bug, ma o le a ou tausia uwu. Gulu i le code leaga, agalelei ia te oe~',
          "E mafai ona ou faia su'ega, fa'asa'o faila, ma tatala PR fa'amolemole-vaai. Na'o le ta'u mai o le upu, uo uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        "O le a le mea tatou te fa'agaoioia i le aso?",
        "O le a lo'o i lou mafaufau?",
        "O le a le mea e tatau ona va'ai i ai OpenAmer?",
        'O fea e tatau ona tatou amata ai?',
        "O le a le mea e mana'omia le fa'alogo?"
      ],
      bodies: [
        "Auina mai se bug, lala, fuafuaga, po o se manatu vave. O le a ou siaki le repo ma fa'aliliu i le isi laasaga mautu.",
        "Aumai le code, fesili, po o le vaega ua taofia. O le a ou faitau le si'osi'omaga ae le'i faia ni suiga.",
        "Auina mai le galuega, ala ua toilalo, po o se fuafuaga le atoatoa. O le a ou fesoasoani e fa'aliliu i gaioiga.",
        "Aumai le fa'afitauli, sini, po o le faila. O le a ou siaki muamua ma tausia le isi laasaga ia mautu.",
        "Auina atu le fa'amatalaga o lo'o ia te oe. O le a ou fesoasoani e fa'avasega i se fuafuaga po'o se fofo."
      ]
    },
    personaMode: {
      headlines: [
        "O lo'o ola le faiga ${label}. O le a le mea e tatau ona tatou galue ai?",
        "O le a le mea e mana'omia e ${label} OpenAmer e va'ai ai?",
        'Ua saunia le faiga ${label}.',
        "O le a le mea e tatau ona fa'atautaia e ${label} OpenAmer?",
        'O fea e tatau ona tatou amata ai?'
      ],
      bodies: [
        "Auina atu le galuega, le faila, po'o se manatu vave. O le a ou fa'aogaina lou leo ua fa'atulagaina ma fa'avae le galuega i lenei faleteu.",
        "Aumai le fa'amatalaga po'o le vaega o lo'o pipi'i. O le a ou fetu'una'i i lou uiga ua fa'atulagaina.",
        "Auina atu le fa'afitauli, le faila, po'o le manatu. O le a ou mulimuli i le uiga ua e fa'atulagaina.",
        "Tu'u le galuega iinei. O le a ou fa'avae le galuega i le faleteu.",
        "Tuu mai le fa'amatalaga ma o le a ou tali atu i le faiga ${label}."
      ]
    }
  },
  menu: {
    file: 'Faila',
    view: "Va'aiga",
    agent: 'Ageni',
    help: 'Fesoasoani',
    newSession: 'Sauniga fou',
    settings: "Fa'atonuga",
    sidebar: 'Pa itu',
    fileBrowser: "Su'e faila",
    layoutEditor: "Fa'atonu fa'atulagaga",
    skills: 'Tomai',
    cron: "Galuega fa'atulagaina",
    profiles: 'Profaili',
    agents: 'Agenti',
    artifacts: 'Mea gaosia',
    keybinds: 'Ala pupuu o le piano',
    about: 'E uiga i OpenAmer',
    search: "Su'e",
    language: 'Gagana',
    theme: 'Autu',
    themeLight: 'Malamalama',
    themeDark: 'Pouliuli',
    themeSystem: 'Faiga'
  }
})
