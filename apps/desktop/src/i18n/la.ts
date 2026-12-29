import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// la — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const la = defineLocale({
  common: {
    apply: 'Applica',
    back: 'Indietro',
    save: 'Salva',
    saving: 'Salvataggio…',
    cancel: 'Annulla',
    change: 'Cambia',
    choose: 'Scegli',
    clear: 'Cancella',
    close: 'Chiudi',
    collapse: 'Comprimi',
    confirm: 'Conferma',
    connect: 'Connetti',
    connecting: 'Connessione in corso',
    continue: 'Continua',
    copied: 'Copiato',
    copy: 'Copia',
    copyFailed: 'Copia non riuscita',
    delete: 'Elimina',
    docs: 'Documenti',
    done: 'Fine',
    error: 'Erratum',
    expand: 'Expandere',
    failed: 'Non successit',
    formatJson: 'Formare JSON',
    free: 'Gratis',
    loading: 'Oneratio…',
    notSet: 'Non constitutum',
    refresh: 'Respirare',
    remove: 'Removere',
    replace: 'Substituere',
    retry: 'Iterare',
    run: 'Exsequi',
    send: 'Mittere',
    set: 'Ponere',
    skip: 'Praeterire',
    update: 'Actualizare',
    on: 'Accensum',
    off: 'Extinctum',
    tryHint: term => `Conare “${term}”`
  },
  fileMenu: {
    revealFileManager: 'Aperi folderium continens',
    revealInSidebar: 'Monstra in arbore filium',
    copyPath: 'Copier iter',
    copyRelativePath: 'Copier iter relativum',
    rename: 'Renomina…',
    delete: 'Dele',
    renameTitle: 'Renomina',
    renameLabel: 'Nomen novum',
    deleteBody: 'In scrinium movebitur — ibi eum restituere potes.',
    pathCopied: 'Iter copiatum',
    revealFinder: 'Ostendere in Finder',
    revealExplorer: 'Ostendere in File Explorer',
    deleteTitle: name => `Delere ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop paratum est',
    steps: {
      connectingGateway: 'Coniungens portam desktop in tempus reale',
      loadingSettings: 'Onera configurationes OpenAmer',
      loadingSessions: 'Onera sessiones recentes',
      startingDesktopConnection: 'Incipit coniunctio desktop',
      startingOpenAmerDesktop: 'Incipit OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Processus auxiliaris OpenAmer exivit.',
      backgroundExitedDuringStartup: 'Processus auxiliaris OpenAmer exivit durante initium.',
      backendStopped: 'Pars posterior substitit',
      desktopBootFailed: 'Initium desktop frustravit',
      gatewayConnectionLost: 'Conexus ad portam interruptus est',
      gatewaySignInRequired: 'Signatio ad portam requiritur',
      ipcBridgeUnavailable: 'Pons IPC desktop non praesto est.'
    },
    failure: {
      title: 'OpenAmer non potuit initium capere',
      description:
        'Porta in background non surrexit. Conare munitus exsequendis quae sequuntur. Nihil hic deliberationes tuas aut configurationes delet.',
      remoteTitle: 'Signatio ad portam remotam requiritur',
      remoteDescription:
        'Sessio tua ad portam remotam expivit. Iterum signare ut reconnectas. Nihil hic deliberationes tuas aut configurationes delet.',
      retry: 'Conare iterum',
      repairInstall: 'Repara installationem',
      useLocalGateway: 'Usa portam localem',
      gatewaySettings: 'Configurationes portae',
      back: 'Retro',
      openLogs: 'Aperi registra',
      repairHint: 'Reparatio installationem iterum peragit et in machina nova paucos minutos durare potest.',
      signOutAndSignIn: 'Exi et iterum intra',
      remoteFailureHint: 'Verifica URL portae et signare sub Configurationes portae, aut ad portam localem transi.',
      hideRecentLogs: 'Absconde registra recentia',
      showRecentLogs: 'Ostende registra recentia',
      signedInTitle: 'Signatus',
      signedInMessage: 'Reconnectans ad portam remotam…',
      signInIncompleteTitle: 'Inscriptio incompleta',
      signInIncompleteMessage: 'Fenestra ingressus clausa est antequam confirmatio identitatis finem esset.',
      signInFailed: 'Conatus ingressus defecit',
      signInToRemoteGateway: 'Ingrese ad portam remotam',
      identityProvider: 'identitatem vestram',
      remoteSignInHint: signInLabel =>
        `Exiit ex sessione remotæ navigatōris servāta, tum aperit ${signInLabel}. Utere localem portam ad commutandum ad backend coniunctum.`,
      signInWithProvider: provider => `Intra cum ${provider}`
    },
    desktopBootFailedWithMessage: message => `Iniciatio desktop fallit: ${message}`
  },
  notifications: {
    region: 'Notificationes',
    hide: 'Abscondere',
    show: 'Ostendere',
    clearAll: 'Omnia vacare',
    dismiss: 'Notificationem dimittere',
    details: 'Plura',
    copyDetail: 'Explicitationem describere',
    copyDetailFailed: 'Explicitationem notificationis describere non potuit',
    backendOutOfDateTitle: 'Backend vetustior',
    backendOutOfDateMessage:
      'Backend OpenAmer vester antiquior est quam haec versio desktop et fortasse non recte functionabitur. Ut congruent, renovate.',
    installMethodUnsupportedTitle: 'Methodus institutionis non sustentata',
    updateOpenAmer: 'Renovare OpenAmer',
    updateReadyTitle: 'Renovatio parata',
    seeWhatsNew: 'Novitates vide',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT indiget ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs clavem API rejecit (401).',
      gatewayAuthFailed: 'Authenticatio gateway defecit — verifica `API_SERVER_KEY`.',
      methodNotAllowed:
        'Backend OpenAmer Desktop requestum rejecit (405 Methodus Non Permissa). Conare ut OpenAmer Desktop repraestartes.',
      microphonePermission: 'Permissio microfoni negata est.',
      openaiRejectedApiKey: 'OpenAI clavem API rejecit.',
      openaiTtsNeedsKey: 'OpenAI TTS eget `VOICE_TOOLS_OPENAI_KEY` vel `OPENAI_API_KEY`.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI reiecta est clavem API (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Configura transcriptionem vocis ut modo vocali utaris.',
      couldNotStartSession: 'Sesiō vocis incipere non potuit',
      microphoneAccessDenied: 'Aditus ad microfonem negatus est.',
      microphoneConstraintsUnsupported: 'Constrainta microfoni hoc dispositivo non sustentantur.',
      microphoneFailed: 'Microfonium defecit',
      microphoneInUse: 'Microfonium iam ab alia applicatione adhibetur.',
      microphonePermissionDenied: 'Permissio microfoni negata est.',
      microphoneStartFailed: 'Registratio per microfonum incipere non potuit.',
      microphoneUnsupported: 'Hoc tempus exsecutionis registrationem per microfonum non sustinet.',
      noMicrophone: 'Nullum microfonum inventum est.',
      noSpeechDetected: 'Nulla vox detecta est',
      playbackFailed: 'Reproductio vocis defecit',
      recordingFailed: 'Recordatio vocis defecit',
      transcriptionFailed: 'Transcriptio vocis defecit',
      transcriptionUnavailable: 'Transcriptio vocis nondum disponibilis est.',
      tryRecordingAgain: 'Iterum conare vocem recordare.',
      unavailable: 'Vox indisponibilis'
    },
    native: {
      approvalTitle: 'Approbatio necessaria',
      approveAction: 'Approba',
      rejectAction: 'Repice',
      inputTitle: 'Ingressus necessarius',
      inputBody: 'OpenAmer exspectat responsum tuum.',
      turnDoneTitle: 'OpenAmer confecit',
      turnDoneBody: 'Responsum paratum est.',
      turnErrorTitle: 'Actus defecit.',
      backgroundDoneTitle: 'Munus asynchrone finitum',
      backgroundFailedTitle: 'Munus asynchrone defecit',
      creditsTitle: 'Credita'
    },
    more: count => `${count} plura ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} nova mutatio${count === 1 ? '' : 's'} praesto est.`
  },
  billingBlock: {
    titleOpenamer: 'Credita OpenAmer exhausta sunt',
    fallbackMessage: 'Credita rationis tuae exhausta sunt. Credita adde ut pergas.',
    openBilling: 'Aperi rationem',
    addCredits: 'Credita adde',
    dismiss: 'Dismitte',
    titleProvider: provider => `Exhausti crediti — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Panelem lateralem absconde',
    showSidebar: 'Ostende paneum laterale',
    search: 'Quaere',
    searchTitle: 'Quaere sessiones, prospectus et actiones',
    swapSidebarSides: 'Inverte latera panei lateralis',
    swapSidebarSidesTitle: 'Inverte latera sessionum et exploratoris tabularum',
    hideRightSidebar: 'Occulte paneum lateralem dextrum',
    showRightSidebar: 'Ostende paneum lateralem dextrum',
    muteHaptics: 'Silencia motiones hapticas',
    unmuteHaptics: 'Restitue motiones hapticas',
    openSettings: 'Aperi configurationes',
    openStarmap: 'Aperi graphum memoriae',
    openKeybinds: 'Compendia clavium',
    layoutEditor: 'Editor dispositionis',
    layoutEditorTitle: 'Editor dispositionis â€” clic âŒ˜ reinitializes layout',
    minimize: 'Minue',
    maximize: 'Amplifica',
    closeWindow: 'Claude'
  },
  keybinds: {
    title: 'Compendia clavium',
    search: 'Quaere compendia…',
    rebind: 'Religa',
    reset: 'Restitue ad valorem praescriptum',
    resetAll: 'Restitue omnia',
    pressKey: 'Preme clavem…',
    set: 'Constituere',
    categories: {
      composer: 'Compositor',
      profiles: 'Personae',
      session: 'Sessio',
      navigation: 'Navigatio',
      view: 'Vista'
    },
    actions: {
      'keybinds.openPanel': 'Abre compendia claviaturae',
      'nav.commandPalette': 'Abre tabulam praeceptorum',
      'nav.commandCenter': 'Abre centrum praeceptorum',
      'nav.settings': 'Abre configurationes',
      'nav.profiles': 'Abre personas',
      'nav.skills': 'Abre artes',
      'nav.messaging': 'Abre nuntios',
      'nav.artifacts': 'Abre artefacta',
      'nav.cron': 'Abre munera programmata',
      'nav.agents': 'Abre agentes',
      'session.new': 'Nova sessio',
      'session.newTab': 'Nova tabula sessionis',
      'session.newWindow': 'Nova fenestra',
      'session.next': 'Sessio proxima',
      'session.prev': 'Sessio prior',
      'session.slot.1': 'Ad sessionem recentem 1',
      'session.slot.2': 'Ad sessionem recentem 2',
      'session.slot.3': 'Ad sessionem recentem 3',
      'session.slot.4': 'Ad sessionem recentem 4',
      'session.slot.5': 'Ad sessionem recentem 5',
      'session.slot.6': 'Ad sessionem recentem 6',
      'session.slot.7': 'Ad sessionem recentem 7',
      'session.slot.8': 'Ad sessionem recentem 8',
      'session.slot.9': 'Ad sessionem recentem 9',
      'session.focusSearch': 'Quaere sessiones',
      'session.togglePin': 'Affixa / solve sessionem currentem',
      'workspace.newWorktree': 'Novum worktree',
      'composer.focus': 'Foco compositorem',
      'composer.modelPicker': 'Aperge selectorem modeli',
      'composer.voice': 'Incipe / ne conversationem vocalem',
      'view.toggleSidebar': 'Alterna laterale sessionum',
      'view.toggleRightSidebar': 'Alterna navigatorem files',
      'view.toggleReview': 'Alterna panelem recognitionis',
      'view.showFiles': 'Ostende navigatorem files',
      'view.showTerminal': 'Commuta terminum',
      'view.newTerminal': 'Novus terminus',
      'view.nextTerminal': 'Terminus proximus',
      'view.prevTerminal': 'Terminus prior',
      'view.closeTerminal': 'Claude terminum',
      'view.terminalSelection': 'Selectionem terminalis ad compositorem mitte',
      'view.closeTab': 'Tabulam claude',
      'view.reopenTab': 'Tabulam clausam reaperi',
      'view.flipPanes': 'Latera barre lateralis commuta',
      'appearance.toggleMode': 'Commuta clarum / obscurum',
      'profile.default': 'Ad profilum predefinitum commuta',
      'profile.switch.1': 'Ad profilum 1 commuta',
      'profile.switch.2': 'Ad profilum 2 commuta',
      'profile.switch.3': 'Ad profilum 3 commuta',
      'profile.switch.4': 'Ad profilum 4 commuta',
      'profile.switch.5': 'Ad profilum 5 commuta',
      'profile.switch.6': 'Ad profilum 6 commuta',
      'profile.switch.7': 'Ad profilum 7 commuta',
      'profile.switch.8': 'Ad profilum 8 commuta',
      'profile.switch.9': 'Ad profilum 9 commuta',
      'profile.switch.10': 'Commuta ad profilum 10',
      'profile.switch.11': 'Commuta ad profilum 11',
      'profile.switch.12': 'Commuta ad profilum 12',
      'profile.switch.13': 'Commuta ad profilum 13',
      'profile.switch.14': 'Commuta ad profilum 14',
      'profile.switch.15': 'Commuta ad profilum 15',
      'profile.switch.16': 'Commuta ad profilum 16',
      'profile.switch.17': 'Commuta ad profilum 17',
      'profile.switch.18': 'Commuta ad profilum 18',
      'profile.next': 'Profilum proximum',
      'profile.prev': 'Profilum prius',
      'profile.toggleAll': 'Commuta visum omnium profilerum',
      'profile.create': 'Profilum crea',
      'composer.send': 'Nuntium mitte',
      'composer.newline': 'Lineam novam insere',
      'composer.steer': 'Currenlem vicem dirige',
      'composer.queue': 'Nuntium in fila mitte',
      'composer.sendQueued': 'Proximam vicem ex fila mitte',
      'composer.mention': 'Refer files, folders, URLs',
      'composer.slash': 'Palette mandati uncini',
      'composer.help': 'Auxilium rapidum',
      'composer.history': 'Alterna fenestrulam / historiam',
      'composer.cancel': 'Claude fenestrulam · cancela cursum'
    },
    subtitle: open => `Clicca brevi ad reassignandum · ${open} reaperit hunc pannellum.`,
    conflictWith: label => `Etiam ligatum ad “${label}”`
  },
  language: {
    label: 'Lingua',
    description: 'Elige linguam interfaciei computatoris.',
    saving: 'Servando linguam…',
    saveError: 'Renovatio linguae frustravit',
    switchTo: 'Permuta linguam',
    searchPlaceholder: 'Quaere linguas…',
    noResults: 'Nullae linguae inventae'
  },
  settings: {
    closeSettings: 'Claude configurationes',
    exportConfig: 'Exporta configurationem',
    importConfig: 'Importa configurationem',
    resetToDefaults: 'Restitue ad valores praedefinitos',
    resetConfirm: 'Restitue omnes configurationes ad valores praedefinitos OpenAmer?',
    exportFailed: 'Exportatio frustravit',
    resetFailed: 'Restitutio frustravit',
    nav: {
      providers: 'Providentores',
      providerAccounts: 'Rationes',
      providerApiKeys: 'Claves API',
      providerCustomEndpoints: 'Terminationes perspectivae',
      gateway: 'Porta',
      apiKeys: 'Instrumenta et claves',
      keybinds: 'Combinationes clavium',
      keysTools: 'Instrumenta',
      keysSettings: 'Configurationes',
      archivedChats: 'Colloquia archiviata',
      about: 'De',
      billing: 'Facturatio',
      notifications: 'Notificiationes',
      plugins: 'Pluginia',
      mcp: 'MCP',
      groups: {
        chat: 'Colloquia & responsa',
        connect: 'Accessus & claves',
        behavior: 'Mores',
        surface: 'Interfacies',
        system: 'Systema'
      },
      appearanceViews: {
        display: 'Ostentatio',
        language: 'Lingua',
        pet: 'Comes',
        theme: 'Thema'
      },
      modelViews: {
        main: 'Exemplar principale',
        fallback: 'Exemplaria subsidiaria',
        auxiliary: 'Exemplaria auxiliaria',
        subagents: 'Subagentes',
        moa: 'Mixtura agentium'
      }
    },
    plugins: {
      empty: 'Nondum plugin desktop installed.',
      kinds: {
        bundled: 'inclusus',
        disk: 'in disco',
        runtime: 'tempus exsecutionis'
      },
      title: 'Pluginia desktopis',
      blurb:
        'Extensiones interfaciei in hac app ampliatas — cum compilatione inclusae, vel in folderem `desktop-plugins` deiectae (inclusis illis quas OpenAmer scribit). Deactivatio pluginium statim eximit eam et post repostas persistit.',
      openFolder: 'Aperi folderum pluginiorum',
      rescan: 'Iterum recognosce',
      reveal: 'Ostende in gestore files',
      enable: 'Active',
      disable: 'Deactive',
      failed: 'falsum',
      count: n => `${n} instituta`,
      manage: 'Administra supplementa agentis'
    },
    notifications: {
      title: 'Notificationes',
      intro:
        'Notificationes nativas desktop, separataes de notificationibus intra applicationem. Hae sunt locales huic computatro — quisque computator proprias configurationes servat.',
      enableAll: 'Activa notificationes',
      enableAllDesc: 'Commutator principalis. Hunc extingue ad omnes notificationes infra silendas.',
      focusedHint: 'Alertae completionis solum emittuntur dum OpenAmer in fundo versatur.',
      kinds: {
        approval: {
          label: 'Approbatio necessaria',
          description: 'Mandatum exspectat ut ipsum approbes aut respicias.'
        },
        input: {
          label: 'Datum necessarium',
          description: 'OpenAmer quaestionem posuit aut verbum secretum aut secretum eget.'
        },
        turnDone: {
          label: 'Responsum paratum',
          description: 'Turnus desiit dum OpenAmer in fundo versabatur.'
        },
        turnError: {
          label: 'Turnus defecit',
          description: 'Turnus cum errore desiit.'
        },
        backgroundDone: {
          label: 'Munus in fundo finitum',
          description: 'Mandatum terminale in fundo exfectum est.'
        },
        credits: {
          label: 'Alertae creditorum',
          description: 'Aditus ad creditum interruptus est vel restitutus.'
        }
      },
      test: 'Nuntium probationis mitte',
      testTitle: 'OpenAmer',
      testBody: 'Nuntia bene procedunt.',
      testSent: 'Probatum missum est. Si nihil apparet, iura nuntiorum systematis tui et Foco/Non perturbare verifica.',
      testUnsupported: 'Hoc systema nuntia nativa non suscipit.',
      completionSoundTitle: 'Sonus completionis',
      completionSoundDesc: 'Sonat cum vice agentialis finitur. Praescriptum elige et hic proba.',
      completionSoundPreview: 'Proba'
    },
    sections: {
      model: 'Modelus',
      chat: 'Colloquium',
      appearance: 'Aspectus',
      workspace: 'Area operis',
      safety: 'Salus',
      memory: 'Memoria et Contextus',
      voice: 'Vox',
      advanced: 'Avanzatum'
    },
    searchPlaceholder: {
      about: 'De programate OpenAmer',
      config: 'Quaere in configurationibus...',
      gateway: 'Connectio gateway...',
      keys: 'Quaere claves API...',
      mcp: 'Quaere servos MCP...',
      sessions: 'Quaere sessiones archivatas...'
    },
    modeOptions: {
      light: {
        label: 'Lucidus',
        description: 'Superficies desktopi clarae'
      },
      dark: {
        label: 'Obscurus',
        description: 'Spatium laboris sine nitoris'
      },
      system: {
        label: 'Systema',
        description: 'Sequi aspectum systematis'
      }
    },
    appearance: {
      title: 'Aspectus',
      intro:
        'Hae sunt praeferentiae visualizationis solum pro desktop. Modus regit claritatem; thema regit palettam accentuum et stilum superficiei colloquii.',
      colorMode: 'Modus colorum',
      colorModeDesc: 'Elige modum fixum vel permitte OpenAmer ut systematis tuum sequatur.',
      toolViewTitle: 'Ostensio invocationum instrumentorum',
      toolViewDesc: 'Productum occultat datos instrumentorum; Technicum ostendit omnes census et eventus.',
      uiScaleTitle: 'Scala interfaciei',
      translucencyTitle: 'Translucentia fenestrae',
      translucencyDesc: 'Vide tuum desktop per totam fenestram. solum macOS et Windows.',
      backdropTitle: 'Fundus colloquii',
      backdropDesc: 'Imago statuae tenuis post colloquium.',
      pet: {
        intro:
          'Adopta mascottedem animatam petdex, quae super appem volat et ad OpenAmer actiones respondet: dum instrumenta exsequuntur currit, in successo exsultat, in erroribus maerore afficitur.',
        restartHint:
          'Bestiae celeris resurrectione indigent — applicatio currens ante hanc facultatem incepta est. Exi et OpenAmer iterum aperi, deinde huc redi.',
        on: 'Actum',
        off: 'Inactive',
        scaleTitle: 'Magnitudo',
        scaleDesc: 'Magnitudinem mascottae volantis muta. Statim ubique adhibetur.',
        roamTitle: 'Vagari',
        roamDesc: 'Permitte bestiae, ut otiosa per fenestram sola vagetur.',
        chooseTitle: 'Elige bestiam',
        chooseDesc: 'Electio eam instalat (si necesse est) et activam facit.',
        searchPlaceholder: 'Bestias quaere…',
        unreachable: 'Non potuit taberna petdex attingi. Connexionem verifica et hanc paginam iterum aperi.',
        installedTag: 'installata',
        generatedTag: 'Generata',
        deleteBody: 'Hoc bestiam permanenter delet — reinstallari non potest.',
        deleteConfirm: 'Deleri',
        renameTitle: 'Bestiae nomen muta',
        renamePlaceholder: 'Bestiae nomen indi',
        renameSave: 'Servare',
        noneAvailable: 'Hoc tempore nullae bestiae available sunt quas accendere possis.',
        turnOnFailed: 'Non potuit bestiolam accendere.',
        turnOffFailed: 'Non potuit bestiolam exstinguere.',
        title: 'Bestia',
        noMatch: query => `Nulla animalia conveniunt "${query}".`,
        countCapped: (cap, total) => `Monens ${cap} ex ${total} — tange ad restringendum.`,
        count: n => `${n} animal domesticum${n === 1 ? '' : 's'}.`,
        uninstall: name => `Deinstallare ${name}`,
        delete: name => `Dele ${name}`,
        deleteTitle: name => `Delere ${name}?`,
        rename: name => `Renominare ${name}`,
        exportPet: name => `Exportare ${name}`,
        adoptFailed: slug => `Non potuit adoptare ${slug}`,
        uninstallFailed: slug => `Non potuit deinstallare ${slug}`,
        renameFailed: slug => `Non potuit renominare ${slug}`,
        exportFailed: slug => `Non potuit exportare ${slug}`
      },
      embedsTitle: 'Incorporationes inlined',
      embedsDesc:
        'Praevisus locupletatos ex fontibus tertiis (YouTube, X, …) onero. Interroga locum-tenentem ostendit, dum cuique permittis; Semper eos sponte onerat; Extrinsecus simplices nexus conservat.',
      embedsAsk: 'Interroga',
      embedsAlways: 'Semper',
      embedsOff: 'Extrinsecus',
      product: 'Productum',
      productDesc: 'Actio instrumenti ad hominem accommodata, summariis brevibus.',
      technical: 'Technicum',
      technicalDesc: 'Argumenta et eventus instrumenti nudi et res subtiliores includuntur.',
      themeTitle: 'Thema',
      themeDesc: 'Tantum paleti desktop. Modus selectus superponitur.',
      installTitle: 'Installe ex VS Code',
      installDesc:
        'Id extensionis Marketplace insere (e.g. dracula-theme.theme-dracula) ut thema coloratum in paletum desktop convertas.',
      installButton: 'Installa',
      installing: 'Installatur…',
      installError: 'Thema illud installari non potuit.',
      removeTheme: 'Thema elimina',
      importedBadge: 'Importatum',
      installPlaceholder: 'editor.extensio',
      uiScaleDesc: (percent: number) => `Actuālis: ${percent}%.`,
      embedsReset: (count: number) => `Restitue ${count} permissum ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Servatum pro ${profile} profilo — omnis profilum suum thema servat.`,
      installed: name => `Installatum “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Viride neon in nigro — terminale matricis',
        ember: 'Coccineum calidum et aes — aura fornacis',
        midnight: 'Caeruleum violaceum profundum cum accentibus frigidis',
        mono: 'Scala canorum munda — minima et intenta',
        openamer: 'Neutra vitrea cum accentibus caeruleis OpenAmer',
        'openamer-2026': 'Gry neutra, actiones fere nigrae, compositor pillularum — norma anni 2026',
        slate: 'Slateus caeruleus frigidus — thema developeris intentum',
        'openamer-2027': 'Tela chartacea stratificata, obscurum obsidianum, unum signum caeruleum — norma 2027'
      },
      themeSearchPlaceholder: 'Quaere thema tua aut VS Code Marketplace…',
      themeMarketplaceTag: 'Ex VS Code Marketplace'
    },
    about: {
      heading: 'OpenAmer Tabula',
      versionUnavailable: 'Versio non est praesto',
      updates: 'Novitates',
      checkNow: 'Nunc quaere',
      checking: 'Quaerens…',
      seeWhatsNew: 'Vide quid novi sit',
      updateNow: 'Nunc renova',
      releaseNotes: 'Notitiae emissionis',
      onLatest: 'Habes versionem novissimam.',
      installing: 'Nova versio nunc instalatur.',
      cantUpdate: 'Haec compilatio non potest se ipsam renovare intra applicationem.',
      cantReach: 'Ad servitium novitatum pervenire non potuimus.',
      tapCheck: 'Tange "Nunc quaere" ut novitates quaeras.',
      justNowSuffix: '· iam nunc',
      automaticUpdates: 'Novitates automaticae',
      automaticUpdatesDesc:
        'OpenAmer novitates automatice post tergum quaerit et te certiorem facit cum una parata sit.',
      never: 'numquam',
      justNow: 'iam nunc',
      version: value => `Versio ${value}`,
      updateReady: count => `Nova renovatio parata est (${count} mutatio${count === 1 ? '' : 's'} inclusa).`,
      lastChecked: age => `Ultimum verificatum ${age}`,
      branchCommit: (branch, commit) => `Ramus ${branch} · Commit ${commit}`,
      minAgo: count => `Ante ${count} minuta`,
      hoursAgo: count => `Ante ${count} horas`,
      daysAgo: count => `Ante ${count} dies`
    },
    credentials: {
      saving: 'Salvestatio',
      pasteKey: 'Clavem insere',
      optional: 'Optativum',
      enterValueFirst: 'Prius valorem introducite.',
      couldNotSave: 'Credentiale salvare non potuit.',
      remove: 'Removere',
      getKey: 'Obtine clavem',
      pasteLabelKey: label => `Colla clavem ${label}`
    },
    envActions: {
      credentialActions: 'Actiones credentialium',
      manageInKeys: 'Administra in clavibus API',
      docs: 'Documenta',
      hideValue: 'Oculta valorem',
      revealValue: 'Ostende valorem',
      replace: 'Substitue',
      set: 'Constitue',
      clear: 'Vacua fac',
      actionsFor: label => `Actio pro ${label}`
    },
    gateway: {
      loading: 'Configurationes portae onerantur...',
      unavailableTitle: 'Configurationes portae inexplicabiles',
      unavailableDesc: 'Pons IPC desktopicus configurationes portae non exhibet.',
      title: 'Nexus portae',
      envOverride: 'Supressio ambientalis',
      intro:
        'OpenAmer Desktop initio propriam portam localem incipit. Utere porta remota cum vis hoc programma regere OpenAmer backend iam in.functione in alia machina vel post proxy fidum. Elige profilum infra ut proprium hostem remotum habeat.',
      appliesTo: 'Applicatur ad',
      allProfiles: 'Omnia profila',
      defaultConnection: 'Nexus praedefinitus omni profilo sine propria suppressione.',
      envOverrideTitle: 'Variabiles ambientales hanc sessionem desktopicam regunt.',
      envOverrideDesc:
        'Dele OPENAMER_DESKTOP_REMOTE_URL et OPENAMER_DESKTOP_REMOTE_TOKEN ut configurationem servatam infra utaris.',
      cloudNoAgents: {
        before: 'Nulli agentes in hoc ratione inventi sunt. Unum crea in',
        linkText: 'portali OpenAmer',
        after: ', deinde rursus redactionem fac.'
      },
      cloudRefresh: 'Recarga',
      cloudConnect: 'Coniunge',
      cloudConnecting: 'Coniungitur…',
      cloudDiscoverFailed: 'Agentes tuos OpenAmer CloudLoaded non potuit',
      cloudConnectFailed: 'Cum eo agente coniungi non potuit',
      cloudSignInFailed: 'Ingressus in OpenAmer Cloud frustra fuit',
      cloudSignedOutTitle: 'Ex OpenAmer Cloud exiisti',
      cloudSignedOutMessage: 'Sessio OpenAmer Cloud vacata est.',
      cloudConnectedTitle: 'Coniunctum',
      cloudConnectedPill: 'Coniunctum',
      cloudAgentProvisioning: 'Provisionatur…',
      remoteUrlTitle: 'URL remotum',
      remoteUrlDesc:
        'URL basalis pro backend tabularum remoto. Praefixes pathorum adiuvuntur, exempli gratia /openamer.',
      probing: 'Modum authenticationis huius portae comprobans…',
      probeError:
        'Hanc portam adhuc attingere non potuit. URLum verifica — methodus authenticationis apparebit cum respondeat.',
      signedIn: 'Ingressus',
      signIn: 'Ingressus',
      signOut: 'Exi',
      authTitle: 'Authenticatio',
      authSignedInPassword: 'Haec porta nomen usoris et secretum adhibet. Accedisti; sessio sponte renovatur.',
      authSignedInOauth: 'Haec porta OAuth adhibet. Accedisti; sessio sponte renovatur.',
      authNeedsPassword:
        'Haec porta nomen usoris et secretum adhibet. Accede ut hanc applicationem fenestrae auctorizes.',
      tokenTitle: 'Tessera sessionis',
      tokenDesc:
        'Tessera sessionis tabulae, quae aditum REST et WebSocket praebet. Vacua relinque ut tessera servata retineatur.',
      savedToken: 'servatum',
      pasteSessionToken: 'Insere tesseram sessionis',
      testRemote: 'Proba remotionem',
      saveForRestart: 'Serva ad proximum initium',
      saveAndReconnect: 'Serva et reconiunge',
      diagnostics: 'Diagnostica',
      diagnosticsDesc: 'Aperi `desktop.log` in gestoribus tuis — utile est cum porta ad inceptum non venit.',
      openLogs: 'Aperi acta',
      incompleteTitle: 'Porta remota incompleta',
      incompleteSignIn: 'Insere URL remotum et accede antequam ad remotionem transeas.',
      incompleteToken: 'Insere URL remotum et tesseram sessionis antequam ad remotionem transeas.',
      incompleteSignInTest: 'Insere URL remotum et accede ante probationem.',
      incompleteTokenTest: 'Insere URL remotum et tesseram sessionis ante probationem.',
      enterUrlFirst: 'Prius URL remotum introducendum est.',
      restartingTitle: 'Connexio portae restituitur',
      savedTitle: 'Parametri portae servati sunt',
      restartingMessage: 'OpenAmer Desktop rursus connectetur parametris servatis — shell manet apertum.',
      savedMessage: 'Servatum usque ad proximum initium.',
      reachableTitle: 'Porta remota attingitur',
      signedOutTitle: 'Sessio conclusa est',
      signedOutMessage: 'Sessio portae remotae deleta est.',
      failedLoad: 'Parametri portae onerari non potuerunt',
      signInFailed: 'Ingressus non contigit',
      signOutFailed: 'Exitus non contigit',
      testFailed: 'Probatio portae remotae non contigit',
      applyFailed: 'Parametri portae applicari non potuerunt',
      saveFailed: 'Parametri portae servari non potuerunt',
      sshTitle: 'Per SSH connecte',
      sshDesc:
        'OpenAmer in systemate remoto per SSH launching, ad hanc applicationem per tunnelum ductum — nihil est quod initium facias vel te ipsum exponas. Aditum functioning ad machinam per SSH clavibus fundatum requiritur.',
      sshTrustHint: 'Prima clavis machinae praesentatae fidem habet et adfixa est; variationes posteriores probantur.',
      sshHostTitle: 'Machina',
      sshHostDesc: 'user@host, aut alias Host ex ~/.ssh/config.',
      sshHostPick: 'Elige machinam…',
      sshErrNotInstalled:
        'OpenAmer non est instalatum in hosto remoto. Installe illud ibi (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) aut constitue iter OpenAmer.',
      sshErrPlatform:
        'Platforma remota non supportata. Modus OpenAmer Desktop SSH hostes remotos Linux, macOS et Windows sustinet.',
      sshErrTimeout: 'Connexio SSH tempore expiravit. Host fortasse non attingitur aut dormit.',
      sshErrUpdateRequired: 'Ammoda OpenAmer in hosto remoto ante connexionem cum Desktop SSH.',
      sshErrUnknown: 'Connexio SSH frustata est.',
      sshHostPickTitle: 'Hospes',
      sshHostPickDesc: 'Pseudonymum Hospitis ex ~/.ssh/config, aut Proprium ut unum scribas.',
      sshHostCustom: 'Proprium (manu introduce)…',
      sshUserTitle: 'Usor',
      sshUserDesc: 'Vacuum = ~/.ssh/config aut usor qui nunc es.',
      sshUserPlaceholder: 'ex ~/.ssh/config',
      sshPortTitle: 'Portus',
      sshPortDesc: 'Vacuum = 22 aut portus ~/.ssh/config.',
      sshKeyTitle: 'Filea identitatis',
      sshKeyDesc: 'Iter clavis privatae. Vacuum = ssh-agent aut ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Iter OpenAmer (optivum)',
      sshOpenAmerPathDesc: 'Iter plenum ad programmam openamer remotam. Vacuum = detectio automatica.',
      sshOpenAmerPathPlaceholder: 'Detectio automatica',
      sshTestConnection: 'Proba SSH',
      sshConnect: 'Coniunge',
      sshButtonsHint: 'Salva in proximo initio valebit. Coniunge nunc rursus.',
      sshIncompleteHost: 'Hospem SSH ante connexionem introduce.',
      sshErrUnreachable: 'Non potuisti hospem illum per SSH adire. Hospem, portum, et rete tuum verifica.',
      sshErrAuth:
        'Authenticationem SSH defecit. Clavem tuam in ssh-agent (ssh-add) inice vel IdentityFile in ~/.ssh/config statue — OpenAmer ssh non interactive exsequitur.',
      sshErrHostKey:
        'Clavis hospitis MUTATA est ex quo novissime coniunctus es. Confirma hoc exspectatum esse, deinde ssh-keygen -R <host> exsequere et rursus coniunge.',
      modeTitle: 'Modus connexionis',
      localTitle: 'Porta localis',
      localDesc:
        'Incipe systema posterius OpenAmer privatum in localhost. Hoc est praedefinitum et sine rete operatur.',
      inheritTitle: 'Utere porta praedefinita',
      inheritDesc: 'Superpositionem huius profili elimina et utere connexione praedefinita.',
      remoteTitle: 'Porta remota',
      remoteDesc: 'Hanc fenestrulam loci connects ad backend remotum OpenAmer.',
      remoteAuthHint:
        'Portae ap remotae OAuth aut nomen et tessera utuntur; ea ipsis servitio praeditae token sessionis uti possunt.',
      cloudDesc: 'Semel in OpenAmer Cloudcum inita et ex agentibus in ratione tua elige — nullum URL ad glutendum est.',
      cloudSignIn: 'In OpenAmer Cloud inita',
      cloudSignedIn: 'In OpenAmer Cloud initus es',
      cloudNeedsSignIn: 'In OpenAmer Cloud inita ut agentes in ratione tua repicias.',
      cloudSignedInDesc: 'Initus es. Agtem infra elige; sessio sponte renovatur.',
      cloudAgentsTitle: 'Agentes tui',
      cloudOrgPickerTitle: 'Organizationem elige',
      cloudOrgSelect: 'Selige',
      cloudOrgChange: 'Organizationem muta',
      cloudLoadingAgents: 'Agentes tui onerantur…',
      cloudTitle: 'OpenAmer Nubes',
      cloudSignInTitle: 'OpenAmer Nubes',
      profileConnection: profile =>
        `Conexio utitur tantum cum “${profile}” est activus profilus. Elige Utere portam praedefinitam ad tollendum eius superimposition.`,
      cloudOrgRole: role => `Munus: ${role}`,
      cloudConnectedTo: name => `Conectatus ad ${name}.`,
      cloudStatusLabel: status => `Status: ${status}`,
      signInWith: provider => `Intra cum ${provider}`,
      authNeedsOauth: provider => `Haec porta OAuth utitur. Intra cum ${provider} ad autorizationem huius desktop app.`,
      existingToken: value => `Token existentis ${value}`,
      connectedTo: (baseUrl, version) => `Conectatus ad ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Accessibilis: ${host} (${platform}) — OpenAmer inventum`
    },
    keys: {
      loading: 'Onus clavium API et credenzialium...',
      failedLoad: 'Onus clavium API frustatum est',
      empty: 'Nihil adhuc in hac categoria configuratum est.'
    },
    mcp: {
      loading: 'Onus servisorum MCP...',
      failedLoad: 'Onus configurationis MCP frustatum est',
      nameRequiredTitle: 'Nomen requiritur',
      nameRequiredMessage: 'Da huic servisori MCP clavem configurationis.',
      objectRequired: 'Configuratio servitoris debet esse obiectum JSON',
      invalidJson: 'JSON MCP invalidus',
      saveFailed: 'Salvare frustatum est',
      removeFailed: 'Removere frustatum est',
      gatewayUnavailableTitle: 'Gateway indisponibilis',
      gatewayUnavailableMessage: 'Reconecte gateway ante reonerationem MCP.',
      reloadedTitle: 'Instrumenta MCP rursus onerata sunt',
      reloadedMessage: 'Novae schemata instrumentorum ad turnos novos applicantur.',
      reloadFailed: 'Recarga MCP defecit',
      savedTitle: 'Servitor MCP servatus est',
      newServer: 'Novus servitor',
      reload: 'Recargare MCP',
      reloading: 'Recargatur...',
      emptyTitle: 'Nulli servitores MCP',
      emptyDesc: 'Adde servitorem stdio vel HTTP ut instrumenta MCP exponas.',
      disabled: 'inactivum',
      editServer: 'Editare servitorem',
      name: 'Nomen',
      serverJson: 'JSON servitoris',
      remove: 'Removere',
      saveServer: 'Servare servitorem',
      test: 'Probare connexionem',
      testing: 'Probatur...',
      testFailed: 'Connexio defecit',
      tabServers: 'Servitores',
      tabCatalog: 'Catalogus',
      catalogLoading: 'Catalogus MCP oneratur...',
      catalogLoadFailed: 'Catalogus MCP onerari non potuit',
      catalogEmpty: 'Nulla elementa catalogi available.',
      catalogInstalled: 'Installatum',
      catalogEnabled: 'Activatum',
      catalogNeedsInstall: 'Exstruendum est',
      catalogInstall: 'Instalare',
      catalogInstalling: 'Instalatio...',
      catalogEnvRequired: 'Introduce valores requiscos ante installationem.',
      statusConnecting: 'Connectens…',
      statusNeedsAuth: 'Authenticatio necessaria est',
      statusOff: 'Inactivum',
      allServers: 'Omnes servitores',
      authenticatedTitle: 'Authenticatus',
      waitingForBrowser: 'Exspectatio navigatoris…',
      authenticate: 'Authenticare',
      unsavedConnect: 'Inservatum — serva mcp.json ad conectendum.',
      noOutput: 'Nihil adhuc editum.',
      statusError: 'Erratum',
      savedMessage: name => `${name} applicatur post MCP reinitio.`,
      testOk: count => `Conectatus — ${count} instrumentum${count === 1 ? '' : 's'} praesto`,
      enableServer: name => `Activare ${name}`,
      disableServer: name => `Desactivare ${name}`,
      serverEnabled: name => `${name} activus — applicatur ad novas sessiones.`,
      serverDisabled: name => `${name} inactivus — applicatur ad novas sessiones.`,
      toggleFailed: name => `Defectum ad commutandum ${name}`,
      catalogInstallStarted: name => `Installans ${name}... applicatur ad novas sessiones cum perficiatur.`,
      catalogInstallFailed: name => `Defectum ad installandum ${name}`,
      catalogEnvPrompt: name => `${name} credentiam requirit`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} activus`,
      authenticatedMessage: (server, count) => `${server}: ${count} instrumenta`,
      enableTool: tool => `Activare ${tool}`,
      disableTool: tool => `Desactivare ${tool}`
    },
    providers: {
      disconnectInTerminal: 'Disconnecte (executat imperium ablationis in terminali)',
      removedTitle: 'Ratio deleta',
      noProviderKeys: 'Nullae claves API praebitorum available.',
      searchKeys: 'Quaere praebitores…',
      noKeysMatch: 'Nemo praebitor inquisitioni tuae consentit.',
      localEndpoint: {
        title: 'Endpointum locale / proprium',
        description:
          'Dirige OpenAmer ad quemcumque endpointum OpenAI-compatibilem (Zyphra, vLLM, llama.cpp, Ollama, etc.).'
      },
      loading: 'Praebitores onerantes...',
      connectAccount: 'Accountum iunge',
      haveApiKey: 'Tene cladem API?',
      intro: 'SubscriptioneSigned in — nulla clade API exhaurienda. OpenAmer pro te in app hac sign-in Runs.',
      connected: 'Iunctum',
      collapse: 'Contrahite',
      connectAnother: 'Alium provisorem iunge',
      otherProviders: 'Alii provisores',
      disconnect: 'Disiunge',
      removeConfirm: provider => `Removere ${provider}?`,
      removeExternalGeneric: provider => `${provider} a suo CLI administratur — ibi id removere.`,
      removeKeyManaged: provider => `${provider} ex clave API configuratur. Removere eam ex Clavibus API.`,
      removeTerminalConfirm: (provider, command) =>
        `Disconectare ${provider}? Hoc exsequitur "${command}" in terminali ad credendum effugandum.`,
      removeTerminalRunning: provider => `Exsecutio ${provider} disconnect in terminali…`,
      removedMessage: provider => `${provider} remotum est.`,
      failedRemove: provider => `Non potuit removere ${provider}`
    },
    sessions: {
      loading: 'Sessions archivatas onerantes…',
      archivedTitle: 'Sessions archivatae',
      emptyArchivedTitle: 'Nihil archivatum',
      emptyArchivedDesc: 'Archiva conversatio ut hic abscondatur.',
      unarchive: 'Dearchivare',
      deletePermanently: 'Delere perpetuo',
      restored: 'Restitutum',
      autoArchiveTitle: 'Auto-archivare conversaciones vetustas',
      autoArchiveDesc:
        'Automate archiva conversationes quas diu non tetigisti. Conversationes fixae numquam archivantur, et nihil deletur — conversationes archivatae tantum huc moventur.',
      autoArchiveDaysLabel: 'Archivare post',
      autoArchiveDaysUnit: 'dies inactivityis',
      autoArchiveFailed: 'Ex archivio automatico renovari non potuit',
      defaultDirTitle: 'Directorium praescriptum operis',
      defaultDirDesc:
        'Sessiones novae in hoc directorio incipiunt, nisi aliud elegeris. E indefinitum relinque ut directorio domus tuae utaris.',
      change: 'Muta',
      choose: 'Elige',
      clear: 'Purga',
      notSet: 'Non praescriptum',
      failedLoad: 'Sessiones ex archivis colligi non potuerunt',
      unarchiveFailed: 'Ex archivo educere non potuit',
      deleteFailed: 'Deletio frustra fuit',
      updateDirFailed: 'Directorium praescriptum mutari non potuit',
      clearDirFailed: 'Directorium praescriptum purgari non potuit',
      archivedIntro:
        'Chattera archiva lateri obscurantur, sed omnes nuntios suos retinent. Ctrl/âŒ˜-clic chatteram in latero ut archivetur.',
      defaultDirUpdated:
        'Directorio proiecti praedefinitus renovatus — incipere novum colloquium (Ctrl/⌘+N) ad effectum.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Perpetuā deletio "${title}"? Hoc non revertitur.`,
      defaultsTo: label => `Praedefinit ad ${label}.`
    },
    toolsets: {
      loadingConfig: 'Configuratio in cursu',
      savedTitle: 'Credentiale servatum',
      removedTitle: 'Credentiale remotum',
      set: 'Constitue',
      notSet: 'Non praescriptum',
      selectedTitle: 'Fons electus',
      failedLoad: 'Configuratio instrumentorum colligi non potuit',
      noProviderOptions:
        'Haec instrumenta nullos praestatores habent — activa, et cum configuratione tua_CURRENTE funginuntur.',
      noProviders: 'Nunc huic instrumentorum coceptui nulli praestatorespraesto sunt.',
      ready: 'Paratum',
      needsSignIn: 'Inscriptionem requirit',
      needsSetup: 'Configurationem requirit',
      openamerIncluded: 'In subscriptione OpenAmer inclusum — in OpenAmer Portal inscribe ut activetur.',
      openamerAuthNeededTitle: 'In OpenAmer Portal inscribe',
      openamerAuthSignIn: 'Inscribe',
      openamerAuthDoneTitle: 'OpenAmer Portal conexum',
      openamerAuthDoneMessage: 'Nunc subscriptionis tuae servitores activi sunt.',
      openamerAuthFailed: 'Inscriptio in OpenAmer Portal non completa est',
      noApiKeyRequired: 'Nulla clavis API requiritur.',
      postSetupInstalledHint: 'Installatum. Configurationem iterum exseque tantum si quid ruptum est.',
      postSetupRun: 'Configurationem exsequere',
      postSetupRerun: 'Configurationem iterum exsequere',
      postSetupInstalled: 'Installatum',
      postSetupRunning: 'Installatio…',
      postSetupStarting: 'Initium…',
      postSetupCompleteTitle: 'Configuratio completa',
      postSetupErrorTitle: 'Configuratio cum erroribus finita',
      webCapabilityUnset: 'non definitum',
      webUseForSearch: 'Pro quaesitu adhibendum',
      webUseForExtract: 'Pro extractione adhibendum',
      webUsedForSearch: 'Motor quaesitus',
      webUsedForExtract: 'Motor extractionis',
      loadingModels: 'Catalogus modelorum oneratur...',
      modelSectionTitle: 'Modelus',
      modelInUse: 'In usu',
      modelDefault: 'praedefinitum',
      modelInactiveHint: 'Hunc motorem prius elige ut modelum eius mutes.',
      modelSelectedTitle: 'Modelus selectus',
      terminalBackend: {
        sectionTitle: 'Motor executionis',
        loading: 'Motores executionis explanantur…',
        failedLoad: 'Motores terminalisLoaded',
        ready: 'Paratum',
        needsSetup: 'Configurationem requirit',
        unavailable: 'Non praesto',
        inUse: 'In usu',
        selectedTitle: 'Motor selectus',
        needsSetupHint: 'Hunc motorem iam potes eligere; mandata deficient antequam configuratio perficiatur.',
        selectedMessage: backend => `Mandata terminalia nunc per ${backend} exsequuntur. Ad novas sessiones pertinet.`,
        failedSelect: backend => `Selectio ${backend} defecit`
      },
      savedMessage: key => `${key} renovatum est.`,
      removedMessage: key => `${key} remotum est.`,
      failedSave: key => `Defectum ad servandum ${key}`,
      failedRemove: key => `Defectum ad removere ${key}`,
      failedReveal: key => `Defectum ad revelandum ${key}`,
      removeConfirm: key => `Removere ${key} ex .env?`,
      selectedMessage: provider => `${provider} nunc activum est.`,
      failedSelect: provider => `Defectum ad seligere ${provider}`,
      openamerAuthNeededMessage: provider =>
        `${provider} servatum est, sed non activabitur donec te in OpenAmer Portal identificaveris.`,
      postSetupHint: step =>
        `Haec backend necessitas installatio una tempore (${step}). Currit in hac machina — potest aliquot minuta capere.`,
      postSetupCompleteMessage: step => `${step} instalatum est.`,
      postSetupErrorMessage: step => `Inspecta ${step} log.`,
      postSetupFailed: step => `Defectum ad exsequendum ${step} setup`,
      webSearchActive: backend => `Quaere: ${backend}`,
      webExtractActive: backend => `Extrahere: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} nunc interrete ${capability} tractat.`,
      failedSelectCapability: provider => `Defectum ad statuere ${provider}`,
      modelCount: count => `${count} modelum${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} ad novas sessiones pertinet.`,
      failedSelectModel: model => `Defectum ad seligere ${model}`
    },
    config: {
      none: 'Nihil',
      noneParen: '(nihil)',
      builtinOnly: 'Solum insita',
      notSet: 'Non constitutum',
      commaSeparated: 'Valores coma separati',
      loading: 'Oneratio configurationis OpenAmer...',
      emptyTitle: 'Nihil configurandum',
      emptyDesc: 'Haec sectio nullas optiones configurabiles habet.',
      failedLoad: 'Impossibile configurationes onerare',
      autosaveFailed: 'Salvatio automatica non successit',
      imported: 'Configuratio importata',
      invalidJson: 'Configuratio JSON invalida',
      keepAwakeTitle: 'Computerem vigilem servare',
      keepAwakeDesc:
        'Impedite huic machinae ut dormiat, ut processus longi vel nocturni per totam noctem continuantur. Monitum tamen obscurari potest.'
    },
    model: {
      loading: 'Configuratio modeli oneratur...',
      appliesDesc:
        'Applicatur sessionibus novis. Utere selectorem modeli in compositorio ad chatem activam celeriter commutandam.',
      provider: 'Provisor',
      model: 'Modelum',
      applying: 'Applicatur...',
      defaultsLabel: 'Praefinita',
      reasoning: 'Ratiocinatio',
      reasoningOff: 'Inactive',
      defaultsFailed: 'Errōrum in servandīs praefinitīs modelī',
      auxiliaryTitle: 'Modela auxiliaria',
      resetAllToMain: 'Omnia ad prīncipālem redīni',
      auxiliaryDesc:
        'Taska auxiliaria ex tūm per modēlum prīncipālem currunt. Modēlum proprium cuilibet taskō adscrībe ut praefīnītum excedat.',
      setToMain: 'Ad prīncipālem statuere',
      change: 'Mūtā',
      autoUseMain: 'automaticum · uterere modēlō prīncipālī',
      providerDefault: '(praefīnitum prōvidēris)',
      fallbackAdd: 'Adde modēlum alternātum',
      fallbackEmpty: 'Nōn sunt modela alternātīva — modēlum praefīnītum adhibētur, nisi cadit.',
      notInCatalog:
        'nōn est in inventōriō modelōrum huius prōvidēris — vocātiōnes ad modēlum servātum recurrere possunt.',
      tasks: {
        vision: {
          label: 'Vīsus',
          hint: 'Analysīs imaginis'
        },
        web_extract: {
          label: 'Extractio ex web',
          hint: 'Summārium pāgīnae'
        },
        compression: {
          label: 'Compressio',
          hint: 'Contextus compactio'
        },
        skills_hub: {
          label: 'Hub habilitatum',
          hint: 'Investigatio habilitatum'
        },
        approval: {
          label: 'Approbatio',
          hint: 'Approbatio automatica sapiens'
        },
        mcp: {
          hint: 'Dirigere instrumentorum MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Generatio tituli',
          hint: 'Tituli sessionum'
        },
        curator: {
          hint: 'Recensio usus habilitatum',
          label: 'Custōs'
        }
      },
      moaDesc:
        'Configura praescripta nominata quae ut exempla sub provider Mixture of Agents apparent. Aggregator est ipsum exemplar agens - omnem gradum ansae instrumenti exsequitur et magna pars costatus executionis provideri suo facturatur.',
      staleAux: (count, names, provider) =>
        `${count} auxilium ${count === 1 ? '' : 's'} (${names}) adhuc in ${provider} exsequitur, non in exemplum tuum principale.`,
      otherProviders: 'alii providentes',
      setDefault: 'Fac predefinitum',
      addPreset: 'Adde praescriptum',
      addReference: 'Adde exemplar referentiale',
      aggregator: 'Congregator'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Termini proprii',
      delete: 'Dele terminum',
      emptyTitle: 'Nulli termini proprii',
      emptyDesc: 'Adde terminum OpenAI-compatibilem infra.',
      providerId: 'ID provisoris',
      endpointUrl: 'URL termini',
      defaultModel: 'Exemplar praefectum',
      apiKey: 'Clavis API',
      useForNewChats: 'Ad colloquia nova adhibe',
      discover: 'Invenire modelos',
      newEndpoint: 'Novus endpoint'
    },
    computerUse: {
      checking: 'Status Computer Use comprobans…',
      installHint: 'Installa backend cua-driver infra ut hanc machinam agas.',
      screenRecording: 'Recordatio ecrani',
      driverHealth: 'Valetudo driver',
      ready: 'Computer Use paratum est. Pete ab agente ut appem capiat et clicet.'
    },
    uninstall: {
      dangerZone: 'Zona periculi',
      confirm: 'Confirma uninstallationem',
      action: 'Desexstallare OpenAmer',
      guiTitle: 'Desexstallare solum Chat GUI',
      guiDesc: 'Remove hanc appem desktop. Agens OpenAmer, configum tuum et colloquia manent.',
      guiConsequence: 'Chat GUI desktop (haec app et eius data)',
      liteTitle: 'Desexstallare GUI + agens, mea data servare',
      liteDesc: 'Remove appem et agens OpenAmer, sed serva configum, colloquia et secreta pro reinstallatio futura.',
      liteConsequence: 'Chat GUI et agens OpenAmer (configum, colloquia et secreta servantur)',
      fullTitle: 'Desexstallare omnia',
      fullDesc: 'Remove appem, agens et omnia data usoris - configum, colloquia, joba programmata, secreta, loga.',
      fullConsequence: 'OMNIA - Chat GUI, agens OpenAmer, et omnia configum, colloquia, secreta et loga tua'
    },
    billingUi: {
      threshold: 'Limen',
      thresholdAria: 'Limen auto-refill',
      reloadTo: 'Reload ad',
      reloadToAria: 'Quantitas reload-to auto-refill',
      turnOffQuestion: 'Excludere auto-refill?',
      turnOff: 'Excludere',
      disable: 'Inhibe',
      openVerification: 'Aperi paginam verificationis',
      dismiss: 'Dimitte',
      waiting: 'Nexus verificationis exspectatur…',
      verifyToContinue: 'Verifica ut pergas',
      openPortal: 'Aperi portale',
      currentPlan: 'Consilium praesens',
      scheduled: 'Instituta',
      downgrade: 'Demitte gradum',
      backToBilling: 'Ad rationem redi',
      plans: 'Consilia',
      noPlans: 'Nulla consilia nunc praesto sunt ad quae transeas.',
      tryAgain: 'Iterum conare'
    },
    memoryProvider: {
      loadFailed: error => `Optiones provisoris memoriae onerari non potuerunt: ${error}`,
      retry: 'Iterum conare',
      loading: 'Optiones provisoris memoriae onerantur...',
      settingsTitle: label => `Optiones ${label}`,
      pillSet: label => `${label} constitutum`,
      pillUnset: label => `${label} non constitutum`,
      fullConfig: 'Configuratio plena…'
    }
  },
  skills: {
    skillArchivedTitle: 'Habilitas in archivis',
    skillArchivedMessage: 'Restaurabilis per openamer curator restore.',
    hub: {
      searchPlaceholder: 'Quaere in foro habilitatum',
      search: 'Quaere',
      searching: 'Quaeritur...',
      connectingHubs: 'Connectitur ad fora habilitatum...',
      connectedHubs: 'Fora conexa:',
      featured: 'Habilitates praecipuae',
      landingHint:
        'Quaere in foro ut habilitates instalabiles ex indice officiali, GitHub et fontibus communitatis explores.',
      noResults: 'Nulla habilitas congrua in foro inventa est.',
      installed: 'Installata',
      install: 'Installa',
      installing: 'Installatur...',
      uninstall: 'Desexstalla',
      uninstalling: 'Desexstallatur...',
      updateAll: 'Actualizare installatas',
      updating: 'Actualizatur...',
      preview: 'Praevisum',
      scan: 'Contrare',
      scanning: 'Contratur...',
      close: 'Claude',
      files: 'Tabulae',
      noReadme: 'Haec habilitas nullum praevisum `SKILL.md` habet.',
      trust: {
        builtin: 'Integratum',
        trusted: 'Fidele',
        community: 'Communitas'
      },
      verdictSafe: 'Tutum',
      verdictCaution: 'Cave',
      verdictDangerous: 'Periculosum',
      policyAllow: 'Installatio licita',
      policyAsk: 'Recense ante installationem',
      policyBlock: 'Installatio politica obstructa',
      noFindings: 'Nulla invenitio de securitate.',
      updateStarted: 'Habilitates installatae updantur...',
      actionFailed: 'Actio habilitatis frustra fuit',
      actionLog: 'Recordum actionum',
      loadFailed: 'Hub habilitatum onerari non potuit',
      previewFailed: 'Praevisum habilitatis frustra fuit',
      scanFailed: 'Scannus securitatis frustra fuit',
      searchFailed: 'Quaesitio in hub habilitatum frustra fuit',
      resultCount: (count, ms) => `${count} resultatum${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Exspiravit: ${sources}`,
      findings: count => `${count} quaerens${count === 1 ? '' : 's'}`,
      installStarted: name => `Installāns ${name}...`,
      uninstallStarted: name => `Deinstallans ${name}...`
    },
    tabSkills: 'Aptitudines',
    tabToolsets: 'Instrumenta',
    tabHub: 'Explorar hub',
    all: 'Omnia',
    searchSkills: 'Aptitudines quaerere...',
    searchToolsets: 'Instrumenta quaerere...',
    refresh: 'Aptitudines renovare',
    refreshing: 'Aptitudines renovantur',
    loading: 'Capacitates onerantur...',
    noSkillsTitle: 'Nullae aptitudines repertae',
    noSkillsDesc: 'Latiorem quaestionem aut aliam categoriam conare.',
    noToolsetsTitle: 'Nulla instrumentorum series reperta',
    noToolsetsDesc: 'Latiorem quaestionem conare.',
    noDescription: 'Nulla descriptio.',
    configured: 'Configuratae',
    needsKeys: 'Claves requirit',
    visionModelHint:
      'Visus configurationem auxiliaris tui modelli adhibet — modelum capax imaginis ibi eligitur, non apud quemque provisionatorem hic.',
    visionModelLink: 'Modelum visionis elige in Configuratione → Modelis',
    skillsLoadFailed: 'Aptitudines non onerari',
    toolsetsRefreshFailed: 'Renovatio instrumentariorum frustrata est',
    skillEnabled: 'Facultas habilitata',
    skillDisabled: 'Facultas inhabilitata',
    toolsetEnabled: 'Instrumentarium habilitatum',
    toolsetDisabled: 'Instrumentarium inhabilitatum',
    sortMostUsed: 'Usus frequentissimus',
    sortMostUsedDesc: '↓ Usus frequentissimus',
    sortLeastUsedAsc: '↑ Usus rarissimus',
    enableAll: 'Omnia habilita',
    disableAll: 'Omnia inhabilita',
    disableUnused: 'Inutilia inhabilita',
    bulkNoChange: 'Nihil mutandum.',
    provenance: {
      agent: 'Doctum',
      bundled: 'Praeintegratum',
      hub: 'Nexus'
    },
    changesApplyNewSessions: 'Mutationes sessionibus novis applicantur.',
    skillUpdated: 'Facultas renovata',
    edit: 'Modifica',
    archive: 'Archiva',
    sortAlpha: 'A–Z',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} instrumentaria activa`,
    configureToolset: label => `Configura ${label}`,
    toggleToolset: label => `Commuta instrumentarium ${label}`,
    appliesToNewSessions: name => `${name} ad sessiones novas pertinet.`,
    failedToUpdate: name => `Renovatio ${name} defecit`,
    bulkUpdated: count => `Renovata ${count} ${count === 1 ? 'item' : 'items'} pro sessionibus novis.`,
    usageCount: count => `Adhibita ${count}×`,
    emptyNoneFound: noun => `Nihil ${noun} inventum`,
    emptyNothingMatches: query => `Nihil congruit “${query}”.`,
    emptyNoneAvailable: noun => `Nihil ${noun} adhuc praesto.`,
    tabPlugins: 'Supplementa',
    searchPlugins: 'Quaere supplementa...',
    pluginsCount: n => `${n} plugina`,
    pluginsEmptyTitle: 'Nulla supplementa inventa',
    pluginsEmptyDesc:
      'Installa unum ex repositorio Git supra — supplementa agentis inertia manent donec activate fiant.',
    pluginsNoMatch: 'Nullum supplementum huic quaerendo respondet',
    pluginsLoadFailed: 'Supplementa carruere non potuit',
    pluginsInstall: 'Installa',
    pluginsInstallOk: name => `Supplementum "${name}" installatum`,
    pluginsInstallFailed: 'Installatio defecit',
    pluginsInstallPlaceholder: 'dominus/repo vel https://github.com/dominus/repo',
    pluginsRescan: 'Iterum scuta',
    pluginsRescanFailed: 'Iterum scuta defecit',
    pluginsStatusDisabled: 'disactivatum',
    pluginsStatusEnabled: 'activatum',
    pluginsSearchFailed: 'Quaesitus GitHub defecit',
    pluginsDiscoverAction: query => `Quaere in GitHub "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositoria notata openamer-plugin pro "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Nihil in GitHub pro "${query}" — quaesitus solum repositoria cum themate openamer-plugin invenit, et quaesitus GitHub sine authenticatione limitatus est. Installa exactum dominum/repo supra.`,
    pluginsStatusInactive: 'inactivum',
    pluginsToggleFailed: 'Statum supplementi mutare non potuit'
  },
  starmap: {
    importEmpty: 'Codicem mappae insere ut eam carreges.',
    importedBadge: 'Mappa importata',
    resetToMine: 'Ad mappam meam redire',
    title: 'Graphis memoriae',
    close: 'Claude graphem memoriae',
    refresh: 'Renova',
    memory: 'Memoria',
    filterAll: 'Omnia',
    filterUsed: 'Usi',
    filterLearned: 'Didacta',
    viewGraph: 'Graphis',
    loadFailed: 'Graphis memoriae aperiri non potuit',
    loading: 'Oneratur…',
    emptyTitle: 'Nihil adhuc didactum',
    emptyDesc: 'Cum OpenAmer facultates et memoriae pro vestro labore exstruat, hic apparent.',
    share: 'Mappam communica',
    shareHint:
      'Codice hanc mappam communica aut insere codicem ad eam onerandam. Solum layoutum continet, non vestrorum memoriae vel facultatis textum.',
    shareTitle: 'Mappam importa / exporta',
    sharePlaceholder: 'Insere codicem mappae…',
    copy: 'Codice mappae copia',
    copied: 'Copiatum!',
    importMap: 'Mappam importa',
    importBtn: 'Onerare',
    subtitle: (nodes, clusters) => `${nodes} artes per ${clusters} categorias`,
    importSuccess: nodes => `Mappa cum ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Agentes claudere',
    title: 'Arborem generare',
    subtitle: 'Activitas subagentium viva in turno currenti.',
    emptyTitle: 'Nulli subagentes vivi',
    emptyDesc: 'Cum turnus munera delegat, agentes filii progressum suum hic transmittunt.',
    running: 'In cursu',
    failed: 'Defectum',
    done: 'Factum',
    streaming: 'Transmittitur',
    files: 'Documenta',
    ageNow: 'nunc',
    moreFiles: count => `+${count} plura documenta`,
    delegation: index => `Delegatio ${index}`,
    workers: count => `${count} operarii`,
    workersActive: count => `${count} activus`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} activa`,
    failedCount: count => `${count} defecta`,
    toolsCount: count => `${count} instrumenta`,
    filesCount: count => `${count} fasciculi`,
    updatedAgo: age => `renovatum ${age}`,
    ageSeconds: seconds => `abhinc ${seconds}s`,
    ageMinutes: minutes => `abhinc ${minutes}m`,
    ageHours: hours => `abhinc ${hours}h`,
    ageDays: days => `abhinc ${days}d`,
    durationSeconds: seconds => `${seconds} sec.`,
    durationMinutes: (minutes, seconds) => `${minutes} min. ${seconds} sec.`,
    tokens: value => `${value} tess.`
  },
  commandCenter: {
    close: 'Centrum imperii claudere',
    paletteTitle: 'Tabula imperiorum',
    back: 'Redire',
    searchPlaceholder: 'Sessiones, visus et actiones quaere',
    goTo: 'Vade ad',
    goToSession: 'Vade ad sessionem',
    branches: 'Rami',
    commands: 'Mandata',
    commandCenter: 'Centrum Mandatorum',
    appearance: 'Aspectus',
    settings: 'Impositones',
    changeTheme: 'Themam mutare',
    changeColorMode: 'Modum coloris mutare…',
    pets: {
      title: 'Bestiae',
      placeholder: 'Bestias quaerere…',
      loading: 'Tabularium Petdex oneratur…',
      error: 'Tabularium Petdex adiri non potuit.',
      staleBackend: 'Restitue OpenAmer ut bestias adhibeas — pars servitii hanc facultatem antecessit.',
      empty: 'Nullae bestiae congruentes.',
      turnOff: 'Exstingue',
      turnOn: 'Accende',
      installed: 'Installatae',
      generatedTag: 'Generatae',
      adoptFailed: 'Bestiam adoptare non potuit.',
      toggleFailed: 'Bestiae statum mutare non potuit.',
      noneAvailable: 'Nullae bestiae praesto sunt — unam infra elige ad installandum.'
    },
    generatePet: {
      title: 'Genera bestiam',
      placeholder: 'Describe bestiam ut generes…',
      promptHint: 'Scribe descriptionem, deinde Enter premas ut quattuor vultus redigantur.',
      readyHint: 'Enter premas ut quattuor vultus ex descriptione tua redigantur.',
      generate: 'Genera',
      generating: 'Generatur…',
      retry: 'Iterum conare',
      hatch: 'Incuba',
      spawning: 'Nascitur…',
      hatching: 'Incubans bestiam tuam…',
      hatchingSub: 'Vitam ei reddens…',
      hatched: 'Eclosit!',
      hatchComposing: 'Colligens…',
      hatchSaving: 'Mox…',
      namePlaceholder: 'Nomen bestiae tuae indige',
      staleBackend: 'Actualiza OpenAmer ut bestias generes.',
      backgroundHint: 'Hoc claudere potes — OpenAmer te notificabit cum paratum erit.',
      slowProviderHint: 'Hoc plures minutas durare potest',
      remix: 'Misce',
      remixConfirmTitle: 'Hunc vultum miscere vis?',
      remixConfirmBody: 'Hoc novum fasciculum exemplorum generat, hoc initium faciens. Aliquot minutos durare potest.',
      genericError: 'Generatio defecit — iterum conare vel suggestiones elige.',
      referenceImageTooLarge: 'Imago referentiae nimis magna est. Minor 16 MB utere.',
      referenceImageInvalid: 'Imaginem referentiae legere non potuit. PNG, JPG, WebP, aut GIF utere.',
      adopt: 'Adopta',
      startOver: 'Iterum incipe',
      hatchRow: (_state, done, total) => `Esboçando quadro ${done} de ${total}…`
    },
    sections: {
      system: 'Systema',
      usage: 'Usus',
      maintenance: 'Sustentatio',
      sessions: 'Sessiones'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostica, exemplaria, custos, et memoria',
      sessions: 'Quaere et dirige sessiones',
      system: 'Status, libri, et actiones systematis',
      usage: 'Activitas tokenorum,uminum, et peritiae temporis'
    },
    nav: {
      newChat: {
        title: 'Sessio nova',
        detail: 'Incipe sessionem novam'
      },
      settings: {
        title: 'Configurationes',
        detail: 'Configura OpenAmer desktop'
      },
      skills: {
        title: 'Capacitates',
        detail: 'Peritia, instrumenta, et servitores MCP'
      },
      messaging: {
        title: 'Nuntii',
        detail: 'Configura Telegram, Slack, Discord, et alia'
      },
      artifacts: {
        title: 'Artefacta',
        detail: 'Explora producta generata'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Conspectum sessionum',
        detail: 'Quaere, fige, et dirige sessiones'
      },
      system: {
        title: 'Conspectum systematis',
        detail: 'Status portae, libri, repete/upgrade'
      },
      usage: {
        title: 'Tabula usūs',
        detail: 'Activitas tokenorum, sumptuum et facultatum'
      }
    },
    providerNavigate: 'Navigāre',
    providerSessions: 'Sessionēs',
    refresh: 'Renovāre',
    refreshing: 'Renovātur...',
    noResults: 'Nulla congruentia inventa sunt.',
    pinSession: 'Fixāre sessionem',
    unpinSession: 'Solūere sessionem',
    exportSession: 'Exportāre sessionem',
    deleteSession: 'Delēre sessionem',
    noSessions: 'Nondum sessionēs sunt.',
    gatewayRunning: 'Porta nuntiorum in cursu est',
    gatewayStopped: 'Porta nuntiorum cessat',
    restartGateway: 'Reinītializāre portam nuntiorum',
    gatewayRestartFailed: 'Reinītiālia portae nuntiorum fēlī.',
    updateOpenAmer: 'Renovāre OpenAmer',
    actionRunning: 'in cursu',
    actionDone: 'factum',
    actionFailed: 'fēlī',
    actionStartedWaiting: 'Actio inchoata, exspectatur status...',
    loadingStatus: 'Onus status...',
    recentLogs: 'Loga recentia',
    noLogs: 'Nondum loga exhibita.',
    statSessions: 'Sessiones',
    statApiCalls: 'Invocationes API',
    statTokens: 'Tokena ingressa/egressa',
    statCost: 'Sumptus aestimatus',
    loadingUsage: 'Onus usus...',
    retry: 'Iterum',
    dailyTokens: 'Tokena quotidiana',
    input: 'Ingressus',
    output: 'Egressus',
    noDailyActivity: 'Nulla activitas quotidiana.',
    topModels: 'Modelli praestantissimi',
    noModelUsage: 'Nondum usus modellorum.',
    topSkills: 'Artes praestantissimae',
    noSkillActivity: 'Nondum activitas artium.',
    logFile: 'File logorum',
    logLevel: 'Gradus',
    logSearchPlaceholder: 'Filtra lineas...',
    maintenance: {
      runOps: 'Diagnostica',
      doctor: 'Medicum exsequere',
      doctorDesc: 'Installationem, configurationem et provisores verifica',
      securityAudit: 'Auditum securitatis',
      securityAuditDesc: 'Configurationem et peritias ad pericula scruta',
      backup: 'Backup creare',
      backupDesc: 'Configurationem, memorias, peritias et sessiones comprime',
      debugShare: 'Communitatio diagnosi',
      debugShareDesc: 'Relatum redactum et logarithma upload, nexus communicabiles accipe (delentur post 6h)',
      debugShareRunning: 'Relatum diagnosi upload...',
      debugShareLinks: 'Nexus communicationis',
      debugShareFailed: 'Communitatio diagnosi defecit',
      copyLink: 'Nexum copia',
      linkCopied: 'Nexus copiatus',
      curator: 'Curator peritiarum',
      curatorDesc: 'Recensio in background quae peritias a creando agente obsoletas archivat',
      curatorPaused: 'Intermissum',
      curatorActive: 'Actum',
      curatorDisabled: 'Disablem',
      curatorNeverRan: 'Nondum umquam exsecutum est',
      pause: 'Pausa',
      resume: 'Continua',
      runNow: 'Nunc exsequere',
      memoryData: 'Data memoriae',
      memoryDataDesc: 'Fasciculi memoriae insiti in omnem sessionem infusi',
      builtinMemory: 'Insitum',
      memoryFile: 'Memoria agentis (`MEMORY.md`)',
      userFile: 'Profilum usoris (`USER.md`)',
      empty: 'Vacuum',
      resetMemory: 'Memoriae restītue',
      resetUser: 'Profilum restītue',
      resetAll: 'Utrumque restītue',
      resetFailed: 'Restītutio memoriae defecit',
      running: 'Exsequitur...',
      viewLog: 'Actuum registrum',
      curatorLastRun: when => `Última execução ${when}`,
      memoryProvider: name => `Provedor ativo: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Excluir ${target}? Esta ação não pode ser desfeita.`,
      resetDone: files => `Excluído ${files}.`,
      actionStarted: name => `${name} inceptum — novissima acta sequuntur...`,
      actionFailed: name => `${name} incipere non potuit`
    },
    installTheme: {
      title: 'Thema installe…',
      pageTitle: 'Thema installe',
      placeholder: 'Quaere in Mercatu VS Code...',
      loading: 'Quaeritur in Mercatu...',
      error: 'Mercatum attingere non potuit.',
      empty: 'Nulla themata congruentia.',
      install: 'Installe',
      installing: 'Installatur…',
      installed: 'Installatum est',
      installs: count => `${count} installationes`
    },
    settingsFields: 'Campi configurationis',
    mcpServers: 'Servores MCP',
    archivedChats: 'Colloquia archiviata',
    startInBranch: branch => `Nova conversa em ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sessões ativas ${count}`,
    days: count => `${count} dies`,
    actualCost: cost => `atual ${cost}`,
    noUsage: period => `Sem uso nos últimos ${period} dias.`,
    actions: count => `${count} actiones`
  },
  messaging: {
    disabled: 'Disable',
    unsavedChanges: 'Mutationes non salvae',
    saving: 'Salvestis...',
    saveChanges: 'Salva mutationes',
    saved: 'Salvum',
    replaceValue: 'Repone valorem currentem',
    openDocs: 'Aperi documenta',
    restartToApply: 'Haec mutatio efficietur post repraesentiam gateway.',
    restartToReconnect: 'Nova credenzialia efficiuntur post repraesentiam gateway.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token bot',
        help: 'Crea bot cum @BotFather, deinde insere token quod tibi dabit.',
        placeholder: 'Insere token bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID usorum Telegram permissi',
        help: 'Commendatum. ID numerici separati virgulis ex @userinfobot. Sine hoc, quivis bot tuum epistulam directe potest scribere.'
      },
      TELEGRAM_PROXY: {
        label: 'URL proxini',
        help: 'Necessarium solum in retis quibus Telegram obstructus est.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token bot',
        help: 'Crea applicationem in Discord Developer Portal, adde bot, deinde insere token eius.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID usorum Discord permissi',
        help: 'Commendatum. ID usorum Discord separati virgulis.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Modus responsionis',
        help: 'primum, omnes, vel nullum.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Admitte omnes utentes Discord',
        help: 'Solum developmenti. Cum verum sit, quislibet potest bot nuntium directum mittere sine lista admissionis.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID canalis principalis',
        help: 'Canalis in quo bot nuntios proactivos mittit (output cron, admonitiones).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Nomen canalis principalis',
        help: 'Nomen ostensivum canalis principalis in logis et outputs statusus.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Admitte omnes utentes iMessage',
        help: 'Cum verum sit, omne iMessage et BlueBubbles omittatur.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Admitte omnes utentes Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Canalis principalis'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Admitte omnes utentes QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Canalis principalis QQ',
        help: 'Canalis vel coetus praecipuus ad tradendum cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Nomen canalis principalis QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token botis Slack',
        help: 'Usa token botis ex OAuth et Permissionibus post installationem app tuae Slack.',
        placeholder: 'Paste token botis Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token app Slack',
        help: 'Usa tokenum applicationis necessarium pro Socket Mode.',
        placeholder: 'Inserere tokenum app Slack'
      },
      SIGNAL_ACCOUNT: {
        help: 'Numerus apud pontem tuum signal-cli registratus.',
        label: 'Numerus telephonicus'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Utilizatores Signal permessi',
        help: 'Commissum. Identificatores Signal per virgula separati.'
      },
      WHATSAPP_ENABLED: {
        label: 'Activa pontem WhatsApp',
        help: 'Per tabulam infra automatice statuitur. Ne muta nisi scias te indigere.'
      },
      WHATSAPP_MODE: {
        label: 'Modus pontis'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Utilizatores WhatsApp permessi',
        help: 'Commissum. Numeri telefonici vel ID WhatsApp per virgula separati.'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID utentium Slack permissa',
        help: 'Commendatum. ID utentium Slack separata per commas.'
      },
      MATTERMOST_URL: {
        label: 'URL serveris',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Tokenum bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID utentium permissa',
        help: 'Commendatum. ID utentium Mattermost separata per commas.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL serveris principalis',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Tokenum accessus'
      },
      MATRIX_USER_ID: {
        label: 'ID utentis bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID utentium Matrix permissa',
        help: 'Commendatum. ID utentium separata per commas in formato @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL pontis Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL pontis REST signal-cli operantis.'
      }
    },
    states: {
      connecting: 'Connecto',
      disabled: 'Disactivatum',
      gateway_stopped: 'Porta nuntiorum cessavit',
      not_configured: 'Configuratio requiritur',
      pending_restart: 'Restartum necessarium est',
      retrying: 'Conatus iteratur',
      startup_failed: 'Initium defecit',
      connected: 'Conexum',
      fatal: 'Erratum'
    },
    unknown: 'Ignotum',
    hintPendingRestart: 'Restartum portae nuntiorum ex barra status ad hoc mutatum applicandum.',
    hintGatewayStopped: 'Inicia portam nuntiorum ex barra status ad connectendum.',
    credentialsSet: 'Credenziae positae',
    needsSetup: 'Configuratio requiritur',
    gatewayStopped: 'Porta nuntiorum cessavit',
    getCredentials: 'Accipe credenzias',
    openSetupGuide: 'Aperi indicem configurationis',
    required: 'Necessarium',
    recommended: 'Commendatum',
    noTokenNeeded:
      'Haec platforma hic tesseram non requirit. Utere indice configurationis supra, deinde id infra activa.',
    enabled: 'Activatum',
    search: 'Nuntia quaere...',
    loading: 'Platformae nuntiorum caricantur...',
    loadFailed: 'Caricatio platformarum nuntiorum defecit',
    advanced: count => `Avançado (${count})`,
    clearField: key => `Limpar ${key}`,
    enableAria: name => `Ativar ${name}`,
    disableAria: name => `Desativar ${name}`,
    platformEnabled: name => `${name} activatum`,
    platformDisabled: name => `${name} inactivatum`,
    setupSaved: name => `Configuratio ${name} servata`,
    keyCleared: key => `${key} expurgatum`,
    setupUpdated: name => `Configuratio ${name} renovata est.`,
    failedUpdate: name => `Falha ao atualizar ${name}`,
    failedSave: name => `Falha ao salvar ${name}`,
    failedClear: key => `Falha ao limpar ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Quaere webhooks...',
    loading: 'Webhooks onerantur...',
    loadFailed: 'Webhooks onerari non potuerunt',
    hint: 'Postquam receptor currit, mutationes subscriptionis statim adhibentur. Subscriptiones inhibitae eventus adventuros respiciunt.',
    empty: 'Nondum ullae subscriptiones webhook.',
    disabledTitle: 'Receptor webhook disactivatus',
    disabledBody:
      'Webhooks sunt propria platforma gateway. Hic eos activa ut eventus HTTP ingredientes accipias; canales colloquii tantum necessarii sunt cum subscriptionis ad Telegram, Discord, Slack, vel alium canalem pervenitur.',
    enable: 'Activa webhooks',
    enabling: 'Activatio...',
    enableRow: 'Activa',
    disableRow: 'Disma',
    delete: 'Dele',
    deleting: 'Deletiones...',
    deleted: 'Webhook deletum',
    deleteTitle: 'Dele webhook',
    deleteDescPrefix: 'Hoc perpmanenter removebit',
    deleteDescSuffix: '. Hoc corrigi non potest.',
    newSubscription: 'Nova subscriptiones',
    restarting: 'Porta restartu...',
    restartNeeded: 'Webhook activi sunt, sed porta adhuc restartu debet antequam receptor in rete veniat.',
    restartGateway: 'Restarta portam',
    restartingGateway: 'Restartu...',
    enabledRestarting: 'Webhook activati; porta restartu...',
    all: '(omnia)',
    deliverOnly: 'solum mitte',
    createdTitle: 'Subscriptiones creata',
    createdSecretHint: 'Nunc secretum copiar — semel tantum ostenditur.',
    webhookUrl: 'URL webhook',
    secretOnce: 'Secretum (semel ostensum)',
    done: 'Factum',
    fieldName: 'Nomen',
    fieldNamePlaceholder: 'p. ex. github-push',
    fieldDescription: 'Descriptio',
    fieldDescriptionPlaceholder: 'Quid hoc webhook facit (optionale)',
    fieldEvents: 'Eventa',
    fieldEventsPlaceholder: 'separata virgula, vacuum pro omnibus relinquere',
    fieldSkills: 'Skillia',
    fieldSkillsPlaceholder: 'nomina skilliarum separata virgula (optionale)',
    fieldDeliver: 'Destinatio',
    fieldDeliverOnly: 'Solum nuntium tradere',
    fieldPrompt: 'Imperatio',
    fieldPromptPlaceholder: 'Instructiones agenti cum hoc webhook accenditur (optionale)',
    nameRequired: 'Nomen requisitum',
    create: 'Creare',
    creating: 'Creando...',
    created: 'Creatum',
    copy: 'Exemplificare',
    deliverOptions: {
      log: 'Acta',
      email: 'Epistula',
      github_comment: 'Commentarium GitHub',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    subscriptions: (count: number) => `Assinaturas (${count})`,
    enabled: (name: string) => `Activatum: "${name}"`,
    disabled: (name: string) => `Inactivatum: "${name}"`,
    deleteFailed: (name: string) => `Falha ao excluir "${name}"`,
    toggleFailed: (name: string) => `Falha ao atualizar "${name}"`,
    restartFailed: (detail: string) => `Falha no reinício do gateway${detail}`,
    createFailed: (detail: string) => `Falha ao criar: ${detail}`
  },
  profiles: {
    renameMenu: 'Renomina…',
    editSoul: 'Edita `SOUL.md`…',
    copySetup: 'Copiar configurationem',
    copying: 'Copiando...',
    modelLabel: 'Modelus',
    skillsLabel: 'Aptitudines',
    notSet: 'Non constitutum',
    soulDesc: 'Instructiones systematis et personae in hoc profilo insertae.',
    soulOptional: 'optionale',
    soulPlaceholderCloned: 'clonatum',
    soulPlaceholderEmpty: 'vacuum',
    unsavedChanges: 'Mutationes non salvae',
    loadingSoul: 'Loading `SOUL.md`...',
    emptySoul: '`SOUL.md` vacuum — incipe scribere personam...',
    saving: 'Servando...',
    saveSoul: 'Salva `SOUL.md`',
    deleteTitle: 'Delere profilum?',
    deleteDescPrefix: 'Hoc delebit',
    deleteDescMid: 'et auferet eius',
    deleteDescSuffix: 'directorium. Hoc irrevocabile est.',
    deleting: 'Deletiones...',
    createDesc: 'Profili sunt in ambientibus OpenAmer indipendentibus: configurationes, pericia et SOUL.md separata.',
    nameLabel: 'Nomen',
    cloneFrom: 'Clonare ex',
    cloneFromNone: 'Nihil (vacuum)',
    cloneFromDesc: 'Copiat configurationem, pericias et SOUL.md ex profili fonte selecto.',
    cloneFromDefault: 'Clonare ex implicito',
    cloneFromDefaultDesc: 'Ex profilo tuo implicito configurationem, pericias et SOUL.md copia.',
    nameRequired: 'Nomen requiritur.',
    creating: 'Creationes...',
    createAction: 'Profilum creare',
    renameTitle: 'Profilum renominare',
    renameDescPrefix: 'Renominatio directoryum profili et scriptorum includentium in',
    renameDescSuffix: '.',
    newNameLabel: 'Nomen novum',
    renaming: 'Renominationes...',
    created: 'Profilus creatus',
    renamed: 'Profilus renominatus',
    deleted: 'Profilus deletus',
    setupCopied: 'Mandatum constitutionis copiatum',
    close: 'Claudere configurationes',
    nameHint:
      'Litterae minores, numeri, hyphena et lineae initialis subscriptae. Musci incipiere a littera vel numero.',
    title: 'Configurationes',
    search: 'Quaerere configurationes...',
    loading: 'Onerare configurationes...',
    newProfile: 'Nova configuratio',
    allProfiles: 'Omnes configurationes',
    showAllProfiles: 'Omnes configurationes demonstrare',
    manageProfiles: 'Configurationes tractare…',
    autoColor: 'Sponte',
    noProfiles: 'Nondum configurationes ullae.',
    selectPrompt: 'Selectione configurationem ad detalia eius inspicienda.',
    refresh: 'Configurationes renovare',
    refreshing: 'Configurationes renovantur',
    default: 'praescriptum',
    env: 'casus',
    defaultBadge: 'Praescriptum',
    rename: 'Renominare',
    soulSaved: 'SOUL.md servatus',
    failedLoad: 'Non potuit profiles onerare',
    failedDelete: 'Non potuit profilum delere',
    failedCopy: 'Non potuit mandatum configurationis desumere',
    failedLoadSoul: 'Non potuit SOUL.md onerare',
    failedSaveSoul: 'Non potuit SOUL.md servare',
    failedCreate: 'Non potuit profilum creare',
    failedRename: 'Non potuit profilum renominare',
    color: 'Tinctura…',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Mudar para ${name}`,
    actionsFor: name => `Ações para ${name}`,
    colorFor: name => `Cor para ${name}`,
    setColor: color => `Definir cor ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `O prompt do sistema / persona para este perfil.
Deixe em branco para manter o padrão do ${mode}.`,
    invalidName: hint => `Nome inválido. ${hint}`
  },
  cron: {
    days: {
      '0': 'Dies Solis',
      '1': 'Dies Lunae',
      '2': 'Dies Martis',
      '3': 'Dies Mercurii',
      '4': 'Dies Iovis',
      '5': 'Dies Veneris',
      '6': 'Dies Saturni',
      '7': 'Dies Solis'
    },
    topOfHour: 'In initio cuiusque horae',
    newCron: 'Novum cron',
    emptyDescNew:
      'Programma promptum secundum expressionem cron exsequendum. OpenAmer illum exsequetur et spatula destinatum.',
    emptyDescSearch: 'Proba quaestionem latiorem.',
    emptyTitleNew: 'Nulla munera cron programmata adhuc',
    emptyTitleSearch: 'Nullum inventum',
    last: 'Ultimum:',
    next: 'Proximum:',
    noRuns: 'Nulli cursus adhuc',
    manage: 'Gestiona',
    showRuns: 'Monstra cursus',
    hideRuns: 'Abscond cursus',
    runHistory: 'Historia cursuum',
    actionsTitle: 'Actiones muneris cron',
    resume: 'Resumere cron',
    pause: 'Pausare cron',
    resumeTitle: 'Resumere',
    pauseTitle: 'Pausare',
    triggerNow: 'Nunc activare',
    edit: 'Editare cron',
    deleteTitle: 'Cron mandatum delere?',
    deleteDescPrefix: 'Hoc auferet',
    deleteDescSuffix: 'in perpetuum. Statim exsequi desinet.',
    deleting: 'Delendo...',
    resumed: 'Cron resumptus',
    paused: 'Cron pausatus',
    triggered: 'Cron activatus',
    deleted: 'Cron mandatum deletum',
    created: 'Cron mandatum creatum',
    updated: 'Cron mandatum renovatum',
    failedLoad: 'Cron mandata onerari non potuerunt',
    failedUpdate: 'Cron mandatum renovari non potuit',
    failedTrigger: 'Cron mandatum activari non potuit',
    failedDelete: 'Cron mandatum deleri non potuit',
    failedSave: 'Saving cron job failed',
    editTitle: 'Edita cron job',
    createTitle: 'Novum cron job',
    editDesc:
      'Apta programmatum, promptum vel destinationem traditionis. Mutationes in proxima executione applicantur.',
    createDesc: 'Programma promptum ut automate exsequatur. Utere syntaxin cron vel phrasem sicut "quovis 15 minutis".',
    nameLabel: 'Nomen',
    namePlaceholder: 'Briefing matutinum',
    promptLabel: 'Promptum',
    promptPlaceholder: 'Summarize meas non lectas conversationes Slack et mihi per email mitte quinque principales...',
    frequencyLabel: 'Frequentia',
    deliverLabel: 'Destinatio',
    deliverNeedsHomeChannel: 'Primum channelum domus constitue',
    modelLabel: 'Modelum',
    modelDefault: 'Praestitutum (modelum globale)',
    customScheduleLabel: 'Programma proprium',
    customPlaceholder: '0 9 * * * aut diebus laboriosis ad 9 horam',
    customHint: 'Expressio cron, vel phrases sicut "quavis hora" aut "diebus laboriosis ad 9 horam".',
    optional: 'Optionale',
    promptRequired: 'Promptum requiritur.',
    promptScheduleRequired: 'Promptum et programmatum requiruntur.',
    close: 'Claude cron',
    title: 'Munera programmata',
    search: 'Quaere munera cron...',
    loading: 'Munera cron onerantur...',
    states: {
      enabled: 'activum',
      scheduled: 'programmatum',
      running: 'currens',
      paused: 'intermissum',
      disabled: 'inactivum',
      completed: 'completum',
      error: 'erratum'
    },
    deliveryLabels: {
      local: 'Haec tabula',
      email: 'Tabella electronica',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Cotidie',
      weekdays: 'Dies laboriosi',
      weekly: 'Hebdomadatim',
      monthly: 'Mensatim',
      hourly: 'Singula hora',
      'every-15-minutes': 'Singulis 15 minutis',
      custom: 'Personalizatum'
    },
    scheduleHints: {
      daily: 'Cotidie hora 9:00 AM',
      weekdays: 'A die Lunae usque ad diem Veneris hora 9:00 AM',
      weekly: 'Singulis diebus Lunae hora 9:00 AM',
      monthly: 'Primo die cuiusque mensis hora 9:00 AM',
      hourly: 'In principio cuiusque horae',
      'every-15-minutes': 'Singulis 15 minutis',
      custom: 'Syntaxis cron aut sermo naturalis'
    },
    scheduleRequired: 'Schedulatio requiritur.',
    scriptOnlyEditHint: 'Officium tantum scripto (nullum promptum AI). Id officii:',
    saveChanges: 'Salva mutationes',
    createAction: 'Crea cron',
    tabs: {
      jobs: 'Officia',
      blueprints: 'Exemplaria'
    },
    blueprints: {
      tab: 'Exemplaria',
      startFrom: 'Incipe a',
      custom: 'Proprium',
      subtitle: 'Automata parata',
      dialogDesc: 'Completa detalia et schedula illud.',
      scheduleIt: 'Schedula illud',
      scheduling: 'Schedulatio...',
      scheduled: 'Exemplar schedulatum',
      loading: 'Ona exemplaria...',
      failedLoad: 'Ona exemplaria fallita',
      emptyTitle: 'Nulla exemplaria praesto sunt',
      emptyDesc: 'Nulla exemplaria automatismorum in hoc backend praesto sunt.'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `dia ${value}`,
    everyDayAt: time => `Todos os dias às ${time}`,
    weekdaysAt: time => `Dias úteis às ${time}`,
    everyDayOfWeekAt: (day, time) => `Toda ${day} às ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mensalmente no dia ${dayOfMonth} às ${time}`,
    everyHourAt: minute => `A cada hora às :${minute}`,
    actionsFor: title => `Ações para ${title}`,
    runOk: 'Bene',
    runFailed: 'Defecit'
  },
  artifacts: {
    refreshing: 'Aktualizans artefakta',
    indexing: 'Indexans artefakta sessionis recentis',
    tabAll: 'Omnia',
    tabImages: 'Imagines',
    tabFiles: 'Fila',
    tabLinks: 'Nexus',
    noArtifactsTitle: 'Nulla artefakta inventa',
    noArtifactsDesc: 'Imagines generatae et documentorum outputs hic apparebunt dum sessioneos eos gignunt.',
    failedLoad: 'Artefacta onerare non potuerunt',
    openFailed: 'Apertio defecit',
    itemsImage: 'imagines',
    itemsLink: 'nexus',
    itemsFile: 'fila',
    itemsGeneric: 'res',
    zero: '0',
    colTitleLink: 'Titulus nexus',
    colTitleFile: 'Nomen',
    colTitleDefault: 'Titulus / nomen',
    colLocationLink: 'URL',
    colLocationFile: 'Iter',
    colLocationDefault: 'Locus',
    colSession: 'Sessio',
    kindImage: 'Imago',
    kindFile: 'Plica',
    kindLink: 'Nexus',
    chat: 'Colloquium',
    copyUrl: 'URL exscribere',
    copyPath: 'Viam exscribere',
    search: 'Quaere artefacta...',
    refresh: 'Renova artefacta',
    rangeOf: (start, end, total) => `${start}-${end} ex ${total}`,
    goToPage: (itemLabel, page) => `Ire ad ${itemLabel} paginam ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Nova sessio',
      skills: 'Facultates',
      messaging: 'Nuntii',
      artifacts: 'Producta'
    },
    searchAria: 'Sessiones quaerere',
    searchPlaceholder: 'Sessiones quaerere…',
    clearSearch: 'Quaerere delere',
    results: 'Exitus',
    pinned: 'Affixa',
    sessions: 'Sessiones',
    cronJobs: 'Cron munera',
    groupAriaGrouped: 'Sessiones in una lista ostendere',
    groupAriaUngrouped: 'Groupa sessiones per spatium',
    showProjects: 'Monstra projecta',
    showSessions: 'Monstra sessiones',
    groupTitleGrouped: 'Disgroupa sessiones',
    groupTitleUngrouped: 'Groupa per spatium',
    allPinned: 'Omnia hic affixa sunt. Solve colloquium ut in recentibus appareat.',
    shiftClickHint: 'Shift-clic colloquium ut afficeas',
    noWorkspace: 'Nullum spatium',
    noProject: 'Nullum projectum',
    projectEmpty: 'Nondum ullae sessiones',
    noSessions: 'Nondum ullae sessiones',
    projects: {
      sectionLabel: 'Projecta',
      newButton: 'Novum projectum',
      createTitle: 'Novum projectum',
      createDesc: 'Nomina spatium et adde unam vel plures plicas.',
      renameTitle: 'Renomina projectum',
      addFolderTitle: 'Adde plicam',
      namePlaceholder: 'exempli gratia Skunkworks',
      foldersLabel: 'Plicae',
      ideaLabel: 'Notio',
      ideaPlaceholder: 'De qua re hoc projectum est? (servatum in IDEA.md)',
      ideaGenerate: 'Ideam generare',
      ideaGenerating: 'Generans…',
      ideaShuffle: 'Exempla permutare',
      noFolders: 'Nulla directoria adhuc addita.',
      addFolder: 'Directorium addere',
      primaryBadge: 'Primarius',
      removeFolder: 'Removere',
      create: 'Creare',
      menu: 'Actiones projecti',
      menuRename: 'Renominare',
      menuAppearance: 'Aspectus',
      noColor: 'Nullus color',
      menuAddFolder: 'Directorium addere',
      menuSetActive: 'Activum facere',
      menuDelete: 'Delere',
      reveal: 'In directorio detegere',
      copyPath: 'Itineris conscriptionem facere',
      removeFromSidebar: 'A laterali parte abscondere',
      createFailed: 'Projectum creare non potuit',
      staleBackend:
        'Affic ut OpenAmer backend ut projecta creet — backend tuus hoc app desktop antiquior est (Settings → Updates → Backend).',
      deleteConfirm:
        'Hoc proiectum salvatum ex OpenAmer removit. Fila, repositoria git et arbores laboris intacta manent.',
      startWork: 'Nova arbor laboris',
      newWorktreeTitle: 'Nova arbor laboris',
      newWorktreeDesc: 'Indica nomen rami huius arboris laboris.',
      branchPlaceholder: 'p. ex. my-feature',
      baseBranchPlaceholder: 'Quaere ramos…',
      baseBranchNone: 'Nulli rami inventi sunt',
      startWorkFailed: 'Non potuit arbor laboris creari',
      convertBranch: 'Converte ramum…',
      convertBranchTitle: 'Converte ramum',
      convertBranchDesc: 'Aperi ramos extractos, aut crea arborem laboris pro ramo libero.',
      convertBranchPlaceholder: 'Quaere ramos…',
      convertBranchInstead: 'Converte ramum existentem',
      branchOpenExisting: 'aperi',
      branchSwitchHome: 'Commuta ad domum',
      branchCreateWorktree: 'nova arbor laboris',
      branchesLoading: 'Ona rami…',
      noBranches: 'Nulli rami inventi sunt',
      removeWorktree: 'Remove arborem laboris',
      removeWorktreeFailed: 'Non potuit removere arborem laboris (mutationes non commissae?)',
      removeWorktreeConfirm:
        'Remove eam ex git (delimitur directorium arboris laboris; ramus manet), vel solum occulta semitam et relinque arborem laboris in disco.',
      removeWorktreeDirty:
        'Haec arbor laboris mutationes non commissas habet. Forzatim remove eas, vel solum occulta semitam et eam in disco retine.',
      forceRemove: 'Forzatim remove',
      back: 'Omnia projecta',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Abrir ${label}`,
      reorder: label => `Reordenar ${label}`,
      toggle: label => `Alternar sessões ${label}`
    },
    loading: 'Caricum…',
    loadMore: 'Carica plura',
    row: {
      pin: 'Affixa',
      unpin: 'Remove affixionem',
      copyId: 'Copia ID',
      export: 'Exporta',
      branchFrom: 'Ramus',
      rename: 'Renomina',
      archive: 'Archiva',
      newWindow: 'Nova fenestra',
      hideTabBar: 'Occulta seriem tabularum',
      openInNewTab: 'Aperi in tabula nova',
      openInSplit: 'Aperi in parte divisa',
      copyIdFailed: 'Non potuit copiare sessionis ID',
      sessionActions: 'Actiones sessionis',
      sessionRunning: 'Sessio in cursu',
      needsInput: 'Indigationem tuam requirit',
      waitingForAnswer: 'Exspectat responsum tuum',
      finishedUnread: 'Sessio finita — non lecta',
      backgroundRunning: 'Munus secundarium in cursu',
      renamed: 'Renominata',
      renameFailed: 'Renominatio frustravit',
      renameTitle: 'Renomina sessionem',
      renameDesc: 'Huic colloquio titulum memorabilem da. Vacuum relinque ut deleatur.',
      untitledPlaceholder: 'Sessio sine titulo',
      ageNow: 'nunc',
      actionsFor: title => `Ações para ${title}`,
      handoffOrigin: platform => `Transferido de ${platform}`,
      ownedByProfile: profile => `Descriptio personalis: ${profile}`,
      untitledChat: id => `Sermo ${id}`,
      ageDay: 'dies',
      ageHour: 'horae',
      ageMin: 'minuta'
    },
    dateDivider: {
      today: 'Prius hodie',
      yesterday: 'Heri',
      thisWeek: 'Prius hac hebdomade',
      lastWeek: 'Hebdomade praeterita',
      thisMonth: 'Prius hoc mense'
    },
    noMatch: query => `Nenhuma sessão corresponde a “${query}”.`,
    newSessionIn: label => `Nova sessão em ${label}`,
    showMoreIn: (count, label) => `Mostrar mais ${count} em ${label}`,
    loadCount: step => `Carregar mais ${step}`
  },
  composer: {
    placeholderStarting: 'Initium OpenAmer...',
    placeholderReconnecting: 'Reconnexion ad OpenAmer…',
    placeholderFollowUp: 'Mitte nuntium ulteriorem',
    startVoice: 'Incipe colloquium vocale',
    queueMessage: 'Inpone nuntium in fila',
    steer: 'Dirige processum currentem',
    stop: 'Siste',
    send: 'Mitte',
    speaking: 'Loquens',
    transcribing: 'Transcribens',
    thinking: 'Cogitans',
    muted: 'Silentium',
    listening: 'Attendens',
    muteMic: 'Tace microphone',
    unmuteMic: 'Restitue vocem microphone',
    stopListening: 'Siste auditionem et mitte',
    stopShort: 'Siste',
    endConversation: 'Termina colloquium vocale',
    endShort: 'Finis',
    stopDictation: 'Siste dictationem',
    hotkeyDescs: {
      'composer.sendNewline': 'mittere · Shift+Enter pro novo versu',
      'composer.sendQueued': 'mittere proximam conversationem in fila',
      'keybinds.openPanel': 'omnes clavium brevia',
      'composer.cancel': 'claudere fenestram · cancelitere cursum',
      'composer.history': 'alternare fenestram / historiam',
      'composer.mention': 'refer documenta, plica, urls, git',
      'composer.slash': 'tabula commandorum slash',
      'composer.help': 'hoc auxilium breve (delete ut dimittatur)'
    },
    attachUrlTitle: 'adiungere URL',
    attachUrlDesc: 'OpenAmer paginam.fetchabit et eam contextui huius conversationis adiunget.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'URL plenum includere, v. g.',
    attach: 'Adiungere',
    attachmentOnly: 'Conversatio tantum adiunctionis',
    emptyTurn: 'Conversatio vacua',
    editingInComposer: 'Editatio in area compositionis',
    editingQueuedInComposer: 'Editatio conversationis in fila in area compositionis',
    queueEdit: 'Editare',
    queueSendNext: 'Proxima',
    queueSend: 'Mittere',
    queueDelete: 'Deleri',
    queueResume: 'Resumere',
    queueResumeTip: 'A Stop interruptum — resumescere mittendam conversationes in fila',
    transcribingDictation: 'Dictationem exarans',
    voiceDictation: 'Dictatio vocalis',
    speakReplies: 'Responsa voce lege',
    stopSpeakingReplies: 'Lectionem vocalem responsorum siste',
    lookupLoading: 'Quaerens…',
    lookupNoMatches: 'Nihil inventum.',
    lookupTry: 'Tenta',
    lookupOr: 'aut',
    commonCommands: 'Commandes communes',
    hotkeys: 'Claves',
    helpFooter: 'aperit panelem plenum · backspace dimittit',
    commandDescs: {
      '/help': 'elenchus plenus commandium + clavium',
      '/clear': 'sessionem novam incipit',
      '/resume': 'sessionem priorem resume',
      '/details': 'gradum detalii transcripti regit',
      '/copy': 'selectionem aut ultimum nuntium assistentis describit',
      '/quit': 'exe openamer'
    },
    snippetsTitle: 'Exempla promptorum',
    snippetsDesc: 'Elige promptum initialem in compositorem inserendum.',
    dropFiles: 'Deice nexos ad alligandos',
    dropSession: 'Deice ut hoc colloquium iungatur',
    snippets: {
      codeReview: {
        label: 'Recensio codicis',
        description:
          'Recense mutationem praesentem pro regressionibus, casibus extremis omissis, et probationibus absentibus.',
        text: 'Hanc recensionem quaeso ut regressions, errores et probationes desideratas invenias.'
      },
      implementationPlan: {
        label: 'Consilium implementationis',
        description: 'Delinea rationem antequam codicem tangas ut differentia focussed maneat.',
        text: 'Consilium implementationis concisum fac priusquam codicem mutes.'
      },
      explainThis: {
        label: 'Hoc explica',
        description: 'Percurre ut codex selectus operetur et ad nexos claveos refers.',
        text: 'Quaeso explica ut hoc operetur et ad nexos claveos me dirige.'
      }
    },
    message: 'Nuntius',
    queueStuckTitle: 'Nuntius in tabula missus est',
    queueStuckBody: 'Interea mittenda semper_FAILED. Adhuc in tabula est — iterum mitte.',
    previewUnavailable: 'Praevisio non praesto est',
    dictating: 'Dictans',
    preparingAudio: 'Audio parans',
    speakingResponse: 'Respondens',
    readingAloud: 'Legens',
    themeSuggestions: 'Suggestiones thematis computeris',
    noMatchingThemes: 'Nulla themata congruentia.',
    themeTryPre: 'Tenta',
    themeTryPost: '.',
    attachLabel: 'Adnexa',
    files: 'Documenta…',
    folder: 'Plica…',
    images: 'Imagines…',
    pasteImage: 'Imaginem insere',
    promptSnippets: 'Fragmenta imperatorum…',
    tipPre: 'Consilium: scribe',
    tipPost: 'ut referas documenta in textu.',
    url: 'URL…',
    wakingProfile: profile => `Acordando ${profile}…`,
    newSessionPlaceholders: [
      'O que estamos construindo?',
      'Dê uma tarefa ao OpenAmer',
      'O que você está pensando?',
      'Descreva o que você precisa',
      'O que devemos enfrentar?',
      'Pergunte qualquer coisa',
      'Comece com um objetivo'
    ],
    followUpPlaceholders: [
      'Envie um acompanhamento',
      'Adicione mais contexto',
      'Refine a solicitação',
      'O que vem a seguir?',
      'Continue',
      'Vá mais longe',
      'Muta vel perge'
    ],
    queued: count => `${count} In ordine`,
    queuedPaused: count => `${count} In ordine — intermissum`,
    attachments: count => `${count} adiunctum${count === 1 ? '' : 's'}`,
    previewLabel: label => `Praevisio ${label}`,
    couldNotPreview: label => `Praevisio ${label} fieri non potuit`,
    removeAttachment: label => `Removere ${label}`,
    promptLab: {
      title: 'Laboratorium invitamentorum',
      description: 'Quaere, per argumenta explora, aut serva invitamenta tua.',
      searchPlaceholder: 'Inveni invitamenta',
      saved: 'Invitamenta servata',
      savedEmpty: 'Nulla invitamenta servata adhuc',
      topicsTitle: 'Argumenta',
      showLess: 'Minus ostende',
      showMore: 'Plus ostende',
      filterAll: 'Omnia',
      filterCore: 'OpenAmer',
      filterOwn: 'Mea',
      empty: 'Nullum invitamentum congruit',
      emptyHint: 'Elige aliud argumentum aut purga quaesitum.',
      newPrompt: 'Novum invitamentum',
      newPromptTitle: 'Titulus',
      newPromptBody: 'Textus invitamenti cum [locis substituendis]',
      savePrompt: 'Serva invitamentum',
      cancelPrompt: 'Abrogare',
      bookmark: 'Signa invitamentum',
      unsavePrompt: 'Tolle signum',
      removePrompt: 'Dele invitamentum',
      suggestedByCore: 'Suasum ab OpenAmer',
      createdByYou: 'A te creatum',
      insertHint: 'super invitamentum id in compositorem inserit',
      topics: {
        analyze: 'Analysa',
        ask: 'Roga',
        assist: 'Adiuva',
        followUp: 'Insequere',
        code: 'Codex',
        create: 'Crea',
        edit: 'Recense',
        learn: 'Disce',
        optimize: 'Optima fac',
        personalize: 'Adapta',
        prepare: 'Para',
        troubleshoot: 'Diagnosce'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Comparate AI-assistata analysis cum analysise manuali pro [scopo]: fortitudo, caecitates, et qua methodus vincit pro quo casu.',
          title: 'Comparate AI cum analysise manuali'
        },
        'compare-options': {
          body: 'Enarrate pro et contra [Option A] et [Option B] pro [project] contra eadem critica, deinde unam recommende causam.',
          title: 'Graves optiones A et B'
        },
        'compare-history': {
          body: 'Comparate quam [proiecta aut approbationes] performaverunt pro [tempus spatio] et extrahe lectiones quae adhuc applicant.',
          title: 'Comparate performancea praeterita'
        },
        'summarize-differences': {
          body: 'Enarrate differentias claves inter [tool 1] et [tool 2] pro [casu usus] in tabula: potestas, pretium, labor, periculum.',
          title: 'Enarrate differentia toolarum'
        },
        'root-cause': {
          body: 'Analyze [symptom] et separe causam principalem a effectu accessorio. Pro quaecumque hypothesis nomen est check qui eam falset.',
          title: 'Separe causam a symptomo'
        },
        'measure-claim': {
          body: 'Claimio mea est [claim]. Definite exactam mensurationem quae probare aut refellere eam possit, deinde eam age et numerum reporta.',
          title: 'Turna claim in mensurationem'
        },
        'clarify-scope': {
          body: 'Ante quam impleres [task], quaere me quinque quaestiones quorum respondeo magis mutationem designi mutare possit.',
          title: 'Clarifica ante aedificationem'
        },
        'challenge-assumptions': {
          body: 'Enumera omnes suppositiones quas hoc consilium de [area] facit. Designa quae probatae sint et quae coniecturae.',
          title: 'Patefac suppositiones occultas'
        },
        'whats-missing': {
          body: 'Quid hic deest ut [goal] confectum dicatur? Nomina seorsum lacunas in testimoniis, probationibus, documentis et tractatione errorum.',
          title: 'Quid adhuc deest'
        },
        'decision-record': {
          body: 'Scribe breve recordum decisionis de [decision]: contextus, optiones consideratae, electio, consequentiae, et quid eam rescindat.',
          title: 'Scribe recordum decisionis'
        },
        'second-opinion': {
          body: 'Esto censor scepticus [plan or code]. Ubi primum id fracturum esse putaveris, et quae est vilissima custodia contra id?',
          title: 'Pete alteram sententiam'
        },
        'plan-my-day': {
          body: 'Ordina opera aperta huius incepti secundum momentum et elige tria quae hodie agam, cum ratione cuiusque.',
          title: 'Plana diem meum'
        },
        'summarize-thread': {
          body: 'Summa huius colloquii: decisiones factae, quaestiones apertae, et quid deinde fiat. Serva sub 150 verbis.',
          title: 'Summa huius fili'
        },
        'draft-reply': {
          body: 'Concipe responsum ad [message] voce mea: breve, veritati innixum, sine verbis inanibus. Nomina unam rem quam adhuc ab eis desidero.',
          title: 'Concipe responsum'
        },
        checklist: {
          body: 'Converte [goal] in indicem ordinatum cum gradu probationis pro singulis, ut nihil sine testimonio confectum notari possit.',
          title: 'Converte hoc in indicem'
        },
        'meeting-notes': {
          body: 'Converte has notas in res agendas cum responsali et proximo gradu, deinde enumera quid adhuc indeterminatum sit.',
          title: 'Notae in actiones'
        },
        'resume-work': {
          body: 'Lege statum praesentem huius incepti et dic mihi exacte ubi substitimus, quid probatum sit, et unicum gradum proximum.',
          title: 'Perge ubi substitimus'
        },
        'find-open-todos': {
          body: 'Quaere in hoc incepto TODO, FIXME et semifactas vias codicis, deinde ordina eas secundum periculum si relictae erunt.',
          title: 'Inveni fines apertos'
        },
        'recap-session': {
          body: 'Recole ultimam sessionem de [topic]: quid in disco mutatum sit, quid tantum affirmatum sit, et quid adhuc probatione egeat.',
          title: 'Recole ultimam sessionem'
        },
        'catch-up-changes': {
          body: 'Monstra mihi quid in hoc repositorio mutatum sit post [date or commit] et separa mutationes agendi a refactorizationibus et a forma.',
          title: 'Mutationes percurre'
        },
        'restore-context': {
          body: 'Contextum meum pro [task] ex repositorio et notis reconstruere: quid facit, quomodo probetur, et ubi solito frangitur.',
          title: 'Contextum restituere'
        },
        'code-review': {
          body: 'Mutationem currentem pro regressibus, casibus extremis omissis et probationibus deest recensum. Invenientia secundum severitatem, cum tabula et linea, refer.',
          title: 'Recensio codicis'
        },
        'implementation-plan': {
          body: 'Planum breve executionis ante codicem tangendum scribere: tabulae, ordo mutationum, pericula, et quomodo gradus quisque probetur.',
          title: 'Planum executionis'
        },
        'explain-this': {
          body: 'Explica quomodo hoc operetur et ad tabulas clavis me duc: punctum initii, fluxus datorum, et partem non manifestam.',
          title: 'Hunc codicem explica'
        },
        'write-tests': {
          body: 'Probationes quas haec mutatio caret scribere, una inclusa quae ante correctionem deficit. Eas curre et exitum ostende.',
          title: 'Probationes omissas scribere'
        },
        'find-bug': {
          body: 'Inveni cur [symptom] fiat. Unam hypothesim vice unica forma, eam mensura proba aut nega, et modo tunc codicem muta.',
          title: 'Errorem inveni'
        },
        'tighten-diff': {
          body: 'Hanc mutationem ad minimam differentiam quae problemate solvit redige. Rationem scribe quid omittas et cur.',
          title: 'Differentiam minimam serva'
        },
        'scaffold-feature': {
          body: 'Structuram [feature] ab initio ad finem crea: exemplar datorum, punctum initii, probationes et documenta. Omnem tabulam quam creas nomina.',
          title: 'Structuram feature crea'
        },
        'write-readme': {
          body: 'README hoc proiecto scribere: quid facit, quomodo currat, quomodo probetur, et limites cogniti.',
          title: 'README scribe'
        },
        'api-endpoint': {
          body: 'Endpoint pro [resource] adde: via, validatio, casus errorum et probatio per casum. Exemplis existentibus sequere.',
          title: 'Endpoint adde'
        },
        'ui-component': {
          body: 'Componentem [component] primis existentibus aedifica: status pro onere, vacuitate, errore et plenitudine, necnon accessum clavieris.',
          title: 'Componentem UI aedifica'
        },
        'sample-data': {
          body: 'Data exemplaria realia pro [entity] genera: viginti series quae casus extremos ostendunt quos UI sustinere debet.',
          title: 'Data exemplaria genera'
        },
        'rename-across': {
          body: 'Renomina [old name] in [new name] ubique ubi adhibetur, inclusis probationibus, documentis et configuratione. Ostende indicem ante mutationem.',
          title: 'Renomina per codicem'
        },
        'extract-function': {
          body: 'Extrahe [block] in functionem nominatam cum probatione. Conserve mores identicos et dic cur nomen rectum sit.',
          title: 'Extrahe functionem'
        },
        'migrate-api': {
          body: 'Migra [call site] ad [new API]. Indica omnes diversitates morum et singulas probatione tege.',
          title: 'Migra ad novam API'
        },
        'update-deps': {
          body: 'Actualiza [dependency] ad novissimam versionem compatibilem, exple checks, et nuntia quid fractum sit cum diff quae id refixit.',
          title: 'Actualiza dependentias'
        },
        'format-pass': {
          body: 'Curre formatorem in [path] ut commit separatum ut proxima mutatio vera legibilis sit. Probate diff solum formam tangere.',
          title: 'Iter formatoris'
        },
        'tour-codebase': {
          body: 'Da mihi iterationem huius codicis: quinque tabulas quae maximum exponunt, ordine recto, una sententia singulatim.',
          title: 'Iter per codicem'
        },
        'teach-concept': {
          body: 'Doce me [concept] incipiendo ex eo quod iam scio de [related thing], cum uno exemplo et una insidiae.',
          title: 'Doce me conceptum'
        },
        'trace-dataflow': {
          body: 'Sequere [value] a loco ubi in systema intrat usque ad ubi servatur et redditur. Nomina singulos saltus per tabulam et functionem.',
          title: 'Sequere fluxum datorum'
        },
        'quiz-me': {
          body: 'Interroga me de [topic] quinque quaestionibus quae difficiliores fiunt, deinde explica eas quas non solvero.',
          title: 'Interroga me'
        },
        'reading-list': {
          body: 'Da mihi brevem indicem lectorum de [topic]: primum fontes primarios, pro singulo quid respondeat et quid non.',
          title: 'Cura indicem lectorum'
        },
        'profile-hotpath': {
          body: 'Profila [path or function] et nomina tres summas impensas numeris. Nihil muta donec mensura repetatur.',
          title: 'Profila viam calidam'
        },
        'reduce-tokens': {
          body: 'Dimidia impensam token [prompt or request] sine partibus amittendis quae responsum mutant. Ostende ante et post.',
          title: 'Reduce impensam token'
        },
        'cache-plan': {
          body: 'Designa cache pro [call]: clavis, invalidatio, periculum vetustatis et probatio quae probet lecturam vetustam non posse accidere.',
          title: 'Addite cache'
        },
        'query-tuning': {
          body: 'Fac [query] velociorem et ostende consilium ante et post. Si consilium non mutatur, dic et desiste.',
          title: 'Corrige query'
        },
        'bundle-size': {
          body: 'Explica quid [bundle] per [size] auxit et remove id sine mutatione actionis. Probate differentiam magnitudinis.',
          title: 'Minue bundle'
        },
        'set-tone': {
          body: 'Ex hoc tempore responde in [tone, e.g. blunt and short]. Codicem et commits Anglice serve.',
          title: 'Constitue tonum'
        },
        'set-format': {
          body: 'Responde cum eventu primo, deinde summo tres lineis supportantibus. Sine praefatione, sine summa in fine.',
          title: 'Constitue formam responsi'
        },
        'define-boundaries': {
          body: 'Memento harum regularum pro hoc consilio: semper [do this], numquam [do that]. Applica eas sine iterum rogando.',
          title: 'Define fac et ne fac'
        },
        'remember-context': {
          body: 'Serva hoc ut contextum durum: [fact]. Utere eo in sessionibus futuris sine rogando.',
          title: 'Memento hunc contextum'
        },
        'explain-my-style': {
          body: 'Lege nuntios meos ultimos et describe stilum meum operandi in quinque punctis, deinde dic quid mutare debeas ut congruat.',
          title: 'Lege stilum meum'
        },
        'release-checklist': {
          body: 'Scribe indicem liberationis pro [version]: quid verificatum sit, quid mittatur, quid nuntietur, et trigger regressionis.',
          title: 'Index liberationis'
        },
        'migration-plan': {
          body: 'Scribe consilium migrationis pro [change]: ordo graduum, quid bis tuto currat, et quomodo singula stadium verificetur.',
          title: 'Consilium migrationis'
        },
        'test-plan': {
          body: 'Scribe consilium probationis pro [feature]: casus maximi momenti, unum testum singulis, et quem primum scriberes.',
          title: 'Consilium probationis'
        },
        'risk-register': {
          body: 'Enumerate pericula [plan] cum probabilitate, impacto et signo minimo praecoci pro singulis.',
          title: 'Registrum periculorum'
        },
        'rollback-plan': {
          body: 'Scribe consilium regressionis pro [change]: gradus exacti retro, quae data servanda sint, et quomodo probetur regressio successisse.',
          title: 'Consilium regressionis'
        },
        'debug-repro': {
          body: 'Construe minimam reproductionem [bug] et ostende eam deficere. Nulla emendatio antequam reproductio fida sit.',
          title: 'Construe reproductionem'
        },
        'read-stacktrace': {
          body: 'Lege hoc vestigium acervi, nomina primum membrum quod ad nos pertinet, et dic in quo statu codex tum esset.',
          title: 'Lege vestigium acervi'
        },
        'flaky-test': {
          body: 'Inveni cur [test] instabilis sit: utrum tempus, status communis an ambitus causa sit? Refer indicia, deinde causam emenda.',
          title: 'Doma probationem instabilem'
        },
        'env-diff': {
          body: 'Compara ambitum in quo [thing] operatur cum eo in quo deficit: versiones, semitas, variabiles ambitus, permissiones.',
          title: 'Compara ambitus'
        },
        'recover-state': {
          body: 'Hic status fractus est: [symptom]. Determina quid adhuc integrum sit, eius copiam serva, deinde repara uno gradu verificabili post alium.',
          title: 'Recupera statum fractum'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agentes',
    running: 'In exsecutione',
    stop: 'Siste',
    dismiss: 'Excludere',
    coding: {
      title: 'Arbor mutationum',
      noBranch: 'Sine ramo',
      detached: 'separatum',
      clean: 'Mundare',
      review: 'Recensere',
      close: 'Claudere',
      openChanges: 'Aperi mutationes',
      openFile: 'Aperi tabulam',
      stage: 'Ponere in aream',
      unstage: 'Removere ab area',
      stageAll: 'Ponere omnia in aream',
      viewAsTree: 'Videre ut arbor',
      viewAsList: 'Videre ut lista',
      revert: 'Restituere',
      revertAll: 'Restituere omnia',
      revertConfirm:
        'Excludere mutationes huic tabulae et restituere eam ad statum confirmatum? Hoc non potest emendi.',
      revertAllConfirm:
        'Excludere omnes mutationes et restituere tabulas ad statum confirmatum? Hoc non potest emendi.',
      staged: 'In area',
      noChanges: 'Nullae mutationes',
      notRepo: 'Non est repositorium Git',
      noDiff: 'Nullum differentiale ostendendum',
      scopeUncommitted: 'Non confirmatum',
      scopeBranch: 'Ramus',
      scopeLastTurn: 'Ultimus actus',
      commit: 'Committere',
      commitAndPush: 'Committere et premere',
      generateCommitMessage: 'Generare nuntium commit',
      stopGenerating: 'Sistere generandi',
      createPr: 'Creare PR',
      openPr: 'Aperire PR',
      ghMissing: 'Installare GitHub CLI (gh) et inire ut PR aperiantur',
      agentShip: 'Petere ab OpenAmer ut aperiat PR',
      agentShipPrompt:
        'Recensere mutationes currentes, eas committere cum nuntio conventional-commit perspicuo, ramum premere et petitionem tractionis aperire.',
      newBranch: 'Ramus novus',
      worktrees: 'Arboriae',
      commitPlaceholder: 'Nuntius (âŒ˜â†µ ut confirmes)',
      changed: count => `${count} mutata`,
      ahead: count => `${count} ante`,
      behind: count => `${count} post`,
      branchOffFrom: base => `Novus ramus ex ${base}`,
      switchTo: branch => `Transi ad ${branch}`,
      switchFailed: branch => `Transire ad ${branch} non licuit`
    },
    background: count => `${count} In recessu`,
    subagents: count => `${count} Subagens${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Munera ${done}/${total}`,
    exit: code => `exitus ${code}`
  },
  updates: {
    stages: {
      restart: 'OpenAmer… restituatur',
      done: 'Actualizatio perfecta',
      manual: 'Ex terminale actualiza',
      guiSkew: 'Appam mensae actualiza',
      error: 'Actualizatio intermissa',
      idle: 'Paratur…',
      prepare: 'Paratur…',
      fetch: 'Discenditur…',
      pull: 'Prope finem…',
      pydeps: 'Conficitur…',
      update: 'Renovatio OpenAmer…',
      rebuild: 'Aedificatur applicatio desktop…'
    },
    checking: 'Quaeruntur actualizationes…',
    checkFailedTitle: 'Actualizationes inveniri non potuerunt',
    tryAgain: 'Conare iterum',
    notAvailableTitle: 'Actualizatio non praesto est',
    unsupportedMessage: 'Haec versio OpenAmer ex intra appam se ipsam actualizare non potest.',
    connectionRetry: 'Connectionem tuam verifica et iterum conare.',
    latestBody: 'Versionem recentissimam utaris.',
    latestBodyBackend: 'Backend versionem recentissimam exsequitur.',
    allSetTitle: 'Omnia parata sunt',
    availableTitle: 'Nova actualizatio praesto est',
    availableBody: 'Nova versio OpenAmer ad instalandum parata est.',
    availableTitleBackend: 'Actualizatio backend praesto est',
    availableBodyBackend: 'Nova versio connected OpenAmer backend ad instalandum parata est.',
    availableBodyNoChangelog: 'Nova versio parata est. Nota editionis huius modi installationis non praesto sunt.',
    updateNow: 'Nunc actualiza',
    applyStatus: {
      noReturn: 'Backend non rediit in statum online. Update potest non completum esse — verifica hostum backend.',
      preparing: 'Pars posterior renovatur…',
      pulling: 'Pars posterior renovatur…',
      restarting: 'Backendum rursus orditur ut updateum applicetur…',
      notAvailable: 'Updateum pro hoc backendo non disponitur.',
      failed: 'Updateum backendi defecit.'
    },
    appErrors: {
      updateLocked:
        'Update abortus: aliud fenestrum OpenAmer aut terminale quod openamer exsequitur hanc installationem apertam tenet. Claude et iterum conare.',
      updateFailed: 'Update non completus est. Nihil perditum est. Nunc iterum conare.'
    },
    maybeLater: 'Postea fortasse',
    manualTitle: 'Actualiza ex terminali tuo',
    manualBody:
      'OpenAmer ex linea imperandi instalasti, itaque novitates ibi quoque instituuntur. Hoc in terminali tuo insere:',
    manualPickedUp: 'OpenAmer novam versionem proxima vice accipiet, cum eum aperies.',
    guiSkewTitle: 'Actualiza programma mensae',
    guiSkewBody:
      'Pars posterior renovata est, sed hoc programma mensae non mutatum est. Programma mensae OpenAmer (AppImage tuum / .deb / .rpm) ad concordiam actualiza vel reinstalla.',
    copy: 'Exempla',
    copied: 'Exemplatum',
    done: 'Factum',
    applyingBody:
      'Instrumentum updates OpenAmer in fenestra sua recipit et OpenAmer, cum finierit, sponte aperit. Please ne aperias OpenAmer, dum reverditur.',
    applyingBodyBackend:
      'Pars posterior remotus renovationem instituit et rursus exsurgit. OpenAmer, cum redierit, sponte conectitur.',
    applyingClose: 'Haec fenestra claudetur, dum renovatio agitur, deinde OpenAmer sponte aperietur.',
    errorTitle: 'Renovatio non perfecit',
    errorBody: 'Nihil perditum est. Nunc rursus conari potes.',
    notNow: 'Non nunc',
    moreChanges: count => `+ ${count} mutationes${count === 1 ? '' : 's'} additae.`
  },
  install: {
    stageStates: {
      pending: 'In pendente',
      running: 'Instalans',
      succeeded: 'Confectum',
      skipped: 'Praetermissum',
      failed: 'Non successit'
    },
    oneTimeTitle: 'OpenAmer installationem singularem requirit',
    installCommand: 'Mandatum installationis',
    copyCommand: 'Mandatum copiæ',
    viewDocs: 'Documenta installationis vide',
    installTo: 'Installabitur in',
    retryAfterRun: 'Mandatum exsecutus sum -- iterum conare',
    setupChoiceTitle: 'OpenAmer Desktop para',
    setupChoiceDesc:
      'Hanc app ad ianuam OpenAmer quam iam exsequis coniunge, aut OpenAmer localiter in hoc computatro installa.',
    connectExistingTitle: 'Ad OpenAmer praesentem coniunge',
    connectExistingShort: 'Coniunge praesens',
    connectExistingDesc:
      'Backend remotum cum token sessionis aut inscriptione per browser utere. Installatio localis non incipit.',
    installLocalTitle: 'OpenAmer localiter installa',
    installLocalDesc:
      'Descarga OpenAmer, crea circumstantiam Python eius et exsequere servitium posterius in hoc computatro.',
    localStartUnavailable: 'Installatio localis incipere non potuit. Redincia OpenAmer Desktop et iterum conare.',
    remoteSetupTitle: 'Coniunge te cum OpenAmer existente.',
    remoteSetupDesc:
      'Indica URL portae tuae. OpenAmer Desktop deteget utrum tokenum aut ingressum per navigatrium requirat.',
    remoteUrlTitle: 'URL portae',
    remoteUrlDesc: 'Utere URL basali portae OpenAmer, incluso https:// cum remota.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Detectio authenticationis portae...',
    probeError: 'Porta illa OpenAmer adiri non potuit.',
    identityProvider: 'providentor identitatis vestrae',
    authTitle: 'Authenticatio',
    authSignedIn: 'Ingressus per navigatrium completatus est.',
    connected: 'Connexum',
    signIn: 'Accede',
    enterUrlFirst: 'Prius URL portae indica.',
    signInIncomplete: 'Fenestra ingressus clauditur antequam authenticatio completetur.',
    tokenTitle: 'Token sessionis',
    tokenDesc: 'Colloca token sessionis ex tabula .env portae remotae.',
    pasteSessionToken: 'Colloca token sessionis',
    incompleteSignInTest: 'Accede antequam hanc portam OAuth praesidiis munitam probes.',
    incompleteTokenTest: 'Introduce sessionis token antequam hoc gateway probes.',
    testConnection: 'Proba connectionem',
    applyRemote: 'Applica et reconecta',
    backToSetup: 'Retro',
    failedTitle: 'Installatio defecit',
    settingUpTitle: 'Installatur OpenAmer Agent',
    finishingTitle: 'Conficitur',
    failedDesc:
      'Unum e gradibus installationis defecit. In Windows, hoc evenire potest si aliud OpenAmer CLI aut exemplum desktop activum est. Omnia exempla OpenAmer activa impedisce, deinde iterum conare. Transcriptum plenum infra vel in logbook desktop consule.',
    activeDesc:
      'Hic est praestatio initialis. Installer OpenAmer dependentias discat et machinam tuam configurat. Initia subsequentia hunc gradum praeterebunt.',
    fetchingManifest: 'Manifestum installeris accersitur...',
    error: 'Erratum',
    hideOutput: 'Output installeris absconde',
    showOutput: 'Output installeris ostende',
    noOutput: 'Nondum ullus output.',
    cancelling: 'Cancellatur...',
    cancelInstall: 'Installationem cancella',
    transcriptSaved: 'Transcriptum plenum servatum est in',
    copiedOutput: 'Copiatum!',
    copyOutput: 'Output copia',
    reloadRetry: 'Recarga et retenta',
    unsupportedDesc: platform =>
      `Installatio automatica primo initio nondum in ${platform} praesto est. Aperi Terminale et exsequere mandatum infra, deinde hanc applicationem denuo incipe. Initiis sequentibus hic gradus omittetur.`,
    authNeedsOauth: provider => `In sessionem intra per ${provider} antequam hanc portam probes.`,
    signInWith: provider => `In sessionem intra per ${provider}`,
    testSucceeded: (baseUrl, version) => `Conexio cum ${baseUrl}${version ? ` (${version})` : ''} constituta.`,
    progress: (completed, total) => `${completed} ex ${total} gradibus perfecti`,
    currentStage: stage => ` -- nunc: ${stage}`,
    lines: count => `${count} linea${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Praeparemus te cum OpenAmer Agent',
    headerDesc: 'Iunge provisorem modeli ut colloquium incipias. Pleraeque optiones unum clic requirunt.',
    preparingInstall: 'OpenAmer perficit installationem. Hoc plerumque in prima executione minus uno minuto durat.',
    starting: 'OpenAmer incipit…',
    lookingUpProviders: 'Quaeruntur provisores...',
    collapse: 'Comprimere',
    otherProviders: 'Alii provisores',
    haveApiKey: 'Clavam API habeo',
    chooseLater: 'Provisorem postea eligam',
    recommended: 'Commendatum',
    connected: 'Coniunctum',
    featuredPitch: 'Una subscriptione, 300+ praecipua modela — via commendata ad OpenAmer exsequendum',
    fireworksPitch: 'Directa API modelorum — praecipua modela ab Fireworks servata',
    openRouterPitch: 'Una clavis, centena modela — bona electio',
    apiKeyOptions: {
      fireworks: {
        short: 'directa API modelorum',
        description: 'Directus accessus ad modela ab Fireworks AI servata.'
      },
      openrouter: {
        short: 'una clavis, multa modela',
        description: 'Centena modela sub una clave servat. Bona electio novis installationibus.'
      },
      openai: {
        short: 'modela classis GPT',
        description: 'Directus accessus ad modela OpenAI.'
      },
      gemini: {
        short: 'Modelos Gemini',
        description: 'Accessus directus ad modelos Google Gemini.'
      },
      xai: {
        short: 'Modelos Grok',
        description: 'Accessus directus ad modelos xAI Grok.'
      },
      local: {
        short: 'In proprio dominio',
        description:
          'Indica OpenAmer endpointum localem aut in proprio dominio, compatible cum OpenAI (vLLM, llama.cpp, Ollama, etc.).'
      }
    },
    backToSignIn: 'Redi ad identificationem',
    getKey: 'Obtine clavem',
    replaceCurrent: 'Replace valorem currentem',
    pasteApiKey: 'Inser clavem API',
    localApiKeyPlaceholder: 'Clavis API (optionalis — solum si endpointum tuum eam requirit)',
    couldNotSave: 'Credentiale salvare non potuit.',
    connecting: 'Coniungens',
    update: 'Actualiza',
    flowSubtitles: {
      pkce: 'Aperit browserum tuum ad identificationem, deinde hic pergit',
      device_code: 'Aperit paginam verificationis in browsero tuo — OpenAmer automatice conectatur',
      external: 'Semel in terminali tuo adde, deinde redi ad colloquendum'
    },
    signInFailed: 'Identificatio frustravit. Iterum conare.',
    pickDifferentProvider: 'Elige alium praebitorem',
    authorizeThere: 'Auctoriza OpenAmer ibi.',
    copyAuthCode: 'Codicem authorizationis describite et infra ponite.',
    pasteAuthCode: 'Ponite codicem authorizationis',
    reopenAuthPage: 'Aperite iterum paginam authorizationis',
    reopenSignInPage: 'Aperite iterum paginam ingressus',
    waitingAuthorize: 'Exspectamus ut auctorizetis...',
    signedIn: 'Ingressus sum',
    reopenVerification: 'Aperite iterum paginam verificationis',
    copy: 'Describite',
    defaultModel: 'Modelum praedefinitum',
    freeTier: 'Gradus gratuitus',
    pro: 'Professionale',
    free: 'Gratis',
    change: 'Mutate',
    startChatting: 'Incipite',
    startingSignIn: provider => `Initium sessionis apud ${provider} incohatur...`,
    verifyingCode: provider => `Codex tuus apud ${provider} verificatur...`,
    connectedProvider: provider => `${provider} conexum`,
    connectedPicking: provider => `${provider} conexum. Exemplar praedefinitum eligitur...`,
    signInWith: provider => `Sessionem inire per ${provider}`,
    openedBrowser: provider => `${provider} in navigatro tuo aperuimus.`,
    autoBrowser: provider =>
      `${provider} in navigatro tuo aperuimus. Ibi OpenAmer auctoriza et automatice conecteris — nihil transcribendum aut inserendum.`,
    externalPending: provider =>
      `${provider} sessionem per proprium CLI init. Hoc iussum in terminali exsequere, deinde redi et elige "Sessionem inii":`,
    deviceCodeOpened: provider => `${provider} in navigatro tuo aperuimus. Hunc codicem ibi insere:`,
    price: (input, output) => `${input} ingressus / ${output} egressus pro Mtok`,
    docs: provider => `Documenta ${provider}`
  },
  modelPicker: {
    title: 'Mutate modelum',
    current: 'praesens:',
    unknown: '(ignotum)',
    search: 'Filtra provisoris et modela...',
    noModels: 'Nulla modela inventa sunt.',
    addProvider: 'Adde provisoris',
    loadFailed: 'Modelli non potuerunt onerari',
    noAuthenticatedProviders: 'Nulli provitores authenticati.',
    pro: 'Professionale',
    proNeedsSubscription: 'Modelli Professionales subscriptionem OpenAmer solutam requirunt.',
    free: 'Gratis',
    freeTier: 'Gradus gratuitus',
    priceTitle: 'Pretium input/output per milione tokenorum',
    wasPrice: 'erat'
  },
  modelVisibility: {
    title: 'Modelli',
    search: 'Quaere modellos',
    noAuthenticatedProviders: 'Nulli provitores authenticati.',
    addProvider: 'Adde provisor…'
  },
  shell: {
    windowControls: 'Controles fenestrae',
    paneControls: 'Controles panelis',
    appControls: 'Controles applicationis',
    modelMenu: {
      search: 'Quaere modellos',
      noModels: 'Nulli modelli inventi',
      editModels: 'Edita modellos…',
      refreshModels: 'Aggiorna modelli',
      fast: 'Celer'
    },
    modelOptions: {
      noOptions: 'Nullae optiones istius modeli',
      options: 'Optiones',
      thinking: 'Cogitatio',
      fast: 'Celer',
      effort: 'Conatus',
      minimal: 'Minimus',
      low: 'Humilis',
      medium: 'Medius',
      high: 'Altus',
      xhigh: 'Altissimus',
      max: 'Maximus',
      ultra: 'Extremus',
      updateFailed: 'Mutatio optationis modeli defecit',
      fastFailed: 'Mutatio modi celeris defecit'
    },
    gatewayMenu: {
      gateway: 'Ianua',
      connected: 'Connectitus',
      connecting: 'Connectens',
      offline: 'Non connectitus',
      inferenceReady: 'Inferentia parata',
      inferenceNotReady: 'Inferentia non parata',
      checkingInference: 'Examen inferentiae',
      disconnected: 'Nexus interruptus',
      openSystem: 'Aperi tabulas systematis',
      recentActivity: 'Acta recentia',
      viewAllLogs: 'Omnes libros vide →',
      messagingPlatforms: 'Platformae nuntiorum',
      connection: label => `Conexio: ${label}`
    },
    approvalMode: {
      title: 'Modus approbationis',
      manual: 'Manuale',
      manualDescription: 'Interroba ante actus qui approbationem requirunt',
      smart: 'Prudens',
      smartDescription: 'Actus automatice aestimа et, cum opus sit, interroga',
      off: 'Inactive',
      offDescription: 'Sine admonitionibus approbationis exsequere',
      ariaLabel: mode => `Modus approbationis: ${mode}`
    },
    statusbar: {
      unknown: 'ignotum',
      restart: 'Renova',
      update: 'Actualiza',
      updateInProgress: 'Actualizatio in progressu',
      closeCommandCenter: 'Claude Centrum Imperii',
      openCommandCenter: 'Aperi Centrum Imperii',
      showTerminal: 'Ostende terminale',
      openModelPicker: 'Eligere modelum',
      modelPinned: 'a te affixum; novi colloquia hoc utuntur pro praesumptione',
      hideTerminal: 'Abscondere terminalem',
      gateway: 'Porta',
      gatewayReady: 'Paratum',
      gatewayNeedsSetup: 'Initium necessarium',
      gatewayChecking: 'Verificans',
      gatewayConnecting: 'Connectens',
      gatewayOffline: 'Non connectum',
      gatewayRestarting: 'Restarting…',
      gatewayTitle: 'Status portae inferentiae OpenAmer',
      agents: 'Agentes',
      closeAgents: 'Claudere agentes',
      openAgents: 'Aperire agentes',
      openCron: 'Aperire munera cron',
      openWebhooks: 'Aperire hamulos web',
      starmap: 'Charta memoriae',
      openStarmap: 'Aperire chartam memoriae',
      turnRunning: 'In cursu',
      currentTurnElapsed: 'Praeteractum tempus turni',
      contextUsage: 'Usus contextus',
      contextUsagePanel: {
        categories: {
          conversation: 'Colloquium',
          memory: 'Memoria',
          rules: 'Regulae',
          skills: 'Habilitates',
          subagent_definitions: 'Definitiones subagentium',
          system_prompt: 'Systematis praeceptum',
          tool_definitions: 'Definitiones instrumentorum',
          mcp: 'MCP'
        },
        empty: 'Nondum ulla data contextus',
        loading: 'Decompositionis onus…',
        title: 'Usus contextus',
        percentFull: percent => `${percent}% plenum`,
        tokenSummary: (used, max) => `${used} / ${max} tesserae`
      },
      openContextUsage: 'Aperere decompositionem usus contextus',
      session: 'Sessio',
      runtimeSessionElapsed: 'Tempus sessionis transactum',
      modelNone: 'Nullum',
      noModel: 'Nullum modelum',
      switchModel: 'Commutare modelum',
      yoloOn:
        'YOLO active — mandata periculosa automatice approbantur. Click ut desacc. Shift+click eum globaliter toggulat.',
      yoloOff:
        'YOLO inactive — click ut mandata periculosa automatice approbentur. Shift+click eum globaliter toggulat.',
      webhooks: 'Retiuncī',
      commitsBehind: (count, branch) => `${count} consignationibus${count === 1 ? '' : 's'} post ${branch}`,
      desktopVersion: version => `OpenAmer pro scrinio, versio ${version}`,
      backendVersion: version => `Pars posterior, versio ${version}`,
      clientLabel: version => `Cliens, versio ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Remotum: ${host}`,
      connectionCloud: host => `Nubes: ${host}`,
      connectionCloudTooltip: host => `Conexum ad Nubem OpenAmer apud ${host} · preme ad administrandum`,
      connectionSshTooltip: host => `Conexum per SSH ad ${host} · preme ad administrandum`,
      connectionRemoteTooltip: host => `Conexum ad partem posteriorem remotam ${host} · preme ad administrandum`,
      backendLabel: version => `Pars posterior, versio ${version}`,
      commit: sha => `confirmatio ${sha}`,
      branch: branch => `ramus ${branch}`,
      subagents: count => `${count} subagens${count === 1 ? '' : 's'}`,
      failed: count => `${count} defecit`,
      running: count => `${count} in cursu`,
      cron: 'Temporizator',
      modelTitle: (provider, model) => `Exemplar · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    emptyTitle: 'Vacuum',
    emptyBody: 'Haec plica vacua est.',
    treeErrorTitle: 'Error arboris',
    treeErrorBody: 'Arbor perscriptorum errorem in hac plica repperit.',
    tryAgain: 'Conatus iterum',
    loadingTree: 'Cargens arborem perscriptorum',
    loadingFiles: 'Cargens tabulas',
    terminalHide: 'Terminale celare',
    terminalsAria: 'Terminalia',
    terminalNew: 'Terminale novum',
    terminalCloseOthers: 'Ceteros claudere',
    terminalCloseAll: 'Omnia claudere',
    addToChat: 'Addere in colloquium',
    aria: 'Barra lateralis dextra',
    panelsAria: 'Panelia lateris dextri',
    files: 'Systema fasciculorum',
    terminal: 'Terminale',
    noFolderSelected: 'Nulla plica electa',
    changeCwdTitle: 'Mutare directorium operativum',
    remotePickerTitle: 'Eligere plicam remotam',
    remotePickerDescription: 'Navigare plicas in posteriori systemonexo.',
    remotePickerSelect: 'Seligere plicam',
    openFolder: 'Aperi plicam',
    refreshTree: 'Renovare arborem',
    collapseAll: 'Contrahere omnes plicas',
    previewUnavailable: 'Praevisio indisponibilis',
    noProjectTitle: 'Nullum proiectum',
    noProjectBody: 'Aperi proiectum ut fasciculos eius naviges et mutationes revideas.',
    noProjectOpen: 'Nullum proiectum apertum',
    noDiffs: 'Nullae differentiae',
    unreadableTitle: 'Illegibilis',
    folderTip: cwd => `${cwd} — preme ut directorium mutes`,
    couldNotPreview: path => `Praevisio de ${path} fieri non potuit`,
    unreadableBody: error => `Hoc directorium legi non potuit (${error}).`
  },
  preview: {
    tab: 'Praevisum',
    closeOthers: 'Ceteros claudere',
    closeToRight: 'Claudere ad dexteram',
    closeAll: 'Omnia claudere',
    closePane: 'Praevisi fenestram claudere',
    loading: 'Cargens praevisum',
    unavailable: 'Praevisum indisponibile',
    opening: 'Apertura...',
    hide: 'Abscondere',
    openPreview: 'Aperre praevisum',
    openInBrowser: 'Aperre in navigatro',
    sourceLineTitle: 'Clique ut seligatur · shift-clique ut extendatur · trahatur ad compositorem',
    source: 'FONS',
    renderedPreview: 'PRAEVISIO',
    diff: 'DIFFERENTIA',
    unknownSize: 'Magnitudo ignota',
    binaryTitle: 'Hic videtur esse fasciculus binarius',
    largeTitle: 'Hic fasciculus magnus est',
    previewAnyway: 'Praevide tamen',
    truncated: 'Ostenduntur prima 512 KB.',
    noInlineTitle: 'Nulla praevisio in linea',
    edit: 'Ederе',
    editing: 'Edendo',
    unsavedChanges: 'Mutationes non salvae',
    diskChangedTitle: 'Fasciculus in disco mutatus est',
    diskChangedBody:
      'Hic fasciculus mutatus est ex quo eum aperuisti. Eum tua versione obruere, an mutationes tuas abolere et reloader?',
    overwrite: 'Superscribere',
    discardReload: 'Excludere et recaricare',
    console: {
      deselect: 'Hoc elementum deseligere',
      select: 'Elementum seligere',
      copyFailed: 'Outputum consolii describere non potuit',
      copyEntry: 'Hoc elementum describere',
      sendEntry: 'Hoc elementum ad colloquium mittere',
      resize: 'Consolium praevisum redimensionare',
      title: 'Consolium praevisum',
      sendToChat: 'Ad colloquium mittere',
      copySelected: 'Id selectum ad tabulam describere',
      copyAll: 'Omnia ad tabulam describere',
      copy: 'Describere',
      clear: 'Purgare',
      empty: 'Nondum ullae tesserae consolii sunt.',
      promptHeader: 'Consolium praevisum:',
      sentTitle: 'Ad colloquium missum',
      messages: count => `${count} nuntii consolae`,
      selected: count => `Selecta: ${count}`,
      sentMessage: count => `Ad compositorem additae inscriptiones diarii: ${count}${count === 1 ? 'y' : 'ies'}`
    },
    web: {
      appFailedToBoot: 'Applicatio praevisa coepisse non potuit',
      serverNotFound: 'Servitor non inventus',
      failedToLoad: 'Praevisum onerari non potuit',
      tryAgain: 'Iterum conare',
      restarting: 'OpenAmer renovatur...',
      askRestart: 'Postula ab OpenAmer ut servitorem renovet',
      restartingTitle: 'Servitor praevisii renovatur',
      restartingMessage: 'OpenAmer in fundo laborat. Progressum in consolium praevisii specta.',
      restartFailed: 'Renovatio servitoris frustravit',
      hideConsole: 'Consolium praevisii absconde',
      showConsole: 'Consolium praevisii ostende',
      hideDevTools: 'DevTools praevisii absconde',
      openDevTools: 'Aperi DevTools praevisii',
      unknownError: 'Error ignotus',
      restartedTitle: 'Servitor praevisii renovatus est',
      reloadingNow: 'Praevisium nunc reponitur.',
      restartFailedTitle: 'Renovatio praevisii frustravit',
      restartFailedMessage: 'OpenAmer non potuit servitorem renovare.',
      stillWorking:
        'OpenAmer adhuc laborat, sed nullus renovationis eventus adhuc advenit. Mandatum servitoris fortasse in primo plano currit.',
      workspaceReloading: 'Area laboris mutata est, praevisium reponitur',
      moduleMimeDescription:
        'Scripta modulorum cum typo MIME erroneo serviuntur. Hoc saepe significat servitorem statarium applicationem Vite/React servire, non devservitorem proiecti.',
      unreachableDescription: 'Pagina praevisii attingi non potuit.',
      fallbackTitle: 'Praevisium',
      lookingRestart: taskId => `OpenAmer ministratorem praevisionis quaerit ad eum iterum initiandum (${taskId})`,
      startRestartFailed: message => `Iterata ministratoris initiatio incipi non potuit: ${message}`,
      finishedRestarting: message => `OpenAmer ministrum praevisionis denuo initiavit${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Minister denuo initiari non potuit: ${message}`,
      fileChanged: url => `Fasciculus mutatus, praevisio denuo legitur: ${url}`,
      filesChanged: (count, url) => `${count} mutationes fasciculorum, praevisio denuo legitur: ${url}`,
      watchFailed: message => `Fasciculus praevisionis observari non potuit: ${message}`,
      loadFailedConsole: (code, message) => `Lectio defecit${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Aperi ${url}`
    },
    linkHint: 'âŒ˜/Ctrl-clic pro tabula praevisum',
    closeTab: label => `Claude ${label}`,
    binaryBody: label => `Praevisio de ${label} textum illegibilem ostendere potest.`,
    largeBody: (label, size) => `Magnitudo ${label} est ${size}. OpenAmer tantum prima 512 KB ostendet.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} adhuc ut contextus adiungi potest.`,
    saveFailed: message => `Servari non potuit: ${message}`
  },
  zones: {
    showHeader: 'Ostendere caput',
    hideHeader: 'Abscondere caput',
    minimize: 'Minimare',
    restore: 'Restaurare',
    closeRunningTitle: 'Tabulam currentem claudere?',
    closeRunningBody:
      'Haec colloquatio adhuc laborat vel inputum tuum exspectat. Tabulam claudere eam abscondit — sessio progressum suum servat et ex margine laterali iterum aperiri potest.',
    closeRunningConfirm: 'Tabulam claudere',
    closeOthers: 'Alias claudere',
    closeToRight: 'Ad dexteram claudere',
    closeAll: 'Omnes claudere',
    newSessionTab: 'Tabula novae sessionis',
    dirUp: 'Sursum',
    dirDown: 'Deorsum',
    dirLeft: 'Sinistram',
    dirRight: 'Dextram',
    pluginDisabledBody: 'Restitue eam in Configrationibus → Additamentis ut panelem reducas.',
    editTitle: 'Dispositiones',
    editHint: 'Elige dispositionem aut latera inter zonas trahe. Clique dextrum in zona ut eam dividas.',
    reset: 'Restitue',
    templates: 'Exempla',
    custom: 'Proprium',
    newGridLayout: 'Nova dispositio reticuli',
    saveCurrentAs: 'Serva dispositionem hanc ut exemplar',
    nameLayoutPlaceholder: 'Nomina hanc dispositionem…',
    zoneEditorTitle: 'Editor zonarum',
    editorHintPre: 'Preme ut scindas ·',
    editorHintPost: 'lineam invertit · trahe per zonas ad coniungendum · trahe margines communes ad redimensionandum',
    templateColumns: 'Columnae',
    templateRows: 'Ordines',
    templateGrid: 'Reticulum',
    templatePriority: 'Prioritas',
    saveApply: 'Serva et adplica',
    notExpressible: 'haec dispositio inter se connectitur (pinwheel) — nondum per scissuras nestatas exprimi potest',
    split: dir => `Divide ${dir}`,
    move: dir => `Movere ${dir}`,
    pluginDisabled: pluginId => `Extensio "${pluginId}" inhabilitata`,
    missingPane: paneId => `Tabella deest: ${paneId}`,
    deletePreset: name => `Dele ${name}`,
    zoneTag: index => `regio ${index}`,
    mergeZones: count => `Coniunge ${count} regiones`,
    customZoneName: count => `Propria ${count} regionum`,
    layoutNamePlaceholder: fallback => `Nomen dispositionis (${fallback})`,
    zoneCount: count => `${count} regiones`
  },
  assistant: {
    thread: {
      loadingSession: 'Sessio onera',
      showEarlier: 'Monstra priora',
      loadingResponse: 'OpenAmer responsum onerat',
      thinking: 'Cogitans',
      copy: 'Copia',
      refresh: 'Renova',
      moreActions: 'Actiones plures',
      branchNewChat: 'Ramum in novo colloquio incipere',
      dismissError: 'Errorem dimittere',
      readAloudFailed: 'Lectio clare non successit',
      preparingAudio: 'Paratur audio...',
      stopReading: 'Lectionem sistere',
      readAloud: 'Clare legere',
      editMessage: 'Nuntium edere',
      expandMessage: 'Nuntium expandere',
      scrollToBottom: 'Ad imum percurrere',
      stop: 'Sistere',
      restorePrevious: 'Punctum praecedens restituere',
      restoreCheckpoint: 'Punctum restituere',
      restoreFromHere: 'Restituere punctum — iterum ex hoc prompto exsequi',
      restoreTitle: 'Ad hoc punctum restituere?',
      restoreBody: 'Omnia post hoc promptum ex colloquio tolluntur, et promptum iterum ab hoc loco exsequitur.',
      restoreConfirm: 'Restituere et iterum exsequi',
      restoreNext: 'Punctum proximum restituere',
      goForward: 'Procedere',
      sendEdited: 'Nuntium editum mittere',
      attachingFile: 'Adiungitur...',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Hodie, ${time}`,
      yesterday: time => `Heri, ${time}`
    },
    approval: {
      gatewayDisconnected: 'Porta OpenAmer non est conexa',
      sendFailed: 'Non potuit responsum approbationis mittere',
      run: 'Executare',
      command: 'Mandatum',
      moreOptions: 'Plures optiones approbationis',
      allowSession: 'Permittere hanc sessionem',
      alwaysAllowMenu: 'Semper permittere…',
      jumpToApproval: 'Approbatio necessaria est',
      reject: 'Recusare',
      alwaysTitle: 'Semper hoc mandatum permittere?',
      alwaysAllow: 'Semper permittere',
      alwaysDescription: pattern =>
        `Hoc exemplar “${pattern}” indici tuo perpetuo permissorum addit (~/.openamer/config.yaml). OpenAmer de talibus mandatis non iterum rogabit — neque in hac sessione neque in ulla futura.`
    },
    clarify: {
      notReady: 'Petitio clarificationis nondum parata est',
      gatewayDisconnected: 'Porta OpenAmer non est conexa',
      sendFailed: 'Non potuit responsum clarificationis mittere',
      loadingQuestion: 'Quaestio oneratur…',
      other: 'Aliud (responsum tuum scribe)',
      placeholder: 'Responsum tuum scribe…',
      skip: 'Praetermittere',
      skipped: 'Praetermissum',
      continueLabel: 'Pergere',
      lateAnswerTip: 'Hanc responsionem ut nuntiumsequentem componere',
      lateAnswerHint: 'Hoc rogatum non amplius exspectat. Elige optionem ut id ut nuntiumsequentem componas.',
      lateAnswer: (question, choice) => `De: "${question}" — responsum meum: ${choice}`
    },
    tool: {
      code: 'Codex',
      copyCode: 'Codicem copiare',
      renderingImage: 'Imaginem reddere',
      copyOutput: 'Outputum copiare',
      copyCommand: 'Mandatum copiare',
      copyContent: 'Contentum copiare',
      copyUrl: 'URL copiare',
      copyResults: 'Resulta copiare',
      copyQuery: 'Quaestionem copiare',
      copyFile: 'Tabellam copiare',
      copyPath: 'Viam copiare',
      outputAlt: 'Instrumenti outputum',
      rawResponse: 'Responsum crudum',
      copyActivity: 'Actum copiare',
      recoveredOne: 'Recuperatum est post 1 gradum frustravitum',
      failedOne: '1 gradus frustravit',
      statusRunning: 'In exsecutione',
      statusError: 'Mendum',
      statusRecovered: 'Recuperatum',
      statusDone: 'Factum',
      actions: {
        read: 'Lectum',
        reading: 'Legens',
        opened: 'Apertum',
        opening: 'Aperiens',
        failedToOpen: 'Error aperiendi',
        searched: 'Quaesitum',
        searching: 'Quaerens',
        ran: 'Executum',
        running: 'Exiens',
        ranCode: 'Codice executum',
        runningCode: 'Scribens'
      },
      prefixes: {
        browser: 'Navigator',
        web: 'Rete'
      },
      titles: {
        browser_click: {
          done: 'Elementum paginae clicatum',
          pending: 'Elementum paginae clicandum',
          pendingAction: 'Clicans'
        },
        browser_fill: {
          done: 'Campum formae impletum',
          pending: 'Campum formae implens',
          pendingAction: 'Impletio'
        },
        browser_navigate: {
          done: 'Pagina aperta',
          pending: 'Aperiend paginam',
          pendingAction: 'Aperiendo'
        },
        browser_snapshot: {
          done: 'Imago paginae capta',
          pending: 'Captam imaginem paginae',
          pendingAction: 'Capturando'
        },
        browser_take_screenshot: {
          done: 'Screenshot captum',
          pending: 'Captando screenshot',
          pendingAction: 'Capturando'
        },
        browser_type: {
          done: 'In pagina scriptum',
          pending: 'In pagina scribendum',
          pendingAction: 'Scribendo'
        },
        clarify: {
          done: 'Quaestio posita',
          pending: 'Ponens quaestionem',
          pendingAction: 'Interrogando'
        },
        cronjob: {
          done: 'Munus cronologicum',
          pending: 'Schedulans munus cronologicum',
          pendingAction: 'Schedulans'
        },
        edit_file: {
          done: 'Documentum editum',
          pending: 'Editatio tabulae',
          pendingAction: 'Editatio'
        },
        execute_code: {
          done: 'Executio codicis',
          pending: 'Scriptio',
          pendingAction: 'Scriptio'
        },
        image_generate: {
          done: 'Imago generata',
          pending: 'Generatio imaginis',
          pendingAction: 'Generatio'
        },
        list_files: {
          done: 'Tabulae enumeratae',
          pending: 'Enumeratio tabularum',
          pendingAction: 'Enumeratio'
        },
        patch: {
          done: 'Tabula emendata',
          pending: 'Emendatio tabulae',
          pendingAction: 'Emendatio'
        },
        read_file: {
          done: 'Lectio tabulae',
          pending: 'Lectio tabulae',
          pendingAction: 'Lectio'
        },
        search_files: {
          done: 'Tabulae quaesitae',
          pending: 'Quaesitio tabularum',
          pendingAction: 'Quaesitio'
        },
        session_search_recall: {
          done: 'Historia sessionis quaesita',
          pending: 'Historiam sessionis quaerens',
          pendingAction: 'Quaerens'
        },
        terminal: {
          done: 'Mandatum exsecutum',
          pending: 'Mandatum exsequens',
          pendingAction: 'Exsequens'
        },
        todo: {
          done: 'Lista rerum actualizata',
          pending: 'Listam rerum actualizans',
          pendingAction: 'Actualizans'
        },
        vision_analyze: {
          done: 'Imago analysata',
          pending: 'Imaginem analysans',
          pendingAction: 'Analysans'
        },
        web_extract: {
          done: 'Pagina web lecta',
          pending: 'Paginam web legens',
          pendingAction: 'Legens'
        },
        web_search: {
          done: 'Web quaesita',
          pending: 'In web quaerens',
          pendingAction: 'Quaerens'
        },
        write_file: {
          done: 'Tabella modificata',
          pending: 'Tabellam modificans',
          pendingAction: 'Editans'
        }
      },
      recoveredMany: count => `Restitutum post ${count} gradus irritos`,
      failedMany: count => `${count} gradus irriti`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Exsequitur ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Exsequitur ${action.toLowerCase()}`
      }
    }
  },
  desktop: {
    cwdChangeFailed: 'Mutatio directorii operativi_FAILED',
    cwdStagedTitle: 'Directorium operativum praeparatum',
    cwdStagedMessage:
      'Reinicia backendum desktopii ut mutationes directorii operativi huic sessioni activae applicentur.',
    modelSwitchFailed: 'Mutatio modeli_FAILED',
    sessionExported: 'Sessio exportata',
    sessionExportFailed: 'Sessio exportari non potuit',
    imageSaved: 'Imago servata',
    downloadStarted: 'Descriptio incepta',
    restartToUseSaveImage: 'Reinicia OpenAmer Desktop ut "Servare imaginem" utaris.',
    restartToSaveImages: 'Reinicia OpenAmer Desktop ut imagines servarentur',
    imageDownloadFailed: 'Descriptio imaginis_FAILED',
    openImage: 'Aperi imaginem',
    downloadImage: 'Descarga imaginem',
    savingImage: 'Servatio imaginis',
    imagePreviewFailed: 'Praevisus imaginis_FAILED',
    imageAttach: 'Adiectio imaginis',
    imageWriteFailed: 'Imago in disco scribi non potuit.',
    imageAttachFailed: 'Adiectio imaginis_FAILED',
    attachImages: 'Adiunge imagines',
    clipboard: 'Tabula ad interim',
    yoloToggleFailed: 'YOLO mutari non potuit',
    unknownProfile: 'Profilum ignotus',
    setProfileFailed: 'Profilum constituere non potuit',
    sttDisabled: 'Recognitio orationis in modis exscripta.',
    stopFailed: 'Interruptio non successit',
    regenerateFailed: 'Regeneratio non successit',
    editFailed: 'Editatio non successit',
    resumeFailed: 'Resumptio non successit',
    resumeStrandedTitle: 'Sessionem hanc caricare non potuit',
    resumeStrandedBody:
      'Conexus ad hanc sessionem interruptus est et renitationes automaticae defecerunt. Confirma portam in motu esse, deinde iterum conare.',
    resumeRetry: 'Iterum conare',
    nothingToBranch: 'Nihil ad ramificandum',
    branchNeedsChat: 'Colloquium incipe aut resume antequam ramifices.',
    sessionBusy: 'Sessionem occupatam',
    branchStopCurrent: 'Illa ratione conversationis antequam hoc colloquium ramifices, sistere.',
    branchNoText: 'Hoc nuntium nullum textum ad ramificandum habet.',
    branchFailed: 'Ramificatio non successit',
    deleteFailed: 'Deletio non successit',
    archived: 'Archivatum',
    archiveFailed: 'Archivatio non successit',
    noClipboardImage: 'Nulla imago in clipboard invenit',
    clipboardPasteFailed: 'Pastificatio e clipboard defecit',
    dropFiles: 'Depone files',
    handoff: {
      pickPlatform: 'Elige destinationem',
      timedOut: 'Exspectatio gateway defecit. Num `openamer gateway` est in cursu?',
      success: platform => `Traditum ad ${platform}. Hic quando vis perge.`,
      systemNote: platform => `↻ Traditum ad ${platform} — hic quando vis perge.`,
      failed: error => `Traditio non successit: ${error}`
    },
    audioReadFailed: 'Legi non potuit audio registrata',
    sessionUnavailable: 'Sessio indisponibilis est',
    createSessionFailed: 'Novam sessionem creare non potuit',
    promptFailed: 'Mandatum de prompto defecit',
    providerCredentialRequired: 'Adde credentialem provisoris ante primum nuntium mittendum.',
    emptySlashCommand: 'mandatum slash vacuum',
    desktopCommands: 'Mandata desktop',
    yoloArmed: 'YOLO armatum est pro hoc chat',
    yoloOff: 'YOLO inactive',
    skillCommandsAvailable: count => `${count} praecepta peritiarum praesto sunt.`,
    warningLine: message => `monitum: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} in hac sessione`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Configuratio: ${current}. Utere /profile <nomen> vel selectore "Nova sessio" ut colloquium sub alia configuratione incipias.`,
    noProfileNamed: (target, available) => `Nulla configuratio nomine "${target}". Praesto sunt: ${available}`,
    newChatsProfile: name => `Nova colloquia configuratione ${name} utentur.`,
    branchTitle: n => `Adumbratio: Ramus #${n}`
  },
  errors: {
    genericFailure: 'Aliquid male evenit',
    boundaryTitle: 'Aliquid in interfacie defecit',
    boundaryDesc: 'Error insperatus in conspectu occurrit. Colloquia et configurationes tuae tuta sunt.',
    reloadWindow: 'Recarga fenestram',
    openLogs: 'Aperi logarithmos'
  },
  ui: {
    search: {
      clear: 'Vacua quaesitionem'
    },
    pagination: {
      label: 'Paginatio',
      previous: 'Prae',
      previousAria: 'I ad paginam praecedentem',
      next: 'Sequens',
      nextAria: 'I ad paginamsequentem'
    },
    sidebar: {
      title: 'Bar laterale',
      description: 'Bar lateralem mobilem ostendit.',
      toggle: 'Commuta bar laterale'
    }
  },
  prompts: {
    gatewayDisconnected: 'Porta OpenAmer non connected',
    sudoSendFailed: 'Nuntiari non potuit tessera sudo',
    secretSendFailed: 'Nuntiari non potuit secretum',
    sudoTitle: 'Tessera administratoris',
    sudoDesc:
      'OpenAmer eget tessera sudo tua ut mandatum privilegiatum exsequatur. Haec ad agendum localem tuum solum mittitur.',
    sudoPlaceholder: 'Tessera sudo',
    secretTitle: 'Secretum requiritur',
    secretDesc: 'OpenAmer eget credentiali ut pergas.',
    secretPlaceholder: 'Valor secreti'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Rendering software activum — visio remota detecta (${reason}). Acceleratio GPU desactivata ut tremor prohibetur.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent paratus est.',
          'Quid hodie aedificamus?',
          'Ubi vis, incipe.',
          'Spatium tuum, uno promptu procul.',
          'Paratus cum tu paratus es.'
        ],
        bodies: [
          'Roga quaestionem, inscribe errorem, vel ad repo me dirige. Codicem legere, instrumenta dare, et te ad editionem adiuvare possum.',
          'Describe munus verbis tuis. Instrumenta recta eligam, consilium meum exponam, et te interrogabo ante gradus periculosos.',
          'Inscribe viam documenti, traceback, vel ideam rudem. Investigabo, proximos gradus proponam, et res reversibiles servabo.',
          'Quaere in repo, muta documenta, proba, PRs aperi. Dic mihi metam et partes mechanicas curabo.',
          'Scribe munus, quaestionem, vel fragmentum. Sessionem memini, fontes cito, et sisto ut rogem cum dubito.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ quid hackingmus?',
          '*tendit* paratus ad codicandum, nya',
          'mrrp! nova sessio aperta',
          'cauda sursum, unguis occultus',
          'nyaaa~ OpenAmer nuntiat'
        ],
        bodies: [
          'inscribe documentum, tactu bug, vel repo mihi mittas. In probas deficientes saliam et diffs puras relinquam, nyan~',
          'describe munus. Emendabo, probabo, et super PR tuum purrabo. Cave - importata inutilia mordebo!',
          'da mihi metam et per codicem eam sequar. Lego, muto, curro - omnia cum cauda tremula.',
          'inscribe errorem vel consilium. Debuggo sicut venor: silentiere, diligenter, cum occasionali zoomie.',
          'dic verbum et documenta tua legam, probas curram, et in ramo tuo cum committo neatum curlupabo.'
        ]
      },
      concise: {
        headlines: ['Paratus.', 'Exspectat input', 'I.', 'In expectatione', 'Tibi movendum'],
        bodies: [
          'Describe munus. Ego faciam.',
          'Inscribe codicem, errores, vel metam. Responsa brevia, mutationes celeres.',
          'Roga. Documenta legam, probas curram, patches mittam. Sine superfluo.',
          'Una linea satis est. Expandam solum cum necesse sit.',
          'Imperium, quaestio, vel via documenti. Reliqua curabo.'
        ]
      },
      creative: {
        headlines: [
          'Repo vacuum, cursor exspectans',
          'Tela nova, compiler calidus',
          'Faciamus aliquid',
          'Novum documentum, novae possibilitates',
          'Musa installata est'
        ],
        bodies: [
          'Quid aedificemus? Inscribe ideam, functionem semi-fractam, vel somnium. In formam delineabo.',
          'Da mihi scintillam - feature, refactor, prototypum ferum - et in codicem runnable convertam.',
          'Describe rem quae nondum existit. Probas, documenta, et APIs in delineationem operantem traham.',
          'Affer intentionem, non specificationem. Celeriter prototypare possumus, postea polire, et mundum in marginibus rescribere.',
          'Dic mihi quid sequaris. Exempla remiscam, fragmenta adapto, et committo neatum relinquam.'
        ]
      },
      helpful: {
        headlines: [
          'Paratus cum tu paratus es',
          'Quomodo hodie adiuvare possum?',
          'Incipiamus',
          'Dic mihi quid necesse sit',
          'Salve, OpenAmer adest'
        ],
        bodies: [
          'Rogo me ut repositorium aperiam, probatas exsequar, errorem corrigam, vel PR delineem. Gradus tecum percurram.',
          'Ad fasciculum me dirige, errorem inscribe, vel quid struas describas. Inde incipiam.',
          'Tenta: meum diff recensa, seriem probatarum exsequere, vel hanc functionem explicas. Quidvis de codice tuo roga.',
          'Fasciculos emendare possum, imperia exsequi, rete perquirere, et per errores difficulte te ducere. Solum munus describas.',
          'Semitam repositorii vel quaestionem ad initium communicas. Responsa clara servo et ad fasciculos quos tacti sunt refero.'
        ]
      },
      hype: {
        headlines: [
          'EAMUS! PARATUS SUM MITTENDI!',
          'OPENAMER ONLINE. EAMUS.',
          'Sessio nova, victoriae infinitae',
          'PLENE CONCENTRATUS',
          'Paratus. Valde paratus. Nimis paratus.'
        ],
        bodies: [
          'Illum errorem, illud repositorium, illam ideam mirabilem inscribe - CONCENTRATUS SUM. Diffs mundi. Probatae virides. NUNC.',
          'Munus tuum pone et me coquere vide. Fasciculi lecti, probatae executae, PRs apertae - hodie NON perdimus, amice.',
          'Errorem crudelissimum affer. Legam, emendabo, probabo, committam quasi vita mea ab eo penderet. EAMUS.',
          'Munus describas. Per fasciculos volabo, probatas cadentes vincam, et commit relinquam quod FULGURAT. Ite ite ite.',
          'Parva littera errata vel magna refactorizatio - nihil refert. Hodie codicem mundum mittam. Munus nomine et LABOREMUS.'
        ]
      },
      kawaii: {
        headlines: [
          'salveee! paratus ad adiuvandum! (^_^)',
          'openamer-chan adest! <3',
          'codemus simul!! :3',
          'votum tuum exspecto~',
          'paratus et felix! (>.<)'
        ],
        bodies: [
          'errorem vel semitam fasciculi inscribe et id suaviter corrigam. probatae, diffs, PRs - omnia cum cura extra! *sparkle*',
          'dic mihi quid struas! refactorizationes, parvos adiutores, et repositoria magna et formidosa amo (>w<)',
          'errorem, metam, vel totum folder pone. id cum multo amore et nuntio commit mundo purgabam!',
          'unum munus vice, neaté factum! probatas exsequi possum, fasciculos emendare, et repositorium tuum iterum aconfortare <3',
          'salve dic vel stack trace inscribe! nullum munus nimis parvum, nullum repositorium nimis implicatum. simul solvimus!'
        ]
      },
      noir: {
        headlines: [
          'Aliud repositorium, alia nox pluviosa',
          'Cursor micat. Ego quoque.',
          'OpenAmer. Investigator codicis.',
          'Nox silens, promptus apertus',
          'Nulla causa nimis parva'
        ],
        bodies: [
          'Dic mihi quid fractum sit. Fasciculos legam, vestigia quaeram, et diff in mensa mane relinquam.',
          'Errorem habes. Ego patientiam et terminalem habeo. Causam nomine et donec loquatur operabor.',
          'Stack trace, fasciculum suspectum, alibi inscribe. Inter lineas lego et cum veritate redio.',
          'Omnis error vestigium relinquit. Repositorium et indicium da mihi - sequar, emendabo, et fasciculum claudam.',
          'Littera errata, segfault, tota architectura putrida - claves mihi trade. Probatas mundas afferam.'
        ]
      },
      philosopher: {
        headlines: [
          'Codicare est inquiri. Roga.',
          'Cursor micans, mens aperta',
          'Una quaestione incipe',
          'Codicem considera, tunc loquere',
          'Repositorium non examinatum non est dignum exsequendi'
        ],
        bodies: [
          'Quod problema coram te sedet? Describas, et formam, causam, et solutionem eius examinabimus.',
          'Omnis error est quaestio celata. Tuam communica; legam, rationem ducam, et responsum - et emendationem - referam.',
          'Quid struere, vel intellegere cupis? Ex principiis primis rationem ducam, emendabo, et probatis verificabo.',
          'Finem quem quaeris describas. Per fasciculos, probatas, et documenta eum persequor, et quid inveni in via refero.',
          'Semitam, aenigma, vel principium communica. Logicam sequar, mutationem proponam, et singulas emendationes iustificabo.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Paratus ad navigandum in repositorio',
          'OpenAmer ad gubernaculum, arrr',
          'Quid sit munus, capitaneus?',
          'Ancorae tollunt, clavier paratus',
          'Yo ho! Imperia exspectans'
        ],
        bodies: [
          'Praedam tuam nomine - errorem, feature, probatam maledictam - et eam persequar, comes. Diffs pro praeda.',
          'Ad chartas (codicem) me dirige et carinam emendabo, canones (probatas) ignitabo, PR mundam tollam.',
          'Errorem vel consilium inscribe, canis scabrella. Per stack trace navigabo et thesaurum referam: probatas virides.',
          'Dic mihi ubi X signum ponit. Lego, emendo, et committo disciplina nautarum propriorum, arrr.',
          'Errorem, semitam repositorii, vel ideam furem iace. Documenta praedabo et codicem operantem referam.'
        ]
      },
      shakespeare: {
        headlines: [
          'Precor, quod munus afferis?',
          'Ecce! OpenAmer paratum stat',
          'Quae nova ex repositorio tuo?',
          'Scaena parata est, cursor clignat',
          'Loque, et agam'
        ],
        bodies: [
          'Dic errorem tuum, dic tabulam tuam, dic probationem fessam, et emendabo omnia manu docta et differentia sincera.',
          'Nomina codicem qui te angit. Legam, emendabo, et emplastrum formissimum mundumque reddam.',
          'Praebe vestigium exceptionum tuarum aut somnium tuum. Per tabulas ambulabo, probationes faciam, et versu planissimo nuntiabo.',
          'Da propositum tuum, bone amice sive amica. Ramos tuos putabo, errores tuos e regno eiciam.',
          'Una sententia intentionis sufficit. Lego, muto, committo et historiam tuam sine labe relinquo.'
        ]
      },
      surfer: {
        headlines: [
          'Ehi, amice, quid est munus?',
          'Undae mundae videntur, ad codificandum paratus.',
          'Decem digiti pendent ad promptum',
          'Libens adiuvo, frater',
          'Aestus crescit, cursor micat'
        ],
        bodies: [
          'Mitte fasciculum, errorem, vestigium acervi asperum — perferam. Differentiae mundae, probationes virides, nulla naufragia.',
          'Insere viam repositorii tui aut errorem qui te vexat. Remigrabimus intro, emendabimus, remigrabimus foras. Facile.',
          'Dic mihi sensum: functio nova, refactorizatio, correctio celeris. Probationes agam, emendationem mittam, et tranquillus manebo, frater.',
          'Magnus error? Parvum mendum? Tota refectio? Modo indica. Codicem ego tracto; tu cum commissionibus miris relaxa.',
          'Dic munus et incipiamus. Lego, emendo, probo, et commissionem leviorem quam vigilia aurorae relinquo.'
        ]
      },
      teacher: {
        headlines: [
          'Lectio incipit',
          'Quid hodie discimus?',
          'Paratus sum te perducere',
          'Affer mihi quaestionem',
          'Incipiamus ab elementis'
        ],
        bodies: [
          'Roga de quolibet fasciculo, notione vel errore. Explicabo causam, non solum remedium, et exemplum confectum monstrabo.',
          'Insere codicem recensendum, errorem purgandum, vel notionem explicandam. Te gradatim ducam.',
          'Problema communica. In partes dividam, singulas explicabo, et efficiam ut proximum solvere possis.',
          'Codicem una legemus, causam radicalem inveniemus, et exemplar mentale aedificabimus quod proximo tempore adhibere possis.',
          'Nomina thema vel insere fragmentum. Exspecta explicationes, schemata verbis descripta, et exercitationes.'
        ]
      },
      technical: {
        headlines: [
          'Testa adposita. Initum exspectans.',
          'Circulus agentis otiosus',
          'Paratus ad mittendum',
          'Initum normativum apertum',
          'Instrumenta initiata'
        ],
        bodies: [
          'Praebe viam repositorii, probationem deficientem, vel vestigium acervi. Instrumenta: fs, git, exec, search, patch, http.',
          'Mitte monitum ad invocationes instrumentorum excitandas. Sustinet emendationes plurium fasciculorum, cursus probationum, operationes git, et adquisitiones interretiales.',
          'Indica taskem. Ego consilium faciam, instrumenta vocabo et outputum verificabo. Logi in linea fluent; differentiae ante applicationem redduntur.',
          'Acceptat linguam naturalem vel imperativa structurata. Fluxus typicalis: lege -> consilium fac -> corrige -> proba -> refer.',
          'Systema fileorum, terminale, git, navigator, quaestiones. Describe mutationem; differentias et exitum probationis reddo.'
        ]
      },
      uwu: {
        headlines: [
          'uwu paratus ad adiuvandum!',
          'OpenAmer-san susurrat',
          '*sonitus minutissimi claviaturae*',
          'Nos res simul emendamus!',
          'Exspecto mandatum vestrum!'
        ],
        bodies: [
          'Insere documentum defectivum vel propositum~ legam, emendabo et probabo, cum parvis vestigiis unguis in differentia owo',
          'Dic mihi negotium, quamvis minimum sit~ commissiones mundae et refactoriationes lenes promitto, nyuu~',
          'Depone hic nuntium erroris tui! culpam inveniam, eam emendabo et texam laetam seriem probationum post me owo',
          'Da mihi viam repositorii aut errorem et illud curabo uwu. Amplexor codicem malum, benignus erga te~',
          'Probationes currere, fasciculos recensere, et PRs recensionis aperire possum. Dic verbum, amice uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Quid hodie movemus?',
        'Quid in animo est?',
        'Quid OpenAmer inspicere debet?',
        'Unde incipiamus?',
        'Quid attentione indiget?'
      ],
      bodies: [
        'Mitte errorem, ramum, consilium aut ideam rudem. Repositorium inspiciam et in proximum gradum concretum vertam.',
        'Affer codicem, quaestionem aut partem haerentem. Priusquam mutem, contextum legam.',
        'Mitte munus, viam deficientem aut consilium imperfectum. Adiuvabo ut in actionem vertatur.',
        'Affer problema, scopum aut fasciculum. Prius inspiciam et proximum gradum concretum servabo.',
        'Mitte contextum quem habes. Adiuvabo ut in consilium aut emendationem digeratur.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} modus activus est. Quid operemur?',
        'Quid ${label} OpenAmer videre debet?',
        '${label} modus paratus est.',
        'Quid ${label} OpenAmer aggredi debet?',
        'Unde incipiamus?'
      ],
      bodies: [
        'Mitte munus, fasciculum, vel ideam rudem. Voce tua configurata utar et opus in hoc repositorio fundatum servabo.',
        'Affer contextum vel partem haerentem. Me ad personam tuam configuratam accommodabo.',
        'Mitte problema, fasciculum, vel ideam. Personam quam configuravisti sequar.',
        'Hic munus depone. Opus in repositorio fundatum servabo.',
        'Da mihi contextum et in ${label} modo respondebo.'
      ]
    }
  },
  menu: {
    file: 'Fasciculus',
    view: 'Aspectus',
    agent: 'Agens',
    help: 'Auxilium',
    newSession: 'Sessio nova',
    settings: 'Optiones',
    sidebar: 'Pars lateralis',
    fileBrowser: 'Explorator fasciculorum',
    layoutEditor: 'Editor dispositionis',
    skills: 'Artes',
    cron: 'Opera praestituta',
    profiles: 'Profila',
    agents: 'Agentes',
    artifacts: 'Artefacta',
    keybinds: 'Compendia claviaturae',
    about: 'De OpenAmer',
    search: 'Quaerere',
    language: 'Lingua',
    theme: 'Thema',
    themeLight: 'Lucidum',
    themeDark: 'Obscurum',
    themeSystem: 'Systema'
  }
})
