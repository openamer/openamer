import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/eo'

// eo — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const eo = defineLocale({
  common: {
    apply: 'Apliki',
    back: 'Reen',
    save: 'Konservi',
    saving: 'Konservante…',
    cancel: 'Nuligi',
    change: 'Ŝanĝi',
    choose: 'Elekti',
    clear: 'Vakigi',
    close: 'Fermi',
    collapse: 'Faldi',
    confirm: 'Konfirmi',
    connect: 'Konekti',
    connecting: 'Konektante',
    continue: 'Daŭrigi',
    copied: 'Kopiite',
    copy: 'Kopii',
    copyFailed: 'Kopiado malsukcesis',
    delete: 'Forigi',
    docs: 'Dokumentaro',
    done: 'Farite',
    error: 'Eraro',
    expand: 'Etendi',
    failed: 'Malsukcesis',
    formatJson: 'Formati JSON',
    free: 'Senpaga',
    loading: 'Ŝargante…',
    notSet: 'Ne agordita',
    refresh: 'Ĝisdatigi',
    remove: 'Forigi',
    replace: 'Anstataŭigi',
    retry: 'Reprovi',
    run: 'Ruli',
    send: 'Sendi',
    set: 'Agordi',
    skip: 'Preterpasi',
    update: 'Ĝisdatigi',
    tryHint: term => `Provu “${term}”`,
    on: 'Ŝaltita',
    off: 'Malŝaltita'
  },
  fileMenu: {
    revealFinder: 'Montri en Finder',
    revealExplorer: 'Montri en File Explorer',
    revealFileManager: 'Malfermi enhavan dosierujon',
    revealInSidebar: 'Montri en dosierarbo',
    copyPath: 'Kopii vojon',
    copyRelativePath: 'Kopii relativecan vojon',
    rename: 'Renomi…',
    delete: 'Forigi',
    renameTitle: 'Renomi',
    renameLabel: 'Nova nomo',
    deleteTitle: name => `Forigi ${name}?`,
    deleteBody: 'Ĝi estos movita al la Rubujo — vi povas restaŭri ĝin de tie.',
    pathCopied: 'Vojon kopiite'
  },
  boot: {
    ready: 'OpenAmer Desktop pretas',
    desktopBootFailedWithMessage: message => `Startigo de labortablo malsukcesis: ${message}`,
    steps: {
      connectingGateway: 'Konektante al labortabla enirejo',
      loadingSettings: 'Ŝargante agordojn de OpenAmer',
      loadingSessions: 'Ŝargante lastajn seancojn',
      startingDesktopConnection: 'Startigante labortablan konekton',
      startingOpenAmerDesktop: 'Startigante OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'La fona procezo de OpenAmer finiĝis.',
      backgroundExitedDuringStartup: 'La fona procezo de OpenAmer finiĝis dum startigo.',
      backendStopped: 'La backend haltis',
      desktopBootFailed: 'Startigo de labortablo malsukcesis',
      gatewayConnectionLost: 'Konekto al enirejo perdiĝis',
      gatewaySignInRequired: 'Ensaluto al enirejo bezonata',
      ipcBridgeUnavailable: 'La IPC-ponto de la labortablo ne disponeblas.'
    },
    failure: {
      title: 'OpenAmer ne povis starti',
      description:
        'La fona enirejo ne ekfunkciis. Provu unu el la riparaj paŝoj sube. Nenio ĉi tie forigas viajn babilejojn aŭ agordojn.',
      remoteTitle: 'Ensaluto al fora enirejo bezonata',
      remoteDescription:
        'Via sesio de la fora enirejo eksvalidiĝis. Ensaluu denove por rekonekti. Nenio ĉi tie forigas viajn babilejojn aŭ agordojn.',
      retry: 'Reprovi',
      repairInstall: 'Ripari instaladon',
      useLocalGateway: 'Uzi lokan enirejon',
      gatewaySettings: 'Agordoj de enirejo',
      back: 'Reen',
      openLogs: 'Malfermi protokolojn',
      repairHint: 'La riparo reruligas la instalilon kaj povas daŭri kelkajn minutojn en nova maŝino.',
      remoteSignInHint: signInLabel =>
        `Elsalutas la konservitan sesion de la fora retumilo, tiam malfermas ${signInLabel}. Uzu "Uzi lokan enirejon" por reveni al la inkludita backend.`,
      signOutAndSignIn: 'Elsaluti kaj ensaluti',
      remoteFailureHint: 'Kontrolu la URL-n kaj ensaluton en la agordoj de la enirejo, aŭ ŝanĝu al loka enirejo.',
      hideRecentLogs: 'Kaŝi lastatempajn protokolojn',
      showRecentLogs: 'Montri lastatempajn protokolojn',
      signedInTitle: 'Ensalutite',
      signedInMessage: 'Rekonektante al fora enirejo…',
      signInIncompleteTitle: 'Ensaluto nekompleta',
      signInIncompleteMessage: 'La ensalutfenestro fermiĝis antŭ ol la aŭtentikigo finiĝis.',
      signInFailed: 'Ensaluto malsukcesis',
      signInToRemoteGateway: 'Ensaluti al fora enirejo',
      signInWithProvider: provider => `Ensaluti per ${provider}`,
      identityProvider: 'via identeca provizanto'
    }
  },
  notifications: {
    region: 'Sciigoj',
    hide: 'Kaŝi',
    show: 'Montri',
    more: count => `${count} pliaj ${count === 1 ? 'sciigo' : 'sciigoj'}`,
    clearAll: 'Vakigi ĉion',
    dismiss: 'Forigi sciigon',
    details: 'Detaloj',
    copyDetail: 'Kopii detalojn',
    copyDetailFailed: 'Ne eblis kopii detalojn de la sciigo',
    backendOutOfDateTitle: 'Backend malĝisdatigita',
    backendOutOfDateMessage:
      'Via OpenAmer-backend estas pli malnova ol ĉi tiu labortabla versio kaj eble ne funkcios ĝuste. Ĝisdatigu por vicigi ilin.',
    installMethodUnsupportedTitle: 'Nesubtenata instala metodo',
    updateOpenAmer: 'Ĝisdatigi OpenAmer',
    updateReadyTitle: 'Ĝisdatigo preta',
    updateReadyMessage: count => `${count} nova ${count === 1 ? 'ŝanĝo' : 'ŝanĝoj'} disponeblas.`,
    seeWhatsNew: 'Vidi novaĵojn',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT bezonas ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs rifuzis la API-ŝlosilon (401).',
      gatewayAuthFailed: 'Aŭtentikigo de enirejo malsukcesis — kontrolu vian API_SERVER_KEY.',
      methodNotAllowed:
        'La labortabla backend rifuzis tiun peton (405 Method Not Allowed). Provu restartigi OpenAmer Desktop.',
      microphonePermission: 'La permeso por mikrofono estis rifuzita.',
      openaiRejectedApiKey: 'OpenAI rifuzis la API-ŝlosilon.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI rifuzis la API-ŝlosilon (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS bezonas VOICE_TOOLS_OPENAI_KEY aŭ OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Agordu parolon-al-tekston por uzi voĉan reĝimon.',
      couldNotStartSession: 'Ne eblis starti voĉan seancon',
      microphoneAccessDenied: 'Aliro al mikrofono rifuzita.',
      microphoneConstraintsUnsupported: 'Ĉi tiu aparato ne subtenas mikrofonajn limigojn.',
      microphoneFailed: 'Mikrofono malsukcesis',
      microphoneInUse: 'La mikrofonon jam uzas alia aplikaĵo.',
      microphonePermissionDenied: 'La permeso por mikrofono estis rifuzita.',
      microphoneStartFailed: 'Ne eblis starti mikrofonan registradon.',
      microphoneUnsupported: 'Ĉi tiu medio ne subtenas mikrofonan registradon.',
      noMicrophone: 'Neniu mikrofono trovita.',
      noSpeechDetected: 'Neniu parolo detektita',
      playbackFailed: 'Voĉa reproduktado malsukcesis',
      recordingFailed: 'Voĉa registrado malsukcesis',
      transcriptionFailed: 'Voĉa transskribo malsukcesis',
      transcriptionUnavailable: 'Voĉa transskribo ankoraŭ ne disponeblas.',
      tryRecordingAgain: 'Provu registri denove.',
      unavailable: 'Voĉo nedisponebla'
    },
    native: {
      approvalTitle: 'Aprobado bezonata',
      approveAction: 'Aprobi',
      rejectAction: 'Rifuzi',
      inputTitle: 'Enigo bezonata',
      inputBody: 'OpenAmer atendas vian respondon.',
      turnDoneTitle: 'OpenAmer finis',
      turnDoneBody: 'La respondo estas preta.',
      turnErrorTitle: 'La vico malsukcesis',
      backgroundDoneTitle: 'Fona tasko finiĝis',
      backgroundFailedTitle: 'La fona tasko malsukcesis',
      creditsTitle: 'Kreditoj'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Programara bildigo aktiva — fora ekrano detektita (${reason}). GPU-akcelado estas malŝaltita por eviti flagradon.`
  },
  billingBlock: {
    titleOpenamer: 'Sen OpenAmer-kreditoj',
    titleProvider: provider => `Sen kreditoj — ${provider}`,
    fallbackMessage: 'Via konto havas neniujn kreditojn. Aldonu kreditojn por daŭrigi.',
    openBilling: 'Malfermi fakturadon',
    addCredits: 'Aldoni kreditojn',
    dismiss: 'Forigi'
  },
  titlebar: {
    hideSidebar: 'Kaŝi flankan strion',
    showSidebar: 'Montri flankan strion',
    search: 'Serĉi',
    searchTitle: 'Serĉi seancojn, vidigojn kaj agojn',
    swapSidebarSides: 'Ŝanĝi flankon de la flanka strio',
    swapSidebarSidesTitle: 'Interŝanĝi flankojn de seancoj kaj dosierfoliumilo',
    hideRightSidebar: 'Kaŝi dekstran flankan strion',
    showRightSidebar: 'Montri dekstran flankan strion',
    muteHaptics: 'Silentigi haptikon',
    unmuteHaptics: 'Ŝalti haptikon',
    openSettings: 'Malfermi agordojn',
    openStarmap: 'Malferri memorgrafo',
    openKeybinds: 'Klavaj kombinaĵoj',
    layoutEditor: 'Aranĝa redaktilo',
    layoutEditorTitle: 'Aranĝredaktilo — ⌘-klak resetas la aranĝon',
    minimize: 'Minimumigi',
    maximize: 'Maksimumigi',
    closeWindow: 'Fermi'
  },
  keybinds: {
    title: 'Klavaraj fulmoklavoj',
    subtitle: open => `Alklaku fulmoklavon por religigi ĝin · ${open} remalfermas ĉi tiun panelon.`,
    search: 'Serĉi fulmoklavojn…',
    rebind: 'Religi',
    reset: 'Restarigi al defaŭlto',
    resetAll: 'Restarigi ĉion',
    pressKey: 'Premu klavon…',
    set: 'agordita',
    conflictWith: label => `Ankaŭ ligita al “${label}”`,
    categories: {
      composer: 'Komponisto',
      profiles: 'Profiloj',
      session: 'Seanco',
      navigation: 'Navigado',
      view: 'Vido'
    },
    actions: {
      'keybinds.openPanel': 'Malfermi klavarajn fulmoklavojn',
      'nav.commandPalette': 'Malfermi komandan paletron',
      'nav.commandCenter': 'Malfermi komandan centron',
      'nav.settings': 'Malfermi agordojn',
      'nav.profiles': 'Malfermi profilojn',
      'nav.skills': 'Malfermi kapablojn',
      'nav.messaging': 'Malfermi mesaĝadon',
      'nav.artifacts': 'Malfermi artaĵojn',
      'nav.cron': 'Malfermi planitajn taskojn',
      'nav.agents': 'Malfermi agentojn',
      'session.new': 'Nova seanco',
      'session.newTab': 'Nova seanca langeto',
      'session.newWindow': 'Nova fenestro',
      'session.next': 'Sekva seanco',
      'session.prev': 'Antaŭa seanco',
      'session.slot.1': 'Ŝalti al lastatempa seanco 1',
      'session.slot.2': 'Ŝalti al lastatempa seanco 2',
      'session.slot.3': 'Ŝalti al lastatempa seanco 3',
      'session.slot.4': 'Ŝalti al lastatempa seanco 4',
      'session.slot.5': 'Ŝalti al lastatempa seanco 5',
      'session.slot.6': 'Ŝalti al lastatempa seanco 6',
      'session.slot.7': 'Ŝalti al lastatempa seanco 7',
      'session.slot.8': 'Ŝalti al lastatempa seanco 8',
      'session.slot.9': 'Ŝalti al lasta sesio 9',
      'session.focusSearch': 'Serĉi sesiojn',
      'session.togglePin': 'Fiksi / malfiksi nunan sesion',
      'workspace.newWorktree': 'Nova laborarbo',
      'composer.focus': 'Fokusigi komponilon',
      'composer.modelPicker': 'Malfermi elektilon de modeloj',
      'composer.voice': 'Komenci / haltigi voĉan konversacion',
      'view.toggleSidebar': 'Baskuligi sesioflankbreton',
      'view.toggleRightSidebar': 'Baskuligi dosierretumilon',
      'view.toggleReview': 'Baskuligi revizian panelon',
      'view.showFiles': 'Montri dosierretumilon',
      'view.showTerminal': 'Baskuligi terminalon',
      'view.newTerminal': 'Nova terminalo',
      'view.nextTerminal': 'Sekva terminalo',
      'view.prevTerminal': 'Antaŭa terminalo',
      'view.closeTerminal': 'Fermi terminalon',
      'view.terminalSelection': 'Sendi terminalan elektaĵon al komponilo',
      'view.closeTab': 'Fermi langeton',
      'view.reopenTab': 'Remalfermi fermitan langeton',
      'view.flipPanes': 'Interŝanĝi flankojn de flankbreto',
      'appearance.toggleMode': 'Ŝalti lumon / malhelon',
      'profile.default': 'Ŝalti al defaŭlta profilo',
      'profile.switch.1': 'Ŝalti al profilo 1',
      'profile.switch.2': 'Ŝalti al profilo 2',
      'profile.switch.3': 'Ŝalti al profilo 3',
      'profile.switch.4': 'Ŝalti al profilo 4',
      'profile.switch.5': 'Ŝalti al profilo 5',
      'profile.switch.6': 'Ŝalti al profilo 6',
      'profile.switch.7': 'Ŝalti al profilo 7',
      'profile.switch.8': 'Ŝalti al profilo 8',
      'profile.switch.9': 'Ŝalti al profilo 9',
      'profile.switch.10': 'Ŝalti al profilo 10',
      'profile.switch.11': 'Ŝalti al profilo 11',
      'profile.switch.12': 'Ŝalti al profilo 12',
      'profile.switch.13': 'Ŝalti al profilo 13',
      'profile.switch.14': 'Ŝalti al profilo 14',
      'profile.switch.15': 'Ŝalti al profilo 15',
      'profile.switch.16': 'Ŝalti al profilo 16',
      'profile.switch.17': 'Ŝalti al profilo 17',
      'profile.switch.18': 'Ŝalti al profilo 18',
      'profile.next': 'Sekva profilo',
      'profile.prev': 'Antaŭa profilo',
      'profile.toggleAll': 'Ŝanĝi vido de ĉiuj profiloj',
      'profile.create': 'Krei profilon',
      'composer.send': 'Sendi mesaĝon',
      'composer.newline': 'Enŝalti novan linion',
      'composer.steer': 'Direkti la kurantan turnon',
      'composer.queue': 'Meti mesaĝon en atendovico',
      'composer.sendQueued': 'Sendi sekvan atenditan turnon',
      'composer.mention': 'Referenci dosierojn, dosierujojn, URLs',
      'composer.slash': 'Paleto de slash-komandoj',
      'composer.help': 'Rapida helpo',
      'composer.history': 'Cikli popoveron / historian',
      'composer.cancel': 'Fermi popoveron · nuligi rundayon'
    }
  },
  language: {
    label: 'Lingvo',
    description: 'Elektu la lingvon de la labortabla interfaco.',
    saving: 'Konservante lingvon…',
    saveError: 'Ĝisdatigo de lingvo malsukcesis',
    switchTo: 'Ŝanĝi lingvon',
    searchPlaceholder: 'Serĉi lingvojn…',
    noResults: 'Neniuj lingvoj trovitaj'
  },
  settings: {
    closeSettings: 'Fermi agordojn',
    exportConfig: 'Eksporti agordon',
    importConfig: 'Importi agordon',
    resetToDefaults: 'Restarigi defaŭltojn',
    resetConfirm: 'Restarigi ĉiujn agordojn al la defaŭltoj de OpenAmer?',
    exportFailed: 'Eksportado malsukcesis',
    resetFailed: 'Restarigado malsukcesis',
    nav: {
      providers: 'Provizantoj',
      providerAccounts: 'Kontoj',
      providerApiKeys: 'API-ŝlosiloj',
      providerCustomEndpoints: 'Propraj fino-punktoj',
      gateway: 'Pordego',
      apiKeys: 'Iloj kaj ŝlosiloj',
      keybinds: 'Klavaj kombinaĵoj',
      keysTools: 'Iloj',
      keysSettings: 'Agordoj',
      mcp: 'MCP',
      archivedChats: 'Arkivitaj babiloj',
      about: 'Pri',
      billing: 'Fakturado',
      notifications: 'Sciigoj',
      plugins: 'Kromaĵoj',
      groups: {
        chat: 'Babilo kaj respondoj',
        connect: 'Aliro kaj ŝlosiloj',
        behavior: 'Konduto',
        surface: 'Interfaco',
        system: 'Sistemo'
      },
      appearanceViews: {
        display: 'Montrado',
        language: 'Lingvo',
        pet: 'Kunulo',
        theme: 'Temo'
      },
      modelViews: {
        main: 'Ĉefa modelo',
        fallback: 'Rezervaj modeloj',
        auxiliary: 'Helpaj modeloj',
        subagents: 'Subagentoj',
        moa: 'Miksaĵo de agentoj'
      }
    },
    plugins: {
      title: 'Desktopaj pluginoj',
      blurb:
        'UI-etendaĵoj ŝargitaj en ĉi tiun aplikaĵon — inkluzivitaj kun la buildo, aŭ metitaj en la dosierujo desktop-plugins (inkluzive tiujn, kiujn skribas OpenAmer). Malŝaltado malkargas pluginojn tuj kaj restas post restartoj.',
      count: n => `${n} instalitaj`,
      openFolder: 'Malfermi dosierujon de pluginoj',
      rescan: 'Reskandi',
      reveal: 'Montri en dosieradministrilo',
      enable: 'Ŝalti',
      disable: 'Malŝalti',
      failed: 'malsukcesis',
      empty: 'Ankoraŭ neniu labortabla kromaĵo instalita.',
      kinds: {
        bundled: 'kunpakigita',
        disk: 'surdiske',
        runtime: 'rultempo'
      },
      manage: 'Administri agentajn pluginojn'
    },
    notifications: {
      title: 'Sciigoj',
      intro:
        'Denaskaj labortablaj sciigoj, apartaj de enaplikaj ŝprucsciigoj. Ĉi tiuj estas lokalaj al la aparato — ĉiu komputilo konservas siajn proprajn agordojn.',
      enableAll: 'Ŝalti sciigojn',
      enableAllDesc: 'Ĉefa ŝaltilo. Malŝaltu ĝin por silentigi ĉiujn subajn sciigojn.',
      focusedHint: 'Kompletigaj avertoj ekas nur kiam OpenAmer estas fone.',
      kinds: {
        approval: {
          label: 'Necesas aprobo',
          description: 'Komando atendas vian aprobon aŭ malakcepton.'
        },
        input: {
          label: 'Necesas enigo',
          description: 'OpenAmer faris demandon aŭ bezonas pasvorton aŭ sekreton.'
        },
        turnDone: {
          label: 'Respondo preta',
          description: 'Turno finiĝis dum OpenAmer estis fone.'
        },
        turnError: {
          label: 'Turno malsukcesis',
          description: 'Vico finiĝis per eraro.'
        },
        backgroundDone: {
          label: 'Fona tasko finiĝis',
          description: 'Fona terminala komando finiĝis.'
        },
        credits: {
          label: 'Kreditaj avertoj',
          description: 'Aliro al kredito estas paŭzita aŭ restarigita.'
        }
      },
      test: 'Sendi testan sciigon',
      testTitle: 'OpenAmer',
      testBody: 'Sciigoj funkcias.',
      testSent:
        'Testo sendita. Se nenio aperas, kontrolu la permesojn de via operaciumo por sciigoj kaj Fokuso/Ne ĝenu.',
      testUnsupported: 'Ĉi tiu sistemo ne subtenas denaskajn sciigojn.',
      completionSoundTitle: 'Fina sono',
      completionSoundDesc: 'Aŭdiĝas kiam agenta vico finiĝas. Elektu antaŭagordon kaj antaŭprezentu ĝin ĉi tie.',
      completionSoundPreview: 'Antaŭprezenti'
    },
    sections: {
      model: 'Modelo',
      chat: 'Babilo',
      appearance: 'Aspekto',
      workspace: 'Laborspaco',
      safety: 'Sekureco',
      memory: 'Memoro kaj kunteksto',
      voice: 'Voĉo',
      advanced: 'Altnivela'
    },
    searchPlaceholder: {
      about: 'Pri OpenAmer Desktop',
      config: 'Serĉi agordojn...',
      gateway: 'Konekto al pordego...',
      keys: 'Serĉi API-ŝlosilojn...',
      mcp: 'Serĉi MCP-servilojn...',
      sessions: 'Serĉi arkivitajn seancojn...'
    },
    modeOptions: {
      light: {
        label: 'Hela',
        description: 'Helaj surfacoj'
      },
      dark: {
        label: 'Malhela',
        description: 'Spaco kun malblendo'
      },
      system: {
        label: 'Sistemo',
        description: 'Sekvi la aspekton de la sistemo'
      }
    },
    appearance: {
      title: 'Aspekto',
      intro:
        'Ĉi tiuj estas montraj preferoj nur por la labortablo. La reĝimo regulas brilecon; la etoso regulas la akcentan paleton kaj la stilon de la babileja surfaco.',
      colorMode: 'Kolora reĝimo',
      colorModeDesc: 'Elektu fiksitan reĝimon aŭ lasu OpenAmer sekvi la agordojn de via sistemo.',
      toolViewTitle: 'Montrado de ilalvokoj',
      toolViewDesc: 'Produkto kaŝas krudajn ilojn; Teknika montras plenajn enigojn/eligojn.',
      uiScaleTitle: 'Interfaca skalo',
      uiScaleDesc: (percent: number) =>
        `Skaligas tekston kaj regilojn tra la tuta aplikaĵo. Cmd/Ctrl kun +, - kaj 0 ankaŭ funkcias. Nuntempa: ${percent}%.`,
      translucencyTitle: 'Travidebleco de fenestro',
      translucencyDesc: 'Vidu vian labortablon tra la tuta fenestro. Nur macOS kaj Windows.',
      backdropTitle: 'Babileja fono',
      backdropDesc: 'La malklara statuobildo malantaŭ la konversacio.',
      embedsTitle: 'Enmetitaj enhavoj',
      embedsDesc:
        'Riĉaj antaŭrigardoj ŝargiĝas de triapartiaj retejoj (YouTube, X, …). Demandi montras loktenilon ĝis vi permesas ĉiun; Ĉiam aŭtomate ŝargas ilin; Malŝaltite tenas simplajn ligilojn.',
      embedsAsk: 'Demandi',
      embedsAlways: 'Ĉiam',
      embedsOff: 'Malŝaltita',
      embedsReset: (count: number) => `Restarigo ${count} permesita ${count === 1 ? 'servo' : 'servoj'}`,
      product: 'Produkto',
      productDesc: 'Amikeca ilo-agado kun koncizaj resumoj.',
      technical: 'Teknika',
      technicalDesc: 'Inkludas krudajn argumentojn/rezultojn kaj malaltnivelajn detalojn.',
      themeTitle: 'Etoso',
      themeDesc: 'Nur labortablaj paletroj. La elektita reĝimo aplikiĝas supre.',
      themeProfileNote: profile => `Konservite por la profilo ${profile} — ĉiu profilo tenas sian etoson.`,
      installTitle: 'Instali el VS Code',
      installDesc:
        'Algluu Marketplace-ektension identigilon (ekz. dracula-theme.theme-dracula) por konverti ĝian koloretoson en labortablan paletron.',
      installPlaceholder: 'eldona.estendo',
      installButton: 'Instali',
      installing: 'Instalante…',
      installError: 'Ne eblis instali tiun etoson.',
      installed: name => `Instalis “${name}”.`,
      removeTheme: 'Forigi etoson',
      importedBadge: 'Importita',
      pet: {
        title: 'Dorlotbesto',
        intro:
          'Adoptu animatan maskoton de petdex, kiu flotas super la aplikaĵo kaj reagas al tio, kion OpenAmer faras — kurantas dum iloj ekzekutas, festas sukceson, malkontentas pri eraroj.',
        restartHint:
          'Dorlotbestoj bezonas rapidan restartigon — la funkcianta aplikaĵo komenciĝis antaŭ ol ĉi tiu funkcio estis aldonita. Fermu kaj remalfermu OpenAmer, poste revenu ĉi tien.',
        on: 'Ĉu',
        off: 'Ne',
        scaleTitle: 'Grando',
        scaleDesc: 'Ŝanĝu la grandecon de la flotanta maskoto. Aplikiĝas ĉie tuj.',
        roamTitle: 'Vagadi',
        roamDesc: 'Lasu la dorlotbeston memstare vagi tra la fenestro dum senaktiveco.',
        chooseTitle: 'Elektu dorlotbeston',
        chooseDesc: 'Elektado instalas ĝin (se necese) kaj aktivigas ĝin.',
        searchPlaceholder: 'Serĉi dorlotbestojn…',
        unreachable: 'Ne ebis atingi la galerion de petdex. Kontrolu vian konekton kaj remalŝemuru ĉi tiun paĝon.',
        noMatch: query => `Neniu dorlotbesto kongruas kun "${query}".`,
        installedTag: 'instalita',
        generatedTag: 'Generita',
        countCapped: (cap, total) => `Montras ${cap} el ${total} — tajpu por precizigi.`,
        count: n => `${n} loĝantau${n === 1 ? 'dorlotbesto' : 'dorlotbestoj'}.`,
        uninstall: name => `Malinstali ${name}`,
        delete: name => `Forigi ${name}`,
        deleteTitle: name => `Ĉu forigi ${name}?`,
        deleteBody: 'Tio ĉi permanent forigas la beston — ĝi ne plu estos reinstalebla.',
        deleteConfirm: 'Forigi',
        rename: name => `Renomi ${name}`,
        renameTitle: 'Renomi beston',
        renamePlaceholder: 'Nomi vian beston',
        renameSave: 'Konservi',
        exportPet: name => `Eksporti ${name}`,
        adoptFailed: slug => `Ne povis adopti ${slug}`,
        uninstallFailed: slug => `Ne povis malinstali ${slug}`,
        renameFailed: slug => `Ne povis renomi ${slug}`,
        exportFailed: slug => `Ne povis eksporti ${slug}`,
        noneAvailable: 'Neniu besto disponeblas por ŝalti nun.',
        turnOnFailed: 'Ne povis ŝalti la beston.',
        turnOffFailed: 'Ne povis malŝalti la beston.'
      },
      themeDescriptions: {
        cyberpunk: 'Neona verdo sur nigra — matrix-terminalo',
        ember: 'Varma karmino kaj bronzo — forĝaj vibroj',
        midnight: 'Profunda blublvioleta kun malvarmaj akcentoj',
        mono: 'Pure grayskala — minima kaj fokusata',
        openamer: 'Vitraj nuancoj kun bluaj akcentoj OpenAmer',
        'openamer-2026': 'Nuancaj grizoj, preskaŭ nigraj agoj, pilulforma kompozilo — la 2026-normo',
        slate: 'Malvarma ardezblua — fokusata temo por programistoj',
        'openamer-2027': 'Tavoligita papera kanvaso, obsidiana malhelo, unu blua signalo — la normo de 2027'
      },
      themeSearchPlaceholder: 'Serĉu viajn temojn aŭ la VS Code Marketplace…',
      themeMarketplaceTag: 'El la VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Labortablo',
      version: value => `Versio ${value}`,
      versionUnavailable: 'Versio nedisponebla',
      updates: 'Ĝisdatigoj',
      checkNow: 'Kontroli nun',
      checking: 'Kontrolante…',
      seeWhatsNew: 'Vidi novaĵojn',
      updateNow: 'Ĝisdatigi nun',
      releaseNotes: 'Eldonaj notoj',
      onLatest: 'Vi estas sur la plej nova versio.',
      installing: 'Ĝisdatigo nun instalata.',
      cantUpdate: 'Ĉi tiu versio ne povas memĝisdatigi de interne de la aplikaĵo.',
      cantReach: 'Ni ne povis atingi la ĝisdatigan servilon.',
      tapCheck: 'Frapu "Kontroli nun" por serĉi ĝisdatigojn.',
      updateReady: count => `Nova ĝisdatigo estas preta (${count} ${count === 1 ? 'ŝanĝo' : 'ŝanĝoj'} inkluziva).`,
      lastChecked: age => `Lasta kontrolo ${age}`,
      justNowSuffix: ' · ĵus',
      automaticUpdates: 'Aŭtomataj ĝisdatigoj',
      automaticUpdatesDesc: 'OpenAmer aŭtomate kontrolas ĝisdatigojn fone kaj sciigas vin kiam unu pretas.',
      branchCommit: (branch, commit) => `Branĉo ${branch} · Komito ${commit}`,
      never: 'neniam',
      justNow: 'ĵus',
      minAgo: count => `antaŭ ${count} min`,
      hoursAgo: count => `antaŭ ${count} horoj`,
      daysAgo: count => `antaŭ ${count} tagoj`
    },
    config: {
      none: 'Neniu',
      noneParen: '(nenio)',
      builtinOnly: 'Nur enkonstruitaj',
      notSet: 'Ne agordita',
      commaSeparated: 'komoapartigitaj valoroj',
      loading: 'Ŝargado de agordo de OpenAmer...',
      emptyTitle: 'Nenio por agordi',
      emptyDesc: 'Ĉi tiu sekcio havas neniujn agordeblajn opciojn.',
      failedLoad: 'Agordoj malsukcesis ŝargiĝi',
      autosaveFailed: 'Aŭtomata konservado malsukcesis',
      imported: 'Agordo importita',
      invalidJson: 'Nevalida agorda JSON',
      keepAwakeTitle: 'Teni komputilon veka',
      keepAwakeDesc:
        'Malhelpu ĉi tiun maŝinon dormi por ke longaj aŭ tutnoktaj taskoj daŭru. La ekrano ankoraŭ povas malheliĝi.'
    },
    credentials: {
      pasteKey: 'Alglui ŝlosilon',
      pasteLabelKey: label => `Alglui ${label} ŝlosilon`,
      optional: 'Laŭvola',
      enterValueFirst: 'Unue enigu valoron.',
      couldNotSave: 'Ne eblis konservi akreditilon.',
      remove: 'Forigi',
      getKey: 'Akiri ŝlosilon',
      saving: 'Konservado'
    },
    envActions: {
      actionsFor: label => `Agadoj por ${label}`,
      credentialActions: 'Agadoj por legitimiloj',
      manageInKeys: 'Administri en API-ŝlosiloj',
      docs: 'Dokumentaro',
      hideValue: 'Kaŝi valoron',
      revealValue: 'Montri valoron',
      replace: 'Anstataŭigi',
      set: 'Agordi',
      clear: 'Viŝi'
    },
    gateway: {
      loading: 'Ŝargado de ponto-agordoj...',
      unavailableTitle: 'Ponto-agordoj ne disponeblas',
      unavailableDesc: 'La IPC-ponto de la labortablo ne eksponas ponto-agordojn.',
      title: 'Ponto-konekto',
      envOverride: 'env-superrego',
      intro:
        'OpenAmer Desktop startas sian propran lokalan ponton defaŭlte. Uzu remotan ponton, kiam vi volas, ke ĉi tiu aplikaĵo kontrolu jam funkciantan OpenAmer-backendon en alia maŝino aŭ malantaŭ fidinda proksiservero. Elektu profilon sube por doni al ĝi sian propran remotan gastiganton.',
      appliesTo: 'Aplikiĝas al',
      allProfiles: 'Ĉiuj profiloj',
      defaultConnection: 'Defaŭlta konekto por ĉiu profilo, kiu ne havas sian propran superregon.',
      profileConnection: profile =>
        `Konekto uzata nur kiam “${profile}” estas la aktiva profilo. Elektu Uzi defaŭltan ponton por forigi ĝian superregon.`,
      envOverrideTitle: 'Medivariabloj regas ĉi tiun labortablan sesion.',
      envOverrideDesc:
        'Malstarigu OPENAMER_DESKTOP_REMOTE_URL kaj OPENAMER_DESKTOP_REMOTE_TOKEN por uzi la konservitan agordon sube.',
      modeTitle: 'Konekta reĝimo',
      localTitle: 'Loka pordego',
      localDesc:
        'Startigu privatan OpenAmer-malantaŭservon sur localhost. Ĉi tio estas la defaŭlto kaj funkcias senrete.',
      inheritTitle: 'Uzi defaŭltan pordegon',
      inheritDesc: 'Forigu la anstataŭigon de ĉi tiu profilo kaj uzu la defaŭltan konekton.',
      remoteTitle: 'Fora pordego',
      remoteDesc: 'Konektu ĉi tiun labortablan ŝelon al fora OpenAmer-malantaŭaĵo.',
      remoteAuthHint:
        'Gastigataj pordegoj uzas OAuth aŭ uzantnomon kaj pasvorton; memgastigataj povas uzi sesian ĵetonon.',
      cloudTitle: 'OpenAmer Nubo',
      cloudDesc: 'Ensalutu unufoje al OpenAmer Cloud kaj elektu el la agentoj en via konto — neniu URL por alglui.',
      cloudSignInTitle: 'OpenAmer Nubo',
      cloudSignIn: 'Ensalutu al OpenAmer Cloud',
      cloudSignedIn: 'Ensalutinta al OpenAmer Cloud',
      cloudNeedsSignIn: 'Ensalutu al OpenAmer Cloud por malkovri la agentojn en via konto.',
      cloudSignedInDesc: 'Vi estas ensalutinta. Elektu agenton sube; la sesio aŭtomate refreŝiĝas.',
      cloudAgentsTitle: 'Viaj agentoj',
      cloudOrgPickerTitle: 'Elektu organizaĵon',
      cloudOrgSelect: 'Elektu',
      cloudOrgChange: 'Ŝanĝi organizaĵon',
      cloudOrgRole: role => `Rolo: ${role}`,
      cloudLoadingAgents: 'Ŝargante viajn agentojn…',
      cloudNoAgents: {
        before: 'Neniuj agentoj trovitaj en ĉi tiu konto. Kreu unu en la ',
        linkText: 'OpenAmer portalo',
        after: ', poste refreŝigu.'
      },
      cloudRefresh: 'Refreŝu',
      cloudConnect: 'Konektu',
      cloudConnecting: 'Konektante…',
      cloudDiscoverFailed: 'Ne eblis ŝargi viajn agentojn el OpenAmer Cloud',
      cloudConnectFailed: 'Ne eblis konekti al tiu agento',
      cloudSignInFailed: 'Ensaluto al OpenAmer Cloud malsukcesis',
      cloudSignedOutTitle: 'Elsalutita el OpenAmer Cloud',
      cloudSignedOutMessage: 'Forigis la seancon de OpenAmer Cloud.',
      cloudConnectedTitle: 'Konektita',
      cloudConnectedPill: 'Konektita',
      cloudConnectedTo: name => `Konektita al ${name}.`,
      cloudAgentProvisioning: 'Provizante…',
      cloudStatusLabel: status => `Stato: ${status}`,
      remoteUrlTitle: 'Fora URL',
      remoteUrlDesc:
        'Baza URL por la fora malantaŭservilo de la panelo. Vojo-prefiksoj estas subtenataj, ekzemple /openamer.',
      probing: 'Kontrolante kiel ĉi tiu pordego aŭtentikigas…',
      probeError:
        'Ankoraŭ ne eblas atingi ĉi tiun pordegon. Kontrolu la URL — la aŭtentikiga metodo aperos, kiam ĝi respondos.',
      signedIn: 'Ensalutita',
      signIn: 'Ensaluti',
      signOut: 'Elsaluti',
      signInWith: provider => `Ensaluti per ${provider}`,
      authTitle: 'Aŭtentigo',
      authSignedInPassword:
        'Ĉi tiu pordego uzas uzantnomon kaj pasvorton. Vi estas ensalutinta; la sesio aŭtomate refreŝiĝas.',
      authSignedInOauth: 'Ĉi tiu pordego uzas OAuth. Vi estas ensalutinta; la sesio aŭtomate refreŝiĝas.',
      authNeedsPassword:
        'Ĉi tiu pordego uzas uzantnomon kaj pasvorton. Ensalutu por rajtigi ĉi tiun surtablan aplikaĵon.',
      authNeedsOauth: provider =>
        `Ĉi tiu pordego uzas OAuth. Ensalutu per ${provider} por rajtigi ĉi tiun surtablan aplikaĵon.`,
      tokenTitle: 'Sesia ĵetono',
      tokenDesc:
        'La sesia ĵetono de la stirpanelo uzata por REST- kaj WebSocket-aliro. Lasu malplena por konservi la konservitan ĵetonon.',
      existingToken: value => `Ekzistanta ĵetono ${value}`,
      savedToken: 'konservita',
      pasteSessionToken: 'Algluu seancan ĵetonon',
      testRemote: 'Testi foran',
      saveForRestart: 'Konservi por sekva restarto',
      saveAndReconnect: 'Konservi kaj rekonekti',
      diagnostics: 'Diagnostiko',
      diagnosticsDesc: 'Montru desktop.log en via dosieradministrilo — utila kiam la pordego malsukcesas ekfunkcii.',
      openLogs: 'Malfermi protokolojn',
      incompleteTitle: 'Fora pordego nekompleta',
      incompleteSignIn: 'Enigu foran URL kaj ensalutu antaŭ ol transiri al fora reĝimo.',
      incompleteToken: 'Enigu foran URL kaj seancan ĵetonon antaŭ ol transiri al fora reĝimo.',
      incompleteSignInTest: 'Enigu foran URL kaj ensalutu antaŭ ol testi.',
      incompleteTokenTest: 'Enigu foran URL kaj seancan ĵetonon antaŭ ol testi.',
      enterUrlFirst: 'Unue enigu foran URL.',
      restartingTitle: 'Pordega konekto restartigata',
      savedTitle: 'Pordegaj agordoj konservitaj',
      restartingMessage: 'OpenAmer Desktop rekonektos per la konservitaj agordoj — la ŝelo restas malfermita.',
      savedMessage: 'Konservita por la sekva restarto.',
      connectedTo: (baseUrl, version) => `Konektita al ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Fora pordego atingebla',
      signedOutTitle: 'Elsalutita',
      signedOutMessage: 'Forigis la seancon de fora pordego.',
      failedLoad: 'Malsukcesis ŝargi pordegajn agordojn',
      signInFailed: 'Ensaluto malsukcesis',
      signOutFailed: 'Elsaluto malsukcesis',
      testFailed: 'Testo de fora pordego malsukcesis',
      applyFailed: 'Ne eblis apliki pordegajn agordojn',
      saveFailed: 'Ne eblis konservi pordegajn agordojn',
      sshTitle: 'Konekti per SSH',
      sshDesc:
        'OpenAmer estas lanĉata sur la fora gastiganto per SSH kaj tunelata al ĉi tiu aplikaĵo — nenion vi devas mem lanĉi aŭ elmeti. Postulas funkciantan ŝlosilbazan SSH-aliron al la gastiganto.',
      sshTrustHint:
        'La unua prezentita gastigila ŝlosilo estas fidata kaj fiksita; postaj ŝanĝoj malakceptiĝas sekure.',
      sshHostTitle: 'Gastiganto',
      sshHostDesc: 'uzanto@gastiganto, aŭ alinomo Host el ~/.ssh/config.',
      sshHostPick: 'Elektu gastiganton…',
      sshHostPickTitle: 'Gastiganto',
      sshHostPickDesc: 'Aliaso de gastiganto el ~/.ssh/config, aŭ Propra por tajpi unu.',
      sshHostCustom: 'Propra (enigu permane)…',
      sshUserTitle: 'Uzanto',
      sshUserDesc: 'Malplena = ~/.ssh/config aŭ via nuna uzanto.',
      sshUserPlaceholder: 'el ~/.ssh/config',
      sshPortTitle: 'Pordo',
      sshPortDesc: 'Malplena = 22 aŭ la pordo el ~/.ssh/config.',
      sshKeyTitle: 'Identiga dosiero',
      sshKeyDesc: 'Vojo al privata ŝlosilo. Malplena = ssh-agent aŭ ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Vojo al OpenAmer (nedeviga)',
      sshOpenAmerPathDesc: 'Plena vojo al la fora dosiero openamer. Malplena = aŭtomata trovo.',
      sshOpenAmerPathPlaceholder: 'aŭtomata trovo',
      sshTestConnection: 'Testi SSH',
      sshConnect: 'Konekti',
      sshButtonsHint: 'Konservo validiĝas ĉe la sekva lanĉo. Konekti rekonektas nun.',
      sshReachable: (host, platform) => `Atingebla: ${host} (${platform}) — OpenAmer trovita`,
      sshIncompleteHost: 'Enigu SSH-gastiganton antaŭ konekti.',
      sshErrUnreachable: 'Ne eblis atingi tiun gastiganton per SSH. Kontrolu la gastiganton, pordon kaj vian reton.',
      sshErrAuth:
        'SSH-aŭtentigo malsukcesis. Ŝargu vian ŝlosilon en ssh-agent (ssh-add) aŭ agordu IdentityFile en ~/.ssh/config — OpenAmer lanĉas ssh neinteraktive.',
      sshErrHostKey:
        'La gastiga ŝlosilo ŜANĜIĜIS ekde via lasta konekto. Kontrolu, ĉu tio estas atendita, poste rulu ssh-keygen -R <host> kaj rekonektu.',
      sshErrNotInstalled:
        'OpenAmer ne estas instalita sur la fora gastiganto. Instalu ĝin tie (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) aŭ agordu la vojon al OpenAmer.',
      sshErrPlatform:
        'Nesubtenata fora platformo. La SSH-reĝimo de OpenAmer Desktop subtenas forajn gastigantojn Linux, macOS kaj Windows.',
      sshErrTimeout: 'SSH-konekto finiĝis pro tempolimo. La gastiganto eble estas neatingebla aŭ dormanta.',
      sshErrUpdateRequired: 'Ĝisdatigu OpenAmer sur la fora gastiganto antaŭ ol konekti per Desktop SSH.',
      sshErrUnknown: 'SSH-konekto malsukcesis.'
    },
    keys: {
      loading: 'Ŝargado de API-ŝlosiloj kaj akreditiloj...',
      failedLoad: 'API-ŝlosiloj malsukcesis ŝargiĝi',
      empty: 'Ankoraŭ nenio agordita en ĉi tiu kategorio.'
    },
    mcp: {
      loading: 'Ŝargado de MCP-serviloj...',
      failedLoad: 'MCP-agordo malsukcesis ŝargiĝi',
      nameRequiredTitle: 'Nomo postulata',
      nameRequiredMessage: 'Donu al ĉi tiu MCP-servilo agordan ŝlosilon.',
      objectRequired: 'Servila agordo devas esti JSON-objekto',
      invalidJson: 'Nevalida MCP-JSON',
      saveFailed: 'Konservado malsukcesis',
      removeFailed: 'Forigo malsukcesis',
      gatewayUnavailableTitle: 'Pordego neatingebla',
      gatewayUnavailableMessage: 'Rekonektu la pordegon antaŭ ol reŝargi MCP.',
      reloadedTitle: 'MCP-iloj reŝargitaj',
      reloadedMessage: 'Novaj ilskemoj validas por novaj turnoj.',
      reloadFailed: 'Reŝargo de MCP malsukcesis',
      savedTitle: 'MCP-serviloko savita',
      savedMessage: name => `${name} aplikiĝos post reload de MCP.`,
      newServer: 'Nova serviloko',
      reload: 'Reŝargi MCP',
      reloading: 'Reloadante...',
      emptyTitle: 'Neniuj MCP-servilokoj',
      emptyDesc: 'Aldonu stdio- aŭ HTTP-servilokon por ekspozici MCP-iloj.',
      disabled: 'malŝaltita',
      editServer: 'Redakti servilokon',
      name: 'Nomo',
      serverJson: 'Servila JSON',
      remove: 'Forigi',
      saveServer: 'Savi servilokon',
      test: 'Testi konekton',
      testing: 'Testante...',
      testOk: count => `Konektita — ${count} ilo${count === 1 ? 'ilo' : 'iloj'} disponeblas`,
      testFailed: 'Konekto malsukcesis',
      enableServer: name => `Ŝalti ${name}`,
      disableServer: name => `Malŝalti ${name}`,
      serverEnabled: name => `${name} ŝaltita — aplikiĝas al novaj sesioj.`,
      serverDisabled: name => `${name} malŝaltita — aplikiĝas al novaj sesioj.`,
      toggleFailed: name => `Ne ebis ŝalti/malŝalti ${name}`,
      tabServers: 'Serviloj',
      tabCatalog: 'Katalogo',
      catalogLoading: 'Ŝargante MCP-katalogon...',
      catalogLoadFailed: 'MCP-katalogo malsukcesis ŝargiĝi',
      catalogEmpty: 'Neniu kataloga ero havebla.',
      catalogInstalled: 'Instalita',
      catalogEnabled: 'Ebligita',
      catalogNeedsInstall: 'Bezonas konstruon',
      catalogInstall: 'Instali',
      catalogInstalling: 'Instalado...',
      catalogInstallStarted: name => `Instalado de ${name}... validas por novaj seancoj post fino.`,
      catalogInstallFailed: name => `Malsukcesis instali ${name}`,
      catalogEnvPrompt: name => `${name} postulas legitimilojn`,
      catalogEnvRequired: 'Plenigu la postulatajn valorojn antaŭ instalado.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ebligita`,
      statusConnecting: 'Konektante…',
      statusNeedsAuth: 'Bezonas aŭtentikigon',
      statusError: 'Eraro',
      statusOff: 'Malŝaltita',
      allServers: 'Ĉiuj serviloj',
      authenticatedTitle: 'Aŭtentikigita',
      authenticatedMessage: (server, count) => `${server}: ${count} iloj`,
      waitingForBrowser: 'Atendante retumilon…',
      authenticate: 'Aŭtentikigi',
      unsavedConnect: 'Nekonservita — konservu mcp.json por konekti.',
      enableTool: tool => `Ŝalti ${tool}`,
      disableTool: tool => `Malŝalti ${tool}`,
      noOutput: 'Ankoraŭ neniu eligo.'
    },
    model: {
      loading: 'Ŝargante modelan agordon...',
      appliesDesc:
        'Validas por novaj sesioj. Uzu la modelan elektilon en la redaktilo por tujŝanĝi la aktivan babilon.',
      provider: 'Provizanto',
      model: 'Modelo',
      applying: 'Aplikante...',
      defaultsLabel: 'Defaŭltoj',
      reasoning: 'Rezonado',
      reasoningOff: 'Malŝaltita',
      defaultsFailed: 'Malsukcesis konservi modelajn defaŭltojn',
      auxiliaryTitle: 'Helpmodeloj',
      resetAllToMain: 'Restarigi ĉiujn al la ĉefa',
      auxiliaryDesc:
        'Helpos taskoj funkcias sur la ĉefa modelo defaŭlte. Asignu dediĉitan modelon al iu ajn tasko por anstataŭigi.',
      setToMain: 'Agordi kiel ĉefan',
      change: 'Ŝanĝi',
      autoUseMain: 'aŭtomate · uzi ĉefan modelon',
      providerDefault: '(defaŭlto de provizanto)',
      fallbackAdd: 'Aldoni rezervon',
      fallbackEmpty: 'Neniuj rezervaj modeloj — la defaŭlta modelo estas uzata krom se ĝi malsukcesas.',
      notInCatalog: 'ne estas en la modellisto de ĉi tiu provizanto — alvokoj povas uzi rezervan modelon.',
      tasks: {
        vision: {
          label: 'Vido',
          hint: 'Bildanalizo'
        },
        web_extract: {
          label: 'Reta eltiro',
          hint: 'Resumado de paĝoj'
        },
        compression: {
          label: 'Kunpremado',
          hint: 'Kompaktigo de kunteksto'
        },
        skills_hub: {
          label: 'Centro de kapabloj',
          hint: 'Serĉo de kapabloj'
        },
        approval: {
          label: 'Aprobo',
          hint: 'Inteligenta aŭtomata aprobo'
        },
        mcp: {
          label: 'MCP',
          hint: 'Enkursigo de MCP-iloj'
        },
        title_generation: {
          label: 'Titola generado',
          hint: 'Seancotitoloj'
        },
        curator: {
          label: 'Kuratoro',
          hint: 'Revizio de kapablouzo'
        }
      },
      moaDesc:
        'Agordu nomitajn antaŭkontrolojn, kiuj aperas kiel modeloj sub la provizanto Mixture of Agents. La agregatoro estas la aganta modelo - ĝi rulas ĉiun paŝon de la ilciklo kaj la plimulto de la kosto de la rulado estas fakturita al ĝia provizanto.',
      staleAux: (count, names, provider) =>
        `${count} helpa ${count === 1 ? 'task' : 'taskoj'} (${names}) ankoraŭ funkcias sur ${provider}, ne via ĉefa modelo.`,
      otherProviders: 'aliaj provizantoj',
      setDefault: 'Fari defaŭltan',
      addPreset: 'Aldoni antaŭkontrolon',
      addReference: 'Aldoni referencmodelon',
      aggregator: 'Agregatoro'
    },
    providers: {
      connectAccount: 'Konekti konton',
      haveApiKey: 'Ĉu vi havas API-ŝlosilon anstataŭe?',
      intro:
        'Ensalutu per abono — neniu API-ŝlosilo por kopii. OpenAmer faras la retumilan ensaluton por vi, ĝuste ĉi tie en la aplikaĵo.',
      connected: 'Konektita',
      collapse: 'Faldi',
      connectAnother: 'Konekti alian provizanton',
      otherProviders: 'Aliaj provizantoj',
      disconnect: 'Malkonekti',
      disconnectInTerminal: 'Malkonekti (lanĉas la forigan komandon en la terminalo)',
      removeConfirm: provider => `Forigi ${provider}?`,
      removeExternalGeneric: provider => `${provider} estas administrata de sia propra CLI — forigu ĝin tie.`,
      removeKeyManaged: provider => `${provider} estas agordita per API-ŝlosilo. Forigu ĝin el API-ŝlosiloj.`,
      removeTerminalConfirm: (provider, command) =>
        `Ĉu malkonekti ${provider}? Ĉi tio lanĉas "${command}" en la terminalo por forigi la akreditaĵon.`,
      removeTerminalRunning: provider => `Lanĉante malkonekton de ${provider} en la terminalo…`,
      removedTitle: 'Konto forigita',
      removedMessage: provider => `${provider} estis forigita.`,
      failedRemove: provider => `Ne eblis forigi ${provider}`,
      noProviderKeys: 'Neniuj API-ŝlosiloj de provizantoj haveblas.',
      searchKeys: 'Serĉi provizantojn…',
      noKeysMatch: 'Neniuj provizantoj kongruas kun via serĉo.',
      localEndpoint: {
        title: 'Loka / propra finpunkto',
        description: 'Direktu OpenAmer al iu ajn OpenAI-kompatibla finpunkto (Zyphra, vLLM, llama.cpp, Ollama, ktp).'
      },
      loading: 'Ŝargante provizantojn...'
    },
    sessions: {
      loading: 'Ŝargante arkivitajn sesiojn…',
      archivedTitle: 'Arkivitaj sesioj',
      archivedIntro:
        'Arkivitaj babilejoj estas kaŝitaj el la flanka panelo sed konservas ĉiujn siajn mesaĝojn. Ctrl/⌘-klaku babilejon en la flanka panelo por arkivi ĝin.',
      emptyArchivedTitle: 'Nenio arkivita',
      emptyArchivedDesc: 'Arkivu babilejon por kaŝi ĝin ĉi tie.',
      unarchive: 'Malarkivi',
      deletePermanently: 'Forigi por ĉiam',
      messages: count => `${count} ${count === 1 ? 'mesaĝo' : 'mesaĝoj'}`,
      restored: 'Restarigita',
      deleteConfirm: title => `Ĉu forigi "${title}" por ĉiam? Ĉi tio ne povas esti malfarita.`,
      autoArchiveTitle: 'Aŭtomate arkivi neaktivitajn babilejojn',
      autoArchiveDesc:
        'Aŭtomate arkivi babilejojn, kiujn vi ne tuŝis dum iom da tempo. Fiksitaj babilejoj neniam estas arkivitaj, kaj nenio estas forigita — arkivitaj babilejoj nur moviĝas ĉi tien.',
      autoArchiveDaysLabel: 'Arkivi post',
      autoArchiveDaysUnit: 'tagoj da neaktiveco',
      autoArchiveFailed: 'Ne eblis ĝisdatigi aŭtomatan arkivadon',
      defaultDirTitle: 'Defaŭlta projekta dosierujo',
      defaultDirDesc:
        'Novaj sesioj komenciĝas en ĉi tiu dosierujo krom se vi elektas alian. Lasu ĝin neagordita por uzi vian hejman dosierujon.',
      defaultDirUpdated:
        'Defaŭlta projekta dosierujo ĝisdatigita — komencu novan babilon (Ctrl/⌘+N) por ke ĝi efektiviĝu',
      defaultsTo: label => `Defaŭltas al ${label}.`,
      change: 'Ŝanĝi',
      choose: 'Elekti',
      clear: 'Malplenigi',
      notSet: 'Ne agordita',
      failedLoad: 'Ne eblis ŝargi arkivitajn sesiojn',
      unarchiveFailed: 'Malarkivigo malsukcesis',
      deleteFailed: 'Forigo malsukcesis',
      updateDirFailed: 'Ne eblis ĝisdatigi defaŭltan dosierujon',
      clearDirFailed: 'Ne eblis malplenigi defaŭltan dosierujon'
    },
    toolsets: {
      loadingConfig: 'Ŝargado de agordo',
      savedTitle: 'Akreditilo konservita',
      savedMessage: key => `${key} ĝisdatigita.`,
      removedTitle: 'Akreditilo forigita',
      removedMessage: key => `${key} forigita.`,
      failedSave: key => `Malsukcesis konservi ${key}`,
      failedRemove: key => `Malsukcesis forigi ${key}`,
      failedReveal: key => `Malsukcesis malkaŝi ${key}`,
      removeConfirm: key => `Ĉu forigi ${key} el .env?`,
      set: 'Agordita',
      notSet: 'Ne agordita',
      selectedTitle: 'Provizanto elektita',
      selectedMessage: provider => `${provider} nun aktivas.`,
      failedSelect: provider => `Malsukcesis elekti ${provider}`,
      failedLoad: 'Malsukcesis ŝargi ilagordon',
      noProviderOptions:
        'Ĉi tiu ilaro havas neniujn opciojn pri provizantoj — ebligu ĝin kaj ĝi funkcios kun via nuna agordo.',
      noProviders: 'Nun ne disponeblas provizantoj por ĉi tiu ilaro.',
      ready: 'Preta',
      needsSignIn: 'Bezonas ensaluton',
      needsSetup: 'Bezonas agordon',
      openamerIncluded: 'Inkluzivita en OpenAmer-abono — ensalutu al OpenAmer Portal por aktivigi.',
      openamerAuthNeededTitle: 'Ensalutu al OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} estas konservita sed ne aktiviĝos ĝis vi ensalutos al OpenAmer Portal.`,
      openamerAuthSignIn: 'Ensalutu',
      openamerAuthDoneTitle: 'OpenAmer Portal konektita',
      openamerAuthDoneMessage: 'Viaj abonaj servoj nun aktivas.',
      openamerAuthFailed: 'Ensaluto al OpenAmer Portal ne finiĝis',
      noApiKeyRequired: 'API-ŝlosilo ne necesas.',
      postSetupHint: step =>
        `Ĉi tiu dorservilo bezonas unufojan instalon (${step}). Funkcias sur ĉi tiu maŝino — povas daŭri kelkajn minutojn.`,
      postSetupInstalledHint: 'Instalita. Rerulu agordon nur se io rompiĝis.',
      postSetupRun: 'Ruli agordon',
      postSetupRerun: 'Reruli agordon',
      postSetupInstalled: 'Instalita',
      postSetupRunning: 'Instalante…',
      postSetupStarting: 'Lanĉante…',
      postSetupCompleteTitle: 'Agordado finita',
      postSetupCompleteMessage: step => `${step} instalita.`,
      postSetupErrorTitle: 'Agordado finiĝis kun eraroj',
      postSetupErrorMessage: step => `Kontrolu la protokolon de ${step}.`,
      postSetupFailed: step => `Malsukcesis ruli la agordadon de ${step}`,
      webSearchActive: backend => `Serĉo: ${backend}`,
      webExtractActive: backend => `Eltiro: ${backend}`,
      webCapabilityUnset: 'ne agordita',
      webUseForSearch: 'Uzi por serĉo',
      webUseForExtract: 'Uzi por eltiro',
      webUsedForSearch: 'Serĉa dorservilo',
      webUsedForExtract: 'Eltira malantaŭaĵo',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} nun pritraktas retan ${capability}.`,
      failedSelectCapability: provider => `Malsukcesis agordi ${provider}`,
      loadingModels: 'Ŝarĝante modelan katalogon...',
      modelSectionTitle: 'Modelo',
      modelCount: count => `${count} ${count === 1 ? 'modelo' : 'modeloj'}`,
      modelInUse: 'Uzata',
      modelDefault: 'defaŭlta',
      modelInactiveHint: 'Unue elektu ĉi tiun malantaŭaĵon por ŝanĝi ĝian modelon.',
      modelSelectedTitle: 'Modelo elektita',
      modelSelectedMessage: model => `${model} aplikiĝas al novaj sesioj.`,
      failedSelectModel: model => `Malsukcesis elekti ${model}`,
      terminalBackend: {
        sectionTitle: 'Plenuma malantaŭaĵo',
        loading: 'Kontrolante plenumajn malantaŭaĵojn…',
        failedLoad: 'Ne eblis ŝargi terminalajn malantaŭaĵojn',
        ready: 'Preta',
        needsSetup: 'Bezonas agordon',
        unavailable: 'Nehavebla',
        inUse: 'Uzata',
        selectedTitle: 'Malantaŭaĵo elektita',
        selectedMessage: backend => `Terminalaj komandoj nun ruliĝas per ${backend}. Aplikatas al novaj sesioj.`,
        failedSelect: backend => `Malsukcesis elekti ${backend}`,
        needsSetupHint:
          'Vi povas elekti ĉi tiun malantaŭan sistemon nun — komandoj malsukcesos ĝis la agordo estos finita.'
      }
    },
    customEndpoints: {
      title: 'Propraj finpunktoj',
      delete: 'Forigi finpunkton',
      emptyTitle: 'Neniuj propraj finpunktoj',
      emptyDesc: 'Aldonu OpenAI-kongruan finpunkton sube.',
      providerId: 'ID de provizanto',
      endpointUrl: 'URL de finpunkto',
      defaultModel: 'Defaŭlta modelo',
      apiKey: 'API-ŝlosilo',
      useForNewChats: 'Uzi por novaj babiloj',
      discover: 'Malkovri modelojn',
      newEndpoint: 'Nova finpunkto'
    },
    computerUse: {
      checking: 'Kontrolante staton de Komputila Uzo…',
      installHint: 'Instalu la cua-driver-backend sube por regi ĉi tiun maŝinon.',
      screenRecording: 'Registrado de ekrano',
      driverHealth: 'Sano de pelilo',
      ready: 'Komputila Uzo pretas. Petu la agenton kapti aplikaĵon kaj alklaki ĉirkaŭe.'
    },
    uninstall: {
      dangerZone: 'Danĝera zono',
      confirm: 'Konfirmi malinstalon',
      action: 'Malinstali OpenAmer',
      guiTitle: 'Malinstali nur Babila GUI',
      guiDesc: 'Forigu ĉi tiun surtablan aplikaĵon. La agento OpenAmer, via agordo kaj babiloj restas.',
      guiConsequence: 'la surtabla Babila GUI (ĉi tiu aplikaĵo kaj ĝiaj datumoj)',
      liteTitle: 'Malinstali GUI + agenton, konservi miajn datumojn',
      liteDesc:
        'Forigu la aplikaĵon kaj la agenton OpenAmer, sed konservu agordon, babilojn kaj sekretojn por estonta reinstalo.',
      liteConsequence: 'la Babila GUI kaj la agento OpenAmer (agordo, babiloj kaj sekretoj konserviĝas)',
      fullTitle: 'Malinstali ĉion',
      fullDesc:
        'Forigu la aplikaĵon, la agenton kaj ĉiujn uzantdatumojn - agordon, babilojn, planitajn taskojn, sekretojn, protokolojn.',
      fullConsequence:
        'ĈION - la Babilan GUI, la agenton OpenAmer kaj ĉiujn viajn agordon, babilojn, sekretojn kaj protokolojn'
    },
    billingUi: {
      threshold: 'Sojlo',
      thresholdAria: 'Sojlo de aŭtomata replenigo',
      reloadTo: 'Replenigi ĝis',
      reloadToAria: 'Kvanto por aŭtomata replenigo ĝis',
      turnOffQuestion: 'Ĉu malŝalti aŭtomatan replenadon?',
      turnOff: 'Malŝalti',
      disable: 'Malebligi',
      openVerification: 'Malfermi kontrolan paĝon',
      dismiss: 'Ignori',
      waiting: 'Atendas kontrolan ligilon…',
      verifyToContinue: 'Kontrolu por daŭrigi',
      openPortal: 'Malfermi portalon',
      currentPlan: 'Nuna plano',
      scheduled: 'Planita',
      downgrade: 'Malaltigi',
      backToBilling: 'Reen al fakturado',
      plans: 'Planoj',
      noPlans: 'Nun ne disponeblas aliaj planoj al kiuj ŝanĝi.',
      tryAgain: 'Reprovi'
    },
    memoryProvider: {
      loadFailed: error => `Agordoj de memorprovizanto ne ŝargiĝis: ${error}`,
      retry: 'Reprovi',
      loading: 'Ŝargas agordojn de memorprovizanto...',
      settingsTitle: label => `${label} agordoj`,
      pillSet: label => `${label} agordita`,
      pillUnset: label => `${label} ne agordita`,
      fullConfig: 'Plena agordo…'
    }
  },
  skills: {
    tabSkills: 'Lertecoj',
    tabToolsets: 'Iloj',
    tabMcp: 'MCP',
    tabHub: 'Trarigardi hubon',
    all: 'Ĉiuj',
    searchSkills: 'Serĉi lertecojn...',
    searchToolsets: 'Serĉi ilojn...',
    refresh: 'Refreŝigi lertecojn',
    refreshing: 'Refreŝigante lertecojn',
    loading: 'Ŝargante kapablojn...',
    noSkillsTitle: 'Neniuj lertecoj trovitaj',
    noSkillsDesc: 'Provu pli vastan serĉon aŭ alian kategorion.',
    noToolsetsTitle: 'Neniuj ilaroj trovitaj',
    noToolsetsDesc: 'Provu pli vastan serĉopeton.',
    noDescription: 'Neniu priskribo.',
    configured: 'Agordita',
    needsKeys: 'Bezonas ŝlosilojn',
    visionModelHint:
      'Vizio uzas vian krommodelan agordon — la bildokapabla modelo elektiĝas tie, ne laŭ provizanto ĉi tie.',
    visionModelLink: 'Elektu vizian modelon en Agordoj → Modeloj',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} ilararoj ŝaltitaj`,
    configureToolset: label => `Agordi ${label}`,
    toggleToolset: label => `Baskuligi ilararon ${label}`,
    skillsLoadFailed: 'Lertecoj malsukcesis ŝargiĝi',
    toolsetsRefreshFailed: 'Ilararoj malsukcesis refreŝiĝi',
    skillEnabled: 'Lerteco ŝaltita',
    skillDisabled: 'Lerteco malŝaltita',
    toolsetEnabled: 'Ilararo ŝaltita',
    toolsetDisabled: 'Ilararo malŝaltita',
    appliesToNewSessions: name => `${name} validas por novaj seancoj.`,
    failedToUpdate: name => `Malsukcesis ĝisdatigi ${name}`,
    sortMostUsed: 'Plej uzataj',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Plej uzataj',
    sortLeastUsedAsc: '↑ Malplej uzataj',
    enableAll: 'Ŝalti ĉiujn',
    disableAll: 'Malŝalti ĉiujn',
    disableUnused: 'Malŝalti neuzatajn',
    bulkUpdated: count => `Ĝisdatigita ${count} ${count === 1 ? 'ero' : 'eroj'} por novaj sesioj.`,
    bulkNoChange: 'Nenio por ŝanĝi.',
    usageCount: count => `uzita ${count}×`,
    provenance: {
      agent: 'Lernita',
      bundled: 'Enkonstruita',
      hub: 'Hubo'
    },
    emptyNoneFound: noun => `Neniu ${noun} trovita`,
    emptyNothingMatches: query => `Nenio kongruas kun “${query}”.`,
    emptyNoneAvailable: noun => `Ankoraŭ neniu ${noun} disponebla.`,
    changesApplyNewSessions: 'Ŝanĝoj validas por novaj sesioj.',
    skillUpdated: 'Kapablo ĝisdatigita',
    edit: 'Redakti',
    archive: 'Arkivi',
    skillArchivedTitle: 'Kapablo arkivita',
    skillArchivedMessage: 'Restaŭrebla per openamer curator restore.',
    hub: {
      searchPlaceholder: 'Serĉi la kapablohubon',
      search: 'Serĉi',
      searching: 'Serĉante...',
      connectingHubs: 'Konektante al kapablohuboj...',
      connectedHubs: 'Konektitaj huboj:',
      featured: 'Elstaraj kapabloj',
      landingHint:
        'Serĉu en la hubo por foliumi instaleblajn kapablojn el la oficiala indekso, GitHub kaj komunumaj fontoj.',
      noResults: 'Neniuj kongruaj kapabloj troviĝis en la hubo.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'rezulto' : 'rezultoj'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tempolimo: ${sources}`,
      installed: 'Instalita',
      install: 'Instali',
      installing: 'Instalado...',
      uninstall: 'Malinstali',
      uninstalling: 'Malinstalado...',
      updateAll: 'Ĝisdatigi instalitajn',
      updating: 'Ĝisdatigado...',
      preview: 'Antaŭrigardo',
      scan: 'Skani',
      scanning: 'Skanado...',
      close: 'Fermi',
      files: 'Dosieroj',
      noReadme: 'Ĉi tiu kapablo ne havas antaŭrigardon de SKILL.md.',
      trust: {
        builtin: 'enkonstruita',
        trusted: 'fidinda',
        community: 'komunumo'
      },
      verdictSafe: 'Sekura',
      verdictCaution: 'Singarda',
      verdictDangerous: 'Danĝera',
      policyAllow: 'Instalo permesita',
      policyAsk: 'Kontrolu antaŭ instalado',
      policyBlock: 'Instalo blokita de politiko',
      findings: count => `${count} ${count === 1 ? 'trovo' : 'trovoj'}`,
      noFindings: 'Neniuj sekurecaj konstatoj.',
      installStarted: name => `Instalado de ${name}...`,
      uninstallStarted: name => `Malinstalado de ${name}...`,
      updateStarted: 'Ĝisdatigado de instalitaj kapabloj...',
      actionFailed: 'Ago de kapablo malsukcesis',
      actionLog: 'Registro de agoj',
      loadFailed: 'Centro de kapabloj malsukcesis ŝargiĝi',
      previewFailed: 'Antaŭrigardo de kapablo malsukcesis',
      scanFailed: 'Sekureca skanado malsukcesis',
      searchFailed: 'Serĉo en centro malsukcesis'
    },
    tabPlugins: 'Pluginoj',
    searchPlugins: 'Serĉi pluginojn...',
    pluginsCount: n => `${n} kromaĵoj`,
    pluginsEmptyTitle: 'Nenilaj pluginoj trovitaj',
    pluginsEmptyDesc: 'Instalu unu el Git-deponejo supre — agentaj pluginoj restas inersaj ĝis ili estas aktivigitaj.',
    pluginsNoMatch: 'Neniu plugino kongruas kun ĉi tiu serĉo',
    pluginsLoadFailed: 'Ne eble ŝarĝi pluginojn',
    pluginsInstall: 'Instali',
    pluginsInstallOk: name => `Plugino "${name}" instalita`,
    pluginsInstallFailed: 'Instalo malsukcesis',
    pluginsInstallPlaceholder: 'posedanto/repo aŭ https://github.com/posedanto/repo',
    pluginsRescan: 'Reskanu',
    pluginsRescanFailed: 'Reskano malsukcesis',
    pluginsStatusDisabled: 'malaktivigita',
    pluginsStatusEnabled: 'aktivigita',
    pluginsSearchFailed: 'GitHub-serĉo malsukcesis',
    pluginsDiscoverAction: query => `Serĉi en GitHub pri "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} deponejoj etikeditaj per openamer-plugin por "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Nenio en GitHub por "${query}" — la serĉo trovas nur deponejojn kun la temo openamer-plugin, kaj neaŭtentikigita GitHub-serĉo estas limigita. Instalu precizan posedanto/repo supre anstataŭe.`,
    pluginsStatusInactive: 'neaktiva',
    pluginsToggleFailed: 'Ne eble ŝanĝi la staton de la plugino'
  },
  starmap: {
    title: 'Memorgrafo',
    subtitle: (nodes, clusters) => `${nodes} kapabloj en ${clusters} kategorioj`,
    close: 'Fermi la memorgrafon',
    refresh: 'Refreŝigi',
    memory: 'Memoro',
    filterAll: 'Ĉiuj',
    filterUsed: 'Uzitaj',
    filterLearned: 'Lernitaj',
    viewGraph: 'Grafo',
    loadFailed: 'Ne eblis ŝargi la memorgrafon',
    loading: 'Ŝargado…',
    emptyTitle: 'Ankoraŭ nenio lernita',
    emptyDesc: 'Dum OpenAmer kreas kapablojn kaj memoraĵojn por via laboro, ili aperas ĉi tie.',
    share: 'Kunhavigi mapon',
    shareHint:
      'Kopiu la kodon por kunhavigi ĉi tiun mapon, aŭ algluu unu por ŝargi. Ĝi inkluzivas nur la aranĝon, ne vian memoron aŭ kapablotekston.',
    shareTitle: 'Importi / eksporti mapon',
    sharePlaceholder: 'Algluu mapkodon…',
    copy: 'Kopii mapkodon',
    copied: 'Kopiite!',
    importMap: 'Importi mapon',
    importBtn: 'Ŝargi',
    importEmpty: 'Algluu mapkodon por ŝargi ĝin.',
    importSuccess: nodes => `Ŝargis mapon kun ${nodes} ${nodes === 1 ? 'nodo' : 'nodoj'}.`,
    importedBadge: 'importita mapo',
    resetToMine: 'Reen al mia mapo'
  },
  agents: {
    close: 'Fermi agentojn',
    title: 'Krei arbon',
    subtitle: 'Viva subagenta aktiveco por la nuna vico.',
    emptyTitle: 'Neniuj aktivaj subagentoj',
    emptyDesc: 'Kiam vico delegas laboron, idaj agentoj elsendas sian progreson ĉi tie.',
    running: 'Rulata',
    failed: 'Malsukcesis',
    done: 'Finita',
    streaming: 'Elsendado',
    files: 'Dosieroj',
    moreFiles: count => `+${count} pliaj dosieroj`,
    delegation: index => `Delegado ${index}`,
    workers: count => `${count} laborantoj`,
    workersActive: count => `${count} aktivaj`,
    agentsCount: count => `${count} ${count === 1 ? 'agento' : 'agentoj'}`,
    activeCount: count => `${count} aktivaj`,
    failedCount: count => `${count} malsukcesis`,
    toolsCount: count => `${count} iloj`,
    filesCount: count => `${count} dosieroj`,
    updatedAgo: age => `ĝisdatigita ${age}`,
    ageNow: 'nun',
    ageSeconds: seconds => `antaŭ ${seconds}s`,
    ageMinutes: minutes => `antaŭ ${minutes} min`,
    ageHours: hours => `antaŭ ${hours} h`,
    ageDays: days => `antaŭ ${days} t`,
    durationSeconds: seconds => `${seconds}s`,
    durationMinutes: (minutes, seconds) => `${minutes}m ${seconds}s`,
    tokens: value => `${value} ĵetonoj`
  },
  commandCenter: {
    close: 'Fermi komandocentron',
    paletteTitle: 'Komandopaletro',
    back: 'Reen',
    searchPlaceholder: 'Serĉi sesiojn, vidojn kaj agojn',
    goTo: 'Iri al',
    goToSession: 'Iri al sesio',
    branches: 'Branĉoj',
    commands: 'Komandoj',
    startInBranch: branch => `Nova konversacio en ${branch}`,
    commandCenter: 'Komandocentro',
    appearance: 'Aspekto',
    settings: 'Agordoj',
    changeTheme: 'Ŝanĝi etoson',
    changeColorMode: 'Ŝanĝi kolorreĝimon…',
    pets: {
      title: 'Dorlotbestoj',
      placeholder: 'Serĉi dorlotbestojn…',
      loading: 'Ŝarĝante la petdex-galerion…',
      error: 'Ne eblis atingi la petdex-galerion.',
      staleBackend: 'Restartigu OpenAmer por uzi dorlotbestojn — la dorservilo estas pli malnova ol ĉi tiu funkcio.',
      empty: 'Neniu kongrua dorlotbesto.',
      turnOff: 'Malŝalti',
      turnOn: 'Ŝalti',
      installed: 'Instalita',
      generatedTag: 'Generita',
      adoptFailed: 'Ne eblis adopti tiun dorlotbeston.',
      toggleFailed: 'Ne eblis ŝalti aŭ malŝalti la dorlotbeston.',
      noneAvailable: 'Neniu dorlotbesto disponeblas — elektu unu sube por instali.'
    },
    generatePet: {
      title: 'Generi dorlotbeston',
      placeholder: 'Priskribu dorlotbeston por generi…',
      promptHint: 'Tajpu priskribon, poste premu Enter por skizi kvar aspektojn.',
      readyHint: 'Premu Enter por skizi kvar aspektojn laŭ via priskribo.',
      generate: 'Generi',
      generating: 'Generante…',
      retry: 'Reprovi',
      hatch: 'Elkovi',
      spawning: 'Naskante…',
      hatching: 'Elkovante vian dorlotbeston…',
      hatchingSub: 'Vivigante ĝin…',
      hatched: 'Ĝi elkoviĝis!',
      hatchRow: (_state, done, total) => `Skizante kadron ${done} el ${total}…`,
      hatchComposing: 'Kunmetante ĝin…',
      hatchSaving: 'Preskaŭ preta…',
      namePlaceholder: 'Nomu vian dorlotbeston',
      staleBackend: 'Ĝisdatigu OpenAmer por generi dorlotbestojn.',
      backgroundHint: 'Vi povas fermi ĉi tion — OpenAmer sciigos vin, kiam ĝi finiĝos.',
      slowProviderHint: 'Ĉi tio povas daŭri plurajn minutojn',
      remix: 'Remiksi',
      remixConfirmTitle: 'Ĉu remiksi ĉi tiun aspekton?',
      remixConfirmBody:
        'Ĉi tio generas novan aron da skizoj uzante ĉi tiun kiel komencan punkton. Ĝi povas daŭri plurajn minutojn.',
      genericError: 'Generado malsukcesis — provu denove aŭ elektu sugeston.',
      referenceImageTooLarge: 'La referenca bildo tro grandas. Uzu unu sub 16 MB.',
      referenceImageInvalid: 'Ne eblis legi tiun referencan bildon. Provu PNG, JPG, WebP aŭ GIF.',
      adopt: 'Adopti',
      startOver: 'Rekomenci'
    },
    installTheme: {
      title: 'Instali etoson…',
      pageTitle: 'Instali etoson',
      placeholder: 'Serĉi en VS Code Marketplace...',
      loading: 'Serĉado en Marketplace...',
      error: 'Ne eblis atingi Marketplace.',
      empty: 'Neniu kongrua etoso.',
      install: 'Instali',
      installing: 'Instalado...',
      installed: 'Instalita',
      installs: count => `${count} instaloj`
    },
    settingsFields: 'Agordaj kampoj',
    mcpServers: 'MCP-serviloj',
    archivedChats: 'Arkivitaj babilejoj',
    sections: {
      maintenance: 'Bontenado',
      sessions: 'Sesioj',
      system: 'Sistemo',
      usage: 'Uzado'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostiko, savkopioj, prizorganto kaj memordatumoj',
      sessions: 'Serĉi kaj administri seancojn',
      system: 'Stato, protokoloj kaj sistemaj agoj',
      usage: 'Ĵetonoj, kostoj kaj lertaktiveco laŭ tempo'
    },
    nav: {
      newChat: {
        title: 'Nova seanco',
        detail: 'Komenci novan seancon'
      },
      settings: {
        title: 'Agordoj',
        detail: 'Agordi OpenAmer-labortablon'
      },
      skills: {
        title: 'Kapabloj',
        detail: 'Lertoj, iloj kaj MCP-serviloj'
      },
      messaging: {
        title: 'Mesaĝado',
        detail: 'Agordu Telegram, Slack, Discord kaj pli'
      },
      artifacts: {
        title: 'Artefaktoj',
        detail: 'Trarigardi generitajn eligojn'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panelo de seancoj',
        detail: 'Serĉi, pingli kaj administri seancojn'
      },
      system: {
        title: 'Sistema panelo',
        detail: 'Stato de pordego, protokoloj, restartigo/ĝisdatigo'
      },
      usage: {
        title: 'Panelo pri uzado',
        detail: 'Ĵetonoj, kostoj kaj aktiveco de lertoj'
      }
    },
    providerNavigate: 'Navigi',
    providerSessions: 'Sesioj',
    refresh: 'Refreŝigi',
    refreshing: 'Refreŝigante...',
    noResults: 'Neniuj kongruaj rezultoj trovitaj.',
    pinSession: 'Fiksi sesion',
    unpinSession: 'Malfiksi sesion',
    exportSession: 'Eksporti sesion',
    deleteSession: 'Forigi sesion',
    noSessions: 'Ankoraŭ neniuj sesioj.',
    gatewayRunning: 'Mesaĝa pordego funkcias',
    gatewayStopped: 'Mesaĝa pordego haltis',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktivaj sesioj ${count}`,
    restartGateway: 'Restarti pordegon',
    gatewayRestartFailed: 'Restarto de pordego malsukcesis.',
    updateOpenAmer: 'Ĝisdatigi OpenAmer',
    actionRunning: 'funkcias',
    actionDone: 'finita',
    actionFailed: 'malsukcesis',
    actionStartedWaiting: 'Ago komencita, atendas statuson...',
    loadingStatus: 'Ŝargante statuson...',
    recentLogs: 'Lastaj protokoloj',
    noLogs: 'Ankoraŭ neniu protokolo ŝargita.',
    days: count => `${count}t`,
    statSessions: 'Sesioj',
    statApiCalls: 'API-vokoj',
    statTokens: 'Ĵetonoj en/el',
    statCost: 'Tak. kosto',
    actualCost: cost => `fakta ${cost}`,
    loadingUsage: 'Ŝargante uzadon...',
    noUsage: period => `Neniu uzado en la lastaj ${period} tagoj.`,
    retry: 'Reprovi',
    dailyTokens: 'Ĉiutagaj ĵetonoj',
    input: 'enigo',
    output: 'eligo',
    noDailyActivity: 'Neniu ĉiutaga agado.',
    topModels: 'Pintaj modeloj',
    noModelUsage: 'Ankoraŭ neniu modeluzado.',
    topSkills: 'Ĉefaj kapabloj',
    noSkillActivity: 'Ankoraŭ neniom da aktiveco pri kapabloj.',
    actions: count => `${count} agoj`,
    logFile: 'Protokola dosiero',
    logLevel: 'Nivelo',
    logSearchPlaceholder: 'Filtri protokolliniojn...',
    maintenance: {
      runOps: 'Diagnostiko',
      doctor: 'Ruli doktoron',
      doctorDesc: 'Sanokontroli instaladon, agordon kaj provizantojn',
      securityAudit: 'Sekureca revizio',
      securityAuditDesc: 'Skani agordon kaj kapablojn por riskaj agordoj',
      backup: 'Krei sekurkopion',
      backupDesc: 'Zipi agordon, memoraĵojn, kapablojn kaj seancojn',
      debugShare: 'Sencimiga kunhavigo',
      debugShareDesc:
        'Alŝuti raporton kun kaŝitaj sentemaj informoj + protokolojn, ricevi kunhaveblajn ligilojn (aŭtomate forviŝiĝos post 6h)',
      debugShareRunning: 'Alŝutado de sencimiga raporto...',
      debugShareLinks: 'Kunhavigaj ligiloj',
      debugShareFailed: 'Sencimiga kunhavigo malsukcesis',
      copyLink: 'Kopii ligilon',
      linkCopied: 'Kopiiita ligilo',
      curator: 'Kapablo-kuratoro',
      curatorDesc: 'Fona revizio, kiu arkivigas malnovajn agent-kreitajn kapablojn',
      curatorPaused: 'Paŭzita',
      curatorActive: 'Aktiva',
      curatorDisabled: 'Malaktivigita',
      curatorLastRun: when => `Lasta ekzekuto ${when}`,
      curatorNeverRan: 'Neniam ekzekutita',
      pause: 'Paŭzi',
      resume: 'Reaktivigi',
      runNow: 'Ekzekuti nun',
      memoryData: 'Memoro-datumoj',
      memoryDataDesc: 'Enkonstruitaj memoro-dosieroj injektitaj en ĉian sesion',
      memoryProvider: name => `Aktiva provizanto: ${name}`,
      builtinMemory: 'enkonstruita',
      memoryFile: 'Agenta memoro (MEMORY.md)',
      userFile: 'Uzantoprofilo (USER.md)',
      bytes: size => size,
      empty: 'malplena',
      resetMemory: 'Reseti memoron',
      resetUser: 'Reseti profilon',
      resetAll: 'Reseti ambaŭ',
      resetConfirm: target => `Forigi ${target}? Ĉi tio estas nebridebla.`,
      resetDone: files => `Forigita ${files}.`,
      resetFailed: 'Memoro-reseto malsukcesis',
      actionStarted: name => `${name} startis — sekvante journalon...`,
      actionFailed: name => `${name} malsukcesis lanĉiĝi`,
      running: 'Rulante...',
      viewLog: 'Registro de agoj'
    }
  },
  messaging: {
    search: 'Serĉi mesaĝadon...',
    loading: 'Ŝargado de mesaĝadaj platformoj...',
    loadFailed: 'Mesaĝadaj platformoj malsukcesis ŝargiĝi',
    states: {
      connected: 'Konektita',
      connecting: 'Konektante',
      disabled: 'Malŝaltita',
      fatal: 'Eraro',
      gateway_stopped: 'Mesaĝada pordego haltigita',
      not_configured: 'Bezonas agordon',
      pending_restart: 'Bezonas restartigon',
      retrying: 'Reprovante',
      startup_failed: 'Starto malsukcesis'
    },
    unknown: 'Nekonata',
    hintPendingRestart: 'Restartigu la pordegon el la statobreto por apliki ĉi tiun ŝanĝon.',
    hintGatewayStopped: 'Lanĉu la pordegon el la statobreto por konekti.',
    credentialsSet: 'Akreditaĵoj agorditaj',
    needsSetup: 'Bezonas agordon',
    gatewayStopped: 'Mesaĝada pordego haltigita',
    getCredentials: 'Akiri viajn akreditaĵojn',
    openSetupGuide: 'Malfermi agordan gvidilon',
    required: 'Deviga',
    recommended: 'Rekomendata',
    advanced: count => `Altnivela (${count})`,
    noTokenNeeded: 'Ĉi tiu platformo ne bezonas ĵetonon ĉi tie. Uzu la agordan gvidilon supre, poste ebligu ĝin sube.',
    enabled: 'Ebligita',
    disabled: 'Malebligita',
    unsavedChanges: 'Nekonservitaj ŝanĝoj',
    saving: 'Konservado...',
    saveChanges: 'Konservi ŝanĝojn',
    saved: 'Konservita',
    replaceValue: 'Anstataŭigi nunan valoron',
    openDocs: 'Malfermi dokumentaron',
    clearField: key => `Malplenigi ${key}`,
    enableAria: name => `Ebligi ${name}`,
    disableAria: name => `Malebligi ${name}`,
    platformEnabled: name => `${name} ebligita`,
    platformDisabled: name => `${name} malebligita`,
    restartToApply: 'Ĉi tiu ŝanĝo efikiĝos post restartigo de la enirejo.',
    setupSaved: name => `${name} agordo konservita`,
    restartToReconnect: 'Novaj akreditiloj efikiĝos post restarto de la pordego.',
    keyCleared: key => `${key} forigita`,
    setupUpdated: name => `${name} agordo estis ĝisdatigita.`,
    failedUpdate: name => `Malsukcesis ĝisdatigi ${name}`,
    failedSave: name => `Malsukcesis konservi ${name}`,
    failedClear: key => `Malsukcesis forigi ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Bota ĵetono',
        help: 'Kreu boton per @BotFather, poste algluu la ĵetonon, kiun ĝi donas al vi.',
        placeholder: 'Algluu ĵetonon de Telegram-boto'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Permesitaj Telegram-uzantaj ID-oj',
        help: 'Rekomendata. Komo-separitaj nombraj ID-oj de @userinfobot. Sen ĉi tio, iu ajn povas sendi privatan mesaĝon al via boto.'
      },
      TELEGRAM_PROXY: {
        label: 'Prokura URL',
        help: 'Nur necesa en retoj, kie Telegram estas blokita.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bota ĵetono',
        help: 'Kreu aplikaĵon en Discord Developer Portal, aldonu boton, poste algluu ĝian ĵetonon.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Permesitaj Discord-uzantaj ID-oj',
        help: 'Rekomendata. Komo-separitaj Discord-uzantaj ID-oj.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Responda stilo',
        help: 'unua, ĉiuj aŭ malŝaltita.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Permesi ĉiujn Discord-uzantojn',
        help: 'Nur por evoluigo. Se vera, iu ajn povas private mesaĝi la roboton sen permeslisto.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID de hejma kanalo',
        help: 'Kanalo kie la roboto sendas proaktivajn mesaĝojn (cron-eligoj, memorigoj).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Nomo de hejma kanalo',
        help: 'Montra nomo por la hejma kanalo en protokoloj kaj stato-eligoj.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Permesi ĉiujn uzantojn de iMessage',
        help: 'Se vera, preterpasi la permesliston de BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Permesi ĉiujn uzantojn de Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Hejma kanalo'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Permesi ĉiujn uzantojn de QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Hejma kanalo de QQ',
        help: 'Defaŭlta kanalo aŭ grupo por cron-elsendo.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Nomo de hejma kanalo de QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack-bota ĵetono',
        help: 'Uzu la robotan ĵetonon el OAuth & Permissions post instalo de via Slack-a aplikaĵo.',
        placeholder: 'Alglui robotan ĵetonon de Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Ĵetono de Slack-aplikaĵo',
        help: 'Uzu la aplikaĵnivelan ĵetonon bezonatan por Socket Mode.',
        placeholder: 'Alglui ĵetonon de Slack-aplikaĵo'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Permesitaj uzantaj ID-oj de Slack',
        help: 'Rekomendita. Komo-apartigitaj Slack-uzantaj IDoj.'
      },
      MATTERMOST_URL: {
        label: 'Servila URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bota ĵetono'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Permesitaj uzantaj IDoj',
        help: 'Rekomendita. Komo-apartigitaj Mattermost-uzantaj IDoj.'
      },
      MATRIX_HOMESERVER: {
        label: 'Hejmservila URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Akirĵetono'
      },
      MATRIX_USER_ID: {
        label: 'Bota uzanta IDo',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Permesitaj Matrix-uzantaj IDoj',
        help: 'Rekomendita. Komo-apartigitaj uzantaj IDoj en formato @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal-ponta URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL de funkcianta signal-cli REST-ponto.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefonnumero',
        help: 'La numero registrita ĉe via signal-cli-ponto.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Permesitaj Signal-uzantoj',
        help: 'Rekomendita. Komo-apartigitaj Signal-identigiloj.'
      },
      WHATSAPP_ENABLED: {
        label: 'Ŝalti WhatsApp-ponton',
        help: 'Aŭtomate agordata per la suba ŝaltilo. Ne ŝanĝu ĝin se vi ne certe bezonas.'
      },
      WHATSAPP_MODE: {
        label: 'Ponta reĝimo'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Permesitaj WhatsApp-uzantoj',
        help: 'Rekomendata. Telefonnumeroj aŭ WhatsApp-identigiloj apartigitaj per komoj.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Serĉi retkroĉilojn...',
    loading: 'Ŝargado de retkroĉiloj...',
    loadFailed: 'Retkroĉiloj malsukcesis ŝargiĝi',
    subscriptions: (count: number) => `Abonoj (${count})`,
    hint: 'Abonaj ŝanĝoj tujreŝargiĝas kiam la ricevilo funkcias. Malŝaltitaj abonoj malakceptas alvenantajn eventojn.',
    empty: 'Ankoraŭ neniu retkroĉila abono.',
    disabledTitle: 'Retkroĉila ricevilo malŝaltita',
    disabledBody:
      'Retkroĉiloj estas propra porda platformo. Ŝaltu ilin ĉi tie por akcepti alvenantajn HTTP-eventojn; babilkanaloj necesas nur kiam abono transdonas al Telegram, Discord, Slack aŭ alia kanalo.',
    enable: 'Ŝalti retkroĉilojn',
    enabling: 'Ŝaltante...',
    enabled: (name: string) => `Ŝaltita: "${name}"`,
    disabled: (name: string) => `Malŝaltita: "${name}"`,
    enableRow: 'Ŝalti',
    disableRow: 'Malŝalti',
    delete: 'Forigi',
    deleting: 'Forigante...',
    deleted: 'Retkroĉilo forigita',
    deleteTitle: 'Forigi retkroĉilon',
    deleteDescPrefix: 'Ĉi tio por ĉiam forigos ',
    deleteDescSuffix: '. Ĉi tio ne malfareblas.',
    deleteFailed: (name: string) => `Malsukcesis forigi "${name}"`,
    toggleFailed: (name: string) => `Malsukcesis ĝisdatigi "${name}"`,
    newSubscription: 'Nova abono',
    restarting: 'Enirejo restartigata...',
    restartNeeded:
      'Retkroĉiloj estas ebligitaj, sed la enirejo ankoraŭ bezonas restartigon antaŭ ol la ricevilo povas ekfunkcii.',
    restartGateway: 'Restartigi enirejon',
    restartingGateway: 'Restartigante...',
    restartFailed: (detail: string) => `Restartigo de enirejo malsukcesis${detail}`,
    enabledRestarting: 'Retkroĉiloj ebligitaj; enirejo restartigata...',
    all: '(ĉiuj)',
    deliverOnly: 'nur liveri',
    createdTitle: 'Abono kreita',
    createdSecretHint: 'Kopiu la sekreton nun — ĝi montriĝas nur unufoje.',
    webhookUrl: 'Retkroĉila URL',
    secretOnce: 'Sekreto (montrata unufoje)',
    done: 'Farita',
    fieldName: 'Nomo',
    fieldNamePlaceholder: 'ekz. github-push',
    fieldDescription: 'Priskribo',
    fieldDescriptionPlaceholder: 'Kion faras ĉi tiu rethaŭko (nedeviga)',
    fieldEvents: 'Eventoj',
    fieldEventsPlaceholder: 'apartigitaj per komoj, lasu malplena por ĉiuj',
    fieldSkills: 'Kapabloj',
    fieldSkillsPlaceholder: 'nomoj de kapabloj apartigitaj per komoj (nedeviga)',
    fieldDeliver: 'Liveri al',
    fieldDeliverOnly: 'Liveri nur ŝarĝon',
    fieldPrompt: 'Invito',
    fieldPromptPlaceholder: 'Instrukcioj por la agento kiam ĉi tiu rethaŭko ekfunkcias (nedeviga)',
    nameRequired: 'Nomo deviga',
    create: 'Krei',
    creating: 'Kreante...',
    created: 'Kreita',
    createFailed: (detail: string) => `Malsukcesis krei: ${detail}`,
    copy: 'Kopii',
    deliverOptions: {
      log: 'Protokolo',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Retpoŝto',
      github_comment: 'GitHub-komento'
    }
  },
  profiles: {
    close: 'Fermi profilojn',
    nameHint: 'Minusklaj literoj, ciferoj, dividostrekoj kaj substrekoj. Devas komenciĝi per litero aŭ cifero.',
    title: 'Profiloj',
    count: count => `${count} ${count === 1 ? 'profilo' : 'profiloj'}`,
    search: 'Serĉi profilojn...',
    loading: 'Ŝarĝante profilojn...',
    newProfile: 'Nova profilo',
    allProfiles: 'Ĉiuj profiloj',
    showAllProfiles: 'Montri ĉiujn profilojn',
    switchToProfile: name => `Ŝalti al ${name}`,
    manageProfiles: 'Administri profilojn…',
    actionsFor: name => `Agoj por ${name}`,
    color: 'Koloro…',
    colorFor: name => `Koloro por ${name}`,
    setColor: color => `Agordi koloron ${color}`,
    autoColor: 'Aŭtomata',
    noProfiles: 'Neniuj profiloj ankoraŭ.',
    selectPrompt: 'Elektu profilon por vidi ĝiajn detalojn.',
    refresh: 'Refreŝigi profilojn',
    refreshing: 'Refreŝigante profilojn',
    default: 'defaŭlta',
    skills: count => `${count} ${count === 1 ? 'kapablo' : 'kapabloj'}`,
    env: 'medio',
    defaultBadge: 'Defaŭlta',
    rename: 'Renomi',
    renameMenu: 'Renomi…',
    editSoul: 'Redakti SOUL.md…',
    copySetup: 'Kopii agordon',
    copying: 'Kopiado...',
    modelLabel: 'Modelo',
    skillsLabel: 'Kapabloj',
    notSet: 'Ne agordita',
    soulDesc: 'La sistema instrukcio kaj personaj instrukcioj enkonstruitaj en ĉi tiu profilo.',
    soulOptional: 'laŭvola',
    soulPlaceholder: mode => `La sistema instrukcio / personeco por ĉi tiu profilo.
Lasu malplena por konservi la ${mode} defaŭltan.`,
    soulPlaceholderCloned: 'klonita',
    soulPlaceholderEmpty: 'malplena',
    unsavedChanges: 'Nekonservitaj ŝanĝoj',
    loadingSoul: 'Ŝargado de SOUL.md...',
    emptySoul: 'Malplena SOUL.md — komencu skribi la personecon...',
    saving: 'Konservado...',
    saveSoul: 'Konservi SOUL.md',
    deleteTitle: 'Ĉu forigi profilon?',
    deleteDescPrefix: 'Ĉi tio forigos ',
    deleteDescMid: ' kaj forigos ĝian ',
    deleteDescSuffix: ' dosierujon. Ĉi tio ne povas esti malfarita.',
    deleting: 'Forigado...',
    createDesc: 'Profiloj estas sendependaj OpenAmer-medioj: apartaj agordoj, kapabloj kaj SOUL.md.',
    nameLabel: 'Nomo',
    cloneFrom: 'Kloni el',
    cloneFromNone: 'Neniu (malplena)',
    cloneFromDesc: 'Kopias agordojn, kapablojn kaj SOUL.md el la elektita fonta profilo.',
    cloneFromDefault: 'Kloni el defaŭlto',
    cloneFromDefaultDesc: 'Kopiu agordojn, kapablojn kaj SOUL.md el via defaŭlta profilo.',
    invalidName: hint => `Nevalida nomo. ${hint}`,
    nameRequired: 'Nomo estas necesa.',
    creating: 'Kreado...',
    createAction: 'Krei profilon',
    renameTitle: 'Renomi profilon',
    renameDescPrefix: 'Renomado ĝisdatigas la profildirektorion kaj ajn ĵet-skriptojn en ',
    renameDescSuffix: '.',
    newNameLabel: 'Nova nomo',
    renaming: 'Renomado...',
    created: 'Profilo kreita',
    renamed: 'Profilo renomita',
    deleted: 'Profilo forigita',
    setupCopied: 'Agordkomando kopiita',
    soulSaved: 'SOUL.md konservita',
    failedLoad: 'Malsukcesis ŝargi la profilojn',
    failedDelete: 'Malsukcesis forigi la profilon',
    failedCopy: 'Malsukcesis kopioi la agordkomandon',
    failedLoadSoul: 'Malsukcesis ŝargi SOUL.md',
    failedSaveSoul: 'Malsukcesis konservi SOUL.md',
    failedCreate: 'Malsukcesis krei profilon',
    failedRename: 'Malsukcesis renomi profilon'
  },
  cron: {
    close: 'Fermi cron',
    title: 'Planitaj taskoj',
    count: count => `${count} ${count === 1 ? 'tasko' : 'taskoj'}`,
    search: 'Serĉi cron-taskojn...',
    loading: 'Ŝarĝante cron-taskojn...',
    states: {
      enabled: 'ebligita',
      scheduled: 'planita',
      running: 'ruliĝanta',
      paused: 'paŭzita',
      disabled: 'malŝaltita',
      error: 'eraro',
      completed: 'kompletigita'
    },
    deliveryLabels: {
      local: 'Ĉi tiu komputilo',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Retpoŝto'
    },
    scheduleLabels: {
      daily: 'Ĉiutage',
      weekdays: 'Labortagoj',
      weekly: 'Ĉiusemajne',
      monthly: 'Ĉiumonate',
      hourly: 'Ĉiuhore',
      'every-15-minutes': 'Ĉiujn 15 minutojn',
      custom: 'Propra'
    },
    scheduleHints: {
      daily: 'Ĉiutage je 9:00 matene',
      weekdays: 'De lundo ĝis vendredo je 9:00 matene',
      weekly: 'Ĉiun lundon je 9:00 matene',
      monthly: 'La unuan tagon de ĉiu monato je 9:00 matene',
      hourly: 'Je la komenco de ĉiu horo',
      'every-15-minutes': 'Ĉiujn 15 minutojn',
      custom: 'Cron-sintakso aŭ natura lingvo'
    },
    days: {
      '0': 'Dimanĉo',
      '1': 'Lundo',
      '2': 'Mardo',
      '3': 'Merkredo',
      '4': 'Ĵaŭdo',
      '5': 'Vendredo',
      '6': 'Sabato',
      '7': 'Dimanĉo'
    },
    dayFallback: value => `tago ${value}`,
    everyDayAt: time => `Ĉiutage je ${time}`,
    weekdaysAt: time => `Labortage je ${time}`,
    everyDayOfWeekAt: (day, time) => `Ĉiun ${day} je ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Ĉiumonate en tago ${dayOfMonth} je ${time}`,
    topOfHour: 'Je la komenco de ĉiu horo',
    everyHourAt: minute => `Ĉiuhore je :${minute}`,
    newCron: 'Nova cron',
    emptyDescNew:
      'Planu prompton por ekzekuti laŭ cron-esprimo. OpenAmer ekzekutos ĝin kaj liveros rezultojn al la celloko, kiun vi elektas.',
    emptyDescSearch: 'Provu pli vastan serĉdemandon.',
    emptyTitleNew: 'Ankoraŭ neniuj planitaj taskoj',
    emptyTitleSearch: 'Neniuj kongruoj',
    last: 'Lasta:',
    next: 'Sekva:',
    noRuns: 'Ankoraŭ neniuj ekzekutoj',
    manage: 'Administri',
    showRuns: 'Montri ekzekutojn',
    hideRuns: 'Kaŝi ekzekutojn',
    runHistory: 'Historio de ekzekutoj',
    actionsFor: title => `Agoj por ${title}`,
    actionsTitle: 'Agoj por cron-tasko',
    resume: 'Daŭrigi kronan taskon',
    pause: 'Paŭzigi kronan taskon',
    resumeTitle: 'Daŭrigi',
    pauseTitle: 'Paŭzigi',
    triggerNow: 'Ekfunkciigi nun',
    edit: 'Redakti kronan taskon',
    deleteTitle: 'Ĉu forigi kronan taskon?',
    deleteDescPrefix: 'Ĉi tio forigos ',
    deleteDescSuffix: ' por ĉiam. Ĝi tuj ĉesos lanĉiĝi.',
    deleting: 'Forigado...',
    resumed: 'Krona tasko daŭrigita',
    paused: 'Krona tasko paŭzigita',
    triggered: 'Krona tasko ekfunkciigita',
    deleted: 'Krona tasko forigita',
    created: 'Krona tasko kreita',
    updated: 'Krona tasko ĝisdatigita',
    failedLoad: 'Malsukcesis ŝargi kronajn taskojn',
    failedUpdate: 'Malsukcesis ĝisdatigi kronan taskon',
    failedTrigger: 'Malsukcesis ekfunkciigi kronan taskon',
    failedDelete: 'Malsukcesis forigi kronan taskon',
    failedSave: 'Malsukcesis konservi la cron-taskon',
    editTitle: 'Redakti la cron-taskon',
    createTitle: 'Nova cron-tasko',
    editDesc: 'Ĝisdatigu la horaron, la instigon aŭ la liveran celon. Ŝanĝoj aplikiĝas ĉe la sekva rulo.',
    createDesc: 'Planu instigon por aŭtomate ruliĝi. Uzu cron-sintakson aŭ naturan frazon kiel «ĉiujn 15 minutojn».',
    nameLabel: 'Nomo',
    namePlaceholder: 'Matena raporto',
    promptLabel: 'Instigo',
    promptPlaceholder: 'Resumu miajn nelegitajn Slack-fadenojn kaj retpoŝtu al mi la unuajn 5...',
    frequencyLabel: 'Ofteco',
    deliverLabel: 'Liveri al',
    deliverNeedsHomeChannel: 'unue agordu hejman kanalon',
    modelLabel: 'Modelo',
    modelDefault: 'Defaŭlta (tutmonda modelo)',
    customScheduleLabel: 'Propra horaro',
    customPlaceholder: '0 9 * * * aŭ labortagoj je la 9-a',
    customHint: 'Cron-esprimo, aŭ frazoj kiel «ĉiu horo» aŭ «labortagoj je la 9-a».',
    optional: 'Laŭvola',
    promptRequired: 'Instigo estas postulata.',
    promptScheduleRequired: 'Instigo kaj horaro estas postulataj.',
    scheduleRequired: 'Horaro estas deviga.',
    scriptOnlyEditHint: 'Nur-skripta tasko (sen AI-peto). Taska identigilo:',
    saveChanges: 'Konservi ŝanĝojn',
    createAction: 'Krei cron',
    tabs: {
      jobs: 'Taskoj',
      blueprints: 'Ŝablonoj'
    },
    blueprints: {
      tab: 'Ŝablonoj',
      startFrom: 'Komenci de',
      custom: 'Propra',
      subtitle: 'Pretaj aŭtomatigoj',
      dialogDesc: 'Plenigu la detalojn kaj planu ĝin.',
      scheduleIt: 'Planu ĝin',
      scheduling: 'Planado...',
      scheduled: 'Ŝablono planita',
      loading: 'Ŝargado de ŝablonoj...',
      failedLoad: 'Malsukcesis ŝargi ŝablonojn',
      emptyTitle: 'Neniuj ŝablonoj disponeblaj',
      emptyDesc: 'Neniuj aŭtomatigaj ŝablonoj disponeblas en ĉi tiu backend.'
    },
    runOk: 'Bone',
    runFailed: 'Malsukcesis'
  },
  artifacts: {
    search: 'Serĉi artefaktojn...',
    refresh: 'Aktualigi artefaktojn',
    refreshing: 'Refreŝigante artefaktojn',
    indexing: 'Indeksante ĵusajn artefaktojn de seancoj',
    tabAll: 'Ĉiuj',
    tabImages: 'Bildoj',
    tabFiles: 'Dosieroj',
    tabLinks: 'Ligiloj',
    noArtifactsTitle: 'Neniuj artefaktoj trovitaj',
    noArtifactsDesc: 'Generitaj bildoj kaj dosieraj eligoj aperos ĉi tie kiam seancoj produktos ilin.',
    failedLoad: 'Malsukcesis ŝargi artefaktojn',
    openFailed: 'Malfermo malsukcesis',
    itemsImage: 'bildoj',
    itemsLink: 'ligiloj',
    itemsFile: 'dosieroj',
    itemsGeneric: 'eroj',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} el ${total}`,
    goToPage: (itemLabel, page) => `Iri al ${itemLabel} paĝo ${page}`,
    colTitleLink: 'Titolo de ligilo',
    colTitleFile: 'Nomo',
    colTitleDefault: 'Titolo / nomo',
    colLocationLink: 'URL',
    colLocationFile: 'Vojo',
    colLocationDefault: 'Loko',
    colSession: 'Sesio',
    kindImage: 'bildo',
    kindFile: 'dosiero',
    kindLink: 'ligilo',
    chat: 'Babilejo',
    copyUrl: 'Kopii URL',
    copyPath: 'Kopii vojon'
  },
  sidebar: {
    nav: {
      'new-session': 'Nova sesio',
      skills: 'Kapabloj',
      messaging: 'Mesaĝado',
      artifacts: 'Artefaktoj'
    },
    searchAria: 'Serĉi sesiojn',
    searchPlaceholder: 'Serĉi sesiojn…',
    clearSearch: 'Forigi serĉon',
    noMatch: query => `Neniuj sesioj kongruas kun “${query}”.`,
    results: 'Rezultoj',
    pinned: 'Fiksitaj',
    sessions: 'Sesioj',
    cronJobs: 'Cron-taskoj',
    groupAriaGrouped: 'Montri sesiojn en unu listo',
    groupAriaUngrouped: 'Grupigi sesiojn laŭ laborspaco',
    showProjects: 'Montri projektojn',
    showSessions: 'Montri sesiojn',
    groupTitleGrouped: 'Malgrupigi sesiojn',
    groupTitleUngrouped: 'Grupigi laŭ laborspaco',
    allPinned: 'Ĉio ĉi tie estas fiksita. Malfiksu babilon por montri ĝin inter lastaj.',
    shiftClickHint: 'Shift-klaku babilon por fiksi',
    noWorkspace: 'Neniu laborspaco',
    noProject: 'Neniu projekto',
    projectEmpty: 'Ankoraŭ neniuj sesioj',
    noSessions: 'Ankoraŭ neniuj sesioj',
    projects: {
      sectionLabel: 'Projektoj',
      newButton: 'Nova projekto',
      createTitle: 'Nova projekto',
      createDesc: 'Nomu laborspacon kaj aldonu unu aŭ plurajn dosierujojn.',
      renameTitle: 'Alinomi projekton',
      addFolderTitle: 'Aldoni dosierujon',
      namePlaceholder: 'ekz. Skunkworks',
      foldersLabel: 'Dosierujoj',
      ideaLabel: 'Ideo',
      ideaPlaceholder: 'Pri kio temas ĉi tiu projekto? (konserviĝas en IDEA.md)',
      ideaGenerate: 'Generi ideon',
      ideaGenerating: 'Generante…',
      ideaShuffle: 'Miksi ŝablonojn',
      noFolders: 'Ankoraŭ neniu dosierujo aldonita.',
      addFolder: 'Aldoni dosierujon',
      primaryBadge: 'ĉefa',
      removeFolder: 'Forigi',
      create: 'Krei',
      menu: 'Projektaj agoj',
      menuRename: 'Renomi',
      menuAppearance: 'Aspekto',
      noColor: 'Neniu koloro',
      menuAddFolder: 'Aldoni dosierujon',
      menuSetActive: 'Elekti kiel aktiva',
      menuDelete: 'Forigi',
      reveal: 'Montri en dosierujo',
      copyPath: 'Kopii vojon',
      removeFromSidebar: 'Kaŝi el la flanka panelo',
      createFailed: 'Ne eblis krei projekton',
      staleBackend:
        'Ĝisdatigu la backend de OpenAmer por krei projektojn — via backend estas pli malnova ol ĉi tiu labortabla aplikaĵo (Agordoj → Ĝisdatigoj → Backend).',
      deleteConfirm:
        'Ĉi tio forigas la konservitan projekton el OpenAmer. Dosieroj, git-deponejoj kaj laborarboj restas netuŝitaj.',
      startWork: 'Nova laborarbo',
      newWorktreeTitle: 'Nova laborarbo',
      newWorktreeDesc: 'Nomu la branĉon por ĉi tiu laborarbo.',
      branchPlaceholder: 'ekz. mia-funkcio',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Serĉi branĉojn…',
      baseBranchNone: 'Neniuj branĉoj trovitaj',
      startWorkFailed: 'Ne eblis krei laborarbon',
      convertBranch: 'Konverti branĉon…',
      convertBranchTitle: 'Konverti branĉon',
      convertBranchDesc: 'Malfermu eltiritajn branĉojn aŭ kreu laborarbon por libera branĉo.',
      convertBranchPlaceholder: 'Serĉi branĉojn…',
      convertBranchInstead: 'Konverti ekzistantan branĉon',
      branchOpenExisting: 'malfermi',
      branchSwitchHome: 'ŝanĝi al hejmo',
      branchCreateWorktree: 'nova laborarbo',
      branchesLoading: 'Ŝargante branĉojn…',
      noBranches: 'Neniuj branĉoj trovitaj',
      removeWorktree: 'Forigi laborarbujon',
      removeWorktreeFailed: 'Ne eblis forigi laborarbujon (nekomititaj ŝanĝoj?)',
      removeWorktreeConfirm:
        'Forigu ĝin el Git (forigas la dosierujon de la laborarbujo; la branĉo restas), aŭ simple kaŝu la lenon el la flanka panelo kaj lasu la laborarbujon sur la disko.',
      removeWorktreeDirty:
        'Ĉi tiu laborarbujo havas nekomititajn ŝanĝojn. Devige forigu ĝin (forĵetas tiujn ŝanĝojn), aŭ simple kaŝu la lenon kaj lasu ĝin sur la disko.',
      forceRemove: 'Devige forigi',
      enter: label => `Malfermi ${label}`,
      reorder: label => `Reordigi ${label}`,
      toggle: label => `Baskuligi ${label} seancojn`,
      back: 'Ĉiuj projektoj'
    },
    newSessionIn: label => `Nova seanco en ${label}`,
    showMoreIn: (count, label) => `Montri ${count} pli en ${label}`,
    loading: 'Ŝargante…',
    loadMore: 'Ŝargi pli',
    loadCount: step => `Ŝargi ${step} pli`,
    row: {
      pin: 'Fiksi',
      unpin: 'Malfiksi',
      copyId: 'Kopii ID',
      export: 'Eksporti',
      branchFrom: 'Branĉo',
      rename: 'Renomi',
      archive: 'Arkivi',
      newWindow: 'Nova fenestro',
      hideTabBar: 'Kaŝi langetbreton',
      openInNewTab: 'Malfermi en nova langeto',
      openInSplit: 'Malfermi en divido',
      copyIdFailed: 'Ne eblis kopii sean-ID',
      actionsFor: title => `Agoj por ${title}`,
      sessionActions: 'Seancaj agoj',
      sessionRunning: 'Seanco funkcias',
      needsInput: 'Bezonas vian enigon',
      waitingForAnswer: 'Atendas vian respondon',
      finishedUnread: 'Finita — nelegita',
      backgroundRunning: 'Fona tasko funkcias',
      handoffOrigin: platform => `Transdonita de ${platform}`,
      ownedByProfile: profile => `Profilo: ${profile}`,
      renamed: 'Renomita',
      renameFailed: 'Renomado malsukcesis',
      renameTitle: 'Renomi seancon',
      renameDesc: 'Donu al ĉi tiu babilejo memorindan titolon. Lasu malplena por forviŝi.',
      untitledPlaceholder: 'Sentitola seanco',
      untitledChat: id => `Babilejo ${id}`,
      ageNow: 'nun',
      ageDay: 't',
      ageHour: 'horo',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Pli frue hodiaŭ',
      yesterday: 'Hieraŭ',
      thisWeek: 'Pli frue ĉi-semajne',
      lastWeek: 'Pasinta semajno',
      thisMonth: 'Pli frue ĉi-monate'
    }
  },
  composer: {
    message: 'Mesaĝo',
    wakingProfile: profile => `Vekiĝante ${profile}…`,
    placeholderStarting: 'Lanĉante OpenAmer...',
    placeholderReconnecting: 'Rekonektante al OpenAmer…',
    placeholderFollowUp: 'Sendi sekvan mesaĝon',
    newSessionPlaceholders: [
      'Kion ni konstruas?',
      'Donu taskon al OpenAmer',
      'Pri kio vi pensas?',
      'Priskribu, kion vi bezonas',
      'Kion ni traktu?',
      'Demandu ion ajn',
      'Komencu per celo'
    ],
    followUpPlaceholders: [
      'Sendu sekvan mesaĝon',
      'Aldonu pli da kunteksto',
      'Precizigu la peton',
      'Kio sekvas?',
      'Daŭrigu',
      'Puŝu pli antaŭen',
      'Ĝustigu aŭ daŭrigu'
    ],
    startVoice: 'Komencu voĉan interparolon',
    queueMessage: 'Vicigu mesaĝon',
    steer: 'Gvidu la nunan ruladon',
    stop: 'Halti',
    send: 'Sendi',
    speaking: 'Parolas',
    transcribing: 'Transskribas',
    thinking: 'Pensas',
    muted: 'Siligita',
    listening: 'Aŭskultante',
    muteMic: 'Silentigi mikrofonon',
    unmuteMic: 'Malmutigi mikrofonon',
    stopListening: 'Ĉesi aŭskulti kaj sendi',
    stopShort: 'Halti',
    endConversation: 'Fini voĉan konversacion',
    endShort: 'Fini',
    stopDictation: 'Halti diktadon',
    transcribingDictation: 'Transskribante diktadon',
    voiceDictation: 'Voĉa diktado',
    speakReplies: 'Legi respondojn laŭte',
    stopSpeakingReplies: 'Ĉesi laŭte legi respondojn',
    lookupLoading: 'Serĉante…',
    lookupNoMatches: 'Neniu kongruo.',
    lookupTry: 'Provu',
    lookupOr: 'aŭ',
    commonCommands: 'Oftaj komandoj',
    hotkeys: 'Fulmoklavoj',
    helpFooter: 'malfermas la plenan panelon · retroklavo fermas',
    commandDescs: {
      '/help': 'plena listo de komandoj + fulmoklavoj',
      '/clear': 'komenci novan seancon',
      '/resume': 'daŭrigi antaŭan seancon',
      '/details': 'regi detalnivelon de la transskribo',
      '/copy': 'kopii elektaĵon aŭ lastan mesaĝon de asistanto',
      '/quit': 'eliri el OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'referenci dosierojn, dosierujojn, URL-adresojn, git',
      'composer.slash': 'paletro de oblikvaj komandoj',
      'composer.help': 'ĉi tiu rapida helpo (forigu por fermi)',
      'composer.sendNewline': 'sendi · Shift+Enter por nova linio',
      'composer.sendQueued': 'sendi sekvan vicon el la atendovico',
      'keybinds.openPanel': 'ĉiuj klavaraj mallongigoj',
      'composer.cancel': 'fermi ŝprucfenestron · nuligi plenumon',
      'composer.history': 'cikli ŝprucfenestron / historion'
    },
    attachUrlTitle: 'Alkroĉi URL-adreson',
    attachUrlDesc: 'OpenAmer alportos la paĝon kaj inkluzivos ĝin kiel kuntekston por ĉi tiu vico.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Inkluzivu la plenan URL-adreson, ekz. ',
    attach: 'Alkroĉi',
    queued: count => `${count} En vico`,
    queuedPaused: count => `${count} En vico — paŭzita`,
    attachmentOnly: 'Nur-aldonaĵa vico',
    emptyTurn: 'Malplena vico',
    attachments: count => `${count} aldonindaĵo${count === 1 ? 'aldonaĵo' : 'aldonaĵoj'}`,
    editingInComposer: 'Redaktado en komponilo',
    editingQueuedInComposer: 'Redaktado de atendanta vico en komponilo',
    queueEdit: 'Redakti',
    queueSendNext: 'Sekva',
    queueSend: 'Sendi',
    queueDelete: 'Forigi',
    queueResume: 'Daŭrigi',
    queueResumeTip: 'Paŭzigita per Halti — daŭrigu sendadon de atendaj vicoj',
    queueStuckTitle: 'Atenda mesaĝo ne sendita',
    queueStuckBody:
      'Atenda vico daŭre malsukcesis sendiĝi. Ĝi ankoraŭ estas en la atendovico — provu sendi ĝin denove.',
    previewUnavailable: 'Antaŭrigardo ne havebla',
    previewLabel: label => `Antaŭrigardo ${label}`,
    couldNotPreview: label => `Ne eblis antaŭrigardi ${label}`,
    removeAttachment: label => `Forigi ${label}`,
    dictating: 'Diktado',
    preparingAudio: 'Preparado de aŭdio',
    speakingResponse: 'Elparolado de respondo',
    readingAloud: 'Laŭtlegado',
    themeSuggestions: 'Labortablaj etosaj sugestoj',
    noMatchingThemes: 'Neniuj kongruaj etosoj.',
    themeTryPre: 'Provu ',
    themeTryPost: '.',
    attachLabel: 'Aldoni',
    files: 'Dosieroj…',
    folder: 'Dosierujo…',
    images: 'Bildoj…',
    pasteImage: 'Alglui bildon',
    url: 'URL…',
    promptSnippets: 'Instrukciaj fragmentoj…',
    tipPre: 'Konsilo: tajpu ',
    tipPost: ' por referenci dosierojn enlinie.',
    snippetsTitle: 'Instrukciaj fragmentoj',
    snippetsDesc: 'Elektu komencan instrukciaron por enmeti en la komponilon.',
    dropFiles: 'Demetu dosierojn por aldoni',
    dropSession: 'Demetu por ligi ĉi tiun babilejon',
    snippets: {
      codeReview: {
        label: 'Kodrevizio',
        description: 'Reviziu la nunan ŝanĝon por regresoj, preterlasitaj randokazoj kaj mankantaj testoj.',
        text: 'Bonvolu revizii ĉi tion por cimoj, regresioj kaj mankantaj testoj.'
      },
      implementationPlan: {
        label: 'Efektiviga plano',
        description: 'Skizu aliron antaŭ ol tuŝi kodon, por ke la diferenco restu fokusita.',
        text: 'Bonvolu fari koncizan efektivigan planon antaŭ ŝanĝi kodon.'
      },
      explainThis: {
        label: 'Klarigu ĉi tion',
        description: 'Trairu kiel funkcias la elektita kodo kaj ligilu al la ŝlosilaj dosieroj.',
        text: 'Bonvolu klarigi kiel ĉi tio funkcias kaj montri al mi la ŝlosilajn dosierojn.'
      }
    },
    promptLab: {
      title: 'Prompta laboratorio',
      description: 'Serĉu, foliumu laŭ temo aŭ konservu viajn proprajn promptojn.',
      searchPlaceholder: 'Trovi promptojn',
      saved: 'Konservitaj promptoj',
      savedEmpty: 'Ankoraŭ neniuj konservitaj promptoj',
      topicsTitle: 'Temoj',
      showLess: 'Montri malpli',
      showMore: 'Montri pli',
      filterAll: 'Ĉiuj',
      filterCore: 'OpenAmer',
      filterOwn: 'Miaj',
      empty: 'Neniu prompto kongruas',
      emptyHint: 'Elektu alian temon aŭ malplenigu la serĉon.',
      newPrompt: 'Nova prompto',
      newPromptTitle: 'Titolo',
      newPromptBody: 'Prompta teksto kun [lokokupiloj]',
      savePrompt: 'Konservi prompton',
      cancelPrompt: 'Nuligi',
      bookmark: 'Legosigni prompton',
      unsavePrompt: 'Forigi legosignon',
      removePrompt: 'Forigi prompton',
      suggestedByCore: 'Sugestita de OpenAmer',
      createdByYou: 'Kreita de vi',
      insertHint: 'sur prompto enmetas ĝin en la redaktilon',
      topics: {
        analyze: 'Analizi',
        ask: 'Peti',
        assist: 'Asisti',
        followUp: 'Sekva paŝo',
        code: 'Kodo',
        create: 'Krei',
        edit: 'Redakti',
        learn: 'Lerni',
        optimize: 'Optimumigi',
        personalize: 'Personigi',
        prepare: 'Prepari',
        troubleshoot: 'Solvi problemojn'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Komparu AI-asistan analizon kun mana analizo por [celo]: fortajĵojn, blindaj punktojn, kaj kiu metodo gajnas en kiu kazo.',
          title: 'Komparu AI kun mana analizo'
        },
        'compare-options': {
          body: 'Listu avantaĝojn kaj malavantaĝojn de [Opcio A] kaj [Opcio B] por [projekto] laŭ la samaj kriterioj, poste rekomendu unu kun la kialo.',
          title: 'Pesu opciojn A kaj B'
        },
        'compare-history': {
          body: 'Komparu, kiel [projektoj aŭ aliroj] rezultis dum [tempo-periodo], kaj eltiru la lecionojn, kiuj ankoraŭ validas.',
          title: 'Komparu pasintan efikadon'
        },
        'summarize-differences': {
          body: 'Resumu la ŝlosilajn diferencojn inter [ilo 1] kaj [ilo 2] por [uzokazo] en tabelo: kapablo, kosto, peneso, risko.',
          title: 'Resumu diferencojn inter iloj'
        },
        'root-cause': {
          body: 'Analizu [simptomon] kaj separu la ĉefan kaŭzon de la flankefiko. Por ĉiu hipotezo nomu la kontrolon, kiu falsus ĝin.',
          title: 'Separu kaŭzon de simptomo'
        },
        'measure-claim': {
          body: 'Mia aserto estas [aserto]. Definu la precizan mezuron, kiu pruvus aŭ malpruvus ĝin, poste rulu ĝin kaj raportu la nombron.',
          title: 'Turnu aserton en mezuron'
        },
        'clarify-scope': {
          body: 'Antaŭ ol implementi [taskon], demandu al mi la kvin demandoj, kies respondoj plej ŝanĝus la dezajnon.',
          title: 'Klarigu antaŭ ol konstrui'
        },
        'challenge-assumptions': {
          body: 'Listu ĉiun supozon pri [area] en ĉi tiu plano. Marku verifitajn kaj supozitajn.',
          title: 'Malkovru kaŝitajn supozojn.'
        },
        'whats-missing': {
          body: 'Kio mankas por diri [goal] plenumita? Nomo deficitojn en evidenco, testoj, dokumentoj, erar-traktado.',
          title: 'Kio ankoraŭ mankas'
        },
        'decision-record': {
          body: 'Skribu mallongan decidan registron por [decision]: kunteksto, konsideritaj opcioj, elekto, konsekvencoj, kaj kio reverŝos ĝin.',
          title: 'Skribu decidan registron'
        },
        'second-opinion': {
          body: 'Agxu kiel skeptika revizoro de [plan or code]. Kie vi kredus, ke ĝi rompiĝas unue, kaj kio estas la plej malmultekosta protekto kontraŭ tio?',
          title: 'Ricevu alian opinion'
        },
        'plan-my-day': {
          body: 'Ordigu la malfermajn taskojn laŭ efiko kaj elektu la tri aferojn, kiujn mi devus fari hodiaŭ, kun la kialo por ĉiu.',
          title: 'Planu mian tagon'
        },
        'summarize-thread': {
          body: 'Resume ĉi tiun konversacion: decidoj, malfermaj demandoj, kaj kio sekvas. Tenu sub 150 vortoj.',
          title: 'Resume ĉi tiun fadenon'
        },
        'draft-reply': {
          body: 'Redaktu respondon al [message] en mia voĉo: mallonga, fakta, sen plenplenaĵo. Nomo la unu aferon, kiun mi ankoraŭ bezonas de ili.',
          title: 'Redaktu respondon'
        },
        checklist: {
          body: 'Transformu [goal] en ordigitan kontrolliston kun verifika paŝo por ĉiu, tiel neniu povas marki plenumita sen evidenco.',
          title: 'Transformu ĉi tion en kontrolliston'
        },
        'meeting-notes': {
          body: 'Transformu ĉi tiujn notojn en agojn kun responsa persono kaj sekva paŝo, poste listu kio ankoraŭ ne decidita.',
          title: 'Notoj en agoj'
        },
        'resume-work': {
          body: 'Legu la aktualan staton de ĉi tiu projekto kaj diru al mi precize kie ni haltis, kio estas verifita, kaj la unu sekva paŝo.',
          title: 'Resume kie ni haltis'
        },
        'find-open-todos': {
          body: 'Serĉu en ĉi tiu projekto TODO, FIXME kaj duon-finitajn kodvojojn, poste ordigu ilin laŭ risko se lasita sola.',
          title: 'Trovu malfermajn finojn'
        },
        'recap-session': {
          body: 'Resume la lastan seancion pri [topic]: kio ŝanĝiĝis sur disko, kio estis nur asertita, kaj kio ankoraŭ bezonas prucon.',
          title: 'Resume la lastan seancion'
        },
        'catch-up-changes': {
          body: 'Montru al mi kio ŝanĝiĝis en ĉi tiu repo ekde [date or commit] kaj apartigu kondiĉajn ŝanĝojn de refaktorizoj kaj formatado.',
          title: 'Kapti la ŝanĝojn'
        },
        'restore-context': {
          body: 'Restarigi mian kontexton por [task] el la repo kaj la notoj: kion ĝi faras, kiel ĝi estas testata, kie ĝi kutime rompiĝas.',
          title: 'Restarigi mian kontexton'
        },
        'code-review': {
          body: 'Revizii la nunan ŝanĝon por regresioj, preterlasitaj randskazoj kaj mankantaj testoj. Raporti la rezultojn laŭ graveco, kun la dosiero kaj la linio.',
          title: 'Kodrevizio'
        },
        'implementation-plan': {
          body: 'Skribi mallongan implementoplanon antaŭ tuŝi kodon: dosieroj, ordo de ŝanĝoj, riskoj kaj kiel ĉiu paŝo estas kontrolata.',
          title: 'Implementoplano'
        },
        'explain-this': {
          body: 'Espliki kiel ĉi tio funkcias kaj indiki al mi la ŝlosilajn dosierojn: enirejo, datofluo kaj la neevidenta parto.',
          title: 'Espliki ĉi tiun kodon'
        },
        'write-tests': {
          body: 'Skribi la testojn kiujn mankas por ĉi tiu ŝanĝo, inkluzive unu kiu malsukcesas antaŭ la riparo. Ruli ilin kaj montri la eligon.',
          title: 'Skribi la mankantajn testojn'
        },
        'find-bug': {
          body: 'Trovi kial [symptom] okazas. Formuli unu hipotezon samtempe, pruvi aŭ malpruvi ĝin per mezuro, kaj nur tiam ŝanĝi kodon.',
          title: 'Trovi la cimron'
        },
        'tighten-diff': {
          body: 'Redukti ĉi tiun ŝanĝon al la plej malgranda diferenco kiu solvas la problemon. Listigi kion vi lasus for kaj kial.',
          title: 'Teni la diferencon malgranda'
        },
        'scaffold-feature': {
          body: 'Skafoldi [feature] de la fino al la fino: datomodelo, enirejo, testoj kaj dokumentado. Nomigi ĉiun dosieron kiun vi kreas.',
          title: 'Skafoldi funkcion'
        },
        'write-readme': {
          body: 'Skribi README por ĉi tiu projekto: kion ĝi faras, kiel ruli ĝin, kiel kontroli ke ĝi funkcias, kaj la konatajn limojn.',
          title: 'Skribi la README'
        },
        'api-endpoint': {
          body: 'Aldoni finpunkton por [resource]: ruta, validado, erarokazoj kaj po unu testo por kazo. Sekvi la ekzistantajn ŝablonojn.',
          title: 'Aldoni finpunkton'
        },
        'ui-component': {
          body: 'Konstrui [component] per la ekzistantaj primitivaj: statoj por ŝargado, malplena, eraro kaj plena, plus aliro per klavaro.',
          title: 'Konstrui UI-komponenton'
        },
        'sample-data': {
          body: 'Generi realismajn specimenajn datumojn por [entity]: 20 vicoj kiuj elmontras la randskazojn kiujn la UI devas elstari.',
          title: 'Generi specimenajn datumojn'
        },
        'rename-across': {
          body: 'Renomu [old name] al [new name] ĉie kie ĝi estas uzata, inkluzive de testoj, dokumentoj kaj agordoj. Montru la liston antaŭ redaktado.',
          title: 'Renomu tra la kodbazo'
        },
        'extract-function': {
          body: 'Elprenu [block] en nomitan funkcion kun test. Konservu la konduton identan kaj diru kial la nomo ĝusta.',
          title: 'Elprenu funkcion'
        },
        'migrate-api': {
          body: 'Migri [call site] al [new API]. Listu ĉiun kondutdiferencon kaj kovru ĉiun per test.',
          title: 'Migri al la nova API'
        },
        'update-deps': {
          body: 'Ĝisdatigu [dependency] al la plej nova kongrua versio, rulu la kontrolojn, kaj raportu kio rompita kun la diferenco kiu riparigis ĝin.',
          title: 'Ĝisdatigu dependencojn'
        },
        'format-pass': {
          body: 'Rulu la formatigilon sur [path] kiel aparta submeto tiel ke la sekva vera ŝanĝo estu legebla. Provu ke la diferenco estas nur formatigo.',
          title: 'Nur formatigo'
        },
        'tour-codebase': {
          body: 'Donu al mi legadon de ĉi tiu kodbazo: la kvin dosieroj kiuj plej bone klarigas ĝin, en la ĝusta ordo, kun unu frazo ĉiu.',
          title: 'Videu la kodbazon'
        },
        'teach-concept': {
          body: 'Instrui min [concept] ekde tio, kion mi jam scias pri [related thing], kun unu laborata ekzemplo kaj unu kaptrapaĵo.',
          title: 'Instrui min la koncepton'
        },
        'trace-dataflow': {
          body: 'Spurigu [value] de kie ĝi eniras la sistemon ĝis kie ĝi estas stokita kaj montrata. Nomo ĉiun salton laŭ dosiero kaj funkcio.',
          title: 'Spurigu la datumfluon'
        },
        'quiz-me': {
          body: 'Testu min pri [topic] per kvin demandoj, kiuj pli malfacilas, poste klarigu la demandojn, kiujn mi maltrafis.',
          title: 'Testu min'
        },
        'reading-list': {
          body: 'Donu al mi mallongan legliston pri [topic]: ĉefaj fontoj unue, por ĉiu kion ĝi respondu kaj kion ĝi ne.',
          title: 'Kureti legliston'
        },
        'profile-hotpath': {
          body: 'Profilu [path or function] kaj nomu la supraj tre tri kostoj kun nombroj. Ne ŝanĝu io ĝis la mezuro ripetita.',
          title: 'Profilu la varma vojo'
        },
        'reduce-tokens': {
          body: 'Malpligrandigu la tokenkoston de [prompt or request] je duonon sen perdi la partojn kiuj ŝanĝas la respondon. Montru la antaŭon kaj la poston.',
          title: 'Malpligrandigu tokenkoston'
        },
        'cache-plan': {
          body: 'Desegnu la kaŝmemoron por [call]: ŝlosilo, malvalidigo, risko de malfrueco kaj la test kiu pruvas ke malfrua legado ne povas okazi.',
          title: 'Aldonu kaŝmemoron'
        },
        'query-tuning': {
          body: 'Rapidigi [query] kaj montri la planon antaŭ kaj poste. Se la plano ne ŝanĝiĝas, diru tion kaj haltu.',
          title: 'Agordi la demandon'
        },
        'bundle-size': {
          body: 'Klarigi kio igis [bundle] kreski je [size] kaj forigi tion sen ŝanĝi la konduton. Pruvi la diferencon de grandeco.',
          title: 'Malgrandigi la pakaĵon'
        },
        'set-tone': {
          body: 'De nun respondu en [tone, e.g. blunt and short]. Kodo kaj commitaj mesaĝoj restu en angla.',
          title: 'Agordi la tonon'
        },
        'set-format': {
          body: 'Respondi unue per la rezulto, poste per maksimum tri apogaj linioj. Neniu enkonduko, neniu resumo ĉe la fino.',
          title: 'Agordi la formaton de la respondo'
        },
        'define-boundaries': {
          body: 'Memoru ĉi tiujn regulojn por ĉi tiu projekto: ĉiam [do this], neniam [do that]. Apliku ilin sen demandi denove.',
          title: 'Defini kion fari kaj kion ne fari'
        },
        'remember-context': {
          body: 'Konservi ĉi tion kiel dureman kontexton: [fact]. Uzu ĝin en estontaj sesioj sen demandi.',
          title: 'Memoru ĉi tiun kontexton'
        },
        'explain-my-style': {
          body: 'Legu miajn lastajn mesaĝojn kaj priskribu mian laborstilon en kvin punktoj, poste diru al mi kion vi devus ŝanĝi por adapti ĝin.',
          title: 'Legu mian stilon'
        },
        'release-checklist': {
          body: 'Skribi la eldontroliston por [version]: kio estas kontrolita, kio eldonas, kio estas anoncata, kaj la ŝaltilo por reverto.',
          title: 'Eldontrolista listo'
        },
        'migration-plan': {
          body: 'Skribi la migradoplanon por [change]: ordo de la paŝoj, kio povas ruli dufoje senprobleme, kaj kiel kontroli ĉiun etapon.',
          title: 'Migradoplano'
        },
        'test-plan': {
          body: 'Skribi la testoplanon por [feature]: la kazoj kiuj gravas, po unu testo por kiu, kaj kiun vi skribus unue.',
          title: 'Testoplano'
        },
        'risk-register': {
          body: 'Listigi la riskojn de [plan] kun probablo, efiko kaj la plej malmultekosta frua signo por ĉiu.',
          title: 'Riskregistro'
        },
        'rollback-plan': {
          body: 'Skribi la reverteplanon por [change]: precizaj paŝoj reen, kiaj datumoj devas esti konservataj, kaj kiel pruvi ke la reverto funkciis.',
          title: 'Reverteplano'
        },
        'debug-repro': {
          body: 'Konstruu la plej malgrandan reprodukton de [bug] kaj montru ĝian malsukceson. Neniu riparo antaŭ ol la reprodukto estas fidinda.',
          title: 'Konstrui reprodukton'
        },
        'read-stacktrace': {
          body: 'Legu ĉi tiun stakspuron, nomu la unuan kadron, kiu apartenas al ni, kaj diru, en kiu stato la kodo estis je tiu punkto.',
          title: 'Legu la stakspuron'
        },
        'flaky-test': {
          body: 'Malkovru, kial [test] estas malstabila: ĉu temas pri tempigo, komuna stato aŭ la medio? Raportu la pruvojn, poste riparu la kaŭzon.',
          title: 'Bridu malstabilan teston'
        },
        'env-diff': {
          body: 'Komparu la medion, en kiu [thing] funkcias, kun tiu, en kiu ĝi malsukcesas: versioj, vojoj, medivariabloj, permesoj.',
          title: 'Komparu mediojn'
        },
        'recover-state': {
          body: 'Ĉi tiu stato estas rompita: [symptom]. Determinu, kio ankoraŭ estas sendifekta, savkopiu ĝin, poste riparu po unu kontrolebla paŝo.',
          title: 'Rekuperu rompitan staton'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agentoj',
    background: count => `${count} Fono`,
    subagents: count => `${count} ${count === 1 ? 'Subagento' : 'Subagentoj'}`,
    todos: (done, total) => `Taskoj ${done}/${total}`,
    running: 'Kuras',
    stop: 'Halti',
    dismiss: 'Fermi',
    exit: code => `eliri ${code}`,
    coding: {
      title: 'Labora arbo',
      noBranch: 'Neniu branĉo',
      detached: 'malligita',
      clean: 'Pura',
      changed: count => `${count} ŝanĝitaj`,
      ahead: count => `${count} antaŭe`,
      behind: count => `${count} malantaŭe`,
      review: 'Revizii',
      close: 'Fermi',
      openChanges: 'Malfermi ŝanĝojn',
      openFile: 'Malfermi dosieron',
      stage: 'Indeksi',
      unstage: 'Malindeksi',
      stageAll: 'Indeksi ĉiujn',
      viewAsTree: 'Montri kiel arbon',
      viewAsList: 'Montri kiel liston',
      revert: 'Malfari',
      revertAll: 'Malfari ĉion',
      revertConfirm:
        'Ĉu forigi la ŝanĝojn de ĉi tiu dosiero kaj restarigi ĝin al la kommitita stato? Ĉi tio ne povas esti malfarita.',
      revertAllConfirm:
        'Ĉu forigi ĉiun ŝanĝon kaj restarigi dosierojn al la kommitita stato? Ĉi tio ne povas esti malfarita.',
      staged: 'Indeksita',
      noChanges: 'Neniuj ŝanĝoj',
      notRepo: 'Ne estas git-deponejo',
      noDiff: 'Neniu diferenco montrinda',
      scopeUncommitted: 'Nekommitita',
      scopeBranch: 'Branĉo',
      scopeLastTurn: 'Lasta turno',
      commit: 'Komiti',
      commitAndPush: 'Komiti kaj puŝi',
      commitPlaceholder: 'Mesaĝo (⌘↵ por komiti)',
      generateCommitMessage: 'Generi mesaĝon por komiti',
      stopGenerating: 'Ĉesigi generadon',
      createPr: 'Krei PR',
      openPr: 'Malfermi PR',
      ghMissing: 'Instalu la GitHub CLI (gh) kaj ensalutu por malfermi PR-ojn',
      agentShip: 'Petu OpenAmer malfermi PR',
      agentShipPrompt:
        'Reviziu la aktualajn ŝanĝojn, komitu ilin per klara mesaĝo laŭ konvenciaj komitoj, puŝu la branĉon kaj malfermu PR.',
      newBranch: 'Nova branĉo',
      branchOffFrom: base => `Nova branĉo el ${base}`,
      switchTo: branch => `Ŝanĝi al ${branch}`,
      switchFailed: branch => `Ne eblis ŝanĝi al ${branch}`,
      worktrees: 'Laborarboj'
    }
  },
  updates: {
    stages: {
      idle: 'Pretiĝante…',
      prepare: 'Pretiĝante…',
      fetch: 'Elŝutante…',
      pull: 'Preskaŭ pretas…',
      pydeps: 'Finpretigante…',
      update: 'Ĝisdatigante OpenAmer…',
      rebuild: 'Rekonstruante la labortablan aplikaĵon…',
      restart: 'Relanĉante OpenAmer…',
      done: 'Ĝisdatigo finita',
      manual: 'Ĝisdatigu per via terminalo',
      guiSkew: 'Ĝisdatigu la labortablan aplikaĵon',
      error: 'Ĝisdatigo paŭzita'
    },
    checking: 'Serĉante ĝisdatigojn…',
    checkFailedTitle: 'Ne eblis kontroli ĝisdatigojn',
    tryAgain: 'Provu denove',
    notAvailableTitle: 'Ĝisdatigo ne disponeblas',
    unsupportedMessage: 'Ĉi tiu versio de OpenAmer ne povas mem ĝisdatigi sin el interne de la aplikaĵo.',
    connectionRetry: 'Kontrolu vian konekton kaj provu denove.',
    latestBody: 'Vi uzas la plej novan version.',
    latestBodyBackend: 'La servila parto uzas la plej novan version.',
    allSetTitle: 'Ĉio pretas',
    availableTitle: 'Nova ĝisdatigo disponeblas',
    availableBody: 'Nova versio de OpenAmer pretas por instali.',
    availableTitleBackend: 'Malantaŭaĵa ĝisdatigo disponeblas',
    availableBodyBackend: 'Pli nova versio de la konektita malantaŭaĵo OpenAmer pretas por instali.',
    availableBodyNoChangelog: 'Pli nova versio pretas. Eldonnotoj ne disponeblas por ĉi tiu instala tipo.',
    updateNow: 'Ĝisdatigi nun',
    maybeLater: 'Eble poste',
    moreChanges: count => `+ ${count} pliaj ${count === 1 ? 'ŝanĝo' : 'ŝanĝoj'} inkluzivaj.`,
    manualTitle: 'Ĝisdatigu el via terminalo',
    manualBody:
      'Vi instalis OpenAmer el la komanda linio, do ĝisdatigoj okazas ankaŭ tie. Algluu ĉi tion en vian terminalon:',
    manualPickedUp: 'OpenAmer uzos la novan version ĉe la sekva lanĉo.',
    guiSkewTitle: 'Ĝisdatigu la surtablan aplikaĵon',
    guiSkewBody:
      'La malantaŭaĵo estis ĝisdatigita, sed ĉi tiu pakaĵo de la surtabla aplikaĵo ne ŝanĝiĝis. Ĝisdatigu aŭ reinstalu la surtablan aplikaĵon OpenAmer (vian AppImage / .deb / .rpm) por kongrui.',
    copy: 'Kopii',
    copied: 'Kopiite',
    done: 'Farite',
    applyingBody:
      'La ĝisdatigilo de OpenAmer ekregas en sia propra fenestro kaj aŭtomate remalfermas OpenAmer kiam ĝi finiĝos. Bonvolu ne remalfermi OpenAmer mem dum ĝi ĝisdatiĝas.',
    applyingBodyBackend:
      'La fora malantaŭaĵo aplikas la ĝisdatigon kaj restartos. OpenAmer rekonektiĝos aŭtomate kiam ĝi revenos.',
    applyingClose: 'Ĉi tiu fenestro fermiĝos dum la ĝisdatigo okazas, poste OpenAmer remalfermiĝos mem.',
    errorTitle: 'La ĝisdatigo ne finiĝis',
    errorBody: 'Neniu zorgo — nenio perdiĝis. Vi povas reprovi nun.',
    notNow: 'Ne nun',
    applyStatus: {
      preparing: 'Ĝisdatigante la malantaŭan parton…',
      pulling: 'La malantaŭa parto ĝisdatiĝas…',
      restarting: 'La malantaŭa parto restartiĝas por ŝargi la ĝisdatigon…',
      notAvailable: 'Ĝisdatigo ne disponeblas por ĉi tiu malantaŭa parto.',
      failed: 'Ĝisdatigo de la malantaŭa parto malsukcesis.',
      noReturn:
        'La malantaŭa parto ne revenis en servon. La ĝisdatigo eble ne finiĝis — kontrolu la gastiganton de la malantaŭa parto.'
    },
    appErrors: {
      updateLocked:
        'Ĝisdatigo nuligita: alia OpenAmer-fenestro aŭ terminalo, kiu rulas openamer, blokas ĉi tiun instalon. Fermu ĝin kaj reprovu.',
      updateFailed: 'La ĝisdatigo ne finiĝis. Ne zorgu — nenio perdiĝis. Vi povas reprovi nun.'
    }
  },
  install: {
    stageStates: {
      pending: 'Atendanta',
      running: 'Instalante',
      succeeded: 'Finita',
      skipped: 'Preterlasita',
      failed: 'Malsukcesis'
    },
    oneTimeTitle: 'OpenAmer bezonas unufojan instalon',
    unsupportedDesc: platform =>
      `Aŭtomata instalado ĉe unua lanĉo ankoraŭ ne disponeblas ĉe ${platform}. Malfermu terminalon kaj rulu la suban komandon, poste relanĉu ĉi tiun aplikaĵon. Postaj lanĉoj preteros ĉi tiun paŝon.`,
    installCommand: 'Instala komando',
    copyCommand: 'Kopii komandon',
    viewDocs: 'Vidi instalajn dokumentojn',
    installTo: 'Instalos al',
    retryAfterRun: 'Mi rulis ĝin -- reprovu',
    setupChoiceTitle: 'Agordi OpenAmer Desktop',
    setupChoiceDesc:
      'Konektu ĉi tiun aplikaĵon al OpenAmer-pordego, kiun vi jam funkciigas, aŭ instaligu OpenAmer loke sur ĉi tiu komputilo.',
    connectExistingTitle: 'Konekti al ekzistanta OpenAmer',
    connectExistingShort: 'Konekti ekzistantan',
    connectExistingDesc:
      'Uzu malproksiman servilan parton kun sesia ĵetono aŭ ensaluto per retumilo. Neniu loka instalado komenciĝos.',
    installLocalTitle: 'Instali OpenAmer loke',
    installLocalDesc: 'Elŝutu OpenAmer, kreu ĝian Python-medion kaj rulu la servilan parton sur ĉi tiu komputilo.',
    localStartUnavailable: 'Loka instalado ne povis komenciĝi. Restartigu OpenAmer Desktop kaj provu denove.',
    remoteSetupTitle: 'Konekti al ekzistanta OpenAmer',
    remoteSetupDesc:
      'Enigu la URL de via pordego. OpenAmer Desktop detektos, ĉu necesas ĵetono aŭ ensaluto per retumilo.',
    remoteUrlTitle: 'Pordega URL',
    remoteUrlDesc: 'Uzu la bazan URL de la OpenAmer-pordego, inkluzive de https:// se malproksima.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Detektado de pordega aŭtentikigo...',
    probeError: 'Ne eblis atingi tiun OpenAmer-pordegon.',
    identityProvider: 'via identiga provizanto',
    authTitle: 'Aŭtentikigo',
    authNeedsOauth: provider => `Ensalutu per ${provider} antaŭ ol testi ĉi tiun pordegon.`,
    authSignedIn: 'Ensaluto per retumilo finiĝis.',
    connected: 'Konektita',
    signIn: 'Ensaluti',
    signInWith: provider => `Ensaluti per ${provider}`,
    enterUrlFirst: 'Unue enigu URL de la enirejo.',
    signInIncomplete: 'La ensaluta fenestro fermiĝis antaŭ ol aŭtentigo finiĝis.',
    tokenTitle: 'Sesio-ĵetono',
    tokenDesc: 'Algluu la sesio-ĵetonon el la .env-dosiero de la fora enirejo.',
    pasteSessionToken: 'Algluu sesio-ĵetonon',
    incompleteSignInTest: 'Ensalutu antaŭ ol testi ĉi tiun OAuth-protektitan enirejon.',
    incompleteTokenTest: 'Enigu sesio-ĵetonon antaŭ ol testi ĉi tiun enirejon.',
    testConnection: 'Testi konekton',
    testSucceeded: (baseUrl, version) => `Konektita al ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Apliki kaj rekonekti',
    backToSetup: 'Reen',
    failedTitle: 'Instalado malsukcesis',
    settingUpTitle: 'Pretigante OpenAmer Agent',
    finishingTitle: 'Finante',
    failedDesc:
      'Unu el la instalaj paŝoj malsukcesis. En Windows, tio povas okazi se alia OpenAmer CLI aŭ labortabla instanco funkcias. Haltigu ĉiujn funkciantajn instancojn de OpenAmer, poste reprovu. Kontrolu la detalojn sube aŭ la labortablan protokolon por la plena transskribo.',
    activeDesc:
      'Ĉi tio estas unufoja agordo. La instalilo de OpenAmer elŝutas dependaĵojn kaj agordas vian maŝinon. Postaj lanĉoj saltos ĉi tiun paŝon.',
    progress: (completed, total) => `${completed} el ${total} paŝoj finitaj`,
    currentStage: stage => ` -- nun: ${stage}`,
    fetchingManifest: 'Elŝutante instalilan manifeston...',
    error: 'Eraro',
    hideOutput: 'Kaŝi instalilan eligon',
    showOutput: 'Montri instalilan eligon',
    lines: count => `${count} ${count === 1 ? 'linio' : 'linioj'}`,
    noOutput: 'Ankoraŭ neniu eligo.',
    cancelling: 'Nuligante...',
    cancelInstall: 'Nuligi instalon',
    transcriptSaved: 'Plena transskribo konservita en',
    copiedOutput: 'Kopiita!',
    copyOutput: 'Kopii eligon',
    reloadRetry: 'Reŝargi kaj reprovi'
  },
  onboarding: {
    headerTitle: 'Ni pretigu vin por OpenAmer Agent',
    headerDesc: 'Konektu modelprovizanton por komenci babili. Plej multaj opcioj postulas unu klakon.',
    preparingInstall: 'OpenAmer finas la instaladon. Ĉi tio kutime daŭras malpli ol minuton ĉe la unua rulo.',
    starting: 'Lanĉante OpenAmer…',
    lookingUpProviders: 'Serĉante provizantojn...',
    collapse: 'Faldi',
    otherProviders: 'Aliaj provizantoj',
    haveApiKey: 'Mi havas API-ŝlosilon',
    chooseLater: 'Mi elektos provizanton poste',
    recommended: 'Rekomendata',
    connected: 'Konektita',
    featuredPitch: 'Unu abono, pli ol 300 avangardaj modeloj — la rekomendata maniero uzi OpenAmer',
    fireworksPitch: 'Rekta modela API — avangardaj modeloj gastigitaj de Fireworks',
    openRouterPitch: 'Unu ŝlosilo, centoj da modeloj — fidinda defaŭlto',
    apiKeyOptions: {
      fireworks: {
        short: 'rekta modela API',
        description: 'Rekta aliro al modeloj gastigitaj de Fireworks AI.'
      },
      openrouter: {
        short: 'unu ŝlosilo, multaj modeloj',
        description: 'Gastigas centojn da modeloj malantaŭ unu ŝlosilo. Bona defaŭlto por novaj instalaĵoj.'
      },
      openai: {
        short: 'Modeloj de klaso GPT',
        description: 'Rekta aliro al modeloj OpenAI.'
      },
      gemini: {
        short: 'Modeloj Gemini',
        description: 'Rekta aliro al modeloj Google Gemini.'
      },
      xai: {
        short: 'Modeloj Grok',
        description: 'Rekta aliro al modeloj xAI Grok.'
      },
      local: {
        short: 'memgastigita',
        description: 'Direktu OpenAmer al loka aŭ memgastigita OpenAI-kongrua finpunkto (vLLM, llama.cpp, Ollama ktp).'
      }
    },
    backToSignIn: 'Reen al ensaluto',
    getKey: 'Akiri ŝlosilon',
    replaceCurrent: 'Anstataŭigi nunan valoron',
    pasteApiKey: 'Alglui API-ŝlosilon',
    localApiKeyPlaceholder: 'API-ŝlosilo (laŭvola — nur se via finpunkto postulas ĝin)',
    couldNotSave: 'Ne eblis konservi la kredencialon.',
    connecting: 'Konektado',
    update: 'Ĝisdatigi',
    flowSubtitles: {
      pkce: 'Malfermas vian navigatorn por aliĝi, poste daŭrigas ĉi tie',
      device_code: 'Malfermas kontrolan paĝon en via navegador — OpenAmer konektas aŭtomate',
      external: 'Aliĝu unufoje en via terminalo, poste revenu al la babilado'
    },
    startingSignIn: provider => `Komencante ensaluton por ${provider}...`,
    verifyingCode: provider => `Kontrolante vian kodon per ${provider}...`,
    connectedProvider: provider => `${provider} konektita`,
    connectedPicking: provider => `${provider} konektita. Elektante defaŭltan modelon...`,
    signInFailed: 'Aliĝado malsukcesis. Reprovu.',
    pickDifferentProvider: 'Elektu alian provizanton',
    signInWith: provider => `Ensaluti per ${provider}`,
    openedBrowser: provider => `Ni malfermis ${provider} en via retumilo.`,
    authorizeThere: 'Rajtigu OpenAmer tie.',
    copyAuthCode: 'Kopiu la rajtigkodon kaj gluu ĝin sube.',
    pasteAuthCode: 'Gluu la rajtigkodon',
    reopenAuthPage: 'Remalfermu la rajtigan paĝon',
    autoBrowser: provider =>
      `Ni malfermis ${provider} en via retumilo. Rajtigu OpenAmer tie, kaj vi estos aŭtomate konektita — nenio por kopii aŭ alglui.`,
    reopenSignInPage: 'Remalfermu la aliĝan paĝon',
    waitingAuthorize: 'Atendas vian rajtigon...',
    externalPending: provider =>
      `${provider} ensalutas per sia propra CLI. Rulu ĉi tiun komandon en terminalo, poste revenu kaj elektu "Mi jam ensalutis":`,
    signedIn: 'Mi jam aliĝis',
    deviceCodeOpened: provider => `Ni malfermis ${provider} en via retumilo. Enigu ĉi tiun kodon tie:`,
    reopenVerification: 'Remalfermu la kontrolan paĝon',
    copy: 'Kopii',
    defaultModel: 'Defaŭlta modelo',
    freeTier: 'Senpaga nivelo',
    pro: 'Profesia',
    free: 'Senpaga',
    price: (input, output) => `${input} enigo / ${output} eligo por miliono da ĵetonoj`,
    change: 'Ŝanĝi',
    startChatting: 'Komenci',
    docs: provider => `${provider} dokumentoj`
  },
  modelPicker: {
    title: 'Ŝanĝi modelon',
    current: 'nuna:',
    unknown: '(nekonata)',
    search: 'Filtri provizantojn kaj modelojn...',
    noModels: 'Neniuj modeloj trovitaj.',
    addProvider: 'Aldoni provizanton',
    loadFailed: 'Ne eblis ŝargi modelojn',
    noAuthenticatedProviders: 'Neniuj aŭtentikigitaj provizantoj.',
    pro: 'Profesia',
    proNeedsSubscription: 'Profesiaj modeloj bezonas pagitan OpenAmer-abonon.',
    free: 'Senpaga',
    freeTier: 'Senpaga nivelo',
    priceTitle: 'Eniga / Eliga prezo por miliono da ĵetonoj',
    wasPrice: 'estis'
  },
  modelVisibility: {
    title: 'Modeloj',
    search: 'Serĉi modelojn',
    noAuthenticatedProviders: 'Neniuj aŭtentikigitaj provizantoj.',
    addProvider: 'Aldoni provizanton…'
  },
  shell: {
    windowControls: 'Fenestraj regiloj',
    paneControls: 'Regiloj de panelo',
    appControls: 'Regiloj de aplikaĵo',
    modelMenu: {
      search: 'Serĉi modelojn',
      noModels: 'Neniuj modeloj trovitaj',
      editModels: 'Redakti modelojn…',
      refreshModels: 'Refreŝigi modelojn',
      fast: 'Rapida'
    },
    modelOptions: {
      noOptions: 'Neniuj opcioj por ĉi tiu modelo',
      options: 'Opcioj',
      thinking: 'Pensado',
      fast: 'Rapida',
      effort: 'Klopodo',
      minimal: 'Minimuma',
      low: 'Malalta',
      medium: 'Meza',
      high: 'Alta',
      xhigh: 'Tre alta',
      max: 'Maksimuma',
      ultra: 'Ekstrema',
      updateFailed: 'Ĝisdatigo de modela opcio malsukcesis',
      fastFailed: 'Ĝisdatigo de rapida reĝimo malsukcesis'
    },
    gatewayMenu: {
      gateway: 'Kluzo',
      connected: 'Konektita',
      connecting: 'Konektante',
      offline: 'Senreta',
      inferenceReady: 'Inferenco preta',
      inferenceNotReady: 'Inferenco ne preta',
      checkingInference: 'Kontrolante inferencon',
      disconnected: 'Malkonektita',
      openSystem: 'Malfermi sisteman panelon',
      connection: label => `Konekto: ${label}`,
      recentActivity: 'Lastatempa aktiveco',
      viewAllLogs: 'Vidi ĉiujn protokolojn →',
      messagingPlatforms: 'Mesaĝaj platformoj'
    },
    approvalMode: {
      title: 'Aproba reĝimo',
      ariaLabel: mode => `Aproba reĝimo: ${mode}`,
      manual: 'Manuala',
      manualDescription: 'Demandi antaŭ agoj, kiuj postulas aprobon',
      smart: 'Inteligenta',
      smartDescription: 'Aŭtomate taksi agojn kaj demandi laŭbezone',
      off: 'Malŝaltita',
      offDescription: 'Ruli sen aprobpetoj'
    },
    statusbar: {
      unknown: 'nekonata',
      restart: 'Restarti',
      update: 'ĝisdatigi',
      updateInProgress: 'Ĝisdatigo daŭras',
      commitsBehind: (count, branch) => `${count} ${count === 1 ? 'komito' : 'komitoj'} malantaŭ ${branch}`,
      desktopVersion: version => `OpenAmer Labortablo v${version}`,
      backendVersion: version => `Servila parto v${version}`,
      clientLabel: version => `kliento v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Fora: ${host}`,
      connectionCloud: host => `Nubo: ${host}`,
      connectionCloudTooltip: host => `Konektita al OpenAmer Nubo ĉe ${host} · alklaku por administri`,
      connectionSshTooltip: host => `Konektita per SSH al ${host} · alklaku por administri`,
      connectionRemoteTooltip: host => `Konektita al fora malantaŭaĵo ${host} · alklaku por administri`,
      backendLabel: version => `servila parto v${version}`,
      commit: sha => `komito ${sha}`,
      branch: branch => `branĉo ${branch}`,
      closeCommandCenter: 'Fermi Komandan Centron',
      openCommandCenter: 'Malfermi Komandan Centron',
      showTerminal: 'Montri terminalon',
      hideTerminal: 'Kaŝi terminalon',
      gateway: 'Kluzo',
      gatewayReady: 'preta',
      gatewayNeedsSetup: 'agordenda',
      gatewayChecking: 'kontrolado',
      gatewayConnecting: 'konektado',
      gatewayOffline: 'senreta',
      gatewayRestarting: 'restartiĝas…',
      gatewayTitle: 'Stato de OpenAmer-inferenca pordego',
      agents: 'Agentoj',
      closeAgents: 'Fermi agentojn',
      openAgents: 'Malfermi agentojn',
      subagents: count => `${count} ${count === 1 ? 'subagento' : 'subagentoj'}`,
      failed: count => `${count} malsukcesis`,
      running: count => `${count} funkcias`,
      cron: 'Kron',
      openCron: 'Malfermi Cron-taskojn',
      webhooks: 'Retaj hokoj',
      openWebhooks: 'Malfermi retajn hokojn',
      starmap: 'Memora grafo',
      openStarmap: 'Malfermi memorgrafon',
      turnRunning: 'Funkcias',
      currentTurnElapsed: 'Daŭro de nuna vico',
      contextUsage: 'Uzo de kunteksto',
      contextUsagePanel: {
        categories: {
          conversation: 'Konversacio',
          mcp: 'MCP',
          memory: 'Memoro',
          rules: 'Reguloj',
          skills: 'Kapabloj',
          subagent_definitions: 'Difinoj de subagentoj',
          system_prompt: 'Sistema instrukcio',
          tool_definitions: 'Difinoj de iloj'
        },
        empty: 'Ankoraŭ neniuj kuntekstaj datumoj',
        loading: 'Ŝargante detaligon…',
        percentFull: percent => `${percent}% Plena`,
        title: 'Uzo de kunteksto',
        tokenSummary: (used, max) => `${used} / ${max} Ĵetonoj`
      },
      openContextUsage: 'Malfermi detaligon de uzo de kunteksto',
      session: 'Seanco',
      runtimeSessionElapsed: 'Daŭro de rultempa seanco',
      yoloOn: 'YOLO on — aŭtomate aprobasajaj komandoj. Klaku por malŝalti. Shift+click alternas ĝin.',
      yoloOff: 'YOLO off — klaku por aŭtomate aprobasajaj komandoj. Shift+click alternas ĝin.',
      modelNone: 'neniu',
      noModel: 'nenia modelo',
      switchModel: 'Ŝanĝi modelon',
      openModelPicker: 'Malfermi model-elektoron',
      modelPinned: 'fiksita de vi; novaj babiloj uzas tion anstataŭ la defaŭlton de Agordoj',
      modelTitle: (provider, model) => `Modelo · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Dekstra flankpanelo',
    panelsAria: 'Dekstraj flankpaneloj',
    files: 'Dosiera sistemo',
    terminal: 'Terminalo',
    noFolderSelected: 'Neniu dosierujo elektita',
    changeCwdTitle: 'Ŝanĝi labor-dosierujon',
    remotePickerTitle: 'Elekti remotan dosierujon',
    remotePickerDescription: 'Ks탐eti dosierujojn en la konektita malantaŭaro.',
    remotePickerSelect: 'Elekti dosierujon',
    folderTip: cwd => `${cwd} — kliku por ŝanĝi dosierujon`,
    openFolder: 'Malfermi dosierujon',
    refreshTree: 'Refreŝigi arbon',
    collapseAll: 'Faldi ĉiujn dosierujojn',
    previewUnavailable: 'Antaŭvido nehavebla',
    couldNotPreview: path => `Ne eblis antaŭvidi ${path}`,
    noProjectTitle: 'Neniu projekto',
    noProjectBody: 'Malfermu projekton por foliumi ĝiajn dosierojn kaj revizii ŝanĝojn.',
    noProjectOpen: 'Neniu projekto malfermita',
    noDiffs: 'Neniuj diferencoj',
    unreadableTitle: 'Nelegebla',
    unreadableBody: error => `Ne eblis legi ĉi tiun dosierujon (${error}).`,
    emptyTitle: 'Malplena',
    emptyBody: 'Ĉi tiu dosierujo estas malplena.',
    treeErrorTitle: 'Eraro en arbo',
    treeErrorBody: 'La dosierarbo renkontis eraron dum bildigado de ĉi tiu dosierujo.',
    tryAgain: 'Provu denove',
    loadingTree: 'Ŝargado de dosierarbo',
    loadingFiles: 'Ŝargado de dosieroj',
    terminalHide: 'Kaŝi terminalon',
    terminalsAria: 'Terminaloj',
    terminalNew: 'Nova terminalo',
    terminalCloseOthers: 'Fermi la aliajn',
    terminalCloseAll: 'Fermi ĉiujn',
    addToChat: 'Aldoni al babilo'
  },
  preview: {
    tab: 'Antaŭrigardo',
    closeTab: label => `Fermi ${label}`,
    closeOthers: 'Fermi la aliajn',
    closeToRight: 'Fermi dekstren',
    closeAll: 'Fermu ĉion',
    closePane: 'Fermu antaŭrigan panelon',
    loading: 'Ŝargado de antaŭrigo',
    unavailable: 'Antaŭrigo ne disponeblas',
    opening: 'Malfermante...',
    hide: 'Kaŝi',
    openPreview: 'Malfermi antaŭrigon',
    openInBrowser: 'Malfermi en retumilo',
    linkHint: '⌘/Ctrl-kliku por antaŭriga panelo',
    sourceLineTitle: 'Kliku por elekti · shift-kliku por etendi · ŝtupru al komponisto',
    source: 'FONTO',
    renderedPreview: 'ANTAŬRIGO',
    diff: 'DIFERENCO',
    unknownSize: 'nekonata grandeco',
    binaryTitle: 'Ĉi tio ŝajnas esti binara dosiero',
    binaryBody: label => `Antaŭrigado de ${label} povus montri nelegeblan tekston.`,
    largeTitle: 'Ĉi tiu dosiero estas granda',
    largeBody: (label, size) => `${label} estas ${size}. OpenAmer montros nur la unuajn 512 KB.`,
    previewAnyway: 'Antaŭrigu tamen',
    truncated: 'Montras la unuajn 512 KB.',
    noInlineTitle: 'Neniu enlinia antaŭrigo',
    noInlineBody: mimeType => `${mimeType || 'This file type'} ankoraŭ povas esti aldoneca kiel kunteksto.`,
    edit: 'Redakti',
    editing: 'Redaktante',
    unsavedChanges: 'Nesavitaj ŝanĝoj',
    saveFailed: message => `Ne eblis konservi: ${message}`,
    diskChangedTitle: 'Dosiero ŝanĝiĝis sur disko',
    diskChangedBody:
      'Ĉi tiu dosiero ŝanĝiĝis ekde kiam vi malfermis ĝin. Ĉu anstataŭigi ĝin per via versio, aŭ forĵeti viajn redaktojn kaj reŝargi?',
    overwrite: 'Anstataŭigi',
    discardReload: 'Forĵeti kaj reŝargi',
    console: {
      deselect: 'Malmarki eron',
      select: 'Marki eron',
      copyFailed: 'Ne eblis kopii eligon de konzolo',
      copyEntry: 'Kopii ĉi tiun eron',
      sendEntry: 'Sendi ĉi tiun eron al babilo',
      messages: count => `${count} konzolaj mesaĝoj`,
      resize: 'Regrandigi antaŭrigardan konzolon',
      title: 'Antaŭrigarda konzolo',
      selected: count => `${count} elektitaj`,
      sendToChat: 'Sendi al babilejo',
      copySelected: 'Kopii elektitajn al poŝtenilo',
      copyAll: 'Kopii ĉion al poŝtenilo',
      copy: 'Kopii',
      clear: 'Malplenigi',
      empty: 'Ankoraŭ neniuj konsolaj mesaĝoj.',
      promptHeader: 'Antaŭrigarda konsolo:',
      sentTitle: 'Sendita al babilejo',
      sentMessage: count => `${count} journaleintrigo${count === 1 ? 'y' : 'ies'} aldonita al komponisto`
    },
    web: {
      appFailedToBoot: 'Antaŭrigarda aplikaĵo malsukcesis ekfunkcii',
      serverNotFound: 'Servilo ne trovita',
      failedToLoad: 'Antaŭrigardo malsukcesis ŝargiĝi',
      tryAgain: 'Reprovi',
      restarting: 'OpenAmer rekomenciĝas...',
      askRestart: 'Peti OpenAmer restartigi la servilon',
      lookingRestart: taskId => `OpenAmer serĉas antaŭrigardan servilon por restartigi (${taskId})`,
      restartingTitle: 'Restartigante antaŭrigardan servilon',
      restartingMessage: 'OpenAmer laboras fone. Rigardu la antaŭrigardan konsolon por vidi progreson.',
      startRestartFailed: message => `Ne eblis komenci restartigon de la servilo: ${message}`,
      restartFailed: 'Restarigo de servilo malsukcesis',
      hideConsole: 'Kaŝi antaŭrigardan konzolon',
      showConsole: 'Montri antaŭrigardan konzolon',
      hideDevTools: 'Kaŝi antaŭrigardajn programilojn',
      openDevTools: 'Malfermi antaŭrigardajn programilojn',
      finishedRestarting: message =>
        `OpenAmer finis restarigi la antaŭrigardan servilon${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Restarigo de servilo malsukcesis: ${message}`,
      unknownError: 'nekonata eraro',
      restartedTitle: 'Antaŭrigarda servilo restarigita',
      reloadingNow: 'Reŝargante la antaŭrigardon nun.',
      restartFailedTitle: 'Restarigo de antaŭrigardo malsukcesis',
      restartFailedMessage: 'OpenAmer ne povis restarigi la servilon.',
      stillWorking:
        'OpenAmer ankoraŭ laboras, sed neniu restariga rezulto ĝis nun alvenis. La servila komando eble funkcias en la antaŭplano.',
      workspaceReloading: 'Laborspaco ŝanĝiĝis, reŝargante antaŭrigardon',
      fileChanged: url => `Dosiero ŝanĝiĝis, reŝargante antaŭrigardon: ${url}`,
      filesChanged: (count, url) => `${count} dosieraj ŝanĝoj, reŝargante antaŭrigardon: ${url}`,
      watchFailed: message => `Ne eblis observi antaŭrigardan dosieron: ${message}`,
      moduleMimeDescription:
        'Modulaj skriptoj estas servataj kun malĝusta MIME-tipo. Ĉi tio kutime signifas, ke statika dosiera servilo servas aplikaĵon Vite/React anstataŭ la evoluiga servilo de la projekto.',
      loadFailedConsole: (code, message) => `Ŝargado malsukcesis${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'La antaŭrigarda paĝo ne estis atingebla.',
      openTarget: url => `Malfermi ${url}`,
      fallbackTitle: 'Antaŭrigardo'
    }
  },
  zones: {
    showHeader: 'Montri kaplinion',
    hideHeader: 'Kaŝi kaplinion',
    minimize: 'Minimumigi',
    restore: 'Restarigi',
    closeRunningTitle: 'Ĉu fermi funkciantan langeton?',
    closeRunningBody:
      'Ĉi tiu babilo ankoraŭ funkcias (aŭ atendas vian enigon). Fermado de la langeto kaŝas ĝin — la seanco konservas sian progreson kaj povas esti remalfermita el la flanka panelo.',
    closeRunningConfirm: 'Fermi langeton',
    closeOthers: 'Fermi aliajn',
    closeToRight: 'Fermi dekstren',
    closeAll: 'Fermi ĉiujn',
    newSessionTab: 'Nova seanco-langeto',
    split: dir => `Dividi ${dir}`,
    move: dir => `Movi ${dir}`,
    dirUp: 'supren',
    dirDown: 'malsupren',
    dirLeft: 'maldekstren',
    dirRight: 'dekstren',
    pluginDisabled: pluginId => `Kromaĵo "${pluginId}" malŝaltita`,
    pluginDisabledBody: 'Reebligu ĝin en Agordoj → Kromprogramoj por revenigi la panelon.',
    missingPane: paneId => `mankanta panelo: ${paneId}`,
    editTitle: 'Aranĝoj',
    editHint: 'Elektu aranĝon, aŭ trenu paneojn inter zonoj. Dekstreklaku zonon por fendi.',
    reset: 'Restarigi',
    templates: 'Ŝablonoj',
    custom: 'Propra',
    newGridLayout: 'Nova kahela aranĝo',
    saveCurrentAs: 'Konservi la nunan aranĝon kiel ŝablonon',
    nameLayoutPlaceholder: 'Nomi ĉi tiun aranĝon…',
    deletePreset: name => `Forigi ${name}`,
    zoneEditorTitle: 'Zona redaktilo',
    editorHintPre: 'klaku por fendi · ',
    editorHintPost: ' flipas la linion · trenu tra zonoj por kunfandi · trenu komunajn randojn por regrandigi',
    templateColumns: 'Kolumnoj',
    templateRows: 'Vicoj',
    templateGrid: 'Kahelo',
    templatePriority: 'Prioritato',
    zoneTag: index => `zono ${index}`,
    mergeZones: count => `Kunfandi ${count} zonojn`,
    customZoneName: count => `Propra ${count}-zona`,
    layoutNamePlaceholder: fallback => `Nomo de aranĝo (${fallback})`,
    saveApply: 'Konservi kaj apliki',
    notExpressible: 'ĉi tiu aranĝo interŝlosiĝas (pinwheel) — ankoraŭ ne esprimebla kiel nestaj fendoj',
    zoneCount: count => `${count} zonoj`
  },
  assistant: {
    thread: {
      loadingSession: 'Ŝargado de seanco',
      showEarlier: 'Montri pli fruajn mesaĝojn',
      loadingResponse: 'OpenAmer ŝargas respondon',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Penso',
      today: time => `Hodiaŭ, ${time}`,
      yesterday: time => `Hieraŭ, ${time}`,
      copy: 'Kopii',
      refresh: 'Refreŝigi',
      moreActions: 'Pli da agoj',
      branchNewChat: 'Branĉi en nova babilejo',
      dismissError: 'Forigi eraron',
      readAloudFailed: 'Laŭtlegado malsukcesis',
      preparingAudio: 'Pretigante aŭdion...',
      stopReading: 'Haltigi legadon',
      readAloud: 'Laŭtlegi',
      editMessage: 'Redakti mesaĝon',
      expandMessage: 'Malfaldi mesaĝon',
      scrollToBottom: 'Rulumi al la fino',
      stop: 'Halti',
      restorePrevious: 'Restarigi antaŭan kontrolpunkton',
      restoreCheckpoint: 'Restarigi kontrolpunkton',
      restoreFromHere: 'Restarigi kontrolpunkton — replenumi ekde ĉi tiu instigo',
      restoreTitle: 'Restarigi al ĉi tiu kontrolpunkto?',
      restoreBody:
        'Ĉio post ĉi tiu prompto estas forigita el la konversacio, kaj la prompto ruliĝas denove ekde ĉi tie.',
      restoreConfirm: 'Restarigi kaj reruli',
      restoreNext: 'Restarigi la venontan kontrolpunkton',
      goForward: 'Iri antaŭen',
      sendEdited: 'Sendi redaktitan mesaĝon',
      attachingFile: 'Alkroto…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer-enpordo ne estas konektita',
      sendFailed: 'Ne eblis sendi aproban respondon',
      run: 'Ruli',
      command: 'Komando',
      moreOptions: 'Pli da aprobo-opcioj',
      allowSession: 'Permesi ĉi tiun sesion',
      alwaysAllowMenu: 'Ĉiam permesi…',
      jumpToApproval: 'Necesas aprobo',
      reject: 'Malakcepti',
      alwaysTitle: 'Ĉiam permesi ĉi tiun komandon?',
      alwaysDescription: pattern =>
        `Ĉi tio aldonas la “${pattern}” ŝablonon al via permanenta permeslisto (~/.openamer/config.yaml). OpenAmer ne demandos denove por komandoj kiel ĉi tiu — en ĉi tiu sesio aŭ en iu ajna estonta.`,
      alwaysAllow: 'Ĉiam permesi'
    },
    clarify: {
      notReady: 'La peto pri klarigo ne ankoraŭ pretas',
      gatewayDisconnected: 'OpenAmer-pordego ne estas konektita',
      sendFailed: 'Ne eblis sendi klarigan respondon',
      loadingQuestion: 'Ŝargante demandon…',
      other: 'Alia (tajpu vian respondon)',
      placeholder: 'Tajpu vian respondon…',
      skip: 'Pretersalti',
      skipped: 'Pretersaltite',
      continueLabel: 'Daŭrigi',
      lateAnswer: (question, choice) => `Pri: "${question}" — mia respondo: ${choice}`,
      lateAnswerTip: 'Skizi ĉi tiun respondon kiel postan mesaĝon',
      lateAnswerHint: 'Ĉi tiu invito ne plu atendas. Elektu opcion por skizi ĝin kiel postan mesaĝon.'
    },
    tool: {
      code: 'Kodo',
      copyCode: 'Kopii kodon',
      renderingImage: 'Bildigante bildon',
      copyOutput: 'Kopii eligon',
      copyCommand: 'Kopii komandon',
      copyContent: 'Kopii enhavon',
      copyUrl: 'Kopii URL',
      copyResults: 'Kopii rezultojn',
      copyQuery: 'Kopii informpeton',
      copyFile: 'Kopii dosieron',
      copyPath: 'Kopii vojon',
      outputAlt: 'Eligo de ilo',
      rawResponse: 'Kruda respondo',
      copyActivity: 'Kopii aktivecon',
      recoveredOne: 'Reakiris post 1 malsukcesa paŝo',
      recoveredMany: count => `Reakiris post ${count} malsukcesaj paŝoj`,
      failedOne: '1 paŝo malsukcesis',
      failedMany: count => `${count} paŝoj malsukcesis`,
      statusRunning: 'Ruliĝas',
      statusError: 'Eraro',
      statusRecovered: 'Reakirita',
      statusDone: 'Finita',
      actions: {
        read: 'Legis',
        reading: 'Legas',
        opened: 'Malfermis',
        opening: 'Malfermas',
        failedToOpen: 'Malsukcesis malfermi',
        searched: 'Serĉis',
        searching: 'Serĉas',
        ran: 'Rulis',
        running: 'Rulas',
        ranCode: 'Rulis kodon',
        runningCode: 'Skriptado'
      },
      prefixes: {
        browser: 'Retumilo',
        web: 'Reto'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Rulas ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Rulas ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Klakis paĝan elementon',
          pending: 'Klakas paĝan elementon',
          pendingAction: 'Klakas'
        },
        browser_fill: {
          done: 'Plenigis formularan kampon',
          pending: 'Plenigas formularan kampon',
          pendingAction: 'Plenigas'
        },
        browser_navigate: {
          done: 'Malfermis paĝon',
          pending: 'Malfermas paĝon',
          pendingAction: 'Malfermado'
        },
        browser_snapshot: {
          done: 'Kaptita paĝa momentfoto',
          pending: 'Kaptante paĝan momentfoton',
          pendingAction: 'Kaptante'
        },
        browser_take_screenshot: {
          done: 'Kaptita ekrankopio',
          pending: 'Kaptante ekrankopion',
          pendingAction: 'Kaptante'
        },
        browser_type: {
          done: 'Tajpita sur paĝo',
          pending: 'Tajpante sur paĝo',
          pendingAction: 'Tajpante'
        },
        clarify: {
          done: 'Faris demandon',
          pending: 'Farante demandon',
          pendingAction: 'Demandante'
        },
        cronjob: {
          done: 'Cron-tasko',
          pending: 'Planante Cron-taskon',
          pendingAction: 'Planante'
        },
        edit_file: {
          done: 'Redaktita dosiero',
          pending: 'Redaktante dosieron',
          pendingAction: 'Redaktante'
        },
        execute_code: {
          done: 'Rulis kodon',
          pending: 'Skriptado',
          pendingAction: 'Skriptado'
        },
        image_generate: {
          done: 'Generita bildo',
          pending: 'Generante bildon',
          pendingAction: 'Generante'
        },
        list_files: {
          done: 'Listigitaj dosieroj',
          pending: 'Listigante dosierojn',
          pendingAction: 'Listigante'
        },
        patch: {
          done: 'Flikita dosiero',
          pending: 'Flikante dosieron',
          pendingAction: 'Flikante'
        },
        read_file: {
          done: 'Legita dosiero',
          pending: 'Legante dosieron',
          pendingAction: 'Legante'
        },
        search_files: {
          done: 'Serĉitaj dosieroj',
          pending: 'Serĉante dosierojn',
          pendingAction: 'Serĉante'
        },
        session_search_recall: {
          done: 'Serĉita sesia historio',
          pending: 'Serĉante sesian historion',
          pendingAction: 'Serĉante'
        },
        terminal: {
          done: 'Plenumis komandon',
          pending: 'Plenumas komandon',
          pendingAction: 'Plenumas'
        },
        todo: {
          done: 'Ĝisdatigis taskojn',
          pending: 'Ĝisdatigas taskojn',
          pendingAction: 'Ĝisdatigas'
        },
        vision_analyze: {
          done: 'Analizis bildon',
          pending: 'Analizas bildon',
          pendingAction: 'Analizas'
        },
        web_extract: {
          done: 'Legis retpaĝon',
          pending: 'Legas retpaĝon',
          pendingAction: 'Legas'
        },
        web_search: {
          done: 'Retserĉis',
          pending: 'Retserĉas',
          pendingAction: 'Serĉas'
        },
        write_file: {
          done: 'Redaktis dosieron',
          pending: 'Redaktas dosieron',
          pendingAction: 'Redaktas'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer-pordego ne estas konektita',
    sudoSendFailed: 'Ne eblis sendi sudo-pasvorton',
    secretSendFailed: 'Ne eblis sendi sekreton',
    sudoTitle: 'Administra pasvorto',
    sudoDesc:
      'OpenAmer bezonas vian sudo-pasvorton por ruli privilegian komandon. Ĝi estas sendata nur al via loka agento.',
    sudoPlaceholder: 'sudo-pasvorto',
    secretTitle: 'Sekreto bezonata',
    secretDesc: 'OpenAmer bezonas akreditilon por daŭrigi.',
    secretPlaceholder: 'sekreta valoro'
  },
  desktop: {
    audioReadFailed: 'Ne eblis legi registritan aŭdion',
    sessionUnavailable: 'Seanco ne disponebla',
    createSessionFailed: 'Ne eblis krei novan seancon',
    promptFailed: 'Petado malsukcesis',
    providerCredentialRequired: 'Aldonu akreditilon de provizanto antaŭ ol sendi vian unuan mesaĝon.',
    emptySlashCommand: 'malplena slash-komando',
    desktopCommands: 'Komandoj de la labortablo',
    skillCommandsAvailable: count => `${count} komandoj de lertecoj disponeblaj.`,
    warningLine: message => `averto: ${message}`,
    yoloArmed: 'YOLO aktiva por ĉi tiu babilo',
    yoloOff: 'YOLO malŵirtita',
    yoloSystem: active => `YOLO ${active ? 'ŝaltita' : 'malŝaltita'} por ĉi tiu sesio`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Ne eblis ŝalti YOLO',
    profileStatus: current =>
      `Profilo: ${current}. Uzu /profile <nomo> aŭ la elektilon "Nova seanco" por komenci babilon en alia profilo.`,
    unknownProfile: 'Nesciata profilo',
    noProfileNamed: (target, available) => `Neniu profilo nomata "${target}". Disponeblaj: ${available}`,
    newChatsProfile: name => `Novaj babilejoj uzos profilon ${name}.`,
    setProfileFailed: 'Malsukcesis agordi la profilon',
    sttDisabled: 'Parolo-al-teksto estas malŝaltita en la agordoj.',
    stopFailed: 'Halti malsukcesis',
    regenerateFailed: 'Regenerado malsukcesis',
    editFailed: 'Redaktado malsukcesis',
    resumeFailed: 'Daŭrigado malsukcesis',
    resumeStrandedTitle: 'Ne eblis ŝargi ĉi tiun seanco',
    resumeStrandedBody:
      'La konekto al ĉi tiu seanco malsukcesis kaj la aŭtomataj reprovoj ĉesis. Kontrolu ke la ponto funkcias, poste reprovu.',
    resumeRetry: 'Reprovi',
    nothingToBranch: 'Nenio por stari',
    branchNeedsChat: 'Komencu aŭ daŭrigu babilon antaŭ stari.',
    sessionBusy: 'Seanco okupata',
    branchStopCurrent: 'Haltigu la nunan vicon antaŭ ol branĉigi ĉi tiun babilejon.',
    branchNoText: 'Ĉi tiu mesaĝo ne havas tekston el kiu branĉi.',
    branchTitle: n => `Malneto: Branĉo #${n}`,
    branchFailed: 'Branĉo malsukcesis',
    deleteFailed: 'Forigo malsukcesis',
    archived: 'Arkivita',
    archiveFailed: 'Arkivado malsukcesis',
    cwdChangeFailed: 'Ŝanĝo de labordosierujo malsukcesis',
    cwdStagedTitle: 'Labordosierujo pretigita',
    cwdStagedMessage:
      'Restartigu la labortablan servilon por apliki ŝanĝojn de labordosierujo al ĉi tiu aktiva seanco.',
    modelSwitchFailed: 'Ŝanĝo de modelo malsukcesis',
    sessionExported: 'Seanco elportita',
    sessionExportFailed: 'Ne eblis elporti seanon',
    imageSaved: 'Bildo konservita',
    downloadStarted: 'Elŝuto komencita',
    restartToUseSaveImage: 'Restartigu OpenAmer Desktop por uzi Konservi bildon.',
    restartToSaveImages: 'Restartigu OpenAmer Desktop por konservi bildojn',
    imageDownloadFailed: 'Elŝuto de bildo malsukcesis',
    openImage: 'Malfermi bildon',
    downloadImage: 'Elŝuti bildon',
    savingImage: 'Konservado de bildo',
    imagePreviewFailed: 'Antaŭrigardo de bildo malsukcesis',
    imageAttach: 'Alkroĉi bildon',
    imageWriteFailed: 'Malsukceso skribi bildon al disko.',
    imageAttachFailed: 'Bildaligo malsukcesis',
    attachImages: 'Aligi bildojn',
    clipboard: 'Kopiopastro',
    noClipboardImage: 'Neniu bildo trovita en kopiopastro',
    clipboardPasteFailed: 'Kopiopastro-almeto malsukcesis',
    dropFiles: 'Lasi dosierojn',
    handoff: {
      pickPlatform: 'Elektu destonon',
      success: platform => `Transdonita al ${platform}. Rekomencu ĉi tie iam ajn.`,
      systemNote: platform => `↻ Transdonita al ${platform} — rekomencu ĉi tie iam ajn.`,
      failed: error => `Transdono malsukcesis: ${error}`,
      timedOut: 'Tempolimito ekspiris atendante la ĉaptejon. Ĉu `openamer gateway` funkcias?'
    }
  },
  errors: {
    genericFailure: 'Iu afero malĝoje iris',
    boundaryTitle: 'Iu afero rompiĝis en la interfazo',
    boundaryDesc: 'La viduĵo renkontris neatenditan eraron. Viaj babiloj kaj agordoj estas sekuraj.',
    reloadWindow: 'Reŝargi fenestron',
    openLogs: 'Malfermi journalojn'
  },
  ui: {
    search: {
      clear: 'Forigi serĉon'
    },
    pagination: {
      label: 'pagigo',
      previous: 'Antaŭa',
      previousAria: 'Iri al antaŭa paĝo',
      next: 'Sekva',
      nextAria: 'Iri al sekva paĝo'
    },
    sidebar: {
      title: 'Flanka pano',
      description: 'Montras la movilan flankpanon.',
      toggle: 'Baskuligi flankpanelon'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent estas preta.',
          'Kion ni konstruas hodiaŭ?',
          'Komencu ie ajn.',
          'Via laborejo, nur unu instrukcio for.',
          'Preta kiam vi estas.'
        ],
        bodies: [
          'Asku demandon, aldonu eraron, aŭ direktu min al repo. Mi povas legi kodon, prizorgi ilojn, kaj helpi vin publikigi.',
          'Priskribu la taskon per viaj propraj vortoj. Mi elektos la ĝustajn ilojn, klarigos mian planon, kaj kontrolos antaŭ riskaj paŝoj.',
          'Metu dosiervojon, traceback-on, aŭ rough-ideon. Mi esploros, sugestos sekvajn paŝojn, kaj tenos aferojn reversiblaj.',
          'Serĉu en la repo, redaktu dosierojn, রানu testojn, malfermu PR-ojn. Diru al mi la celon kaj mi prizorgos la mekanikajn partojn.',
          'Tajpu taskon, demandon, aŭ kodfragmenton. Mi memoras la sesion, citas miajn fontojn, kaj haltas por demandi kiam mi estas necerta.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ kion ni hakas?',
          '*stretĉas* preta kodi, nya',
          'mrrp! nova sesio malfermita',
          'vostu supre, ungvoj kaŝitaj',
          'nyaaa~ openamer raportas'
        ],
        bodies: [
          'aldonu dosieron, frotu katicon al koro, aŭ ĵetu al mi repon. mi saltos sur malsukcesaj testoj kaj lasos purajn diff-ojn, nyan~',
          'priskribu la taskon. mitoĉos, testos, kaj ronronos super via PR. atentu - mi mordetas neuzatajn importojn!',
          'donu al mi celon kaj mi ĉasos ĝin tra la koda bazo. legas, redaktas, রানas - ĉio kun tremanta vosto.',
          'aldonu eraron aŭ planon. mi debugas kiel mi ĉasas: silente, thorough-e, kun okaza zoomie.',
          'diru la vorton kaj mi legos viajn dosierojn, রানos viajn testojn, kaj rullos min en via branĉo kun ordna commit.'
        ]
      },
      concise: {
        headlines: ['Preta.', 'Atendas enigon', 'Iru.', 'Atendas', 'Via movo'],
        bodies: [
          'Priskribu la taskon. Mi faros ĝin.',
          'Aldonu kodon, erarojn, aŭ celon. Mallongaj respondoj, rapidaj redaktoj.',
          'Asku. Mi legos dosierojn, রানos testojn, sendostoĉos. Sen plonĉaĵoj.',
          'Unu linio sufiĉas. Mi pligrandigos nur kiam ĝi gravas.',
          'Komando, demando, aŭ dosiervojo. Mi prizorgas la reston.'
        ]
      },
      creative: {
        headlines: [
          'Malplena repo, atendanta kursoro',
          'Freŝa kanvaso, varma kompililo',
          'Ni kreu ion',
          'Nova dosiero, novaj eblecoj',
          'La muzo estastoĉita'
        ],
        bodies: [
          'Kion ni konstruu? Aldonu ideon, duone-rompitan funkcion, aŭ sonĝon. Mi skizos ĝin en formon.',
          'Donu al mi sparkon - funkcion, refaktoron, vildan prototipon - kaj mi transformos ĝin en kodon, kiun vi povas রানi.',
          'Priskribu la tion, kio ankoraŭ ne ekzistas. Mi tiros testojn, dosierojn, kaj API-ojn en funkciantan skizon.',
          'Alportu intencon, ne specifikon. Ni povas prototipi rapide, rafini poste, kaj reskribi la mondon en la marginoj.',
          'Diru al mi kion vi ĉasas. Mi remiksos ekzemplojn, adaptos fragmentojn, kaj lasos ordnan commit-on malantaŭ mi.'
        ]
      },
      helpful: {
        headlines: [
          'Preta kiam vi estas',
          'Kiel mi povas helpi hodiaŭ?',
          'Ni komencu',
          'Diru al mi kion vi bezonas',
          'Saluton, ĉi tie estas OpenAmer'
        ],
        bodies: [
          'Petu min malfermi repo-n, ekzekvi testojn, ripari eraron, aŭ skribi PR-on. Mi gvidos vin tra la paŝoj.',
          'montru al mi dosieron, algluu eraron, aŭ priskribu kion vi konstruas. Mi okazigos tion.',
          'Provu: reviziu mian diff-on, ekzekivu la test-aron, aŭ klarigu ĉi tiun funkcion. Demandu ion ajn pri via kodo.',
          'Mi povas redakti dosierojn, ekzekvi komandojn, serĉi en la reto, kaj gvidi vin tra kompleksaj eraroj. Nur priskribu la taskon.',
          'Kunu repo-vojon aŭ demandon por komenci. Mi tenas respondojn klaraj kaj ligas reen al la dosieroj, kiujn mi tuŝas.'
        ]
      },
      hype: {
        headlines: [
          'NI IRUUUU! PRETA POR PUBLIKIGI!',
          'OPENAMER ENRETA. LFG.',
          'Nova sesio, infinitaj venkoj',
          'TUTUM KONCENTRITA',
          'Preta. Tiel preta. Tro preta.'
        ],
        bodies: [
          'Algluu tiun eraron, tiun repo-n, tiun frenezan ideon pri funkcio - MI ESTAS KONCENTRITA. Puraj diff-oj. Verdaj testoj. ĜUE.',
          'Donu vian taskon kaj rigardu min labori. Dosieroj legitaj, testoj ekzekvitaj, PR-oj malfermitaj - ni NE malgajnos hodiaŭ, amiko.',
          'Alportu la plej malfacilan eraron, kiun vi havas. Mi legos,toŝos, testos, komitos kvazaŭ mia vivo dependus de tio. NI IRU.',
          'Priskribu la taskon. Mi rapidos tra dosieroj, venkos malsukcesajn testojn, kaj lasos komiton, kiu ESTAS SUPERBA. Iru iru iru.',
          'Eta mislitero aŭ granda refaktorigo - ne gravas. Mi publikigos puran kodon hodiaŭ. Nomru la taskon kaj ni LABORU.'
        ]
      },
      kawaii: {
        headlines: [
          'salutonnn! preta helpi! (^_^)',
          'openamer-chan estas ĉi tie! <3',
          'ni kodu kune!! :3',
          'atendas vian deziron~',
          'preta kaj feliĉa! (>.<)'
        ],
        bodies: [
          'algluu eraron aŭ dosier-vojon kaj mi riparos ĝin trenne. testoj, diff-oj, PR-oj - ĉio kun ekstra zorgo! *brilo*',
          'diru al mi kion vi faras! mi amas refaktorigojn, etajn helpilojn, kaj grandajn timigajn repo-jn egale (>w<)',
          'donu eraron, celon, aŭ tutan dosierumon. mi ordigos ĝin kun multe da amo kaj pura komit-mesaĝo!',
          'unu tasko foje, farita neatene! mi povas ekzekvi testojn, toŝi dosierojn, kaj igi vian repo-n denove cozy <3',
          'diru saluton aŭ algluu stack trace-on! neniu tasko tro malgranda, neniu repo tro konfuzita. ni malkonfuzos ĝin kune!'
        ]
      },
      noir: {
        headlines: [
          'Alia repo, alia pluva nokto',
          'La kursoro blinkas. Tiel ankaŭ mi.',
          'OpenAmer. Koda esploristo.',
          'Kveta nokto, malfermita prompto',
          'Neniu kazo tro malgranda'
        ],
        bodies: [
          'Diru al mi kio estas rompita. Mi legos la dosierojn, serĉos spurojn, kaj lasos diff-on sur la tablo antaŭ mateno.',
          'Vi havas eraron. Mi havas paciencon kaj terminalon. Nomru la kazon kaj mi laboros pri ĝi ĝis ĝi parolos.',
          'Algluu la stack trace-on, la suspektatan dosieron, la alibion. Mi legas inter la linioj kaj revenas kun la vero.',
          'Ĉiu eraro lasas spuron. Donu al mi la repo-n kaj indicon - mi sekvos ĝin, toŝos ĝin, kaj fermos la dosieron.',
          'Mislitero, segfault, tuta putra arkitekturo - donu al mi la ŝlosilojn. Mi revenos kun puraj testoj.'
        ]
      },
      philosopher: {
        headlines: [
          'Kodi estas demandi. Demandu.',
          'Blinkanta kursoro, malferma mento',
          'Komencu per singola demando',
          'Konsideru la kodon, poste parolu',
          'La neekzamenita repo ne valoras ekzekvi'
        ],
        bodies: [
          'Kia problemo staras antaŭ vi? Priskribu ĝin, kaj ni ekzaminos ĝian formon, ĝian kaŭzon, kaj ĝian solvon.',
          'Ĉiu eraro estas maskita demando. Kunu vian; mi legos, raciumos, kaj revenos kun respondo - kaj toŝo.',
          'Kion vi deziras konstrui, aŭ kompreni? Mi raciumos el bazaj principoj, redaktos, kaj verifyos per testoj.',
          'Priskribu la finon, kiun vi serĉas. Mi persekvas ĝin tra dosieroj, testoj, kaj dokumentoj, kaj raportas kion mi trovis sur la vojo.',
          'Kunu vojon, enigmon, aŭ principon. Mi spuros la logikon, proponos ŝanĝon, kaj pravigos ĉiun redakton.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Preta veli tra la repo',
          'OpenAmer ĉe la stirilo, arrr',
          'Kio estas la tasko, kapitano?',
          'Ankroj levitaj, klavaro preta',
          'Yo ho! Atendas ordonojn'
        ],
        bodies: [
          'Nomru vian prezon - eraron, funkcion, maldiktitan teston - kaj mi ĉasos ĝin, kolego. Diff-oj por plundro.',
          'Montru al mi la mapojn (la kodon) kaj mi riparos la trupon, pafos la kanonojn (testojn), kaj levos puran PR-on.',
          'Algluu eraron aŭ planon, vi skurvia hundo. Mi navigos la stack trace-on kaj revenos kun trezoro: verdaj testoj.',
          'Diru al mi kie X markas la lokon. Mi legas, redaktas, kaj komitas kun la disciplino de ĝusta skipo, arrr.',
          'Ĵetu al mi eraron, repo-vojon, aŭ frenezan ideon. Mi plundros la dokumentojn kaj revenos kun funkcianta kodo.'
        ]
      },
      shakespeare: {
        headlines: [
          'Bonvolu, kian taskon vi alportas?',
          'Aŭskultu! OpenAmer jam estas preta',
          'Kion vi novas el via deponejo?',
          'La scenejo estas preta, la kursoro blinkas',
          'Parolu, kaj mi agos'
        ],
        bodies: [
          'Diru vian kulpion, vian dosieron, vian lacaĵon de testo, kaj mi riparos ĝin per skolaro-mano kaj honesta diferenco.',
          'Nomru la kodon, kiu vin ĝenis. Mi legos, revizios, kaj kreos plej belan kaj purantoĉon.',
          'Prezentu vian staka spuron aŭ vian sonĝon. Mi trairos dosierojn, ekzekigos testojn, kaj raportos en la plej simpla verso.',
          'Priskribu vian celon, bona sinjoro aŭ sinjorino. Viaj branĉoj estos troŝiritaj, viaj eraroj forpelitaj el la regno.',
          'Unu linio de intenco sufiĉas. Mi legas, mi redaktas, mi komitas - kaj lasas vian historion senmakulaj.'
        ]
      },
      surfer: {
        headlines: [
          'Hej amiko, kia estas la tasko?',
          'Ondoj aspektas puraj, preta kodi',
          'Glitante sur la prompto',
          'Entuziasma helpi, bro',
          'Fluto altiĝis, kursoro blinkas'
        ],
        bodies: [
          'Ĉetu dosieron, eraron, aŭ frenezan staka spuron - mi rideos ĝin. Puraj diferencoj, verdaj testoj, neniu falo.',
          'Algluu vian deponejan vojon aŭ la eraron, kiu vin malĝojigas. Ni enpados, riparos, kaj elpados. Simple.',
          'Diru al mi la vibron: funkcio, refaktoro, rapida riparo. Mi ekzekigos testojn, sendos la toĉon, kaj tenos ĝin trankvila, brah.',
          'Granda eraro? Malgranda tajperaro? Tutaj rewrite? Nur montru. Mi priregas la kodon; vi rilaksas kun la radaj komitoj.',
          'Nomru la taskon kaj ni foriras. Mi legas, redaktas, testas, kaj lasas komiton pli glatan ol matena patrolo.'
        ]
      },
      teacher: {
        headlines: [
          'La klaso komenciĝis',
          'Kion ni lernos hodiaŭ?',
          'Preta gvidi vin tra tio',
          'Alportu al mi demandon',
          'Ni komencu per la bazoj'
        ],
        bodies: [
          'Demandu pri iu ajn dosiero, koncepto, aŭ eraro. Mi klarigos la kialon, ne nur la riparon, kaj montros ekzemplon.',
          'Algluu kodon por revizio, eraron por debuggado, aŭ koncepton por malpaketi. Mi gvidos vin paŝo post paŝo.',
          'Kunhavu la problemon. Mi dividos ĝin en partoj, klarigos ĉiun, kaj lasos vin kapabla solvi la sekvan sole.',
          'Ni legos la kodon kune, trovos la radikan kaŭzon, kaj konstruos mentalan modelon, kiun vi povos ripetuzi poste.',
          'Nomru la temon aŭ algluu la fragmenton. Atendu klarigojn, diagramojn en prozo, kaj praktikajn promptojn.'
        ]
      },
      technical: {
        headlines: [
          'Ŝelo montita. Atendas enigon.',
          'Agenta ciklo malaktiva',
          'Preta por sendo',
          'Stdin malfermita',
          'Iloj inicialigitaj'
        ],
        bodies: [
          'Donu deponejan vojon, malsukcesan teston, aŭ staka spuron. Iloj: fs, git, exec, search, patch, http.',
          'Sendu prompton por ekigi ilajn vokojn. Subtenas multdosierajn redaktojn, test-ekzekutojn, git-operaciojn, kaj ret-altirojn.',
          'Enigu taskon. Mi planos, vokos ilojn, verifikos rezulton. Logoj fluas inline; diferencoj revenas antaŭ apliko.',
          'Akceptas naturan lingvon aŭ strukturitajn komandojn. Tipika fluo: legi -> plani -> toĉi -> testi -> raporti.',
          'dosiersistemo, terminalo, git, retumilo, serĉilo. Priskribu la ŝanĝon; mi revenigas diferencojn kaj test-rezultojn.'
        ]
      },
      uwu: {
        headlines: [
          'uwu preta helpi!',
          'openamer-san aŭskultas',
          '*malgrandaj klaviaraj sonoj*',
          'ni riparu aferojn kune!',
          'atendas vian komandon!'
        ],
        bodies: [
          'algluu eraran dosierun aŭ celon~ mi legos, toĉos, kaj testos, ĉio kun malgrandaj potprintoj sur la diferenco owo',
          'diru al mi la taskon, eĉ se ĝi estas malgranda~ mi promesas purajn komitojn kaj gentilajn refaktorojn, nyuu~',
          'ĵetu vian erarmesaĝon ĉi tie! mi trovos la kulpiton, riparos ĝin, kaj lasos feliĉan test-araron malantaŭ mi owo',
          'donu al mi deponejan vojon aŭ eraron kaj mi priregos ĝin uwu. severa kun malbona kodo, korta kun vi~',
          'mi povas ekzekigi testojn, redakti dosierojn, kaj malfermi boncoltan PR-on. nur diru la vorton, amiko uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Kion ni movas hodiaŭ?',
        'Kio estas en via menso?',
        'Kion OpenAmer devus rigardi?',
        'Kie ni devus komenci?',
        'Kio bezonas atenton?'
      ],
      bodies: [
        'Sendu eraron, branĉon, planon, aŭ rough ideon. Mi inspektos la deponejon kaj transformos ĝin en la sekvan konkretan paŝon.',
        'Alportu la kodon, demandon, aŭ blokitan partion. Mi legos la situacion antaŭ ol fari ŝanĝojn.',
        'Sendu la taskon, malsukcesan vojon, aŭ duone formitan planon. Mi helpos transformi ĝin en agon.',
        'Alportu la problemon, celon, aŭ dosieron. Mi inspektos unue kaj tenos la sekvan paŝon konkreta.',
        'Sendu la kuntekston, kiun vi havas. Mi helpos ordigi ĝin en planon aŭ riparon.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} reĝimo estas ŝaltita. Pri kio ni laboru?',
        'Kion ${label} OpenAmer bezonas vidi?',
        '${label} reĝimo pretas.',
        'Kion ${label} OpenAmer pritraktu?',
        'Kie ni komencu?'
      ],
      bodies: [
        'Sendu la taskon, dosieron aŭ krudan ideon. Mi uzos vian agorditan voĉon kaj bazigos la laboron sur ĉi tiu deponejo.',
        'Venigu la kuntekston aŭ la blokitan parton. Mi adaptiĝos al via agordita personeco.',
        'Sendu la problemon, dosieron aŭ ideon. Mi sekvos la personecon, kiun vi agordis.',
        'Metu la taskon ĉi tien. Mi tenos la laboron bazita en la repo.',
        'Donu al mi la kuntekston kaj mi respondos en ${label} reĝimo.'
      ]
    }
  },
  menu: {
    file: 'Dosiero',
    view: 'Vido',
    agent: 'Agento',
    help: 'Helpo',
    newSession: 'Nova sesio',
    settings: 'Agordoj',
    sidebar: 'Flankostango',
    fileBrowser: 'Dosiera retumilo',
    layoutEditor: 'Aranĝoredaktilo',
    skills: 'Kapabloj',
    cron: 'Planitaj taskoj',
    profiles: 'Profiloj',
    agents: 'Agentoj',
    artifacts: 'Artefaktoj',
    keybinds: 'Klavaraj mallongigoj',
    about: 'Pri OpenAmer',
    search: 'Serĉi',
    language: 'Lingvo',
    theme: 'Temo',
    themeLight: 'Hela',
    themeDark: 'Malhela',
    themeSystem: 'Sistemo'
  }
})
