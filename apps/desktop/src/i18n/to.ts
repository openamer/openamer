import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// to — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const to = defineLocale({
  boot: {
    errors: {
      gatewayConnectionLost: 'Kuka le vaitau i hopetini.',
      gatewaySignInRequired: 'Hopetini sina vaitau lotu.',
      ipcBridgeUnavailable: 'Desktop IPC faa e tatali.',
      backgroundExited: 'U muti e kaupesi ʻo OpenAmer ʻi muri.',
      backgroundExitedDuringStartup: 'proses pi OpenAmer li weka lon open sin.',
      backendStopped: 'backend li pini',
      desktopBootFailed: 'openpi desktop li pakala'
    },
    failure: {
      title: 'OpenAmer e na lua i fai.',
      description:
        'Na ia hopetini e tama. Pita mo na kato o tautai yopo. Na ia e na fafanga i tama pe talanoa or settings.',
      remoteTitle: 'Hopetini remote lotu vaitau.',
      remoteDescription:
        'Na remote gateway session na hake. Na sina vaitau again i tautai. Na ia e na fafanga i tama pe talanoa or settings.',
      retry: 'Manatotika',
      repairInstall: 'Fakana installa',
      useLocalGateway: 'Use faingapoti hopetini',
      gatewaySettings: 'Hopetini settings',
      back: 'Fakamata',
      openLogs: 'Open fakaloga',
      repairHint: 'Fakana manuia installa e te failea. Na ia e te failea nimea miniti e tokoni.',
      signOutAndSignIn: 'Fakamata & Fakapati',
      remoteFailureHint: 'Fakaloa i gateway URL and sign-in under Gateway settings, or switch to local gateway.',
      hideRecentLogs: 'Fafe fakaloga recent',
      showRecentLogs: 'Show fakaloga recent',
      signedInTitle: 'Sina vaitau',
      signedInMessage: 'Na tautai again i remote gateway…',
      remoteSignInHint: signInLabel =>
        `li weka tan seso uta pi ilo sona weka pi pana sin, la li open e ${signInLabel}. o kepeken tomo tawa ma pi ma ni tawa ante e backend pi pana sin.`,
      signInIncompleteTitle: 'kama sona li pini ala',
      signInIncompleteMessage: 'lupa kama sona li pini lon open pi pini pi sona e jan.',
      signInFailed: 'kama sona li pakala',
      signInToRemoteGateway: 'kama sona tawa tomo tawa weka',
      signInWithProvider: provider => `kama sona kepeken ${provider}`,
      identityProvider: 'jan pi sona e sina'
    },
    ready: 'U ta e OpenAmer Desktop',
    desktopBootFailedWithMessage: message => `Kuo faili ʻa e boot desktop: ${message}`,
    steps: {
      connectingGateway: 'Fakapāono ki te gateway desktop',
      loadingSettings: 'Kei uta e fakafono ʻa OpenAmer',
      loadingSessions: 'Kei uta e sesi ʻo muʻa',
      startingDesktopConnection: 'Kei kamata e fakapāono desktop',
      startingOpenAmerDesktop: 'Kei kamata e OpenAmer Desktop…'
    }
  },
  notifications: {
    voice: {
      transcriptionUnavailable: 'Tuʻu lauti e ʻoi mai vave.',
      tryRecordingAgain: 'Sao tuʻu manuia vē.',
      unavailable: 'Tuʻu lauti e ʻoi mai.',
      configureSpeechToText: "Fakatu'utu'uni lea-ki-kotoa ke ma'u 'ano lea.",
      couldNotStartSession: "'Ikai ke ulu e nofo'anga lea",
      microphoneAccessDenied: "'Ava maekrofoni na'e fakakatoa.",
      microphoneConstraintsUnsupported: "Fuohinga maekrofoni 'ikai fiefia 'e he me'a'eni.",
      microphoneFailed: "Maekrofoni na'e fela",
      microphoneInUse: "Maekrofoni kuo 'i he ngaue 'e he app kehe.",
      microphonePermissionDenied: 'ken uta lili li pini.',
      microphoneStartFailed: 'ken ala open lipu uta lili.',
      microphoneUnsupported: 'tenpo ni li kepeken ala e lipu uta lili.',
      noMicrophone: 'ala li kama jo e uta lili.',
      noSpeechDetected: 'toki ala li kama sona',
      playbackFailed: 'pana kalama li pakala',
      recordingFailed: 'lipu kalama li pakala',
      transcriptionFailed: 'sitelen kalama li pakala'
    },
    native: {
      approvalTitle: 'Fesoasoani e ʻoi.',
      approveAction: 'Fesoasoani',
      rejectAction: 'Faila',
      inputTitle: 'Kemia e ʻoi.',
      inputBody: 'OpenAmer lau mo hou tala.',
      turnDoneTitle: 'OpenAmer mākatu',
      turnDoneBody: 'Na ia tala e liu.',
      turnErrorTitle: 'Autu faila',
      backgroundDoneTitle: 'Taski fofō mākatu',
      backgroundFailedTitle: 'Taski fofō faila',
      creditsTitle: 'Vu'
    },
    region: 'toki sin',
    hide: 'len',
    show: 'kama jo',
    more: count => `${count} mute ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'weka e ale',
    dismiss: 'weka e toki sin',
    details: 'sona pi mute',
    copyDetail: 'kama jo e sona pi mute',
    copyDetailFailed: 'ken ala kama jo e sona pi mute pi toki sin',
    backendOutOfDateTitle: 'backend li weka tan tenpo sin',
    backendOutOfDateMessage:
      "Ko e backend 'o OpenAmer 'oku tu'a ke he desktop build 'eni kae 'ikai ke mau ngaue mitaki. Fakahou ke fakavaha.",
    installMethodUnsupportedTitle: "Fakahoko 'ikai fiefia",
    updateOpenAmer: 'Fakahou OpenAmer',
    updateReadyTitle: 'Fakahou kuo mau',
    updateReadyMessage: count => `${count} kehe fou ${count === 1 ? '' : 's'} kuo mau.`,
    seeWhatsNew: "Vaitai ko e ha 'oku fou",
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT te lava ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs nae fakakatoa e API key (401).',
      gatewayAuthFailed: "Fakamaumau'a Gateway na'e fela — sivi 'api 'o API_SERVER_KEY.",
      methodNotAllowed:
        "Desktop backend nae fakakatoa 'ena fefesa (405 Method Not Allowed). 'Ulu ke ulu ki mu'a OpenAmer Desktop.",
      microphonePermission: "'Ofisa maekrofoni na'e fakakatoa.",
      openaiRejectedApiKey: 'OpenAI nae fakakatoa e API key.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI nae fakakatoa e API key (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS te lava VOICE_TOOLS_OPENAI_KEY pe OPENAI_API_KEY.'
    }
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer e ola vu',
    fallbackMessage: 'Na ia ka okoa e ola OpenAmer vu. Tao e vu mo taimi.',
    openBilling: 'Fakapapi OpenAmer',
    addCredits: 'Tao e vu',
    dismiss: 'Mālō',
    titleProvider: provider => `mani li pini — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Pē taulaga',
    showSidebar: 'Fakavahi fakava',
    search: 'Fakapuli',
    searchTitle: 'Fakapuli lauti, lau, ma keke',
    swapSidebarSides: 'Fakataha fakava fakatasi',
    swapSidebarSidesTitle: 'Fakataha lauti ma fale fakatasi',
    hideRightSidebar: 'Fakavele fakava lalolagi',
    showRightSidebar: 'Fakavahi fakava lalolagi',
    muteHaptics: 'Mū haptics',
    unmuteHaptics: 'Tautau haptics',
    openSettings: 'Autu hp settings',
    openStarmap: "Autu fono mā'oni grafi",
    openKeybinds: "Nunatofoti ki fa'atalatala",
    layoutEditor: 'Tufasoti lelei',
    layoutEditorTitle: 'Tufasoti lelei — ⌘-click fakamala lelei',
    minimize: 'Whakaiti',
    maximize: 'Whakanui',
    closeWindow: 'Kataki'
  },
  keybinds: {
    title: "Nunatofoti ki fa'atalatala",
    search: "Fakapuli fa'atalatala…",
    rebind: 'Fakataha',
    reset: "Fakamala i mata'uta",
    resetAll: 'Fakamala all',
    pressKey: 'Fakatonu ki…',
    actions: {
      'profile.switch.10': 'Fakamatau ki kakala 10',
      'profile.switch.11': 'Fakamatau ki kakala 11',
      'profile.switch.12': 'Fakamatau ki kakala 12',
      'profile.switch.13': 'Fakamatau ki kakala 13',
      'profile.switch.14': 'Fakamatau ki kakala 14',
      'profile.switch.15': 'Fakamatau ki kakala 15',
      'profile.switch.16': 'Fakamatau ki kakala 16',
      'profile.switch.17': 'Fakamatau ki kakala 17',
      'profile.switch.18': 'Fakamatau ki kakala 18',
      'profile.next': 'Hou e kakala',
      'profile.prev': 'Tala e kakala',
      'profile.toggleAll': 'Fakamatau te mata o kakala kato',
      'profile.create': 'Hanga kakala',
      'composer.send': 'Hosoi toeine',
      'composer.newline': 'Fakamatau lau fou',
      'composer.steer': 'Lautau e vai hou',
      'composer.queue': 'Fila toeine',
      'composer.sendQueued': 'Hosoi hou e fila vai',
      'composer.mention': 'Fakamatau fai, fail, URLs',
      'composer.slash': 'Palete faka komanda',
      'view.showTerminal': 'Fakamata terminal',
      'view.newTerminal': 'Terminal fou',
      'view.nextTerminal': 'Terminal manata',
      'view.prevTerminal': 'Terminal tama',
      'view.closeTerminal': 'Terminal taka',
      'view.terminalSelection': 'Atu hisi terminal ki kuata',
      'view.closeTab': 'Tapa taka',
      'view.reopenTab': 'Fakamata tab hou',
      'view.flipPanes': 'Fakamata lahi tahi',
      'appearance.toggleMode': 'Fakamata liula / mākona',
      'profile.default': 'Fakamata profilo mata',
      'profile.switch.1': 'Fakamata profilo 1',
      'profile.switch.2': 'Fakamata profilo 2',
      'profile.switch.3': 'Fakamata profilo 3',
      'profile.switch.4': 'Fakamata profilo 4',
      'profile.switch.5': 'Fakamata profilo 5',
      'profile.switch.6': 'Fakamata profilo 6',
      'profile.switch.7': 'Fakamata profilo 7',
      'profile.switch.8': 'Fakamata profilo 8',
      'profile.switch.9': 'Fakamata profilo 9',
      'keybinds.openPanel': 'open e nasin kipisi pi ilo sitelen',
      'nav.commandPalette': 'open e lipu utala',
      'nav.commandCenter': 'Weka e tomo lawa',
      'nav.settings': 'Weka e nasin',
      'nav.profiles': 'Weka e lipu',
      'nav.skills': 'Weka e waza',
      'nav.messaging': 'Weka e toki',
      'nav.artifacts': 'Weka e ijo',
      'nav.cron': 'Weka e pali tenpo',
      'nav.agents': 'Weka e jan pali',
      'session.new': 'Kama sin',
      'session.newTab': 'Lipu kama sin',
      'session.newWindow': 'Lukin sin',
      'session.next': 'Tenpo kama',
      'session.prev': 'Tenpo pini',
      'session.slot.1': 'Tawa tenpo sin nanpa wan',
      'session.slot.2': 'Tawa tenpo sin nanpa tu',
      'session.slot.3': 'Tawa tenpo sin nanpa tu wan',
      'session.slot.4': 'Tawa tenpo sin nanpa tu tu',
      'session.slot.5': 'Tawa tenpo sin nanpa luka',
      'session.slot.6': 'Tawa tenpo sin nanpa luka wan',
      'session.slot.7': 'Tawa tenpo sin nanpa luka tu',
      'session.slot.8': 'Tawa kama sin 8',
      'session.slot.9': 'Tawa kama sin 9',
      'session.focusSearch': 'Alasa kama',
      'session.togglePin': 'Pini / weka e kama ni',
      'workspace.newWorktree': 'Worktree sin',
      'composer.focus': 'Lukin e composer',
      'composer.modelPicker': 'Open e ilo wile sona',
      'composer.voice': 'Open / pini e toki kalama',
      'view.toggleSidebar': 'Ante e poka kama',
      'view.toggleRightSidebar': 'Ante e ilo lukin lipu',
      'view.toggleReview': 'Ante e ilo lukin pali',
      'view.showFiles': 'Kama jo e ilo lukin lipu',
      'composer.help': 'Pona wawa',
      'composer.history': 'Tawa e popover / tenpo pini',
      'composer.cancel': 'Pini e popover · pini e tawa'
    },
    subtitle: open => `luka e nasin kipisi tawa ante · ${open} li open sin e lipu ni.`,
    set: 'wile',
    conflictWith: label => `kin li jo e “${label}”`,
    categories: {
      composer: 'sitelen',
      profiles: 'sijelo',
      session: 'tenpo',
      navigation: 'tawa',
      view: 'lukin'
    }
  },
  settings: {
    nav: {
      providerCustomEndpoints: 'Pēkena Tā',
      gateway: 'Vaiola',
      apiKeys: 'Fana & Lue',
      keybinds: 'Sososo Lue',
      keysTools: 'Fana',
      keysSettings: 'Savae',
      archivedChats: 'Sō Sini',
      about: 'Fakamā',
      billing: 'Pā',
      notifications: 'Toe Faʻaola',
      plugins: 'Pliki',
      providers: 'Feʻau',
      providerAccounts: 'Kautaha',
      providerApiKeys: 'Kī API',
      mcp: 'MCP',
      groups: {
        chat: 'Talanoa & ngaahi tali',
        connect: 'Faingamālie & ngaahi kī',
        behavior: 'Anga',
        surface: 'Founga',
        system: 'Sisitemi'
      },
      appearanceViews: {
        display: 'Fakaʻaliʻali',
        language: 'Lea',
        pet: 'Kaumeʻa',
        theme: 'Teema'
      },
      modelViews: {
        main: 'Mītili matua',
        fallback: 'Ngaahi mītili fakamui',
        auxiliary: 'Ngaahi mītili tokoni',
        subagents: 'Ngaahi ʻākenga siʻi',
        moa: 'Fakafifili ʻo e ngaahi ʻākenga'
      }
    },
    plugins: {
      title: 'Pliki Fale',
      blurb:
        'UI extensions lauaki i apu — na ku kai apu, or tuʻi i folder desktop-plugins (including ones OpenAmer writes). Makauti unloads a plugin live and survives restarts.',
      openFolder: 'Fai folder pliki',
      rescan: 'Fakamata',
      reveal: 'Fakamata file manager',
      enable: 'Makauti',
      disable: 'Makauti',
      failed: 'Hā',
      count: n => `${n} naʻe fakahoko`,
      empty: 'Kai plugin desktop ne fakahoko pe.',
      kinds: {
        bundled: 'feʻofeʻofani',
        disk: 'ʻi he tisi',
        runtime: 'taimi laukonga'
      },
      manage: 'Pule i te plugin ʻo e agent'
    },
    searchPlaceholder: {
      keys: 'Kikoa API lue...',
      mcp: 'Kikoa MCP pala...',
      sessions: 'Kikoa kope...',
      about: 'Son e OpenAmer Lipu',
      config: 'Alasa e nasin...',
      gateway: 'Nasin Kama...'
    },
    modeOptions: {
      light: {
        label: 'Ifis',
        description: 'Mā fonu'
      },
      dark: {
        label: 'Mā',
        description: 'Vā ifofie'
      },
      system: {
        label: 'Sistema',
        description: 'Tā ai o te sistema'
      }
    },
    appearance: {
      title: 'Uloha',
      intro: 'Nā lue ni e fonu vā. Te mā e māʻa; te uloha e faka i te paleti lālā.',
      colorMode: 'Mā hilo',
      colorModeDesc: 'Fai mā mā e taha, orata OpenAmer tā ai o te sistema lau.',
      toolViewTitle: 'Fakamata fakamata',
      toolViewDesc: 'Te iho e faka vā; te teknikal e faka vā kato.',
      uiScaleTitle: 'Sika UI',
      translucencyTitle: 'Fonu loko',
      translucencyDesc: 'Na koe i te fonu ēne e vā. MacOS mo Windows ʻo liliu.',
      backdropTitle: 'Talanoa foni',
      backdropDesc: 'Te siki tahi o te tāngi i luga o te talanoa.',
      embedsTitle: 'Fakamatala tuʻu',
      embedsDesc:
        'Fakalala faka kamu mai saitani siti (YouTube, X, …) . Fangata fakata kupoti upu au rauai taha taha; Iakia kamu iā ia; Fakamau tuku lingi faka.',
      embedsAsk: 'Fangata',
      embedsAlways: 'Iakia',
      embedsOff: 'Fakamau',
      product: 'Iho',
      productDesc: 'Fakataʻai neongo me heʻelima kia.',
      technical: 'Mataʻa',
      technicalDesc: 'Fakaau e rawa toka faʻali atu.',
      themeTitle: 'Auva',
      themeDesc: 'Palete dektoeni tiko. Na fai maʻa mō taha.',
      installTitle: 'Fakamailie mai VS Code',
      installDesc: 'Peste extension id (e.g. dracula-theme.theme-dracula) konverti kōlō auva i palete dektoeni.',
      installButton: 'Fakamailie',
      installing: 'Fakamailie…',
      installError: 'Na ia e naʻu e naʻakamailie ai auva.',
      removeTheme: 'Fakamailie auva',
      importedBadge: 'Na kau',
      pet: {
        title: 'Peti',
        intro:
          'O jo e jan lili pi petdex pi sitelen tawa li tawa sewi lipu li pilin e pali pi OpenAmer — tawa tenpo pi pali ilo, pona tenpo pi pini pona, ike tenpo pi pakala.',
        restartHint:
          'soweli li wile open sin — ilo li open pini lon tenpo pi ante ni. pini e OpenAmer o open sin, la kama poka ni.',
        on: 'lon',
        off: 'weka',
        scaleTitle: 'suli',
        scaleDesc: 'suli sin e soweli sewi. pali lon ale lon tenpo ni.',
        roamTitle: 'tawa',
        roamDesc: 'o awen e soweli tawa lon lukin ona la ona li awen.',
        chooseTitle: 'wan e soweli',
        chooseDesc: 'wan la kama jo e ona (ken wile) e ni: ona li pali.',
        searchPlaceholder: 'alasa e soweli…',
        unreachable: 'ken ala tawa lipu petdex. awen e nasin o open sin e lipu ni.',
        noMatch: query => `soweli ala li sama "${query}".`,
        installedTag: 'kama jo',
        generatedTag: 'kama',
        countCapped: (cap, total) => `lukin e ${cap} pi ${total} — sitelen tawa lili.`,
        count: n => `${n} soweli${n === 1 ? '' : 's'}.`,
        uninstall: name => `weka e ${name}`,
        delete: name => `weka e ${name}`,
        deleteTitle: name => `weka e ${name}?`,
        deleteBody: 'ni li weka e soweli lon ale — ken ala kama jo sin.',
        deleteConfirm: 'Hiki',
        rename: name => `Fakahouhingoa ${name}`,
        renameTitle: 'Fakahouhingoa peti',
        renamePlaceholder: "Hingoa'i ho'o peti",
        renameSave: 'Tau',
        exportPet: name => `Fakalutu ${name}`,
        adoptFailed: slug => `Ikai 'i lava ke 'uha ${slug}`,
        uninstallFailed: slug => `Ikai 'i lava ke fakahoki ${slug}`,
        renameFailed: slug => `Ikai 'i lava ke fakahouhingoa ${slug}`,
        exportFailed: slug => `Ikai 'i lava ke fakalutu ${slug}`,
        noneAvailable: "Ikai ha peti 'oku nau fai ke fakamalu'i 'i he taimi 'eni.",
        turnOnFailed: "Ikai 'i lava ke fakamalu'i ha peti.",
        turnOffFailed: "Ikai 'i lava ke fakamomoko ha peti."
      },
      uiScaleDesc: (percent: number) =>
        `Ni li suli e sitelen lawa ale pi lipu ni. Cmd/Ctrl en +, -, 0 li ken. Tan ni: ${percent}%.`,
      embedsReset: (count: number) => `Weke ${count} ken ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Pana tawa ${profile} lipu — lipu ale li awen e nasin ona.`,
      installPlaceholder: 'tokotaha pulusi.fakalahi',
      installed: name => `Kama jo “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Mālie ʻo e neon ʻi he ʻuli — terminal matrix',
        ember: 'Crimson ʻo e māfua fakaʻaʻo — ʻo e forge',
        midnight: 'Violet ʻo e ʻula ʻo e blue hoko — ʻo e fakafitifiti makalā',
        mono: 'Grayscale hoholo — fakaʻaʻi ʻo hoko',
        openamer: 'Neutrals ʻo e glasī — ʻo e ʻula ʻo e OpenAmer',
        'openamer-2026': 'Ngā ʻotā mālō, ngā tau pō tata, kau fakatatau — e standard 2026',
        slate: 'Pō blu lolo — e theme fokotuʻa ʻo e ʻatakite',
        'openamer-2027': "Kanivasi pepa faka'apa'apa, 'ōpisiani po'uli, faka'ilonga pulū 'e taha — ko e tu'unga 2027"
      },
      themeSearchPlaceholder: 'Rapu ʻo e themes ʻo koe pe ko e VS Code Marketplace…',
      themeMarketplaceTag: 'Mei e VS Code Marketplace'
    },
    config: {
      none: 'Kā e',
      noneParen: '(Kā e)',
      builtinOnly: 'Toka mā',
      notSet: 'Kā e setia',
      commaSeparated: 'Vālue ko comma ʻata',
      loading: 'Laola OpenAmer konfigiṣioni...',
      emptyTitle: 'Kā e manava konfigiṣioni',
      emptyDesc: 'Section ia e Kā e konfigi adjustable.',
      failedLoad: 'Konfigi ha laola',
      autosaveFailed: 'Autosave ha laola',
      imported: 'Konfigi hake',
      invalidJson: 'Konfigi invalid JSON',
      keepAwakeTitle: 'Paki kompeisa e vave',
      keepAwakeDesc: 'Paki machine no sleep. Display can dim.'
    },
    credentials: {
      pasteKey: 'Paste lue',
      optional: 'Fakalavelave',
      enterValueFirst: 'Enter na vālue mua.',
      couldNotSave: 'Na e laola e kredensiali.',
      remove: 'Famata',
      getKey: 'Hake lue',
      pasteLabelKey: label => `Pana ${label} ki`,
      saving: 'Aweni'
    },
    gateway: {
      incompleteSignInTest: 'Whakatohi atu i se URL mamaʻō pea hoko mai i mua i te aʻahi.',
      incompleteTokenTest: 'Whakatohi atu i se URL mamaʻō pea token fofonu i mua i te aʻahi.',
      enterUrlFirst: 'Whakatohi atu i se URL mamaʻō ia mua.',
      restartingTitle: 'Ke toe hoko atu e Gateway',
      savedTitle: 'Ua tefitei e nga tikagi a e Gateway',
      restartingMessage: 'Ka toe hoko atu ʻo OpenAmer Desktop ki te tikagi kuo tefitei — ʻo nofo pea ʻo e shell.',
      savedMessage: 'Ua tefitei ma te toe fakahoʻo.',
      reachableTitle: 'E taʻea atu e Gateway mamaʻō',
      signedOutTitle: 'Ua hoki atu',
      signedOutMessage: 'Ua faʻamolemole e fofonu Gateway mamaʻō.',
      failedLoad: 'Faʻa hoko e loading o nga tikagi a e Gateway',
      signInFailed: 'Hoko mai',
      signOutFailed: 'Hoko atu',
      testFailed: 'Fai higo e aʻahi a e Gateway mamaʻō',
      applyFailed: 'Faʻa hoko e hoko o nga tikagi a e Gateway',
      saveFailed: 'Faʻa hoko e tefitei o nga tikagi a e Gateway',
      sshTitle: 'Hoko mai faka-SSH',
      sshDesc:
        'ʻO OpenAmer e hoko mai ki te sefi mamaʻō faka-SSH, pea e tunnela ki tēnei app — ʻo hā koe. E tono ai ki se SSH faka-kiʻatonga mafaʻo lelei ki te sefi.',
      sshTrustHint:
        'Ua fakaaʻina ʻo te kiʻatonga o te sefi fakaaʻina muʻa, ʻo hoko pea e pīna; ʻo e hoko mai lō ka tāmateʻa.',
      sshHostTitle: 'Sefi',
      sshHostDesc: 'kai@sefi, kai ʻo se alias Sefi mai ~/.ssh/config.',
      sshHostPick: 'Tili ki se Sefi…',
      sshHostPickTitle: 'Sefi',
      sshHostPickDesc: 'Se alias Sefi mai ~/.ssh/config, kai ʻo se Tohi taʻe.',
      sshHostCustom: 'Tohi taʻe (whakatohi ia)…',
      sshUserTitle: 'Kai',
      sshUserDesc: 'Toʻo pea = ~/.ssh/config kai fōlō.',
      sshUserPlaceholder: 'mai ~/.ssh/config',
      sshPortDesc: 'Toʻo pea = 22 pe ʻo te Port mai ~/.ssh/config.',
      sshKeyTitle: 'Fōla kiʻatonga',
      sshKeyDesc: 'Tavola kiʻatonga nga. Toʻo pea = ssh-agent pe ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Tavola OpenAmer (kiʻo ʻe ai)',
      sshOpenAmerPathDesc: 'Tavola fuʻa o te openamer mamaʻō. Toʻo pea = fakamagoto ia.',
      sshOpenAmerPathPlaceholder: 'Fakamagoto ia',
      sshTestConnection: 'Aʻahi SSH',
      sshConnect: 'Hoko',
      sshButtonsHint: 'Ka puʻe ʻo te tefitei ki te toe fakahoʻo. E toe hoko atu ia i tēnei.',
      sshIncompleteHost: 'Whakatohi atu i se sefi SSH i mua i te hoko.',
      sshErrUnreachable: 'Faʻa taʻe atu ki taua sefi faka-SSH. Siʻi ki te sefi, te Port, mo te network ʻo koe.',
      loading: 'Lodingi ngaahi setingi kuo...',
      unavailableTitle: 'Ngaahi setingi kuo ʻikai mauʻia',
      unavailableDesc: 'Ko e fakahoko desktop IPC ʻikai fakahaʻa e ngaahi setingi kuo.',
      title: 'Feʻofeʻofani kuo',
      envOverride: 'env fakapapau',
      intro:
        'OpenAmer Desktop te u kamata ai ha kuo nofo ʻi he kāinga pea mo e taimi ʻuluaki. Fakahoko ha kuo mamaʻo pea ʻoku ke fiemaʻu ke fakahaʻa e apilikeki ni ke tokoni ha backend OpenAmer ʻoku nau ngaue ʻi ha masini kehe ke ʻosi pea mo e proxy ʻoku lelei. Kōwhiri ha profile ʻi lalo ke mau ha host mamaʻo mo e ia.',
      appliesTo: 'ʻAʻe ki',
      allProfiles: 'Ngaahi profile katoa',
      defaultConnection: 'Feʻofeʻofani tukuʻifonua mo e ngaahi profile katoa ʻikai ha fakapapau ʻo e ia.',
      profileConnection: profile =>
        `Feʻofeʻofani ʻoku mauʻia pea ʻoku ʻikai ʻoe “${profile}” ʻoku profile ʻuluaki. Kōwhiri ʻUse default gatewayʻ ke fakamaumau e fakapapau ʻo e ia.`,
      envOverrideTitle: 'Ngaahi meʻa fakahoko ʻenivironamenti ʻoku tokoni ʻi he nofo ʻa e desktop ni.',
      envOverrideDesc:
        'Weke OPENAMER_DESKTOP_REMOTE_URL en OPENAMER_DESKTOP_REMOTE_TOKEN kepeken nasin pona pi anpa ni.',
      modeTitle: 'Nasin kama jo',
      localTitle: 'Tomu ma',
      localDesc:
        'Open e OpenAmer backend pi jan wan lon localhost. Ni li nasin wawa. Ni li pona lon poka ala pi ilo sona.',
      inheritTitle: 'Kepeken tomu wawa',
      inheritDesc: 'Weke e nasin ante pi lipu ni. Kepeken kama jo wawa.',
      remoteTitle: 'Tomu weka',
      remoteDesc: 'Kama jo e lipu supa ni tawa OpenAmer backend weka.',
      remoteAuthHint:
        'Tomu pi jan lawa li kepeken OAuth anu nimi jan en nimi leko; tomu pi jan wan li ken kepeken token tenpo.',
      cloudTitle: 'OpenAmer ʻAo',
      cloudDesc: 'Kama jo wan tawa OpenAmer Cloud en kama jo tan jan lawa pi lipu sina — ala URL tawa sitelen.',
      cloudSignInTitle: 'OpenAmer ʻAo',
      cloudSignIn: 'Kama jo tawa OpenAmer Cloud',
      cloudSignedIn: 'Kama jo tawa OpenAmer Cloud',
      cloudNeedsSignIn: 'Kama jo tawa OpenAmer Cloud tawa alasa e jan lawa pi lipu sina.',
      cloudSignedInDesc: 'Sina kama jo. Kama jo e jan lawa anpa; tenpo li sin kin.',
      cloudAgentsTitle: 'Jan lawa sina',
      cloudOrgPickerTitle: 'Kama jo e kulupu',
      cloudOrgSelect: 'Kama jo',
      cloudOrgChange: 'Ante e kulupu',
      cloudOrgRole: role => `lawa: ${role}`,
      cloudLoadingAgents: 'kama jo e jan pali sina…',
      cloudNoAgents: {
        before: 'jan pali ala lon ni. open e ni lon ',
        linkText: 'OpenAmer tomo',
        after: ', la sin.'
      },
      cloudRefresh: 'sin',
      cloudConnect: 'kama',
      cloudConnecting: 'kama…',
      cloudDiscoverFailed: 'ken ala kama jo e jan pali OpenAmer Cloud sina',
      cloudConnectFailed: 'ken ala kama tawa jan pali ni',
      cloudSignInFailed: 'OpenAmer Cloud kama jo pakala',
      cloudSignedOutTitle: 'weka tan OpenAmer Cloud',
      cloudSignedOutMessage: 'weka e tenpo OpenAmer Cloud.',
      cloudConnectedTitle: 'kama',
      cloudConnectedPill: 'kama',
      cloudConnectedTo: name => `kama tawa ${name}.`,
      cloudAgentProvisioning: 'pali…',
      cloudStatusLabel: status => `sona: ${status}`,
      remoteUrlTitle: 'URL ma ante',
      remoteUrlDesc: 'URL pi ma ante pi ilo sona insa. nasin sinpin li ken, kepeken /openamer.',
      probing: 'ʻOku vakaiʻi ʻa e founga fakapapauʻi ʻo e matapā ni…',
      probeError:
        'ʻOku teʻeki lava ʻo fetuʻutaki ki he matapā ni. Vakaiʻi ʻa e URL — ʻe hā ʻa e founga fakapapauʻi ʻi heʻene tali mai.',
      signedIn: 'Kuo hū ki loto',
      signIn: 'Hū ki loto',
      signOut: 'Hū ki tuʻa',
      signInWith: provider => `Hū ki loto ʻaki ʻa ${provider}`,
      authTitle: "Fakapapau'i 'o e tokotaha ngāue",
      authSignedInPassword:
        "'Oku ngāue'aki 'e he matapā ni ha hingoa ngāue mo ha lea fufū. Kuó ke hū; 'oku fakafo'ou 'otometiki 'a e taimi ngāue.",
      authSignedInOauth:
        "'Oku ngāue'aki 'e he matapā ni 'a e OAuth. Kuó ke hū; 'oku fakafo'ou 'otometiki 'a e taimi ngāue.",
      authNeedsPassword:
        "'Oku ngāue'aki 'e he matapā ni ha hingoa ngāue mo ha lea fufū. Hū ke fakangofua 'a e polokalama komipiuta ni.",
      authNeedsOauth: provider =>
        `'Oku ngāue'aki 'e he matapā ni 'a e OAuth. Hū 'aki 'a e ${provider} ke fakangofua 'a e polokalama komipiuta ni.`,
      tokenTitle: "Faka'ilonga 'o e taimi ngāue",
      tokenDesc:
        "Ko e faka'ilonga 'o e taimi ngāue 'i he peesi pule ki he hū 'aki 'a e REST mo e WebSocket. Tuku ta'efakafonu ke tauhi 'a e faka'ilonga kuo seiví.",
      existingToken: value => `Faka'ilonga lolotonga ${value}`,
      savedToken: 'kuo seivi',
      pasteSessionToken: "Fakapipiki 'a e faka'ilonga 'o e taimi ngāue",
      testRemote: "Sivi 'a e fehokotaki mama'o",
      saveForRestart: 'Seivi ki he toe kamata hono hokó',
      saveAndReconnect: 'Seivi pea toe fakafehokotaki',
      diagnostics: 'Ngaahi sivi',
      diagnosticsDesc:
        'Fakaʻaliʻali ʻa e desktop.log ʻi hoʻo puleʻi failé — ʻoku ʻaonga ʻi he taimi ʻoku ʻikai lava ai ke kamata ʻa e matapā fakafehokotakí.',
      openLogs: 'Fakaava ʻa e ngaahi lekōtí',
      incompleteTitle: 'ʻOku teʻeki kakato ʻa e matapā fakafehokotaki mamaʻó',
      incompleteSignIn: 'Fakahū ha URL mamaʻo pea hū ki loto kimuʻa pea toki hiki ki he mamaʻó.',
      incompleteToken:
        'Fakahū ha URL mamaʻo mo ha fakaʻilonga fakangofua ʻo e sēsiní kimuʻa pea toki hiki ki he mamaʻó.',
      connectedTo: (baseUrl, version) => `Kuo fakafehokotaki ki ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshPortTitle: 'Taulanga',
      sshReachable: (host, platform) => `Lava ke aʻu ki ai: ${host} (${platform}) — kuo maʻu ʻa OpenAmer`,
      sshErrAuth:
        'Naʻe ʻikai lava ʻa e fakamoʻoni SSH. Fakahū hoʻo kií ki he ssh-agent (ssh-add) pe fokotuʻu ha IdentityFile ʻi he ~/.ssh/config — ʻoku fakalele ʻe OpenAmer ʻa e ssh ʻo ʻikai fiemaʻu ha tali meiate koe.',
      sshErrHostKey:
        'Kuo LILIU ʻa e kī ʻa e komipiuta talitali talu mei hoʻo fakafehokotaki fakamuimuí. Fakapapauʻi ʻoku totonu ʻa e liliú, pea fakalele ʻa e ssh-keygen -R <host> pea toe fakafehokotaki.',
      sshErrNotInstalled:
        'ʻOku teʻeki fokotuʻu ʻa e OpenAmer ʻi he komipiuta mamaʻo. Fokotuʻu ia ʻi ai (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) pe fokotuʻu ʻa e hala ki he OpenAmer.',
      sshErrPlatform:
        'ʻOku ʻikai poupouʻi ʻa e faʻunga mamaʻo. ʻOku poupouʻi ʻe he founga SSH ʻo e OpenAmer ki he komipiuta tēpile ʻa e ngaahi komipiuta mamaʻo Linux, macOS mo Windows.',
      sshErrTimeout:
        'Kuo ʻosi ʻa e taimi tatali ki he fehokotaki SSH. Mahalo ʻoku ʻikai lava ke aʻu ki he komipiutá pe ʻoku mohe.',
      sshErrUpdateRequired:
        'Fakatonutonu ʻa e OpenAmer ʻi he komipiuta mamaʻo ki he tatau fakamuimuitahá kimuʻa pea fehokotaki ʻaki ʻa e SSH mei he komipiuta tēpile.',
      sshErrUnknown: 'U ta e fakapāono SSH.'
    },
    model: {
      tasks: {
        web_extract: {
          label: 'Polisituli uēbí',
          hint: 'Fakatauʻa e peʻa'
        },
        compression: {
          label: 'Faʻatākaitaki',
          hint: 'Fakasiʻi e konisitēksi'
        },
        skills_hub: {
          label: 'Hubo naʻa',
          hint: 'Rapu i naʻa'
        },
        approval: {
          label: 'Fanana',
          hint: 'Fanana makamaka e aof automate'
        },
        mcp: {
          hint: 'Tōʻohi e naʻa MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Generē tikula',
          hint: 'Nā tikula o nā sesoni'
        },
        curator: {
          label: 'Kisitā',
          hint: 'Nofikuliaga lopoʻo naʻa'
        },
        vision: {
          label: 'lukin',
          hint: 'sonpi sitelen'
        }
      },
      loading: 'Kama jo e nasin pi pali sitelen...',
      appliesDesc: 'Lon sinpin pi kama sin. Kepeken ilo kama jo pi sitelen pi pali sitelen tawa pana sin e toki wawa.',
      provider: 'Jana',
      model: 'Sitelen',
      applying: 'Pali...',
      defaultsLabel: 'Nasin wawa',
      reasoning: 'Pona sona',
      reasoningOff: 'Pini',
      defaultsFailed: 'Pakala awen e nasin wawa pi sitelen',
      auxiliaryTitle: 'Sitelen pona',
      resetAllToMain: 'Pali sin e ale tawa wawa',
      auxiliaryDesc: 'Pali pona li lon sitelen wawa. Pana e sitelen pi wile taso tawa pali ale tawa ante.',
      setToMain: 'Pali e wawa',
      change: 'ante',
      autoUseMain: 'pini · kepeken nasin lawa',
      providerDefault: '(wile pi pana)',
      fallbackAdd: 'pana sin pi pini',
      fallbackEmpty: 'sitelen pini ala — sitelen wile li kepeken, pakala la ante',
      notInCatalog: 'li lon ala pi kulupu ni pi pana sitelen — toki li ken tawa nasin pini',
      moaDesc:
        'Tokonuʻo e nā preset fakainoo ʻo hoko ʻo e models ʻo e provider ʻo e Mixture of Agents. Ko e aggregator ko e model ʻo e ngāue — ʻo hana ʻo ia ʻo e hokohoko kotoa ʻo e tool loop, ʻa ʻo e ʻoga ʻo e tau ʻo e run ʻo e bilu ki he provider ʻo ia.',
      staleAux: (count, names, provider) =>
        `${count} auxiliary task${count === 1 ? '' : 's'} (${names}) kuli kuli ${provider}, not your main model.`,
      otherProviders: 'ngā provider kehe',
      setDefault: 'Seti ki he default',
      addPreset: 'Addi ki he preset',
      addReference: 'Addi ki he model tofiʻatonga',
      aggregator: 'Mubunganyi'
    },
    providers: {
      connectAccount: 'Fakaʻaumui e aka',
      haveApiKey: 'E iai koe API key fakihei?',
      intro:
        'Toko mai faka kaufinga — ʻomi API key. OpenAmer e fakatokanga e toko mai ʻo e browser maʻa koe, hē tonu ʻi he app.',
      connected: 'Fakaʻaumui',
      collapse: 'Fakapoto',
      connectAnother: 'Fakaʻaumui e provider fakahehiku',
      otherProviders: 'Providers fakahehiku',
      disconnect: 'Hango',
      disconnectInTerminal: 'Hango (e fakatokanga e kauʻono e tuʻono kiʻi termini)',
      removedTitle: 'Tauʻe e aka',
      noProviderKeys: 'ʻOku ʻikai faai e nga API key a nga provider.',
      searchKeys: 'Rapu i nga provider…',
      noKeysMatch: 'ʻOku ʻikai tau e nga provider ki ho rapu.',
      localEndpoint: {
        title: 'Endpoint lokaalí / fakafoʻokoi',
        description:
          'Faʻatokanga OpenAmer ki se endpoint e lava tonu ki OpenAI (Zyphra, vLLM, llama.cpp, Ollama, etc.).'
      },
      loading: 'Oku loading nga provider...',
      removeConfirm: provider => `weka e ${provider}?`,
      removeExternalGeneric: provider => `${provider} li lawa pi CLI pi ona — weka e ona tan ni`,
      removeKeyManaged: provider => `${provider} li kama sona tan ki API. weka e ona tan ki API`,
      removeTerminalConfirm: (provider, command) =>
        `weka ${provider}? ni li kepeken "${command}" lon ilo toki tawa weka e sona`,
      removeTerminalRunning: provider => `kepeken weka pi ${provider} lon ilo toki…`,
      removedMessage: provider => `${provider} li weka`,
      failedRemove: provider => `ken ala weka e ${provider}`
    },
    sessions: {
      loading: 'Oku loading nga sesoni tākapa…',
      archivedTitle: 'Nga sesoni tākapa',
      archivedIntro:
        'Oku fufu e nga talanoa tākapa ki he sidebar, kae lava kei e nga mēsipi ʻo rātou. Ctrl/⌘-click e talanoa ki he sidebar kiʻi tākapa ʻa ia.',
      emptyArchivedTitle: 'ʻOku ʻikai ha meʻa tākapa',
      emptyArchivedDesc: 'Tākapa e talanoa kiʻi fufu ʻa ia hē.',
      unarchive: 'Fakatākapa',
      deletePermanently: 'Taimisi maʻa',
      restored: 'Fakakaho',
      autoArchiveTitle: 'Tākapa makamaka e nga talanoa tūʻatāina',
      autoArchiveDesc:
        'Tākapa makamaka e nga talanoa ʻa e hiki ʻe koe ʻo e feʻaikake. ʻOku ʻikai tākapa maʻa e nga talanoa kī, pea ʻoku ʻikai taimisi ha meʻa — nga talanoa tākapa fakatokanga hē pe.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `weka wan "${title}"? ni ken ala pini`,
      autoArchiveDaysLabel: 'pini tan',
      autoArchiveDaysUnit: 'suno pi wawa ala',
      autoArchiveFailed: 'ken ala ante e pini wile',
      defaultDirTitle: 'pokasi pali wile',
      defaultDirDesc:
        'kama sin openpi lon pokasi ni, kepeken ante la sina wan e ante. weka e ni tawa kepeken pokasi pi tomo sina',
      defaultDirUpdated: 'pokasi pali wile li ante — openpi sin (Ctrl/⌘+N) tawa ni',
      defaultsTo: label => `wile li ${label}`,
      change: 'ante',
      choose: 'wan',
      clear: 'weka',
      notSet: 'wile ala',
      failedLoad: 'ken ala kama jo e openpi pini',
      unarchiveFailed: 'weka pini pakala',
      deleteFailed: 'weka pakala',
      updateDirFailed: 'ken ala ante e pokasi wile',
      clearDirFailed: 'ken ala weka e pokasi wile'
    },
    closeSettings: 'Tāpuni e fakahoko',
    exportConfig: 'Fakalutu config',
    importConfig: 'Fakafuʻu config',
    resetToDefaults: 'Fakahoko ki he tatau',
    resetConfirm: 'Fakahoko ki he tatau ʻa e fakahoko katoa ki he OpenAmer defaults?',
    exportFailed: 'Fakalutu ʻikai lelei',
    resetFailed: 'Fakahoko ʻikai lelei',
    notifications: {
      title: 'Fakamatalanga',
      intro:
        'Fakamatalanga desktop native, vahe ʻi he toasta ʻi loto app. Ko eni ʻoku ʻi ʻene ʻafa ʻavakonisi — ʻoku mau ʻene fakahoko ʻa e komipiuta ʻia.',
      enableAll: 'Fakaʻatā ʻa e fakahaʻiloa',
      enableAllDesc: 'Siu māfimāfia kotoa. ʻOfi ʻa e meʻá ni ke fakalongolongo ʻa e fakahaʻiloa kotoa ʻi lalo.',
      focusedHint: 'ʻOku ʻā pē ʻa e fakatokanga ʻosi lolotonga ʻoku ʻi he tuʻa OpenAmer.',
      kinds: {
        approval: {
          label: 'ʻOku fie maʻu ha fakangofua',
          description: 'ʻOku tatali ha fekau kia koe ke fakangofua pe fakafisi.'
        },
        input: {
          label: 'ʻOku fie maʻu ha fakahu',
          description: 'Naʻe ʻeke ʻe OpenAmer ha fehuʻi pe ʻoku fie maʻu ha paʻasi pe meʻa fakapulipuli.'
        },
        turnDone: {
          label: 'ʻOku mateuteu ʻa e tali',
          description: 'Kuo ʻosi ha tuʻunga lolotonga ʻa OpenAmer ʻi he tuʻa.'
        },
        turnError: {
          label: 'Naʻe ʻikai lava ha tuʻunga',
          description: 'Naʻe ʻosi ha tuʻunga ʻi ha fehalaaki.'
        },
        backgroundDone: {
          label: 'Kuo ʻosi ʻa e ngāue ʻi he tuʻa',
          description: 'Kuo ʻosi ha fekau tēminala ʻi he tuʻa.'
        },
        credits: {
          label: 'Fakatokanga kuleiti',
          description: 'ʻOku fakangata pe fakafoki ʻa e ʻekesi ki he kuleiti.'
        }
      },
      test: 'ʻAve ha fakahaʻiloa sivi',
      testTitle: 'OpenAmer',
      testBody: 'ʻOku ngāue ʻa e fakahaʻiloa.',
      testSent:
        'Kuo ʻave ʻa e sivi. Kapau ʻoku ʻikai ha meʻa ʻe hā, vakai ki he ngaahi fakangofua fakahaʻiloa ʻo ho OS mo e Tokanga/Fakalongolongo.',
      testUnsupported: 'ʻOku ʻikai poupou ʻa e sistemi ni ki he fakahaʻiloa fakanatula.',
      completionSoundTitle: 'Kalama Pini',
      completionSoundDesc: 'Kalama li kama lon tenpo pi pini pi wile jan. O kama jo e nasin wile. O lukin e ona ni.',
      completionSoundPreview: 'Lukin Sinpin'
    },
    sections: {
      model: 'Nasin',
      chat: 'Toki',
      appearance: 'Lukin',
      workspace: 'Tomu Pali',
      safety: 'Awasi',
      memory: 'Pilin & Tenpo',
      voice: 'Kalama',
      advanced: 'Suli'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer ki he Komipiuta',
      version: value => `Vesa ${value}`,
      versionUnavailable: "Vesa 'ikai 'i he 'ofa",
      updates: 'Fakahou',
      checkNow: "Sivi 'i he taimi 'eni",
      checking: 'Ku sivi…',
      seeWhatsNew: "Vai ko e me'a fou",
      updateNow: 'Kama jo sin lawa',
      releaseNotes: 'Sitelen sin',
      onLatest: 'Sina lon nasin sin.',
      installing: 'Kama jo sin li kama.',
      cantUpdate: 'Ni li ken ala kama jo sin tan insa.',
      cantReach: 'Mii li ken ala tawa tomo sona sin.',
      tapCheck: 'Poki "Lukin lawa" tawa lukin e kama jo sin.',
      updateReady: count => `Kama jo sin li lon (${count} ante${count === 1 ? '' : 's'} lon).`,
      lastChecked: age => `Lukin pini ${age}`,
      justNowSuffix: ' · tenpo ni la',
      automaticUpdates: 'Kama jo sin wawa',
      automaticUpdatesDesc: 'OpenAmer li lukin e kama jo sin wawa lon poka lawa li toki e ni tawa sina.',
      branchCommit: (branch, commit) => `Kasi ${branch} · Wile ${commit}`,
      never: 'ala',
      justNow: 'tenpo ni la',
      minAgo: count => `${count} lili pini`,
      hoursAgo: count => `${count} tenpo pini`,
      daysAgo: count => `${count} suno pini`
    },
    envActions: {
      actionsFor: label => `Ngaue'aki mo ${label}`,
      credentialActions: "Ngaue'aki fakamatala",
      manageInKeys: 'Fakahaʻa ki he API Keys',
      docs: 'Tohi',
      hideValue: 'Fakapuluʻi ha meʻa',
      revealValue: 'Fakahaʻa ha meʻa',
      replace: 'Fakapapau',
      set: 'Fakatu',
      clear: 'Fakamaumau'
    },
    keys: {
      loading: 'Kei uta e māfukāfuki API mo nā tikiti...',
      failedLoad: 'U ta e uta ʻo e māfukāfuki API',
      empty: 'ʻE hā ʻi he category ni ʻa e configure.'
    },
    mcp: {
      loading: 'Kei uta e server MCP...',
      failedLoad: 'U ta e uta ʻo e fakafono MCP',
      nameRequiredTitle: 'Kau mai ʻo e mātaʻa',
      nameRequiredMessage: 'Tuku ki he server MCP ni ʻo e māfukāfuki fakafono.',
      objectRequired: 'Kau mai ʻo e fakafono server ʻo e meʻa JSON',
      invalidJson: 'JSON MCP ʻe ʻa',
      saveFailed: 'U ta e fakatau',
      removeFailed: 'U ta e aveʻo',
      gatewayUnavailableTitle: 'ʻE hā ʻo e gateway',
      gatewayUnavailableMessage: 'Fakapāono fōʻou ki te gateway ʻo muʻa ʻi muʻa ʻo e toe uta ʻo e MCP.',
      reloadedTitle: 'U toe uta e tools MCP',
      reloadedMessage: 'Ka angata ʻo e schema fōʻou ʻo e tools ki nā huringa fōʻou.',
      reloadFailed: 'U ta e toe uta ʻo e MCP',
      savedTitle: 'U fakatau ʻo e server MCP',
      savedMessage: name => `${name} e totonga hono hoko ki MCP toe hoko.`,
      newServer: 'Server fōʻou',
      reload: 'Toe uta ʻo e MCP',
      reloading: 'Kei toe uta...',
      emptyTitle: 'ʻE hā server MCP',
      emptyDesc: 'Add server stdio pe HTTP ʻo hoko atu ʻo e tools MCP.',
      disabled: "lelei'i",
      editServer: 'Edit sēva',
      name: 'নাম',
      serverJson: 'JSON sēva',
      remove: "Hiki'i",
      saveServer: 'Save sēva',
      test: 'Fakataue fakafekau',
      testing: 'Fakataue...',
      testOk: count => `Fakafekau — ${count} tūala${count === 1 ? '' : 's'} kuo ma'u`,
      testFailed: 'Kuo sole fakafekau',
      enableServer: name => `Fakafe'eleke ${name}`,
      disableServer: name => `Faka'osi ${name}`,
      serverEnabled: name => `Kuo fakaʻatā ${name} — ʻoku ngāue ki he ngaahi sēsoni foʻou.`,
      serverDisabled: name => `Kuo fakakiló ${name} — ʻoku ngāue ki he ngaahi sēsoni foʻou.`,
      toggleFailed: name => `Kuo sole hono fakafe'eleke ${name}`,
      tabServers: 'Sēva',
      tabCatalog: 'Lipu',
      catalogLoading: 'Kama jo e lipu MCP...',
      catalogLoadFailed: 'Lipu MCP li pakala kama jo',
      catalogEmpty: 'Lipu ala li lon.',
      catalogInstalled: 'Kama jo',
      catalogEnabled: 'Open',
      catalogNeedsInstall: 'Wile pali',
      catalogInstall: 'Kama jo',
      catalogInstalling: 'Kama jo...',
      catalogInstallStarted: name => `Kama jo e ${name}... li lon sinpin pi kama sin.`,
      catalogInstallFailed: name => `Pakala kama jo e ${name}`,
      catalogEnvPrompt: name => `${name} li wile e sona pi nasin pi pana sona`,
      catalogEnvRequired: 'Pana e ijo wile ale lawa pi kama jo.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} li open`,
      statusConnecting: 'Kama jo…',
      statusNeedsAuth: 'Wile sona pi nasin pi pana sona',
      statusError: 'Pakala',
      statusOff: 'Pini',
      allServers: 'Ilo sona ale',
      authenticatedTitle: 'Kama sona',
      authenticatedMessage: (server, count) => `${server}: ${count} ilo`,
      waitingForBrowser: 'Awen e ilo sona…',
      authenticate: 'Pana e sona pi nasin pi pana sona',
      unsavedConnect: 'Ala awen — awen e mcp.json tawa kama jo.',
      enableTool: tool => `Open e ${tool}`,
      disableTool: tool => `Pini e ${tool}`,
      noOutput: 'Ala ijo kama tan ni la.'
    },
    toolsets: {
      loadingConfig: 'kama jo e nasin',
      savedTitle: 'sona pini',
      savedMessage: key => `${key} li ante`,
      removedTitle: 'sona weka',
      removedMessage: key => `${key} li weka`,
      failedSave: key => `pakala pi pini e ${key}`,
      failedRemove: key => `Na'e 'ikai ke hiki ${key}`,
      failedReveal: key => `Na'e 'ikai ke fakaha ${key}`,
      removeConfirm: key => `Hiki ${key} mai he .env?`,
      set: 'Fakatu',
      notSet: "'Ikai fakatu",
      selectedTitle: "Na'e fili e feinga",
      selectedMessage: provider => `ʻOku moʻui ${provider}.`,
      failedSelect: provider => `Na'e 'ikai ke fili ${provider}`,
      failedLoad: "Na'e 'ikai ke uluaki e fakatuʻunga kafa",
      noProviderOptions: 'ʻIkai ha fili feinga mo e kafa ni — fakamoʻui pea moʻui ke mau he fakatuʻunga ʻoku ke mau.',
      noProviders: 'ʻIkai ha feinga ʻoku fiemaʻu mo e kafa niʻi.',
      ready: 'Siʻitia',
      needsSignIn: 'Teu ʻuhi',
      needsSetup: 'Teu fakatuʻunga',
      openamerIncluded: 'ʻUnga mo e ʻapi OpenAmer — ʻuhi ki he OpenAmer Portal ke fakamoʻui.',
      openamerAuthNeededTitle: 'ʻUhi ki he OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `Na'e vahevahe ${provider} ʻia ʻikai ke fakamoʻui ke ʻuhi koe ki he OpenAmer Portal.`,
      openamerAuthSignIn: 'ʻUhi',
      openamerAuthDoneTitle: 'U ʻOpenAmer Portal',
      openamerAuthDoneMessage: 'ʻOku moʻui ʻeni ou ʻapi tuʻu hifo.',
      openamerAuthFailed: 'ʻIkai ke maluʻi e ʻuhi ki he OpenAmer Portal',
      noApiKeyRequired: 'ʻIkai ke lava e kilo API.',
      postSetupHint: step =>
        `Teu fai e vahevahe taha (${step}) e tuʻu hifo ni. Moʻui ʻi he mašini ni — lava ke mau ha miniti.`,
      postSetupInstalledHint: "Na'e vahevahe. Fai pe 'oe fakatuʻunga pea ʻikai lelei ha meʻa.",
      postSetupRun: 'Fai fakatuʻunga',
      postSetupRerun: 'Fai pe fakatuʻunga',
      postSetupInstalled: "Na'e vahevahe",
      postSetupRunning: 'ʻOku fai e vahevahe…',
      postSetupStarting: 'ʻOku kamata…',
      postSetupCompleteTitle: 'Maluʻi e fakatuʻunga',
      postSetupCompleteMessage: step => `Na'e vahevahe ${step}.`,
      postSetupErrorTitle: 'Maluʻi e fakatuʻunga mo e hala',
      postSetupErrorMessage: step => `Sivi e tohi ${step}.`,
      postSetupFailed: step => `Na'e 'ikai ke fai e fakatuʻunga ${step}`,
      webSearchActive: backend => `Sivi: ${backend}`,
      webExtractActive: backend => `Hiki: ${backend}`,
      webCapabilityUnset: "'ikai fakatu",
      webUseForSearch: 'Faaohi ki he Sivi',
      webUseForExtract: 'Faaohi ki he Hiki',
      webUsedForSearch: 'Tuʻu hifo sivi',
      webUsedForExtract: 'Toʻo ʻa e konga ngāue mui',
      webCapabilitySelectedMessage: (provider, capability) =>
        `ʻOku tokangaʻi ʻe ${provider} ʻa e ${capability} ʻi he uepi he taimí ni.`,
      failedSelectCapability: provider => `ʻIkai lava ke fokotuʻu ʻa e ${provider}`,
      loadingModels: 'ʻOku uta ʻa e lisi ʻo e ngaahi sīpinga...',
      modelSectionTitle: 'Sīpinga',
      modelCount: count => `${count} sīpinga${count === 1 ? '' : 's'}`,
      modelInUse: 'Lolotonga ngāueʻaki',
      modelDefault: 'tuʻunga angamaheni',
      modelInactiveHint: 'ʻUluaki fili ʻa e ʻenisiní ni ke liliu hono sīpingá.',
      modelSelectedTitle: 'Kuo fili ʻa e sīpingá',
      modelSelectedMessage: model => `ʻOku ngāueʻaki ʻa e ${model} ki he ngaahi sēsini foʻoú.`,
      failedSelectModel: model => `ʻIkai lava ʻo fili ʻa e ${model}`,
      terminalBackend: {
        sectionTitle: 'ʻEnisini fakahoko',
        loading: 'Vakaiʻi ʻa e ngaahi ʻenisini fakahokó…',
        failedLoad: 'ʻIkai lava ʻo fakaheka ʻa e ngaahi ʻenisini tēminoló',
        ready: 'Mateuteu',
        needsSetup: 'Fiemaʻu ke fokotuʻutuʻu',
        unavailable: 'ʻIkai maʻu',
        inUse: 'ʻOku ngāueʻaki',
        selectedTitle: 'Kuo fili e polokalama ʻi muí',
        selectedMessage: backend =>
          `ʻOku fakahoko he taimí ni e ngaahi fekau ʻo e tauʻangá ʻo fou ʻi he ${backend}. ʻOku kaunga ki he ngaahi taimi ngāue foʻoú.`,
        failedSelect: backend => `ʻIkai lava ʻo fili e ${backend}`,
        needsSetupHint:
          'Te ke lava ʻo fili e polokalama ʻi mui ko ʻení he taimí ni — he ʻikai ngāue e ngaahi fekaú kae ʻoua kuo kakato hono fokotuʻutuʻú.'
      }
    },
    customEndpoints: {
      title: 'Ngaahi fakamutunga faʻu',
      delete: 'Tāmateʻi ʻa e fakamutunga',
      emptyTitle: 'ʻIkai ha ngaahi fakamutunga faʻu',
      emptyDesc: 'Fakahoʻo ha fakamutunga ʻoku feʻunga mo OpenAI ʻi lalo.',
      providerId: 'ID ʻo e tokotaha fakahoko',
      endpointUrl: 'URL ʻo e fakamutunga',
      defaultModel: 'Mītili tuʻuaki',
      apiKey: 'Kī API',
      useForNewChats: 'Fakaʻaongaʻi ki he ngaahi talanoa foʻou',
      discover: 'Tofutʻa mōlise',
      newEndpoint: 'Endpoint fōʻou'
    },
    computerUse: {
      checking: 'Nohioʻa Computer Use…',
      installHint: "Installahe i backend cua-driver ki lalo hiki 'o koe 'o kiʻi taki 'o 'ene mīkini.",
      screenRecording: 'Tohi fōʻoti',
      driverHealth: 'Mālōlō fōʻo driver',
      ready: "U taa Computer Use. Kole ki he agent ke tioʻatanga e app 'o faʻa hoko 'o click."
    },
    uninstall: {
      dangerZone: 'Vā fakatakataka',
      confirm: 'Fakamōlō e tōʻe',
      action: 'Tōʻe OpenAmer',
      guiTitle: 'Tōʻe Chat GUI pe',
      guiDesc: "Tōʻe e app desktop ni. E noho pe OpenAmer agent, 'o 'o config, mo e talanoa.",
      guiConsequence: "e Chat GUI desktop (e app ni mo 'ona data)",
      liteTitle: "Tōʻe GUI + agent, tauhi e 'aku data",
      liteDesc:
        'Tōʻe e app mo e OpenAmer agent, kae tauhi e config, talanoa, mo e nā fakapepau ki he reinstall ʻo kiʻi.',
      liteConsequence: 'e Chat GUI mo e OpenAmer agent (e config, talanoa, mo e nā fakapepau e tauhi)',
      fullTitle: 'Tōʻe kotoa',
      fullDesc:
        "Tōʻe e app, e agent, mo e data kotoa 'a e ʻekipa - config, talanoa, ngā mahina fokohia, fakapepau, log.",
      fullConsequence: "KOTOA - e Chat GUI, e OpenAmer agent, mo e config kotoa 'a ʻo, talanoa, fakapepau, mo log"
    },
    billingUi: {
      threshold: 'Fakatau',
      thresholdAria: 'Fakatau faka-hoko-hoko',
      reloadTo: 'Hoko atu ki',
      reloadToAria: "E ʻaue hoko atu 'o e faka-hoko-hoko",
      turnOffQuestion: 'Tukutuku e faka-hoko-hoko?',
      turnOff: 'Tukutuku',
      disable: 'Tukena',
      openVerification: 'Tohopeka pepa tauʻatāina',
      dismiss: 'Tāmate',
      waiting: 'Ke fai waiti ki he link tauʻatāina…',
      verifyToContinue: 'Tauʻatāina ke toe ʻalu',
      openPortal: 'Tohopeka portal',
      currentPlan: 'E palani ʻo e nōki',
      scheduled: 'E fakatokanga',
      downgrade: 'Fakafoʻi',
      backToBilling: 'Foki ki he totongi',
      plans: 'Palani',
      noPlans: 'ʻOku ʻaʻi ha palani ʻo e lolo ke fetuʻi ki he taimi nei.',
      tryAgain: 'Fakatatau ʻo hoko'
    },
    memoryProvider: {
      loadFailed: error => `ʻOku hoko ʻa e nga fakatonu ʻo e provider fakamanatu: ${error}`,
      retry: 'Fakatatau ʻo hoko',
      loading: 'Ke uta e nga fakatonu ʻo e provider fakamanatu...',
      settingsTitle: label => `${label} seti`,
      pillSet: label => `${label} seti`,
      pillUnset: label => `${label} seti kale`,
      fullConfig: 'Fakatonu lau...'
    }
  },
  starmap: {
    importMap: 'Importi atu ipe fakamanatu',
    importBtn: 'Whakatāhura',
    importEmpty: 'Tofetoki i code fakamanatu kei whakatāhura.',
    importedBadge: 'Fakamanatu fakaimporiti',
    resetToMine: 'Hoki ki he fakamanatu aku',
    title: 'Kalafi ʻo e Manatu',
    subtitle: (nodes, clusters) => `Taukei ʻe ${nodes} ʻi he faʻahinga ʻe ${clusters}`,
    close: 'Tāpuni ʻa e kalafi ʻo e manatu',
    refresh: 'Fakafoʻou',
    memory: 'Manatu',
    filterAll: 'Kotoa',
    filterUsed: 'Kuo ngāueʻaki',
    filterLearned: 'Kuo ako',
    viewGraph: 'Kalafi',
    loadFailed: 'ʻIkai lava ʻo uta ʻa e kalafi ʻo e manatu',
    loading: 'ʻOku uta…',
    emptyTitle: 'ʻOku teʻeki ako ha meʻa',
    emptyDesc: 'ʻI he langa ʻe OpenAmer ha ngaahi taukei mo e manatu ki hoʻo ngāue, te nau hā heni.',
    share: 'Vahevahe ʻa e mape',
    shareHint:
      'Hiki tatau ʻa e kouti ke vahevahe ʻa e mape ni, pe fakapipiki ha kouti ke uta. ʻOku kau ai pē ʻa e fokotuʻutuʻu, kae ʻikai ko e fakamatala ʻo hoʻo manatu pe taukei.',
    shareTitle: 'Fakahū / ʻave ki tuʻa ʻa e mape',
    sharePlaceholder: 'Fakapipiki ha kouti mape…',
    copy: 'Hiki tatau ʻa e kouti mape',
    copied: 'Kuo hiki tatau!',
    importSuccess: nodes => `Kuo uta ha mape ʻoku ʻi ai ʻa e ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Katati nga ʻagent',
    title: 'Fakatupu ʻakau',
    subtitle: 'Nga ʻactivity fakapito a nga subagent ki he turno ni.',
    emptyTitle: 'ʻAlu kei he subagent fakapito',
    emptyDesc: 'I he taimi e delegate ai he turno, na e stream nga ʻagent child i haʻu he hoko.',
    running: 'Tauhi',
    failed: 'ʻAho',
    done: 'ʻOtʻo',
    streaming: 'Kei stream',
    files: 'Nga faili',
    ageNow: 'inā',
    moreFiles: count => `+${count} faile kehe`,
    delegation: index => `Vahe ngāue ${index}`,
    workers: count => `Kau ngāue ʻe ${count}`,
    workersActive: count => `${count} lolotonga ngāue`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} lolotonga ngāue`,
    failedCount: count => `${count} taʻemālōlō`,
    toolsCount: count => `Meʻangāue ʻe ${count}`,
    filesCount: count => `Faile ʻe ${count}`,
    updatedAgo: age => `Fakatonutonu ${age}`,
    ageSeconds: seconds => `Sekoni ʻe ${seconds} kuo hili`,
    ageMinutes: minutes => `Miniti ʻe ${minutes} kuo hili`,
    ageHours: hours => `Houa ʻe ${hours} kuo hili`,
    ageDays: days => `ʻAho ʻe ${days} kuo hili`,
    durationSeconds: seconds => `Sekoni ʻe ${seconds}`,
    durationMinutes: (minutes, seconds) => `Miniti ʻe ${minutes} sekoni ʻe ${seconds}`,
    tokens: value => `Tōkeni ʻe ${value}`
  },
  commandCenter: {
    close: 'Katati e Pokopu Komodo',
    paletteTitle: 'Palette Komodo',
    back: 'Hoki',
    searchPlaceholder: 'Rapu i nga session, view mo action',
    goTo: 'E tau ki',
    goToSession: 'E tau ki he session',
    branches: 'Nga pakahi',
    commands: 'Nga komodo',
    commandCenter: 'Pokopu Komodo',
    appearance: 'Mata',
    settings: 'Nga tikanga',
    changeTheme: 'Hoki atu he tema',
    changeColorMode: 'Hoki atu he ʻmode ʻcolori…',
    pets: {
      title: 'Nga māmā',
      placeholder: 'Rapu i nga māmā…',
      loading: 'Kei uta e petdex gallery…',
      error: 'ʻOla ʻe ʻaʻi ki te reach ki te petdex gallery.',
      staleBackend: 'Tōʻo ʻo OpenAmer ki te nga māmā — ʻo e backend ia mua he ʻfeature ni.',
      empty: 'ʻAlu kei he māmā tau',
      turnOff: 'Tamate',
      turnOn: 'Turu',
      installed: 'Uta',
      generatedTag: 'Fakatupu',
      adoptFailed: 'ʻOla ʻe ʻaʻi ki te adopti e māmā na.',
      toggleFailed: 'ʻIkai lava ʻo fakamoʻui pe tāmateʻi ʻa e monumanu tauhi.',
      noneAvailable: 'ʻOku ʻikai ha monumanu tauhi — fili ha taha ʻi lalo ke fokotuʻu.'
    },
    sections: {
      maintenance: 'Tākanga',
      sessions: 'Ngā sesione',
      system: 'Sisitema',
      usage: 'Fakamahi'
    },
    sectionDescriptions: {
      maintenance: 'Makohilo, teu faki, kura, mo data memorii',
      sessions: 'Uta ki atu fokanga sesione',
      system: 'Tulaga, nga log, mo nga hokoʻo sisitema',
      usage: 'Faʻaktiviti tokoni, siul, mo ʻōgana i lokoʻa e taimi'
    },
    nav: {
      newChat: {
        title: 'Sesione foʻou',
        detail: 'Tohi sesione fou'
      },
      settings: {
        title: 'Ngā tikanga',
        detail: 'Tibuno OpenAmer desktop'
      },
      skills: {
        title: 'Ngā ʻamanatanga',
        detail: 'Ngā ʻōgana, nga meʻa fakaʻaʻoga, mo ngā serve MCP'
      },
      messaging: {
        title: 'Mēsiji',
        detail: 'Teboka Telegram, Slack, Discord, mo kehe atu'
      },
      artifacts: {
        title: 'Ngā kāinga',
        detail: 'Fakaʻawara i nga meʻa hoko'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Pane sesione',
        detail: 'Uta, pinia, mo fokanga sesione'
      },
      system: {
        title: 'Pane sisitema',
        detail: 'Tulaga gateway, nga log, toe hoko/fakafoʻou'
      },
      usage: {
        title: 'Pane fakamahi',
        detail: 'Faʻaktiviti tokoni, siul, mo ʻōgana'
      }
    },
    providerNavigate: 'Taumuʻa',
    providerSessions: 'Ngā sesione',
    refresh: 'Fakafoʻou',
    refreshing: 'Fakafoʻou ana...',
    noResults: 'ʻEiki ha hokifituli.',
    pinSession: 'Pinia sesione',
    unpinSession: 'Ave pin sesione',
    exportSession: 'Export sesione',
    deleteSession: 'Tōmateʻa sesione',
    noSessions: 'ʻEiki ha sesione foʻou.',
    gatewayRunning: 'E rere ʻa e gateway mēsiji',
    gatewayStopped: 'E tuʻa ʻa e gateway mēsiji',
    restartGateway: 'Toe hoko ʻa e gateway',
    gatewayRestartFailed: 'Hiki atu ʻa e gateway kíla.',
    updateOpenAmer: 'Fakafoʻou OpenAmer',
    actionRunning: 'e rere',
    actionDone: 'Ua oti',
    actionFailed: 'Kininuhou',
    actionStartedWaiting: "Kataki 'i, ke talitali ki he status...",
    loadingStatus: 'E loading status...',
    recentLogs: 'Logs talu ai',
    noLogs: "Koe 'aki logs.",
    statSessions: 'Sesioni',
    statApiCalls: 'Calls API',
    statTokens: 'Tokens ki mua/loto',
    statCost: 'Kos tokalahi',
    loadingUsage: 'E loading usage...',
    retry: 'Folo mai',
    dailyTokens: "Tokens 'a 'aho",
    input: 'Ki mua',
    output: 'Ki tua',
    noDailyActivity: "Koe 'aki activity 'a 'aho.",
    topModels: 'Models sili',
    noModelUsage: "Koe 'aki faka'uses models.",
    topSkills: 'Skills sili',
    noSkillActivity: "Koe 'aki faka'uses skills.",
    logFile: 'Failu log',
    logSearchPlaceholder: 'Filter lines log...',
    maintenance: {
      runOps: 'Fakatau fakahoko',
      doctor: 'Fakahoko doctor',
      doctorDesc: 'Fakatatau ki he install, config mo providers',
      securityAudit: "Faka'ohungia",
      securityAuditDesc: 'Skani config mo skills ki he settings danger',
      backup: 'Fakatupu backup',
      backupDesc: 'Fakapulu config, memories, skills mo sesioni',
      debugShare: 'Share fakamohi',
      debugShareDesc:
        "Upload atu 'o report mo logs 'o hoki 'i mea tofi, kae 'o fa'ohofia 'a nga link (e fa'auto-delete 'i he 6h)",
      debugShareRunning: "E upload atu 'o report fakamohi...",
      debugShareLinks: 'Nanga fakahoko',
      debugShareFailed: "Kininuhou 'o nanga fakamohi",
      copyLink: 'Tohi atu he link',
      linkCopied: 'E tohi atu he link',
      curator: 'Kuratora skill',
      curatorDesc: "Fakatau'otonga 'i 'otu e faka'anga skills kuo fakatukinga 'e agent",
      curatorPaused: 'Tūmatani',
      curatorActive: 'Hoā',
      curatorDisabled: 'Kiketo',
      curatorNeverRan: 'ʻIkea hoko ʻa',
      pause: 'Tā',
      resume: 'Toe hoko',
      runNow: 'Rūn mai',
      memoryData: 'Fakamōhio',
      memoryDataDesc: 'Ngā fakamōhio tauʻatāina kua hoko ki he sesione koto ʻo e.',
      builtinMemory: 'Tauʻatāina',
      memoryFile: 'Fakamōhio ʻo makatōlo (MEMORY.md)',
      userFile: 'Fakamōhio ʻo makatōlo ʻo e ʻekea (USER.md)',
      empty: 'Tuʻempty',
      resetMemory: 'Toe seti fakamōhio',
      resetUser: 'Toe seti fakamōhio ʻo makatōlo ʻo e ʻekea',
      resetAll: 'Toe seti fakahoʻoko',
      resetFailed: 'ʻIkea hoko ʻo e toe seti fakamōhio',
      running: 'ʻO lolotonga...',
      viewLog: 'Tauku fokouga',
      curatorLastRun: when => `Faka'osi ${when}`,
      memoryProvider: name => `Provider 'oku fa'a: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Hiki'i ${target}? 'E 'ikai lava 'o toe fakafoki.`,
      resetDone: files => `Kuo hiki'i ${files}.`,
      actionStarted: name => `${name} kuo kamata — ʻoku muimui ki he log...`,
      actionFailed: name => `${name} naʻe ʻikai lava ke kamata`
    },
    startInBranch: branch => `Talanoa foʻou ʻi ${branch}`,
    generatePet: {
      title: 'Faʻu ha monumanu tauhi',
      placeholder: 'Fakamatalaʻi ha monumanu tauhi ke faʻu…',
      promptHint: 'Tohi ha fakamatala, pea lomiʻi ʻa e Hū ke faʻufaʻu ha fōtunga ʻe fā.',
      readyHint: 'Lomiʻi ʻa e Hū ke faʻufaʻu ha fōtunga ʻe fā mei hoʻo fakamatala.',
      generate: 'Faʻu',
      generating: 'ʻOku faʻu…',
      retry: 'Toe feinga',
      hatch: 'Fakafoa',
      spawning: 'ʻOku fakatupu…',
      hatching: 'ʻOku fakafoa hoʻo manu tauhi…',
      hatchingSub: 'ʻOku fakaake ia…',
      hatched: 'Kuo foa!',
      hatchRow: (_state, done, total) => `ʻOku tā ʻa e ʻīmisi ${done} ʻo e ${total}…`,
      hatchComposing: 'ʻOku fakatahatahaʻi…',
      hatchSaving: 'Meimei ʻosi…',
      namePlaceholder: 'Fakahingoa hoʻo manu tauhi',
      staleBackend: 'Fakafoʻou ʻa OpenAmer ke faʻu ha fanga monumanu tauhi.',
      backgroundHint: 'Te ke lava ʻo tāpuni eni — ʻe fakahā atu ʻe OpenAmer ʻi heʻene ʻosi.',
      slowProviderHint: 'ʻE lava ke lau miniti eni',
      remix: 'Toe faʻu',
      remixConfirmTitle: 'Toe faʻu ʻa e fōtunga ko eni?',
      remixConfirmBody:
        'ʻE faʻu ha ngaahi sipinga fakaangaanga foʻou ʻo kamata mei he sipinga ko eni. ʻE lava ke lau miniti.',
      genericError: 'Naʻe ʻikai lava ʻo faʻu — toe feinga pe fili ha fokotuʻu.',
      referenceImageTooLarge: 'ʻOku fuʻu lahi ʻa e ʻīmisi fakataʻitaʻí. Ngāueʻaki ha ʻīmisi siʻi hifo he 16 MB.',
      referenceImageInvalid:
        'Naʻe ʻikai lava ʻo lau ʻa e ʻīmisi fakataʻitaʻi ko iá. ʻAhiʻahi ha PNG, JPG, WebP, pe GIF.',
      adopt: 'Ohi',
      startOver: 'Toe kamata'
    },
    installTheme: {
      title: 'Fokotuʻu ha fōtunga…',
      pageTitle: 'Fokotuʻu e fōtunga',
      placeholder: 'Kumi ʻi he Māketi VS Code...',
      loading: 'Kumi ʻi he Māketi...',
      error: 'ʻIkai lava ʻo fetuʻutaki ki he Māketi.',
      empty: 'ʻIkai ha fōtunga ʻoku tatau.',
      install: 'Fokotuʻu',
      installing: 'ʻOku fokotuʻu...',
      installed: 'Kuo fokotuʻu',
      installs: count => `${count} ngaahi fokotuʻu`
    },
    settingsFields: 'Ngaahi malaʻe ʻo e fokotuʻutuʻu',
    mcpServers: 'Ngaahi sēva MCP',
    archivedChats: 'Ngaahi pōtalanoa kuo tuku tauhi',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Session 'oku fa'a ${count}`,
    days: count => `${count}ʻaho`,
    actualCost: cost => `mo'oni ${cost}`,
    noUsage: period => `Hē 'ikai faka'a 'i he ${period} 'ahō kei tu'u.`,
    actions: count => `${count} ngāue`,
    logLevel: 'Fokotu'
  },
  messaging: {
    search: 'Tali ʻo e feohitaki...',
    loading: 'Te uta e ngā platform feohitaki...',
    loadFailed: 'ʻIkea uta e ngā platform feohitaki',
    states: {
      connected: 'Ua fakatokanga',
      connecting: 'ʻO fakatokanga',
      disabled: 'Kiketo',
      fatal: 'Hē',
      gateway_stopped: 'Ua tau e tautāvara feohitaki',
      not_configured: 'Mandatō ʻo teute',
      pending_restart: 'Mandatō ʻo toe fakahoko',
      retrying: 'ʻO toe fai',
      startup_failed: 'ʻIkea hoko ʻo e fakahoko'
    },
    unknown: 'ʻI ʻo e',
    hintPendingRestart: 'Toe fakahoko ʻo e tautāvara feohitaki mei he tuʻu fokamōhio kia fakatahi ʻe he fetokanga ni.',
    hintGatewayStopped: 'Tohia e tautāvara feohitaki mei he tuʻu fokamōhio kia fakatokanga.',
    credentialsSet: 'Ua seti nā tiketi setifika',
    needsSetup: 'Mandatō ʻo teute',
    gatewayStopped: 'Ua tau e tautāvara feohitaki',
    getCredentials: 'Retrieve nā tiketi setifika',
    openSetupGuide: 'Tohi ʻo e tohi fokateute',
    required: 'Mandatō',
    recommended: 'Fokai ʻo kapau',
    advanced: count => `Madvanced (${count})`,
    noTokenNeeded:
      "Hē 'ikai fiema'u ha token 'i heni 'a e platform ko 'ení. Faka'a e setup guide 'i he 'olunga, pea fakafe'eleke 'ia ki lalo.",
    enabled: 'Fakaʻatā',
    disabled: 'Taʻofi',
    unsavedChanges: "Fetongi 'oku 'ikai save",
    saving: 'Te taki...',
    saveChanges: 'Save fetongi',
    saved: 'Kuo save',
    replaceValue: "Soli 'a e value 'oku 'i ai",
    openDocs: "Faka'osi docs",
    clearField: key => `Faka'ao ${key}`,
    enableAria: name => `Fakafe'eleke ${name}`,
    disableAria: name => `Faka'osi ${name}`,
    platformEnabled: name => `${name} kuo fakaʻatā`,
    platformDisabled: name => `${name} kuo taʻofi`,
    restartToApply: "Ko e fetongi ko 'ení 'e hoko hili ha restart 'o e gateway.",
    setupSaved: name => `${name} kuo seivi e fokotuʻu`,
    restartToReconnect: "Ko e credentials fo'ou 'e hoko hili ha restart 'o e gateway.",
    keyCleared: key => `${key} kuo fakamaʻa`,
    setupUpdated: name => `${name} kuo fakafoʻou e fokotuʻu.`,
    failedUpdate: name => `Kuo sole hono update ${name}`,
    failedSave: name => `Kuo sole hono save ${name}`,
    failedClear: key => `Kuo sole hono faka'ao ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: "Tohu o'e bot",
        help: "Create ha bot mo @BotFather, pea paste 'a e token 'oku ne foaki atu.",
        placeholder: "Fa'apasi tohu o'e bot o Telegram"
      },
      TELEGRAM_ALLOWED_USERS: {
        label: "User ID 'o Telegram 'oku faka'atā",
        help: "Fakafe'eleke. Numeric ID 'oku vahevahe 'aki ha comma mei he @userinfobot. Kapau 'oku 'ikai, 'e lava 'o DM 'a e tokotaha kotoa 'a ho bot."
      },
      TELEGRAM_PROXY: {
        label: "URL o'e taufi",
        help: "Nā fokonu 'o networks ke 'oku blocka Telegram."
      },
      DISCORD_BOT_TOKEN: {
        label: "Tohu o'e bot",
        help: "Fakasi se 'application 'i he Discord Developer Portal, faka bot, 'o hoko fa'apasi 'o 'ona tohu."
      },
      DISCORD_ALLOWED_USERS: {
        label: "ID o'oa ʻōlelo a Discord ʻe ʻa e faka'ata",
        help: "Fokotu. ID o'oa ʻōlelo a Discord ʻe ʻa e tu'ulu'i 'i he koma."
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Fōfō style',
        help: 'first, all, pe off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: "Tukena 'o ʻōlelo kotoa o Discord",
        help: "Development faka'otu. 'A e hoko 'o ka 'oku monu, 'e fa'ea 'e lalo 'o e bot 'a e DM 'i he 'atā 'i he allowlist."
      },
      DISCORD_HOME_CHANNEL: {
        label: "ID o'e channel fō",
        help: "Channel 'o hoko 'o e bot 'a e ngaahi mōhio (faka'anga cron, fakamanatu)."
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: "Vaka o'e channel fō",
        help: "Vaka faka'ata 'o e channel fō 'i he ngaahi log mo faka'anga status."
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: "Tukena 'o ʻōlelo kotoa o iMessage",
        help: "'A e hoko 'o ka 'oku monu, tā'ea 'a e allowlist o BlueBubbles."
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: "Tukena 'o ʻōlelo kotoa o Mattermost"
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Channel fō'
      },
      QQ_ALLOW_ALL_USERS: {
        label: "Tukena 'o ʻōlelo kotoa o QQ"
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Channel fō o QQ',
        help: "Channel pe group fokotu 'o e faka'anga cron."
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: "Vaka o'e channel fō o QQ"
      },
      SLACK_BOT_TOKEN: {
        label: "Tohu o'e bot o Slack",
        help: "Tukuna 'a e tohu o'e bot 'i he OAuth & Permissions 'a hoko 'i he installa 'o 'o Slack app.",
        placeholder: "Fa'apasi tohu o'e bot o Slack"
      },
      SLACK_APP_TOKEN: {
        label: "Tohu o'e app o Slack",
        help: "Tukuna 'a e tohu app-level 'o hoko 'o fi 'o Socket Mode.",
        placeholder: "Fa'apasi tohu o'e app o Slack"
      },
      SLACK_ALLOWED_USERS: {
        label: "ID o'oa ʻōlelo a Slack ʻe ʻa e faka'ata",
        help: "Fokotu. ID o'oa ʻōlelo a Slack ʻe ʻa e tu'ulu'i 'i he koma."
      },
      MATTERMOST_URL: {
        label: "URL o'e server",
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: "Tohu o'e bot"
      },
      MATTERMOST_ALLOWED_USERS: {
        label: "ID o'oa ʻōlelo ʻe ʻa e faka'ata",
        help: "Fokotu. ID o'oa ʻōlelo a Mattermost ʻe ʻa e tu'ulu'i 'i he koma."
      },
      MATRIX_HOMESERVER: {
        label: "URL o'e homeserver",
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: "Tohu faka'ata"
      },
      MATRIX_USER_ID: {
        label: "ID o'oa ʻōlelo o'e bot",
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: "ID o'oa ʻōlelo a Matrix ʻe ʻa e faka'ata",
        help: "Fokotu. ID o'oa ʻōlelo ʻe ʻa e tu'ulu'i 'i he koma 'i he fōmu @user:server."
      },
      SIGNAL_HTTP_URL: {
        label: "URL o'e bridge o Signal",
        placeholder: 'http://127.0.0.1:8080',
        help: "URL o'e bridge REST signal-cli 'o lolotu."
      },
      SIGNAL_ACCOUNT: {
        label: 'Fono number',
        help: "Ko e number 'o fa'ahau 'i he signal-cli bridge 'o 'o."
      },
      SIGNAL_ALLOWED_USERS: {
        label: "ʻŌlelo a Signal ʻe ʻa e faka'ata",
        help: "Fokotu. Faka'ilo a Signal ʻe ʻa e tu'ulu'i 'i he koma."
      },
      WHATSAPP_ENABLED: {
        label: "Tukena 'o e bridge o WhatsApp",
        help: "'E fokotu 'i he toggle 'o lalo. Tuku 'i he 'atā 'o kapau 'e 'ikai ke 'ilo 'e koe 'o e fi."
      },
      WHATSAPP_MODE: {
        label: "Fō mode o'e bridge"
      },
      WHATSAPP_ALLOWED_USERS: {
        label: "ʻŌlelo a WhatsApp ʻe ʻa e faka'ata",
        help: "Fokotu. Fono number pe ID o WhatsApp ʻe ʻa e tu'ulu'i 'i he koma."
      }
    },
    platformIntro: {}
  },
  webhooks: {
    deliverOptions: {
      email: 'Imeili',
      github_comment: 'Komenti GitHub',
      log: 'Lau',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    search: 'Rapu webhooks...',
    loading: 'Te uta webhooks...',
    loadFailed: "'E hoko 'o ka 'ikai ʻa e uta 'a e webhooks",
    subscriptions: (count: number) => `Ngaahi fakatau (${count})`,
    hint: "'E faka'otu 'a e ngaahi fakatau 'i he hot-reload 'a hoko 'i he receiver 'o lolotu. 'E faka'ē'ata 'a e ngaahi fakatau kuo 'tatā 'i he ngaahi me'a 'o hoko mai.",
    empty: "'O 'i fa'ahau 'a e webhook subscriptions.",
    disabledTitle: "Webhook receiver kuo 'fakatono",
    disabledBody:
      'ʻO nā webhook ʻo ia ʻo nā pae gateway ʻo ia. E hoko ʻo koe kia koe ki he fai ʻo nā mea HTTP hoko mai; ʻo nā kanal pōfakapā ʻo ia ʻo fakatatau ʻa e subscription ki he Telegram, Discord, Slack, pe ʻo ha kanal ʻo hoko.',
    enable: 'Hoko ʻo nā webhook',
    enabling: 'E hoko...',
    enabled: (name: string) => `Fakaʻaonga: "${name}"`,
    disabled: (name: string) => `Ta'ota'o: "${name}"`,
    enableRow: 'Hoko',
    disableRow: 'Kā hoko',
    delete: 'Tētē',
    deleting: 'E tētē...',
    deleted: 'U tētē ʻo webhook',
    deleteTitle: 'Tētē ʻo webhook',
    deleteDescPrefix: 'E hoko ʻo ia kia tētē lilo ʻo ',
    deleteDescSuffix: '. Eci tacikonzyeki kubwezesyegwa.',
    deleteFailed: (name: string) => `Kwalepwa kufufuta "${name}"`,
    toggleFailed: (name: string) => `Kwalepwa kucinja "${name}"`,
    newSubscription: 'Kulembela kupya',
    restarting: 'Gateway iri kutandika kabili...',
    restartNeeded: 'Webhooks zilatolwa, pe Gateway iyanda kutandika kabili kuti receiver ibe online.',
    restartGateway: 'Tandika Gateway kabili',
    restartingGateway: 'Kutandika kabili...',
    restartFailed: (detail: string) => `Kwalepwa kutandika kabili Gateway${detail}`,
    enabledRestarting: 'Webhooks zatolwa; Gateway iri kutandika kabili...',
    all: '(zyonse)',
    deliverOnly: 'kutuma fye',
    createdTitle: 'Kulembetsa kwapangidwa',
    createdSecretHint: 'Kopa chinsinsi nsonu — chilangidwa kamwi basi.',
    webhookUrl: 'URL ya webhook',
    secretOnce: 'Chinsinsi (chilangidwa kamwi)',
    done: 'Kwatha',
    fieldName: 'Zina',
    fieldNamePlaceholder: 'mwachitsanzo: github-push',
    fieldDescription: 'Malongosoledwe',
    fieldDescriptionPlaceholder: 'Nchito ya webhook iyi (mukafuna)',
    fieldEvents: 'Zochitika',
    fieldEventsPlaceholder: 'Zolekana ndi koma, siyani chopanda kanthu kuti zonse',
    fieldSkills: 'Maluso',
    fieldSkillsPlaceholder: "aka 'skills' 'o e comma (fakatongau)",
    fieldDeliver: 'Tukuna ki',
    fieldDeliverOnly: 'Tukuna e payload pe',
    fieldPrompt: 'Fakamoeʻo',
    fieldPromptPlaceholder: "Tohutohu ki feila 'o e webhook 'a (fakatongau)",
    nameRequired: 'E faianga koe',
    create: 'Hokohi',
    creating: 'Hokohi...',
    created: 'Hokohi',
    createFailed: (detail: string) => `Kuo sole ʻa e faʻu: ${detail}`,
    copy: 'Kopi'
  },
  profiles: {
    close: 'Katakoi nga profili',
    nameHint: 'Nga tauhi loma, noma, hyphen, me underscore. Me timata ki he tauhi noma.',
    title: 'Nga profili',
    search: 'Rapu i nga profili...',
    loading: 'Ke uta nga profili...',
    newProfile: 'Profili hou',
    allProfiles: 'Nga profili katoa',
    showAllProfiles: 'Runa nga profili katoa',
    manageProfiles: 'Whakapule i nga profili…',
    color: 'Ngāpō…',
    autoColor: 'Auno',
    noProfiles: 'Kāore anō he profili.',
    selectPrompt: 'Kōwhiri mai he profili ki te kite i āna tātai.',
    refresh: 'Whakaou nga profili',
    refreshing: 'Ke whakaou nga profili',
    default: 'tautoko',
    env: 'tikarite',
    defaultBadge: 'Tautoko',
    rename: 'Hoki inga',
    renameMenu: 'Hoki inga…',
    editSoul: 'Whakaputa SOUL.md…',
    copySetup: 'Tā fokupu',
    copying: 'Ke tā...',
    modelLabel: 'Etau',
    skillsLabel: 'Ngā taumahi',
    notSet: 'Kāore i tau',
    soulDesc: 'Ko nga tohutohu prompt-a o te ngākau me nga tohutohu persona kua whakaputa ki tēnei profili.',
    soulOptional: 'heahea',
    soulPlaceholderCloned: 'fakatau',
    soulPlaceholderEmpty: 'Kāore anō he mea',
    unsavedChanges: 'Nga huringa takahi i runga',
    loadingSoul: 'Ke uta SOUL.md...',
    emptySoul: 'SOUL.md kāore anō he mea — taitai ki te tuhi i te persona...',
    saving: 'Ke penapena...',
    saveSoul: 'Penapena SOUL.md',
    deleteTitle: 'Hohole i te profili?',
    deleteDescPrefix: 'Ka hoko tenei ki te hohole i te',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Sui ki he ${name}`,
    actionsFor: name => `Ngā ngāue ki he ${name}`,
    colorFor: name => `Koloa ki he ${name}`,
    setColor: color => `Fakaʻaau koloa ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Ko e system prompt / persona ki he profile ko ʻení.
Tuku ke ʻono ke hoko ʻa e ${mode} default.`,
    deleteDescMid: " ka remove 'a ",
    deleteDescSuffix: " 'o e fekitu. 'O e 'a e fa'a fa'ohia.",
    deleting: 'Tōmō...',
    createDesc: "Ko e profile 'o e tu'unga 'a OpenAmer 'o e 'otauta: config, skills, mo SOUL.md 'o e tu'unga.",
    nameLabel: "Fakamo'ui",
    cloneFrom: 'Cloni mai mei',
    cloneFromNone: "Ko e 'ata (tukuea)",
    cloneFromDesc: "E fakakopii e config, skills, mo SOUL.md mei e profile 'a e puna 'a e fili.",
    cloneFromDefault: 'Cloni mai mei e fakatongau',
    cloneFromDefaultDesc: "Kopii e config, skills, mo SOUL.md mei e profile 'o e fakatongau 'o koe.",
    invalidName: hint => `Hala ʻa e ngoa. ${hint}`,
    nameRequired: 'E faianga koe.',
    creating: 'Hokohi...',
    createAction: 'Hokohi profile',
    renameTitle: "Faka'otinaki profile",
    renameDescPrefix: "Ko e faka'otinaki 'e ngaohi e fekitu 'o e profile mo e nga script 'o e wrapper 'i ",
    renameDescSuffix: '.',
    newNameLabel: "Fakamo'ui fo'ou",
    renaming: "Faka'otinaki...",
    created: 'Hokohi e profile',
    renamed: "Faka'otinaki e profile",
    deleted: 'Tōmō e profile',
    setupCopied: "Kopii e feila 'o e setup",
    soulSaved: 'Tiaki e SOUL.md',
    failedLoad: "Hokohi fakamole 'a e load e nga profile",
    failedDelete: "Hokohi fakamole 'a e tōmō e profile",
    failedCopy: "Hokohi fakamole 'a e kopii e feila 'o e setup",
    failedLoadSoul: "Hokohi fakamole 'a e load e SOUL.md",
    failedSaveSoul: "Hokohi fakamole 'a e tiaki e SOUL.md",
    failedCreate: "Hokohi fakamole 'a e hokohi e profile",
    failedRename: "Hokohi fakamole 'a e faka'otinaki e profile"
  },
  cron: {
    promptRequired: 'E fai ʻe prompt.',
    promptScheduleRequired: 'E fai ʻe prompt mo schedule.',
    scheduleRequired: 'E fai ʻe schedule.',
    scriptOnlyEditHint: 'Job script-fōó niʻo (kai fai ʻe AI prompt). Job id:',
    saveChanges: 'Fakatau ʻe ngā mea ʻi hoko',
    createAction: 'Lohi ʻe cron',
    tabs: {
      jobs: 'Ngā job',
      blueprints: 'Ngā blueprint'
    },
    blueprints: {
      tab: 'Ngā blueprint',
      startFrom: 'Kam mai ki',
      custom: 'Taʻe fokai',
      subtitle: 'Ngā automation fakatau',
      dialogDesc: 'Fakaʻono ʻe ngā mea ʻi loko, peá kiʻi fakatatau.',
      scheduleIt: 'Fakatatau',
      scheduling: 'Ke fakatatau ana...',
      scheduled: 'Ua fakatatau ʻe blueprint',
      loading: 'Ke loloi ʻe ngā blueprint...',
      failedLoad: 'Hiki ʻe ngā blueprint',
      emptyTitle: 'Kā ʻe ha blueprint',
      emptyDesc: 'Kā ʻe ha blueprint automation e fai ana ki muʻa backend.'
    },
    close: 'Katakata e cron',
    title: 'Nga mahina fakatokanga',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Rapu e nga mahina cron...',
    loading: 'E load e nga mahina cron...',
    states: {
      enabled: 'mafai',
      scheduled: 'fakatokanga',
      running: 'fakataukala',
      paused: 'fakatūmā',
      disabled: 'mafasi',
      error: 'hoko',
      completed: 'hokitani'
    },
    deliveryLabels: {
      local: "E desktop 'a",
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imeli'
    },
    scheduleLabels: {
      daily: 'Ao pe',
      weekdays: "Nga 'aho 'o e pule",
      weekly: 'Ta ʻu',
      monthly: 'Kaveingau',
      hourly: 'Hauora',
      'every-15-minutes': 'Hama’i 15 miniti',
      custom: 'Chakusala'
    },
    scheduleHints: {
      daily: 'Hama’i he ‘aho kotoa kimu’a he 9:00 AM',
      weekdays: 'Sēseku ki he Vaiulu’i he 9:00 AM',
      weekly: 'Hama’i he Sēseku kotoa he 9:00 AM',
      monthly: 'Ko e ‘aho ‘umutā’u ‘o e kaveingau kotoa he 9:00 AM',
      hourly: 'He kamata’anga ‘o e hauora kotoa',
      'every-15-minutes': 'Hama’i 15 miniti',
      custom: 'Sintaksi ‘a e cron pe lea faka-masino'
    },
    days: {
      '0': '‘Ahatupulu',
      '1': 'Sēseku',
      '2': 'Tūisēku',
      '3': 'Vaiulu’i',
      '4': 'Vaiemo’oni',
      '5': 'Vaiapulu',
      '6': 'Sātuletu',
      '7': '‘Ahatupulu'
    },
    dayFallback: value => `‘aho ${value}`,
    everyDayAt: time => `Hama’i he ‘aho kotoa he ${time}`,
    weekdaysAt: time => `‘Aho fai-ngāue he ${time}`,
    everyDayOfWeekAt: (day, time) => `Hama’i he ${day} he ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Kaveingau he ‘aho ${dayOfMonth} he ${time}`,
    topOfHour: 'He kamata’anga ‘o e hauora kotoa',
    everyHourAt: minute => `Hama’i he hauora kotoa he :${minute}`,
    newCron: 'Cron fo’ou',
    emptyDescNew:
      'Sēfutu’i ha prompt ke ‘otu’u he expression ‘a e cron. Te’ene OpenAmer ke fakahoko ia pea tuku ‘a e ngaahi founga ki he potu ko ‘etai koe fo’i.',
    emptyDescSearch: 'ʻOku tau faka’ali’ali ha kōfē faka-search ‘oku lahi ange.',
    emptyTitleNew: '‘Oku ‘ikai ha ngāue kuo sēfutu’i',
    emptyTitleSearch: '‘Oku ‘ikai ha fetu’u',
    last: 'Kutofia:',
    next: 'Hoko mai:',
    noRuns: '‘Oku ‘ikai ha fakahoko',
    manage: 'Pule’anga',
    showRuns: 'Faka’ali’ali fakahoko',
    hideRuns: 'Fufū fakahoko',
    runHistory: 'Hakenga fakahoko',
    actionsFor: title => `Ngāue ki he ${title}`,
    actionsTitle: 'Ngāue ‘a e cron job',
    resume: 'Fakafe’ake cron',
    pause: 'Faka’u cron',
    resumeTitle: 'Fakafe’ake',
    pauseTitle: 'Imika',
    triggerNow: 'Fakahoko ‘o’u',
    edit: 'Fakalele ʻae cron',
    deleteTitle: 'Mukua ‘a e cron job?',
    deleteDescPrefix: 'Ko e me’a ‘eni te ne mukua ‘a e ',
    deleteDescSuffix: ' ‘aupito. Te ne tū vave.',
    deleting: 'Mukua...',
    resumed: 'Kuo fakafe’ake e cron',
    paused: 'Kuo faka’u e cron',
    triggered: 'Kuo fakahoko e cron',
    deleted: 'Kuo mukua e cron',
    created: 'Kuo fakatupu e cron',
    updated: 'Kuo update e cron',
    failedLoad: 'Kuo sese ‘a e load ‘o e cron jobs',
    failedUpdate: 'Kuo sese ‘a e update ‘o e cron job',
    failedTrigger: 'Kuo sese ‘a e trigger ‘o e cron job',
    failedDelete: 'Kuo sese ‘a e mukua ‘o e cron job',
    failedSave: 'Kuo sese ‘a e save ‘o e cron job',
    editTitle: 'Fakalele ʻae ngaue cron',
    createTitle: 'Konga cron foʻou',
    editDesc:
      'Fakafoʻou ʻa e polokalama, meʻa fakaaliʻi, pe taʻaki. ʻE fakaaau ʻa e liliu ki he taimi faka-run houʻeʻia.',
    createDesc:
      'Polokalamaʻi ha meʻa fakaaliʻi ke ne run fakaʻotometiki. Fakaʻaongaʻi ʻa e syntax cron pe ko ha fuakava fakamaʻomaʻa hangē ko e "heti 15 miniti".',
    nameLabel: 'Hingoa',
    namePlaceholder: 'Fakaaliʻi ki he pongipongi',
    promptLabel: 'Fakahinohino',
    promptPlaceholder:
      'Fakamamaʻaʻi hoku Slack threads ʻoku ʻikai toe lau pea imē-aki mai ʻa e 5 ʻoku mahuʻinga taha...',
    frequencyLabel: 'Faka-frequency',
    deliverLabel: 'Fakafeʻataki ki',
    deliverNeedsHomeChannel: "fakataha 'e he channel 'api mu'a",
    modelLabel: 'Sīpinga',
    modelDefault: "Fakataha (modeli 'ulunga)",
    customScheduleLabel: 'Polokalama custom',
    customPlaceholder: '0 9 * * * pe ko e ʻaho faka-ngāue ki he 9am',
    customHint: 'Cron expression, pe ko ha fuakava hangē ko e "heti hola" pe "ʻaho faka-ngāue ki he 9am".',
    optional: "Koe 'ikai lava",
    runOk: 'Sai',
    runFailed: "Na'e 'ikai ke lava"
  },
  artifacts: {
    search: 'Sērisi ʻe ngā artifact...',
    refresh: 'Fakahou ʻe ngā artifact',
    refreshing: 'Ke fakahou ana ʻe ngā artifact',
    indexing: 'Ke pakahi ʻe ngā artifact ʻo nga session tō recently',
    tabAll: 'Katoa',
    tabImages: 'Ngā ata',
    tabFiles: 'Ngā failo',
    tabLinks: 'Ngā fekitai',
    noArtifactsTitle: 'Kā ʻe ha artifact',
    noArtifactsDesc: 'Ka ʻappear ʻe ngā ata kuo fakatau mo ngā failo ʻi loko ʻo feʻunga koe session.',
    failedLoad: 'Hiki ʻe ngā artifact',
    openFailed: 'Hiki ʻe hokulu',
    itemsImage: 'ngā ata',
    itemsLink: 'ngā fekitai',
    itemsFile: 'ngā failo',
    itemsGeneric: 'ngā mea',
    zero: '0',
    colTitleLink: 'ʻOtonga fekitai',
    colTitleFile: 'Hingo',
    colTitleDefault: 'ʻOtonga / hingo',
    rangeOf: (start, end, total) => `${start}-${end} nge ${total}`,
    goToPage: (itemLabel, page) => `ʻAlu ki he peysa ${itemLabel} ${page}`,
    colLocationLink: 'URL',
    colLocationFile: 'Ala',
    colLocationDefault: 'Fotu',
    colSession: 'Ngaahi',
    kindImage: 'siumu',
    kindFile: 'faili',
    kindLink: "fevahevahe'aki",
    chat: 'Talanoa',
    copyUrl: 'Kopi URL',
    copyPath: 'Kopi path'
  },
  sidebar: {
    projects: {
      noBranches: "E'ioha kau faka'ohoa hoko 'i",
      removeWorktree: "Tō e tofi faka'ohoa",
      removeWorktreeFailed: "Mahitani 'o tō e tofi faka'ohoa (ngaahi 'i koomiti?)",
      removeWorktreeConfirm:
        "Tō e mai 'i git (hoko 'o e tāufa'āfutau 'o e tofi faka'ohoa; e nofo 'i e faka'ohoa), pe 'o kapo 'a e lane mai 'i e tālikepo pe ka tū noho e tofi faka'ohoa 'i disk.",
      removeWorktreeDirty:
        "E 'i commit 'i e tofi faka'ohoa ni. Force-tō ia (hoko 'o e ngaahi 'i commit), pe 'o kapo 'a e lane fakatokanga'i ka tū noho ia 'i disk.",
      forceRemove: 'Force-tō',
      back: 'Kau pōhuliha kotoa',
      sectionLabel: 'Projeki',
      newButton: 'Project foʻou',
      createTitle: 'Project foʻou',
      createDesc: 'Hingoaʻi ha workspace pea uaʻi ha taha pe lebiha folders.',
      renameTitle: 'Fakafoʻou hingoa project',
      addFolderTitle: 'Uaʻi folder',
      namePlaceholder: 'tau. Skunkworks',
      foldersLabel: 'Folida',
      ideaLabel: 'Manatu',
      ideaPlaceholder: 'Ko e ʻaʻa e project ko ʻeni? (save ki he IDEA.md)',
      ideaGenerate: 'Fakatau manatu',
      ideaGenerating: 'Fakatau…',
      ideaShuffle: 'Kāvele templates',
      noFolders: 'ʻIkai ha folder ʻoku uaʻi yet.',
      addFolder: 'Uaʻi folder',
      primaryBadge: "mu'a",
      removeFolder: 'Huti',
      create: 'Panga',
      menu: 'Milimo ya pulojekiti',
      menuRename: 'Sandula zina',
      menuAppearance: 'Kuboneka',
      noColor: 'Kunyina mubala',
      menuAddFolder: 'Tonga pauku',
      menuSetActive: "Fa'a hoko",
      menuDelete: 'Tōmō',
      reveal: "Hoholo 'i he pauku",
      copyPath: 'Tatahi e lalo',
      removeFromSidebar: "Fufia 'i he sidebar",
      createFailed: 'ʻE hoko ʻe hoko ʻa e pōjekiti',
      staleBackend:
        'Update the OpenAmer backend ke ʻo e ʻOtonga pōjekiti — ʻo hoko ʻa e backend ʻo hoʻo ki muʻa he app desktop ni (Settings → Updates → Backend).',
      deleteConfirm:
        'ʻE hoko ʻe hoko ʻa e pōjekiti fakatauʻa ki he OpenAmer. ʻE no fakahoko ʻa e nga fā, nga repo git, pea nga worktree.',
      startWork: 'Fale fō ʻotonga',
      newWorktreeTitle: 'Fale fō ʻotonga',
      newWorktreeDesc: 'Tauhi e fakaha o e fale fō ni.',
      branchPlaceholder: 'Mwachitatu: ncito-yangu',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Kufufuza matabi…',
      baseBranchNone: 'Kulibe matabi akusangwa',
      startWorkFailed: 'Kwalepwa kupanga muti wa ncito',
      convertBranch: 'Kusandulula itabi…',
      convertBranchTitle: 'Kusandulula itabi',
      convertBranchDesc: 'Jula matabi aatulwa, naa panga muti wa ncito wa itabi lyakulukwa.',
      convertBranchPlaceholder: 'Kufufuza matabi…',
      convertBranchInstead: 'Kusandulula itabi lilipo',
      branchOpenExisting: 'jula',
      branchSwitchHome: 'Sintha ku nyumba',
      branchCreateWorktree: 'muti wa ncito mupya',
      branchesLoading: "Ke'i faka'amu e ngaahi branch…",
      enter: label => `Huli ${label}`,
      reorder: label => `Leu peáke ${label}`,
      toggle: label => `Liliu e ngaahi session ʻi ${label}`
    },
    loading: 'Kei uta…',
    loadMore: 'Etoa atu',
    row: {
      pin: 'Fakamanu',
      unpin: 'Wehe',
      copyId: 'Tuatua e ID',
      export: 'Eksport',
      branchFrom: "Faka'ohoa",
      rename: "Faka'hinga",
      archive: 'Takitala',
      newWindow: 'Fale hou',
      hideTabBar: 'Laka e laina tab',
      openInNewTab: "Open ia 'i tab hou",
      openInSplit: "Open ia 'i split",
      copyIdFailed: "Mahitani 'o tuatua e ID faka'session",
      sessionActions: "Nga mahi faka'session",
      sessionRunning: 'Kei rere e session',
      needsInput: 'E tono ki e ho input',
      waitingForAnswer: 'Kei tau fakatau e ho talosiga',
      finishedUnread: "Utau — 'i ta'e 'a lau",
      backgroundRunning: 'Kei rere mahi tau lalo',
      renamed: 'Utau hoki',
      renameFailed: "Hingo 'e faka'hinga",
      renameTitle: "Faka'hinga e session",
      renameDesc: 'Fakahingoa e talanoa ni ʻaki ha hingoa ʻoku manatuʻi. Tuku ke maha ke fakamaʻa.',
      untitledPlaceholder: "Session ta'e hinga",
      ageNow: 'ko',
      ageDay: 'p',
      actionsFor: title => `Ngaahi ngāue ki ${title}`,
      handoffOrigin: platform => `Nā lea mai mei ${platform}`,
      ownedByProfile: profile => `Profaile: ${profile}`,
      untitledChat: id => `Talanoa ${id}`,
      ageHour: 'ola',
      ageMin: 'miniti'
    },
    dateDivider: {
      today: "Kuo 'ai he pongituku",
      yesterday: "Ma 'anehe",
      thisWeek: "Kuo 'ai he pāsiva ni",
      lastWeek: "Pāsiva 'o mua",
      thisMonth: 'Kamata ʻo e māhina ko ʻení'
    },
    nav: {
      'new-session': 'Session foʻou',
      skills: 'Poto',
      messaging: 'Meseji',
      artifacts: 'Ngaahi meʻa'
    },
    searchAria: "Siu'i sesini",
    searchPlaceholder: "Siu'i sesini…",
    clearSearch: 'Fakamamaʻa search',
    noMatch: query => `ʻIkai ha session ʻoku fetuʻutaki mo e “${query}”.`,
    results: 'Ngaahi ola',
    pinned: 'Tui',
    sessions: 'Ngaahi sēsoni',
    cronJobs: 'Ngāue cron',
    groupAriaGrouped: 'Fakaaliʻi sessions ko ha lisi taha',
    groupAriaUngrouped: 'Group sessions ʻo e workspace',
    showProjects: 'Fakaaliʻi projects',
    showSessions: 'Fakaaliʻi sessions',
    groupTitleGrouped: 'Fakavakavaka kātoanga sesini',
    groupTitleUngrouped: "Kātoanga 'i he ngaue",
    allPinned: 'Kotoa ʻetau meʻa ʻi heni ʻoku pinned. Unpin ha chat ke fakaaliʻi ʻi he recents.',
    shiftClickHint: 'Shift-click ha chat ke pin',
    noWorkspace: 'ʻIkai ha workspace',
    noProject: 'ʻIkai ha project',
    projectEmpty: 'ʻIkai ha session ʻi he taimi ni',
    noSessions: 'ʻIkai ha session ʻi he taimi ni',
    newSessionIn: label => `Session foʻou ʻi ${label}`,
    showMoreIn: (count, label) => `Fakaaliʻi ha ${count} toe taha ʻi ${label}`,
    loadCount: step => `Load ha ${step} toe taha`
  },
  composer: {
    hotkeyDescs: {
      'composer.slash': 'Koe fakatohau slash',
      'composer.help': 'Ko e fakamatala fakaiki ianei (tō kei hiki)',
      'composer.sendNewline': 'Alea · Shift+Enter ki he laina hou',
      'composer.sendQueued': 'Alea e huringa pakaketi e hoko',
      'keybinds.openPanel': 'Ngā fakafaʻahina keyboard koto',
      'composer.cancel': 'Katopō popover · fakaʻisua run',
      'composer.history': 'Hiki popover / history',
      'composer.mention': 'fakamaholo nga faili, nga folder, urls, git'
    },
    attachUrlTitle: 'Fakatānaʻi he URL',
    attachUrlDesc: 'OpenAmer ka retrieve e peesi pea ka hoko ia ki he context o ena huringa.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Kau mai te URL otua, hoko pe',
    attach: 'Fakatānaʻi',
    attachmentOnly: 'Huringa fakatānaʻi ia',
    emptyTurn: 'Huringa māʻō',
    editingInComposer: 'Ke hakaheka ki he kompoza',
    editingQueuedInComposer: 'Ke hakaheka i te huringa pakaketi ki he kompoza',
    queueEdit: 'Hakaheka',
    queueSendNext: 'Hiki',
    queueSend: 'Alea',
    queueDelete: 'Tō',
    queueResume: 'Toe hakatangia',
    queueResumeTip: 'Kua taofia e Stop — toe hakatangia e nga huringa pakaketi',
    queueStuckTitle: 'Oku ʻikai alea e messioni pakaketi',
    queueStuckBody: 'Kua ʻikai tonu te huringa pakaketi. Kei he rēnitiha ia — toe alea.',
    previewUnavailable: 'Oku ʻikai hoko e tale',
    dictating: 'Ke fakamama',
    preparingAudio: 'Ke teʻo prepare e audio',
    speakingResponse: 'Ke talotalo',
    readingAloud: 'Ke lanu',
    themeSuggestions: 'Ngā fakataʻoto sesoni komputa',
    noMatchingThemes: 'Oku ʻikai hano sesoni.',
    themeTryPre: 'Fakatātolā',
    themeTryPost: '.',
    attachLabel: 'Fakatānaʻi',
    files: 'Ngā faili…',
    folder: 'Fōlder…',
    images: 'Ngā mapa…',
    pasteImage: 'Pāsehā mai he mapa',
    promptSnippets: 'Ngā fakapamata prompt…',
    message: 'Mukani',
    wakingProfile: profile => `Faka'amu ${profile}…`,
    placeholderStarting: 'Kamata OpenAmer...',
    placeholderReconnecting: 'Fakafoʻou e konekī ki OpenAmer…',
    placeholderFollowUp: 'Liu ha tali',
    newSessionPlaceholders: [
      'Ko e hā taʻe fakaolunga?',
      'Foaki ha ngāue ki OpenAmer',
      'Ko e hā ʻoku ʻi ho fakaʻaonga?',
      'Fakamahino ʻa e meʻa ʻoku ke fiemaʻu',
      'Ko e hā ʻetau kamata?',
      'Fehuʻi ha meʻa',
      'Kamata ʻi ha goals'
    ],
    followUpPlaceholders: [
      'Liu ha tali',
      ' Fakamatala toe fakaʻaonga',
      'Fakaolunga e kole',
      'Ko e hā ʻa e tokoni?',
      'Keu keu',
      'Fakaolunga toe',
      'Tofi pe hoko atu'
    ],
    startVoice: 'Kamata koē fakaʻuhinga',
    queueMessage: 'Queue meʻa',
    steer: 'Tapaʻi e run ko ʻení',
    stop: 'Tama',
    send: 'Liu',
    speaking: 'ʻOku lea',
    transcribing: 'ʻOku tusi',
    thinking: 'ʻOku fakakaukau',
    muted: 'Mute',
    listening: 'ʻOku fanongo',
    muteMic: "Mute 'a e maikrofoni",
    unmuteMic: "Fakamute 'a e maikrofoni",
    stopListening: 'Tuku e fanongo pea liu',
    stopShort: 'Tama',
    endConversation: 'Tuku e koē fakaʻuhinga',
    endShort: 'Tuku',
    stopDictation: 'Tuku e dictation',
    transcribingDictation: 'Tusi e dictation',
    voiceDictation: 'Tusi leo',
    speakReplies: 'Lea fakaaliʻi e tali',
    stopSpeakingReplies: 'Tuku e lea fakaaliʻi e tali',
    lookupLoading: 'Kumi…',
    lookupNoMatches: 'ʻIkai ha meʻa',
    lookupTry: 'ʻOku lava',
    lookupOr: 'pe',
    commonCommands: 'Ngaahi command fakataha',
    hotkeys: 'Kili mamao',
    helpFooter: 'huli e panel kotoa · backspace ke tuku',
    commandDescs: {
      '/help': 'list kotoa ʻo e commands + hotkeys',
      '/clear': 'kamata ha session foʻou',
      '/resume': 'hoko atu ha session tuʻu',
      '/details': 'kontrol e level ʻo e transcript',
      '/copy': 'kopi e fili pe ko e fekitaki yao fofou',
      '/quit': 'malu mai OpenAmer'
    },
    queued: count => `${count} Mu ndandanda`,
    queuedPaused: count => `${count} Mu ndandanda — kwaima`,
    attachments: count => `${count} chibambwa${count === 1 ? '' : 's'}`,
    previewLabel: label => `Kubona kumbele ${label}`,
    couldNotPreview: label => `ʻIkai ke lava ʻo preview ${label}`,
    removeAttachment: label => `Hiki atu ${label}`,
    url: 'URL…',
    tipPre: 'Fakawai: ʻomi ',
    tipPost: ' ki he fakamataʻi kau i he fōʻi.',
    snippetsTitle: 'Fakawai fokifā',
    snippetsDesc: 'Filioa e fakawai fokifā ke hoko ki he fakatauʻatāina.',
    dropFiles: 'Tō e fōʻi ke pī',
    dropSession: 'Tō ke fakatokanga he talanoa ni',
    snippets: {
      codeReview: {
        label: 'Nopesi kodo',
        description: 'Nopesi e fetohi fakafoʻofoi ʻo e ʻo lolo, nā fakatupu e ʻaʻa, mo nā polofito hokohoko.',
        text: 'Please vakiti eni no bugs, regressions, mo tests hū.'
      },
      implementationPlan: {
        label: 'Palani fakatahatanga',
        description: 'Fakamahino ʻo e fokai hoko ki he code koe pe ke hoko ai, koe pe ke hoko ai.',
        text: 'Please fakatahatanga palani fakatahatanga fōiki ki he code hoko.'
      },
      explainThis: {
        label: 'Fakamahino eni',
        description: 'Fakaʻaʻa ʻo e fokai ʻo e code fili works, link ki he ngaahi fōkiva tākoga.',
        text: 'Please fakamahino ʻo e fokai ʻo eni works, fakamahino mai ki he ngaahi fōkiva tākoga.'
      }
    },
    promptLab: {
      title: 'Labi ya prompt',
      description: "Tafio, faka'ohia ki he topic, pe kiā hoʻo prompt.",
      searchPlaceholder: 'Tafio prompt',
      saved: 'Prompt kuo tā',
      savedEmpty: 'ʻOku ʻikai hē prompt kuo tā',
      topicsTitle: 'Nga topic',
      showLess: "Nā faka'ataʻa",
      showMore: "Nā faka'ōlina",
      filterAll: 'Kotoa',
      filterCore: 'OpenAmer',
      filterOwn: 'ʻA hoku',
      empty: 'ʻOku ʻikai hē prompt e fakatatau',
      emptyHint: "Tohi topic 'i he hoko pe fakamālō he tafio.",
      newPrompt: 'Prompt foʻou',
      newPromptTitle: 'ʻElemi',
      newPromptBody: 'Text faka-prompt mo [placeholders]',
      savePrompt: 'Tā prompt',
      cancelPrompt: 'Hiki',
      bookmark: 'Bookmark ki he prompt',
      unsavePrompt: 'Tamaʻi he bookmark',
      removePrompt: 'Tamaʻi prompt',
      suggestedByCore: "Faka'atu 'e OpenAmer",
      createdByYou: "Faka'ataʻa 'e koe",
      insertHint: "ki he prompt 'e hoko 'o ia ki he composer",
      topics: {
        analyze: 'Vakayau',
        ask: 'Pātai',
        assist: 'Tokoni',
        followUp: 'Fakamutomu',
        code: 'Kode',
        create: 'Fakatupu',
        edit: 'Fakatikina',
        learn: 'Fakaako',
        optimize: 'Fakatatau',
        personalize: 'Fakatokanga ʻi he ʻa koe',
        prepare: 'Fakatukinga',
        troubleshoot: 'Fakatikina ʻo e ʻuhuha'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Fakatusitu ʻo e fakamatala fakatokanga ʻe he AI mo e fakamatala fakatikina ʻa koe ʻi he [purpose]: ʻo e ʻaoga, ʻo e fakaʻotilolia, mo eniʻi ʻa e methodi ʻe tofi ʻi he kasinga ʻe.',
          title: 'Fakatusitu ʻo e AI mo e fakamatala fakatikina ʻa koe'
        },
        'compare-options': {
          body: 'Lisitā ʻo e ʻaoga mo e ʻikai ʻaoga ʻo e [Option A] mo e [Option B] ʻi he [project] ʻi he kritearia ʻe tā, ʻo hiki ke fakapule ʻo e tasi ʻa e ʻaoga.',
          title: 'Fakatusitu ʻo e fili A mo e B'
        },
        'compare-history': {
          body: 'Fakatusitu ʻo e ʻaoga ʻa e [projects or approaches] ʻi he [time range], ʻo hiki ke toʻe ʻo e ako ʻo e ʻa hiki ʻa e ʻaoga.',
          title: 'Fakatusitu ʻo e ʻaoga ʻa muʻa'
        },
        'summarize-differences': {
          body: 'Fakasumu ʻo e māʻotuʻo ʻa e ʻaoga ʻo e [tool 1] mo e [tool 2] ʻi he [use case] ʻi he tēlā: ʻo e ʻaoga, ʻo e totu, ʻo e ʻaoga ʻo e ʻa koe, ʻo e riski.',
          title: 'Fakasumu ʻo e māʻotuʻo ʻo e fita'
        },
        'root-cause': {
          body: 'Fakamatala ʻo e [symptom] ʻo hiki ke wehewehe ʻo e pōʻō fakatupo mo e fakaʻaoga ʻo e ʻaoga. ʻI he hipo ʻe ta ʻu, ua tofi ʻo e ʻaoga ʻe fakaʻauʻa e ʻa hoko.',
          title: 'Wehewehe ʻo e pōʻō fakatupo mo e fakaʻaoga'
        },
        'measure-claim': {
          body: 'ʻO e ʻa koku ʻo e [claim]. Fakatonu ʻo e fakafuʻu ʻa e ʻaoga ʻe fakaʻauʻa e fakaʻotuʻa ʻa e ʻa hoko, ʻo hiki ke fakatoko ʻi he ʻaoga ʻa e ʻa koe.',
          title: 'Fakatupu ʻo e ʻa koku ʻo e fakafuʻu'
        },
        'clarify-scope': {
          body: 'ʻI muʻa ʻi hoʻo fakatoko ʻo e [task], pātai ʻi au ʻo e fā ʻa e ʻa hoko ʻa e ʻaoga ʻe fakaʻauʻa e ʻa hiki ʻa e ʻaoga ʻo e fakanaʻinau.',
          title: 'Fakamatala ʻi muʻa ʻi he fakatauʻatāina'
        },
        'challenge-assumptions': {
          body: "Lea'i e ngaahi fakakite kotoa 'o e polokalama ko'oni ki he [area]. Faka'ilonga'i 'a e ngaahi me'a kuo fakapapau mo e ngaahi me'a 'oku faka'amu pē.",
          title: "Fakaali'ali e ngaahi fakakite huli"
        },
        'whats-missing': {
          body: "Ko e hā 'oku 'ao ki he [goal] ke hoko ko e 'iuku? Lea'i e ngaahi konga 'oku 'ao 'i he fakamo'oni, ngaahi palopalopalo, pepaha, mo e fakasa'o e koga.",
          title: "Ko e hā 'oku 'ao toe"
        },
        'decision-record': {
          body: "Tohi e rekōto poto 'o e fili ki he [decision]: kontekisiti, ngaahi fili, ko e fili ia, ngaahi consequences, mo e me'a 'e fakasala'i ai.",
          title: "Tohi e rekōto 'o e fili"
        },
        'second-opinion': {
          body: "Vaka'i faka-skeptical e [plan or code]. Ko e hā e konga 'e mavahe mu'omu'a, pea ko e hā e founga siasi taha ke puipui ai?",
          title: "Ma'u e manatu ke ua"
        },
        'plan-my-day': {
          body: "Sōtá e ngaahi ngāue 'oku ui 'i he polokalama ko'oni 'o fakatatau ki he impact, pea fili e tolu 'oku totonu ke u fa'u he 'ahó ni, mo e reason ki he taha-taha.",
          title: "Polokalama'i hoku 'aho"
        },
        'summarize-thread': {
          body: "Fakamama'i e talanoa ko'oni: ngaahi fili kuo fai, ngaahi fehu'i 'oku ui, mo e me'a 'e hoko hoko mai. Tokoni i lalo hono 'o e 150 'o e fo'i lea.",
          title: "Fakamama'i e thread ko'oni"
        },
        'draft-reply': {
          body: "Tohi e tali ki he [message] 'i hoku leo: poto, mo'oni, ta'e 'i ai ha lea ta'u. Lea'i e me'a taha 'oku ou fiema'u toe ma'u mei kimu'a.",
          title: 'Tohi e tali'
        },
        checklist: {
          body: "Liliu e [goal] ki ha checklist 'oku faka-olō, mo ha step fakapapau ki he konga taha-taha, ke 'oua na'a faka'ilonga'i ko e 'iuku ka 'oku 'ao ha fakamo'oni.",
          title: 'Liliu ko ha checklist'
        },
        'meeting-notes': {
          body: "Liliu e ngaahi notes ko'oni ki ha action items mo e tokotaha 'oku pule mo e step hoko mai, pea lea'i e me'a 'oku 'ao toe fili.",
          title: 'Notes ki ha action'
        },
        'resume-work': {
          body: " lau e state 'o e polokalama ko'oni pea fakahā mai kiate au e konga totonu na'a tau tuku, ko e hā e kuo fakapapau, mo e step taha hoko mai.",
          title: "Hoko mai mei he konga na'a tau tuku"
        },
        'find-open-todos': {
          body: "Search e polokalama ko'oni ki he TODO, FIXME mo e code 'oku 'ao fai, pea rank'i kiné 'o fakatatau ki he risk kapau 'e tuku pē.",
          title: "Kumi e ngaahi konga 'oku ui"
        },
        'recap-session': {
          body: "Faka-recap e session faka-tau ki he [topic]: ko e hā e kuo liliu 'i he disk, ko e hā e kuo lea pē, mo e hā 'oku toe fiema'u ha fakamo'oni.",
          title: 'Recap e session faka-tau'
        },
        'catch-up-changes': {
          body: "Faka'ali'ali mai e me'a kuo liliu 'i he repo ko'oni mei he [date or commit] pea vahevahe e liliu 'o e behaviour mei he refactors mo e formatting.",
          title: "Fakafo'ou e ngaahi liliu"
        },
        'restore-context': {
          body: "Fakafo'ou e context ia [task] mei he repo mo e ngaahi nota: ko e hā hono fa'afekau, fakafo'ou e fakapapau'i, mo e feitu'u ia 'oku masino ke hoko e kumi.",
          title: "Fakafo'ou e context"
        },
        'code-review': {
          body: "Review e liliu fakaofo'ou ki he ngaahi regression, edge cases ne'i li'u mo e ngaahi test 'oku 'ikai hoko. Report e ngaahi findings he'ene severity, mo e file mo e line.",
          title: 'Review e code'
        },
        'implementation-plan': {
          body: "Tohi e plan fakanuu'u'i kifika kimu'a e code: ngaahi file, hoko 'o e liliu, ngaahi risk, mo e fakafo'ou 'o e ta'aki kotoa.",
          title: "Plan fakanuu'u'i"
        },
        'explain-this': {
          body: "Fakamahino'i pe fēfē hono fa'afekau 'eni mo'u faka'ali'i mai e ngaahi file mahu'inga: entry point, data flow, mo e ngaahi konga 'oku 'ikai faka'ilonga.",
          title: "Fakamahino'i e code 'eni"
        },
        'write-tests': {
          body: "Tohi e ngaahi test 'oku 'ikai hoko, inklu'i e taha 'oku fail kimu'a e fix. Run ia mo'u faka'ali'i mai e output.",
          title: "Tohi e ngaahi test 'oku 'ikai hoko"
        },
        'find-bug': {
          body: "Kumi e hā 'oku hoko ai e [symptom]. Fakafo'ou e hypothesis taha i he taimi taha, prove pe kill ia 'aki e measurement, pea lea uike lava 'o liliu e code.",
          title: 'Kumi e bug'
        },
        'tighten-diff': {
          body: "Liliu e liliu 'eni ki he diff lahi'i 'oku solve e problem. List e ngaahi konga 'e li'u mo e hā 'oku lava ai.",
          title: "Keep e diff si'i"
        },
        'scaffold-feature': {
          body: "Scaffold e [feature] end to end: data model, entry point, tests mo e docs. Faka'ali'i e hingoa 'o e file kotoa 'oku create.",
          title: 'Scaffold e feature'
        },
        'write-readme': {
          body: "Tohi e README ki he project 'eni: ko e hā hono fa'afekau, fēfē hono run, fēfē hono verify, mo e ngaahi limit 'oku 'ilo.",
          title: 'Tohi e README'
        },
        'api-endpoint': {
          body: "Add e endpoint ki he [resource]: route, validation, error cases mo e test ki he case kotoa. Follow e ngaahi pattern 'oku 'i ai.",
          title: 'Add e endpoint'
        },
        'ui-component': {
          body: "Build e [component] 'aki e primitives 'oku 'i ai: states ki he loading, empty, error mo e full, pea mo e keyboard access.",
          title: 'Build e UI component'
        },
        'sample-data': {
          body: "Generate e sample data mo'oni ki he [entity]: 20 rows 'oku faka'ali'i e edge cases 'oku totonu ke survive e UI.",
          title: 'Generate e sample data'
        },
        'rename-across': {
          body: "Hingo atu [old name] ki [new name] ki he koto 'iloa, tae fakatatau ki nga test, nga doc mo nga config. Whakaaturanga e te rārangi o nga mea 'e hiki 'a 'o 'e hoko 'o mua 'o 'e hiki.",
          title: 'Hingo atu ki he codebase koto'
        },
        'extract-function': {
          body: "Tohu [block] ki he fokani faka'otonga 'o hoko. Taa fakatatau te hoko 'o mua, 'o fakamatala 'a 'o hoko 'a e fokani 'e taumata.",
          title: 'Tohu fokani'
        },
        'migrate-api': {
          body: "Migrate [call site] ki [new API]. Whakaaturanga e nga differensi 'o hoko 'e ono 'o hoko, 'o fakatapu 'o ono 'e tahi ki he test.",
          title: "Migrate ki he API fo'ou"
        },
        'update-deps': {
          body: "Whakahou [dependency] ki he version fo'ou 'e taumata, 'o fakatohi nga check, 'o lipooti he mea 'i hoko 'e fakamanga 'o hoko 'a e diff 'e nge 'e hoko.",
          title: 'Whakahou nga dependency'
        },
        'format-pass': {
          body: "Fakatohi te formatter ki [path] 'i he commit tu'a 'o 'a, koea 'e fa'ongofua te hoko 'e hoko. Faka'atu 'a e diff 'o hoko 'o formatter 'a e.",
          title: "Hoko 'o formatter 'a e"
        },
        'tour-codebase': {
          body: "Tuku mai he tour fakamaheni 'o he codebase ni: nga faili lima 'e fakamatala nui 'o ia, 'i he order taumata, 'o hoko 'o hoko 'e feitu'ula 'a e fekitingi.",
          title: 'Fakamaheni he codebase'
        },
        'teach-concept': {
          body: "Faka'ak'oi [concept] mai he mea 'e 'a 'e 'i [related thing], 'o hoko 'o hoko 'e fakatatau 'a e tau'anga 'e tahi mo e tau'anga 'e tahi 'e fakatamala.",
          title: "Faka'ak'oi te concept"
        },
        'trace-dataflow': {
          body: "Tohu [value] mai he 'i hoko 'o ia ki he system ki he koto 'o 'e rorogo 'o ia. Whakaaturanga e hoko 'o hoko 'e taumata 'o faili mo fokani.",
          title: "Tohu te rerogo 'o nga data"
        },
        'quiz-me': {
          body: "Fakamahi [topic] 'o hoko 'o hoko 'e fivē fakamatala 'e fa'okai, 'o hoko 'o hoko 'o fakamatala nga mea 'e hoko 'a au 'e hoko 'e.",
          title: 'Fakamahi au'
        },
        'reading-list': {
          body: "Tuku mai he rārangi fakamaheni poto 'o [topic]: nga matāpui tofi mua, 'o hoko 'o hoko 'e feitu'ula 'a e mea 'e faka'ata 'o ia mo te mea 'e 'ikai faka'ata 'o ia.",
          title: 'Tohu rārangi fakamaheni'
        },
        'profile-hotpath': {
          body: "Fakamaheni [path or function] 'o whakaaturanga e nga kōfisi matua tolu 'o hoko 'o hoko 'o hoko 'a e tau 'o hoko. 'Aua 'o hiki 'o se 'a 'o 'e fakatatau 'o fakamaheni.",
          title: "Fakamaheni te hoko 'o ve'oola"
        },
        'reduce-tokens': {
          body: "Fakapoto 'a e kōfisi token 'o [prompt or request] 'o fakatatau 'o e fa'a, 'o 'a 'o 'e hoko 'o nga mea 'e hoko 'e faka'ata 'a e pakanga. Whakaaturanga te mua mo te hoko.",
          title: 'Fakapoto te kōfisi token'
        },
        'cache-plan': {
          body: "Tā design te cache 'o [call]: te ki, te faka'ata, te fakatapu 'o te tu'ava, mo te test 'e faka'atu 'a 'e 'ikai fakahoko 'o se 'o 'e hoko 'o tu'ava.",
          title: 'Toko hoko ha cache'
        },
        'query-tuning': {
          body: "Fakafe'ike ke faka'auha [query] pea fakaahau 'a e palani ki mui pea mo mu'a. Kapau 'oku 'ikai ke fouke'ke 'a e palani, lea'i pea tuku",
          title: "Fakafo'ou 'a e query"
        },
        'bundle-size': {
          body: "Fakaahau 'a e me'a na'e fakaolele'i ai 'a e [bundle] 'aki 'a e [size] pea to'o ia kamai 'oku 'ikai ke fouke'ke 'a e ngāue. Fakamatala 'a e tokoni 'o e size",
          title: "Faka'u'u 'a e bundle"
        },
        'set-tone': {
          body: "Kuo faka'aonga'i 'a e [tone, e.g. blunt and short] he tali 'o e ngaahi taimi kotoa. Tuku 'a e code mo e commits 'i he lea faka-English",
          title: "Fakaokalo 'a e tone"
        },
        'set-format': {
          body: "Tali 'aki 'a e me'a'oku ma'u mu'a, pea toe tufa 'a e ngaahi laine tokotolu 'o e tokoni. 'Oua 'o faka'u'u ha lea faka-kamata, pe ha faka-tekiteki 'i he ngāue",
          title: "Fakaokalo 'a e faka'ata 'o e tali"
        },
        'define-boundaries': {
          body: "Manatu'i ko e ngaahi tukuga ko'eni ki he poloketi ko'oni: 'oku 'always [do this]', 'oku 'never [do that]'. Faka'aonga'i ia 'o 'ikai toe fehu'i",
          title: "Fakaokalo 'a e me'a 'e fai mo 'a e me'a 'e 'ikai fai"
        },
        'remember-context': {
          body: "Tauhi ko'oni ko ha context tumau: [fact]. Faka'aonga'i 'i he ngaahi session faka-futunu 'o 'ikai toe fehu'i",
          title: "Manatu'i 'a e context ko'oni"
        },
        'explain-my-style': {
          body: " lau 'a e ngaahi mesele faka-mu'a pea fakaahau 'a e founga ngāue 'i he poini lima, pea lea mai ki he me'a 'oku to'utonu ke fouke'ke",
          title: "Lau 'a e founga ngāue"
        },
        'release-checklist': {
          body: "Tohi 'a e checklist 'o e release ki he [version]: ko e me'a 'oku fakapapau'i, ko e me'a 'oku faka-ship, ko e me'a 'oku faka-announce, mo e trigger 'o e rollback",
          title: "Checklist 'o e release"
        },
        'migration-plan': {
          body: "Tohi 'a e palani migration ki he [change]: ko e ngaahi steps, ko e me'a 'oku lava 'o run fakataha, pea mo e founga 'o e fakapapau'i 'o e stage ta'aki",
          title: 'Palani migration'
        },
        'test-plan': {
          body: "Tohi 'a e palani test ki he [feature]: ko e ngaahi case 'oku mahu'inga, ko e test taha ki he taha, pea ko e taha 'e tohi mu'a",
          title: 'Palani test'
        },
        'risk-register': {
          body: "Lisi'i 'a e ngaahi risk 'o e [plan] 'aki 'a e likelihood, impact, mo e signal faka-kamata 'oku fouka'i taha",
          title: "Register 'o e risk"
        },
        'rollback-plan': {
          body: "Tohi 'a e palani rollback ki he [change]: ko e ngaahi steps faka-mu'a, ko e data 'oku to'utonu ke tauhi, pea mo e founga 'o e fakapapau'i na'e ngāue 'a e rollback",
          title: 'Palani rollback'
        },
        'debug-repro': {
          body: "Fakatonganga e la faiki tahi o [bug] pea fakaatu e fa'ahau. 'Oku 'ikai 'i ai fakatonganga kae 'a e hoko 'a e fakatonganga 'o e fakahoko.",
          title: 'Fakatonganga e la faiki'
        },
        'read-stacktrace': {
          body: "Lau e he stack trace 'o eni, va mai e frame 'o mua 'o e 'a e hoko 'o e kodo 'a hotau, pea fakamama e ā e ʻano e kodo 'i he tauʻatāina 'o e.",
          title: 'Lau e he stack trace'
        },
        'flaky-test': {
          body: "Vaili 'a e ʻā 'o hoko ai 'e [test] 'o fa'ahau: ko e taimi, ko e ʻano fakataha, pe ko e tu'ungā? Liputi e ʻa e fakamoʻoni, pea tofi e pō 'o e ʻā.",
          title: "Fakamanatu e test 'o fa'ahau"
        },
        'env-diff': {
          body: "Fakatau e nga tu'ungā",
          title:
            "Fakatau e tu'ungá 'o fa'ohi 'a [thing] mo e 'o fa'ahau: nga version, nga pathway, nga env var, nga ʻa e faka'ata."
        },
        'recover-state': {
          body: "'Oku fa'ahau e ʻano 'o eni: [symptom]. Vaili 'a e me'a 'o hoko 'i he ʻano, fakapule 'a, pea fakatonganga 'i he hoko 'e hoko tahi 'o e hoko 'a e fakamōlō 'a e me'a.",
          title: "Fakafoki e ʻano 'o fa'ahau"
        }
      }
    }
  },
  shell: {
    statusbar: {
      openCommandCenter: 'Tau i Command Center',
      showTerminal: 'Nä faka terminal',
      hideTerminal: 'Fati e terminal',
      gateway: 'Hauʻanga',
      gatewayReady: 'ma fakaongo',
      gatewayNeedsSetup: 'ma fakatonu',
      gatewayChecking: 'ma fakatatau',
      gatewayConnecting: 'ma hono',
      gatewayOffline: 'ʻo fakaʻenaʻena',
      gatewayRestarting: 'ma toe fakatanga…',
      gatewayTitle: 'ʻAno o hauʻanga inference OpenAmer',
      agents: 'Ngākau',
      closeAgents: 'Katoprosti i ngākau',
      openAgents: 'Tau i ngākau',
      openCron: 'Tau i ngā mahi cron',
      webhooks: 'Ngā Webhook',
      openWebhooks: 'Tau i ngā webhook',
      starmap: 'Kōkōhā Memorī',
      openStarmap: 'Tau i kōkōhā memorī',
      turnRunning: 'ʻO ke tau',
      currentTurnElapsed: 'Taimi ʻo nisi ʻo nē',
      contextUsage: 'Fakamahi context',
      contextUsagePanel: {
        categories: {
          conversation: 'Talanoa',
          memory: 'Memorī',
          rules: 'Ngā ture',
          skills: 'Ngā tauhiʻanga',
          subagent_definitions: 'Ngā faʻatatu i ngākau fakatokanga',
          system_prompt: 'Fakamotuʻo sistēm',
          tool_definitions: 'Ngā faʻatatu i ngā taputapu',
          mcp: 'MCP'
        },
        empty: 'ʻOku ʻaʻā pe context',
        loading: 'Ke uta i ngā makafi…',
        title: 'Fakamahi Context',
        percentFull: percent => `${percent}% Toitoi`,
        tokenSummary: (used, max) => `${used} / ${max} Toka`
      },
      openContextUsage: 'Tau i ngā makafi o fakamahi context',
      session: 'Vāhā',
      runtimeSessionElapsed: 'Vāhā runtime fakaʻotua',
      yoloOn:
        'YOLO ʻo ʻena — ʻOku fakaauto-enaʻe ʻo makatupu ʻo tuʻutuli. Laka ʻo ia ʻo mate. Shift+click e fetokaki ʻo ia ʻo fakafonu.',
      yoloOff:
        'YOLO ʻo mate — Laka ʻo ia ʻo fakaauto-enaʻe ʻo makatupu ʻo tuʻutuli. Shift+click e fetokaki ʻo ia ʻo fakafonu.',
      modelNone: 'ʻO hako tā',
      noModel: 'Tafā mōdeli',
      switchModel: 'Fakafoʻou e mōdeli',
      openModelPicker: 'Tatalo e filifiliga mōdeli',
      modelPinned: 'Fakamaka ʻe ʻe koe; ko e talanoa foʻou ʻe faʻa ʻae koe ko eni, ka ʻo hoko ʻe he naunau tē.',
      unknown: 'Osi mālo',
      restart: 'fakafoa',
      update: 'fakahou',
      updateInProgress: "Ko e fakahou 'o hoko",
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} ${branch} hoku`,
      desktopVersion: version => `OpenAmer Tepilesitopu v${version}`,
      backendVersion: version => `Tuʻunga ʻo mua v${version}`,
      clientLabel: version => `Kilisimasi v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Mamaʻo: ${host}`,
      connectionCloud: host => `ʻAhofuʻa: ${host}`,
      connectionCloudTooltip: host => `Kumi ki he OpenAmer Cloud 'i he ${host} · kiki ke manage`,
      connectionSshTooltip: host => `Kumi hālola SSH ki he ${host} · kiki ke manage`,
      connectionRemoteTooltip: host => `Kumi ki he remote backend ${host} · kiki ke manage`,
      backendLabel: version => `fale tuʻo ʻa mua v${version}`,
      commit: sha => `fakatau ${sha}`,
      branch: branch => `kau ${branch}`,
      closeCommandCenter: 'Kataki e te Command Center',
      subagents: count => `${count} fakatautoko${count === 1 ? '' : 's'}`,
      failed: count => `${count} fai`,
      running: count => `${count} takalo`,
      cron: 'Cron',
      modelTitle: (provider, model) => `Modeli · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'Ngaahi pule ʻo e uinitō',
    paneControls: 'Ngaahi pule ʻo e pane',
    appControls: 'Ngaahi pule ʻo e polokalama',
    modelMenu: {
      search: 'Kumi ngaahi sīpinga',
      noModels: 'ʻIkai ha sīpinga naʻe maʻu',
      editModels: 'Fakatonutonu ʻa e ngaahi sīpinga…',
      refreshModels: 'Fakafoʻou ʻa e ngaahi sīpinga',
      fast: 'Vave'
    },
    modelOptions: {
      noOptions: 'ʻIkai ha fili ki he modeli ni',
      options: 'Ngaahi fili',
      thinking: 'Fakakaukau',
      fast: 'Vave',
      effort: 'Feinga',
      minimal: 'Siʻisiʻi',
      low: 'Lalo',
      medium: 'Lotolotonga',
      high: 'Maʻolunga',
      xhigh: 'Maʻolunga ʻaupito',
      max: 'Lahi taha',
      ultra: 'Kupitilila',
      updateFailed: "Ko e hoko 'o fakamole e te fili 'o te model",
      fastFailed: "Ko e hoko 'o fakamole e te momo fakavave"
    },
    gatewayMenu: {
      gateway: 'Vavena',
      connected: 'Hoko',
      connecting: 'Ko e hoko',
      offline: "Tu'ulu",
      inferenceReady: 'Ko te fakatatau',
      inferenceNotReady: "Osi 'a e fakatatau",
      checkingInference: 'Ko e fakatohia e te fakatatau',
      disconnected: "Hoko 'o ka",
      openSystem: 'Tohi e te pane fokisisteme',
      connection: label => `Kumi: ${label}`,
      recentActivity: "Ngāue tō mu'a",
      viewAllLogs: 'Tohi e nāue logu kotoa →',
      messagingPlatforms: 'Ngāue pōfale fakatokanga'
    },
    approvalMode: {
      title: "Momo faka'ia",
      ariaLabel: mode => `Mode faka-approve: ${mode}`,
      manual: 'Fakalelei',
      manualDescription: "Fakamolemole 'o fakatanga 'o fianga 'o ma'omi'anga",
      smart: 'Poto',
      smartDescription: "Fakamālō 'o 'otu 'o fakatanga 'o fakamolemole 'o fianga 'o hoko",
      off: 'Matu',
      offDescription: "Fakamole 'o 'omi 'o faka'ia"
    }
  },
  rightSidebar: {
    aria: 'Sidebara toʻo ʻi',
    panelsAria: 'Panela sidebara toʻo ʻi',
    files: 'Sistema fērili',
    terminal: 'Termina',
    noFolderSelected: 'ʻOku ʻikai filifiliga fōlō',
    changeCwdTitle: "Faka'alteranga e direktori ngahau",
    remotePickerTitle: 'Filifili fōlō ʻa ʻo ha backend',
    remotePickerDescription: "Faka'ohia ʻo e fōlō ʻi he backend e fakapiki.",
    remotePickerSelect: 'Filifili fōlō',
    openFolder: 'Tatalo fōlō',
    refreshTree: 'Fakafoʻou e fōlō',
    collapseAll: 'Fakangutūnga fōlō koto ʻo',
    previewUnavailable: 'ʻOku ʻava ʻo e hā mai',
    noProjectTitle: 'Tafā polōjeki',
    noProjectBody: "Tatalo e polōjeki ʻo e faka'ohia ʻa e fērili ʻo ia ʻo e hā mai ʻi he mōdifikati.",
    noProjectOpen: 'Tafā polōjeki ʻi tatalo',
    noDiffs: 'Tafā mōdifikati',
    unreadableTitle: 'ʻOku ʻikai faʻa lao',
    emptyTitle: 'Fono',
    emptyBody: "ʻOku faka'ō fōlō.",
    treeErrorTitle: 'Hē fōlō',
    treeErrorBody: 'E hē e render fōlō eni.',
    tryAgain: 'Fakapouli ʻo',
    loadingTree: 'ʻOku fakafoʻou e fōlō',
    loadingFiles: 'ʻOku uta ʻa e ngaahi faile',
    terminalHide: 'Fakangufu e termina',
    terminalsAria: 'Termina',
    terminalNew: 'Termina foʻou',
    terminalCloseOthers: 'Kataki ʻo e tō',
    terminalCloseAll: 'Kataki koto ʻo',
    addToChat: 'Tatae i he talanoa',
    folderTip: cwd => `${cwd} — ʻomi ʻo fakaʻatomi ki he fōlder`,
    couldNotPreview: path => `Kuongaki ke preview ${path}`,
    unreadableBody: error => `Kuongaki ke lau 'a e folata 'eni (${error}).`
  },
  preview: {
    tab: 'Hā mai',
    closeOthers: 'Kataki ʻo e tō',
    closeToRight: 'Kataki ʻo e mā toʻo ʻi',
    closeAll: 'Kataki koto ʻo',
    closePane: 'Kataki e panela hā mai',
    closeTab: label => `Tutupu ${label}`,
    loading: 'Ko e uta e te preview',
    unavailable: "Osi 'a 'e te preview",
    opening: 'Ko e tohi...',
    hide: 'Fono',
    openPreview: 'Tohi e te preview',
    openInBrowser: 'Tohi e te browser',
    linkHint: "⌘/Ctrl-klik'i ki te pane preview",
    sourceLineTitle: "Klik'i ki te fili · shift-klik'i ki te fofola · toki fano ki te composer",
    source: 'PUNGA',
    renderedPreview: 'HAINO',
    diff: 'FESILI',
    unknownSize: "Osi mālo te la'oha",
    binaryTitle: "E fa'a 'o hoko e he fahi fakamālō",
    binaryBody: label => `Ko e preview 'o e ${label} 'e lava ke hā mai ha tekisiti 'oku 'ikai lava 'o lau.`,
    largeTitle: "'Oku la'ohi e he fahi",
    largeBody: (label, size) => `${label} ko ${size}. 'E fa'ohia 'a e 512 KB mu'a 'i OpenAmer.`,
    previewAnyway: "Preview 'o hoko 'a e",
    truncated: "Ko e fa'a 'o 512 KB mu'a.",
    noInlineTitle: "Osi 'a 'e te preview 'i loto 'o e la'oga",
    noInlineBody: mimeType => `${mimeType || 'This file type'} ʻi lava kei he fakanofo ʻo hoko ko e context.`,
    edit: 'Fakahoko',
    editing: 'Ko e fakahoko',
    unsavedChanges: "Ngāue 'o 'a 'e fakahoko 'a 'e",
    saveFailed: message => `ʻIkai ke lava ʻo save: ${message}`,
    diskChangedTitle: 'ʻE hiki ʻa e faili ʻi luna ʻo e diski',
    diskChangedBody:
      'ʻE hiki ʻa e faili talu ʻo ʻo ʻopono ʻa koe. ʻE hiki ʻo ʻe ʻa koe, pe ʻa hiki ʻo ʻe ʻa koe ʻa e ʻaungā ʻa koe pea toe fakatikalaho?',
    overwrite: 'Fakatonu ʻa e ʻaungā',
    discardReload: 'ʻA hiki ʻa e ʻaungā pea toe fakatikalaho',
    console: {
      deselect: 'ʻA hiki ʻo e fili',
      select: 'Fili ʻa e fakitoko',
      copyFailed: 'ʻE hā ʻe fakatau ʻa e ʻaungā ʻo e konsole',
      copyEntry: 'Kopii atu e ʻo kiʻi ʻeni',
      sendEntry: 'Tukuna atu e ʻo kiʻi ʻeni ki he chat',
      messages: count => `${count} ki he console`,
      resize: 'Fakaʻotuʻa ki he console',
      title: 'Console tauʻatāina',
      selected: count => `${count} kuo fili`,
      sendToChat: 'Tukuna ki he chat',
      copySelected: 'Kopii atu e ʻo fili ki he clipboard',
      copyAll: 'Kopii atu kotoa ki he clipboard',
      copy: 'Kopii',
      clear: 'Hohoi',
      empty: 'ʻOku ʻi ha console message takai.',
      promptHeader: 'Konsolo taua:',
      sentTitle: 'Nakina kihe chat',
      sentMessage: count => `${count} tau ka log${count === 1 ? 'y' : 'ies'} kua tau kihe composer`
    },
    web: {
      appFailedToBoot: 'E ʻe hoko ʻa e app taua kihe boot',
      serverNotFound: 'E ʻi ʻo e server',
      failedToLoad: 'E ʻe hoko ʻa e taua kihe load',
      tryAgain: 'Tatau ke toe ʻo fai',
      restarting: 'Ke toe hoko ʻo OpenAmer...',
      askRestart: 'Kole kihe OpenAmer ke toe hoko ʻa e server',
      lookingRestart: taskId => `Ke ʻaʻe ʻo OpenAmer ʻa e server taua ke toe hoko (${taskId})`,
      restartingTitle: 'Ke toe hoko ʻa e server taua',
      restartingMessage: 'Ke ngāue ʻo OpenAmer kihe tuʻa. Tatau ʻo vivili ʻa e konsolo taua ʻo e hokohoko.',
      startRestartFailed: message => `ʻIkai ke lava ʻo kamata ʻa e restart ʻa e server: ${message}`,
      restartFailed: "Ko e hoko 'a e restart ki he server",
      hideConsole: 'Fufia e console ki he preview',
      showConsole: "Faka'ohia e console ki he preview",
      hideDevTools: 'Fufia e DevTools ki he preview',
      openDevTools: 'Tohia e DevTools ki he preview',
      finishedRestarting: message =>
        `Kuo fakaoti e OpenAmer ʻa e restart ʻa e preview server${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Kuo faili e restart ʻa e server: ${message}`,
      unknownError: "hia 'o e pakipaki 'e hooti",
      restartedTitle: "Koa toe fo'ou ki he server ki he preview",
      reloadingNow: "Koa toe uta 'a e preview 'i he koe hoko.",
      restartFailedTitle: "Ko e hoko 'a e restart ki he preview",
      restartFailedMessage: "OpenAmer tala ʻo fa'a toe fo'e server.",
      stillWorking:
        "OpenAmer kei te ngāue tonu, kae kae hoki ʻa e hokohoko toe fo'e. Ko e poloholo server ʻo fa'a tauhia kei mua.",
      workspaceReloading: 'Vaʻanga ʻo hiki, koe hoki atu e preview',
      fileChanged: url => `Kuo liliu e faili, ʻoku reload e preview: ${url}`,
      filesChanged: (count, url) => `${count} hiki ʻo faili, koe hoki atu e preview: ${url}`,
      watchFailed: message => `ʻE hiki ʻe fa'a vakamanatu e faili preview: ${message}`,
      moduleMimeDescription:
        'Ko e script module ʻo fai ʻo tuʻo ʻaki he MIME type ʻo ʻe hoko. ʻO faʻa ʻa e hoko ʻi he server faili fokupuu ʻo fai ʻo tuʻo ʻaki he app Vite/React, ʻo hiki ʻo e server dev ʻo e project.',
      loadFailedConsole: (code, message) => `Hiki ʻe fa'a${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: "ʻE hiki ʻe fa'a fakaʻatui ki he pehe ʻo e preview.",
      openTarget: url => `Tohi ${url}`,
      fallbackTitle: 'Sio ki muʻa'
    }
  },
  zones: {
    reset: 'Toe foʻou',
    templates: 'Ngā kē',
    custom: 'Te mea ʻo',
    newGridLayout: 'Gridi fōʻou',
    saveCurrentAs: 'Sāveʻi ʻa e fokotuʻu lolotonga ko ha sīpinga',
    nameLayoutPlaceholder: 'Hau ki he fokanga…',
    zoneEditorTitle: 'Fakaʻotonga',
    editorHintPre: 'U kiʻi kiʻi e vāhe ·',
    editorHintPost:
      'foʻi e laini · toki fasi kiʻi ʻo ngā ʻotonga ke fakatuʻotuʻa · toki fasi ki he ngā tapulu ua taʻofea ke fakaʻafo',
    templateColumns: 'Ngā tihi',
    templateRows: 'Ngā lau',
    templateGrid: 'Gridi',
    templatePriority: 'Papa muʻa',
    saveApply: 'Savel & fakatumala',
    notExpressible:
      'ʻOku feʻaʻaki e fokotuʻutuʻu ni (pinwheel) — ʻoku teʻeki ke lava ʻo fakahaaʻi ʻi he founga ʻo e ngaahi vahe fakaloto.',
    showHeader: 'Fakaʻatui e header',
    hideHeader: 'Fisa mutwe',
    minimize: 'Chepetsa',
    restore: 'Bwezeretsa',
    closeRunningTitle: 'Ziba tab iyo ikugwira ncito?',
    closeRunningBody:
      "Chat iyi ikugwira ncito (kapena ikulindila mawu anu). Kuziba tab kumaifisa — session ilasunga progress yayo ndipo ingatsegulidwanso kuchokera ku mbali ya m'mbali.",
    closeRunningConfirm: 'Ziba tab',
    closeOthers: 'Ziba zinyake',
    closeToRight: 'Ziba kumanja',
    closeAll: 'Ziba zonse',
    newSessionTab: 'Tab ya session yatsopano',
    split: dir => `Patula ${dir}`,
    move: dir => `Suntha ${dir}`,
    dirUp: 'hake',
    dirDown: 'hifo',
    dirLeft: 'hema',
    dirRight: 'mataʻu',
    pluginDisabled: pluginId => `Polokini "${pluginId}" kuo tāpuni`,
    pluginDisabledBody: 'Toe fakaʻatā ia ʻi he Fokotuʻutuʻu → Ngaahi Polokini ke toe ʻasi mai ʻa e pane.',
    missingPane: paneId => `Pane ʻoku ʻikai: ${paneId}`,
    editTitle: 'Ngaahi Fokotuʻutuʻu',
    editHint:
      'Fili ha fokotuʻutuʻu, pe toloʻi ʻa e ngaahi pane ʻi he vahaʻa ʻo e ngaahi sone. Lomiʻi ʻi he mataʻu ʻi ha sone ke vae.',
    deletePreset: name => `Tāmateʻi ${name}`,
    zoneTag: index => `sone ${index}`,
    mergeZones: count => `Kopota ${count} zōne`,
    customZoneName: count => `Ao ʻava ${count}-zōne`,
    layoutNamePlaceholder: fallback => `Voronoi (${fallback})`,
    zoneCount: count => `${count} zōne`
  },
  assistant: {
    thread: {
      loadingSession: 'Ke utaLoaded e sesioni',
      showEarlier: 'Nä fakamōhio mua',
      loadingResponse: 'Ke utaLoaded e OpenAmer e ʻo fakahā',
      thinking: 'Ke mahenofoʻo',
      copy: 'Taki',
      refresh: 'Fakafoʻou',
      moreActions: 'Ngā mahiʻi',
      branchNewChat: 'Feke ki he chat fōʻou',
      dismissError: 'Liʻa e hē',
      readAloudFailed: 'Hele kiʻi fongia',
      preparingAudio: 'Ke teʻea e leo…',
      stopReading: 'Nofoma e hele',
      readAloud: 'Hele kiʻi fongia',
      editMessage: 'Fakaʻediti e fakamōhio',
      expandMessage: 'Fakalakea e fakamōhio',
      scrollToBottom: 'Fakaseʻe ki lalo',
      stop: 'Nofoma',
      restorePrevious: 'Fakatau e makana mua',
      restoreCheckpoint: 'Fakatau e makana',
      restoreFromHere: 'Fakatau e makana — toe run mai he prompt ni',
      restoreTitle: 'Fakatau ki he makana ni?',
      restoreBody: 'E hikiʻo e kotoʻi ʻo e mea hoko he prompt ni, ʻo ia ʻe toe run mai e prompt mei he heni.',
      restoreConfirm: 'Fakatau & toe run',
      restoreNext: 'Fakatau e makana hoko',
      goForward: 'Hae ki mua',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Nihe, ${time}`,
      yesterday: time => `Anialo, ${time}`,
      sendEdited: 'Whakamana atu i te karere kua tika',
      attachingFile: 'Whakapiri…'
    },
    tool: {
      statusRunning: 'Totongo',
      statusError: 'Vutongo',
      statusRecovered: 'Foki',
      statusDone: 'Vaiʻanga',
      actions: {
        read: 'Lafo',
        reading: 'Lau',
        opened: 'Tokatoka',
        opening: 'Takatokanga',
        failedToOpen: 'ʻOtonga takatoki',
        searched: 'Sēkisi',
        searching: 'Sēkisi',
        ran: 'Fili',
        running: 'Totongo',
        ranCode: 'Fili kōdhi',
        runningCode: 'Tohutohu fangatango'
      },
      prefixes: {
        browser: 'Pākipaki ʻInteneti',
        web: 'ʻInteneti'
      },
      titles: {
        browser_click: {
          done: 'Momi elemēnti peesi',
          pending: 'Momi elemēnti peesi',
          pendingAction: 'Momi'
        },
        browser_fill: {
          done: 'Fakatoʻo fakan kau',
          pending: 'Fakatoʻo fakan kau',
          pendingAction: 'Fakatoʻo'
        },
        browser_navigate: {
          done: 'Tokatoka peesi',
          pending: 'Takatokanga peesi',
          pendingAction: 'Takatokanga'
        },
        browser_snapshot: {
          done: 'Puputa ata peesi',
          pending: 'Puputa ata peesi',
          pendingAction: 'Puputa'
        },
        browser_take_screenshot: {
          done: 'Puputa ata',
          pending: 'Puputa ata',
          pendingAction: 'Puputa'
        },
        browser_type: {
          done: 'Tohi ʻo e peesi',
          pending: 'Tohi ʻo e peesi',
          pendingAction: 'Tohi'
        },
        clarify: {
          done: 'ʻOtu ʻo e makoli',
          pending: 'ʻOtu ʻo e makoli',
          pendingAction: 'ʻOtu'
        },
        cronjob: {
          done: 'Mahi cron',
          pending: 'Mahi cron',
          pendingAction: 'Fakataha'
        },
        write_file: {
          done: 'Fesi kuo fakaikawai',
          pending: 'Ke fakaikawai e fesi',
          pendingAction: 'Ke fakaikawai'
        },
        edit_file: {
          done: 'Kuo edit e faili',
          pending: 'ʻOku edit e faili',
          pendingAction: 'ʻOku fekauʻaki'
        },
        execute_code: {
          done: 'Kuo run e code',
          pending: 'Tuhi kōti',
          pendingAction: 'Tuhi kōti'
        },
        image_generate: {
          done: 'Kuo generate e imisi',
          pending: 'ʻOku generate e imisi',
          pendingAction: 'ʻOku faʻu'
        },
        list_files: {
          done: 'Kuo list e ngaahi faili',
          pending: 'ʻOku list e ngaahi faili',
          pendingAction: 'ʻOku talafaʻi'
        },
        patch: {
          done: 'Kuo patch e faili',
          pending: 'ʻOku patch e faili',
          pendingAction: 'ʻOku fakaleleʻi'
        },
        read_file: {
          done: 'Kuo lau e faili',
          pending: 'ʻOku lau e faili',
          pendingAction: 'ʻOku lau'
        },
        search_files: {
          done: 'Kuo search e ngaahi faili',
          pending: 'ʻOku search e ngaahi faili',
          pendingAction: 'ʻOku sivi'
        },
        session_search_recall: {
          done: 'Kuo search e session history',
          pending: 'ʻOku search e session history',
          pendingAction: 'ʻOku sivi'
        },
        terminal: {
          done: 'Kuo run e command',
          pending: 'ʻOku run e command',
          pendingAction: 'ʻOku nau'
        },
        todo: {
          done: 'Kuo update e todos',
          pending: 'ʻOku update e todos',
          pendingAction: 'ʻOku fakahou'
        },
        vision_analyze: {
          done: 'Kuo analyze e imisi',
          pending: 'ʻOku analyze e imisi',
          pendingAction: 'ʻOku fakamatala'
        },
        web_extract: {
          done: 'Kuo lau e webpage',
          pending: 'ʻOku lau e webpage',
          pendingAction: 'ʻOku lau'
        },
        web_search: {
          done: 'Kuo search e web',
          pending: 'ʻOku search e web',
          pendingAction: 'ʻOku sivi'
        }
      },
      code: 'Kode',
      copyCode: 'Kopoe e kode',
      renderingImage: 'Fakatangata e ata',
      copyOutput: "Kopoe e tu'anga",
      copyCommand: 'Kopa komandi',
      copyContent: 'Kopa zyakati',
      copyUrl: 'Kopa URL',
      copyResults: 'Kopa zyabuda',
      copyQuery: 'Kopa bvunzo',
      copyFile: 'Kopa fayili',
      copyPath: 'Kopa nzila',
      outputAlt: 'Zyabuda mu cuma',
      rawResponse: 'Mazwibilo mabisi',
      copyActivity: 'Kopa milimo',
      recoveredOne: 'Kwabuyiswa panyuma ya cikamu cimo cakaleka',
      recoveredMany: count => `Kwabuyiswa panyuma ya ${count} zikamu zyakaleka`,
      failedOne: 'Kuo faili e 1 step',
      failedMany: count => `Naʻe hala ʻa e ngaahi sitepu ʻe ${count}`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `ʻOku run ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `ʻOku run ${action.toLowerCase()}`
      }
    },
    approval: {
      gatewayDisconnected: 'ʻO ke gateway OpenAmer kāore i fono',
      sendFailed: 'ʻE tē ʻa ki i te pane mai i te whakamana',
      run: 'Whakamana',
      command: 'Whakahau',
      moreOptions: 'ʻOku laʻo faka-apopo kei',
      allowSession: 'Tukuna atu i he session ni',
      alwaysAllowMenu: 'Tukuna atu maʻu…',
      jumpToApproval: 'E fiema kei fokotuʻu',
      reject: 'Tolakaki',
      alwaysTitle: 'Tukuna atu maʻu i he polokalamu ni?',
      alwaysDescription: pattern =>
        `ʻOku fakaokefu e pattern “${pattern}” ki ho'o allowlist tumau (~/.openamer/config.yaml). ʻE ʻikai toe fehuʻi e OpenAmer ki he ngaahi command pehē ani — ʻi he session ko ʻení pe ko ha session ʻa kimuʻa.`,
      alwaysAllow: 'Tukuna atu maʻu'
    },
    clarify: {
      notReady: 'ʻOku taʻe fakaʻotiʻi ange he fakamatala',
      gatewayDisconnected: 'ʻOku taʻe fakaʻhonoʻi he gateway ʻa OpenAmer',
      sendFailed: 'ʻE hā ʻo fai ʻo toe ʻa fakatonu ʻo fakamatala',
      loadingQuestion: 'ʻOku fakaʻaʻō ʻo feʻitokai…',
      other: 'Tutu (tautaha ki ho ea o ka hae)',
      placeholder: 'Tautaha ki ho ea o ka hae…',
      skip: 'Tohi',
      skipped: 'Tohi',
      continueLabel: 'Fakatamana',
      lateAnswer: (question, choice) => `Re: "${question}" — ʻeku tali: ${choice}`,
      lateAnswerTip: "Tānaki le hae ni fekunge 'o ka hoko",
      lateAnswerHint: "Le faka'anga 'o fei'ia koe 'o toe fakamatali. Filiga ki se tofi e fili kei hoko."
    }
  },
  prompts: {
    gatewayDisconnected: 'Koe ʻe ʻi he fakaʻhono ʻa e pōfeta OpenAmer',
    sudoSendFailed: 'ʻE hiki ʻe faa ʻa e ʻoten kaupapa sudo',
    secretSendFailed: 'ʻE hiki ʻe faa ʻa e sēkisi',
    sudoTitle: 'ʻOten kaupapa ʻo e puleʻo',
    sudoDesc:
      'E hiahia OpenAmer he ʻoten kaupapa sudo ke fakahoko he komando ʻo e ʻai. ʻO ia ʻa e ʻai fakatou ʻo ia ki he ʻagenti ʻo e kīʻī ʻi he fesikotu.',
    sudoPlaceholder: 'ʻOten kaupapa sudo',
    secretTitle: 'Kuo fiaina he sēkisi',
    secretDesc: 'E hiahia OpenAmer he tofiʻanga fakamōlō ke toe fakahoko.',
    secretPlaceholder: 'ʻOten mālōlō sēkisi'
  },
  desktop: {
    audioReadFailed: 'ʻE hiki ʻe faa fanau e ʻo e leo kuo fakamataʻu',
    sessionUnavailable: 'Koe ʻe ʻi he sesibe',
    createSessionFailed: 'ʻE hiki ʻe faa fokoi e sesibe',
    promptFailed: 'ʻE hiki ʻe faa fai ʻa e paloti',
    providerCredentialRequired: 'ʻAmeliʻi he tofiʻanga fakamōlō ʻo e tokolahi ʻa hoʻo ʻo muʻa kihe mesea.',
    emptySlashCommand: 'Komando / hakaʻu tūʻē',
    desktopCommands: 'Ngā komando ʻo e tēlēvisi',
    yoloArmed: 'E maʻu ona haʻ YOLO ʻo e talanoa ni',
    yoloOff: 'YOLO kuo ngata',
    yoloToggleFailed: 'ʻE hiki ʻe faa fakafoʻohia YOLO',
    unknownProfile: 'Profili ʻe ʻita',
    setProfileFailed: 'ʻE hiki ʻe faa pani e profili',
    sttDisabled: 'Kuo hiki lea ki he toʻi ʻo e lea i he nā fakatonotono.',
    stopFailed: 'ʻE hiki ʻe faa tauʻatāina',
    regenerateFailed: 'ʻE hiki ʻe faa toe fakatupu',
    editFailed: 'ʻE hiki ʻe faa fakaikawai',
    resumeFailed: 'ʻE hiki ʻe faa toe hoko',
    resumeStrandedTitle: 'ʻE hiki ʻe faa uta e sesibe ni',
    resumeStrandedBody:
      'ʻE hiki ʻe faa fakaʻhono ki he sesibe ni, ʻa ia na hoko ʻa e taʻu faa foki ʻa e ʻOtē. Kihe vakaʻo, fakatokanga ʻa e ʻOtē ke rere, ʻa ia ke toe fakamālō.',
    resumeRetry: 'Foki',
    nothingToBranch: 'Koe ʻo mea e tofi atu ai',
    branchNeedsChat: 'Tohi pe toe hoko e talanoa ʻa hoʻo tofi atu.',
    sessionBusy: 'Kuo tofi e sesibe',
    branchStopCurrent: 'Tauʻatāina e hoko ʻo nenesē ni ʻa hoʻo talanoa ʻa e talanoa.',
    branchNoText: 'ʻE ʻi he mesea ni he toʻi ke tofi atu ai.',
    branchFailed: 'ʻE hiki ʻe faa tofi atu',
    deleteFailed: 'ʻE hiki ʻe faa tēsiʻi',
    skillCommandsAvailable: count => `Ngaahi fekau pōtoʻi ʻe ${count} ʻoku maʻu.`,
    warningLine: message => `fakatonulea: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} ki he session ko ʻení}`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Profile: ${current}. Fakaʻaongaʻi e /profile <name> pe ko e picker "New session" ke kamata ha chat ʻi ha profile ʻeke.`,
    noProfileNamed: (target, available) => `ʻIkai ha profile ʻoku ngoa "${target}". ʻOku available: ${available}`,
    newChatsProfile: name => `Ngaahi talanoa foʻou te nau fakaʻaongaʻi ʻa e pōfaila ${name}.`,
    branchTitle: n => `Tōpuni: Vaʻaka #${n}`,
    archived: 'U fokotuʻa',
    archiveFailed: "Hele 'o e fokotuʻa",
    cwdChangeFailed: "Hele 'o e faka'akina 'o e fokotuʻa tauhi ngā mahina",
    cwdStagedTitle: "U fakatau 'o e fokotuʻa tauhi ngā mahina",
    cwdStagedMessage:
      "Toe faka'amole 'o e backend desktop ki he faka'anga 'o e faka'akina 'o e fokotuʻa tauhi ngā mahina 'o e session 'o ni.",
    modelSwitchFailed: "Hele 'o e faka'akina 'o e model",
    sessionExported: "U faka'aka 'o e session",
    sessionExportFailed: "E ʻikai faʻa faka'aka 'o e session",
    imageSaved: "U fokotuʻa 'o e ata",
    downloadStarted: "U faka'amole 'o e tauʻatāina",
    restartToUseSaveImage: "Toe faka'amole OpenAmer Desktop ki he faka'uso 'o e fokotuʻa ata.",
    restartToSaveImages: 'Bweza OpenAmer Desktop kuti usunge zifanikiso',
    imageDownloadFailed: 'Kutola ifanikiso kwafwa',
    openImage: 'Jula ifanikiso',
    downloadImage: 'Tola ifanikiso',
    savingImage: 'Kusunga ifanikiso',
    imagePreviewFailed: 'Kubona ifanikiso kwafwa',
    imageAttach: 'Kubikka ifanikiso',
    imageWriteFailed: 'Kulemba ifanikiso ku diski kwafwa.',
    imageAttachFailed: 'Kubikka ifanikiso kwafwa',
    attachImages: 'Bikka zifanikiso',
    clipboard: 'Bodo ya kukopa',
    noClipboardImage: 'Takuna ifanikiso mu bodo ya kukopa',
    clipboardPasteFailed: 'Kupasta kwa clipboard kwalepa',
    dropFiles: 'Tula mafayilo',
    handoff: {
      pickPlatform: 'Sala kwa kuya',
      success: platform => `Kwaperekedwa kuli ${platform}. Yamba kuno nthawi iliyonse.`,
      systemNote: platform => `↻ Kwaperekedwa kuli ${platform} — yamba kuno nthawi iliyonse.`,
      failed: error => `Kupereka kwalepa: ${error}`,
      timedOut: 'Kulindila gateway kwatha nthawi. `openamer gateway` ilagwira ntchito?'
    }
  },
  common: {
    apply: 'pali',
    back: 'monsi',
    save: 'awen',
    saving: 'awen…',
    cancel: 'weka',
    change: 'ante',
    choose: 'alasa',
    clear: 'ala',
    close: 'pini',
    collapse: 'lili',
    confirm: 'lon',
    connect: 'kama',
    connecting: 'kama…',
    continue: 'awen',
    copied: 'sama',
    copy: 'sama',
    copyFailed: 'sama ike',
    delete: 'weka',
    docs: 'lipu',
    done: 'pini',
    error: 'Kesakesa',
    expand: 'Fakalatu',
    failed: 'Fela',
    formatJson: 'Foomāti JSON',
    free: 'Mālie',
    loading: 'Loadi…',
    notSet: 'Kai fakatu',
    refresh: 'Fakahou',
    remove: 'Huti',
    replace: 'Fakapapau',
    retry: 'Fakamuli',
    run: "Tu'u",
    send: "Tu'usi'a",
    set: 'Fakatu',
    skip: 'Hili',
    update: "Fakahou'aki",
    tryHint: term => `Uluaki “${term}”`,
    on: "Tu'u",
    off: 'Hoko'
  },
  fileMenu: {
    revealFinder: "Fakailoa'i 'i Finder",
    revealExplorer: 'Whakaatu i te File Explorer',
    revealFileManager: 'Takataka i te pōkete',
    revealInSidebar: 'Whakaatu i te filetree',
    copyPath: 'Tohi te ara',
    copyRelativePath: 'Tohi te ara whai',
    rename: 'Tohi fōʻou…',
    delete: '删除',
    renameTitle: 'Tohi fōʻou',
    renameLabel: 'Mātaʻa fōʻou',
    deleteTitle: name => `Tāmateʻi ʻa e ${name}?`,
    deleteBody: 'Ka hiki ia ki te otepoti — e taʻea ʻo ʻe toe foki mai ʻa ia mai ʻi he kōina.',
    pathCopied: 'Uta kua tohi'
  },
  remoteDisplayBanner: {
    message: reason =>
      `nasin sitelen ilo li lon — sike sinpin weka li kama sona (${reason}). wawa GPU li pini tan wile ala e pimeja sin.`
  },
  language: {
    label: 'Toki',
    description: 'Wile e toki pi ilo sijelo.',
    saving: 'Awen e toki…',
    saveError: 'Ante toki li pakala',
    switchTo: 'Ante e toki',
    searchPlaceholder: 'Fakahū ki he lea…',
    noResults: 'Kai lea ne mau kiʻi'
  },
  skills: {
    tabSkills: 'Ngaahi taukei',
    tabToolsets: 'Ngaahi meʻangāue',
    tabMcp: 'MCP',
    tabHub: 'Vakai ki he senitaá',
    all: 'Kotoa',
    searchSkills: 'Kumi ha taukei...',
    searchToolsets: 'Kumi ha meʻangāue...',
    refresh: 'Fakafoʻou ʻa e ngaahi taukei',
    refreshing: 'ʻOku fakafoʻou ʻa e ngaahi taukei',
    loading: 'ʻOku uta ʻa e ngaahi meʻa ʻe lava...',
    noSkillsTitle: 'ʻIkai maʻu ha taukei',
    noSkillsDesc: 'ʻAhiʻahi kumi fakalūkufua ange pe fili ha faʻahinga kehe.',
    noToolsetsTitle: 'ʻIkai maʻu ha ngaahi meʻangāue',
    noToolsetsDesc: 'ʻAhiʻahi kumi fakalūkufua ange.',
    noDescription: 'ʻIkai ha fakamatala.',
    configured: 'Kuo fokotuʻutuʻu',
    needsKeys: 'Fiemaʻu ha ngaahi kī',
    visionModelHint:
      'ʻOku ngāueʻaki ʻe he sio fakatātaá ʻa e fokotuʻutuʻu hoʻo mōtolo tokoní — fili ai ʻa e mōtolo ʻoku lava ʻo ngāue ki he ngaahi ʻatá, kae ʻikai ʻi heni maʻá e kautaha taki taha.',
    visionModelLink: 'Fili ʻa e mōtolo sio fakatātaá ʻi he Ngaahi fokotuʻutuʻu → Ngaahi mōtolo',
    toolsetsEnabled: (enabled, total) => `Kuo fakangofua e kulupu meʻangāue ${enabled}/${total}`,
    configureToolset: label => `Fokotuʻutuʻu e ${label}`,
    toggleToolset: label => `Fakamoʻui/tamateʻi e kulupu meʻangāue ${label}`,
    skillsLoadFailed: 'ʻIkai lava ʻo uta e ngaahi taukei',
    toolsetsRefreshFailed: 'ʻIkai lava ʻo fakafoʻou e ngaahi kulupu meʻangāue',
    skillEnabled: 'Kuo fakangofua e taukei',
    skillDisabled: 'Kuo taʻofi e taukei',
    toolsetEnabled: 'Kuo fakangofua e kulupu meʻangāue',
    toolsetDisabled: 'Kuo taʻofi e kulupu meʻangāue',
    appliesToNewSessions: name => `ʻOku ngāue e ${name} ki he ngaahi sēsini foʻou.`,
    failedToUpdate: name => `ʻIkai lava ʻo fakafoʻou e ${name}`,
    sortMostUsed: 'Ngāueʻaki lahi taha',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Ngāueʻaki lahi taha',
    sortLeastUsedAsc: '↑ Ngāueʻaki siʻisiʻi taha',
    enableAll: 'Fakaʻatā kotoa',
    disableAll: 'Taʻofi kotoa',
    disableUnused: 'Taʻofi ʻa e meʻa ʻoku ʻikai ngāueʻaki',
    bulkUpdated: count => `Kuo fakaleleiʻi ʻa e ${count} ${count === 1 ? 'item' : 'items'} ki he ngaahi sēsini foʻou.`,
    bulkNoChange: 'ʻOku ʻikai ha meʻa ke liliu.',
    usageCount: count => `ngāueʻaki tuʻo ${count}`,
    provenance: {
      agent: 'Kuo ako',
      bundled: 'Kuo ʻosi fakakau',
      hub: 'Senitā'
    },
    emptyNoneFound: noun => `ʻIkai maʻu ha ${noun}`,
    emptyNothingMatches: query => `ʻIkai ha meʻa ʻe tatau mo e “${query}”.`,
    emptyNoneAvailable: noun => `ʻOku teʻeki ke ʻi ai ha ${noun}.`,
    changesApplyNewSessions: 'ʻE ngāue ʻa e ngaahi liliú ʻi he ngaahi sēsini foʻou.',
    skillUpdated: 'Kuo fakafoʻou ʻa e taukeí',
    edit: 'Fakatonutonu',
    archive: 'Tauhi',
    skillArchivedTitle: 'Kuo tauhi ʻa e taukeí',
    skillArchivedMessage: 'ʻE lava ʻo fakafoki ʻaki ʻa e openamer curator restore.',
    hub: {
      searchPlaceholder: 'Kumi ʻi he senitā taukeí',
      search: 'Kumi',
      searching: 'ʻOku kumi...',
      connectingHubs: 'ʻOku fehokotaki ki he ngaahi senitā taukei...',
      connectedHubs: 'Ngaahi senitā kuo fehokotaki:',
      featured: 'Ngaahi taukei kuo filifilia',
      landingHint:
        'Fekumi ʻi he senitā ke vakai ki he ngaahi taukei ʻe lava ʻo fokotuʻu mei he lisi fakaʻofisiale, GitHub, mo e ngaahi maʻuʻanga tokoni ʻa e komiunitií.',
      noResults: 'ʻOku ʻikai maʻu ha taukei ʻoku hoa ʻi he senitaá.',
      resultCount: (count, ms) => `${count} ola${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Kuo ʻosi e taimi tatali: ${sources}`,
      installed: 'Kuo fokotuʻu',
      install: 'Fokotuʻu',
      installing: 'ʻOku fokotuʻu...',
      uninstall: 'Toʻo',
      uninstalling: 'ʻOku toʻo...',
      updateAll: 'Kuo fokotuʻu ʻa e fakalelei',
      updating: 'ʻOku fakaleleiʻi...',
      preview: 'Vakai tomuʻa',
      scan: 'Sivi',
      scanning: 'ʻOku sivi...',
      close: 'Tāpuni',
      files: 'Ngaahi faile',
      noReadme: 'ʻOku ʻikai ha vakai tomuʻa SKILL.md ki he taukei ni.',
      trust: {
        builtin: 'ʻosi fakakau',
        trusted: 'falalaʻanga',
        community: 'komiuniti'
      },
      verdictSafe: 'Malu',
      verdictCaution: 'Fakatokanga',
      verdictDangerous: 'Fakatuʻutāmaki',
      policyAllow: 'ʻOku ngofua ke fokotuʻu',
      policyAsk: 'Vakaiʻi kimuʻa pea fokotuʻu',
      policyBlock: 'ʻOku taʻofi ʻe he tuʻutuʻuni hono fokotuʻu',
      findings: count => `${count} meʻa naʻe ʻilo${count === 1 ? '' : 's'}`,
      noFindings: 'ʻOku ʻikai ha palopalema maluʻi naʻe ʻilo.',
      installStarted: name => `ʻOku fokotuʻu ʻa e ${name}...`,
      uninstallStarted: name => `ʻOku toʻo ʻa e ${name}...`,
      updateStarted: 'ʻOku fakafoʻou ʻa e ngaahi taukei kuo fokotuʻu...',
      actionFailed: 'Naʻe ʻikai lava ʻa e ngāue ki he taukei',
      actionLog: 'Lekooti ʻo e ngaahi ngāue',
      loadFailed: 'ʻIkai lava ke fakaʻaliʻali ʻa e senitā taukei',
      previewFailed: 'ʻIkai lava ke tomuʻa sio ki he taukei',
      scanFailed: 'ʻIkai lava ʻa e sivi malu',
      searchFailed: 'ʻIkai lava ʻa e kumi ʻi he senitā'
    },
    tabPlugins: 'Plugin',
    searchPlugins: 'Kumi plugin...',
    pluginsCount: n => `${n} polokini`,
    pluginsEmptyTitle: "Hē 'ikai ma'u ha plugin",
    pluginsEmptyDesc:
      "Install ha taha mei ha Git repository 'i he 'olunga — 'oku 'ikai hoko ha plugin agent talu ai pea 'e lava 'o fakafe'eleke.",
    pluginsNoMatch: "Hē 'ikai ma'u ha plugin 'i he kumí ni",
    pluginsLoadFailed: "Kuo sole hono load 'o e plugin",
    pluginsInstall: "Fokotu'u",
    pluginsInstallOk: name => `Kuo install e Plugin "${name}"`,
    pluginsInstallFailed: 'Kuo sole hono install',
    pluginsInstallPlaceholder: 'owner/repo pe https://github.com/owner/repo',
    pluginsRescan: 'Kumi toe',
    pluginsRescanFailed: 'Kuo sole hono kumi toe',
    pluginsStatusDisabled: "lelei'i",
    pluginsStatusEnabled: "fakafe'eleke",
    pluginsSearchFailed: "Kuo sole hono kumi 'i he GitHub",
    pluginsDiscoverAction: query => `Kumi 'i he GitHub ki he "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositories ʻo openamer-plugin ki he "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Hē 'ikai ma'u ha me'a 'i he GitHub ki he "${query}" — 'oku kumi pē 'a e kumi ko 'ení ha repository 'oku 'i ai e topic openamer-plugin, pea 'oku faka'osi 'a e kumi GitHub 'oku 'ikai faka'atā. Install ha owner/repo totonu 'i he 'olunga.`,
    pluginsStatusInactive: "ta'efa'a",
    pluginsToggleFailed: "Kuo sole hono fetongi 'o e state 'o e plugin"
  },
  statusStack: {
    agents: 'Ngā puleʻanga',
    background: count => `${count} Tauʻatāina`,
    subagents: count => `${count} Pule fōki${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Ngā fakataha ${done}/${total}`,
    running: 'Tono',
    stop: 'Imika',
    dismiss: 'Liʻa',
    exit: code => `putu ${code}`,
    coding: {
      title: 'Tauʻatāina mahi',
      noBranch: 'ʻAha tauʻatāina',
      detached: 'Manga',
      clean: 'Māʻonā',
      changed: count => `${count} hoko`,
      ahead: count => `${count} mua`,
      behind: count => `${count} hoko mai`,
      review: 'Fakaʻataga',
      close: 'Kataki',
      openChanges: "Faka'ava ngā Hoko",
      openFile: "Faka'ava Tauʻāfā",
      stage: 'Tauʻe',
      unstage: 'Wehe tauʻe',
      stageAll: 'Tauʻe kotoa',
      viewAsTree: "Faka'ata tauʻatāina",
      viewAsList: "Faka'ata lisi",
      revert: 'Foki',
      revertAll: 'Foki kotoa',
      revertConfirm:
        "Ko hiki ngā hoko ʻo e tauʻāfā ni, pea foki ʻo e tauʻāfā ki he ʻOtanga fokai hoko? ʻE he ʻi faka'undo.",
      revertAllConfirm: "Ko hiki ngā hoko kotoa, pea foki ngā tauʻāfā ki he ʻOtanga fokai hoko? ʻE he ʻi faka'undo.",
      staged: 'Kuo tauʻe',
      noChanges: 'ʻOkaʻi ngā hoko',
      notRepo: 'ʻOkaʻi e tauʻatāina Git',
      noDiff: "ʻOkaʻi e faka'ohia ke faka'atu",
      scopeUncommitted: 'ʻOkaʻi fokai hoko',
      scopeBranch: 'ʻAha',
      scopeLastTurn: 'Hoko ʻo muʻi',
      commit: 'Fakamaʻu',
      commitAndPush: 'Fokai hoko & Tono',
      commitPlaceholder: 'Mēsiji (⌘↵ ke fokai hoko)',
      generateCommitMessage: 'Hokohoko e mēsiji fokai hoko',
      stopGenerating: 'Sāki hokohoko',
      createPr: 'Hokohoko PR',
      openPr: "Faka'ava PR",
      ghMissing: "Tāngia e GitHub CLI (gh) pea hoko mai ke faka'ava ngā PR",
      agentShip: "Kole ki he OpenAmer ke faka'ava PR",
      agentShipPrompt:
        "Fakaʻataga ngā hoko ʻi ni, fokai hoko ʻi he mēsiji conventional-commit māʻonā, tono e ʻaha, pea faka'ava e pull request.",
      newBranch: 'ʻAha foʻou',
      branchOffFrom: base => `Branch foʻou mei he ${base}`,
      switchTo: branch => `Sui ki he ${branch}`,
      switchFailed: branch => `ʻIkai ke lava ʻo sui ki he ${branch}`,
      worktrees: 'Ngā tauʻatāina mahi'
    }
  },
  updates: {
    stages: {
      idle: 'Teuteute…',
      prepare: 'Teuteute…',
      fetch: 'Tōnga…',
      pull: 'Hau pau…',
      pydeps: 'Hoko atu…',
      update: 'Teʻe hoko OpenAmer…',
      rebuild: 'Teʻe toe hoko e app desktop…',
      restart: "Teʻe toe faka'otua OpenAmer…",
      done: 'Kuo hoko',
      manual: 'Hoko mai ʻo e terminal ʻo ho',
      guiSkew: 'Hoko e app desktop',
      error: 'Kuopau e hoko'
    },
    checking: 'Teʻe huli ngā hoko…',
    checkFailedTitle: "Ko lava 'o huli ngā hoko",
    tryAgain: 'Fakatatau foʻou',
    notAvailableTitle: 'ʻOkaʻi e hoko',
    unsupportedMessage: "ʻE he ʻi faka'ava e OpenAmer ʻo ni ke hoko ʻo e ʻa app.",
    connectionRetry: 'Siʻi ʻo hoʻo ʻinitaneti pea toki toe fakatagaini.',
    latestBody: 'Ke ʻoʻo ʻa hoʻo version foʻou tala ʻe ʻo hoko.',
    latestBodyBackend: 'Ke ʻoʻo ʻa e backend i he version foʻou tala ʻe ʻo hoko.',
    allSetTitle: 'ʻO kotoa ʻa hoʻo',
    availableTitle: 'ʻO hā ʻo hoʻo fakaʻofua foʻou',
    availableBody: 'ʻO hā ʻo hoʻo version foʻou ʻo OpenAmer ʻo fakaʻanga ʻa e tauʻatāina.',
    availableTitleBackend: 'ʻO hā ʻo hoʻo fakaʻofua foʻou ʻo e backend',
    availableBodyBackend: 'ʻO hā ʻo hoʻo version foʻou ʻo e backend ʻo OpenAmer ʻo fakaʻanga ʻa e tauʻatāina.',
    availableBodyNoChangelog:
      'ʻO hā ʻo hoʻo version foʻou. ʻO ʻikai ʻi ai ʻa e fakaʻamata ʻo e version ʻo e ʻaʻoga fakaʻanga ʻa.',
    updateNow: 'Fakaʻofua ʻa ʻo hoko',
    maybeLater: 'Hiki ʻo hoko',
    moreChanges: count => `+ ${count} toe fakaʻofua${count === 1 ? '' : 's'} ʻo kau.`,
    manualTitle: 'Lolo mai ho e terminali',
    manualBody:
      'U installi OpenAmer mai ki he command line, ko ia ʻo fakafoʻo hoko mai ki ai. Tēkita ʻo hiki ʻe ia ki ho e terminali:',
    manualPickedUp: 'OpenAmer foʻo e version foʻou ʻa e taimi e toe laʻo ai ʻe koe.',
    guiSkewTitle: 'Fakafoʻo laʻo e app desktop',
    guiSkewBody:
      'U fakafoʻo ʻo e backend, kāinga ʻa e pakeka ʻo eni app desktop ʻa e ʻikai hoki. Fakafoʻo ki ʻo toe fakafoʻo ʻe ia pe fakafoʻo ʻo toe install ʻa e app desktop ʻa OpenAmer (ho AppImage / .deb / .rpm) ke taa.',
    copy: 'Tohi',
    copied: 'U tohi',
    done: 'I lava',
    applyingBody:
      'E toki e OpenAmer updater ʻo e hoko ʻo ia ʻi he window ʻo ia ʻo toe laʻo atu ʻa OpenAmer ʻa e hiki ʻo ia. ʻAua ʻe toe laʻo ʻe koe ʻa OpenAmer ʻo ia ʻi he taimi ʻo fakafoʻo ana.',
    applyingBodyBackend:
      'E fakafoʻo ʻo e backend ʻo ʻo faʻa ʻo ia ʻo toe fakafoʻo. Toe hoko mai ʻa OpenAmer ʻa e hoki ʻo ia.',
    applyingClose:
      'E tapea ʻa eni window ʻi he taimi ʻo fakafoʻo, ʻo hiki ʻo toe laʻo atu ʻa OpenAmer ʻo ia ʻo ia ʻe ia.',
    errorTitle: 'ʻE ʻikai vela ʻo fakafoʻo',
    errorBody: 'ʻOku ʻikai ha palopalema — naʻe ʻikai ha meʻa naʻe mole. ʻE lava ke ke toe feinga he taimi ni.',
    notNow: 'ʻIkai he taimi ni',
    applyStatus: {
      preparing: 'Fakafoʻou ʻa e backend…',
      pulling: 'ʻOku fakafoʻou ʻa e backend…',
      restarting: 'ʻOku toe kamata ʻa e backend ke uta ʻa e fakafoʻou…',
      notAvailable: 'ʻOku ʻikai maʻu ha fakafoʻou maʻa e backend ni.',
      failed: 'Naʻe ʻikai lava ʻa e fakafoʻou ʻo e backend.',
      noReturn:
        'Naʻe ʻikai toe ʻi he initaneti ʻa e backend. Mahalo naʻe ʻikai kakato ʻa e fakafoʻou — vakaiʻi ʻa e host ʻo e backend.'
    },
    appErrors: {
      updateLocked:
        'Naʻe fakangata ʻa e fakafoʻou: ʻoku ʻi ai ha matapaʻi OpenAmer ʻe taha pe ha terminal ʻoku fakalele ʻa e openamer ʻoku ne taʻofi ʻa e fokotuʻu ni. Tāpuni ia pea toe feinga.',
      updateFailed:
        'Naʻe ʻikai kakato ʻa e fakafoʻou. ʻOku ʻikai ha palopalema — naʻe ʻikai ha meʻa naʻe mole. ʻE lava ke ke toe feinga he taimi ni.'
    }
  },
  install: {
    stageStates: {
      pending: 'Tatali',
      running: 'Fokotuʻu',
      succeeded: 'ʻOtua',
      skipped: 'Liʻua',
      failed: 'Hingo'
    },
    oneTimeTitle: 'E hiahia OpenAmer ʻo e faʻainstall ʻe tahi',
    unsupportedDesc: platform =>
      `ʻO ke faʻainstall ʻo e fakatōmowai ʻi he fakaʻotu fakapolo ʻa e ${platform} ʻa e hoko ʻa. Katahano Tēminal ʻo e fanga ʻo e kauoha ʻo lalo, ʻo hiki hoki ʻe ʻa app ni. ʻE liʻua ʻe ʻa ʻo e fakaʻotu ʻo muʻa ʻi he hoko ʻa ʻe.`,
    installCommand: 'Kauoha ʻo e faʻainstall',
    copyCommand: 'Kauoha ʻo e kopi',
    viewDocs: 'Tohi ʻo e fakamōtui ʻo e faʻainstall',
    installTo: 'ʻE faʻainstall ki',
    retryAfterRun: 'ʻO au ʻi fanga -- toe fai',
    setupChoiceTitle: 'Tunu OpenAmer Desktop',
    setupChoiceDesc:
      'Fakapā ʻa app ni ki he OpenAmer gateway ʻo e ʻo hoko ʻe ʻa, ʻo faʻainstall OpenAmer ʻi he kōmputa ni.',
    connectExistingTitle: "Faka'otonga ki OpenAmer o hokitani",
    connectExistingShort: "Faka'otonga o hokitani",
    connectExistingDesc:
      "Faka'ohoa 'o e backend 'o e tu'uli faka'otonga tokiohi pe faka'otonga 'i he browser. 'E 'i ai 'a e faka'ohoa 'o e faikava 'o loko.",
    installLocalTitle: "Faka'ohoa OpenAmer 'i he loko",
    installLocalDesc: "Tohutohu OpenAmer, faka'ohoa e mahina 'o Python, ka fakamahi e backend 'i he komeputa 'o ni.",
    localStartUnavailable: "Na'e 'ikai lava 'o faka'ohoa 'o e loko. Toe faka'otonga OpenAmer Desktop ka toe fakamahi.",
    remoteSetupTitle: "Faka'otonga ki OpenAmer o hokitani",
    remoteSetupDesc:
      "Ento'i e URL 'o e gateway 'o ho'o. OpenAmer Desktop 'e fakatatau 'o e 'a e tokiohi pe faka'otonga 'i he browser.",
    remoteUrlTitle: "URL 'o e gateway",
    remoteUrlDesc: "Faka'ohoa e URL fakatupu 'o e gateway 'o OpenAmer, 'o ki he https:// 'a e tu'uli.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: "Fakatatau e faka'otonga 'o e gateway...",
    probeError: "Na'e 'ikai lava 'o fakahu atu ki e gateway 'o OpenAmer ena.",
    identityProvider: "e provider 'o ho'o identity",
    authTitle: "Faka'otonga",
    authNeedsOauth: provider => `Sign in ʻi he ${provider} ʻaʻu ki he testing ʻo e gateway ko ʻení.`,
    authSignedIn: "Na'e faka'otonga faka'ohoa 'i he browser.",
    connected: "Faka'otonga",
    signIn: "Faka'otonga faka'ohoa",
    signInWith: provider => `Sign in ʻi he ${provider}`,
    enterUrlFirst: "Ento'i 'a e URL 'o e gateway 'o mu'a.",
    signInIncomplete: "Na'e tapu e matapihi 'o e faka'otonga 'o mu'a 'i ha faka'otonga 'o faka'ohoa.",
    tokenTitle: "Tokiohi 'o e sesisoni",
    tokenDesc: "Pasi e toki 'o e sesisoni 'i he faili .env 'o e gateway 'o e tu'uli.",
    pasteSessionToken: "Pasi e toki 'o e sesisoni",
    incompleteSignInTest: "Faka'otonga faka'ohoa 'o mu'a 'o e fakamahi 'o e gateway 'o OAuth ena.",
    incompleteTokenTest: "Ento'i 'a e toki 'o e sesisoni 'o mu'a 'o e fakamahi 'o e gateway ena.",
    testConnection: "Fakamahi e faka'otonga",
    testSucceeded: (baseUrl, version) => `Kuo fakafekau ki he ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: "Faka'ohoa ka toe faka'otonga",
    backToSetup: 'Foki',
    failedTitle: "Na'e 'ikai monu'a e faka'ohoa",
    settingUpTitle: "Faka'ohoa e OpenAmer Agent",
    finishingTitle: "Faka'finisia",
    failedDesc:
      "Na'e 'ikai monu'a 'a e taimi 'e tisi 'o e faka'ohoa. 'I he Windows, 'e fa'ohia 'a ena 'o e mea 'e hoko 'a e OpenAmer CLI pe desktop. Faka'ofio e OpenAmer 'o e fakamahi, ka toe fakamahi. Vakiohola e faka'ohoa 'o mu'a pe e log 'o e desktop 'o e transcript 'o e lao.",
    activeDesc:
      "Ko e faka'ohoa 'o e taimi 'e tisi. Ko e installer 'o OpenAmer 'o e tohutohu e ngā dependensi ka faka'efi'efi 'o ho'o mīkini. 'E faka'ohoa e taimi 'o mu'a 'e hoki 'o e faka'ohoa ena.",
    progress: (completed, total) => `${completed} e ${total} hoko kuo oti`,
    currentStage: stage => ` -- ʻi he taimi ni: ${stage}`,
    fetchingManifest: "Fakatupu e manifest 'o e installer...",
    error: 'Sē hē',
    hideOutput: "Faka'fono e hu'oku 'o e installer",
    showOutput: "Faka'ata e hu'oku 'o e installer",
    lines: count => `${count} laina${count === 1 ? '' : 's'}`,
    noOutput: "'E 'i ai 'a e hu'oku 'o e hoko.",
    cancelling: "Faka'cancel ana...",
    cancelInstall: "Faka'cancel e faka'ohoa",
    transcriptSaved: "Na'e save e transcript 'o e lao ki",
    copiedOutput: "Na'e kopa!",
    copyOutput: "Kopoe e hu'oku",
    reloadRetry: 'Tōfua ka toe fakamahi'
  },
  onboarding: {
    headerTitle: "Ko e faka'ohoa 'o ho'o ki OpenAmer Agent",
    headerDesc:
      "Faka'otonga ki e provider 'o e mōdeli ka faka'omi e talanoa. Ko e lao 'o e fili 'e tofi 'a e click 'e tisi.",
    preparingInstall:
      "Ko OpenAmer 'o e faka'finisia e faka'ohoa. 'O fa'ohia 'e hoko 'o e miniti 'i he fakamahi 'o mu'a.",
    starting: "Faka'omi OpenAmer…",
    lookingUpProviders: 'Fakatupu e providers...',
    collapse: "Faka'faka'iki",
    otherProviders: "Providers 'o tu'uli",
    haveApiKey: "'O ku 'i ha e key 'o e API",
    chooseLater: "'E faka'ohoa 'e 'o u fili e provider 'i he hoko",
    recommended: "Faka'fakamahina",
    connected: "Faka'otonga",
    featuredPitch:
      "Ko e subscription 'e tisi, 300+ mōdeli frontier — ko e fomba faka'fakamahina 'o e fakamahi OpenAmer",
    fireworksPitch: "API 'o e mōdeli tu'uli — mōdeli frontier 'i he Fireworks",
    openRouterPitch: 'Kiyi imoza, mazana ya modeli — chisankho chabwino',
    apiKeyOptions: {
      fireworks: {
        short: 'API ya modeli yachindunji',
        description: 'Kufikira mwachindunji ku modeli zosungidwa ndi Fireworks AI.'
      },
      openrouter: {
        short: 'kiyi imoza, modeli zambiri',
        description: 'Imasunga mazana ya modeli kuseri kwa kiyi imoza. Chisankho chabwino pa kukhazikitsa kwatsopano.'
      },
      openai: {
        short: 'Ngaahi sīpinga kalasi GPT',
        description: 'Hū hangatonu ki he ngaahi sīpinga ʻo OpenAI.'
      },
      gemini: {
        short: 'Ngaahi sīpinga Gemini',
        description: 'Hū hangatonu ki he ngaahi sīpinga Google Gemini.'
      },
      xai: {
        short: 'Ngaahi sīpinga Grok',
        description: 'Hū hangatonu ki he ngaahi sīpinga xAI Grok.'
      },
      local: {
        short: 'fakalele ʻe koe',
        description:
          'Fakahāngai ʻa OpenAmer ki ha feituʻu hū fakalotofonua pe fakalele ʻe koe ʻoku fenāpānga mo OpenAI (vLLM, llama.cpp, Ollama, mo e alā meʻa pehē).'
      }
    },
    backToSignIn: 'Foki ki he hū ki loto',
    getKey: 'Maʻu ha kī',
    replaceCurrent: 'Fetongi ʻa e mahuʻinga lolotonga',
    pasteApiKey: 'Fakapipiʻi ʻa e kī API',
    localApiKeyPlaceholder: 'Ki e API (pe fakatongau ki ho endpoint pe)',
    couldNotSave: "E ta'e ʻa ki fakamono e tofiʻanga.",
    connecting: 'Fakafekumi',
    update: 'Fakafou',
    flowSubtitles: {
      pkce: 'E fakatokanga e browser koe ke fakamuna, pea ke hoko atu heni',
      device_code: 'E fakatokanga e peesi fakamao e browser koe — OpenAmer e fakafekumi taʻautō',
      external: 'Fakamuna taʻo ʻOtanga i terminal koe, pea toe mai ki talatala'
    },
    startingSignIn: provider => `Kamata ke sai-in ki he ${provider}...`,
    verifyingCode: provider => `Fakamamafa'i ho kōtū ki he ${provider}...`,
    connectedProvider: provider => `${provider} faka'ohai`,
    connectedPicking: provider => `${provider} faka'ohai. E filima'i e mōlī fokai...`,
    signInFailed: 'E hila e fakamuna. Toe fakamatau.',
    pickDifferentProvider: 'Sala mugwasyi wakusiyana',
    signInWith: provider => `Ingila na ${provider}`,
    openedBrowser: provider => `Twajula ${provider} mu bulausa wako.`,
    authorizeThere: 'Zumina OpenAmer kwenya.',
    copyAuthCode: 'Kopa kodi yazumina, ulate uinamike pasi.',
    pasteAuthCode: 'Namika kodi yazumina',
    reopenAuthPage: 'Jula kabili peji yazumina',
    autoBrowser: provider =>
      `Twajula ${provider} mu bulausa wako. Zumina OpenAmer kwenya, ula uyabungana kwabwene — takwe chakopa na chakunamika.`,
    reopenSignInPage: 'Jula kabili peji yakingila',
    waitingAuthorize: 'Tulindila kuti uzumine...',
    externalPending: provider =>
      `${provider} ingila kuchita CLI yayo mwini. Chita layini uyu mu terminal, ulate uboole kabili usale "Ndayingila":`,
    signedIn: 'Ndayingila',
    deviceCodeOpened: provider => `Twajula ${provider} mu browser yako. Nyika koodi iyi kwalo:`,
    reopenVerification: 'Jula peji yakusimikizya lwabili',
    copy: 'Kopa',
    defaultModel: 'Model wakusaanguna',
    freeTier: 'Chikamu chamahala',
    pro: 'Wapamwamba',
    free: 'Mahala',
    price: (input, output) => `${input} mu / ${output} kunja pa Mtok`,
    change: 'Sintha',
    startChatting: 'Talika',
    docs: provider => `${provider} mabuku`
  },
  modelPicker: {
    title: 'Sintha model',
    current: 'Lolotonga:',
    unknown: '(ʻikai ʻiloa)',
    search: 'Sivi ʻa e kau ʻoange mo e fakatātā...',
    noModels: 'ʻIkai ʻilo ha fakatātā.',
    addProvider: 'Tānaki ha meʻa ʻoange',
    loadFailed: 'Naʻe ʻikai lava ʻo uta ʻa e fakatātā',
    noAuthenticatedProviders: 'ʻIkai ha kau ʻoange kuo fakamoʻoniʻi.',
    pro: 'Palō',
    proNeedsSubscription: 'ʻOku fiemaʻu ʻe he fakatātā Palō ha sapisikulīpini OpenAmer ʻoku totongi.',
    free: 'Taʻetotongi',
    freeTier: 'Tuʻunga taʻetotongi',
    priceTitle: 'Totongi hū / ʻalu atu ki he miliona tōkeni',
    wasPrice: 'naʻe'
  },
  modelVisibility: {
    title: 'Ngaahi sīpinga',
    search: 'Kumi ngaahi sīpinga',
    noAuthenticatedProviders: 'ʻIkai ha kau-tokoni kuo fakamoʻoniʻi.',
    addProvider: 'Tānaki atu ha tokoni…'
  },
  errors: {
    genericFailure: 'Kuli kantu kakalepa',
    boundaryTitle: 'Kuli kantu kakaswa mu mawonekedwe',
    boundaryDesc: 'Mawonekedwe asangana na kukanganisa kusali kuyelwa. Maselelo yenu ni mipangilio yenu ili bwinu.',
    reloadWindow: 'Bweza window',
    openLogs: 'Jula ma log'
  },
  ui: {
    search: {
      clear: 'Fakamate e hū'
    },
    pagination: {
      label: 'Fakahuʻu',
      previous: 'Muli',
      previousAria: 'Hiki ki he pehe ʻi muʻa',
      next: 'Hiki atu',
      nextAria: 'Hiki ki he pehe hoko'
    },
    sidebar: {
      title: 'ʻEka ʻi toʻi',
      description: 'ʻOku fakaʻaliʻali ʻa e pae ʻaoʻao telefoni.',
      toggle: 'Fetongi pae ʻaoʻao'
    }
  },
  menu: {
    file: 'Faʻatonga',
    view: 'Sio',
    agent: 'Mugwasilizi',
    help: 'Fakamōlō',
    newSession: 'Sesi foʻou',
    settings: 'Fakafono',
    sidebar: 'Sautaha',
    fileBrowser: 'Pūʻatakala',
    layoutEditor: 'Pulelulu',
    skills: 'Busongo',
    cron: 'Ngāue tau',
    profiles: 'Mifaniso',
    agents: 'Bapangi',
    artifacts: 'Zilengwa',
    keybinds: 'Aka keyboard fakatupu',
    about: 'Ki he OpenAmer',
    search: 'Zunda',
    language: 'Fakaʻotonga',
    theme: 'Tēma',
    themeLight: 'Mālie',
    themeDark: 'Pō',
    themeSystem: 'Sistemu'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Ko e seti ʻa e OpenAmer Agent.',
          'Ko ena ʻe hokomhoku ʻa ʻo ʻena?',
          'Tohiatanga hoki ʻi he kisi.',
          'Ko hoʻo workspace, ʻo hoko ʻi he prompt.',
          'Ko seti ʻa loko ʻi he ʻo hoko.'
        ],
        bodies: [
          'Fakamolemole ʻa e fequestion, fakapasi ʻa e ʻerror, pe ʻo ki ʻi e repo. ʻO faʻa ʻo laʻaku e code, fakatatau ʻa e tools, ʻo ʻaʻahi ʻo fakahoko ʻa e ʻo.',
          'Fakamatala ʻa e task ʻi hoʻo kupu. ʻU fakaʻohoa ʻa e tools tafito, ʻo fakamatala ʻa hoʻoku plan, ʻo fakatohi ʻo fakatatau ʻi he ʻo hoko ʻa e ngaahi meʻa fakatupuleha.',
          'Tukunu ʻa e file path, traceback, pe ʻa e fakaʻidea. ʻU fakatutukutu, fakaʻatu ʻa e ngaahi step ʻo hoko, ʻo fakatokanga ʻe faʻohia ʻa e meʻa.',
          'Fakatatau ʻa e repo, fakatohi ʻa e ngaahi faili, fakatatau ʻa e ngaahi test, fakatohi ʻa e PR. Fakamolemole ʻa e kaupapa ʻo hoku, ʻo fakatatau ʻa e ngaahi meʻa fakamekanika.',
          'Tohi ʻa e task, fequestion, pe snippet. ʻO manatu ʻa e session, ʻo ʻohi ʻa e ngaahi source, ʻo ngalo ʻo fakamolemole ʻa loko ʻo ʻe ʻo fi.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ ko ena ʻe fakatatau ʻa ʻo ʻena?',
          '*stretches* ko seti ʻo code, nya',
          'mrrp! sesioni foʻou kuo toetuʻu',
          'fosi ʻo hiki, fokau ʻo puta',
          'nyaaa~ openamer ʻo fakamahi'
        ],
        bodies: [
          'paste mai ki he fesi, taumu e bug, pe ʻo tuku mai ki he repo. ʻo ta e feʻotu ʻo nga test ʻo fail, ʻo fokotuʻi e nga diff ʻo maʻa, nyan~',
          'fakamatala e ngāue. ʻo patch, test, ʻo ngoo ki he PR ʻo ho. tau faʻa e ʻo nga import ʻo taʻe faʻaohia!',
          'tuku mai ki he taumuʻa ʻo hoko ai ʻo kaʻe ʻo ʻalu. tokio, fokai, fakasihi - ʻo koto ʻo fosi ʻo hiki.',
          'paste mai ki he hoko pe ki he polani. ʻo debug ʻo pe ʻo ʻalu: faʻa mālie, lelei, ʻo fakaʻohia e zoomie.',
          'ʻo fua e ʻo hoʻo fesi, ʻo fakasihi ʻo hoʻo nga test, ʻo takalo ʻo hoko ʻo hoʻo branch ʻo fakatatau e commit ʻo maʻa.'
        ]
      },
      concise: {
        headlines: ['Teuteu.', 'E fakatamawaiti ki he hoʻo fakaʻinga', 'ʻAho.', 'E tuʻaki', 'Ho tau hoko'],
        bodies: [
          "Tokotohi ʻo e ngā'ue. Na hoko au.",
          'Tētaki e kōd, ngā hoko, pe ko e taumuʻa. Ngā tahi poto, ngā fakatikake fakavave.',
          "ʻO hū. Na hoko au 'o e lau fō, 'o e fakatokanga, 'o e tuku patch. 'Oikai e faka'ōlā.",
          "E lau tokotaha pe. Na hoko faka'ohia au 'o ka ʻa hoko.",
          'Fekau, pāsi, pe ko e lalo fō. Na hoko au ki te tofi.'
        ]
      },
      creative: {
        headlines: [
          'Repo hohola, kuror fakamatali',
          'Kanvas mō, komipilaʻi fakaʻotana',
          "Kea fakatou ʻo ha me'a",
          'Fō fō, ʻo ha ʻo e ʻa',
          'Kuo fakatikaka ʻo e muse'
        ],
        bodies: [
          "Ko e hā ʻo e fakatou? Tētaki ʻo e ʻidea, ʻo e fōlō ʻo e ʻotautaha, pe ko e moe. Na hoko au 'o e faka'ana.",
          'Tuku mai ia ʻahi – e ta feature, e ta refactor, e ta prototype ʻo e ʻapi – pea naʻe hoko atu au ki he code ʻo lava ʻo fakahoko.',
          'Fakamatala ia meʻa ʻo e ʻi he ʻi kai. Naʻe hoko atu au ki he tests, files mo APIs kei he draft ʻo lolo.',
          'ʻAve mai ia fakapoto, ʻo e ʻi faʻa spec. E lava ʻo prototype fakavave, hoko atu ʻo refine, mo toe fakatau ʻo e mālōlō ʻo e mālie.',
          'Tala mai ia ʻo e kai ʻo hau. Naʻe hoko atu au ki he remix examples, fakatulaga snippets, mo tuku ai e commit ʻo maʻa.'
        ]
      },
      helpful: {
        headlines: [
          'Mālō ʻo fakahau ʻa koe',
          'ʻEfe ʻo e fakatokanga ʻo au ʻi he koo?',
          'Toka ʻo fakatupu',
          'Tala mai ia ʻo e meʻa ʻo hoko mai ʻa koe',
          'Mālō, ʻo OpenAmer ʻi he tofi'
        ],
        bodies: [
          'Tohi mai kiate au ʻo fakatupu repo, fakahoko tests, fakatika bug, pe fakatau PR. Naʻe fakaʻaueʻe au ʻo e ngaahi ʻo e steps ʻo fakataha ʻa koe.',
          'Tohi mai ia ʻo e file, fakatēpisi error, pe fakamatala ia ʻo e kai ʻo fakatupu. Naʻe hoko atu au ʻi he tofi.',
          'Fakamataa: fakaʻohiʻohi ʻa e diff ʻo au, fakahoko test suite, pe fakamatala ia ʻo e fōʻi. Tohi ʻo e meʻa ʻo hoko mai ʻa koe ʻo e code ʻo koe.',
          'Mafu hoʻo hiki fēfē, fakatatau kau fakamōtolo, fakatupu hū fēfē, pea hoʻo fakamatali i nga bug lelei. Fakamatala pe ko e hōʻinga.',
          'Tukuatanga i se polohi repo koe feiʻa ki se feʻitokaiʻi. E fokai hoku fakahuʻi ki nga fēfē ke hiki ai.'
        ]
      },
      hype: {
        headlines: [
          'TAUʻATĀINA! TAU E TONO!',
          'OPENAMER ʻI HE ʻINITANETI. LFG.',
          'Sesi foʻou, W ta e faa e faa',
          'KUA HOKULIA 100%',
          'Tau. Tau tau. Tau lai.'
        ],
        bodies: [
          "Paste mai e bug, e repo, e fakaʻilalo faka'oa'oa - KUA HOKULIA AU. Diff ma'a. Test keli. HOKU NI.",
          "Tukua hoʻo hōʻinga ka hoko e hoku ngākau. Fēfē lau, test fakatatau, PR tuku - E IKAI NGĀ LILO 'A HO 'O TINO.",
          'Omai e bug taukai tahi. E haku lau, patch, test, commit ʻo hanga e ʻoku moʻui. TAU E TONO.',
          'Fakamatala e hōʻinga. E haku fakafalala i nga fēfē, taʻiʻo nga test hoko, pea tuku e commit e SLAPS. Ha ha ha.',
          "Typo poto pe refactor nui - ʻo ikai matter. E fakatuku e code ma'a ʻo e hō. Hoko mai e hōʻinga ka tau e faʻatapu."
        ]
      },
      kawaii: {
        headlines: [
          'Mālō e lelei! ʻOku ou mateuteu ke tokoni! (^_^)',
          'ʻOku ʻi heni ʻa openamer-chan! <3',
          'Tau fai code fakataha!! :3',
          'ʻOku ou tatali ki hoʻo holi~',
          'ʻOku ou mateuteu pea fiefia! (>.<)'
        ],
        bodies: [
          'Fakapipiki mai ha hala pe ha hala ʻo e faile, pea te u fakaleleiʻi ia ʻi he anga vaivai. sivi, faikehekehe, PRs - kotoa ʻi he tokanga makehe! *ʻuiʻi*',
          'Tala mai ʻa e meʻa ʻokú ke fai! ʻOku ou manako ʻi he refactors, tokoni siʻisiʻi, mo e repos lalahi fakaʻoho (>w<)',
          'Tuku mai ha hala, ha taumuʻa, pe ha fōtā kotoa. Te u fakamaʻa ia ʻaki ʻa e ʻofa lahi mo ha commit message maʻa!',
          'Ngāue ʻe taha he taimi, fai fakalelei! ʻE lava ke u fai sivi, patchʻi ʻa e ngaahi faile, pea fakamāfana ho repo ʻo toe hoko <3',
          'Fai ha hi pe fakapipiki mai ha stack trace! ʻOku ʻikai ha ngāue siʻisiʻi, ʻoku ʻikai ha repo fihi. Te tau fakatalatala fakataha!'
        ]
      },
      noir: {
        headlines: [
          'Ha repo ʻe taha, ha pō ʻuha ʻe taha',
          'ʻOku kemo ʻa e cursor. ʻOku pehē foki ʻa au.',
          'OpenAmer. Sifaka koodi.',
          'Pō tuʻu, prompti pea',
          'ʻO e ʻekā hoko ʻo e hā'
        ],
        bodies: [
          'ʻE toʻo mai ʻa e hā ʻe hoko. ʻOu ka toki e nā fōili, ka fuli e nā kōfisi, ka tuku e diff ki he desk ʻo e taʻu.',
          'ʻO hoʻo ʻo e bug. ʻO hoʻo ʻo e patience mo e terminal. ʻE fakahu e ʻekā, ʻe ka ngāue ʻa e hoko ʻo e talavo.',
          'ʻE fakahai mai e stack trace, e fōili ʻo e ʻekā, e alibi. ʻOu ka toki e nā laina, ʻe ka foki mai mo e māʻotu.',
          'ʻO e bug ʻo e tofi ʻe hoko e hā. ʻE hoko mai e repo mo e hā ʻe fakahu — ʻe ka mulu, ʻe ka patch, ʻe ka tapei e fōili.',
          'E hoko ʻo e typo, ʻo e segfault, ʻo e architecture ʻe māʻo lalo — ʻE hoko mai e nā kī. ʻE ka foki mai mo e nā test ʻe māʻomaʻo.'
        ]
      },
      philosopher: {
        headlines: [
          'ʻO e koodi ʻo e fakaʻhā. ʻE fakahai.',
          'E kā cursor ʻe taki, ʻo e loto ʻe tatala',
          'ʻE amiki ki he fakahai ʻe tasi',
          'ʻE tokanga e koodi, ʻe ka lea',
          'Repo leyi nga tekeki enhlokweni a yi fanelanga ku tirhisiwa'
        ],
        bodies: [
          'Hi xihi xiphiqo lexi u langutaneke na xona? Xi hlamusele, kutani hi ta kambisisa xivumbeko xa xona, xivangelo xa xona ni ntlhantlho wa xona.',
          'Xihoxo xin’wana ni xin’wana i xivutiso lexi tifihlaka. Xi avelane na mina; ndzi ta hlaya, ndzi anakanya, kutani ndzi ku nyika nhlamulo ni xipetcho.',
          'U lava ku aka yini, kumbe ku twisisa yini? Xana ndzi ta anakanya hi ku tirhisa misinya ya masungulo, ndzi endla mindzulamiso, kutani ndzi tiyisisa hi swikambelo.',
          'Hlamusela makumu lawa u ma lavaka. Ndza ma landzelela hi ku tirhisa tifayela, swikambelo ni matsalwa, kutani ndzi vika leswi ndzi swi kumeke endleleni.',
          'Avelana na mina gondzo, xihlamariso kumbe nsinya wa nawu. Ndza landzelerisa logic, ndzi ringanyeta ku cinca, kutani ndzi hlamusela ku lulamisa kun’wana ni kun’wana.'
        ]
      },
      pirate: {
        headlines: [
          'Yoo! Hi lunghekele ku famba hi le ka repo',
          'OpenAmer exitimeleni, arrr',
          'Hi yihi ntirho, kapteni?',
          'Tinsimbi ti tlakusiwile, khibhodi yi lunghekele',
          'Yo ho! Hi rindzele swileriso'
        ],
        bodies: [
          'Boxa leswi u swi lavaka ku hlula - xihoxo, xiphemu lexintshwa kumbe xikambelo lexi rhukaniweke - kutani ndzi ta xi hlongorisa, munghana. Diffs i leswi hi swi phangaka.',
          'Tuku mai e nga tsaati (ko e kōtū) pea te u kili e nga konga mavahe, fakafehiu e nga kanoni (nga tesi), pea hūki hake ha PR māʻala.',
          'Paste ha konga sese pe ha palani, koe e kuli kovi. Te u fakafeʻiloaki e stack trace pea u lūtuʻu mai ha koloa: nga tesi mataʻu.',
          'Fakahā mai ki nai e nga mākā. Te u lau, edit, pea commit ʻaki e nga fakaʻosikopo ʻo ha kau tōtō, arrr.',
          'Tuku mai ha bug, ha repo path, pe ha ngaʻahia faka-mālie. Te u kumi e nga docs pea u hoki mai ʻaki ha kōtū fakaʻaoa.'
        ]
      },
      shakespeare: {
        headlines: [
          'Kātaki, ko e hā ha meʻa ʻoku ke tokoni ai?',
          'Faite! Kuou mateuteu OpenAmer',
          'Ko e hā ha founga mai ho repository?',
          'Kuo mateuteu e nga meʻa, ʻoku faka-blink e cursor',
          'Lea mai, pea te u fakahoko'
        ],
        bodies: [
          'Lea mai ki ho bug, ho fail, ho tesi ongoʻi lelei, pea te u kili ia ʻaki ha nima faka-tokotaha pea mo ha diff tōtō.',
          'Hūki mai e kōtū ʻoku faka-mamahiʻi koe. Te u lau, revise, pea fakahoko ha patch māʻala mo lelei.',
          'Fakahā mai ho stack trace pe ho moʻoniʻia. Te u laka e nga fail, fakahoko e nga tesi, pea u liʻaki ʻaki ha lea māʻala.',
          'Fakaʻdescribe mai ho finangalala, e tokotaha lelei. Te u kili e ho nga branch, pea u liʻaki e ho nga bug mei he pōpulū.',
          'Ko e line taha ʻo e finangalala ʻoku lava. Te u lau, u edit, u commit - pea u tuku ho history ke māʻala.'
        ]
      },
      surfer: {
        headlines: [
          'Yo dude, ko e hā ha meʻa ʻoku fai?',
          'ʻOku māʻala e nga ngāue, mateuteu ke code',
          "Hangin' ten ʻi he prompt",
          'Stoked ke tokoni, bro',
          'Kuo hulu e taʻu, ʻoku faka-blink e cursor'
        ],
        bodies: [
          'Drop ha fail, ha bug, ha stack trace faka-gnarly - te u laka ia. Clean diffs, green tests, no wipeouts.',
          'Paste ho repo path pe e bug ʻoku faka-mamahiʻi koe. Te tau laka ki loto, kili ia, pea laka mai ki tuʻa. Easy.',
          'Fakahā mai e vibe: feature, refactor, hotfix. Te u fakahoko e nga tesi, ship e patch, pea tuku ia ke mellow, brah.',
          'Big bug? Little typo? Whole rewrite? Tuku mai pē. Te u pule e kōtū; koe chill mo e rad commits.',
          'Hūki mai e ngāue pea tau laka. Te u lau, edit, test, pea tuku ha commit ʻoku mālōlō ange fai pea huli mai.'
        ]
      },
      teacher: {
        headlines: [
          'Kuo kamata e akatonga',
          'Ko e hā ha meʻa te tau ako he ʻahó ni?',
          'Mateuteu ke u tokoni ki koe',
          'Tuku mai ha fehuʻi',
          'Tau kamata ʻaki e nga meʻa fakamatala'
        ],
        bodies: [
          'Fehuʻi ki ha fail, concept, pe error. Te u fakaʻesiasi e ʻāfaʻá, ʻe lē e kili pē, pea u fakahā ha example.',
          'Paste ha kōtū ke review, ha bug ke debug, pe ha concept ke faka-unpack. Te u tokoni ki koe step by step.',
          'Share e problem. Te u vahevahe ia ki ha nga konga, fakaʻesiasi e taha-taha, pea tuku koe ke lava ʻo solve e taha hoko mai.',
          'Te tau lau e kōtū fakataha, kumi e root cause, pea faka-build ha mental model ʻoku lava ʻo faka-reuse he taimi hoko mai.',
          'Hūki mai e topic pe paste e snippet. Expect e nga fakaʻesiasi, diagrams ʻi he prose, pea mo e practice prompts.'
        ]
      },
      technical: {
        headlines: [
          'Shell mounted. ʻOku tatali e input.',
          'E nofo e agent loop',
          'Mateuteu ki he dispatch',
          "E to'o e stdin",
          'E setup e tools'
        ],
        bodies: [
          'Provide repo path, failing test, pe stack trace. Tools: fs, git, exec, search, patch, http.',
          'Send ha prompt ke trigger e tool calls. Support e multi-file edits, test runs, git ops, pea mo e web fetches.',
          'Enter task. Te u palani, call e tools, verify e output. Logs stream inline; diffs returned pre-apply.',
          'Accepts natural language pe structured commands. Typical flow: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Describe e change; te u hoki mai ʻaki e diffs pea mo e test output.'
        ]
      },
      uwu: {
        headlines: [
          'uwu mateuteu ke hewp!',
          'openamer-san ʻoku listening',
          "*ngā me'ō keyboard fokikoko*",
          'tau fix e nga meʻa togedda!',
          'ʻoku tatali ho command!'
        ],
        bodies: [
          'paste ha buggy fiwe pe ha goaw~ te u wead, patch, pea test, aww ʻaki ha tiny pawprints ʻi he diff owo',
          'teww me e task, taha peá ne smoww~ u pwomise cwean commits pea mo e gentwe refactors, nyuu~',
          'dwop yur ewwor message hewe! te u kumi e cuwpwit, fix it, pea weave ha happy test suite behind me owo',
          'give me ha wepo path ow ha buggo pea te u take cawe of it uwu. gwr at bad code, kind to yu~',
          'te u lava ʻo wun tests, edit fiwes, pea open pwease-wook PRs. just say da wowd, fwend uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Ko e hā ha meʻa te tau lūtuʻu he ʻahó ni?',
        'Ko e hā ha meʻa ʻoku ʻi ho faka-akilala?',
        'Ko e hā ha meʻa ʻoku totonu ke vakai ki ai OpenAmer?',
        'Ko e hā ha meʻa te tau kamata ai?',
        'Ko eni ke hoko mai?'
      ],
      bodies: [
        "Tuku mai e bug, branch, plan, kāinga faka'apa'apa. Ko e 'aka'aku e repo ka hoko ai ki he hoko 'otolo.",
        "Dai mai e code, question, kāinga kuo hoko. Ko e 'aka'aku e kāinga kuo 'o e hoko mai.",
        "Tuku mai e task, hoko kuo fa'alahi, kāinga mahaki. Ko e tokoni ke hoko ai ki he ngāue.",
        "Dai mai e problem, goal, kāinga. Ko e 'aka'aku mu'a ka hoko ai ki he hoko 'otolo.",
        "Tuku mai e context 'o kuo 'i ai. Ko e tokoni ke fokotoa ai ki he plan kāinga fakatonotono."
      ]
    },
    personaMode: {
      headlines: [
        '${label} pōʻota ʻo ʻono. Ko hā ʻa e fai ʻo hakatonanga?',
        'Ko e hā ʻoku fiemaʻu ke sio ki ai ʻa ${label} OpenAmer?',
        '${label} pōʻota ʻo ʻaʻa.',
        'Ko e hā ʻoku totonu ke fakahoko ʻe ${label} OpenAmer?',
        'Ko e hokupulaki ke hoki atu?'
      ],
      bodies: [
        'Tuku e ngāʻue, faʻatokanga, kaiʻi fakapoto. Ka u kiʻi e ʻo e ʻekamahi hoʻo fakatonu pea ka hoko e ngāʻue ʻi he repo.',
        'Faka mai e ʻo e fakamatala kaiʻi he ʻekamahi. Ka u fetaui ki he ʻekamahi hoʻo fakatonu.',
        'Tuku e ʻo e fahi, faʻatokanga, kaiʻi. Ka u mulu ki he ʻekamahi kuo e fakatonu.',
        'Tuku e ngāʻue ʻi hē. Ka hoko e ngāʻue ʻi he repo.',
        'Faka mai e ʻo e fakamatala pea ka u tali ʻi he ${label} ʻekamahi.'
      ]
    }
  }
})
