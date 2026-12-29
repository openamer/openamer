import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/sq'

// sq — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const sq = defineLocale({
  common: {
    apply: 'Apliko',
    back: 'Kthehu',
    save: 'Ruaj',
    saving: 'Po ruhet…',
    cancel: 'Anulo',
    change: 'Ndrysho',
    choose: 'Zgjidh',
    clear: 'Pastro',
    close: 'Mbyll',
    collapse: 'Tkurr',
    confirm: 'Konfirmo',
    connect: 'Lidhu',
    connecting: 'Po lidhet',
    continue: 'Vazhdo',
    copied: 'U kopjua',
    copy: 'Kopjo',
    copyFailed: 'Kopjimi dështoi',
    delete: 'Fshi',
    docs: 'Dokumentacioni',
    done: 'U krye',
    error: 'Gabim',
    expand: 'Zgjero',
    failed: 'Dështoi',
    formatJson: 'Formato JSON',
    free: 'Falas',
    loading: 'Po ngarkohet…',
    notSet: 'Nuk është caktuar',
    refresh: 'Rifresko',
    remove: 'Hiq',
    replace: 'Zëvendëso',
    retry: 'Provo përsëri',
    run: 'Ekzekuto',
    send: 'Dërgo',
    set: 'Cakto',
    skip: 'Anashkalo',
    update: 'Përditëso',
    tryHint: term => `Provo „${term}“`,
    on: 'Aktiv',
    off: 'Çaktiv'
  },
  fileMenu: {
    revealFinder: 'Shfaq në Finder',
    revealExplorer: 'Shfaq në File Explorer',
    revealFileManager: 'Hap dosjen përmbajtëse',
    revealInSidebar: 'Shfaq në pemën e skedarëve',
    copyPath: 'Kopjo rrugën',
    copyRelativePath: 'Kopjo rrugën relative',
    rename: 'Riemërto…',
    delete: 'Fshi',
    renameTitle: 'Riemërto',
    renameLabel: 'Emri i ri',
    deleteTitle: name => `Të fshihet ${name}?`,
    deleteBody: 'Do të shpëtohet në Kosh — mund ta rikthesh nga atje.',
    pathCopied: 'Ruga u kopjua'
  },
  boot: {
    ready: 'OpenAmer Desktop është gati',
    desktopBootFailedWithMessage: message => `Nisja e desktopit dështoi: ${message}`,
    steps: {
      connectingGateway: 'Po lidhet me gateway-in e desktopit',
      loadingSettings: 'Po ngarkohen konfigurimet e OpenAmer',
      loadingSessions: 'Po ngarkohen seancat e fundit',
      startingDesktopConnection: 'Po niset lidhja e desktopit',
      startingOpenAmerDesktop: 'Po niset OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Procesi në sfond i OpenAmer përfundoi.',
      backgroundExitedDuringStartup: 'Procesi në sfond i OpenAmer përfundoi gjatë nisjes.',
      backendStopped: 'Backend-i u ndal',
      desktopBootFailed: 'Nisja e desktopit dështoi',
      gatewayConnectionLost: 'Lidhja me gateway-in u humb',
      gatewaySignInRequired: 'Kërkohet hyrja në gateway',
      ipcBridgeUnavailable: 'Ura IPC e desktopit nuk është e disponueshme.'
    },
    failure: {
      title: 'OpenAmer nuk mundi të nisej',
      description:
        'Gateway-i në sfond nuk u nis. Provo një nga hapat e rikuperimit më poshtë. Asgjë këtu nuk flet bisedat ose konfigurimet e tua.',
      remoteTitle: 'Kërkohet hyrja në gateway-in e largët',
      remoteDescription:
        "Sesioni juaj i gateway-it të largët ka skaduar. Hyni përsëri për t'u rilidhur. Asgjë këtu nuk flet bisedat ose konfigurimet e tua.",
      retry: 'Provo përsëri',
      repairInstall: 'Riparo instalimin',
      useLocalGateway: 'Përdor gateway lokal',
      gatewaySettings: 'Konfigurimet e gateway',
      back: 'Kthehu',
      openLogs: 'Hap regjistrat',
      repairHint: 'Riparimi ekzekuton përsëri instaluesin dhe mund të zgjasë disa minuta në një makinë të re.',
      remoteSignInHint: signInLabel =>
        `Dil nga sesioni i ruajtur i shfletuesit të largët, pastaj hap ${signInLabel}. Përdor "Përdor gateway lokal" për të kaluar te backend-i i përfshirë.`,
      signOutAndSignIn: 'Dil dhe hyj',
      remoteFailureHint: 'Kontrollo URL-në dhe hyrjen te konfigurimet e gateway, ose kalo te gateway-i lokal.',
      hideRecentLogs: 'Fshih regjistrat e fundit',
      showRecentLogs: 'Shfaq regjistrat e fundit',
      signedInTitle: 'U hy',
      signedInMessage: 'Po rilidhet me gateway-in e largët…',
      signInIncompleteTitle: 'Hyrja e pavrfunduar',
      signInIncompleteMessage: 'Dritarja e hyrjes u mbyll përpara se autentikimi të përfundojë.',
      signInFailed: 'Hyrja dështoi',
      signInToRemoteGateway: 'Hyr në gateway-in e largët',
      signInWithProvider: provider => `Hyr me ${provider}`,
      identityProvider: 'ofruesi juaj i identitetit'
    }
  },
  notifications: {
    region: 'Njoftime',
    hide: 'Fshih',
    show: 'Shfaq',
    more: count => `${count} më shumë ${count === 1 ? 'njoftim' : 'njoftime'}`,
    clearAll: 'Pastro të gjitha',
    dismiss: 'Hiq njoftimin',
    details: 'Detajet',
    copyDetail: 'Kopjo detajin',
    copyDetailFailed: 'Nuk u kopjua detaji i njoftimit',
    backendOutOfDateTitle: 'Backend-i është i vjetëruar',
    backendOutOfDateMessage:
      "Backend-i juaj i OpenAmer është më i vjetër se ky build desktopi dhe mund të mos funksionojë si duhet. Përditësoje për t'i njësuar.",
    installMethodUnsupportedTitle: 'Metoda e instalimit e papërkrahur',
    updateOpenAmer: 'Përditëso OpenAmer',
    updateReadyTitle: 'Përditësimi gati',
    updateReadyMessage: count => `${count} ndryshim i ri${count === 1 ? 'ndryshim' : 'ndryshime'} në dispozicion.`,
    seeWhatsNew: 'Shih çfarë ka të re',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT ka nevojë për ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs refuzoi çelësin e API (401).',
      gatewayAuthFailed: 'Autentikimi i gateway dështoi — kontrollo API_SERVER_KEY.',
      methodNotAllowed:
        'Backend-i i desktopit e refuzoi atë kërkesë (405 Method Not Allowed). Provo ta rinisësh OpenAmer Desktop.',
      microphonePermission: 'Leja e mikrofonit u refuzua.',
      openaiRejectedApiKey: 'OpenAI refuzoi çelësin e API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI refuzoi çelësin e API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS ka nevojë për VOICE_TOOLS_OPENAI_KEY ose OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Konfiguro zë-në-në-tekst për të përdorur modalitetin e zërit.',
      couldNotStartSession: 'Sesioni i zërit nuk u nis',
      microphoneAccessDenied: 'Qasja në mikrofon u refuzua.',
      microphoneConstraintsUnsupported: 'Kufizimet e mikrofonit nuk mbështeten nga kjo pajisje.',
      microphoneFailed: 'Mikrofoni dështoi',
      microphoneInUse: 'Mikrofoni është tashmë në përdorim nga një aplikacion tjetër.',
      microphonePermissionDenied: 'Leja e mikrofonit u refuzua.',
      microphoneStartFailed: 'Regjistrimi i mikrofonit nuk u nis.',
      microphoneUnsupported: 'Ky ambient nuk mbështet regjistrimin e mikrofonit.',
      noMicrophone: 'Nuk u gjet asnjë mikrofon.',
      noSpeechDetected: 'Nuk u zbulua asnjë fjalim',
      playbackFailed: 'Riprodhimi i zërit dështoi',
      recordingFailed: 'Regjistrimi i zërit dështoi',
      transcriptionFailed: 'Transkriptimi i zërit dështoi',
      transcriptionUnavailable: 'Transkriptimi i zërit nuk është ende i disponueshëm.',
      tryRecordingAgain: 'Provo të regjistrosh përsëri.',
      unavailable: 'Zëri i padisponueshëm'
    },
    native: {
      approvalTitle: 'Kërkohet miratim',
      approveAction: 'Mirato',
      rejectAction: 'Refuzo',
      inputTitle: 'Kërkohet hyrje',
      inputBody: 'OpenAmer po pret përgjigjen tuaj.',
      turnDoneTitle: 'OpenAmer përfundoi',
      turnDoneBody: 'Përgjigja është gati.',
      turnErrorTitle: 'Turi dështoi',
      backgroundDoneTitle: 'Detyra në sfond përfundoi',
      backgroundFailedTitle: 'Detyra në sfond dështoi',
      creditsTitle: 'Kreditë'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Renderimi me softuer është aktiv — u zbulua ekran në distancë (${reason}). Përshpejtimi i GPU-së është çaktivizuar për të parandaluar vezullimin.`
  },
  billingBlock: {
    titleOpenamer: 'Pa kredite OpenAmer',
    titleProvider: provider => `Pa kredite — ${provider}`,
    fallbackMessage: 'Llogaria juaj nuk ka kredite. Shto kredite për të vazhduar.',
    openBilling: 'Hap faturimin',
    addCredits: 'Shto kredite',
    dismiss: 'Hiq'
  },
  titlebar: {
    hideSidebar: 'Fshih anën anësore',
    showSidebar: 'Shfaq anën anësore',
    search: 'Kërko',
    searchTitle: 'Kërko seanca, pamje dhe veprime',
    swapSidebarSides: 'Ndërro anën e së anësores',
    swapSidebarSidesTitle: 'Ndërro anët e seancave dhe shfletuesit të skedarëve',
    hideRightSidebar: 'Fshih anën anësore të djathtë',
    showRightSidebar: 'Shfaq anën anësore të djathtë',
    muteHaptics: 'Hesht dridhjet',
    unmuteHaptics: 'Aktivizo dridhjet',
    openSettings: 'Hap konfigurimet',
    openStarmap: 'Hap grafikun e memories',
    openKeybinds: 'Shkurtoret e tastierës',
    layoutEditor: 'Redaktuesi i skemës',
    layoutEditorTitle: 'Redaktuesi i skemës — Cmd/Ctrl+klik e rikthen skemën',
    minimize: 'Minimizo',
    maximize: 'Maksimizo',
    closeWindow: 'Mbyll'
  },
  keybinds: {
    title: 'Shkurtoret e tastierës',
    subtitle: open => `Kliko një shkurtore për ta ricaktuar · ${open} e rihap këtë panel.`,
    search: 'Kërko shkurtore…',
    rebind: 'Ricakto',
    reset: 'Rivendos te parazgjedhja',
    resetAll: 'Rivendos të gjitha',
    pressKey: 'Shtyp një tast…',
    set: 'vendosur',
    conflictWith: label => `Gjithashtu caktuar për “${label}”`,
    categories: {
      composer: 'Kompozuesi',
      profiles: 'Profile',
      session: 'Sesioni',
      navigation: 'Navigimi',
      view: 'Pamja'
    },
    actions: {
      'keybinds.openPanel': 'Hap shkurtoret e tastierës',
      'nav.commandPalette': 'Hap paletën e komandave',
      'nav.commandCenter': 'Hap qendrën e komandave',
      'nav.settings': 'Hap cilësimet',
      'nav.profiles': 'Hap profilet',
      'nav.skills': 'Hap aftësitë',
      'nav.messaging': 'Hap mesazhet',
      'nav.artifacts': 'Hap artefaktet',
      'nav.cron': 'Hap punët e planifikuara',
      'nav.agents': 'Hap agjentët',
      'session.new': 'Sesion i re',
      'session.newTab': 'Skedë sesioni i re',
      'session.newWindow': 'Dritare e re',
      'session.next': 'Sesioni tjetër',
      'session.prev': 'Sesioni i mëparshëm',
      'session.slot.1': 'Kalo në sesionin e fundit 1',
      'session.slot.2': 'Kalo në sesionin e fundit 2',
      'session.slot.3': 'Kalo në sesionin e fundit 3',
      'session.slot.4': 'Kalo në sesionin e fundit 4',
      'session.slot.5': 'Kalo në sesionin e fundit 5',
      'session.slot.6': 'Kalo në sesionin e fundit 6',
      'session.slot.7': 'Kalo në sesionin e fundit 7',
      'session.slot.8': 'Kalo në sesionin e fundit 8',
      'session.slot.9': 'Kalo në sesionin e fundit 9',
      'session.focusSearch': 'Kërko sesione',
      'session.togglePin': 'Fikso / hiq fiksimin e sesionit aktual',
      'workspace.newWorktree': 'Worktree i ri',
      'composer.focus': 'Fokuso kompozitorin',
      'composer.modelPicker': 'Hap zgjedhësin e modelit',
      'composer.voice': 'Fillo / ndal bisedën me zë',
      'view.toggleSidebar': 'Shfaq / fshih panelin e sesioneve',
      'view.toggleRightSidebar': 'Shfaq / fshih shfletuesin e skedarëve',
      'view.toggleReview': 'Shfaq / fshih panelin e rishikimit',
      'view.showFiles': 'Shfaq shfletuesin e skedarëve',
      'view.showTerminal': 'Ndrysho terminalin',
      'view.newTerminal': 'Terminal i ri',
      'view.nextTerminal': 'Terminali tjetër',
      'view.prevTerminal': 'Terminali i mëparshëm',
      'view.closeTerminal': 'Mbyll terminalin',
      'view.terminalSelection': 'Dërgo përzgjedhjen e terminalit te kompozuesi',
      'view.closeTab': 'Mbyll skedën',
      'view.reopenTab': 'Rihap skedën e mbyllur',
      'view.flipPanes': 'Ndërro anët e shiritit anësor',
      'appearance.toggleMode': 'Ndrysho temën e ndritshme / të errët',
      'profile.default': 'Kalo te profili i parazgjedhur',
      'profile.switch.1': 'Kalo te profili 1',
      'profile.switch.2': 'Kalo te profili 2',
      'profile.switch.3': 'Kalo te profili 3',
      'profile.switch.4': 'Kalo te profili 4',
      'profile.switch.5': 'Kalo te profili 5',
      'profile.switch.6': 'Kalo te profili 6',
      'profile.switch.7': 'Kalo te profili 7',
      'profile.switch.8': 'Kalo te profili 8',
      'profile.switch.9': 'Kalo te profili 9',
      'profile.switch.10': 'Kalo te profili 10',
      'profile.switch.11': 'Kalo te profili 11',
      'profile.switch.12': 'Kalo te profili 12',
      'profile.switch.13': 'Kalo te profili 13',
      'profile.switch.14': 'Kalo në profilin 14',
      'profile.switch.15': 'Kalo në profilin 15',
      'profile.switch.16': 'Kalo në profilin 16',
      'profile.switch.17': 'Kalo në profilin 17',
      'profile.switch.18': 'Kalo në profilin 18',
      'profile.next': 'Profili tjetër',
      'profile.prev': 'Profili i mëparshëm',
      'profile.toggleAll': 'Ndrysho pamjen e të gjitha profileve',
      'profile.create': 'Krijo profil',
      'composer.send': 'Dërgo mesazh',
      'composer.newline': 'Fut rresht të re',
      'composer.steer': 'Drejto ekzekutimin aktual',
      'composer.queue': 'Vendos mesazhin në radhë',
      'composer.sendQueued': 'Dërgo kthesën tjetër në radhë',
      'composer.mention': 'Refero skedarë, dosje, URL',
      'composer.slash': 'Paleta e komandave slash',
      'composer.help': 'Ndihmë e shpejtë',
      'composer.history': 'Ciklo dritaren lundruese / historikun',
      'composer.cancel': 'Mbyll dritaren lundruese · anulo ekzekutimin'
    }
  },
  language: {
    label: 'Gjuha',
    description: 'Zgjidh gjuhën e ndërfaqes së desktopit.',
    saving: 'Po ruhet gjuha…',
    saveError: 'Përditësimi i gjuhës dështoi',
    switchTo: 'Ndrysho gjuhën',
    searchPlaceholder: 'Kërko gjuhë…',
    noResults: 'Nuk u gjet asnjë gjuhë'
  },
  settings: {
    closeSettings: 'Mbyll konfigurimet',
    exportConfig: 'Eksporto konfigurimin',
    importConfig: 'Importo konfigurimin',
    resetToDefaults: 'Rikthe parazgjedhjet',
    resetConfirm: 'Të rikthehen të gjitha konfigurimet në parazgjedhjet e OpenAmer?',
    exportFailed: 'Eksportimi dështoi',
    resetFailed: 'Rikthimi dështoi',
    nav: {
      providers: 'Ofruesit',
      providerAccounts: 'Llogaritë',
      providerApiKeys: 'Çelësat e API',
      providerCustomEndpoints: 'Endpoint-e të Personalizuara',
      gateway: 'Porta',
      apiKeys: 'Mjetet dhe Çelësat',
      keybinds: 'Shkurtoret e Tastierës',
      keysTools: 'Mjetet',
      keysSettings: 'Konfigurimet',
      mcp: 'MCP',
      archivedChats: 'Bisedat e Arkivuara',
      about: 'Rreth',
      billing: 'Faturimi',
      notifications: 'Njoftime',
      plugins: 'Shtojcat',
      groups: {
        chat: 'Biseda & përgjigje',
        connect: 'Aksesi & çelësat',
        behavior: 'Sjellja',
        surface: 'Ndërfaqja',
        system: 'Sistemi'
      },
      appearanceViews: {
        display: 'Shfaqja',
        language: 'Gjuha',
        pet: 'Kompanjon',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Modeli kryesor',
        fallback: 'Modelet rezervë',
        auxiliary: 'Modelet ndihmëse',
        subagents: 'Nënagjentët',
        moa: 'Përzierje agjentësh'
      }
    },
    plugins: {
      title: 'Shtojcat e desktopit',
      blurb:
        'Zgjerimet e ndërfaqes të ngarkuara në këtë aplikacion — të paketuara me ndërtimin, ose të hedhura në dosjen desktop-plugins (përfshirë ato që shkruan OpenAmer). Çaktivizimi shkarkon menjëherë një shtojcë dhe vlen edhe pas rinisjeve.',
      count: n => `${n} të instaluara`,
      openFolder: 'Hap dosjen e shtojcave',
      rescan: 'Skano përsëri',
      reveal: 'Shfaq në menaxherin e skedarëve',
      enable: 'Aktivizo',
      disable: 'Çaktivizo',
      failed: 'dështoi',
      empty: 'Asnjë shtojcë desktopi e instaluar ende.',
      kinds: {
        bundled: 'e paketuar',
        disk: 'në disk',
        runtime: 'kohë ekzekutimi'
      },
      manage: 'Menaxho plugin-et e agentit'
    },
    notifications: {
      title: 'Njoftime',
      intro:
        'Njoftime native të desktopit, të ndara nga njoftimet brenda aplikacionit. Këto janë lokale për pajisjen — çdo kompjuter mban cilësimet e veta.',
      enableAll: 'Aktivizo njoftimet',
      enableAllDesc: 'Çelësi kryesor. Fikeni për të heshtur të gjitha njoftimet më poshtë.',
      focusedHint: 'Njoftimet e përfundimit shfaqen vetëm kur OpenAmer është në sfond.',
      kinds: {
        approval: {
          label: 'Kërkohet miratim',
          description: 'Një komandë po pret që ta miratoni ose ta refuzoni.'
        },
        input: {
          label: 'Kërkohet të dhënë',
          description: 'OpenAmer bëri një pyetje ose ka nevojë për një fjalëkalim ose sekret.'
        },
        turnDone: {
          label: 'Përgjigja gati',
          description: 'Një raund përfundoi ndërsa OpenAmer ishte në sfond.'
        },
        turnError: {
          label: 'Raundi dështoi',
          description: 'Një raund përfundoi me gabim.'
        },
        backgroundDone: {
          label: 'Detyra në sfond përfundoi',
          description: 'Një komandë terminali në sfond përfundoi.'
        },
        credits: {
          label: 'Njoftime për kreditë',
          description: 'Qasja te kreditë është pezulluar ose rikthyer.'
        }
      },
      test: 'Dërgo njoftim prove',
      testTitle: 'OpenAmer',
      testBody: 'Njoftimet po funksionojnë.',
      testSent:
        'Testi u dërgua. Nëse nuk shfaqet asgjë, kontrollo lejet e njoftimeve të sistemit operativ dhe Fokusin / Mos shqetëso.',
      testUnsupported: 'Ky sistem nuk mbështet njoftime native.',
      completionSoundTitle: 'Tingull përfundimi',
      completionSoundDesc: 'Luhet kur përfundon radha e agjentit. Zgjidh një preset dhe dëgjoje këtu.',
      completionSoundPreview: 'Parapamje'
    },
    sections: {
      model: 'Modeli',
      chat: 'Bisedë',
      appearance: 'Pamja',
      workspace: 'Hapësira e punës',
      safety: 'Siguria',
      memory: 'Kujtesa dhe Konteksti',
      voice: 'Zëri',
      advanced: 'Të përparuara'
    },
    searchPlaceholder: {
      about: 'Rreth OpenAmer Desktop',
      config: 'Kërko cilësimet...',
      gateway: 'Lidhja e gateway-it...',
      keys: 'Kërko çelësat e API-së...',
      mcp: 'Kërko serverët MCP...',
      sessions: 'Kërko sesionet e arshivuaruara...'
    },
    modeOptions: {
      light: {
        label: 'E ndritshme',
        description: 'Sipërfaqe të ndritshme'
      },
      dark: {
        label: 'E errët',
        description: 'Hapësirë me pak shkëlqim'
      },
      system: {
        label: 'Sistemi',
        description: 'Ndiq pamjen e sistemit'
      }
    },
    appearance: {
      title: 'Pamja',
      intro:
        'Këto janë preferenca shfaqjeje vetëm për desktopin. Mënyra kontrollon ndriçimin; tema kontrollon paletën e aksenteve dhe stilin e bisedës.',
      colorMode: 'Mënyra e Ngjyrave',
      colorModeDesc: 'Zgjidh një mënyrë të fiksuar ose lër OpenAmer të ndjekë konfigurimin e sistemit.',
      toolViewTitle: 'Shfaqja e Thirrjeve të Mjeteve',
      toolViewDesc: 'Produkti fsheh të dhënat e papërpunuara; Tekniku tregon hyrje/dalje të plota.',
      uiScaleTitle: 'Shkalla e Ndërfaqes',
      uiScaleDesc: (percent: number) =>
        `Shkallon tekstin dhe kontrollet në të gjithë aplikacionin. Cmd/Ctrl me +, - dhe 0 gjithashtu funksionon. Aktual: ${percent}%.`,
      translucencyTitle: 'Transparenca e Dritares',
      translucencyDesc: 'Shih desktopin tuaj përmes gjithë dritares. Vetëm në macOS dhe Windows.',
      backdropTitle: 'Sfondi i Bisedës',
      backdropDesc: 'Imazhi i dobët i statujës pas bisedës.',
      embedsTitle: 'Përmbajtje të Inkorporuara',
      embedsDesc:
        "Parapamjet ngarkohen nga sajte të palëve të treta (YouTube, X, …). Pyet tregon një vendmbajtës derisa t'i lejosh secilin; Gjithmonë i ngarkon automatikisht; Fikur mban vetëm lidhje.",
      embedsAsk: 'Pyet',
      embedsAlways: 'Gjithmonë',
      embedsOff: 'Fikur',
      embedsReset: (count: number) => `Përsëritja ${count} e lejuar ${count === 1 ? 'shërbim' : 'shërbime'}`,
      product: 'Produkt',
      productDesc: 'Aktivitet miqësor i mjeteve me përmbledhje të shkurtra.',
      technical: 'Teknik',
      technicalDesc: 'Përfshin argumente/rezultate të papërpunuara dhe detaje të nivelit të ulët.',
      themeTitle: 'Tema',
      themeDesc: 'Vetëm paleta desktopi. Mënyra e zgjedhur aplikohet sipër.',
      themeProfileNote: profile => `U ruajt për profilin ${profile} — secili profil mban temën e vet.`,
      installTitle: 'Instalo nga VS Code',
      installDesc:
        'Ngjit një id të shtesës nga Marketplace (p.sh. dracula-theme.theme-dracula) për ta kthyer temën e saj të ngjyrave në një paletë desktopi.',
      installPlaceholder: 'botues.zgjerim',
      installButton: 'Instalo',
      installing: 'Po instalohet…',
      installError: 'Tema nuk mund të instalohej.',
      installed: name => `„${name}" u instalua.`,
      removeTheme: 'Hiq temën',
      importedBadge: 'Importuar',
      pet: {
        title: 'Kafshë',
        intro:
          'Adoptoni një maskot të animuar petdex që lundron mbi aplikacionin dhe reagon ndaj asaj që bën OpenAmer — duke vrapuar kur ekzekutohen vegla, duke festuar pas suksesit, duke u nënërgxur pas gabimeve.',
        restartHint:
          'Kafshët duan një rindërtim të shpejtë — aplikacioni që po ekzekutohet filloi para se të shtohej kjo funksion. Dilni dhe rihapni OpenAmer, pastaj kthehuni këtu.',
        on: 'Ndezur',
        off: 'Fikur',
        scaleTitle: 'Madhësia',
        scaleDesc: 'Ndryshoni madhësinë e maskotit që lundron. Zbatohet menjëherë kudo.',
        roamTitle: 'Endri',
        roamDesc: 'Lërini kafshën të endërsohet lirshëm në dritare kur nuk bën asgjë.',
        chooseTitle: 'Zgjidhni një kafshë',
        chooseDesc: 'Zgjedhja e njërës e instalon (nëse nevojitet) dhe e bën aktiv.',
        searchPlaceholder: 'Kërko kafshë…',
        unreachable: 'Nuk arrita të arrij te galeria e petdex. Kontrolloni lidhjen tuaj dhe rihapni këtë faqe.',
        noMatch: query => `Asnjë kafshëz nuk përputhet me "${query}".`,
        installedTag: 'e instaluar',
        generatedTag: 'E gjeneruar',
        countCapped: (cap, total) => `Duke shfaqur ${cap} nga ${total} — shkruaj për ta ngushtuar.`,
        count: n => `${n} ${n === 1 ? 'kafshë shtëpiake' : 'kafshë shtëpiake'}.`,
        uninstall: name => `Çinstalo ${name}`,
        delete: name => `Fshi ${name}`,
        deleteTitle: name => `Të fshihet ${name}?`,
        deleteBody: 'Kjo e fshin përgjithmonë kafshëzën — nuk mund të instalohet më.',
        deleteConfirm: 'Fshi',
        rename: name => `Riemërto ${name}`,
        renameTitle: 'Riemërto kafshëzën',
        renamePlaceholder: 'Emërto kafshëzën tënde',
        renameSave: 'Ruaj',
        exportPet: name => `Eksporto ${name}`,
        adoptFailed: slug => `Nuk mund të adoptohej ${slug}`,
        uninstallFailed: slug => `Nuk mund të çinstalohej ${slug}`,
        renameFailed: slug => `Nuk mund të riemërtohej ${slug}`,
        exportFailed: slug => `Nuk mund të eksportohej ${slug}`,
        noneAvailable: "Nuk ka kafshëza të disponueshme për t'i aktivizuar tani.",
        turnOnFailed: 'Nuk mund të aktivizohej kafshëza.',
        turnOffFailed: 'Nuk mund të çaktivizohej maskota.'
      },
      themeDescriptions: {
        cyberpunk: 'Jeshile neon mbi të zezë — terminal i matricës',
        ember: 'Karmezin i ngrohtë dhe bronz — ndjesi farke',
        midnight: 'E thell blu-violet me theksa të ftohta',
        mono: 'Grayscale i pastër — minimal dhe i përqendruar',
        openamer: 'Neutralë qelqore me theksa blu të OpenAmer',
        'openamer-2026': 'Gri neutrale, veprime gati të zeza, kompozitor pilulë — standardi i vitit 2026',
        slate: 'Blu slat i ftohtë — temë e fokusuar për zhvilluesit',
        'openamer-2027': 'Kanavacë letre me shtresa, e errët si obsidiani, një sinjal blu — standardi i vitit 2027'
      },
      themeSearchPlaceholder: 'Kërkoni temat tuaja ose në VS Code Marketplace…',
      themeMarketplaceTag: 'Nga VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Desktop',
      version: value => `Versioni ${value}`,
      versionUnavailable: 'Versioni i padisponueshëm',
      updates: 'Përditësimet',
      checkNow: 'Kontrollo tani',
      checking: 'Po kontrollohet…',
      seeWhatsNew: 'Shih çfarë ka të re',
      updateNow: 'Përditëso tani',
      releaseNotes: 'Shënimet e versionit',
      onLatest: 'Jeni në versionin më të fundit.',
      installing: 'Një përditësim po instalohet aktualisht.',
      cantUpdate: 'Ky build nuk mund të përditësohet nga brenda aplikacionit.',
      cantReach: 'Nuk arritëm të kontaktojmë serverin e përditësimeve.',
      tapCheck: 'Trokit "Kontrollo tani" për të kërkuar përditësime.',
      updateReady: count =>
        `Një përditësim i ri është gati (${count} ${count === 1 ? 'ndryshim' : 'ndryshime'} i përfshirë).`,
      lastChecked: age => `Kontrolluar për herë të fundit ${age}`,
      justNowSuffix: ' · tani',
      automaticUpdates: 'Përditësime automatike',
      automaticUpdatesDesc: 'OpenAmer kërkon përditësime automatikisht në sfond dhe ju njofton kur një është gati.',
      branchCommit: (branch, commit) => `Dega ${branch} · Komiti ${commit}`,
      never: 'kurrë',
      justNow: 'tani',
      minAgo: count => `para ${count} min`,
      hoursAgo: count => `para ${count} orësh`,
      daysAgo: count => `para ${count} ditësh`
    },
    config: {
      none: 'Asnjë',
      noneParen: '(asnjë)',
      builtinOnly: 'Vetëm të integruara',
      notSet: 'Nuk është vendosur',
      commaSeparated: 'vlera të ndara me presje',
      loading: 'Duke ngarkuar konfigurimin e OpenAmer...',
      emptyTitle: 'Asgjë për të konfiguruar',
      emptyDesc: 'Ky seksion nuk ka cilësime të rregullueshme.',
      failedLoad: 'Ngarkimi i cilësimeve dështoi',
      autosaveFailed: 'Ruajtja automatike dështoi',
      imported: 'Konfigurimi u importua',
      invalidJson: 'Konfigurim JSON i pavlefshëm',
      keepAwakeTitle: 'Mbaje kompjuterin zgjuar',
      keepAwakeDesc:
        'Pengo gjumin e kësaj makine që ekzekutimet e gjata ose gjatë natës të vazhdojnë. Ekrani mund të errësohet gjithsesi.'
    },
    credentials: {
      pasteKey: 'Ngjit çelësin',
      pasteLabelKey: label => `Ngjit çelësin ${label}`,
      optional: 'Opsionale',
      enterValueFirst: 'Fut një vlerë fillimisht.',
      couldNotSave: 'Nuk u ruajt kredenciali.',
      remove: 'Hiq',
      getKey: 'Merr një çelës',
      saving: 'Po ruhet'
    },
    envActions: {
      actionsFor: label => `Veprimet për ${label}`,
      credentialActions: 'Veprimet e kredencialit',
      manageInKeys: 'Menaxho te Çelësat API',
      docs: 'Dokumente',
      hideValue: 'Fshih vlerën',
      revealValue: 'Shfaq vlerën',
      replace: 'Zëvendëso',
      set: 'Vendos',
      clear: 'Pastro'
    },
    gateway: {
      loading: 'Po ngarkohen cilësimet e gateway-it...',
      unavailableTitle: 'Cilësimet e gateway-it të padisponueshme',
      unavailableDesc: 'Ura IPC e desktopit nuk ekspozon cilësimet e gateway-it.',
      title: 'Lidhja me gateway-in',
      envOverride: 'Anashkalim nga env',
      intro:
        "OpenAmer Desktop nis si parazgjedhje gateway-in e vet lokal. Përdor një gateway të largët kur dëshiron që ky aplikacion të kontrollojë një backend OpenAmer që tashmë po punon në një makinë tjetër ose pas një proxy të besuar. Zgjidh një profil më poshtë për t'i dhënë atij një host të largët të vetin.",
      appliesTo: 'Vlen për',
      allProfiles: 'Të gjitha profilet',
      defaultConnection: 'Lidhja e parazgjedhur për çdo profil që nuk ka mbivendosje të vetën.',
      profileConnection: profile =>
        `Lidhja përdoret vetëm kur “${profile}” është profili aktiv. Zgjidh Përdor portën hyrëse të parazgjedhur për të hequr mbivendosjen e saj.`,
      envOverrideTitle: 'Ndryshoret e mjedisit po kontrollojnë këtë sesion desktopi.',
      envOverrideDesc:
        'Hiq OPENAMER_DESKTOP_REMOTE_URL dhe OPENAMER_DESKTOP_REMOTE_TOKEN për të përdorur cilësimin e ruajtur më poshtë.',
      modeTitle: 'Mënyra e lidhjes',
      localTitle: 'Portë hyrëse lokale',
      localDesc: 'Nis një backend privat OpenAmer në localhost. Kjo është e parazgjedhura dhe funksionon offline.',
      inheritTitle: 'Përdor portën hyrëse të parazgjedhur',
      inheritDesc: 'Hiq mbivendosjen e këtij profili dhe përdor lidhjen e parazgjedhur.',
      remoteTitle: 'Portë hyrëse e largët',
      remoteDesc: 'Lidh këtë guaskë desktopi me një backend OpenAmer të largët.',
      remoteAuthHint:
        'Portat hyrëse të hostuara përdorin OAuth ose një emër përdoruesi dhe fjalëkalim; ato të vetëhostuara mund të përdorin një token sesioni.',
      cloudTitle: 'OpenAmer Cloud',
      cloudDesc: 'Hyr një herë në OpenAmer Cloud dhe zgjidh nga agjentët në llogarinë tënde — pa URL për të ngjitur.',
      cloudSignInTitle: 'OpenAmer Cloud',
      cloudSignIn: 'Hyr në OpenAmer Cloud',
      cloudSignedIn: 'I identifikuar në OpenAmer Cloud',
      cloudNeedsSignIn: 'Hyr në OpenAmer Cloud për të zbuluar agjentët në llogarinë tënde.',
      cloudSignedInDesc: 'Je i identifikuar. Zgjidh një agjent më poshtë; sesioni përditësohet automatikisht.',
      cloudAgentsTitle: 'Agjentët e tu',
      cloudOrgPickerTitle: 'Zgjidh një organizatë',
      cloudOrgSelect: 'Zgjidh',
      cloudOrgChange: 'Ndrysho organizatën',
      cloudOrgRole: role => `Roli: ${role}`,
      cloudLoadingAgents: 'Po ngarkohen agjentët e tu…',
      cloudNoAgents: {
        before: 'Nuk u gjet asnjë agjent në këtë llogari. Krijo një në ',
        linkText: 'Portali OpenAmer',
        after: ', pastaj rifresko.'
      },
      cloudRefresh: 'Rifresko',
      cloudConnect: 'Lidhu',
      cloudConnecting: 'Po lidhet…',
      cloudDiscoverFailed: 'Nuk mund të ngarkoheshin agjentët e tu të OpenAmer Cloud',
      cloudConnectFailed: 'Nuk mund të lidhej me atë agjent',
      cloudSignInFailed: 'Hyrja në OpenAmer Cloud dështoi',
      cloudSignedOutTitle: 'U shkëputët nga OpenAmer Cloud',
      cloudSignedOutMessage: 'Sesioni i OpenAmer Cloud u pastrua.',
      cloudConnectedTitle: 'U lidh',
      cloudConnectedPill: 'U lidh',
      cloudConnectedTo: name => `U lidh me ${name}.`,
      cloudAgentProvisioning: 'Po përgatitet…',
      cloudStatusLabel: status => `Statusi: ${status}`,
      remoteUrlTitle: 'URL e largët',
      remoteUrlDesc:
        'URL bazë për backend-in e panelit në distancë. Prefikset e shtegut mbështeten, për shembull /openamer.',
      probing: 'Po kontrollohet metoda e vërtetimit të kësaj porte…',
      probeError:
        'Kjo portë nuk arrihet ende. Kontrollo URL-në — metoda e vërtetimit do të shfaqet sapo të përgjigjet.',
      signedIn: 'Jeni identifikuar',
      signIn: 'Identifikohu',
      signOut: 'Dil',
      signInWith: provider => `Identifikohu me ${provider}`,
      authTitle: 'Vërtetimi',
      authSignedInPassword:
        'Kjo portë përdor emër përdoruesi dhe fjalëkalim. Jeni identifikuar; sesioni përditësohet automatikisht.',
      authSignedInOauth: 'Kjo portë përdor OAuth. Jeni identifikuar; sesioni përditësohet automatikisht.',
      authNeedsPassword:
        'Kjo portë përdor emër përdoruesi dhe fjalëkalim. Identifikohu për të autorizuar këtë aplikacion desktop.',
      authNeedsOauth: provider =>
        `Kjo portë përdor OAuth. Identifikohu me ${provider} për të autorizuar këtë aplikacion desktop.`,
      tokenTitle: 'Token sesioni',
      tokenDesc:
        'Tokeni i sesionit të panelit që përdoret për akses REST dhe WebSocket. Lëre bosh për të mbajtur tokenin e ruajtur.',
      existingToken: value => `Token ekzistues ${value}`,
      savedToken: 'i ruajtur',
      pasteSessionToken: 'Ngjit tokenin e sesionit',
      testRemote: 'Testo remotin',
      saveForRestart: 'Ruaj për rinisjen tjetër',
      saveAndReconnect: 'Ruaj dhe rilidhu',
      diagnostics: 'Diagnostika',
      diagnosticsDesc: 'Shfaq desktop.log në menaxherin e skedarëve — i dobishëm kur gateway nuk nis.',
      openLogs: 'Hap regjistrat',
      incompleteTitle: 'Gateway remote i paplotë',
      incompleteSignIn: 'Fut një URL remote dhe identifikohu përpara se të kalosh në remote.',
      incompleteToken: 'Fut një URL remote dhe token sesioni përpara se të kalosh në remote.',
      incompleteSignInTest: 'Fut një URL remote dhe identifikohu përpara testimit.',
      incompleteTokenTest: 'Fut një URL remote dhe token sesioni përpara testimit.',
      enterUrlFirst: 'Fut fillimisht një URL remote.',
      restartingTitle: 'Lidhja me gateway po riniset',
      savedTitle: 'Cilësimet e gateway u ruajtën',
      restartingMessage: 'OpenAmer Desktop do të rilidhet duke përdorur cilësimet e ruajtura — shell-i mbetet i hapur.',
      savedMessage: 'U ruajt për rinisjen tjetër.',
      connectedTo: (baseUrl, version) => `U lidh me ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Gateway remote i arritshëm',
      signedOutTitle: 'U shkyç',
      signedOutMessage: 'U pastrua sesioni i gateway remote.',
      failedLoad: 'Cilësimet e gateway-it nuk u ngarkuan',
      signInFailed: 'Hyrja dështoi',
      signOutFailed: 'Dalja dështoi',
      testFailed: 'Testi i gateway-it në distancë dështoi',
      applyFailed: 'Cilësimet e gateway-it nuk u aplikuan',
      saveFailed: 'Cilësimet e gateway-it nuk u ruajtën',
      sshTitle: 'Lidhu përmes SSH',
      sshDesc:
        'OpenAmer niset në hostin e largët përmes SSH dhe tunelohet në këtë aplikacion — nuk ka asgjë për të nisur ose ekspozuar vetë. Kërkon akses funksional SSH me çelës te hosti.',
      sshTrustHint:
        'Çelësi i parë i hostit që paraqitet besohet dhe fiksohet; ndryshimet e mëvonshme refuzohen në mënyrë të sigurt.',
      sshHostTitle: 'Pritësi',
      sshHostDesc: 'përdorues@host, ose një alias hosti nga ~/.ssh/config.',
      sshHostPick: 'Zgjidh një host…',
      sshHostPickTitle: 'Pritësi',
      sshHostPickDesc: 'Një alias hosti nga ~/.ssh/config, ose I personalizuar për të shkruar një të tillë.',
      sshHostCustom: 'I personalizuar (fut manualisht)…',
      sshUserTitle: 'Përdoruesi',
      sshUserDesc: 'Bosh = ~/.ssh/config ose përdoruesi aktual.',
      sshUserPlaceholder: 'nga ~/.ssh/config',
      sshPortTitle: 'Porta',
      sshPortDesc: 'Bosh = 22 ose porta e ~/.ssh/config.',
      sshKeyTitle: 'Skedari i identitetit',
      sshKeyDesc: 'Rruga e çelësit privat. Bosh = ssh-agent ose ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Rruga e OpenAmer (opsionale)',
      sshOpenAmerPathDesc: 'Rruga e plotë drejt binarit openamer në distancë. Bosh = zbulim automatik.',
      sshOpenAmerPathPlaceholder: 'zbulim automatik',
      sshTestConnection: 'Testo SSH',
      sshConnect: 'Lidhu',
      sshButtonsHint: 'Ruajtja aplikohet në nisjen tjetër. Lidhu rilidhet tani.',
      sshReachable: (host, platform) => `Mund të arrihet: ${host} (${platform}) — OpenAmer u gjet`,
      sshIncompleteHost: 'Fut një host SSH përpara se të lidhesh.',
      sshErrUnreachable: 'Nuk mund të arrihej ai host përmes SSH. Kontrollo hostin, portin dhe rrjetin tënd.',
      sshErrAuth:
        'Vërtetimi SSH dështoi. Ngarko çelësin në ssh-agent (ssh-add) ose vendos një IdentityFile në ~/.ssh/config — OpenAmer ekzekuton ssh në mënyrë jo-interaktive.',
      sshErrHostKey:
        'Çelësi i hostit KA NDRYSHUAR që kur u lidhët herën e fundit. Verifiko që kjo është e pritshme, pastaj ekzekuto ssh-keygen -R <host> dhe rilidhu.',
      sshErrNotInstalled:
        'OpenAmer nuk është instaluar në hostin në distancë. Instaloje atje (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ose vendos rrugën e OpenAmer.',
      sshErrPlatform:
        'Platformë në distancë e pambështetur. Modaliteti SSH i OpenAmer Desktop mbështet hoste në distancë Linux, macOS dhe Windows.',
      sshErrTimeout: 'Lidhja SSH skadoi. Hostit mund të mos arrihet ose është në gjumë.',
      sshErrUpdateRequired: 'Përditëso OpenAmer në hostin në distancë përpara se të lidhesh me Desktop SSH.',
      sshErrUnknown: 'Lidhja SSH dështoi.'
    },
    keys: {
      loading: 'Po ngarkohen çelësat API dhe kredencialet...',
      failedLoad: 'Ngarkimi i çelësave API dështoi',
      empty: 'Asgjë nuk është konfiguruar ende në këtë kategori.'
    },
    mcp: {
      loading: 'Po ngarkohen serverët MCP...',
      failedLoad: 'Ngarkimi i konfigurimit MCP dështoi',
      nameRequiredTitle: 'Kërkohet emri',
      nameRequiredMessage: 'Jepini këtij serveri MCP një çelës konfigurimi.',
      objectRequired: 'Konfigurimi i serverit duhet të jetë një objekt JSON',
      invalidJson: 'JSON MCP i pavlefshëm',
      saveFailed: 'Ruajtja dështoi',
      removeFailed: 'Heqja dështoi',
      gatewayUnavailableTitle: 'Porta e padisponueshme',
      gatewayUnavailableMessage: 'Rilidhni portën përpara se të ringarkoni MCP.',
      reloadedTitle: 'Mjetet MCP u ringarkuan',
      reloadedMessage: 'Skemat e reja të mjeteve zbatohen në bisedat e reja.',
      reloadFailed: 'Ringarkimi i MCP dështoi',
      savedTitle: 'Serveri MCP u ruajt',
      savedMessage: name => `${name} zbatohet pas ringarkimit të MCP.`,
      newServer: 'Server i ri',
      reload: 'Ringarko MCP',
      reloading: 'Po ringarkohet...',
      emptyTitle: 'Nuk ka serverë MCP',
      emptyDesc: 'Shto një server stdio ose HTTP për të ekspozuar mjetet MCP.',
      disabled: 'çaktivizuar',
      editServer: 'Redakto serverin',
      name: 'Emri',
      serverJson: 'JSON i serverit',
      remove: 'Hiq',
      saveServer: 'Ruaj serverin',
      test: 'Testo lidhjen',
      testing: 'Po testohet...',
      testOk: count => `Lidhur — ${count} ${count === 1 ? 'mjet' : 'mjete'} në dispozicion`,
      testFailed: 'Lidhja dështoi',
      enableServer: name => `Aktivizo ${name}`,
      disableServer: name => `Çaktivizo ${name}`,
      serverEnabled: name => `${name} u aktivizua — zbatohet për sesionet e reja.`,
      serverDisabled: name => `${name} u çaktivizua — zbatohet për sesionet e reja.`,
      toggleFailed: name => `Dështoi ndryshimi i gjendjes së ${name}`,
      tabServers: 'Serverët',
      tabCatalog: 'Katalogu',
      catalogLoading: 'Po ngarkohet katalogu MCP...',
      catalogLoadFailed: 'Ngarkimi i katalogut MCP dështoi',
      catalogEmpty: 'Nuk ka hyrje të disponueshme në katalog.',
      catalogInstalled: 'Instaluar',
      catalogEnabled: 'Aktivizuar',
      catalogNeedsInstall: 'Kërkon ndërtim',
      catalogInstall: 'Instalo',
      catalogInstalling: 'Po instalohet...',
      catalogInstallStarted: name => `Po instalohet ${name}... zbatohet për sesionet e reja kur të përfundojë.`,
      catalogInstallFailed: name => `Dështoi instalimi i ${name}`,
      catalogEnvPrompt: name => `${name} kërkon kredenciale`,
      catalogEnvRequired: 'Plotëso vlerat e kërkuara përpara instalimit.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} aktivizuar`,
      statusConnecting: 'Po lidhet…',
      statusNeedsAuth: 'Kërkon autentikim',
      statusError: 'Gabim',
      statusOff: 'Fikur',
      allServers: 'Të gjithë serverët',
      authenticatedTitle: 'Autentikuar',
      authenticatedMessage: (server, count) => `${server}: ${count} mjete`,
      waitingForBrowser: 'Po pritet shfletuesi…',
      authenticate: 'Autentiko',
      unsavedConnect: "Nuk është ruajtur — ruaj mcp.json për t'u lidhur.",
      enableTool: tool => `Aktivizo ${tool}`,
      disableTool: tool => `Çaktivizo ${tool}`,
      noOutput: 'Nuk ka dalje ende.'
    },
    model: {
      loading: 'Po ngarkohet konfigurimi i modelit...',
      appliesDesc:
        'Zbatohet për sesionet e reja. Përdor zgjedhësin e modelit te kompozitori për të ndërruar menjëherë bisedën aktive.',
      provider: 'Ofruesi',
      model: 'Modeli',
      applying: 'Po zbatohet...',
      defaultsLabel: 'Parazgjedhjet',
      reasoning: 'Arsyetimi',
      reasoningOff: 'Fikur',
      defaultsFailed: 'Dështoi ruajtja e parazgjedhjeve të modelit',
      auxiliaryTitle: 'Modele ndihmëse',
      resetAllToMain: 'Rivendos të gjitha te modeli kryesor',
      auxiliaryDesc:
        'Detyrat ndihmëse ekzekutohen si parazgjedhje në modelin kryesor. Cakto një model të dedikuar për çdo detyrë për ta zëvendësuar.',
      setToMain: 'Vendos te modeli kryesor',
      change: 'Ndrysho',
      autoUseMain: 'automatik · përdor modelin kryesor',
      providerDefault: '(parazgjedhja e ofruesit)',
      fallbackAdd: 'Shto rezervë',
      fallbackEmpty: 'Pa modele rezervë — modeli i parazgjedhur përdoret përveç nëse dështon.',
      notInCatalog: 'nuk është në listën e modeleve të këtij ofruesi — thirrjet mund të kalojnë në një rezervë.',
      tasks: {
        vision: {
          label: 'Vizioni',
          hint: 'Analizë imazhesh'
        },
        web_extract: {
          label: 'Nxjerrje nga uebi',
          hint: 'Përmbledhje faqesh'
        },
        compression: {
          label: 'Kompresim',
          hint: 'Ngjeshje konteksti'
        },
        skills_hub: {
          label: 'Qendra e aftësive',
          hint: 'Kërkim aftësish'
        },
        approval: {
          label: 'Miratim',
          hint: 'Miratim automatik inteligjent'
        },
        mcp: {
          label: 'MCP',
          hint: 'Rutimi i mjeteve MCP'
        },
        title_generation: {
          label: 'Gjenerim titulli',
          hint: 'Titujt e sesioneve'
        },
        curator: {
          label: 'Kurator',
          hint: 'Rishikim i përdorimit të aftësive'
        }
      },
      moaDesc:
        'Konfiguroni preset-e me emra që shfaqen si modele nën ofruesin Mixture of Agents. Agregatori është modeli veprues – ai ekzekuton çdo hap të ciklit të mjeteve dhe pjesa më e madhe e kostos së ekzekutimit i ngarkohet ofruesit të tij.',
      staleAux: (count, names, provider) =>
        `${count} auxiliary task${count === 1 ? '' : 's'} (${names}) still run on ${provider}, not your main model.`,
      otherProviders: 'ofruesit e tjerë',
      setDefault: 'Cakto si parazgjedhur',
      addPreset: 'Shto preset',
      addReference: 'Shto model referencë',
      aggregator: 'Agregatori'
    },
    providers: {
      connectAccount: 'Lidh një llogari',
      haveApiKey: 'Ke në vend të kësaj një çelës API?',
      intro:
        'Hyr me abonim — pa çelës API për të kopjuar. OpenAmer e kryen hyrjen në shfletues për ty, pikërisht këtu në aplikacion.',
      connected: 'I lidhur',
      collapse: 'Palos',
      connectAnother: 'Lidh një ofrues tjetër',
      otherProviders: 'Ofrues të tjerë',
      disconnect: 'Shkëput',
      disconnectInTerminal: 'Shkëput (ekzekuton komandën e heqjes në terminal)',
      removeConfirm: provider => `Hiqe ${provider}?`,
      removeExternalGeneric: provider => `${provider} menaxhohet nga CLI e vet — hiqe atje.`,
      removeKeyManaged: provider => `${provider} konfigurohet nga një çelës API. Hiqe te Çelësat API.`,
      removeTerminalConfirm: (provider, command) =>
        `Shkëput ${provider}? Kjo ekzekuton "${command}" në terminal për të pastruar kredencialin.`,
      removeTerminalRunning: provider => `Po ekzekutohet shkëputja e ${provider} në terminal…`,
      removedTitle: 'Llogaria u hoq',
      removedMessage: provider => `${provider} u hoq.`,
      failedRemove: provider => `Nuk mund të hiqej ${provider}`,
      noProviderKeys: 'Nuk ka çelësa API të ofruesve.',
      searchKeys: 'Kërko ofrues…',
      noKeysMatch: 'Asnjë ofrues nuk përputhet me kërkimin.',
      localEndpoint: {
        title: 'Pikë fundore lokale / e personalizuar',
        description:
          'Drejto OpenAmer te çdo pikë fundore e pajtueshme me OpenAI (Zyphra, vLLM, llama.cpp, Ollama, etj).'
      },
      loading: 'Po ngarkohen ofruesit…'
    },
    sessions: {
      loading: 'Po ngarkohen sesionet e arkivuara…',
      archivedTitle: 'Sesione të arkivuara',
      archivedIntro:
        'Bisedat e arkivuara fshihen nga shiriti anësor, por i ruajnë të gjitha mesazhet. Ctrl/⌘-kliko një bisedë në shiritin anësor për ta arkivuar.',
      emptyArchivedTitle: 'Nuk ka asgjë të arkivuar',
      emptyArchivedDesc: 'Arkivo një bisedë për ta fshehur këtu.',
      unarchive: 'Çarkivo',
      deletePermanently: 'Fshi përgjithmonë',
      messages: count => `${count} ${count === 1 ? 'mesazh' : 'mesazhe'}`,
      restored: 'U rikthye',
      deleteConfirm: title => `Të fshihet përgjithmonë "${title}"? Ky veprim nuk mund të zhbëhet.`,
      autoArchiveTitle: 'Auto-arkivo bisedat e vjetruara',
      autoArchiveDesc:
        'Arkivo automatikisht bisedat që nuk i ke prekur për një kohë. Bisedat e fiksuara nuk arkivohen kurrë dhe asgjë nuk fshihet — bisedat e arkivuara thjesht zhvendosen këtu.',
      autoArchiveDaysLabel: 'Arkivo pas',
      autoArchiveDaysUnit: 'ditë pa aktivitet',
      autoArchiveFailed: 'Auto-arkivi nuk u përditësua',
      defaultDirTitle: 'Direktoria standarde e projektit',
      defaultDirDesc:
        'Sesionet e reja nisin në këtë dosje, përveçse kur zgjidh një tjetër. Lëre të pacaktuar për të përdorur direktorinë tënde bazë.',
      defaultDirUpdated:
        'Direktoria standarde e projektit u përditësua — nis një bisedë të re (Ctrl/⌘+N) për ta aplikuar',
      defaultsTo: label => `Vlera e parazgjedhur është ${label}.`,
      change: 'Ndrysho',
      choose: 'Zgjidh',
      clear: 'Pastro',
      notSet: 'Nuk është vendosur',
      failedLoad: 'Nuk u ngarkuan sesionet e arkivuara',
      unarchiveFailed: 'Dështoi çarkivimi',
      deleteFailed: 'Dështoi fshirja',
      updateDirFailed: 'Nuk u përditësua drejtoria e parazgjedhur',
      clearDirFailed: 'Nuk u pastrua drejtoria e parazgjedhur'
    },
    toolsets: {
      loadingConfig: 'Po ngarkohet konfigurimi',
      savedTitle: 'Kredenciali u ruajt',
      savedMessage: key => `${key} u përditësua.`,
      removedTitle: 'Kredenciali u hoq',
      removedMessage: key => `${key} u hoq.`,
      failedSave: key => `Dështoi ruajtja e ${key}`,
      failedRemove: key => `Dështoi heqja e ${key}`,
      failedReveal: key => `Dështoi shfaqja e ${key}`,
      removeConfirm: key => `Të hiqet ${key} nga .env?`,
      set: 'Vendosur',
      notSet: 'Nuk është vendosur',
      selectedTitle: 'Ofruesi u zgjodh',
      selectedMessage: provider => `${provider} është tani aktiv.`,
      failedSelect: provider => `Zgjedhja e ${provider} dështoi`,
      failedLoad: 'Ngarkimi i konfigurimit të mjetit dështoi',
      noProviderOptions: 'Ky grup mjetesh nuk ka opsione ofruesi — aktivizoje dhe funksionon me konfigurimin aktual.',
      noProviders: 'Tani për tani nuk ka ofrues për këtë grup mjetesh.',
      ready: 'Gati',
      needsSignIn: 'Kërkon hyrje',
      needsSetup: 'Kërkon konfigurim',
      openamerIncluded: 'Përfshihet me abonim OpenAmer — hyr në OpenAmer Portal për ta aktivizuar.',
      openamerAuthNeededTitle: 'Hyr në OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} u ruajt, por aktivizohet vetëm pasi të hyni në OpenAmer Portal.`,
      openamerAuthSignIn: 'Hyr',
      openamerAuthDoneTitle: 'OpenAmer Portal u lidh',
      openamerAuthDoneMessage: 'Backend-et e abonimit tuaj tani janë aktive.',
      openamerAuthFailed: 'Hyrja në OpenAmer Portal nuk u përfundua',
      noApiKeyRequired: 'Nuk kërkohet çelës API.',
      postSetupHint: step =>
        `Ky backend kërkon një instalim të njëhershëm (${step}). Punon në këtë makinë — mund të marrë disa minuta.`,
      postSetupInstalledHint: 'U instalua. Ekzekuto përsëri konfigurimin vetëm nëse diçka është prishur.',
      postSetupRun: 'Nis konfigurimin',
      postSetupRerun: 'Rikryej konfigurimin',
      postSetupInstalled: 'Instaluar',
      postSetupRunning: 'Po instalohet…',
      postSetupStarting: 'Po niset…',
      postSetupCompleteTitle: 'Konfigurimi përfundoi',
      postSetupCompleteMessage: step => `${step} u instalua.`,
      postSetupErrorTitle: 'Konfigurimi përfundoi me gabime',
      postSetupErrorMessage: step => `Kontrollo regjistrin e ${step}.`,
      postSetupFailed: step => `Dështoi ekzekutimi i konfigurimit të ${step}`,
      webSearchActive: backend => `Kërkim: ${backend}`,
      webExtractActive: backend => `Nxjerrje: ${backend}`,
      webCapabilityUnset: 'i pacaktuar',
      webUseForSearch: 'Përdor për kërkim',
      webUseForExtract: 'Përdor për nxjerrje',
      webUsedForSearch: 'Backend i kërkimit',
      webUsedForExtract: 'Backend i nxjerrjes',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} tani trajton ${capability} në web.`,
      failedSelectCapability: provider => `Dështoi caktimi i ${provider}`,
      loadingModels: 'Po ngarkohet katalogu i modeleve...',
      modelSectionTitle: 'Modeli',
      modelCount: count => `${count} ${count === 1 ? 'model' : 'modele'}`,
      modelInUse: 'Në përdorim',
      modelDefault: 'parazgjedhur',
      modelInactiveHint: 'Zgjidhni fillimisht këtë backend për të ndryshuar modelin e tij.',
      modelSelectedTitle: 'Modeli u zgjodh',
      modelSelectedMessage: model => `${model} zbatohet për sesionet e reja.`,
      failedSelectModel: model => `Dështoi zgjedhja e ${model}`,
      terminalBackend: {
        sectionTitle: 'Backend ekzekutimi',
        loading: 'Po kontrollohen backend-et e ekzekutimit…',
        failedLoad: 'Nuk mund të ngarkoheshin backend-et e terminalit',
        ready: 'Gati',
        needsSetup: 'Kërkon konfigurim',
        unavailable: 'I padisponueshëm',
        inUse: 'Në përdorim',
        selectedTitle: 'Backend-i u zgjodh',
        selectedMessage: backend =>
          `Komandat e terminalit tani ekzekutohen përmes ${backend}. Zbatohet për sesionet e reja.`,
        failedSelect: backend => `Dështoi zgjedhja e ${backend}`,
        needsSetupHint:
          'Mund ta zgjidhni tani këtë backend — komandat do të dështojnë derisa konfigurimi të përfundojë.'
      }
    },
    customEndpoints: {
      title: 'Pika fundore të personalizuara',
      delete: 'Fshi pikën fundore',
      emptyTitle: 'Nuk ka pika fundore të personalizuara',
      emptyDesc: 'Shto më poshtë një pikë fundore të përputhshme me OpenAI.',
      providerId: 'ID e ofruesit',
      endpointUrl: 'URL e pikës fundore',
      defaultModel: 'Modeli i parazgjedhur',
      apiKey: 'Çelës API',
      useForNewChats: 'Përdore për biseda të reja',
      discover: 'Zbulo modelet',
      newEndpoint: 'Pikë fundore e re'
    },
    computerUse: {
      checking: 'Po kontrollohet statusi i Përdorimit të Kompjuterit…',
      installHint: 'Instalo backend-in cua-driver më poshtë për të drejtuar këtë makinë.',
      screenRecording: 'Regjistrim i ekranit',
      driverHealth: 'Gjendja e drejtuesit',
      ready: 'Përdorimi i Kompjuterit është gati. Kërkoji agjentit të kapë një aplikacion dhe të klikojë andej-këtej.'
    },
    uninstall: {
      dangerZone: 'Zonë rreziku',
      confirm: 'Konfirmo çinstalimin',
      action: 'Çinstalo OpenAmer',
      guiTitle: 'Çinstalo vetëm Chat GUI',
      guiDesc: 'Hiq këtë aplikacion desktopi. Agjenti OpenAmer, konfigurimi yt dhe bisedat mbeten të gjitha.',
      guiConsequence: 'Chat GUI i desktopit (ky aplikacion dhe të dhënat e tij)',
      liteTitle: 'Çinstalo GUI + agjentin, mbaji të dhënat e mia',
      liteDesc:
        'Hiq aplikacionin dhe agjentin OpenAmer, por mbaj konfigurimin, bisedat dhe sekretet për një riinstalim të ardhshëm.',
      liteConsequence: 'Chat GUI dhe agjenti OpenAmer (konfigurimi, bisedat dhe sekretet mbahen)',
      fullTitle: 'Çinstalo gjithçka',
      fullDesc:
        'Hiq aplikacionin, agjentin dhe të gjitha të dhënat e përdoruesit - konfigurimin, bisedat, punët e planifikuara, sekretet, regjistrat.',
      fullConsequence:
        'GJITHÇKA - Chat GUI, agjenti OpenAmer dhe të gjitha konfigurimet, bisedat, sekretet dhe regjistrat e tu'
    },
    billingUi: {
      threshold: 'Pragu',
      thresholdAria: 'Pragu i rimbushjes automatike',
      reloadTo: 'Rimbush deri në',
      reloadToAria: 'Vlera e rimbushjes automatike deri në',
      turnOffQuestion: 'Të fiket rimbushja automatike?',
      turnOff: 'Fike',
      disable: 'Çaktivizo',
      openVerification: 'Hap faqen e verifikimit',
      dismiss: 'Mbyll',
      waiting: 'Duke pritur lidhjen e verifikimit…',
      verifyToContinue: 'Verifiko për të vazhduar',
      openPortal: 'Hap portalin',
      currentPlan: 'Plani aktual',
      scheduled: 'I planifikuar',
      downgrade: 'Zbrit planin',
      backToBilling: 'Kthehu te faturimi',
      plans: 'Planet',
      noPlans: 'Aktualisht nuk ka plane të disponueshme për ndryshim.',
      tryAgain: 'Provo përsëri'
    },
    memoryProvider: {
      loadFailed: error => `Cilësimet e ofruesit të memories dështuan të ngarkohen: ${error}`,
      retry: 'Riprovo',
      loading: 'Duke ngarkuar cilësimet e ofruesit të memories...',
      settingsTitle: label => `Cilësimet e ${label}`,
      pillSet: label => `${label} është vendosur`,
      pillUnset: label => `${label} nuk është vendosur`,
      fullConfig: 'Konfigurimi i plotë…'
    }
  },
  skills: {
    tabSkills: 'Aftësi',
    tabToolsets: 'Mjete',
    tabMcp: 'MCP',
    tabHub: 'Shfleto Hub',
    all: 'Të gjitha',
    searchSkills: 'Kërko aftësi...',
    searchToolsets: 'Kërko mjete...',
    refresh: 'Rifresko aftësitë',
    refreshing: 'Po rifreskohen aftësitë',
    loading: 'Po ngarkohen mundësitë...',
    noSkillsTitle: 'Nuk u gjetën aftësi',
    noSkillsDesc: 'Provo një kërkim më të gjerë ose një kategori tjetër.',
    noToolsetsTitle: 'Nuk u gjetën grupe mjetesh',
    noToolsetsDesc: 'Provo një kërkim më të gjerë.',
    noDescription: 'Nuk ka përshkrim.',
    configured: 'Konfiguruar',
    needsKeys: 'Kërkon çelësa',
    visionModelHint:
      'Vizioni përdor konfigurimin e modelit ndihmës — modeli që mbështet imazhe zgjidhet atje, jo për secilin ofrues këtu.',
    visionModelLink: 'Zgjidh modelin e vizionit në Cilësimet → Modelet',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} grupe mjetesh të aktivizuara`,
    configureToolset: label => `Konfiguro ${label}`,
    toggleToolset: label => `Ndërro grupin e mjeteve ${label}`,
    skillsLoadFailed: 'Aftësitë nuk u ngarkuan',
    toolsetsRefreshFailed: 'Grupet e mjeteve nuk u rifreskuan',
    skillEnabled: 'Aftësia u aktivizua',
    skillDisabled: 'Aftësia u çaktivizua',
    toolsetEnabled: 'Grupi i mjeteve u aktivizua',
    toolsetDisabled: 'Grupi i mjeteve u çaktivizua',
    appliesToNewSessions: name => `${name} vlen për sesionet e reja.`,
    failedToUpdate: name => `Përditësimi i ${name} dështoi`,
    sortMostUsed: 'Më të përdorurat',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Më të përdorurat',
    sortLeastUsedAsc: '↑ Më pak të përdorurat',
    enableAll: 'Aktivizo të gjitha',
    disableAll: 'Çaktivizo të gjitha',
    disableUnused: 'Çaktivizo të papërdorurat',
    bulkUpdated: count => `Përditësuar ${count} ${count === 1 ? 'artikull' : 'artikuj'} për sesione të reja.`,
    bulkNoChange: 'Asgjë për të ndryshuar.',
    usageCount: count => `përdorur ${count}×`,
    provenance: {
      agent: 'Mësuar',
      bundled: 'Të integruara',
      hub: 'Qendër'
    },
    emptyNoneFound: noun => `Nuk u gjet ${noun}`,
    emptyNothingMatches: query => `Asgjë nuk përputhet me “${query}”.`,
    emptyNoneAvailable: noun => `Nuk ka ende ${noun} në dispozicion.`,
    changesApplyNewSessions: 'Ndryshimet zbatohen për sesionet e reja.',
    skillUpdated: 'Aftësia u përditësua',
    edit: 'Redakto',
    archive: 'Arkivo',
    skillArchivedTitle: 'Aftësia u arkivua',
    skillArchivedMessage: 'Mund të rikthehet me openamer curator restore.',
    hub: {
      searchPlaceholder: 'Kërko në qendrën e aftësive',
      search: 'Kërko',
      searching: 'Po kërkohet...',
      connectingHubs: 'Po lidhet me qendrat e aftësive...',
      connectedHubs: 'Qendra të lidhura:',
      featured: 'Aftësi të zgjedhura',
      landingHint:
        'Kërko në qendër për të shfletuar aftësi të instalueshme nga indeksi zyrtar, GitHub dhe burimet e komunitetit.',
      noResults: 'Nuk u gjetën aftësi përputhëse në qendër.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'rezultat' : 'rezultate'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Kohë e skaduar: ${sources}`,
      installed: 'Instaluar',
      install: 'Instalo',
      installing: 'Po instalohet...',
      uninstall: 'Çinstalo',
      uninstalling: 'Po çinstalohet...',
      updateAll: 'Përditëso të instaluarat',
      updating: 'Po përditësohet...',
      preview: 'Pamje paraprake',
      scan: 'Skano',
      scanning: 'Po skanohet...',
      close: 'Mbyll',
      files: 'Skedarë',
      noReadme: 'Kjo aftësi nuk ka pamje paraprake të SKILL.md.',
      trust: {
        builtin: 'e integruar',
        trusted: 'e besuar',
        community: 'komunitet'
      },
      verdictSafe: 'E sigurt',
      verdictCaution: 'Kujdes',
      verdictDangerous: 'E rrezikshme',
      policyAllow: 'Instalimi lejohet',
      policyAsk: 'Rishiko përpara instalimit',
      policyBlock: 'Instalimi u bllokua nga politika',
      findings: count => `${count} ${count === 1 ? 'gjetje' : 'gjetje'}`,
      noFindings: 'Nuk ka gjetje sigurie.',
      installStarted: name => `Po instaloj ${name}...`,
      uninstallStarted: name => `Duke çinstaluar ${name}...`,
      updateStarted: 'Duke përditësuar aftësitë e instaluara...',
      actionFailed: 'Veprimi i aftësisë dështoi',
      actionLog: 'Regjistri i veprimeve',
      loadFailed: 'Hub-i i aftësive nuk u ngarkua',
      previewFailed: 'Parapamja e aftësisë dështoi',
      scanFailed: 'Skanimi i sigurisë dështoi',
      searchFailed: 'Kërkimi në hub dështoi'
    },
    tabPlugins: 'Plugin-et',
    searchPlugins: 'Kërko plugin-e...',
    pluginsCount: n => `${n} shtojca`,
    pluginsEmptyTitle: 'Asnjë plugin i gjetur',
    pluginsEmptyDesc:
      'Instalo një nga një depo Git më sipër — plugin-et e agentit mbeten inaktivë derisa të aktivizohen.',
    pluginsNoMatch: 'Asnjë plugin nuk përputhet me këtë kërkim',
    pluginsLoadFailed: 'Nuk u ngarkuan plugin-et',
    pluginsInstall: 'Instalo',
    pluginsInstallOk: name => `Plugin-i "${name}" u instalua`,
    pluginsInstallFailed: 'Instalimi dështoi',
    pluginsInstallPlaceholder: 'pronari/repo ose https://github.com/pronari/repo',
    pluginsRescan: 'Rifresko',
    pluginsRescanFailed: 'Rifreskimi dështoi',
    pluginsStatusDisabled: 'i çaktivizuar',
    pluginsStatusEnabled: 'i aktivizuar',
    pluginsSearchFailed: 'Kërkimi në GitHub dështoi',
    pluginsDiscoverAction: query => `Kërko në GitHub për "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repozitorë të etiketuar openamer-plugin për "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Asgjë në GitHub për "${query}" — kërkimi gjen vetëm depo që kanë temën openamer-plugin, dhe kërkimi i paautentikuar në GitHub është i kufizuar. Instalo një pronar/repo të saktë më sipër.`,
    pluginsStatusInactive: 'inaktiv',
    pluginsToggleFailed: 'Nuk u ndryshua gjendja e plugin-it'
  },
  starmap: {
    title: 'Grafiku i kujtesës',
    subtitle: (nodes, clusters) => `${nodes} aftësi në ${clusters} kategori`,
    close: 'Mbyll grafikun e kujtesës',
    refresh: 'Rifresko',
    memory: 'Kujtesa',
    filterAll: 'Të gjitha',
    filterUsed: 'Përdorur',
    filterLearned: 'Mësuar',
    viewGraph: 'Grafik',
    loadFailed: 'Nuk u ngarkua grafiku i kujtesës',
    loading: 'Duke u ngarkuar…',
    emptyTitle: 'Asgjë e mësuar ende',
    emptyDesc: 'Ndërsa OpenAmer krijon aftësi dhe kujtime për punën tënde, ato shfaqen këtu.',
    share: 'Shpërndaj hartën',
    shareHint:
      'Kopjo kodin për të ndarë këtë hartë, ose ngjit një për ta ngarkuar. Përfshin vetëm strukturën, jo tekstin e kujtesës ose të aftësive.',
    shareTitle: 'Importo / eksporto hartën',
    sharePlaceholder: 'Ngjit një kod harte…',
    copy: 'Kopjo kodin e hartës',
    copied: 'U kopjua!',
    importMap: 'Importo një hartë',
    importBtn: 'Ngarko',
    importEmpty: 'Ngjit një kod harte për ta ngarkuar.',
    importSuccess: nodes => `Ngarkuar një hartë me ${nodes} ${nodes === 1 ? 'nyjë' : 'nyje'}.`,
    importedBadge: 'hartë e importuar',
    resetToMine: 'Kthehu në hartën time'
  },
  agents: {
    close: 'Mbyll agjentët',
    title: 'Pema e nisjes',
    subtitle: 'Aktiviteti në kohë reale i nënagjentëve për raundin aktual.',
    emptyTitle: 'Nuk ka nënagjentë aktivë',
    emptyDesc: 'Kur një raund delegon punë, agjentët fëmijë transmetojnë progresin e tyre këtu.',
    running: 'Në ekzekutim',
    failed: 'Dështoi',
    done: 'Kryer',
    streaming: 'Transmetim',
    files: 'Skedarë',
    moreFiles: count => `+${count} skedarë të tjerë`,
    delegation: index => `Delegimi ${index}`,
    workers: count => `${count} punëtorë`,
    workersActive: count => `${count} aktivë`,
    agentsCount: count => `${count} ${count === 1 ? 'agjent' : 'agjentë'}`,
    activeCount: count => `${count} aktivë`,
    failedCount: count => `${count} dështuan`,
    toolsCount: count => `${count} mjete`,
    filesCount: count => `${count} skedarë`,
    updatedAgo: age => `përditësuar ${age}`,
    ageNow: 'tani',
    ageSeconds: seconds => `${seconds} sek më parë`,
    ageMinutes: minutes => `${minutes} min më parë`,
    ageHours: hours => `${hours} orë më parë`,
    ageDays: days => `${days} ditë më parë`,
    durationSeconds: seconds => `${seconds}s`,
    durationMinutes: (minutes, seconds) => `${minutes}m ${seconds}s`,
    tokens: value => `${value} tokenë`
  },
  commandCenter: {
    close: 'Mbyll qendrën e komandës',
    paletteTitle: 'Paleta e komandave',
    back: 'Kthehu',
    searchPlaceholder: 'Kërko sesione, pamje dhe veprime',
    goTo: 'Shko te',
    goToSession: 'Shko te sesioni',
    branches: 'Degët',
    commands: 'Komandat',
    startInBranch: branch => `Bisedë e re në ${branch}`,
    commandCenter: 'Qendra e komandave',
    appearance: 'Pamja',
    settings: 'Cilësimet',
    changeTheme: 'Ndrysho temën',
    changeColorMode: 'Ndrysho modalitetin e ngjyrave…',
    pets: {
      title: 'Kafshët shtëpiake',
      placeholder: 'Kërko kafshë shtëpiake…',
      loading: 'Po ngarkohet galeria e petdex…',
      error: 'Nuk u arrit galeria e petdex.',
      staleBackend: 'Rinis OpenAmer për të përdorur kafshët shtëpiake — backend-i është më i vjetër se ky funksion.',
      empty: 'Nuk ka kafshë shtëpiake që përputhen.',
      turnOff: 'Fike',
      turnOn: 'Aktivizo',
      installed: 'Instaluar',
      generatedTag: 'Gjeneruar',
      adoptFailed: 'Nuk mund të adoptohej kafshëza.',
      toggleFailed: 'Nuk mund të ndërrohej gjendja e kafshëzës.',
      noneAvailable: 'Nuk ka kafshëza të disponueshme — zgjidh një më poshtë për ta instaluar.'
    },
    generatePet: {
      title: 'Gjenero një kafshëz',
      placeholder: 'Përshkruaj një kafshëz për ta gjeneruar…',
      promptHint: 'Shkruaj një përshkrim, pastaj shtyp Enter për të hartuar katër pamje.',
      readyHint: 'Shtyp Enter për të hartuar katër pamje nga përshkrimi yt.',
      generate: 'Gjenero',
      generating: 'Duke gjeneruar…',
      retry: 'Provo përsëri',
      hatch: 'Çele',
      spawning: 'Duke u shfaqur…',
      hatching: 'Duke çelur kafshëzën tënde…',
      hatchingSub: 'Duke e sjellë në jetë…',
      hatched: 'Ka çelur!',
      hatchRow: (_state, done, total) => `Po skicohet korniza ${done} nga ${total}…`,
      hatchComposing: 'Duke e montuar…',
      hatchSaving: 'Pothuajse gati…',
      namePlaceholder: 'Emërto kafshën tënde',
      staleBackend: 'Përditëso OpenAmer për të gjeneruar kafshë shtëpiake.',
      backgroundHint: 'Mund ta mbyllësh — OpenAmer do të të njoftojë kur të përfundojë.',
      slowProviderHint: 'Kjo mund të zgjasë disa minuta',
      remix: 'Ripërziej',
      remixConfirmTitle: 'Ta ripërziejmë këtë pamje?',
      remixConfirmBody:
        'Kjo gjeneron një grup të ri skicash duke e përdorur këtë si pikënisje. Mund të zgjasë disa minuta.',
      genericError: 'Gjenerimi dështoi — provo përsëri ose zgjidh një sugjerim.',
      referenceImageTooLarge: 'Imazhi referues është shumë i madh. Përdor një nën 16 MB.',
      referenceImageInvalid: 'Imazhi referues nuk mund të lexohej. Provo PNG, JPG, WebP ose GIF.',
      adopt: 'Adopto',
      startOver: 'Fillo nga e para'
    },
    installTheme: {
      title: 'Instalo temë…',
      pageTitle: 'Instalo temën',
      placeholder: 'Kërko në VS Code Marketplace...',
      loading: 'Po kërkohet në Marketplace...',
      error: 'Nuk mund të lidhemi me Marketplace.',
      empty: 'Nuk u gjetën tema përputhëse.',
      install: 'Instalo',
      installing: 'Po instalohet...',
      installed: 'Instaluar',
      installs: count => `${count} instalime`
    },
    settingsFields: 'Fushat e cilësimeve',
    mcpServers: 'Serverët MCP',
    archivedChats: 'Biseda të arkivuara',
    sections: {
      maintenance: 'Mirëmbajtje',
      sessions: 'Sesione',
      system: 'Sistem',
      usage: 'Përdorimi'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostikim, kopje rezervë, kurator dhe të dhëna memorieje',
      sessions: 'Kërko dhe menaxho sesionet',
      system: 'Statusi, regjistrat dhe veprimet e sistemit',
      usage: 'Tokenë, kosto dhe aktivitet aftësish me kalimin e kohës'
    },
    nav: {
      newChat: {
        title: 'Sesion i ri',
        detail: 'Nis një sesion të ri'
      },
      settings: {
        title: 'Cilësimet',
        detail: 'Konfiguro OpenAmer për desktop'
      },
      skills: {
        title: 'Aftësitë',
        detail: 'Aftësitë, mjetet dhe serverët MCP'
      },
      messaging: {
        title: 'Mesazhet',
        detail: 'Konfiguro Telegram, Slack, Discord dhe më shumë'
      },
      artifacts: {
        title: 'Artefaktet',
        detail: 'Shfleto rezultatet e gjeneruara'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Paneli i sesioneve',
        detail: 'Kërko, fikso dhe menaxho sesionet'
      },
      system: {
        title: 'Paneli i sistemit',
        detail: 'Statusi i portës, regjistrat, rindezja/përditësimi'
      },
      usage: {
        title: 'Paneli i përdorimit',
        detail: 'Aktiviteti i tokenëve, kostos dhe aftësive'
      }
    },
    providerNavigate: 'Navigo',
    providerSessions: 'Sesionet',
    refresh: 'Rifresko',
    refreshing: 'Po rifreskohet...',
    noResults: 'Nuk u gjetën rezultate përputhëse.',
    pinSession: 'Fikso sesionin',
    unpinSession: 'Hiq fiksimin e sesionit',
    exportSession: 'Eksporto sesionin',
    deleteSession: 'Fshi sesionin',
    noSessions: 'Nuk ka sesione ende.',
    gatewayRunning: 'Porta e mesazheve në punë',
    gatewayStopped: 'Porta e mesazheve e ndalur',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sesione aktive ${count}`,
    restartGateway: 'Rinis portën e mesazheve',
    gatewayRestartFailed: 'Rinisja e portës dështoi.',
    updateOpenAmer: 'Përditëso OpenAmer',
    actionRunning: 'në punë',
    actionDone: 'përfunduar',
    actionFailed: 'dështuar',
    actionStartedWaiting: 'Veprimi nisi, po pritet statusi...',
    loadingStatus: 'Po ngarkohet statusi...',
    recentLogs: 'Regjistrat e fundit',
    noLogs: 'Nuk ka regjistra të ngarkuar ende.',
    days: count => `${count}ditë`,
    statSessions: 'Sesione',
    statApiCalls: 'Thirrje API',
    statTokens: 'Tokenë hyrje/dalje',
    statCost: 'Kosto e vlerësuar',
    actualCost: cost => `aktuale ${cost}`,
    loadingUsage: 'Po ngarkohet përdorimi...',
    noUsage: period => `Nuk ka përdorim në ${period} ditët e fundit.`,
    retry: 'Riprovo',
    dailyTokens: 'Tokenë ditorë',
    input: 'hyrje',
    output: 'dalje',
    noDailyActivity: 'Nuk ka aktivitet ditor.',
    topModels: 'Modelet kryesore',
    noModelUsage: 'Nuk ka përdorim modelesh ende.',
    topSkills: 'Aftësitë kryesore',
    noSkillActivity: 'Nuk ka aktivitet aftësish ende.',
    actions: count => `${count} veprime`,
    logFile: 'Skedari i regjistrit',
    logLevel: 'Niveli',
    logSearchPlaceholder: 'Filtro rreshtat e regjistrit...',
    maintenance: {
      runOps: 'Diagnostika',
      doctor: 'Ekzekuto doktorin',
      doctorDesc: 'Kontrollo shëndetin e instalimit, konfigurimit dhe ofruesve',
      securityAudit: 'Auditim sigurie',
      securityAuditDesc: 'Skano konfigurimin dhe aftësitë për cilësime të rrezikshme',
      backup: 'Krijo kopje rezervë',
      backupDesc: 'Kompreso konfigurimin, kujtimet, aftësitë dhe sesionet',
      debugShare: 'Ndarja e diagnostikimit',
      debugShareDesc:
        'Ngarko një raport të redaktuar + regjistra, merr lidhje për ndarje (fshihen automatikisht pas 6 orësh)',
      debugShareRunning: 'Po ngarkohet raporti i diagnostikimit...',
      debugShareLinks: 'Lidhjet e ndarjes',
      debugShareFailed: 'Ndarja e diagnostikimit dështoi',
      copyLink: 'Kopjo lidhjen',
      linkCopied: 'Lidhja u kopjua',
      curator: 'Kuratori i aftësive',
      curatorDesc: 'Rishikim në sfond që arkivon aftësi të vjetruara të krijuara nga agjenti',
      curatorPaused: 'Në pauzë',
      curatorActive: 'Aktiv',
      curatorDisabled: 'Çaktivizuar',
      curatorLastRun: when => `Ekzekutimi i fundit ${when}`,
      curatorNeverRan: 'Nuk është ekzekutuar kurrë',
      pause: 'Pauzo',
      resume: 'Vazhdo',
      runNow: 'Ekzekuto tani',
      memoryData: 'Të dhënat e kujtesës',
      memoryDataDesc: 'Skedarë kujtese të integruar që injektohen në çdo sesion',
      memoryProvider: name => `Ofruesi aktiv: ${name}`,
      builtinMemory: 'të integruara',
      memoryFile: 'Memoria e agjentit (MEMORY.md)',
      userFile: 'Profili i përdoruesit (USER.md)',
      bytes: size => size,
      empty: 'bosh',
      resetMemory: 'Rivendos memorien',
      resetUser: 'Rivendos profilin',
      resetAll: 'Rivendos të dyja',
      resetConfirm: target => `Të fshihet ${target}? Ky veprim nuk mund të kthehet.`,
      resetDone: files => `U fshi ${files}.`,
      resetFailed: 'Rivendosja e memories dështoi',
      actionStarted: name => `${name} u nis — po ndjek regjistrin...`,
      actionFailed: name => `${name} dështoi të nisej`,
      running: 'Po ekzekutohet...',
      viewLog: 'Regjistri i veprimeve'
    }
  },
  messaging: {
    search: 'Kërko mesazhe...',
    loading: 'Po ngarkohen platformat e mesazheve...',
    loadFailed: 'Platformat e mesazheve dështuan të ngarkohen',
    states: {
      connected: 'I lidhur',
      connecting: 'Po lidhet',
      disabled: 'I çaktivizuar',
      fatal: 'Gabim',
      gateway_stopped: 'Porta e mesazheve u ndal',
      not_configured: 'Kërkon konfigurim',
      pending_restart: 'Kërkohet rinisje',
      retrying: 'Po provohet përsëri',
      startup_failed: 'Nisja dështoi'
    },
    unknown: 'E panjohur',
    hintPendingRestart: 'Rinis portën nga shiriti i statusit për të zbatuar këtë ndryshim.',
    hintGatewayStopped: "Nis portën nga shiriti i statusit për t'u lidhur.",
    credentialsSet: 'Kredencialet u caktuan',
    needsSetup: 'Kërkon konfigurim',
    gatewayStopped: 'Porta e mesazheve u ndal',
    getCredentials: 'Merr kredencialet e tua',
    openSetupGuide: 'Hap udhëzuesin e konfigurimit',
    required: 'Kërkohet',
    recommended: 'Rekomandohet',
    advanced: count => `Të avancuara (${count})`,
    noTokenNeeded:
      'Kjo platformë nuk kërkon token këtu. Përdor udhëzuesin e konfigurimit më sipër, më pas aktivizoje më poshtë.',
    enabled: 'Aktivizuar',
    disabled: 'Çaktivizuar',
    unsavedChanges: 'Ndryshime të paruajtura',
    saving: 'Po ruhet...',
    saveChanges: 'Ruaj ndryshimet',
    saved: 'U ruajt',
    replaceValue: 'Zëvendëso vlerën aktuale',
    openDocs: 'Hap dokumentacionin',
    clearField: key => `Pastro ${key}`,
    enableAria: name => `Aktivizo ${name}`,
    disableAria: name => `Çaktivizo ${name}`,
    platformEnabled: name => `${name} u aktivizua`,
    platformDisabled: name => `${name} u çaktivizua`,
    restartToApply: 'Ky ndryshim hyn në fuqi pas rindezjes së portës.',
    setupSaved: name => `Konfigurimi i ${name} u ruajt`,
    restartToReconnect: 'Kredencialet e reja hyjnë në fuqi pas rindezjes së portës.',
    keyCleared: key => `${key} u pastrua`,
    setupUpdated: name => `Konfigurimi i ${name} u përditësua.`,
    failedUpdate: name => `Nuk u përditësua ${name}`,
    failedSave: name => `Nuk u ruajt ${name}`,
    failedClear: key => `Nuk u pastrua ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Çelësi i botit',
        help: 'Krijo një bot me @BotFather, pastaj ngjit tokenin që të jep.',
        placeholder: 'Ngjit tokenin e botit të Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID-të e lejuara të përdoruesve të Telegram',
        help: "E rekomanduar. ID numerike të ndara me presje nga @userinfobot. Pa këtë, kushdo mund t'i dërgojë mesazhe direkt botit tënd."
      },
      TELEGRAM_PROXY: {
        label: 'URL e ndërmjetësit',
        help: 'Nevojitet vetëm në rrjetet ku Telegram është i bllokuar.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Çelësi i botit',
        help: 'Krijo një aplikacion në Discord Developer Portal, shto një bot, pastaj ngjit tokenin e tij.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID-të e lejuara të përdoruesve të Discord',
        help: 'Rekomandohet. ID-të e përdoruesve të Discord të ndara me presje.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Stili i përgjigjes',
        help: 'first, all, ose off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Lejo të gjithë përdoruesit e Discord',
        help: "Vetëm për zhvillim. Kur është true, kushdo mund t'i dërgojë DM botit pa listë të lejuar."
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID e kanalit kryesor',
        help: 'Kanali ku boti dërgon mesazhe proaktive (output cron, kujtues).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Emri i kanalit kryesor',
        help: 'Emri i shfaqur për kanalin kryesor në log dhe status.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Lejo të gjithë përdoruesit e iMessage',
        help: 'Kur është true, anashkalo listën e lejuar të BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Lejo të gjithë përdoruesit e Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Kanali kryesor'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Lejo të gjithë përdoruesit e QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Kanali kryesor i QQ',
        help: 'Kanali ose grupi i parazgjedhur për dërgimin me cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Emri i kanalit kryesor të QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Çelësi i botit të Slack',
        help: 'Përdorni token-in e botit nga OAuth & Permissions pas instalimit të aplikacionit tuaj Slack.',
        placeholder: 'Ngjitni token-in e botit të Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token-i i aplikacionit Slack',
        help: 'Përdorni token-in e nivelit të aplikacionit që kërkohet për Socket Mode.',
        placeholder: 'Ngjitni token-in e aplikacionit Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID-të e përdoruesve të lejuar të Slack',
        help: 'Rekomandohet. ID-të e përdoruesve të Slack të ndara me presje.'
      },
      MATTERMOST_URL: {
        label: 'URL e serverit',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Çelësi i botit'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID-të e përdoruesve të lejuar',
        help: 'Rekomandohet. ID-të e përdoruesve të Mattermost të ndara me presje.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL e homeserver-it',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token-i i aksesit'
      },
      MATRIX_USER_ID: {
        label: 'ID e përdoruesit të botit',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID-të e përdoruesve të lejuar të Matrix',
        help: 'Rekomandohet. ID-të e përdoruesve në formatin @user:server, të ndara me presje.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL e urës Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL e një ure REST signal-cli që është në punë.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Numri i telefonit',
        help: 'Numri i regjistruar me urën tënde signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Përdoruesit e lejuar të Signal',
        help: 'Rekomandohet. Identifikues Signal të ndarë me presje.'
      },
      WHATSAPP_ENABLED: {
        label: 'Aktivizo urën WhatsApp',
        help: 'Vendoset automatikisht nga ndërprerësi më poshtë. Lëre ashtu, përveç nëse e di se të duhet.'
      },
      WHATSAPP_MODE: {
        label: 'Modaliteti i urës'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Përdoruesit e lejuar të WhatsApp',
        help: 'Rekomandohet. Numra telefoni ose ID WhatsApp të ndarë me presje.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Kërko webhook-e...',
    loading: 'Po ngarkohen webhook-et...',
    loadFailed: 'Webhook-et nuk u ngarkuan',
    subscriptions: (count: number) => `Abonimet (${count})`,
    hint: 'Ndryshimet e abonimeve ringarkohen menjëherë sapo marrësi të jetë në punë. Abonimet e çaktivizuara refuzojnë ngjarjet hyrëse.',
    empty: 'Nuk ka ende abonime webhook.',
    disabledTitle: 'Marrësi i webhook-eve është çaktivizuar',
    disabledBody:
      'Webhook-et janë platformë më vete e gateway-it. Aktivizoji këtu për të pranuar ngjarje HTTP hyrëse; kanalet e bisedës nevojiten vetëm kur një abonim dërgon te Telegram, Discord, Slack ose një kanal tjetër.',
    enable: 'Aktivizo webhookët',
    enabling: 'Po aktivizohet...',
    enabled: (name: string) => `Aktivizuar: "${name}"`,
    disabled: (name: string) => `Çaktivizuar: "${name}"`,
    enableRow: 'Aktivizo',
    disableRow: 'Çaktivizo',
    delete: 'Fshi',
    deleting: 'Po fshihet...',
    deleted: 'Webhook-u u fshi',
    deleteTitle: 'Fshi webhook-un',
    deleteDescPrefix: 'Kjo do të heqë përgjithmonë ',
    deleteDescSuffix: '. Ky veprim nuk mund të zhbëhet.',
    deleteFailed: (name: string) => `Fshirja e "${name}" dështoi`,
    toggleFailed: (name: string) => `Përditësimi i "${name}" dështoi`,
    newSubscription: 'Abonim i ri',
    restarting: 'Porta po rindizet...',
    restartNeeded:
      'Webhookët janë aktivizuar, por porta ende duhet të rindizet para se marrësi të mund të vihet online.',
    restartGateway: 'Rindiz portën',
    restartingGateway: 'Po rindizet...',
    restartFailed: (detail: string) => `Rindizja e portës dështoi${detail}`,
    enabledRestarting: 'Webhook-et u aktivizuan; porta po riniset...',
    all: '(të gjitha)',
    deliverOnly: 'dorëzo vetëm',
    createdTitle: 'Abonimi u krijua',
    createdSecretHint: 'Kopjo sekretin tani — shfaqet vetëm një herë.',
    webhookUrl: 'URL e njoftimit web',
    secretOnce: 'Sekreti (shfaqet një herë)',
    done: 'U krye',
    fieldName: 'Emri',
    fieldNamePlaceholder: 'p.sh. github-push',
    fieldDescription: 'Përshkrimi',
    fieldDescriptionPlaceholder: 'Çfarë bën ky webhook (opsionale)',
    fieldEvents: 'Ngjarjet',
    fieldEventsPlaceholder: 'të ndara me presje, lëre bosh për të gjitha',
    fieldSkills: 'Aftësitë',
    fieldSkillsPlaceholder: 'emra aftësish të ndara me presje (opsionale)',
    fieldDeliver: 'Dorëzo te',
    fieldDeliverOnly: 'Dorëzo vetëm ngarkesën',
    fieldPrompt: 'Udhëzim',
    fieldPromptPlaceholder: 'Udhëzime për agjentin kur aktivizohet ky webhook (opsionale)',
    nameRequired: 'Emri kërkohet',
    create: 'Krijo',
    creating: 'Duke krijuar...',
    created: 'Krijuar',
    createFailed: (detail: string) => `Krijimi dështoi: ${detail}`,
    copy: 'Kopjo',
    deliverOptions: {
      log: 'Regjistri',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Postë elektronike',
      github_comment: 'Koment në GitHub'
    }
  },
  profiles: {
    close: 'Mbyll profilet',
    nameHint: 'Shkronja të vogla, shifra, viza dhe nënviza. Duhet të fillojë me shkronjë ose shifër.',
    title: 'Profilet',
    count: count => `${count} ${count === 1 ? 'profil' : 'profile'}`,
    search: 'Kërko profile...',
    loading: 'Duke ngarkuar profilet...',
    newProfile: 'Profil i ri',
    allProfiles: 'Të gjitha profilet',
    showAllProfiles: 'Shfaq të gjitha profilet',
    switchToProfile: name => `Kaloni në ${name}`,
    manageProfiles: 'Menaxhoni profilet…',
    actionsFor: name => `Veprimet për ${name}`,
    color: 'Ngjyra…',
    colorFor: name => `Ngjyra për ${name}`,
    setColor: color => `Vendos ngjyrën ${color}`,
    autoColor: 'Automatik',
    noProfiles: 'Shtyllat nuk ekzistojnë ende.',
    selectPrompt: 'Zgjidhni një profil për të parë detajet.',
    refresh: 'Rifresko profilet',
    refreshing: 'Rifreskimi i profileve',
    default: 'standard',
    skills: count => `${count} ${count === 1 ? 'aftësi' : 'aftësi'}`,
    env: 'mjedis',
    defaultBadge: 'Standard',
    rename: 'Riemëro',
    renameMenu: 'Riemëro…',
    editSoul: 'Edito SOUL.md…',
    copySetup: 'Kopjo konfigurimin',
    copying: 'Kopjimi...',
    modelLabel: 'Modeli',
    skillsLabel: 'Aftësi',
    notSet: 'Nuk është caktuar',
    soulDesc: 'Prompti i sistemit dhe udhëzimet e personazhit të integruara në këtë profil.',
    soulOptional: 'opsionale',
    soulPlaceholder: mode => `Prompti i sistemit / personazhi për këtë profil.
Lëre bosh për të mbajtur parazgjedhjen ${mode}.`,
    soulPlaceholderCloned: 'klonuar',
    soulPlaceholderEmpty: 'bosh',
    unsavedChanges: 'Ndryshime të papëruajtura',
    loadingSoul: 'Po ngarkohet SOUL.md...',
    emptySoul: 'SOUL.md bosh — fillo të shkruash personazhin...',
    saving: 'Po ruhet...',
    saveSoul: 'Ruaj SOUL.md',
    deleteTitle: 'Fshi profilin?',
    deleteDescPrefix: 'Kjo do të fshijë ',
    deleteDescMid: ' dhe do të heqë ',
    deleteDescSuffix: ' direktoria. Ky veprim nuk mund të anulohet.',
    deleting: 'Po fshihet...',
    createDesc: 'Profilet janë mjedise të pavarura OpenAmer: konfigurim, aftësi dhe SOUL.md të ndara.',
    nameLabel: 'Emri',
    cloneFrom: 'Klono nga',
    cloneFromNone: 'Asnjë (bosh)',
    cloneFromDesc: 'Kopjon konfigurimin, aftësitë dhe SOUL.md nga profili burimor i zgjedhur.',
    cloneFromDefault: 'Klono nga profili i parazgjedhur',
    cloneFromDefaultDesc: 'Kopjo konfigurimin, aftësitë dhe SOUL.md nga profili yt i parazgjedhur.',
    invalidName: hint => `Emër i pavlefshëm. ${hint}`,
    nameRequired: 'Emri kërkohet.',
    creating: 'Po krijohet...',
    createAction: 'Krijo profil',
    renameTitle: 'Riemërto profilin',
    renameDescPrefix: 'Riemërtimi përditëson drejtorinë e profilit dhe çdo skript mbështjellës në ',
    renameDescSuffix: '.',
    newNameLabel: 'Emri i ri',
    renaming: 'Po riemërtohet...',
    created: 'Profili u krijua',
    renamed: 'Profili u riemërtua',
    deleted: 'Profili u fshi',
    setupCopied: 'Komanda e konfigurimit u kopjua',
    soulSaved: 'SOUL.md u ruajt',
    failedLoad: 'Ngarkimi i profileve dështoi',
    failedDelete: 'Fshirja e profilit dështoi',
    failedCopy: 'Kopjimi i komandës së konfigurimit dështoi',
    failedLoadSoul: 'Ngarkimi i SOUL.md dështoi',
    failedSaveSoul: 'Ruajtja e SOUL.md dështoi',
    failedCreate: 'Krijimi i profilit dështoi',
    failedRename: 'Riemërtimi i profilit dështoi'
  },
  cron: {
    close: 'Mbyll cron',
    title: 'Punë të planifikuara',
    count: count => `${count} ${count === 1 ? 'detyrë' : 'detyra'}`,
    search: 'Kërko punë cron...',
    loading: 'Po ngarkohen punët cron...',
    states: {
      enabled: 'aktivizuar',
      scheduled: 'planifikuar',
      running: 'në ekzekutim',
      paused: 'në pauzë',
      disabled: 'çaktivizuar',
      error: 'gabim',
      completed: 'përfunduar'
    },
    deliveryLabels: {
      local: 'Ky kompjuter',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Postë elektronike'
    },
    scheduleLabels: {
      daily: 'Ditor',
      weekdays: 'Ditët e javës',
      weekly: 'Javor',
      monthly: 'Mujor',
      hourly: 'Orar',
      'every-15-minutes': 'Çdo 15 minuta',
      custom: 'Personalizuar'
    },
    scheduleHints: {
      daily: 'Çdo ditë në 9:00 paradite',
      weekdays: 'Nga e hëna në të premte në 9:00 paradite',
      weekly: 'Çdo të hënë në 9:00 paradite',
      monthly: 'Dita e parë e çdo muaji në 9:00 paradite',
      hourly: 'Në fillim të çdo ore',
      'every-15-minutes': 'Çdo 15 minuta',
      custom: 'Sintaksë cron ose gjuhë natyrale'
    },
    days: {
      '0': 'E diel',
      '1': 'E hënë',
      '2': 'E martë',
      '3': 'E mërkurë',
      '4': 'E enjte',
      '5': 'E premte',
      '6': 'E shtunë',
      '7': 'E diel'
    },
    dayFallback: value => `dita ${value}`,
    everyDayAt: time => `Çdo ditë në ${time}`,
    weekdaysAt: time => `Ditët e javës në ${time}`,
    everyDayOfWeekAt: (day, time) => `Çdo ${day} në ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Çdo muaj në ditën ${dayOfMonth} në ${time}`,
    topOfHour: 'Në fillim të çdo ore',
    everyHourAt: minute => `Çdo orë në :${minute}`,
    newCron: 'Cron i ri',
    emptyDescNew:
      "Programo një kërkesë për t'u ekzekutuar sipas një shprehjeje cron. OpenAmer do ta ekzekutojë dhe do t'i dërgojë rezultatet te destinacioni që zgjidhni.",
    emptyDescSearch: 'Provoni një kërkim më të gjerë.',
    emptyTitleNew: 'Ende nuk ka punë të planifikuara',
    emptyTitleSearch: 'Nuk ka përputhje',
    last: 'I fundit:',
    next: 'Tjetri:',
    noRuns: 'Nuk ka ekzekutime ende',
    manage: 'Menaxho',
    showRuns: 'Shfaq ekzekutimet',
    hideRuns: 'Fshih ekzekutimet',
    runHistory: 'Historiku i ekzekutimeve',
    actionsFor: title => `Veprimet për ${title}`,
    actionsTitle: 'Veprimet e punës cron',
    resume: 'Vazhdo cron',
    pause: 'Pauzë cron',
    resumeTitle: 'Vazhdo',
    pauseTitle: 'Pauzë',
    triggerNow: 'Aktivizo tani',
    edit: 'Modifiko cron',
    deleteTitle: 'Fshi punën cron?',
    deleteDescPrefix: 'Kjo do të heqë ',
    deleteDescSuffix: ' përgjithmonë. Do të ndalojë së ekzekutuari menjëherë.',
    deleting: 'Po fshihet...',
    resumed: 'Cron-i u rifillua',
    paused: 'Cron-i u pauzua',
    triggered: 'Cron-i u aktivizua',
    deleted: 'Cron-i u fshi',
    created: 'Cron-i u krijua',
    updated: 'Cron-i u përditësua',
    failedLoad: 'Dështoi ngarkimi i punëve Cron',
    failedUpdate: 'Dështoi përditësimi i punës Cron',
    failedTrigger: 'Dështoi aktivizimi i punës Cron',
    failedDelete: 'Dështoi fshirja e punës Cron',
    failedSave: 'Dështoi ruajtja e punës Cron',
    editTitle: 'Redakto punën Cron',
    createTitle: 'Punë e re Cron',
    editDesc: 'Përditëso orarin, udhëzimin ose objektivin e dërgimit. Ndryshimet zbatohen në ekzekutimin tjetër.',
    createDesc:
      'Programo një udhëzim që të ekzekutohet automatikisht. Përdor sintaksën cron ose një frazë të natyrshme si "çdo 15 minuta".',
    nameLabel: 'Emri',
    namePlaceholder: 'Përmbledhja e mëngjesit',
    promptLabel: 'Nxitje',
    promptPlaceholder: 'Përmbledh fijet e mia të palexuara në Slack dhe më dërgo me email 5 më të mirat...',
    frequencyLabel: 'Frekuenca',
    deliverLabel: 'Dorëzo te',
    deliverNeedsHomeChannel: 'cakto fillimisht një kanal bazë',
    modelLabel: 'Modeli',
    modelDefault: 'I parazgjedhur (model global)',
    customScheduleLabel: 'Orar i personalizuar',
    customPlaceholder: '0 9 * * * ose ditët e javës në orën 9:00',
    customHint: 'Shprehje cron, ose fraza si "çdo orë" ose "ditët e javës në orën 9:00".',
    optional: 'Opsionale',
    promptRequired: 'Prompt-i kërkohet.',
    promptScheduleRequired: 'Kërkohen prompt-i dhe orari.',
    scheduleRequired: 'Kërkohet orari.',
    scriptOnlyEditHint: 'Punë vetëm me skript (pa prompt AI). ID e punës:',
    saveChanges: 'Ruaj ndryshimet',
    createAction: 'Krijo cron',
    tabs: {
      jobs: 'Punët',
      blueprints: 'Skica'
    },
    blueprints: {
      tab: 'Skica',
      startFrom: 'Fillo nga',
      custom: 'I personalizuar',
      subtitle: 'Automatizime të gatshme',
      dialogDesc: 'Plotëso detajet dhe planifikoje.',
      scheduleIt: 'Planifikoje',
      scheduling: 'Po planifikohet...',
      scheduled: 'Blueprint-i u planifikua',
      loading: 'Duke ngarkuar skicat...',
      failedLoad: 'Dështoi ngarkimi i skicave',
      emptyTitle: 'Nuk ka skica të disponueshme',
      emptyDesc: 'Nuk ka skica automatizimi të disponueshme në këtë backend.'
    },
    runOk: 'Në rregull',
    runFailed: 'Dështoi'
  },
  artifacts: {
    search: 'Kërko artefakte...',
    refresh: 'Rifresko artefaktet',
    refreshing: 'Duke rifreskuar artefaktet',
    indexing: 'Indeksimi i artefakteve të sesionit të fundit',
    tabAll: 'Të gjitha',
    tabImages: 'Imazhe',
    tabFiles: 'Skedarë',
    tabLinks: 'Lidhjet',
    noArtifactsTitle: 'Nuk u gjet asnjë artefakt',
    noArtifactsDesc: 'Imazhet e gjeneruara dhe skedarët do të shfaqen këtu gjatë sesioneve.',
    failedLoad: 'Dështoi ngarkimi i artefakteve',
    openFailed: 'Hapja dështoi',
    itemsImage: 'imazhe',
    itemsLink: 'lidhje',
    itemsFile: 'skedarë',
    itemsGeneric: 'artikuj',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} nga ${total}`,
    goToPage: (itemLabel, page) => `Shko te ${itemLabel} faqja ${page}`,
    colTitleLink: 'Titulli i lidhjes',
    colTitleFile: 'Emri',
    colTitleDefault: 'Titulli / emri',
    colLocationLink: 'URL',
    colLocationFile: 'Shtegu',
    colLocationDefault: 'Vendndodhja',
    colSession: 'Sesioni',
    kindImage: 'imazh',
    kindFile: 'skedar',
    kindLink: 'lidhje',
    chat: 'Bisedë',
    copyUrl: 'Kopjo URL-në',
    copyPath: 'Kopjo shtegun'
  },
  sidebar: {
    nav: {
      'new-session': 'Sesion i ri',
      skills: 'Aftësitë',
      messaging: 'Mesazhimi',
      artifacts: 'Artefaktet'
    },
    searchAria: 'Kërko sesione',
    searchPlaceholder: 'Kërko sesione…',
    clearSearch: 'Pastro kërkimin',
    noMatch: query => `Asnjë sesion nuk përputhet me “${query}”.`,
    results: 'Rezultatet',
    pinned: 'Të fiksuara',
    sessions: 'Sesionet',
    cronJobs: 'Detyrat cron',
    groupAriaGrouped: 'Shfaq sesionet si një listë e vetme',
    groupAriaUngrouped: 'Grupo sesionet sipas hapësirës së punës',
    showProjects: 'Shfaq projektet',
    showSessions: 'Shfaq sesionet',
    groupTitleGrouped: 'Hiq grupimin e sesioneve',
    groupTitleUngrouped: 'Grupo sipas hapësirës së punës',
    allPinned: 'Gjithçka këtu është e fiksuar. Hiq fiksimin e një bisede për ta shfaqur te të fundit.',
    shiftClickHint: 'Kliko me Shift një bisedë për ta fiksuar',
    noWorkspace: 'Pa hapësirë pune',
    noProject: 'Pa projekt',
    projectEmpty: 'Nuk ka sesione ende',
    noSessions: 'Nuk ka sesione ende',
    projects: {
      sectionLabel: 'Projektet',
      newButton: 'Projekt i ri',
      createTitle: 'Projekt i ri',
      createDesc: 'Emërto një hapësirë pune dhe shto një ose më shumë dosje.',
      renameTitle: 'Riemërto projektin',
      addFolderTitle: 'Shto dosje',
      namePlaceholder: 'p.sh. Skunkworks',
      foldersLabel: 'Dosjet',
      ideaLabel: 'Ide',
      ideaPlaceholder: 'Për çfarë është ky projekt? (ruhet në IDEA.md)',
      ideaGenerate: 'Gjenero ide',
      ideaGenerating: 'Po gjenerohet…',
      ideaShuffle: 'Përziej shabllonet',
      noFolders: 'Nuk është shtuar ende asnjë dosje.',
      addFolder: 'Shto dosje',
      primaryBadge: 'kryesor',
      removeFolder: 'Hiq',
      create: 'Krijo',
      menu: 'Veprimet e projektit',
      menuRename: 'Riemërto',
      menuAppearance: 'Pamja',
      noColor: 'Pa ngjyrë',
      menuAddFolder: 'Shto dosje',
      menuSetActive: 'Cakto si aktiv',
      menuDelete: 'Fshi',
      reveal: 'Shfaq në dosje',
      copyPath: 'Kopjo shtegun',
      removeFromSidebar: 'Fshihe nga shiriti anësor',
      createFailed: 'Projekti nuk u krijua',
      staleBackend:
        'Përditëso backend-in e OpenAmer për të krijuar projekte — backend-i yt është më i vjetër se ky aplikacion desktop (Cilësimet → Përditësimet → Backend).',
      deleteConfirm:
        'Kjo heq projektin e ruajtur nga OpenAmer. Skedarët, repo-t Git dhe worktree-t mbeten të paprekura.',
      startWork: 'Worktree i ri',
      newWorktreeTitle: 'Worktree i ri',
      newWorktreeDesc: 'Emërto degën për këtë worktree.',
      branchPlaceholder: 'p.sh. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Kërko degë…',
      baseBranchNone: 'Nuk u gjet asnjë degë',
      startWorkFailed: 'Pema e punës nuk u krijua dot',
      convertBranch: 'Konverto një degë…',
      convertBranchTitle: 'Konverto një degë',
      convertBranchDesc: 'Hap degët e kolauduar, ose krijo një pemë pune për një degë të lirë.',
      convertBranchPlaceholder: 'Kërko degë…',
      convertBranchInstead: 'Konverto një degë ekzistuese',
      branchOpenExisting: 'Hap',
      branchSwitchHome: 'kalo në kryefaqe',
      branchCreateWorktree: 'pemë pune e re',
      branchesLoading: 'Po ngarkohen degët…',
      noBranches: 'Nuk u gjet asnjë degë',
      removeWorktree: 'Hiq pemën e punës',
      removeWorktreeFailed: 'Pema e punës nuk u hoq dot (ndryshime të paangazhuara?)',
      removeWorktreeConfirm:
        'Hiqe nga git (fshin drejtorinë e pemës së punës; dega mbetet), ose thjesht fshih korsinë nga shiriti anësor dhe lëre pemën e punës në disk.',
      removeWorktreeDirty:
        'Kjo pemë pune ka ndryshime të paangazhuara. Hiqe me forcë (i hedh poshtë ato ndryshime), ose thjesht fshih korsinë dhe mbaje në disk.',
      forceRemove: 'Hiq me forcë',
      enter: label => `Hap ${label}`,
      reorder: label => `Rirendit ${label}`,
      toggle: label => `Shfaq/fshih sesionet ${label}`,
      back: 'Të gjitha projektet'
    },
    newSessionIn: label => `Sesion i ri në ${label}`,
    showMoreIn: (count, label) => `Shfaq ${count} më shumë në ${label}`,
    loading: 'Po ngarkohet…',
    loadMore: 'Ngarko më shumë',
    loadCount: step => `Ngarko ${step} më shumë`,
    row: {
      pin: 'Fikso',
      unpin: 'Çfikso',
      copyId: 'Kopjo ID',
      export: 'Eksporto',
      branchFrom: 'Degëzo',
      rename: 'Riemërto',
      archive: 'Arkivo',
      newWindow: 'Dritare e re',
      hideTabBar: 'Fshih shiritin e skedave',
      openInNewTab: 'Hap në skedë të re',
      openInSplit: 'Hap në ndarje',
      copyIdFailed: 'Nuk mund të kopjohej ID-ja e sesionit',
      actionsFor: title => `Veprime për ${title}`,
      sessionActions: 'Veprimet e sesionit',
      sessionRunning: 'Sesioni po ekzekutohet',
      needsInput: 'Kërkon të dhëna nga ti',
      waitingForAnswer: 'Në pritje të përgjigjes tënde',
      finishedUnread: 'Përfunduar — e palexuar',
      backgroundRunning: 'Detyra në sfond po ekzekutohet',
      handoffOrigin: platform => `Transferuar nga ${platform}`,
      ownedByProfile: profile => `Profili: ${profile}`,
      renamed: 'U riemërtua',
      renameFailed: 'Riemërtimi dështoi',
      renameTitle: 'Riemërto sesionin',
      renameDesc: 'Jepi këtij bisede një titull të paharrueshëm. Lëre bosh për ta fshirë.',
      untitledPlaceholder: 'Sesion pa titull',
      untitledChat: id => `Bisedë ${id}`,
      ageNow: 'tani',
      ageDay: 'd',
      ageHour: 'o',
      ageMin: 'm'
    },
    dateDivider: {
      today: 'Më herët sot',
      yesterday: 'Dje',
      thisWeek: 'Më herët këtë javë',
      lastWeek: 'Javën e kaluar',
      thisMonth: 'Më herët këtë muaj'
    }
  },
  composer: {
    message: 'Mesazh',
    wakingProfile: profile => `Po zgjohet ${profile}…`,
    placeholderStarting: 'Po nis OpenAmer...',
    placeholderReconnecting: 'Po rilidhem me OpenAmer…',
    placeholderFollowUp: 'Dërgo vazhdim',
    newSessionPlaceholders: [
      'Çfarë po ndërtojmë?',
      'Jepini OpenAmer një detyrë',
      'Çfarë keni në mendje?',
      'Përshkruani atë që ju nevojitet',
      'Çfarë duhet të trajtojmë?',
      'Pyet çdo gjë',
      'Filloni me një qëllim'
    ],
    followUpPlaceholders: [
      'Dërgoni një ndjekje',
      'Shtoni më shumë kontekst',
      'Përmirësoni kërkesën',
      'Çfarë vjen pas?',
      'Vazhdoni',
      'Shkoni më tej',
      'Rregulloni ose vazhdoni'
    ],
    startVoice: 'Filloni bisedën me zë',
    queueMessage: 'Rradhitni mesazhin',
    steer: 'Drejtoni ekzekutimin aktual',
    stop: 'Ndalo',
    send: 'Dërgo',
    speaking: 'Duke folur',
    transcribing: 'Duke transkriptuar',
    thinking: 'Duke menduar',
    muted: 'I mbyllur',
    listening: 'Duke dëgjuar',
    muteMic: 'Mbyll mikrofonin',
    unmuteMic: 'Aktivizo mikrofonin',
    stopListening: 'Ndalo dëgjimin dhe dërgo',
    stopShort: 'Ndalo',
    endConversation: 'Përfundo bisedën me zë',
    endShort: 'Përfundo',
    stopDictation: 'Ndalo diktimin',
    transcribingDictation: 'Po transkriptohet diktimi',
    voiceDictation: 'Diktim me zë',
    speakReplies: 'Lexo përgjigjet me zë',
    stopSpeakingReplies: 'Ndalo leximin me zë të përgjigjeve',
    lookupLoading: 'Po kërkohet…',
    lookupNoMatches: 'Asnjë përputhje.',
    lookupTry: 'Provo',
    lookupOr: 'ose',
    commonCommands: 'Komandat e zakonshme',
    hotkeys: 'Shkurtoret e tastierës',
    helpFooter: 'hap panelin e plotë · backspace e mbyll',
    commandDescs: {
      '/help': 'lista e plotë e komandave + shkurtoret',
      '/clear': 'fillo një sesion të ri',
      '/resume': 'vazhdo një sesion të mëparshëm',
      '/details': 'kontrollo nivelin e detajeve të transkriptit',
      '/copy': 'kopjo përzgjedhjen ose mesazhin e fundit të asistentit',
      '/quit': 'dil nga OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'refero skedarë, dosje, url, git',
      'composer.slash': 'paleta e komandave slash',
      'composer.help': 'kjo ndihmë e shpejtë (fshi për ta mbyllur)',
      'composer.sendNewline': 'dërgo · Shift+Enter për rresht të ri',
      'composer.sendQueued': 'dërgo kthesën tjetër në pritje',
      'keybinds.openPanel': 'të gjitha shkurtoret e tastierës',
      'composer.cancel': 'mbyll popover · anulo ekzekutimin',
      'composer.history': 'ndërro popover / historikun'
    },
    attachUrlTitle: 'Bashkangjit një URL',
    attachUrlDesc: 'OpenAmer do të marrë faqen dhe do ta përfshijë si kontekst për këtë kthesë.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Përfshij URL-në e plotë, p.sh. ',
    attach: 'Bashkangjit',
    queued: count => `${count} Në radhë`,
    queuedPaused: count => `${count} Në radhë — pauzuar`,
    attachmentOnly: 'Kthesë vetëm me bashkëngjitje',
    emptyTurn: 'Kthesë bosh',
    attachments: count => `${count} ${count === 1 ? 'bashkëngjitje' : 'bashkëngjitje'}`,
    editingInComposer: 'Po redaktoni te hartuesi',
    editingQueuedInComposer: 'Po redaktoni kthesën në radhë te hartuesi',
    queueEdit: 'Redakto',
    queueSendNext: 'Tjetra',
    queueSend: 'Dërgo',
    queueDelete: 'Fshi',
    queueResume: 'Rifillo',
    queueResumeTip: 'Pauzuar nga Ndalo — rifilloni dërgimin e kthesave në radhë',
    queueStuckTitle: 'Mesazhi në radhë nuk u dërgua',
    queueStuckBody:
      'Një kthesë në radhë dështoi vazhdimisht të dërgohej. Është ende në radhë — provoni ta dërgoni përsëri.',
    previewUnavailable: 'Parapamje e padisponueshme',
    previewLabel: label => `Parapamje ${label}`,
    couldNotPreview: label => `Nuk mund të shfaqej paraprakisht ${label}`,
    removeAttachment: label => `Hiq ${label}`,
    dictating: 'Duke diktuar',
    preparingAudio: 'Po përgatitet audioja',
    speakingResponse: 'Po lexohet përgjigja',
    readingAloud: 'Lexoj me zë të lartë',
    themeSuggestions: 'Sugjerime për tema desktopi',
    noMatchingThemes: 'Nuk ka tema që përputhen.',
    themeTryPre: 'Provo ',
    themeTryPost: '.',
    attachLabel: 'Bashkëngjit',
    files: 'Skedarë…',
    folder: 'Dosje…',
    images: 'Imazhe…',
    pasteImage: 'Ngjit imazh',
    url: 'URL…',
    promptSnippets: 'Fragmente prompti…',
    tipPre: 'Këshillë: shkruaj ',
    tipPost: ' për të referuar skedarë brenda tekstit.',
    snippetsTitle: 'Fragmente prompti',
    snippetsDesc: 'Zgjidh një prompt fillestar për ta vendosur në redaktues.',
    dropFiles: "Tërhiq skedarë për t'i bashkëngjitur",
    dropSession: 'Tërhiq për ta lidhur këtë bisedë',
    snippets: {
      codeReview: {
        label: 'Rishikim kodi',
        description: 'Audito ndryshimin aktual për regresione, raste skajesh të humbura dhe teste që mungojnë.',
        text: 'Rishiko këtë për gabime, regresione dhe teste që mungojnë.'
      },
      implementationPlan: {
        label: 'Plan zbatimi',
        description: 'Përshkruaj një qasje përpara se të prekësh kodin, që ndryshimi të mbetet i fokusuar.',
        text: 'Bëj një plan konciz zbatimi përpara se të ndryshosh kodin.'
      },
      explainThis: {
        label: 'Shpjego këtë',
        description: 'Shpjego hap pas hapi si funksionon kodi i zgjedhur dhe jep lidhje për skedarët kryesorë.',
        text: 'Shpjego si funksionon kjo dhe më trego skedarët kryesorë.'
      }
    },
    promptLab: {
      title: 'Laboratori i prompteve',
      description: 'Kërko, shfleto sipas temës ose ruaj promptet e tua.',
      searchPlaceholder: 'Gjej prompte',
      saved: 'Promptet e ruajtura',
      savedEmpty: 'Ende pa prompte të ruajtura',
      topicsTitle: 'Tema',
      showLess: 'Shfaq më pak',
      showMore: 'Shfaq më shumë',
      filterAll: 'Të gjitha',
      filterCore: 'OpenAmer',
      filterOwn: 'Të miat',
      empty: 'Asnjë prompt nuk përputhet',
      emptyHint: 'Zgjidh një temë tjetër ose pastro kërkimin.',
      newPrompt: 'Prompt i ri',
      newPromptTitle: 'Titulli',
      newPromptBody: 'Teksti i promptit me [vendmbajtëse]',
      savePrompt: 'Ruaj promptin',
      cancelPrompt: 'Anulo',
      bookmark: 'Shënoje promptin',
      unsavePrompt: 'Hiq shënimin',
      removePrompt: 'Fshi promptin',
      suggestedByCore: 'Sugjeruar nga OpenAmer',
      createdByYou: 'Krijuar nga ti',
      insertHint: 'mbi një prompt e fut në kompozitor',
      topics: {
        analyze: 'Analizo',
        ask: 'Pyet',
        assist: 'Ndihmo',
        followUp: 'Ndjekje',
        code: 'Kodo',
        create: 'Krijo',
        edit: 'Ndrysho',
        learn: 'Mëso',
        optimize: 'Optimizo',
        personalize: 'Personalizo',
        prepare: 'Përgatit',
        troubleshoot: 'Zgjidh probleme'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Krahaso analizën e ndihmuar nga AI me analizën manuale për [purpose]: pikat e forta, pikat e verbëra dhe cila metodë fiton në cilën rast.',
          title: 'Krahaso AI me analizën manuale'
        },
        'compare-options': {
          body: 'Rendit të mirat dhe të këqijat e [Option A] dhe [Option B] për [project] sipas të njëjtave kritere, pastaj rekomando një me arsyen.',
          title: 'Pesho opsionet A dhe B'
        },
        'compare-history': {
          body: 'Krahaso si kanë ecur [projects or approaches] gjatë [time range] dhe nxirr mësimet që vlejnë ende.',
          title: 'Krahaso performancën e kaluar'
        },
        'summarize-differences': {
          body: 'Përmblidh ndryshimet kryesore midis [tool 1] dhe [tool 2] për [use case] në një tabelë: aftësi, kosto, përpjekje, rrezik.',
          title: 'Përmblidh dallimet e mjeteve'
        },
        'root-cause': {
          body: 'Analizo [symptom] dhe ndaj shkakun rrënjësor nga efekti anësor. Për çdo hipotezë emërto kontrollin që do ta falsifikonte.',
          title: 'Ndaj shkakun nga simptoma'
        },
        'measure-claim': {
          body: 'Pretendimi im është [claim]. Përcakto matjen e saktë që do ta vërtetonte ose do ta hidhte poshtë, pastaj kryeje dhe raporto numrin.',
          title: 'Kthe një pretendim në matje'
        },
        'clarify-scope': {
          body: 'Përpara se të zbatosh [task], më bëj pesë pyetjet, përgjigjet e të cilave do ta ndryshonin më shumë dizajnin.',
          title: 'Qartëso përpara se të ndërtosh'
        },
        'challenge-assumptions': {
          body: 'Listo çdo supozim që ky plan bën për [area]. Shëno cilat janë të verifikuara dhe cilat janë hamendje.',
          title: 'Zbulo supozime të fshehura'
        },
        'whats-missing': {
          body: 'Çfarë mungon këtu që [goal] të konsiderohet i përfunduar? Emërto mungesat në prova, teste, dokumentacion dhe trajtim të gabimeve veç e veç.',
          title: 'Çfarë mungon ende'
        },
        'decision-record': {
          body: 'Shkruaj një regjistrim të shkurtër vendimi për [decision]: konteksti, opsionet e shqyrtuara, zgjedhja, pasojat dhe çfarë do ta kundërtonte.',
          title: 'Shkruaj një regjistrim vendimi'
        },
        'second-opinion': {
          body: 'Vizo si një vlerësues skeptik i [plan or code]. Ku do të betoje se thyhet së pari dhe cili është mbrojtja më e lirë kundër asaj?',
          title: 'Merr një mendim të dytë'
        },
        'plan-my-day': {
          body: "Rendit punën e hapur në këtë projekt sipas ndikimit dhe zgjidh tri gjërat që duhet t'i bëj sot, me arsyen për secilën.",
          title: 'Planifiko ditën time'
        },
        'summarize-thread': {
          body: 'Përmbledh këtë bisedë: vendimet e marra, pyetjet e hapura dhe çfarë ndodh më pas. Mbaj nën 150 fjalë.',
          title: 'Përmbledh këtë temë'
        },
        'draft-reply': {
          body: 'Përgatit një përgjigje për [message] në tonin tim: e shkurtër, faktike, pa mbushje. Emërto gjënën e vetme që më duhet ende prej tyre.',
          title: 'Përgatit një përgjigje'
        },
        checklist: {
          body: 'Kthe [goal] në një listë kontrolli të renditur me një hap verifikimi për çdo pikë, që asgjë të mos shënohet e përfunduar pa prova.',
          title: 'Kthe këtë në listë kontrolli'
        },
        'meeting-notes': {
          body: 'Kthe këto shënime në detyra me përgjegjës dhe hap tjetër, pastaj listo çfarë mbetet e papërcaktuar.',
          title: 'Shënime në veprime'
        },
        'resume-work': {
          body: 'Lexo gjendjen aktuale të këtij projekti dhe më thuaj saktësisht ku ndalëm, çfarë është e verifikuar dhe hapi i vetëm tjetër.',
          title: 'Vazhdo ku ndalëm'
        },
        'find-open-todos': {
          body: 'Kërko në këtë projekt për TODO, FIXME dhe rrugë kodi të pashkruara, pastaj renditi sipas rrezikut nëse lëhen të paprekë.',
          title: 'Gjej fundet e hapura'
        },
        'recap-session': {
          body: 'Përmbledh sesionin e fundit mbi [topic]: çfarë ndryshoi në disk, çfarë u pretendua vetëm dhe çfarë ende kërkon provë.',
          title: 'Përmbledh sesionin e fundit'
        },
        'catch-up-changes': {
          body: 'Më trego çfarë ndryshoi në këtë repo që nga [date or commit] dhe ndaji ndryshimet e sjelljes nga riorganizimet dhe formatimi.',
          title: 'Përditëso me ndryshimet'
        },
        'restore-context': {
          body: 'Rindërto kontekstin tim për [task] nga repoja dhe shënimet: çfarë bën, si testohet dhe ku zakonisht prishet.',
          title: 'Rikthe kontekstin tim'
        },
        'code-review': {
          body: 'Shqyrto ndryshimin aktual për regresione, raste kufitare të humbura dhe teste që mungojnë. Raporto gjetjet sipas ashpërsisë, me skedarin dhe rreshtin.',
          title: 'Rishikim i kodit'
        },
        'implementation-plan': {
          body: 'Shkruaj një plan të shkurtër implementimi përpara se të prekësh kodin: skedarët, radhën e ndryshimeve, rreziqet dhe si verifikohet çdo hap.',
          title: 'Plan implementimi'
        },
        'explain-this': {
          body: 'Shpjego si funksionon kjo dhe më trego skedarët kyç: pika e hyrjes, rrjedha e të dhënave dhe pjesa jo e dukshme.',
          title: 'Shpjego këtë kod'
        },
        'write-tests': {
          body: 'Shkruaj testet që i mungojnë këtij ndryshimi, përfshirë një që dështon përpara rregullimit. Ekzekutoji dhe shfaq daljen.',
          title: 'Shkruaj testet që mungojnë'
        },
        'find-bug': {
          body: 'Gjej pse ndodh [symptom]. Formulo një hipotezë në një kohë, vërtetoje ose hidhe poshtë me një matje dhe vetëm atëherë ndrysho kodin.',
          title: 'Gjej gabimin'
        },
        'tighten-diff': {
          body: 'Zvogëloje këtë ndryshim në diff-in më të vogël që zgjidh problemin. Listo çfarë do të lije jashtë dhe pse.',
          title: 'Mbaje diff-in të vogël'
        },
        'scaffold-feature': {
          body: 'Ndërto [feature] nga fillimi në fund: modeli i të dhënave, pika e hyrjes, testet dhe dokumentacioni. Emërto çdo skedar që krijon.',
          title: 'Ndërto një veçori'
        },
        'write-readme': {
          body: 'Shkruaj një README për këtë projekt: çfarë bën, si ekzekutohet, si verifikohet që funksionon dhe kufijtë e njohur.',
          title: 'Shkruaj README'
        },
        'api-endpoint': {
          body: 'Shto një pikë fundore për [resource]: rrugën, validimin, rastet e gabimit dhe një test për çdo rast. Ndiq modelet ekzistuese.',
          title: 'Shto një pikë fundore'
        },
        'ui-component': {
          body: 'Ndërto [component] me primitivët ekzistues: gjendjet për ngarkim, bosh, gabim dhe plot, plus akses përmes tastierës.',
          title: 'Ndërto një komponent UI'
        },
        'sample-data': {
          body: "Gjenero të dhëna mostër realiste për [entity]: 20 rreshta që zbulojnë rastet kufitare që UI duhet t'i përballojë.",
          title: 'Gjenero të dhëna mostër'
        },
        'rename-across': {
          body: 'Riemërto [old name] në [new name] kudo që përdoret, përfshirë testet, dokumentacionin dhe konfigurimin. Shfaq listën përpara se të redaktosh.',
          title: 'Riemërto në të gjithë kodin'
        },
        'extract-function': {
          body: 'Nxirr [block] në një funksion të emërtuar me test. Mbaj sjelljen identike dhe thuaj pse emri është i duhuri.',
          title: 'Nxirr një funksion'
        },
        'migrate-api': {
          body: 'Migro [call site] në [new API]. Listo çdo ndryshim sjelljeje dhe mbulo secilin me një test.',
          title: 'Migro në API-në e re'
        },
        'update-deps': {
          body: 'Përditëso [dependency] në versionin më të ri të përputhshëm, ekzekuto kontrollet dhe raporto çfarë u prish me diff-in që e rregulloi.',
          title: 'Përditëso varësitë'
        },
        'format-pass': {
          body: 'Ekzekuto formatuesin në [path] si commit të veçantë, që ndryshimi real i radhës të jetë i lexueshëm. Vërteto që diff-i është vetëm formatim.',
          title: 'Kalim vetëm me formatues'
        },
        'tour-codebase': {
          body: 'Më jep një tur leximi të këtij kodi: pesë skedarët që shpjegojnë pjesën më të madhe, në rendin e duhur, me nga një fjali secili.',
          title: 'Tur në bazën e kodit'
        },
        'teach-concept': {
          body: 'Më mëso [concept] duke nisur nga ajo që di tashmë për [related thing], me një shembull të zgjidhur dhe një grackë.',
          title: 'Më mëso konceptin'
        },
        'trace-dataflow': {
          body: 'Gjurmo [value] nga ku hyn në sistem deri ku ruhet dhe paraqitet. Emërto çdo hap me skedar dhe funksion.',
          title: 'Gjurmo rrjedhën e të dhënave'
        },
        'quiz-me': {
          body: 'Më testo për [topic] me pesë pyetje që vështirësohen gradualisht, pastaj shpjego ato që nuk i përgjigjem saktë.',
          title: 'Më testo'
        },
        'reading-list': {
          body: 'Më jep një listë të shkurtër leximi për [topic]: burimet parësore së pari, për secilën çfarë përgjigjet dhe çfarë jo.',
          title: 'Përgatit një listë leximi'
        },
        'profile-hotpath': {
          body: 'Profilo [path or function] dhe emërto tre kostot kryesore me numra. Mos ndrysho asgjë derisa matja të përsëritet.',
          title: 'Profilo rrugën e nxehtë'
        },
        'reduce-tokens': {
          body: 'Përgjysmo koston e tokenëve të [prompt or request] pa humbur pjesët që ndryshojnë përgjigjen. Shfaq para dhe pas.',
          title: 'Ul koston e tokenëve'
        },
        'cache-plan': {
          body: 'Dizajno cache-in për [call]: çelësi, invalidimi, rreziku i vjetërimit dhe testi që vërteton se një lexim i vjetëruar nuk mund të ndodhë.',
          title: 'Shto një cache'
        },
        'query-tuning': {
          body: 'Bëj [query] më të shpejtë dhe shfaq planin para dhe pas. Nëse plani nuk ndryshon, thuaje dhe ndal.',
          title: 'Optimizo query-në'
        },
        'bundle-size': {
          body: 'Shpjego çfarë e bëri [bundle] të rritet me [size] dhe hiqe pa ndryshuar sjelljen. Dëshmo ndryshimin e madhësisë.',
          title: 'Shrinko bundle-n'
        },
        'set-tone': {
          body: 'Nga tani përgjigju në [tone, p.sh. i shkurt dhe i thjeshtë]. Mbaj kodin dhe commit-et në anglisht.',
          title: 'Cakto tonin'
        },
        'set-format': {
          body: 'Përgjigju me rezultatin e parë, pastaj me shumë tre rreshta mbështetës. Pa hyrje, pa përmbledhje në fund.',
          title: 'Cakto formatin e përgjigjes'
        },
        'define-boundaries': {
          body: 'Mbaj mend këto rregulla për këtë projekt: gjithmonë [bëj këtë], kurrë [bëj atë]. Aplikoji pa pyetur përsëri.',
          title: 'Përcakto çfarë bëhet dhe çfarë nuk bëhet'
        },
        'remember-context': {
          body: 'Ruaje këtë si kontekst të qëndrueshëm: [fakt]. Përdore në sesionet e ardhshme pa pyetur.',
          title: 'Mbaj mend këtë kontekst'
        },
        'explain-my-style': {
          body: "Lexo mesazhet e mia të fundit dhe përshkruaj stilin tim të punës në pesë pika, pastaj më thuaj çfarë duhet të ndryshoj për t'u përshtatur.",
          title: 'Lexo stilin tim'
        },
        'release-checklist': {
          body: 'Shkruaj listën e kontrollit të lëshimit për [version]: çfarë verifikohet, çfarë lëshohet, çfarë shpallet dhe çfarë nxit rikthimin.',
          title: 'Lista e kontrollit të lëshimit'
        },
        'migration-plan': {
          body: 'Shkruaj planin e migrimit për [change]: rendi i hapa, çfarë mund të ekzekutohet dy herë pa rrezik dhe si të verifikohet çdo fazë.',
          title: 'Plani i migrimit'
        },
        'test-plan': {
          body: 'Shkruaj planin e testimit për [feature]: rastet që kanë rëndësi, një test për secilin dhe cilin do të shkruaje i pari.',
          title: 'Plani i testimit'
        },
        'risk-register': {
          body: 'Listo rreziqet e [plan] me probabilitet, ndikim dhe sinjalin më të lirë të hershëm për secilin.',
          title: 'Regjistri i rreziqeve'
        },
        'rollback-plan': {
          body: 'Shkruaj planin e rikthimit për [change]: hapat e saktë prapa, çfarë të dhënash duhet të ruhen dhe si të dëshmohet se rikthimi funksionoi.',
          title: 'Plani i rikthimit'
        },
        'debug-repro': {
          body: 'Ndërto riprodhimin më të vogël të [bug] dhe trego se si dështon. Asnjë rregullim përpara se riprodhimi të jetë i besueshëm.',
          title: 'Ndërto një riprodhim'
        },
        'read-stacktrace': {
          body: 'Lexo këtë gjurmë stack-u, emërto kornizën e parë që na përket dhe thuaj në çfarë gjendjeje ishte kodi në atë pikë.',
          title: 'Lexo gjurmën e stack-ut'
        },
        'flaky-test': {
          body: 'Zbulo pse [test] është i paqëndrueshëm: është kohëzimi, gjendja e përbashkët apo mjedisi? Raporto provat, pastaj rregullo shkakun.',
          title: 'Zbut një test të paqëndrueshëm'
        },
        'env-diff': {
          body: 'Krahaso mjedisin ku [thing] funksionon me atë ku dështon: versionet, shtigjet, variablat e mjedisit, lejet.',
          title: 'Krahaso mjediset'
        },
        'recover-state': {
          body: 'Kjo gjendje është e prishur: [symptom]. Përcakto çfarë është ende e paprekur, bëj kopje rezervë të saj, pastaj riparo me nga një hap të verifikueshëm në çdo herë.',
          title: 'Rikupero një gjendje të prishur'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agjentët',
    background: count => `${count} Sfondo`,
    subagents: count => `${count} nënagent${count === 1 ? 'Nënagjent' : 'Nënagjentë'}`,
    todos: (done, total) => `Detyrat ${done}/${total}`,
    running: 'Po ekzekutohet',
    stop: 'Ndalo',
    dismiss: 'Mbyll',
    exit: code => `dalje ${code}`,
    coding: {
      title: 'Pema e punës',
      noBranch: 'Asnjë degë',
      detached: 'e shkëputur',
      clean: 'Pastër',
      changed: count => `${count} ndryshuar`,
      ahead: count => `${count} përpara`,
      behind: count => `${count} prapa`,
      review: 'Shqyrto',
      close: 'Mbyll',
      openChanges: 'Hap ndryshimet',
      openFile: 'Hap skedarin',
      stage: 'Shto në skenë',
      unstage: 'Hiq nga skena',
      stageAll: 'Shto të gjitha në skenë',
      viewAsTree: 'Shiko si pemë',
      viewAsList: 'Shiko si listë',
      revert: 'Rikthe',
      revertAll: 'Rikthe të gjitha',
      revertConfirm:
        'Të hidhen ndryshimet e këtij skedari dhe të rikthehet në gjendjen e komituar? Kjo nuk mund të zhbëhet.',
      revertAllConfirm:
        'Të hidhen të gjitha ndryshimet dhe skedarët të rikthehen në gjendjen e komituar? Kjo nuk mund të zhbëhet.',
      staged: 'Të përgatitura',
      noChanges: 'Nuk ka ndryshime',
      notRepo: 'Nuk është një depo Git',
      noDiff: "Nuk ka diff për t'u shfaqur",
      scopeUncommitted: 'Të pakomituara',
      scopeBranch: 'Dega',
      scopeLastTurn: 'Turni i fundit',
      commit: 'Komito',
      commitAndPush: 'Komito & Dërgo',
      commitPlaceholder: 'Mesazh (⌘↵ për komitim)',
      generateCommitMessage: 'Gjenero mesazh komitimi',
      stopGenerating: 'Ndalo gjenerimin',
      createPr: 'Krijo PR',
      openPr: 'Hap PR',
      ghMissing: 'Instalo GitHub CLI (gh) dhe identifikohu për të hapur PR',
      agentShip: 'Kërko OpenAmer të hapë PR',
      agentShipPrompt:
        'Rishiko ndryshimet aktuale, komitoji me një mesazh të qartë conventional-commit, bëj push degën dhe hap një pull request.',
      newBranch: 'Degë e re',
      branchOffFrom: base => `Degë e re nga ${base}`,
      switchTo: branch => `Kalo në ${branch}`,
      switchFailed: branch => `Nuk mund të kalohej në ${branch}`,
      worktrees: 'Pemët e punës'
    }
  },
  updates: {
    stages: {
      idle: 'Po përgatitet…',
      prepare: 'Po përgatitet…',
      fetch: 'Po shkarkohet…',
      pull: 'Pothuajse gati…',
      pydeps: 'Po përfundon…',
      update: 'Po përditësohet OpenAmer…',
      rebuild: 'Po rindërtohet aplikacioni desktop…',
      restart: 'Po rindizet OpenAmer…',
      done: 'Përditësimi përfundoi',
      manual: 'Përditëso nga terminali',
      guiSkew: 'Përditëso aplikacionin desktop',
      error: 'Përditësimi u pauzua'
    },
    checking: 'Po kërkohet për përditësime…',
    checkFailedTitle: 'Nuk mund të kontrollohej për përditësime',
    tryAgain: 'Provo përsëri',
    notAvailableTitle: 'Përditësimi nuk është i disponueshëm',
    unsupportedMessage: 'Ky version i OpenAmer nuk mund të përditësohet nga brenda aplikacionit.',
    connectionRetry: 'Kontrolloni lidhjen dhe provoni përsëri.',
    latestBody: 'Po përdorni versionin më të fundit.',
    latestBodyBackend: 'Backend-i është në versionin më të fundit.',
    allSetTitle: 'Gjithçka është gati.',
    availableTitle: 'Përditësim i ri i disponueshëm.',
    availableBody: 'Një version i ri i OpenAmer është gati për instalim.',
    availableTitleBackend: 'Përditësim i backend-it në dispozicion.',
    availableBodyBackend: 'Një version më i ri i backend-it të lidhur të OpenAmer është gati për instalim.',
    availableBodyNoChangelog:
      'Një version më i ri është gati. Shënimet e publikimit nuk janë të disponueshme për këtë lloj instalimi.',
    updateNow: 'Përditësoni tani',
    maybeLater: 'Ndoshta më vonë',
    moreChanges: count => `+ ${count} ndryshim shtesë${count === 1 ? 'ndryshim' : 'ndryshime'} i përfshirë.`,
    manualTitle: 'Përditësoni nga terminali',
    manualBody:
      'E keni instaluar OpenAmer nga rreshti i komandave, prandaj përditësimet bëhen edhe atje. Ngjitni këtë në terminalin tuaj:',
    manualPickedUp: 'OpenAmer do të marrë versionin e ri herën tjetër që e nisni.',
    guiSkewTitle: 'Përditësoni aplikacionin desktop',
    guiSkewBody:
      'Backend-i u përditësua, por paketa e aplikacionit desktop nuk ndryshoi. Përditësoni ose riinstaloni aplikacionin desktop të OpenAmer (AppImage / .deb / .rpm tuaj) që të përputhet.',
    copy: 'Kopjo',
    copied: 'U kopjua',
    done: 'U krye',
    applyingBody:
      'Përditësuesi i OpenAmer merr kontrollin në dritaren e vet dhe e rihap OpenAmer automatikisht kur të mbarojë. Ju lutemi, mos e rihapni OpenAmer vetë gjatë përditësimit.',
    applyingBodyBackend:
      'Serveri i pasëm i largët po aplikon përditësimin dhe do të rindizet. OpenAmer rilidhet automatikisht kur të kthehet.',
    applyingClose: 'Kjo dritare do të mbyllet gjatë përditësimit, më pas OpenAmer rihapet vetë.',
    errorTitle: 'Përditësimi nuk përfundoi',
    errorBody: 'Mos u shqetëso — asgjë nuk u humb. Mund ta provosh përsëri tani.',
    notNow: 'Jo tani',
    applyStatus: {
      preparing: 'Po përditësohet serveri i pasëm…',
      pulling: 'Serveri i pasëm po përditësohet…',
      restarting: 'Serveri i pasëm po rindizet për të ngarkuar përditësimin…',
      notAvailable: 'Përditësimi nuk është i disponueshëm për këtë server të pasëm.',
      failed: 'Përditësimi i serverit të pasëm dështoi.',
      noReturn:
        'Serveri i pasëm nuk u kthye online. Përditësimi mund të mos ketë përfunduar — kontrollo hostin e serverit të pasëm.'
    },
    appErrors: {
      updateLocked:
        'Përditësimi u ndërpre: një dritare tjetër OpenAmer ose një terminal që po ekzekuton openamer po e mban të hapur këtë instalim. Mbylle dhe riprovo.',
      updateFailed: 'Përditësimi nuk përfundoi. Mos u shqetëso — asgjë nuk u humb. Mund ta provosh përsëri tani.'
    }
  },
  install: {
    stageStates: {
      pending: 'Në pritje',
      running: 'Po instalohet',
      succeeded: 'Përfunduar',
      skipped: 'Anashkaluar',
      failed: 'Dështoi'
    },
    oneTimeTitle: 'OpenAmer kërkon një instalim të njëhershëm',
    unsupportedDesc: platform =>
      `Instalimi automatik në hapjen e parë nuk disponohet ende në ${platform}. Hap Terminalin dhe ekzekuto komandën më poshtë, pastaj rinis këtë aplikacion. Hapjet e ardhshme do ta anashkalojnë këtë hap.`,
    installCommand: 'Komanda e instalimit',
    copyCommand: 'Kopjo komandën',
    viewDocs: 'Shiko dokumentet e instalimit',
    installTo: 'Do të instalohet në',
    retryAfterRun: 'E ekzekutova -- riprovo',
    setupChoiceTitle: 'Konfiguro OpenAmer Desktop',
    setupChoiceDesc:
      'Lidh këtë aplikacion me një gateway OpenAmer që e ekzekutoni tashmë, ose instalo OpenAmer lokalisht në këtë kompjuter.',
    connectExistingTitle: 'Lidhu me OpenAmer ekzistues',
    connectExistingShort: 'Lidhu me ekzistuesin',
    connectExistingDesc:
      'Përdor një backend në distancë me token sesioni ose hyrje përmes shfletuesit. Nuk do të nisë asnjë instalim lokal.',
    installLocalTitle: 'Instalo OpenAmer lokalisht',
    installLocalDesc: 'Shkarko OpenAmer, krijo mjedisin e tij Python dhe ekzekuto backend-in në këtë kompjuter.',
    localStartUnavailable: 'Instalimi lokal nuk mundi të niste. Rinis OpenAmer Desktop dhe provo përsëri.',
    remoteSetupTitle: 'Lidhu me OpenAmer ekzistues',
    remoteSetupDesc:
      'Fut URL-në e gateway-t. OpenAmer Desktop do të zbulojë nëse kërkon token ose hyrje përmes shfletuesit.',
    remoteUrlTitle: 'URL e gateway-t',
    remoteUrlDesc: 'Përdor URL-në bazë të gateway-t OpenAmer, duke përfshirë https:// kur është në distancë.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Duke zbuluar vërtetimin e gateway-t...',
    probeError: 'Nuk u arrit ai gateway OpenAmer.',
    identityProvider: 'ofruesi juaj i identitetit',
    authTitle: 'Autentifikimi',
    authNeedsOauth: provider => `Hyr me ${provider} përpara se të testosh këtë portë.`,
    authSignedIn: 'Hyrja nga shfletuesi përfundoi.',
    connected: 'Lidhur',
    signIn: 'Hyr',
    signInWith: provider => `Hyr me ${provider}`,
    enterUrlFirst: 'Vendos fillimisht URL-në e portës.',
    signInIncomplete: 'Dritarja e hyrjes u mbyll përpara se autentifikimi të përfundonte.',
    tokenTitle: 'Token sesioni',
    tokenDesc: 'Ngjit tokenin e sesionit nga skedari .env i portës në distancë.',
    pasteSessionToken: 'Ngjit tokenin e sesionit',
    incompleteSignInTest: 'Hyr përpara se të testosh këtë portë të mbrojtur me OAuth.',
    incompleteTokenTest: 'Vendos një token sesioni përpara se të testosh këtë portë.',
    testConnection: 'Testo lidhjen',
    testSucceeded: (baseUrl, version) => `U lidh me ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Zbato dhe rilidhu',
    backToSetup: 'Kthehu',
    failedTitle: 'Instalimi dështoi',
    settingUpTitle: 'Po konfigurohet OpenAmer Agent',
    finishingTitle: 'Po përfundon',
    failedDesc:
      'Një nga hapat e instalimit dështoi. Në Windows, kjo mund të ndodhë nëse një OpenAmer CLI ose instancë e desktopit është duke punuar. Ndalo çdo instancë OpenAmer që është duke punuar, më pas provo përsëri. Kontrollo detajet më poshtë ose regjistrin e desktopit për transkriptin e plotë.',
    activeDesc:
      'Ky është një konfigurim një-herësh. Instaluesi i OpenAmer po shkarkon varësitë dhe po konfiguron makinën tënde. Nisjet e mëpasshme do ta anashkalojnë këtë hap.',
    progress: (completed, total) => `${completed} nga ${total} hapa të përfunduar`,
    currentStage: stage => ` -- tani: ${stage}`,
    fetchingManifest: 'Po shkarkohet manifesti i instaluesit...',
    error: 'Gabim',
    hideOutput: 'Fshih daljen e instaluesit',
    showOutput: 'Shfaq daljen e instaluesit',
    lines: count => `${count} ${count === 1 ? 'rresht' : 'rreshta'}`,
    noOutput: 'Nuk ka ende dalje.',
    cancelling: 'Po anulohet...',
    cancelInstall: 'Anulo instalimin',
    transcriptSaved: 'Transkripti i plotë u ruajt në',
    copiedOutput: 'U kopjua!',
    copyOutput: 'Kopjo daljen',
    reloadRetry: 'Rifresko dhe provo përsëri'
  },
  onboarding: {
    headerTitle: 'Le të konfigurojmë OpenAmer Agent për ty',
    headerDesc: 'Lidh një ofrues modelesh që të fillosh bisedën. Shumica e opsioneve kërkojnë vetëm një klikim.',
    preparingInstall: 'OpenAmer po përfundon instalimin. Kjo zakonisht zgjat më pak se një minutë në nisjen e parë.',
    starting: 'Po niset OpenAmer…',
    lookingUpProviders: 'Po kërkohen ofruesit...',
    collapse: 'Palos',
    otherProviders: 'Ofrues të tjerë',
    haveApiKey: 'Kam një çelës API',
    chooseLater: 'Do të zgjedh një ofrues më vonë',
    recommended: 'Rekomanduar',
    connected: 'I lidhur',
    featuredPitch: 'Një abonim, 300+ modele të avancuara — mënyra e rekomanduar për të ekzekutuar OpenAmer',
    fireworksPitch: 'API direkt i modeleve — modele të avancuara të hostuara nga Fireworks',
    openRouterPitch: 'Një çelës, qindra modele — një parazgjedhje solide',
    apiKeyOptions: {
      fireworks: {
        short: 'API direkt i modeleve',
        description: 'Qasje e drejtpërdrejtë te modelet e hostuara nga Fireworks AI.'
      },
      openrouter: {
        short: 'një çelës, shumë modele',
        description: 'Strehon qindra modele pas një çelësi të vetëm. Parazgjedhje e mirë për instalime të reja.'
      },
      openai: {
        short: 'Modele të klasit GPT',
        description: 'Qasje e drejtpërdrejtë te modelet OpenAI.'
      },
      gemini: {
        short: 'Modelet Gemini',
        description: 'Qasje e drejtpërdrejtë te modelet Google Gemini.'
      },
      xai: {
        short: 'Modelet Grok',
        description: 'Qasje e drejtpërdrejtë te modelet xAI Grok.'
      },
      local: {
        short: 'Vetëhostuar',
        description:
          'Përcakto OpenAmer në një pikë fundore lokale ose të vetëhostuar të përputhshme me OpenAI (vLLM, llama.cpp, Ollama, etj).'
      }
    },
    backToSignIn: 'Kthehu te identifikimi',
    getKey: 'Merr një çelës',
    replaceCurrent: 'Zëvendëso vlerën aktuale',
    pasteApiKey: 'Ngjit çelësin API',
    localApiKeyPlaceholder: 'Çelës API (opsional — vetëm nëse pikës fundore i duhet një i tillë)',
    couldNotSave: 'Kredenciali nuk u ruajt.',
    connecting: 'Po lidhet',
    update: 'Përditëso',
    flowSubtitles: {
      pkce: "Hap shfletuesin për t'u identifikuar, pastaj vazhdon këtu",
      device_code: 'Hap një faqe verifikimi në shfletuesin tënd — OpenAmer lidhet automatikisht',
      external: 'Identifikohu një herë në terminalin tënd, pastaj kthehu te biseda'
    },
    startingSignIn: provider => `Po fillon identifikimi për ${provider}...`,
    verifyingCode: provider => `Po verifikohet kodi yt me ${provider}...`,
    connectedProvider: provider => `${provider} u lidh`,
    connectedPicking: provider => `${provider} u lidh. Po zgjidhet një model i parazgjedhur...`,
    signInFailed: 'Identifikimi dështoi. Provo përsëri.',
    pickDifferentProvider: 'Zgjidh një ofrues tjetër',
    signInWith: provider => `Identifikohu me ${provider}`,
    openedBrowser: provider => `Hapëm ${provider} në shfletuesin tuaj.`,
    authorizeThere: 'Autorizoni OpenAmer atje.',
    copyAuthCode: 'Kopjoni kodin e autorizimit dhe ngjisni më poshtë.',
    pasteAuthCode: 'Ngjitni kodin e autorizimit',
    reopenAuthPage: 'Rihapni faqen e autorizimit',
    autoBrowser: provider =>
      `Hapëm ${provider} në shfletuesin tuaj. Autorizoni OpenAmer atje dhe do të lidheni automatikisht — asgjë për të kopjuar ose ngjitur.`,
    reopenSignInPage: 'Rihapni faqen e hyrjes',
    waitingAuthorize: 'Në pritje të autorizimit tuaj...',
    externalPending: provider =>
      `${provider} hyn përmes CLI-së së vet. Ekzekutoni këtë komandë në një terminal, më pas kthehuni dhe zgjidhni "Jam identifikuar":`,
    signedIn: 'Jam identifikuar',
    deviceCodeOpened: provider => `Hapëm ${provider} në shfletuesin tuaj. Shkruani këtë kod atje:`,
    reopenVerification: 'Rihapni faqen e verifikimit',
    copy: 'Kopjo',
    defaultModel: 'Modeli i parazgjedhur',
    freeTier: 'Niveli falas',
    pro: 'Profesional',
    free: 'Falas',
    price: (input, output) => `${input} hyrje / ${output} dalje për Mtok`,
    change: 'Ndrysho',
    startChatting: 'Fillo',
    docs: provider => `${provider} dokumentet`
  },
  modelPicker: {
    title: 'Ndrysho modelin',
    current: 'aktual:',
    unknown: '(i panjohur)',
    search: 'Filtro ofruesit dhe modelet...',
    noModels: 'Nuk u gjetën modele.',
    addProvider: 'Shto ofrues',
    loadFailed: 'Modelet nuk u ngarkuan',
    noAuthenticatedProviders: 'Nuk ka ofrues të autentikuar.',
    pro: 'Profesional',
    proNeedsSubscription: 'Modelet Pro kërkojnë një abonim me pagesë në OpenAmer.',
    free: 'Falas',
    freeTier: 'Niveli falas',
    priceTitle: 'Çmimi i hyrjes / daljes për milion tokenë',
    wasPrice: 'ishte'
  },
  modelVisibility: {
    title: 'Modelet',
    search: 'Kërko modele',
    noAuthenticatedProviders: 'Nuk ka ofrues të autentikuar.',
    addProvider: 'Shto ofrues…'
  },
  shell: {
    windowControls: 'Kontrollet e dritares',
    paneControls: 'Kontrollet e panelit',
    appControls: 'Kontrollet e aplikacionit',
    modelMenu: {
      search: 'Kërko modele',
      noModels: 'Nuk u gjetën modele',
      editModels: 'Modifiko modelet…',
      refreshModels: 'Rifresko modelet',
      fast: 'Shpejt'
    },
    modelOptions: {
      noOptions: 'Nuk ka opsione për këtë model',
      options: 'Opsione',
      thinking: 'Mendim',
      fast: 'Shpejt',
      effort: 'Përpjekje',
      minimal: 'Minimale',
      low: 'Ulët',
      medium: 'Mesatar',
      high: 'Lartë',
      xhigh: 'Shumë e lartë',
      max: 'Maks',
      ultra: 'Ultra',
      updateFailed: 'Përditësimi i opsionit të modelit dështoi',
      fastFailed: 'Përditësimi i modalitetit të shpejtë dështoi'
    },
    gatewayMenu: {
      gateway: 'Portë',
      connected: 'I lidhur',
      connecting: 'Po lidhet',
      offline: 'Jashtë linje',
      inferenceReady: 'Inferenca gati',
      inferenceNotReady: 'Inferenca nuk është gati',
      checkingInference: 'Po kontrollohet inferenca',
      disconnected: 'I shkëputur',
      openSystem: 'Hap panelin e sistemit',
      connection: label => `Lidhja: ${label}`,
      recentActivity: 'Aktiviteti i fundit',
      viewAllLogs: 'Shiko të gjitha regjistrat →',
      messagingPlatforms: 'Platformat e mesazheve'
    },
    approvalMode: {
      title: 'Modaliteti i miratimit',
      ariaLabel: mode => `Modaliteti i miratimit: ${mode}`,
      manual: 'Manuale',
      manualDescription: 'Pyet përpara veprimeve që kërkojnë miratim',
      smart: 'I zgjuar',
      smartDescription: 'Vlerëso automatikisht veprimet dhe pyet kur duhet',
      off: 'Fikur',
      offDescription: 'Ekzekuto pa kërkesa miratimi'
    },
    statusbar: {
      unknown: 'i panjohur',
      restart: 'rinish',
      update: 'përditëso',
      updateInProgress: 'Përditësimi në vazhdim',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? 'komit' : 'komite'} pas ${branch}`,
      desktopVersion: version => `OpenAmer për desktop v${version}`,
      backendVersion: version => `Backend-i v${version}`,
      clientLabel: version => `klienti v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Në distancë: ${host}`,
      connectionCloud: host => `Reja: ${host}`,
      connectionCloudTooltip: host => `Lidhur me OpenAmer Cloud në ${host} · klikoni për të menaxhuar`,
      connectionSshTooltip: host => `Lidhur me SSH me ${host} · klikoni për të menaxhuar`,
      connectionRemoteTooltip: host => `Lidhur me backendin e distancës ${host} · klikoni për të menaxhuar`,
      backendLabel: version => `backend-i v${version}`,
      commit: sha => `komit ${sha}`,
      branch: branch => `dega ${branch}`,
      closeCommandCenter: 'Mbyll Qendrën e Komandës',
      openCommandCenter: 'Hap Qendrën e Komandës',
      showTerminal: 'Shfaq terminalin',
      hideTerminal: 'Fshih terminalin',
      gateway: 'Portë',
      gatewayReady: 'gati',
      gatewayNeedsSetup: 'kërkon konfigurim',
      gatewayChecking: 'duke kontrolluar',
      gatewayConnecting: 'duke u lidhur',
      gatewayOffline: 'jashtë linje',
      gatewayRestarting: 'duke u rinisur…',
      gatewayTitle: 'Statusi i portës së inferencës OpenAmer',
      agents: 'Agjentët',
      closeAgents: 'Mbyll agjentët',
      openAgents: 'Hap agjentët',
      subagents: count => `${count} nënagent${count === 1 ? 'nënagjent' : 'nënagjentë'}`,
      failed: count => `${count} dështuan`,
      running: count => `${count} në ekzekutim`,
      cron: 'Planifikuesi',
      openCron: 'Hap punët e planifikuara',
      webhooks: 'Webhook-et',
      openWebhooks: 'Hap webhook-et',
      starmap: 'Grafiku i memories',
      openStarmap: 'Hap grafikun e memories',
      turnRunning: 'Në ekzekutim',
      currentTurnElapsed: 'Koha e kthesës aktuale',
      contextUsage: 'Përdorimi i kontekstit',
      contextUsagePanel: {
        categories: {
          conversation: 'Bisedë',
          mcp: 'MCP',
          memory: 'Memorie',
          rules: 'Rregulla',
          skills: 'Aftësi',
          subagent_definitions: 'Përkufizime nënagjentësh',
          system_prompt: 'Udhëzim i sistemit',
          tool_definitions: 'Përkufizime mjetesh'
        },
        empty: 'Nuk ka ende të dhëna konteksti',
        loading: 'Po ngarkohet zbërthimi…',
        percentFull: percent => `${percent}% Plot`,
        title: 'Përdorimi i kontekstit',
        tokenSummary: (used, max) => `${used} / ${max} Tokenë`
      },
      openContextUsage: 'Hap zbërthimin e përdorimit të kontekstit',
      session: 'Sesion',
      runtimeSessionElapsed: 'Koha e sesionit të ekzekutimit',
      yoloOn:
        'YOLO aktiv — miraton automatikisht komandat e rrezikshme. Kliko për ta çaktivizuar. Shift+klik e ndryshon globalisht.',
      yoloOff:
        'YOLO joaktiv — kliko për të miratuar automatikisht komandat e rrezikshme. Shift+klik e ndryshon globalisht.',
      modelNone: 'asnjë',
      noModel: 'pa model',
      switchModel: 'Ndrysho modelin',
      openModelPicker: 'Hap përzgjedhësin e modelit',
      modelPinned: 'fiksuar nga ju; bisedat e reja përdorin këtë në vend të parazgjedhjes së Cilësimeve',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Shiriti anësor i djathtë',
    panelsAria: 'Panelet e shiritit anësor të djathtë',
    files: 'Sistemi i skedarëve',
    terminal: 'Terminali',
    noFolderSelected: 'Asnjë dosje e zgjedhur',
    changeCwdTitle: 'Ndrysho drejtorinë e punës',
    remotePickerTitle: 'Zgjidh dosje të largët',
    remotePickerDescription: 'Shfleto dosjet në backend-in e lidhur.',
    remotePickerSelect: 'Zgjidh dosjen',
    folderTip: cwd => `${cwd} — kliko për të ndryshuar dosjen`,
    openFolder: 'Hap dosjen',
    refreshTree: 'Rifresko pemën',
    collapseAll: 'Mbyll të gjitha dosjet',
    previewUnavailable: 'Parapamja e padisponueshme',
    couldNotPreview: path => `Nuk mund të shfaqej parapamja e ${path}`,
    noProjectTitle: 'Pa projekt',
    noProjectBody: 'Hapni një projekt për të shfletuar skedarët e tij dhe për të rishikuar ndryshimet.',
    noProjectOpen: 'Asnjë projekt i hapur',
    noDiffs: 'Pa ndryshime',
    unreadableTitle: 'E palexueshme',
    unreadableBody: error => `Nuk mund të lexohej kjo dosje (${error}).`,
    emptyTitle: 'Bosh',
    emptyBody: 'Kjo dosje është bosh.',
    treeErrorTitle: 'Gabim në pemë',
    treeErrorBody: 'Pema e skedarëve hasi një gabim gjatë shfaqjes së kësaj dosje.',
    tryAgain: 'Provo përsëri',
    loadingTree: 'Duke ngarkuar pemën e skedarëve',
    loadingFiles: 'Duke ngarkuar skedarët',
    terminalHide: 'Fshih terminalin',
    terminalsAria: 'Terminale',
    terminalNew: 'Terminal i ri',
    terminalCloseOthers: 'Mbyll të tjerat',
    terminalCloseAll: 'Mbyll të gjitha',
    addToChat: 'Shto në bisedë'
  },
  preview: {
    tab: 'Parapamje',
    closeTab: label => `Mbyll ${label}`,
    closeOthers: 'Mbyll të tjerat',
    closeToRight: 'Mbyll në të djathtë',
    closeAll: 'Mbyll të gjitha',
    closePane: 'Mbyll panelin e pamjes paraprake',
    loading: 'Po ngarkohet pamja paraprake',
    unavailable: 'Pamja paraprake e padisponueshme',
    opening: 'Po hapet...',
    hide: 'Fshih',
    openPreview: 'Hap pamjen paraprake',
    openInBrowser: 'Hap në shfletues',
    linkHint: '⌘/Ctrl-klik për panelin e pamjes paraprake',
    sourceLineTitle: 'Kliko për të zgjedhur · shift-klik për të zgjeruar · tërhiq te kompozitori',
    source: 'BURIMI',
    renderedPreview: 'PAMJE PARAPRAKE',
    diff: 'DIFERENCA',
    unknownSize: 'madhësi e panjohur',
    binaryTitle: 'Kjo duket si skedar binar',
    binaryBody: label => `Pamja paraprake e ${label} mund të shfaqë tekst të palexueshëm.`,
    largeTitle: 'Ky skedar është i madh',
    largeBody: (label, size) => `${label} është ${size}. OpenAmer do të shfaqë vetëm 512 KB e parë.`,
    previewAnyway: 'Shiko gjithsesi',
    truncated: 'Po shfaqet 512 KB e parë.',
    noInlineTitle: 'Pa parapamje të integruar',
    noInlineBody: mimeType => `${mimeType || 'This file type'} mund të bashkëngjitet gjithsesi si kontekst.`,
    edit: 'Ndrysho',
    editing: 'Duke redaktuar',
    unsavedChanges: 'Ndryshime të paruajtura',
    saveFailed: message => `Nuk u ruajt: ${message}`,
    diskChangedTitle: 'Skedari ndryshoi në disk',
    diskChangedBody:
      "Ky skedar ka ndryshuar që kur e hapët. Ta mbishkruani me versionin tuaj, apo t'i hidhni ndryshimet dhe ta ringarkoni?",
    overwrite: 'Mbishkruaj',
    discardReload: 'Hidh & ringarko',
    console: {
      deselect: 'Çpërzgjidh zërin',
      select: 'Zgjidh zërin',
      copyFailed: 'Nuk u kopjua dot dalja e konsolës',
      copyEntry: 'Kopjo këtë zë',
      sendEntry: 'Dërgo këtë zë në bisedë',
      messages: count => `${count} mesazhe të konsolës`,
      resize: 'Ndrysho madhësinë e konsolës së parapamjes',
      title: 'Konsola e parapamës',
      selected: count => `${count} të zgjedhura`,
      sendToChat: 'Dërgo në bisedë',
      copySelected: 'Kopjo të zgjedhurat në clipboard',
      copyAll: 'Kopjo të gjitha në clipboard',
      copy: 'Kopjo',
      clear: 'Pastro',
      empty: 'Ende nuk ka mesazhe në konsolë.',
      promptHeader: 'Konsola e parapamës:',
      sentTitle: 'Dërguar në bisedë',
      sentMessage: count => `${count} hyrje regjistri${count === 1 ? 'y' : 'ies'} u shtua në redaktues`
    },
    web: {
      appFailedToBoot: 'Aplikacioni i parapamcës dështoi të niset',
      serverNotFound: 'Serveri nuk u gjet',
      failedToLoad: 'Parapamja dështoi të ngarkohet',
      tryAgain: 'Provo përsëri',
      restarting: 'OpenAmer po riniston...',
      askRestart: 'Kërko nga OpenAmer të rinistojë serverin',
      lookingRestart: taskId => `OpenAmer po kërkon një server parapamje për t'u rinistuar (${taskId})`,
      restartingTitle: 'Po rinistohet serveri i parapamcës',
      restartingMessage: 'OpenAmer po punon në sfond. Ndjek konsolën e parapamcës për progresin.',
      startRestartFailed: message => `Nuk mund të fillonte rinistrimi i serverit: ${message}`,
      restartFailed: 'Rinistrimi i serverit dështoi',
      hideConsole: 'Fshih konsolën e parapamcës',
      showConsole: 'Shfaq konsolën e parapamcës',
      hideDevTools: 'Fshih DevTools e parapamcës',
      openDevTools: 'Hap DevTools e parapamcës',
      finishedRestarting: message =>
        `OpenAmer përfundoi rinistrimin e serverit të parapamcës${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Rinistrimi i serverit dështoi: ${message}`,
      unknownError: 'gabim i panjohur',
      restartedTitle: 'Serveri i parapamcës u rinistua',
      reloadingNow: 'Po ngarkohet përsëri parapamja tani.',
      restartFailedTitle: 'Rinistrimi i parapamcës dështoi',
      restartFailedMessage: 'OpenAmer nuk mund ta rinistonte serverin.',
      stillWorking:
        'OpenAmer ende po punon, por rezultati i rinistrimit nuk ka ardhur ende. Komanda e serverit mund të po ekzekutohet në plan të parë.',
      workspaceReloading: 'Hapësira e punës ndryshoi, po rikarkohet parapamja',
      fileChanged: url => `Skedari ndryshoi, po rikarkohet parapamja: ${url}`,
      filesChanged: (count, url) => `${count} ndryshime skedari, po rikarkohet parapamja: ${url}`,
      watchFailed: message => `Nuk mundëj të vëzhgohet skedari i parapamës: ${message}`,
      moduleMimeDescription:
        'Skriptet e moduleve po shërbehen me tipin e gabuar MIME. Zakonisht kjo do të thotë se një server i skedarëve statikë po shërben një aplikacion Vite/React në vend të serverit të zhvillimit të projektit.',
      loadFailedConsole: (code, message) => `Ngarkimi dështoi${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Faqja e parapamës nuk mundëj të arrihej.',
      openTarget: url => `Hap ${url}`,
      fallbackTitle: 'Parapamje'
    }
  },
  zones: {
    showHeader: 'Shfaq kryetitullin',
    hideHeader: 'Fshih kokën',
    minimize: 'Minimizo',
    restore: 'Rikthe',
    closeRunningTitle: 'Të mbyllim skedën që po punon?',
    closeRunningBody:
      'Kjo bisedë po punon ende (ose po pret inputin tënd). Mbyllja e skedës e fsheh — sesioni ruan përparimin dhe mund të rihapet nga shiriti anësor.',
    closeRunningConfirm: 'Mbyll skedën',
    closeOthers: 'Mbyll të tjerat',
    closeToRight: 'Mbyll në të djathtë',
    closeAll: 'Mbyll të gjitha',
    newSessionTab: 'Skedë e re sesioni',
    split: dir => `Ndaj ${dir}`,
    move: dir => `Lëviz ${dir}`,
    dirUp: 'lart',
    dirDown: 'poshtë',
    dirLeft: 'majtas',
    dirRight: 'djathtas',
    pluginDisabled: pluginId => `Shtojca "${pluginId}" është çaktivizuar`,
    pluginDisabledBody: 'Riaktivizoje te Cilësimet → Shtojcat për ta rikthyer panelin.',
    missingPane: paneId => `mungon paneli: ${paneId}`,
    editTitle: 'Paraqitje',
    editHint: 'Zgjidh një plan, ose tërhiq panelet midis zonave. Kliko me të djathtën një zonë për ta ndarë.',
    reset: 'Rivendos',
    templates: 'Shabllone',
    custom: 'I personalizuar',
    newGridLayout: 'Plan i ri me rrjetë',
    saveCurrentAs: 'Ruaj rregullimin aktual si shabllon',
    nameLayoutPlaceholder: 'Emërto këtë plan…',
    deletePreset: name => `Fshi ${name}`,
    zoneEditorTitle: 'Redaktori i zonave',
    editorHintPre: 'kliko për të ndarë · ',
    editorHintPost:
      " kthen vijën · tërhiq nëpër zona për t'i bashkuar · tërhiq skajet e përbashkëta për të ndryshuar madhësinë",
    templateColumns: 'Kolonat',
    templateRows: 'Rreshtat',
    templateGrid: 'Rrjeti',
    templatePriority: 'Prioriteti',
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Bashko ${count} zona`,
    customZoneName: count => `Zonë e personalizuar ${count}`,
    layoutNamePlaceholder: fallback => `Emri i paraqitjes (${fallback})`,
    saveApply: 'Ruaj & zbato',
    notExpressible: 'ky rregullim ndërlidhet (pinwheel) — ende nuk shprehet si ndarje të mbivendosura',
    zoneCount: count => `${count} zona`
  },
  assistant: {
    thread: {
      loadingSession: 'Po ngarkohet sesioni',
      showEarlier: 'Shfaq mesazhet e mëparshme',
      loadingResponse: 'OpenAmer po ngarkon një përgjigje',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Po mendohet',
      today: time => `Sot, ${time}`,
      yesterday: time => `Dje, ${time}`,
      copy: 'Kopjo',
      refresh: 'Rifresko',
      moreActions: 'Më shumë veprime',
      branchNewChat: 'Degëzo në bisedë të re',
      dismissError: 'Mbyll gabimin',
      readAloudFailed: 'Leximi me zë dështoi',
      preparingAudio: 'Po përgatitet audioja...',
      stopReading: 'Ndalo leximin',
      readAloud: 'Lexo me zë',
      editMessage: 'Redakto mesazhin',
      expandMessage: 'Zgjero mesazhin',
      scrollToBottom: 'Lëviz në fund',
      stop: 'Ndalo',
      restorePrevious: 'Rivendos pikën e mëparshme të kontrollit',
      restoreCheckpoint: 'Rikthe pikën e kontrollit',
      restoreFromHere: 'Rikthe pikën e kontrollit — ri-ekzekuto nga ky prompt',
      restoreTitle: 'Të rikthehet në këtë pikë kontrolli?',
      restoreBody: 'Çdo gjë pas këtij prompti hiqet nga biseda, dhe prompti ekzekutohet përsëri nga këtu.',
      restoreConfirm: 'Rikthe & ri-ekzekuto',
      restoreNext: 'Rikthe pikën tjetër të kontrollit',
      goForward: 'Shko përpara',
      sendEdited: 'Dërgo mesazhin e redaktuar',
      attachingFile: 'Po bashkëngjitet…'
    },
    approval: {
      gatewayDisconnected: 'Porta e OpenAmer nuk është e lidhur',
      sendFailed: 'Nuk u dërgua përgjigja e miratimit',
      run: 'Ekzekuto',
      command: 'Komanda',
      moreOptions: 'Më shumë opsione miratimi',
      allowSession: 'Lejo këtë sesion',
      alwaysAllowMenu: 'Lejo gjithmonë…',
      jumpToApproval: 'Kërkohet miratim',
      reject: 'Refuzo',
      alwaysTitle: 'Të lejohet gjithmonë kjo komandë?',
      alwaysDescription: pattern =>
        `Kjo shton modelin “${pattern}” në listën tënde të përhershme të lejimeve (~/.openamer/config.yaml). OpenAmer nuk do të pyesë më për komanda si kjo — në këtë sesion ose në çdo sesion të ardhshëm.`,
      alwaysAllow: 'Lejo gjithmonë'
    },
    clarify: {
      notReady: 'Kërkesa për sqarim nuk është gati ende',
      gatewayDisconnected: 'Porta OpenAmer nuk është e lidhur',
      sendFailed: "S'u dërgua përgjigjja e sqarimit",
      loadingQuestion: 'Po ngarkohet pyetja…',
      other: 'Tjetër (shkruaj përgjigjen)',
      placeholder: 'Shkruaj përgjigjen…',
      skip: 'Kapërce',
      skipped: 'U kapërcye',
      continueLabel: 'Vazhdo',
      lateAnswer: (question, choice) => `Për: "${question}" — përgjigjja ime: ${choice}`,
      lateAnswerTip: 'Përpilo këtë përgjigje si mesazh pasues',
      lateAnswerHint: 'Kjo kërkesë nuk po pret më. Zgjidh një opsion për ta hartuar si mesazh pasues.'
    },
    tool: {
      code: 'Kod',
      copyCode: 'Kopjo kodin',
      renderingImage: 'Po renderizohet imazhi',
      copyOutput: 'Kopjo daljen',
      copyCommand: 'Kopjo komandën',
      copyContent: 'Kopjo përmbajtjen',
      copyUrl: 'Kopjo URL-në',
      copyResults: 'Kopjo rezultatet',
      copyQuery: 'Kopjo pyetjen',
      copyFile: 'Kopjo skedarin',
      copyPath: 'Kopjo shtegun',
      outputAlt: 'Rezultati i mjetit',
      rawResponse: 'Përgjigja e papërpunuar',
      copyActivity: 'Kopjo aktivitetin',
      recoveredOne: 'U rikuperua pas 1 hapi të dështuar',
      recoveredMany: count => `U rikuperua pas ${count} hapash të dështuar`,
      failedOne: '1 hap dështoi',
      failedMany: count => `${count} hapa dështuan`,
      statusRunning: 'Po ekzekutohet',
      statusError: 'Gabim',
      statusRecovered: 'U rikuperua',
      statusDone: 'Përfunduar',
      actions: {
        read: 'Lexuar',
        reading: 'Po lexohet',
        opened: 'Hapur',
        opening: 'Po hapet',
        failedToOpen: 'Dështoi të hapet',
        searched: 'Kërkuar',
        searching: 'Duke kërkuar',
        ran: 'Ekzekutuar',
        running: 'Duke ekzekutuar',
        ranCode: 'Ekzekutuar kod',
        runningCode: 'Duke skriptuar'
      },
      prefixes: {
        browser: 'Shfletues',
        web: 'Ueb'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Duke ekzekutuar ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Duke ekzekutuar ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Klikuar element faqeje',
          pending: 'Duke klikuar element faqeje',
          pendingAction: 'Duke klikuar'
        },
        browser_fill: {
          done: 'Plotësuar fushë formulari',
          pending: 'Duke plotësuar fushë formulari',
          pendingAction: 'Duke plotësuar'
        },
        browser_navigate: {
          done: 'Faqja u hap',
          pending: 'Po hapet faqja',
          pendingAction: 'Po hapet'
        },
        browser_snapshot: {
          done: 'Pamja e faqes u regjistrua',
          pending: 'Po regjistrohet pamja e faqes',
          pendingAction: 'Po regjistrohet'
        },
        browser_take_screenshot: {
          done: 'Pamja e ekranit u regjistrua',
          pending: 'Po regjistrohet pamja e ekranit',
          pendingAction: 'Po regjistrohet'
        },
        browser_type: {
          done: 'U shkrua në faqe',
          pending: 'Po shkruhet në faqe',
          pendingAction: 'Po shkruhet'
        },
        clarify: {
          done: 'U bë një pyetje',
          pending: 'Po bëhet një pyetje',
          pendingAction: 'Po pyet'
        },
        cronjob: {
          done: 'Detyrë cron',
          pending: 'Po planifikohet detyra cron',
          pendingAction: 'Po planifikohet'
        },
        edit_file: {
          done: 'Skedari u redaktua',
          pending: 'Po redaktohet skedari',
          pendingAction: 'Po redaktohet'
        },
        execute_code: {
          done: 'Kodi u ekzekutua',
          pending: 'Skriptim',
          pendingAction: 'Skriptim'
        },
        image_generate: {
          done: 'Imazhi u gjenerua',
          pending: 'Po gjenerohet imazhi',
          pendingAction: 'Po gjenerohet'
        },
        list_files: {
          done: 'Skedarët u listuan',
          pending: 'Po listohen skedarët',
          pendingAction: 'Po listohet'
        },
        patch: {
          done: 'Skedari u arnua',
          pending: 'Po arnohet skedari',
          pendingAction: 'Po arnohet'
        },
        read_file: {
          done: 'Skedari u lexua',
          pending: 'Po lexohet skedari',
          pendingAction: 'Po lexohet'
        },
        search_files: {
          done: 'Skedarët u kërkuan',
          pending: 'Po kërkohen skedarët',
          pendingAction: 'Po kërkohet'
        },
        session_search_recall: {
          done: 'U kërkua në historikun e sesionit',
          pending: 'Po kërkohet historia e sesionit',
          pendingAction: 'Po kërkohet'
        },
        terminal: {
          done: 'Komanda u ekzekutua',
          pending: 'Po ekzekutohet komanda',
          pendingAction: 'Po ekzekutohet'
        },
        todo: {
          done: 'Detyrat u përditësuan',
          pending: 'Po përditësohen detyrat',
          pendingAction: 'Përditësimi'
        },
        vision_analyze: {
          done: 'Imazhi i analizuar',
          pending: 'Analizimi i imazhit',
          pendingAction: 'Analizimi'
        },
        web_extract: {
          done: 'Lexoi faqen',
          pending: 'Leximi i faqes',
          pendingAction: 'Leximi'
        },
        web_search: {
          done: 'Kërkoi në web',
          pending: 'Kërkimi në web',
          pendingAction: 'Kërkimi'
        },
        write_file: {
          done: 'Skedari i redaktuar',
          pending: 'Redaktimi i skedarit',
          pendingAction: 'Redaktimi'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway nuk është i lidhur',
    sudoSendFailed: 'Nuk u dërgua fjalëkalimi sudo',
    secretSendFailed: 'Nuk u dërgua sekreti',
    sudoTitle: 'Fjalëkalimi i administratorit',
    sudoDesc:
      'OpenAmer kërkon fjalëkalimin tuaj sudo për të ekzekutuar një komandë të privilegjuar. Ai dërgohet vetëm te agjenti juaj lokal.',
    sudoPlaceholder: 'fjalëkalimi sudo',
    secretTitle: 'Sekreti është i kërkuar',
    secretDesc: 'OpenAmer kërkon një kredencial për të vazhduar.',
    secretPlaceholder: 'vlera sekrete'
  },
  desktop: {
    audioReadFailed: 'Audio e regjistruar nuk u lexua',
    sessionUnavailable: 'Sesioni nuk disponohet',
    createSessionFailed: 'Krijimi i një sesioni të ri dështoi',
    promptFailed: 'Kërkesa dështoi',
    providerCredentialRequired: 'Shto një kredencial ofruesi përpara se të dërgosh mesazhin e parë.',
    emptySlashCommand: 'komandë slash e zbrazët',
    desktopCommands: 'Komandat e desktopit',
    skillCommandsAvailable: count => `${count} komanda aftësish të disponueshme.`,
    warningLine: message => `paralajmërim: ${message}`,
    yoloArmed: 'YOLO u aktivizua për këtë bisedë',
    yoloOff: 'YOLO i fikur',
    yoloSystem: active => `YOLO ${active ? 'ndezur' : 'fikur'} për këtë sesion`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Ndërrimi i YOLO dështoi',
    profileStatus: current =>
      `Profili: ${current}. Përdor /profile <name> ose përzgjedhësin "Sesion i ri" për të nisur një bisedë në një profil tjetër.`,
    unknownProfile: 'Profil i panjohur',
    noProfileNamed: (target, available) => `Nuk ka profil me emrin "${target}". Të disponueshëm: ${available}`,
    newChatsProfile: name => `Bisedat e reja do të përdorin profilin ${name}.`,
    setProfileFailed: 'Caktimi i profilit dështoi',
    sttDisabled: 'Konvertimi i të folurit në tekst është i çaktivizuar në cilësime.',
    stopFailed: 'Ndalimi dështoi',
    regenerateFailed: 'Rigjenerimi dështoi',
    editFailed: 'Redaktimi dështoi',
    resumeFailed: 'Rifillimi dështoi',
    resumeStrandedTitle: 'Ky sesion nuk u ngarkua dot',
    resumeStrandedBody:
      'Lidhja me këtë sesion dështoi dhe riprovimet automatike u ndërprenë. Kontrolloni nëse gateway është në punë, pastaj provoni përsëri.',
    resumeRetry: 'Riprovo',
    nothingToBranch: 'Asgjë për të degëzuar',
    branchNeedsChat: 'Filloni ose rifilloni një bisedë përpara degëzimit.',
    sessionBusy: 'Sesioni i zënë',
    branchStopCurrent: 'Ndaloni radhën aktuale përpara se të degëzoni këtë bisedë.',
    branchNoText: 'Ky mesazh nuk ka tekst nga i cili të degëzohet.',
    branchTitle: n => `Draft: Degëzimi #${n}`,
    branchFailed: 'Degëzimi dështoi',
    deleteFailed: 'Fshirja dështoi',
    archived: 'Arkivuar',
    archiveFailed: 'Arkivimi dështoi',
    cwdChangeFailed: 'Ndryshimi i direktorisë së punës dështoi',
    cwdStagedTitle: 'Direktoria e punës e përgatitur',
    cwdStagedMessage: 'Rinisni backend-in e desktopit për të aplikuar ndryshimet e cwd në këtë sesion aktiv.',
    modelSwitchFailed: 'Ndërrimi i modelit dështoi',
    sessionExported: 'Sesioni u eksportua',
    sessionExportFailed: 'Sesioni nuk mund të eksportohej',
    imageSaved: 'Imazhi u ruajt',
    downloadStarted: 'Shkarkimi filloi',
    restartToUseSaveImage: 'Rinis OpenAmer Desktop për të përdorur Ruaj imazhin.',
    restartToSaveImages: 'Rinis OpenAmer Desktop për të ruajtur imazhet',
    imageDownloadFailed: 'Shkarkimi i imazhit dështoi',
    openImage: 'Hap imazhin',
    downloadImage: 'Shkarko imazhin',
    savingImage: 'Po ruhet imazhi',
    imagePreviewFailed: 'Parapamja e imazhit dështoi',
    imageAttach: 'Bashkëngjitje imazhi',
    imageWriteFailed: 'Dështoi shkrimi i imazhit në disk.',
    imageAttachFailed: 'Bashkëngjitja e imazhit dështoi',
    attachImages: 'Bashkëngjit imazhe',
    clipboard: 'Kujtesa e përkohshme',
    noClipboardImage: 'Nuk u gjet imazh në kujtesën e përkohshme',
    clipboardPasteFailed: 'Ngjitja nga kujtesa e përkohshme dështoi',
    dropFiles: 'Lësho skedarët',
    handoff: {
      pickPlatform: 'Zgjidh një destinacion',
      success: platform => `U dorëzua te ${platform}. Vazhdo këtu në çdo moment.`,
      systemNote: platform => `↻ U dorëzua te ${platform} — vazhdo këtu në çdo moment.`,
      failed: error => `Dorëzimi dështoi: ${error}`,
      timedOut: 'Skadoi koha duke pritur për portën hyrëse. A është duke u ekzekutuar `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'Diçka shkoi keq',
    boundaryTitle: 'Diçka u prish në ndërfaqe',
    boundaryDesc: 'Pamja hasi një gabim të papritur. Bisedat dhe cilësimet e tua janë të sigurta.',
    reloadWindow: 'Ringarko dritaren',
    openLogs: 'Hap regjistrat'
  },
  ui: {
    search: {
      clear: 'Pastro kërkimin'
    },
    pagination: {
      label: 'Faqezim',
      previous: 'Prapa',
      previousAria: 'Shko në faqen e mëparshme',
      next: 'Tjetra',
      nextAria: 'Shko në faqen tjetër'
    },
    sidebar: {
      title: 'Shiriti anësor',
      description: 'Shfaq shiritin anësor të celularit.',
      toggle: 'Ndërro shiritin anësor'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent është gati.',
          'Çfarë po ndërtojmë sot?',
          'Filloni kudo.',
          'Hapësira juaj e punës, vetëm një prompt larg.',
          'Gati kur të jeni ju.'
        ],
        bodies: [
          "Bëni një pyetje, ngjisni një gabim, ose më tregoni një repo. Unë mund të lexoj kod, të ekzekutoj vegla dhe t'ju ndihmoj të publikoni.",
          'Përshkruani detyrën me fjalët tuaja. Unë do të zgjedh veglat e duhura, do të shpjegoj planin tim dhe do të konfirmoj para hapave të rrezikshme.',
          "Lini një pfad skedari, një traceback, ose një ide të përgjithshme. Unë do të hulumoj, do të sugjeroj hapat e mëtejshëm dhe do t'i mbaj gjërat të kthyeshme.",
          'Kërkoni në repo, editoni skedarë, ekzekutoni teste, hapni PR. Më tregoni qëllimin dhe unë do të merrem me pjesët mekanike.',
          'Shkruani një detyrë, pyetje ose fragment kodi. Unë mbaj mend sesionin, citoj burimet dhe ndaloj të pyes kur jam i pasigurt.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ për çfarë po bëjmë hacking?',
          '*shtrihet* gati për të koduar, nya',
          'mrrp! sesion i ri i hapur',
          'bishti lart, thonjtë e tërhequr',
          'nyaaa~ OpenAmer raporton'
        ],
        bodies: [
          'ngjisni një skedar, gjuani një bug, ose më jepni një repo. unë do të kërcej mbi testet që dështojnë dhe do të lë diff-e të pastra, nyan~',
          'përshkruani detyrën. unë do të patch-oj, testoj dhe do të purr-oj mbi PR-në tuaj. kujdes - unë kafshoj importet e papërdorura!',
          'më jepni një qëllim dhe unë do ta ndjek atë nëpër codebase. lexime, editime, ekzekutime - të gjitha me një bisht që dridhet.',
          'ngjisni një gabim ose një plan. unë debug-oj siç gjuaj: qetësisht, në mënyrë të plotë, me ndonjë vrapim të papritur.',
          'thuajeni fjalën dhe unë do të lexoj skedarët tuaj, do të ekzekutoj testet dhe do të rrotullohem në branch-in tuaj me një commit të rregullt.'
        ]
      },
      concise: {
        headlines: ['Gati.', 'Duke pritur hyrjen', 'Shko.', 'Në pritje', 'Rradha juaj'],
        bodies: [
          'Përshkruani detyrën. Unë do ta bëj.',
          'Ngjisni kod, gabime ose një qëllim. Përgjigje të shkurtra, editime të shpejta.',
          'Pyetni. Unë lexoj skedarë, ekzekutoj teste, dërgoj patch-e. Pa mbushje të panevojshme.',
          'Një rresht mjafton. Unë do të zgjeroj vetëm kur të jetë e rëndësishme.',
          'Komandë, pyetje ose pfad skedari. Unë merrem me pjesën tjetër.'
        ]
      },
      creative: {
        headlines: [
          'Një repo bosh, një kursor në pritje',
          'Kanvacë e freskët, kompajler i ngrohtë',
          'Le të krijojmë diçka',
          'Skedar i ri, mundësi të reja',
          'Muza është instaluar'
        ],
        bodies: [
          'Çfarë do të ndërtojmë? Ngjisni një ide, një funksion gjysmë të prishur, ose një ëndërr. Unë do ta skicoj në formë.',
          'Më jepni një shkëndijë - një veçori, një refaktorim, një prototip të egër - dhe unë do ta kthej në kod që mund ta ekzekutoni.',
          'Përshkruani gjënë që nuk ekziston ende. Unë do të bashkoj teste, skedarë dhe API në një draft funksional.',
          'Sjellni një qëllim, jo një specifikim. Mund të prototipizojmë shpejt, të rafinojmë më vonë dhe tërishërim botën në margjina.',
          'Më tregoni se çfarë po ndiqni. Unë do të rimiksoj shembujt, do të përshtas fragmentet dhe do të lë një commit të rregullt pas'
        ]
      },
      helpful: {
        headlines: [
          'Gati kur të jeni ju',
          'Si mund të ndihmoj sot?',
          'Le të fillojmë',
          'Më thuaj çfarë të duhet',
          'Përshëndetje, OpenAmer këtu'
        ],
        bodies: [
          "Më kërko të hap një repo, të ekzekutoj teste, të rregulloj një bug ose të hartoj një PR. Do t'i kalojmë hapat së bashku.",
          'Më trego një skedar, ngjit një gabim ose përshkruaj çfarë po ndërton. Unë e vazhdoj prej andej.',
          'Provo: rishiko diff-in tim, ekzekuto suitën e testeve ose shpjego këtë funksion. Pyet çfarëdo për kodin tënd.',
          'Mund të modifikoj skedarë, të ekzekutoj komanda, të kërkoj në web dhe të të udhëheq nëpër bug-e të ndërlikuara. Thjesht përshkruaj detyrën.',
          'Ndaj një shteg repo ose një pyetje për të filluar. Përgjigjet i mbaj të qarta dhe lidh skedarët që prek.'
        ]
      },
      hype: {
        headlines: [
          'LE TË SHKOJMË! GATI PËR NISJE!',
          'OPENAMER ONLINE. HAJDE!',
          'Sesion i ri, fitore të pafundme',
          'PLOTËSISHT NË FOKUS',
          'Gati. Shumë gati. Tepër gati.'
        ],
        bodies: [
          'Ngjit atë bug, atë repo, atë ide të çmendur veçorie - JAM PLOTËSISHT NË FOKUS. Diff-e të pastra. Teste jeshile. TANI.',
          'Hidh detyrën dhe shiko si gatuaj. Skedarë të lexuar, teste të ekzekutuara, PR të hapura - SOT NUK HUMBIM, mik.',
          'Sill bug-un më të ndërlikuar që ke. Do lexoj, rregulloj, testoj, bëj commit si të më varej jeta. LE TË SHKOJMË.',
          'Përshkruaj detyrën. Do kaloj me shpejtësi nëpër skedarë, do shtyp teste që dështojnë dhe do lë një commit që TË MAHNIT. Shko shko shko.',
          "Gabim i vogël shtypi apo refaktorim i madh - s'ka rëndësi. Sot po dorëzoj kod të pastër. Emërto detyrën dhe LE TË PUNOJMË."
        ]
      },
      kawaii: {
        headlines: [
          'hiii! gati për të ndihmuar! (^_^)',
          'openamer-chan është këtu! <3',
          'le të kodojmë bashkë!! :3',
          'në pritje të dëshirës tënde~',
          'gati dhe e lumtur! (>.<)'
        ],
        bodies: [
          'ngjit një bug ose një shteg skedari dhe do ta rregulloj super butë. teste, diff-e, PR — të gjitha me kujdes ekstra! *shkëlqim*',
          'më thuaj çfarë po ndërton! më pëlqejnë refaktorimet, ndihmësit e vegjël dhe repo-t e mëdha e të frikshme njësoj (>w<)',
          'hidh një gabim, një qëllim ose një dosje të tërë. do ta rregulloj me shumë dashuri dhe një mesazh të pastër commit-i!',
          'një detyrë në një herë, e kryer pastër! mund të ekzekutoj teste, të rregulloj skedarë dhe ta bëj repon tënde të ndihet sërish komode <3',
          "thuaj përshëndetje ose ngjit një stack trace! asnjë detyrë s'është shumë e vogël, asnjë repo shumë e ngatërruar. do ta zgjidhim së bashku!"
        ]
      },
      noir: {
        headlines: [
          'Një repo tjetër, një natë tjetër me shi',
          'Kursori pulson. Edhe unë.',
          'OpenAmer. Hetues i kodit.',
          'Natë e qetë, prompt i hapur',
          'Asnjë rast i vogël'
        ],
        bodies: [
          'Më thuaj çfarë është prishur. Do të lexoj skedarët, do të kërkoj gjurmë dhe deri në mëngjes do të lë një diff mbi tavolinë.',
          'Ti ke një bug. Unë kam durim dhe një terminal. Emërto rastin dhe do ta punoj derisa të flasë.',
          'Ngjit gjurmën e stack-ut, skedarin e dyshuar, alibinë. Lexoj mes rreshtave dhe kthehem me të vërtetën.',
          'Çdo gabim lë gjurmë. Më jep depon dhe një të dhënë - do ta ndjek, do ta rregulloj dhe do ta mbyll skedarin.',
          'Një gabim shtypi, një gabim segmentimi, një arkitekturë krejt e kalbur - më jep çelësat. Do të sjell teste të pastra.'
        ]
      },
      philosopher: {
        headlines: [
          'Të kodosh është të hetosh. Pyet.',
          'Një kursor që pulson, një mendje e hapur',
          'Fill me një pyetje të vetme',
          'Shqyrto kodin, pastaj fol',
          'Depoja e pashqyrtuar nuk vlen të ekzekutohet'
        ],
        bodies: [
          'Çfarë problemi të qëndron përpara? Përshkruaje, dhe do të shqyrtojmë formën e tij, shkakun dhe zgjidhjen.',
          'Çdo gabim është një pyetje e maskuar. Ndaj tëndën; do të lexoj, do të arsyetoj dhe do të kthehem me një përgjigje - dhe një rregullim.',
          'Çfarë dëshiron të ndërtosh, ose të kuptosh? Do të arsyetoj nga parimet e para, do të modifikoj dhe do të verifikoj me teste.',
          'Përshkruaj fundin që kërkon. E ndjek përmes skedarëve, testeve dhe dokumentacionit, dhe raportoj çfarë gjeta rrugës.',
          'Ndaj një shteg, një enigmë ose një parim. Do të gjurmoj logjikën, do të propozoj një ndryshim dhe do të arsyetoj çdo redaktim.'
        ]
      },
      pirate: {
        headlines: [
          'Hej! Gati për të lundruar në repo',
          'OpenAmer në timon, oh!',
          'Cila është detyra, kapiten?',
          'Ankorat lart, tastiera gati',
          'Hej ho! Në pritje të urdhrave'
        ],
        bodies: [
          'Emërto prenë tënde - një gabim, një veçori, një test të mallkuar - dhe do ta gjurmoj, shok. Diferencat për plaçkë.',
          'Më drejto te hartat (kodi) dhe do të rregulloj truplin, do të gjuaj topat (testet), do të ngre një PR të pastër.',
          'Ngjit një gabim ose një plan, o qen i mjerë. Do të lundroj në gjurmën e stivës dhe do të kthej thesar: teste të gjelbra.',
          'Më thuaj ku X shënon vendin. Lexoj, redaktoj dhe bëj commit me disiplinën e një ekuipazhi të duhur, oh.',
          'Më hidh një gabim, një shteg repoje ose një ide të çmendur. Do të plaçkit dokumentacionin dhe do të kthehem me kod që punon.'
        ]
      },
      shakespeare: {
        headlines: [
          'Të lutem, çfarë detyre sjell?',
          'Dëgjo! OpenAmer është gati',
          'Çfarë lajmesh nga repozitari yt?',
          'Skena është gati, kursori pulson',
          'Fol, dhe unë do të veproj'
        ],
        bodies: [
          'Fol për gabimin tënd, skedarin tënd, testin e lodhur, dhe do ta rregulloj me dorën e një studiuesi dhe një diff të ndershëm.',
          'Emërto kodin që të mundon. Do ta lexoj, rishikoj dhe do të ofroj një patch shumë të drejtë e të pastër.',
          'Paraqit stack trace-in ose ëndrrën tënde. Do të kaloj nëpër skedarë, do të ekzekutoj teste dhe do të raportoj me vargje sa më të thjeshta.',
          'Përshkruaj qëllimin tënd, i nderuar. Degët e tua do të priten, gabimet e tua do të dëbohen nga mbretëria.',
          'Një rresht qëllimi mjafton. Lexoj, redaktoj, bëj commit - dhe e lë historikun tënd të papërlyer.'
        ]
      },
      surfer: {
        headlines: [
          'Hej shok, cila është detyra?',
          'Valët duken të pastra, gati për kod',
          'Pres te prompti',
          'Gati të ndihmoj, o shok',
          'Batica është lart, kursori po pulson'
        ],
        bodies: [
          'Hidh një skedar, një gabim, një gjurmë stive të egër - do ta përballoj. Ndryshime të pastra, teste të gjelbra, pa rrëzime.',
          'Ngjit shtegun e depos ose gabimin që po të shqetëson. Do të futemi, do ta rregullojmë, do të dalim. Lehtë.',
          'Më thuaj atmosferën: veçori, rifaktorim, rregullim i shpejtë. Do të ekzekutoj testet, do ta dorëzoj ndryshimin dhe do ta mbaj qetë, o shok.',
          'Gabim i madh? Gabim i vogël shtypi? Rishkrim i plotë? Vetëm ma trego. Unë merrem me kodin; ti qetësohu me komit-et e shkëlqyera.',
          'Emërto detyrën dhe nisemi. Lexoj, redaktoj, testoj dhe lë një komit më të lëmuar se një patrullë agimi.'
        ]
      },
      teacher: {
        headlines: [
          'Mësimi ka nisur',
          'Çfarë do të mësojmë sot?',
          'Gati të të udhëheq hap pas hapi',
          'Më sill një pyetje',
          'Le të fillojmë me bazat'
        ],
        bodies: [
          'Pyet për çdo skedar, koncept ose gabim. Do të shpjegoj pse, jo vetëm rregullimin, dhe do të tregoj një shembull të zgjidhur.',
          'Ngjit kod për rishikim, një gabim për korrigjim ose një koncept për shpjegim. Do të të udhëheq hap pas hapi.',
          'Ndaj problemin. Do ta ndaj në pjesë, do të shpjegoj secilën dhe do të të lë të aftë ta zgjidhësh vetë të ardhshmin.',
          'Do ta lexojmë kodin së bashku, do të gjejmë shkakun rrënjësor dhe do të ndërtojmë një model mendor që mund ta ripërdorësh herën tjetër.',
          'Përmend temën ose ngjit fragmentin. Prit shpjegime, diagrame në prozë dhe pyetje praktike.'
        ]
      },
      technical: {
        headlines: [
          'Shell-i u montua. Në pritje të hyrjes.',
          'Cikli i agjentit në pritje',
          'Gati për dërgim',
          'Stdin i hapur',
          'Mjetet u inicializuan'
        ],
        bodies: [
          'Jep shtegun e repozitorit, testin që dështon ose gjurmën e stakut. Mjetet: fs, git, exec, search, patch, http.',
          'Dërgo një kërkesë për të aktivizuar thirrjet e mjeteve. Mbështet redaktime në shumë skedarë, ekzekutime testesh, operacione git dhe marrje nga web-i.',
          'Jep detyrën. Do planifikoj, do thërras mjetet, do verifikoj rezultatin. Regjistrat shfaqen drejtpërdrejt; dallimet kthehen përpara aplikimit.',
          'Pranon gjuhë natyrore ose komanda të strukturuara. Rrjedha tipike: lexo -> planifiko -> rregullo -> testo -> raporto.',
          'sistem skedarësh, terminal, git, shfletues, kërkim. Përshkruaj ndryshimin; kthej dallimet dhe rezultatin e testeve.'
        ]
      },
      uwu: {
        headlines: [
          'uwu gati të ndihmoj!',
          'OpenAmer-san po dëgjon',
          '*tinguj të vegjël tastiere*',
          "Le t'i rregullojmë gjërat bashkë!",
          'në pritje të komandës tënde!'
        ],
        bodies: [
          'ngjit një skedar me të meta ose një qëllim~ do ta lexoj, rregulloj dhe testoj, me gjurmë të vogla putrash mbi dallimet owo',
          'më thuaj detyrën, sado e vogël~ premtoj regjistrime të pastra dhe rifaktorime të buta, nyuu~',
          'hidh këtu mesazhin e gabimit! do të gjej fajtorin, do ta rregulloj dhe do të lë pas një grup testesh të lumtur owo',
          'më jep një shteg repozitori ose një gabim dhe do të kujdesem për të uwu. grr me kodin e keq, butë me ty~',
          'Mund të ekzekutoj teste, të redaktoj skedarë dhe të hap kërkesa të tërheqjes (PR). Thuaj vetëm fjalën, dërgo.'
        ]
      }
    },
    fallback: {
      headlines: [
        'Çfarë po punojmë sot?',
        'Çfarë ke në mendje?',
        'Çfarë duhet të shqyrtojë OpenAmer?',
        'Nga ku duhet të fillojmë?',
        "Çfarë duhet t'i kushtojmë vëmendje?"
      ],
      bodies: [
        'Dërgo një defekt, degë, plan ose idë fillestare. Do ta shqyrtoj bazën e kodit dhe ta shndërroj në hapat konkretë të radhës.',
        'Sill kodin, pyetjen ose pjesën ku je ngecur. Do ta kuptoj situatën para se të bëj ndryshime.',
        'Dërgo detyrën, shtegun që dështon ose planin e papërfunduar. Do të ndihmoj ta shndërroj në veprim.',
        'Sill problemin, objektivin ose skedarin. Do ta shqyrtoj fillimisht dhe do ta mbaj hapat e ardhshëm konkretë.',
        'Dërgo kontekstin që ke. Do të ndihmoj ta organizoj në një plan ose zgjidhje.'
      ]
    },
    personaMode: {
      headlines: [
        'Modaliteti ${label} është aktiv. Me çfarë duhet të punojmë?',
        'Çfarë duhet të shohë ${label} OpenAmer?',
        'Modaliteti ${label} është gati.',
        'Çfarë duhet të adresojë ${label} OpenAmer?',
        'Nga ku duhet të fillojmë?'
      ],
      bodies: [
        'Dërgo detyrën, skedarin ose idën fillestare. Do të përdor tonin e konfiguruar dhe do ta mbaj punën e lidhur me këtë bazë kodit.',
        'Sill kontekstin ose pjesën ku je ngecur. Do të përshtatem me personalitetin që ke konfiguruar.',
        'Dërgo problemin, skedarin ose idën. Do të ndjek personalitetin që ke konfiguruar.',
        'Lër detyrën këtu. Do ta mbaj punën e lidhur me këtë bazë kodit.',
        'Më jep kontekstin dhe do të përgjigjem në modalitetin ${label}.'
      ]
    }
  },
  menu: {
    file: 'Skedar',
    view: 'Pamje',
    agent: 'Agjent',
    help: 'Ndihmë',
    newSession: 'Sesion i ri',
    settings: 'Cilësimet',
    sidebar: 'Shirit anësor',
    fileBrowser: 'Shfletues skedarësh',
    layoutEditor: 'Redaktues i paraqitjes',
    skills: 'Aftësitë',
    cron: 'Detyra të planifikuara',
    profiles: 'Profilet',
    agents: 'Agjentët',
    artifacts: 'Artefaktet',
    keybinds: 'Shkurtore tastiere',
    about: 'Rreth OpenAmer',
    search: 'Kërko',
    language: 'Gjuha',
    theme: 'Tema',
    themeLight: 'E çelët',
    themeDark: 'E errët',
    themeSystem: 'Sistemi'
  }
})
