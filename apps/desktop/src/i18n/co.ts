import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// co — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const co = defineLocale({
  common: {
    apply: 'Applicà',
    back: 'Indietro',
    save: 'Salvà',
    saving: 'Salvà…',
    cancel: 'Annullà',
    change: 'Cambià',
    choose: 'Sceglie',
    clear: 'Svuotà',
    close: 'Chjudà',
    collapse: 'Riduce',
    confirm: 'Cunfirmà',
    connect: 'Cunnettà',
    connecting: 'Cunnessione…',
    continue: 'Cuntinuà',
    copied: 'Cupiata',
    copy: 'Cupià',
    copyFailed: 'A cupia hè fallita',
    delete: 'Supprimà',
    docs: 'Documenti',
    done: 'Fattu',
    error: 'Errore',
    expand: 'Allargà',
    failed: 'Fiascu',
    formatJson: 'Furmatà JSON',
    free: 'Gratuitu',
    loading: 'Caricamentu…',
    notSet: 'Micca definitu',
    refresh: 'Rinfrescà',
    remove: 'Caccià',
    replace: 'Rimpiazzà',
    retry: 'Ripruvà',
    run: 'Eseguì',
    send: 'Mandà',
    set: 'Definì',
    skip: 'Saltà',
    update: 'Aggiurnà',
    tryHint: term => `Pruvate “${term}”`,
    on: 'Attivu',
    off: 'Disattivu'
  },
  fileMenu: {
    revealFinder: 'Mustrà in Finder',
    revealExplorer: 'Mustrà in Espluratore di i fugliali',
    revealFileManager: 'Apre a cartula chì u cuntene',
    revealInSidebar: "Mustrà in l'arburu di i fugliali",
    copyPath: 'Cupià u camminu',
    copyRelativePath: 'Cupià u camminu rilativu',
    rename: 'Rinuminà…',
    delete: 'Supprimà',
    renameTitle: 'Rinuminà',
    renameLabel: 'Nome novu',
    deleteTitle: name => `Supprimà ${name}?`,
    deleteBody: 'Serà messu in a Pugnitopa — pudete u resturà da quì.',
    pathCopied: 'Camminu cupiatu'
  },
  boot: {
    ready: 'OpenAmer Desktop hè prontu',
    desktopBootFailedWithMessage: message => `L'avviu di u Desktop hè fiascatu: ${message}`,
    steps: {
      connectingGateway: 'Cunnessione à u gateway di u Desktop in diretta',
      loadingSettings: "Caricamentu di i parametri d'OpenAmer",
      loadingSessions: 'Caricamentu di e sessioni recente',
      startingDesktopConnection: 'Avviu di a cunnessione di u Desktop',
      startingOpenAmerDesktop: "Avviu d'OpenAmer Desktop…"
    },
    errors: {
      backgroundExited: "U prucessu di fondo d'OpenAmer hè sortu.",
      backgroundExitedDuringStartup: "U prucessu di fondo d'OpenAmer hè sortu durante l'avviu.",
      backendStopped: 'U servore hè firmatu',
      desktopBootFailed: "L'avviu di u Desktop hè fiascatu",
      gatewayConnectionLost: 'Cunnessione à u gateway persa',
      gatewaySignInRequired: 'Cunnessione à u gateway richiesta',
      ipcBridgeUnavailable: 'U ponte IPC di u Desktop ùn hè micca dispunibule.'
    },
    failure: {
      title: 'OpenAmer ùn hà pussutu avvià si',
      description:
        'U gateway di fondo ùn hè micca partutu. Pruvate unu di i passi di ricuperu quì sottu. Nunda quì ùn cancella e vostre conversazioni nè i vostri parametri.',
      remoteTitle: 'Cunnessione à u gateway remotu richiesta',
      remoteDescription:
        'A vostra sessione di u gateway remotu hè scaduta. Cunnettate vi torna per ricunnettà. Nunda quì ùn cancella e vostre conversazioni nè i vostri parametri.',
      retry: 'Ripruvà',
      repairInstall: "Riparà l'installazione",
      useLocalGateway: 'Aduprà u gateway lucale',
      gatewaySettings: 'Parametri di u gateway',
      back: 'Indietro',
      openLogs: 'Apre i ghjurnali',
      repairHint: "A riparazione torna à eseguì l'installatore è pò piglià qualchì minutu nant'à una macchina nova.",
      remoteSignInHint: signInLabel =>
        `Esce da a sessione di u navigatore remotu salvata, po apre ${signInLabel}. Aduprate u gateway lucale per passà à u servore inclusu.`,
      signOutAndSignIn: 'Esce è cunnettate vi',
      remoteFailureHint:
        "Verificate l'URL di u gateway è a cunnessione in i parametri di u gateway, o passate à u gateway lucale.",
      hideRecentLogs: 'Piattà i ghjurnali recente',
      showRecentLogs: 'Mustrà i ghjurnali recente',
      signedInTitle: 'Cunnettatu',
      signedInMessage: 'Ricunnessione à u gateway remotu…',
      signInIncompleteTitle: 'Cunnessione incompleta',
      signInIncompleteMessage: "A finestra di cunnessione s'hè chjusa prima chì l'autentificazione fussi compia.",
      signInFailed: 'A cunnessione hè fallita',
      signInToRemoteGateway: 'Cunnettate vi à u gateway remotu',
      signInWithProvider: provider => `Cunnettate vi cù ${provider}`,
      identityProvider: "u vostru furnidore d'identità"
    }
  },
  notifications: {
    region: 'Notificazioni',
    hide: 'Piattà',
    show: 'Mustrà',
    more: count => `${count} d'altru ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Svuotà tuttu',
    dismiss: 'Caccià a notificazione',
    details: 'Dettagli',
    copyDetail: 'Cupià u dettagliu',
    copyDetailFailed: 'Ùn hè micca pussutu cupià u dettagliu di a notificazione',
    backendOutOfDateTitle: 'Servore vechju',
    backendOutOfDateMessage:
      'U vostru servore OpenAmer hè più vechju chè sta versione di u Desktop è pò ùn funziunà bè. Aggiurnate lu per allinià li.',
    installMethodUnsupportedTitle: "Metudu d'installazione micca supportatu",
    updateOpenAmer: 'Aggiurnà OpenAmer',
    updateReadyTitle: 'Aggiurnamentu prontu',
    updateReadyMessage: count => `${count} mudificazione nova ${count === 1 ? '' : 's'} dispunibule.`,
    seeWhatsNew: 'Vede ciò chì hè novu',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT hà bisognu di ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs hà rifiutatu a chjave API (401).',
      gatewayAuthFailed: "L'autentificazione di u gateway hè fallita — verificate u vostru API_SERVER_KEY.",
      methodNotAllowed:
        'U servore di u Desktop hà rifiutatu sta dumanda (405 Method Not Allowed). Pruvate à riavvià OpenAmer Desktop.',
      microphonePermission: 'U permessu di u microfunu hè statu rifiutatu.',
      openaiRejectedApiKey: 'OpenAI hà rifiutatu a chjave API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI hà rifiutatu a chjave API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS hà bisognu di VOICE_TOOLS_OPENAI_KEY o OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Configurate a trascrizione di a parolla per aduprà u modu voce.',
      couldNotStartSession: 'Ùn hè micca pussutu avvià a sessione voce',
      microphoneAccessDenied: 'Accessu à u microfunu rifiutatu.',
      microphoneConstraintsUnsupported: 'Stu dispusitivu ùn supporta micca i vincoli di u microfunu.',
      microphoneFailed: 'U microfunu hè fiascatu',
      microphoneInUse: "U microfunu hè digià adupratu da un'altra app.",
      microphonePermissionDenied: 'U permessu di u microfunu hè statu rifiutatu.',
      microphoneStartFailed: 'Ùn hè micca pussutu principià a registrazione di u microfunu.',
      microphoneUnsupported: 'Stu runtime ùn supporta micca a registrazione di u microfunu.',
      noMicrophone: 'Ùn hè statu trovu nisciunu microfunu.',
      noSpeechDetected: 'Nisciuna parolla rilevata',
      playbackFailed: 'A lettura di a voce hè fallita',
      recordingFailed: 'A registrazione di a voce hè fallita',
      transcriptionFailed: 'A trascrizione di a voce hè fallita',
      transcriptionUnavailable: 'A trascrizione di a voce ùn hè ancu dispunibule.',
      tryRecordingAgain: 'Pruvate à registrà torna.',
      unavailable: 'Voce micca dispunibule'
    },
    native: {
      approvalTitle: 'Apprubazione necessaria',
      approveAction: 'Appruvà',
      rejectAction: 'Rifiutà',
      inputTitle: 'Risposta necessaria',
      inputBody: 'OpenAmer aspettà a vostra risposta.',
      turnDoneTitle: 'OpenAmer hà finitu',
      turnDoneBody: 'A risposta hè pronta.',
      turnErrorTitle: 'U turnu hè fiascatu',
      backgroundDoneTitle: 'U compitu di fondo hè finitu',
      backgroundFailedTitle: 'U compitu di fondo hè fiascatu',
      creditsTitle: 'Crediti'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Rendering software attivu — schermu remotu rilevatu (${reason}). L'accelerazione GPU hè disattivata per impedì u sfarinamentu.`
  },
  billingBlock: {
    titleOpenamer: 'Crediti OpenAmer esauriti',
    titleProvider: provider => `Crediti esauriti — ${provider}`,
    fallbackMessage: 'U vostru contu ùn hà più crediti. Aghjunghjite ne per cuntinuà.',
    openBilling: 'Apre a fatturazione',
    addCredits: 'Aghjunghje crediti',
    dismiss: 'Caccià'
  },
  titlebar: {
    hideSidebar: 'Piattà a barra laterale',
    showSidebar: 'Mustrà a barra laterale',
    search: 'Circà',
    searchTitle: "Circà in e sessioni, e viste è l'azzioni",
    swapSidebarSides: 'Scambià i lati di a barra',
    swapSidebarSidesTitle: 'Scambià i lati di e sessioni è di u navigatore di fugliali',
    hideRightSidebar: 'Piattà a barra laterale diritta',
    showRightSidebar: 'Mustrà a barra laterale diritta',
    muteHaptics: 'Silenzià e vibrazioni',
    unmuteHaptics: 'Riattivà e vibrazioni',
    openSettings: 'Apre i parametri',
    openStarmap: 'Apre u grafu di a memoria',
    openKeybinds: 'Scurzatoi di tastiera',
    layoutEditor: 'Editore di disposizione',
    layoutEditorTitle: 'Editore di disposizione — ⌘-clic resetta a disposizione',
    minimize: 'Minimizà',
    maximize: 'Massimizà',
    closeWindow: 'Chjude'
  },
  keybinds: {
    title: 'Scurzatoi di tastiera',
    subtitle: open => `Cliccate nant'à un scurzatoiu per u cambià · ${open} riapre stu pannellu.`,
    search: 'Circà scurzatoi…',
    rebind: 'Cambià',
    reset: 'Resettà à u predefinitu',
    resetAll: 'Resettà tuttu',
    pressKey: 'Preme un tastu…',
    set: 'definitu',
    conflictWith: label => `Attachjatu ancu à “${label}”`,
    categories: {
      composer: 'Redattore',
      profiles: 'Profili',
      session: 'Sessione',
      navigation: 'Navigazione',
      view: 'Vista'
    },
    actions: {
      'keybinds.openPanel': 'Apre i scurzatoi di tastiera',
      'nav.commandPalette': 'Apre a paletta di cumandi',
      'nav.commandCenter': 'Apre u centru di cumandi',
      'nav.settings': 'Apre i parametri',
      'nav.profiles': 'Apre i profili',
      'nav.skills': 'Apre e cumpetenze',
      'nav.messaging': 'Apre i messaghji',
      'nav.artifacts': "Apre l'artefatti",
      'nav.cron': 'Apre i travaglii prugrammati',
      'nav.agents': "Apre l'agenti",
      'session.new': 'Sessione nova',
      'session.newTab': 'Tavula di sessione nova',
      'session.newWindow': 'Finestra nova',
      'session.next': 'Sessione siguente',
      'session.prev': 'Sessione precedente',
      'session.slot.1': 'Passà à a sessione recente 1',
      'session.slot.2': 'Passà à a sessione recente 2',
      'session.slot.3': 'Passà à a sessione recente 3',
      'session.slot.4': 'Passà à a sessione recente 4',
      'session.slot.5': 'Passà à a sessione recente 5',
      'session.slot.6': 'Passà à a sessione recente 6',
      'session.slot.7': 'Passà à a sessione recente 7',
      'session.slot.8': 'Passà à a sessione recente 8',
      'session.slot.9': 'Passà à a sessione recente 9',
      'session.focusSearch': 'Circà in e sessioni',
      'session.togglePin': 'Appuntà / disarmà a sessione attuale',
      'workspace.newWorktree': 'Arbure di travagliu novu',
      'composer.focus': "Mette u focu nant'à u redattore",
      'composer.modelPicker': 'Apre a scelta di mudellu',
      'composer.voice': 'Principià / firmà a conversazione voce',
      'view.toggleSidebar': 'Piattà/mustrà a barra di e sessioni',
      'view.toggleRightSidebar': 'Piattà/mustrà u navigatore di fugliali',
      'view.toggleReview': 'Piattà/mustrà u pannellu di rivisione',
      'view.showFiles': 'Mustrà u navigatore di fugliali',
      'view.showTerminal': 'Piattà/mustrà u terminale',
      'view.newTerminal': 'Terminale novu',
      'view.nextTerminal': 'Terminale siguente',
      'view.prevTerminal': 'Terminale precedente',
      'view.closeTerminal': 'Chjudà u terminale',
      'view.terminalSelection': 'Mandà a selezzione di u terminale à u redattore',
      'view.closeTab': 'Chjudà a tavula',
      'view.reopenTab': 'Riapre a tavula chjusa',
      'view.flipPanes': 'Scambià i lati di a barra',
      'appearance.toggleMode': 'Cambià chjaru / scuru',
      'profile.default': 'Passà à u prufilu predefinitu',
      'profile.switch.1': 'Passà à u prufilu 1',
      'profile.switch.2': 'Passà à u prufilu 2',
      'profile.switch.3': 'Passà à u prufilu 3',
      'profile.switch.4': 'Passà à u prufilu 4',
      'profile.switch.5': 'Passà à u prufilu 5',
      'profile.switch.6': 'Passà à u prufilu 6',
      'profile.switch.7': 'Passà à u prufilu 7',
      'profile.switch.8': 'Passà à u prufilu 8',
      'profile.switch.9': 'Passà à u prufilu 9',
      'profile.switch.10': 'Passà à u prufilu 10',
      'profile.switch.11': 'Passà à u prufilu 11',
      'profile.switch.12': 'Passà à u prufilu 12',
      'profile.switch.13': 'Passà à u prufilu 13',
      'profile.switch.14': 'Passà à u prufilu 14',
      'profile.switch.15': 'Passà à u prufilu 15',
      'profile.switch.16': 'Passà à u prufilu 16',
      'profile.switch.17': 'Passà à u prufilu 17',
      'profile.switch.18': 'Passà à u prufilu 18',
      'profile.next': 'Prufilu siguente',
      'profile.prev': 'Prufilu precedente',
      'profile.toggleAll': 'Piattà/mustrà a vista di tutti i prufili',
      'profile.create': 'Creà un prufilu',
      'composer.send': 'Mandà u messaghju',
      'composer.newline': 'Inserì una linea nova',
      'composer.steer': 'Guidà u turnu in corsu',
      'composer.queue': 'Mette u messaghju in coda',
      'composer.sendQueued': 'Mandà u turnu siguente in coda',
      'composer.mention': 'Riferisce fugliali, cartule, URL',
      'composer.slash': 'Paletta di cumandi cù /',
      'composer.help': 'Aiutu rapidu',
      'composer.history': 'Fà girà u popover / a storia',
      'composer.cancel': "Chjudà u popover · annullà l'esecuzione"
    }
  },
  language: {
    label: 'Lingua',
    description: "Sceglite a lingua di l'interfaccia di u Desktop.",
    saving: 'Salvà a lingua…',
    saveError: "L'aghjurnamentu di a lingua hè fiascatu",
    switchTo: 'Cambià lingua',
    searchPlaceholder: 'Circà e lingue…',
    noResults: 'Nisciuna lingua trovata'
  },
  settings: {
    closeSettings: 'Chjudà i parametri',
    exportConfig: 'Esportà a cunfigurazione',
    importConfig: 'Impurtà a cunfigurazione',
    resetToDefaults: 'Resettà à i valori predefiniti',
    resetConfirm: "Resettà tutti i parametri à i valori predefiniti d'OpenAmer?",
    exportFailed: "L'esportazione hè fallita",
    resetFailed: 'U reset hè fiascatu',
    nav: {
      providers: 'Furnidori',
      providerAccounts: 'Conti',
      providerApiKeys: 'Chjavi API',
      providerCustomEndpoints: 'Punti persunalizati',
      gateway: 'Porta',
      apiKeys: 'Strumenti è chjavi',
      keybinds: 'Scurzatoi di tastiera',
      keysTools: 'Strumenti',
      keysSettings: 'Parametri',
      mcp: 'MCP',
      archivedChats: 'Conversazioni archiviate',
      about: 'À propositu',
      billing: 'Fatturazione',
      notifications: 'Notificazioni',
      plugins: 'Plugin',
      groups: {
        chat: 'Chat & risposte',
        connect: 'Accessu & chjavi',
        behavior: 'Cumpurtamentu',
        surface: 'Interfaccia',
        system: 'Sistema'
      },
      appearanceViews: {
        display: 'Affissamentu',
        language: 'Lingua',
        pet: 'Cumpagnu',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Modellu principale',
        fallback: 'Modelli di riserva',
        auxiliary: 'Modelli ausiliari',
        subagents: 'Subagenti',
        moa: 'Mistura di Agenti'
      }
    },
    plugins: {
      title: 'Plugin di u Desktop',
      blurb:
        "Estensioni di l'interfaccia caricate in sta app — incluse in a versione, o messe in a cartula desktop-plugins (cumprese quelle chì OpenAmer scrive). Disattivà ne scarica unu in diretta è sopravvive à i riavvii.",
      count: n => `${n} installati`,
      openFolder: 'Apre a cartula di i plugin',
      rescan: 'Riscanà',
      reveal: 'Mustrà in u gestore di fugliali',
      enable: 'Attivà',
      disable: 'Disattivà',
      failed: 'fiascatu',
      empty: 'Nisciunu plugin di u Desktop installatu per avà.',
      kinds: {
        bundled: 'inclusu',
        disk: "nant'à u discu",
        runtime: "à l'esecuzione"
      },
      manage: "Gestisci i plugin di l'agente"
    },
    notifications: {
      title: 'Notificazioni',
      intro:
        "Notificazioni native di u Desktop, sfarente da i toast in l'app. Sò lucali à u dispusitivu — ogni urdinatore guarda i so parametri.",
      enableAll: 'Attivà e notificazioni',
      enableAllDesc: 'Interruttore maestru. Disattivate lu per silenzià tutte e notificazioni quì sottu.',
      focusedHint: "L'avvisi di fine si accendenu solu quandu OpenAmer hè in u fondo.",
      kinds: {
        approval: {
          label: 'Apprubazione necessaria',
          description: 'Un cumandu aspettà chì u appruvate o u rifiutate.'
        },
        input: {
          label: 'Risposta necessaria',
          description: 'OpenAmer hà fattu una dumanda o hà bisognu di una parolla secreta.'
        },
        turnDone: {
          label: 'Risposta pronta',
          description: 'Un turnu hà finitu mentre OpenAmer era in u fondo.'
        },
        turnError: {
          label: 'U turnu hè fiascatu',
          description: 'Un turnu hà finitu cù un errore.'
        },
        backgroundDone: {
          label: 'U compitu di fondo hè finitu',
          description: 'Un cumandu di terminale in u fondo hè compiu.'
        },
        credits: {
          label: 'Avvisi di crediti',
          description: "L'accessu à i crediti hè in pausa o ristabilitu."
        }
      },
      test: 'Mandà una notificazione di prova',
      testTitle: 'OpenAmer',
      testBody: 'E notificazioni funzionanu.',
      testSent:
        "Prova mandata. S'ellu ùn apparse nunda, verificate i permessi di notificazione di u vostru sistema è Focus / Ùn disturbà.",
      testUnsupported: 'Stu sistema ùn supporta micca e notificazioni native.',
      completionSoundTitle: 'Sonu di fine',
      completionSoundDesc: "Sonà quandu un turnu d'agente finisce. Sceglite un predefinitu è ascultate lu quì.",
      completionSoundPreview: 'Ascultà'
    },
    sections: {
      model: 'Mudellu',
      chat: 'Conversazione',
      appearance: 'Aspettu',
      workspace: 'Spaziu di travagliu',
      safety: 'Sicurezza',
      memory: 'Memoria è cuntestu',
      voice: 'Voce',
      advanced: 'Avanzatu'
    },
    searchPlaceholder: {
      about: "À propositu d'OpenAmer Desktop",
      config: 'Circà in i parametri...',
      gateway: 'Cunnessione à u gateway...',
      keys: 'Circà e chjavi API...',
      mcp: 'Circà i servori MCP...',
      sessions: 'Circà in e sessioni archiviate...'
    },
    modeOptions: {
      light: {
        label: 'Chjaru',
        description: 'Superficie chjare di u Desktop'
      },
      dark: {
        label: 'Scuru',
        description: 'Spaziu di travagliu senza abbagliu'
      },
      system: {
        label: 'Sistema',
        description: "Siguità l'aspettu di u sistema"
      }
    },
    appearance: {
      title: 'Aspettu',
      intro:
        "Sò preferenze di visualizazione di u Desktop solu. U modu cuntrolla a luminosità; u tema cuntrolla a paletta d'accentu è u stilu di a conversazione.",
      colorMode: 'Modu di culore',
      colorModeDesc: "Sceglite un modu fissu o lasciate ch'OpenAmer siguiti u vostru sistema.",
      toolViewTitle: 'Visualizazione di e chjamate di strumenti',
      toolViewDesc: "Product piatta i dati grezzi di i strumenti; Technical mostra tuttu l'input è l'output.",
      uiScaleTitle: "Scala di l'interfaccia",
      uiScaleDesc: (percent: number) =>
        `Ingrandisce u testu è i cuntrolli in tutta l'app. Cmd/Ctrl cù +, - è 0 funziona ancu. Attuale: ${percent}%.`,
      translucencyTitle: 'Trasparenza di a finestra',
      translucencyDesc: 'Vede u vostru scrivanu à traversu tutta a finestra. macOS è Windows solu.',
      backdropTitle: 'Sfondo di a conversazione',
      backdropDesc: "L'imagine debule di statua daretu à a conversazione.",
      embedsTitle: 'Incorporazioni in linea',
      embedsDesc:
        "Anteprime ricche caricate da siti di terzi (YouTube, X, …). Ask mostra un locu vodu finch'è ùn permette ognunu; Always i carica automaticamente; Off guarda ligami simplici.",
      embedsAsk: 'Dumandà',
      embedsAlways: 'Sempre',
      embedsOff: 'Disattivu',
      embedsReset: (count: number) => `Resettà ${count} allowed ${count === 1 ? 'service' : 'services'}`,
      product: 'Produttu',
      productDesc: 'Attività di i strumenti amichevule cù riassunti cuncisi.',
      technical: 'Tecnicu',
      technicalDesc: "Include l'argumenti è i risultati grezzi di i strumenti è i dettagli di bassu livellu.",
      themeTitle: 'Tema',
      themeDesc: 'Palette di u Desktop solu. U modu sceltu hè applicatu sopra.',
      themeProfileNote: profile => `Salvatu per u prufilu ${profile} — ogni prufilu guarda u so tema.`,
      installTitle: 'Installà da VS Code',
      installDesc:
        "Incollate un id d'estensione di u Marketplace (per esempiu dracula-theme.theme-dracula) per cunvertisce u so tema di culore in una paletta di u Desktop.",
      installPlaceholder: 'editore.estensione',
      installButton: 'Installà',
      installing: 'Installazione…',
      installError: 'Ùn hè micca pussutu installà stu tema.',
      installed: name => `Installatu “${name}”.`,
      removeTheme: 'Caccià u tema',
      importedBadge: 'Impurtatu',
      pet: {
        title: 'Animale',
        intro:
          "Aduttate una mascotte animata petdex chì flotte nant'à l'app è reagisce à ciò chì OpenAmer face — corre mentre i strumenti esecutanu, festeggia nant'à u successu, si lagna nant'à l'errori.",
        restartHint:
          "L'animali ani bisognu di un riavviu prestu — l'app in corsa hè partuta prima chì sta funzione fussi aghjunta. Esce è riapre OpenAmer, po vultà quì.",
        on: 'Attivu',
        off: 'Disattivu',
        scaleTitle: 'Taglia',
        scaleDesc: "Cambià a taglia di a mascotte fluttuante. S'applica in ogni locu subitu.",
        roamTitle: 'Girà',
        roamDesc: "Lasciate chì l'animale vaghi in a finestra da per ellu quandu hè inattivu.",
        chooseTitle: 'Sceglie un animale',
        chooseDesc: "Sceglie ne unu l'installa (s'ellu hè necessariu) è u rende attivu.",
        searchPlaceholder: 'Circà animali…',
        unreachable:
          'Ùn hè micca pussutu ghjunghje à a galleria petdex. Verificate a vostra cunnessione è riapre sta pagina.',
        noMatch: query => `Nisciunu animale currisponde à "${query}".`,
        installedTag: 'installatu',
        generatedTag: 'Generatu',
        countCapped: (cap, total) => `Mostra ${cap} di ${total} — scrivite per ristringe.`,
        count: n => `${n} animale domesticu${n === 1 ? '' : 's'}.`,
        uninstall: name => `Disinstallà ${name}`,
        delete: name => `Supprimà ${name}`,
        deleteTitle: name => `Supprimà ${name}?`,
        deleteBody: "Questu supprime definitivamente l'animale — ùn pò micca esse reinstallatu.",
        deleteConfirm: 'Supprimà',
        rename: name => `Rinuminà ${name}`,
        renameTitle: "Rinuminà l'animale",
        renamePlaceholder: 'Numinate u vostru animale',
        renameSave: 'Salvà',
        exportPet: name => `Esportà ${name}`,
        adoptFailed: slug => `Ùn hè micca pussutu aduttà ${slug}`,
        uninstallFailed: slug => `Ùn hè micca pussutu disinstallà ${slug}`,
        renameFailed: slug => `Ùn hè micca pussutu rinuminà ${slug}`,
        exportFailed: slug => `Ùn hè micca pussutu esportà ${slug}`,
        noneAvailable: 'Nisciunu animale dispunibule per attivà avà.',
        turnOnFailed: "Ùn hè micca pussutu attivà l'animale.",
        turnOffFailed: "Ùn hè micca pussutu disattivà l'animale."
      },
      themeDescriptions: {
        cyberpunk: 'Verde neon nantu à neru — terminale matrix',
        ember: 'Cremisi caldu è bronzu — atmosfera di fucina',
        midnight: 'Blu-viola prufundu cù accenti freddi',
        mono: 'Scala di grisgiu pulita — minimale è cuncentrata',
        openamer: 'Neutri in vetru cù accenti blu OpenAmer',
        'openamer-2026': 'Grigi neutri, azioni quasi nere, compositore à pillule — u standard 2026',
        slate: 'Blu ardesia frescu — tema di sviluppu focalizatu',
        'openamer-2027': 'Telu di carta à strati, neru obsidianu, un signalu blu — u standard di u 2027'
      },
      themeSearchPlaceholder: 'Cerca i tuoi temi o u VS Code Marketplace…',
      themeMarketplaceTag: 'Da u VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Scrivania',
      version: value => `Versione ${value}`,
      versionUnavailable: 'Versione micca dispunibule',
      updates: 'Aghjurnamenti',
      checkNow: 'Verificà avà',
      checking: 'Verifica…',
      seeWhatsNew: 'Vede ciò chì hè novu',
      updateNow: 'Aggiurnà avà',
      releaseNotes: 'Note di a versione',
      onLatest: "Site nant'à a versione più recente.",
      installing: 'Un aghjurnamentu hè in installazione.',
      cantUpdate: "Sta versione ùn pò micca aghjurnà si da l'internu di l'app.",
      cantReach: "Ùn pudemu micca ghjunghje à u servore d'aghjurnamentu.",
      tapCheck: 'Toccate "Verificà avà" per circà aghjurnamenti.',
      updateReady: count =>
        `Un aghjurnamentu novu hè prontu (${count} mudificazione ${count === 1 ? '' : 's'} inclusa/e).`,
      lastChecked: age => `Ultima verifica ${age}`,
      justNowSuffix: ' · avà',
      automaticUpdates: 'Aghjurnamenti automatici',
      automaticUpdatesDesc:
        "OpenAmer verifica l'aghjurnamenti automaticamente in u fondo è vi avvisa quandu unu hè prontu.",
      branchCommit: (branch, commit) => `Branca ${branch} · Commit ${commit}`,
      never: 'mai',
      justNow: 'avà',
      minAgo: count => `${count} min fà`,
      hoursAgo: count => `${count} ore fà`,
      daysAgo: count => `${count} ghjorni fà`
    },
    config: {
      none: 'Nisciunu',
      noneParen: '(nisciunu)',
      builtinOnly: 'Integratu solu',
      notSet: 'Micca definitu',
      commaSeparated: 'valori separati da virgule',
      loading: "Caricamentu di a cunfigurazione d'OpenAmer...",
      emptyTitle: 'Nunda à configurà',
      emptyDesc: 'Sta sezione ùn hà micca parametri mudificabili.',
      failedLoad: 'I parametri ùn ani micca pussutu caricà si',
      autosaveFailed: 'U salvamentu automaticu hè fiascatu',
      imported: 'Cunfigurazione impurtata',
      invalidJson: 'JSON di cunfigurazione invalidu',
      keepAwakeTitle: "Mantene l'urdinatore svegliu",
      keepAwakeDesc:
        'Impedisce à sta macchina di dorme per chì e corse longhe o di notte cuntinuinu. U schermu pò sempre abbassà si.'
    },
    credentials: {
      pasteKey: 'Incollà a chjave',
      pasteLabelKey: label => `Incollà a chjave ${label}`,
      optional: 'Facultativu',
      enterValueFirst: 'Inserite un valore prima.',
      couldNotSave: 'Ùn hè micca pussutu salvà a credenziale.',
      remove: 'Caccià',
      getKey: 'Ottene una chjave',
      saving: 'Salvà'
    },
    envActions: {
      actionsFor: label => `Azzioni per ${label}`,
      credentialActions: "Azzioni nant'à e credenziali",
      manageInKeys: 'Gestisce in Chjavi API',
      docs: 'Documenti',
      hideValue: 'Piattà u valore',
      revealValue: 'Mustrà u valore',
      replace: 'Rimpiazzà',
      set: 'Definì',
      clear: 'Svuotà'
    },
    gateway: {
      loading: 'Caricamentu di i parametri di u gateway...',
      unavailableTitle: 'Parametri di u gateway micca dispunibuli',
      unavailableDesc: 'U ponte IPC di u Desktop ùn espone micca i parametri di u gateway.',
      title: 'Cunnessione à u gateway',
      envOverride: 'mudificazione via env',
      intro:
        "OpenAmer Desktop principia u so propiu gateway lucale per predefinizione. Aduprate un gateway remotu quandu vulete chì sta app cuntrolli un servore OpenAmer dighjà in corsa nant'à un'altra macchina o daretu à un proxy di fiducia. Sceglite un prufilu quì sottu per dà li u so propiu servore remotu.",
      appliesTo: "S'applica à",
      allProfiles: 'Tutti i prufili',
      defaultConnection: 'Cunnessione predefinita per ogni prufilu chì ùn hà micca a so propiu mudificazione.',
      profileConnection: profile =>
        `Cunnessione aduprata solu quandu “${profile}” hè u prufilu attivu. Sceglite Aduprà u gateway predefinitu per caccià a so mudificazione.`,
      envOverrideTitle: "E variabili d'ambiente cuntrollanu sta sessione di u Desktop.",
      envOverrideDesc:
        'Cacciate OPENAMER_DESKTOP_REMOTE_URL è OPENAMER_DESKTOP_REMOTE_TOKEN per aduprà u parametru salvatu quì sottu.',
      modeTitle: 'Modu di cunnessione',
      localTitle: 'Gateway lucale',
      localDesc:
        "Principià un servore OpenAmer privatu nant'à localhost. Questu hè u predefinitu è funziona senza rete.",
      inheritTitle: 'Aduprà u gateway predefinitu',
      inheritDesc: 'Caccià a mudificazione di stu prufilu è aduprà a cunnessione predefinita.',
      remoteTitle: 'Gateway remotu',
      remoteDesc: 'Cunnettà sta scorza di u Desktop à un servore OpenAmer remotu.',
      remoteAuthHint:
        "I gateway allugati adupranu OAuth o un nome d'utilizatore è una parolla secreta; quelli autualugati ponu aduprà un token di sessione.",
      cloudTitle: 'OpenAmer Nuvula',
      cloudDesc:
        "Cunnettate vi una volta à OpenAmer Cloud è sceglite trà l'agenti di u vostru contu — nisciunu URL da incollà.",
      cloudSignInTitle: 'OpenAmer Nuvula',
      cloudSignIn: 'Cunnettate vi à OpenAmer Cloud',
      cloudSignedIn: 'Cunnettatu à OpenAmer Cloud',
      cloudNeedsSignIn: "Cunnettate vi à OpenAmer Cloud per scopre l'agenti di u vostru contu.",
      cloudSignedInDesc: 'Site cunnettatu. Sceglite un agente quì sottu; a sessione si rinfresca automaticamente.',
      cloudAgentsTitle: 'I vostri agenti',
      cloudOrgPickerTitle: "Sceglie un'urganizazione",
      cloudOrgSelect: 'Sceglie',
      cloudOrgChange: 'Cambià urganizazione',
      cloudOrgRole: role => `Ruolu: ${role}`,
      cloudLoadingAgents: 'Caricamentu di i vostri agenti…',
      cloudNoAgents: {
        before: "Nisciunu agente trovu nant'à stu contu. Creà ne unu in u ",
        linkText: 'purtale OpenAmer',
        after: ', po rinfrescà.'
      },
      cloudRefresh: 'Rinfrescà',
      cloudConnect: 'Cunnettà',
      cloudConnecting: 'Cunnessione…',
      cloudDiscoverFailed: 'Ùn hè micca pussutu caricà i vostri agenti OpenAmer Cloud',
      cloudConnectFailed: "Ùn hè micca pussutu cunnettà si à quell'agente",
      cloudSignInFailed: 'A cunnessione à OpenAmer Cloud hè fallita',
      cloudSignedOutTitle: 'Discunnettatu da OpenAmer Cloud',
      cloudSignedOutMessage: 'A sessione OpenAmer Cloud hè stata sguassata.',
      cloudConnectedTitle: 'Cunnettatu',
      cloudConnectedPill: 'Cunnettatu',
      cloudConnectedTo: name => `Cunnettatu à ${name}.`,
      cloudAgentProvisioning: 'Preparazione…',
      cloudStatusLabel: status => `Statu: ${status}`,
      remoteUrlTitle: 'URL remota',
      remoteUrlDesc:
        'URL di basa di u servore di u tabellone remotu. I prefissi di camminu sò supportati, per esempiu /openamer.',
      probing: "Verifica di cumu stu gateway s'autenticheghja…",
      probeError:
        "Ùn hè ancu pussutu ghjunghje à stu gateway. Verificate l'URL — u metudu d'autentificazione appariscerà quandu risponderà.",
      signedIn: 'Cunnettatu',
      signIn: 'Cunnettà si',
      signOut: 'Discunnettà si',
      signInWith: provider => `Cunnettà si cù ${provider}`,
      authTitle: 'Autentificazione',
      authSignedInPassword:
        "Stu gateway usa un nome d'utilizatore è una parolla secreta. Site cunnettatu; a sessione si rinfresca automaticamente.",
      authSignedInOauth: 'Stu gateway usa OAuth. Site cunnettatu; a sessione si rinfresca automaticamente.',
      authNeedsPassword:
        "Stu gateway usa un nome d'utilizatore è una parolla secreta. Cunnettate vi per auturizà sta app di u Desktop.",
      authNeedsOauth: provider =>
        `Stu gateway usa OAuth. Cunnettate vi cù ${provider} per auturizà sta app di u Desktop.`,
      tokenTitle: 'Token di sessione',
      tokenDesc:
        "U token di sessione di u tabellone adupratu per l'accessu REST è WebSocket. Lasciate vodu per guardà u token salvatu.",
      existingToken: value => `Token esistente ${value}`,
      savedToken: 'salvatu',
      pasteSessionToken: 'Incollà u token di sessione',
      testRemote: 'Pruvà u remotu',
      saveForRestart: 'Salvà per u riavviu siguente',
      saveAndReconnect: 'Salvà è ricunnettà',
      diagnostics: 'Diagnostica',
      diagnosticsDesc: 'Mustrà desktop.log in u vostru gestore di fugliali — utile quandu u gateway ùn parte micca.',
      openLogs: 'Apre i ghjurnali',
      incompleteTitle: 'Gateway remotu incompletu',
      incompleteSignIn: 'Inserite un URL remotu è cunnettate vi prima di passà à u remotu.',
      incompleteToken: 'Inserite un URL remotu è un token di sessione prima di passà à u remotu.',
      incompleteSignInTest: 'Inserite un URL remotu è cunnettate vi prima di pruvà.',
      incompleteTokenTest: 'Inserite un URL remotu è un token di sessione prima di pruvà.',
      enterUrlFirst: 'Inserite prima un URL remotu.',
      restartingTitle: 'A cunnessione à u gateway riparte',
      savedTitle: 'Parametri di u gateway salvati',
      restartingMessage: 'OpenAmer Desktop si ricunnerà cù i parametri salvati — a scorza ferma aperta.',
      savedMessage: 'Salvatu per u riavviu siguente.',
      connectedTo: (baseUrl, version) => `Cunnettatu à ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Gateway remotu raggiungibile',
      signedOutTitle: 'Discunnettatu',
      signedOutMessage: 'A sessione di u gateway remotu hè stata sguassata.',
      failedLoad: 'I parametri di u gateway ùn ani micca pussutu caricà si',
      signInFailed: 'A cunnessione hè fallita',
      signOutFailed: 'A discunnessione hè fallita',
      testFailed: 'A prova di u gateway remotu hè fallita',
      applyFailed: 'Ùn hè micca pussutu applicà i parametri di u gateway',
      saveFailed: 'Ùn hè micca pussutu salvà i parametri di u gateway',
      sshTitle: 'Cunnettà si via SSH',
      sshDesc:
        "OpenAmer hè avviatu nant'à u remotu via SSH è tunnellatu à sta app — nunda da avvià o espone da per voi. Richiede un accessu SSH per chjave chì funziona à l'ospite.",
      sshTrustHint: "A prima chjave d'ospite presentata hè fiducia è appuntata; i cambiamenti dopu falliscenu chjusi.",
      sshHostTitle: 'Ospite',
      sshHostDesc: 'user@host, o un alias Host da ~/.ssh/config.',
      sshHostPick: 'Sceglie un ospite…',
      sshHostPickTitle: 'Ospite',
      sshHostPickDesc: 'Un alias Host da ~/.ssh/config, o Custom per ne scrive unu.',
      sshHostCustom: 'Custom (inserite à manu)…',
      sshUserTitle: 'Utilizatore',
      sshUserDesc: 'Vodu = ~/.ssh/config o u vostru utilizatore attuale.',
      sshUserPlaceholder: 'da ~/.ssh/config',
      sshPortTitle: 'Portu',
      sshPortDesc: 'Vodu = 22 o u portu di ~/.ssh/config.',
      sshKeyTitle: "Fugliale d'identità",
      sshKeyDesc: 'Camminu di a chjave privata. Vodu = ssh-agent o ~/.ssh/config.',
      sshOpenAmerPathTitle: "Camminu d'OpenAmer (facultativu)",
      sshOpenAmerPathDesc: 'Camminu sanu à u binariu openamer remotu. Vodu = rilevazione automatica.',
      sshOpenAmerPathPlaceholder: 'rilevazione automatica',
      sshTestConnection: 'Pruvà SSH',
      sshConnect: 'Cunnettà',
      sshButtonsHint: "Salvà s'applica à u prossimu avviu. Cunnettà ricunnettà avà.",
      sshReachable: (host, platform) => `Raggiungibile: ${host} (${platform}) — OpenAmer trovu`,
      sshIncompleteHost: 'Inserite un ospite SSH prima di cunnettà.',
      sshErrUnreachable:
        "Ùn hè micca pussutu ghjunghje à quell'ospite via SSH. Verificate l'ospite, u portu è a vostra rete.",
      sshErrAuth:
        "L'autentificazione SSH hè fallita. Caricate a vostra chjave in ssh-agent (ssh-add) o definite un IdentityFile in ~/.ssh/config — OpenAmer esegue ssh senza interazzione.",
      sshErrHostKey:
        "A chjave d'ospite HÈ CAMBIATA da l'ultima cunnessione. Verificate chì hè previstu, po eseguite ssh-keygen -R <host> è ricunnettate.",
      sshErrNotInstalled:
        "OpenAmer ùn hè micca installatu nant'à l'ospite remotu. Installate lu quì (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) o definite u camminu d'OpenAmer.",
      sshErrPlatform:
        'Piattaforma remota micca supportata. U modu SSH di OpenAmer Desktop supporta ospiti Linux, macOS è Windows.',
      sshErrTimeout: "A cunnessione SSH hè scaduta. L'ospite pò esse irraggiungibile o addurmintatu.",
      sshErrUpdateRequired: "Aghjurnate OpenAmer nant'à l'ospite remotu prima di cunnettà si cù l'SSH di u Desktop.",
      sshErrUnknown: 'A cunnessione SSH hè fallita.'
    },
    keys: {
      loading: 'Caricamentu di e chjavi API è di e credenziali...',
      failedLoad: 'E chjavi API ùn ani micca pussutu caricà si',
      empty: 'Nunda di cunfiguratu in sta categuria per avà.'
    },
    mcp: {
      loading: 'Caricamentu di i servori MCP...',
      failedLoad: 'A cunfigurazione MCP ùn hà micca pussutu caricà si',
      nameRequiredTitle: 'Nome necessariu',
      nameRequiredMessage: 'Dà à stu servore MCP una chjave di cunfigurazione.',
      objectRequired: 'A cunfigurazione di u servore deve esse un ogettu JSON',
      invalidJson: 'JSON MCP invalidu',
      saveFailed: 'U salvamentu hè fiascatu',
      removeFailed: 'A rimuzione hè fallita',
      gatewayUnavailableTitle: 'Gateway micca dispunibule',
      gatewayUnavailableMessage: 'Ricunnettate u gateway prima di ricaricà MCP.',
      reloadedTitle: 'Strumenti MCP ricaricati',
      reloadedMessage: "I schemi novi di i strumenti s'applicanu à i turni novi.",
      reloadFailed: 'U ricaricamentu MCP hè fiascatu',
      savedTitle: 'Servore MCP salvatu',
      savedMessage: name => `${name} s'applica dopu à u ricaricamentu MCP.`,
      newServer: 'Servore novu',
      reload: 'Ricaricà MCP',
      reloading: 'Ricaricamentu...',
      emptyTitle: 'Nisciunu servore MCP',
      emptyDesc: 'Aghjunghjite un servore stdio o HTTP per espone i strumenti MCP.',
      disabled: 'disattivatu',
      editServer: 'Mudificà u servore',
      name: 'Nome',
      serverJson: 'JSON di u servore',
      remove: 'Caccià',
      saveServer: 'Salvà u servore',
      test: 'Pruvà a cunnessione',
      testing: 'Prova...',
      testOk: count => `Cunnettatu — ${count} tool${count === 1 ? '' : 's'} dispunibule`,
      testFailed: 'A cunnessione hè fallita',
      enableServer: name => `Attivà ${name}`,
      disableServer: name => `Disattivà ${name}`,
      serverEnabled: name => `${name} attivatu — s'applica à e sessioni nove.`,
      serverDisabled: name => `${name} disattivatu — s'applica à e sessioni nove.`,
      toggleFailed: name => `Fiascu à cambià ${name}`,
      tabServers: 'Servori',
      tabCatalog: 'Catalogu',
      catalogLoading: 'Caricamentu di u catalogu MCP...',
      catalogLoadFailed: 'U catalogu MCP ùn hà micca pussutu caricà si',
      catalogEmpty: 'Nisciuna entrata di catalogu dispunibule.',
      catalogInstalled: 'Installatu',
      catalogEnabled: 'Attivatu',
      catalogNeedsInstall: 'Bisognu di custruzzione',
      catalogInstall: 'Installà',
      catalogInstalling: 'Installazione...',
      catalogInstallStarted: name => `Installazione di ${name}... s'applica à e sessioni nove quandu hè fattu.`,
      catalogInstallFailed: name => `Fiascu à installà ${name}`,
      catalogEnvPrompt: name => `${name} richiede credenziali`,
      catalogEnvRequired: 'Riempite i valori richiesti prima di installà.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} attivati`,
      statusConnecting: 'Cunnessione…',
      statusNeedsAuth: 'Richiede autentificazione',
      statusError: 'Errore',
      statusOff: 'Disattivu',
      allServers: 'Tutti i servori',
      authenticatedTitle: 'Autenticatu',
      authenticatedMessage: (server, count) => `${server}: ${count} strumenti`,
      waitingForBrowser: 'Aspettà u navigatore…',
      authenticate: 'Autenticà',
      unsavedConnect: 'Micca salvatu — salvate mcp.json per cunnettà.',
      enableTool: tool => `Attivà ${tool}`,
      disableTool: tool => `Disattivà ${tool}`,
      noOutput: 'Nisciunu output per avà.'
    },
    model: {
      loading: 'Caricamentu di a cunfigurazione di u mudellu...',
      appliesDesc:
        "S'applica à e sessioni nove. Aduprate a scelta di mudellu in u redattore per cambià a conversazione attiva à caldu.",
      provider: 'Furnidore',
      model: 'Mudellu',
      applying: 'Applicazione...',
      defaultsLabel: 'Predefiniti',
      reasoning: 'Ragionamentu',
      reasoningOff: 'Disattivu',
      defaultsFailed: 'Fiascu à salvà i predefiniti di u mudellu',
      auxiliaryTitle: 'Mudelli ausiliari',
      resetAllToMain: 'Resettà tuttu à u principale',
      auxiliaryDesc:
        "I travaglii ausiliari esecutanu nant'à u mudellu principale per predefinizione. Assignate un mudellu dedicatu à un travagliu per u rimpiazzà.",
      setToMain: 'Mette à u principale',
      change: 'Cambià',
      autoUseMain: 'auto · aduprà u mudellu principale',
      providerDefault: '(predefinitu di u furnidore)',
      fallbackAdd: 'Aghjunghje un fallback',
      fallbackEmpty: "Nisciunu mudellu di fallback — u mudellu predefinitu hè adupratu finch'ellu ùn fallisce.",
      notInCatalog: 'ùn hè micca in a lista di mudelli di stu furnidore — e chjamate ponu passà à un backup.',
      tasks: {
        vision: {
          label: 'Visione',
          hint: "Analisi d'imagine"
        },
        web_extract: {
          label: 'Estrazione web',
          hint: 'Riassuntu di a pagina'
        },
        compression: {
          label: 'Cumpressione',
          hint: 'Compattazione di u cuntestu'
        },
        skills_hub: {
          label: 'Hub di e cumpetenze',
          hint: 'Ricerca di cumpetenze'
        },
        approval: {
          label: 'Apprubazione',
          hint: 'Apprubazione automatica intelligente'
        },
        mcp: {
          label: 'MCP',
          hint: 'Ruttamentu di i strumenti MCP'
        },
        title_generation: {
          label: 'Generazione di titulu',
          hint: 'Tituli di e sessioni'
        },
        curator: {
          label: 'Curatore',
          hint: "Rivisione di l'usu di e cumpetenze"
        }
      },
      moaDesc:
        "Configura preset nominati chì cumpariscenu cum'è modelli sottu u provider Mixture of Agents. L'aggregatore hè u mudellu attivu - eseguisce ogni passu di u ciclu di l'utensili è a maggior parte di u costu di l'esecuzione hè fatturata à u so provider.",
      staleAux: (count, names, provider) =>
        `${count} task auxiliary${count === 1 ? '' : 's'} (${names}) hè ancora eseguitu nantu à ${provider}, micca nantu à u vostru mudellu principale.`,
      otherProviders: 'altri provider',
      setDefault: "Definisce cum'è predefinitu",
      addPreset: 'Aghjunghe un preset',
      addReference: 'Aghjunghe un mudellu di riferimentu',
      aggregator: 'Aggregatore'
    },
    providers: {
      connectAccount: 'Cunnettà un contu',
      haveApiKey: 'Avete una chjave API invece?',
      intro:
        "Cunnettate vi cù un abbonamentu — nisciuna chjave API da cupià. OpenAmer esegue a cunnessione di u navigatore per voi, quì in l'app.",
      connected: 'Cunnettatu',
      collapse: 'Riduce',
      connectAnother: "Cunnettà un'altru furnidore",
      otherProviders: 'Altri furnidori',
      disconnect: 'Discunnettà',
      disconnectInTerminal: 'Discunnettà (esegue u cumandu di rimuzione in u terminale)',
      removeConfirm: provider => `Caccià ${provider}?`,
      removeExternalGeneric: provider => `${provider} hè gestitu da u so propiu CLI — caccià lu quì.`,
      removeKeyManaged: provider => `${provider} hè cunfiguratu da una chjave API. Caccià lu da Chjavi API.`,
      removeTerminalConfirm: (provider, command) =>
        `Discunnettà ${provider}? Questu esegue "${command}" in u terminale per sguassà a credenziale.`,
      removeTerminalRunning: provider => `Esecuzione di a discunnessione di ${provider} in u terminale…`,
      removedTitle: 'Contu cacciatu',
      removedMessage: provider => `${provider} hè statu cacciatu.`,
      failedRemove: provider => `Ùn hè micca pussutu caccià ${provider}`,
      noProviderKeys: 'Nisciuna chjave API di furnidore dispunibule.',
      searchKeys: 'Circà furnidori…',
      noKeysMatch: 'Nisciunu furnidore currisponde à a vostra ricerca.',
      localEndpoint: {
        title: 'Puntu lucale / persunalizatu',
        description: 'Puntate OpenAmer à qualsiasi puntu cumpatibile cù OpenAI (Zyphra, vLLM, llama.cpp, Ollama, ecc.).'
      },
      loading: 'Caricamentu di i furnidori...'
    },
    sessions: {
      loading: 'Caricamentu di e sessioni archiviate…',
      archivedTitle: 'Sessioni archiviate',
      archivedIntro:
        "E conversazioni archiviate sò piattate da a barra laterale ma guardanu tutti i so messaghji. Ctrl/⌘-clic nant'à una conversazione in a barra laterale per l'archivià.",
      emptyArchivedTitle: "Nunda d'archiviatu",
      emptyArchivedDesc: 'Archiviate una conversazione per a piattà quì.',
      unarchive: 'Disarchivià',
      deletePermanently: 'Supprimà definitivamente',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Ristabilitatu',
      deleteConfirm: title => `Supprimà definitivamente "${title}"? Questu ùn pò micca esse annullatu.`,
      autoArchiveTitle: 'Archiviazioni automatica di e conversazioni vechje',
      autoArchiveDesc:
        'Archivià automaticamente e conversazioni chì ùn avete micca tuccatu da un pezzu. E conversazioni appuntate ùn sò mai archiviate, è nunda ùn hè supprimatu — e conversazioni archiviate si movenu solu quì.',
      autoArchiveDaysLabel: 'Archivià dopu',
      autoArchiveDaysUnit: "ghjorni d'inattività",
      autoArchiveFailed: "Ùn hè micca pussutu aghjurnà l'archiviazioni automatica",
      defaultDirTitle: 'Cartula di prugettu predefinita',
      defaultDirDesc:
        "E sessioni nove principianu in sta cartula s'è voi ùn ne scegliete un'altra. Lasciate la micca definita per aduprà a vostra cartula persunale.",
      defaultDirUpdated:
        'A cartula di prugettu predefinita hè aghjurnata — principiate una conversazione nova (Ctrl/⌘+N) per chì piglii effettu',
      defaultsTo: label => `Predefinitu à ${label}.`,
      change: 'Cambià',
      choose: 'Sceglie',
      clear: 'Svuotà',
      notSet: 'Micca definitu',
      failedLoad: 'Ùn hè micca pussutu caricà e sessioni archiviate',
      unarchiveFailed: 'A disarchiviazioni hè fallita',
      deleteFailed: 'A supprimazione hè fallita',
      updateDirFailed: 'Ùn hè micca pussutu aghjurnà a cartula predefinita',
      clearDirFailed: 'Ùn hè micca pussutu sguassà a cartula predefinita'
    },
    toolsets: {
      loadingConfig: 'Caricamentu di a cunfigurazione',
      savedTitle: 'Credenziale salvata',
      savedMessage: key => `${key} aghjurnatu.`,
      removedTitle: 'Credenziale cacciata',
      removedMessage: key => `${key} cacciatu.`,
      failedSave: key => `Fiascu à salvà ${key}`,
      failedRemove: key => `Fiascu à caccià ${key}`,
      failedReveal: key => `Fiascu à mustrà ${key}`,
      removeConfirm: key => `Caccià ${key} da .env?`,
      set: 'Definì',
      notSet: 'Micca definitu',
      selectedTitle: 'Furnidore sceltu',
      selectedMessage: provider => `${provider} hè avà attivu.`,
      failedSelect: provider => `Fiascu à sceglie ${provider}`,
      failedLoad: 'A cunfigurazione di i strumenti ùn hà micca pussutu caricà si',
      noProviderOptions:
        'Stu settore di strumenti ùn hà micca opzioni di furnidore — attivatelu è funziona cù a vostra cunfigurazione attuale.',
      noProviders: 'Nisciunu furnidore hè dispunibule per stu settore avà.',
      ready: 'Prontu',
      needsSignIn: 'Richiede cunnessione',
      needsSetup: 'Richiede cunfigurazione',
      openamerIncluded: 'Inclusu cù un abbonamentu OpenAmer — cunnettate vi à u Purtale OpenAmer per attivà lu.',
      openamerAuthNeededTitle: 'Cunnettate vi à u Purtale OpenAmer',
      openamerAuthNeededMessage: provider =>
        `${provider} hè salvatu ma ùn s'attiverà micca finch'è ùn vi cunnettete à u Purtale OpenAmer.`,
      openamerAuthSignIn: 'Cunnettà si',
      openamerAuthDoneTitle: 'Purtale OpenAmer cunnettatu',
      openamerAuthDoneMessage: "I vostri servori d'abbonamentu sò avà attivi.",
      openamerAuthFailed: 'A cunnessione à u Purtale OpenAmer ùn hè micca compia',
      noApiKeyRequired: 'Nisciuna chjave API necessaria.',
      postSetupHint: step =>
        `Stu servore hà bisognu di un'installazione una volta (${step}). Funziona nant'à sta macchina — pò piglià qualchì minutu.`,
      postSetupInstalledHint: "Installatu. Eseguite torna a cunfigurazione solu s'ellu hè rottu qualcosa.",
      postSetupRun: 'Eseguì a cunfigurazione',
      postSetupRerun: 'Rieseguì a cunfigurazione',
      postSetupInstalled: 'Installatu',
      postSetupRunning: 'Installazione…',
      postSetupStarting: 'Avviu…',
      postSetupCompleteTitle: 'Cunfigurazione compia',
      postSetupCompleteMessage: step => `${step} installatu.`,
      postSetupErrorTitle: 'A cunfigurazione hè finita cù errori',
      postSetupErrorMessage: step => `Verificate u ghjurnale di ${step}.`,
      postSetupFailed: step => `Fiascu à eseguì a cunfigurazione di ${step}`,
      webSearchActive: backend => `Ricerca: ${backend}`,
      webExtractActive: backend => `Estrazione: ${backend}`,
      webCapabilityUnset: 'micca definitu',
      webUseForSearch: 'Aduprà per a ricerca',
      webUseForExtract: "Aduprà per l'estrazione",
      webUsedForSearch: 'Servore di ricerca',
      webUsedForExtract: "Servore d'estrazione",
      webCapabilitySelectedMessage: (provider, capability) => `${provider} gestisce avà a ${capability} web.`,
      failedSelectCapability: provider => `Fiascu à definì ${provider}`,
      loadingModels: 'Caricamentu di u catalogu di mudelli...',
      modelSectionTitle: 'Mudellu',
      modelCount: count => `${count} mudellu${count === 1 ? '' : 's'}`,
      modelInUse: 'In usu',
      modelDefault: 'predefinitu',
      modelInactiveHint: 'Sceglite prima stu servore per cambià u so mudellu.',
      modelSelectedTitle: 'Mudellu sceltu',
      modelSelectedMessage: model => `${model} s'applica à e sessioni nove.`,
      failedSelectModel: model => `Fiascu à sceglie ${model}`,
      terminalBackend: {
        sectionTitle: "Servore d'esecuzione",
        loading: "Verifica di i servori d'esecuzione…",
        failedLoad: 'Ùn hè micca pussutu caricà i servori di u terminale',
        ready: 'Prontu',
        needsSetup: 'Richiede cunfigurazione',
        unavailable: 'Micca dispunibule',
        inUse: 'In usu',
        selectedTitle: 'Servore sceltu',
        selectedMessage: backend =>
          `I cumandi di u terminale esecutanu avà via ${backend}. S'applica à e sessioni nove.`,
        failedSelect: backend => `Fiascu à sceglie ${backend}`,
        needsSetupHint: "Pudete sceglie stu servore avà — i cumandi fallisceranu finch'è a cunfigurazione ùn hè compia."
      }
    },
    customEndpoints: {
      title: 'Punti finali persunalizati',
      delete: 'Supprimà u puntu finale',
      emptyTitle: 'Nisun puntu finale persunalizatu',
      emptyDesc: 'Aghjunghji quì sottu un puntu finale cumpatibile cù OpenAI.',
      providerId: 'ID di u fornitore',
      endpointUrl: 'URL di u puntu finale',
      defaultModel: 'Modellu predeterminatu',
      apiKey: 'Chjave API',
      useForNewChats: 'Aduprà per e chat nove',
      discover: 'Scopra i mudelli',
      newEndpoint: 'Novu endpoint'
    },
    computerUse: {
      checking: "Verifica di u statu di l'Usu di l'urdinatore…",
      installHint: 'Installa u backend cua-driver quì sottu per cunduce sta macchina.',
      screenRecording: 'Registrazione di u schermu',
      driverHealth: 'Statu di u driver',
      ready: "L'Usu di l'urdinatore hè prontu. Dumanda à l'agente di catturà un'app è di cliccà in giru."
    },
    uninstall: {
      dangerZone: 'Zona periculosa',
      confirm: 'Cunfirmà a disinstallazione',
      action: 'Disinstalla OpenAmer',
      guiTitle: 'Disinstalla solu a Chat GUI',
      guiDesc: "Elimina sta app di scrivania. L'agente OpenAmer, a to cunfigurazione è e chat restanu.",
      guiConsequence: 'a Chat GUI di scrivania (sta app è i so dati)',
      liteTitle: 'Disinstalla GUI + agente, mantene i mo dati',
      liteDesc:
        "Elimina l'app è l'agente OpenAmer, ma mantene cunfigurazione, chat è secreti per una futura reinstallazione.",
      liteConsequence: "a Chat GUI è l'agente OpenAmer (cunfigurazione, chat è secreti sò mantenuti)",
      fullTitle: 'Disinstalla tuttu',
      fullDesc:
        "Elimina l'app, l'agente è tutti i dati di l'utilizatore - cunfigurazione, chat, travaglii programmati, secreti, registri.",
      fullConsequence:
        "TUTTU - a Chat GUI, l'agente OpenAmer è tutta a to cunfigurazione, e to chat, i to secreti è i to registri"
    },
    billingUi: {
      threshold: 'Soglia',
      thresholdAria: 'Soglia di ricarica automatica',
      reloadTo: 'Ricarica à',
      reloadToAria: 'Importu di ricarica automatica',
      turnOffQuestion: 'Disattivà a ricarica automatica?',
      turnOff: 'Disattiva',
      disable: 'Disattivà',
      openVerification: 'Apri a pagina di verifica',
      dismiss: 'Ignora',
      waiting: 'In attesa di u ligame di verifica…',
      verifyToContinue: 'Verificà per cuntinuà',
      openPortal: 'Apri u portale',
      currentPlan: 'Pianu attuale',
      scheduled: 'Prugrammatu',
      downgrade: 'Riduzzione',
      backToBilling: 'Ritornu à a fatturazione',
      plans: 'Piani',
      noPlans: 'Nisun pianu hè dispunibule per cambià avà.',
      tryAgain: 'Pruvà torna'
    },
    memoryProvider: {
      loadFailed: error => `Caricamentu di i paràmetri di u fornitore di memoria fallitu: ${error}`,
      retry: 'Ripruvà',
      loading: 'Caricamentu di i paràmetri di u fornitore di memoria...',
      settingsTitle: label => `Paràmetri di ${label}`,
      pillSet: label => `${label} impostatu`,
      pillUnset: label => `${label} micca impostatu`,
      fullConfig: 'Cunfigurazione completa…'
    }
  },
  skills: {
    tabSkills: 'Cumpetenze',
    tabToolsets: 'Strumenti',
    tabMcp: 'MCP',
    tabHub: "Sfuglià l'Hub",
    all: 'Tutti',
    searchSkills: 'Circà cumpetenze...',
    searchToolsets: 'Circà strumenti...',
    refresh: 'Rinfrescà e cumpetenze',
    refreshing: 'Rinfrescamentu di e cumpetenze',
    loading: 'Caricamentu di e capacità...',
    noSkillsTitle: 'Nisciuna cumpetenza trovata',
    noSkillsDesc: 'Pruvate una ricerca più larga o una categuria diversa.',
    noToolsetsTitle: 'Nisciunu settore di strumenti trovu',
    noToolsetsDesc: 'Pruvate una ricerca più larga.',
    noDescription: 'Nisciuna descrizione.',
    configured: 'Cunfiguratu',
    needsKeys: 'Richiede chjavi',
    visionModelHint:
      "A visione usa a vostra cunfigurazione di mudellu ausiliariu — u mudellu capace d'imagine hè sceltu quì, micca per furnidore quì.",
    visionModelLink: 'Sceglie u mudellu di visione in Parametri → Mudelli',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} settori di strumenti attivati`,
    configureToolset: label => `Cunfigurà ${label}`,
    toggleToolset: label => `Cambià u settore ${label}`,
    skillsLoadFailed: 'E cumpetenze ùn ani micca pussutu caricà si',
    toolsetsRefreshFailed: 'I settori di strumenti ùn ani micca pussutu rinfrescà si',
    skillEnabled: 'Cumpetenza attivata',
    skillDisabled: 'Cumpetenza disattivata',
    toolsetEnabled: 'Settore di strumenti attivatu',
    toolsetDisabled: 'Settore di strumenti disattivatu',
    appliesToNewSessions: name => `${name} s'applica à e sessioni nove.`,
    failedToUpdate: name => `Fiascu à aghjurnà ${name}`,
    sortMostUsed: 'I più aduprati',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ I più aduprati',
    sortLeastUsedAsc: '↑ I menu aduprati',
    enableAll: 'Attivà tuttu',
    disableAll: 'Disattivà tuttu',
    disableUnused: 'Disattivà i micca aduprati',
    bulkUpdated: count => `${count} ${count === 1 ? 'item' : 'items'} aghjurnati per e sessioni nove.`,
    bulkNoChange: 'Nunda à cambià.',
    usageCount: count => `adupradu ${count}×`,
    provenance: {
      agent: 'Amparatu',
      bundled: 'Integratu',
      hub: 'Centru'
    },
    emptyNoneFound: noun => `Nisciunu ${noun} trovu`,
    emptyNothingMatches: query => `Nunda ùn currisponde à “${query}”.`,
    emptyNoneAvailable: noun => `Nisciunu ${noun} dispunibule per avà.`,
    changesApplyNewSessions: "I cambiamenti s'applicanu à e sessioni nove.",
    skillUpdated: 'Cumpetenza aghjurnata',
    edit: 'Mudificà',
    archive: 'Archivià',
    skillArchivedTitle: 'Cumpetenza archiviata',
    skillArchivedMessage: 'Restaurabile via openamer curator restore.',
    hub: {
      searchPlaceholder: "Circà in l'hub di e cumpetenze",
      search: 'Circà',
      searching: 'Ricerca...',
      connectingHubs: "Cunnessione à l'hub di e cumpetenze...",
      connectedHubs: 'Hub cunnettati:',
      featured: 'Cumpetenze in evidenza',
      landingHint:
        "Circate in l'hub per sfuglià e cumpetenze installabili da l'indice ufficiale, GitHub è e fonti di a cumunità.",
      noResults: "Nisciuna cumpetenza currispondente trovata in l'hub.",
      resultCount: (count, ms) => `${count} risultatu${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Scadutu: ${sources}`,
      installed: 'Installatu',
      install: 'Installà',
      installing: 'Installazione...',
      uninstall: 'Disinstallà',
      uninstalling: 'Disinstallazione...',
      updateAll: "Aghjurnà l'installati",
      updating: 'Aghjurnamentu...',
      preview: 'Anteprima',
      scan: 'Scannà',
      scanning: 'Scansione...',
      close: 'Chjudà',
      files: 'Fugliali',
      noReadme: 'Sta cumpetenza ùn hà micca anteprima SKILL.md.',
      trust: {
        builtin: 'integratu',
        trusted: 'di fiducia',
        community: 'cumunità'
      },
      verdictSafe: 'Sicuru',
      verdictCaution: 'Attenzione',
      verdictDangerous: 'Periculosu',
      policyAllow: 'Installazione permessa',
      policyAsk: "Rivisione prima d'installà",
      policyBlock: 'Installazione bluccata da a pulitica',
      findings: count => `${count} truvatura${count === 1 ? '' : 's'}`,
      noFindings: 'Nisciuna scuperta di sicurezza.',
      installStarted: name => `Installazione di ${name}...`,
      uninstallStarted: name => `Disinstallazione di ${name}...`,
      updateStarted: 'Aghjurnamentu di e cumpetenze installate...',
      actionFailed: "L'azzione nant'à a cumpetenza hè fallita",
      actionLog: "Ghjurnale d'azzioni",
      loadFailed: "L'hub di e cumpetenze ùn hà micca pussutu caricà si",
      previewFailed: "L'anteprima di a cumpetenza hè fallita",
      scanFailed: 'A scansione di sicurezza hè fallita',
      searchFailed: "A ricerca in l'hub hè fallita"
    },
    tabPlugins: 'Plugin',
    searchPlugins: 'Cerca plugin...',
    pluginsCount: n => `${n} plugin`,
    pluginsEmptyTitle: 'Nissun plugin truvatu',
    pluginsEmptyDesc:
      "Installane unu da un repository Git sopra — i plugin di l'agente restanu inerti finu à quannu sò attivazi",
    pluginsNoMatch: 'Nissun plugin cuncurda cù sta ricerca',
    pluginsLoadFailed: 'Impossibile di caricà i plugin',
    pluginsInstall: 'Installa',
    pluginsInstallOk: name => `Plugin "${name}" installatu`,
    pluginsInstallFailed: "L'installazione hè fallita",
    pluginsInstallPlaceholder: 'proprietariu/repo o https://github.com/proprietariu/repo',
    pluginsRescan: 'Riscanniona',
    pluginsRescanFailed: 'A riscannion è fallita',
    pluginsStatusDisabled: 'disattivatu',
    pluginsStatusEnabled: 'attivatu',
    pluginsSearchFailed: 'A ricerca GitHub hè fallita',
    pluginsDiscoverAction: query => `Cerca "${query}" su GitHub`,
    pluginsDiscoverResults: (n, query) => `${n} repertorii etichettati openamer-plugin per "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Niente su GitHub per "${query}" — a ricerca trova solu i repository cù u topic openamer-plugin, è a ricerca GitHub senza autenticazione hè limitata. Installa un proprietariu/repo esattu sopra.`,
    pluginsStatusInactive: 'inattivu',
    pluginsToggleFailed: 'Impossibile di cambià u statu di u plugin'
  },
  starmap: {
    title: 'Grafu di a memoria',
    subtitle: (nodes, clusters) => `${nodes} cumpetenze in ${clusters} categurie`,
    close: 'Chjudà u grafu di a memoria',
    refresh: 'Rinfrescà',
    memory: 'Memoria',
    filterAll: 'Tutti',
    filterUsed: 'Aduprati',
    filterLearned: 'Amparati',
    viewGraph: 'Grafu',
    loadFailed: 'Ùn hè micca pussutu caricà u grafu di a memoria',
    loading: 'Caricamentu…',
    emptyTitle: "Nunda d'amparatu per avà",
    emptyDesc: 'Quandu OpenAmer custruisce cumpetenze è memorie per u vostru travagliu, appariscenu quì.',
    share: 'Sparte a mappa',
    shareHint:
      'Cupiate u codice per sparte sta mappa, o incollatene unu per caricà la. Contene solu a disposizione, micca a vostra memoria o u testu di e cumpetenze.',
    shareTitle: 'Impurtà / esportà a mappa',
    sharePlaceholder: 'Incollate un codice di mappa…',
    copy: 'Cupià u codice di a mappa',
    copied: 'Cupiata!',
    importMap: 'Impurtà una mappa',
    importBtn: 'Caricà',
    importEmpty: 'Incollate un codice di mappa per a caricà.',
    importSuccess: nodes => `Caricata una mappa cù ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'mappa impurtata',
    resetToMine: 'Vultà à a mo mappa'
  },
  agents: {
    close: "Chjudà l'agenti",
    title: 'Arbure di i ghjetti',
    subtitle: 'Attività in diretta di i subagenti per u turnu attuale.',
    emptyTitle: 'Nisciunu subagente in diretta',
    emptyDesc: "Quandu un turnu delega u travagliu, l'agenti figlioli trasmettenu u so prugressu quì.",
    running: 'In corsa',
    failed: 'Fiascatu',
    done: 'Fattu',
    streaming: 'Trasmissione',
    files: 'Fugliali',
    moreFiles: count => `+${count} altri fugliali`,
    delegation: index => `Delega ${index}`,
    workers: count => `${count} travagliadori`,
    workersActive: count => `${count} attivi`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} attivi`,
    failedCount: count => `${count} fiascati`,
    toolsCount: count => `${count} strumenti`,
    filesCount: count => `${count} fugliali`,
    updatedAgo: age => `aghjurnatu ${age}`,
    ageNow: 'avà',
    ageSeconds: seconds => `${seconds}s fà`,
    ageMinutes: minutes => `${minutes}m fà`,
    ageHours: hours => `${hours}h fà`,
    ageDays: days => `${days}g fà`,
    durationSeconds: seconds => `${seconds}s`,
    durationMinutes: (minutes, seconds) => `${minutes}m ${seconds}s`,
    tokens: value => `${value} gett.`
  },
  commandCenter: {
    close: 'Chjudà u centru di cumandi',
    paletteTitle: 'Paletta di cumandi',
    back: 'Indietro',
    searchPlaceholder: "Circà in e sessioni, e viste è l'azzioni",
    goTo: 'Andà à',
    goToSession: 'Andà à a sessione',
    branches: 'Branche',
    commands: 'Cumandi',
    startInBranch: branch => `Conversazione nova in ${branch}`,
    commandCenter: 'Centru di cumandi',
    appearance: 'Aspettu',
    settings: 'Parametri',
    changeTheme: 'Cambià u tema',
    changeColorMode: 'Cambià u modu di culore…',
    pets: {
      title: 'Animali',
      placeholder: 'Circà animali…',
      loading: 'Caricamentu di a galleria petdex…',
      error: 'Ùn hè micca pussutu ghjunghje à a galleria petdex.',
      staleBackend: "Riavviate OpenAmer per aduprà l'animali — u servore hè più vechju chè sta funzione.",
      empty: 'Nisciunu animale currispondente.',
      turnOff: 'Disattivà',
      turnOn: 'Attivà',
      installed: 'Installatu',
      generatedTag: 'Generatu',
      adoptFailed: "Ùn hè micca pussutu aduttà quell'animale.",
      toggleFailed: "Ùn hè micca pussutu cambià l'animale.",
      noneAvailable: 'Nisciunu animale dispunibule — sceglite ne unu quì sottu per installà lu.'
    },
    generatePet: {
      title: 'Generà un animale',
      placeholder: 'Descrivite un animale da generà…',
      promptHint: 'Scrivi una descrizzione, poi premi Enter per abbozzà quattru stili.',
      readyHint: 'Premi Enter per abbozzà quattru stili da a to descrizzione.',
      generate: 'Generà',
      generating: 'Generazione…',
      retry: 'Ripruvà',
      hatch: 'Fà nasce',
      spawning: 'Generazione…',
      hatching: 'Fà nasce u vostru animale…',
      hatchingSub: 'Dendulu a vita…',
      hatched: 'Hè natu!',
      hatchRow: (_state, done, total) => `Abbozzu di u quadru ${done} di ${total}…`,
      hatchComposing: 'Assemblendu lu…',
      hatchSaving: 'Quasi ci simu…',
      namePlaceholder: 'Numinate u vostru animale',
      staleBackend: 'Aghjurnate OpenAmer per generà animali.',
      backgroundHint: 'Pudete chjudà questu — OpenAmer vi avviserà quandu hè fattu.',
      slowProviderHint: 'Questu pò piglià parechji minuti',
      remix: 'Rifà',
      remixConfirmTitle: 'Rifà stu aspettu?',
      remixConfirmBody:
        "Questu genera un inseme novu di abbozzi aduprendu questu cum'è puntu di partenza. Pò piglià parechji minuti.",
      genericError: 'A generazione hè fallita — riprovate o sceglite un suggerimentu.',
      referenceImageTooLarge: "L'imagine di riferenza hè troppu grande. Adupratene una sottu 16 MB.",
      referenceImageInvalid: "Ùn hè micca pussutu leghje quell'imagine di riferenza. Pruvate un PNG, JPG, WebP o GIF.",
      adopt: 'Aduttà',
      startOver: 'Ricumincià'
    },
    installTheme: {
      title: 'Installà un tema…',
      pageTitle: 'Installà un tema',
      placeholder: 'Circà in u Marketplace di VS Code...',
      loading: 'Ricerca in u Marketplace...',
      error: 'Ùn hè micca pussutu ghjunghje à u Marketplace.',
      empty: 'Nisciunu tema currispondente.',
      install: 'Installà',
      installing: 'Installazione...',
      installed: 'Installatu',
      installs: count => `${count} installazioni`
    },
    settingsFields: 'Campi di i parametri',
    mcpServers: 'Servori MCP',
    archivedChats: 'Conversazioni archiviate',
    sections: {
      maintenance: 'Mantenimentu',
      sessions: 'Sessioni',
      system: 'Sistema',
      usage: 'Usu'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostica, salvataghji, curatore è dati di memoria',
      sessions: 'Circà è gestisce e sessioni',
      system: 'Statu, ghjurnali è azzioni di u sistema',
      usage: 'Token, costu è attività di e cumpetenze in u tempu'
    },
    nav: {
      newChat: {
        title: 'Sessione nova',
        detail: 'Principià una sessione nova'
      },
      settings: {
        title: 'Parametri',
        detail: 'Cunfigurà OpenAmer desktop'
      },
      skills: {
        title: 'Capacità',
        detail: 'Cumpetenze, strumenti è servori MCP'
      },
      messaging: {
        title: 'Messaghji',
        detail: 'Cunfigurà Telegram, Slack, Discord è altru'
      },
      artifacts: {
        title: 'Artefatti',
        detail: "Sfuglià l'output generati"
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Pannellu di e sessioni',
        detail: 'Circà, appuntà è gestisce e sessioni'
      },
      system: {
        title: 'Pannellu di u sistema',
        detail: 'Statu di u gateway, ghjurnali, riavviu/aghjurnamentu'
      },
      usage: {
        title: "Pannellu d'usu",
        detail: 'Token, costu è attività di e cumpetenze'
      }
    },
    providerNavigate: 'Navigà',
    providerSessions: 'Sessioni',
    refresh: 'Rinfrescà',
    refreshing: 'Rinfrescamentu...',
    noResults: 'Nisciunu risultatu currispondente trovu.',
    pinSession: 'Appuntà a sessione',
    unpinSession: 'Disappuntà a sessione',
    exportSession: 'Esportà a sessione',
    deleteSession: 'Supprimà a sessione',
    noSessions: 'Nisciuna sessione per avà.',
    gatewayRunning: 'Gateway di i messaghji in corsa',
    gatewayStopped: 'Gateway di i messaghji firmatu',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sessioni attive ${count}`,
    restartGateway: 'Riavvià u gateway',
    gatewayRestartFailed: 'U riavviu di u gateway hè fiascatu.',
    updateOpenAmer: 'Aghjurnà OpenAmer',
    actionRunning: 'in corsa',
    actionDone: 'fattu',
    actionFailed: 'fiascatu',
    actionStartedWaiting: 'Azzione principiata, aspettà u statu...',
    loadingStatus: 'Caricamentu di u statu...',
    recentLogs: 'Ghjurnali recente',
    noLogs: 'Nisciunu ghjurnale caricatu per avà.',
    days: count => `${count}g`,
    statSessions: 'Sessioni',
    statApiCalls: 'Chjamate API',
    statTokens: 'Token in/fora',
    statCost: 'Costu stim.',
    actualCost: cost => `reale ${cost}`,
    loadingUsage: "Caricamentu di l'usu...",
    noUsage: period => `Nisciunu usu in l'ultimi ${period} ghjorni.`,
    retry: 'Ripruvà',
    dailyTokens: 'Token ghjurnaleri',
    input: 'intrata',
    output: 'sortita',
    noDailyActivity: 'Nisciuna attività ghjurnalera.',
    topModels: 'I migliori mudelli',
    noModelUsage: 'Nisciunu usu di mudellu per avà.',
    topSkills: 'E migliori cumpetenze',
    noSkillActivity: 'Nisciuna attività di cumpetenze per avà.',
    actions: count => `${count} azzioni`,
    logFile: 'Fugliale di ghjurnale',
    logLevel: 'Livellu',
    logSearchPlaceholder: 'Filtrà e linee di u ghjurnale...',
    maintenance: {
      runOps: 'Diagnostica',
      doctor: 'Eseguì doctor',
      doctorDesc: "Verificà a salute di l'installazione, a cunfigurazione è i furnidori",
      securityAudit: 'Audit di sicurezza',
      securityAuditDesc: 'Scannà a cunfigurazione è e cumpetenze per i parametri rischiosi',
      backup: 'Creà un salvataghju',
      backupDesc: 'Zippà cunfigurazione, memorie, cumpetenze è sessioni',
      debugShare: 'Sparte debug',
      debugShareDesc:
        'Caricà un raportu rivedutu + ghjurnali, ottene ligami spartibili (si cancella da per ellu in 6h)',
      debugShareRunning: 'Caricamentu di u raportu di debug...',
      debugShareLinks: 'Ligami di spartera',
      debugShareFailed: 'A spartera di debug hè fallita',
      copyLink: 'Cupià u ligame',
      linkCopied: 'Ligame cupiatu',
      curator: 'Curatore di e cumpetenze',
      curatorDesc: "Rivisione di fondo chì archivia e cumpetenze vechje create da l'agente",
      curatorPaused: 'In pausa',
      curatorActive: 'Attivu',
      curatorDisabled: 'Disattivatu',
      curatorLastRun: when => `Ultima corsa ${when}`,
      curatorNeverRan: 'Ùn hà mai corsu',
      pause: 'Pausa',
      resume: 'Riprende',
      runNow: 'Eseguì avà',
      memoryData: 'Dati di memoria',
      memoryDataDesc: 'Fugliali di memoria integrati iniettati in ogni sessione',
      memoryProvider: name => `Furnidore attivu: ${name}`,
      builtinMemory: 'integratu',
      memoryFile: "Memoria di l'agente (MEMORY.md)",
      userFile: "Prufilu d'utilizatore (USER.md)",
      bytes: size => size,
      empty: 'vodu',
      resetMemory: 'Resettà a memoria',
      resetUser: 'Resettà u prufilu',
      resetAll: 'Resettà i dui',
      resetConfirm: target => `Supprimà ${target}? Questu ùn pò micca esse annullatu.`,
      resetDone: files => `Supprimati ${files}.`,
      resetFailed: 'U reset di a memoria hè fiascatu',
      actionStarted: name => `${name} principiatu — seguitu di u ghjurnale...`,
      actionFailed: name => `${name} ùn hà micca pussutu principià`,
      running: 'In corsa...',
      viewLog: "Ghjurnale d'azzioni"
    }
  },
  messaging: {
    search: 'Circà in i messaghji...',
    loading: 'Caricamentu di e piattaforme di messaghji...',
    loadFailed: 'E piattaforme di messaghji ùn ani micca pussutu caricà si',
    states: {
      connected: 'Cunnettatu',
      connecting: 'Cunnessione',
      disabled: 'Disattivatu',
      fatal: 'Errore',
      gateway_stopped: 'Gateway di i messaghji firmatu',
      not_configured: 'Richiede cunfigurazione',
      pending_restart: 'Riavvio necessariu',
      retrying: 'Riprova',
      startup_failed: "L'avviu hè fiascatu"
    },
    unknown: 'Scunnisciutu',
    hintPendingRestart: 'Riavviate u gateway da a barra di statu per applicà stu cambiamentu.',
    hintGatewayStopped: 'Principiate u gateway da a barra di statu per cunnettà.',
    credentialsSet: 'Credenziali definite',
    needsSetup: 'Richiede cunfigurazione',
    gatewayStopped: 'Gateway di i messaghji firmatu',
    getCredentials: 'Ottene e vostre credenziali',
    openSetupGuide: 'Apre a guida di cunfigurazione',
    required: 'Richiestu',
    recommended: 'Ricumandatu',
    advanced: count => `Avanzatu (${count})`,
    noTokenNeeded:
      'Sta piattaforma ùn hà micca bisognu di un token quì. Aduprate a guida di cunfigurazione sopra, po attivatela sottu.',
    enabled: 'Attivatu',
    disabled: 'Disattivatu',
    unsavedChanges: 'Cambiamenti micca salvati',
    saving: 'Salvamentu...',
    saveChanges: 'Salvà i cambiamenti',
    saved: 'Salvatu',
    replaceValue: 'Rimpiazzà u valore attuale',
    openDocs: 'Apre i documenti',
    clearField: key => `Svuotà ${key}`,
    enableAria: name => `Attivà ${name}`,
    disableAria: name => `Disattivà ${name}`,
    platformEnabled: name => `${name} attivatu`,
    platformDisabled: name => `${name} disattivatu`,
    restartToApply: 'Stu cambiamentu piglia effettu dopu à un riavviu di u gateway.',
    setupSaved: name => `Cunfigurazione di ${name} salvata`,
    restartToReconnect: 'E credenziali nove piglianu effettu dopu à un riavviu di u gateway.',
    keyCleared: key => `${key} sguassatu`,
    setupUpdated: name => `A cunfigurazione di ${name} hè stata aghjurnata.`,
    failedUpdate: name => `Fiascu à aghjurnà ${name}`,
    failedSave: name => `Fiascu à salvà ${name}`,
    failedClear: key => `Fiascu à sguassà ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token di u bot',
        help: 'Create un bot cù @BotFather, po incollate u token chì vi dà.',
        placeholder: 'Incollate u token di u bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: "ID d'utilizatori Telegram permessi",
        help: 'Ricumandatu. ID numerichi separati da virgule da @userinfobot. Senza questu, ognunu pò mandà messaghji à u vostru bot.'
      },
      TELEGRAM_PROXY: {
        label: 'URL di u proxy',
        help: "Necessariu solu nant'à e rete induve Telegram hè bluccatu."
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token di u bot',
        help: "Create un'applicazione in u Purtale di i Sviluppatori Discord, aghjunghjite un bot, po incollate u so token."
      },
      DISCORD_ALLOWED_USERS: {
        label: "ID d'utilizatori Discord permessi",
        help: "Ricumandatu. ID d'utilizatori Discord separati da virgule."
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Stile di risposta',
        help: 'first, all, o off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: "Permette tutti l'utilizatori Discord",
        help: 'Sviluppu solu. Quandu hè veru, ognunu pò mandà à u bot senza lista.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID di u canale di casa',
        help: 'Canale induve u bot manda messaghji proattivi (output di cron, reminiscenze).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Nome di u canale di casa',
        help: 'Nome visuale di u canale di casa in i ghjurnali è u statu.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: "Permette tutti l'utilizatori iMessage",
        help: 'Quandu hè veru, saltate a lista BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: "Permette tutti l'utilizatori Mattermost"
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Canale di casa'
      },
      QQ_ALLOW_ALL_USERS: {
        label: "Permette tutti l'utilizatori QQ"
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Canale di casa QQ',
        help: 'Canale o gruppu predefinitu per a consegna di cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Nome di u canale di casa QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token di u bot Slack',
        help: 'Aduprate u token di u bot da OAuth & Permissions dopu à avè installatu a vostra app Slack.',
        placeholder: 'Incollate u token di u bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: "Token di l'app Slack",
        help: "Aduprate u token à livellu d'app necessariu per u modu Socket.",
        placeholder: "Incollate u token di l'app Slack"
      },
      SLACK_ALLOWED_USERS: {
        label: "ID d'utilizatori Slack permessi",
        help: "Ricumandatu. ID d'utilizatori Slack separati da virgule."
      },
      MATTERMOST_URL: {
        label: 'URL di u servore',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token di u bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: "ID d'utilizatori permessi",
        help: "Ricumandatu. ID d'utilizatori Mattermost separati da virgule."
      },
      MATRIX_HOMESERVER: {
        label: 'URL di u servore di casa',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: "Token d'accessu"
      },
      MATRIX_USER_ID: {
        label: "ID d'utilizatore di u bot",
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: "ID d'utilizatori Matrix permessi",
        help: "Ricumandatu. ID d'utilizatori separati da virgule in u formatu @user:server."
      },
      SIGNAL_HTTP_URL: {
        label: 'URL di u ponte Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL di un ponte REST signal-cli in corsa.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Numeru di telefunu',
        help: 'U numeru registratu cù u vostru ponte signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Utilizatori Signal permessi',
        help: 'Ricumandatu. Identificatori Signal separati da virgule.'
      },
      WHATSAPP_ENABLED: {
        label: 'Attivà u ponte WhatsApp',
        help: "Definitatu automaticamente da l'interruttore sottu. Lasciate lu stà s'è voi ùn sapete micca chì ne avete bisognu."
      },
      WHATSAPP_MODE: {
        label: 'Modu di u ponte'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Utilizatori WhatsApp permessi',
        help: 'Ricumandatu. Numeri di telefunu o ID WhatsApp separati da virgule.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Circà webhooks...',
    loading: 'Caricamentu di i webhooks...',
    loadFailed: 'I webhooks ùn ani micca pussutu caricà si',
    subscriptions: (count: number) => `Abbunamenti (${count})`,
    hint: "I cambiamenti d'abbunamentu si ricaricanu in diretta quandu u ricevitore hè in corsa. L'abbunamenti disattivati rifiutanu l'eventi entranti.",
    empty: 'Nisciunu abbunamentu di webhook per avà.',
    disabledTitle: 'Ricevitore di webhook disattivatu',
    disabledBody:
      "I webhooks sò una piattaforma di gateway à parte. Attivateli quì per accettà eventi HTTP entranti; i canali di conversazione sò necessarii solu quandu un abbunamentu consegna à Telegram, Discord, Slack o un'altru canale.",
    enable: 'Attivà i webhooks',
    enabling: 'Attivazione...',
    enabled: (name: string) => `Attivatu: "${name}"`,
    disabled: (name: string) => `Disattivatu: "${name}"`,
    enableRow: 'Attivà',
    disableRow: 'Disattivà',
    delete: 'Supprimà',
    deleting: 'Suppressione...',
    deleted: 'Webhook supprimatu',
    deleteTitle: 'Supprimà u webhook',
    deleteDescPrefix: 'Questu cacciarà definitivamente ',
    deleteDescSuffix: '. Questu ùn pò micca esse annullatu.',
    deleteFailed: (name: string) => `Fiascu à supprimà "${name}"`,
    toggleFailed: (name: string) => `Fiascu à aghjurnà "${name}"`,
    newSubscription: 'Abbunamentu novu',
    restarting: 'Gateway in riavviu...',
    restartNeeded:
      'I webhooks sò attivati, ma u gateway hà sempre bisognu di un riavviu prima chì u ricevitore possi entre in linea.',
    restartGateway: 'Riavvià u gateway',
    restartingGateway: 'Riavvio...',
    restartFailed: (detail: string) => `U riavviu di u gateway hè fiascatu${detail}`,
    enabledRestarting: 'Webhooks attivati; gateway in riavviu...',
    all: '(tutti)',
    deliverOnly: 'consegnà solu',
    createdTitle: 'Abbunamentu creatu',
    createdSecretHint: 'Cupiate a parolla secreta avà — hè mustrata una volta sola.',
    webhookUrl: 'URL di u webhook',
    secretOnce: 'Parolla secreta (mustrata una volta)',
    done: 'Fattu',
    fieldName: 'Nome',
    fieldNamePlaceholder: 'per esempiu github-push',
    fieldDescription: 'Descrizione',
    fieldDescriptionPlaceholder: 'Cosa face stu webhook (facultativu)',
    fieldEvents: 'Eventi',
    fieldEventsPlaceholder: 'separati da virgule, lasciate vodu per tutti',
    fieldSkills: 'Cumpetenze',
    fieldSkillsPlaceholder: 'nomi di cumpetenze separati da virgule (facultativu)',
    fieldDeliver: 'Consegnà à',
    fieldDeliverOnly: 'Consegnà solu u payload',
    fieldPrompt: 'Richiesta',
    fieldPromptPlaceholder: "Istruzzioni per l'agente quandu stu webhook si accende (facultativu)",
    nameRequired: 'Nome necessariu',
    create: 'Creà',
    creating: 'Creazione...',
    created: 'Creatu',
    createFailed: (detail: string) => `Fiascu à creà: ${detail}`,
    copy: 'Cupià',
    deliverOptions: {
      log: 'Ghjurnale',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail',
      github_comment: 'Cummentu GitHub'
    }
  },
  profiles: {
    close: 'Chjudà i prufili',
    nameHint: 'Lettere minuscule, cifre, trattini è trattini bassi. Deve principià cù una lettera o una cifra.',
    title: 'Prufili',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Circà prufili...',
    loading: 'Caricamentu di i prufili...',
    newProfile: 'Prufilu novu',
    allProfiles: 'Tutti i prufili',
    showAllProfiles: 'Mustrà tutti i prufili',
    switchToProfile: name => `Passà à ${name}`,
    manageProfiles: 'Gestisce i prufili…',
    actionsFor: name => `Azzioni per ${name}`,
    color: 'Culore…',
    colorFor: name => `Culore per ${name}`,
    setColor: color => `Definì u culore ${color}`,
    autoColor: 'Automaticu',
    noProfiles: 'Nisciunu prufilu per avà.',
    selectPrompt: 'Sceglite un prufilu per vede i so dettagli.',
    refresh: 'Rinfrescà i prufili',
    refreshing: 'Rinfrescamentu di i prufili',
    default: 'predefinitu',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'amb.',
    defaultBadge: 'Predefinitu',
    rename: 'Rinuminà',
    renameMenu: 'Rinuminà…',
    editSoul: 'Mudificà SOUL.md…',
    copySetup: 'Cupià a cunfigurazione',
    copying: 'Cupia...',
    modelLabel: 'Mudellu',
    skillsLabel: 'Cumpetenze',
    notSet: 'Micca definitu',
    soulDesc: "U prompt di u sistema è l'istruzzioni di persona integrati in stu prufilu.",
    soulOptional: 'facultativu',
    soulPlaceholder: mode => `U prompt di u sistema / persona per stu prufilu.
Lasciate vodu per guardà u predefinitu ${mode}.`,
    soulPlaceholderCloned: 'clunatu',
    soulPlaceholderEmpty: 'vodu',
    unsavedChanges: 'Cambiamenti micca salvati',
    loadingSoul: 'Caricamentu di SOUL.md...',
    emptySoul: 'SOUL.md vodu — principiate à scrive a persona...',
    saving: 'Salvamentu...',
    saveSoul: 'Salvà SOUL.md',
    deleteTitle: 'Supprimà u prufilu?',
    deleteDescPrefix: 'Questu supprimerà ',
    deleteDescMid: ' è cacciarà a so ',
    deleteDescSuffix: ' cartula. Questu ùn pò micca esse annullatu.',
    deleting: 'Suppressione...',
    createDesc: 'I prufili sò ambienti OpenAmer indipendenti: cunfigurazione, cumpetenze è SOUL.md separati.',
    nameLabel: 'Nome',
    cloneFrom: 'Clunà da',
    cloneFromNone: 'Nisciunu (vodu)',
    cloneFromDesc: 'Cupia cunfigurazione, cumpetenze è SOUL.md da u prufilu fonte sceltu.',
    cloneFromDefault: 'Clunà da u predefinitu',
    cloneFromDefaultDesc: 'Cupià cunfigurazione, cumpetenze è SOUL.md da u vostru prufilu predefinitu.',
    invalidName: hint => `Nome invalidu. ${hint}`,
    nameRequired: 'U nome hè necessariu.',
    creating: 'Creazione...',
    createAction: 'Creà u prufilu',
    renameTitle: 'Rinuminà u prufilu',
    renameDescPrefix: "A rinuminazione aghjurna a cartula di u prufilu è qualsiasi script d'involucro in ",
    renameDescSuffix: '.',
    newNameLabel: 'Nome novu',
    renaming: 'Rinuminazione...',
    created: 'Prufilu creatu',
    renamed: 'Prufilu rinuminatu',
    deleted: 'Prufilu supprimatu',
    setupCopied: 'Cumandu di cunfigurazione cupiatu',
    soulSaved: 'SOUL.md salvatu',
    failedLoad: 'Fiascu à caricà i prufili',
    failedDelete: 'Fiascu à supprimà u prufilu',
    failedCopy: 'Fiascu à cupià u cumandu di cunfigurazione',
    failedLoadSoul: 'Fiascu à caricà SOUL.md',
    failedSaveSoul: 'Fiascu à salvà SOUL.md',
    failedCreate: 'Fiascu à creà u prufilu',
    failedRename: 'Fiascu à rinuminà u prufilu'
  },
  cron: {
    close: 'Chjudà cron',
    title: 'Travaglii prugrammati',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Circà travaglii cron...',
    loading: 'Caricamentu di i travaglii cron...',
    states: {
      enabled: 'attivatu',
      scheduled: 'prugrammatu',
      running: 'in corsa',
      paused: 'in pausa',
      disabled: 'disattivatu',
      error: 'errore',
      completed: 'compiu'
    },
    deliveryLabels: {
      local: 'Stu Desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail'
    },
    scheduleLabels: {
      daily: 'Ogni ghjornu',
      weekdays: 'I ghjorni di a settimana',
      weekly: 'Ogni settimana',
      monthly: 'Ogni mese',
      hourly: 'Ogni ora',
      'every-15-minutes': 'Ogni 15 minuti',
      custom: 'Persunalizatu'
    },
    scheduleHints: {
      daily: 'Ogni ghjornu à 9:00',
      weekdays: 'Da luni à vennari à 9:00',
      weekly: 'Ogni luni à 9:00',
      monthly: 'U primu ghjornu di ogni mese à 9:00',
      hourly: "À l'iniziu di ogni ora",
      'every-15-minutes': 'Ogni 15 minuti',
      custom: 'Sintassi cron o linguaghju naturale'
    },
    days: {
      '0': 'Dumenica',
      '1': 'Luni',
      '2': 'Marti',
      '3': 'Mercuri',
      '4': 'Ghjovi',
      '5': 'Vennari',
      '6': 'Sàbatu',
      '7': 'Dumenica'
    },
    dayFallback: value => `ghjornu ${value}`,
    everyDayAt: time => `Ogni ghjornu à ${time}`,
    weekdaysAt: time => `I ghjorni di a settimana à ${time}`,
    everyDayOfWeekAt: (day, time) => `Ogni ${day} à ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Ogni mese u ghjornu ${dayOfMonth} à ${time}`,
    topOfHour: "À l'iniziu di ogni ora",
    everyHourAt: minute => `Ogni ora à :${minute}`,
    newCron: 'Cron novu',
    emptyDescNew:
      "Pruvate un prompt per eseguì si nant'à un'espressione cron. OpenAmer l'eseguirà è cunsegnerà i risultati à a destinazione chì scegliete.",
    emptyDescSearch: 'Pruvate una ricerca più larga.',
    emptyTitleNew: 'Nisciunu travagliu prugrammatu per avà',
    emptyTitleSearch: 'Nisciuna currispondenza',
    last: 'Ultima:',
    next: 'Prossima:',
    noRuns: 'Nisciuna corsa per avà',
    manage: 'Gestisce',
    showRuns: 'Mustrà e corse',
    hideRuns: 'Piattà e corse',
    runHistory: 'Storia di e corse',
    actionsFor: title => `Azzioni per ${title}`,
    actionsTitle: 'Azzioni di u travagliu cron',
    resume: 'Riprende cron',
    pause: 'Pausa cron',
    resumeTitle: 'Riprende',
    pauseTitle: 'Pausa',
    triggerNow: 'Attivà avà',
    edit: 'Mudificà cron',
    deleteTitle: 'Supprimà u travagliu cron?',
    deleteDescPrefix: 'Questu cacciarà ',
    deleteDescSuffix: ' definitivamente. Firmarà di scattà subitu.',
    deleting: 'Suppressione...',
    resumed: 'Cron ripresu',
    paused: 'Cron in pausa',
    triggered: 'Cron attivatu',
    deleted: 'Cron supprimatu',
    created: 'Cron creatu',
    updated: 'Cron aghjurnatu',
    failedLoad: 'Fiascu à caricà i travaglii cron',
    failedUpdate: 'Fiascu à aghjurnà u travagliu cron',
    failedTrigger: 'Fiascu à attivà u travagliu cron',
    failedDelete: 'Fiascu à supprimà u travagliu cron',
    failedSave: 'Fiascu à salvà u travagliu cron',
    editTitle: 'Mudificà u travagliu cron',
    createTitle: 'Travagliu cron novu',
    editDesc: "Aghjurnà a prugrammazione, u prompt o a destinazione. I cambiamenti s'applicanu à a prossima corsa.",
    createDesc:
      'Pruvate un prompt per eseguì si automaticamente. Aduprate a sintassi cron o una frase naturale cum\'è "ogni 15 minuti".',
    nameLabel: 'Nome',
    namePlaceholder: 'Briefing di a matina',
    promptLabel: 'Richiesta',
    promptPlaceholder: 'Riassume i mo fili Slack micca letti è mandami i 5 migliori per email...',
    frequencyLabel: 'Frequenza',
    deliverLabel: 'Consegnà à',
    deliverNeedsHomeChannel: 'definite prima un canale di casa',
    modelLabel: 'Mudellu',
    modelDefault: 'Predefinitu (mudellu globale)',
    customScheduleLabel: 'Prugrammazione persunalizata',
    customPlaceholder: '0 9 * * * o weekdays at 9am',
    customHint: 'Espressione cron, o frasi cum\'è "every hour" o "weekdays at 9am".',
    optional: 'Facultativu',
    promptRequired: 'U prompt hè necessariu.',
    promptScheduleRequired: 'U prompt è a prugrammazione sò necessarii.',
    scheduleRequired: 'A prugrammazione hè necessaria.',
    scriptOnlyEditHint: 'Travagliu cù script solu (senza prompt AI). ID di u travagliu:',
    saveChanges: 'Salvà i cambiamenti',
    createAction: 'Creà cron',
    tabs: {
      jobs: 'Travaglii',
      blueprints: 'Prughjetti'
    },
    blueprints: {
      tab: 'Prughjetti',
      startFrom: 'Principià da',
      custom: 'Persunalizatu',
      subtitle: 'Automazioni pronte',
      dialogDesc: 'Riempite i dettagli è prugrammatela.',
      scheduleIt: 'Prugrammatela',
      scheduling: 'Prugrammazione...',
      scheduled: 'Prughjettu prugrammatu',
      loading: 'Caricamentu di i prughjetti...',
      failedLoad: 'Fiascu à caricà i prughjetti',
      emptyTitle: 'Nisciunu prughjettu dispunibule',
      emptyDesc: "Nisciunu prughjettu d'automazione dispunibule nant'à stu servore."
    },
    runOk: 'Va bè',
    runFailed: 'Fiascatu'
  },
  artifacts: {
    search: 'Circà artefatti...',
    refresh: "Rinfrescà l'artefatti",
    refreshing: "Rinfrescamentu di l'artefatti",
    indexing: "Indiciu di l'artefatti di e sessioni recente",
    tabAll: 'Tutti',
    tabImages: 'Imagini',
    tabFiles: 'Fugliali',
    tabLinks: 'Ligami',
    noArtifactsTitle: 'Nisciunu artefattu trovu',
    noArtifactsDesc: "L'imagine generate è l'output di fugliali apparisceranu quì quandu e sessioni i producenu.",
    failedLoad: "L'artefatti ùn ani micca pussutu caricà si",
    openFailed: "L'apertura hè fallita",
    itemsImage: 'imagine',
    itemsLink: 'ligami',
    itemsFile: 'fugliali',
    itemsGeneric: 'elementi',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} di ${total}`,
    goToPage: (itemLabel, page) => `Andà à ${itemLabel} pagina ${page}`,
    colTitleLink: 'Titulu di u ligame',
    colTitleFile: 'Nome',
    colTitleDefault: 'Titulu / nome',
    colLocationLink: 'URL',
    colLocationFile: 'Camminu',
    colLocationDefault: 'Locu',
    colSession: 'Sessione',
    kindImage: 'imagine',
    kindFile: 'fugliale',
    kindLink: 'ligame',
    chat: 'Conversazione',
    copyUrl: "Cupià l'URL",
    copyPath: 'Cupià u camminu'
  },
  sidebar: {
    nav: {
      'new-session': 'Sessione nova',
      skills: 'Capacità',
      messaging: 'Messaghji',
      artifacts: 'Artefatti'
    },
    searchAria: 'Circà in e sessioni',
    searchPlaceholder: 'Circà in e sessioni…',
    clearSearch: 'Svuotà a ricerca',
    noMatch: query => `Nisciuna sessione currisponde à “${query}”.`,
    results: 'Risultati',
    pinned: 'Appuntate',
    sessions: 'Sessioni',
    cronJobs: 'Travaglii cron',
    groupAriaGrouped: 'Mustrà e sessioni in una lista sola',
    groupAriaUngrouped: 'Raggruppà e sessioni per spaziu di travagliu',
    showProjects: 'Mustrà i prugetti',
    showSessions: 'Mustrà e sessioni',
    groupTitleGrouped: 'Disraggruppà e sessioni',
    groupTitleUngrouped: 'Raggruppà per spaziu di travagliu',
    allPinned: 'Tuttu quì hè appuntatu. Disappuntate una conversazione per a mustrà in e recente.',
    shiftClickHint: "Shift-clic nant'à una conversazione per l'appuntà",
    noWorkspace: 'Nisciunu spaziu di travagliu',
    noProject: 'Nisciunu prugettu',
    projectEmpty: 'Nisciuna sessione per avà',
    noSessions: 'Nisciuna sessione per avà',
    projects: {
      sectionLabel: 'Prugetti',
      newButton: 'Prugettu novu',
      createTitle: 'Prugettu novu',
      createDesc: 'Numinate un spaziu di travagliu è aghjunghjite una o più cartule.',
      renameTitle: 'Rinuminà u prugettu',
      addFolderTitle: 'Aghjunghje una cartula',
      namePlaceholder: 'per esempiu Skunkworks',
      foldersLabel: 'Cartule',
      ideaLabel: 'Pensata',
      ideaPlaceholder: 'Di chì tratta stu prugettu? (salvatu in IDEA.md)',
      ideaGenerate: "Generà un'idea",
      ideaGenerating: 'Generazione…',
      ideaShuffle: 'Cambià i mudelli',
      noFolders: 'Nisciuna cartula aghjunta per avà.',
      addFolder: 'Aghjunghje una cartula',
      primaryBadge: 'principale',
      removeFolder: 'Caccià',
      create: 'Creà',
      menu: 'Azzioni di u prugettu',
      menuRename: 'Rinuminà',
      menuAppearance: 'Aspettu',
      noColor: 'Nisciunu culore',
      menuAddFolder: 'Aghjunghje una cartula',
      menuSetActive: 'Mette attivu',
      menuDelete: 'Supprimà',
      reveal: 'Mustrà in a cartula',
      copyPath: 'Cupià u camminu',
      removeFromSidebar: 'Piattà da a barra laterale',
      createFailed: 'Ùn hè micca pussutu creà u prugettu',
      staleBackend:
        'Aghjurnate u servore OpenAmer per creà prugetti — u vostru servore hè più vechju chè sta app (Parametri → Aghjurnamenti → Servore).',
      deleteConfirm:
        "Questu caccia u prugettu salvatu da OpenAmer. I fugliali, i repository git è l'arburi di travagliu ferma intatti.",
      startWork: 'Arbure di travagliu novu',
      newWorktreeTitle: 'Arbure di travagliu novu',
      newWorktreeDesc: "Numinate a branca per st'arbure di travagliu.",
      branchPlaceholder: 'per esempiu my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Circà branche…',
      baseBranchNone: 'Nisciuna branca trovata',
      startWorkFailed: "Ùn hè micca pussutu creà l'arbure di travagliu",
      convertBranch: 'Cunvertisce una branca…',
      convertBranchTitle: 'Cunvertisce una branca',
      convertBranchDesc: 'Apre e branche digià estratte, o creà un arbure di travagliu per una branca libera.',
      convertBranchPlaceholder: 'Circà branche…',
      convertBranchInstead: 'Cunvertisce una branca esistente',
      branchOpenExisting: 'apre',
      branchSwitchHome: 'cambià casa',
      branchCreateWorktree: 'arbure di travagliu novu',
      branchesLoading: 'Caricamentu di e branche…',
      noBranches: 'Nisciuna branca trovata',
      removeWorktree: "Caccià l'arbure di travagliu",
      removeWorktreeFailed: "Ùn hè micca pussutu caccià l'arbure di travagliu (cambiamenti micca cummessi?)",
      removeWorktreeConfirm:
        "Caccià lu da git (supprime a cartula di l'arbure; a branca ferma), o piattà solu a corsia da a barra laterale è lascià l'arbure nant'à u discu.",
      removeWorktreeDirty:
        "St'arbure di travagliu hà cambiamenti micca cummessi. Caccià lu à forza (scarta quelli cambiamenti), o piattà a corsia è u guardà nant'à u discu.",
      forceRemove: 'Caccià à forza',
      enter: label => `Apre ${label}`,
      reorder: label => `Riurdinà ${label}`,
      toggle: label => `Cambià e sessioni ${label}`,
      back: 'Tutti i prugetti'
    },
    newSessionIn: label => `Sessione nova in ${label}`,
    showMoreIn: (count, label) => `Mustrà ${count} d'altri in ${label}`,
    loading: 'Caricamentu…',
    loadMore: "Caricà d'altri",
    loadCount: step => `Caricà ${step} d'altri`,
    row: {
      pin: 'Appuntà',
      unpin: 'Disappuntà',
      copyId: "Cupià l'ID",
      export: 'Esportà',
      branchFrom: 'Branca',
      rename: 'Rinuminà',
      archive: 'Archivià',
      newWindow: 'Finestra nova',
      hideTabBar: 'Piattà a barra di e tavule',
      openInNewTab: 'Apre in una tavula nova',
      openInSplit: 'Apre in spaccatura',
      copyIdFailed: "Ùn hè micca pussutu cupià l'ID di a sessione",
      actionsFor: title => `Azzioni per ${title}`,
      sessionActions: 'Azzioni di a sessione',
      sessionRunning: 'Sessione in corsa',
      needsInput: 'Hà bisognu di a vostra risposta',
      waitingForAnswer: 'Aspettà a vostra risposta',
      finishedUnread: 'Finita — micca letta',
      backgroundRunning: 'Compitu di fondo in corsa',
      handoffOrigin: platform => `Trasferitu da ${platform}`,
      ownedByProfile: profile => `Prufilu: ${profile}`,
      renamed: 'Rinuminatu',
      renameFailed: 'A rinuminazione hè fallita',
      renameTitle: 'Rinuminà a sessione',
      renameDesc: 'Dà à sta conversazione un titulu memorabile. Lasciate vodu per sguassà.',
      untitledPlaceholder: 'Sessione senza titulu',
      untitledChat: id => `Conversazione ${id}`,
      ageNow: 'avà',
      ageDay: 'g',
      ageHour: 'ora',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Più prestu oghje',
      yesterday: 'Eri',
      thisWeek: 'Più prestu sta settimana',
      lastWeek: 'A settimana passata',
      thisMonth: 'Più prestu stu mese'
    }
  },
  composer: {
    message: 'Messaghju',
    wakingProfile: profile => `Sveglia ${profile}…`,
    placeholderStarting: "Avviu d'OpenAmer...",
    placeholderReconnecting: 'Ricunnessione à OpenAmer…',
    placeholderFollowUp: 'Mandà un seguitamentu',
    newSessionPlaceholders: [
      'Cosa custruimu?',
      'Dà un travagliu à OpenAmer',
      'Cosa avete in mente?',
      'Descrivite ciò chì vi serve',
      'Cosa duvemu affruntà?',
      'Dumandate qualsiasi cosa',
      'Principiate cù un ughjettu'
    ],
    followUpPlaceholders: [
      'Mandà un seguitamentu',
      'Aghjunghje più cuntestu',
      'Raffinà a dumanda',
      'Cosa avà?',
      'Cuntinuà',
      'Andà più luntanu',
      'Aghjustà o cuntinuà'
    ],
    startVoice: 'Principià una conversazione voce',
    queueMessage: 'Mette u messaghju in coda',
    steer: 'Guidà a corsa attuale',
    stop: 'Firmà',
    send: 'Mandà',
    speaking: 'Parlà',
    transcribing: 'Trascrizione',
    thinking: 'Pensà',
    muted: 'Silenziatu',
    listening: 'Ascultà',
    muteMic: 'Silenzià u microfunu',
    unmuteMic: 'Riattivà u microfunu',
    stopListening: "Firmà d'ascultà è mandà",
    stopShort: 'Firmà',
    endConversation: 'Finisce a conversazione voce',
    endShort: 'Fine',
    stopDictation: 'Firmà a dettatura',
    transcribingDictation: 'Trascrizione di a dettatura',
    voiceDictation: 'Dettatura voce',
    speakReplies: 'Leghje e risposte à voce alta',
    stopSpeakingReplies: 'Firmà di leghje e risposte à voce alta',
    lookupLoading: 'Circà…',
    lookupNoMatches: 'Nisciuna currispondenza.',
    lookupTry: 'Pruvate',
    lookupOr: 'o',
    commonCommands: 'Cumandi cumuni',
    hotkeys: 'Scurzatoi',
    helpFooter: 'apre u pannellu sanu · backspace caccia',
    commandDescs: {
      '/help': 'lista sana di cumandi + scurzatoi',
      '/clear': 'principià una sessione nova',
      '/resume': 'ripiglià una sessione precedente',
      '/details': 'cuntrollà u livellu di dettagliu di a trascrizione',
      '/copy': "cupià a selezzione o l'ultimu messaghju di l'assistente",
      '/quit': 'esce da openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'riferisce fugliali, cartule, urls, git',
      'composer.slash': 'paletta di cumandi cù /',
      'composer.help': 'stu aiutu rapidu (cancellà per caccià)',
      'composer.sendNewline': 'mandà · Shift+Enter per una linea nova',
      'composer.sendQueued': 'mandà u turnu siguente in coda',
      'keybinds.openPanel': 'tutti i scurzatoi di tastiera',
      'composer.cancel': 'chjudà u popover · annullà a corsa',
      'composer.history': 'fà girà u popover / a storia'
    },
    attachUrlTitle: 'Attachjа una URL',
    attachUrlDesc: "OpenAmer piglierà a pagina è l'includerà cum'è cuntestu per stu turnu.",
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: "Includite l'URL sana, per esempiu ",
    attach: 'Attachjа',
    queued: count => `${count} in coda`,
    queuedPaused: count => `${count} in coda — in pausa`,
    attachmentOnly: 'Turnu cù attachment solu',
    emptyTurn: 'Turnu vodu',
    attachments: count => `${count} allegatu${count === 1 ? '' : 's'}`,
    editingInComposer: 'Mudifica in u redattore',
    editingQueuedInComposer: 'Mudifica di un turnu in coda in u redattore',
    queueEdit: 'Mudificà',
    queueSendNext: 'Siguente',
    queueSend: 'Mandà',
    queueDelete: 'Supprimà',
    queueResume: 'Riprende',
    queueResumeTip: "In pausa per Firmà — ripiglià l'invii di i turni in coda",
    queueStuckTitle: 'Messaghju in coda micca mandatu',
    queueStuckBody: "Un turnu in coda hà continuatu à fallisce l'inviu. Hè sempre in coda — pruvate à u mandà torna.",
    previewUnavailable: 'Anteprima micca dispunibule',
    previewLabel: label => `Anteprima ${label}`,
    couldNotPreview: label => `Ùn hè micca pussutu fà l'anteprima di ${label}`,
    removeAttachment: label => `Caccià ${label}`,
    dictating: 'Dettatura',
    preparingAudio: "Preparazione di l'audio",
    speakingResponse: 'Risposta à voce',
    readingAloud: 'Lettura à voce alta',
    themeSuggestions: 'Suggerimenti di tema di u Desktop',
    noMatchingThemes: 'Nisciunu tema currispondente.',
    themeTryPre: 'Pruvate ',
    themeTryPost: '.',
    attachLabel: 'Attachjа',
    files: 'Fugliali…',
    folder: 'Cartula…',
    images: 'Imagini…',
    pasteImage: "Incollà un'imagine",
    url: 'URL…',
    promptSnippets: 'Frammenti di prompt…',
    tipPre: 'Cunsigliu: scrivite ',
    tipPost: ' per riferisce fugliali in linea.',
    snippetsTitle: 'Frammenti di prompt',
    snippetsDesc: "Sceglite un prompt d'iniziu da mette in u redattore.",
    dropFiles: 'Lasciate cascà fugliali per attachjà li',
    dropSession: 'Lasciate cascà per ligà sta conversazione',
    snippets: {
      codeReview: {
        label: 'Rivisione di u codice',
        description: 'Audità u cambiamentu attuale per regressioni, casi trascurati è teste mancanti.',
        text: 'Rivisità questu per bug, regressioni è teste mancanti.'
      },
      implementationPlan: {
        label: "Pianu d'implementazione",
        description: 'Abbozzà un approcciu prima di tuccà u codice per chì u diff ferma focu.',
        text: "Fate un pianu d'implementazione concisu prima di cambià u codice."
      },
      explainThis: {
        label: 'Spiegà questu',
        description: 'Spiegà cumu funziona u codice sceltu è ligà à i fugliali chjave.',
        text: 'Spiegatemi cumu funziona questu è indicatemi i fugliali chjave.'
      }
    },
    promptLab: {
      title: 'Laboratoriu di prompt',
      description: 'Circà, navigà per tema, o salvà i vostri prompt.',
      searchPlaceholder: 'Truvà prompt',
      saved: 'Prompt salvati',
      savedEmpty: 'Nisun prompt salvatu per avà',
      topicsTitle: 'Temi',
      showLess: 'Mustrà menu',
      showMore: 'Mustrà più',
      filterAll: 'Tutti',
      filterCore: 'OpenAmer',
      filterOwn: 'I mei',
      empty: 'Nisun prompt currisponde',
      emptyHint: 'Sceglite un altru tema o sguassate a ricerca.',
      newPrompt: 'Novu prompt',
      newPromptTitle: 'Titulu',
      newPromptBody: 'Testu di prompt cù [segnaposti]',
      savePrompt: 'Salvà prompt',
      cancelPrompt: 'Annullà',
      bookmark: 'Marcà prompt',
      unsavePrompt: 'Supprimà u marcatore',
      removePrompt: 'Supprimà prompt',
      suggestedByCore: 'Suggeritu da OpenAmer',
      createdByYou: 'Creatu da voi',
      insertHint: "nantu à un prompt l'inserisce in u compositore",
      topics: {
        analyze: 'Analizà',
        ask: 'Dumandà',
        assist: 'Assiste',
        followUp: 'Seguitu',
        code: 'Codice',
        create: 'Crea',
        edit: 'Modificà',
        learn: 'Amparà',
        optimize: 'Ottimizà',
        personalize: 'Personalizà',
        prepare: 'Preparà',
        troubleshoot: 'Diagnosticà'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "Paragona l'analisi assistita da l'IA cù l'analisi manuale per [purpose]: punti forti, punti cecu, è quale metudu hè megliu per quale casu.",
          title: "Paragona l'IA cù l'analisi manuale"
        },
        'compare-options': {
          body: 'Elenca i pro è i contra di [Option A] è [Option B] per [project] secondu i listessi criteri, poi ricumanda unu cù u mutivu.',
          title: "Pesa l'opzioni A è B"
        },
        'compare-history': {
          body: 'Paragona cumu [projects or approaches] sò andati in [time range] è estrai e lezioni chì valenu sempre.',
          title: 'Paragona e prestazioni passate'
        },
        'summarize-differences': {
          body: 'Riassume e differenze chjave trà [tool 1] è [tool 2] per [use case] in una tabella: capacità, costu, sforzu, risicu.',
          title: "Riassume e differenze trà l'arnesi"
        },
        'root-cause': {
          body: "Analizza [symptom] è separa a causa radicale da l'effettu secundariu. Per ogni ipotesi, indica a verifica chì a falsificherebbe.",
          title: 'Separa a causa da u sintumu'
        },
        'measure-claim': {
          body: 'A mo affermazione hè [claim]. Definisci a misura esatta chì a pruvaria o a smentaria, poi eseguila è riporta u numeru.',
          title: "Trasforma un'affermazione in una misura"
        },
        'clarify-scope': {
          body: 'Prima di implementà [task], dumandami e cinque dumande chì e so risposte cambierebbenu u più u disignu.',
          title: 'Chjarisci prima di custruì'
        },
        'challenge-assumptions': {
          body: "Elencu ogni ipotesi ch'è stu pianu face nantu à [area]. Marcà chì sò verificate è chì sò supposti.",
          title: "Mustrà l'ipotesi nascoste"
        },
        'whats-missing': {
          body: "Chì manca quì per dì [goal] finitu? Numinà separatamente i lacune in prove, test, documentazione è trattamentu di l'errori.",
          title: 'Chì manca ancora'
        },
        'decision-record': {
          body: "Scrive un breve registru di decisione per [decision]: contestu, opzioni cunsiderate, scelta, cunsiquenze, è ciò chì l'annullerebbe.",
          title: 'Scrive un registru di decisione'
        },
        'second-opinion': {
          body: "Agisce cum'è un rivisore scetticu di [plan or code]. Induve scommetteresti chì si rompe per primu, è chì hè a più bassu custu contr'à quessu?",
          title: 'Piglià un secondu parè'
        },
        'plan-my-day': {
          body: "Ordina u travagliu ancu apertu in stu prugettu per impattu è scegli e trè cose ch'eu duveria fà oghji, cù a ragione per ognuna.",
          title: 'Pianificà a mea ghjornata'
        },
        'summarize-thread': {
          body: 'Riassume sta cunversazione: decisioni prese, dumande aperte, è ciò chì succede dopu. Tienila sottu à 150 parole.',
          title: 'Riassume stu filu'
        },
        'draft-reply': {
          body: "Scrivi una risposta à [message] in a mea voce: curta, fattuale, senza imbottitura. Numinà l'unica cosa ch'eu ancoru aghju bisognu da elli.",
          title: 'Scrivi una risposta'
        },
        checklist: {
          body: 'Trasforma [goal] in una lista di cuntrullu ordinata cù un passu di verificazione per elementu, cusì nunda pò esse marcatu finitu senza prove.',
          title: 'Trasforma questu in una lista di cuntrullu'
        },
        'meeting-notes': {
          body: 'Trasforma ste note in azioni cù un assignatariu è un passu prossimu, poi elenca ciò chì hè ancora indecisu.',
          title: 'Note in azioni'
        },
        'resume-work': {
          body: 'Leggi u statu attuale di stu prugettu è dì mi esattamente induve ci sòmmu fermati, ciò chì hè verificatu, è u prossimu passu unicu.',
          title: 'Riprendi induve ci sòmmu fermati'
        },
        'find-open-todos': {
          body: "Cerca in stu prugettu TODO, FIXME è i cammini di codice à mezza strada, poi ordinali per rischiu s'elli sò lasciati cusì.",
          title: 'Trova i capi aperti'
        },
        'recap-session': {
          body: "Fà u ricap di l'ultima sessione nantu à [topic]: ciò chì hè cambiatu ndiscu, ciò chì hè statu solu affermatu, è ciò chì hè ancora da pruvà.",
          title: "Ricap di l'ultima sessione"
        },
        'catch-up-changes': {
          body: 'Mustrami ciò chì hè cambiatu in stu repositoriu dapoi [date or commit] è separa i cambiamenti di cumportamentu da i rifattori è a furmatura.',
          title: "Mettersi à jour cull'à i cambiamenti"
        },
        'restore-context': {
          body: 'Ricostruisce u mo contestu per [task] à partir di u repositoriu è di e note: cosa face, comu hè testatu, è indu so di solitu si rompe.',
          title: 'Ristabilisce u mo contestu'
        },
        'code-review': {
          body: 'Rivedi u cambiamentu attuale per regressions, casi limite persi è testi mancanti. Presenta i risultati per gravità, cù u file è a linea.',
          title: 'Revisione di u codici'
        },
        'implementation-plan': {
          body: "Scrivi un pianu d'implementazione brevu prima di toccà u codici: i file, l'ordine di i cambiamenti, i rischi, è comu hè verificatu ogni passu.",
          title: "Pianu d'implementazione"
        },
        'explain-this': {
          body: "Spiega cumu funziona questu è indicami i file chjave: u puntu d'entrata, u flussu di i dati, è a parte micca ovvia.",
          title: 'Spiega stu codici'
        },
        'write-tests': {
          body: "Scrivi i testi chì mancano à stu cambiamentu, inchiusu unu chì falla prima di a correzione. Eseguili è mustra l'output.",
          title: 'Scrivi i testi mancanti'
        },
        'find-bug': {
          body: 'Trova u mutivu di [symptom]. Formulate una ipotesi à volta, pruova o refuta cù una misurazione, è solu tandu cambia u codici.',
          title: 'Trova u bug'
        },
        'tighten-diff': {
          body: 'Riduci stu cambiamentu à u diff più chjucu chì risolve u prublema. Elenca ciò chì lasceresti fora è perchè.',
          title: 'Mantieni u diff chjucu'
        },
        'scaffold-feature': {
          body: "Genera [feature] da capu à capu: mudellu di dati, puntu d'entrata, testi è documentazione. Nomi ogni file chì crei.",
          title: 'Genera una funzionalità'
        },
        'write-readme': {
          body: "Scrivi un README per stu prugettu: cosa face, comu l'esegue, comu verificà chì funziona, è i limiti cunnisciuti.",
          title: 'Scrivi u README'
        },
        'api-endpoint': {
          body: "Aghjungi un endpoint per [resource]: a rotta, a validazione, i casi d'errore è un testu per casu. Segui i schemi esistenti.",
          title: 'Aghjungi un endpoint'
        },
        'ui-component': {
          body: "Costruisci [component] cù i primitivi esistenti: stadi per caricamentu, vacu, errore è pienu, più l'accessu cù a tastiera.",
          title: 'Costruisci un componentu UI'
        },
        'sample-data': {
          body: "Genera dati d'esempi realistici per [entity]: 20 righe chì mettonu à prova i casi limite chì a UI deve sopravvive.",
          title: "Genera dati d'esempi"
        },
        'rename-across': {
          body: 'Rinnumina [old name] in [new name] in ogni locu indu hè usatu, compresi i testi, a documentazione è a cunfigurazione. Mostra a lista prima di edità.',
          title: 'Rinnumina in tuttu u codice'
        },
        'extract-function': {
          body: 'Estrai [block] in una funzione cù un nome è un test. Mantieni u cumportamentu identicu è spiega perchè u nome hè giustu.',
          title: 'Estrai una funzione'
        },
        'migrate-api': {
          body: 'Migra [call site] versu [new API]. Elencu ogni differenza di cumportamentu è copre ciascuna cù un test.',
          title: 'Migra versu a nova API'
        },
        'update-deps': {
          body: "Aghjorna [dependency] à a versione compatibile più recente, esegue i controlli, è referma ciò chì hè rotto cù u diff chì l'hà riparatu.",
          title: 'Aghjorna e dipendenze'
        },
        'format-pass': {
          body: "Esegue u furmatore nantu à [path] cum'è un commit separatu, cusì chì a prossima modifica vera sia leggibile. Pruvà chì u diff hè solu furmattazione.",
          title: 'Passata di solu furmattazione'
        },
        'tour-codebase': {
          body: 'Fà mi un turu di lettura di stu codice: i cinque file chì u spieganu u più, in u ordine giustu, cù una frasa per ognunu.',
          title: 'Fà un turu di u codice'
        },
        'teach-concept': {
          body: 'Insegna mi [concept] partendu da ciò chì sò digjà à sapè nantu à [related thing], cù un esempiu travagliatu è una trappula.',
          title: 'Insegna mi u cuncettu'
        },
        'trace-dataflow': {
          body: 'Segui [value] da indu entra in u sistema finindu indu hè memorizatu è visualizatu. Nomi ogni passu cù u file è a funzione.',
          title: 'Segui u flussu di i dati'
        },
        'quiz-me': {
          body: 'Interroga mi nantu à [topic] cù cinque dumande chì divintanu più difficulti, poi spiega quelli chì sbagliu.',
          title: 'Interroga mi'
        },
        'reading-list': {
          body: 'Dà mi una lista di lettura breve nantu à [topic]: e fonti primarie prima, per ognuna ciò chì risponde è ciò chì ùn risponde micca.',
          title: 'Prepara una lista di lettura'
        },
        'profile-hotpath': {
          body: "Profila [path or function] è nomi i tre costi più alti cù i numeri. Ùn cambià nunda fin'à chì a misura ùn hè ripetuta.",
          title: 'Profila u percorsu caldu'
        },
        'reduce-tokens': {
          body: 'Riduci u costu in token di [prompt or request] à a mità senza perde e parti chì cambianu a risposta. Mostra u prima è u dopu.',
          title: 'Riduci u costu in token'
        },
        'cache-plan': {
          body: "Progetta a cache per [call]: a chiave, l'invalidazione, u rischiu di dati vecchi è u test chì pruova chì una lettura vecchia ùn pò accade micca.",
          title: 'Aghjunghe una cache'
        },
        'query-tuning': {
          body: "Rende [query] più veloce è mostra u pianu prima è dopu. S'ellu u pianu ùn cambia micca, dillo è fermate.",
          title: 'Affina a query'
        },
        'bundle-size': {
          body: "Spiega ciò ch'hà fattu [bundle] cresce di [size] è eliminallu senza cambià u cumportamentu. Pruva a differenza di dimensione.",
          title: 'Riduci u bundle'
        },
        'set-tone': {
          body: 'Da quì in poi rispondi in [tone, p.es. direttu è curtu]. Mantieni u codice è i commit in inglese.',
          title: 'Imposta u tonu'
        },
        'set-format': {
          body: "Rispondi cù u risultatu prima, poi à u più trè linee d'appoghju. Nunda preambulu, nunda riassuntu à a fine.",
          title: 'Imposta u furmatu di a risposta'
        },
        'define-boundaries': {
          body: 'Ricorda queste regule per stu prugettu: sempre [fà questu], mai [fà quellu]. Applicale senza richiedere di novu.',
          title: 'Definisci u fà è u non fà'
        },
        'remember-context': {
          body: "Guarda stu cum'è contestu durabile: [fattu]. Usalu in sessioni future senza richiedere.",
          title: 'Ricorda stu contestu'
        },
        'explain-my-style': {
          body: 'Leggi i mei ultimi missaghji è descrivi u mo stile di travaglio in cinque punti, poi dimmi ciò chì devi cambià per adattàrcilu.',
          title: 'Leggi u mo stile'
        },
        'release-checklist': {
          body: "Scrivi a lista di verifiche di a publicazione per [version]: ciò ch'è verificatu, ciò ch'esce, ciò ch'è annunziatu è u trigger di rollback.",
          title: 'Lista di verifiche di a publicazione'
        },
        'migration-plan': {
          body: "Scrivi u pianu di migrazione per [change]: ordine di i passi, ciò ch'è pò eseguitu dò volte in sicurezza è cumu verificà ogni stadiu.",
          title: 'Pianu di migrazione'
        },
        'test-plan': {
          body: "Scrivi u pianu di test per [feature]: i casi ch'importanu, un test per casu, è quale scriveresti prima.",
          title: 'Pianu di test'
        },
        'risk-register': {
          body: 'Elenca i rischi di [plan] cù probabilità, impattu è u segnale più bonu è più prestu per ognunu.',
          title: 'Registru di i rischi'
        },
        'rollback-plan': {
          body: "Scrivi u pianu di rollback per [change]: i passi esatti per rinnvià, i dati da cunservà è cumu pruvà ch'u rollback hà funzionatu.",
          title: 'Pianu di rollback'
        },
        'debug-repro': {
          body: "Custruisci a più chjuca riproduzione di [bug] è mustra ch'ella fallisce. Nisuna correzione prima ch'è a riproduzione ùn sia affidabile.",
          title: 'Custruisci una riproduzione'
        },
        'read-stacktrace': {
          body: 'Leghji sta traccia di pila, noma u primu quadru chì hè nostru, è dì in quale statu era u codice in quellu mumentu.',
          title: 'Leghji a traccia di pila'
        },
        'flaky-test': {
          body: "Scupri perchè [test] hè instabile: hè u tempu, u statu spartutu o l'ambiente? Raporta e prove, po correggi a causa.",
          title: 'Duma un test instabile'
        },
        'env-diff': {
          body: "Paraguna l'ambiente induve [thing] funziona cù quellu induve fallisce: versioni, cammini, variabili d'ambiente, permessi.",
          title: "Paraguna l'ambienti"
        },
        'recover-state': {
          body: 'Stu statu hè ruttu: [symptom]. Determina ciò chì hè sempre intactu, fanne una copia, po ripara cù un passu verificabile à a volta.',
          title: 'Ricupera un statu ruttu'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agenti',
    background: count => `${count} in u fondo`,
    subagents: count => `${count} Subagente${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Compiti ${done}/${total}`,
    running: 'In corsa',
    stop: 'Firmà',
    dismiss: 'Caccià',
    exit: code => `esce ${code}`,
    coding: {
      title: 'Arbure di travagliu',
      noBranch: 'Nisciuna branca',
      detached: 'distaccatu',
      clean: 'Pulitu',
      changed: count => `${count} cambiati`,
      ahead: count => `${count} in avanti`,
      behind: count => `${count} in daretu`,
      review: 'Rivisione',
      close: 'Chjudà',
      openChanges: 'Apre i cambiamenti',
      openFile: 'Apre u fugliale',
      stage: 'Preparà',
      unstage: 'Dispreparà',
      stageAll: 'Preparà tuttu',
      viewAsTree: "Vede cum'è arbure",
      viewAsList: "Vede cum'è lista",
      revert: 'Risturà',
      revertAll: 'Risturà tuttu',
      revertConfirm:
        'Scartà i cambiamenti à stu fugliale è u risturà à u statu cummessu? Questu ùn pò micca esse annullatu.',
      revertAllConfirm:
        'Scartà ogni cambiamentu è risturà i fugliali à u statu cummessu? Questu ùn pò micca esse annullatu.',
      staged: 'Preparatu',
      noChanges: 'Nisciunu cambiamentu',
      notRepo: 'Micca un repository git',
      noDiff: 'Nisciunu diff da mustrà',
      scopeUncommitted: 'Micca cummessu',
      scopeBranch: 'Branca',
      scopeLastTurn: 'Ultimu turnu',
      commit: 'Cummette',
      commitAndPush: 'Cummette è invià',
      commitPlaceholder: 'Messaghju (⌘↵ per cummette)',
      generateCommitMessage: 'Generà un messaghju di cummissura',
      stopGenerating: 'Firmà a generazione',
      createPr: 'Creà una PR',
      openPr: 'Apre a PR',
      ghMissing: 'Installate a CLI GitHub (gh) è cunnettate vi per apre PR',
      agentShip: "Dumandà à OpenAmer d'apre a PR",
      agentShipPrompt:
        'Rivisità i cambiamenti attuali, cummetteli cù un messaghju conventional-commit chjaru, inviate a branca è aprite una pull request.',
      newBranch: 'Branca nova',
      branchOffFrom: base => `Branca nova da ${base}`,
      switchTo: branch => `Passà à ${branch}`,
      switchFailed: branch => `Ùn hè micca pussutu passà à ${branch}`,
      worktrees: 'Arburi di travagliu'
    }
  },
  updates: {
    stages: {
      idle: 'Preparazione…',
      prepare: 'Preparazione…',
      fetch: 'Scaricamentu…',
      pull: 'Quasi ci simu…',
      pydeps: 'Finiscina…',
      update: "Aghjurnamentu d'OpenAmer…",
      rebuild: "Ricustruzione di l'app di u Desktop…",
      restart: "Riavviu d'OpenAmer…",
      done: 'Aghjurnamentu compiu',
      manual: 'Aghjurnà da u vostru terminale',
      guiSkew: "Aghjurnà l'app di u Desktop",
      error: 'Aghjurnamentu in pausa'
    },
    checking: 'Circà aghjurnamenti…',
    checkFailedTitle: "Ùn hè micca pussutu verificà l'aghjurnamenti",
    tryAgain: 'Ripruvate',
    notAvailableTitle: 'Aghjurnamentu micca dispunibule',
    unsupportedMessage: "Sta versione d'OpenAmer ùn pò micca aghjurnà si da l'internu di l'app.",
    connectionRetry: 'Verificate a vostra cunnessione è ripruvate.',
    latestBody: 'Avete a versione più recente.',
    latestBodyBackend: 'U servore hà a versione più recente.',
    allSetTitle: 'Tutto hè prontu',
    availableTitle: 'Aghjurnamentu novu dispunibule',
    availableBody: "Una versione nova d'OpenAmer hè pronta da installà.",
    availableTitleBackend: 'Aghjurnamentu di u servore dispunibule',
    availableBodyBackend: 'Una versione più nova di u servore OpenAmer cunnettatu hè pronta da installà.',
    availableBodyNoChangelog:
      "Una versione più nova hè pronta. E note di a versione ùn sò micca dispunibule per stu tipu d'installazione.",
    updateNow: 'Aghjurnà avà',
    maybeLater: 'Forse più tardi',
    moreChanges: count => `+ ${count} more change${count === 1 ? '' : 's'} inclusi.`,
    manualTitle: 'Aghjurnà da u vostru terminale',
    manualBody:
      "Avete installatu OpenAmer da a linea di cumandu, dunque l'aghjurnamenti esecutanu quì ancu. Incollate questu in u vostru terminale:",
    manualPickedUp: "OpenAmer piglierà a versione nova a a prossima volta chì l'avviate.",
    guiSkewTitle: "Aghjurnà l'app di u Desktop",
    guiSkewBody:
      "U servore hè statu aghjurnatu, ma u pacchettu di st'app di u Desktop ùn hè micca cambiatu. Aghjurnate o reinstallate l'app di u Desktop OpenAmer (u vostru AppImage / .deb / .rpm) per allinià.",
    copy: 'Cupià',
    copied: 'Cupiata',
    done: 'Fattu',
    applyingBody:
      "L'aghjurnatore d'OpenAmer piglia u so propiu finestra è riapre OpenAmer automaticamente quandu hè fattu. Per piacè ùn riaprite micca OpenAmer da per voi mentre l'aghjurnamentu.",
    applyingBodyBackend:
      "U servore remotu applica l'aghjurnamentu è riavvierà. OpenAmer si ricunnerà automaticamente quandu hè torna.",
    applyingClose: "Sta finestra si chjuderà mentre l'aghjurnamentu corre, po OpenAmer si riapre da per ellu.",
    errorTitle: "L'aghjurnamentu ùn hè micca finitu",
    errorBody: 'Nisun prublema — nunda ùn hè statu persu. Pudete ripruvà avà.',
    notNow: 'Micca avà',
    applyStatus: {
      preparing: 'Aghjurnamentu di u servore…',
      pulling: 'Servore in aghjurnamentu…',
      restarting: "Servore in riavviu per carricà l'aghjurnamentu…",
      notAvailable: 'Aghjurnamentu micca dispunibule per stu servore.',
      failed: "L'aghjurnamentu di u servore hè fiascatu.",
      noReturn:
        "U servore ùn hè micca vultatu in linea. L'aghjurnamentu pò micca esse compiu — verificate l'ospite di u servore."
    },
    appErrors: {
      updateLocked:
        "Aghjurnamentu annullatu: un'altra finestra d'OpenAmer o un terminale chì esegue openamer tene st'installazione aperta. Chjudatela è ripruvate.",
      updateFailed: "L'aghjurnamentu ùn hè micca compiu. Nisun prublema — nunda ùn hè statu persu. Pudete ripruvà avà."
    }
  },
  install: {
    stageStates: {
      pending: 'In attesa',
      running: 'Installazione',
      succeeded: 'Fattu',
      skipped: 'Saltatu',
      failed: 'Fiascatu'
    },
    oneTimeTitle: "OpenAmer hà bisognu di un'installazione una volta",
    unsupportedDesc: platform =>
      `L'installazione automatica à u primu avviu ùn hè ancu dispunibule nant'à ${platform}. Aprite Terminale è eseguite u cumandu sottu, po rilancate sta app. L'avvii siguenti salteranu stu passu.`,
    installCommand: "Cumandu d'installazione",
    copyCommand: 'Cupià u cumandu',
    viewDocs: "Vede i documenti d'installazione",
    installTo: "S'installerà in",
    retryAfterRun: "L'aghju eseguitu -- ripruvà",
    setupChoiceTitle: 'Cunfigurà OpenAmer Desktop',
    setupChoiceDesc:
      "Cunnettate sta app à un gateway OpenAmer chì eseguite digià, o installate OpenAmer lucalmente nant'à stu computer.",
    connectExistingTitle: 'Cunnettà si à un OpenAmer esistente',
    connectExistingShort: "Cunnettà l'esistente",
    connectExistingDesc:
      'Aduprate un servore remotu cù un token di sessione o a cunnessione di u navigatore. Nisciuna installazione lucale principierà.',
    installLocalTitle: 'Installà OpenAmer lucalmente',
    installLocalDesc: "Scaricà OpenAmer, creà u so ambiente Python è eseguì u servore nant'à stu computer.",
    localStartUnavailable:
      "L'installazione lucale ùn hà micca pussutu principià. Riavviate OpenAmer Desktop è ripruvate.",
    remoteSetupTitle: 'Cunnettà si à un OpenAmer esistente',
    remoteSetupDesc:
      "Inserite l'URL di u vostru gateway. OpenAmer Desktop rileverà s'ellu hà bisognu di un token o di a cunnessione di u navigatore.",
    remoteUrlTitle: 'URL di u gateway',
    remoteUrlDesc: "Aduprate l'URL di basa di u gateway OpenAmer, cumpresu https:// quandu hè remotu.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: "Rilevazione di l'autentificazione di u gateway...",
    probeError: 'Ùn hè micca pussutu ghjunghje à quellu gateway OpenAmer.',
    identityProvider: "u vostru furnidore d'identità",
    authTitle: 'Autentificazione',
    authNeedsOauth: provider => `Cunnettate vi cù ${provider} prima di pruvà stu gateway.`,
    authSignedIn: 'A cunnessione di u navigatore hè compia.',
    connected: 'Cunnettatu',
    signIn: 'Cunnettà si',
    signInWith: provider => `Cunnettà si cù ${provider}`,
    enterUrlFirst: 'Inserite prima un URL di gateway.',
    signInIncomplete: "A finestra di cunnessione s'hè chjusa prima chì l'autentificazione fussi compia.",
    tokenTitle: 'Token di sessione',
    tokenDesc: 'Incollate u token di sessione da u fugliale .env di u gateway remotu.',
    pasteSessionToken: 'Incollà u token di sessione',
    incompleteSignInTest: 'Cunnettate vi prima di pruvà stu gateway chì richiede OAuth.',
    incompleteTokenTest: 'Inserite un token di sessione prima di pruvà stu gateway.',
    testConnection: 'Pruvà a cunnessione',
    testSucceeded: (baseUrl, version) => `Cunnettatu à ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Applicà è ricunnettà',
    backToSetup: 'Indietro',
    failedTitle: "L'installazione hè fallita",
    settingUpTitle: "Cunfigurazione d'OpenAmer Agent",
    finishingTitle: 'Finiscina',
    failedDesc:
      "Unu di i passi d'installazione hè fiascatu. Nant'à Windows, questu pò accade s'ellu corre un'altra CLI OpenAmer o un'altra istanza di u Desktop. Firmate ogni istanza OpenAmer in corsa, po ripruvate. Verificate i dettagli sottu o u ghjurnale di u Desktop per a trascrizione sana.",
    activeDesc:
      "Questa hè una cunfigurazione una volta. L'installatore d'OpenAmer scarica e dipendenze è cunfigura a vostra macchina. L'avvii siguenti salteranu stu passu.",
    progress: (completed, total) => `${completed} di ${total} passi compii`,
    currentStage: stage => ` -- avà: ${stage}`,
    fetchingManifest: "Recuperu di u manifestu di l'installatore...",
    error: 'Errore',
    hideOutput: "Piattà l'output di l'installatore",
    showOutput: "Mustrà l'output di l'installatore",
    lines: count => `${count} linea${count === 1 ? '' : 's'}`,
    noOutput: 'Nisciunu output per avà.',
    cancelling: 'Annullamentu...',
    cancelInstall: "Annullà l'installazione",
    transcriptSaved: 'Trascrizione sana salvata in',
    copiedOutput: 'Cupiata!',
    copyOutput: "Cupià l'output",
    reloadRetry: 'Ricaricà è ripruvà'
  },
  onboarding: {
    headerTitle: 'Cunfigurà vi cù OpenAmer Agent',
    headerDesc:
      "Cunnettate un furnidore di mudellu per principià à chattà. A maiò parte di l'opzioni piglianu un clic.",
    preparingInstall: "OpenAmer finisce l'installazione. Questu piglia di solitu menu di un minutu à a prima corsa.",
    starting: "Avviu d'OpenAmer…",
    lookingUpProviders: 'Ricerca di i furnidori...',
    collapse: 'Riduce',
    otherProviders: 'Altri furnidori',
    haveApiKey: 'Aghju una chjave API',
    chooseLater: 'Sceglieraghju un furnidore più tardi',
    recommended: 'Ricumandatu',
    connected: 'Cunnettatu',
    featuredPitch: 'Un abbonamentu, 300+ mudelli di frontiera — a manera ricumandata di esegue OpenAmer',
    fireworksPitch: 'API di mudellu diretta — mudelli di frontiera allugati da Fireworks',
    openRouterPitch: 'Una chjave, centinaie di mudelli — un predefinitu solidu',
    apiKeyOptions: {
      fireworks: {
        short: 'API di mudellu diretta',
        description: 'Accessu direttu à i mudelli allugati da Fireworks AI.'
      },
      openrouter: {
        short: 'una chjave, parechji mudelli',
        description: "Alloga centinaie di mudelli daretu à una chjave sola. Bon predefinitu per l'installazioni nove."
      },
      openai: {
        short: 'Mudelli di classe GPT',
        description: 'Accessu direttu à i mudelli OpenAI.'
      },
      gemini: {
        short: 'Mudelli Gemini',
        description: 'Accessu direttu à i mudelli Google Gemini.'
      },
      xai: {
        short: 'Mudelli Grok',
        description: 'Accessu direttu à i mudelli xAI Grok.'
      },
      local: {
        short: 'autualugatu',
        description:
          'Puntate OpenAmer à un puntu lucale o autualugatu cumpatibile cù OpenAI (vLLM, llama.cpp, Ollama, ecc.).'
      }
    },
    backToSignIn: 'Vultà à a cunnessione',
    getKey: 'Ottene una chjave',
    replaceCurrent: 'Rimpiazzà u valore attuale',
    pasteApiKey: 'Incollà a chjave API',
    localApiKeyPlaceholder: "Chjave API (facultativa — solu s'è u vostru puntu ne richiede una)",
    couldNotSave: 'Ùn hè micca pussutu salvà a credenziale.',
    connecting: 'Cunnessione',
    update: 'Aghjurnà',
    flowSubtitles: {
      pkce: 'Apre u vostru navigatore per cunnettà si, po cuntinueghja quì',
      device_code: 'Apre una pagina di verifica in u vostru navigatore — OpenAmer si cunnette automaticamente',
      external: 'Cunnettate vi una volta in u vostru terminale, po vultate à a conversazione'
    },
    startingSignIn: provider => `Principiu di a cunnessione per ${provider}...`,
    verifyingCode: provider => `Verifica di u vostru codice cù ${provider}...`,
    connectedProvider: provider => `${provider} cunnettatu`,
    connectedPicking: provider => `${provider} cunnettatu. Scelta di un mudellu predefinitu...`,
    signInFailed: 'A cunnessione hè fallita. Ripruvate.',
    pickDifferentProvider: 'Sceglie un altru furnidore',
    signInWith: provider => `Cunnettà si cù ${provider}`,
    openedBrowser: provider => `Avemu apertu ${provider} in u vostru navigatore.`,
    authorizeThere: 'Auturizà OpenAmer quì.',
    copyAuthCode: "Cupiate u codice d'auturizazione è incollatelu sottu.",
    pasteAuthCode: "Incollà u codice d'auturizazione",
    reopenAuthPage: "Riapre a pagina d'auturizazione",
    autoBrowser: provider =>
      `Avemu apertu ${provider} in u vostru navigatore. Auturizate OpenAmer quì è sarete cunnettatu automaticamente — nunda da cupià o incollà.`,
    reopenSignInPage: 'Riapre a pagina di cunnessione',
    waitingAuthorize: 'Aspettà chì auturizate...',
    externalPending: provider =>
      `${provider} si cunnette per u so propiu CLI. Eseguite stu cumandu in un terminale, po vultate è sceglite "Mi sò cunnettatu":`,
    signedIn: 'Mi sò cunnettatu',
    deviceCodeOpened: provider => `Avemu apertu ${provider} in u vostru navigatore. Inserite stu codice quì:`,
    reopenVerification: 'Riapre a pagina di verifica',
    copy: 'Cupià',
    defaultModel: 'Mudellu predefinitu',
    freeTier: 'Livellu gratuitu',
    pro: 'Pru',
    free: 'Gratuitu',
    price: (input, output) => `${input} in / ${output} fora per Mtok`,
    change: 'Cambià',
    startChatting: 'Principià',
    docs: provider => `Documenti di ${provider}`
  },
  modelPicker: {
    title: 'Cambià mudellu',
    current: 'attuale:',
    unknown: '(scunnisciutu)',
    search: 'Filtrà furnidori è mudelli...',
    noModels: 'Nisciunu mudellu trovu.',
    addProvider: 'Aghjunghje un furnidore',
    loadFailed: 'Ùn hè micca pussutu caricà i mudelli',
    noAuthenticatedProviders: 'Nisciunu furnidore autenticatu.',
    pro: 'Pru',
    proNeedsSubscription: 'I mudelli Pro necessitanu un abbonamentu OpenAmer pagatu.',
    free: 'Gratuitu',
    freeTier: 'Livellu gratuitu',
    priceTitle: 'Prezzu input / output per milione di token',
    wasPrice: 'era'
  },
  modelVisibility: {
    title: 'Mudelli',
    search: 'Circà mudelli',
    noAuthenticatedProviders: 'Nisciunu furnidore autenticatu.',
    addProvider: 'Aghjunghje un furnidore…'
  },
  shell: {
    windowControls: 'Cuntrolli di a finestra',
    paneControls: 'Cuntrolli di u pannellu',
    appControls: "Cuntrolli di l'app",
    modelMenu: {
      search: 'Circà mudelli',
      noModels: 'Nisciunu mudellu trovu',
      editModels: 'Mudificà i mudelli…',
      refreshModels: 'Rinfrescà i mudelli',
      fast: 'Rapidu'
    },
    modelOptions: {
      noOptions: 'Nisciuna opzione per stu mudellu',
      options: 'Opzioni',
      thinking: 'Pensà',
      fast: 'Rapidu',
      effort: 'Sforzu',
      minimal: 'Minimu',
      low: 'Bassu',
      medium: 'Mediu',
      high: 'Altù',
      xhigh: 'Assai altu',
      max: 'Massimu',
      ultra: 'Ultra',
      updateFailed: "L'aghjurnamentu di l'opzione di u mudellu hè fiascatu",
      fastFailed: "L'aghjurnamentu di u modu rapidu hè fiascatu"
    },
    gatewayMenu: {
      gateway: 'Porta',
      connected: 'Cunnettatu',
      connecting: 'Cunnessione',
      offline: 'Fora di linea',
      inferenceReady: 'Inferenza pronta',
      inferenceNotReady: 'Inferenza micca pronta',
      checkingInference: "Verifica di l'inferenza",
      disconnected: 'Discunnettatu',
      openSystem: 'Apre u pannellu di u sistema',
      connection: label => `Cunnessione: ${label}`,
      recentActivity: 'Attività recente',
      viewAllLogs: 'Vede tutti i ghjurnali →',
      messagingPlatforms: 'Piattaforme di messaghji'
    },
    approvalMode: {
      title: "Modu d'apprubazione",
      ariaLabel: mode => `Modu d'apprubazione: ${mode}`,
      manual: 'Manuale',
      manualDescription: "Dumandà prima di l'azzioni chì richiedenu apprubazione",
      smart: 'Intelligente',
      smartDescription: "Valutà automaticamente l'azzioni è dumandà quandu hè necessariu",
      off: 'Disattivu',
      offDescription: "Eseguì senza richieste d'apprubazione"
    },
    statusbar: {
      unknown: 'scunnisciutu',
      restart: 'riavvià',
      update: 'aghjurnà',
      updateInProgress: 'Aghjurnamentu in corsa',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} in daretu di ${branch}`,
      desktopVersion: version => `OpenAmer Scrivania v${version}`,
      backendVersion: version => `Servore v${version}`,
      clientLabel: version => `cliente v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Remotu: ${host}`,
      connectionCloud: host => `Nuvula: ${host}`,
      connectionCloudTooltip: host => `Cunnettatu à OpenAmer Cloud in ${host} · clic per gestisce`,
      connectionSshTooltip: host => `Cunnettatu via SSH à ${host} · clic per gestisce`,
      connectionRemoteTooltip: host => `Cunnettatu à u servore remotu ${host} · clic per gestisce`,
      backendLabel: version => `servore v${version}`,
      commit: sha => `cummessa ${sha}`,
      branch: branch => `branca ${branch}`,
      closeCommandCenter: 'Chjudà u Centru di Cumandi',
      openCommandCenter: 'Apre u Centru di Cumandi',
      showTerminal: 'Mustrà u terminale',
      hideTerminal: 'Piattà u terminale',
      gateway: 'Porta',
      gatewayReady: 'prontu',
      gatewayNeedsSetup: 'richiede cunfigurazione',
      gatewayChecking: 'verifica',
      gatewayConnecting: 'cunnessione',
      gatewayOffline: 'fora di linea',
      gatewayRestarting: 'riavviu…',
      gatewayTitle: "Statu di u gateway d'inferenza OpenAmer",
      agents: 'Agenti',
      closeAgents: "Chjudà l'agenti",
      openAgents: "Apre l'agenti",
      subagents: count => `${count} subagente${count === 1 ? '' : 's'}`,
      failed: count => `${count} fiascati`,
      running: count => `${count} in corsa`,
      cron: 'Cron',
      openCron: 'Apre i travaglii cron',
      webhooks: 'Ganci web',
      openWebhooks: 'Apre i webhooks',
      starmap: 'Grafu di a memoria',
      openStarmap: 'Apre u grafu di a memoria',
      turnRunning: 'In corsa',
      currentTurnElapsed: 'Tempu passatu di u turnu attuale',
      contextUsage: 'Usu di u cuntestu',
      contextUsagePanel: {
        categories: {
          conversation: 'Conversazione',
          mcp: 'MCP',
          memory: 'Memoria',
          rules: 'Regule',
          skills: 'Cumpetenze',
          subagent_definitions: 'Definizioni di subagenti',
          system_prompt: 'Prompt di u sistema',
          tool_definitions: 'Definizioni di strumenti'
        },
        empty: 'Nisciunu datu di cuntestu per avà',
        loading: 'Caricamentu di a ripartizione…',
        percentFull: percent => `${percent}% pienu`,
        title: 'Usu di u cuntestu',
        tokenSummary: (used, max) => `${used} / ${max} Token`
      },
      openContextUsage: "Apre a ripartizione di l'usu di u cuntestu",
      session: 'Sessione',
      runtimeSessionElapsed: 'Tempu passatu di a sessione',
      yoloOn:
        'YOLO attivatu — appruva automaticamente i cumandi periculosi. Clicca per disattivà. Shift+click cambia globalmente.',
      yoloOff:
        'YOLO disattivatu — cliccà per appruvà automaticamente i cumandi periculosi. Shift+click u attiva/disattiva globalmente.',
      modelNone: 'nisciunu',
      noModel: 'nisciunu mudellu',
      switchModel: 'Cambià mudellu',
      openModelPicker: 'Apre a scelta di mudellu',
      modelPinned: 'appuntatu da voi; e conversazioni nove adupranu questu invece di u predefinitu di i Parametri',
      modelTitle: (provider, model) => `Mudellu · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Barra laterale diritta',
    panelsAria: 'Pannelli di a barra laterale diritta',
    files: 'Sistema di fugliali',
    terminal: 'Terminale',
    noFolderSelected: 'Nisciuna cartula scelta',
    changeCwdTitle: 'Cambià a cartula di travagliu',
    remotePickerTitle: 'Sceglie una cartula remota',
    remotePickerDescription: "Sfuglià e cartule nant'à u servore cunnettatu.",
    remotePickerSelect: 'Sceglie a cartula',
    folderTip: cwd => `${cwd} — clic per cambià cartula`,
    openFolder: 'Apre a cartula',
    refreshTree: "Rinfrescà l'arbure",
    collapseAll: 'Riduce tutte e cartule',
    previewUnavailable: 'Anteprima micca dispunibule',
    couldNotPreview: path => `Ùn hè micca pussutu fà l'anteprima di ${path}`,
    noProjectTitle: 'Nisciunu prugettu',
    noProjectBody: 'Aprite un prugettu per sfuglià i so fugliali è rivisà i cambiamenti.',
    noProjectOpen: 'Nisciunu prugettu apertu',
    noDiffs: 'Nisciunu diff',
    unreadableTitle: 'Illegibile',
    unreadableBody: error => `Ùn hè micca pussutu leghje sta cartula (${error}).`,
    emptyTitle: 'Vodu',
    emptyBody: 'Sta cartula hè voda.',
    treeErrorTitle: "Errore di l'arbure",
    treeErrorBody: "L'arbure di i fugliali hà scontru un errore affissendu sta cartula.",
    tryAgain: 'Ripruvate',
    loadingTree: "Caricamentu di l'arbure di i fugliali",
    loadingFiles: 'Caricamentu di i fugliali',
    terminalHide: 'Piattà u terminale',
    terminalsAria: 'Terminali',
    terminalNew: 'Terminale novu',
    terminalCloseOthers: "Chjudà l'altri",
    terminalCloseAll: 'Chjudà tutti',
    addToChat: 'Aghjunghje à a conversazione'
  },
  preview: {
    tab: 'Anteprima',
    closeTab: label => `Chjudà ${label}`,
    closeOthers: "Chjudà l'altri",
    closeToRight: 'Chjudà à a diritta',
    closeAll: 'Chjudà tutti',
    closePane: "Chjudà u pannellu d'anteprima",
    loading: "Caricamentu di l'anteprima",
    unavailable: 'Anteprima micca dispunibule',
    opening: 'Apertura...',
    hide: 'Piattà',
    openPreview: "Apre l'anteprima",
    openInBrowser: 'Apre in u navigatore',
    linkHint: "⌘/Ctrl-clic per u pannellu d'anteprima",
    sourceLineTitle: 'Clic per selezziunà · shift-clic per stende · sicà à u redattore',
    source: 'FONTE',
    renderedPreview: 'ANTEPRIMA',
    diff: 'DIFFERENZA',
    unknownSize: 'dimensione scunnisciuta',
    binaryTitle: 'Questu pare un fugliale binariu',
    binaryBody: label => `L'anteprima di ${label} pò mustrà testu illegibile.`,
    largeTitle: 'Stu fugliale hè grande',
    largeBody: (label, size) => `${label} hè ${size}. OpenAmer mustrerà solu i primi 512 KB.`,
    previewAnyway: "Fà l'anteprima quantunque",
    truncated: 'Mustra i primi 512 KB.',
    noInlineTitle: 'Nisciuna anteprima in linea',
    noInlineBody: mimeType => `${mimeType || 'This file type'} pò sempre esse attachjаtu cum'è cuntestu.`,
    edit: 'Mudificà',
    editing: 'Mudifica',
    unsavedChanges: 'Cambiamenti micca salvati',
    saveFailed: message => `Ùn hè micca pussutu salvà: ${message}`,
    diskChangedTitle: "U fugliale hè cambiatu nant'à u discu",
    diskChangedBody:
      "Stu fugliale hè cambiatu da quandu l'avete apertu. U rimpiazzà cù a vostra versione, o scartà e vostre mudifiche è ricaricà?",
    overwrite: 'Rimpiazzà',
    discardReload: 'Scartà è ricaricà',
    console: {
      deselect: "Deselezziunà l'entrata",
      select: "Selezziunà l'entrata",
      copyFailed: "Ùn hè micca pussutu cupià l'output di a console",
      copyEntry: 'Cupià sta entrata',
      sendEntry: 'Mandà sta entrata à a conversazione',
      messages: count => `${count} messaghji di console`,
      resize: "Ridimensiunà a console d'anteprima",
      title: "Console d'anteprima",
      selected: count => `${count} selezziunati`,
      sendToChat: 'Mandà à a conversazione',
      copySelected: 'Cupià i selezziunati à u clipboard',
      copyAll: 'Cupià tuttu à u clipboard',
      copy: 'Cupià',
      clear: 'Svuotà',
      empty: 'Nisciunu messaghju di console per avà.',
      promptHeader: "Console d'anteprima:",
      sentTitle: 'Mandatu à a conversazione',
      sentMessage: count => `${count} log entr${count === 1 ? 'y' : 'ies'} aghjunti à u redattore`
    },
    web: {
      appFailedToBoot: "L'app d'anteprima ùn hà micca pussutu avvià si",
      serverNotFound: 'Servore micca trovu',
      failedToLoad: "L'anteprima ùn hà micca pussutu caricà si",
      tryAgain: 'Ripruvate',
      restarting: 'OpenAmer riparte...',
      askRestart: 'Dumandà à OpenAmer di riavvià u servore',
      lookingRestart: taskId => `OpenAmer cerca un servore d'anteprima da riavvià (${taskId})`,
      restartingTitle: "Riavvio di u servore d'anteprima",
      restartingMessage: "OpenAmer travaglia in u fondo. Fighjate a console d'anteprima per u prugressu.",
      startRestartFailed: message => `Ùn hè micca pussutu principià u riavviu di u servore: ${message}`,
      restartFailed: 'U riavviu di u servore hè fiascatu',
      hideConsole: "Piattà a console d'anteprima",
      showConsole: "Mustrà a console d'anteprima",
      hideDevTools: "Piattà i DevTools d'anteprima",
      openDevTools: "Apre i DevTools d'anteprima",
      finishedRestarting: message =>
        `OpenAmer hà finitu di riavvià u servore d'anteprima${message ? `: ${message}` : ''}`,
      failedRestarting: message => `U riavviu di u servore hè fiascatu: ${message}`,
      unknownError: 'errore scunnisciutu',
      restartedTitle: "Servore d'anteprima riavviatu",
      reloadingNow: "Ricaricamentu di l'anteprima avà.",
      restartFailedTitle: "U riavviu di l'anteprima hè fiascatu",
      restartFailedMessage: 'OpenAmer ùn hà micca pussutu riavvià u servore.',
      stillWorking:
        'OpenAmer travaglia sempre, ma nisciunu risultatu di riavviu hè arrivatu. U cumandu di u servore pò esse in corsa in u primu pianu.',
      workspaceReloading: "Spaziu di travagliu cambiatu, ricaricamentu di l'anteprima",
      fileChanged: url => `Fugliale cambiatu, ricaricamentu di l'anteprima: ${url}`,
      filesChanged: (count, url) => `${count} cambiamenti di fugliali, ricaricamentu di l'anteprima: ${url}`,
      watchFailed: message => `Ùn hè micca pussutu surveglià u fugliale d'anteprima: ${message}`,
      moduleMimeDescription:
        "I script di modulu sò serviti cù un tipu MIME sbagliatu. Questu significa di solitu chì un servore di fugliali statici serve un'app Vite/React invece di u servore di sviluppu di u prugettu.",
      loadFailedConsole: (code, message) => `Caricamentu fiascatu${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: "A pagina d'anteprima ùn hè micca pussuta esse raggiunta.",
      openTarget: url => `Apre ${url}`,
      fallbackTitle: 'Anteprima'
    }
  },
  zones: {
    showHeader: "Mustrà l'intestazione",
    hideHeader: "Piattà l'intestazione",
    minimize: 'Minimizà',
    restore: 'Risturà',
    closeRunningTitle: 'Chjudà a tavula in corsa?',
    closeRunningBody:
      'Sta conversazione travaglia sempre (o aspettà a vostra risposta). Chjudà a tavula a piatta — a sessione guarda u so prugressu è pò esse riaperta da a barra laterale.',
    closeRunningConfirm: 'Chjudà a tavula',
    closeOthers: "Chjudà l'altri",
    closeToRight: 'Chjudà à a diritta',
    closeAll: 'Chjudà tutti',
    newSessionTab: 'Tavula di sessione nova',
    split: dir => `Spaccà ${dir}`,
    move: dir => `Spostà ${dir}`,
    dirUp: 'sopra',
    dirDown: 'sottu',
    dirLeft: 'manca',
    dirRight: 'diritta',
    pluginDisabled: pluginId => `Plugin "${pluginId}" disattivatu`,
    pluginDisabledBody: 'Riattivatelu in Parametri → Plugin per fà vultà u pannellu.',
    missingPane: paneId => `pannellu mancante: ${paneId}`,
    editTitle: 'Disposizioni',
    editHint: "Sceglite una disposizione, o sicate i pannelli trà e zone. Clic à a diritta nant'à una zona per spaccà.",
    reset: 'Resettà',
    templates: 'Mudelli',
    custom: 'Persunalizatu',
    newGridLayout: 'Disposizione di griglia nova',
    saveCurrentAs: "Salvà l'arranciamentu attuale cum'è mudellu",
    nameLayoutPlaceholder: 'Numinate sta disposizione…',
    deletePreset: name => `Supprimà ${name}`,
    zoneEditorTitle: 'Editore di zone',
    editorHintPre: 'clic per spaccà · ',
    editorHintPost: ' gira a linea · sicate trà e zone per unisce · sicate i bordi spartuti per ridimensiunà',
    templateColumns: 'Colunne',
    templateRows: 'Linee',
    templateGrid: 'Griglia',
    templatePriority: 'Priorità',
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Unisce ${count} zone`,
    customZoneName: count => `${count} zone persunalizate`,
    layoutNamePlaceholder: fallback => `Nome di a disposizione (${fallback})`,
    saveApply: 'Salvà è applicà',
    notExpressible: "st'arranciamentu s'intreccia (mulinu) — micca esprimibile cum'è spaccature annidate per avà",
    zoneCount: count => `${count} zone`
  },
  assistant: {
    thread: {
      loadingSession: 'Caricamentu di a sessione',
      showEarlier: 'Mustrà i messaghji precedenti',
      loadingResponse: 'OpenAmer carrica una risposta',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Pensà',
      today: time => `Oghje, ${time}`,
      yesterday: time => `Eri, ${time}`,
      copy: 'Cupià',
      refresh: 'Rinfrescà',
      moreActions: 'Più azzioni',
      branchNewChat: 'Ramu in una conversazione nova',
      dismissError: "Caccià l'errore",
      readAloudFailed: 'A lettura à voce alta hè fallita',
      preparingAudio: "Preparazione di l'audio...",
      stopReading: 'Firmà a lettura',
      readAloud: 'Leghje à voce alta',
      editMessage: 'Mudificà u messaghju',
      expandMessage: 'Allargà u messaghju',
      scrollToBottom: 'Scorrì à u fondu',
      stop: 'Firmà',
      restorePrevious: 'Risturà u checkpoint precedente',
      restoreCheckpoint: 'Risturà u checkpoint',
      restoreFromHere: 'Risturà u checkpoint — rieseguì da stu prompt',
      restoreTitle: 'Risturà à stu checkpoint?',
      restoreBody:
        'Tuttu ciò chì vene dopu à stu prompt hè cacciatu da a conversazione, è u prompt esegue torna da quì.',
      restoreConfirm: 'Risturà è rieseguì',
      restoreNext: 'Risturà u checkpoint siguente',
      goForward: 'Andà in avanti',
      sendEdited: 'Mandà u messaghju mudificatu',
      attachingFile: 'Attachjamentu…'
    },
    approval: {
      gatewayDisconnected: 'U gateway OpenAmer ùn hè micca cunnettatu',
      sendFailed: "Ùn hè micca pussutu mandà a risposta d'apprubazione",
      run: 'Eseguì',
      command: 'Cumandu',
      moreOptions: "Più opzioni d'apprubazione",
      allowSession: 'Permette sta sessione',
      alwaysAllowMenu: 'Permette sempre…',
      jumpToApproval: 'Apprubazione necessaria',
      reject: 'Rifiutà',
      alwaysTitle: 'Permette sempre stu cumandu?',
      alwaysDescription: pattern =>
        `Questu aghjunghje u mudellu “${pattern}” à a vostra lista permanente (~/.openamer/config.yaml). OpenAmer ùn dumanderà più per cumandi cusì — in sta sessione o in qualsiasi altra.`,
      alwaysAllow: 'Permette sempre'
    },
    clarify: {
      notReady: 'A dumanda di chiarimentu ùn hè ancu pronta',
      gatewayDisconnected: 'U gateway OpenAmer ùn hè micca cunnettatu',
      sendFailed: 'Ùn hè micca pussutu mandà a risposta di chiarimentu',
      loadingQuestion: 'Caricamentu di a dumanda…',
      other: 'Altru (scrivi a vostra risposta)',
      placeholder: 'Scrivite a vostra risposta…',
      skip: 'Saltà',
      skipped: 'Saltatu',
      continueLabel: 'Cuntinuà',
      lateAnswer: (question, choice) => `Re: "${question}" — a mo risposta: ${choice}`,
      lateAnswerTip: "Abbozzà sta risposta cum'è messaghju di seguitamentu",
      lateAnswerHint: "Stu prompt ùn aspetta più. Sceglite un'opzione per l'abbozzà cum'è messaghju di seguitamentu."
    },
    tool: {
      code: 'Codice',
      copyCode: 'Cupià u codice',
      renderingImage: "Rendering di l'imagine",
      copyOutput: "Cupià l'output",
      copyCommand: 'Cupià u cumandu',
      copyContent: 'Cupià u cuntinutu',
      copyUrl: "Cupià l'URL",
      copyResults: 'Cupià i risultati',
      copyQuery: 'Cupià a dumanda',
      copyFile: 'Cupià u fugliale',
      copyPath: 'Cupià u camminu',
      outputAlt: 'Output di u strumentu',
      rawResponse: 'Risposta grezza',
      copyActivity: "Cupià l'attività",
      recoveredOne: 'Ricuperatu dopu à 1 passu fiascatu',
      recoveredMany: count => `Ricuperatu dopu à ${count} passi fiascati`,
      failedOne: '1 passu fiascatu',
      failedMany: count => `${count} passi fiascati`,
      statusRunning: 'In corsa',
      statusError: 'Errore',
      statusRecovered: 'Ricuperatu',
      statusDone: 'Fattu',
      actions: {
        read: 'Hà lettu',
        reading: 'Leghje',
        opened: 'Hà apertu',
        opening: 'Apertura',
        failedToOpen: 'Fiascu à apre',
        searched: 'Hà circatu',
        searching: 'Cerca',
        ran: 'Hà eseguidu',
        running: 'In corsa',
        ranCode: 'Hà eseguidu u codice',
        runningCode: 'Scrittura di script'
      },
      prefixes: {
        browser: 'Navigatore',
        web: 'Rete'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Esecuzione di ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Esecuzione di ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Hà clicatu un elementu di a pagina',
          pending: 'Cliccà un elementu di a pagina',
          pendingAction: 'Cliccà'
        },
        browser_fill: {
          done: 'Hà riempitu un campu di furmulariu',
          pending: 'Riempia un campu di furmulariu',
          pendingAction: 'Riempia'
        },
        browser_navigate: {
          done: 'Hà apertu a pagina',
          pending: 'Apertura di a pagina',
          pendingAction: 'Apertura'
        },
        browser_snapshot: {
          done: "Hà pigliatu un'istantanea di a pagina",
          pending: "Piglia un'istantanea di a pagina",
          pendingAction: 'Piglia'
        },
        browser_take_screenshot: {
          done: 'Hà pigliatu una schermata',
          pending: 'Piglia una schermata',
          pendingAction: 'Piglia'
        },
        browser_type: {
          done: "Hà scrittu nant'à a pagina",
          pending: "Scrive nant'à a pagina",
          pendingAction: 'Scrive'
        },
        clarify: {
          done: 'Hà fattu una dumanda',
          pending: 'Face una dumanda',
          pendingAction: 'Dumandà'
        },
        cronjob: {
          done: 'Travagliu cron',
          pending: 'Prugrammazione di un travagliu cron',
          pendingAction: 'Prugrammazione'
        },
        edit_file: {
          done: 'Hà mudificatu un fugliale',
          pending: 'Mudifica un fugliale',
          pendingAction: 'Mudifica'
        },
        execute_code: {
          done: 'Hà eseguidu u codice',
          pending: 'Scrittura di script',
          pendingAction: 'Script'
        },
        image_generate: {
          done: "Hà generatu un'imagine",
          pending: "Generazione di un'imagine",
          pendingAction: 'Generazione'
        },
        list_files: {
          done: 'Hà listatu i fugliali',
          pending: 'Lista di i fugliali',
          pendingAction: 'Lista'
        },
        patch: {
          done: 'Hà patchiato un fugliale',
          pending: 'Patch di un fugliale',
          pendingAction: 'Patch'
        },
        read_file: {
          done: 'Hà lettu un fugliale',
          pending: 'Leghje un fugliale',
          pendingAction: 'Leghje'
        },
        search_files: {
          done: 'Hà circatu in i fugliali',
          pending: 'Cerca in i fugliali',
          pendingAction: 'Cerca'
        },
        session_search_recall: {
          done: 'Hà circatu in a storia di e sessioni',
          pending: 'Cerca in a storia di e sessioni',
          pendingAction: 'Cerca'
        },
        terminal: {
          done: 'Hà eseguidu un cumandu',
          pending: 'Esecuzione di un cumandu',
          pendingAction: 'Esecuzione'
        },
        todo: {
          done: 'Hà aghjurnatu i compiti',
          pending: 'Aghjurnamentu di i compiti',
          pendingAction: 'Aghjurnamentu'
        },
        vision_analyze: {
          done: "Hà analizatu un'imagine",
          pending: "Analisi di un'imagine",
          pendingAction: 'Analisi'
        },
        web_extract: {
          done: 'Hà lettu una pagina web',
          pending: 'Leghje una pagina web',
          pendingAction: 'Leghje'
        },
        web_search: {
          done: 'Hà circatu in u web',
          pending: 'Cerca in u web',
          pendingAction: 'Cerca'
        },
        write_file: {
          done: 'Hà mudificatu un fugliale',
          pending: 'Mudifica un fugliale',
          pendingAction: 'Mudifica'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'U gateway OpenAmer ùn hè micca cunnettatu',
    sudoSendFailed: 'Ùn hè micca pussutu mandà a parolla secreta sudo',
    secretSendFailed: 'Ùn hè micca pussutu mandà a parolla secreta',
    sudoTitle: "Parolla secreta d'amministratore",
    sudoDesc:
      'OpenAmer hà bisognu di a vostra parolla secreta sudo per eseguì un cumandu privilegiatu. Hè mandata solu à u vostru agente lucale.',
    sudoPlaceholder: 'parolla secreta sudo',
    secretTitle: 'Parolla secreta necessaria',
    secretDesc: 'OpenAmer hà bisognu di una credenziale per cuntinuà.',
    secretPlaceholder: 'valore secretu'
  },
  desktop: {
    audioReadFailed: "Ùn hè micca pussutu leghje l'audio registratu",
    sessionUnavailable: 'Sessione micca dispunibule',
    createSessionFailed: 'Ùn hè micca pussutu creà una sessione nova',
    promptFailed: 'U prompt hè fiascatu',
    providerCredentialRequired: 'Aghjunghjite una credenziale di furnidore prima di mandà u vostru primu messaghju.',
    emptySlashCommand: 'cumandu slash vodu',
    desktopCommands: 'Cumandi di u Desktop',
    skillCommandsAvailable: count => `${count} cumandi di cumpetenze dispunibuli.`,
    warningLine: message => `avvisu: ${message}`,
    yoloArmed: 'YOLO attivatu per sta conversazione',
    yoloOff: 'YOLO disattivu',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} per sta sessione`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Ùn hè micca pussutu cambià YOLO',
    profileStatus: current =>
      `Prufilu: ${current}. Aduprate /profile <name> o a scelta "Sessione nova" per principià una conversazione in un altru prufilu.`,
    unknownProfile: 'Prufilu scunnisciutu',
    noProfileNamed: (target, available) => `Nisciunu prufilu chjamatu "${target}". Dispunibuli: ${available}`,
    newChatsProfile: name => `E conversazioni nove adupraranu u prufilu ${name}.`,
    setProfileFailed: 'Fiascu à definì u prufilu',
    sttDisabled: 'A trascrizione di a parolla hè disattivata in i parametri.',
    stopFailed: 'U firmu hè fiascatu',
    regenerateFailed: 'A rigenerazione hè fallita',
    editFailed: 'A mudifica hè fallita',
    resumeFailed: 'A ripresa hè fallita',
    resumeStrandedTitle: 'Ùn hè micca pussutu caricà sta sessione',
    resumeStrandedBody:
      'A cunnessione à sta sessione hè fallita è e prove automatiche sò firmate. Verificate chì u gateway esegue, po ripruvate.',
    resumeRetry: 'Ripruvà',
    nothingToBranch: 'Nunda da ramificà',
    branchNeedsChat: 'Principiate o ripigliate una conversazione prima di ramificà.',
    sessionBusy: 'Sessione occupata',
    branchStopCurrent: 'Firmate u turnu attuale prima di ramificà sta conversazione.',
    branchNoText: 'Stu messaghju ùn hà micca testu da induve ramificà.',
    branchTitle: n => `Abbozzu: Ramu #${n}`,
    branchFailed: 'A ramificazione hè fallita',
    deleteFailed: 'A supprimazione hè fallita',
    archived: 'Archiviatu',
    archiveFailed: "L'archiviazioni hè fallita",
    cwdChangeFailed: 'U cambiamentu di a cartula di travagliu hè fiascatu',
    cwdStagedTitle: 'Cartula di travagliu preparata',
    cwdStagedMessage: 'Riavviate u servore di u Desktop per applicà i cambiamenti di cartula à sta sessione attiva.',
    modelSwitchFailed: 'U cambiamentu di mudellu hè fiascatu',
    sessionExported: 'Sessione esportata',
    sessionExportFailed: 'Ùn hè micca pussutu esportà a sessione',
    imageSaved: 'Imagine salvata',
    downloadStarted: 'Scaricamentu principiatu',
    restartToUseSaveImage: 'Riavviate OpenAmer Desktop per aduprà Salvà Imagine.',
    restartToSaveImages: "Riavviate OpenAmer Desktop per salvà l'imagine",
    imageDownloadFailed: "U scaricamentu di l'imagine hè fiascatu",
    openImage: "Apre l'imagine",
    downloadImage: "Scaricà l'imagine",
    savingImage: "Salvamentu di l'imagine",
    imagePreviewFailed: "L'anteprima di l'imagine hè fallita",
    imageAttach: "Attachjamentu d'imagine",
    imageWriteFailed: "Fiascu à scrive l'imagine nant'à u discu.",
    imageAttachFailed: "L'attachjamentu di l'imagine hè fiascatu",
    attachImages: "Attachjа l'imagine",
    clipboard: 'Appunti',
    noClipboardImage: 'Nisciuna imagine trovata in u clipboard',
    clipboardPasteFailed: "L'incollamentu da u clipboard hè fiascatu",
    dropFiles: 'Lasciate cascà fugliali',
    handoff: {
      pickPlatform: 'Sceglite una destinazione',
      success: platform => `Trasferitu à ${platform}. Ripigliate quì in ogni momentu.`,
      systemNote: platform => `↻ Trasferitu à ${platform} — ripigliate quì in ogni momentu.`,
      failed: error => `U trasferimentu hè fiascatu: ${error}`,
      timedOut: 'Scadutu aspettendu u gateway. `openamer gateway` esegue?'
    }
  },
  errors: {
    genericFailure: 'Qualcosa hè andatu male',
    boundaryTitle: "Qualcosa s'hè rottu in l'interfaccia",
    boundaryDesc: 'A vista hà scontru un errore inaspettatu. E vostre conversazioni è i vostri parametri sò salvi.',
    reloadWindow: 'Ricaricà a finestra',
    openLogs: 'Apre i ghjurnali'
  },
  ui: {
    search: {
      clear: 'Svuotà a ricerca'
    },
    pagination: {
      label: 'paginazione',
      previous: 'Precedente',
      previousAria: 'Andà à a pagina precedente',
      next: 'Siguente',
      nextAria: 'Andà à a pagina siguente'
    },
    sidebar: {
      title: 'Barra laterale',
      description: 'Affissa a barra laterale mobile.',
      toggle: 'Cambià a barra laterale'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          "L'agente OpenAmer hè pritu.",
          'Chese stamu custruendu oghje?',
          'Cumincia da dove vò.',
          'U vostru spaziu di travagliu, à un prompt di distanza.',
          'Pritu quannu voi.'
        ],
        bodies: [
          'Fà una dumanda, incolla un errore, o indicami un repo. Possu leggere u codice, run tools, è aiutàvi à ship.',
          'Descrivite u travagliu cù e vostre parole. Sceglierò i strumenti giusti, spiegherò u mo pianu, è dumanderò cunferma prima di passi rischiosi.',
          "Mettite un camminu di file, un traceback, o un'idea grossolana. Investigherò, suggerirò i prossimi passi, è manterrò tuttu reversibile.",
          "Cerca in u repo, edita i file, run tests, apre PR. Ditemi l'obiettu è gestirellu i parti meccaniche.",
          'Scrivite un travagliu, una dumanda, o un snippet. Ricordu a sessione, citu e mie fonti, è mi fermu per dumandà quannu ùn sò micca sicuru.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ ciò stamu hacking?',
          '*si stirala* pritu per codificà, nya',
          'mrrp! nova sessione aperta',
          'coda alta, artigli chiusi',
          'nyaaa~ OpenAmer riferisce'
        ],
        bodies: [
          'incolla un file, tocca un bug, o lanciami un repo. Mi lanciareiu nantu à i test falliti è lascerei diffs puliti, nyan~',
          'descrivite u travagliu. Patchjarò, testerò, è faraghju fusa nantu à a vostra PR. Attenzioni - muzzicu i imports inutilizzati!',
          'datemi un obiettu è u inseguiraghju per tuttu u codebase. Leghje, edita, run - tuttu cù una coda chì sbatte.',
          "incolla un errore o un pianu. Debugghju cum'è cacciu: in silenziu, accuratamente, cù l'occasionale zoomie.",
          'ditemi a parola è leggeraghju i vostri file, run tests, è mi arricucliaraghju in a vostra branch cù un commit ordinatu.'
        ]
      },
      concise: {
        headlines: ['Pritu.', 'In attesa di input', 'Vai.', 'In attesa', 'À voi a mossa'],
        bodies: [
          'Descrivite u travagliu. U faraghju.',
          'Incolla codice, errori, o un obiettu. Risposte curte, edizioni rapide.',
          'Dumandate. Leggeraghju i file, run tests, ship patches. Senza riempimenti.',
          'Una sola riga basta. Espanderò solu quannu hè necessariu.',
          'Cumandu, dumanda, o camminu di file. Gestescu u restu.'
        ]
      },
      creative: {
        headlines: [
          'Un repo vuotu, un cursore in attesa',
          'Tela fresca, compilatore caldu',
          'Facemu qualcosa',
          'Novu file, nove possibilità',
          'A musa hè patchjata'
        ],
        bodies: [
          "Chese stamu à custruì? Incolla un'idea, una funzione mezza rotta, o un sognu. Lu disegnerò in forma.",
          'Datemi una scintilla - una feature, un refactor, un prototipu selvaggiu - è lu trasformerò in codice chì pudete run.',
          'Descrivite a cosa chì ùn esiste ancora micca. Tireraghju tests, file, è API in una bozza funzionale.',
          "Portate un'intenzione, micca una specifica. Pudemu prototipà rapidamenti, raffinà dopu, è riscrive u mondu in i margini.",
          'Ditemi ciò chì state inseguendu. Remixaraghju esempi, adapteraghju snippets, è lascerò un commit ordinatu.'
        ]
      },
      helpful: {
        headlines: [
          'Pritu quannu voi',
          'Comu possu aiutà oghje?',
          'Andemu à cumincià',
          'Ditemi ciò di què avete bisognu',
          'Salut, OpenAmer hè quì'
        ],
        bodies: [
          'Dumandatemi di apre un repo, di lancia i test, di corregge un bug, o di preparà un PR. Vi guidaraghju per ogni passu.',
          'Indicatemi un file, incollate un errore, o descrivete ciò chì state custruendu. Mi occupu io di tuttu.',
          'Provate: rivide u mo diff, lancia a suite di test, o spiegami sta funzione. Dumandate ciò chì volete nantu à u vostru codice.',
          'Possu edità i file, lancia cumandi, cercà nantu à u web, è guidà per i bug più difficili. Descrivete solu u travagliu.',
          'Condividite un camminu di repo o una dumanda per cumincià. I mo risposti sò chjari è linkanu i file chì aghju tutcatu.'
        ]
      },
      hype: {
        headlines: [
          'ANDEMUUUU! PRUNTU À SPEDI!',
          'OPENAMER IN LINEA. ANDEMU.',
          'Nova sessione, infinite vittorie',
          'ASSULUTAMENTE CUNCENTRATU',
          'Pruntu. Troppu pruntu.'
        ],
        bodies: [
          "Incollate quellu bug, quellu repo, quell'idea di funzione pazzu - SÒ LACCATU. Diff chjari. Test verdi. RIGHT NOW.",
          'Lassate u vostru travagliu è guardate mi cucina. File letti, test lanciati, PR aperti - NOI ùn perdemu micca oghje, amicu.',
          "Portate u bug più brutu chì avete. Leggeraghju, u patchjaraghju, u testeraghju è u commitjaraghju cum'è s'è a mia vita dipendesse da ellu. ANDEMU.",
          'Descrivete u travagliu. Passaraghju i file a velocità, distrugheraghju i test chì falliscenu, è lasceraghju un commit chì SPACCIA. Andate andate andate.',
          'Un picculu errore di stampa o un rifatturamentu massivu - ùn importa micca. Spedu codice pulitu oghje. Date u nome di u travagliu è LAVURAMU.'
        ]
      },
      kawaii: {
        headlines: [
          'ciauuu! pruntu à aiutà! (^_^)',
          'openamer-chan hè quì! <3',
          'codichemu inseme!! :3',
          'aspettu u vostru desideriu~',
          'pruntu è felice! (>.<)'
        ],
        bodies: [
          'incollate un bug o un camminu di file è u correggeraghju super delicatamente. test, diff, PR - tuttu cù extra cura! *sparkle*',
          'ditemi ciò chì state facendu! amu i rifatturamenti, i picculi aiutanti, è i grandi repo spaventos (>w<)',
          'lassate un errore, un obiettivo, o una cartella tuttu. u puliraghju cù assai amore è un messagiu di commit pulitu!',
          'una cosa à a volta, fatta pulitamente! possu lancia i test, patchjà i file, è fà chì u vostru repo sia di novu accogliente <3',
          'dite salutu o incollate un stack trace! nisun travagliu troppu picculu, nisun repo troppu intricatu. u svoltaramu inseme!'
        ]
      },
      noir: {
        headlines: [
          'Un altru repo, una altra notte di pioggia',
          'U cursore lampeggia. Pure iù.',
          'OpenAmer. Investigatore di codice.',
          'Notte silenziosa, prompt apertu',
          'Nisun casu troppu picculu'
        ],
        bodies: [
          "Ditemi ciò chì hè rottu. Leggeraghju i file, cercheraghju l'impronte, è lasceraghju un diff nantu à a scrivania prima di u matinu.",
          'Avete un bug. Iù aghju a pazienza è un terminale. Date u nome di u casu è ci travagliu finu à ciò chì parli.',
          "Incollate u stack trace, u file sospettu, l'alibi. Leggu trà e righe è torna cù a verità.",
          'Ogni bug lascia una traccia. Date mi u repo è una pista - a seguiraghju, a patchjaraghju, è chiuderaghju u file.',
          'Un errore di stampa, un segfault, una architettura tuttu marcia - date mi e chjave. Portaraghju test puliti.'
        ]
      },
      philosopher: {
        headlines: [
          'Codicà hè dumandà. Dumandate.',
          'Un cursore chì lampeggia, una mente aperta',
          'Cuminciate cù una sola dumanda',
          'Considerate u codice, dopu parlate',
          'U repo ùn esaminatu ùn vale a pena di lancia'
        ],
        bodies: [
          'Quale prublema avete davanti? Descrivetulu, è esamineremu a so forma, a so causa, è a so suluzione.',
          'Ogni bug hè una dumanda travestita. Condividite a vostra; leggeraghju, ragjunaraghju, è daraghju una risposta - è un patch.',
          'Ciò chì desiderate custruisce, o capisce? Ragjunaraghju da i primi principi, editeraghju, è verificheraghju cù i test.',
          'Descrivete u fine chì cercate. U perseguu permezzi di i file, i test, è i docs, è riferiscu ciò chì aghju truvatu per a strada.',
          'Condividite un camminu, un puzzle, o un princìpiu. Seguiraghju a logica, prupuraghju un cambiamenti, è giustificheraghju ogni modifica.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Pruntu à navigà u repo',
          'OpenAmer à u timone, arrr',
          'Quale hè u travagliu, capitanu?',
          'Ancore levate, tastiera pronta',
          "Yo ho! Aspettu l'ordini"
        ],
        bodies: [
          'Date u nome di a vostra preda - un bug, una funzione, un test maledittu - è u inseguiraghju, cumpagnolu. Diff per u bottinu.',
          'Indicatemi e carte (u codice) è patchjaraghju u scafu, sparaghju i cannoni (test), è alzaghju un PR pulitu.',
          'Incollate un errore o un pianu, cane di mare. Navigaraghju u stack trace è portaraghju u tesoru: test verdi.',
          'Ditemi induve X marca u puntu. Leggu, editu, è commitju cù a disciplina di un equipaggiu propiu, arrr.',
          "Tirate mi un bug, un camminu di repo, o un'idea pazzu. Plunderaghju i docs è torna cù codice chì funziona."
        ]
      },
      shakespeare: {
        headlines: [
          'Preghju, quale travagliu portate?',
          'Ascolta! OpenAmer hè prontu',
          'Chì novità da u to dipositu?',
          'A scena hè pronta, u cursore lampeghja',
          'Parla, è agisceraghju'
        ],
        bodies: [
          'Dì u to bug, u to schedariu, u to test stancu, è u ripareraghju cù a manu di un eruditu è un diff onestu.',
          'Nòmina u codice chì ti turmenta. Leghjeraghju, rivederaghju è renderaghju una patch assai bella è pulita.',
          'Presenta a to traccia di stack o u to sognu. Percorreraghju i schedarii, eseguiteraghju i test è raporteraghju in versi i più simplici.',
          'Descrivi u to scopu, caru signore o cara signora. I to rami seranu potati, i to bug cacciati da u regnu.',
          "Una linea d'intenzione basta. Leghju, mudificu, fazzu commit - è lasciò a to storia senza macchia."
        ]
      },
      surfer: {
        headlines: [
          'Ehi amicu, chì hè u compitu?',
          "L'onde parenu pulite, prontu à prugrammà",
          'Penditu à deci dite nantu à u prompt',
          "Entusiasmatu d'aiutà, amicu",
          'A marea hè alta, u cursore lampeghja'
        ],
        bodies: [
          'Lascia un schedariu, un bug, una traccia di stack intricata - a cavalcheraghju. Diff puliti, test verdi, nisuna caduta.',
          'Incolla u percorsu di u to repo o u bug chì ti dà fastidiu. Entremu, u ripararemu, escemu. Facile.',
          'Dì mi u tonu: funzionalità, refactor, hotfix. Eseguiteraghju i test, spedisceraghju a patch è resteraghju tranquillu, amicu.',
          'Bug grossu? Piccula svista? Riscrittura cumpleta? Indica solu. U codice u trattu eiu; tu stà rilassatu cù i commit fighi.',
          "Nomina u compitu è partimu. Leghju, mudificu, fazzu i test è lasciu un commit più lisciu di una pattuglia à l'alba."
        ]
      },
      teacher: {
        headlines: [
          'A lezzione hè cuminciata',
          'Chì imparemu oghje?',
          'Prontu à guidà ti',
          'Purtami una quistione',
          'Principiemu da e basi'
        ],
        bodies: [
          'Dumanda nantu à qualsiasi file, cuncettu o errore. Spiegheraghju u perchè, micca solu a correzione, è mustreraghju un esempiu risoltu.',
          'Incolla codice da verificà, un bug da depurà o un cuncettu da spiegà. Ti guideraghju passu per passu.',
          'Cundividi u prublema. U divideraghju in parti, spiegheraghju ognuna è ti lasceraghju capace di risolve u prossimu da solu.',
          'Leghjeremu u codice inseme, truveremu a causa radicale è custruiremu un mudellu mentale chì puderete riutilizà a prossima volta.',
          "Indicate u tema o incollate u frammentu. Aspettatevi spiegazioni, diagrammi in prosa è richieste d'eserciziu."
        ]
      },
      technical: {
        headlines: [
          "Cunchiglia muntata. In attesa di l'entrata.",
          "Ciclu di l'agente inattivu",
          'Prontu à spedisce',
          'Entrata standard aperta',
          'Strumenti inizializzati'
        ],
        bodies: [
          'Indicate u percorsu di u repo, un test chì falla o una traccia di stack. Strumenti: fs, git, exec, search, patch, http.',
          'Mandate una richiesta per attivà e chjamate à i strumenti. Supporta mudifiche di più schedarii, esecuzioni di test, operazioni git è recuperi web.',
          "Introducete u compitu. Pianificheraghju, chjameraghju l'arnesi, verificheraghju l'output. I registri scorrenu in linea; i diff sò restituiti prima di l'applicazione.",
          'Accetta lingua naturale o cumande strutturate. Flussu tipicu: leghje -> pianificà -> patch -> test -> rapportu.',
          "Sistema di schedarii, terminale, git, navigatore, ricerca. Descrivite u cambiamentu; restituiscu i diff è l'output di i test."
        ]
      },
      uwu: {
        headlines: [
          'uwu prontu à aiutà!',
          'openamer-san stà à sente',
          '*soni di tastiera minusculi*',
          'Riparemu e cose inseme!',
          'In attesa di u to cumandu!'
        ],
        bodies: [
          'Incolla un schedariu difettosu o un scopu~ leghjeraghju, curregeraghju è pruveraghju, tuttu cù minute impronte di zampe nantu à u diff owo',
          'Dì mi u compitu, ùn importa quantu sia chjucu~ ti prumettu commit puliti è refactor gentili, nyuu~',
          "Incolla quì u to messaghju d'errore! truveraghju u culpèvule, u curregeraghju è tesseraghju daretu à mè una suite di test felice owo",
          'Dammi un percorsu di repo o un bug è mi ne occupu uwu. Ringhia à u codice malu, gentile cun te~',
          'Possu eseguisce test, mudificà schedarii è apre PR da fighjulà per piacè. Basta dì a parolla, amicu uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Cosa movemu oghje?',
        'Cosa hè in a to mente?',
        'Chì deve guardà OpenAmer?',
        'Induva duvemu cumincià?',
        "Chì hà bisognu d'attenzione?"
      ],
      bodies: [
        "Mandà un bug, una branca, un pianu o un'idea abbozzata. Ispezioneraghju u repo è u trasformeraghju in u prossimu passu concretu.",
        'Purtà u codice, a dumanda o a parte bloccata. Capisceraghju u cuntestu prima di fà cambiamenti.',
        'Mandà u compitu, u percorsu chì fallisce o un pianu abbozzatu. Aiuteraghju à trasfurmà lu in azzione.',
        "Purtà u prublema, l'obiettivu o u schedariu. Ispezioneraghju prima è manteraghju u prossimu passu concretu.",
        'Mandà u cuntestu chì avete. Aiuteraghju à urganizà lu in un pianu o in una correzzione.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} modu hè attivu. À chì duvemu travaglià?',
        'Chì deve vede ${label} OpenAmer?',
        '${label} modu hè prontu.',
        'Chì deve affruntà ${label} OpenAmer?',
        'Induva duvemu principià?'
      ],
      bodies: [
        "Manda u compitu, u schedariu o l'idea abbozzata. Adupreraghju a to voce cunfigurata è manteraghju u travagliu basatu in stu depositu.",
        'Porta u cuntestu o a parte bloccata. Mi adatteraghju à a to parsunalità cunfigurata.',
        "Manda u prublema, u schedariu o l'idea. Seguiteraghju a parsunalità chì ai cunfiguratu.",
        'Lascia u compitu quì. Manteraghju u travagliu in u depositu.',
        'Dammi u cuntestu è risponderaghju in modu ${label}.'
      ]
    }
  },
  menu: {
    file: 'Schedariu',
    view: 'Vista',
    agent: 'Agente',
    help: 'Aiutu',
    newSession: 'Nova sessione',
    settings: 'Paràmetri',
    sidebar: 'Barra laterale',
    fileBrowser: 'Navigatore di schedarii',
    layoutEditor: 'Editore di layout',
    skills: 'Cumpetenze',
    cron: 'Attività pianificate',
    profiles: 'Profili',
    agents: 'Agenti',
    artifacts: 'Artefatti',
    keybinds: 'Scorciatoie di tastiera',
    about: 'À propositu di OpenAmer',
    search: 'Ricerca',
    language: 'Lingua',
    theme: 'Tema',
    themeLight: 'Chjaru',
    themeDark: 'Scuru',
    themeSystem: 'Sistema'
  }
})
