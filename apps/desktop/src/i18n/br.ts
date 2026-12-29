import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// br — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const br = defineLocale({
  common: {
    apply: 'Arloañ',
    back: 'Distreiñ',
    save: 'Enrollañ',
    saving: "Oc'h enrollañ…",
    cancel: 'Nullañ',
    change: 'Kemmañ',
    choose: 'Dibab',
    clear: 'Skarzhañ',
    close: 'Serriñ',
    collapse: 'Plegañ',
    confirm: 'Kadarnaat',
    connect: 'Kevreañ',
    connecting: 'O kevreañ',
    continue: "Kenderc'hel",
    copied: 'Eilet',
    copy: 'Eilañ',
    copyFailed: "Eilañ c'hwitet",
    delete: 'Dilemel',
    docs: 'Teulioù',
    done: 'Graet',
    error: 'Fazi',
    expand: 'Displegañ',
    failed: "C'hwitet",
    formatJson: 'Furmañ JSON',
    free: 'Digoust',
    loading: 'O kargañ…',
    notSet: "N'eo ket termenet",
    refresh: 'Adnevesaat',
    remove: 'Lemel',
    replace: "Erlec'hiañ",
    retry: 'Adklask',
    run: 'Seveniñ',
    send: 'Kas',
    set: 'Lakaat',
    skip: 'Tremen',
    update: 'Hizivaat',
    on: 'War',
    off: 'Diwar',
    tryHint: term => `Tente “${term}”`
  },
  fileMenu: {
    revealFinder: 'Diskouez e Finder',
    revealExplorer: 'Diskouez e File Explorer',
    revealFileManager: "Digeriñ ar c'havlec'h endalc'hus",
    revealInSidebar: 'Diskouez er wezenn restroù',
    copyPath: 'Eilañ an hent',
    copyRelativePath: 'Eilañ an hent relative',
    rename: 'Adenvel…',
    delete: 'Dilemel',
    renameTitle: 'Adenvel',
    renameLabel: 'Anv nevez',
    deleteBody: "Lakaet e vo er Poubell — gallout a rit e adlakaat ac'hano.",
    pathCopied: 'Hent eilet',
    deleteTitle: name => `Excluir ${name}?`
  },
  boot: {
    ready: 'Prest eo OpenAmer Desktop',
    steps: {
      connectingGateway: 'O kennaskañ ouzh porzh desktop live',
      loadingSettings: 'O kargañ arventennoù OpenAmer',
      loadingSessions: 'O kargañ sesionoù diwezhañ',
      startingDesktopConnection: "O loc'hañ ar c'hennask desktop",
      startingOpenAmerDesktop: "O loc'hañ OpenAmer Desktop…"
    },
    errors: {
      backgroundExited: 'Argerzh drekleur OpenAmer a zo kuitaet.',
      backgroundExitedDuringStartup: "Argerzh drekleur OpenAmer a zo kuitaet e-pad al loc'hañ.",
      backendStopped: 'Ar backend a zo harzet',
      desktopBootFailed: "C'hwitet eo loc'hañ an desktop",
      gatewayConnectionLost: "Kollet ar c'hennask ouzh ar porzh",
      gatewaySignInRequired: 'Ret eo kevreañ ouzh ar porzh',
      ipcBridgeUnavailable: "Ar pont IPC burev n'eo ket hegerz."
    },
    failure: {
      title: "N'hall ket OpenAmer loc'hañ",
      description:
        "N'eo ket savet ar porzh en drekleur. Klaskit unan eus ar c'hammedoù adsevel a-is. Netra amañ ne zilem ho kavioù pe hoc'h arventennoù.",
      remoteTitle: 'Ret eo kevreañ ouzh ar porzh a-bell',
      remoteDescription:
        "Ho sesion war ar porzh a-bell a zo aet da get. Kevreit en-dro evit adkevreañ. Netra amañ ne zilem ho kavioù pe hoc'h arventennoù.",
      retry: 'Adklask',
      repairInstall: 'Adkempenn ar staliadur',
      useLocalGateway: "Implijout ar porzh lec'hel",
      gatewaySettings: 'Arventennoù ar porzh',
      back: 'Distreiñ',
      openLogs: 'Digeriñ ar renabloù',
      repairHint: "Adkempenn a adlañs ar staliader hag a c'hall kemer un nebeud munutoù war un urzhiataer nevez.",
      signOutAndSignIn: 'Digevreañ & kevreañ',
      remoteFailureHint:
        "Gwiriit URL ar porzh hag ar c'hevreañ e-barzh Arventennoù ar porzh, pe tremenit d'ar porzh lec'hel.",
      hideRecentLogs: 'Kuzhat ar renabloù nevez',
      showRecentLogs: 'Diskouez ar renabloù nevez',
      signedInTitle: 'Kevreet',
      signedInMessage: 'O adkevreañ ouzh ar porzh a-bell…',
      signInIncompleteTitle: 'Kevreadenn diechu',
      signInIncompleteMessage: 'Serret eo bet ar prenestr kevreañ a-raok ma voe echuet ar gwiriañ.',
      signInFailed: "C'hwitet ar gevreadenn",
      signInToRemoteGateway: 'Kevreañ ouzh an treuzell bell',
      identityProvider: 'ho pourvezer identelezh',
      remoteSignInHint: signInLabel =>
        `Encerra a sessão do navegador remoto salva e abre ${signInLabel}. Use o gateway local para alternar para o backend integrado.`,
      signInWithProvider: provider => `Entrar com ${provider}`
    },
    desktopBootFailedWithMessage: message => `Falha na inicialização do desktop: ${message}`
  },
  notifications: {
    region: 'Kemennoù',
    hide: 'Kuzhat',
    show: 'Diskouez',
    clearAll: 'Skarzhañ an holl',
    dismiss: 'Dilezel ar gemennadenn',
    details: 'Munudoù',
    copyDetail: 'Eilañ ar munud',
    copyDetailFailed: "N'haller ket eilañ munud ar gemennadenn",
    backendOutOfDateTitle: 'Adreñv kozh',
    backendOutOfDateMessage:
      "Kozhoc'h eo adreñv OpenAmer eget ar savadur burev-mañ ha marteze ne labouro ket mat. Hizivait evit o c'henstrollañ.",
    installMethodUnsupportedTitle: 'Doare staliañ anskoret',
    updateOpenAmer: 'Hizivaat OpenAmer',
    updateReadyTitle: 'Hizivadenn prest',
    seeWhatsNew: 'Gwelet ar pezh zo nevez',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT en deus ezhomm eus ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: "Nac'het eo bet an alc'hwez API gant ElevenLabs (401).",
      gatewayAuthFailed: "C'hwitet en deus dilesadur ar Gateway — gwiriit ho API_SERVER_KEY.",
      methodNotAllowed:
        "Nac'het eo bet ar goulenn-se gant backend ar burev (405 Method Not Allowed). Klaskit adloc'hañ OpenAmer Desktop.",
      microphonePermission: "Nac'het eo bet an aotre mikro.",
      openaiRejectedApiKey: "Nac'het eo bet an alc'hwez API gant OpenAI.",
      openaiTtsNeedsKey: 'Ezhomm en deus TTS OpenAI eus VOICE_TOOLS_OPENAI_KEY pe OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `A OpenAI rejeitou a chave de API (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Kefluniit an treuzskrivadur komz-da-skrid evit implijout ar mod mouezh.',
      couldNotStartSession: "N'haller ket loc'hañ ar sesion mouezh",
      microphoneAccessDenied: "Nac'het eo bet an erbedadur d'ar mikro.",
      microphoneConstraintsUnsupported: 'Ne skoazell ket an aparez-mañ bevennoù ar mikro.',
      microphoneFailed: "C'hwitet eo ar mikro",
      microphoneInUse: 'Arveret eo ar mikro gant un arload all dija.',
      microphonePermissionDenied: "Nac'het eo bet an aotre mikro.",
      microphoneStartFailed: "N'haller ket loc'hañ an enrolladenn mikro.",
      microphoneUnsupported: 'Ne skoazell ket an erounet-mañ an enrolladenn mikro.',
      noMicrophone: "N'eus bet kavet mikro ebet.",
      noSpeechDetected: "N'eus bet dinoet komz ebet",
      playbackFailed: "C'hwitet eo adlenn ar vouezh.",
      recordingFailed: "C'hwitet eo enrolladenn ar vouezh.",
      transcriptionFailed: "C'hwitet eo treuzskrivadur ar vouezh.",
      transcriptionUnavailable: "Treuzskrivadur mouezh n'eo ket hegerz c'hoazh.",
      tryRecordingAgain: 'Klask enrollañ en-dro.',
      unavailable: "Mouezh n'eo ket hegerz"
    },
    native: {
      approvalTitle: 'Aotre rekis',
      approveAction: 'Aotren',
      rejectAction: "Nac'hañ",
      inputTitle: 'Enmont rekis',
      inputBody: "OpenAmer a c'hortoz ho respont.",
      turnDoneTitle: 'OpenAmer echuet',
      turnDoneBody: 'Prest eo ar respont.',
      turnErrorTitle: "Tro c'hwitet",
      backgroundDoneTitle: 'Trevell a-dreñv echuet',
      backgroundFailedTitle: "Trevell a-dreñv c'hwitet",
      creditsTitle: 'Kreditoù'
    },
    more: count => `${count} ${count === 1 ? 'notification' : 'notifications'} ouzhpenn`,
    updateReadyMessage: count => `${count} kemm nevez${count === 1 ? '' : 's'} zo hegerz.`
  },
  billingBlock: {
    titleOpenamer: 'Kreditoù OpenAmer a vank',
    fallbackMessage: "Hep kreditoù eo ho kont. Ouzhpennit kreditoù evit kenderc'hel.",
    openBilling: 'Digeriñ ar fakturezh',
    addCredits: 'Ouzhpennañ kreditoù',
    dismiss: 'Dilezel',
    titleProvider: provider => `Créditos esgotados — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Kuzhat ar varenn-gostez',
    showSidebar: 'Diskouez ar varrenn-gostez',
    search: 'Klask',
    searchTitle: 'Klask sesionoù, gweledoù hag oberioù',
    swapSidebarSides: 'Eskemm tuioù ar varrenn-gostez',
    swapSidebarSidesTitle: 'Eskemm tuioù ar sesionoù hag ar merdeer restroù',
    hideRightSidebar: 'Kuzhat ar varrenn-gostez dehoù',
    showRightSidebar: 'Diskouez ar varrenn-gostez dehoù',
    muteHaptics: 'Mutañ an daskrenoù',
    unmuteHaptics: 'Divutañ an daskrenoù',
    openSettings: 'Digeriñ arventennoù',
    openStarmap: 'Digeriñ graf ar memor',
    openKeybinds: 'Berradennoù klavier',
    layoutEditor: 'Embanner ar frammadur',
    layoutEditorTitle: 'Dudoneg al neuz — klikioñ ⌘ a adsevel an neuz',
    minimize: 'Bihanaat',
    maximize: 'Brasaat',
    closeWindow: 'Serriñ'
  },
  keybinds: {
    set: 'Lakaat',
    categories: {
      composer: 'Kompozer',
      profiles: 'Profiloù',
      session: 'Sesion',
      navigation: 'Merdeadur',
      view: 'Gwel'
    },
    actions: {
      'keybinds.openPanel': "Digeriñ berradurioù ar c'hlavier",
      'nav.commandPalette': "Digeriñ paledenn ar gourc'hemennoù",
      'nav.commandCenter': "Digeriñ kreizenn ar gourc'hemennoù",
      'nav.settings': 'Digeriñ an arventennoù',
      'nav.profiles': 'Digeriñ ar profiloù',
      'nav.skills': 'Digeriñ ar barregezhioù',
      'nav.messaging': "Digeriñ ar c'hemennadennoù",
      'nav.artifacts': 'Digeriñ an artefaktoù',
      'nav.cron': 'Digeriñ al labourioù raktreset',
      'nav.agents': 'Digeriñ an ajañtoù',
      'session.new': 'Sesion nevez',
      'session.newTab': 'Ivinell sesion nevez',
      'session.newWindow': 'Prenestr nevez',
      'session.next': "Sesion war-lerc'h",
      'session.prev': 'Sesion a-raok',
      'session.slot.1': "Mont d'ar sesion diwezhañ 1",
      'session.slot.2': "Mont d'ar sesion diwezhañ 2",
      'session.slot.3': "Mont d'ar sesion diwezhañ 3",
      'session.slot.4': "Mont d'ar sesion diwezhañ 4",
      'session.slot.5': "Mont d'ar sesion diwezhañ 5",
      'session.slot.6': "Mont d'ar sesion diwezhañ 6",
      'session.slot.7': "Mont d'ar sesion diwezhañ 7",
      'session.slot.8': "Mont d'ar sesion diwezhañ 8",
      'session.slot.9': "Mont d'ar sesion diwezhañ 9",
      'session.focusSearch': 'Klask sesionoù',
      'session.togglePin': 'Spilhennañ / dispilhennañ ar sesion bremañ',
      'workspace.newWorktree': 'Gwezenn-labour nevez',
      'composer.focus': "Fokus war ar c'hompozer",
      'composer.modelPicker': 'Digeriñ an dibaber patromoù',
      'composer.voice': 'Kregiñ / paouez gant ar gaozeadenn vouezh',
      'view.toggleSidebar': 'Diskouez/kuzhat barrenn-gostez ar sesionoù',
      'view.toggleRightSidebar': 'Diskouez/kuzhat ar merdeer restroù',
      'view.toggleReview': 'Diskouez/kuzhat panel an adwel',
      'view.showFiles': 'Diskouez ar merdeer restroù',
      'view.showTerminal': 'Treiñ an terminal',
      'view.newTerminal': 'Terminal nevez',
      'view.nextTerminal': "Terminal war-lerc'h",
      'view.prevTerminal': 'Terminal a-raok',
      'view.closeTerminal': 'Serriñ an terminal',
      'view.terminalSelection': "Kas an diuzad terminal d'ar sonaozer",
      'view.closeTab': 'Serriñ an ivinell',
      'view.reopenTab': 'Adigeriñ an ivinell serret',
      'view.flipPanes': 'Eskemm tuioù ar varrenn-gostez',
      'appearance.toggleMode': 'Treiñ gouloù / teñval',
      'profile.default': "Mont d'ar profil dre ziouer",
      'profile.switch.1': "Mont d'ar profil 1",
      'profile.switch.2': "Mont d'ar profil 2",
      'profile.switch.3': "Mont d'ar profil 3",
      'profile.switch.4': "Mont d'ar profil 4",
      'profile.switch.5': "Mont d'ar profil 5",
      'profile.switch.6': "Mont d'ar profil 6",
      'profile.switch.7': "Mont d'ar profil 7",
      'profile.switch.8': "Mont d'ar profil 8",
      'profile.switch.9': "Mont d'ar profil 9",
      'composer.help': 'Skoazell vuan',
      'composer.history': 'Tremen etre prenestrig / istor',
      'composer.cancel': 'Serriñ ar prenestrig · nullañ ar redadenn',
      'profile.switch.10': "Kemmañ d'ar profil 10",
      'profile.switch.11': "Kemmañ d'ar profil 11",
      'profile.switch.12': "Kemmañ d'ar profil 12",
      'profile.switch.13': "Kemmañ d'ar profil 13",
      'profile.switch.14': "Kemmañ d'ar profil 14",
      'profile.switch.15': "Kemmañ d'ar profil 15",
      'profile.switch.16': "Kemmañ d'ar profil 16",
      'profile.switch.17': "Kemmañ d'ar profil 17",
      'profile.switch.18': "Kemmañ d'ar profil 18",
      'profile.next': 'Profil da-heul',
      'profile.prev': 'Profil a-raok',
      'profile.toggleAll': 'Diskouez/kuzhat gwel an holl brofiloù',
      'profile.create': 'Krouiñ ur profil',
      'composer.send': 'Kas ur gemennadenn',
      'composer.newline': 'Enlakaat ul linenn nevez',
      'composer.steer': 'Sturiañ an dro o redek',
      'composer.queue': 'Lakaat ar gemennadenn en lostenn',
      'composer.sendQueued': 'Kas an dro da-heul er lostenn',
      'composer.mention': 'Ober dave da restroù, teuliadoù, URLoù',
      'composer.slash': "Palette ar gourc'hemennoù gant /"
    },
    title: 'Berradennoù klavier',
    search: 'Klask berradennoù…',
    rebind: 'Adereañ',
    reset: "Adlakaat d'an arventenn dre ziouer",
    resetAll: 'Adlakaat pep tra',
    pressKey: 'Pouezit war un douchenn…',
    subtitle: open => `Clique em um atalho para reatribuí-lo · ${open} reabre este painel.`,
    conflictWith: label => `Também atribuído a “${label}”`
  },
  language: {
    label: 'Yezh',
    description: 'Dibab ar yezh evit an etrefas burev.',
    saving: "Oc'h enrollañ ar yezh…",
    saveError: "Hizivadur ar yezh c'hwitet",
    switchTo: 'Cheñch yezh',
    searchPlaceholder: 'Klask yezhoù…',
    noResults: 'Yezh ebet kavet'
  },
  settings: {
    closeSettings: 'Serriñ an arventennoù',
    exportConfig: "Ezporzhiañ ar c'hefluniadur",
    importConfig: "Enporzhiañ ar c'hefluniadur",
    resetToDefaults: "Adlakaat d'an arventennoù dre ziouer",
    resetConfirm: 'Adlakaat an holl arventennoù da re dre ziouer OpenAmer?',
    exportFailed: "Ezporzhiañ c'hwitet",
    resetFailed: "Adlakaat c'hwitet",
    nav: {
      providers: 'Pourvezerien',
      providerAccounts: 'Kontoù',
      providerApiKeys: "Alc'hwezioù API",
      providerCustomEndpoints: 'Poentoù-dibenn personelaet',
      gateway: 'Treuzell',
      apiKeys: "Ostilhoù & Alc'hwezioù",
      keybinds: 'Berradennoù klavier',
      keysTools: 'Ostilhoù',
      keysSettings: 'Arventennoù',
      archivedChats: 'Kaozeadennoù diellaouet',
      about: 'A-zivout',
      billing: 'Fakturiñ',
      notifications: 'Kemennoù',
      plugins: 'Pluginoù',
      mcp: 'MCP',
      groups: {
        chat: 'Kaozeadenn & respontoù',
        connect: "Moned & alc'hwezioù",
        behavior: "Emzalc'h",
        surface: 'Etrefas',
        system: 'Reizhiad'
      },
      appearanceViews: {
        display: 'Diskwel',
        language: 'Yezh',
        pet: 'Kenseurt',
        theme: 'Tem'
      },
      modelViews: {
        main: 'Patrom pennañ',
        fallback: 'Patromoù surentez',
        auxiliary: 'Patromoù skoazell',
        subagents: 'Isagentoù',
        moa: 'Meskaj agentoù'
      }
    },
    plugins: {
      empty: "N'eus pluginoù burev ebet staliet c'hoazh.",
      kinds: {
        bundled: 'kenstrollet',
        disk: 'war an disk',
        runtime: 'amzer-vont'
      },
      title: 'Pluginoù burev',
      blurb:
        'Astennoù UI karget en arload-mañ — paket gant ar savadur, pe lakaet e-barzh ar renkell desktop-plugins (en o zouez ar re a skriv OpenAmer). Diweredekañ a zilamm ur plugin diouzhtu hag a chom goude adlañsañ.',
      openFolder: 'Digeriñ ar renkell pluginoù',
      rescan: 'Adskannañ',
      reveal: 'Diskouez er merour restroù',
      enable: 'Gweredekañ',
      disable: 'Diweredekañ',
      failed: "c'hwitet",
      count: n => `${n} staliet`,
      manage: 'Merañ adveziantoù an ajañs'
    },
    notifications: {
      title: 'Kemennoù',
      intro:
        "Kemennoù burev genidik, disrann diouzh ar c'hemennoù diabarzh. Lec'hel int d'an urzhiad — pep urzhiataer a zalc'h e arventennoù e-unan.",
      enableAll: "Aotren ar c'hemennoù",
      enableAllDesc: 'Skeul bennañ. Lazhit anezhi evit lakaat an holl gemennoù dindan da vezañ mut.',
      focusedHint: "Ne vez lañset ar c'hemennoù echuiñ nemet pa vez OpenAmer en drekleur.",
      kinds: {
        approval: {
          label: 'Aotre ezhomm',
          description: "Ur gourc'hemenn a c'hortoz ac'hanoc'h evit e aotren pe e nac'hañ."
        },
        input: {
          label: 'Enmont ezhomm',
          description: 'Ur goulenn en deus goulennet OpenAmer, pe en deus ezhomm eus ur ger-tremen pe ur sekred.'
        },
        turnDone: {
          label: 'Respont prest',
          description: 'Un dro a zo echuet pa oa OpenAmer en drekleur.'
        },
        turnError: {
          label: "Tro c'hwitet",
          description: 'Un dro a zo echuet gant ur fazi.'
        },
        backgroundDone: {
          label: 'Trevell drekleur echuet',
          description: "Ur gourc'hemenn terminal en drekleur a zo echuet."
        },
        credits: {
          label: 'Kemennoù kred',
          description: "Haeziñ ar c'hred zo harzet pe adsavet."
        }
      },
      test: 'Kas ur gemennadenn arnod',
      testTitle: 'OpenAmer',
      testBody: "Ar c'hemennadennoù a ya en-dro.",
      testSent:
        'Kaset eo an arnod. Ma ne weler netra, gwiriekait aotreoù kemennadennoù ho reizhiad-vintin ha Focus/Do Not Disturb.',
      testUnsupported: "Ne sav ket ar reizhiad-mañ ar c'hemennadennoù genidik.",
      completionSoundTitle: 'Son echuiñ',
      completionSoundDesc: 'Seniñ a ra pa echu tro un agent. Dibabit ur rakkinn ha rakwelet anezhañ amañ.',
      completionSoundPreview: 'Rakwelet'
    },
    sections: {
      model: 'Patrom',
      chat: 'Kaozeal',
      appearance: 'Neuz',
      workspace: "Lec'h labour",
      safety: 'Diogelroez',
      memory: 'Eñvor & Kenarroud',
      voice: 'Mouezh',
      advanced: 'Araoket'
    },
    searchPlaceholder: {
      about: 'Diwar-benn OpenAmer Desktop',
      config: 'Klask en arventennoù...',
      gateway: 'Kevreadenn an treuzell...',
      keys: "Klask alc'hwezioù API...",
      mcp: 'Klask servijerien MCP...',
      sessions: 'Klask sesionoù diellaouet...'
    },
    modeOptions: {
      light: {
        label: 'Sklaer',
        description: 'Gorreennoù burev sklaer'
      },
      dark: {
        label: 'Teñval',
        description: "Lec'h labour hep sked"
      },
      system: {
        label: 'Reizhiad',
        description: 'Heuliañ neuz ar reizhiad'
      }
    },
    appearance: {
      title: 'Neuz',
      intro:
        "Preferañsoù diskwel evit ar burev hepken eo ar re-mañ. Ar mod a reol ar sklaerder; an tem a reol paledenn an aksant ha stil gorreennoù ar c'hat.",
      colorMode: 'Mod liv',
      colorModeDesc: 'Dibab ur mod meret pe lez OpenAmer da heuliañ arventenn da reizhiad.',
      toolViewTitle: 'Diskwel galvadennoù an ostilhoù',
      toolViewDesc: 'Ar mod Produ a guzh kargadurioù krud an ostilhoù; ar mod Teknik a ziskouez an enmont/ezmont klok.',
      uiScaleTitle: 'Skeul an etrewez',
      translucencyTitle: 'Treuzweluster ar prenestr',
      translucencyDesc: 'Gwelout da vurev dre ar prenestr a-bezh. War macOS ha Windows hepken.',
      backdropTitle: "Drekleur ar c'hat",
      backdropDesc: 'Skeudenn wan an delwenn a-drek ar gaoz.',
      pet: {
        intro:
          "Adoptit ur maskot petdex bewek a neuñv war-c'horre an arload hag a respont d'ar pezh a ra OpenAmer — redek pa vez sevenet binvioù, lidañ pa zeu a-benn, mouzhañ pa c'hoarvez gwalloù.",
        restartHint:
          "Ar maskotoù a rank un adloc'hañ buan — an arload o labourat a oa loc'het a-raok ma voe ouzhpennet ar perzh-mañ. Kuitait ha adzigorit OpenAmer, ha deuit en-dro amañ.",
        on: 'War',
        off: 'Diwar',
        scaleTitle: 'Ment',
        scaleDesc: "Adventit ment ar maskot war-neuñv. Talvezout a ra en holl lec'hioù diouzhtu.",
        roamTitle: 'Kantren',
        roamDesc: 'Lezit ar maskot da gantren er prenestr e-unan pa vez didra.',
        chooseTitle: 'Dibab ur maskot',
        chooseDesc: 'Dibab unan a stali anezhañ (mard eo ret) hag a laka anezhañ da vezañ oberiant.',
        searchPlaceholder: 'Klask maskotoù…',
        unreachable: "N'haller ket tizhout galeri petdex. Gwiriekait ho kennask ha adzigorit ar bajenn-mañ.",
        installedTag: 'staliet',
        generatedTag: 'Krouet',
        deleteBody: "Dilemel a ra ar maskot-mañ da viken — ne c'hall ket bezañ adstaliet.",
        deleteConfirm: 'Dilemel',
        renameTitle: 'Adanviñ ar maskot',
        renamePlaceholder: "Roit un anv d'ho maskot",
        renameSave: 'Enrollañ',
        noneAvailable: "N'eus maskot ebet da enaouiñ bremañ.",
        title: 'Loen-ti',
        turnOnFailed: "N'eo ket bet gallet enaouiñ al loen.",
        turnOffFailed: "N'eo ket bet gallet lazhañ al loen.",
        noMatch: query => `Nenhum pet corresponde a "${query}".`,
        countCapped: (cap, total) => `Mostrando ${cap} de ${total} — digite para filtrar.`,
        count: n => `${n} loen-ti${n === 1 ? '' : 's'}.`,
        uninstall: name => `Desinstalar ${name}`,
        delete: name => `Excluir ${name}`,
        deleteTitle: name => `Excluir ${name}?`,
        rename: name => `Renomear ${name}`,
        exportPet: name => `Ezporzhiañ ${name}`,
        adoptFailed: slug => `Não foi possível adotar ${slug}`,
        uninstallFailed: slug => `Não foi possível desinstalar ${slug}`,
        renameFailed: slug => `Não foi possível renomear ${slug}`,
        exportFailed: slug => `Não foi possível exportar ${slug}`
      },
      embedsTitle: 'Enklozadurioù enlinenn',
      embedsDesc:
        "Kargadur ar rakvizioù pinvidik a zeu eus lec'hiennoù trede (YouTube, X, …). Goulenn a ziskouez ur wilder betek ma vez aotreet pep hini; Atav a garg anezho ent emgefre; Lazhet a vir liammoù plaen.",
      embedsAsk: 'Goulenn',
      embedsAlways: 'Atav',
      embedsOff: 'Lazhet',
      product: 'Produ',
      productDesc: "Obererezh binvioù aes d'an dud gant berradennoù klok.",
      technical: 'Teknikel',
      technicalDesc: "Enkloz arguzennoù/disoc'hoù kriz ar binvioù hag ar munudoù live izel.",
      themeTitle: 'Tem',
      themeDesc: "Paletoù burev hepken. Ar mod dibabet a vez lakaet war-c'horre.",
      installTitle: 'Staliañ eus VS Code',
      installDesc:
        'Pegañ un ID astenn eus ar Marketplace (da sk. dracula-theme.theme-dracula) evit amdreiñ e dem liv en ur palet burev.',
      installButton: 'Staliañ',
      installing: 'O staliañ…',
      installError: "N'haller ket staliañ an tem-se.",
      removeTheme: 'Dilemel an tem',
      importedBadge: 'Enporzhiet',
      installPlaceholder: 'embanner.astenn',
      uiScaleDesc: (percent: number) =>
        `Redimensiona textos e controles em todo o app. Cmd/Ctrl com +, - e 0 também funciona. Atual: ${percent}%.`,
      embedsReset: (count: number) => `Adderaouekaat ${count} aotreet ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Salvo para o perfil ${profile} — cada perfil mantém seu próprio tema.`,
      installed: name => `Instalado “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Gwer du-sklaer war du — term terminals matrix',
        ember: 'Gwer krimzon ha bronz kloz — amzer forge',
        midnight: 'Gwer glaz-violet donk gant touchou yen',
        mono: 'Skalaer gris klan — minimal ha pouez',
        openamer: 'Neutraalioù stiv gant touchou bleu OpenAmer',
        'openamer-2026': 'Grisioù neptu, oberoù tost du, kompozer pilhenn — ar standard 2026',
        slate: 'Glas ardoazh yen — tem darbarerien kreizet',
        'openamer-2027': 'Kanvas paper gweleadet, obsidian teñval, ur signal glas — ar standard 2027'
      },
      themeSearchPlaceholder: 'Klaskit ho temoù pe VS Code Marketplace…',
      themeMarketplaceTag: 'Eus VS Code Marketplace'
    },
    config: {
      none: 'Hini ebet',
      noneParen: '(hini ebet)',
      builtinOnly: 'Enbarzhet hepken',
      notSet: "N'eo ket termenet",
      commaSeparated: 'talvoudoù dispartiet gant virgulennoù',
      loading: 'O kargañ kefluniadur OpenAmer...',
      emptyTitle: 'Netra da gefluniañ',
      emptyDesc: "N'eus arventenn gemmus ebet er rann-mañ.",
      failedLoad: "C'hwitet eo kargañ an arventennoù.",
      autosaveFailed: "C'hwitet eo an enrolladenn emgek.",
      imported: 'Kefluniadur enporzhiet',
      invalidJson: 'Kefluniadur JSON didalvoudek',
      keepAwakeTitle: "Derc'hel an urzhiataer dihun",
      keepAwakeDesc:
        "Harzañ an ardivink-mañ da gousket evit ma talc'hfe lañsadennoù hir pe re an noz da vont en-dro. Gallout a ra ar skramm teñvalaat memestra."
    },
    credentials: {
      pasteKey: "Pegañ an alc'hwez",
      optional: 'Diret',
      enterValueFirst: 'Lakait un talvoud da gentañ.',
      couldNotSave: "N'haller ket enrollañ ar gredañs.",
      remove: 'Lemel',
      getKey: "Kaout un alc'hwez",
      saving: "Oc'h enrollañ",
      pasteLabelKey: label => `Colar chave ${label}`
    },
    envActions: {
      credentialActions: 'Oberoù an danevelloù',
      manageInKeys: "Merañ en Alc'hwezioù API",
      docs: 'Teulioù',
      hideValue: 'Kuzhat an dalvoudenn',
      revealValue: 'Diskouez an dalvoudenn',
      replace: "Erlec'hiañ",
      set: 'Lakaat',
      clear: 'Skarzhañ',
      actionsFor: label => `Ações para ${label}`
    },
    gateway: {
      loading: 'O kargañ arventennoù an treuzer...',
      unavailableTitle: "Arventennoù an treuzer n'int ket hegerz",
      unavailableDesc: "Pont IPC ar burev n'eztaol ket arventennoù an treuzer.",
      title: 'Kennaskadenn an treuzer',
      envOverride: "Erlec'hiadur env",
      intro:
        "OpenAmer Desktop a grog gant e dreuzer lec'hel e-unan dre ziouer. Implijit un treuzer a-bell pa fell deoc'h d'an arload-mañ ren un backend OpenAmer a zo o vont en-dro dija war ur mekan all pe a-dreñv ur proksi fiziet. Dibabit ur profil amañ dindan evit reiñ dezhañ e ostiz a-bell e-unan.",
      appliesTo: 'A denn da',
      allProfiles: 'An holl brofiloù',
      defaultConnection: "Kennaskadenn dre ziouer evit pep profil hep erlec'hiadur dezhañ e-unan.",
      envOverrideTitle: "Ar variennoù endro a reol an dalc'h burev-mañ.",
      envOverrideDesc:
        'Diweredit OPENAMER_DESKTOP_REMOTE_URL ha OPENAMER_DESKTOP_REMOTE_TOKEN evit implijout an arventenn enrollet amañ dindan.',
      cloudNoAgents: {
        before: "N'eus bet kavet ajan ebet war ar c'hont-mañ. Krouit unan e",
        linkText: 'Porzh OpenAmer',
        after: ', ha goude adlañsañ.'
      },
      cloudRefresh: 'Adlañsañ',
      cloudConnect: 'Kevreañ',
      cloudConnecting: 'O kevreañ…',
      cloudDiscoverFailed: "Ne c'haller ket kargañ ho ajaned OpenAmer Cloud",
      cloudConnectFailed: "Ne c'haller ket kevreañ ouzh an ajan-se",
      cloudSignInFailed: "C'hwitet eo ar c'hennaskañ gant OpenAmer Cloud",
      cloudSignedOutTitle: 'Digevreet eus OpenAmer Cloud',
      cloudSignedOutMessage: 'Nettraet eo bet sesion OpenAmer Cloud.',
      cloudConnectedTitle: 'Kevreet',
      cloudConnectedPill: 'Kevreet',
      cloudAgentProvisioning: 'O pourvezañ…',
      remoteUrlTitle: 'URL a-bell',
      remoteUrlDesc:
        'URL diazez evit servijer adreñv ar tablo-bourzh a-bell. Ar rakgerioù hent a vez skoret, da skouer /openamer.',
      probing: 'O wiriañ penaos e ra an treuzell-mañ evit kennaskañ…',
      probeError:
        "Ne c'haller ket tizhout an treuzell-mañ c'hoazh. Gwiriit an URL — an doare kennaskañ a zeuio war wel pa responto.",
      signedIn: 'Enskrivet',
      signIn: 'Kennaskañ',
      signOut: 'Digevreañ',
      authTitle: 'Dilesadur',
      authSignedInPassword:
        "Ar gateway-mañ a implij anv-implijer hag ur ger-tremen. Kevreet oc'h; ar sesion a adnevesa emgefre.",
      authSignedInOauth: "Ar gateway-mañ a implij OAuth. Kevreet oc'h; ar sesion a adnevesa emgefre.",
      authNeedsPassword:
        'Ar gateway-mañ a implij anv-implijer hag ur ger-tremen. Kevreit evit aotren an arload burev-mañ.',
      tokenTitle: 'Jedon sesion',
      tokenDesc:
        "Ar jedon sesion daolenn-vourradur a vez implijet evit ar moned d'ar REST hag ar WebSocket. Laoskit goullo evit derc'hel ar jedon enrollet.",
      savedToken: 'enrollet',
      pasteSessionToken: 'Pegit jedon sesion',
      testRemote: 'Amprouit ar pell',
      saveForRestart: 'Enrollit evit an adlañs a zeu',
      saveAndReconnect: 'Enrollit hag adkevreit',
      diagnostics: 'Diagnostikoù',
      diagnosticsDesc: "Diskouezit desktop.log en ho merour restr — talvoudek pa c'hwita ar gateway da gregiñ.",
      openLogs: 'Digerit ar logoù',
      incompleteTitle: 'Gateway pell diglok',
      incompleteSignIn: "Enankit ur URL pell ha kevreit a-raok tremen d'ar pell.",
      incompleteToken: "Enankit ur URL pell hag ur jedon sesion a-raok tremen d'ar pell.",
      incompleteSignInTest: 'Enankit ur URL pell ha kevreit a-raok amprouiñ.',
      incompleteTokenTest: 'Enankit ur URL pell hag ur jedon sesion a-raok amprouiñ.',
      enterUrlFirst: 'Enankit un URL a-bell da gentañ.',
      restartingTitle: 'O adkregiñ emañ kennask an treuzell.',
      savedTitle: 'Arventennoù an treuzell zo enrollet.',
      restartingMessage: 'OpenAmer Desktop a adkenno gant an arventennoù enrollet — chom a ra ar shell digor.',
      savedMessage: 'Enrollet evit an adkregiñ da zont.',
      reachableTitle: "An treuzell a-bell a c'haller tizhout.",
      signedOutTitle: 'Dikevreet.',
      signedOutMessage: 'Glanaet eo bet sesion an treuzell a-bell.',
      failedLoad: "C'hwitet eo kargañ arventennoù an treuzell.",
      signInFailed: "C'hwitet ar c'hevreañ.",
      signOutFailed: "C'hwitet an dikevreañ.",
      testFailed: "C'hwitet eo taol-esae an treuzell a-bell.",
      applyFailed: "N'haller ket lakaat arventennoù an treuzell da dalvezout.",
      saveFailed: "N'haller ket enrollañ arventennoù an treuzell.",
      sshTitle: 'Kennaskañ dre SSH',
      sshDesc:
        "OpenAmer a vez lañset war an ardivink a-bell dre SSH ha treuzet dre ur riboul betek an arload-mañ — netra da loc'hañ pe da ziskouez ganeoc'h. Goulenn a ra ur moned SSH dre alc'hwez o labourat d'an ostiz.",
      sshTrustHint: "An alc'hwez ostiz kentañ kinniget a vez fiziet ha spilhennet; ar c'hemmoù goude a vez nac'het.",
      sshHostTitle: 'Ostiz',
      sshHostDesc: 'user@host, pe un alias Host eus ~/.ssh/config.',
      sshHostPick: 'Dibabit un ostiz…',
      sshHostPickTitle: 'Ostiz',
      sshHostPickDesc: 'Un alias ostiz eus ~/.ssh/config, pe Personelaet evit skrivañ unan.',
      sshHostCustom: 'Personelaet (merkañ gant an dorn)…',
      sshUserTitle: 'Implijer',
      sshUserDesc: 'Goullo = ~/.ssh/config pe ho implijer bremanel.',
      sshUserPlaceholder: 'eus ~/.ssh/config',
      sshPortTitle: 'Porzh',
      sshPortDesc: 'Goullo = 22 pe porzh ~/.ssh/config.',
      sshKeyTitle: 'Restr identelezh',
      sshKeyDesc: "Hent an alc'hwez prevez. Goullo = ssh-agent pe ~/.ssh/config.",
      sshOpenAmerPathTitle: 'Hent OpenAmer (diret)',
      sshOpenAmerPathDesc: "Hent klok d'ar binar openamer a-bell. Goullo = em-zizoleiñ.",
      sshOpenAmerPathPlaceholder: 'Em-zizoleiñ',
      sshTestConnection: 'Amprouiñ SSH',
      sshConnect: 'Kevreañ',
      sshButtonsHint: "Enrollañ a dalvez d'an adloc'hañ a zeu. Kevreañ a adkevre bremañ.",
      sshIncompleteHost: 'Merkañ un ostiz SSH a-raok kevreañ.',
      sshErrUnreachable: "N'haller ket tizhout an ostiz-se dre SSH. Gwiriit an ostiz, ar porzh hag ho rouedad.",
      sshErrAuth:
        "C'hwitet eo an dilesadur SSH. Kargit hoc'h alc'hwez en ssh-agent (ssh-add) pe lakaat un IdentityFile e ~/.ssh/config — OpenAmer a laka ssh da vont en un doare nann-etreaktiu.",
      sshErrHostKey:
        "Kemmet eo alc'hwez an ostiz abaoe ho kevreadenn ziwezhañ. Gwiriit eo gortozet, neuze lañsit ssh-keygen -R <host> hag adkevrit.",
      sshErrNotInstalled:
        "N'eo ket staliet OpenAmer war an ostiz pell. Staliit anezhañ eno (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) pe lakaat hent OpenAmer.",
      sshErrPlatform: 'Platenn pell nann-skoret. Mod SSH OpenAmer Desktop a skor ostizoù pell Linux, macOS ha Windows.',
      sshErrTimeout: "Diamzeret eo ar c'hennask SSH. Marteze an ostiz a zo dihegerz pe o kousket.",
      sshErrUpdateRequired: 'Hizivaat OpenAmer war an ostiz pell a-raok kevreañ gant Desktop SSH.',
      sshErrUnknown: "C'hwitet eo ar c'hennask SSH.",
      modeTitle: 'Mod kennask',
      localTitle: "Porzh lec'hel",
      localDesc: 'Lañsañ ur servijer OpenAmer prevez war localhost. An hini dre ziouer eo hag a labour ezlinenn.',
      inheritTitle: 'Implijout ar porzh dre ziouer',
      inheritDesc: "Lemel an dreistskrivadur eus ar profil-mañ hag implijout ar c'hennask dre ziouer.",
      remoteTitle: 'Porzh a-bell',
      remoteDesc: 'Kennaskañ ar grogenn burev-mañ ouzh ur servijer OpenAmer a-bell.',
      remoteAuthHint:
        "Ar porzhoù herberc'hiet a implij OAuth pe un anv-implijer hag ur ger-tremen; ar re emherberc'hiet a c'hell implijout ur token sesioun.",
      cloudDesc: 'Kevreañ ur wech e OpenAmer Cloud ha dibab e-touez an ajantoù eus ho kont — URL ebet da begañ.',
      cloudSignIn: 'Kevreañ da OpenAmer Cloud',
      cloudSignedIn: 'Kevreet e OpenAmer Cloud',
      cloudNeedsSignIn: 'Kevreañ da OpenAmer Cloud evit dizoleiñ an ajantoù war ho kont.',
      cloudSignedInDesc: "Kevreet oc'h. Dibabit un ajant dindan; ar sesioun a adnevez emgefreek.",
      cloudAgentsTitle: 'Ho ajantoù',
      cloudOrgPickerTitle: 'Dibab un aozadur',
      cloudOrgSelect: 'Dibab',
      cloudOrgChange: 'Cheñch aozadur',
      cloudLoadingAgents: 'O kargañ ho ajantoù…',
      cloudTitle: 'OpenAmer Koumoul',
      cloudSignInTitle: 'OpenAmer Koumoul',
      profileConnection: profile =>
        `Conexão usada apenas quando “${profile}” é o perfil ativo. Escolha 'Usar gateway padrão' para remover a substituição.`,
      cloudOrgRole: role => `Função: ${role}`,
      cloudConnectedTo: name => `Conectado a ${name}.`,
      cloudStatusLabel: status => `Stad: ${status}`,
      signInWith: provider => `Entrar com ${provider}`,
      authNeedsOauth: provider => `Este gateway usa OAuth. Entre com ${provider} para autorizar este app de desktop.`,
      existingToken: value => `Token existente ${value}`,
      connectedTo: (baseUrl, version) => `Conectado a ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Acessível: ${host} (${platform}) — OpenAmer encontrado`
    },
    keys: {
      loading: "O kargañ alc'hwezioù API ha titouroù-kevreañ...",
      failedLoad: "C'hwitet kargañ an alc'hwezioù API",
      empty: "Netra kefluniet er rummad-mañ c'hoazh."
    },
    mcp: {
      loading: 'O kargañ servijerioù MCP...',
      failedLoad: "C'hwitet kargañ kefluniad MCP",
      nameRequiredTitle: 'Anv rekis',
      nameRequiredMessage: "Roit un alc'hwez kefluniad d'ar servijer MCP-mañ.",
      objectRequired: 'Kefluniad ar servijer a rank bezañ un objet JSON',
      invalidJson: 'MCP JSON fall',
      saveFailed: "C'hwitet enrollañ",
      removeFailed: "C'hwitet dilemel",
      gatewayUnavailableTitle: 'Tremenell dihegerz',
      gatewayUnavailableMessage: 'Adkevreit an dremenell a-raok adkargañ MCP.',
      reloadedTitle: 'Ostilhoù MCP adkarget',
      reloadedMessage: 'Schemaioù ostilhoù nevez a dalvez evit troioù nevez.',
      reloadFailed: "C'hwitet adkargañ MCP",
      savedTitle: 'Serveur MCP enrollet',
      newServer: 'Serveur nevez',
      reload: 'Adkargañ MCP',
      reloading: 'O adkargañ...',
      emptyTitle: 'Serveur MCP ebet',
      emptyDesc: 'Ouzhpennañ ur serveur stdio pe HTTP evit diskouez binvioù MCP.',
      disabled: 'diweredekaet',
      editServer: 'Aozañ serveur',
      name: 'Anv',
      serverJson: 'JSON ar serveur',
      remove: 'Lemel',
      saveServer: 'Enrollañ ar serveur',
      test: "Amprouiñ ar c'hennask",
      testing: 'O amprouiñ...',
      testFailed: "C'hwitet ar c'hennask",
      tabServers: 'Serveurioù',
      tabCatalog: 'Katalog',
      catalogLoading: 'O kargañ katalog MCP...',
      catalogLoadFailed: "C'hwitet kargañ katalog MCP",
      catalogEmpty: "N'eus enmont katalog ebet da gaout.",
      catalogInstalled: 'Staliet',
      catalogEnabled: 'Gweredekaet',
      catalogNeedsInstall: 'Ezhomm sevel',
      catalogInstall: 'Staliañ',
      catalogInstalling: 'O staliañ...',
      catalogEnvRequired: 'Leuniañ an talvoudoù ret a-raok staliañ.',
      statusConnecting: 'O kevreañ…',
      statusNeedsAuth: 'Ezhomm gwiriekadur',
      statusError: 'Fazi',
      statusOff: 'Diweredekaet',
      allServers: 'An holl servijerien',
      authenticatedTitle: 'Gwiriet',
      waitingForBrowser: "O c'hortoz ar merdeer…",
      authenticate: 'Gwiriañ',
      unsavedConnect: "N'eo ket enrollet — enrollit mcp.json evit kevreañ.",
      noOutput: "N'eus disoc'h ebet c'hoazh.",
      savedMessage: name => `${name} a vo lakaet da dalvezout goude adkargañ MCP.`,
      testOk: count => `Kevreet — ${count} ostilh${count === 1 ? '' : 's'} hegerz`,
      enableServer: name => `Habilitar ${name}`,
      disableServer: name => `Desabilitar ${name}`,
      serverEnabled: name => `${name} gweredekaet — talvoudus evit an estezioù nevez.`,
      serverDisabled: name => `${name} diweredekaet — talvoudus evit an estezioù nevez.`,
      toggleFailed: name => `Falha ao alternar ${name}`,
      catalogInstallStarted: name => `Instalando ${name}... aplica-se a novas sessões ao finalizar.`,
      catalogInstallFailed: name => `Falha ao instalar ${name}`,
      catalogEnvPrompt: name => `Titouroù kennaskañ a zo ret evit ${name}`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} gweredekaet`,
      authenticatedMessage: (server, count) => `${server}: ${count} ostilh`,
      enableTool: tool => `Habilitar ${tool}`,
      disableTool: tool => `Desabilitar ${tool}`
    },
    model: {
      loading: 'O kargañ kefluniadur ar model...',
      appliesDesc:
        "A dalvez evit ar sesiounoù nevez. Grit gant dibaber ar model er skridaozer evit eskemm buan ar c'hat oberiant.",
      provider: 'Pourvezer',
      model: 'Patrom',
      applying: 'O lakaat...',
      defaultsLabel: 'Dre ziouer',
      reasoning: 'Rezoniñ',
      reasoningOff: 'Diwar',
      defaultsFailed: "C'hwitet saveteiñ ar patrom dre ziouer",
      auxiliaryTitle: 'Patromoù skoazell',
      resetAllToMain: 'Adlakaat pep tra war ar patrom pennañ',
      auxiliaryDesc:
        'Trevelloù skoazell a vez graet gant ar patrom pennañ dre ziouer. Roit ur patrom gouestlet da un trevell bennak evit tremen dreist.',
      setToMain: 'Lakaat da bennañ',
      change: 'Cheñch',
      autoUseMain: 'emgefreek · implij ar patrom pennañ',
      providerDefault: '(dre ziouer ar pourvezer)',
      fallbackAdd: 'Ouzhpennañ un drekleur',
      fallbackEmpty: "Patromoù drekleur ebet — ar patrom dre ziouer a vez implijet nemet c'hwitañ a rafe.",
      notInCatalog: "N'emañ ket e roll patromoù ar pourvezer-mañ — gallout a ra ar galvoù tremen d'ur patrom adkarg.",
      tasks: {
        vision: {
          label: 'Gweled',
          hint: 'Dielfennadur skeudennoù'
        },
        web_extract: {
          label: 'Tennañ eus ar web',
          hint: 'Diverradur pajenn'
        },
        compression: {
          label: 'Koazhadur',
          hint: "Koazhadur ar c'henarroud"
        },
        skills_hub: {
          label: 'Kreizenn ar barregezhioù',
          hint: 'Klask barregezhioù'
        },
        approval: {
          label: 'Aotre',
          hint: 'Aotre emgefre poellek'
        },
        mcp: {
          hint: 'Routañ binvioù MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Ganadur titl',
          hint: 'Titloù sesionoù'
        },
        curator: {
          label: 'Kurator',
          hint: 'Adwel implij barregezhioù'
        }
      },
      moaDesc:
        "Kefluniit presetadoù anvet a zeu war wel evel patromoù dindan ar pourvezer Mixture of Agents. An agregadur eo ar patrom oberiant - e vez redet gantañ pep pazenn eus boukl an ostilhoù, hag an darn vrasañ eus koust an ergerzhadenn a vez fakturet d'e bourvezer.",
      staleAux: (count, names, provider) =>
        `${count} trevell skoazell${count === 1 ? '' : 's'} (${names}) a vez redet c'hoazh war ${provider}, n'eo ket war ho patrom pennañ.`,
      otherProviders: 'pourvezerien all',
      setDefault: 'Lakaat da ziouer',
      addPreset: 'Ouzhpennañ ur preset',
      addReference: 'Ouzhpennañ ur patrom dave',
      aggregator: 'Agregadur'
    },
    providers: {
      disconnectInTerminal: 'Digennaskañ (a lañs an urzh dilemel er terminal)',
      removedTitle: 'Kont dilamet',
      noProviderKeys: "N'eus alc'hwez API pourvezer ebet.",
      searchKeys: 'Klask pourvezerien…',
      noKeysMatch: 'Ne glot pourvezer ebet gant ho klask.',
      localEndpoint: {
        title: "Poent termen lec'hel / personelaet",
        description:
          'Lakaat OpenAmer da implijout forzh peseurt poent termen kenglotus gant OpenAI (Zyphra, vLLM, llama.cpp, Ollama, h.a.).'
      },
      loading: 'O kargañ pourvezerien...',
      connectAccount: 'Kevreañ ur gont',
      haveApiKey: "Un alc'hwez API hoc'h eus kentoc'h?",
      intro:
        "Kevreit gant ur c'hofadur — n'eus alc'hwez API ebet da eilañ. OpenAmer a ra ar sinadur er merdeer evidoc'h, amañ end-eeun en arload.",
      connected: 'Kevreet',
      collapse: 'Plegañ',
      connectAnother: 'Kevreañ ur pourvezer all',
      otherProviders: 'Pourvezerien all',
      disconnect: 'Dikevreañ',
      removeConfirm: provider => `Remover ${provider}?`,
      removeExternalGeneric: provider => `${provider} a vez meret gant e CLI dezhañ e-unan — dilamit anezhañ eno.`,
      removeKeyManaged: provider =>
        `${provider} a zo kefluniet gant un alc'hwez API. Dilamit anezhañ eus Alc'hwezioù API.`,
      removeTerminalConfirm: (provider, command) =>
        `Desconectar ${provider}? Isso executa "${command}" no terminal para limpar a credencial.`,
      removeTerminalRunning: provider => `Executando desconexão de ${provider} no terminal…`,
      removedMessage: provider => `Dilamet eo bet ${provider}.`,
      failedRemove: provider => `Não foi possível remover ${provider}`
    },
    sessions: {
      loading: 'O kargañ sesionoù diellaouet…',
      archivedTitle: 'Sesionoù diellaouet',
      emptyArchivedTitle: 'Netra diellaouet',
      emptyArchivedDesc: "Diellaouit ur gaozeadenn evit he c'huzhat amañ.",
      unarchive: 'Dizdiellaouiñ',
      deletePermanently: 'Dilemel da viken',
      restored: 'Adlakaet',
      autoArchiveTitle: 'Emziellaouiñ kaozeadennoù kozh',
      autoArchiveDesc:
        "Emziellaouiñ ent-emgefreek ar c'haozeadennoù n'ho peus ket touchet outo e-pad ur mare. Biskoazh ne vez diellaouet ar c'haozeadennoù spilhennet, ha netra ne vez dilamet — ar c'haozeadennoù diellaouet a ya amañ hepken.",
      autoArchiveDaysLabel: 'Diellaouiñ goude',
      autoArchiveDaysUnit: 'devezhioù hep oberiantiz',
      autoArchiveFailed: "N'eo ket bet hizivaet an em-arkiv",
      defaultDirTitle: 'Renkell raktres dre ziouer',
      defaultDirDesc:
        'An sesionoù nevez a grog er renkell-mañ nemet ma tibabez unan all. Lez anezhañ hep termeniñ evit implijout da renkell degemer.',
      change: 'Cheñch',
      choose: 'Dibab',
      clear: 'Skarzhañ',
      notSet: 'Hep termeniñ',
      failedLoad: "N'eo ket bet karget an sesionoù diellaouet",
      unarchiveFailed: "C'hwitet an dizdiellañ",
      deleteFailed: "C'hwitet an dilemel",
      updateDirFailed: "N'eo ket bet hizivaet ar renkell dre ziouer",
      clearDirFailed: "N'eo ket bet skarzhet ar renkell dre ziouer",
      archivedIntro:
        "Ar c'helc'hioù enrolladet ez eo kuzhet er varzh tu, met emped o peskallezh koll. Klikioñ Ctrl/⌘ war ur ghec'helc'h er varzh tu evit enrollañ e.",
      defaultDirUpdated:
        "Poull gwellerezh dre ziouer hizivaet — kregiñ ur ghec'helc'h nevez (Ctrl/⌘+N) evit ma veffe efedet",
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Excluir permanentemente "${title}"? Esta ação não pode ser desfeita.`,
      defaultsTo: label => `Padrão para ${label}.`
    },
    toolsets: {
      loadingConfig: "O kargañ ar c'hefluniadur",
      savedTitle: 'Titour enrollet',
      removedTitle: 'Titour lamet',
      set: 'Termenet',
      notSet: 'Hep termeniñ',
      selectedTitle: 'Pourvezer dibabet',
      failedLoad: "C'hwitet kargañ ar c'hefluniadur ostilhoù",
      noProviderOptions:
        "N'eus ket a zibaboù pourvezer evit an hollad ostilhoù-mañ — gweredekait anezhañ hag e labour gant ho reizhadenn a-vremañ.",
      noProviders: "N'eus pourvezer ebet hegerz evit an hollad ostilhoù-mañ bremañ.",
      ready: 'Prest',
      needsSignIn: 'Ezhomm kennaskañ',
      needsSetup: 'Ezhomm arventennañ',
      openamerIncluded: "Enderc'het gant un emouestl OpenAmer — kennaskit ouzh OpenAmer Portal evit gweredekaat.",
      openamerAuthNeededTitle: 'Kennaskañ ouzh OpenAmer Portal',
      openamerAuthSignIn: 'Kennaskañ',
      openamerAuthDoneTitle: 'OpenAmer Portal kennasket',
      openamerAuthDoneMessage: 'Ho backendioù emouestl zo bremañ oberiant.',
      openamerAuthFailed: "Kennaskañ ouzh OpenAmer Portal n'eo ket echuet",
      noApiKeyRequired: "N'eo ret alc'hwez API ebet.",
      postSetupInstalledHint: 'Staliet. Adlañsit an arventennañ hepken mar zo un dra bennak torret.',
      postSetupRun: 'Lañsañ an arventennañ',
      postSetupRerun: 'Adlañsañ an arventennañ',
      postSetupInstalled: 'Staliet',
      postSetupRunning: 'O staliañ…',
      postSetupStarting: 'O kregiñ…',
      postSetupCompleteTitle: 'Arventennañ echuet',
      postSetupErrorTitle: 'Arventennañ echuet gant fazioù',
      webCapabilityUnset: "n'eo ket termenet",
      webUseForSearch: 'Implij evit an enklask',
      webUseForExtract: 'Implij evit tennañ',
      webUsedForSearch: 'Backend enklask',
      webUsedForExtract: 'Backend tennañ',
      loadingModels: 'O kargañ katalog ar modeloù...',
      modelSectionTitle: 'Patrom',
      modelInUse: 'En implij',
      modelDefault: 'dre ziouer',
      modelInactiveHint: 'Dibab ar backend-mañ da gentañ evit cheñch e batrom.',
      modelSelectedTitle: 'Patrom dibabet',
      terminalBackend: {
        sectionTitle: 'Backend seveniñ',
        loading: 'O wiriañ ar backendoù seveniñ…',
        failedLoad: "N'haller ket kargañ ar backendoù termenell",
        ready: 'Prest',
        needsSetup: 'Da genstaliañ',
        unavailable: 'Dihegerz',
        inUse: 'En implij',
        selectedTitle: 'Backend dibabet',
        needsSetupHint:
          "Gallit dibab ar backend-mañ bremañ — c'hwitañ a raio an urzhioù betek ma vo echuet ar c'henstaliañ.",
        selectedMessage: backend =>
          `Urzhioù an dermenell a vez lañset bremañ dre ${backend}. Talvoudus evit an estezioù nevez.`,
        failedSelect: backend => `C'hwitet eo war ziuzañ ${backend}`
      },
      savedMessage: key => `${key} hizivaet.`,
      removedMessage: key => `${key} dilamet.`,
      failedSave: key => `Falha ao salvar ${key}`,
      failedRemove: key => `Falha ao remover ${key}`,
      failedReveal: key => `Falha ao revelar ${key}`,
      removeConfirm: key => `Remover ${key} do .env?`,
      selectedMessage: provider => `Oberiant eo ${provider} bremañ.`,
      failedSelect: provider => `Falha ao selecionar ${provider}`,
      openamerAuthNeededMessage: provider =>
        `Enrollet eo ${provider} met ne vo ket gweredekaet a-raok deoc'h kevreañ ouzh Portal OpenAmer.`,
      postSetupHint: step =>
        `Este backend precisa de uma instalação única (${step}). Executa nesta máquina — pode levar alguns minutos.`,
      postSetupCompleteMessage: step => `Staliet eo ${step}.`,
      postSetupErrorMessage: step => `Verifique o log de ${step}.`,
      postSetupFailed: step => `Falha ao executar a configuração de ${step}`,
      webSearchActive: backend => `Klask: ${backend}`,
      webExtractActive: backend => `Extrair: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} a ra bremañ war-dro ${capability} ar web.`,
      failedSelectCapability: provider => `C'hwitet eo war dermeniñ ${provider}`,
      modelCount: count => `${count} patrom${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} a dalvez evit an estezioù nevez.`,
      failedSelectModel: model => `C'hwitet eo war ziuzañ ${model}`
    },
    about: {
      heading: 'OpenAmer Burev',
      versionUnavailable: 'Stumm dihegerz',
      updates: 'Hizivadennoù',
      checkNow: 'Gwiriañ bremañ',
      checking: 'O wiriañ…',
      seeWhatsNew: 'Gwelet ar pezh a zo nevez',
      updateNow: 'Hizivaat bremañ',
      releaseNotes: 'Notennoù embann',
      onLatest: "Emaoc'h war ar stumm diwezhañ.",
      installing: 'Un hizivadenn zo o vezañ staliet.',
      cantUpdate: "Ar savadenn-mañ ne c'hell ket en em hizivaat eus diabarzh an arload.",
      cantReach: "N'hon eus ket gallet tizhout servijer an hizivadennoù.",
      tapCheck: 'Pouezit war "Gwiriañ bremañ" evit klask hizivadennoù.',
      justNowSuffix: '· bremañ',
      automaticUpdates: 'Hizivadennoù emgefre',
      automaticUpdatesDesc:
        "OpenAmer a wiria hizivadennoù ent-emgefre en diadreñv hag a ro deoc'h da c'houzout pa vez unan prest.",
      never: 'morse',
      justNow: 'bremañ',
      version: value => `Handelv ${value}`,
      updateReady: count => `Ur hizivadenn nevez zo prest (${count} kemm${count === 1 ? '' : 's'} enni).`,
      lastChecked: age => `Verificado por último em ${age}`,
      branchCommit: (branch, commit) => `Skourr ${branch} · Enrolladenn ${commit}`,
      minAgo: count => `${count} munutenn zo`,
      hoursAgo: count => `${count} eur zo`,
      daysAgo: count => `${count} deiz zo`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Poentoù-dibenn personelaet',
      delete: 'Dilemel ar poent-dibenn',
      emptyTitle: 'Poent-dibenn personelaet ebet',
      emptyDesc: "Ouzhpennañ un poent-dibenn keverlec'h gant OpenAI amañ dindan.",
      providerId: 'ID ar pourvezer',
      endpointUrl: 'URL ar poent-dibenn',
      defaultModel: 'Patrom dre ziouer',
      apiKey: "Alc'hwez API",
      useForNewChats: 'Implijout evit kaozeadennoù nevez',
      discover: 'Dizabout ar modeloù',
      newEndpoint: 'Endeves nevez'
    },
    computerUse: {
      checking: 'O verking stumm Computer Use…',
      installHint: "Installit an ar backend cua-driver amañ d'araok evit pilotañ ar machine-mañ.",
      screenRecording: 'Enrollañ ar skramm',
      driverHealth: "Yec'hed an driver",
      ready: 'Computer Use a zo prest. Demannit ouzh an agent da krouiñ ur skrivell hag ober klik en-dro.'
    },
    uninstall: {
      dangerZone: 'Zone danevell',
      confirm: 'Kinnit an dizinstallaer',
      action: 'Dizinstallaer OpenAmer',
      guiTitle: 'Dizinstallaer Chat GUI hepken',
      guiDesc: 'Lemel ar arloù deskropt-mañ. An agent OpenAmer, ho kefiañ hag ho kelloù a chom en holl.',
      guiConsequence: 'ar Chat GUI deskropt (ar arloù-mañ hag eñ roadennoù)',
      liteTitle: 'Dizinstallaer GUI + agent, mir ho roadennoù',
      liteDesc:
        'Lemel ar arloù hag an agent OpenAmer, met mirit kefiañ, kelloù ha secrets evit ad-dizinstallaer en-dro en amzer daouzh.',
      liteConsequence: 'ar Chat GUI hag an agent OpenAmer (kefiañ, kelloù ha secrets a chom)',
      fullTitle: 'Dizinstallaer holl',
      fullDesc:
        'Lemel ar arloù, an agent, hag holl roadennoù implijout - kefiañ, kelloù, joboù kevreet, secrets, kêrioù.',
      fullConsequence: 'HOLL - ar Chat GUI, an agent OpenAmer, hag holl ho kefiañ, ho kelloù, ho secrets hag ho kêrioù'
    },
    billingUi: {
      threshold: 'Bevenn',
      thresholdAria: 'Bevenn ad-lamm',
      reloadTo: 'Adlamm betek',
      reloadToAria: 'Montant adlamm evit an ad-lamm',
      turnOffQuestion: 'Lazhet an ad-lamm?',
      turnOff: 'Lazhet',
      disable: 'Disablet',
      openVerification: 'Digeriñ ar pajenn verifikañ',
      dismiss: 'Dismissal',
      waiting: "O c'horti an erev verifikañ…",
      verifyToContinue: "Verifit evit kenderc'hel",
      openPortal: 'Digeriñ ar porzh',
      currentPlan: 'Plan redouant',
      scheduled: 'Schedulet',
      downgrade: 'Krennañ',
      backToBilling: 'Distroù ar faktur',
      plans: 'Planoù',
      noPlans: "N'eus ket plan da chevañ eus anezho bremañ.",
      tryAgain: 'Klask en-dro'
    },
    memoryProvider: {
      loadFailed: error => `C'hwitet da gargañ arventennoù ar pourvezer memor : ${error}`,
      retry: 'Klask en-dro',
      loading: 'O kargañ arventennoù ar pourveour memor...',
      settingsTitle: label => `Arventennoù ${label}`,
      pillSet: label => `${label} termenet`,
      pillUnset: label => `${label} n'eo ket termenet`,
      fullConfig: 'Arventennoù holl...'
    }
  },
  skills: {
    skillArchivedTitle: 'Barregezh diellaouet',
    skillArchivedMessage: 'Adkavus dre openamer curator restore.',
    hub: {
      searchPlaceholder: 'Klask e hub ar barregezhioù',
      search: 'Klask',
      searching: 'O klask...',
      connectingHubs: 'O kennaskañ ouzh huboù ar barregezhioù...',
      connectedHubs: 'Huboù kennasket:',
      featured: 'Barregezhioù kinniget',
      landingHint:
        'Klask er hub evit merdeiñ barregezhioù staladus eus ar roll ofisiel, GitHub, ha mammennoù ar gumuniezh.',
      noResults: "N'eus bet kavet barregezh ebet a glot en hub.",
      installed: 'Staliet',
      install: 'Staliañ',
      installing: 'O staliañ...',
      uninstall: 'Distaliañ',
      uninstalling: 'O tistaliañ...',
      updateAll: 'Hizivaat ar re staliet',
      updating: 'O hizivaat...',
      preview: 'Rakwel',
      scan: 'Skan',
      scanning: 'O skannañ...',
      close: 'Serriñ',
      files: 'Restroù',
      noReadme: "N'eus rakwel SKILL.md ebet evit ar varregezh-mañ.",
      trust: {
        builtin: 'Enbarzhiet',
        trusted: 'Fiziet',
        community: 'Kumuniezh'
      },
      verdictSafe: 'Dioberus',
      verdictCaution: 'Diwall',
      verdictDangerous: 'Dañjerus',
      policyAllow: 'Aotre da staliañ',
      policyAsk: 'Adwelet a-raok staliañ',
      policyBlock: 'Staliañ harzet gant ar politikerezh',
      noFindings: "N'eus disoc'h surentez ebet.",
      updateStarted: 'O hizivaat ar barregezhioù staliet...',
      actionFailed: "Oberenn ar varregezh c'hwitet",
      actionLog: 'Roll an oberennoù',
      loadFailed: "C'hwitet da gargañ kreizenn ar barregezhioù",
      previewFailed: "C'hwitet rakwel ar varregezh",
      scanFailed: "C'hwitet skann surentez",
      searchFailed: "C'hwitet enklask er greizenn",
      resultCount: (count, ms) => `${count} disoc'h${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Amzer echuet: ${sources}`,
      findings: count => `${count} dizoloadenn${count === 1 ? '' : 's'}`,
      installStarted: name => `O staliañ ${name}...`,
      uninstallStarted: name => `O tistaliañ ${name}...`
    },
    tabSkills: 'Barregezhioù',
    tabToolsets: 'Ostilhoù',
    tabHub: 'Furchal en Hub',
    all: 'Holl',
    searchSkills: 'Klask barregezhioù...',
    searchToolsets: 'Klask ostilhoù...',
    refresh: 'Adkargañ ar barregezhioù',
    refreshing: 'O adkargañ ar barregezhioù',
    loading: 'O kargañ ar barregezhioù...',
    noSkillsTitle: 'Barregezh ebet kavet',
    noSkillsDesc: "Klask ledanoc'h pe ur rummad all.",
    noToolsetsTitle: 'Ostilhoù ebet kavet',
    noToolsetsDesc: "Klask gant ur goulenn ledanoc'h.",
    noDescription: 'Deskrivadur ebet.',
    configured: 'Kefluniet',
    needsKeys: "Ezhomm eus alc'hwezioù",
    visionModelHint:
      'Ar gweled a ra gant ho kefluniadur patrom skoazell — ar patrom gouest da skeudennoù a vez dibabet eno, ket dre bourvezer amañ.',
    visionModelLink: 'Dibabit ar patrom gweled e Arventennoù → Patromoù',
    skillsLoadFailed: "C'hwitet kargañ ar barregezhioù",
    toolsetsRefreshFailed: "Freskadur an holladoù binvioù c'hwitet",
    skillEnabled: 'Barregezh gweredekaet',
    skillDisabled: 'Barregezh diweredekaet',
    toolsetEnabled: 'Hollad binvioù gweredekaet',
    toolsetDisabled: 'Hollad binvioù diweredekaet',
    sortMostUsed: 'Ar muiañ implijet',
    sortMostUsedDesc: '↓ Ar muiañ implijet',
    sortLeastUsedAsc: '↑ An nebeutañ implijet',
    enableAll: 'Gweredekaat an holl',
    disableAll: 'Diweredekaat an holl',
    disableUnused: "Diweredekaat ar re n'int ket implijet",
    bulkNoChange: 'Netra da gemmañ.',
    provenance: {
      agent: 'Desket',
      bundled: 'Enkorfoet',
      hub: 'Kreizenn'
    },
    changesApplyNewSessions: "Ar c'hemmoù a dalvez evit sesionoù nevez.",
    skillUpdated: 'Barregezh hizivaet',
    edit: 'Aozañ',
    archive: 'Diellañ',
    sortAlpha: 'A–Z',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} strollad ostilhoù gweredekaet`,
    configureToolset: label => `Kefluniañ ${label}`,
    toggleToolset: label => `Gweredekaat/diweredekaat strollad ostilhoù ${label}`,
    appliesToNewSessions: name => `${name} a dalvez evit an estezioù nevez.`,
    failedToUpdate: name => `C'hwitet eo hizivaat ${name}`,
    bulkUpdated: count => `Hizivaet eo bet ${count} ${count === 1 ? 'item' : 'items'} evit an estezioù nevez.`,
    usageCount: count => `implijet ${count}×`,
    emptyNoneFound: noun => `N'eus bet kavet ${noun} ebet`,
    emptyNothingMatches: query => `Netra ne glot gant “${query}”.`,
    emptyNoneAvailable: noun => `N'eus ${noun} ebet hegerz c'hoazh.`,
    tabPlugins: 'Adveziantoù',
    searchPlugins: 'Klask adveziantoù...',
    pluginsCount: n => `${n} adveziantoù`,
    pluginsEmptyTitle: 'Adveziant ebet kavet',
    pluginsEmptyDesc:
      "Installet unan eus ur c'hellad Git a-us — chom a ra adveziantoù an ajañs dizoberiant ken na vezont gweredekaet.",
    pluginsNoMatch: "Adveziant ebet ne glot ket gant ar c'hlask-mañ.",
    pluginsLoadFailed: "N'haller ket kargañ an enlugelloù",
    pluginsInstall: 'Staliañ',
    pluginsInstallOk: name => `Enlugell "${name}" staliet`,
    pluginsInstallFailed: "Staliañ c'hwitet",
    pluginsInstallPlaceholder: 'owner/repo pe https://github.com/owner/repo',
    pluginsRescan: 'Adskannañ',
    pluginsRescanFailed: "Adskannañ c'hwitet",
    pluginsStatusDisabled: 'diweredekaet',
    pluginsStatusEnabled: 'gweredekaet',
    pluginsSearchFailed: "Klask GitHub c'hwitet",
    pluginsDiscoverAction: query => `Klask "${query}" e GitHub`,
    pluginsDiscoverResults: (n, query) => `${n} kelloù merket gant openamer-plugin evit "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Netra war GitHub evit "${query}" — ar c'hlask ne gav nemet depotoù a zoug an dodenn openamer-plugin, ha bevennet eo niver ar c'hlaskoù GitHub hep gwiriekaat. Enstalit kentoc'h un owner/repo resis a-us.`,
    pluginsStatusInactive: 'dizoberiant',
    pluginsToggleFailed: "N'haller ket cheñch stad ar plugin"
  },
  starmap: {
    title: 'Graf ar memor',
    close: 'Serriñ graf ar memor',
    refresh: 'Adnevesa',
    memory: 'Memor',
    filterAll: 'Holl',
    filterUsed: 'Implijet',
    filterLearned: 'Desket',
    viewGraph: 'Graf',
    loadFailed: "Ne c'haller ket kargañ graf ar memor",
    loading: 'O kargañ…',
    emptyTitle: "Netra desket c'hoazh",
    emptyDesc: 'Pa sav OpenAmer barregezhioù ha memorioù evit ho labour, e vezont diskwelet amañ.',
    share: 'Rannañ ar gartenn',
    shareHint:
      "Kopienn ar c'hod evit rannañ ar gartenn-mañ, pe pegañ unan evit kargañ. N'eus nemet an tres ennañ, n'eo ket ho memor pe testenn ho barregezh.",
    shareTitle: 'Enporzhiañ / ezporzhiañ ar gartenn',
    sharePlaceholder: "Pegañ ur c'hod kartenn…",
    copy: 'Kopiennañ kod ar gartenn',
    copied: 'Kopiet!',
    importMap: 'Enporzhiañ ur gartenn',
    importBtn: 'Kargañ',
    importEmpty: "Pegit ur c'hod kartenn evit e gargañ.",
    importedBadge: 'kartenn enporzhiet',
    resetToMine: "Distreiñ d'am c'hartenn",
    subtitle: (nodes, clusters) => `${nodes} barregezh e ${clusters} rummad`,
    importSuccess: nodes => `Karget ur gartenn gant ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  commandCenter: {
    branches: 'Skourroù',
    commands: 'Urzhioù',
    commandCenter: 'Kreizenn an urzhioù',
    appearance: 'Neuz',
    settings: 'Arventennoù',
    changeTheme: 'Cheñch an dodenn',
    changeColorMode: 'Cheñch ar mod liv…',
    pets: {
      title: 'Loened-ti',
      placeholder: 'Klask loened-ti…',
      loading: 'O kargañ galeri petdex…',
      error: "N'haller ket tizhout galeri petdex.",
      staleBackend: "Adloc'hañ OpenAmer evit implijout loened-ti — koshoc'h eo ar backend eget an arc'hadur-mañ.",
      empty: 'Loened-ti ebet a glot.',
      turnOff: 'Lazhañ',
      turnOn: 'Enaouiñ',
      installed: 'Staliet',
      generatedTag: 'Generet',
      adoptFailed: "N'haller ket advabañ al loen-ti-se.",
      toggleFailed: "N'haller ket cheñch stad al loen-ti.",
      noneAvailable: 'Loened-ti ebet disponibl — dibabit unan dindan evit staliañ.'
    },
    close: 'Serriñ ar greizenn urzhiadoù',
    paletteTitle: 'Paletenn urzhiadoù',
    back: 'Distreiñ',
    searchPlaceholder: 'Klask sesionoù, gwelioù hag oberoù',
    goTo: 'Mont da',
    goToSession: "Mont d'ur sesion",
    generatePet: {
      title: 'Krouiñ ul loen',
      placeholder: 'Deskrivit ul loen da grouiñ…',
      promptHint: 'Skrivit un deskrivadur, ha pouezit war Enter evit kinnig pevar stumm.',
      readyHint: 'Pouezit war Enter evit kinnig pevar stumm diouzh ho deskrivadur.',
      generate: 'Krouiñ',
      generating: 'O krouiñ…',
      retry: 'Klask en-dro',
      hatch: 'Dispak',
      spawning: 'O tispak…',
      hatching: 'O tispak ho loen…',
      hatchingSub: 'O lakaat anezhañ da vevañ…',
      hatched: 'Dispaket eo!',
      hatchComposing: "O c'henstrollañ anezhañ…",
      hatchSaving: 'Tost eo…',
      namePlaceholder: 'Anvit ho loen',
      staleBackend: 'Hizivaot OpenAmer evit krouiñ loened.',
      backgroundHint: "Gallout a rit serriñ an dra-mañ — OpenAmer a roio keloù deoc'h pa vo graet.",
      slowProviderHint: "Meur a vunutenn e c'hell padout.",
      remix: 'Adkemmesk',
      remixConfirmTitle: 'Adkemmeskañ ar stumm-mañ?',
      remixConfirmBody:
        'An dra-mañ a grou ur strollad skizhoù nevez gant an hini-mañ evel poent deraou. Gall a ra kemer meur a vunutenn.',
      genericError: "C'hwitet eo ar c'heneladur — klaskit en-dro pe dibabit ur c'hinnig.",
      referenceImageTooLarge: 'Re vras eo ar skeudenn dave. Implijit unan dindan 16 MB.',
      referenceImageInvalid: "N'eus ket bet gallet lenn ar skeudenn dave-se. Klaskit gant ur PNG, JPG, WebP, pe GIF.",
      adopt: 'Adoptiñ',
      startOver: 'Adkregiñ',
      hatchRow: (_state, done, total) => `Tresañ ar skeudenn ${done} diwar ${total}…`
    },
    installTheme: {
      title: 'Staliañ an tem…',
      pageTitle: 'Staliañ an tem',
      placeholder: "Klask e Marc'had VS Code...",
      loading: "O klask er Marc'had...",
      error: "N'eus ket bet gallet tizhout ar Marc'had.",
      empty: 'Tem ebet a glot.',
      install: 'Staliañ',
      installing: 'O staliañ...',
      installed: 'Staliet',
      installs: count => `${count} staliadur`
    },
    settingsFields: 'Maezioù an arventennoù',
    mcpServers: 'Servijerien MCP',
    archivedChats: 'Kaozeadennoù diellaouet',
    sections: {
      maintenance: 'Mirerezh',
      sessions: 'Sesiomoù',
      system: 'Reizhiad',
      usage: 'Implij'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostik, gwarezoù, kurator ha roadennoù memor',
      sessions: 'Klask ha merañ sesionoù',
      system: 'Statud, logoù ha oberoù reizhiad',
      usage: 'Token, kost hag obererezh barregezhioù dre amzer'
    },
    nav: {
      newChat: {
        title: 'Sesion nevez',
        detail: 'Kregiñ gant ur sesion nevez'
      },
      settings: {
        title: 'Arventennoù',
        detail: 'Kefluniañ burev OpenAmer'
      },
      skills: {
        title: 'Barregezhioù',
        detail: 'Gouiziegezhioù, ostilhoù ha servijerioù MCP'
      },
      messaging: {
        title: 'Kemennerezh',
        detail: "Kefluniañ Telegram, Slack, Discord ha muioc'h"
      },
      artifacts: {
        title: 'Artefaktoù',
        detail: "Furchal an disoc'hoù produet"
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panell sesionoù',
        detail: 'Klask, spilhañ ha merañ sesionoù'
      },
      system: {
        title: 'Panell reizhiad',
        detail: "Statud treuzell, logoù, adloc'hañ/hizivaat"
      },
      usage: {
        title: 'Panell arver',
        detail: 'Token, kost, hag obererezh barregezhioù'
      }
    },
    providerNavigate: 'Navigiñ',
    providerSessions: 'Sesionoù',
    refresh: 'Freskaat',
    refreshing: 'O freskaat...',
    noResults: "Disoc'h ebet o klotañ.",
    pinSession: 'Spilhennañ ar sesion',
    unpinSession: 'Dispilhennañ ar sesion',
    exportSession: 'Ezporzhiañ ar sesion',
    deleteSession: 'Dilemel ar sesion',
    noSessions: "Sesion ebet c'hoazh.",
    gatewayRunning: 'Treuzell kemennoù o redek',
    gatewayStopped: 'Treuzell kemennoù harzet',
    restartGateway: "Adloc'hañ an treuzell",
    gatewayRestartFailed: "Adloc'hañ an treuzell c'hwitet.",
    updateOpenAmer: 'Hizivaat OpenAmer',
    actionRunning: 'o redek',
    actionDone: 'graet',
    actionFailed: "c'hwitet",
    actionStartedWaiting: "Oberenn kroget, o c'hortoz ar statud...",
    loadingStatus: 'O kargañ ar statud...',
    recentLogs: 'Marilhoù diwezhañ',
    noLogs: "Marilh ebet karget c'hoazh.",
    statSessions: 'Sesionoù',
    statApiCalls: 'Galvadennoù API',
    statTokens: 'Tokenoù e-barzh/e-maez',
    statCost: 'Koust istimet',
    loadingUsage: 'O kargañ an implij...',
    retry: 'Adklask',
    dailyTokens: 'Tokenoù bemdez',
    input: 'enmont',
    output: 'ezmont',
    noDailyActivity: 'Obererezh bemdez ebet.',
    topModels: 'Modeloù pennañ',
    noModelUsage: "Implij model ebet c'hoazh.",
    topSkills: 'Barregezhioù pennañ',
    noSkillActivity: "Obererezh barregezh ebet c'hoazh.",
    logFile: 'Restr marilh',
    logLevel: 'Live',
    logSearchPlaceholder: "Silañ linennoù ar c'herzhell...",
    maintenance: {
      runOps: 'Diagnostikoù',
      doctor: 'Seveniñ an doktor',
      doctorDesc: "Gwiriekaat yec'hed ar staliadur, ar c'hefluniadur hag ar bourvezerien",
      securityAudit: 'Audit surentez',
      securityAuditDesc: "C'hoarilañ ar c'hefluniadur hag ar barregezhioù evit arventennoù risklus",
      backup: 'Krouiñ ur savete',
      backupDesc: "Zipañ ar c'hefluniadur, ar memorioù, ar barregezhioù hag ar sesionoù",
      debugShare: 'Rannañ diveugañ',
      debugShareDesc: 'Pellgas un danevell gant lod kuzhet + kerzhelloù, kaout liammoù rannus (en em zilemmo e 6e)',
      debugShareRunning: 'O pellgas an danevell diveugañ...',
      debugShareLinks: 'Liammoù rannañ',
      debugShareFailed: "C'hwitet eo ar rannañ diveugañ",
      copyLink: 'Eilañ al liamm',
      linkCopied: 'Liamm eilet',
      curator: 'Kurator barregezhioù',
      curatorDesc: 'Adweladenn en drekleur a ziella barregezhioù kozh krouet gant an ajan',
      curatorPaused: 'Ehanet',
      curatorActive: 'Oberiant',
      curatorDisabled: 'Diweredekaet',
      curatorNeverRan: "N'eo ket bet redet",
      pause: 'Ehan',
      resume: 'Adkregiñ',
      runNow: 'Rediñ bremañ',
      memoryData: 'Roadennoù eñvor',
      memoryDataDesc: 'Restroù eñvor enbarzhiet e pep sesioun',
      builtinMemory: 'enbarzhiet',
      memoryFile: 'Eñvor an ajan (MEMORY.md)',
      userFile: 'Profil an implijer (USER.md)',
      empty: 'goullo',
      resetMemory: 'Adstaliañ an eñvor',
      resetUser: 'Adstaliañ ar profil',
      resetAll: 'Adstaliañ an daou',
      resetFailed: "C'hwitet adstaliañ an eñvor",
      running: 'O redek...',
      viewLog: 'Roll an oberoù',
      curatorLastRun: when => `Lansiñ diwezhañ ${when}`,
      memoryProvider: name => `Pourchaser oberiant: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Dilemel ${target}? Ne c'haller ket dizober kement-mañ.`,
      resetDone: files => `Dilamet eo bet ${files}.`,
      actionStarted: name => `${name} loc'het — o heuliañ ar c'herzhlevr...`,
      actionFailed: name => `C'hwitet eo loc'hañ ${name}`
    },
    startInBranch: branch => `Kaozeadenn nevez e ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Estezioù oberiant ${count}`,
    days: count => `${count} deiz`,
    actualCost: cost => `gwirion ${cost}`,
    noUsage: period => `Implij ebet e-pad an ${period} deiz diwezhañ.`,
    actions: count => `${count} ober`
  },
  agents: {
    close: 'Serriñ an ajañted',
    title: 'Krouiñ gwezenn',
    subtitle: 'Obererezh bevbuek an isajañted evit an dro vremanel.',
    emptyTitle: 'Isajañted bev ebet',
    emptyDesc: 'Pa vez kefridiet labour gant un dro, e red araokadur an ajañted vugel amañ.',
    running: 'O redek',
    failed: "C'hwitet",
    done: 'Echu',
    streaming: 'O treuzkas',
    files: 'Restroù',
    ageNow: 'bremañ',
    moreFiles: count => `+${count} restr all`,
    delegation: index => `Dileuriadur ${index}`,
    workers: count => `${count} labourer`,
    workersActive: count => `${count} oberiant`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} oberiant`,
    failedCount: count => `${count} c'hwitet`,
    toolsCount: count => `${count} ostilh`,
    filesCount: count => `${count} restr`,
    updatedAgo: age => `hizivaet ${age}`,
    ageSeconds: seconds => `${seconds} eil zo`,
    ageMinutes: minutes => `${minutes} mun zo`,
    ageHours: hours => `${hours} eur zo`,
    ageDays: days => `${days} devezh zo`,
    durationSeconds: seconds => `${seconds} eil`,
    durationMinutes: (minutes, seconds) => `${minutes} mun ${seconds} eil`,
    tokens: value => `${value} tokenn`
  },
  messaging: {
    search: "Klask er c'hemennerezh...",
    loading: 'O kargañ ar savennoù kemenn...',
    loadFailed: "C'hwitet kargañ ar savennoù kemenn",
    states: {
      connected: 'Kevreet',
      connecting: 'O kevreañ',
      disabled: 'Diweredekaet',
      fatal: 'Fazi',
      gateway_stopped: 'Tremenell kemennoù harzet',
      not_configured: 'Ezhomm kefluniañ',
      pending_restart: 'Rekis adkregiñ',
      retrying: 'O klask en-dro',
      startup_failed: "Deraouadur c'hwitet"
    },
    unknown: 'Dianav',
    hintPendingRestart: "Adkrogit an tremenell eus ar varrenn statud evit lakaat ar c'hemm-mañ da dalvezout.",
    hintGatewayStopped: 'Deraouit an tremenell eus ar varrenn statud evit kevreañ.',
    credentialsSet: 'Dientradoù lakaet',
    needsSetup: 'Ezhomm kefluniañ',
    gatewayStopped: 'Tremenell kemennoù harzet',
    getCredentials: 'Kaout ho tientradoù',
    openSetupGuide: 'Digeriñ ar stur kefluniañ',
    required: 'Rekis',
    recommended: 'Alerget',
    noTokenNeeded:
      "N'he deus ket ar blatformenn-mañ ezhomm eus un token amañ. Implijit ar stur kefluniañ a-us, ha neuze gweredekait anezhañ dindan.",
    enabled: 'Gweredekaet',
    disabled: 'Diweredekaet',
    unsavedChanges: "Kemmoù n'int ket enrollet",
    saving: "Oc'h enrollañ...",
    saveChanges: "Enrollañ ar c'hemmoù",
    saved: 'Enrollet',
    replaceValue: "Erlec'hiañ an talvoudegezh vremañ",
    openDocs: 'Digeriñ an teulioù',
    restartToApply: "Kemer a ra ar c'hemm-mañ efed goude adloc'hañ an treuzveur.",
    restartToReconnect: "Kemer a ra an danevelloù nevez efed goude adloc'hañ an treuzveur.",
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token ar bot',
        help: "Krouit ur bot gant @BotFather, ha pegait an token a ro deoc'h.",
        placeholder: 'Pegit token ar bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID implijerien Telegram aotreet',
        help: "Aliet. IDoù niverel dispartiet gant virgulennoù eus @userinfobot. Hep se, forzh piv a c'hell kas ur gemennadenn brevez d'ho pot."
      },
      TELEGRAM_PROXY: {
        label: 'URL ar proksi',
        help: "N'eo rekis nemet war ar rouedadoù ma'z eo stanket Telegram."
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token ar bot',
        help: 'Krouit un arload e Porzh Diorroerien Discord, ouzhpennit ur bot, ha pegait e token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID implijerien Discord aotreet',
        help: 'Aliet. ID implijerien Discord dispartiet gant virgulennoù.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Stil ar respont',
        help: 'Kentañ, holl, pe diweredekaet.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Aotren an holl implijerien Discord',
        help: "Diorren hepken. Pa vez gwir, forzh piv a c'hall kas ur gemennadenn brevez d'ar bot hep roll aotren."
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID ar ganol degemer',
        help: 'Kanol ma kas ar bot kemennadennoù diwar e atiz (ezvonn cron, kounadurioù).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Anv ar ganol degemer',
        help: 'Anv diskwel ar ganol degemer er marilhoù hag en ezvonn statud.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Aotren an holl implijerien iMessage',
        help: 'Pa vez gwir, tremen hep roll aotren BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Aotren an holl implijerien Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Kanol degemer'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Aotren an holl implijerien QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Kanol degemer QQ',
        help: 'Kanol pe stroll dre ziouer evit kas cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Anv ar ganol degemer QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token bot Slack',
        help: "Implijit token ar bot eus OAuth & Permissions goude staliañ hoc'h arload Slack.",
        placeholder: 'Pegit token bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token arload Slack',
        help: 'Implijit ar token live-app a zo ret evit ar Mod Socket.',
        placeholder: 'Pegit token an app Slack'
      },
      SIGNAL_ACCOUNT: {
        help: 'An niverenn enrollet gant ho pont signal-cli.',
        label: 'Niverenn bellgomz'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Implijerien Signal aotreet',
        help: 'Erbedet. Identifikatourien Signal dispartiet gant virgulennoù.'
      },
      WHATSAPP_ENABLED: {
        label: 'Enaouiñ pont WhatsApp',
        help: "Arventennet ent emgefreek gant an treter dindan. Lezit evel-se nemet ma ouzoc'h e vez ezhomm."
      },
      WHATSAPP_MODE: {
        label: 'Mod pont'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Implijerien WhatsApp aotreet',
        help: 'Erbedet. Niverennoù pellgomz pe IDoù WhatsApp dispartiet gant virgulennoù.'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID implijerien Slack aotreet',
        help: 'Aliet. ID implijerien Slack dispartiet gant virgulennoù.'
      },
      MATTERMOST_URL: {
        label: 'URL ar servijer',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token ar bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID implijerien aotreet',
        help: 'Aliet. ID implijerien Mattermost dispartiet gant virgulennoù.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL an homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token moned'
      },
      MATRIX_USER_ID: {
        label: 'ID implijer ar bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID implijerien Matrix aotreet',
        help: 'Aliet. ID implijerien dispartiet gant virgulennoù e furmad @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL ar pont Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL ur pont REST signal-cli o redek.'
      }
    },
    advanced: count => `Araokaet (${count})`,
    clearField: key => `Skarzhañ ${key}`,
    enableAria: name => `Gweredekaat ${name}`,
    disableAria: name => `Diweredekaat ${name}`,
    platformEnabled: name => `${name} gweredekaet`,
    platformDisabled: name => `${name} diweredekaet`,
    setupSaved: name => `Kefluniadur ${name} enrollet`,
    keyCleared: key => `${key} skarzhet`,
    setupUpdated: name => `Hizivaet eo bet kefluniadur ${name}.`,
    failedUpdate: name => `C'hwitet eo hizivaat ${name}`,
    failedSave: name => `C'hwitet eo enrollañ ${name}`,
    failedClear: key => `C'hwitet eo skarzhañ ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Klask webhooks...',
    loading: 'O kargañ webhooks...',
    loadFailed: "C'hwitet eo kargañ ar webhooks",
    hint: "Kemmoù an emelloù a adkarger ent tomm p'eo loc'het ar resever. An emelloù diweredekaet a nac'h an darvoudoù o tont.",
    empty: "N'eus emell webhook ebet c'hoazh.",
    disabledTitle: 'Resever webhook diweredekaet',
    disabledBody:
      "Ur savenn porzh emren eo ar webhooks. Gweredekait anezho amañ evit degemer darvoudoù HTTP o tont; n'eus ezhomm eus kanolioù chat nemet pa gas un emell d'ar Telegram, Discord, Slack, pe d'ur c'hanol all.",
    enable: 'Enaouiñ webhooks',
    enabling: 'O weredekaat...',
    enableRow: 'Enaouiñ',
    disableRow: 'Diweredekaet',
    delete: 'Dilemel',
    deleting: 'O tiverkañ...',
    deleted: 'Webhook diverket',
    deleteTitle: 'Diverkañ ar webhook',
    deleteDescPrefix: 'Diverket e vo da viken',
    deleteDescSuffix: ". Ne c'hall ket bezañ dizoberet.",
    newSubscription: 'Koumanant nevez',
    restarting: "Gateway o adloc'hañ...",
    restartNeeded:
      "Gweredekaet eo ar webhooks, met ret eo adloc'hañ ar gateway c'hoazh a-raok ma c'hello ar resever dont enlinenn.",
    restartGateway: "Adloc'hañ ar gateway",
    restartingGateway: "O adloc'hañ...",
    enabledRestarting: "Webhooks gweredekaet; gateway o adloc'hañ...",
    all: '(holl)',
    deliverOnly: 'kas hepken',
    createdTitle: 'Koumanant krouet',
    createdSecretHint: 'Eilit ar sekred bremañ — ne vez diskouezet nemet ur wech.',
    webhookUrl: 'URL ar webhook',
    secretOnce: 'Sekred (diskouezet ur wech)',
    done: 'Graet',
    fieldName: 'Anv',
    fieldNamePlaceholder: 'da sk. github-push',
    fieldDescription: 'Deskrivadur',
    fieldDescriptionPlaceholder: 'Petra a ra ar webhook-mañ (diret)',
    fieldEvents: 'Darvoudoù',
    fieldEventsPlaceholder: 'dispartiet gant virgulennoù, goullo evit an holl',
    fieldSkills: 'Barregezhioù',
    fieldSkillsPlaceholder: 'anvioù barregezhioù dispartiet gant virgulennoù (diret)',
    fieldDeliver: 'Kas da',
    fieldDeliverOnly: "Kas ar c'harg hepken",
    fieldPrompt: 'Broud',
    fieldPromptPlaceholder: 'Rekedoù evit an ajan pa vez lañset ar webhook-mañ (diret)',
    nameRequired: 'Anv ret',
    create: 'Krouiñ',
    creating: 'O krouiñ...',
    created: 'Krouet',
    copy: 'Kopiañ',
    deliverOptions: {
      log: 'Marilh',
      email: 'Postel',
      github_comment: 'Evezhiadenn GitHub',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    subscriptions: (count: number) => `Koumanantoù (${count})`,
    enabled: (name: string) => `Gweredekaet: "${name}"`,
    disabled: (name: string) => `Diweredekaet: "${name}"`,
    deleteFailed: (name: string) => `C'hwitet eo dilemel "${name}"`,
    toggleFailed: (name: string) => `C'hwitet eo hizivaat "${name}"`,
    restartFailed: (detail: string) => `C'hwitet eo adloc'hañ an dreuzell${detail}`,
    createFailed: (detail: string) => `C'hwitet war ar c'hrouiñ: ${detail}`
  },
  profiles: {
    renameMenu: 'Adenvel…',
    editSoul: 'Aozañ SOUL.md…',
    copySetup: 'Eilañ an arventennadur',
    copying: 'O eilañ...',
    modelLabel: 'Patrom',
    skillsLabel: 'Barregezhioù',
    notSet: "N'eo ket termenet",
    soulDesc: 'Ar broud reizhiad hag an urzhioù persona enframmet er profil-mañ.',
    soulOptional: 'diret',
    soulPlaceholderCloned: 'eilet',
    soulPlaceholderEmpty: 'goullo',
    unsavedChanges: "Kemmoù n'int ket enrollet",
    loadingSoul: 'O kargañ SOUL.md...',
    emptySoul: 'SOUL.md goullo — krogit da skrivañ ar persona...',
    saving: 'O enrollañ...',
    saveSoul: 'Enrollañ SOUL.md',
    deleteTitle: 'Dilemel ar profil?',
    deleteDescPrefix: 'Dilemel a raio',
    deleteDescMid: 'ha lemel e',
    deleteDescSuffix: "renkell. Ne c'hall ket bezañ dizoberet.",
    deleting: 'O lemel...',
    createDesc: "Ar profilhoù zo endroioù OpenAmer dizalc'h: kefluniadur, barregezhioù ha SOUL.md distag.",
    nameLabel: 'Anv',
    cloneFrom: 'Klonañ diouzh',
    cloneFromNone: 'Hini ebet (goullo)',
    cloneFromDesc: 'Kopiañ a ra kefluniadur, barregezhioù ha SOUL.md eus ar profil orin dibabet.',
    cloneFromDefault: 'Klonañ diouzh ar profil dre ziouer',
    cloneFromDefaultDesc: 'Kopiañ kefluniadur, barregezhioù ha SOUL.md eus ho profil dre ziouer.',
    nameRequired: 'Rekis eo an anv.',
    creating: 'O krouiñ...',
    createAction: 'Krouiñ ur profil',
    renameTitle: 'Adenvel ur profil',
    renameDescPrefix: 'An adenvel a hiziva teuliad ar profil hag ar skriptoù gronnañ e',
    renameDescSuffix: '.',
    newNameLabel: 'Anv nevez',
    renaming: 'O adenvel...',
    created: 'Profil krouet',
    renamed: 'Profil adanvet',
    deleted: 'Profil lemet',
    setupCopied: 'Urzhiad arventennañ kopiet',
    soulSaved: 'SOUL.md enrollet',
    failedLoad: "C'hwitet da gargañ ar profiloù",
    failedDelete: "C'hwitet da zilemel ar profil",
    failedCopy: "C'hwitet da eilañ ar gourc'hemenn staliañ",
    failedLoadSoul: "C'hwitet da gargañ SOUL.md",
    failedSaveSoul: "C'hwitet da enrollañ SOUL.md",
    failedCreate: "C'hwitet da grouiñ ar profil",
    failedRename: "C'hwitet da adanvañ ar profil",
    close: 'Serriñ ar profiloù',
    nameHint: 'Lizherennoù bihan, sifroù, barrennigoù hag islinennoù. Ret eo kregiñ gant ul lizherenn pe ur sifr.',
    title: 'Profiloù',
    search: 'Klask profiloù...',
    loading: 'O kargañ profiloù...',
    newProfile: 'Profil nevez',
    allProfiles: 'An holl brofiloù',
    showAllProfiles: 'Diskouez an holl brofiloù',
    manageProfiles: 'Merañ profiloù…',
    color: 'Liv…',
    autoColor: 'Emgefre',
    noProfiles: "Profil ebet c'hoazh.",
    selectPrompt: 'Dibabit ur profil evit gwelet e vunudoù.',
    refresh: 'Adfreskaat ar profiloù',
    refreshing: 'O adfreskaat ar profiloù',
    default: 'dre ziouer',
    defaultBadge: 'Dre ziouer',
    rename: 'Adenvel',
    env: 'endro',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Tremen da ${name}`,
    actionsFor: name => `Oberoù evit ${name}`,
    colorFor: name => `Liv evit ${name}`,
    setColor: color => `Lakaat al liv ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Kemenn ar reizhiad / personelezh evit ar profil-mañ.
Lezit goullo evit mirout dre ziouer ${mode}.`,
    invalidName: hint => `Anv didalvoudek. ${hint}`
  },
  cron: {
    close: 'Serriñ cron',
    title: 'Labourioù raktreset',
    search: 'Klask labourioù cron...',
    loading: 'O kargañ labourioù cron...',
    states: {
      enabled: 'gweredekaet',
      scheduled: 'raktreset',
      running: 'o redek',
      paused: 'ehanet',
      disabled: 'diweredekaet',
      error: 'fazi',
      completed: 'echuet'
    },
    deliveryLabels: {
      local: 'Ar burev-mañ',
      email: 'Postel',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    days: {
      '0': 'Sul',
      '1': 'Lun',
      '2': 'Meurzh',
      '3': "Merc'her",
      '4': 'Yaou',
      '5': 'Gwener',
      '6': 'Sadorn',
      '7': 'Sul'
    },
    topOfHour: 'E penn kentañ pep eur',
    newCron: 'Cron nevez',
    emptyDescNew:
      "Programmiñ ur goulenn da redek war un droerell cron. OpenAmer a redio anezhañ hag a gaso an disoc'hoù d'an lec'h a zibabez.",
    emptyDescSearch: "Esaeit ur reked enklask ledanoc'h.",
    emptyTitleNew: "N'eus labour programmet ebet c'hoazh",
    emptyTitleSearch: "Disoc'h ebet",
    last: 'Diwezhañ:',
    next: 'Da-heul:',
    noRuns: "Redadenn ebet c'hoazh",
    manage: 'Merañ',
    showRuns: 'Diskouez redadennoù',
    hideRuns: 'Kuzhat redadennoù',
    runHistory: 'Istor ar redadennoù',
    actionsTitle: 'Oberoù al labour cron',
    resume: 'Adkregiñ cron',
    pause: 'Ehanañ cron',
    resumeTitle: 'Adkregiñ',
    pauseTitle: 'Ehanañ',
    triggerNow: 'Lañsañ bremañ',
    edit: 'Aozañ cron',
    deleteTitle: 'Dilemel cron job?',
    deleteDescPrefix: 'Dilemel a raio',
    deleteDescSuffix: 'da vat. Paouez a raio da lañsañ diouzhtu.',
    deleting: 'O tilemel...',
    resumed: 'Cron adkroget',
    paused: 'Cron ehanet',
    triggered: 'Cron lañset',
    deleted: 'Cron dilamet',
    created: 'Cron krouet',
    updated: 'Cron hizivaet',
    failedLoad: "C'hwitet da gargañ cron jobs",
    failedUpdate: "C'hwitet da hizivaat cron job",
    failedTrigger: "C'hwitet da lañsañ cron job",
    failedDelete: "C'hwitet da zilemel cron job",
    failedSave: "C'hwitet da saveteiñ an trevell cron",
    editTitle: 'Kemmañ an trevell cron',
    createTitle: 'Trevell cron nevez',
    editDesc: "Hizivaat an deiziadur, ar goulenn, pe ar pal kas. Ar c'hemmoù a dalvez d'an eil lañs.",
    createDesc:
      'Steuñviñ ur goulenn da redek ent emgefre. Implijit ereadur cron pe ur frazenn naturel evel "bep 15 munut".',
    nameLabel: 'Anv',
    namePlaceholder: 'Kelaouenn vintin',
    promptLabel: 'Goulenn',
    promptPlaceholder: 'Diverrañ va neudennoù Slack nann-lennet ha kas din dre bost ar 5 gwellañ...',
    frequencyLabel: 'Aliesder',
    deliverLabel: 'Kas da',
    deliverNeedsHomeChannel: 'Lakait ur ganol degemer da gentañ',
    modelLabel: 'Patrom',
    modelDefault: 'Dre ziouer (patrom hollek)',
    customScheduleLabel: 'Deiziadur personelaet',
    customPlaceholder: '0 9 * * * pe devezhioù-labour da 9e',
    customHint: 'Ereadur cron, pe frazennoù evel "bep eur" pe "devezhioù-labour da 9e".',
    optional: 'Dre zibab',
    promptRequired: 'Rekis eo ar goulenn.',
    promptScheduleRequired: 'Rekis eo ar goulenn hag an deiziadur.',
    scheduleRequired: 'Rekis eo ur programm.',
    scriptOnlyEditHint: 'Kefridi skript hepken (goulenn IA ebet). ID kefridi:',
    saveChanges: "Enrollañ ar c'hemmoù",
    createAction: 'Krouiñ cron',
    tabs: {
      jobs: 'Kefridioù',
      blueprints: 'Patromoù'
    },
    blueprints: {
      tab: 'Patromoù',
      startFrom: 'Kregiñ eus',
      custom: 'Personelaet',
      subtitle: 'Automatadurioù prest',
      dialogDesc: 'Leugn ar munudoù ha programmiñ anezhañ.',
      scheduleIt: 'Programmiñ anezhañ',
      scheduling: 'O programmiñ...',
      scheduled: 'Patrom programmet',
      loading: 'O kargañ patromoù...',
      failedLoad: "C'hwitet kargañ ar patromoù",
      emptyTitle: 'Patromoù ebet hegerz',
      emptyDesc: "N'eus patrom automatadur ebet war an backend-mañ."
    },
    scheduleLabels: {
      daily: 'Pemdeziek',
      weekdays: 'Deizioù labour',
      weekly: 'Sizhuniek',
      monthly: 'Mizek',
      hourly: 'Euriek',
      'every-15-minutes': 'Bep 15 munut',
      custom: 'Personelaet'
    },
    scheduleHints: {
      daily: 'Bemdez da 9:00 mintin',
      weekdays: 'Eus al Lun da Wener da 9:00 mintin',
      weekly: 'Bep al Lun da 9:00 mintin',
      monthly: 'Kentañ deiz pep miz da 9:00 mintin',
      hourly: 'E penn pep eur',
      'every-15-minutes': 'Bep 15 munut',
      custom: 'Sintaks Cron pe yezh naturel'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `deiz ${value}`,
    everyDayAt: time => `Bemdez da ${time}`,
    weekdaysAt: time => `E deizioù ar sizhun da ${time}`,
    everyDayOfWeekAt: (day, time) => `Bep ${day} da ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Bep miz d'an deiz ${dayOfMonth} da ${time}`,
    everyHourAt: minute => `Bep eur da :${minute}`,
    actionsFor: title => `Oberoù evit ${title}`,
    runOk: 'Mat',
    runFailed: "C'hwitet"
  },
  artifacts: {
    search: 'Klask artefaktoù...',
    refresh: 'Freskaat an artefaktoù',
    refreshing: 'O freskaat an artefaktoù',
    indexing: 'O menegeriñ artefaktoù ar sesiounoù nevez',
    tabAll: 'An holl',
    tabImages: 'Skeudennoù',
    tabFiles: 'Restroù',
    tabLinks: 'Liammoù',
    noArtifactsTitle: 'Artefakt ebet kavet',
    noArtifactsDesc: 'Ar skeudennoù ha restroù produet a zeuio amañ pa vezont produet gant ar sesiounoù.',
    failedLoad: "C'hwitet eo kargañ an artefaktoù",
    openFailed: "C'hwitet an digeriñ",
    itemsImage: 'skeudennoù',
    itemsLink: 'liammoù',
    itemsFile: 'restroù',
    itemsGeneric: 'elfennoù',
    zero: '0',
    colTitleLink: 'Titl al liamm',
    colTitleFile: 'Anv',
    colTitleDefault: 'Titl / anv',
    colLocationLink: 'URL',
    colLocationFile: 'Hent',
    colLocationDefault: "Lec'hiadur",
    colSession: 'Sesion',
    kindImage: 'skeudenn',
    kindFile: 'restr',
    kindLink: 'liamm',
    chat: 'Flap',
    copyUrl: 'Eilañ URL',
    copyPath: 'Eilañ an hent',
    rangeOf: (start, end, total) => `${start}-${end} eus ${total}`,
    goToPage: (itemLabel, page) => `Mont d'ar bajenn ${itemLabel} ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Sesion nevez',
      skills: 'Barregezhioù',
      messaging: 'Kemennerezh',
      artifacts: 'Artifaktoù'
    },
    searchAria: 'Klask sesionoù',
    searchPlaceholder: 'Klask sesionoù…',
    clearSearch: "Diverkañ ar c'hlask",
    results: "Disoc'hoù",
    pinned: 'Spilhennet',
    sessions: 'Sesionoù',
    cronJobs: 'Trevelloù Cron',
    groupAriaGrouped: 'Diskouez sesionoù evel ur roll hepken',
    groupAriaUngrouped: 'Strollañ ar sesiomoù dre egor labour',
    showProjects: 'Diskouez ar raktresoù',
    showSessions: 'Diskouez ar sesiomoù',
    groupTitleGrouped: 'Dizstrollañ ar sesiomoù',
    groupTitleUngrouped: 'Strollañ dre egor labour',
    allPinned: 'Spilhennet eo pep tra amañ. Dizispilhennañ ur flap evit e ziskouez en diwezhañ.',
    shiftClickHint: 'Shift-klik war ur flap evit e spilhennañ',
    noWorkspace: 'Egor labour ebet',
    noProject: 'Raktres ebet',
    projectEmpty: "Sesiom ebet c'hoazh",
    noSessions: "Sesiom ebet c'hoazh",
    projects: {
      sectionLabel: 'Raktresoù',
      newButton: 'Raktres nevez',
      createTitle: 'Raktres nevez',
      createDesc: 'Anvit un egor labour ha ouzhpennit unan pe meur a deuliad.',
      renameTitle: 'Adenvel ar raktres',
      addFolderTitle: 'Ouzhpennañ un teuliad',
      namePlaceholder: 'da sk. Skunkworks',
      foldersLabel: 'Teuliadoù',
      ideaLabel: 'Menoz',
      ideaPlaceholder: 'Diwar-benn petra eo ar raktres-mañ? (enrollet e IDEA.md)',
      ideaGenerate: 'Krouiñ ur soñj',
      ideaGenerating: 'O krouiñ…',
      ideaShuffle: 'Mesklañ ar patromoù',
      noFolders: "Teuliad ebet ouzhpennet c'hoazh.",
      addFolder: 'Ouzhpennañ un teuliad',
      primaryBadge: 'pennañ',
      removeFolder: 'Lemel',
      create: 'Krouiñ',
      menu: 'Obererezhioù ar raktres',
      menuRename: 'Adenvel',
      menuAppearance: 'Neuz',
      noColor: 'Liv ebet',
      menuAddFolder: 'Ouzhpennañ un teuliad',
      menuSetActive: 'Lakaat da oberiant',
      menuDelete: 'Dilemel',
      reveal: 'Diskouez en teuliad',
      copyPath: 'Eilañ an hent',
      removeFromSidebar: 'Kuzhat eus ar varrenn-gostez',
      createFailed: "N'haller ket krouiñ ar raktres",
      staleBackend:
        "Hizivaat backend OpenAmer evit krouiñ raktresoù — ho backend a zo koshoc'h eget an arload burev-mañ (Arventennoù → Hizivaat → Backend).",
      deleteConfirm:
        "Dilemel a ra ar raktres enrollet eus OpenAmer. Ar restroù, ar c'havlec'hioù git hag ar gwezennoù labour a chom hep bezañ kemmet.",
      startWork: 'Gwezenn labour nevez',
      newWorktreeTitle: 'Gwezenn labour nevez',
      newWorktreeDesc: 'Anv ar skourr evit ar wezenn labour-mañ.',
      branchPlaceholder: 'da sk. my-feature',
      baseBranchPlaceholder: 'Klask skourroù…',
      baseBranchNone: 'Skourr ebet kavet',
      startWorkFailed: "N'haller ket krouiñ ar wezenn labour",
      convertBranch: 'Amdreiñ ur skourr…',
      convertBranchTitle: 'Amdreiñ ur skourr',
      convertBranchDesc: 'Digeriñ skourroù dilennet, pe krouiñ ur wezenn labour evit ur skourr dieub.',
      convertBranchPlaceholder: 'Klask skourroù…',
      convertBranchInstead: 'Amdreiñ ur skourr a zo dija',
      branchOpenExisting: 'digeriñ',
      branchSwitchHome: "mont d'an degemer",
      branchCreateWorktree: 'gwezenn labour nevez',
      branchesLoading: 'O kargañ skourroù…',
      noBranches: 'Skourr ebet kavet',
      removeWorktree: 'Dilemel ar wezenn labour',
      removeWorktreeFailed: "N'haller ket dilemel ar wezenn-labour (kemmoù n'int ket bet enrollet ?)",
      removeWorktreeConfirm:
        "Dilemel anezhi eus git (a zilemel kavlec'h ar wezenn-labour; chom a ra ar skourr), pe kuzhat ar banell eus ar barrenn-gostez hepken ha lezel ar wezenn-labour war ar gantenn.",
      removeWorktreeDirty:
        "Kemmoù n'int ket bet enrollet zo er wezenn-labour-mañ. Dilemel dre nerzh (a daol ar c'hemmoù-se war-gil), pe kuzhat ar banell hepken ha derc'hel anezhi war ar gantenn.",
      forceRemove: 'Dilemel dre nerzh',
      back: 'An holl raktresoù',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Digeriñ ${label}`,
      reorder: label => `Adurzhiañ ${label}`,
      toggle: label => `Diskouez/kuzhat estezioù ${label}`
    },
    loading: 'O kargañ…',
    loadMore: "Kargañ muioc'h",
    row: {
      pin: 'Spilhennañ',
      unpin: 'Dispilhennañ',
      copyId: 'Eilañ ID',
      export: 'Ezporzhiañ',
      branchFrom: 'Skourr',
      rename: 'Adenvel',
      archive: 'Diellañ',
      newWindow: 'Prenestr nevez',
      hideTabBar: 'Kuzhat ar varrenn ivinelloù',
      openInNewTab: 'Digeriñ en un ivinell nevez',
      openInSplit: 'Digeriñ er rann',
      copyIdFailed: "N'haller ket eilañ ID ar sesiom",
      sessionActions: 'Obererezhioù ar sesiom',
      sessionRunning: 'Sesion o redek',
      needsInput: 'Ezhomm eus ho enankad',
      waitingForAnswer: "O c'hortoz ho respont",
      finishedUnread: 'Echu — nann-lennet',
      backgroundRunning: 'Trevell a-dreñv o redek',
      renamed: 'Adanvet',
      renameFailed: "Adanvadur c'hwitet",
      renameTitle: 'Adanvañ ar sesion',
      renameDesc: "Roit un titl eñvorus d'ar c'homzadenn-mañ. Lezit goullo evit skarzhañ.",
      untitledPlaceholder: 'Sesion hep titl',
      ageNow: 'bremañ',
      ageHour: 'e',
      actionsFor: title => `Oberoù evit ${title}`,
      handoffOrigin: platform => `Treuzkaset eus ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      untitledChat: id => `Kaozeadenn ${id}`,
      ageDay: 'deiz',
      ageMin: 'munut'
    },
    dateDivider: {
      today: 'Hiziv abret',
      yesterday: "Dec'h",
      thisWeek: 'Abret er sizhun-mañ',
      lastWeek: 'Ar sizhun diwezhañ',
      thisMonth: 'Abret er miz-mañ'
    },
    noMatch: query => `N'eus estez ebet a glot gant “${query}”.`,
    newSessionIn: label => `Estez nevez e ${label}`,
    showMoreIn: (count, label) => `Diskouez ${count} ouzhpenn e ${label}`,
    loadCount: step => `Kargañ ${step} ouzhpenn`
  },
  composer: {
    placeholderStarting: "O loc'hañ OpenAmer...",
    placeholderReconnecting: 'O adkennaskañ da OpenAmer…',
    placeholderFollowUp: 'Kas ur mesaj heuliañ',
    startVoice: 'Kregiñ gant ur gaoz dre vouezh',
    queueMessage: 'Lakaat ar mesaj er roll-gortoz',
    steer: 'Reoliañ ar redadenn vremañ',
    stop: 'Paouez',
    send: 'Kas',
    speaking: 'O komz',
    transcribing: 'O treuzskrivañ',
    thinking: 'O soñjal',
    muted: 'Mut',
    listening: 'O selaou',
    muteMic: 'Mut ar mikrofon',
    unmuteMic: 'Dizmut ar mikrofon',
    stopListening: 'Paouez da selaou ha kas',
    stopShort: 'Paouez',
    endConversation: 'Echuiñ ar gaoz dre vouezh',
    endShort: 'Echuiñ',
    stopDictation: 'Paouez an dikteadenn',
    transcribingDictation: 'O treuzskrivañ an dikteadenn',
    voiceDictation: 'Dikteadenn dre vouezh',
    speakReplies: 'Lenn ar respontoù a vouezh uhel',
    stopSpeakingReplies: 'Paouez da lenn ar respontoù a vouezh uhel',
    lookupLoading: 'O klask…',
    lookupNoMatches: 'Netra a glot.',
    lookupTry: 'Esañ',
    lookupOr: 'pe',
    commonCommands: 'Urzhioù boutin',
    hotkeys: 'Touchennoù berr',
    helpFooter: 'a zigor ar panel klok · backspace a serr',
    commandDescs: {
      '/help': 'roll klok an urzhioù + touchennoù berr',
      '/clear': 'Kregiñ gant ur sesiom nevez',
      '/resume': 'Adkregiñ gant ur sesiom kent',
      '/details': 'Reoliñ live munudoù an treuzskrivadenn',
      '/copy': 'Eilañ an diuzad pe ar gemenadenn ziwezhañ eus an asistant',
      '/quit': 'Kuitaat openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'Daveiñ da restroù, teuliadoù, urls, git',
      'composer.slash': 'Paletted urzhioù slash',
      'composer.help': 'Ar skoazell prim-mañ (delete evit serriñ)',
      'composer.sendNewline': 'kas · Shift+Enter evit ul linenn nevez',
      'composer.sendQueued': 'kas an tro renket da-heul',
      'keybinds.openPanel': 'an holl berradennoù klavier',
      'composer.cancel': 'serriñ ar prenestrig · nullañ an ergerzh',
      'composer.history': "kelc'htreiñ ar prenestrig / an istor"
    },
    attachUrlTitle: 'Stagañ un URL',
    attachUrlDesc: 'OpenAmer a dapio ar bajenn hag he lakaio evel kontekst evit an tro-mañ.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Lakaat an URL klok, da sk.',
    attach: 'Stagañ',
    attachmentOnly: 'Tro stagadenn hepken',
    emptyTurn: 'Tro goullo',
    editingInComposer: 'O kemmañ er skridaozer',
    editingQueuedInComposer: 'O kemmañ un tro renket er skridaozer',
    queueEdit: 'Kemmañ',
    queueSendNext: 'Da-heul',
    queueSend: 'Kas',
    queueDelete: 'Dilemel',
    queueResume: 'Adkregiñ',
    queueResumeTip: 'Paouezet gant ar bouton Paouez — adkregiñ da gas an trooù renket',
    snippetsTitle: 'Tammoù broud',
    snippetsDesc: "Dibabit ur broud deraouiñ da lakaat er c'henaozer.",
    dropFiles: 'Lakait restroù da stagañ',
    dropSession: "Lakait evit liammañ ar c'hat-mañ",
    snippets: {
      codeReview: {
        label: 'Adweladenn kod',
        description: "Auditit ar c'hemm a-vremañ evit adkudennoù, kasoù-ribl kollet, ha testoù a vank.",
        text: 'Adwelit an dra-mañ evit beugoù, adkudennoù, ha testoù a vank.'
      },
      implementationPlan: {
        label: 'Steuñv seveniñ',
        description: "Tresit un hentenn a-raok stekiñ ouzh ar c'hod evit ma chomo ar c'hemm kreizet.",
        text: "Grit ur steuñv seveniñ berr a-raok kemmañ ar c'hod."
      },
      explainThis: {
        label: 'Displegit an dra-mañ',
        description: "Displegit penaos e labour ar c'hod diuzet ha liammit d'ar restroù pennañ.",
        text: 'Displegit penaos e labour an dra-mañ ha diskouezit din ar restroù pennañ.'
      }
    },
    message: 'Kemennad',
    queueStuckTitle: "Gemennadenn er renk n'eo ket bet kaset",
    queueStuckBody: "Un dro er renk a c'hwite kas meur a wech. Emañ c'hoazh er renk — klaskit he c'has en-dro.",
    previewUnavailable: 'Rakweladur dihegerz',
    dictating: 'O tiktañ',
    preparingAudio: 'O prientiñ ar son',
    speakingResponse: 'O komz ar respont',
    readingAloud: 'O lenn a vouezh uhel',
    themeSuggestions: 'Kinnigoù dodennoù ar burev',
    noMatchingThemes: "N'eus dodenn ebet a glot.",
    themeTryPre: 'Klaskit',
    themeTryPost: '.',
    attachLabel: 'Stagañ',
    files: 'Restroù…',
    folder: 'Renkell…',
    images: 'Skeudennoù…',
    pasteImage: 'Pegañ ar skeudenn',
    promptSnippets: 'Tammoù broudoù…',
    tipPre: 'Kuzul: skrivit',
    tipPost: 'da daveiñ ouzh restroù enlinenn.',
    url: 'URL…',
    wakingProfile: profile => `O tihuniñ ${profile}…`,
    newSessionPlaceholders: [
      'Petra emaomp o sevel?',
      'Roit un trevell da OpenAmer',
      'Petra zo war ho spered?',
      "Deskrivit ar pezh hoc'h eus ezhomm",
      'Peseurt trevell a grogimp gantañ?',
      "Goulennit ar pezh a fell deoc'h",
      'Comece com um objetivo'
    ],
    followUpPlaceholders: [
      'Envie um acompanhamento',
      'Adicione mais contexto',
      'Refine a solicitação',
      'O que vem a seguir?',
      'Continue',
      'Vá mais longe',
      'Ajuste ou continue'
    ],
    queued: count => `${count} En gortoz`,
    queuedPaused: count => `${count} En gortoz — ehanet`,
    attachments: count => `${count} pezh stag${count === 1 ? '' : 's'}`,
    previewLabel: label => `Alberz ${label}`,
    couldNotPreview: label => `Não foi possível visualizar ${label}`,
    removeAttachment: label => `Remover ${label}`,
    promptLab: {
      title: 'Labourva ar promptoù',
      description: "Klaskit, furchit dre sujed, pe savit ho promptoù hoc'h-unan.",
      searchPlaceholder: 'Kavout promptoù',
      saved: 'Promptoù saveteet',
      savedEmpty: "Prompt saveteet ebet c'hoazh",
      topicsTitle: 'Sujedoù',
      showLess: "Diskouez nebeutoc'h",
      showMore: "Diskouez muioc'h",
      filterAll: 'Holl',
      filterCore: 'OpenAmer',
      filterOwn: 'Ma re',
      empty: 'Prompt ebet ne glot',
      emptyHint: "Dibabit ur sujed all pe skarzit ar c'hlask.",
      newPrompt: 'Prompt nevez',
      newPromptTitle: 'Titl',
      newPromptBody: "Testenn ar prompt gant [lec'hioù-goulloù]",
      savePrompt: 'Saveteiñ ar prompt',
      cancelPrompt: 'Nullañ',
      bookmark: 'Sinediñ ar prompt',
      unsavePrompt: 'Dilemel ar sined',
      removePrompt: 'Dilemel ar prompt',
      suggestedByCore: 'Kinniget gant OpenAmer',
      createdByYou: "Krouet ganeoc'h",
      insertHint: 'war ur prompt e lakaer anezhañ er skridaozer',
      topics: {
        analyze: 'Dielfennañ',
        ask: 'Goulenn',
        assist: 'Skoazell',
        followUp: "Kenderc'h",
        code: 'Kod',
        create: 'Krouiñ',
        edit: 'Kemmañ',
        learn: 'Desket',
        optimize: 'Optimizat',
        personalize: 'Personnalizat',
        prepare: 'Dibennat',
        troubleshoot: 'Drepañ ar gud'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Compare an analyse spered gant skoazellat gant an analyse manual evit [purpose]: perak, taouezioù kamm, ha piv method eo ar gwinner evit pep kez.',
          title: 'Compare an analyse spered gant an analyse manual'
        },
        'compare-options': {
          body: 'Roll anavezoù hag ezavezoù [Option A] ha [Option B] evit [project] ouzhpenn ar memm kriterioù, ha reommdez unan gant an abeg.',
          title: 'Balanse an dibouroù A ha B'
        },
        'compare-history': {
          body: "Compare penaos [projects or approaches] en doa en [time range] ha tennou al leskony eo c'hoazh aplik.",
          title: 'Compare an disamzer kent'
        },
        'summarize-differences': {
          body: "Summarize an diforc'hioù penn-dou [tool 1] ha [tool 2] evit [use case] en ur taolenn: barregezh, koust, striv, risk.",
          title: "Summarize diforc'hioù an ardivi"
        },
        'root-cause': {
          body: 'Analyze [symptom] ha digouez an abeg diañ ouzhpenn an efekt kent. Evit pep hipotez, anvann ar gwiver a vankañ anezhi.',
          title: 'Digouez an abeg ouzhpenn ar symptom'
        },
        'measure-claim': {
          body: 'Va bremañ eo [claim]. Termit ar vuziañ rañj a prennek anezhi peurlañ, gourveit anezhi ha danevellit an niver.',
          title: 'Treuzit ur bremañ en ur vuziañ'
        },
        'clarify-scope': {
          body: 'Araok ma implementit [task], askit pemp kevenn a chom da gemm an arlod.',
          title: "Sklaerit a-raok d'ober"
        },
        'challenge-assumptions': {
          body: "Roll eus an holl amañezioù en ema an arventennañ a ra an arventennañ a ra d'ar [area]. Merkit anezhoù bet verifiet hag anezhoù kozh.",
          title: 'Diskouez an amañezioù kuzh'
        },
        'whats-missing': {
          body: 'Petra a vank amañ evit_calls [goal] bet graet? Anvit an toull en prennañ, an arventennoù, an teoù hag an drein dre zifreñ dre vras.',
          title: "Petra a vank c'hoazh"
        },
        'decision-record': {
          body: "Skrivit ur enrolladur kozh a dec'hazh evit [decision]: ar gontest, an dibarrioù considered, an dibab, an konsevoù, hag ar pe a vefe en eilenn.",
          title: "Skrivit un enrolladur dec'hazh"
        },
        'second-opinion': {
          body: "Unvit evel ur gwritour Douetusus eus [plan or code]. E pelec'h e c'hallit c'hoazh mont en daou, hag eus pelec'h eo ar gwarch kentañ?",
          title: 'Kaout ur vel eil'
        },
        'plan-my-day': {
          body: "Urzhiañ an labourioù digor eus ar projekt dre gwerz an tredan, ha dibabit an tri trawalc'h a rankec'h ober hiziv, gant ar reasun evit pep unan.",
          title: 'Planit ma deiz'
        },
        'summarize-thread': {
          body: "Summarit ar gaozeadenn-ma: dec'hazhoù graet, kwestioù digor, hag ar pe a vo da-heul. Chomit dindan 150 ger.",
          title: 'Summarit ar filadenn-ma'
        },
        'draft-reply': {
          body: "Kavit ur repons evit [message] em moj: kozh, rañv, hep kempenn. Anvit an trawalc'h unan a c'hoazh eus daou eo da goulout.",
          title: 'Kavit ur repons'
        },
        checklist: {
          body: "Tremuit [goal] en ur roll klont urzhiañ gant ur pas verifiet dre bep trawalc'h, evit ne c'hall ket bezañ merket graet hep prenn.",
          title: 'Tremuit anezhi en ur roll klont'
        },
        'meeting-notes': {
          body: "Tremuit an notennoù-ma en trawalc'hioù ober gant an oberiant hag ar pas da-heul, goude neuzeu roll an pe a n'eo ket c'hoazh desamet.",
          title: 'Notennoù en oberiant'
        },
        'resume-work': {
          body: "Lennit stad arret ar projekt-ma ha kementit din kalz eus pelec'h hor stopas, petra a zo verifiet, hag ar pas da-heul unan.",
          title: "Adlakaat e pelec'h hor stopas"
        },
        'find-open-todos': {
          body: "Searchit ar projekt-ma evit TODO, FIXME hag hentelloù kodoù en dem, goude urzhiañ anezhoù dre ar risk bras ma vezon lec'het.",
          title: 'Kavit an eoù kuzh'
        },
        'recap-session': {
          body: "Tremuit ar sezenn diwezhat war [topic]: petra a ch'eoñ bet cheñchet an disk, petra a voa nebeut lakaat, hag petra a c'hoazh eo da prenn.",
          title: 'Tremuit ar sezenn diwezhat'
        },
        'catch-up-changes': {
          body: "Diskouit din petra a ch'eoñ bet cheñchet er [date or commit] abaoe, ha tregouez an cheñchimoù oberiant diouzh an adkempennioù hag an urzhiañ.",
          title: "Kavout ar c'hemmoù"
        },
        'restore-context': {
          body: "Adkrouiñ ma kontest evit [task] diouzh ar repo ha an notennoù: petra a zo, penaos a testet, ha penaos e c'hall bezañ brudet.",
          title: 'Adkrouiñ ma kontest'
        },
        'code-review': {
          body: "Adwelet ar c'hemmoù evit ar regrizion, ar c'heñvelioù lezet ha testoù lezet. Diskouez ar c'heñvelioù gant an nebeud, ar restr ha al linenn.",
          title: "Adwelet ar c'heñvelioù"
        },
        'implementation-plan': {
          body: "Skrivit ur pleg implijadur berr a-raok tapout ar c'heñvelioù: restroù, urzh ar c'hemmoù, riskoù, ha penaos bezañ gwiriet pep fazenn.",
          title: 'Pleg implijadur'
        },
        'explain-this': {
          body: "Diskouez penaos e ober ha lakaat ac'hanomp d'ar restroù pennañ: an dibarzh, ar c'hweletad roadennoù, ha ar rann n'eo ket sklaer.",
          title: "Diskouez ar c'heñvel-mañ"
        },
        'write-tests': {
          body: "Skrivit ar testoù a zo bet lezet gant ar c'hemmoù, en ur lakaat unan a c'hwint a-raok ar c'heñvel. Lakaat anezho da zont ha diskouez an disoc'h.",
          title: 'Skrivit ar testoù lezet'
        },
        'find-bug': {
          body: "Kavout petra a c'hall [symptom] bezañ. Ouzhpennañ ur c'hypoteseur un nebeud, aotren pe lezet e gant ur meziad, ha hepken e vo kemeret ar c'heñvel.",
          title: 'Kavout ar bug'
        },
        'tighten-diff': {
          body: "Dizout ar c'hemmoù da difar ar diff leun a c'hall reizhañ ar c'heñvel. Listit petra e vo lezet diouzh ha petra.",
          title: 'Mirout ar diff reizh'
        },
        'scaffold-feature': {
          body: "Krouiñ [feature] diouzh an hini d'ar fin: model roadennoù, dibarzh, testoù ha teuliadoù. Anavit pep restr a zo krouet.",
          title: 'Krouiñ ur ziskouez'
        },
        'write-readme': {
          body: 'Skrivit ur README evit ar strollad-mañ: petra a zo, penaos e vez o klask, penaos e vez gwiriet, ha limitoù a zo klevet.',
          title: 'Skrivit ar README'
        },
        'api-endpoint': {
          body: 'Ouzhpennañ ur finell evit [resource]: route, gwirion, kasioù a-zhomm, ha test evit pep kas. Heuliañ ar patromoù a zo anezho.',
          title: 'Ouzhpennañ ur finell'
        },
        'ui-component': {
          body: 'Krouiñ [component] gant ar primitivoù a zo anezho: stadoù evit kargañ, goullo, fazi, ha klok, ouzhpenn an dornad.',
          title: 'Krouiñ ur ziskouez UI'
        },
        'sample-data': {
          body: "Krouiñ roadennoù skouer realistek evit [entity]: 20 llinenn a ziskouez ar c'heñvelioù a rank bezañ bet krouet gant ar UI.",
          title: 'Krouiñ roadennoù skouer'
        },
        'rename-across': {
          body: "Adenvel [old name] da [new name] e pep lec'h, testoù, teulioù, kefl. Diskouez ar listenn a-raok.",
          title: "Adenvel e-barzh ar c'heñvel kod"
        },
        'extract-function': {
          body: "Tremen [block] e-barzh fennad anvet gant test. Gwiriañ ar c'heñvel hag izel sikour war an anv.",
          title: 'Tremen fennad'
        },
        'migrate-api': {
          body: "Migelezh [call site] d'ar [new API]. Listañ pep difar c'heñvel ha tapout test evit pep hini.",
          title: "Migelezh d'ar [new API]"
        },
        'update-deps': {
          body: "Hizivaat [dependency] d'ar stumm neves a c'hellfe, laouen ar gwirioù, ha diskouez petra a zo bet tennet gant ar diff a zo gwellit.",
          title: 'Hizivaat an daskouezioù'
        },
        'format-pass': {
          body: "Laouen ar formatour war [path] e-barzh ur c'hemm disheñvel. Diskouez ar diff a zo hepken formatour.",
          title: 'Pass hepken formatour'
        },
        'tour-codebase': {
          body: "Diskouez maez readañ eus ar c'heñvel kod: pennadoù c'hennañ a zo an hini a zegas an hini, e urzh reizh, gant ur frazenn evit pep hini.",
          title: "Maez readañ ar c'heñvel kod"
        },
        'teach-concept': {
          body: "Stafadit [concept] en ur stumm a zo o c'houzout diwar [related thing], gant un skouer hag un trap.",
          title: 'Stafadit an kavenn'
        },
        'trace-dataflow': {
          body: 'Tremen [value] eus an hent e-barzh ar reizhiad betek enrollet ha lakaet. Anavezet pep hop gant restr ha fennad.',
          title: "Tremen ar c'heñvel roadennoù"
        },
        'quiz-me': {
          body: 'Koulennit ma e-unan war [topic] gant penbeveñ a goulenn a zo klevet, ha diskouez an hini ma vefe bet leusket.',
          title: 'Koulennit ma'
        },
        'reading-list': {
          body: 'Diskouez ur roll readañ berr war [topic]: an tarzhioù pennañ, evit pep hini an respont hag an nebeut a zo.',
          title: 'Krouiñ ur roll readañ'
        },
        'profile-hotpath': {
          body: "Profil [path or function] ha anvout ar c'hostoù uhelañ a c'hellfe gant niveroù. Cheñch netra ebet betek ma vo adkavet ar c'heñvel.",
          title: "Profil ar c'heñvel tro"
        },
        'reduce-tokens': {
          body: "Tremen ar kost token [prompt or request] d'ar c'hadenn hep leusket an dres a c'hellfe cheñch an respont. Diskouez an hini a-raok ha goude.",
          title: 'Diminiezañ ar kost token'
        },
        'cache-plan': {
          body: "Krouiñ ar cache evit [call]: alc'hwez, invalidadur, risk staleness ha test a ziskouez ne c'hell ket bezañ lennet stalen.",
          title: 'Ajoutout un cache'
        },
        'query-tuning': {
          body: 'Rendre [query] plouezh ha show ar plan arake hag efis. Ma ne change ket ar plan, kompozout ha stop.',
          title: 'Ajusta ar query'
        },
        'bundle-size': {
          body: 'Esplika pentao [bundle] e zo vraset gant [size] ha dileit evit ne change ket ar comportement. Prouez ar differens a size.',
          title: 'Kouezhat ar bundle'
        },
        'set-tone': {
          body: 'Kaoz bremañ, petañ e [tone, e.g. blunt and short]. Gardez ar kod ha ar commits e saozneg.',
          title: 'Seta ar ton'
        },
        'set-format': {
          body: "Deuet gant ar resultad kuit, ha c'hwi tri linnoù support. Na eus ket preambul, na summary e fin.",
          title: 'Seta ar format an answer'
        },
        'define-boundaries': {
          body: "Kouezhat ar riles these project: bezañ [do this], n'ouez ket [do that]. Aplikaout evit ne rakiz ket.",
          title: 'Define do ha do not'
        },
        'remember-context': {
          body: 'Stokaout honañ e context durable: [fact]. Deuzet gant e sessions future evit ne rakiz ket.',
          title: 'Kouezhat ar context'
        },
        'explain-my-style': {
          body: 'Lennou mo last messages ha deskriva mo working style e pemp point, ha lennout panbed e vezañ change evit fit.',
          title: 'Lennou mo style'
        },
        'release-checklist': {
          body: 'Skriva ar release checklist evit [version]: panbed e zo verified, panbed e ship, panbed e zo announced, ha ar rollback trigger.',
          title: 'Roll-gwiriañ an embannadur'
        },
        'migration-plan': {
          body: 'Skriva ar migration plan evit [change]: order a steps, panbed e run twice safely, ha panbed e verifyar poch stage.',
          title: 'Steuñv treuzlojañ'
        },
        'test-plan': {
          body: 'Skriva ar test plan evit [feature]: ar cases a matter, un test poch, ha panbed e skrivaout kuit.',
          title: 'Steuñv amprouiñ'
        },
        'risk-register': {
          body: 'Listet ar risks a [plan] gant likelihood, impact ha ar cheapest early signal poch.',
          title: 'Renabl ar riskloù'
        },
        'rollback-plan': {
          body: 'Skriva ar rollback plan evit [change]: steps back exact, panbed a data must be preserved, ha panbed e prouez ar rollback e feat.',
          title: 'Steuñv adlakaat'
        },
        'debug-repro': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Kreuñit ur reproduk시ounn'
        },
        'read-stacktrace': {
          body: "Lennit ar stack trace-mañ, namedit ar c'hama kuit a zo honne, ha digiteit penaolet e oa ar kod war an noktañ.",
          title: 'Lennit ar stack trace'
        },
        'flaky-test': {
          body: 'Skarzit pentireg pe ar pezh a ra [test] flaky: timing, state partaget pe an environnemnt? Reportit an traezhou, ha kemmañ an achistr.',
          title: 'Tameit ur test flaky'
        },
        'env-diff': {
          body: 'Komparezit an environnemnt penaos [thing] functioning gant hini penaos e fall: versions, paths, env vars, permissions.',
          title: 'Komparezit environnemnts'
        },
        'recover-state': {
          body: 'Ar state-mañ eñezet eo: [symptom]. Determinit pe zo eus ket ket ket, back-up it, ha repairit gant un step verifiable war unwe.',
          title: 'Recoverit ur state eñezet'
        }
      }
    }
  },
  statusStack: {
    agents: 'Ajantoù',
    running: 'O redek',
    stop: 'Paouez',
    dismiss: 'Dilezel',
    coding: {
      title: 'Gwezenn labour',
      noBranch: 'Skourr ebet',
      detached: 'Distaget',
      clean: 'Naetaat',
      review: 'Adwelout',
      close: 'Serriñ',
      openChanges: "Digeriñ ar c'hemmoù",
      openFile: 'Digeriñ ur restr',
      stage: 'Lakaat',
      unstage: 'Dilakaat',
      stageAll: 'Lakaat pep tra',
      viewAsTree: 'Gwelet evel gwezenn',
      viewAsList: 'Gwelet evel roll',
      revert: 'Distreiñ',
      revertAll: 'Distreiñ pep tra',
      revertConfirm:
        "Dilezel ar c'hemmoù er restr-mañ ha lakaat anezhi en-dro e stad enrollet? Ne c'haller ket dizober.",
      revertAllConfirm: "Dilezel an holl gemmoù ha lakaat ar restroù en-dro e stad enrollet? Ne c'haller ket dizober.",
      staged: 'Lakaet',
      noChanges: 'Kemmoù ebet',
      notRepo: "N'eo ket ur c'havlec'h Git",
      noDiff: 'Dif ebet da ziskouez',
      scopeUncommitted: 'Nann-enrollet',
      scopeBranch: 'Skourr',
      scopeLastTurn: 'Tro diwezhañ',
      commit: 'Enankañ',
      commitAndPush: 'Enankañ ha bountañ',
      generateCommitMessage: 'Krouiñ kemennadenn enankañ',
      stopGenerating: 'Paouez da grouiñ',
      createPr: 'Krouiñ PR',
      openPr: 'Digeriñ PR',
      ghMissing: 'Staliañ GitHub CLI (gh) ha kevreañ evit digeriñ PRoù',
      agentShip: 'Goulenn ouzh OpenAmer digeriñ PR',
      agentShipPrompt:
        "Adwelet ar c'hemmoù a-vremañ, o enankañ gant ur gemennadenn enankañ sklaer hervez ar c'honvenadurioù, bountañ ar skourr, ha digeriñ ur goulenn-pull.",
      newBranch: 'Skourr nevez',
      worktrees: 'Gwezennoù labour',
      commitPlaceholder: 'Peskallezh (⌘↵ evit skrivañ)',
      changed: count => `${count} kemmet`,
      ahead: count => `${count} en a-raok`,
      behind: count => `${count} war-lerc'h`,
      branchOffFrom: base => `Nova branch de ${base}`,
      switchTo: branch => `Mudar para ${branch}`,
      switchFailed: branch => `Não foi possível mudar para ${branch}`
    },
    background: count => `${count} Drekleur`,
    subagents: count => `${count} Isoberour${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Tarefas ${done}/${total}`,
    exit: code => `sair ${code}`
  },
  updates: {
    stages: {
      idle: 'O prientiñ…',
      prepare: 'O prientiñ…',
      fetch: 'O pellgargañ…',
      pull: 'Tost eo…',
      pydeps: 'O echuiñ…',
      update: 'O hizivaat OpenAmer…',
      rebuild: 'O adsevel an arload burev…',
      restart: 'O adlañsañ OpenAmer…',
      done: 'Hizivadenn echu',
      manual: 'Hizivadenn adalek ho termenell',
      guiSkew: 'Hizivaat an arload burev',
      error: 'Hizivadenn paouezet'
    },
    checking: 'O klask hizivadennoù…',
    checkFailedTitle: "N'haller ket gwiriañ an hizivadennoù",
    tryAgain: 'Adklask',
    notAvailableTitle: "Hizivadenn n'eo ket hegerz",
    unsupportedMessage: "An handelv-mañ eus OpenAmer ne c'hall ket en em hizivaat eus diabarzh an arload.",
    connectionRetry: 'Gwiriit ho kennask hag adklaskit.',
    latestBody: "Emaoc'h o implijout an handelv diwezhañ.",
    latestBodyBackend: 'An diadreñv a zo o implijout an handelv diwezhañ.',
    allSetTitle: "Prest oc'h",
    availableTitle: 'Hizivadenn nevez hegerz',
    availableBody: 'Un handelv nevez eus OpenAmer a zo prest da staliañ.',
    availableTitleBackend: 'Hizivadenn an diadreñv hegerz',
    availableBodyBackend: "Un handelv nevesoc'h eus an diadreñv OpenAmer kennasket a zo prest da staliañ.",
    availableBodyNoChangelog: "Un handelv nevesoc'h a zo prest. N'eus notennoù embann ebet evit an doare staliañ-mañ.",
    updateNow: 'Hizivaat bremañ',
    maybeLater: "Marteze diwezhatoc'h",
    manualTitle: 'Hizivaat eus ho terminal',
    manualBody:
      "Installet hoc'h eus OpenAmer eus ar c'homandlinenn, setu e vez graet an hizivadennoù eno ivez. Pegit an dra-mañ en ho terminal:",
    manualPickedUp: 'OpenAmer a gemero ar stumm nevez en e lañsadenn a zeu.',
    guiSkewTitle: 'Hizivaat an arload burev',
    guiSkewBody:
      "Hizivaet eo bet ar backend, met n'eo ket bet cheñchet pakad an arload burev-mañ. Hizivait pe adinstalit arload burev OpenAmer (ho AppImage / .deb / .rpm) evit klotañ.",
    copy: 'Eilañ',
    copied: 'Eilet',
    done: 'Graet',
    applyingBody:
      "An hiziver OpenAmer a gemer an traoù en e brenestr dezhañ e-unan hag a adzigor OpenAmer ent emgefre pa vez echuet. Na adzigorit ket OpenAmer ganeoc'h hoc'h-unan e-pad an hizivadenn.",
    applyingBodyBackend:
      "Ar backend a-bell emañ o lakaat an hizivadenn da dalvezout hag a adloc'ho. OpenAmer a adkevreañ ent emgefre pa vez distro.",
    applyingClose: 'Ar prenestr-mañ a serro e-pad ma vo an hizivadenn o redek, ha goude e adzigoro OpenAmer e-unan.',
    errorTitle: "N'eo ket echuet an hizivadenn",
    errorBody: "N'eus ket aon — netra n'eo bet kollet. Gallit klask en-dro bremañ.",
    notNow: 'Ket bremañ',
    applyStatus: {
      preparing: 'O hizivaat ar backend…',
      pulling: 'Backend o hizivaat…',
      restarting: "Ar backend o adloc'hañ evit kargañ an hizivadenn…",
      notAvailable: "Hizivadenn n'eo ket hegerz evit ar backend-mañ.",
      failed: "C'hwitet eo hizivadenn ar backend.",
      noReturn:
        "N'eo ket deuet ar backend enlinenn en-dro. Marteze n'eo ket bet klokaet an hizivadenn — gwiriit an ostiz backend."
    },
    appErrors: {
      updateLocked:
        'Hizivadenn nullet: ur prenestr OpenAmer all pe un termenell a zo o redek openamer a vir ar staliadur-mañ digor. Serrit anezhañ ha klaskit en-dro.',
      updateFailed: "N'eo ket bet klokaet an hizivadenn. Aon ebet — netra kollet. Gallit klask en-dro bremañ."
    },
    moreChanges: count => `+ ${count} kemm${count === 1 ? '' : 's'} ouzhpenn enframmet.`
  },
  install: {
    stageStates: {
      pending: "O c'hortoz",
      running: 'O staliañ',
      succeeded: 'Graet',
      skipped: 'Lammet',
      failed: "C'hwitet"
    },
    oneTimeTitle: 'OpenAmer a rank ur staliadur ur wech',
    installCommand: 'Urzhiad staliañ',
    copyCommand: 'Eilañ an urzhiad',
    viewDocs: 'Gwelet teulioù ar staliañ',
    installTo: 'A vo staliet e',
    retryAfterRun: 'Graet em eus -- klask en-dro',
    setupChoiceTitle: 'Kefluniañ OpenAmer Desktop',
    setupChoiceDesc:
      "Kennaskañ an arload-mañ ouzh un trepas OpenAmer a zo o redek ganeoc'h, pe staliañ OpenAmer lec'hel war an urzhiataer-mañ.",
    connectExistingTitle: 'Kennaskañ ouzh OpenAmer a zo',
    connectExistingShort: 'Kennaskañ an hini a zo',
    connectExistingDesc:
      "Implijit ur backend a-bell gant un token sesion pe ur c'hennaskañ er merdeer. Ne grogo staliadur lec'hel ebet.",
    installLocalTitle: "Staliañ OpenAmer lec'hel",
    incompleteTokenTest: 'Enankit ur jedouer sesiun a-raok testiñ ar porzh-mañ.',
    testConnection: 'Testiñ an ere',
    applyRemote: 'Arloañ hag adkennaskañ',
    backToSetup: 'Distreiñ',
    failedTitle: "C'hwitet eo an instaladur",
    settingUpTitle: "Oc'h aozañ Ajañ OpenAmer",
    finishingTitle: 'O echuiñ',
    failedDesc:
      "C'hwitet en deus unan eus pazioù an instaladur. War Windows, gallout a ra c'hoarvezout ma vez un OpenAmer CLI all pe un enskantadur burev o redek. Paouezit an holl enskantadurioù OpenAmer o redek, ha klaskit en-dro. Sellit ouzh ar munudoù amañ dindan pe ouzh reked burev evit ar pennad klok.",
    activeDesc:
      "Un aozañ ur wech hepken eo. An instaladur OpenAmer a bellgarg an dalc'hoù hag a geflun hoc'h urzhiataer. An lañsadurioù da-heul a dremeno ar paz-mañ.",
    fetchingManifest: 'O tapañ manifest an instaladur...',
    error: 'Fazi',
    hideOutput: 'Kuzhat ezvonn an instaladur',
    showOutput: 'Diskouez ezvonn an instaladur',
    noOutput: "N'eus ezvonn ebet c'hoazh.",
    cancelling: 'O nullañ...',
    cancelInstall: 'Nullañ an instaladur',
    transcriptSaved: 'Treuzskrivadenn glok enrollet e',
    copiedOutput: 'Kopiet!',
    copyOutput: 'Kopiañ an ezvonn',
    reloadRetry: 'Adkargañ hag adklask',
    installLocalDesc: 'Pellgargañ OpenAmer, krouiñ e endro Python, ha seveniñ ar backend war an urzhiataer-mañ.',
    localStartUnavailable: "Ne c'hell ket an staliadur lec'hel kregiñ. Adloc'hañ OpenAmer Desktop ha klask en-dro.",
    remoteSetupTitle: 'Kennaskañ ouzh OpenAmer a zo anezhañ',
    remoteSetupDesc:
      "Ebarzh URL ar geti. OpenAmer Desktop a verzho ha ret e vo ur token pe ur c'hennaskañ dre ar merdeer.",
    remoteUrlTitle: 'URL ar geti',
    remoteUrlDesc: 'Implijit URL diazez geti OpenAmer, en ur gontañ https:// pa vez a-bell.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'O verkañ dilesadur ar geti...',
    probeError: "Ne c'heller ket tizhout ar geti OpenAmer-se.",
    identityProvider: 'ho pourvezer identelezh',
    authTitle: 'Dilesadur',
    authSignedIn: 'Kennaskañ dre ar merdeer echuet.',
    connected: 'Kennasket',
    signIn: 'Kennaskañ',
    enterUrlFirst: 'Ebarzhit URL ur geti da gentañ.',
    signInIncomplete: "Serret eo bet prenestr ar c'hennaskañ a-raok ma vo echuet an dilesadur.",
    tokenTitle: 'Token an estez',
    tokenDesc: 'Pegit token an estez eus restr .env ar geti a-bell.',
    pasteSessionToken: 'Pegañ token an estez',
    incompleteSignInTest: 'Kennaskit a-raok arnodin ar geti-mañ gwarezet gant OAuth.',
    unsupportedDesc: platform =>
      `A instalação automatizada do primeiro lançamento ainda não está disponível no ${platform}. Abra o Terminal, execute o comando abaixo e reinicie este app. Os próximos lançamentos pularão esta etapa.`,
    authNeedsOauth: provider => `Faça login com ${provider} antes de testar este gateway.`,
    signInWith: provider => `Faça login com ${provider}`,
    testSucceeded: (baseUrl, version) => `Conectado a ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} diwar ${total} pazenn echuet`,
    currentStage: stage => ` -- agora: ${stage}`,
    lines: count => `${count} linenn${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: "Lakaomp ac'hanoc'h e ratre gant OpenAmer Agent",
    headerDesc:
      "Kevreit ur pourvezer model evit kregiñ da kaozeal. Evit an darn vrasañ eus an dibarzhioù eo trawalc'h ur c'hlik.",
    preparingInstall: "Emañ OpenAmer o echuiñ ar staliañ. Peurliesañ e vez e-barzh ur munut d'ar c'hentañ taol.",
    starting: "O loc'hañ OpenAmer…",
    lookingUpProviders: 'O klask pourvezerien...',
    collapse: 'Plegnañ',
    otherProviders: 'Pourvezerien all',
    haveApiKey: "Un alc'hwez API zo ganin",
    chooseLater: "Dibab a rin ur pourvezer diwezhatoc'h",
    recommended: 'Erbedet',
    connected: 'Kevreet',
    featuredPitch: "Ur c'houmanant, 300+ model pennañ — an doare erbedet da loc'hañ OpenAmer",
    fireworksPitch: "API model war-eeun — modelioù pennañ herberc'hiet gant Fireworks",
    openRouterPitch: "Un alc'hwez, kantadoù a modelioù — un dibab diazez solut",
    apiKeyOptions: {
      fireworks: {
        short: 'API model war-eeun',
        description: "Gwir moned war-eeun d'ar modelioù herberc'hiet gant Fireworks AI."
      },
      openrouter: {
        short: "un alc'hwez, kalz modelioù",
        description:
          "Herberc'hiñ a ra kantadoù a modelioù dindan un alc'hwez hepken. Un dibab diazez mat evit ar staliadurioù nevez."
      },
      openai: {
        short: 'Modelioù a renk GPT',
        description: "Moned war-eeun d'ar modelioù OpenAI."
      },
      gemini: {
        short: 'Modeloù Gemini',
        description: 'Tizhout war-eeun modeloù Google Gemini.'
      },
      xai: {
        short: 'Modeloù Grok',
        description: 'Tizhout war-eeun modeloù Grok xAI.'
      },
      local: {
        short: "em-herberc'hiet",
        description:
          "Lakaat OpenAmer da vont d'un poent-dibenn lec'hel pe em-herberc'hiet kenkever gant OpenAI (vLLM, llama.cpp, Ollama, hag all)."
      }
    },
    backToSignIn: 'Distreiñ da gevreañ',
    getKey: "Kaout un alc'hwez",
    replaceCurrent: "Erlec'hiañ an dalvoudegezh a-vremañ",
    pasteApiKey: "Pegañ an alc'hwez API",
    localApiKeyPlaceholder: "Alc'hwez API (diret — hepken m'en deus ho poent-dibenn ezhomm unan)",
    couldNotSave: "N'eo ket bet gallet saveteiñ ar gredañs.",
    connecting: 'O kevreañ',
    update: 'Hizivaat',
    flowSubtitles: {
      pkce: "Digeriñ a ra ho merdeer da gevreañ, ha goude e kendalc'h amañ",
      device_code: 'Digeriñ a ra ur bajenn wiriañ en ho merdeer — kevreañ a ra OpenAmer emgefre',
      external: "Kevreit ur wech en ho termenell, ha goude distroit d'ar flap"
    },
    signInFailed: "C'hwitet ar c'hevreañ. Adklaskit.",
    pickDifferentProvider: 'Choazit ur pourvezer all',
    authorizeThere: 'Aotren OpenAmer eno.',
    copyAuthCode: "Kopiit ar c'hod aotreañ ha pegit anezhañ dindan.",
    pasteAuthCode: "Pegañ ar c'hod aotreañ",
    reopenAuthPage: 'Adigeriñ ar bajenn aotreañ',
    reopenSignInPage: 'Adigeriñ ar bajenn kennaskañ',
    waitingAuthorize: "O c'hortoz ac'hanoc'h da aotreañ...",
    signedIn: 'Kennasket on',
    reopenVerification: 'Adigeriñ ar bajenn wiriañ',
    copy: 'Kopiañ',
    defaultModel: 'Patrom dre ziouer',
    freeTier: 'Live digoust',
    pro: 'A-vicher',
    free: 'Digoust',
    change: 'Cheñch',
    startChatting: 'Kregiñ',
    startingSignIn: provider => `Iniciando login para ${provider}...`,
    verifyingCode: provider => `Verificando seu código com ${provider}...`,
    connectedProvider: provider => `${provider} kevreet`,
    connectedPicking: provider => `${provider} kevreet. O tibab ur patrom dre ziouer...`,
    signInWith: provider => `Faça login com ${provider}`,
    openedBrowser: provider => `Abrimos ${provider} no seu navegador.`,
    autoBrowser: provider =>
      `Abrimos ${provider} no seu navegador. Autorize o OpenAmer lá e você será conectado automaticamente — nada para copiar ou colar.`,
    externalPending: provider =>
      `${provider} a gennask dre e CLI dezhañ. Lañsit an urzh-mañ en un dermenell, distroït ha dibabit "Kennasket on":`,
    deviceCodeOpened: provider => `Abrimos ${provider} no seu navegador. Insira este código lá:`,
    price: (input, output) => `${input} enmont / ${output} ezvont dre Mtok`,
    docs: provider => `Teuliadur ${provider}`
  },
  shell: {
    modelOptions: {
      noOptions: 'Dibaboù ebet evit ar model-mañ',
      options: 'Dibaboù',
      thinking: 'Soñjal',
      fast: 'Buan',
      effort: 'Striv',
      minimal: 'Bihanañ',
      low: 'Izel',
      medium: 'Krenn',
      high: 'Uhel',
      xhigh: 'Uhel-kenañ',
      max: 'Muiañ',
      ultra: 'Dreist',
      updateFailed: "C'hwitet hizivadenn dibarzh ar model",
      fastFailed: "C'hwitet hizivadenn ar mod buan"
    },
    gatewayMenu: {
      gateway: 'Porzh',
      connected: 'Kevreet',
      connecting: 'O kevreañ',
      offline: 'Ezlinenn',
      inferenceReady: 'Inferadur prest',
      inferenceNotReady: "Inferadur n'eo ket prest",
      checkingInference: 'O wiriañ an inferadur',
      disconnected: 'Digennasket',
      openSystem: 'Digeriñ panell ar reizhiad',
      recentActivity: 'Oberiantiz nevez',
      viewAllLogs: 'Gwelet an holl renabloù →',
      messagingPlatforms: 'Platfurmioù kemennadelloù',
      connection: label => `Conexão: ${label}`
    },
    approvalMode: {
      title: 'Mod asant',
      manual: 'Dornel',
      manualDescription: "Goulenn a-raok an oberoù a c'houlenn asant",
      smart: 'Speredek',
      smartDescription: 'Priziañ an oberoù ent emgefre ha goulenn pa vez ezhomm',
      off: 'Lazhet',
      offDescription: 'Seveniñ hep goulennoù asant',
      ariaLabel: mode => `Modo de aprovação: ${mode}`
    },
    statusbar: {
      unknown: 'dianav',
      restart: "adloc'hañ",
      update: 'hizivaat',
      updateInProgress: 'Hizivadenn war ober',
      closeCommandCenter: 'Serriñ ar Greizenn Urzhioù',
      openCommandCenter: 'Digeriñ ar Greizenn Urzhioù',
      showTerminal: 'Diskouez an termenell',
      hideTerminal: 'Kuzhat an termenell',
      gateway: 'Treuzporzh',
      gatewayReady: 'Prest',
      gatewayNeedsSetup: 'Rekis kefluniañ',
      gatewayChecking: 'O wiriañ',
      gatewayConnecting: 'O kennaskañ',
      gatewayOffline: 'Ezlinenn',
      gatewayRestarting: "O adloc'hañ…",
      gatewayTitle: 'Statud treuzporzh inferañs OpenAmer',
      agents: 'Ajañted',
      closeAgents: 'Serriñ an ajañted',
      openAgents: 'Digeriñ an ajañted',
      openCron: 'Digeriñ labourioù cron',
      webhooks: 'Krogelloù web',
      openWebhooks: "Digeriñ ar c'hrogelloù web",
      starmap: 'Graf memor',
      openStarmap: 'Digeriñ ar graf memor',
      turnRunning: 'O redek',
      currentTurnElapsed: 'Amzer dremenet an droad-mañ',
      openModelPicker: 'Digeriñ dibaber ar patrom',
      modelPinned: "Spilhennet ganeoc'h; kaozeadennoù nevez a implij an dra-mañ e-lec'h dre ziouer an Arventennoù",
      contextUsage: "Implij ar c'henarroud",
      contextUsagePanel: {
        categories: {
          conversation: 'Kaozeadenn',
          memory: 'Memor',
          rules: 'Reolennoù',
          skills: 'Barregezhioù',
          subagent_definitions: 'Termenadurioù isaozon',
          system_prompt: 'Goulenn reizhiad',
          tool_definitions: 'Termenadurioù ostilhoù',
          mcp: 'MCP'
        },
        empty: "N'eus roadennoù kenarroud ebet c'hoazh",
        loading: 'O kargañ an dasparzh…',
        title: "Implij ar c'henarroud",
        percentFull: percent => `${percent}% leun`,
        tokenSummary: (used, max) => `${used} / ${max} jedon`
      },
      openContextUsage: "Digeriñ dasparzh implij ar c'henarroud",
      session: 'Sesion',
      runtimeSessionElapsed: 'Amzer tremenet er sesion',
      yoloOn:
        "YOLO war — o asantiñ emgefre ar c'homandoù dañjerus. Klikit evit e zistagañ. Shift+click a dro anezhañ en holl.",
      yoloOff: "YOLO diwar — klikit evit asantiñ emgefre ar c'homandoù dañjerus. Shift+click a dro anezhañ en holl.",
      modelNone: 'netra',
      noModel: 'patrom ebet',
      switchModel: 'Cheñch patrom',
      commitsBehind: (count, branch) => `${count} kadarnadur${count === 1 ? '' : 's'} war-lerc'h ${branch}`,
      desktopVersion: version => `OpenAmer evit ar burev, stumm ${version}`,
      backendVersion: version => `Drekleur handelv ${version}`,
      clientLabel: version => `cliente v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Remoto: ${host}`,
      connectionCloud: host => `Nuvem: ${host}`,
      connectionCloudTooltip: host => `Conectado ao OpenAmer Cloud em ${host} · clique para gerenciar`,
      connectionSshTooltip: host => `Conectado via SSH a ${host} · clique para gerenciar`,
      connectionRemoteTooltip: host => `Conectado ao backend remoto ${host} · clique para gerenciar`,
      backendLabel: version => `drekleur handelv ${version}`,
      commit: sha => `kadarnadur ${sha}`,
      branch: branch => `skourr ${branch}`,
      subagents: count => `${count} isgwezher${count === 1 ? '' : 's'}`,
      failed: count => `${count} c'hwitet`,
      running: count => `${count} o vont en-dro`,
      cron: 'Trevelloù steuñvet',
      modelTitle: (provider, model) => `Patrom · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'Kontroloù ar prenestr',
    paneControls: 'Kontroloù ar banell',
    appControls: 'Kontroloù an arload',
    modelMenu: {
      search: 'Klask patromoù',
      noModels: 'Patrom ebet kavet',
      editModels: 'Kemmañ ar patromoù…',
      refreshModels: 'Adkargañ ar patromoù',
      fast: 'Buan'
    }
  },
  rightSidebar: {
    emptyTitle: 'Goullo',
    emptyBody: 'Goullo eo an teuliad-mañ.',
    treeErrorTitle: 'Fazi gwezenn',
    treeErrorBody: 'Gwezenn ar restroù he deus kavet ur fazi en ur ziskouez an teuliad-mañ.',
    tryAgain: 'Klask en-dro',
    loadingTree: 'O kargañ gwezenn ar restroù',
    loadingFiles: 'O kargañ restroù',
    terminalHide: 'Kuzhat an dermenell',
    terminalsAria: 'Termenelloù',
    terminalNew: 'Termenell nevez',
    terminalCloseOthers: 'Serriñ ar re all',
    terminalCloseAll: 'Serriñ an holl',
    addToChat: "Ouzhpennañ d'ar flap",
    aria: 'Barrenn-gostez dehoù',
    panelsAria: 'Panelloù ar varrenn-gostez dehoù',
    files: 'Reizhiad restroù',
    noFolderSelected: 'Teuliad ebet diuzet',
    changeCwdTitle: 'Kemmañ an teuliad labour',
    remotePickerTitle: 'Diuzañ un teuliad a-bell',
    remotePickerDescription: 'Furchal an teuliadoù war ar backend kenstag.',
    remotePickerSelect: 'Diuzañ un teuliad',
    openFolder: 'Digeriñ un teuliad',
    refreshTree: 'Adnevesaat ar wezenn',
    collapseAll: 'Plegañ an holl deuliadoù',
    previewUnavailable: 'Rakwelet dihegerz',
    noProjectTitle: 'Raktres ebet',
    noProjectBody: "Digeriñ ur raktres evit furchal en e restroù ha gwelet ar c'hemmoù.",
    noProjectOpen: 'Raktres ebet digor',
    noDiffs: 'Disheñvelder ebet',
    unreadableTitle: "N'haller ket lenn",
    terminal: 'Termenell',
    folderTip: cwd => `${cwd} — klikit evit cheñch teuliad`,
    couldNotPreview: path => `Não foi possível visualizar ${path}`,
    unreadableBody: error => `Não foi possível ler esta pasta (${error}).`
  },
  preview: {
    tab: 'Rakwel',
    closeOthers: 'Serriñ ar re all',
    closeToRight: 'Serriñ ar re a-zehoù',
    closeAll: 'Serriñ an holl',
    closePane: 'Serriñ panel ar rakwel',
    loading: 'O kargañ ar rakwel',
    unavailable: 'Rakwel dihegerz',
    opening: 'O tigeriñ...',
    hide: 'Kuzhat',
    openPreview: 'Digeriñ ar rakwel',
    openInBrowser: 'Digeriñ er merdeer',
    sourceLineTitle: "Klikit evit diuzañ · shift-click evit astenn · sachit d'ar skridaozer",
    source: 'MAMMENN',
    renderedPreview: 'RAKWEL',
    diff: "DIFORC'H",
    unknownSize: 'ment dianav',
    binaryTitle: 'Ur restr binarel e seblant bezañ',
    largeTitle: 'Bras eo ar restr-mañ',
    previewAnyway: 'Rakwel memestra',
    truncated: 'O tiskouez ar 512 KB kentañ.',
    noInlineTitle: 'Rakwel enlinenn ebet',
    edit: 'Kemmañ',
    editing: 'O kemmañ',
    unsavedChanges: 'Kemmoù dienrollet',
    diskChangedTitle: 'Kemmet eo ar restr war ar gantenn',
    diskChangedBody:
      "Kemmet eo ar restr-mañ abaoe ma'z eo bet digoret ganeoc'h. Remplazit anezhi gant ho stumm, pe dilezit ho kemmoù hag adkargit?",
    overwrite: 'Dreistskrivañ',
    discardReload: 'Dilezel & adkargañ',
    console: {
      deselect: 'Dizibab an enmont',
      select: 'Dibab an enmont',
      copyFailed: "N'haller ket eilañ ezvroad ar gonsol",
      copyEntry: 'Eilañ an enmont-mañ',
      sendEntry: "Kas an enmont-mañ d'ar chat",
      resize: 'Adventañ ar gonsol rakwel',
      title: 'Konsol ar rakwel',
      sendToChat: "Kas d'ar chat",
      copySelected: "Eilañ an dibabet d'ar golver",
      copyAll: "Eilañ pep tra d'ar golver",
      copy: 'Eilañ',
      clear: 'Skarzhañ',
      empty: "N'eus kemennadenn gonsol ebet c'hoazh.",
      promptHeader: 'Konsol ar rakwel:',
      sentTitle: "Kaset d'ar chat",
      messages: count => `${count} kemennadenn eus ar gonsolenn`,
      selected: count => `${count} diuzet`,
      sentMessage: count => `${count} enmont${count === 1 ? 'y' : 'ies'} eus ar c'herzhlevr ouzhpennet d'ar skridaozer`
    },
    web: {
      appFailedToBoot: "Arload rakwel n'en deus ket gallet loc'hañ",
      serverNotFound: 'Servijer ebet kavet',
      failedToLoad: "C'hwitet kargañ ar rakwel",
      tryAgain: 'Adklask',
      restarting: 'Emañ OpenAmer o adlañsañ...',
      askRestart: 'Goulenn ouzh OpenAmer adlañsañ ar servijer',
      restartingTitle: 'O adlañsañ servijer ar rakwelet',
      restartingMessage: 'Emañ OpenAmer o labourat en diadreñv. Sell ouzh konsol ar rakwelet evit gwelet an araokadur.',
      restartFailed: "C'hwitet adlañsañ ar servijer",
      hideConsole: 'Kuzhat konsol ar rakwelet',
      showConsole: 'Diskouez konsol ar rakwelet',
      hideDevTools: 'Kuzhat DevTools ar rakwelet',
      openDevTools: 'Digeriñ DevTools ar rakwelet',
      unknownError: 'Fazi dianav',
      restartedTitle: 'Adlañset eo servijer ar rakwelet',
      reloadingNow: 'O adkargañ ar rakwelet bremañ.',
      restartFailedTitle: "C'hwitet adlañsañ ar rakwelet",
      restartFailedMessage: "N'eo ket bet gouest OpenAmer da adlañsañ ar servijer.",
      stillWorking:
        "Emañ OpenAmer o labourat c'hoazh, met n'eo ket erruet disoc'h ebet eus an adlañsañ. Marteze emañ urzhiad ar servijer o redek er rakplan.",
      workspaceReloading: 'Kemmet eo an espas labour, o adkargañ ar rakwelet',
      moduleMimeDescription:
        "Servijet eo ar skriptoù modul gant ur seurt MIME fall. Peurliesañ e talvez kement-se e servij ur servijer restroù statel ur meziant Vite/React e-lec'h servijer diorren ar raktres.",
      unreachableDescription: "Ne c'heller ket tizhout pajenn ar rakwelet.",
      fallbackTitle: 'Rakwelet',
      lookingRestart: taskId => `OpenAmer está procurando um servidor de visualização para reiniciar (${taskId})`,
      startRestartFailed: message => `Não foi possível iniciar a reinicialização do servidor: ${message}`,
      finishedRestarting: message =>
        `OpenAmer terminou de reiniciar o servidor de visualização${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Falha na reinicialização do servidor: ${message}`,
      fileChanged: url => `Arquivo alterado, recarregando visualização: ${url}`,
      filesChanged: (count, url) => `Kemmoù er restr ${count}, oc'h adkargañ ar rakwel: ${url}`,
      watchFailed: message => `Não foi possível monitorar o arquivo de visualização: ${message}`,
      loadFailedConsole: (code, message) => `Falha no carregamento${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Abrir ${url}`
    },
    linkHint: 'Klikioñ ⌘/Ctrl evit ar pezenn alberin',
    closeTab: label => `Fechar ${label}`,
    binaryBody: label => `A visualização de ${label} pode exibir texto ilegível.`,
    largeBody: (label, size) => `${label} zo ${size}. Ne ziskouezo OpenAmer nemet ar 512 KB kentañ.`,
    noInlineBody: mimeType => `Gallout a reer c'hoazh stagañ ${mimeType || 'This file type'} evel kendestenn.`,
    saveFailed: message => `Não foi possível salvar: ${message}`
  },
  zones: {
    showHeader: 'Diskouez an talbenn',
    hideHeader: 'Kuzhat an talbenn',
    minimize: 'Bihanaat',
    restore: 'Adlakaat',
    closeRunningTitle: 'Serriñ an ivinell o labourat?',
    closeRunningBody:
      "Emañ ar c'haozeadenn-mañ o labourat c'hoazh (pe o c'hortoz ho enmont). Serriñ an ivinell a guzh anezhi — miret a ra ar sesion e araokadur hag e c'haller e adigeriñ eus ar varrenn-gostez.",
    closeRunningConfirm: 'Serriñ an ivinell',
    closeOthers: 'Serriñ ar re all',
    closeToRight: 'Serriñ ar re da zehou',
    closeAll: 'Serriñ an holl',
    newSessionTab: 'Ivinell sesion nevez',
    dirUp: "Krec'h",
    dirDown: 'Traoñ',
    dirLeft: 'Kleiz',
    dirRight: 'Dehoù',
    pluginDisabledBody: 'Adgweredekaat anezhañ en Arventennoù → Luginoù evit lakaat ar banell da zont en-dro.',
    editTitle: 'Frammoù',
    editHint:
      'Dibabit ur framm, pe sachit ar banelloù etre an takadoù. Klikit gant an tu dehoù war un takad evit rannañ.',
    reset: 'Adderaouekaat',
    templates: 'Patromoù',
    custom: 'Personelaet',
    newGridLayout: 'Framm griell nevez',
    saveCurrentAs: 'Enroll an aozadur bremañ evel patrom',
    nameLayoutPlaceholder: 'Envel ar framm-mañ…',
    zoneEditorTitle: 'Aozer takadoù',
    editorHintPre: 'klikañ da rannañ ·',
    editorHintPost:
      'a dro an linenn · sachañ dre an takadoù evit unaniñ · sachañ an harzoù boutin evit admentañ ar vent',
    templateColumns: 'Bannoù',
    templateRows: 'Renkoù',
    templateGrid: 'Griell',
    templatePriority: 'Priorelezh',
    saveApply: 'Enroll & lakaat da dalvezout',
    notExpressible: "an aozadur-mañ en em gevelc'ha (rodig) — n'hall ket bezañ eztaolet evel rannoù enklet c'hoazh",
    split: dir => `Dividir ${dir}`,
    move: dir => `Mover ${dir}`,
    pluginDisabled: pluginId => `Plugin "${pluginId}" desativado`,
    missingPane: paneId => `painel ausente: ${paneId}`,
    deletePreset: name => `Excluir ${name}`,
    zoneTag: index => `takad ${index}`,
    mergeZones: count => `Mesclar zonas ${count}`,
    customZoneName: count => `Zona ${count} personalizada`,
    layoutNamePlaceholder: fallback => `Anv an aozadur (${fallback})`,
    zoneCount: count => `${count} takad`
  },
  assistant: {
    thread: {
      loadingSession: 'O kargañ ar sesion',
      showEarlier: 'Diskouez kemennadennoù kent',
      loadingResponse: 'OpenAmer a zo o kargañ ur respont',
      thinking: 'O soñjal',
      copy: 'Eilañ',
      refresh: 'Adkargañ',
      moreActions: 'Oberioù all',
      branchNewChat: 'Skourr e kaozead nevez',
      dismissError: 'Dilezel ar fazi',
      readAloudFailed: "C'hwitet al lenn a vouezh uhel",
      preparingAudio: 'O prientiñ ar son...',
      stopReading: 'Paouez al lenn',
      readAloud: 'Lenn a vouezh uhel',
      editMessage: 'Aozañ ar gemennadenn',
      expandMessage: 'Dispakañ ar gemennadenn',
      scrollToBottom: 'Dibunañ betek an traoñ',
      stop: 'Paouez',
      restorePrevious: 'Adlakaat ar poent kontroll kent',
      restoreCheckpoint: 'Adlakaat ar poent kontroll',
      restoreFromHere: "Adlakaat ar poent kontroll — adlañsañ adalek ar c'houzoul-mañ",
      restoreTitle: "Adlakaat d'ar poent kontroll-mañ?",
      restoreBody:
        "Lamet e vez kement a zeu goude ar c'houzoul-mañ eus ar c'haozead, hag adlañset e vez ar c'houzoul adalek amañ.",
      restoreConfirm: 'Adlakaat & adlañsañ',
      restoreNext: "Adlakaat ar poent kontroll war-lerc'h",
      goForward: 'Mont war-raok',
      sendEdited: 'Kas ar gemennadenn aozet',
      attachingFile: 'O stagañ...',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Hiziv, ${time}`,
      yesterday: time => `Dec'h, ${time}`
    },
    approval: {
      gatewayDisconnected: "Porzh OpenAmer n'eo ket koublet",
      sendFailed: "N'eo ket bet gallet kas ar respont aotre",
      run: 'Seveniñ',
      command: 'Urzhiad',
      moreOptions: "Muioc'h a zibaboù aotre",
      allowSession: 'Aotren ar sesion-mañ',
      alwaysAllowMenu: 'Aotren atav…',
      jumpToApproval: 'Ezhomm aotre',
      reject: "Nac'hañ",
      alwaysTitle: 'Aotren atav an urzhiad-mañ ?',
      alwaysAllow: 'Aotren atav',
      alwaysDescription: pattern =>
        `Ouzhpennañ a ra kement-mañ ar patrom “${pattern}” d'ho roll aotren pad (~/.openamer/config.yaml). Ne c'houlenno ket OpenAmer aotre en-dro evit urzhioù evel-se — nag en estez-mañ nag en estezioù da zont.`
    },
    clarify: {
      notReady: "Ar goulenn sklaeraat n'eo ket prest c'hoazh",
      gatewayDisconnected: "Porzh OpenAmer n'eo ket koublet",
      sendFailed: "N'eo ket bet gallet kas ar respont sklaeraat",
      loadingQuestion: 'O kargañ ar goulenn…',
      other: 'All (skrivit ho respont)',
      placeholder: 'Skrivit ho respont…',
      skip: 'Lammat',
      skipped: 'Lammet',
      continueLabel: "Kenderc'hel",
      lateAnswerTip: "Rakskriv an respont-mañ evel ur c'hemennad heuliañ",
      lateAnswerHint:
        "N'emañ ket ar goulenn-mañ o c'hortoz ken. Dibab un dibarzh evit e rakskrivañ evel ur c'hemennad heuliañ.",
      lateAnswer: (question, choice) => `Diwar-benn "${question}" — ma respont: ${choice}`
    },
    tool: {
      code: 'Kod',
      copyCode: "Eilañ ar c'hod",
      renderingImage: 'O tresañ ar skeudenn',
      copyOutput: "Eilañ an disoc'h",
      copyCommand: "Eilañ ar gourc'hemenn",
      copyContent: 'Eilañ an danvez',
      copyUrl: 'Eilañ an URL',
      copyResults: "Eilañ an disoc'hoù",
      copyQuery: 'Eilañ ar goulenn',
      copyFile: 'Eilañ ar restr',
      copyPath: 'Eilañ an hent',
      outputAlt: "Disoc'h an ostilh",
      rawResponse: 'Respont kriz',
      copyActivity: 'Eilañ an obererezh',
      recoveredOne: "Adkavet goude 1 paz c'hwitet",
      failedOne: "1 paz c'hwitet",
      statusRunning: 'O redek',
      statusError: 'Fazi',
      statusRecovered: 'Adkavet',
      statusDone: 'Graet',
      actions: {
        read: 'Lennet',
        reading: 'O lenn',
        opened: 'Digoret',
        opening: 'O tigeriñ',
        failedToOpen: "C'hwitet da zigeriñ",
        searched: 'Klasket',
        searching: 'O klask',
        ran: 'Sevenet',
        running: 'O seveniñ',
        ranCode: 'Sevenet kod',
        runningCode: 'O skriptañ'
      },
      prefixes: {
        browser: 'Merdeer',
        web: 'Gweb'
      },
      titles: {
        browser_click: {
          done: 'Kliket war elfenn ar bajenn',
          pending: 'O klikañ war elfenn ar bajenn',
          pendingAction: 'O klikañ'
        },
        browser_fill: {
          done: 'Leuniet tachenn ar folenn',
          pending: 'O leuniañ tachenn ar folenn',
          pendingAction: 'O leuniañ'
        },
        browser_navigate: {
          done: 'Pajenn digoret',
          pending: 'O tigeriñ ar bajenn',
          pendingAction: 'O tigeriñ'
        },
        browser_snapshot: {
          done: 'Skeudenn bajenn tapet',
          pending: 'O tapout skeudenn ar bajenn',
          pendingAction: 'O tapout'
        },
        browser_take_screenshot: {
          done: 'Skeudenn-skrin tapet',
          pending: 'O tapout skeudenn-skrin',
          pendingAction: 'O tapout'
        },
        browser_type: {
          done: 'Skrivet war ar bajenn',
          pending: 'O skrivañ war ar bajenn',
          pendingAction: 'O skrivañ'
        },
        clarify: {
          done: 'Goulennet ur goulenn',
          pending: 'O sevel ur goulenn',
          pendingAction: "O c'houlenn"
        },
        cronjob: {
          done: 'Labour cron',
          pending: 'O steuñviñ labour cron',
          pendingAction: 'O steuñviñ'
        },
        edit_file: {
          done: 'Restr kemmet',
          pending: 'O kemmañ ur restr',
          pendingAction: 'O kemmañ'
        },
        execute_code: {
          done: 'Kod redet',
          pending: 'Skriptañ',
          pendingAction: 'Skriptañ'
        },
        image_generate: {
          done: 'Skeudenn savet',
          pending: 'O sevel skeudenn',
          pendingAction: 'O sevel'
        },
        list_files: {
          done: 'Restroù rollet',
          pending: 'O rollañ restroù',
          pendingAction: 'O rollañ'
        },
        patch: {
          done: 'Restr patchet',
          pending: 'O patchañ ur restr',
          pendingAction: 'O patchañ'
        },
        read_file: {
          done: 'Restr lennet',
          pending: 'O lenn ur restr',
          pendingAction: 'O lenn'
        },
        search_files: {
          done: 'Restroù klasket',
          pending: 'O klask restroù',
          pendingAction: 'O klask'
        },
        session_search_recall: {
          done: 'Klasket istor ar sesioun',
          pending: 'O klask istor ar sesioun',
          pendingAction: 'O klask'
        },
        terminal: {
          done: 'Sevenet un urzhiad',
          pending: 'O seveniñ un urzhiad',
          pendingAction: 'O seveniñ'
        },
        todo: {
          done: 'Hizivaet an traoù da ober',
          pending: 'O hizivaat an traoù da ober',
          pendingAction: 'O hizivaat'
        },
        vision_analyze: {
          done: 'Dielfennet ur skeudenn',
          pending: 'O tielfennañ ur skeudenn',
          pendingAction: 'O tielfennañ'
        },
        web_extract: {
          done: 'Lennet ur bajenn web',
          pending: 'O lenn ur bajenn web',
          pendingAction: 'O lenn'
        },
        web_search: {
          done: 'Klasket war ar web',
          pending: 'O klask war ar web',
          pendingAction: 'O klask'
        },
        write_file: {
          done: 'Kemmet ur restr',
          pending: 'O kemmañ ur restr',
          pendingAction: 'Kemmañ'
        }
      },
      recoveredMany: count => `Adkemeret goude ${count} pazenn c'hwitet`,
      failedMany: count => `${count} pazenn c'hwitet`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `O seveniñ ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `O seveniñ ${action.toLowerCase()}`
      }
    }
  },
  desktop: {
    cwdChangeFailed: "C'hwitet eo bet cheñch ar renkell labour",
    cwdStagedTitle: 'Renkell labour lakaet e gortoz',
    cwdStagedMessage: 'Adlañs backend ar burev evit lakaat cheñchamantoù cwd da dalvezout er sesiom oberiant-mañ.',
    modelSwitchFailed: "C'hwitet eo bet kemm ar patrom",
    sessionExported: 'Sesiom ezporzhiet',
    sessionExportFailed: "N'haller ket ezporzhiañ ar sesiom",
    imageSaved: 'Skeudenn enrollet',
    downloadStarted: 'Kroget eo ar pellgargañ',
    restartToUseSaveImage: 'Adlañs OpenAmer Desktop evit implijout Enroll an skeudenn.',
    restartToSaveImages: 'Adlañs OpenAmer Desktop evit enrollañ skeudennoù',
    imageDownloadFailed: "C'hwitet pellgargañ ar skeudenn",
    openImage: 'Digeriñ ar skeudenn',
    downloadImage: 'Pellgargañ ar skeudenn',
    savingImage: 'O enrollañ ar skeudenn',
    imagePreviewFailed: "C'hwitet rakwel ar skeudenn",
    imageAttach: 'Stagañ skeudenn',
    imageWriteFailed: "C'hwitet eo bet skrivañ ar skeudenn war ar gantenn.",
    imageAttachFailed: "C'hwitet stagañ ar skeudenn",
    attachImages: 'Stagañ skeudennoù',
    clipboard: 'Gouloù',
    yoloToggleFailed: "N'haller ket cheñch stad YOLO",
    unknownProfile: 'Profil dianav',
    setProfileFailed: "C'hwitet lakaat ar profil",
    sttDisabled: 'Ar goulev-da-destenn zo diweredekaet er arventennoù.',
    stopFailed: "C'hwitet an arsav",
    regenerateFailed: "C'hwitet an adc'henel",
    editFailed: "C'hwitet ar c'hemmañ",
    resumeFailed: "C'hwitet an adkregiñ",
    resumeStrandedTitle: "N'haller ket kargañ ar sesiom-mañ",
    resumeStrandedBody:
      "C'hwitet eo ar c'hennask ouzh ar sesiom-mañ hag an adklaskoù emgefre o deus dilezet. Gwiriit ez eo an trepas o labourat, ha klaskit en-dro.",
    resumeRetry: 'Adklask',
    nothingToBranch: 'Netra da skourrañ',
    branchNeedsChat: 'Krogit pe adkrogit gant ur chat a-raok skourrañ.',
    sessionBusy: 'Sesiom ocupet',
    branchStopCurrent: 'Paouezit an dro vremañ a-raok skourrañ ar chat-mañ.',
    branchNoText: "N'eus testenn ebet er gemennadenn-mañ da skourrañ.",
    branchFailed: "C'hwitet ar skourrañ",
    deleteFailed: "C'hwitet an dilemel",
    archived: 'Diellaouet',
    archiveFailed: "C'hwitet an diellaouiñ",
    noClipboardImage: "Skeudenn ebet n'eo bet kavet er golver",
    clipboardPasteFailed: "C'hwitet eo ar pegañ er golver",
    dropFiles: 'Lakaat restroù',
    handoff: {
      pickPlatform: "Dibab un lec'h",
      timedOut: "Aet eo an amzer da c'hortoz an treuzell. Ha `openamer gateway` a zo o redek?",
      success: platform => `Treuzkaset da ${platform}. Kendalc'hit amañ pa garit.`,
      systemNote: platform => `↻ Treuzkaset da ${platform} — kendalc'hit amañ pa garit.`,
      failed: error => `C'hwitet eo an treuzkas: ${error}`
    },
    audioReadFailed: "N'haller ket lenn ar son enrollet",
    sessionUnavailable: 'Sesion dihegerz',
    createSessionFailed: "N'haller ket krouiñ ur sesion nevez",
    promptFailed: "Goulenn c'hwitet",
    providerCredentialRequired: "Ouzhpennit ur c'helenadur pourvezer a-raok kas ho kentañ kemennadenn.",
    emptySlashCommand: "Gourc'hemenn slash goullo",
    desktopCommands: "Gourc'hemennoù burev",
    yoloArmed: 'YOLO armet evit ar flap-mañ',
    yoloOff: 'YOLO lazhet',
    skillCommandsAvailable: count => `${count} urzh barregezh hegerz.`,
    warningLine: message => `diwallit: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} evit an estez-mañ`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Aelad: ${current}. Implijit /profile <anv> pe an diuzer "Estez nevez" evit kregiñ ur gaozeadenn en un aelad all.`,
    noProfileNamed: (target, available) => `N'eus aelad ebet anvet "${target}". Hegerz: ${available}`,
    newChatsProfile: name => `An aelad ${name} a vo implijet gant ar c'haozeadennoù nevez.`,
    branchTitle: n => `Rakskrid: Skourr #${n}`
  },
  errors: {
    genericFailure: 'Un dra bennak a zo aet fall',
    boundaryTitle: 'Un dra bennak a zo torret en etrefas',
    boundaryDesc: "Ur fazi dic'hortoz a zo c'hoarvezet er gwel. Ho kaozeadennoù hag hoc'h arventennoù a zo diogel.",
    reloadWindow: 'Adkargañ ar prenestr',
    openLogs: 'Digeriñ ar marilhoù'
  },
  ui: {
    search: {
      clear: "Skarzhañ ar c'hlask"
    },
    pagination: {
      label: 'pajennañ',
      previous: 'A-raok',
      previousAria: "Mont d'ar bajenn a-raok",
      next: "War-lerc'h",
      nextAria: "Mont d'ar bajenn war-lerc'h"
    },
    sidebar: {
      title: 'Barrenn-gostez',
      description: 'Diskouez a ra ar varrenn-gostez hezoug.',
      toggle: 'Gwintañ ar varrenn-gostez'
    }
  },
  modelPicker: {
    title: 'Cheñch patrom',
    current: 'bremañ:',
    unknown: '(dianav)',
    search: 'Silañ ar pourvezerien hag ar patromoù...',
    noModels: 'Patrom ebet kavet.',
    addProvider: 'Ouzhpennañ ur pourvezer',
    loadFailed: "N'haller ket kargañ ar patromoù",
    noAuthenticatedProviders: "N'eus pourvezerien gwiriekaet ebet.",
    proNeedsSubscription: "Ar patromoù Pro o deus ezhomm eus ur c'houmanant OpenAmer paeet.",
    free: 'Digoust',
    freeTier: 'Live digoust',
    priceTitle: 'Priz antreadur / ezvoned dre vilion a jedoueroù',
    wasPrice: 'a oa',
    pro: 'Micherel'
  },
  modelVisibility: {
    title: 'Patromoù',
    search: 'Klask patromoù',
    noAuthenticatedProviders: "N'eus pourvezerien gwiriekaet ebet.",
    addProvider: 'Ouzhpennañ ur pourvezer…'
  },
  prompts: {
    gatewayDisconnected: "N'eo ket kennet treuzoù OpenAmer",
    sudoSendFailed: "N'haller ket kas ar ger-tremen sudo",
    secretSendFailed: "N'haller ket kas ar sekred",
    sudoTitle: 'Ger-tremen merour',
    sudoDesc:
      "Ezhomm en deus OpenAmer eus ho ker-tremen sudo evit seveniñ ur gourc'hemenn aotreoù. Kaset e vez d'ho kennader lec'hel hepken.",
    sudoPlaceholder: 'Ger-tremen sudo',
    secretTitle: 'Sekred rekis',
    secretDesc: "Ezhomm en deus OpenAmer eus ur c'helenadur evit kenderc'hel.",
    secretPlaceholder: 'Talvoudenn sekred'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Renderização de software ativa — tela remota detectada (${reason}). A aceleração de GPU foi desativada para evitar oscilações.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'An agent OpenAmer eo preta.',
          'Kouezon, petra ompun build today?',
          'Kement ma fellit.',
          'Kevnurenn evit un prompt.',
          'Preta e fellit.'
        ],
        bodies: [
          'Kouezit un dreed, glastrit un traed, pe tualit ivez ivez un repo. Gallin leiañ kod, launch outill, hag helpit ship.',
          "Diskougit an task gant ho treozh. Me a velan an outill right, me a esplikan ma plan, hag me a tualan c'hwi c'houm risky steps.",
          'Glastrit un path-faskell, un traceback, pe un idee. Me a vouran, me a suggestan next steps, hag me a gardan things reversible.',
          'Serech an repo, editit faskelloù, runit tests, openit PRs. Komizit an goal hag me a handle-an mechanical parts.',
          "Skrivit un task, un dreed, pe un snippet. Me a mizen an session, me a cite-an sources, hag me a stopan evit asken pa n'on eus ket certainty."
        ]
      },
      catgirl: {
        headlines: [
          'nya~ petra ompun hacking on?',
          '*stretches* preta evit kod, nya',
          'mrrp! session nevez openet',
          'tresenn a-us, kloued o klask',
          'nyaaa~ OpenAmer reporting'
        ],
        bodies: [
          'glastrit un faskell, paw at a bug, pe tossit un repo. Me a pounce-an on failing tests hag me a leave-an clean diffs, nyan~',
          'diskougit an task. Me a patch, test, hag purr over your PR. Careful - me a nip at unused imports!',
          'donit un goal hag me a chase-an through the codebase. reads, edits, runs - all with a twitchy tail.',
          'glastrit un traed pe un plan. Me a debug like i hunt: quietly, thoroughly, with the occasional zoomie.',
          'komizit an word hag me a leiañ ho faskelloù, runit ho tests, hag curl up in your branch with a tidy commit.'
        ]
      },
      concise: {
        headlines: ['Preta.', "O c'hant input", 'Kevret.', "O c'hortoz", 'Ho tro'],
        bodies: [
          'Diskougit an task. Me a ra.',
          'Glastrit kod, traedoù, pe un goal. Answers short, edits fast.',
          'Kouezit. Me a leiañ faskelloù, runit tests, shipit patches. No filler.',
          "Un linenn a zo a-berzh. Emaon a zerc'hel hepken pa vez reizh.",
          'Command, dreed, pe path-faskell. Me a handle-an rest.'
        ]
      },
      creative: {
        headlines: [
          "Un repo blank, un cursor o c'hant",
          'Canvas fresh, compiler warm',
          "Genc'han make something",
          'Faskell nevez, possibilities nevez',
          'Ar vuzenn a zo lakaet e-barzh'
        ],
        bodies: [
          'Petra ompun build? Glastrit un idee, un function half-broken, pe un dream. Me a sketch-an it into shape.',
          'Donit un spark - un feature, un refactor, un wild prototype - hag me a turn-an it into code you can run.',
          "Diskougit an thing that doesn't exist yet. Me a pull-an tests, files, hag APIs into a working draft.",
          'Arrivet gant an intent, not a spec. Ompun prototype fast, refine later, hag rewrite the world in the margins.',
          "Komizit petra oc'h chase. Me a remix-an examples, adapt-an snippets, hag leave-an a tidy commit behind."
        ]
      },
      helpful: {
        headlines: [
          'Preta e fellit',
          'Peur hag an help today?',
          'Kevret',
          "Komizit petra c'hwelit",
          "Hi, OpenAmer ec'ho"
        ],
        bodies: [
          "Kouezit m'Open a repo, runit tests, fixit un bug, pe draftit un PR. Me a walk-an through the steps gant c'hwi.",
          'Tualit ivez un faskell, glastrit un traed, pe diskougit petra ompun building. Me a take it from there.',
          'Try: review my diff, run the test suite, pe explain this function. Kouezit anything about your code.',
          'Gallin edit faskelloù, run commands, search the web, hag walk you through tricky bugs. Diskougit just an task.',
          'Share-it un repo path pe un dreed evit start. Me a keep-an replies clear hag link back to the files I touch.'
        ]
      },
      hype: {
        headlines: [
          'GANT GOU! PRESET EIL GOU!',
          'OPENAMER EIL GOU. LFG.',
          "Session nevez, infinite W's",
          'A-REZ KROUET E-BARZH',
          'Preta. So preta. Too preta.'
        ],
        bodies: [
          'Glastrit that bug, that repo, that wild feature idea - I AM LOCKED IN. Clean diffs. Green tests. RIGHT NOW.',
          'Drop-it your task hag watch me cook. Files read, tests run, PRs opened - we are NOT losing today, friend.',
          "Bring the gnarliest bug you've got. Me a read, patch, test, commit like my life depends on it. LET'S GO.",
          'Diskougit an task. Me a blitz through files, crush failing tests, hag leave-an a commit that SLAPS. Go go go.',
          "Tiny typo pe huge refactor - doesn't matter. Me a ship-an clean code today. Name the task hag let's WORK."
        ]
      },
      kawaii: {
        headlines: [
          'hiii! prezent da sikour! (^_^)',
          'openamer-chan zo amañ! <3',
          'kodomp asambles!! :3',
          "o c'hortoz ho c'hoant~",
          'prest ha laouen! (>.<)'
        ],
        bodies: [
          'pegit ur bug pe un hentad restr hag e reizhin anezhañ gant kalz a zouster. testioù, diffoù, PRoù - holl gant evezh ouzhpenn! *strink*',
          'lavarit din petra a savit! karet a ran adframmoù, sikourerien vihan, ha repoioù bras ha spontus ivez (>w<)',
          'lakait ur fazi, ur pal, pe ur renkell a-bezh. me a gempenno anezhañ gant kalz a garantez ha ur gemennadenn commit propr!',
          "un dlead bep tro, graet en un doare prop! me a c'hell seveniñ testioù, patchañ restroù, ha lakaat ho repo da vezañ klet en-dro <3",
          'lavarit salud pe pegit un tresad stack! dlead ebet re vihan, repo ebet re rouestlet. e tisrouestlimp anezhañ asambles!'
        ]
      },
      noir: {
        headlines: [
          "Ur repo all, un nozvezh c'hlavek all",
          "Ar c'herzher a drid. Me ivez.",
          'OpenAmer. Enklasker kod.',
          "Nedezh klevet, digor ar c'hemenn",
          "N'eus ket ur c'hementad benn"
        ],
        bodies: [
          "Kasit din petra a zo briseet. Me lenn ar restroù, klevit evit ar mouezhioù, ha leomp un dif eus ar c'helennoù war ar c'helennoù e c'hweñ",
          "Emaoc'h gant ur bug. Me zo gant an neuz ha ur terminal. Anavit ar c'hementad ha me labourer e tillet e c'hweñ",
          "Kleuzit ar stac'h, ar restroù a c'hwint, ar alibi. Me lenn etre ar linennoù ha distreiñ gant an gwir",
          "Pediñ bug a leomp ur trol. Reiñit ar repo ha ur c'helennoù - me heul, me reizh, ha me leomp ar restroù",
          "Ur typo, ur segfault, ur strukturnn a zo briseet - leomp ar c'leier. Me a roit testoù sklaer"
        ]
      },
      philosopher: {
        headlines: [
          "Emañ an kod da c'hellañ. Goulennit",
          'Ur cursor a zo o klask, ur ment digor',
          "Kregiñ gant ur c'helennoù unan",
          'Kavout ar kod, evezhiñ',
          "Ar repo n'eo ket o klask e c'hweñ"
        ],
        bodies: [
          "Petra a zo an dra problem a zo a-raok ac'hanoc'h? Deskrivañ anezhañ, hag e klasket e stad, e kous, hag e zont.",
          'Rannañ ho bug; lennet e vo, aotreet, hag e vo distreiñ ur respont - hag ur patch.',
          "Petra a fell deoc'h sevel, pe a fell deoc'h kompren? E vo aotreet a-ziou eus ar prizipalioù, kemmañ, hag e gwirait gant testoù.",
          "Deskrivañ an dibenn a fell deoc'h. E vo o klask e-dro d'ar restroù, testoù, hag an teuliadoù, hag e vo distreiñ petra e kavet war al hent.",
          "Rannañ ur hent, ur puzzel, pe ur prizipal. E vo o tizhout alioù, a laka ur c'hemenn, hag a justifiañ pep kemmañ."
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Prest da zont ar repo',
          "OpenAmer war ar c'heñver, arrr",
          "Petra eo an taks, cap'n?",
          'Ankerioù a zo a-ziou, klavier a zo pret',
          "Yo ho! O c'hortoz urzhioù"
        ],
        bodies: [
          "Anav ho krouez - ur bug, ur arc'hwel, ur testur krouez - hag e vo o klask e dindan, mignoned. Diffs evit plunder.",
          "Pouezit am eus d'ar c'heñver (ar kod) hag e vo o patch ar c'heñver, o klask ar c'heñver (testoù), hag e vo o leun a PR goullo.",
          'Peg ur fazi pe ur steuñv, ki brein. Merdeiñ a rin dre ar roud-stack ha degas a rin teñzor: testioù gwer.',
          "Lavar din pelec'h emañ ar merk X. Lenn a ran, kemmañ a ran, ha commit a ran gant displin ur skipailh reizh, arrr.",
          'Taol din ur bug, un hent repo, pe ur mennozh gouez. Preizhañ a rin an dornlevrioù ha distreiñ gant kod a labour.'
        ]
      },
      shakespeare: {
        headlines: [
          'Petra eo an trevell a zegasit, mar plij?',
          'Selaouit! OpenAmer zo prest.',
          'Peseurt keloù eus da repo?',
          'Ar leurenn zo prest, ar kurzor a lintr.',
          'Komzit, ha me a raio.'
        ],
        bodies: [
          "Lavar da vug, da restr, da dest skuizh, ha me a reizho anezhañ gant dorn ur c'helenner hag un diff onest.",
          "Anv ar c'hod a ra poan dit. Lenn a rin, adwelet a rin, hag e roin ur patch kaer-tre ha naet.",
          'Diskouez da roud-stack pe da hunvre. Treuziñ a rin restroù, redek a rin testioù, ha rentañ a rin kont er gwerzennoù eeunañ.',
          "Deskriv da bal, aotrou pe itron vat. Da vrankioù a vo troc'het, da vugoù a vo taolet eus ar rouantelezh.",
          "Ul linenn mennad a-walc'h. Lenn a ran, kemmañ a ran, kommet a ran — ha lezel a ran da istor hep tarch."
        ]
      },
      surfer: {
        headlines: [
          'Yao, mignon, petra eo ar gefridi?',
          'Ar gwagennoù zo glan, prest da godañ.',
          'War beg ar wagenn er prompt.',
          'Laouen-bras on da sikour, mignon.',
          'Sevel a ra ar mor, ar kurzor o fraoñval.'
        ],
        bodies: [
          "Lak ur restr, ur c'hudenn, un roudad stack euzhus — me a dremeno drezañ. Kemmoù naet, testoù glas, taol ebet.",
          "Peg hent da repo pe ar c'hudenn a zo o tistresañ ac'hanout. Roemp e-barzh, reparomp anezhañ, roemp er-maez. Aes.",
          'Lavar din an ton: perzh, adframmañ, repar buan. Redio a rin testoù, kas a rin ar patch, ha chom a rin sioul, breur.',
          "Ur c'hudenn vras? Ur fazi skrivañ bihan? Adskrivañ penn-da-benn? Merk hepken. Me a ra war-dro ar c'hod; te a chom sioul gant ar c'hommadoù dispar.",
          "Anv ar gefridi hag ez eomp. Lenn a ran, kemmañ a ran, testañ a ran, ha lezel a ran ur c'hommad flouroc'h eget ur patrol beure."
        ]
      },
      teacher: {
        headlines: [
          "Komañs a ra ar c'hentel.",
          'Petra a zeskimp hiziv?',
          "Prest d'ho ambroug",
          'Degasit ur goulenn din',
          'Krogomp gant an diazezoù'
        ],
        bodies: [
          "Goulennit diwar-benn ur restr, ur meizad pe ur fazi bennak. Displegañ a rin ar perak, n'eo ket hepken ar reizhadenn, hag e tiskouezin ur skouer pleustrek.",
          'Pegit kod da adwelet, ur gudenn da zizreviañ, pe ur meizad da zisplegañ. Ho ambrougin a rin pazenn ha pazenn.',
          "Rannit ar gudenn ganin. Rannañ a rin anezhi e lodennoù, displegañ pep hini, hag e c'hallot diskoulmañ an hini a heul hoc'h-unan.",
          "Lenn a raimp ar c'hod asambles, kavout a raimp an abeg diazez, ha sevel a raimp ur model speredel a c'hallot adimplijout an dro a zeu.",
          'Anvit ar sujed pe pegit an tamm kod. Gortozit displegadurioù, tresadennoù e komz-plaen, ha kinnigoù pleustriñ.'
        ]
      },
      technical: {
        headlines: [
          "Bourzh muntet. O c'hortoz enmont.",
          'Boukl an ajanter en diskuiz',
          'Prest da vezañ kaset',
          'Stdin digor',
          'Ouzhpennoù lakaet'
        ],
        bodies: [
          "Aroùit ho chomlec'h repo, test fall pe trañvulenn. Ouzhpennoù: fs, git, exec, search, patch, http.",
          "Kas ur c'henver evit lakaat o c'henver. Skoret kemmadenn a-dreuz, testoù, git, tapadurioù web.",
          "Ebarriñ an dres. Me planerez, kaller an outo, gwiriet an disoc'h. Logoù a gluasad e-barzh; diffs a vo kaset a-raok ar c'hefluniñ.",
          'Aotreet eo ar yezh naturel pe ar gontroù strukurel. Flou a-vel: lenn -> plan -> patch -> test -> adkavet.',
          "systemoù, terminal, git, merdeer, klask. Deskrivañ ar c'hemmoù; me kas diffs ha disoc'h test."
        ]
      },
      uwu: {
        headlines: [
          'uwu prez da sikour!',
          "openamer-san a-walc'het",
          '*treskioù klavier kêr*',
          "wet's reizh an draoù togedd!",
          "a zo o c'hortoz urzhad!"
        ],
        bodies: [
          'Lakaat ur fichiezh bugel pe ur goaw~ Emaon a lenn, pennañ, hag tres, aww gant petoù petoù bihan war ar diff owo.',
          'Touezit an urzh, pa nevez ebet, emaon a goulenn commitioù skañv ha refaktourioù gentwe, nyuu~.',
          "Tremen ho kemenn ewwor hewe! Emaon a klask ar cuwpwit, reolit, ha lakaat ur c'hempenn testoù a zo plijus dindan ma oa, owo.",
          "A roit ur hent wepo pe ur buggo, ha eñ a vo an oar e c'heñvel, uwu. gwr at bad code, klevet da yu~.",
          "Emaon a c'hell lakaat testoù, edit fiwes, ha digor pwease-wook PRs. just say da wowd, fwend uwu."
        ]
      }
    },
    fallback: {
      headlines: [
        'Petra a zo o klask an amzer?',
        'Petra a zo o klevet?',
        'Petra a ranka OpenAmer a zont?',
        "Penaos a ranka e c'hortoz?",
        "Petra a zo o c'hortoz?"
      ],
      bodies: [
        "Kas ur bug, brans, pleg, pe ur goulenn. Me a vo a vo klask ar repo ha ma c'hellaouek a laka da zont ar stad a-heul.",
        "Levezit ar c'helennoù, ar c'helennoù pe ar c'helennoù. Me a vo a vo lenn ar c'helennoù a-raok ma vo krouet.",
        'Kas ar labour, alennad fall, pe pleg a-ziou. Gant ma sikour e vo lakaet e ober.',
        "Levezit ar c'houlenn, ar pal, pe ur restr. Gant ma dilennadur e vo lakaet ar stad war-lerc'h.",
        'Kas ar kontest a zo. Gant ma sikour e vo lakaet e pleg pe e reizh.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mod a zo war. Petra e rankomp labouriñ war?',
        'Petra a rankout a-benn da welout ${label} OpenAmer?',
        '${label} mod a zo prest.',
        'Petra e rankout a-benn da ober gant ${label} OpenAmer?',
        'Penaos e rankomp kregiñ?'
      ],
      bodies: [
        "Kas ar labour, ar restr, pe ur c'heñver a-ziou. Gant ma c'heñver kefllet e vo lakaet ar labour war ar repo-mañ.",
        'Levezit ar kontest pe ar rann a zo eñvel. Gant ma dresañ e vo.',
        "Kas ar c'houlenn, ar restr, pe ur c'heñver. Gant ma heuliañ e vo.",
        'Lakaat ar labour amañ. Gant ma lakaat ar labour war ar repo.',
        "Ro din ar c'henarroud hag e respontin e mod ${label}."
      ]
    }
  },
  menu: {
    file: 'Restr',
    view: 'Gwel',
    agent: 'Kannad',
    help: 'Skoazell',
    newSession: 'Sesion nevez',
    settings: 'Arventennoù',
    sidebar: 'Barrenn-gostez',
    fileBrowser: 'Merdeer restroù',
    layoutEditor: 'Embanner framm',
    skills: 'Barregezhioù',
    cron: 'Trevelloù raktreset',
    profiles: 'Profiloù',
    agents: 'Ajañsed',
    artifacts: 'Artefaktoù',
    keybinds: 'Berradennoù klavier',
    about: 'Diwar-benn OpenAmer',
    search: 'Klask',
    language: 'Yezh',
    theme: 'Neuz',
    themeLight: 'Sked',
    themeDark: 'Teñval',
    themeSystem: 'Sistem'
  }
})
