import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ch — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ch = defineLocale({
  common: {
    apply: 'Aplika',
    back: 'Huli',
    save: 'Guarda',
    saving: 'Guarda…',
    cancel: 'Kansela',
    change: 'Kambia',
    choose: 'Pili',
    clear: 'Limpiu',
    close: 'Sira',
    collapse: 'Kulu',
    confirm: 'Konfirma',
    connect: 'Konekta',
    connecting: 'Konekta…',
    continue: 'Sigui',
    copied: 'Ma kopia',
    copy: 'Kopia',
    copyFailed: 'Kopia ti matagof',
    delete: 'Elimina',
    docs: 'Dokumento',
    done: 'Maolek',
    expand: 'Fåkkai',
    failed: 'Måtai',
    free: 'Libre',
    loading: 'Kargando…',
    notSet: 'Ti i-set',
    refresh: 'Refrescar',
    remove: 'Kåtta',
    replace: 'Remplasa',
    retry: 'Ritenta',
    run: 'Korre',
    send: 'Enbia',
    set: 'I-set',
    skip: 'Salta',
    update: 'Actualisa',
    on: 'Chågi',
    off: 'Apaga',
    error: "Mala'echu",
    formatJson: 'Formåt JSON',
    tryHint: term => `Prueba “${term}”`
  },
  fileMenu: {
    revealFileManager: 'Buka I Folder Na Guinane',
    revealInSidebar: 'Mustra Gi Filetree',
    copyPath: 'Kopiat I Path',
    copyRelativePath: 'Kopiat I Relative Path',
    rename: 'Kambia Nåna…',
    delete: 'Elimina',
    renameTitle: 'Kambia Nåna',
    renameLabel: 'Nuebu Nåna',
    deleteBody: 'Para u måpos gi Trash — uninangko ha restaura giya iya.',
    pathCopied: 'Path kopiat',
    revealFinder: "Fino' i Finder",
    revealExplorer: "Fino' i File Explorer",
    deleteTitle: name => `Bura ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop esta prontu',
    steps: {
      connectingGateway: 'Konektando live desktop gateway',
      loadingSettings: 'Kargando OpenAmer settings',
      loadingSessions: 'Kargando recent sessions',
      startingDesktopConnection: 'Kumomientzo desktop connection',
      startingOpenAmerDesktop: 'Kumomientzo OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmer background process mafañagu.',
      backgroundExitedDuringStartup: 'OpenAmer background process mafañagu gi startup.',
      backendStopped: 'Backend parao',
      desktopBootFailed: 'Desktop boot falla',
      gatewayConnectionLost: 'Måtai koneksion gi gateway',
      gatewaySignInRequired: 'Nesesårio sign-in gi gateway',
      ipcBridgeUnavailable: 'Ti disponible i Desktop IPC bridge.'
    },
    failure: {
      signInIncompleteTitle: 'Inakompleto i finaklog',
      signInIncompleteMessage: 'Mafañågo i bentånan finaklog antis mafañågo i autentikasion.',
      signInFailed: 'Mafallu i finaklog',
      signInToRemoteGateway: 'Fanaklog i remote gateway',
      identityProvider: 'tuyot provedot identet',
      title: 'Ti måpos OpenAmer',
      description: "Ti måpos i background gateway. Prueba recovery steps åpabou. Ti un na'guaha chats/settings.",
      remoteTitle: 'Nesesårio remote gateway sign-in',
      remoteDescription: "Måtai remote gateway session. Sign in nuebu. Ti un na'guaha chats/settings.",
      retry: 'Prueba nuebu',
      repairInstall: 'Ripara installasion',
      useLocalGateway: 'Usa local gateway',
      gatewaySettings: 'Settins gateway',
      back: 'Huli',
      openLogs: 'Åbre logs',
      repairHint: "Ripara korre installer; chule' minuttos gi fresko makina.",
      signOutAndSignIn: 'Fafanågu & sign in',
      remoteFailureHint: 'Chek gateway URL & sign-in gi Settins gateway, pat usa local gateway.',
      hideRecentLogs: "Åmko' recent logs",
      showRecentLogs: 'Mustra recent logs',
      signedInTitle: "Må'pos sign in",
      signedInMessage: 'Rikonetando gi remote gateway…',
      remoteSignInHint: signInLabel =>
        `Saina out na sesion na remote browser na ginen-save, tapia open ${signInLabel}. Usa local gateway para kamba na bundled backend.`,
      signInWithProvider: provider => `Saina in yan ${provider}`
    },
    desktopBootFailedWithMessage: message => `Falla boot na desktop: ${message}`
  },
  notifications: {
    region: 'Notifikasion',
    hide: 'Aguf',
    show: 'Mustra',
    clearAll: 'Limpiya todo',
    dismiss: 'Rechasa notifikasion',
    details: 'Detalle',
    copyDetail: 'Kopia detalle',
    copyDetailFailed: 'Ti siña kopia detalle notifikasion',
    backendOutOfDateTitle: 'Backend ti al dia',
    backendOutOfDateMessage:
      'Tuyot OpenAmer backend mas åntes ki este desktop build yan siña ti trabia koret. Atkude para alinia siha.',
    installMethodUnsupportedTitle: 'Metot instalasion ti suporta',
    updateOpenAmer: 'Atkude OpenAmer',
    updateReadyTitle: 'Atkude lista',
    seeWhatsNew: 'Atan hafa nuebu',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT nisisita ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs ti inresibe i API key (401).',
      gatewayAuthFailed: 'Autentikasion gateway ti matagof — chulek i API_SERVER_KEY-mu.',
      methodNotAllowed:
        'I desktop backend ti inresibe i peticion (405 Method Not Allowed). Intenta reiniciar OpenAmer Desktop.',
      microphonePermission: 'Permision mikropono ti inaprobå.',
      openaiRejectedApiKey: 'OpenAI ti inresibe i API key.',
      openaiTtsNeedsKey: 'OpenAI TTS nisisita VOICE_TOOLS_OPENAI_KEY o OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI rejekta API key (${status} invalid_api_key).`
    },
    voice: {
      transcriptionUnavailable: 'Ti disponible anai na transkripision bós.',
      tryRecordingAgain: 'Intenta graba nuebu.',
      unavailable: 'Bós ti disponible',
      configureSpeechToText: 'Konfigura speech-to-text para usa voice mode.',
      couldNotStartSession: 'Ti siña kumientus sesion boses',
      microphoneAccessDenied: 'Akseso mikropono ti inaprobå.',
      microphoneConstraintsUnsupported: 'Restriksion mikropono ti suporta este na disipet.',
      microphoneFailed: 'Mikropono ti matagof',
      microphoneInUse: "Mikropono ya usa pa'go gi app-otru.",
      microphonePermissionDenied: 'Permision mikropono ti inaprobå.',
      microphoneStartFailed: 'Ti siña kumientus recording mikropono.',
      microphoneUnsupported: 'Este na runtime ti suporta recording mikropono.',
      noMicrophone: "Ti ha' mikropono.",
      noSpeechDetected: "Ti ha' sinangan detecta",
      playbackFailed: 'Playback boses ti matagof',
      recordingFailed: 'Recording boses ti matagof',
      transcriptionFailed: 'Transkripsion boses ti matagof'
    },
    native: {
      approvalTitle: 'Nisisita aprobasión',
      approveAction: 'Aproba',
      rejectAction: 'Rechasa',
      inputTitle: 'Nisisita entra',
      inputBody: 'OpenAmer esta esperåndo para i respesta-mu.',
      turnDoneTitle: 'OpenAmer mafañågu',
      turnDoneBody: 'I respesta esta lista.',
      turnErrorTitle: 'Turno falla',
      backgroundDoneTitle: 'Tårea background mafañågu',
      backgroundFailedTitle: 'Tårea background falla',
      creditsTitle: 'Kréditos'
    },
    more: count => `${count} mas ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `Guaha ${count} tinilaika nuebu${count === 1 ? '' : 's'}.`
  },
  billingBlock: {
    titleOpenamer: "Tåya' kréditos OpenAmer",
    fallbackMessage: "Tåya' kréditos i kuenta-mu. Añade kréditos para sigi.",
    openBilling: 'Abri billing',
    addCredits: 'Añade kréditos',
    dismiss: 'Kansela',
    titleProvider: provider => `Gasta credits — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Agufon sidebar',
    showSidebar: 'Mustra i sidebar',
    search: 'Bibe',
    searchTitle: 'Bibe i sesiones, bisitas, yan acciones',
    swapSidebarSides: 'Interkambia i lado siha gi sidebar',
    swapSidebarSidesTitle: 'Interkambia i lado siha gi sesiones yan file browser',
    hideRightSidebar: 'Aguf i sidebar gi derecho',
    showRightSidebar: 'Mustra i sidebar gi derecho',
    muteHaptics: 'Mute i haptics',
    unmuteHaptics: 'Unmute i haptics',
    openSettings: 'Abri i settings',
    openStarmap: 'Abri i memory graph',
    openKeybinds: 'Attajo siha gi teclado',
    layoutEditor: 'Editor gi layout',
    layoutEditorTitle: 'Editor Layout — ⌘-click reset i layout',
    minimize: 'Minimisa',
    maximize: 'Maksimisa',
    closeWindow: 'Serra'
  },
  keybinds: {
    set: "Agupa'",
    categories: {
      composer: 'Kumpositor',
      profiles: 'Manperfil',
      session: 'Sesion',
      navigation: 'Nabigasion',
      view: 'Bista'
    },
    actions: {
      'keybinds.openPanel': 'Buki atajos na teclado',
      'nav.commandPalette': 'Buki paleta na kummåndu',
      'nav.commandCenter': 'Buki sentron na kummåndu',
      'nav.settings': 'Buki konfigurasion',
      'nav.profiles': 'Buki manperfil',
      'nav.skills': 'Buki manhabilidåt',
      'nav.messaging': 'Buki mensahen',
      'nav.artifacts': 'Buki artefåktu',
      'nav.cron': 'Buki trabåhu na agendådu',
      'nav.agents': 'Buki manajente',
      'session.new': 'Nuebu na sesion',
      'session.newTab': 'Nuebu na tab na sesion',
      'session.newWindow': 'Nuebu na bentana',
      'session.next': 'Siguiente na sesion',
      'view.showTerminal': 'Toggel terminal',
      'view.newTerminal': 'Nuebu terminal',
      'view.nextTerminal': 'Siguiente terminal',
      'view.prevTerminal': 'Ante terminal',
      'view.closeTerminal': 'Sera terminal',
      'view.terminalSelection': 'Unidia seleksion terminal para composer',
      'view.closeTab': 'Sera tab',
      'view.reopenTab': 'Habri nuebu tab na sera',
      'view.flipPanes': 'Kambia lado sidebar',
      'appearance.toggleMode': 'Toggel claire / escuru',
      'profile.default': 'Kambia para default profile',
      'profile.switch.1': 'Kambia para profile 1',
      'profile.switch.2': 'Kambia para profile 2',
      'profile.switch.3': 'Kambia para profile 3',
      'profile.switch.4': 'Kambia para profile 4',
      'profile.switch.5': 'Kambia para profile 5',
      'profile.switch.6': 'Kambia para profile 6',
      'profile.switch.7': 'Kambia para profile 7',
      'profile.switch.8': 'Kambia para profile 8',
      'profile.switch.9': 'Kambia para profile 9',
      'profile.switch.10': 'Kambia i perfil 10',
      'profile.switch.11': 'Kambia i perfil 11',
      'profile.switch.12': 'Kambia i perfil 12',
      'profile.switch.13': 'Kambia i perfil 13',
      'profile.switch.14': 'Kambia i perfil 14',
      'profile.switch.15': 'Kambia i perfil 15',
      'profile.switch.16': 'Kambia i perfil 16',
      'profile.switch.17': 'Kambia i perfil 17',
      'profile.switch.18': 'Kambia i perfil 18',
      'profile.next': 'Perfil sumigui',
      'profile.prev': 'Perfil pasao',
      'profile.toggleAll': 'Kambia bista tur perfil',
      'profile.create': 'Fafåhan perfil',
      'composer.send': 'Envia mensåhe',
      'composer.newline': 'Inseta nueba linia',
      'composer.steer': 'Dirije i turno na korriendo',
      'composer.queue': 'Kola mensåhe',
      'composer.sendQueued': 'Envia i sumigui na turno gi kola',
      'composer.mention': 'Referensia i åtjet, direktorio, URLs',
      'composer.slash': 'Paleta komando slash',
      'composer.help': 'Ayuda månu',
      'composer.history': 'Siklu popover / istoria',
      'composer.cancel': 'Såra popover · kansela korida',
      'session.prev': 'Sesion pasao',
      'session.slot.1': "Kambia i sesion 1 nengkanno'",
      'session.slot.2': "Kambia i sesion 2 nengkanno'",
      'session.slot.3': "Kambia i sesion 3 nengkanno'",
      'session.slot.4': "Kambia i sesion 4 nengkanno'",
      'session.slot.5': "Kambia i sesion 5 nengkanno'",
      'session.slot.6': "Kambia i sesion 6 nengkanno'",
      'session.slot.7': "Kambia i sesion 7 nengkanno'",
      'session.slot.8': "Kambia i sesion 8 nengkanno'",
      'session.slot.9': "Kambia i sesion 9 nengkanno'",
      'session.focusSearch': 'Buskar sesion',
      'session.togglePin': 'Pinit / onpinit i sesion ora',
      'workspace.newWorktree': 'Worktree nuebu',
      'composer.focus': 'Fokus i kompositor',
      'composer.modelPicker': 'Abri i pilan modelo',
      'composer.voice': 'Kumientu / para i kumentos bos',
      'view.toggleSidebar': 'Toggel i sidebar sesion',
      'view.toggleRightSidebar': 'Toggel i browser fichå',
      'view.toggleReview': 'Toggel i panel revision',
      'view.showFiles': 'Mustra i browser fichå'
    },
    title: 'Attajo siha gi teclado',
    search: 'Bibe i attajo siha…',
    reset: 'Reset para default',
    resetAll: 'Reset todo',
    pressKey: 'Dokke un key…',
    subtitle: open => `Klik shortcut para rebind · ${open} open uli in panel.`,
    rebind: "Fañå'i binde",
    conflictWith: label => `Bound yan yan “${label}”`
  },
  language: {
    label: "Fino'",
    description: "Pili i fino' para i interface desktop.",
    saving: "Gåuardo fino'…",
    saveError: "Falhon aktualisasion fino'",
    switchTo: "Kambia fino'",
    searchPlaceholder: "Biska fino'…",
    noResults: "Tåya' fino' enkontrådo"
  },
  settings: {
    closeSettings: 'Såra settings',
    exportConfig: 'Eksporta config',
    importConfig: 'Importa config',
    resetToDefaults: 'Riset para default',
    resetConfirm: 'Riset todo settings para OpenAmer defaults?',
    exportFailed: 'Eksporta falhon',
    resetFailed: 'Riset falhon',
    nav: {
      providers: 'Proveedot',
      providerAccounts: 'Kuenta',
      providerCustomEndpoints: 'Endpoints na Kustom',
      gateway: 'Gåt',
      apiKeys: 'Herramientas yan Llaves',
      keybinds: 'Attajo gi Teclado',
      keysTools: 'Herramientas',
      keysSettings: 'Settíng',
      archivedChats: 'Chats na Arkibådo',
      about: 'Informasion',
      notifications: 'Notifikasion',
      providerApiKeys: 'Ki API',
      mcp: 'MCP',
      billing: 'Fakturasion',
      plugins: 'Plugin',
      groups: {
        chat: 'Kuentusi & tinimbang',
        connect: 'Akses & yabi',
        behavior: 'Kondukta',
        surface: 'Interfás',
        system: 'Sistema'
      },
      appearanceViews: {
        display: 'Muestra',
        language: 'Lenguahe',
        pet: 'Kompañeru',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Modelo prinsipal',
        fallback: 'Modelo siha para respaldo',
        auxiliary: 'Modelo auxiliar siha',
        subagents: 'Subagente siha',
        moa: 'Meskla na Agente'
      }
    },
    notifications: {
      kinds: {
        credits: {
          description: 'Aksesu kredito esta pausao yan restawrao.',
          label: 'Alertas kredito'
        },
        approval: {
          label: 'Nisisita aprobasión',
          description: "Un kommandu agupa' para u aproba yan rechasa."
        },
        input: {
          label: 'Nisisita input',
          description: "OpenAmer fa'gasi chetnot yan nisisita password yan secretu."
        },
        turnDone: {
          label: 'Respuesta lista',
          description: 'Un turno mafañagu gi background OpenAmer.'
        },
        turnError: {
          label: 'Turno falla',
          description: 'Un turno mafañagu kon error.'
        },
        backgroundDone: {
          label: 'Tarea background mafañagu',
          description: 'Un kommandu terminal background mafañagu.'
        }
      },
      test: 'Envia notifikasion di prueba',
      testTitle: 'OpenAmer',
      testBody: 'Notifikasion manmanfafañågu.',
      testSent: "Prueba enbiao. Yanggen tåya' maaparese, chekiya permisos notifikasion OS-mu yan Focus/Do Not Disturb.",
      testUnsupported: 'Este sistema ti suporta notifikasion nativo.',
      completionSoundTitle: 'Sonidu Kompletu',
      completionSoundDesc: 'Kantå yan un turno agente måpos. Pilin un preset yan prebya akí.',
      completionSoundPreview: 'Prebya',
      title: 'Notifikasion',
      intro:
        "Notifikasion desktop nativo, ale guiya gi in-app toasts. Este siha device-local — kada komputadot tinago' i settings-ña.",
      enableAll: 'Habilita notifikasion',
      enableAllDesc: 'Master switch. Apaga este para silensia todo notifikasion aba.',
      focusedHint: 'Completion alerts måtai yanggen OpenAmer gi background.'
    },
    sections: {
      model: 'Modelo',
      chat: 'Chåt',
      appearance: 'Apariensia',
      workspace: 'Lugåt Traballu',
      safety: 'Seguridad',
      memory: 'Memoria & Kontestu',
      voice: 'Boses',
      advanced: 'Avansådu'
    },
    searchPlaceholder: {
      about: 'Hinekkok OpenAmer Desktop',
      config: 'Biska settin...',
      gateway: 'Koneksion Gateway...',
      keys: 'Buska API keys...',
      mcp: 'Buska MCP servers...',
      sessions: 'Buska archived sessions...'
    },
    plugins: {
      title: 'Plugins na Desktop',
      blurb:
        "Estension UI nga kargådo gi este na app — bundol kon i build, yan ma chule' gi folder desktop-plugins (incluyendo siha OpenAmer sumulis). Deshabilita para i plugin bibo yan sobreviví reinicio.",
      openFolder: 'Buka i Folder Plugins',
      reveal: 'Mustra gi File Manager',
      enable: 'Habilita',
      disable: 'Deshabilita',
      failed: 'Fallo',
      empty: "Tåya' plugins desktop na installao annai.",
      kinds: {
        bundled: "na'gacha",
        disk: 'gi disk',
        runtime: "tiempon cho'gue"
      },
      count: n => `${n} ma'inståla`,
      rescan: 'Scan nuebu',
      manage: 'Maneha plugin para agent'
    },
    appearance: {
      embedsTitle: 'Inlina na Embebidos',
      embedsDesc:
        'I rich previews mankarga ginen third-party na sitios (YouTube, X, …). Ask mustra placeholder hasta un permite; Always kargai automaticamente; Off guaha plain links.',
      embedsAsk: 'Fafaisen',
      embedsAlways: 'Siempre',
      embedsOff: 'Apaga',
      product: 'Produkto',
      productDesc: 'Actividad herramienta amigable yan resumen konciso.',
      technical: 'Teknikal',
      technicalDesc: 'Inklui raw tool args/results yan low-level detalye.',
      themeTitle: 'Tema',
      themeDesc: 'Desktop palettes guiya. I pinili na mode aplika gi tåtas.',
      installTitle: 'Instala ginen VS Code',
      installDesc:
        'Pega Marketplace extension id (e.g. dracula-theme.theme-dracula) para konberte color theme gi desktop palette.',
      installButton: 'Instala',
      installing: 'Instalando…',
      installError: 'Ti siña instala ese na tema.',
      removeTheme: 'Kåtta tema',
      importedBadge: 'Importado',
      pet: {
        title: "Gå'ga'",
        intro:
          'Adopta un mascot petdex animådu na mifloflo riba i app ya riakta gi hinasso OpenAmer — korre gi ferramientas, selebra gi éksito, tristi gi error.',
        restartHint:
          'Nesesita restart i pets — i app kumientu antis feature este. Salida ya buelta habri OpenAmer, lao buelta akí.',
        on: 'Chågi',
        off: 'Apaga',
        scaleTitle: 'Tamañu',
        scaleDesc: 'Kambia tamañu mascot mifloflo. Aplika directu hit.',
        roamTitle: 'Måtto',
        roamDesc: 'Fafanågu pet måtto bentåna idle.',
        chooseTitle: 'Escoge pet',
        chooseDesc: 'Escoge = inståla (si nesesario) + active.',
        searchPlaceholder: 'Biska pets…',
        unreachable: "Tåya' måkses petdex gallery. Chequea koneksion, buelta habri pájina.",
        installedTag: 'instalådo',
        generatedTag: 'Generådo',
        deleteBody: "Pårmanente delete pet — tåya' reinståla.",
        deleteConfirm: 'Elimina',
        renameTitle: "Kambia nå'an pet",
        renamePlaceholder: "Nå'an i pet-mu",
        renameSave: 'Salba',
        noneAvailable: "Tåya' pets para chågi ora este.",
        turnOnFailed: "Ti siña mafa'gåsi i gå'ga'.",
        turnOffFailed: "Ti siña mapagåsi i gå'ga'.",
        noMatch: query => `Håguat pets na match "${query}".`,
        countCapped: (cap, total) => `Muestra ${cap} na ${total} — type para kamba.`,
        count: n => `${n} ga'ga'${n === 1 ? '' : 's'}.`,
        uninstall: name => `Na'suha ${name}`,
        delete: name => `Bura ${name}`,
        deleteTitle: name => `Bura ${name}?`,
        rename: name => `Tulaika i na'an ${name}`,
        exportPet: name => `Na'huyong ${name}`,
        adoptFailed: slug => `Håguat adopt ${slug}`,
        uninstallFailed: slug => `Håguat uninstall ${slug}`,
        renameFailed: slug => `Håguat rename ${slug}`,
        exportFailed: slug => `Håguat export ${slug}`
      },
      title: 'Apparensia',
      intro:
        'Este siha desktop-only display preferensia. Modo kontrola klåru; tema kontrola asento paleta yan chat superfisie estilo.',
      colorMode: 'Kolot Modo',
      colorModeDesc: 'Pili fija modo yanggen Openamer sigui system setting-mu.',
      toolViewTitle: 'Herramienta Call Display',
      toolViewDesc: "Produktu åmko' krudo herramienta karga; Tekniko mustra todo input/output.",
      uiScaleTitle: 'UI Eskala',
      translucencyTitle: 'Bentana Translucensia',
      translucencyDesc: 'Hita desktop-mu gi todo bentana. macOS yan Windows nene.',
      backdropTitle: 'Chat Fondo',
      backdropDesc: 'I tåtdong estatua imachen atras konbersasion.',
      uiScaleDesc: (percent: number) =>
        `Scale teksto yan kontroles na tåtu app. Cmd/Ctrl yan +, - yan 0 yan tåtu. Aktuál: ${percent}%.`,
      embedsReset: (count: number) => `Na'fanule' ${count} ma'å'ñao ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Save para na ${profile} profile — kada profile ginen-keep i theme.`,
      installPlaceholder: 'publikadot.ekstensión',
      installed: name => `Instala “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Betde neon gi blåk — terminal matrix',
        ember: 'Krimin måhåna yan brons — aire forge',
        midnight: 'Asul-biyeleta hihot yan aksent fresko',
        mono: 'Eskala gris limpio — minimal yan enfokådo',
        openamer: 'Neutral kristal yan aksent asul OpenAmer',
        'openamer-2026': 'Gris neutru, areas casi negru, compositor pill — el estandár de 2026',
        slate: "Blau slate friu — tema enfoká pa' developer",
        'openamer-2027': "Låmpapier kanväs, obsidian dark, unu blue signal — lina' 2027 standard"
      },
      themeSearchPlaceholder: 'Buska tus temas o el VS Code Marketplace…',
      themeMarketplaceTag: 'Dini el VS Code Marketplace'
    },
    modeOptions: {
      light: {
        label: 'Målu',
        description: 'Målu na desktop surfaces'
      },
      dark: {
        label: 'Måddok',
        description: 'Tåtdong glare na workspace'
      },
      system: {
        label: 'Sistema',
        description: 'Sigui OS appearance'
      }
    },
    about: {
      versionUnavailable: 'Bersión ti disonible',
      updates: 'Atfagåt',
      checkNow: 'Chek aora',
      checking: 'Chekiye…',
      seeWhatsNew: 'Hånao hafa nuebu',
      updateNow: 'Atfaga aora',
      releaseNotes: 'Notas rilis',
      onLatest: 'Hågu gi bersión mas nuebu.',
      installing: "Guaha atfaga na inståla på'go.",
      cantUpdate: 'Este na build ti siña atfaga i mesña-ña ginen dinanlu app.',
      cantReach: "Ti hita na'fatto gi server atfaga.",
      tapCheck: 'Tåchak "Chek aora" para på\'go an atfaga.',
      justNowSuffix: "· aora'ao",
      automaticUpdates: 'Atfaga otomåtiko',
      automaticUpdatesDesc: 'OpenAmer cheki atfaga otomåtiko gi atrås yan infotma hågu guato mañåna.',
      never: 'Ti un bes',
      justNow: "aora'ao",
      heading: 'Eskritoriun OpenAmer',
      version: value => `Betsion ${value}`,
      updateReady: count => `Update baru ready (${count} kamba${count === 1 ? '' : 's'} inkluido).`,
      lastChecked: age => `Cheka uli ${age}`,
      branchCommit: (branch, commit) => `Råmas ${branch} · Rehistru ${commit}`,
      minAgo: count => `${count} minutos antes`,
      hoursAgo: count => `${count} oras antes`,
      daysAgo: count => `${count} dihas antes`
    },
    credentials: {
      saving: 'Guahulo',
      pasteKey: 'Pega i key',
      pasteLabelKey: label => `Pega i yabi ${label}`,
      optional: 'Opsional',
      enterValueFirst: "Iniresa un balor pa'go.",
      couldNotSave: 'Ti siña salba i kredensial.',
      remove: 'Kåtta',
      getKey: 'Konsege key'
    },
    envActions: {
      credentialActions: 'Aksion Kredensial',
      manageInKeys: 'Maneha gi API Keys',
      docs: 'Dokumentu',
      hideValue: "Tago' Balor",
      revealValue: 'Mustra Balor',
      replace: 'Remplasa',
      set: 'Establesi',
      clear: 'Limpiu',
      actionsFor: label => `Aksion para ${label}`
    },
    gateway: {
      loading: 'Kargando setting gateway...',
      unavailableTitle: 'Setting gateway ti disponible',
      unavailableDesc: 'I desktop IPC bridge ti mustra i setting gateway.',
      title: 'Koneksion Gateway',
      intro:
        'OpenAmer Desktop kumienza su gateway lokal gi default. Usa remote gateway para kontrola OpenAmer backend na korriendo gi otro makina o dietro trusted proxy. Escoge profile abao para i remote host.',
      appliesTo: 'Aplika para',
      allProfiles: 'Todo Profile',
      defaultConnection: 'Koneksion default para kada profile ti tine sobreskribir.',
      envOverrideTitle: 'Variables environment kumokontrola este desktop session.',
      envOverrideDesc:
        'Unset OPENAMER_DESKTOP_REMOTE_URL yan OPENAMER_DESKTOP_REMOTE_TOKEN para usa i setting na guahulo abao.',
      modeTitle: 'Modon koneksion',
      localTitle: 'Gåtwey lokal',
      localDesc: 'Kumientos un backend OpenAmer pribådu gi localhost. Este i default yan u trabåha offline.',
      inheritTitle: 'Usa i default gåtwey',
      inheritDesc: "Chule' i override i profile ni este yan usa i default koneksion.",
      remoteTitle: 'Gåtwey remote',
      remoteDesc: 'Konekta este desktop shell gi remote OpenAmer backend.',
      remoteAuthHint:
        "Man-hosted gåtwey usa OAuth pat username yan password; man-hosted siha gi tano'-ñiha siha u usa session token.",
      cloudDesc: 'Firmá una bes gi OpenAmer Cloud yan pili ginen i agents gi kuenta-mu — ti URL para paste.',
      cloudSignIn: 'Firmá gi OpenAmer Cloud',
      cloudSignedIn: 'Ma-firmá gi OpenAmer Cloud',
      cloudNeedsSignIn: 'Firmá gi OpenAmer Cloud para diskubre i agents gi kuenta-mu.',
      cloudSignedInDesc: 'Ma-firmá hao. Pili un agent abåho; i session u refresh automaticamente.',
      cloudAgentsTitle: 'I agents-mu',
      cloudOrgPickerTitle: 'Pili un organisasion',
      cloudOrgSelect: 'Pili',
      cloudOrgChange: 'Kambia org',
      cloudLoadingAgents: 'Kargando i agents-mu…',
      cloudNoAgents: {
        before: "Ti siña enkontra agenti gi i kuentan este. Fa'guåhan gui' gi i",
        after: ', lao na freska.',
        linkText: 'Portal OpenAmer'
      },
      cloudRefresh: 'Freska',
      cloudConnect: 'Konekta',
      cloudConnecting: 'Konekta…',
      cloudDiscoverFailed: 'Ti siña karga i agenten OpenAmer Cloud-mu',
      cloudConnectFailed: 'Ti siña konekta gi i agenten ayo',
      cloudSignInFailed: 'Mafåhan i sign-in gi OpenAmer Cloud',
      cloudSignedOutTitle: 'Ma sign-out gi OpenAmer Cloud',
      cloudSignedOutMessage: 'Ma limpiya i sesion OpenAmer Cloud.',
      cloudConnectedTitle: 'Konekta',
      cloudConnectedPill: 'Konekta',
      remoteUrlDesc: 'Base URL para i remote dashboard backend. Soporta i path prefixes, halom /openamer.',
      probing: 'Chekii håfa na modo este na gateway autentika…',
      probeError:
        "Ti siña alikán este na gateway på'go. Chekii i URL — i auth method para u ma parese yanggen u respunde.",
      signedIn: 'Ma sign-in',
      signIn: "Ma'ågang",
      sshHostPickDesc: 'Un alias Host ginen ~/.ssh/config, yan Custom para un tipo.',
      sshHostCustom: 'Custom (entra manu)…',
      sshUserTitle: 'Usario',
      sshUserDesc: 'Blanco = ~/.ssh/config pat to user hao.',
      sshUserPlaceholder: 'ginen ~/.ssh/config',
      sshPortTitle: 'Puerto',
      sshPortDesc: 'Blanco = 22 pat puerto ~/.ssh/config.',
      sshKeyTitle: 'Archibu Identidad',
      sshKeyDesc: 'Ruta ki privådu. Blanco = ssh-agent pat ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Ruta OpenAmer (opcional)',
      sshOpenAmerPathDesc: 'Ruta komplåtu para binåriu openamer remoto. Blanco = auto-detect.',
      sshTestConnection: 'Prueba SSH',
      sshConnect: 'Konekta',
      sshButtonsHint: "Save aplika sa' susonsecho na lånse. Konekta rekonekta ora.",
      sshIncompleteHost: 'Entra un host SSH antis de konekta.',
      sshErrUnreachable: "Ti siña alikån i host på'go SSH. Chequea i host, puerto, yan to red.",
      sshErrAuth:
        'Autentikasion SSH fallådo. Karga to ki gi ssh-agent (ssh-add) pat set un IdentityFile gi ~/.ssh/config — OpenAmer korre ssh non-interactively.',
      sshErrHostKey:
        'I ki host ha CHANGED desde to ultimo na konekta. Berifika este esperådu, lao korre ssh-keygen -R <host> yan rekonekta.',
      signOut: "Fafanule'",
      authTitle: 'Autentikasion',
      authSignedInPassword:
        "Este na gateway gumåsta username yan password. Un na'fanon; na'freska automaticamente i sesion.",
      authSignedInOauth: "Este na gateway gumåsta OAuth. Un na'fanon; na'freska automaticamente i sesion.",
      authNeedsPassword: 'Este na gateway gumåsta username yan password. Fanon para otoriså i desktop app este.',
      tokenTitle: 'Token sesion',
      tokenDesc: "Token sesion dashboard para akseso REST yan WebSocket. Biha blanko para guaha i token na na'gågu.",
      savedToken: "Na'gågu",
      pasteSessionToken: 'Pega token sesion',
      testRemote: 'Prueba remote',
      saveForRestart: "Na'gågu para próimu restart",
      saveAndReconnect: "Na'gågu yan reconnect",
      diagnostics: 'Diagnostikos',
      diagnosticsDesc: "Mustra desktop.log gi file manager-mu — útil kuånto gateway ti må'pos start.",
      openLogs: 'Abri logs',
      incompleteTitle: 'Remote gateway ti komplito',
      incompleteSignIn: 'Inereseta remote URL yan fanon antis de cambian remote.',
      incompleteToken: 'Inereseta remote URL yan token sesion antis de cambian remote.',
      incompleteSignInTest: 'Inereseta remote URL yan fanon antis de prueba.',
      incompleteTokenTest: 'Inereseta remote URL yan token sesion antis de prueba.',
      sshErrNotInstalled:
        'Ti måtai OpenAmer gi remote host. Måtai giya i lugåt (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) yanggin un agångan i OpenAmer path.',
      sshErrPlatform:
        'Ti suportådo i remote platform. OpenAmer Desktop SSH mode suporta Linux, macOS, yan Windows remote hosts.',
      sshErrTimeout: 'SSH connection timed out. Siña un ti ågang i host yanggin måtai.',
      sshErrUpdateRequired: 'Fåhan OpenAmer gi remote host antis de un konekte kon Desktop SSH.',
      sshErrUnknown: 'SSH connection måtai.',
      envOverride: 'env sobreescribe',
      profileConnection: profile =>
        `Koneksion usa yan yan “${profile}” na aktibo profile. Pilih Use default gateway para bura override.`,
      cloudTitle: 'Nubi OpenAmer',
      cloudSignInTitle: 'Nubi OpenAmer',
      cloudOrgRole: role => `Papel: ${role}`,
      cloudConnectedTo: name => `Konektado yan ${name}.`,
      cloudAgentProvisioning: 'Provisionando…',
      cloudStatusLabel: status => `Eståo: ${status}`,
      remoteUrlTitle: 'URL Remote',
      signInWith: provider => `Saina in yan ${provider}`,
      authNeedsOauth: provider => `Gateway yan usa OAuth. Saina in yan ${provider} para autoriza in desktop app yan.`,
      existingToken: value => `Token existing ${value}`,
      enterUrlFirst: "Iniresa un remote URL pa'go.",
      restartingTitle: 'Restarteando koneksion gateway',
      savedTitle: 'Salba i settins gateway',
      restartingMessage: "OpenAmer Desktop u reconnect gi usaron i na'salba na settings — i shell para på'go habierto.",
      savedMessage: "Na'salba para i próimu restart.",
      connectedTo: (baseUrl, version) => `Konektado yan ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: "Remote gateway ma'alågu",
      signedOutTitle: 'Mafåhan',
      signedOutMessage: "Mali'e' i remote gateway session.",
      failedLoad: 'Gateway settings ti mafañågu måtto',
      signInFailed: 'Sign-in ti mafañågu',
      signOutFailed: 'Sign-out ti mafañågu',
      testFailed: 'Remote gateway test ti mafañågu',
      applyFailed: 'Ti siña aplika i gateway settings',
      saveFailed: "Ti siña na'salba i gateway settings",
      sshTitle: 'Konekta via SSH',
      sshDesc:
        "OpenAmer ma'lånse gi remote gi SSH ya tunneled para i app — tåya' para kumientus o espusi i tano'-mu. Rikuere SSH access na key-based gi host.",
      sshTrustHint: "I primeru na presentådu na host key confiansa ya pinne; i manmamaila' na chenchule' fail closed.",
      sshHostTitle: "Komputadór må'gas",
      sshHostDesc: 'user@host, yan Host alias ginen ~/.ssh/config.',
      sshHostPick: 'Pili i host…',
      sshHostPickTitle: "Komputadór må'gas",
      sshOpenAmerPathPlaceholder: "Sodda' otomåtiku",
      sshReachable: (host, platform) => `Siña makontåk: ${host} (${platform}) — masodda' i OpenAmer`
    },
    keys: {
      loading: 'Kargåndo API keys yan credentials...',
      failedLoad: 'API keys måtai påra kargå',
      empty: 'Ti hågu konfigurådo gi este kategori åtodo.'
    },
    mcp: {
      loading: 'Kargåndo MCP servers...',
      failedLoad: 'MCP config måtai påra kargå',
      nameRequiredTitle: "Nå'an nisisåriu",
      nameRequiredMessage: "Na'i este MCP server un config key.",
      objectRequired: 'Server config dei un JSON object',
      invalidJson: 'MCP JSON ti bålido',
      saveFailed: 'Gårdå måtai',
      removeFailed: "Chule' måtai",
      gatewayUnavailableTitle: 'Gateway ti disponsibå',
      gatewayUnavailableMessage: 'Konekte nuebu i gateway antis de un kargå nuebu MCP.',
      reloadedTitle: 'MCP tools kargå nuebu',
      reloadedMessage: 'Nuebu tool schemas aplika gi nuebu turns.',
      catalogEmpty: 'Ti i entries i catalog disponible.',
      catalogInstalled: 'Instalådo',
      catalogEnabled: 'Habilitådo',
      catalogNeedsInstall: 'Nisisita build',
      catalogInstall: 'Instala',
      catalogInstalling: 'Instalando...',
      catalogEnvRequired: 'Llena i valot nisisita antis di instala.',
      statusConnecting: 'Konekta...',
      statusNeedsAuth: 'Nisisita autentikasion',
      statusOff: 'Apagådo',
      allServers: 'Todo i servet',
      authenticatedTitle: 'Autentikådo',
      waitingForBrowser: 'Espera para i browser...',
      authenticate: 'Autentika',
      unsavedConnect: 'Ti gualo — gualo mcp.json para konekta.',
      noOutput: 'Ti i output hasta ora.',
      reloadFailed: 'MCP reload ti mafañågu',
      savedTitle: "MCP server na'guaha",
      savedMessage: name => `Ma'usa i ${name} despues di makarga ta'lo i MCP.`,
      newServer: 'Server nuebu',
      reload: 'Rikarga MCP',
      reloading: 'Rikargando...',
      emptyTitle: "Tåya' MCP server",
      emptyDesc: 'Añade un stdio yan HTTP server para espone MCP tools.',
      disabled: 'Desabilita',
      editServer: 'Atfinga server',
      name: "Nå'an",
      serverJson: 'JSON i setbidót',
      remove: 'Kåtta',
      saveServer: "Na'guaha server",
      test: 'Prueba koneksion',
      testing: 'Prueba...',
      testOk: count => `Konektado — ${count} tool${count === 1 ? '' : 's'} available`,
      testFailed: 'Koneksion falla',
      enableServer: name => `Na'funksiona ${name}`,
      disableServer: name => `Na'para ${name}`,
      serverEnabled: name => `Mana'funksiona i ${name} — ma'usa gi nuebu na sesion.`,
      serverDisabled: name => `Manapara i ${name} — ma'usa gi nuebu na sesion.`,
      toggleFailed: name => `Falla toggle ${name}`,
      tabServers: 'Server',
      tabCatalog: 'Katalogo',
      catalogLoading: 'Kargando MCP katalogo...',
      catalogLoadFailed: 'MCP katalogo falla kargå',
      catalogInstallStarted: name => `Instalando ${name}... aplica na sesion baru yan done.`,
      catalogInstallFailed: name => `Falla install ${name}`,
      catalogEnvPrompt: name => `${name} nisisita infotmasion inidentifika`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} mana'macho'cho'`,
      statusError: 'Erroe',
      authenticatedMessage: (server, count) => `${server}: ${count} ramienta`,
      enableTool: tool => `Na'macho'cho' ${tool}`,
      disableTool: tool => `Na'påra ${tool}`
    },
    model: {
      loading: 'Kargando konfigurasion modelu...',
      appliesDesc: 'Aplika para nuebu sesion. Usa i model picker gi composer para hot-swap i chat aktibo.',
      provider: 'Proveedor',
      tasks: {
        compression: {
          label: 'Kompresion',
          hint: 'Kompakkon Kontestu'
        },
        skills_hub: {
          label: 'Hub Habilidåt',
          hint: 'Biskita Habilidåt'
        },
        approval: {
          label: 'Aprobasion',
          hint: 'Auto-aprobasion Entelihente'
        },
        mcp: {
          hint: 'Ruting Yerramienta MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Hinekka Titulu',
          hint: 'Titulu Sesion'
        },
        curator: {
          label: 'Kurador',
          hint: 'Ribiú Uso Habilidåt'
        },
        vision: {
          label: 'Bisita',
          hint: 'Anålisis imachen'
        },
        web_extract: {
          label: 'Ekstrakt web',
          hint: 'Resumen påhina'
        }
      },
      model: 'Modelo',
      applying: 'Aplika...',
      defaultsLabel: 'Default',
      reasoning: 'Rasong',
      reasoningOff: 'Apaga',
      defaultsFailed: 'Ti måpos salba i default siha gi modelo',
      auxiliaryTitle: 'Modelo auxiliare',
      resetAllToMain: 'Reseta todo para principal',
      auxiliaryDesc:
        'Tårea ayude måpos ginen i modelo principal. Asigna un modelo dedikådo para kualkier tårea para kambia.',
      setToMain: 'Settea para principal',
      change: 'Kambia',
      autoUseMain: 'auto · usa modelo principal',
      providerDefault: '(måpos ni proveedor)',
      fallbackAdd: 'Añade fallback',
      fallbackEmpty: "Ti i modelo fallback — i modelo default usådo a'gang ti måpos.",
      notInCatalog: 'Ti iye gi lista modelo ni proveedor — llamada siha bisa fallback para backup.',
      moaDesc:
        'Configura presets con nombre ku appear como models bajo el provider Mixture of Agents. El aggregador es el model aktibu — ejecuta cada paso del tool loop i mashora kosto del run se faktuara gi su provider.',
      staleAux: (count, names, provider) =>
        `${count} che'cho' yanaf ${count === 1 ? '' : 's'} (${names}) mafa'ta' ha' gi ${provider}, ti i model-mu na prinsipal.`,
      otherProviders: 'otru providers',
      setDefault: 'Håge default',
      addPreset: 'Agrega preset',
      addReference: 'Agrega model referencia',
      aggregator: 'Aggregador'
    },
    providers: {
      connectAccount: 'Konekta i Kuenta',
      haveApiKey: 'Guaha API key håfa?',
      intro:
        "Inisesion kon suskripcion — ti guaha API key para kopia. OpenAmer chule' i browser inisesion para hao, akí mes na app.",
      connected: 'Konektao',
      collapse: 'Kolapse',
      connectAnother: 'Konekta Otru Proveedor',
      otherProviders: 'Otru Proveedor',
      disconnect: 'Deskonekta',
      disconnectInTerminal: 'Deskonekte (kurre removal command gi terminal)',
      removedTitle: "Kuenta na'fino'",
      noProviderKeys: "Tåya' provider API keys disponible.",
      searchKeys: 'Bibit providers…',
      noKeysMatch: "Tåya' providers match hao search.",
      localEndpoint: {
        title: 'Lokal / custom endpoint',
        description: 'Apunta OpenAmer gi siña OpenAI-compatible endpoint (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Kargando providers...',
      removeConfirm: provider => `Bura ${provider}?`,
      removeExternalGeneric: provider => `${provider} mamaneha ni mismu CLI-ña — na'suha guihi.`,
      removeKeyManaged: provider => `${provider} makonfigura ginen un yåben API. Na'suha gi Yåben API.`,
      removeTerminalConfirm: (provider, command) =>
        `Disconnect ${provider}? Yan run "${command}" na terminal para bura credential.`,
      removeTerminalRunning: provider => `Running ${provider} disconnect na terminal…`,
      removedMessage: provider => `Mana'suha ${provider}.`,
      failedRemove: provider => `Håguat bura ${provider}`
    },
    sessions: {
      loading: 'Kargando archived sessions…',
      emptyArchivedTitle: "Tåya' archived",
      emptyArchivedDesc: "Archive chat para agaga' gi åqui.",
      unarchive: 'Desarchive',
      deletePermanently: 'Delete permanentemente',
      restored: 'Restaurao',
      autoArchiveDesc:
        "Automátikamente archive chats un tungo' gi un taimpo. Pinned chats ti archive, yan tåya' delete — archived chats mås mueve gi åqui.",
      autoArchiveDaysLabel: 'Archive despues',
      autoArchiveDaysUnit: 'diahin inactividad',
      archivedTitle: 'Sesiones arkibådu',
      archivedIntro:
        "I chat arkibådu esta agupa' ginen i sidebar lao guaha todus siha mensåhe-ñiha. Ctrl/⌘-klik un chat gi sidebar para u arkibådu.",
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Bura permanentemente "${title}"? Håguat undo yan.`,
      autoArchiveTitle: "Auto-arkibådu i chat na'maigo'",
      autoArchiveFailed: "Ti unungga' aktualisa i auto-arkibådu",
      defaultDirTitle: 'Diretorio proyekto default',
      defaultDirDesc:
        "I sesion nuebu kumienza gi este na folder a'gang un pili otro. Biha unset para u usa i direkorio gima'-mu.",
      defaultDirUpdated: 'Diretorio proyekto default aktualisådu — kumienza un chat nuebu (Ctrl/⌘+N) para u epekto',
      defaultsTo: label => `Default yan ${label}.`,
      change: 'Kambia',
      choose: 'Pili',
      clear: 'Limpia',
      notSet: 'Ti set',
      failedLoad: "Ti unungga' karga i sesiones arkibådu",
      unarchiveFailed: 'Desarkibådu falla',
      deleteFailed: 'Delete falla',
      updateDirFailed: "Ti unungga' aktualisa direkorio default",
      clearDirFailed: "Ti unungga' limpia direkorio default"
    },
    toolsets: {
      webCapabilityUnset: 'ti set',
      webUseForSearch: 'Gamit para Búske',
      webUseForExtract: 'Gamit para Ekstrakt',
      webUsedForSearch: 'Backend para Búske',
      webUsedForExtract: 'Backend para Ekstrakt',
      loadingModels: 'Kargando katálogo modelo...',
      modelSectionTitle: 'Modelo',
      modelInUse: 'Ginagamit',
      modelInactiveHint: "Pili este backend pa'go para un dibi su modelo.",
      modelSelectedTitle: 'Modelo pinili',
      terminalBackend: {
        sectionTitle: 'Backend para Ehsekusion',
        loading: 'Chekiando backend ehsekusion…',
        failedLoad: 'Ti siña kargå backend terminal',
        ready: 'Lista',
        needsSetup: 'Nisisita set up',
        unavailable: 'Ti disponible',
        inUse: 'Ginagamit',
        selectedTitle: 'Backend pinili',
        needsSetupHint: 'Un siña pili este backend ora — ti u manmaolek i kummåndu hasta komplåte i set up.',
        selectedMessage: backend =>
          `I mandåtun tetminåt siha manmalalågu på'go gi ${backend}. Ma'aplika gi nuebu na sesion siha.`,
        failedSelect: backend => `Ti siña mapili ${backend}`
      },
      noProviderOptions: 'I toolset este ti tine provider options — habilita este yan un trabiaha gi setup-mu.',
      noProviders: 'Ti i providers disponible para i toolset este gi oran este.',
      ready: 'Lista',
      needsSignIn: 'Nisisita sign-in',
      needsSetup: 'Nisisita setup',
      openamerIncluded: 'Inkluido gi OpenAmer subscription — sign in gi OpenAmer Portal para aktivå.',
      openamerAuthNeededTitle: 'Sign in gi OpenAmer Portal',
      openamerAuthDoneTitle: 'OpenAmer Portal konektå',
      openamerAuthDoneMessage: 'I subscription backends-mu aktibu ahora.',
      openamerAuthFailed: 'Ti complete i OpenAmer Portal sign-in',
      noApiKeyRequired: 'Ti nisisita API key.',
      postSetupInstalledHint: 'Instalå. Re-run setup nene si algo esta mañåha.',
      postSetupRun: 'Korrer setup',
      postSetupInstalled: 'Instalå',
      postSetupRunning: 'Instalando…',
      postSetupStarting: 'Kumomiensa…',
      postSetupCompleteTitle: 'Setup komplåto',
      postSetupErrorTitle: 'Setup terminå yan errors',
      loadingConfig: 'Kargando konfigurasion',
      savedTitle: "Kredensial gualo'",
      savedMessage: key => `Makambia ${key}.`,
      removedTitle: "Kredensial chule'",
      removedMessage: key => `Mana'suha ${key}.`,
      failedSave: key => `Falla save ${key}`,
      failedRemove: key => `Falla bura ${key}`,
      failedReveal: key => `Falla reveal ${key}`,
      removeConfirm: key => `Bura ${key} na .env?`,
      set: 'Establesi',
      notSet: 'Ti i-set',
      selectedTitle: 'Piniling proveedor',
      selectedMessage: provider => `Aktibu ${provider} på'go.`,
      failedSelect: provider => `Falla select ${provider}`,
      failedLoad: "Ti na'karga i konfigurasion ferramienta",
      openamerAuthNeededMessage: provider =>
        `Esta masåba ${provider}, lao ti u aktibu asta ki humålom hao gi Pottan OpenAmer.`,
      openamerAuthSignIn: 'Firmar',
      postSetupHint: step =>
        `Backend yan necesita one-time install (${step}). Run na máquina yan — may take a few minutes.`,
      postSetupRerun: "Fañågo' nuebu i setup",
      postSetupCompleteMessage: step => `Esta ma'instala ${step}.`,
      postSetupErrorMessage: step => `Cheka in ${step} log.`,
      postSetupFailed: step => `Ti siña macho'gue i instalasion ${step}`,
      webSearchActive: backend => `Aligao: ${backend}`,
      webExtractActive: backend => `Na'suha: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} umaneha på'go i ${capability} gi red.`,
      failedSelectCapability: provider => `Ti siña ma'establesi ${provider}`,
      modelCount: count => `${count} na mudelu${count === 1 ? '' : 's'}`,
      modelDefault: 'defecto',
      modelSelectedMessage: model => `Ma'aplika ${model} gi nuebu na sesion siha.`,
      failedSelectModel: model => `Ti siña mapili ${model}`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    config: {
      none: "Tåya'",
      noneParen: "(tåya')",
      builtinOnly: 'Sólo built-in',
      notSet: 'Ti set',
      commaSeparated: 'valores koma-separådu',
      loading: 'Kargando konfigurasion OpenAmer...',
      emptyTitle: "Tåya' para konfigurå",
      emptyDesc: 'Este seksion ti tine ajuståbel settings.',
      failedLoad: 'Settings ti måtai kargå',
      autosaveFailed: 'Ti matagångan i autosave',
      imported: 'Importa i config',
      invalidJson: 'Ti bálido i JSON config',
      keepAwakeTitle: 'Mantieni i komputadora despierto',
      keepAwakeDesc:
        "Para i makina este para u maigo' ginen tiempo largo pat overnight para u fanmanmanu i korridas. Siña pa'go mitit i display."
    },
    customEndpoints: {
      title: 'Endpoint personal siha',
      delete: "Na'suha endpoint",
      emptyTitle: "Tåya' endpoint personal siha",
      emptyDesc: "Na'hu'lo' un endpoint kompatible yan OpenAI gi papa'.",
      providerId: 'ID ni proveedor',
      endpointUrl: 'URL ni endpoint',
      defaultModel: 'Modelo predeterminado',
      apiKey: 'Yabi API',
      useForNewChats: 'Usa para nuebo na kuentusi siha',
      discover: 'Diskubri i modelu',
      newEndpoint: 'Nåva endpoint'
    },
    computerUse: {
      checking: 'Chekea i status Computer Use…',
      installHint: 'Instala i backend cua-driver giåso para kontrolla i komputador na este.',
      screenRecording: 'Grabåda i pantalla',
      driverHealth: 'Kondition i driver',
      ready: 'Computer Use ta pripara. Pide i agent para kaptura i app i klak i rondon.'
    },
    uninstall: {
      dangerZone: 'Zona i peligro',
      confirm: 'Konfirma i desinstala',
      action: 'Desinstala OpenAmer',
      guiTitle: 'Desinstala sol Chat GUI',
      guiDesc: 'Håga i desktop app na este. I OpenAmer agent, i config, yan i chats, todudu i queda.',
      guiConsequence: 'i desktop Chat GUI (este app yan i data)',
      liteTitle: 'Desinstala i GUI + agent, preserva i data',
      liteDesc:
        'Håga i app yan i OpenAmer agent, pero preserva i config, chats, yan secrets para i reinstall manåkiña.',
      liteConsequence: 'i Chat GUI yan i OpenAmer agent (i config, chats, yan secrets, i preserva)',
      fullTitle: 'Desinstala todudu',
      fullDesc: 'Håga i app, i agent, yan todo i data i user - config, chats, jobs scheduled, secrets, logs.',
      fullConsequence: 'TODUDU - i Chat GUI, i OpenAmer agent, yan todo i config, chats, secrets, yan logs'
    },
    billingUi: {
      threshold: 'Límite',
      thresholdAria: 'Límite i auto-refill',
      reloadTo: 'Reload para',
      reloadToAria: 'Kantidad i reload-to para i auto-refill',
      turnOffQuestion: 'Apaga i auto-refill?',
      turnOff: 'Apaga',
      disable: 'Desaktiba',
      openVerification: 'Abre i påhina verifikasion',
      dismiss: 'Huchom',
      waiting: "Mama'gåga para i link verifikasion…",
      verifyToContinue: 'Berifika para un sigi',
      openPortal: 'Abre i portal',
      currentPlan: 'Plånu aktual',
      scheduled: "Ma'skedul",
      downgrade: "Na'påpa'",
      backToBilling: 'Tåtte para bilíng',
      plans: 'Plånu siha',
      noPlans: "Tåya' plånu siha ni siña un håli' pa'go.",
      tryAgain: "Trayi ta'lo"
    },
    memoryProvider: {
      loadFailed: error => `Ti ma'karga i konfigurasion para i memory provider: ${error}`,
      retry: "Trayi ta'lo",
      loading: "Mama'karga i konfigurasion para i memory provider...",
      settingsTitle: label => `${label} konfigurasion`,
      pillSet: label => `${label} ma'set`,
      pillUnset: label => `${label} ti ma'set`,
      fullConfig: 'Konfigurasion kompleto…'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Software rendering aktibo — remote display detekta (${reason}). GPU acceleration disable para i-evita flickering.`
  },
  skills: {
    tabSkills: 'Håbilidåt',
    tabToolsets: 'Ferramienta',
    tabMcp: 'MCP',
    tabHub: 'Esplora Hub',
    all: 'Todu',
    searchSkills: 'Buska håbilidåt...',
    searchToolsets: 'Buska ferramienta...',
    refresh: 'Refreska håbilidåt',
    refreshing: 'Refreskando håbilidåt',
    loading: 'Kargando kapasidad...',
    noSkillsTitle: "Ti ha' håbilidåt",
    noSkillsDesc: 'Intenta buska mas amplo o kategoria difirente.',
    noToolsetsTitle: "Ti ha' konhunto ferramienta",
    noToolsetsDesc: 'Intenta buska mas amplo.',
    noDescription: "Ti ha' deskripsion.",
    configured: 'Kunfigurådu',
    needsKeys: 'Nisisita ki',
    visionModelHint:
      "Usa i Vision i kunfigurasion modelu auxiliare-mu — i modelu na gaige imagen i pinile' giya iya, ti kada proveedor giya iya.",
    visionModelLink: 'Pili i modelu Vision gi Settings → Models',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} na grupun ramienta ma'aktiba`,
    configureToolset: label => `Na'listo ${label}`,
    toggleToolset: label => `Na'aktibu/puno' i grupun ramienta ${label}`,
    skillsLoadFailed: 'Ti manmaolek i skills para u karga',
    toolsetsRefreshFailed: 'Ti manmaolek i toolsets para u refrés',
    skillEnabled: 'Habilita i skill',
    skillDisabled: 'Desabilita i skill',
    toolsetEnabled: 'Habilita i toolset',
    toolsetDisabled: 'Desabilita i toolset',
    appliesToNewSessions: name => `Ma'aplika ${name} gi nuebu na sesion siha.`,
    failedToUpdate: name => `Ti siña marenueba ${name}`,
    sortMostUsed: 'Mas usa',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Mas usa',
    sortLeastUsedAsc: '↑ Menos usa',
    enableAll: 'Habilita todo',
    disableAll: 'Desabilita todo',
    disableUnused: 'Desabilita ti usa',
    bulkUpdated: count => `Ma na'nuebu ${count} ${count === 1 ? 'item' : 'items'} para i nuebu na sesion.`,
    bulkNoChange: "Tåya' para kambia.",
    usageCount: count => `ma'usa ${count}×`,
    provenance: {
      agent: 'Ininengge',
      bundled: 'Nåna',
      hub: 'Sentro'
    },
    emptyNoneFound: noun => `Tåya' ${noun} masodda'`,
    emptyNothingMatches: query => `Tåya' parehu yan “${query}”.`,
    emptyNoneAvailable: noun => `Ti guaha ${noun} pa.`,
    changesApplyNewSessions: "I manmaipe' aplika para i nuebo sesion.",
    skillUpdated: "Habilidad na'fresko",
    edit: 'Atfidit',
    archive: 'Arkibo',
    skillArchivedTitle: 'Habilidad arkibado',
    skillArchivedMessage: 'Restorable gi openamer curator restore.',
    hub: {
      searchPlaceholder: 'Båska i skill hub',
      search: 'Båska',
      searching: 'Båska...',
      connectingHubs: 'Konekta gi skill hubs...',
      connectedHubs: 'Hubs na konekta:',
      featured: 'Habilidad na destakado',
      landingHint:
        'Båska i hub para u fanmåta skills na installable ginen i opisial na index, GitHub, yan community sources.',
      noResults: 'Tai skills na match na mafañågo gi hub.',
      resultCount: (count, ms) => `${count} resulta${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Munhåyan i tiempo: ${sources}`,
      installed: 'Instalado',
      install: 'Instala',
      installing: 'Instalando...',
      uninstall: 'Desinstala',
      uninstalling: 'Desinstalando...',
      updateAll: 'Actualisa instalado',
      updating: 'Atualisando...',
      preview: 'Prebista',
      scan: 'Eskanea',
      scanning: 'Eskaneando...',
      close: 'Sera',
      files: 'Archibu',
      noReadme: "Este na skill tåya' prebisian SKILL.md.",
      trust: {
        builtin: 'binådu',
        trusted: 'konfiådo',
        community: 'komunidåt'
      },
      verdictSafe: 'Seguru',
      verdictCaution: 'Kautela',
      verdictDangerous: 'Peligruso',
      policyAllow: 'Installa permitidu',
      policyAsk: 'Ribisa antes de installa',
      policyBlock: 'Installa blokea gi polisia',
      findings: count => `${count} sinedda'${count === 1 ? '' : 's'}`,
      noFindings: "Tåya' enkontra gi seguru.",
      installStarted: name => `Ma'instala ${name}...`,
      uninstallStarted: name => `Makita ${name}...`,
      updateStarted: 'Atualisando skill na installa...',
      actionFailed: 'Aksion skill falhådo',
      actionLog: 'Log aksion',
      loadFailed: 'Hubet hinasso ti manmaolek i karga',
      previewFailed: 'Prebista hinasso ti manmaolek',
      scanFailed: 'Eskaneo seguru ti manmaolek',
      searchFailed: 'Busqueda hub ti manmaolek'
    },
    tabPlugins: 'Plugin',
    searchPlugins: 'Buska plugin...',
    pluginsCount: n => `${n} na'hålom`,
    pluginsEmptyTitle: 'Håya plugin',
    pluginsEmptyDesc: "Instala uno guma' yan Git repository — plugin para agent nai'na håya hasta na enable.",
    pluginsNoMatch: 'Håya plugin yan i buska',
    pluginsLoadFailed: 'Håya load plugin',
    pluginsInstall: 'Inståla',
    pluginsInstallOk: name => `Plugin "${name}" ya instala`,
    pluginsInstallFailed: 'Håya instala',
    pluginsInstallPlaceholder: 'owner/repo o https://github.com/owner/repo',
    pluginsRescan: 'Buska nuebu',
    pluginsRescanFailed: 'Håya rescan',
    pluginsStatusDisabled: 'desablita',
    pluginsStatusEnabled: 'enablita',
    pluginsSearchFailed: 'Håya buska GitHub',
    pluginsDiscoverAction: query => `Buska GitHub para "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} na repositorio ni ma-tag openamer-plugin para "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Håya na GitHub para "${query}" — i buska buska håya repositories yan i openamer-plugin topic, yan i unauthenticated GitHub search rate limited. Instala exact owner/repo guma'.`,
    pluginsStatusInactive: 'ti aktibu',
    pluginsToggleFailed: 'Håya change plugin state'
  },
  starmap: {
    title: 'Grafiku Memoria',
    subtitle: (nodes, clusters) => `${nodes} habilidåt gi ${clusters} kategoria`,
    close: 'Sera grafiku memoria',
    refresh: 'Rifreska',
    memory: 'Memoria',
    filterAll: 'Todo',
    filterUsed: 'Usao',
    filterLearned: 'Inaprende',
    viewGraph: 'Grafiku',
    loadFailed: 'Ti siña karga grafiku memoria',
    loading: 'Kargando…',
    emptyTitle: "Tåya' inaprende pa'go",
    emptyDesc: "Yanggen OpenAmer mamaila hinasso yan memoria para i che'cho'-mu, maaparese akí.",
    share: 'Komparti mapa',
    shareHint:
      "Kopia i kodigu para komparti este na mapa, yan yanggen un pega u karga. Inakluye ha' layout, ti i memoria yan tinigu hinasso-mu.",
    shareTitle: 'Importa / eksporta mapa',
    sharePlaceholder: 'Pega kodigu mapa…',
    copy: 'Kopiya kodigo mapa',
    copied: 'Kopiådo!',
    importMap: 'Importa mapa',
    importBtn: 'Karga',
    importEmpty: 'Pega kodigo mapa para kargaña.',
    importSuccess: nodes => `Makarga un mapa yan ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'importådo nga mapa',
    resetToMine: 'Bira i mapå-hu'
  },
  agents: {
    close: 'Sera agentis',
    title: 'Fåhan tråku',
    subtitle: 'Actividad subagent bibi para i turno presente.',
    emptyTitle: "Tåya' subagent bibi",
    emptyDesc: "Yanggen un turno delega che'cho', i man anak agentis estream i progresu-ñiha equi.",
    running: 'Korre',
    failed: 'Falhådo',
    done: 'Maolek',
    streaming: 'Estreando',
    files: 'Archibus',
    moreFiles: count => `+${count} más na atkibu`,
    delegation: index => `Delegasion ${index}`,
    workers: count => `${count} trabiadot`,
    workersActive: count => `${count} aktibu`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktibu`,
    failedCount: count => `${count} ti manma'kumple`,
    toolsCount: count => `${count} ramienta`,
    filesCount: count => `${count} na atchibu`,
    updatedAgo: age => `Mana'nuebu ${age}`,
    ageNow: 'ora',
    ageSeconds: seconds => `${seconds} na segundu antes`,
    ageMinutes: minutes => `${minutes} na minutu antes`,
    ageHours: hours => `${hours} na ora antes`,
    ageDays: days => `${days} na ha'åni antes`,
    durationSeconds: seconds => `${seconds} na segundu`,
    durationMinutes: (minutes, seconds) => `${minutes} na minutu ${seconds} na segundu`,
    tokens: value => `${value} na pedåsun tinige'`
  },
  commandCenter: {
    close: 'Sera sentron kommandå',
    paletteTitle: 'Paleta kommandå',
    back: 'Huli',
    searchPlaceholder: 'Biska sesion, bista, yan åksion',
    goTo: 'Fatto',
    goToSession: 'Fatto gi sesion',
    branches: 'Ramå',
    commands: 'Orden',
    startInBranch: branch => `Nuebu na kuentos gi ${branch}`,
    commandCenter: 'Sentron Orden',
    appearance: 'Ginen',
    settings: 'Settit',
    changeTheme: 'Chånje tema',
    changeColorMode: 'Chånje modon kolot…',
    pets: {
      title: "Gå'ga'",
      placeholder: "Biska gå'ga'…",
      loading: 'Kargando galeria petdex…',
      error: 'Ti un alåguan i galeria petdex.',
      staleBackend: "Riståt OpenAmer para uuså gå'ga' — i backend månte åntes de este na fitfot.",
      empty: "Ti i gå'ga' måtch.",
      turnOff: 'Apåga',
      turnOn: 'Prende',
      installed: 'Instalådo',
      generatedTag: 'Ma håna',
      adoptFailed: 'Ti siña adopta ese na patgon.',
      toggleFailed: 'Ti siña toggla i patgon.',
      noneAvailable: "Tåya' patgon disponibble — pilia yu' gi anåo' para install."
    },
    generatePet: {
      title: 'Håna patgon',
      placeholder: 'Deskribe patgon para generå…',
      promptHint: 'Tekla deskripcion, lao press Enter para draft kuåtro looks.',
      readyHint: 'Press Enter para draft kuåtro looks ginen i deskripcion-mu.',
      generate: 'Generå',
      generating: 'Generåndo…',
      retry: 'Inentåsi nuébo',
      hatch: "Puka'",
      spawning: "Mana'huyong…",
      hatching: "Puka' i patgon-mu…",
      hatchingSub: 'Dångkulu i buente…',
      hatched: "Ma puka'!",
      hatchRow: (_state, done, total) => `Madibubuha i kuådru ${done} gi ${total}…`,
      hatchComposing: 'Junta i parte…',
      hatchSaving: 'Casi månu…',
      namePlaceholder: "Nå'an i patgon-mu",
      staleBackend: 'Atkisa OpenAmer para generå patgon.',
      backgroundHint: "Un tungo' este — OpenAmer para notifika hao yanggen måtto.",
      slowProviderHint: "Este chule' minuttos",
      remix: "Na'dåña' ta'lo",
      remixConfirmTitle: 'Meksa este na finatto?',
      remixConfirmBody: "Este generå nuebu na drafts uså este komu start. Chule' minuttos.",
      genericError: 'Generasion falla — intentå nuebu yan pili un suguerensia.',
      referenceImageTooLarge: 'Imahe referensia måtai. Usa guåhu 16 MB.',
      referenceImageInvalid: 'Ti måpos lee este imahe referensia. Intentå PNG, JPG, WebP, yan GIF.',
      adopt: 'Adopta',
      startOver: 'Komiensa nuebu'
    },
    installTheme: {
      title: 'Inståla tema…',
      pageTitle: 'Inståla tema',
      placeholder: 'Biska i VS Code Marketplace...',
      loading: 'Biska i Marketplace...',
      error: 'Ti måpos alikansa i Marketplace.',
      empty: "Tåya' tema na matcha.",
      install: 'Inståla',
      installing: 'Instålåndo...',
      installed: 'Instålådo',
      installs: count => `${count} na ininstala`
    },
    settingsFields: 'Kampon settings',
    mcpServers: 'MCP servet',
    archivedChats: 'Chåtk arkibådu',
    sections: {
      maintenance: 'Mantenensia',
      sessions: 'Sesion',
      system: 'Sistema',
      usage: 'Usu'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostika, backup, kuradot, yan datos memoria',
      sessions: 'Biska yan maneha sesion',
      system: 'Eståtus, log, yan accion sistema',
      usage: 'Token, gastu, yan aktividat hinengge gi tiempo'
    },
    nav: {
      newChat: {
        title: 'Sesion nuebu',
        detail: 'Kumomiensa sesion nuebu'
      },
      settings: {
        title: 'Settíng',
        detail: 'Konfigura OpenAmer desktop'
      },
      skills: {
        title: 'Kapasidåt',
        detail: 'Hinengge, herramenta, yan MCP servet'
      },
      messaging: {
        title: 'Mensåhe',
        detail: 'Set up Telegram, Slack, Discord, yan mas'
      },
      artifacts: {
        title: 'Artefåktu',
        detail: "Bråusa output hina'hasso"
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel sesion',
        detail: 'Búsca, pin, yan maneha i sesion'
      },
      system: {
        title: 'Panel sistema',
        detail: 'Estatús gateway, log, restart/aktualisa'
      },
      usage: {
        title: 'Panel uso',
        detail: 'Token, gastu, yan aktividat skill'
      }
    },
    providerNavigate: 'Nabigåt',
    providerSessions: 'Sesion',
    refresh: 'Refreska',
    refreshing: 'Refreskando...',
    noResults: 'Ti ha encontra resulta na match.',
    pinSession: 'Pin sesion',
    unpinSession: 'Unpin sesion',
    exportSession: 'Eksporta sesion',
    deleteSession: 'Elimina sesion',
    noSessions: 'Ti ai sesion åguon.',
    gatewayRunning: "Gateway messaging tumutungo'",
    gatewayStopped: 'Gateway messaging parao',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktibu na sesion ${count}`,
    restartGateway: 'Riståt gateway',
    gatewayRestartFailed: 'Restart gateway falla.',
    updateOpenAmer: 'Fåhan OpenAmer',
    actionRunning: "Agupa'",
    actionDone: 'Måtto',
    actionFailed: "Mala'eg",
    actionStartedWaiting: "Akchion kumientu, agachå cho'gue status...",
    loadingStatus: 'Kargando status...',
    recentLogs: 'Log nu håfa na tiempo',
    noLogs: "Tåya' log kargado pa'go.",
    days: count => `${count} diha`,
    statSessions: 'Sesion',
    statApiCalls: 'Llamada API',
    statTokens: 'Token entra/sale',
    statCost: 'Kostu estimådu',
    actualCost: cost => `magahet ${cost}`,
    loadingUsage: 'Kargando uso...',
    noUsage: period => `Tåya' ma'usa gi uttimo na ${period} diha.`,
    retry: 'Intentå nuebu',
    dailyTokens: 'Token kada dia',
    input: 'Entrada',
    output: 'Salida',
    noDailyActivity: "Tåya' aktividåt kada dia.",
    topModels: 'Modello primet',
    noModelUsage: "Tåya' uso modello pa'go.",
    topSkills: "Hinengge' na tiningo'",
    noSkillActivity: "Ti håye aktividåt tiningo' annai.",
    actions: count => `${count} na aksion`,
    logFile: 'Archibu log',
    logLevel: 'Nibel',
    logSearchPlaceholder: 'Filtru linian log...',
    maintenance: {
      runOps: 'Diagnostika',
      doctor: 'Korre diagnostika',
      doctorDesc: 'Chekio saluda instalasion, konfigurasion, yan proveedor',
      securityAudit: 'Odit sekurosidåt',
      securityAuditDesc: "Eskanea konfigurasion yan tiningo' para i settings rischioso",
      backup: 'Fafatinas backup',
      backupDesc: "Zip konfigurasion, recuerdo, tiningo', yan sesion",
      debugShare: 'Debug na kompartision',
      debugShareDesc: 'Karga un reporte redaktao + log, fåhan link kompartible (auto-borrar gi 6h)',
      debugShareRunning: 'Karga reporte debug...',
      debugShareLinks: 'Komparti link',
      debugShareFailed: 'Falla debug kompartision',
      copyLink: 'Kopia link',
      linkCopied: 'Link kopiao',
      curator: "Kurador tiningo'",
      curatorDesc: 'Ribiun fonggue na arkibui i skills mafañågu agent na esta måtai',
      curatorPaused: 'Pausa',
      curatorActive: 'Ativo',
      curatorDisabled: 'Desablita',
      curatorLastRun: when => `Uttimo na pina'andar ${when}`,
      curatorNeverRan: "Ti na'corre nunka",
      pause: 'Pausa',
      resume: 'Kontinua',
      runNow: 'Corre ora',
      memoryData: 'Dåtus memoria',
      memoryDataDesc: 'Archibos memoria built-in na inyektådo gi kada sesion',
      memoryProvider: name => `Aktibu na manå'i: ${name}`,
      builtinMemory: "na'chong",
      memoryFile: 'Memoria agent (MEMORY.md)',
      userFile: 'Perfil usuario (USER.md)',
      bytes: size => size,
      empty: 'Fokkå',
      resetMemory: 'Reseta memoria',
      resetUser: 'Reseta perfil',
      resetAll: 'Reseta dos',
      resetConfirm: target => `Na'suha ${target}? Ti siña ma'uli' ta'lo.`,
      resetDone: files => `Masuha ${files}.`,
      resetFailed: 'Reseta memoria falla',
      actionStarted: name => `${name} matutuhon — inaatan i uttimo na rejistru...`,
      actionFailed: name => `Ti siña matutuhon ${name}`,
      running: 'Corriendo...',
      viewLog: 'Log akkion'
    }
  },
  messaging: {
    search: 'Bibitka mensahi...',
    loading: 'Kargando plattaforman mensahi...',
    loadFailed: 'Ti mankargå i plattaforman mensahi',
    states: {
      connected: 'Konektådo',
      connecting: 'Konekta',
      disabled: 'Desabilitådo',
      fatal: "Mala'echu",
      gateway_stopped: 'Pâra i gateway mensahi',
      not_configured: 'Nisisita setop',
      pending_restart: 'Nisisita reinisia',
      retrying: 'Intentå nuebu',
      startup_failed: 'Ti måpos inisio'
    },
    unknown: 'Deskonosido',
    hintPendingRestart: "Reinisia i gateway ginen status bar para aplika este na chenchule'.",
    hintGatewayStopped: 'Kumienza i gateway ginen status bar para konekte.',
    credentialsSet: 'Kredensiales establesido',
    needsSetup: 'Nisisita setop',
    gatewayStopped: 'Pâra i gateway mensahi',
    getCredentials: 'Hasso i kredensiales-mu',
    openSetupGuide: 'Abri giyan setop',
    required: 'Nesesåriu',
    recommended: 'Rekomendådu',
    advanced: count => `Avansao (${count})`,
    noTokenNeeded: "Este na plåtforma ti nesesita un token åki. Usa i guia setop på'go, mås habilita abåho.",
    enabled: 'Habilitådu',
    disabled: 'Deshabilitådu',
    unsavedChanges: 'Kambion ti inalåhen',
    saving: 'Inalåhen...',
    saveChanges: 'Inalåhen i kambion',
    saved: 'Inalåhen',
    replaceValue: 'Remplasa balor åhu',
    openDocs: 'Åbre i dokuments',
    clearField: key => `Na'gasgas ${key}`,
    enableAria: name => `Na'funksiona ${name}`,
    disableAria: name => `Na'para ${name}`,
    platformEnabled: name => `Mana'funksiona ${name}`,
    platformDisabled: name => `Mana'para ${name}`,
    restartToApply: 'Este na kambion måta efeto despues reinisia i gateway.',
    setupSaved: name => `Mana'såfo i ina'reglon ${name}`,
    restartToReconnect: 'Nuebo kredensiales måta efeto despues reinisia i gateway.',
    keyCleared: key => `Mana'gasgas ${key}`,
    setupUpdated: name => `Mana'nuebu i ina'reglon ${name}.`,
    failedUpdate: name => `Ti siña mana'nuebu ${name}`,
    failedSave: name => `Ti siña mana'såfo ${name}`,
    failedClear: key => `Ti siña ma na'gasgas ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token bot',
        help: 'Fafåhan un bot kon @BotFather, mås pega i token na påra u dagi.',
        placeholder: 'Pega token bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID usuario Telegram permitidu',
        help: 'Rekomendådu. ID numeriko separådu kon koma ginen @userinfobot. Siña ti, gaige DM i bot-mu.'
      },
      TELEGRAM_PROXY: {
        label: 'URL Proxy',
        help: "Nesesåriu på'go na redes on bloqueådu Telegram."
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token bot',
        help: 'Fafåhan i aplikasion gi Discord Developer Portal, añade i bot, lao pegue i token-ña.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID usuario Discord nga maolek',
        help: "Rekomendådo. ID usuario Discord nga ma'separa gi koma."
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Estilon rispeta',
        help: 'primero, todo, yan off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Fansin todo usuario Discord',
        help: 'Desarrollo guiya. Yanggen berdåt, todu taotao måta DM i bot sin allowlist.'
      },
      DISCORD_HOME_CHANNEL: {
        label: "ID channel gima'",
        help: 'Channel annai i bot måta un ufresen mensåhe proaktibo (salida cron, recordatorio).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: "Nå'an channel gima'",
        help: "Nå'an display para i channel gima' gi logs yan salida status."
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Fansin todo usuario iMessage',
        help: 'Yanggen berdåt, brinka i allowlist BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Fansin todo usuario Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: "Channel gima'"
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Fansin todo usuario QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: "QQ channel gima'",
        help: 'Channel o grupo default para entrega cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: "Nå'an QQ channel gima'"
      },
      SLACK_BOT_TOKEN: {
        label: 'Token bot Slack',
        help: 'Usa i token bot ginen OAuth & Permissions despues di install i Slack app-mu.',
        placeholder: 'Pega i Slack bot token'
      },
      SLACK_APP_TOKEN: {
        label: 'Token app Slack',
        help: 'Usa i token app-level na nesesario para Socket Mode.',
        placeholder: 'Pega i Slack app token'
      },
      SLACK_ALLOWED_USERS: {
        label: "IDs usuario Slack na ma'autorisa",
        help: 'Rekomendado. User IDs Slack na separa gi koma.'
      },
      MATTERMOST_URL: {
        label: 'URL serbidot',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: "IDs usuario na ma'autorisa",
        help: 'Rekomendado. User IDs Mattermost na separa gi koma.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token aksesu'
      },
      MATRIX_USER_ID: {
        label: 'ID usuario bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: "IDs usuario Matrix na ma'autorisa",
        help: 'Rekomendado. User IDs na separa gi koma gi format @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL bridge Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: "URL di un signal-cli REST bridge na ta'lo."
      },
      SIGNAL_ACCOUNT: {
        label: 'Numru telefonu',
        help: 'I numiru rahistrau gi signal-cli bridge-mu.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Signal users maolek',
        help: 'Rikumendau. Signal identifiers pinipisi gi koma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Habilita WhatsApp bridge',
        help: "Set otomatiku gi toggle annai. Biha salungu a'gang un tungo' na un nisisita."
      },
      WHATSAPP_MODE: {
        label: 'Modo bridge'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'WhatsApp users maolek',
        help: 'Rikumendau. Numiru telefonu pat WhatsApp IDs pinipisi gi koma.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Biska webhooks...',
    loading: 'Kargando webhooks...',
    loadFailed: 'Webhooks ti mankarga',
    subscriptions: (count: number) => `Suskripsion siha (${count})`,
    hint: 'Subscription changes hot-reload yanggen receiver taiguihe. Disabled subscriptions rechasa incoming events.',
    empty: "Ti i webhook subscriptions pa'go.",
    disabledTitle: 'Resibidor webhook disabilita',
    disabledBody:
      "Webhooks i gateway platform-ñiha. Habilita akí para un aseptar incoming HTTP events; chat channels nisisita gui' ya un subscription entraga para Telegram, Discord, Slack, pat otro channel.",
    enable: 'Habilita webhooks',
    enabling: 'Habilitando...',
    enabled: (name: string) => `Ma'aktiba: "${name}"`,
    disabled: (name: string) => `Ma'desaktiba: "${name}"`,
    enableRow: 'Habilita',
    disableRow: 'Desabilita',
    delete: 'Kåtta',
    deleting: "Chumule'...",
    deleted: "Webhook chule'",
    deleteTitle: "Chule' webhook",
    deleteDescPrefix: "Ii mamopble para chule' gi ginen",
    deleteDescSuffix: '. Ti siña un deshace.',
    deleteFailed: (name: string) => `Ti siña ma na'suha "${name}"`,
    toggleFailed: (name: string) => `Ti siña ma na'nuebu "${name}"`,
    newSubscription: 'Nuebo suscripcion',
    restarting: 'Gateway manrestart...',
    restartNeeded: 'Webhooks manmanana, lao nisisita restart an gateway antis para u manonline an receiver.',
    restartGateway: 'Riståt gateway',
    restartingGateway: 'Manrestart...',
    restartFailed: (detail: string) => `Ti siña ma tutuhon ta'lo i puentan koneksion${detail}`,
    enabledRestarting: 'Webhooks manmanana; gateway manrestart...',
    all: '(todo)',
    deliverOnly: 'entrega guiya',
    createdTitle: 'Suscripcion mafañågu',
    createdSecretHint: 'Kopia an secret ora — un biaha guiya maestra.',
    webhookUrl: 'URL webhook',
    secretOnce: 'Secret (maestra un biaha)',
    done: 'Maolek',
    fieldName: "Nå'an",
    fieldNamePlaceholder: 'pot ehemplu, github-push',
    fieldDescription: 'Deskripsion',
    fieldDescriptionPlaceholder: 'Håfa na ginagawa i webhook este (opsional)',
    fieldEvents: 'Eventus',
    fieldEventsPlaceholder: 'koma-separado, biha bazio para todus',
    fieldSkills: 'Habilidåt',
    fieldSkillsPlaceholder: 'koma-separado na nånan habilidåt (opsional)',
    fieldDeliver: 'Entrega para',
    fieldDeliverOnly: 'Entrega payload nene',
    fieldPrompt: 'Prompta',
    fieldPromptPlaceholder: 'Instruksion para i agent kuåndo i webhook este dispåra (opsional)',
    nameRequired: 'Nåne nesesario',
    create: 'Hånao',
    creating: 'Hånao...',
    created: 'Ma hånao',
    createFailed: (detail: string) => `Ti siña mafa'tinas: ${detail}`,
    copy: 'Kopia',
    deliverOptions: {
      log: 'Rehistro',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imel',
      github_comment: 'Kommentario GitHub'
    }
  },
  profiles: {
    close: 'Sere perfiles',
    nameHint: 'Letras minuskulo, dijito, hyphen, yan underscore. Debe kumientu kon letra o dijito.',
    title: 'Perfil',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Biska perfil...',
    loading: 'Karga perfil...',
    newProfile: 'Perfil nuebu',
    allProfiles: 'Todo perfil',
    showAllProfiles: 'Mustra todo perfil',
    switchToProfile: name => `Tulaika guatu gi ${name}`,
    manageProfiles: 'Maneha perfil…',
    actionsFor: name => `Aksion siha para ${name}`,
    color: 'Kolot…',
    colorFor: name => `Kulót para ${name}`,
    setColor: color => `Pega i kulót ${color}`,
    autoColor: 'Automátiko',
    noProfiles: "Ti i perfil pa'go.",
    selectPrompt: "Pilih perfil para un li'e' i detalye-ña.",
    refresh: 'Refreska perfil',
    refreshing: 'Refreskando perfil',
    default: 'defecto',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'Entotno',
    defaultBadge: 'Defecto',
    rename: "Kambia nå'an",
    renameMenu: "Kambia nå'an…",
    editSoul: 'Fafaisen SOUL.md…',
    copySetup: 'Kopia setåt',
    copying: 'Kopiando...',
    modelLabel: 'Modelo',
    skillsLabel: 'Håbilidåt',
    notSet: 'Ti i set',
    soulDesc: 'I system prompt yan i persona instruksiones na horneådo gi i profile este.',
    soulOptional: 'opcional',
    soulPlaceholder: mode => `I finaisen i sistema / personalidåt para esti na profilu.
Na'suha para u ma'usa i ${mode} yanggen tåya' pinili.`,
    soulPlaceholderCloned: 'klonådo',
    soulPlaceholderEmpty: "tåya'",
    unsavedChanges: "Kambion ti na'salba",
    loadingSoul: 'Karga SOUL.md...',
    emptySoul: "SOUL.md tåya' — kumientu ma'eskrive i persona...",
    saving: 'Salba...',
    saveSoul: 'Salba SOUL.md',
    deleteTitle: 'Råsa profile?',
    deleteDescPrefix: 'Este un råsa',
    deleteDescMid: 'yan un såkkan i',
    deleteDescSuffix: 'direktorio. Ti siña un bålika.',
    deleting: 'Råsa...',
    createDesc: 'I profiles independent OpenAmer environment: config, håbilidåt, yan SOUL.md na ågang.',
    nameLabel: "Nå'an",
    cloneFrom: 'Klon di',
    cloneFromNone: "Tåya' (blanco)",
    cloneFromDesc: "Kopian i config, skills, yan SOUL.md ginen i pinile' na source profile.",
    cloneFromDefault: 'Klona ginen default',
    cloneFromDefaultDesc: 'Kopian i config, skills, yan SOUL.md ginen i default profile-mu.',
    invalidName: hint => `Ti bali na nå'an. ${hint}`,
    nameRequired: "Nesesårio i na'an.",
    creating: 'Håtsa...',
    createAction: 'Håtsa profile',
    renameTitle: "Chångi na'an profile",
    renameDescPrefix: "I chångi na'an na'updeta i profile directory yan siña hu wrapper scripts gi",
    renameDescSuffix: '.',
    newNameLabel: "Sågu na'an",
    renaming: "Chångi na'an...",
    created: 'Profile måtsa',
    renamed: "Profile chångi na'an",
    deleted: 'Profile delete',
    setupCopied: 'Setup command kopia',
    soulSaved: "SOUL.md na'gåu",
    failedLoad: "Tåya' måtsa load profiles",
    failedDelete: "Tåya' måtsa delete profile",
    failedCopy: "Tåya' måtsa kopia setup command",
    failedLoadSoul: "Tåya' måtsa load SOUL.md",
    failedSaveSoul: 'Ti guinifika i SOUL.md',
    failedCreate: 'Ti guinifika i profile',
    failedRename: 'Ti guinifika i rinenombra profile'
  },
  cron: {
    close: 'Säre i cron',
    title: 'Trabåhu na agendådu',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Båska i cron jobs...',
    loading: 'Kargando i cron jobs...',
    states: {
      enabled: 'habilitådu',
      scheduled: 'agendådu',
      running: 'korriendo',
      paused: 'pausådu',
      disabled: 'deshabilitådu',
      error: 'errer',
      completed: 'kompleto'
    },
    deliveryLabels: {
      local: 'Este na desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imeil'
    },
    scheduleLabels: {
      daily: 'Cadadia',
      weekdays: 'Dias laborable',
      weekly: 'Semanal',
      monthly: 'Mensual',
      hourly: 'Kada ora',
      'every-15-minutes': 'Kada 15 minuttos',
      custom: 'Kostumbre'
    },
    scheduleHints: {
      daily: 'Kada dia a las 9:00 AM',
      weekdays: 'Lunes håsta Biernes a las 9:00 AM',
      weekly: 'Kada Lunes a las 9:00 AM',
      monthly: 'I primet dia kada mes a las 9:00 AM',
      hourly: 'I prinsepio kada ora',
      'every-15-minutes': 'Kada 15 minuttos',
      custom: 'Sintaks Cron yan lengguahi natural'
    },
    days: {
      '0': 'Domingo',
      '1': 'Lunes',
      '2': 'Måttes',
      '3': 'Métkoles',
      '4': 'Huebes',
      '5': 'Biernes',
      '6': 'Såbalu',
      '7': 'Domingo'
    },
    dayFallback: value => `diha ${value}`,
    everyDayAt: time => `Kada diha gi ${time}`,
    weekdaysAt: time => `Gi dihan macho'cho' siha gi ${time}`,
    everyDayOfWeekAt: (day, time) => `Kada ${day} gi ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Kada mes gi diha ${dayOfMonth} gi ${time}`,
    topOfHour: 'I prinsepio kada ora',
    everyHourAt: minute => `Kada ora gi :${minute}`,
    newCron: 'Nuebu cron',
    emptyDescNew:
      "Agenda un prompt gi cron expression. OpenAmer hao na'fanmalago yan entraga i resulta gi lugat hao pumili.",
    emptyDescSearch: 'Intentå un buskeda mas amplo.',
    emptyTitleNew: "Tåya' agendådo na trabåhu ånu",
    emptyTitleSearch: "Tåya' match",
    last: 'Ultimo:',
    next: 'Siguiente:',
    noRuns: "Tåya' korrida ånu",
    manage: 'Maneha',
    showRuns: 'Mustra i korrida',
    hideRuns: 'Aguf i korrida',
    runHistory: 'Istoria korrida',
    actionsFor: title => `Aksion siha para ${title}`,
    actionsTitle: 'Aksion cron job',
    resume: 'Riesume cron',
    pause: 'Pausa cron',
    resumeTitle: 'Riesume',
    pauseTitle: 'Pausa',
    triggerNow: 'Despacha ahurao',
    edit: 'Fafaisen cron',
    deleteTitle: 'Elimina cron job?',
    deleteDescPrefix: 'Este ha elimina',
    deleteDescSuffix: "permanentemente. Para i fumogon iya'.",
    deleting: 'Hinasso...',
    resumed: "Cron na hulo'",
    paused: 'Cron na para',
    triggered: 'Cron na despacha',
    deleted: 'Cron na hinasso',
    created: "Cron na fa'guåguan",
    updated: 'Cron na atbot',
    failedLoad: 'Måtai i carga cron jobs',
    failedUpdate: 'Måtai i atbot cron job',
    failedTrigger: 'Måtai i despacha cron job',
    failedDelete: 'Måtai i hinasso cron job',
    failedSave: "Måtai i na'guåguan cron job",
    editTitle: 'Atbot cron job',
    createTitle: 'Såguan cron job',
    editDesc: 'Atbot i schedule, prompt, yan delivery target. I manatbot aplika gi próssimu run.',
    createDesc:
      'Agenda i prompt para u korre automaticamente. Usa cron syntax yan natural phrase komu "kada 15 minuttos".',
    nameLabel: "Nå'an",
    namePlaceholder: 'Informa i almåne',
    promptLabel: 'Prompta',
    promptPlaceholder: "Resumen i Slack threads hu unread yan email yu' ni top 5...",
    frequencyLabel: 'Frekuensia',
    deliverLabel: 'Entrega para',
    deliverNeedsHomeChannel: 'Sette un home channel primero',
    modelLabel: 'Modelo',
    modelDefault: 'Default (modelo global)',
    customScheduleLabel: 'Horario custom',
    customPlaceholder: '0 9 * * * yan dias laborable a las 9am',
    customHint: 'Expresion Cron, o frases komu "kada ora" o "dias laborable a las 9am".',
    optional: 'Opsional',
    promptRequired: 'Prompt required.',
    promptScheduleRequired: 'Prompt yan schedule required.',
    scheduleRequired: 'Schedule required.',
    scriptOnlyEditHint: 'Trabaho script-only (tai AI prompt). Job id:',
    saveChanges: 'Salba i cambios',
    createAction: "Fa'guaha cron",
    tabs: {
      jobs: 'Trabahus',
      blueprints: 'Planu'
    },
    blueprints: {
      tab: 'Planu',
      startFrom: 'Kumienza desde',
      custom: 'Kustom',
      subtitle: 'Automatision manmaolek',
      dialogDesc: 'Llenå i detaye yan agendå.',
      scheduleIt: 'Agendå',
      scheduling: 'Agendå...',
      scheduled: 'Blueprint agendå',
      loading: 'Kargå blueprint...',
      failedLoad: 'Ti måpos kargå blueprint',
      emptyTitle: 'Ti i blueprint disponible',
      emptyDesc: 'Ti i automation blueprint disponible gi este na backend.'
    },
    runOk: 'Maolek',
    runFailed: 'Fåhak'
  },
  artifacts: {
    search: 'Båska artifact...',
    refresh: 'Refreska artifact',
    refreshing: 'Refreskå artifact',
    indexing: 'Indekså artifact sesion resiente',
    tabAll: 'Todo',
    tabImages: 'Retrato',
    tabFiles: 'Documento',
    tabLinks: 'Link',
    noArtifactsTitle: "Ti måtungo' artifact",
    noArtifactsDesc: 'I retrato na mafañågu yan output dokumento para u aparese akí yanggen mafañågu sesion.',
    failedLoad: 'Ti måpos karga i artifacts',
    openFailed: 'Ti måpos buka',
    itemsImage: 'retrato',
    itemsLink: 'link',
    itemsFile: 'dokumento',
    itemsGeneric: 'objeta',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} gi ${total}`,
    goToPage: (itemLabel, page) => `Hånao gi ${itemLabel} påhina ${page}`,
    colTitleLink: 'Título i link',
    colTitleFile: "Nå'an",
    colTitleDefault: "Título / Nå'an",
    colLocationLink: 'URL',
    colLocationFile: 'Ruta',
    colLocationDefault: 'Lugåt',
    colSession: 'Sesion',
    kindImage: 'retrato',
    kindFile: 'dokumento',
    kindLink: 'Link',
    chat: 'Kuentos',
    copyUrl: 'Kopia i URL',
    copyPath: 'Kopia i ruta'
  },
  sidebar: {
    nav: {
      'new-session': 'Nuebu na sesion',
      skills: 'Kapacidad',
      messaging: 'Mensåhe',
      artifacts: 'Artefåktos'
    },
    searchAria: 'Buskar sesion',
    searchPlaceholder: 'Buskar sesion…',
    clearSearch: 'Limpiar buskeda',
    noMatch: query => `Tåya' sesion ni umaya yan “${query}”.`,
    results: 'Resulta',
    pinned: 'Pinne',
    sessions: 'Sesion',
    cronJobs: 'Trabihon cron',
    groupAriaGrouped: 'Mustra sesion komo un lista',
    groupAriaUngrouped: 'Grupu sesion gi workspace',
    showProjects: 'Mustra proyekto',
    showSessions: 'Mustra sesion',
    groupTitleGrouped: 'Desgrupu sesion',
    groupTitleUngrouped: 'Grupu gi workspace',
    allPinned: 'Todo akí pinne. Despinne un chåt para mustra gi recents.',
    shiftClickHint: 'Shift-click un chåt para pinne',
    noWorkspace: "Tåya' workspace",
    noProject: "Tåya' proyekto",
    projectEmpty: "Tåya' sesion åora",
    noSessions: 'Ti ai sesion hasta ora',
    projects: {
      sectionLabel: 'Proyekto',
      newButton: 'Nuebu na proyekto',
      createTitle: 'Nuebu na proyekto',
      createDesc: "Nå'an i lugåt trabihu yan ågang un na karpeta o mås.",
      renameTitle: "Fafaisen nå'an proyekto",
      addFolderTitle: 'Ågang karpeta',
      namePlaceholder: 'pot ehemplo, Skunkworks',
      foldersLabel: 'Mankarpeta',
      ideaLabel: 'Hinasso',
      ideaPlaceholder: 'Håfa este na proyekto? (guaha gi IDEA.md)',
      ideaGenerate: 'Fafatinas idea',
      ideaGenerating: 'Fafatinas…',
      ideaShuffle: 'Meskla plantilla',
      noFolders: 'Ti håye folder na ma añade.',
      addFolder: 'Añade folder',
      primaryBadge: 'primaria',
      removeFolder: "Chule'",
      create: 'Fafatinas',
      menu: 'Aksion proyecto',
      menuRename: 'Kambia chalan',
      menuAppearance: 'Apparensia',
      noColor: 'Sin kolot',
      menuAddFolder: 'Añade folder',
      menuSetActive: 'Sette activo',
      menuDelete: 'Kåtta',
      reveal: 'Mustra gi folder',
      copyPath: 'Kopia path',
      removeFromSidebar: 'Tago ginen sidebar',
      createFailed: 'Ti siña fafatinas proyecto',
      staleBackend:
        "Atotne i OpenAmer backend para fafatinas proyecto — i backend-mu ya'ña mas viejo ki i desktop app (Settings → Updates → Backend).",
      deleteConfirm: "Este chule' i proyekto na ginen OpenAmer. I fichas, git repos, yan worktrees manmanatungo.",
      startWork: 'Nuebu na worktree',
      newWorktreeTitle: 'Nuebu na worktree',
      newWorktreeDesc: "Nå'an i branch para este na worktree.",
      branchPlaceholder: 'p.e. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Båska i branches…',
      baseBranchNone: 'Tai branches na maolek',
      startWorkFailed: "Ti siña mafa' worktree",
      convertBranch: 'Konbierte un branch…',
      convertBranchTitle: 'Konbierte un branch',
      convertBranchDesc: "Abri i branches na ma-check-out, yan yanggen un na' worktree para un branch na libre.",
      convertBranchPlaceholder: 'Båska i branches…',
      convertBranchInstead: 'Konbierte un branch na eksiste',
      branchOpenExisting: 'abri',
      branchSwitchHome: "kambia gima'",
      branchCreateWorktree: 'nuebu na worktree',
      branchesLoading: 'Kargando i branches…',
      noBranches: 'Tai branches na maolek',
      removeWorktree: "Chule' i worktree",
      removeWorktreeFailed: "Ti siña chule' i worktree (uncommitted changes?)",
      removeWorktreeConfirm:
        "Tanggge gi git (chule' i direktorion worktree; i branch esta), yan tago i lane ginen i sidebar yan chule' i worktree gi disk.",
      removeWorktreeDirty:
        "I worktree este tinige' uncommitted changes. Force-remove (chule' i changes), yan tago i lane yan chule' gi disk.",
      forceRemove: "Na'suha ni fuetsa",
      enter: label => `Baba ${label}`,
      reorder: label => `Tulaika i inaregla ${label}`,
      toggle: label => `Tulaika i estådon i sesion ${label}`,
      back: 'Todo i proyekto'
    },
    newSessionIn: label => `Nuebu na sesion gi ${label}`,
    showMoreIn: (count, label) => `Na'annok ${count} mås gi ${label}`,
    loading: 'Kargando…',
    loadMore: 'Kargue más',
    loadCount: step => `Na'halom ${step} mås`,
    row: {
      pin: 'Pega',
      unpin: 'Despega',
      copyId: 'Kopia ID',
      export: 'Exporta',
      branchFrom: 'Rama',
      rename: "Nuebu na nå'an",
      archive: 'Arkibo',
      newWindow: 'Nuebu na bentana',
      hideTabBar: 'Tago i tab bar',
      openInNewTab: 'Abri gi nuebu na tab',
      openInSplit: 'Abri gi split',
      copyIdFailed: 'Ti siña kopia session ID',
      actionsFor: title => `Aksion siha para ${title}`,
      sessionActions: 'Accionen session',
      sessionRunning: 'Session correndo',
      needsInput: 'Nisisita i input-mu',
      waitingForAnswer: 'Espeta i respuesta-mu',
      finishedUnread: 'Mafånu — ti leido',
      backgroundRunning: "Tåska i atráz gaige' korre",
      handoffOrigin: platform => `Matågo' ginen ${platform}`,
      ownedByProfile: profile => `Prufilu: ${profile}`,
      renamed: 'Renombrao',
      renameFailed: 'Renombra ti måpos',
      renameTitle: 'Renombra sesion',
      renameDesc: "Na'i este na chat un titulu memorable. Deja båkung pa'go limpiå.",
      untitledPlaceholder: "Sesion tanå'an",
      untitledChat: id => `Kombetsasion ${id}`,
      ageNow: 'ora',
      ageDay: 'diha',
      ageHour: 'ora',
      ageMin: 'minutu'
    },
    dateDivider: {
      today: 'Mas dångkulu i dia',
      yesterday: 'Ayer',
      thisWeek: 'Mas dångkulu i semåna',
      lastWeek: 'Pasåo na semåna',
      thisMonth: 'Mas dångkulu i mes'
    }
  },
  composer: {
    message: 'Mensåhe',
    wakingProfile: profile => `Mamåmata ${profile}…`,
    placeholderStarting: 'Kumomiensa OpenAmer...',
    placeholderReconnecting: 'Rikonetando gi OpenAmer…',
    placeholderFollowUp: "Måna' sigidu",
    newSessionPlaceholders: [
      'Håfa ta fafatinas?',
      "Na'i si OpenAmer che'cho'",
      'Håfa gi hinassom?',
      "Na'klaru håfa nisisita-mu",
      "Håfa debi di ta cho'gue?",
      'Faisen maseha håfa',
      'Tutuhon ni un meta'
    ],
    followUpPlaceholders: [
      "Na'hanao otro mensåhi",
      "Na'halom mås infotmasion",
      "Na'mås klaru i ginagagao",
      'Håfa i sigiente?',
      "Kontinua ha'",
      "Na'adelanta mås",
      'Adåpta pat kontinua'
    ],
    startVoice: 'Kumientus konbersasion bós',
    queueMessage: 'Kola mensåhe',
    steer: 'Dirije i koriente na korida',
    stop: 'Para',
    send: "Måna'",
    speaking: 'Kumuentos',
    transcribing: 'Transkribiendo',
    thinking: 'Pensando',
    muted: 'Mutado',
    listening: "Menginge'",
    muteMic: 'Muta i mikrofono',
    unmuteMic: 'Desmuta i mikrofono',
    stopListening: "Para menginge' yan måna'",
    stopShort: 'Para',
    endConversation: 'Tåkte konbersasion bós',
    endShort: 'Tåkte',
    stopDictation: 'Para diktesion',
    transcribingDictation: 'Transkribiendo diktesion',
    voiceDictation: 'Diktesion Boses',
    speakReplies: 'Lee Respuesta Ni Manhoben',
    stopSpeakingReplies: 'Para I Lee Respuesta Ni Manhoben',
    lookupLoading: 'Buska…',
    lookupNoMatches: 'Tai Match.',
    lookupTry: 'Intenta',
    lookupOr: 'Yanggen',
    commonCommands: 'Kommandu Komun',
    hotkeys: 'Teklan atåho',
    helpFooter: 'Abri I Panel Kompleto · Backspace Para Hasso',
    commandDescs: {
      '/help': 'Lista Kompleto Na Kommandu + Hotkeys',
      '/clear': 'Kumienza Nu Sesion',
      '/resume': 'Kontinua I Sesion Pasao',
      '/details': 'Kontrolle Nivel Detaye Transkripsion',
      '/copy': 'Kopia Seleksion Yanggen Ultimo Mensahen Asistente',
      '/quit': 'Salida OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'Referensia Archivos, Kaddet, URLs, Git',
      'composer.slash': 'Paleta Kommandu Slash',
      'composer.help': 'Este Ayuda Rapido (Delete Para Hasso)',
      'composer.sendNewline': 'Envia · Shift+Enter Para Linea Fresko',
      'composer.sendQueued': "fanhåna i sigiente na turno na na'kue",
      'keybinds.openPanel': 'todo i atajos gi teclado',
      'composer.cancel': 'sara i popover · kansela i korrida',
      'composer.history': 'siklu i popover / istoria'
    },
    attachUrlTitle: 'Atotcha i URL',
    attachUrlDesc: "OpenAmer u fanule' i pachina yan u inklui gi konteksto para este na turno.",
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Inklui i URL komplito, e.e.',
    attach: 'Atotcha',
    queued: count => `${count} Sumåsaga gi liña`,
    queuedPaused: count => `${count} Sumåsaga gi liña — pumåra`,
    attachmentOnly: 'Turno atotcha-ña',
    emptyTurn: "Turno tåya'",
    attachments: count => `${count} nina'chetton${count === 1 ? '' : 's'}`,
    editingInComposer: 'Eedit gi kompositor',
    editingQueuedInComposer: "Eedit i turno na na'kue gi kompositor",
    queueEdit: 'Eedit',
    queueSendNext: 'Sigiente',
    queueSend: 'Fanhåna',
    queueDelete: 'Elimina',
    queueResume: 'Risumi',
    queueResumeTip: "Pausa gi Stop — risumi i fanhåna i turno na na'kue",
    queueStuckTitle: "Mensåhe na na'kue ti nafanhåna",
    queueStuckBody: "Un turno na na'kue måtai gi fanhåna. Guaha pao gi kue — intentå fanhåna nuebu.",
    previewUnavailable: 'Prebiha ti disponibli',
    previewLabel: label => `Atan finenana ${label}`,
    couldNotPreview: label => `Ti siña ma'atan finenana ${label}`,
    removeAttachment: label => `Na'suha ${label}`,
    dictating: 'Dikta',
    preparingAudio: 'Prisparando audio',
    speakingResponse: 'Chachare resonse',
    readingAloud: 'Lee gachong',
    themeSuggestions: 'Suhestión teman desktop',
    noMatchingThemes: 'Ti i teman ma match.',
    themeTryPre: 'Intenta',
    themeTryPost: '.',
    attachLabel: 'Adjunta',
    files: 'Archibu…',
    folder: 'Karpeta…',
    images: 'Ritratus…',
    pasteImage: 'Pega ritratu',
    url: 'URL…',
    promptSnippets: 'Snippets prompt…',
    tipPre: 'Pista: tipi',
    tipPost: 'para referensia archibu inline.',
    snippetsTitle: 'Snippets prompt',
    snippetsDesc: 'Pili prompt para start para put i composer.',
    dropFiles: 'Droppa archibu para adjunta',
    dropSession: 'Droppa para link este chat',
    snippets: {
      codeReview: {
        label: 'Ribisiu kodigu',
        description: 'Odit i finatacho para regresion, edge cases taitai, yan test taitai',
        text: 'Fafaisen para bug, regresion, yan test taitai'
      },
      implementationPlan: {
        label: 'Planu implementasion',
        description: 'Deskribí aprutse antis toka kodigu para diff focused',
        text: 'Fafaisen planu implementasion konciso antis kambia kodigu'
      },
      explainThis: {
        label: 'Eksplika este',
        description: 'Lako trese manerun kodigu pinili yan link archivos importante',
        text: 'Fafaisen eksplika manerun trabahia yan apunta archivos importante'
      }
    },
    promptLab: {
      title: 'Laboråtoria de prompts',
      description: "Biska, åso' by tema, yan så'gi i prompts-mu.",
      searchPlaceholder: 'Diskubri prompts',
      saved: "Prompts så'å' gi",
      savedEmpty: "No ta prompt så'å' gi para todavia",
      topicsTitle: 'Teman',
      showLess: 'Månos',
      showMore: 'Mas',
      filterAll: 'Todo',
      filterCore: 'OpenAmer',
      filterOwn: 'Guåhi',
      empty: 'No ta match un prompt',
      emptyHint: 'Pika un tema otro yan håga i search.',
      newPrompt: 'Prompt nuebo',
      newPromptTitle: 'Titulu',
      newPromptBody: 'Teksto prompt ku [placeholders]',
      savePrompt: "Så'gi prompt",
      cancelPrompt: 'Kansela',
      bookmark: "Tå'ge bookmark",
      unsavePrompt: 'Håga bookmark',
      removePrompt: 'Håga prompt',
      suggestedByCore: 'Sugegido na OpenAmer',
      createdByYou: "Crea' gi you",
      insertHint: "i un prompt, inserta i' gi' i composer",
      topics: {
        analyze: 'Analisa',
        ask: 'Tåga',
        assist: 'Tulåka',
        followUp: 'Sigi',
        code: 'Kódigo',
        create: 'Håfa',
        edit: 'Edita',
        learn: 'Aprende',
        optimize: 'Optimisa',
        personalize: 'Personalisa',
        prepare: 'Prepara',
        troubleshoot: 'Solve problema'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "Kompara i análisis asistidu pa AI ku i análisis manual para [purpose]: i strengths, i blind spots, yan kåda método nina' wins para kåda kaso.",
          title: 'Kompara AI ku análisis manual'
        },
        'compare-options': {
          body: 'Lista i pros ku cons of [Option A] yan [Option B] para [project] kontra i mismo criteria, despues rekumenda uno ku i rason.',
          title: 'Pesa i opciones A yan B'
        },
        'compare-history': {
          body: "Kompara kumu [projects or approaches] performå over [time range] yan extrae i lessons nina' apply todavía.",
          title: 'Kompara i performance gi pasado'
        },
        'summarize-differences': {
          body: 'Resume i key differences entre [tool 1] yan [tool 2] para [use case] gi un tabla: capability, cost, effort, risk.',
          title: 'Resume i differences gi entre i tools'
        },
        'root-cause': {
          body: "Analiza [symptom] yan separa i root cause gi i side effect. Para cada hypothesis, nånga i check nina' falsify it.",
          title: 'Separa i causa gi i symptom'
        },
        'measure-claim': {
          body: "I claim nina' [claim]. Define i exact measurement nina' prove or disprove it, despues run it yan reporta i number.",
          title: 'Håfa i claim komo measurement'
        },
        'clarify-scope': {
          body: "Antes que you implement [task], tåga i five questions ni' answers nina' most change i design.",
          title: 'Clarifica antes de håfa'
        },
        'challenge-assumptions': {
          body: 'Lista i kada asunsion i este plan i para [area]. Indika kuåso i verifika i kuåso i gåso.',
          title: 'Expose i asunsion i tågu'
        },
        'whats-missing': {
          body: 'Kåso i falta para yåga [goal] complete? Separa i fålta i evidencia, i test, i dokumentasion, i i manhandling i error.',
          title: 'Kåso i falta yet'
        },
        'decision-record': {
          body: 'Skribi un registro breve i decision para [decision]: i kuntesto, i opsion i konsidera, i decision, i konsekuensia, i kuåso i revierte.',
          title: 'Skribi un registro i decision'
        },
        'second-opinion': {
          body: 'Aktua komo un revisor skeptiku di [plan or code]. Kåso i kumu i rompe primero, i kuåso i proteksion mas barata kontra ese?',
          title: 'Buska un segunda opinion'
        },
        'plan-my-day': {
          body: 'Ordena i trabajo abierto i este proyecto por impacto i håge i tres koså I mas tåta i hågu, ku i rason para cada uno.',
          title: 'Planifica mi dia'
        },
        'summarize-thread': {
          body: 'Resume esta conversasion: i decision i fiha, i pregunta i kåda, i kuåso i pasa despues. Mantine i menos de 150 palabra.',
          title: 'Resume este hilo'
        },
        'draft-reply': {
          body: 'Prepara un råspuesta para [message] ku mi voz: breve, faktu, sin relleno. Nåme i un koså i ainda preciso manåda i håñ.',
          title: 'Prepara un råspuesta'
        },
        checklist: {
          body: 'Konverti [goal] para un lista i chek ku un paso i verifikasion para cada koså, para tåda i marka complete sin evidencia.',
          title: 'Konverti este para un lista i chek'
        },
        'meeting-notes': {
          body: 'Konverti estas nota para koså i accion ku duenyo i siguiente paso, despues lista kuåso i ainda sin decide.',
          title: 'Nota para accion'
        },
        'resume-work': {
          body: 'Lee i estado aktual i este proyecto i dime eksaktamente kåso i detene, kuåso i verifika, i i siguiente paso uniku.',
          title: 'Kontinuå kåso i detene'
        },
        'find-open-todos': {
          body: 'Buska TODO, FIXME, i ruta i kodo a medio hågu i este proyecto, despues rankea por riesgo si manahåga.',
          title: 'Håge i fin i kåda'
        },
        'recap-session': {
          body: 'Resume i sesion i ultimu [topic]: kuåso i kambiya i disk, kuåso i solo i declara, i kuåso i ainda preciso prueba.',
          title: 'Resume i sesion i ultimu'
        },
        'catch-up-changes': {
          body: 'Muestra mi kuåso i kambiya i este repositorio desde [date or commit] i separa i kambia i comportamiento di i refaktor i i format.',
          title: 'Para todudu i manåmlåt'
        },
        'restore-context': {
          body: 'Reconstruye mi kontektop para [task] desde el repo y las notas: kosa i para, kumå i test, y kuå i ta solte brisa.',
          title: 'Restaura mi kontektop'
        },
        'code-review': {
          body: 'Revisa i manåmlåt aktuåt ta para regresiones, casos limite i tests ni fånta. Reporta i hallazgo por severidad, kuå i archivo y i linea.',
          title: 'Revisión de kódigo'
        },
        'implementation-plan': {
          body: 'Escribe un plan breve de implementasión antes de toka i kódigo: archivos, orden de los cambios, riesgos, y kumå i verifica cada paso.',
          title: 'Plan de implementasión'
        },
        'explain-this': {
          body: 'Explica kumå i para este y indika i archivos clave: punto de entrada, flujo de datos, y i parte no obvious.',
          title: 'Explica este kódigo'
        },
        'write-tests': {
          body: 'Escribe i tests ni fånta este manåmlåt, inklusive uno i ta fana antes i reparo. Ejecuta los y mustra i salida.',
          title: 'Escribe i tests ni fånta'
        },
        'find-bug': {
          body: 'Buska para kå [symptom]. Forma un hipótesis cada vez, prueba o mata kon una medisión, y solo entonses kambia i kódigo.',
          title: 'Buska i bug'
        },
        'tighten-diff': {
          body: 'Reduce este manåmlåt para i diff más pequeño i resolve i problema. Lista kosa i para i deja fuera y porke.',
          title: 'Mantén i diff pequeño'
        },
        'scaffold-feature': {
          body: 'Escaffolde [feature] de punta a punta: modelo de datos, punto de entrada, tests y dokumentasión. Nombra cada archivo i krea.',
          title: 'Escaffolde una feature'
        },
        'write-readme': {
          body: 'Escribe un README para este proyecto: kosa i para, kumå i ejecuta, kumå i verifica i para, y i límites konosidos.',
          title: 'Escribe i README'
        },
        'api-endpoint': {
          body: 'Añade un endpoint para [resource]: ruta, validación, casos de error y un test por cada caso. Sigui i patrones eksistente.',
          title: 'Añade un endpoint'
        },
        'ui-component': {
          body: 'Konstrue [component] kuå i primitivas eksistente: estados para kargando, vacío, error y lleno, más akseso kuå teclado.',
          title: 'Konstrue un componente de UI'
        },
        'sample-data': {
          body: 'Genera datos de muestra realista para [entity]: 20 filas i ekspone i casos limite i UI ta debe sopurtar.',
          title: 'Genera datos de muestra'
        },
        'rename-across': {
          body: 'Renombra [old name] como [new name] en todos los lugares donde se usa, incluyendo pruebas, documentación y configuración. Muestra la lista antes de editar.',
          title: 'Renombra en todo el código'
        },
        'extract-function': {
          body: 'Extrae [block] en una función con nombre y una prueba. Mantén el comportamiento igual y explica por qué el nombre es correcto.',
          title: 'Extrae una función'
        },
        'migrate-api': {
          body: 'Migra [call site] a [new API]. Enumera cada diferencia de comportamiento y cubre cada una con una prueba.',
          title: 'Migra a la nueva API'
        },
        'update-deps': {
          body: 'Actualiza [dependency] a la versión compatible más reciente, ejecuta las verificaciones e informa qué se rompió con el diff que lo corrigió.',
          title: 'Actualiza las dependencias'
        },
        'format-pass': {
          body: 'Ejecuta el formateador en [path] como un commit separado para que el próximo cambio real sea legible. Demuestra que el diff es solo de formato.',
          title: 'Pasada solo de formato'
        },
        'tour-codebase': {
          body: 'Hazme un recorrido de lectura de este código: los cinco archivos que lo explican mejor, en el orden correcto, con una frase cada uno.',
          title: 'Recorre el código'
        },
        'teach-concept': {
          body: 'Enséñame [concept] empezando por lo que ya sé de [related thing], con un ejemplo resuelto y una trampa.',
          title: 'Enséñame el concepto'
        },
        'trace-dataflow': {
          body: 'Rastrea [value] desde donde entra al sistema hasta donde se almacena y se muestra. Nombra cada salto por archivo y función.',
          title: 'Rastrea el flujo de datos'
        },
        'quiz-me': {
          body: 'Examíname sobre [topic] con cinco preguntas cada vez más difíciles, y luego explica las que falle.',
          title: 'Examíname'
        },
        'reading-list': {
          body: 'Dame una lista de lectura breve sobre [topic]: primero las fuentes primarias, y para cada una qué responde y qué no.',
          title: 'Prepara una lista de lectura'
        },
        'profile-hotpath': {
          body: 'Perfila [path or function] y nombra los tres mayores costos con números. No cambies nada hasta que se repita la medición.',
          title: 'Perfila la ruta caliente'
        },
        'reduce-tokens': {
          body: 'Reduce a la mitad el costo de tokens de [prompt or request] sin perder las partes que cambian la respuesta. Muestra el antes y el después.',
          title: 'Reduce el costo de tokens'
        },
        'cache-plan': {
          body: 'Diseña la caché para [call]: clave, invalidación, riesgo de obsolescencia y la prueba que demuestra que no puede ocurrir una lectura obsoleta.',
          title: 'Håfa un cache'
        },
        'query-tuning': {
          body: 'Håfa [query] mas rápido y mustra i plan antes y después. Si i plan no cambia, diña y para.',
          title: 'Ajusta i query'
        },
        'bundle-size': {
          body: 'Explica qué hizo que [bundle] creciera por [size] y remove li sin cambiar i comportamiento. Prueba i diferencia de tamaño.',
          title: 'Reduci i bundle'
        },
        'set-tone': {
          body: 'A partir de ahora kontesta en [tone, e.g. blunt and short]. Kede i code y i commits en English.',
          title: 'Establece i tono'
        },
        'set-format': {
          body: 'Kontesta con i resultado primero, después máx. tres líneas de soporte. Sin preámbulo, sin resumen al final.',
          title: 'Establece i formato de la respuesta'
        },
        'define-boundaries': {
          body: 'Recorda estas reglas para este proyecto: siempre [do this], nunca [do that]. Aplíkalas sin preguntar otra vez.',
          title: 'Define lo que hay que hacer y lo que no'
        },
        'remember-context': {
          body: 'Guarda esto como contexto durable: [fact]. Usa li en futuras sesiones sin preguntar.',
          title: 'Recorda este contexto'
        },
        'explain-my-style': {
          body: 'Lee mis últimos mensajes y describe mi estilo de trabajo en cinco puntos, después dime qué debes cambiar para ajustarte a él.',
          title: 'Lee mi estilo'
        },
        'release-checklist': {
          body: 'Escribe i checklist de release para [version]: qué está verificado, qué sale, qué se anuncia, y el disparador de rollback.',
          title: 'Checklist de release'
        },
        'migration-plan': {
          body: 'Escribe i plan de migración para [change]: orden de los pasos, qué corre dos veces sin problema, y cómo verificar cada etapa.',
          title: 'Plan de migración'
        },
        'test-plan': {
          body: 'Escribe i plan de pruebas para [feature]: los casos que importan, una prueba cada uno, y cuál escribirías primero.',
          title: 'Plan de pruebas'
        },
        'risk-register': {
          body: 'Lista los riesgos de [plan] con probabilidad, impacto y la señal más barata y temprana para cada uno.',
          title: 'Registro de riesgos'
        },
        'rollback-plan': {
          body: 'Escribe i plan de rollback para [change]: pasos exactos para volver atrás, qué datos hay que preservar, y cómo probar que el rollback funcionó.',
          title: 'Plan de rollback'
        },
        'debug-repro': {
          body: "Hågu i minisitio-nå [bug] yan i show-hågu nafå'få'it. Tåsa' i fix antes ke i repro ta reliable.",
          title: 'Hågu i repro'
        },
        'read-stacktrace': {
          body: "Lee i stack trace-nå, nangge' i frame i primeksa i belongs to lågu, yan såha i state-ku gi i code giåhan i manå'å'.",
          title: 'Lee i stack trace'
        },
        'flaky-test': {
          body: "Håga' tanå' [test] ta flaky: timing, shared state, yan i environment? Report i evidence, despues fix i root cause.",
          title: "Domå' i test-nå i flaky"
        },
        'env-diff': {
          body: "Kompara i environment-nå gi [thing] works gi manå'å' gi [thing] fails: versions, paths, env vars, permissions.",
          title: 'Kompara i environments'
        },
        'recover-state': {
          body: "I state-nå ta broken: [symptom]. Håga' kå' still intact, backup-hågu, despues repair un step verifiable gi un time.",
          title: 'Recobera i broken state'
        }
      }
    }
  },
  statusStack: {
    agents: 'Ajentes',
    background: count => `${count} Gi tatte`,
    subagents: count => `${count} Subahente${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Tarek ${done}/${total}`,
    running: 'Korriendo',
    stop: 'Para',
    dismiss: 'Despide',
    exit: code => `guahu ${code}`,
    coding: {
      title: 'Trånu trabahando',
      noBranch: "Tåya' rama",
      detached: 'deskonetådo',
      clean: 'Limpio',
      changed: count => `${count} matulaika`,
      ahead: count => `${count} gi me'na`,
      behind: count => `${count} gi tåtte`,
      review: 'Ribisiu',
      close: 'Serre',
      openChanges: 'Abri Kambios',
      openFile: 'Buka Archibu',
      stage: 'Eståhi',
      unstage: 'Deseståhi',
      stageAll: 'Eståhi Todo',
      viewAsTree: 'Bista komo Trunkun',
      viewAsList: 'Bista komo Lista',
      revert: 'Bolta',
      revertAll: 'Bolta Todo',
      revertConfirm: 'Botcha i kannibio ni este na archibu yan bolta i estådo komprometío? Ti siña desatrasa.',
      revertAllConfirm: 'Botcha todo i kannibio yan bolta i archibu para i estådo komprometío? Ti siña desatrasa.',
      staged: 'Eståhi',
      noChanges: 'Ti guin kannibio',
      notRepo: 'Ti git repositorio',
      noDiff: 'Ti guin diff para mustra',
      scopeUncommitted: 'Ti komprometío',
      scopeBranch: 'Rama',
      scopeLastTurn: 'Último beses',
      commit: 'Kompromete',
      commitAndPush: 'Kompromete & Push',
      commitPlaceholder: 'Mensåhe (⌘↵ para kompromete)',
      generateCommitMessage: 'Fafatinas mensåhen commit',
      stopGenerating: 'Para i hinasso',
      createPr: 'Fafatinas PR',
      openPr: 'Buka PR',
      ghMissing: 'Sette i GitHub CLI (gh) ya firma para buka PRs',
      agentShip: 'Konsigi OpenAmer para buka PR',
      agentShipPrompt:
        'Fansin i kannibet, kommit siha kon mensåhe conventional-commit klaru, push i branch, ya buka pull request',
      newBranch: 'Branch nuebu',
      branchOffFrom: base => `Kumpuñu baru yan ${base}`,
      switchTo: branch => `Kumpuñu yan ${branch}`,
      switchFailed: branch => `Håguai yan ${branch}`,
      worktrees: 'Tråbun kahon'
    }
  },
  updates: {
    stages: {
      idle: 'Preståba…',
      prepare: 'Preståba…',
      fetch: 'Descarga…',
      pull: 'Casi…',
      pydeps: "Mata'pang…",
      update: 'Atfidat OpenAmer…',
      rebuild: 'Fafatinas de nuebu i desktop app…',
      restart: 'Kumientu de nuebu OpenAmer…',
      done: 'Atfidat komplito',
      manual: 'Atfidat ginen i terminal-mu',
      guiSkew: 'Atfidat i desktop app',
      error: "Update na'fino'"
    },
    checking: 'Mamåta updates…',
    checkFailedTitle: 'Ti siña chulek updates',
    tryAgain: 'Sinehan nuebu',
    notAvailableTitle: 'Update ti disponible',
    unsupportedMessage: 'Este na bersion OpenAmer ti siña atotna i mesngonña ginen dinenklu app.',
    connectionRetry: 'Chulek i koneksion-mu yan sinehan nuebu.',
    latestBody: "Hågu på'go na bersion mas anyo.",
    latestBodyBackend: "I backend på'go na bersion mas anyo.",
    allSetTitle: 'Todo maolek',
    availableTitle: 'Nuebu na update disponible',
    availableBody: 'Nuebu na bersion OpenAmer lista para install.',
    availableTitleBackend: 'Backend update disponible',
    availableBodyBackend: 'Mas anyo na bersion i konektådo OpenAmer backend lista para install.',
    availableBodyNoChangelog: 'Mas anyo na bersion lista. Ti disponible release notes para este na klåse install.',
    updateNow: "Update på'go",
    maybeLater: 'Siña mås ke',
    moreChanges: count => `+ ${count} na kumpuñu${count === 1 ? '' : 's'} yan.`,
    manualTitle: 'Update ginen i terminal-mu',
    manualBody: "Un install OpenAmer ginen i command line, såki updates correre på'go giya. Paste este gi terminal-mu:",
    manualPickedUp: 'OpenAmer chulek i nuebu na bersion próxima na un lulunch.',
    guiSkewTitle: 'Atfag i desktop app',
    guiSkewBody:
      "Ma atfag i backend, lao ti ma atfag i desktop app package. Atfag o reinstålå i OpenAmer desktop app (yu' AppImage / .deb / .rpm) para u maolek.",
    copy: 'Kopia',
    copied: 'Ma kopia',
    done: 'Maolek',
    applyingBody:
      "I OpenAmer updater ha' chule' i kontrol i iyo bintåna yan u buenta habri i OpenAmer otomåtikamente yanggen maolek. Ti un habri i OpenAmer hågu mientras umatfag.",
    applyingBodyBackend: 'I remote backend umatfag yan u riståt. I OpenAmer u konekta otomåtikamente yanggen måtto.',
    applyingClose: 'Este bintåna u såra mientras umatfag i atfag, lao i OpenAmer u buenta habri iyo-ña.',
    errorTitle: 'Ti maolek i atfag',
    errorBody: "Tåya' prekupasion — tåya' nai maibobla. Un dangkulu ha' åguon.",
    notNow: 'Ti ora',
    applyStatus: {
      preparing: 'Umatfag i backend…',
      pulling: 'Umatfag i backend…',
      restarting: 'Uriståt i backend para kargå i atfag…',
      notAvailable: 'Ti guaha atfag disponible para este backend.',
      failed: 'Maibobla i atfag backend.',
      noReturn: 'Ti måtto i backend online. Ti siña maolek i atfag — cheki i backend host.'
    },
    appErrors: {
      updateLocked:
        "Atfag ma aborta: mas OpenAmer bintåna o terminal na ginen openamer na hånao este install habri. Såra ha' yan dangkulu ha'.",
      updateFailed: "Ti maolek i atfag. Tåya' prekupasion — tåya' nai maibobla. Un dangkulu ha' åguon."
    }
  },
  install: {
    stageStates: {
      pending: "Agupa'",
      running: 'Instalando',
      succeeded: 'Måpos',
      skipped: "Pina'gågu",
      failed: 'Fallo'
    },
    oneTimeTitle: 'Nisisita OpenAmer gi un biahe na instalasion',
    unsupportedDesc: platform =>
      `I automated first-launch install i na'måna yan ${platform} yet. Open Terminal yan run the command below, then relaunch this app. Subsequent launches will skip this step.`,
    installCommand: 'Kummandu instalasion',
    copyCommand: 'Kummandu kopia',
    viewDocs: 'Atan dokumentu instalasion',
    installTo: 'Para i instalasion',
    retryAfterRun: "Gågu yo' -- intentå nu'be",
    setupChoiceTitle: 'Settop OpenAmer Desktop',
    setupChoiceDesc:
      'Konekta este na app gi gateway OpenAmer un rulu hao, yan yanggen ti, instala OpenAmer lokal gi este na komputadora.',
    connectExistingTitle: 'Konekta gi OpenAmer ya existe',
    connectExistingShort: 'Konekta ya existe',
    connectExistingDesc: 'Usa un remote backend kon token sesion yan browser sign-in. Ti u kumienza instalasion lokal.',
    installLocalTitle: 'Instala OpenAmer lokal',
    installLocalDesc: 'Download OpenAmer, fåhan i Python environment-ña, yan korre i backend gi este na komputadora.',
    localStartUnavailable: "Instalasion lokal ti måpos kumienza. Restart OpenAmer Desktop yan intentå nu'be.",
    remoteSetupTitle: 'Konekta gi OpenAmer ya existe',
    remoteSetupDesc:
      'Inereset i gateway URL-mu. OpenAmer Desktop u detekta yanggen nisisita token yan browser sign-in.',
    remoteUrlTitle: 'URL na Gateway',
    remoteUrlDesc: 'Usa i base URL gi OpenAmer gateway, inklusi https:// yanggen remote.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Detektando autentikasion gateway...',
    probeError: 'Ti siña alikansa i OpenAmer gateway nai.',
    identityProvider: 'i proveedor identitåt-mu',
    authTitle: 'Autentikasion',
    authNeedsOauth: provider => `Log in yan ${provider} before testing this gateway.`,
    authSignedIn: 'Kumpleto i sign-in gi browser.',
    connected: 'Konektado',
    signIn: 'Entra',
    signInWith: provider => `Log in yan ${provider}`,
    enterUrlFirst: "Entra i gateway URL pa'go.",
    signInIncomplete: 'Sira i bintana sign-in antis kumpleto i autentikasion.',
    tokenTitle: 'Token sesion',
    tokenDesc: 'Pega i token sesion ginen i .env file gi remote gateway.',
    pasteSessionToken: 'Pega token sesion',
    incompleteSignInTest: "Entra pa'go para un test i gateway na OAuth-gated nai.",
    incompleteTokenTest: "Entra i token sesion pa'go para un test i gateway nai.",
    testConnection: 'Test koneksion',
    testSucceeded: (baseUrl, version) => `Konektadu yan ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Aplika yan re-konekte',
    backToSetup: 'Huli',
    failedTitle: 'Fallido i instalasion',
    settingUpTitle: 'Hinanao i OpenAmer Agent',
    finishingTitle: 'Mampos',
    failedDesc:
      'Un paso gi install ti matagof. Gi Windows, mafatto este yangin un otro OpenAmer CLI pat desktop instance esta tumutuyok. Para i aniti OpenAmer instances, lao mamaila. Cheki i detalye ababa pat i desktop log para i full transcript.',
    activeDesc:
      'Este i un biahi na setbe. I OpenAmer installer tumutuyok i dependencies yan konfigurando i makina-mu. I sigiente na lulok taitai este na paso.',
    progress: (completed, total) => `${completed} gi ${total} na påsu makumpli`,
    currentStage: stage => ` -- pa'go: ${stage}`,
    fetchingManifest: 'Kukuha i installer manifest...',
    error: "Salape'",
    hideOutput: 'Kome i installer output',
    showOutput: 'Mustra i installer output',
    lines: count => `${count} na liña${count === 1 ? '' : 's'}`,
    noOutput: 'Ti guaha output hasta ora.',
    cancelling: 'Kanselando...',
    cancelInstall: 'Kansela i install',
    transcriptSaved: "I full transcript na'chompa gi",
    copiedOutput: 'Kopiådo!',
    copyOutput: 'Kopiå i output',
    reloadRetry: 'Rikarga yan mamaila'
  },
  onboarding: {
    headerTitle: 'Fañomnagan hit para i OpenAmer Agent',
    headerDesc: "Konekta un model provider para kumuentos. Majority options un klak sa'.",
    preparingInstall: 'OpenAmer kumumple i install. Este usually tåkte menos di un minutto gi primeru na biahi.',
    starting: 'Kumumenså OpenAmer…',
    lookingUpProviders: 'Buska i providers...',
    collapse: 'Kollapso',
    otherProviders: 'I man proveedor siha',
    haveApiKey: "Guaha yu' API key",
    chooseLater: 'Bai hu escoge proveedor mas ke',
    recommended: 'Rekomendådo',
    connected: 'Konektao',
    featuredPitch: 'Un suskripción, 300+ modelo frontier — maneru rekomendådo para korre OpenAmer',
    fireworksPitch: 'Directo modelu API — modelo frontier hosteo gi Fireworks',
    openRouterPitch: 'Un ki, siientos modelo — default solido',
    apiKeyOptions: {
      fireworks: {
        short: 'directo modelu API',
        description: 'Akseso directo gi modelo hosteo gi Fireworks AI.'
      },
      openrouter: {
        short: 'un ki, manmodelo',
        description: 'Hosteo siientos modelo gi un ki. Buen default para nuebo instales.'
      },
      openai: {
        short: 'Modelo klåse GPT',
        description: 'Akseso directo gi modelo OpenAI.'
      },
      gemini: {
        short: 'Modelo Gemini',
        description: 'Akseso directo gi modelo Google Gemini.'
      },
      xai: {
        short: 'Modelo Grok',
        description: 'Akseso directo gi modelo xAI Grok.'
      },
      local: {
        short: 'hosteo-proprio',
        description:
          'Apunta OpenAmer gi un endpoint lokal o self-hosted na kompatiblen OpenAI (vLLM, llama.cpp, Ollama, etc.).'
      }
    },
    backToSignIn: 'Bulek para u fanmak',
    getKey: 'Hasso y key',
    replaceCurrent: 'Remplasa balor presente',
    pasteApiKey: 'Pega API key',
    localApiKeyPlaceholder: 'API key (opcional — guiya si nesesita to endpoint-mu)',
    couldNotSave: "Ti siña na'guagga credensial.",
    connecting: 'Konekta',
    update: 'Atot',
    flowSubtitles: {
      pkce: 'Abri to browser para u fanmak, despues kontinua akí',
      device_code: 'Abri un pájina verifikasion gi to browser — OpenAmer konekta automaticamente',
      external: 'Fanmak un biahi gi to terminal, despues bulek para chat'
    },
    startingSignIn: provider => `Starting sign-in yan ${provider}...`,
    verifyingCode: provider => `Verifying your code yan ${provider}...`,
    connectedProvider: provider => `${provider} makonekta`,
    connectedPicking: provider => `${provider} makonekta. Mamimili modelu predeterminåo...`,
    signInFailed: 'Fanmak falla. Intentanu.',
    pickDifferentProvider: 'Escoge un otro provedot',
    signInWith: provider => `Log in yan ${provider}`,
    openedBrowser: provider => `Kumpuñu ${provider} yan browser.`,
    authorizeThere: 'Autorisa OpenAmer ayi.',
    copyAuthCode: 'Kopia to kodigon autorisasiyon yan pega abao.',
    pasteAuthCode: 'Pega kodigon autorisasiyon',
    reopenAuthPage: 'Abri nuebu pájina autorisasiyon',
    autoBrowser: provider =>
      `Kumpuñu ${provider} yan browser. Authorize OpenAmer there and you'll be connected automatically — nothing to copy or paste.`,
    reopenSignInPage: 'Abri nuebu pájina fanmak',
    waitingAuthorize: 'Espera para u autorisa hao...',
    externalPending: provider =>
      `${provider} håhalom gi mismu CLI-ña. Na'gåsi este na mandåtu gi un terminåt, despues bira gue' ya pili "Humålom yo'":`,
    signedIn: "Mafatto yo'",
    deviceCodeOpened: provider => `Kumpuñu ${provider} yan browser. Enter this code there:`,
    reopenVerification: 'Buka nuebu pájina verifikasion',
    copy: 'Kopiya',
    defaultModel: 'Modelo default',
    freeTier: 'Nivel libre',
    pro: 'Prufesionåt',
    free: 'Libre',
    price: (input, output) => `${input} hålom / ${output} huyong kada Mtok`,
    change: 'Kambia',
    startChatting: 'Kumienza',
    docs: provider => `${provider} na dokumentu`
  },
  modelPicker: {
    title: 'Kambia modelo',
    current: 'aktuåt:',
    unknown: '(desconosido)',
    search: 'Fitra provedot yan modelo...',
    noModels: "Tåya' modelo enkontra.",
    addProvider: 'Añade provedot',
    loadFailed: 'Ti siña karga modelo',
    noAuthenticatedProviders: "Tåya' provedot autentikåo.",
    pro: 'Prufesionåt',
    proNeedsSubscription: 'Modelo Pro nisisita suskripision pagåo OpenAmer.',
    free: 'Libre',
    freeTier: 'Nivel libre',
    priceTitle: 'Presio input/output per millon tokens',
    wasPrice: 'ha'
  },
  modelVisibility: {
    title: 'Modelos',
    search: 'Buska modelos',
    noAuthenticatedProviders: "Tåya' provedor autentikådo.",
    addProvider: 'Añade provedor…'
  },
  shell: {
    windowControls: 'Kontrola bentana',
    paneControls: 'Kontrola panel',
    appControls: 'Kontrola app',
    modelMenu: {
      search: 'Buska modelos',
      noModels: "Tåya' modelos enkontra",
      editModels: 'Edit modelos…',
      refreshModels: 'Refreska modelos',
      fast: 'Rápido'
    },
    modelOptions: {
      noOptions: "Tåya' opsion para este modelo",
      options: 'Opsiones',
      thinking: 'Pensando',
      fast: 'Rápido',
      effort: 'Esfuerzo',
      minimal: 'Minimåt',
      low: 'Båba',
      medium: 'Medio',
      high: "Ki'ki'",
      xhigh: "Mås ki'ki'",
      max: 'Måks',
      ultra: "Gof Takhilo'",
      updateFailed: 'Ti måtai modellu opsion',
      fastFailed: 'Ti måtai modo måtto'
    },
    gatewayMenu: {
      gateway: 'Gåtwey',
      connected: 'Konektådo',
      connecting: 'Konektando',
      offline: 'Oflain',
      inferenceReady: 'Inferensia lista',
      inferenceNotReady: 'Inferensia ti lista',
      checkingInference: 'Chekiando inferensia',
      disconnected: 'Deskonektådo',
      openSystem: 'Abri panel sistema',
      connection: label => `Koneksion: ${label}`,
      recentActivity: 'Atbidåt resiente',
      viewAllLogs: 'Bista tur log →',
      messagingPlatforms: 'Platforman Mensahen'
    },
    approvalMode: {
      title: 'Modon Aprobasion',
      ariaLabel: mode => `Modo aprobasion: ${mode}`,
      manual: 'Manuåt',
      manualDescription: 'Fafåsin Antis Akkion Nesesita Aprobasion',
      smart: 'Lista',
      smartDescription: 'Otomåtikaminte Asesua Akkion yan Fafåsin Nu Nesesario',
      off: 'Apagå',
      offDescription: 'Korre Sin Promta Aprobasion'
    },
    statusbar: {
      unknown: 'Deskonosido',
      restart: 'Rekomiensa',
      update: 'Aktualisa',
      updateInProgress: 'Aktualisa Gi Progreso',
      commitsBehind: (count, branch) => `${count} ninahalom${count === 1 ? '' : 's'} gi tatten ${branch}`,
      desktopVersion: version => `OpenAmer Deskktop v${version}`,
      backendVersion: version => `Bakend v${version}`,
      clientLabel: version => `kliente v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Remoto: ${host}`,
      connectionCloud: host => `Klaod: ${host}`,
      connectionCloudTooltip: host => `Konektadu yan OpenAmer Cloud yan ${host} · click para manage`,
      connectionSshTooltip: host => `Konektadu over SSH yan ${host} · click para manage`,
      connectionRemoteTooltip: host => `Konektadu yan remote backend ${host} · click para manage`,
      backendLabel: version => `bakend v${version}`,
      commit: sha => `ninahalom ${sha}`,
      branch: branch => `rama ${branch}`,
      closeCommandCenter: 'Sera Command Center',
      openCommandCenter: 'Abri Command Center',
      showTerminal: 'Mustra Terminal',
      hideTerminal: 'Amaga Terminal',
      gateway: 'Gåtwey',
      gatewayReady: 'Lista',
      gatewayNeedsSetup: 'Nesesita Setop',
      gatewayChecking: 'Chekiando',
      gatewayConnecting: 'konekta',
      gatewayOffline: 'afuera liña',
      gatewayRestarting: 'rekomiensa…',
      gatewayTitle: 'Estatut gateway inferensia OpenAmer',
      agents: 'Ajentes',
      closeAgents: 'Sera ajentes',
      openAgents: 'Abri ajentes',
      subagents: count => `${count} subahente${count === 1 ? '' : 's'}`,
      failed: count => `${count} ti måfakpo'`,
      running: count => `${count} machocho'cho'`,
      cron: "Eskedulan cho'cho'",
      openCron: 'Abri trabahon cron',
      webhooks: 'Gånsan web',
      openWebhooks: 'Abri webhooks',
      starmap: 'Grapo Memoria',
      openStarmap: 'Abri grapo memoria',
      turnRunning: 'Korre',
      currentTurnElapsed: 'Tiempon turno pasao',
      contextUsage: 'Usan konteksto',
      contextUsagePanel: {
        categories: {
          conversation: 'Konsersasion',
          mcp: 'MCP',
          memory: 'Memoria',
          rules: 'Regla',
          skills: 'Håbilidåt',
          subagent_definitions: 'Definision sub-ajentes',
          system_prompt: 'Prompta sistema',
          tool_definitions: 'Definision ferramenta'
        },
        empty: "Tåya' datos kontestu åfak",
        loading: 'Kargando desglose…',
        percentFull: percent => `${percent}% Bula`,
        title: 'Uso kontestu',
        tokenSummary: (used, max) => `${used} / ${max} na pidasu`
      },
      openContextUsage: 'Åbre desglose uso kontestu',
      session: 'Sesion',
      runtimeSessionElapsed: "Sesion runtime na'lågo",
      yoloOn: 'YOLO on — auto-aprobando kommandu peligroso. Klike para apaga. Shift+klike toggles globally.',
      yoloOff: 'YOLO off — klike para auto-aproba kommandu peligroso. Shift+klike toggles globally.',
      modelNone: "tåya'",
      noModel: "tåya' modelo",
      switchModel: 'Kambia modelo',
      openModelPicker: 'Åbre pilitor modelo',
      modelPinned: 'pinne hao; chat nuebu usa este statt Settings default',
      modelTitle: (provider, model) => `Mudelu · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Sidebar derecho',
    panelsAria: 'Panels sidebar derecho',
    files: 'Sistema fichå',
    terminal: 'Tetminåt',
    noFolderSelected: "Tåya' kåpeta selektådo",
    changeCwdTitle: 'Kambia direktoni trabåhu',
    remotePickerTitle: 'Pili kåtta remote',
    remotePickerDescription: 'Browsia i kåttas gi backend na konektådo.',
    remotePickerSelect: 'Pili kåtta',
    folderTip: cwd => `${cwd} — klika para un tulaika i katpeta`,
    openFolder: 'Åbri kåtta',
    refreshTree: 'Rifreska i tråku',
    collapseAll: 'Kulu todo i kåttas',
    previewUnavailable: 'Prebista ti disonible',
    couldNotPreview: path => `Håguai preview ${path}`,
    noProjectTitle: "Tåya' proyekto",
    noProjectBody: 'Åbri un proyekto para browsia i fichas-ña na ribiù i kambios.',
    noProjectOpen: "Tåya' proyekto na åbri",
    noDiffs: "Tåya' diffs",
    unreadableTitle: 'Ti siña lee',
    unreadableBody: error => `Håguai read this folder (${error}).`,
    emptyTitle: "Tåya' nai",
    emptyBody: "Esti kåtta esta tåya' nai.",
    treeErrorTitle: 'Error tråku',
    treeErrorBody: 'I tråkun ficha ha hasso error gi rendering esti kåtta.',
    tryAgain: 'Intenta nuebu',
    loadingTree: 'Kargando tråkun ficha',
    loadingFiles: 'Kargando fichas',
    terminalHide: "Tago' terminal",
    terminalsAria: 'Terminal',
    terminalNew: 'Terminal nuebu',
    terminalCloseOthers: 'Sira i man otro',
    terminalCloseAll: 'Sira i todo',
    addToChat: 'Añade gi chat'
  },
  preview: {
    tab: 'Prebista',
    closeTab: label => `Sera ${label}`,
    closeOthers: 'Sira i man otro',
    closeToRight: 'Sira gi tåtte',
    closeAll: 'Sira i todo',
    closePane: 'Sira i panel prebista',
    loading: 'Kargando prebista',
    unavailable: 'Prebista ti disponible',
    opening: 'Abriendo...',
    hide: "Tago'",
    openPreview: 'Abri prebista',
    openInBrowser: 'Abri gi browser',
    linkHint: '⌘/Ctrl-click para panel prebista',
    sourceLineTitle: "Click para hile' · shift-click para estende · drag para composer",
    source: 'ORIHIN',
    renderedPreview: 'PREBISTA',
    diff: 'DIFERENSIA',
    unknownSize: "tåya' tamañu",
    binaryTitle: 'Parehu ni binary na faile',
    binaryBody: label => `Prebyu ${label} siña mustra testo ti leible.`,
    largeTitle: 'Dakkulu i faile',
    largeBody: (label, size) => `${label} ${size}. U fanue' ha' si OpenAmer i fine'nana na 512 KB.`,
    previewAnyway: 'Prebista siña',
    truncated: 'Mustra i prime 512 KB.',
    noInlineTitle: "Tåya' inline prebista",
    noInlineBody: mimeType => `Siña ha' ma'chetton ${mimeType || 'This file type'} komu kontekstu.`,
    edit: 'Atfidit',
    editing: 'Atfidit',
    unsavedChanges: "Tåya' na guaha' na finata",
    saveFailed: message => `Håguai save: ${message}`,
    diskChangedTitle: 'Ma chånji i faile gi disk',
    diskChangedBody:
      "Ma chånji este na faile desde hao na'åbri. Sobreskríbi hao na bersion, yan yanggen ti, diskarta hao na atfidit yan kargå nuèbu?",
    overwrite: 'Sobreskríbi',
    discardReload: 'Diskarta & Kargå Nuèbu',
    console: {
      deselect: 'Desselekta entrada',
      select: 'Selekta entrada',
      copyFailed: 'Ti siña kopia i output gi console',
      copyEntry: 'Kopia este na entrada',
      sendEntry: 'Enbia este na entrada para chat',
      messages: count => `${count} na mensåhen konsola`,
      resize: 'Chinachat preview console',
      title: 'Konsola Prebyu',
      selected: count => `${count} mapili`,
      sendToChat: 'Manda para chat',
      copySelected: 'Kopiat selektot para clipboard',
      copyAll: 'Kopiat todo para clipboard',
      copy: 'Kopiat',
      clear: 'Limpia',
      empty: "Tåya' mensahen console håfa.",
      promptHeader: 'Konsola prebyu:',
      sentTitle: 'Manda para chat',
      sentMessage: count => `${count} na entrada${count === 1 ? 'y' : 'ies'} gi rehistru mana'chetton gi lugåt tinige'`
    },
    web: {
      appFailedToBoot: 'Preview app ti måpos boot',
      serverNotFound: 'Server ti enkontra',
      failedToLoad: 'Preview ti måpos carga',
      tryAgain: 'Intenta nuebu',
      restarting: 'OpenAmer está reiniciando...',
      askRestart: 'Pidi OpenAmer para reinicia server',
      lookingRestart: taskId => `OpenAmer esta buskando un servidor prebyu para relansa (${taskId})`,
      restartingTitle: 'Reiniciando preview server',
      restartingMessage: 'OpenAmer está trabiahu i background. Atan i preview console para progreso.',
      startRestartFailed: message => `Håguai start server restart: ${message}`,
      restartFailed: 'Server restart ti måpos',
      hideConsole: 'Okkulta preview console',
      showConsole: 'Mustra konsolan preview',
      hideDevTools: 'Agufman preview DevTools',
      openDevTools: 'Abri preview DevTools',
      finishedRestarting: message => `OpenAmer mafañågu relansa i servidor prebyu${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Relansa servidor fallo: ${message}`,
      unknownError: "errore' desconosido",
      restartedTitle: 'Sirvidot preview reinisiådu',
      reloadingNow: 'Rikargando preview ora.',
      restartFailedTitle: 'Restart preview fallådo',
      restartFailedMessage: 'OpenAmer ti måpos restart i sirvidot.',
      stillWorking:
        'OpenAmer guaha trabiahu, lao ti guaha resultado restart legådo. Siña un comando sirvidot estå trabiahu gi foreground.',
      workspaceReloading: "Workspace chenchule', rikargando preview",
      fileChanged: url => `Archibu kambia, kargando nuebu prebyu: ${url}`,
      filesChanged: (count, url) => `${count} na tinulaika gi åtchibu, mana'ta'lo atanon fine'nana: ${url}`,
      watchFailed: message => `Håguai watch preview file: ${message}`,
      moduleMimeDescription:
        "Script module estå sirbi kon MIME type malago'. Estå signifika na sirbidot static file estå sirbi Vite/React app sa' project dev server.",
      loadFailedConsole: (code, message) => `Karga fallo${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Påhina preview ti måpos alikån.',
      openTarget: url => `Abri ${url}`,
      fallbackTitle: "Atan fine'nana"
    }
  },
  zones: {
    showHeader: 'Mustra header',
    hideHeader: 'Agufman header',
    minimize: 'Minimisa',
    restore: 'Restaura',
    closeRunningTitle: 'Sera tab estå korriendo?',
    closeRunningBody:
      'Este chat guaha trabiahu (o esperandu input-mu). Sera i tab agufman — i session guaha progreso-ña ya siña buelta abri ginen sidebar.',
    closeRunningConfirm: 'Sera tab',
    closeOthers: 'Sira i manmamaila',
    closeToRight: "Sira gi gima' på'go",
    closeAll: 'Sira i todo',
    newSessionTab: 'Nuebu na tabba sesion',
    split: dir => `Dividi ${dir}`,
    move: dir => `Mueve ${dir}`,
    dirUp: 'hålog',
    dirDown: "papa'",
    dirLeft: "chacha'",
    dirRight: "på'go",
    pluginDisabled: pluginId => `Plugin "${pluginId}" desabilita`,
    pluginDisabledBody: "Habilita nuebu gi Settings → Plugins para u na'fino' i pane.",
    missingPane: paneId => `falta pane: ${paneId}`,
    editTitle: 'Layaot',
    editHint: 'Pili layout, yan drag i panes entre zones. Right-click zone para divide.',
    reset: 'Boli',
    templates: 'Plantiyas',
    custom: 'Kostumbre',
    newGridLayout: 'Nuebu na grid layout',
    saveCurrentAs: "Guaha i arrangemento på'go komo plantiya",
    nameLayoutPlaceholder: "Nå'an i layout ni este…",
    deletePreset: name => `Elimina ${name}`,
    zoneEditorTitle: 'Editor zone',
    editorHintPre: 'klik para divide ·',
    editorHintPost: 'flips i linea · drag entre zones para combine · drag i edges na komparti para resize',
    templateColumns: 'Kulom',
    templateRows: 'Fila',
    templateGrid: 'Grit',
    templatePriority: 'Prioridåt',
    zoneTag: index => `lugåt ${index}`,
    mergeZones: count => `Kombina ${count} zones`,
    customZoneName: count => `Kostumbre ${count}-zone`,
    layoutNamePlaceholder: fallback => `Nå'an layout (${fallback})`,
    saveApply: 'Guaha & aplika',
    notExpressible: 'este na arenglo pinwheel (pinwheel) — ti mafañågu nu i nested splits håfa',
    zoneCount: count => `${count} na lugåt`
  },
  assistant: {
    thread: {
      loadingSession: 'Kargando sesion',
      showEarlier: 'Mustra mensåhe na manmaolek',
      loadingResponse: 'OpenAmer kumakarga i resonse',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Pensando',
      today: time => `Håguan, ${time}`,
      yesterday: time => `Ayer, ${time}`,
      copy: 'Kopia',
      refresh: 'Rifres',
      moreActions: 'Mas akkion',
      branchNewChat: 'Branch gi nuebu chat',
      dismissError: 'Despide error',
      readAloudFailed: 'Lee todo falla',
      preparingAudio: 'Preparando audio...',
      stopReading: 'Para lee',
      readAloud: 'Lee todo',
      editMessage: 'Edit mensåhe',
      expandMessage: 'Fåkkai mensåhe',
      scrollToBottom: 'Desplåsa håcha',
      stop: 'Para',
      restorePrevious: 'Restaura checkpoint anttes',
      restoreCheckpoint: 'Restaura checkpoint',
      restoreFromHere: "Restaura checkpoint — korre huset på'go",
      restoreTitle: "Restaura på'go checkpoint?",
      restoreBody: "Todo dispués på'go prompt esta na'lagu' ginen konbersasion, yan prompt korre huset på'go.",
      restoreConfirm: 'Restaura & korre huset',
      restoreNext: 'Restaura sigiente checkpoint',
      goForward: 'Adelånte',
      sendEdited: 'Enbia mensåhe editådo',
      attachingFile: 'Atachando…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway ti konektådo',
      sendFailed: 'Ti siña enbia respuesta aprobasion',
      run: 'Korre',
      command: 'Kumåndo',
      moreOptions: 'Mås opsion aprobasion',
      allowSession: 'Permiti este sesion',
      alwaysAllowMenu: 'Siempre permiti…',
      jumpToApproval: 'Nisisita aprobasion',
      reject: 'Rekusa',
      alwaysTitle: 'Siempre fafaisen este na kummåndu?',
      alwaysDescription: pattern =>
        `Este na añade i patron “${pattern}” gi allowlist permanente-mu (~/.openamer/config.yaml). OpenAmer ti u pregonta nuebu para kommandu parehu gi este — gi este na sesion o kualkier futuru.`,
      alwaysAllow: 'Siempre fafaisen'
    },
    clarify: {
      notReady: 'Peticion klarifika ti manmanana',
      gatewayDisconnected: 'Gateway OpenAmer ti konektado',
      sendFailed: 'Ti siña envia respuesta klarifika',
      loadingQuestion: 'Kargando kestión…',
      other: 'Otro (taitai i respuesta-mu)',
      placeholder: 'Taitai i respuesta-mu…',
      skip: 'Såltu',
      skipped: 'Måsåltu',
      continueLabel: 'Sigui',
      lateAnswer: (question, choice) => `Re: "${question}" — iyu response: ${choice}`,
      lateAnswerTip: 'Draft este na respuesta komo mensahen sigi',
      lateAnswerHint: 'Este na prompt ti mas esperå. Escoge un opsion para draft é komo mensahen sigi.'
    },
    tool: {
      code: 'Kodigo',
      copyCode: 'Kopia kodigo',
      renderingImage: 'Rendring imachen',
      copyOutput: 'Kopia output',
      copyCommand: 'Kopia kummåndu',
      copyContent: 'Kopia kontenidu',
      copyUrl: 'Kopia URL',
      copyResults: 'Kopia resulta',
      copyQuery: 'Kopia konsulta',
      copyFile: 'Kopia atpapot',
      copyPath: 'Kopia rutan',
      outputAlt: 'Salida herramienta',
      rawResponse: 'Respuesta krudo',
      copyActivity: 'Kopia aktividat',
      recoveredOne: 'Rekupera despues 1 paso falla',
      recoveredMany: count => `Rekuperao despues di ${count} failed steps`,
      failedOne: '1 paso falla',
      failedMany: count => `${count} na pasu ti manmacho'gue`,
      statusRunning: 'Korre',
      statusError: "Linachi'",
      statusRecovered: 'Rekupera',
      statusDone: 'Måtto',
      actions: {
        read: 'Le',
        reading: 'Leyendo',
        opened: 'Abri',
        opening: 'Abriendo',
        failedToOpen: 'Falla abri',
        searched: "Na'fino'",
        searching: "Na'fino'",
        ran: "Gefpå'go",
        running: "Gefpå'go",
        ranCode: "Gefpå'go kottu",
        runningCode: 'Skripting'
      },
      prefixes: {
        browser: 'Bråuser',
        web: 'Sapot'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Korre ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Korre ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Klik elementu påhina',
          pending: 'Klik elementu påhina',
          pendingAction: 'Klik'
        },
        browser_fill: {
          done: 'Rellenu kampo formulario',
          pending: 'Rellenu kampo formulario',
          pendingAction: 'Rellenu'
        },
        browser_navigate: {
          done: 'Abri påhina',
          pending: 'Abri påhina',
          pendingAction: 'Abri'
        },
        browser_snapshot: {
          done: 'Kaptura snapshot påhina',
          pending: 'Kaptura snapshot påhina',
          pendingAction: 'Kaptura'
        },
        browser_take_screenshot: {
          done: 'Screenshot na captura',
          pending: 'Capturando screenshot',
          pendingAction: 'Capturando'
        },
        browser_type: {
          done: 'Tinype gi pajina',
          pending: 'Tinotyping gi pajina',
          pendingAction: 'Tinotyping'
        },
        clarify: {
          done: 'Priedi chetnot',
          pending: 'Priending chetnot',
          pendingAction: 'Priending'
        },
        cronjob: {
          done: 'Trabåhon Cron',
          pending: 'Agendando cron job',
          pendingAction: 'Agendando'
        },
        edit_file: {
          done: 'Editådo na archivo',
          pending: 'Editando archivo',
          pendingAction: 'Editando'
        },
        execute_code: {
          done: 'Korridon kode',
          pending: 'Skripting',
          pendingAction: 'Skripting'
        },
        image_generate: {
          done: "Hineksa' na imahe",
          pending: "Hineksa' i imahe",
          pendingAction: 'Hineksa'
        },
        list_files: {
          done: 'Archibot lista',
          pending: 'Lista archibot',
          pendingAction: 'Lista'
        },
        patch: {
          done: 'Archibot patche',
          pending: 'Patche archibot',
          pendingAction: 'Patche'
        },
        read_file: {
          done: 'Le archibot',
          pending: 'Le archibot',
          pendingAction: 'Le'
        },
        search_files: {
          done: 'Archibot buska',
          pending: 'Buska archibot',
          pendingAction: 'Buska'
        },
        session_search_recall: {
          done: 'Istorian sesion buska',
          pending: 'Buska istorian sesion',
          pendingAction: 'Buska'
        },
        terminal: {
          done: 'Kummåndu chacho',
          pending: 'Chacho kummåndu',
          pendingAction: 'Chacho'
        },
        todo: {
          done: 'Tåtdos fresko',
          pending: 'Atfag todo',
          pendingAction: 'Atfag'
        },
        vision_analyze: {
          done: "Na'analisa i imahe",
          pending: 'Ananalisa i imahe',
          pendingAction: 'Ananalisa'
        },
        web_extract: {
          done: 'Lea i pájina web',
          pending: 'Lele i pájina web',
          pendingAction: 'Lele'
        },
        web_search: {
          done: "Na'búsca i web",
          pending: 'Bumbúsca i web',
          pendingAction: 'Bumbúsca'
        },
        write_file: {
          done: "Na'edit i fachada",
          pending: 'Anedit i fachada',
          pendingAction: 'Anedit'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Ti konektado i gateway OpenAmer',
    sudoSendFailed: "Ti siña ma'ågang i sudo password",
    secretSendFailed: "Ti siña ma'ågang i secret",
    sudoTitle: 'Password administrador',
    sudoDesc:
      "Nisisita OpenAmer i sudo password-mu para un na'fanaguan i kummåndan privilehiau. Ma'ågang gui' ya'lo para i agent lokal-mu.",
    sudoPlaceholder: 'Kontraseña sudo',
    secretTitle: 'Nesesita sekretu',
    secretDesc: 'Nesesita OpenAmer un kredensial para sigi.',
    secretPlaceholder: 'balor sekretu'
  },
  desktop: {
    audioReadFailed: 'Ti siña lee audio na recorda',
    sessionUnavailable: 'Sesion ti disponible',
    createSessionFailed: 'Ti siña krear nuebu na sesion',
    promptFailed: 'Prompt falla',
    providerCredentialRequired: 'Añade kredensial proveedor antis de un envia hao primet na mensåhe.',
    emptySlashCommand: 'slash command bacio',
    desktopCommands: 'Kommandos Desktop',
    skillCommandsAvailable: count => `Guaha ${count} na tinago' abilidåt.`,
    warningLine: message => `advertensia: ${message}`,
    yoloArmed: 'YOLO prepara para este chat',
    yoloOff: 'YOLO apagao',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} para yan this session`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Ti siña toggle YOLO',
    profileStatus: current =>
      `Profile: ${current}. Usa /profile <name> o i "New session" picker para komensa chat i otro profile.`,
    unknownProfile: 'Perfil disconosido',
    noProfileNamed: (target, available) => `Håguai profile yan "${target}". Disponible: ${available}`,
    newChatsProfile: name => `Håguai chat yan usa profile ${name}.`,
    setProfileFailed: 'Falla na set perfil',
    sttDisabled: 'Speech-to-text desabilita gi settings.',
    stopFailed: 'Stop falla',
    regenerateFailed: 'Regenera falla',
    editFailed: 'Edit falla',
    resumeFailed: 'Resume falla',
    resumeStrandedTitle: 'Ti siña karga este na sesion',
    resumeStrandedBody: 'Koneksion sesion ti måtai; rintentå otomåtiku ti måtai. Chekiye gateway, rintentå nuebu.',
    resumeRetry: 'Rintentå',
    nothingToBranch: "Tåya' para branch",
    branchNeedsChat: 'Kumomientu o kontinua chat antis branch',
    sessionBusy: 'Sesion okupådo',
    branchStopCurrent: 'Para turno ora antis branch chat',
    branchNoText: 'Ti guaha testura para branch',
    branchTitle: n => `Borrador: Rama #${n}`,
    branchFailed: 'Branch ti måtai',
    deleteFailed: 'Delete ti måtai',
    archived: 'Arkibådo',
    archiveFailed: 'Archive ti måtai',
    cwdChangeFailed: 'Kambio direktorio trabaho ti måtai',
    cwdStagedTitle: 'Direktorio trabaho staged',
    cwdStagedMessage: 'Riståta backend desktop para aplika kambio cwd',
    modelSwitchFailed: 'Kambio modelo ti måtai',
    sessionExported: 'Sesion eksportådo',
    sessionExportFailed: 'Ti siña eksporta sesion',
    imageSaved: "Imahe gualo'",
    downloadStarted: 'Download kumientu',
    restartToUseSaveImage: 'Reinisia OpenAmer Desktop para u usa Save Image.',
    restartToSaveImages: 'Reinisia OpenAmer Desktop para guaha images',
    imageDownloadFailed: 'Download imahe måtai',
    openImage: 'Abri imahe',
    downloadImage: 'Download imahe',
    savingImage: 'Guaha imahe',
    imagePreviewFailed: 'Preview imahe måtai',
    imageAttach: 'Attach imahe',
    imageWriteFailed: 'Måtai påra escribi imahe gi disk.',
    imageAttachFailed: 'Attach imahe måtai',
    attachImages: 'Attach imahe',
    clipboard: 'Portapapeles',
    noClipboardImage: "Tåya' imahe maolek gi clipboard",
    clipboardPasteFailed: 'Paste clipboard måtai',
    dropFiles: 'Fafaisen i archivo',
    handoff: {
      pickPlatform: 'Escoge un destinasion',
      success: platform => `Entregåo para ${platform}. Kontinua gi aki kada biahe.`,
      systemNote: platform => `↻ Entregåo para ${platform} — kontinua gi aki kada biahe.`,
      failed: error => `Entrega falla: ${error}`,
      timedOut: "Taimåta agupa' para i gateway. `openamer gateway` dispatch?"
    }
  },
  errors: {
    genericFailure: 'Algo måtai',
    boundaryTitle: 'Algo måtai gi interface',
    boundaryDesc: 'I vista maolek un error ti esperå. I chats-miyu yan settings-miyu seguro.',
    reloadWindow: 'Rikargå i bentana',
    openLogs: 'Abri i log'
  },
  ui: {
    search: {
      clear: 'Limpiå i buskå'
    },
    pagination: {
      label: 'Pahinåsi',
      previous: 'Ante',
      previousAria: 'Fatto gi pahina ante',
      next: 'Månu',
      nextAria: 'Fatto gi pahina månu'
    },
    sidebar: {
      title: 'Barra gi lådo',
      description: 'Mustra i barra lådo mobil.',
      toggle: 'Kambia i barra lådo'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent ya ready.',
          'Kao na i build today?',
          "Kumientus gui' ginen guatu.",
          'I workspace-mu, one prompt away.',
          'Ready yan i tåno.'
        ],
        bodies: [
          'Pregunta, paste error, o point me at a repo. I can read code, run tools, yan help you ship.',
          "Describe i task yan i tåno-mu. I'll pick i right tools, explain i plan, yan check in before risky steps.",
          "Drop a file path, a traceback, o rough idea. I'll investigate, suggest next steps, yan keep things reversible.",
          "Search i repo, edit files, run tests, open PRs. Tell me i goal yan I'll handle i mechanical parts.",
          "Type a task, question, o snippet. I remember i session, cite i sources, yan stop para pregunta when I'm unsure."
        ]
      },
      catgirl: {
        headlines: [
          'nya~ kao na i hacking on?',
          '*stretches* ready para code, nya',
          'mrrp! new session ya open',
          "ikot i' katu, kuta'i i' kuku",
          'nyaaa~ OpenAmer reporting'
        ],
        bodies: [
          "paste a file, paw at a bug, o toss me a repo. i'll pounce on failing tests yan leave clean diffs, nyan~",
          "describe i task. i'll patch, test, yan purr over your PR. careful - i nip at unused imports!",
          "give me a goal yan i'll chase it through the codebase. reads, edits, runs - all with a twitchy tail.",
          'paste an error o a plan. i debug like i hunt: quietly, thoroughly, with the occasional zoomie.',
          "say the word yan i'll read your files, run your tests, yan curl up in your branch with a tidy commit."
        ]
      },
      concise: {
        headlines: ['Prontu.', 'Espera para input', 'Fatto.', 'Eståba', 'Turno-mu'],
        bodies: [
          "Describe i task. I'll do it.",
          'Paste code, errors, o a goal. Short answers, fast edits.',
          "Fafaisen. Lee yu' files, korre tests, ship patches. Tåya' filler.",
          "One line ya sufficient. I'll expand only when it matters.",
          'Command, question, o file path. I handle i rest.'
        ]
      },
      creative: {
        headlines: [
          'Un repo blanco, un cursor espera',
          "Fresko canvas, compiler ma'åse",
          'Fañågu hita algo',
          'Nuebu file, nuebu posibilidad',
          'Muse esta patched gi'
        ],
        bodies: [
          "Kao na i build? Paste an idea, a half-broken function, o a dream. I'll sketch it into shape.",
          "Give me a spark - a feature, a refactor, a wild prototype - yan I'll turn it into code you can run.",
          "Describe i thing that doesn't exist yet. I'll pull tests, files, yan APIs into a working draft.",
          'Bring an intent, not a spec. We can prototype fast, refine later, yan rewrite the world in the margins.',
          "Tell me kao na i chasing. I'll remix examples, adapt snippets, yan leave a tidy commit behind."
        ]
      },
      helpful: {
        headlines: [
          'Prontu nu hågu',
          'Komo yan i help today?',
          'Håga na muna',
          "Hå'åm i na'na'gao",
          'Håfa, OpenAmer yan'
        ],
        bodies: [
          "Ma'åga i' OpenAmer para åbien un repo, korre tests, kåmåli bug, o guma'å PR. Håga i' OpenAmer i' tåno' yan i' kåmåli.",
          "Tåno' i' OpenAmer yan i' file, paste i' error, o tåno' yan i' guma'å. Håga i' OpenAmer i' tåno' yan i' kåmåli.",
          "Tåno': review i' diff, korre i' test suite, o explain i' function. Tåno' yan i' kåmåli yan i' code.",
          'Puede edit files, run commands, search the web, yan walk you through tricky bugs. Just describe the task.',
          "Share un repo path o un tåno' para muna. I' OpenAmer håga i' tåno' yan i' kåmåli yan i' file."
        ]
      },
      hype: {
        headlines: [
          "¡HAGU GUAA! KINTA' GUAN!",
          'OPENAMER GI LINIA. LFG.',
          "Nåsi' session, infinite W's",
          "SAYA NA I' KÅMÅLI",
          "Kina. Kinasan. Kinasan na'åñå."
        ],
        bodies: [
          "Paste i' bug, i' repo, i' wild feature idea - LOCKED IN I' OpenAmer. Clean diffs. Green tests. RIGHT NOW.",
          "Drop i' task yan tåno' i' OpenAmer. Files read, tests run, PRs opened - NOT losing today, friend.",
          "Bring i' gnarliest bug. I' OpenAmer håga i' tåno' yan i' kåmåli yan i' commit like my life depends on it. LET'S GO.",
          "Describe i' task. I' OpenAmer håga i' tåno' yan i' kåmåli yan i' commit that SLAPS. Go go go.",
          "Tiny typo o huge refactor - doesn't matter. I' OpenAmer shipping clean code today. Name i' task yan let's WORK."
        ]
      },
      kawaii: {
        headlines: [
          'holaaa! listu para yumada! (^_^)',
          'si openamer-chan ya na-estaba! <3',
          'hammu kodigao hammu! :3)',
          'esperando i desehu-mu~',
          'listu yan felis! (>.<)'
        ],
        bodies: [
          "paste a bug o a file path yan i' OpenAmer håga i' tåno' yan i' kåmåli super gently. tests, diffs, PRs - all with extra care! *sparkle*",
          "dika-hu yan pha' yan pha' i pha'mu! i gosta refactors, helper chotot, yan repo' guma'ha (>w<)",
          "drop an error, a goal, or a whole folder. i' OpenAmer håga i' tåno' yan i' kåmåli yan a clean commit message!",
          "un tåsu yan un tåsu, lura yan kågo'! yo' lura tests, patch arkivu, yan fa'gusgu i repo'mu <3",
          "say hi o paste a stack trace! no task too small, no repo too tangled. we'll untangle it together!"
        ]
      },
      noir: {
        headlines: [
          'Otro repo, otro rainy night',
          "I cursor blink. Yo' yan.",
          'OpenAmer. Investigador di kodigo.',
          'Noche guåh, prompt iha.',
          'No kaso iha iha.'
        ],
        bodies: [
          "Tåno' yan i' kåmåli. I' OpenAmer håga i' tåno' yan i' kåmåli yan i' diff on the desk by morning.",
          "You've got a bug. I' OpenAmer håga i' tåno' yan i' kåmåli. Name i' case yan I'll work it till it talks.",
          "Paste i' stack trace, i' suspect file, i' alibi. I' OpenAmer håga i' tåno' yan i' kåmåli yan i' truth.",
          "Every bug leaves a trail. Give me the repo yan a lead - I'll follow it, patch it, and close the file.",
          'A typo, a segfault, a whole rotten architecture - hand iha keys. Båhå bring back clean tests.'
        ]
      },
      philosopher: {
        headlines: [
          'To code iha inquire. Ask.',
          'A blinking cursor, an open mind.',
          'Begin iha single question.',
          'Consider iha code, then speak.',
          "Ti bali ma-ayek i repo ni ti ma'eksamina"
        ],
        bodies: [
          'Hafa na problema i mehna-mu? Deskribi, ya ta eksamina i forma-na, i kausa-na, yan i solusion-na.',
          "Kada linachi un pregunta ni ma'achapa. Na'i yu' i eyu-mu; bai taitai, bai ha'anan, ya bai tulaika un ineppe - yan un patch.",
          "Hafa na un malago' un fatinas, pat un komprende? Bai rason desde i fine'nana na prinsipio, bai edita, ya bai berifica yan i test.",
          "Deskribi i finakpo' ni un aligao. Bai persige gui' gi i file, test, yan docs, ya bai ripota i ni bai sodda' gi i chalan.",
          "Na'i un chalan, un puzzle, pat un prinsipio. Bai tattiyi i lohika, bai propone un tinilaika, ya bai justifika kada edita."
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Listo para ma-barko i repo',
          'OpenAmer gi timon, arrr',
          'Hafa i trabihu, kapitan?',
          'Ma-hala i ankla, listo i keyboard',
          "Yo ho! Ma'halom orden"
        ],
        bodies: [
          "Nombra i inaligao-mu - un bug, un feature, un test ni ma-kursu - ya bai aligao gui', kompañeru. Diffs para saqueo.",
          "Iti gi'na' i chart (i code) iha, i'na' i patch i hull, i'na' i fire i cannons (tests), i'na' i hoist i clean PR.",
          "Paste i error o i plan, ye scurvy dog. I'na' i navigate i stack trace iha, i'na' i bring back treasure: green tests.",
          "Tell i'na' i spot i X marks. I read, edit, and commit iha i discipline i proper crew, arrr.",
          "Throw i'na' i bug, i repo path, o i wild idea. I'na' i plunder i docs iha, i'na' i return iha i workin' code."
        ]
      },
      shakespeare: {
        headlines: [
          "Pray, what task i'na' bring?",
          'Håga! OpenAmer ya readiness',
          'What news from i repository?',
          'The stage is set, i cursor blinks',
          "Speak, i'na' act."
        ],
        bodies: [
          "Speak i bug, i file, i weary test, i'na' mend iha i scholar's hand and honest diff.",
          "Name i code i'na' vexeth thee. I'na' read, revise, and render i patch most fair and clean.",
          "Present i stack trace o i dream. I'na' traverse files, run tests, and report i plainest verse.",
          "Håga' yan na kågo'on, ma'ase'. I'na trimming i branches yan puga' i bugs.",
          "Un na linya i kågo'on. I'na lee, i'na edit, i'na commit - yan i'na kågo'on i history na malå'o."
        ]
      },
      surfer: {
        headlines: [
          'Håfa i task, dude?',
          "Clean i waves, ready na kågo'on code",
          "Hangin' ten i prompt",
          'Stoked na help, bro',
          "Tide's up, blinking i cursor"
        ],
        bodies: [
          "Put i file, i bug, yan i stack trace - i'na ride it out. Clean diffs, green tests, no wipeouts.",
          "Paste i repo path yan i bug na bumming you out. I'na paddle in, fix it, yan paddle out. Easy.",
          "Håfa i vibe: feature, refactor, hotfix. I'na run tests, ship i patch, yan keep it mellow, brah.",
          "Big bug? Little typo? Whole rewrite? Point lang. I'na handle i code; you chill yan i rad commits.",
          "Name i task yan i'na go. I'na lee, edit, test, yan leave i commit na smoother than a dawn patrol."
        ]
      },
      teacher: {
        headlines: [
          'Klaise na yan',
          "Ani ma'åse' i yan yan yan?",
          'Prontu yan yan yan',
          'Kuida i pregunta',
          'Manman yan yan yan'
        ],
        bodies: [
          "Pregunta an yan, konseptu, o eror. I'll explain the why, not just the fix, and show a worked example.",
          "Pega kodigao para review, bug para debug, o konseptu para esplikasion. I'gu yan i guia-mu step by step.",
          "Comparti i problema. I'gu yan i break-na yan esplikasion, yan i guia-mu para solve i siguna alone.",
          'Håga i kodigao together, find i root cause, yan build i mental model para reuse next time.',
          'Nombra i topiku o pega i snippet. Espektan esplikasion, diagramas yan practice prompts.'
        ]
      },
      technical: {
        headlines: [
          "Shell esta mount. Agagå'guan input.",
          'I siklo agente ile.',
          'Pronto pa manda',
          'Stdin abertu',
          'Heramentos inisialisa'
        ],
        bodies: [
          "Håga' i repo path, test na falla, o stack trace. Heramentos: fs, git, exec, search, patch, http.",
          'Manda prompt para trigger tool calls. Suporta multi-file edits, test runs, git ops, i web fetches.',
          "Entra i tarea. Håga' i plan, chama' i heramentos, verifica i output. Logs stream inline; diffs returned pre-apply.",
          'Aksepta natural language o structured commands. Flow: read -> plan -> patch -> test -> report.',
          "filesystem, terminal, git, browser, search. Deskribe i kambio; håga' i diffs i test output."
        ]
      },
      uwu: {
        headlines: [
          'uwu pronto pa hewp!',
          'openamer-san wistening',
          '*sonidon kiñot gi keyboard*',
          'Bai hita årregla i tinidå siha hachong!',
          "Mama'chalek i tinago'-mu!"
        ],
        bodies: [
          "Paste un file ni ga'chong bug pat un gol~ bai hu taitai, patch, yan test, todu yan dikike' na hinalom gi diff owo",
          "Sangan yu' i cho'gue, achokka' dikike'~ bai hu prometi commits klaru yan refactors mansuave, nyuu~",
          "Poisi i mensahen erreña-mu guine! bai hu sodda' i rason, aregla, ya bai hu po'lo un test suite magof gi tatte'-hu owo",
          "Na'i yu' un path ni repo pat un buggo ya bai hu atende uwu. gwr gi kodigu måfa'maolek, magof nu hao~",
          "Hu puede run tests, edit files, ya hu habre PRs ni ma'ayek. Sangan ha' i palabra, amigu uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        "Hafa ta mueve pa'go?",
        'Hafa gi hinasso-mu?',
        "Hafa debe li'e' OpenAmer?",
        "Mano' debe ta tutuhon?",
        'Hafa nesesita atenshon?'
      ],
      bodies: [
        "Na'i un bug, branch, plan, pat idea kasar. Bai hu eksamina i repo ya bai hu na'i gui' para i sigiente paso konkreto.",
        "Chule' mågi i kodigu, kuestiun, pat parte ni malingu. Hu li'e i situasion åntes di hu hånao.",
        "Na'få'ta' i tåske, i chalan ni malingu, pat i plano ni ti kabåles. Hu ayuda hao para u bira aksion.",
        "Chule' mågi i problema, i gualu, pat i påpet. Hu atan åntes yan hu na'klåru i sigiente pasu.",
        "Na'få'ta' i kontestu ni guaha nu hao. Hu ayuda hao para hu na'fifitu güe para un plano pat un remédia."
      ]
    },
    personaMode: {
      headlines: [
        '${label} na modu esta mañon. Håfa para ta trabaha?',
        "Håfa nesesita u li'e ${label} OpenAmer?",
        'Esta listu ${label} na modu.',
        'Håfa para u atula ${label} OpenAmer?',
        'Manu para ta tutuhon?'
      ],
      bodies: [
        "Na'få'ta' i tåske, i påpet, pat i idea ni ti kabåles. Hu usa i bos ni ma'konfigura yan hu na'fundamentu i trabahu gi este na repósitoriu.",
        "Chule' mågi i kontestu pat i parte ni malingu. Hu adåpta gi i personalidåd ni ma'konfigura.",
        "Na'få'ta' i problema, i påpet, pat i idea. Hu sigi i personalidåd ni ma'konfigura.",
        "Pon i tarea gi este. Bai hu na'gaige i che'cho' gi repo.",
        "Na'i yo' i konteksto ya bai hu hinalo' gi ${label} na modo."
      ]
    }
  },
  menu: {
    file: 'Atkibu',
    view: 'Bista',
    agent: 'Agente',
    help: 'Ayuda',
    newSession: 'Sesion nuebu',
    settings: 'Konfigurasion',
    sidebar: 'Barra lado',
    fileBrowser: 'Eksploradot atkibu',
    layoutEditor: 'Editatot disposision',
    skills: 'Habilidå',
    cron: 'Trabahu planifikadu',
    profiles: 'Perfiles',
    agents: 'Agente siha',
    artifacts: 'Artefakto siha',
    keybinds: 'Aksesu rapidu tekladu',
    about: 'Put OpenAmer',
    search: 'Aligao',
    language: 'Finu',
    theme: 'Tema',
    themeLight: "Ma'lak",
    themeDark: 'Måpot',
    themeSystem: 'Sistema'
  }
})
