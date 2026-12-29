import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// wa — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const wa = defineLocale({
  common: {
    apply: 'Apliker',
    back: 'Erî',
    save: 'Såver',
    saving: 'Såvaedje…',
    cancel: 'Anuler',
    change: 'Candjî',
    choose: 'Tchoezi',
    clear: 'Netyî',
    close: 'Clôre',
    collapse: 'Raplatî',
    confirm: 'Confermer',
    connect: 'Conecter',
    connecting: 'Conectaedje',
    continue: 'Continouwer',
    copied: 'Copié',
    copy: 'Copyî',
    copyFailed: 'Copyaedje nén reyussi',
    delete: 'Disfacer',
    docs: 'Documints',
    done: 'Fwait',
    error: 'Aroke',
    expand: 'Disployî',
    failed: 'Nén reyussi',
    formatJson: "Formåter l' JSON",
    free: 'Gratis',
    loading: 'Tcherdjaedje…',
    notSet: 'Nén defini',
    refresh: 'Rafrahechi',
    remove: 'Rissaetchî',
    replace: 'Replaecyî',
    retry: 'Risayî',
    run: 'Enonder',
    send: 'Evoyî',
    set: 'Definir',
    skip: 'Passer houte',
    update: 'Mete a djoû',
    tryHint: term => `Sayîz « ${term} »`,
    on: 'Metou',
    off: 'Nén metou'
  },
  fileMenu: {
    revealFinder: "Mostrer dins l' Finder",
    revealExplorer: "Mostrer dins l' Explorrece di fitchîs",
    revealFileManager: "Drovi l' ridant ki l' conte",
    revealInSidebar: "Mostrer dins l' åbe des fitchîs",
    copyPath: "Copyî l' tchimin",
    copyRelativePath: "Copyî l' tchimin rlatif",
    rename: 'Rilomer…',
    delete: 'Disfacer',
    renameTitle: 'Rilomer',
    renameLabel: 'Noûve no',
    deleteTitle: name => `Disfacer ${name} ?`,
    deleteBody: "I serè metou dins l' poûssire — vos l' ploz rfé drola.",
    pathCopied: 'Tchimin copyî'
  },
  boot: {
    ready: 'OpenAmer Desktop est pres',
    desktopBootFailedWithMessage: message => `Li dispiertaedje do Desktop a fwait berwete : ${message}`,
    steps: {
      connectingGateway: 'Conectaedje å passerel do Desktop e direk',
      loadingSettings: "Tcherdjaedje des paramètres d' OpenAmer",
      loadingSessions: 'Tcherdjaedje des dierinnès sessions',
      startingDesktopConnection: "Atake do loyaedje avou l' Desktop",
      startingOpenAmerDesktop: "Atake d' OpenAmer Desktop…"
    },
    errors: {
      backgroundExited: "Li processus d' fond d' OpenAmer a cwité.",
      backgroundExitedDuringStartup: "Li processus d' fond d' OpenAmer a cwité tins do dispiertaedje.",
      backendStopped: 'Li cierva a stî aresté',
      desktopBootFailed: 'Li dispiertaedje do Desktop a fwait berwete',
      gatewayConnectionLost: "Djalaedje pierdou avou l' passerel",
      gatewaySignInRequired: "I faut s' elodjî å passerel",
      ipcBridgeUnavailable: "Li pont IPC do Desktop n' est nén disponibe."
    },
    failure: {
      title: "OpenAmer n' a nén polou s' dispiyî",
      description:
        "Li passerel d' fond n' a nén monté. Sayîz ene des rifwaites cial pa dzo. Rén cial ni disface vos camaerådes ni vos paramètres.",
      remoteTitle: "I faut s' elodjî å passerel do lon",
      remoteDescription:
        "Vosse session so l' passerel do lon a touwé. Relodjîz vos po rpoleter. Rén cial ni disface vos camaerådes ni vos paramètres.",
      retry: 'Risayî',
      repairInstall: "Rapåjhî l' astalaedje",
      useLocalGateway: "Eployî l' passerel do cial",
      gatewaySettings: 'Paramètres do passerel',
      back: 'Erî',
      openLogs: 'Drovi les djouwås',
      repairHint: "Li rapåjhaedje rimete l' astaleu et pout prinde sacwants munutes so ene novele machine.",
      remoteSignInHint: signInLabel =>
        `Vous disconectêye del session såvêye do naveu do lon, pu drovrè ${signInLabel}. Eployîz l' passerel do cial po passer å cierva aponde.`,
      signOutAndSignIn: 'Disconecter et relodjî',
      remoteFailureHint:
        "Verifyîz l' URL do passerel et l' elodjaedje dins les paramètres do passerel, ou passîz å passerel do cial.",
      hideRecentLogs: 'Caxhî les dierins djouwås',
      showRecentLogs: 'Mostrer les dierins djouwås',
      signedInTitle: 'Elodjî',
      signedInMessage: 'Rpolete å passerel do lon…',
      signInIncompleteTitle: 'Elodjaedje nén fwait',
      signInIncompleteMessage: "Li moye di dvize s' a clôs dvant k' l' otintifiaedje soeye fwait.",
      signInFailed: "L' elodjaedje a fwait berwete",
      signInToRemoteGateway: "S' elodjî å passerel do lon",
      signInWithProvider: provider => `S' elodjî avou ${provider}`,
      identityProvider: "vosse forneuse d' idintité"
    }
  },
  notifications: {
    region: 'Notifiaedjes',
    hide: 'Caxhî',
    show: 'Mostrer',
    more: count => `${count} di pus ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Netyî tot',
    dismiss: "Rissaetchî l' notifiaedje",
    details: 'Detays',
    copyDetail: "Copyî l' detay",
    copyDetailFailed: "Dji n' a nén polou copyî l' detay do notifiaedje",
    backendOutOfDateTitle: 'Li cierva est vî',
    backendOutOfDateMessage:
      'Vosse cierva OpenAmer est pus vî ki cisse modêye do Desktop et pout nén bén ovrer. Metoz a djoû po les aler.',
    installMethodUnsupportedTitle: "Manire d' astaler nén sopoirtêye",
    updateOpenAmer: 'Mete OpenAmer a djoû',
    updateReadyTitle: 'Mîse a djoû presse',
    updateReadyMessage: count => `${count} candjmint novea ${count === 1 ? '' : 's'} disponibe.`,
    seeWhatsNew: "Vey çou k' i gn a d' noû",
    errors: {
      elevenLabsNeedsKey: "ElevenLabs STT a dandjî d' ELEVENLABS_API_KEY.",
      elevenLabsRejectedKey: "ElevenLabs a rifuzé l' clé API (401).",
      gatewayAuthFailed: "L' otintifiaedje do passerel a fwait berwete — verifyîz vosse API_SERVER_KEY.",
      methodNotAllowed:
        'Li cierva do Desktop a rifuzé cisse dimande (405 Method Not Allowed). Sayîz di rdispiyî OpenAmer Desktop.',
      microphonePermission: 'Li permey do micro a stî rifuzé.',
      openaiRejectedApiKey: "OpenAI a rifuzé l' clé API.",
      openaiRejectedApiKeyWithStatus: status => `OpenAI a rifuzé l' clé API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: "OpenAI TTS a dandjî d' VOICE_TOOLS_OPENAI_KEY ou OPENAI_API_KEY."
    },
    voice: {
      configureSpeechToText: "Configurez l' rifjhaedje do cåzaedje a tecse po eployî l' môde vwès.",
      couldNotStartSession: "Dji n' a nén polou ataker l' session vwès",
      microphoneAccessDenied: 'Accès å micro rifuzé.',
      microphoneConstraintsUnsupported: 'Cisse machine ni sopoite nén les contrintes do micro.',
      microphoneFailed: 'Li micro a fwait berwete',
      microphoneInUse: 'Li micro est ddja eployî pa ene ôte aplicåcion.',
      microphonePermissionDenied: 'Li permey do micro a stî rifuzé.',
      microphoneStartFailed: "Dji n' a nén polou ataker l' eredjistrumint do micro.",
      microphoneUnsupported: "Cist environmint ni sopoite nén l' eredjistrumint do micro.",
      noMicrophone: "Nol micro n' a stî trové.",
      noSpeechDetected: "Nol cåzaedje n' a stî rdjeté",
      playbackFailed: 'Li rjowaedje del vwès a fwait berwete',
      recordingFailed: "L' eredjistrumint del vwès a fwait berwete",
      transcriptionFailed: 'Li transcrîjhaedje del vwès a fwait berwete',
      transcriptionUnavailable: "Li transcrîjhaedje del vwès n' est nén co disponibe.",
      tryRecordingAgain: "Sayîz d' eredjistrer co on côp.",
      unavailable: 'Vwès nén disponibe'
    },
    native: {
      approvalTitle: "I fwait k' on approve",
      approveAction: 'Approver',
      rejectAction: 'Rifuzer',
      inputTitle: 'I fwait ene response',
      inputBody: 'OpenAmer ratind vosse response.',
      turnDoneTitle: 'OpenAmer a fini',
      turnDoneBody: 'Li response est presse.',
      turnErrorTitle: 'Li toû a fwait berwete',
      backgroundDoneTitle: "Li bouye d' fond a fini",
      backgroundFailedTitle: "Li bouye d' fond a fwait berwete",
      creditsTitle: 'Crédits'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Rindeu pa programe — atôtchî èn affichaedje do lon (${reason}). L' acceleraedje GPU est dismetowe po n' nén fé des sclawtaedjes.`
  },
  billingBlock: {
    titleOpenamer: 'Pus no credits OpenAmer',
    titleProvider: provider => `Pus no credits — ${provider}`,
    fallbackMessage: "Vosse conte n' a pus no credits. Radjoutez è po pole continouwer.",
    openBilling: "Drovi l' facturaedje",
    addCredits: 'Radjouter des credits',
    dismiss: 'Rissaetchî'
  },
  titlebar: {
    hideSidebar: "Caxhî l' båre di costé",
    showSidebar: "Mostrer l' båre di costé",
    search: 'Cweri',
    searchTitle: 'Cweri dins les sessions, les vuwes et les accions',
    swapSidebarSides: 'Rissaetchî les costés del båre',
    swapSidebarSidesTitle: "Rissaetchî les costés des sessions et do naveu d' fitchîs",
    hideRightSidebar: "Caxhî l' båre di costé droete",
    showRightSidebar: "Mostrer l' båre di costé droete",
    muteHaptics: 'Côper les vibråcions',
    unmuteHaptics: 'Rimetre les vibråcions',
    openSettings: 'Drovi les paramètres',
    openStarmap: "Drovi l' grafe di memwere",
    openKeybinds: "Rascourcis d' clåvî",
    layoutEditor: "Erijheu d' adjinçmint",
    layoutEditorTitle: "Erijheu d' adjinçmint — ⌘-clitchî rimete l' adjinçmint",
    minimize: 'Rapetissî',
    maximize: 'Agrandi',
    closeWindow: 'Clôre'
  },
  keybinds: {
    title: "Rascourcis d' clåvî",
    subtitle: open => `Clitchîz so on rascourci po l' ricandjî · ${open} ridrovi cist panai.`,
    search: 'Cweri des rascourcis…',
    rebind: 'Ricandjî',
    reset: "Rimete a l' prumioûle",
    resetAll: 'Rimete tot',
    pressKey: 'Broyîz so ene clå…',
    set: 'metou',
    conflictWith: label => `Raloyî eto a « ${label} »`,
    categories: {
      composer: 'Compôzeu',
      profiles: 'Profils',
      session: 'Sesion',
      navigation: 'Naiviaedje',
      view: 'Vuwe'
    },
    actions: {
      'keybinds.openPanel': "Drovi les rascourcis d' clåvî",
      'nav.commandPalette': "Drovi l' palete di comandes",
      'nav.commandCenter': "Drovi l' cinte di comandes",
      'nav.settings': 'Drovi les paramètres',
      'nav.profiles': 'Drovi les profils',
      'nav.skills': 'Drovi les capåvtés',
      'nav.messaging': 'Drovi les messaedjes',
      'nav.artifacts': 'Drovi les årtifacts',
      'nav.cron': 'Drovi les bouyes programêyes',
      'nav.agents': 'Drovi les agents',
      'session.new': 'Novele session',
      'session.newTab': 'Novele linet di session',
      'session.newWindow': 'Noû purnea',
      'session.next': 'Session shuvante',
      'session.prev': 'Session di dvant',
      'session.slot.1': 'Passer al dierinne session 1',
      'session.slot.2': 'Passer al dierinne session 2',
      'session.slot.3': 'Passer al dierinne session 3',
      'session.slot.4': 'Passer al dierinne session 4',
      'session.slot.5': 'Passer al dierinne session 5',
      'session.slot.6': 'Passer al dierinne session 6',
      'session.slot.7': 'Passer al dierinne session 7',
      'session.slot.8': 'Passer al dierinne session 8',
      'session.slot.9': 'Passer al dierinne session 9',
      'session.focusSearch': 'Cweri dins les sessions',
      'session.togglePin': "Clåwer / disclåwer li session d' asteure",
      'workspace.newWorktree': 'Noû åbe di boutaedje',
      'composer.focus': "Mete li focus so l' compôzeu",
      'composer.modelPicker': "Drovi l' tchuze di modele",
      'composer.voice': 'Ataker / arester li dvize di vwès',
      'view.toggleSidebar': "Caxhî / mostrer l' båre des sessions",
      'view.toggleRightSidebar': "Caxhî / mostrer l' naveu d' fitchîs",
      'view.toggleReview': "Caxhî / mostrer l' panai d' verifyaedje",
      'view.showFiles': "Mostrer l' naveu d' fitchîs",
      'view.showTerminal': "Caxhî / mostrer l' terminå",
      'view.newTerminal': 'Noû terminå',
      'view.nextTerminal': 'Terminå shuvant',
      'view.prevTerminal': 'Terminå di dvant',
      'view.closeTerminal': 'Clôre li terminå',
      'view.terminalSelection': "Evoyî l' tchuze do terminå å compôzeu",
      'view.closeTab': "Clôre l' linet",
      'view.reopenTab': "Ridrovi l' linet clôs",
      'view.flipPanes': 'Rissaetchî les costés del båre',
      'appearance.toggleMode': 'Candjî clair / noer',
      'profile.default': 'Passer å profil prumioûle',
      'profile.switch.1': 'Passer å profil 1',
      'profile.switch.2': 'Passer å profil 2',
      'profile.switch.3': 'Passer å profil 3',
      'profile.switch.4': 'Passer å profil 4',
      'profile.switch.5': 'Passer å profil 5',
      'profile.switch.6': 'Passer å profil 6',
      'profile.switch.7': 'Passer å profil 7',
      'profile.switch.8': 'Passer å profil 8',
      'profile.switch.9': 'Passer å profil 9',
      'profile.switch.10': 'Passer å profil 10',
      'profile.switch.11': 'Passer å profil 11',
      'profile.switch.12': 'Passer å profil 12',
      'profile.switch.13': 'Passer å profil 13',
      'profile.switch.14': 'Passer å profil 14',
      'profile.switch.15': 'Passer å profil 15',
      'profile.switch.16': 'Passer å profil 16',
      'profile.switch.17': 'Passer å profil 17',
      'profile.switch.18': 'Passer å profil 18',
      'profile.next': 'Profil shuvant',
      'profile.prev': 'Profil di dvant',
      'profile.toggleAll': "Caxhî / mostrer l' vuwe di tos les profils",
      'profile.create': 'Ahiver on profil',
      'composer.send': "Evoyî l' messaedje",
      'composer.newline': 'Insérer ene roye di pus',
      'composer.steer': "Ristrinde li toû k' est e rote",
      'composer.queue': 'Mete li messaedje el cowe',
      'composer.sendQueued': "Evoyî l' toû shuvant del cowe",
      'composer.mention': 'Riferer des fitchîs, ridants, URL',
      'composer.slash': 'Palete di comandes avou /',
      'composer.help': 'Åjheye aidance',
      'composer.history': "Fé tourner l' popover / l' istwere",
      'composer.cancel': "Clôre l' popover · anuler l' rote"
    }
  },
  language: {
    label: 'Lingaedje',
    description: "Tchoezixhoz l' lingaedje di l' interface do Desktop.",
    saving: 'Såvaedje do lingaedje…',
    saveError: 'Li mîse a djoû do lingaedje a fwait berwete',
    switchTo: "Candjî d' lingaedje",
    searchPlaceholder: 'Cweri des lingaedjes…',
    noResults: 'Nol lingaedje trové'
  },
  settings: {
    closeSettings: 'Clôre les paramètres',
    exportConfig: "Sôrti l' config",
    importConfig: "Intrer l' config",
    resetToDefaults: "Rimete a l' prumioûle",
    resetConfirm: "Rimete tos les paramètres ås valixhes d' adroet d' OpenAmer ?",
    exportFailed: 'Li sôrteye a fwait berwete',
    resetFailed: 'Li rimetaedje a fwait berwete',
    nav: {
      providers: 'Forneuses',
      providerAccounts: 'Contes',
      providerApiKeys: 'Clés API',
      providerCustomEndpoints: 'Ponts persounîs',
      gateway: 'Passerel',
      apiKeys: 'Usteyes et clés',
      keybinds: "Rascourcis d' clåvî",
      keysTools: 'Usteyes',
      keysSettings: 'Paramètres',
      mcp: 'MCP',
      archivedChats: 'Camaerådes årtchivés',
      about: 'Ådrame',
      billing: 'Facturaedje',
      notifications: 'Notifiaedjes',
      plugins: 'Aplikaedjes',
      groups: {
        chat: 'Copene & responses',
        connect: 'Accès & clés',
        behavior: 'Comportmint',
        surface: 'Eterface',
        system: 'Sistinme'
      },
      appearanceViews: {
        display: 'Afixhaedje',
        language: 'Lingaedje',
        pet: 'Compagnon',
        theme: 'Tinme'
      },
      modelViews: {
        main: 'Modele principå',
        fallback: 'Modeles di replaçaedje',
        auxiliary: 'Modeles auxiliaires',
        subagents: 'Agints dizo',
        moa: "Maxhaedje d' agints"
      }
    },
    plugins: {
      title: 'Plugins do Desktop',
      blurb:
        "Ralongues d' interface tcherdjeyes dins cisse aplicåcion — apoirtêyes avou l' modêye, ou metowes dins l' ridant desktop-plugins (avou les cenes k' OpenAmer sicrît). Li dismète les distcherdje e direk et dmere après les rdispiertaedjes.",
      count: n => `${n} astalés`,
      openFolder: "Drovi l' ridant des plugins",
      rescan: 'Riscaner',
      reveal: "Mostrer dins l' geryî d' fitchîs",
      enable: 'Activer',
      disable: 'Disactiver',
      failed: 'berwete',
      empty: "Nol plugin do Desktop n' est co astalé.",
      kinds: {
        bundled: 'apoirté',
        disk: "so l' disc",
        runtime: 'e rote'
      },
      manage: "Djereye les plugins d'agent"
    },
    notifications: {
      title: 'Notifiaedjes',
      intro:
        "Notifiaedjes nativos do Desktop, diferins des toastes di l' aplicåcion. C' est do materiel — tchaeke ordinateur wåde ses prôpès paramètres.",
      enableAll: 'Activer les notifiaedjes',
      enableAllDesc: 'Comutoeu mwaisse. Distchårlou po fé taijhe tos les notifiaedjes pa dzo.',
      focusedHint: "Les alårmes d' fén ni s' enondèt k' cwand OpenAmer est e fond.",
      kinds: {
        approval: {
          label: "I fwait k' on approve",
          description: "Ene comande ratind k' vos l' approvexhe ou l' rifuzoxhe."
        },
        input: {
          label: 'I fwait ene response',
          description: "OpenAmer a dmindé ene kesse ou a dandjî d' on scret."
        },
        turnDone: {
          label: 'Response presse',
          description: "On toû a fini do tins k' OpenAmer esteut e fond."
        },
        turnError: {
          label: 'Li toû a fwait berwete',
          description: 'On toû a fini avou ene aroke.'
        },
        backgroundDone: {
          label: "Li bouye d' fond a fini",
          description: 'Ene comande di terminå e fond a fini.'
        },
        credits: {
          label: 'Alårmes di credits',
          description: "L' accès ås credits est aresté ou rmetou."
        }
      },
      test: 'Evoyî on notifiaedje di saye',
      testTitle: 'OpenAmer',
      testBody: 'Les notifiaedjes boutèt.',
      testSent:
        "Saye evoyî. Si rén n' aparexhe, verifyîz les permets d' notifiaedje di vosse sistinme et l' môde Focus / Nén distourber.",
      testUnsupported: 'Cist sistinme ni sopoite nén les notifiaedjes nativos.',
      completionSoundTitle: "Son d' fén",
      completionSoundDesc: "Djowe cwand on toû d' agent finixh. Tchoezixhoz ene presete et schoûtez l' vaici.",
      completionSoundPreview: 'Schoûter'
    },
    sections: {
      model: 'Modele',
      chat: 'Camaeråde',
      appearance: 'Môde di vey',
      workspace: 'Espåce di boutaedje',
      safety: 'Surte',
      memory: 'Memwere et context',
      voice: 'Vwès',
      advanced: 'Avancié'
    },
    searchPlaceholder: {
      about: "Ådrame d' OpenAmer Desktop",
      config: 'Cweri dins les paramètres...',
      gateway: 'Conectaedje å passerel...',
      keys: 'Cweri des clés API...',
      mcp: 'Cweri des ciervas MCP...',
      sessions: 'Cweri dins les sessions årtchivêyes...'
    },
    modeOptions: {
      light: {
        label: 'Clair',
        description: 'Eclairaedje clair do Desktop'
      },
      dark: {
        label: 'Noer',
        description: 'Espåce di boutaedje sins blamåjhe'
      },
      system: {
        label: 'Sistinme',
        description: 'Shure li môde do sistinme'
      }
    },
    appearance: {
      title: 'Môde di vey',
      intro:
        "Ce sont des preferinces d' afichaedje do Desktop seulmint. Li môde controle li clairté ; li theme controle li palete d' accint et l' stîle do camaeråde.",
      colorMode: 'Môde di coleur',
      colorModeDesc: 'Tchoezixhoz on môde fixhe ou leyîz OpenAmer shure vosse sistinme.',
      toolViewTitle: "Afichaedje des aclapaedjes d' usteyes",
      toolViewDesc: "Product caxhe les raw payloads; Technical mostere tot l' intrêye et l' sôrteye.",
      uiScaleTitle: "Schåle di l' interface",
      uiScaleDesc: (percent: number) =>
        `Risdimoye li tecse et les controles pattavå l' aplicåcion. Cmd/Ctrl avou +, - et 0 boute ossu. Asteure : ${percent}%.`,
      translucencyTitle: 'Transparexhance del purnea',
      translucencyDesc: 'Vey vosse bureau houte del purnea etire. macOS et Windows seulmint.',
      backdropTitle: 'Fond do camaeråde',
      backdropDesc: "Li fwebele imådje d' estatue padrî l' dvize.",
      embedsTitle: 'Intrigaedjes e direk',
      embedsDesc:
        "Des aperçus ritches si tcherdjèt des sites tiers (YouTube, X, …). Ask mostere on plaece-vude disca k' vos l' permetoxhe; Always les tchedje otomaticmint; Off wåde des loyéns simpes.",
      embedsAsk: 'Dimander',
      embedsAlways: 'Toddi',
      embedsOff: 'Nén metou',
      embedsReset: (count: number) => `Rimete ${count} ${count === 1 ? 'service' : 'services'} permetous`,
      product: 'Producte',
      productDesc: 'Activité des usteyes åjheye a lére avou des rascourcis.',
      technical: 'Tecnike',
      technicalDesc: "Mete les raw args/results des usteyes et les detays d' bas livea.",
      themeTitle: 'Tinme',
      themeDesc: "Paletes do Desktop seulmint. Li môde tchoezi s' aplike pa dzeu.",
      themeProfileNote: profile => `Såvé pol profil ${profile} — tchaeke profil wåde si prôpe theme.`,
      installTitle: 'Astaler foû di VS Code',
      installDesc:
        "Coloz ene id d' ralongue do Marketplace (metans dracula-theme.theme-dracula) po cvierser si theme di coleurs e palete do Desktop.",
      installPlaceholder: 'eplaidisseu.rawete',
      installButton: 'Astaler',
      installing: 'Astalaedje…',
      installError: "Dji n' a nén polou astaler ci theme la.",
      installed: name => `Astalé « ${name} ».`,
      removeTheme: "Rissaetchî l' theme",
      importedBadge: 'Intré',
      pet: {
        title: 'Mascote',
        intro:
          "Adoptez ene mascote animêye petdex ki flote so l' aplicåcion et respond a çou k' OpenAmer fwait — ele court cwand les usteyes boutèt, ele fiestixh cwand ça va bén, ele boute li muze cwand gn a des arokes.",
        restartHint:
          "Les mascotes ont dandjî d' on rdispiertaedje — l' aplicåcion k' est e rote a-st ataké dvant k' cisse fonccionålté soeye radjouteye. Cwitez et ridrovîz OpenAmer, pu rivnoz cial.",
        on: 'Metou',
        off: 'Nén metou',
        scaleTitle: 'Grandeu',
        scaleDesc: "Risdimoye li mascote ki flote. S' aplike tos costés e direk.",
        roamTitle: 'Rouler',
        roamDesc: "Leyîz l' mascote rouler tote seule dins l' purnea cwand ele ni fwait rén.",
        chooseTitle: 'Tchoezi ene mascote',
        chooseDesc: "Tchoezi ene l' astale (si mezåjhe) et l' mete en rote.",
        searchPlaceholder: 'Cweri des mascotes…',
        unreachable:
          "Dji n' a nén polou atôtchî l' galreye petdex. Verifyîz vosse conectaedje et ridrovîz cisse pådje.",
        noMatch: query => `Nole mascote ni va avou « ${query} ».`,
        installedTag: 'astalêye',
        generatedTag: 'Ahivêye',
        countCapped: (cap, total) => `Mostere ${cap} so ${total} — tapîz po rastrinde.`,
        count: n => `${n} mascote${n === 1 ? '' : 's'}.`,
        uninstall: name => `Disastaler ${name}`,
        delete: name => `Disfacer ${name}`,
        deleteTitle: name => `Disfacer ${name} ?`,
        deleteBody: "Ci disface li mascote pol todi — on n' el pout nén rastaler.",
        deleteConfirm: 'Disfacer',
        rename: name => `Rilomer ${name}`,
        renameTitle: "Rilomer l' mascote",
        renamePlaceholder: 'Lomez vosse mascote',
        renameSave: 'Såver',
        exportPet: name => `Sôrti ${name}`,
        adoptFailed: slug => `Dji n' a nén polou adopter ${slug}`,
        uninstallFailed: slug => `Dji n' a nén polou disastaler ${slug}`,
        renameFailed: slug => `Dji n' a nén polou rilomer ${slug}`,
        exportFailed: slug => `Dji n' a nén polou sôrti ${slug}`,
        noneAvailable: 'Nole mascote disponibe po mete asteure.',
        turnOnFailed: "Dji n' a nén polou mete li mascote.",
        turnOffFailed: "Dji n' a nén polou dismete li mascote."
      },
      themeDescriptions: {
        cyberpunk: 'Vert neon su nèir — terminal matrix',
        ember: 'Rouge cramoisi et bronze — ambiance forge',
        midnight: 'Bleu-violet profond avec des accents frais',
        mono: 'Gris pur — minimal et concentré',
        openamer: 'Neutres en verre avec accents bleus OpenAmer',
        'openamer-2026': 'Grises neutres, accions cazi noires, compôzeu e pîle — li standård 2026',
        slate: 'Bleu ardwèze froed — tinme di disvelopeu cintré',
        'openamer-2027': "Caneve de papier en couche, obsidyen foncé, un signal bleu — l'standard 2027"
      },
      themeSearchPlaceholder: "Cweri dins vos tinmes ou so l' VS Code Marketplace…",
      themeMarketplaceTag: "Di l' VS Code Marketplace"
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Bureau',
      version: value => `Modêye ${value}`,
      versionUnavailable: 'Modêye nén disponibe',
      updates: 'Mîses a djoû',
      checkNow: 'Verifyî asteure',
      checking: 'Verifyaedje…',
      seeWhatsNew: "Vey çou k' i gn a d' noû",
      updateNow: 'Mete a djoû asteure',
      releaseNotes: 'Notes di modêye',
      onLatest: "Vos estoz so l' dierinne modêye.",
      installing: "Ene mîse a djoû s' astale asteure.",
      cantUpdate: "Cisse modêye ni s' pout nén mete a djoû d' å dvins d' l' aplicåcion.",
      cantReach: "Dji n' a nén polou atôtchî l' cierva di mîse a djoû.",
      tapCheck: 'Clitchîz so « Verifyî asteure » po cweri des mîses a djoû.',
      updateReady: count =>
        `Ene novele mîse a djoû est presse (${count} candjmint ${count === 1 ? '' : 's'} ratroplés).`,
      lastChecked: age => `Dierin verifyaedje ${age}`,
      justNowSuffix: ' · asteure minme',
      automaticUpdates: 'Mîses a djoû otomatikes',
      automaticUpdatesDesc: 'OpenAmer cwire les mîses a djoû otomaticmint e fond et vs prevént cwand ene est presse.',
      branchCommit: (branch, commit) => `Brantche ${branch} · Commit ${commit}`,
      never: 'måy',
      justNow: 'asteure minme',
      minAgo: count => `i gn a ${count} munutes`,
      hoursAgo: count => `i gn a ${count} eures`,
      daysAgo: count => `i gn a ${count} djoûs`
    },
    config: {
      none: 'Nén',
      noneParen: '(nén)',
      builtinOnly: 'Ådvins seulmint',
      notSet: 'Nén defini',
      commaSeparated: 'valixhes sipårmêyes pa comas',
      loading: 'Tcherdjaedje do config OpenAmer...',
      emptyTitle: 'Rén a configurer',
      emptyDesc: "Cisse seccion n' a no paramètre a candjî.",
      failedLoad: "Les paramètres n' ont nén polou s' tcherdjî",
      autosaveFailed: 'Li såvaedje otomatike a fwait berwete',
      imported: 'Config intré',
      invalidJson: 'JSON di config nén valåve',
      keepAwakeTitle: "Wåde l' ordinateur dispierté",
      keepAwakeDesc:
        "Espaitchîz cisse machine di s' edoirmi po k' les rotoes d' eure u d' nute continuwexhe. L' waitroûle pout todi s' rapinçî."
    },
    credentials: {
      pasteKey: "Coler l' clé",
      pasteLabelKey: label => `Coler l' clé ${label}`,
      optional: 'Facultatif',
      enterValueFirst: "Intrez ene valixhe d' ene prumî.",
      couldNotSave: "Dji n' a nén polou såver l' scret.",
      remove: 'Rissaetchî',
      getKey: 'Atraper ene clé',
      saving: 'Såvaedje'
    },
    envActions: {
      actionsFor: label => `Accions po ${label}`,
      credentialActions: 'Accions so les screts',
      manageInKeys: 'Manedjî dins Clés API',
      docs: 'Documints',
      hideValue: "Caxhî l' valixhe",
      revealValue: "Mostrer l' valixhe",
      replace: 'Replaecyî',
      set: 'Definir',
      clear: 'Netyî'
    },
    gateway: {
      loading: 'Tcherdjaedje des paramètres do passerel...',
      unavailableTitle: 'Paramètres do passerel nén disponibles',
      unavailableDesc: 'Li pont IPC do Desktop ni mostere nén les paramètres do passerel.',
      title: 'Conectaedje å passerel',
      envOverride: 'passaedje pa env',
      intro:
        "OpenAmer Desktop atake si prôpe passerel do cial pa l' adroet. Eployîz on passerel do lon cwand vos vloz k' ciste aplicåcion controle on cierva OpenAmer k' est ddja e rote so ene ôte machine ou padrî on proxi d' fiyåve. Tchoezixhoz on profil pa dzo po l' diner si prôpe passe-l'-lon.",
      appliesTo: "S' aplike a",
      allProfiles: 'Tos les profils',
      defaultConnection: "Conectaedje d' adroet po tchaeke profil ki n' a nén si prôpe passaedje.",
      profileConnection: profile =>
        `Conectaedje eployî seulmint cwand « ${profile} » est l' profil actif. Tchoezixhoz « Eployî l' passerel d' adroet » po rissaetchî s' passaedje.`,
      envOverrideTitle: "Les variåves d' environmint controlèt cisse session do Desktop.",
      envOverrideDesc:
        "Rissaetchîz OPENAMER_DESKTOP_REMOTE_URL et OPENAMER_DESKTOP_REMOTE_TOKEN po-z eployî l' paramètre såvé pa dzo.",
      modeTitle: 'Môde di conectaedje',
      localTitle: 'Passerel do cial',
      localDesc: "Atake on cierva OpenAmer privé so localhost. C' est l' adroet et ça boute sins rantche.",
      inheritTitle: "Eployî l' passerel d' adroet",
      inheritDesc: "Rissaetchî l' passaedje di ci profil et eployî l' conectaedje d' adroet.",
      remoteTitle: 'Passerel do lon',
      remoteDesc: 'Conecter cisse schågne do Desktop a on cierva OpenAmer do lon.',
      remoteAuthHint:
        "Les passerels ostés eployèt OAuth ou on no d' uzeu et on scret; les cis k' on-z acoye lu-minme polèt eployî on token di session.",
      cloudTitle: 'Nûlêye OpenAmer',
      cloudDesc: 'Elodjîz vos on côp a OpenAmer Cloud et tchoezixhoz ås agents di vosse conte — nol URL a coler.',
      cloudSignInTitle: 'Nûlêye OpenAmer',
      cloudSignIn: "S' elodjî a OpenAmer Cloud",
      cloudSignedIn: 'Elodjî a OpenAmer Cloud',
      cloudNeedsSignIn: 'Elodjîz vos a OpenAmer Cloud po discwevi les agents di vosse conte.',
      cloudSignedInDesc: 'Vos estoz elodjî. Tchoezixhoz on agent pa dzo; li session si rafrahixh tote seule.',
      cloudAgentsTitle: 'Vos agents',
      cloudOrgPickerTitle: 'Tchoezi ene organizåcion',
      cloudOrgSelect: 'Tchoezi',
      cloudOrgChange: "Candjî d' organizåcion",
      cloudOrgRole: role => `Rôle : ${role}`,
      cloudLoadingAgents: 'Tcherdjaedje di vos agents…',
      cloudNoAgents: {
        before: "Nol agent trové so cisse conte. Ahivez è onk dins l' ",
        linkText: 'portå OpenAmer',
        after: ', pu rafrahixhoz.'
      },
      cloudRefresh: 'Rafrahechi',
      cloudConnect: 'Conecter',
      cloudConnecting: 'Conectaedje…',
      cloudDiscoverFailed: "Dji n' a nén polou tcherdjî vos agents OpenAmer Cloud",
      cloudConnectFailed: "Dji n' a nén polou s' conecter a ci agent la",
      cloudSignInFailed: "L' elodjaedje a OpenAmer Cloud a fwait berwete",
      cloudSignedOutTitle: "Disconecté d' OpenAmer Cloud",
      cloudSignedOutMessage: 'Li session OpenAmer Cloud a stî netyeye.',
      cloudConnectedTitle: 'Conecté',
      cloudConnectedPill: 'Conecté',
      cloudConnectedTo: name => `Conecté a ${name}.`,
      cloudAgentProvisioning: 'Preparaedje…',
      cloudStatusLabel: status => `Eståt : ${status}`,
      remoteUrlTitle: 'URL do lon',
      remoteUrlDesc:
        "URL di båze do cierva do tåvlea d' abitacse do lon. Les betchêyes di tchimin sont sopoirtêyes, metans /openamer.",
      probing: "Verifyaedje di manire k' ci passerel s' otintifeye…",
      probeError:
        "Dji n' a nén co polou atôtchî ci passerel la. Verifyîz l' URL — li manire d' otintifiaedje aparexh'rè cwand i respondrè.",
      signedIn: 'Elodjî',
      signIn: "S' elodjî",
      signOut: 'Si disconecter',
      signInWith: provider => `S' elodjî avou ${provider}`,
      authTitle: 'Otintifiaedje',
      authSignedInPassword:
        "Ci passerel la eploye on no d' uzeu et on scret. Vos estoz elodjî; li session si rafrahixh tote seule.",
      authSignedInOauth: 'Ci passerel la eploye OAuth. Vos estoz elodjî; li session si rafrahixh tote seule.',
      authNeedsPassword:
        "Ci passerel la eploye on no d' uzeu et on scret. Elodjîz vos po-z otorijhî ciste aplicåcion do Desktop.",
      authNeedsOauth: provider =>
        `Ci passerel la eploye OAuth. Elodjîz vos avou ${provider} po-z otorijhî ciste aplicåcion do Desktop.`,
      tokenTitle: 'Token di session',
      tokenDesc:
        "Li token di session do tåvlea d' abitacse eployî po REST et WebSocket. Leyîz vude po wåde li token såvé.",
      existingToken: value => `Token k' egzistêye ddja ${value}`,
      savedToken: 'såvé',
      pasteSessionToken: "Coler l' token di session",
      testRemote: "Sayî l' cierva do lon",
      saveForRestart: 'Såver pol rdispiertaedje shuvant',
      saveAndReconnect: 'Såver et rconecter',
      diagnostics: 'Diyagnostik',
      diagnosticsDesc: "Mostrer desktop.log dins vosse geryî d' fitchîs — ahessåve cwand l' passerel ni monte nén.",
      openLogs: 'Drovi les djouwås',
      incompleteTitle: 'Passerel do lon nén comlet',
      incompleteSignIn: "Intrez ene URL do lon et elodjîz vos dvant d' passer å cierva do lon.",
      incompleteToken: "Intrez ene URL do lon et on token di session dvant d' passer å cierva do lon.",
      incompleteSignInTest: "Intrez ene URL do lon et elodjîz vos dvant d' sayî.",
      incompleteTokenTest: "Intrez ene URL do lon et on token di session dvant d' sayî.",
      enterUrlFirst: "Intrez d' ene prumî ene URL do lon.",
      restartingTitle: 'Li conectaedje å passerel ratake',
      savedTitle: 'Paramètres do passerel såvés',
      restartingMessage: 'OpenAmer Desktop si rconectrè avou les paramètres såvés — li schågne dimeure drovowe.',
      savedMessage: 'Såvé pol rdispiertaedje shuvant.',
      connectedTo: (baseUrl, version) => `Conecté a ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Passerel do lon atôtchåve',
      signedOutTitle: 'Disconecté',
      signedOutMessage: 'Li session do passerel do lon a stî netyeye.',
      failedLoad: "Les paramètres do passerel n' ont nén polou s' tcherdjî",
      signInFailed: "L' elodjaedje a fwait berwete",
      signOutFailed: 'Li disconectaedje a fwait berwete',
      testFailed: 'Li saye do passerel do lon a fwait berwete',
      applyFailed: "Dji n' a nén polou apliker les paramètres do passerel",
      saveFailed: "Dji n' a nén polou såver les paramètres do passerel",
      sshTitle: 'Conecter pa SSH',
      sshDesc:
        "OpenAmer est enondé sol machine do lon pa SSH et rmetou a ciste aplicåcion cial — rén a enonder ni a mostrer vos-minme. I fåt on accès SSH pa clé ki boute viè l' ost.",
      sshTrustHint:
        "Li prumire clé d' ost prezintêye est fiyåve ey est clåwêye; les candjmints d' après fayixhèt clôs.",
      sshHostTitle: 'Ost',
      sshHostDesc: 'uzeu@ost, ou on såvron Host di ~/.ssh/config.',
      sshHostPick: 'Tchoezi on ost…',
      sshHostPickTitle: 'Ost',
      sshHostPickDesc: "On såvron Host di ~/.ssh/config, ou Custom po l' taper vos-minme.",
      sshHostCustom: 'Custom (intrer a mwin)…',
      sshUserTitle: 'Uzeu',
      sshUserDesc: "Vude = ~/.ssh/config ou vosse uzeu d' asteure.",
      sshUserPlaceholder: 'di ~/.ssh/config',
      sshPortTitle: 'Pôrt',
      sshPortDesc: "Vude = 22 ou l' pôrt di ~/.ssh/config.",
      sshKeyTitle: "Fitchî d' idintité",
      sshKeyDesc: 'Tchimin del clé privêye. Vude = ssh-agent ou ~/.ssh/config.',
      sshOpenAmerPathTitle: "Tchimin d' OpenAmer (facultatif)",
      sshOpenAmerPathDesc: 'Tchimin etir pol binåre openamer do lon. Vude = discwevi otomaticmint.',
      sshOpenAmerPathPlaceholder: 'discwevi otomaticmint',
      sshTestConnection: 'Sayî SSH',
      sshConnect: 'Conecter',
      sshButtonsHint: "Såver s' aplike å rdispiertaedje shuvant. Conecter rconecte asteure.",
      sshReachable: (host, platform) => `Atôtchåve : ${host} (${platform}) — OpenAmer trové`,
      sshIncompleteHost: "Intrez on ost SSH dvant d' conecter.",
      sshErrUnreachable: "Dji n' a nén polou atôtchî ci ost la pa SSH. Verifyîz l' ost, l' pôrt et vosse rantche.",
      sshErrAuth:
        "L' otintifiaedje SSH a fwait berwete. Tcherdjîz vosse clé dins l' ssh-agent (ssh-add) ou metoz èn IdentityFile dins ~/.ssh/config — OpenAmer enonde ssh sins dmande.",
      sshErrHostKey:
        "Li clé d' ost A CANDJÎ dispoy vosse dierin conectaedje. Verifyîz k' c' est normå, pu enondîz ssh-keygen -R <host> et rconecter.",
      sshErrNotInstalled:
        "OpenAmer n' est nén astalé sol machine do lon. Astalez l' drola (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ou metoz l' tchimin d' OpenAmer.",
      sshErrPlatform:
        'Platafôme do lon nén sopoirtêye. Li môde SSH do Desktop sopoite les machines do lon Linux, macOS et Windows.',
      sshErrTimeout: "Li conectaedje SSH a passê l' tins. Li machine pout esse nén atôtchåve ou edoirmowe.",
      sshErrUpdateRequired: "Metoz OpenAmer a djoû sol machine do lon dvant d' conecter avou l' SSH do Desktop.",
      sshErrUnknown: 'Li conectaedje SSH a fwait berwete.'
    },
    keys: {
      loading: 'Tcherdjaedje des clés API et des screts...',
      failedLoad: "Les clés API n' ont nén polou s' tcherdjî",
      empty: 'Rén co configuré dins cisse categoreye.'
    },
    mcp: {
      loading: 'Tcherdjaedje des ciervas MCP...',
      failedLoad: "Li config MCP n' a nén polou s' tcherdjî",
      nameRequiredTitle: 'No dmandé',
      nameRequiredMessage: 'Dinez a ci cierva MCP la ene clé di config.',
      objectRequired: 'Li config do cierva dol esse on obdjet JSON',
      invalidJson: 'JSON MCP nén valåve',
      saveFailed: 'Li såvaedje a fwait berwete',
      removeFailed: 'Li rissaetchaedje a fwait berwete',
      gatewayUnavailableTitle: 'Passerel nén disponibe',
      gatewayUnavailableMessage: "Rconectez l' passerel dvant d' ritchdjî MCP.",
      reloadedTitle: 'Usteyes MCP ritchdjîs',
      reloadedMessage: "Les noveas schemas d' usteyes s' aplike ås toûs noveas.",
      reloadFailed: 'Li ritchdjaedje MCP a fwait berwete',
      savedTitle: 'Cierva MCP såvé',
      savedMessage: name => `${name} s' aplike après l' ritchdjaedje MCP.`,
      newServer: 'Noû cierva',
      reload: 'Ritchdjî MCP',
      reloading: 'Ritchdjaedje...',
      emptyTitle: 'Nol cierva MCP',
      emptyDesc: 'Radjoutez on cierva stdio ou HTTP po mostrer des usteyes MCP.',
      disabled: 'disactivé',
      editServer: "Candjî l' cierva",
      name: 'No',
      serverJson: 'JSON do cierva',
      remove: 'Rissaetchî',
      saveServer: "Såver l' cierva",
      test: "Sayî l' conectaedje",
      testing: 'Saye...',
      testOk: count => `Conecté — ${count} usteye${count === 1 ? '' : 's'} disponibe`,
      testFailed: 'Li conectaedje a fwait berwete',
      enableServer: name => `Activer ${name}`,
      disableServer: name => `Disactiver ${name}`,
      serverEnabled: name => `${name} activé — s' aplike ås novelès sessions.`,
      serverDisabled: name => `${name} disactivé — s' aplike ås novelès sessions.`,
      toggleFailed: name => `Dji n' a nén polou candjî ${name}`,
      tabServers: 'Ciervas',
      tabCatalog: 'Catalogve',
      catalogLoading: 'Tcherdjaedje do catalogve MCP...',
      catalogLoadFailed: "Li catalogve MCP n' a nén polou s' tcherdjî",
      catalogEmpty: 'Nole intrêye di catalogve disponibe.',
      catalogInstalled: 'Astalé',
      catalogEnabled: 'Activé',
      catalogNeedsInstall: "I fåt l' basti",
      catalogInstall: 'Astaler',
      catalogInstalling: 'Astalaedje...',
      catalogInstallStarted: name => `Astalaedje di ${name}... s' aplike ås novelès sessions cwand c' est fwait.`,
      catalogInstallFailed: name => `Dji n' a nén polou astaler ${name}`,
      catalogEnvPrompt: name => `${name} a dandjî d' screts`,
      catalogEnvRequired: "Rimplixhoz les valixhes k' i fåt dvant d' astaler.",
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} activés`,
      statusConnecting: 'Conectaedje…',
      statusNeedsAuth: "I fåt s' otintifyî",
      statusError: 'Aroke',
      statusOff: 'Nén metou',
      allServers: 'Tos les ciervas',
      authenticatedTitle: 'Otintifyî',
      authenticatedMessage: (server, count) => `${server} : ${count} usteyes`,
      waitingForBrowser: "Ratind l' naveu…",
      authenticate: "S' otintifyî",
      unsavedConnect: "Nén såvé — såvez mcp.json po s' conecter.",
      enableTool: tool => `Activer ${tool}`,
      disableTool: tool => `Disactiver ${tool}`,
      noOutput: 'Nol sôrteye co.'
    },
    model: {
      loading: 'Tcherdjaedje do config do modele...',
      appliesDesc:
        "S' aplike ås novelès sessions. Eployîz l' tchuze di modele dins l' compôzeu po candjî l' camaeråde actif e direk.",
      provider: 'Forneuse',
      model: 'Modele',
      applying: 'Aplikaedje...',
      defaultsLabel: "Valixhes d' adroet",
      reasoning: 'Råjhonmint',
      reasoningOff: 'Nén metou',
      defaultsFailed: "Dji n' a nén polou såver les valixhes d' adroet do modele",
      auxiliaryTitle: 'Modeles di scole',
      resetAllToMain: "Rimete tot so l' mwaisse",
      auxiliaryDesc:
        "Les bouyes di scole tournèt so l' modele mwaisse pa l' adroet. Dinez on modele a pårt a ene bouye po l' replaecî.",
      setToMain: "Mete so l' mwaisse",
      change: 'Candjî',
      autoUseMain: "oto · eployî l' modele mwaisse",
      providerDefault: '(adroet del forneuse)',
      fallbackAdd: 'Radjouter on modele di rescours',
      fallbackEmpty: "Nol modele di rescours — li modele d' adroet est eployî disk' a çk' i faye.",
      notInCatalog:
        "n' est nén dins l' djivêye di modele di cisse forneuse la — les aclapaedjes polèt passer a on modele di rescours.",
      tasks: {
        vision: {
          label: 'Vuwe',
          hint: "Analize d' imådje"
        },
        web_extract: {
          label: 'Sôrteye do web',
          hint: "Rascourci d' pådje"
        },
        compression: {
          label: 'Rastrindaedje',
          hint: 'Rastaeyaedje do context'
        },
        skills_hub: {
          label: 'Cinte des capåvtés',
          hint: 'Cwereye di capåvtés'
        },
        approval: {
          label: 'Approbåcion',
          hint: 'Approbåcion otomatike sûteye'
        },
        mcp: {
          label: 'MCP',
          hint: 'Rotaedje des usteyes MCP'
        },
        title_generation: {
          label: "Fijhaedje d' tite",
          hint: 'Tites des sessions'
        },
        curator: {
          label: 'Curateur',
          hint: "Verifyaedje di l' eployaedje des capåvtés"
        }
      },
      moaDesc:
        "Configurez des presets lomés ki aparexhe come modeles dzo l' furnixheu Mixture of Agents. L' agregator est l' modele ki adjixhe — i fwait tchaeke pas del bouke des usteyes et l' pus grande pårt do cost di l' exécution est facturêye a s' furnixheu.",
      staleAux: (count, names, provider) =>
        `${count} tâche auxiliere${count === 1 ? '' : 's'} (${names}) tourne co so ${provider}, nén vosse modele principå.`,
      otherProviders: 'Ôtes furnixheus',
      setDefault: 'Mete pa défåt',
      addPreset: 'Radjouter on preset',
      addReference: 'Radjouter on modele di referince',
      aggregator: 'Agregator'
    },
    providers: {
      connectAccount: 'Conecter on conte',
      haveApiKey: 'Vos avoz ddja ene clé API ?',
      intro:
        "Elodjîz vos avou on abounmint — nol clé API a copyî. OpenAmer fwait l' elodjaedje å naveu po vos, cial minme dins l' aplicåcion.",
      connected: 'Conecté',
      collapse: 'Raplatî',
      connectAnother: 'Conecter ene ôte forneuse',
      otherProviders: 'Ôtès forneuses',
      disconnect: 'Disconecter',
      disconnectInTerminal: "Disconecter (enonde li comande di rissaetchaedje dins l' terminå)",
      removeConfirm: provider => `Rissaetchî ${provider} ?`,
      removeExternalGeneric: provider => `${provider} est manedjî pa si prôpe CLI — rissaetchîz l' drola.`,
      removeKeyManaged: provider => `${provider} est configuré avou ene clé API. Rissaetchîz l' dins Clés API.`,
      removeTerminalConfirm: (provider, command) =>
        `Disconecter ${provider} ? Ci enonde « ${command} » dins l' terminå po netyî l' scret.`,
      removeTerminalRunning: provider => `Disconectaedje di ${provider} dins l' terminå…`,
      removedTitle: 'Conte rissaetchî',
      removedMessage: provider => `${provider} a stî rissaetchî.`,
      failedRemove: provider => `Dji n' a nén polou rissaetchî ${provider}`,
      noProviderKeys: 'Nole clé API di forneuse disponibe.',
      searchKeys: 'Cweri des forneuses…',
      noKeysMatch: 'Nole forneuse ni va avou vosse cwereye.',
      localEndpoint: {
        title: 'Pont do cial / persounî',
        description: 'Abrokîz OpenAmer a tol pont compatibe OpenAI (Zyphra, vLLM, llama.cpp, Ollama, evd.).'
      },
      loading: 'Tcherdjaedje des forneuses...'
    },
    sessions: {
      loading: 'Tcherdjaedje des sessions årtchivêyes…',
      archivedTitle: 'Sessions årtchivêyes',
      archivedIntro:
        "Les camaerådes årtchivés ni s' veyèt nén dins l' båre di costé mins wådèt tos leus messaedjes. Ctrl/⌘-clitchî so on camaeråde dins l' båre di costé po l' årtchiver.",
      emptyArchivedTitle: "Rén d' årtchivé",
      emptyArchivedDesc: "Årtchivez on camaeråde po l' caxhî cial.",
      unarchive: "Disfé l' årtchivaedje",
      deletePermanently: 'Disfacer po todi',
      messages: count => `${count} messaedje${count === 1 ? 'message' : 'messages'}`,
      restored: 'Rimetou',
      deleteConfirm: title => `Disfacer « ${title} » po todi ? On n' el pout nén rfé.`,
      autoArchiveTitle: 'Årtchiver otomaticmint les vîs camaerådes',
      autoArchiveDesc:
        "Årtchiver otomaticmint les camaerådes ki vos n' avoz nén atôtchî dispoy lontins. Les camaerådes clåwés n' sont måy årtchivés, et rén n' est disfacé — les camaerådes årtchivés vegnèt cial.",
      autoArchiveDaysLabel: 'Årtchiver après',
      autoArchiveDaysUnit: 'djoûs sins activité',
      autoArchiveFailed: "Dji n' a nén polou candjî l' årtchivaedje otomatike",
      defaultDirTitle: "Ridant d' ovraedje d' adroet",
      defaultDirDesc:
        "Les novelès sessions atakèt dins ci ridant la si vos n' endè tchoezixhoz nén on ôte. Leyîz l' vude po-z eployî vosse ridant d' måjhon.",
      defaultDirUpdated:
        "Li ridant d' ovraedje d' adroet a stî candjî — atakez on noû camaeråde (Ctrl/⌘+N) po k' ça prinde effet",
      defaultsTo: label => `Adroet : ${label}.`,
      change: 'Candjî',
      choose: 'Tchoezi',
      clear: 'Netyî',
      notSet: 'Nén defini',
      failedLoad: "Dji n' a nén polou tcherdjî les sessions årtchivêyes",
      unarchiveFailed: "Li disfaidaedje di l' årtchivaedje a fwait berwete",
      deleteFailed: 'Li disfaçaedje a fwait berwete',
      updateDirFailed: "Dji n' a nén polou candjî l' ridant d' adroet",
      clearDirFailed: "Dji n' a nén polou netyî l' ridant d' adroet"
    },
    toolsets: {
      loadingConfig: 'Tcherdjaedje do config',
      savedTitle: 'Scret såvé',
      savedMessage: key => `${key} a stî metou a djoû.`,
      removedTitle: 'Scret rissaetchî',
      removedMessage: key => `${key} a stî rissaetchî.`,
      failedSave: key => `Dji n' a nén polou såver ${key}`,
      failedRemove: key => `Dji n' a nén polou rissaetchî ${key}`,
      failedReveal: key => `Dji n' a nén polou mostrer ${key}`,
      removeConfirm: key => `Rissaetchî ${key} di .env ?`,
      set: 'Definir',
      notSet: 'Nén defini',
      selectedTitle: 'Forneuse tchoezeye',
      selectedMessage: provider => `${provider} est asteure actif.`,
      failedSelect: provider => `Dji n' a nén polou tchoezi ${provider}`,
      failedLoad: "Li config des usteyes n' a nén polou s' tcherdjî",
      noProviderOptions:
        "Ci batch d' usteyes la n' a no tchuze di forneuse — activez l' et ça boute avou vosse config d' asteure.",
      noProviders: "Nole forneuse n' est disponibe po ci batch d' usteyes la asteure.",
      ready: 'Pres',
      needsSignIn: "I fåt s' elodjî",
      needsSetup: 'I fåt configurer',
      openamerIncluded: "Ratroplé avou on abounmint OpenAmer — elodjîz vos å Portå OpenAmer po l' activer.",
      openamerAuthNeededTitle: 'Elodjîz vos å Portå OpenAmer',
      openamerAuthNeededMessage: provider =>
        `${provider} est såvé mins ni s' activrè nén disk' a çk' vos vos elodjîxhe å Portå OpenAmer.`,
      openamerAuthSignIn: "S' elodjî",
      openamerAuthDoneTitle: 'Portå OpenAmer conecté',
      openamerAuthDoneMessage: "Vos ciervas d' abounmint sont asteure actifs.",
      openamerAuthFailed: "L' elodjaedje å Portå OpenAmer n' a nén stî fwait",
      noApiKeyRequired: 'Nole clé API ni fåt.',
      postSetupHint: step =>
        `Ci cierva la a dandjî d' ene astalaedje on côp (${step}). I boute so cisse machine la — ça pout prinde sacwants munutes.`,
      postSetupInstalledHint: "Astalé. Erî-enondîz l' config seulmint si ene sacwè est cwåsse.",
      postSetupRun: "Enonder l' config",
      postSetupRerun: "Erî-enonder l' config",
      postSetupInstalled: 'Astalé',
      postSetupRunning: 'Astalaedje…',
      postSetupStarting: 'Atake…',
      postSetupCompleteTitle: 'Config fwaite',
      postSetupCompleteMessage: step => `${step} astalé.`,
      postSetupErrorTitle: 'Li config a fini avou des arokes',
      postSetupErrorMessage: step => `Verifyîz l' djouwå di ${step}.`,
      postSetupFailed: step => `Dji n' a nén polou enonder l' config di ${step}`,
      webSearchActive: backend => `Cwereye : ${backend}`,
      webExtractActive: backend => `Sôrteye : ${backend}`,
      webCapabilityUnset: 'nén defini',
      webUseForSearch: 'Eployî pol cwereye',
      webUseForExtract: 'Eployî pol sôrteye',
      webUsedForSearch: 'Cierva di cwereye',
      webUsedForExtract: 'Cierva di sôrteye',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} manedje asteure l' ${capability} do web.`,
      failedSelectCapability: provider => `Dji n' a nén polou definir ${provider}`,
      loadingModels: 'Tcherdjaedje do catalogve des modeles...',
      modelSectionTitle: 'Modele',
      modelCount: count => `${count} modele${count === 1 ? '' : 's'}`,
      modelInUse: 'Eployî',
      modelDefault: 'adroet',
      modelInactiveHint: "Tchoezixhoz d' ene prumî ci cierva la po candjî si modele.",
      modelSelectedTitle: 'Modele tchoezi',
      modelSelectedMessage: model => `${model} s' aplike ås novelès sessions.`,
      failedSelectModel: model => `Dji n' a nén polou tchoezi ${model}`,
      terminalBackend: {
        sectionTitle: "Cierva d' exécucion",
        loading: "Verifyaedje des ciervas d' exécucion…",
        failedLoad: "Dji n' a nén polou tcherdjî les ciervas d' terminå",
        ready: 'Pres',
        needsSetup: 'I fåt configurer',
        unavailable: 'Nén disponibe',
        inUse: 'Eployî',
        selectedTitle: 'Cierva tchoezi',
        selectedMessage: backend =>
          `Les comandes do terminå passèt asteure pa ${backend}. S' aplike ås novelès sessions.`,
        failedSelect: backend => `Dji n' a nén polou tchoezi ${backend}`,
        needsSetupHint: "Vos ploz ddja tchoezi ci cierva la — les comandes fayixhèt disca çk' li config soeye fwaite."
      }
    },
    customEndpoints: {
      title: "Ponts d' accès prôpes",
      delete: "Dischåfer l' pont d' accès",
      emptyTitle: "Nou pont d' accès prôpe",
      emptyDesc: "Radjoutez dizo on pont d' accès ki va avou OpenAI.",
      providerId: 'ID do fornixheu',
      endpointUrl: "URL do pont d' accès",
      defaultModel: 'Modele pa défåt',
      apiKey: 'Clé API',
      useForNewChats: 'Eployî po les novelès copenes',
      discover: 'Dzeuvrer les modeles',
      newEndpoint: 'Novel endpoint'
    },
    computerUse: {
      checking: "On verifie l'etat de Computer Use…",
      installHint: 'Instalez le backend cua-driver ci-dessous por pilouter cette machine.',
      screenRecording: "Enregistraton d'ecran",
      driverHealth: 'Sante do driver',
      ready: "Computer Use est pret. Demandez a l'agent di capturer une app et di cliker partout."
    },
    uninstall: {
      dangerZone: 'Zone di danjere',
      confirm: 'Confrimer la desinstalation',
      action: 'Desinstaller OpenAmer',
      guiTitle: 'Desinstaller solmint le Chat GUI',
      guiDesc: "Ote cete app desktop. L'agent OpenAmer, vos config et vos conversations restent tous.",
      guiConsequence: 'le Chat GUI desktop (cete app et ses donnees)',
      liteTitle: 'Desinstaller GUI + agent, garder mes donnees',
      liteDesc:
        "Ote l'app et l'agent OpenAmer, mais garder les config, conversations et secrets por une reinstallation future.",
      liteConsequence: "le Chat GUI et l'agent OpenAmer (config, conversations et secrets sont gardes)",
      fullTitle: 'Desinstaller tot',
      fullDesc:
        "Ote l'app, l'agent et totes les donnees d'utillisateur - config, conversations, taches programmees, secrets, logs.",
      fullConsequence: "TOT - le Chat GUI, l'agent OpenAmer, et totes vos config, conversations, secrets et logs"
    },
    billingUi: {
      threshold: 'Seuil',
      thresholdAria: 'Seuil de rechargu automatique',
      reloadTo: 'Recharguer a',
      reloadToAria: 'Montant de rechargu automatique',
      turnOffQuestion: 'Eteindre le rechargu automatique?',
      turnOff: 'Eteindre',
      disable: 'Desactiver',
      openVerification: 'Ouvrir la påge de verificåcion',
      dismiss: 'Fôner',
      waiting: 'Atindant li lien de verificåcion…',
      verifyToContinue: 'Verificier po continear',
      openPortal: 'Ouvrir li portal',
      currentPlan: 'Plan actuel',
      scheduled: 'Planifié',
      downgrade: 'Rétrograder',
      backToBilling: 'Tourne a la facturåcion',
      plans: 'Formules',
      noPlans: "Nou plan n'est disponiblo a on-z todi.",
      tryAgain: 'Råsséyî'
    },
    memoryProvider: {
      loadFailed: error => `Les parametes do fournisseu d' memwere n' ont nén polou s' tchårdjî : ${error}`,
      retry: 'Råsséyî',
      loading: 'Chargement des paramètrès di provider de mémoire...',
      settingsTitle: label => `Règladjes ${label}`,
      pillSet: label => `${label} metou`,
      pillUnset: label => `${label} nén metou`,
      fullConfig: 'Configuration complète…'
    }
  },
  skills: {
    tabSkills: 'Capåvtés',
    tabToolsets: 'Usteyes',
    tabMcp: 'MCP',
    tabHub: "Viziter l' Hub",
    all: 'Tot',
    searchSkills: 'Cweri des capåvtés...',
    searchToolsets: 'Cweri des usteyes...',
    refresh: 'Rafrahechi les capåvtés',
    refreshing: 'Rafrahechixhaedje des capåvtés',
    loading: 'Tcherdjaedje des capåvtés...',
    noSkillsTitle: 'Nole capåvté trové',
    noSkillsDesc: 'Sayîz ene cwereye pus lådje ou ene ôte categoreye.',
    noToolsetsTitle: "Nol batch d' usteyes trové",
    noToolsetsDesc: 'Sayîz ene cwereye pus lådje.',
    noDescription: 'Nole discrijhaedje.',
    configured: 'Configuré',
    needsKeys: 'I fåt des clés',
    visionModelHint:
      "Li vuwe eploye vosse config di modele di scole — li modele k' a l' vuwe des imådjes est tchoezi drola, nén chal pa forneuse.",
    visionModelLink: "Tchoezi l' modele di vuwe dins Paramètres → Modeles",
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} batchs d' usteyes activés`,
    configureToolset: label => `Configurer ${label}`,
    toggleToolset: label => `Candjî l' batch d' usteyes ${label}`,
    skillsLoadFailed: "Les capåvtés n' ont nén polou s' tcherdjî",
    toolsetsRefreshFailed: "Les batchs d' usteyes n' ont nén polou s' rafrahechi",
    skillEnabled: 'Capåvté activêye',
    skillDisabled: 'Capåvté disactivêye',
    toolsetEnabled: "Batch d' usteyes activé",
    toolsetDisabled: "Batch d' usteyes disactivé",
    appliesToNewSessions: name => `${name} s' aplike ås novelès sessions.`,
    failedToUpdate: name => `Dji n' a nén polou mete a djoû ${name}`,
    sortMostUsed: 'Pus eployî',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Pus eployî',
    sortLeastUsedAsc: '↑ Pus waire eployî',
    enableAll: 'Activer tot',
    disableAll: 'Disactiver tot',
    disableUnused: 'Disactiver les nén eployîs',
    bulkUpdated: count => `${count} ${count === 1 ? 'item' : 'items'} metou(s) a djoû po les novelès sessions.`,
    bulkNoChange: 'Rén a candjî.',
    usageCount: count => `eployî ${count}×`,
    provenance: {
      agent: 'Aprins',
      bundled: 'Ådvins',
      hub: 'Cinte'
    },
    emptyNoneFound: noun => `Nol ${noun} trové`,
    emptyNothingMatches: query => `Rén ni va avou « ${query} ».`,
    emptyNoneAvailable: noun => `Nol ${noun} disponibe co.`,
    changesApplyNewSessions: "Les candjmints s' aplike ås novelès sessions.",
    skillUpdated: 'Capåvté metowe a djoû',
    edit: 'Candjî',
    archive: 'Årtchiver',
    skillArchivedTitle: 'Capåvté årtchivêye',
    skillArchivedMessage: 'Pout esse rimete avou openamer curator restore.',
    hub: {
      searchPlaceholder: "Cweri dins l' hub des capåvtés",
      search: 'Cweri',
      searching: 'Cwereye...',
      connectingHubs: 'Conectaedje ås hubs des capåvtés...',
      connectedHubs: 'Hubs conectés :',
      featured: "Capåvtés a l' oneur",
      landingHint:
        "Cweri dins l' hub po vey les capåvtés k' on pout astaler, di l' indece oficir, di GitHub et des sourdants del cominålté.",
      noResults: "Nole capåvté ki va avou vosse cwereye dins l' hub.",
      resultCount: (count, ms) => `${count} resultat${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Passé l' tins : ${sources}`,
      installed: 'Astalé',
      install: 'Astaler',
      installing: 'Astalaedje...',
      uninstall: 'Disastaler',
      uninstalling: 'Disastalaedje...',
      updateAll: 'Mete a djoû les astalés',
      updating: 'Mîse a djoû...',
      preview: 'Aperçu',
      scan: 'Scander',
      scanning: 'Scandjaedje...',
      close: 'Clôre',
      files: 'Fitchîs',
      noReadme: "Cisse capåvté la n' a no aperçu SKILL.md.",
      trust: {
        builtin: 'ådvins',
        trusted: "d' fiyåve",
        community: 'cominålté'
      },
      verdictSafe: 'Såv',
      verdictCaution: 'Asteme',
      verdictDangerous: 'Dandjreus',
      policyAllow: 'Astalaedje permit',
      policyAsk: "Verifyî dvant d' astaler",
      policyBlock: "Astalaedje bloké pa l' politike",
      findings: count => `${count} trové${count === 1 ? '' : 's'}`,
      noFindings: "Nol trové d' surté.",
      installStarted: name => `Astalaedje di ${name}...`,
      uninstallStarted: name => `Disastalaedje di ${name}...`,
      updateStarted: 'Mîse a djoû des capåvtés astalêyes...',
      actionFailed: "L' accion so l' capåvté a fwait berwete",
      actionLog: 'Djouwå des accions',
      loadFailed: "Li hub des capåvtés n' a nén polou s' tcherdjî",
      previewFailed: "L' aperçu del capåvté a fwait berwete",
      scanFailed: 'Li scandaedje di surté a fwait berwete',
      searchFailed: "Li cwereye dins l' hub a fwait berwete"
    },
    tabPlugins: 'Plugenes',
    searchPlugins: 'Tchércher des plugins...',
    pluginsCount: n => `${n} plugenes`,
    pluginsEmptyTitle: "Nen d'plugins trovès",
    pluginsEmptyDesc:
      "Instale-n on djis d'on dépôt Git ci-dessús — les plugins d'agent rstent inactifs tant qu'ils n'sont pas actîs.",
    pluginsNoMatch: "Nen d'plugins qui matchont ciste tchérche",
    pluginsLoadFailed: "On n'a pô charger les plugins",
    pluginsInstall: 'Astaler',
    pluginsInstallOk: name => `Plugin "${name}" instale`,
    pluginsInstallFailed: "L'instalacion a fâyé",
    pluginsInstallPlaceholder: 'proprietaire/repo ou https://github.com/proprietaire/repo',
    pluginsRescan: 'Rescaner',
    pluginsRescanFailed: "L'rescan a fâyé",
    pluginsStatusDisabled: 'desactî',
    pluginsStatusEnabled: 'actî',
    pluginsSearchFailed: 'Tchérche GitHub a fâyé',
    pluginsDiscoverAction: query => `Tchércher "${query}" su GitHub`,
    pluginsDiscoverResults: (n, query) => `${n} dipôts avou l' etikete openamer-plugin po "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Rien su GitHub pou "${query}" — la tchérche trove sélment les dépôts aveu l'topic openamer-plugin, et la tchérche GitHub sans authentikacion est limitée. Instale on proprietaire/repo précis ci-dessús.`,
    pluginsStatusInactive: 'inactif',
    pluginsToggleFailed: "On n'a pô tchanjî l'état d'l plugin"
  },
  starmap: {
    title: 'Grafe di memwere',
    subtitle: (nodes, clusters) => `${nodes} capåvtés dins ${clusters} categoreyes`,
    close: "Clôre l' grafe di memwere",
    refresh: 'Rafrahechi',
    memory: 'Memwere',
    filterAll: 'Tot',
    filterUsed: 'Eployî',
    filterLearned: 'Aprins',
    viewGraph: 'Grafe',
    loadFailed: "Dji n' a nén polou tcherdjî l' grafe di memwere",
    loading: 'Tcherdjaedje…',
    emptyTitle: 'Rén co aprins',
    emptyDesc: 'Cwand OpenAmer bastixh des capåvtés et des sovnances po vosse bouye, ele aparexhe cial.',
    share: "Pårti l' mape",
    shareHint:
      "Copyîz l' code po pårti cisse mape, ou coloz è po l' tcherdjî. I n' contént ki l' adjinçmint, nén vosse memwere ni l' tecse des capåvtés.",
    shareTitle: "Intrer / sôrti l' mape",
    sharePlaceholder: 'Coloz on code di mape…',
    copy: "Copyî l' code del mape",
    copied: 'Copié !',
    importMap: 'Intrer ene mape',
    importBtn: 'Tcherdjî',
    importEmpty: "Coloz on code di mape po l' tcherdjî.",
    importSuccess: nodes => `Tcherdjî ene mape avou ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'mape intrêye',
    resetToMine: 'Erî a mi mape'
  },
  agents: {
    close: 'Clôre les agents',
    title: 'Åbe des procréyaedjes',
    subtitle: "Activité des dzo-agents e direk pol toû d' asteure.",
    emptyTitle: 'Nol dzo-agent e rote',
    emptyDesc: 'Cwand on toû dene do bouye, les agents efants mostrèt leu progrès cial.',
    running: 'E rote',
    failed: 'Berwete',
    done: 'Fwait',
    streaming: 'Ritransmet',
    files: 'Fitchîs',
    moreFiles: count => `+${count} fitchîs di pus`,
    delegation: index => `Délégaedje ${index}`,
    workers: count => `${count} ovrîs`,
    workersActive: count => `${count} actifs`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} actifs`,
    failedCount: count => `${count} berwetes`,
    toolsCount: count => `${count} usteyes`,
    filesCount: count => `${count} fitchîs`,
    updatedAgo: age => `metou a djoû ${age}`,
    ageNow: 'asteure',
    ageSeconds: seconds => `i gn a ${seconds} s`,
    ageMinutes: minutes => `i gn a ${minutes} min`,
    ageHours: hours => `i gn a ${hours} h`,
    ageDays: days => `i gn a ${days} djoûs`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} s`,
    tokens: value => `${value} djetons`
  },
  commandCenter: {
    close: "Clôre l' cinte di comandes",
    paletteTitle: 'Palete di comandes',
    back: 'Erî',
    searchPlaceholder: 'Cweri dins les sessions, les vuwes et les accions',
    goTo: 'Alez a',
    goToSession: 'Alez al session',
    branches: 'Brantches',
    commands: 'Comandes',
    startInBranch: branch => `Noû camaeråde dins ${branch}`,
    commandCenter: 'Cinte di comandes',
    appearance: 'Môde di vey',
    settings: 'Paramètres',
    changeTheme: "Candjî l' theme",
    changeColorMode: "Candjî l' môde di coleur…",
    pets: {
      title: 'Mascotes',
      placeholder: 'Cweri des mascotes…',
      loading: 'Tcherdjaedje del galreye petdex…',
      error: "Dji n' a nén polou atôtchî l' galreye petdex.",
      staleBackend: 'Ridispiyîz OpenAmer po-z eployî les mascotes — li cierva est pus vî ki cisse fonccionålté.',
      empty: 'Nole mascote ki va.',
      turnOff: 'Dismete',
      turnOn: 'Mete',
      installed: 'Astalêye',
      generatedTag: 'Ahivêye',
      adoptFailed: "Dji n' a nén polou adopter cisse mascote la.",
      toggleFailed: "Dji n' a nén polou candjî l' mascote.",
      noneAvailable: "Nole mascote disponibe — tchoezixhoz è ene pa dzo po l' astaler."
    },
    generatePet: {
      title: 'Ahiver ene mascote',
      placeholder: 'Discrijhoz ene mascote a ahiver…',
      promptHint: 'Ecrivez one descrizion, pué apeyez Enter po eskisser quatre mines.',
      readyHint: "Apeyez Enter po eskisser quatre mines di vot' descrizion.",
      generate: 'Ahiver',
      generating: 'Ahivaedje…',
      retry: 'Risayî',
      hatch: 'Fé disclôre',
      spawning: 'Fijhaedje…',
      hatching: 'Fé disclôre vosse mascote…',
      hatchingSub: "Dji l' fwai viker…",
      hatched: 'Ele a disclôs !',
      hatchRow: (_state, done, total) => `Esboesmint del foto ${done} so ${total}…`,
      hatchComposing: 'Rassonlaedje…',
      hatchSaving: 'Cåzu fwait…',
      namePlaceholder: 'Lomez vosse mascote',
      staleBackend: 'Metoz OpenAmer a djoû po-z ahiver des mascotes.',
      backgroundHint: "Vos ploz clôre çou cial — OpenAmer vs prevénrè cwand c' est fwait.",
      slowProviderHint: 'Ça pout prinde sacwants munutes',
      remix: 'Rfé ene modêye',
      remixConfirmTitle: 'Rfé ene modêye di ciste air la ?',
      remixConfirmBody:
        'Ça ahive on novea batch di droughs e prindant cisse cial come pire di dischoyaedje. Ça pout prinde sacwants munutes.',
      genericError: "L' ahivaedje a fwait berwete — risayîz ou tchoezixhoz ene situdjon.",
      referenceImageTooLarge: "L' imådje di referince est trop grosse. Eployîz è ene dizo 16 MB.",
      referenceImageInvalid: "Dji n' a nén polou lére ciste imådje di referince la. Sayîz on PNG, JPG, WebP ou GIF.",
      adopt: 'Adopter',
      startOver: 'Rataquer'
    },
    installTheme: {
      title: 'Astaler on theme…',
      pageTitle: 'Astaler on theme',
      placeholder: "Cweri dins l' Marketplace di VS Code...",
      loading: "Cwereye dins l' Marketplace...",
      error: "Dji n' a nén polou atôtchî l' Marketplace.",
      empty: 'Nol theme ki va.',
      install: 'Astaler',
      installing: 'Astalaedje...',
      installed: 'Astalé',
      installs: count => `${count} astalaedjes`
    },
    settingsFields: 'Tchamps des paramètres',
    mcpServers: 'Ciervas MCP',
    archivedChats: 'Camaerådes årtchivés',
    sections: {
      maintenance: 'Entrétin',
      sessions: 'Sessiyons',
      system: 'Sistinme',
      usage: 'Eployaedje'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostics, såvådjes, curateur et dnêyes di memwere',
      sessions: 'Cweri et manedjî les sessions',
      system: 'Eståt, djouwås et accions do sistinme',
      usage: "Tokens, coust et activité des capåvtés avou l' tins"
    },
    nav: {
      newChat: {
        title: 'Novele session',
        detail: 'Ataker ene novele session'
      },
      settings: {
        title: 'Paramètres',
        detail: "Configurer l' Desktop OpenAmer"
      },
      skills: {
        title: 'Capåvtés',
        detail: 'Capåvtés, usteyes et ciervas MCP'
      },
      messaging: {
        title: 'Messaedjes',
        detail: 'Configurer Telegram, Slack, Discord et co di pus'
      },
      artifacts: {
        title: 'Årtifacts',
        detail: 'Vey les sôrteyes ahivêyes'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panai des sessions',
        detail: 'Cweri, clåwer et manedjî les sessions'
      },
      system: {
        title: 'Panai do sistinme',
        detail: 'Eståt do passerel, djouwås, ridispiyî / mete a djoû'
      },
      usage: {
        title: "Panai d' eployaedje",
        detail: 'Tokens, coust et activité des capåvtés'
      }
    },
    providerNavigate: 'Naivyî',
    providerSessions: 'Seances',
    refresh: 'Rafrahechi',
    refreshing: 'Rafrahechixhaedje...',
    noResults: 'Nol resultat ki va.',
    pinSession: "Clåwer l' session",
    unpinSession: "Disclåwer l' session",
    exportSession: "Sôrti l' session",
    deleteSession: "Disfacer l' session",
    noSessions: 'Nole session co.',
    gatewayRunning: 'Passerel des messaedjes e rote',
    gatewayStopped: 'Passerel des messaedjes aresté',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sessions actives ${count}`,
    restartGateway: "Ridispiyî l' passerel",
    gatewayRestartFailed: 'Li rdispiertaedje do passerel a fwait berwete.',
    updateOpenAmer: 'Mete OpenAmer a djoû',
    actionRunning: 'e rote',
    actionDone: 'fwait',
    actionFailed: 'berwete',
    actionStartedWaiting: "Accion atakêye, ratind l' eståt...",
    loadingStatus: "Tcherdjaedje di l' eståt...",
    recentLogs: 'Dierins djouwås',
    noLogs: 'Nol djouwå tcherdjî co.',
    days: count => `${count} djoûs`,
    statSessions: 'Seances',
    statApiCalls: 'Aclapaedjes API',
    statTokens: 'Tokens intrêye / sôrteye',
    statCost: 'Coust est.',
    actualCost: cost => `vraiy ${cost}`,
    loadingUsage: "Tcherdjaedje di l' eployaedje...",
    noUsage: period => `Nol eployaedje dins les ${period} dierins djoûs.`,
    retry: 'Risayî',
    dailyTokens: 'Tokens pa djoû',
    input: 'intrêye',
    output: 'sôrteye',
    noDailyActivity: 'Nole activité pa djoû.',
    topModels: 'Pus eployîs modeles',
    noModelUsage: 'Nol eployaedje di modele co.',
    topSkills: 'Pus eployîes capåvtés',
    noSkillActivity: 'Nole activité des capåvtés co.',
    actions: count => `${count} accions`,
    logFile: "Fitchî d' djouwå",
    logLevel: 'Nivea',
    logSearchPlaceholder: 'Filtri les royes do djouwå...',
    maintenance: {
      runOps: 'Diyagnostike',
      doctor: 'Enonder doctor',
      doctorDesc: "Verifyî l' santé d' l' astalaedje, do config et des forneuses",
      securityAudit: 'Audit di surté',
      securityAuditDesc: "Scander l' config et les capåvtés å riske",
      backup: 'Ahiver on såvåde',
      backupDesc: "Ziper l' config, les memweres, les capåvtés et les sessions",
      debugShare: 'Pårtixhaedje di debug',
      debugShareDesc:
        'Emonter on rapoirt netyî + les djouwås, atraper des loyéns a pårti (si disface otomaticmint après 6h)',
      debugShareRunning: 'Emontaedje do rapoirt di debug...',
      debugShareLinks: 'Loyéns a pårti',
      debugShareFailed: 'Li pårtixhaedje di debug a fwait berwete',
      copyLink: "Copyî l' loyén",
      linkCopied: 'Loyén copyî',
      curator: 'Curateur des capåvtés',
      curatorDesc: "Verifyaedje di fond ki årtchive les viyès capåvtés ahivêyes pa l' agent",
      curatorPaused: 'Aresté',
      curatorActive: 'Actif',
      curatorDisabled: 'Disactivé',
      curatorLastRun: when => `Dierinne rote ${when}`,
      curatorNeverRan: 'Måy rote',
      pause: 'Arester',
      resume: 'Reprinde',
      runNow: 'Enonder asteure',
      memoryData: 'Dnêyes di memwere',
      memoryDataDesc: 'Fitchîs di memwere ådvins metous dins tchaeke session',
      memoryProvider: name => `Forneuse active : ${name}`,
      builtinMemory: 'ådvins',
      memoryFile: "Memwere di l' agent (MEMORY.md)",
      userFile: "Profil d' uzeu (USER.md)",
      bytes: size => size,
      empty: 'vude',
      resetMemory: 'Rimete li memwere',
      resetUser: "Rimete l' profil",
      resetAll: 'Rimete les deus',
      resetConfirm: target => `Disfacer ${target} ? On n' el pout nén rfé.`,
      resetDone: files => `Disfacé ${files}.`,
      resetFailed: 'Li rimetaedje del memwere a fwait berwete',
      actionStarted: name => `${name} ataké — shure li djouwå...`,
      actionFailed: name => `${name} n' a nén polou ataker`,
      running: 'E rote...',
      viewLog: 'Djouwå des accions'
    }
  },
  messaging: {
    search: 'Cweri dins les messaedjes...',
    loading: 'Tcherdjaedje des platfômes di messaedjes...',
    loadFailed: "Les platfômes di messaedjes n' ont nén polou s' tcherdjî",
    states: {
      connected: 'Conecté',
      connecting: 'Conectaedje',
      disabled: 'Disactivé',
      fatal: 'Aroke',
      gateway_stopped: 'Passerel des messaedjes aresté',
      not_configured: 'I fåt configurer',
      pending_restart: "Ridispiertaedje k' i fåt",
      retrying: 'Risaye',
      startup_failed: 'Li dispiertaedje a fwait berwete'
    },
    unknown: 'Nén cnoxhou',
    hintPendingRestart: "Ridispiyîz l' passerel del båre d' eståt po-z apliker ci candjmint la.",
    hintGatewayStopped: "Enondez l' passerel del båre d' eståt po s' conecter.",
    credentialsSet: 'Screts metous',
    needsSetup: 'I fåt configurer',
    gatewayStopped: 'Passerel des messaedjes aresté',
    getCredentials: 'Atraper vos screts',
    openSetupGuide: "Drovi l' guide di config",
    required: 'Oblidjî',
    recommended: 'Consyî',
    advanced: count => `Avancié (${count})`,
    noTokenNeeded:
      "Cisse platfôme la n' a no dandjî d' on token cial. Eployîz l' guide di config pa dzeu, pu activez l' cial pa dzo.",
    enabled: 'Activé',
    disabled: 'Disactivé',
    unsavedChanges: 'Candjmints nén såvés',
    saving: 'Såvaedje...',
    saveChanges: 'Såver les candjmints',
    saved: 'Såvé',
    replaceValue: "Replaecyî l' valixhe d' asteure",
    openDocs: 'Drovi les documints',
    clearField: key => `Netyî ${key}`,
    enableAria: name => `Activer ${name}`,
    disableAria: name => `Disactiver ${name}`,
    platformEnabled: name => `${name} activé`,
    platformDisabled: name => `${name} disactivé`,
    restartToApply: 'Ci candjmint la prind effet après on rdispiertaedje do passerel.',
    setupSaved: name => `Config di ${name} såvêye`,
    restartToReconnect: 'Les noveas screts prindèt effet après on rdispiertaedje do passerel.',
    keyCleared: key => `${key} netyî`,
    setupUpdated: name => `Li config di ${name} a stî metowe a djoû.`,
    failedUpdate: name => `Dji n' a nén polou mete a djoû ${name}`,
    failedSave: name => `Dji n' a nén polou såver ${name}`,
    failedClear: key => `Dji n' a nén polou netyî ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token do bot',
        help: "Ahivez on bot avou @BotFather, pu coloz l' token k' i vs dene.",
        placeholder: "Coloz l' token do bot Telegram"
      },
      TELEGRAM_ALLOWED_USERS: {
        label: "ID d' uzeus Telegram permetous",
        help: 'Consyî. ID numerikes sipårmés pa comas di @userinfobot. Sins ça, tolmonde pout evoyî on messaedje a vosse bot.'
      },
      TELEGRAM_PROXY: {
        label: 'URL do proxi',
        help: "I fåt k' so les rantches wice ki Telegram est bloké."
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token do bot',
        help: "Ahivez ene aplicåcion dins l' Portå di Disvelopeu Discord, radjoutez on bot, pu coloz si token."
      },
      DISCORD_ALLOWED_USERS: {
        label: "ID d' uzeus Discord permetous",
        help: "Consyî. ID d' uzeus Discord sipårmés pa comas."
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Stîle di response',
        help: 'first, all, ou off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Permete tos les uzeus Discord',
        help: "Disvelopaedje seulmint. Cwand c' est vraiy, tolmonde pout evoyî a vosse bot sins djivêye."
      },
      DISCORD_HOME_CHANNEL: {
        label: "ID do canå d' måjhon",
        help: "Canå la k' li bot evoye les messaedjes proactifs (sôrteye di cron, rapinçaedjes)."
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: "No do canå d' måjhon",
        help: "No d' afichaedje do canå d' måjhon dins les djouwås et l' eståt."
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Permete tos les uzeus iMessage',
        help: "Cwand c' est vraiy, passîz houte del djivêye BlueBubbles."
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Permete tos les uzeus Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: "Canå d' måjhon"
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Permete tos les uzeus QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: "Canå d' måjhon QQ",
        help: "Canå ou groupe d' adroet pol livraedje di cron."
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: "No do canå d' måjhon QQ"
      },
      SLACK_BOT_TOKEN: {
        label: 'Token do bot Slack',
        help: "Eployîz l' token do bot di OAuth & Permissions après awè astalé vosse aplicåcion Slack.",
        placeholder: "Coloz l' token do bot Slack"
      },
      SLACK_APP_TOKEN: {
        label: "Token d' aplicåcion Slack",
        help: "Eployîz l' token d' aplicåcion k' i fåt pol môde Socket.",
        placeholder: "Coloz l' token d' aplicåcion Slack"
      },
      SLACK_ALLOWED_USERS: {
        label: "ID d' uzeus Slack permetous",
        help: "Consyî. ID d' uzeus Slack sipårmés pa comas."
      },
      MATTERMOST_URL: {
        label: 'URL do cierva',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token do bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: "ID d' uzeus permetous",
        help: "Consyî. ID d' uzeus Mattermost sipårmés pa comas."
      },
      MATRIX_HOMESERVER: {
        label: "URL do cierva d' måjhon",
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: "Token d' accès"
      },
      MATRIX_USER_ID: {
        label: "ID d' uzeu do bot",
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: "ID d' uzeus Matrix permetous",
        help: "Consyî. ID d' uzeus sipårmés pa comas e format @user:server."
      },
      SIGNAL_HTTP_URL: {
        label: 'URL do pont Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: "URL d' on pont REST signal-cli k' est e rote."
      },
      SIGNAL_ACCOUNT: {
        label: 'Número di telefone',
        help: 'Li número enscrît avou vosse pont signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Uzeus Signal permetous',
        help: 'Consyî. Idintifiyants Signal sipårmés pa comas.'
      },
      WHATSAPP_ENABLED: {
        label: "Activer l' pont WhatsApp",
        help: "Metou otomaticmint pa l' comutoeu pa dzo. N' el candjîz nén si vos n' savoz nén k' vos ndè avoz dandjî."
      },
      WHATSAPP_MODE: {
        label: 'Môde do pont'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Uzeus WhatsApp permetous',
        help: 'Consyî. Números di telefone ou ID WhatsApp sipårmés pa comas.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Cweri des webhooks...',
    loading: 'Tcherdjaedje des webhooks...',
    loadFailed: "Les webhooks n' ont nén polou s' tcherdjî",
    subscriptions: (count: number) => `Abounmints (${count})`,
    hint: "Les candjmints d' abounmint si ritchdjèt e direk on côp k' li rçuveu rote. Les abounmints disactivés rifuzèt les evenmints ki arivèt.",
    empty: 'Nol abounmint di webhook co.',
    disabledTitle: 'Rçuveu di webhook disactivé',
    disabledBody:
      "Les webhooks sont ene platfôme di passerel a pårt. Activez les cial po-z accepter des evenmints HTTP; les canås d' camaeråde ni sont mezåjhe k' cwand on abounmint livre a Telegram, Discord, Slack ou on ôte canå.",
    enable: 'Activer les webhooks',
    enabling: 'Activaedje...',
    enabled: (name: string) => `Activé : « ${name} »`,
    disabled: (name: string) => `Disactivé : « ${name} »`,
    enableRow: 'Activer',
    disableRow: 'Disactiver',
    delete: 'Disfacer',
    deleting: 'Disfaçaedje...',
    deleted: 'Webhook disfacé',
    deleteTitle: "Disfacer l' webhook",
    deleteDescPrefix: 'Ça rissaetchrè po todi ',
    deleteDescSuffix: ". On n' el pout nén rfé.",
    deleteFailed: (name: string) => `Dji n' a nén polou disfacer « ${name} »`,
    toggleFailed: (name: string) => `Dji n' a nén polou mete a djoû « ${name} »`,
    newSubscription: 'Noû abounmint',
    restarting: 'Passerel ki rdipiye...',
    restartNeeded:
      "Les webhooks sont activés, mins l' passerel a co dandjî d' on rdispiertaedje dvant k' li rçuveu ni soeye e rote.",
    restartGateway: "Ridispiyî l' passerel",
    restartingGateway: 'Ridispiertaedje...',
    restartFailed: (detail: string) => `Li rdispiertaedje do passerel a fwait berwete${detail}`,
    enabledRestarting: 'Webhooks activés; passerel ki rdipiye...',
    all: '(tot)',
    deliverOnly: 'livrer seulmint',
    createdTitle: 'Abounmint ahivé',
    createdSecretHint: "Copyîz l' scret asteure — i n' est mostré k' on côp.",
    webhookUrl: 'URL do webhook',
    secretOnce: 'Scret (mostré on côp)',
    done: 'Fwait',
    fieldName: 'No',
    fieldNamePlaceholder: 'metans github-push',
    fieldDescription: 'Discrijhaedje',
    fieldDescriptionPlaceholder: "Çou k' ci webhook la fwait (facultatif)",
    fieldEvents: 'Evenmints',
    fieldEventsPlaceholder: 'sipårmés pa comas, leyîz vude po tot',
    fieldSkills: 'Capåvtés',
    fieldSkillsPlaceholder: "nos d' capåvtés sipårmés pa comas (facultatif)",
    fieldDeliver: 'Livrer a',
    fieldDeliverOnly: "Livrer seulmint l' payload",
    fieldPrompt: 'Invitåcion',
    fieldPromptPlaceholder: "Instructeons pol agent cwand ci webhook la s' enonde (facultatif)",
    nameRequired: 'No dmandé',
    create: 'Ahiver',
    creating: 'Ahivaedje...',
    created: 'Ahivé',
    createFailed: (detail: string) => `Dji n' a nén polou ahiver : ${detail}`,
    copy: 'Copyî',
    deliverOptions: {
      log: 'Djouwå',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Emile',
      github_comment: 'Comintaire GitHub'
    }
  },
  profiles: {
    close: 'Clôre les profils',
    nameHint: "Letes å bas d' caisse, chifes, loyeures et bas-d'-fosse. I fåt ataker pa ene lete ou on chife.",
    title: 'Profils',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Cweri des profils...',
    loading: 'Tcherdjaedje des profils...',
    newProfile: 'Noû profil',
    allProfiles: 'Tos les profils',
    showAllProfiles: 'Mostrer tos les profils',
    switchToProfile: name => `Passer a ${name}`,
    manageProfiles: 'Manedjî les profils…',
    actionsFor: name => `Accions po ${name}`,
    color: 'Coleur…',
    colorFor: name => `Coleur po ${name}`,
    setColor: color => `Definir l' coleur ${color}`,
    autoColor: 'Oto',
    noProfiles: 'Nol profil co.',
    selectPrompt: 'Tchoezixhoz on profil po vey ses detays.',
    refresh: 'Rafrahechi les profils',
    refreshing: 'Rafrahechixhaedje des profils',
    default: 'adroet',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'evironmint',
    defaultBadge: 'Adroet',
    rename: 'Rilomer',
    renameMenu: 'Rilomer…',
    editSoul: 'Candjî SOUL.md…',
    copySetup: "Copyî l' config",
    copying: 'Copyaedje...',
    modelLabel: 'Modele',
    skillsLabel: 'Capåvtés',
    notSet: 'Nén defini',
    soulDesc: 'Li prompt sistinme et les instructeons di persona metous dins ci profil la.',
    soulOptional: 'facultatif',
    soulPlaceholder: mode => `Li prompt sistinme / li persona di ci profil la.
Leyîz vude po wåde l' adroet ${mode}.`,
    soulPlaceholderCloned: 'cloné',
    soulPlaceholderEmpty: 'vude',
    unsavedChanges: 'Candjmints nén såvés',
    loadingSoul: 'Tcherdjaedje di SOUL.md...',
    emptySoul: 'SOUL.md vude — atakez a scrire li persona...',
    saving: 'Såvaedje...',
    saveSoul: 'Såver SOUL.md',
    deleteTitle: "Disfacer l' profil ?",
    deleteDescPrefix: 'Ça disfacrè ',
    deleteDescMid: ' et rissaetchî si ridant ',
    deleteDescSuffix: ". On n' el pout nén rfé.",
    deleting: 'Disfaçaedje...',
    createDesc: 'Les profils sont des environmints OpenAmer dislaxhîs : config, capåvtés et SOUL.md a pårt.',
    nameLabel: 'No',
    cloneFrom: 'Cloner di',
    cloneFromNone: 'Nén (vude)',
    cloneFromDesc: "Copyî l' config, les capåvtés et SOUL.md do profil sourdant tchoezi.",
    cloneFromDefault: "Cloner di l' adroet",
    cloneFromDefaultDesc: "Copyî l' config, les capåvtés et SOUL.md di vosse profil d' adroet.",
    invalidName: hint => `No nén valåve. ${hint}`,
    nameRequired: 'I fåt on no.',
    creating: 'Ahivaedje...',
    createAction: "Ahiver l' profil",
    renameTitle: "Rilomer l' profil",
    renameDescPrefix: 'Li rilomaedje mete a djoû li dossî do profil eyet tos les scripes wrapper dins ',
    renameDescSuffix: '.',
    newNameLabel: 'Noû no',
    renaming: 'Rilomaedje...',
    created: 'Profil ahivé',
    renamed: 'Profil rilomé',
    deleted: 'Profil disfacé',
    setupCopied: 'Comande di config copyeye',
    soulSaved: 'SOUL.md såvude',
    failedLoad: "Dji n' a nén polou tcherdjî les profils",
    failedDelete: "Dji n' a nén polou disfacer l' profil",
    failedCopy: "Dji n' a nén polou copyî l' comande di config",
    failedLoadSoul: "Dji n' a nén polou tcherdjî SOUL.md",
    failedSaveSoul: "Dji n' a nén polou såver SOUL.md",
    failedCreate: "Dji n' a nén polou ahiver l' profil",
    failedRename: "Dji n' a nén polou rilomer l' profil"
  },
  cron: {
    close: 'Clôre les bouyes programêyes',
    title: 'Bouyes programêyes',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Cweri des bouyes programêyes...',
    loading: 'Tcherdjaedje des bouyes programêyes...',
    states: {
      enabled: 'activé',
      scheduled: 'programé',
      running: 'e rote',
      paused: 'aresté',
      disabled: 'disactivé',
      error: 'aroke',
      completed: 'fini'
    },
    deliveryLabels: {
      local: 'Ci Desktop cial',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Emile'
    },
    scheduleLabels: {
      daily: 'Tos les djoûs',
      weekdays: "Les djoûs d' samwinne",
      weekly: 'Tos les samwinnes',
      monthly: 'Tos les moes',
      hourly: 'Tos les eures',
      'every-15-minutes': 'Tos les 15 munutes',
      custom: 'Persounî'
    },
    scheduleHints: {
      daily: 'Tos les djoûs a 9:00',
      weekdays: 'Do londi å vinrdi a 9:00',
      weekly: 'Tos les londis a 9:00',
      monthly: "Li prumî djoû d' tchaeke moes a 9:00",
      hourly: "Å dzeu d' tchaeke eure",
      'every-15-minutes': 'Tos les 15 munutes',
      custom: 'Sintace cron ou lingaedje nature'
    },
    days: {
      '0': 'Dimegne',
      '1': 'Lundi',
      '2': 'Mårdi',
      '3': 'Mierkidi',
      '4': 'Djudi',
      '5': 'Vinrdi',
      '6': 'Semdi',
      '7': 'Dimegne'
    },
    dayFallback: value => `djoû ${value}`,
    everyDayAt: time => `Tos les djoûs a ${time}`,
    weekdaysAt: time => `Les djoûs d' samwinne a ${time}`,
    everyDayOfWeekAt: (day, time) => `Tos les ${day} a ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Tos les moes li ${dayOfMonth} a ${time}`,
    topOfHour: "Å dzeu d' tchaeke eure",
    everyHourAt: minute => `Tos les eures a :${minute}`,
    newCron: 'Novea cron',
    emptyDescNew:
      "Programez on prompt so ene sintace cron. OpenAmer l' enondrè et livrè les resultats å destina k' vos tchoezixhoz.",
    emptyDescSearch: 'Sayîz ene cwereye pus lådje.',
    emptyTitleNew: 'Nole bouye programêye co',
    emptyTitleSearch: 'Rén ki va',
    last: 'Dierin :',
    next: 'Shuvant :',
    noRuns: 'Nole rote co',
    manage: 'Manedjî',
    showRuns: 'Mostrer les rotes',
    hideRuns: 'Caxhî les rotes',
    runHistory: 'Istwere des rotes',
    actionsFor: title => `Accions po ${title}`,
    actionsTitle: 'Accions del bouye cron',
    resume: "Reprinde l' cron",
    pause: "Arester l' cron",
    resumeTitle: 'Reprinde',
    pauseTitle: 'Arester',
    triggerNow: 'Enonder asteure',
    edit: "Candjî l' cron",
    deleteTitle: "Disfacer l' bouye cron ?",
    deleteDescPrefix: 'Ça rissaetchrè ',
    deleteDescSuffix: " po todi. Ele s' arestrè e direk.",
    deleting: 'Disfaçaedje...',
    resumed: 'Cron reprins',
    paused: 'Cron aresté',
    triggered: 'Cron enondé',
    deleted: 'Cron disfacé',
    created: 'Cron ahivé',
    updated: 'Cron metou a djoû',
    failedLoad: "Dji n' a nén polou tcherdjî les bouyes programêyes",
    failedUpdate: "Dji n' a nén polou mete a djoû l' bouye cron",
    failedTrigger: "Dji n' a nén polou enonder l' bouye cron",
    failedDelete: "Dji n' a nén polou disfacer l' bouye cron",
    failedSave: "Dji n' a nén polou såver l' bouye cron",
    editTitle: "Candjî l' bouye cron",
    createTitle: 'Novele bouye cron',
    editDesc: "Metoz a djoû l' programmåcion, l' prompt ou l' destina. Les candjmints s' aplike a l' rote shuvante.",
    createDesc:
      "Programez on prompt po k' i s' enonde otomaticmint. Eployîz l' sintace cron ou ene fråze nature come « tos les 15 munutes ».",
    nameLabel: 'No',
    namePlaceholder: 'Brefin do matén',
    promptLabel: 'Invité',
    promptPlaceholder: "Rascourci les fis Slack ki dji n' a nén léjhou et evoyîz m' les 5 mwaisses pa email...",
    frequencyLabel: 'Frékence',
    deliverLabel: 'Livrer a',
    deliverNeedsHomeChannel: "metoz d' ene prumî on canå d' måjhon",
    modelLabel: 'Modele',
    modelDefault: 'Adroet (modele globå)',
    customScheduleLabel: 'Programmåcion persounîye',
    customPlaceholder: '0 9 * * * ou weekdays at 9am',
    customHint: 'Sintace cron, ou fråzes come « every hour » ou « weekdays at 9am ».',
    optional: 'Facultatif',
    promptRequired: 'I fåt on prompt.',
    promptScheduleRequired: 'I fåt on prompt et ene programmåcion.',
    scheduleRequired: 'I fåt ene programmåcion.',
    scriptOnlyEditHint: 'Bouye avou script seulmint (sins prompt AI). ID del bouye :',
    saveChanges: 'Såver les candjmints',
    createAction: "Ahiver l' cron",
    tabs: {
      jobs: 'Bouyes',
      blueprints: 'Planes'
    },
    blueprints: {
      tab: 'Planes',
      startFrom: 'Ataker di',
      custom: 'Persounî',
      subtitle: 'Otomatixhaedjes pres',
      dialogDesc: "Rimplixhoz les detays et programez l'.",
      scheduleIt: "Programer l'",
      scheduling: 'Programmåcion...',
      scheduled: 'Plane programé',
      loading: 'Tcherdjaedje des planes...',
      failedLoad: "Dji n' a nén polou tcherdjî les planes",
      emptyTitle: 'Nole plane disponibe',
      emptyDesc: "Nole plane d' otomatixhaedje disponibe so ci cierva la."
    },
    runOk: "D'acoird",
    runFailed: 'A fwait défaut'
  },
  artifacts: {
    search: 'Cweri des årtifacts...',
    refresh: 'Rafrahechi les årtifacts',
    refreshing: 'Rafrahechixhaedje des årtifacts',
    indexing: 'Indecsaedje des årtifacts des dierinnès sessions',
    tabAll: 'Tot',
    tabImages: 'Imådjes',
    tabFiles: 'Fitchîs',
    tabLinks: 'Loyéns',
    noArtifactsTitle: 'Nol årtifact trové',
    noArtifactsDesc: "Les imådjes ahivêyes et les sôrteyes di fitchîs aparexh'rè cial cwand les sessions les ahivèt.",
    failedLoad: "Les årtifacts n' ont nén polou s' tcherdjî",
    openFailed: 'Li drovaedje a fwait berwete',
    itemsImage: 'imådjes',
    itemsLink: 'loyéns',
    itemsFile: 'fitchîs',
    itemsGeneric: 'elemints',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} so ${total}`,
    goToPage: (itemLabel, page) => `Alez a l' elemint ${itemLabel} a l' pådje ${page}`,
    colTitleLink: 'Tite do loyén',
    colTitleFile: 'No',
    colTitleDefault: 'Tite / no',
    colLocationLink: 'URL',
    colLocationFile: 'Tchimin',
    colLocationDefault: 'Plaece',
    colSession: 'Sèssion',
    kindImage: 'imådje',
    kindFile: 'fitchî',
    kindLink: 'loyén',
    chat: 'Camaeråde',
    copyUrl: "Copyî l' URL",
    copyPath: "Copyî l' tchimin"
  },
  sidebar: {
    nav: {
      'new-session': 'Novele session',
      skills: 'Capåvtés',
      messaging: 'Messaedjes',
      artifacts: 'Årtifacts'
    },
    searchAria: 'Cweri dins les sessions',
    searchPlaceholder: 'Cweri dins les sessions…',
    clearSearch: "Netyî l' cwereye",
    noMatch: query => `Nole session ni va avou « ${query} ».`,
    results: 'Resultats',
    pinned: 'Clåwés',
    sessions: 'Sèssions',
    cronJobs: 'Bouyes cron',
    groupAriaGrouped: 'Mostrer les sessions e ene seule djivêye',
    groupAriaUngrouped: 'Rassonler les sessions pa espåce di boutaedje',
    showProjects: 'Mostrer les pordjets',
    showSessions: 'Mostrer les sessions',
    groupTitleGrouped: 'Disrassonler les sessions',
    groupTitleUngrouped: 'Rassonler pa espåce di boutaedje',
    allPinned: "Tot cial est clåwé. Disclåwez on camaeråde po l' vey dins les dierins.",
    shiftClickHint: "Shift-clitchî so on camaeråde po l' clåwer",
    noWorkspace: 'Nole espåce di boutaedje',
    noProject: 'Nol pordjet',
    projectEmpty: 'Nole session co',
    noSessions: 'Nole session co',
    projects: {
      sectionLabel: 'Pordjets',
      newButton: 'Noû pordjet',
      createTitle: 'Noû pordjet',
      createDesc: 'Lomez ene espåce di boutaedje et radjoutez on ou sacwants ridants.',
      renameTitle: "Rilomer l' pordjet",
      addFolderTitle: 'Radjouter on ridant',
      namePlaceholder: 'metans Skunkworks',
      foldersLabel: 'Ridants',
      ideaLabel: 'Idêye',
      ideaPlaceholder: 'Di cwè çki ci pordjet la est (såvé dins IDEA.md)',
      ideaGenerate: 'Ahiver ene idêye',
      ideaGenerating: 'Ahivaedje…',
      ideaShuffle: 'Candjî les modeles',
      noFolders: 'Nol ridant radjouté co.',
      addFolder: 'Radjouter on ridant',
      primaryBadge: 'prumioûle',
      removeFolder: 'Rissaetchî',
      create: 'Ahiver',
      menu: 'Accions do pordjet',
      menuRename: 'Rilomer',
      menuAppearance: 'Môde di vey',
      noColor: 'Nole coleur',
      menuAddFolder: 'Radjouter on ridant',
      menuSetActive: 'Mete actif',
      menuDelete: 'Disfacer',
      reveal: "Mostrer dins l' ridant",
      copyPath: "Copyî l' tchimin",
      removeFromSidebar: 'Caxhî del båre di costé',
      createFailed: "Dji n' a nén polou ahiver l' pordjet",
      staleBackend:
        "Metoz a djoû l' cierva OpenAmer po-z ahiver des pordjets — vosse cierva est pus vî ki ciste aplicåcion (Paramètres → Mîses a djoû → Cierva).",
      deleteConfirm:
        "Ça rissaetche li pordjet såvé d' OpenAmer. Les fitchîs, les depots git et les åbes di boutaedje ni sont nén atôtchîs.",
      startWork: 'Noû åbe di boutaedje',
      newWorktreeTitle: 'Noû åbe di boutaedje',
      newWorktreeDesc: "Lomez l' brantche po ci åbe di boutaedje la.",
      branchPlaceholder: 'metans my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Cweri des brantches…',
      baseBranchNone: 'Nole brantche trovêye',
      startWorkFailed: "Dji n' a nén polou ahiver l' åbe di boutaedje",
      convertBranch: 'Cvierser ene brantche…',
      convertBranchTitle: 'Cvierser ene brantche',
      convertBranchDesc: 'Drovi les brantches prinjhes, ou ahiver on åbe di boutaedje po ene brantche libe.',
      convertBranchPlaceholder: 'Cweri des brantches…',
      convertBranchInstead: "Cvierser ene brantche k' egzistêye ddja",
      branchOpenExisting: 'drovi',
      branchSwitchHome: "candjî d' måjhon",
      branchCreateWorktree: 'noû åbe di boutaedje',
      branchesLoading: 'Tcherdjaedje des brantches…',
      noBranches: 'Nole brantche trovêye',
      removeWorktree: "Rissaetchî l' åbe di boutaedje",
      removeWorktreeFailed: "Dji n' a nén polou rissaetchî l' åbe di boutaedje (candjmints nén comités ?)",
      removeWorktreeConfirm:
        "Rissaetchî l' di git (ça disface li ridant d' l' åbe di boutaedje; li brantche dimeure), ou caxhî l' roye del båre di costé et leyî l' åbe di boutaedje so l' disc.",
      removeWorktreeDirty:
        "Ci åbe di boutaedje la a des candjmints nén comités. Rissaetchî l' di foice (ça tape ces candjmints la evoye), ou caxhî l' roye et l' leyî so l' disc.",
      forceRemove: 'Rissaetchî di foice',
      enter: label => `Drovi ${label}`,
      reorder: label => `Riloukî ${label}`,
      toggle: label => `Candjî les sessions ${label}`,
      back: 'Tos les pordjets'
    },
    newSessionIn: label => `Novele session dins ${label}`,
    showMoreIn: (count, label) => `Mostrer ${count} di pus dins ${label}`,
    loading: 'Tcherdjaedje…',
    loadMore: 'Tcherdjî di pus',
    loadCount: step => `Tcherdjî ${step} di pus`,
    row: {
      pin: 'Clåwer',
      unpin: 'Disclåwer',
      copyId: "Copyî l' ID",
      export: 'Sôrti',
      branchFrom: 'Brantche',
      rename: 'Rilomer',
      archive: 'Årtchiver',
      newWindow: 'Noû purnea',
      hideTabBar: "Caxhî l' båre des linets",
      openInNewTab: 'Drovi dins on noû linet',
      openInSplit: 'Drovi e pårtaedje',
      copyIdFailed: "Dji n' a nén polou copyî l' ID del session",
      actionsFor: title => `Accions po ${title}`,
      sessionActions: 'Accions del session',
      sessionRunning: 'Session e rote',
      needsInput: 'I fwait vosse response',
      waitingForAnswer: 'Ratind vosse response',
      finishedUnread: 'Fini — nén léjhou',
      backgroundRunning: "Bouye d' fond e rote",
      handoffOrigin: platform => `Rmåyî di ${platform}`,
      ownedByProfile: profile => `Profil : ${profile}`,
      renamed: 'Rilomé',
      renameFailed: 'Li rilomaedje a fwait berwete',
      renameTitle: "Rilomer l' session",
      renameDesc: "Dinez a ci camaeråde la on tite ki s' ritént. Leyîz vude po netyî.",
      untitledPlaceholder: 'Session sins tite',
      untitledChat: id => `Camaeråde ${id}`,
      ageNow: 'asteure',
      ageDay: 'djoûs',
      ageHour: 'e',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Pus timpe enute',
      yesterday: 'Ayir',
      thisWeek: 'Pus timpe cisse samwinne',
      lastWeek: 'Li samwinne passêye',
      thisMonth: 'Pus timpe ci moes ci'
    }
  },
  composer: {
    message: 'Messaedje',
    wakingProfile: profile => `Dispiertaedje di ${profile}…`,
    placeholderStarting: "Atake d' OpenAmer...",
    placeholderReconnecting: 'Rpolete a OpenAmer…',
    placeholderFollowUp: 'Evoyî on shuvant',
    newSessionPlaceholders: [
      'Cwè çki nos bastixhans ?',
      'Dinez ene bouye a OpenAmer',
      "Cwè çki vos avoz e l' tiesse ?",
      "Discrijhoz çou k' vos avoz dandjî",
      'Cwè çki nos atakans ?',
      "Dimandez çou k' vos vloz",
      'Atakez pa on betch'
    ],
    followUpPlaceholders: [
      'Evoyî on shuvant',
      'Radjouter do context',
      'Rafine li dmande',
      'Cwè shuvant ?',
      'Continouwî',
      'Alez pus lon',
      'Candjî ou continouwî'
    ],
    startVoice: 'Ataker ene dvize di vwès',
    queueMessage: 'Mete li messaedje el cowe',
    steer: "Ristrinde li rote d' asteure",
    stop: 'Arester',
    send: 'Evoyî',
    speaking: 'I cåze',
    transcribing: 'Transcrijhaedje',
    thinking: 'I tuze',
    muted: 'Muté',
    listening: 'I schoûte',
    muteMic: 'Mute li micro',
    unmuteMic: 'Rmète li micro',
    stopListening: "Arester d' schoûter et evoyî",
    stopShort: 'Arester',
    endConversation: "Finer l' dvize di vwès",
    endShort: 'Finer',
    stopDictation: "Arester l' dictêye",
    transcribingDictation: 'Transcrijhaedje del dictêye',
    voiceDictation: 'Dictêye pa vwès',
    speakReplies: 'Líre les responses a hôte vwès',
    stopSpeakingReplies: "Arester d' líre les responses a hôte vwès",
    lookupLoading: 'Cwereye…',
    lookupNoMatches: 'Rén ki va.',
    lookupTry: 'Sayî',
    lookupOr: 'ou',
    commonCommands: 'Comandes corantes',
    hotkeys: 'Rascourcis',
    helpFooter: "drovi l' panai etir · backspace rissaetche",
    commandDescs: {
      '/help': 'djivêye etire des comandes + rascourcis',
      '/clear': 'ataker ene novele session',
      '/resume': 'rprinde ene session di dvant',
      '/details': "controler l' nivea di detay do transcri",
      '/copy': "copyî l' tchuze ou l' dierin messaedje di l' assistant",
      '/quit': "rexhe d' openamer"
    },
    hotkeyDescs: {
      'composer.mention': 'riferer des fitchîs, ridants, urls, git',
      'composer.slash': 'palete di comandes avou /',
      'composer.help': 'ciste aidance rade (disface po rissaetchî)',
      'composer.sendNewline': 'evoyî · Shift+Enter po ene roye di pus',
      'composer.sendQueued': "evoyî l' toû shuvant del cowe",
      'keybinds.openPanel': "tos les rascourcis d' clåvî",
      'composer.cancel': "clôre l' popover · anuler l' rote",
      'composer.history': "fé tourner l' popover / l' istwere"
    },
    attachUrlTitle: 'Atatchî ene URL',
    attachUrlDesc: "OpenAmer irè cweri l' pådje et l' mete come context pol toû d' asteure.",
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: "Metoz l' URL etire, metans ",
    attach: 'Atatchî',
    queued: count => `${count} el cowe`,
    queuedPaused: count => `${count} el cowe — aresté`,
    attachmentOnly: 'Toû avou atatchmint seulemint',
    emptyTurn: 'Toû vude',
    attachments: count => `${count} atatchmint${count === 1 ? '' : 's'}`,
    editingInComposer: "Candjmint dins l' compôzeu",
    editingQueuedInComposer: "Candjmint d' on toû el cowe dins l' compôzeu",
    queueEdit: 'Candjî',
    queueSendNext: 'Shuvant',
    queueSend: 'Evoyî',
    queueDelete: 'Disfacer',
    queueResume: 'Reprinde',
    queueResumeTip: "Aresté pa Stop — reprinde l' evoyaedje des toûs el cowe",
    queueStuckTitle: 'Messaedje el cowe nén evoyî',
    queueStuckBody:
      "On toû el cowe a fwait berwete d' esse evoyî sacwants côps. I est co el cowe — risayîz d' l' evoyî.",
    previewUnavailable: 'Aperçu nén disponibe',
    previewLabel: label => `Aperçu ${label}`,
    couldNotPreview: label => `Dji n' a nén polou fé l' aperçu di ${label}`,
    removeAttachment: label => `Rissaetchî ${label}`,
    dictating: 'Dictaedje',
    preparingAudio: "Preparaedje di l' ôre",
    speakingResponse: 'Response a hôte vwès',
    readingAloud: 'Léjhaedje a hôte vwès',
    themeSuggestions: 'Situdjons di theme do Desktop',
    noMatchingThemes: 'Nol theme ki va.',
    themeTryPre: 'Sayîz ',
    themeTryPost: '.',
    attachLabel: 'Atatchî',
    files: 'Fitchîs…',
    folder: 'Ridant…',
    images: 'Imådjes…',
    pasteImage: 'Coler ene imådje',
    url: 'URL…',
    promptSnippets: 'Bouteures di prompt…',
    tipPre: 'Astuce : tapîz ',
    tipPost: " po riferer des fitchîs e l' roye.",
    snippetsTitle: 'Bouteures di prompt',
    snippetsDesc: "Tchoezixhoz on prompt d' atake po l' taper dins l' compôzeu.",
    dropFiles: 'Tapez des fitchîs po ls atatchî',
    dropSession: 'Tapez po loyî ci camaeråde la',
    snippets: {
      codeReview: {
        label: 'Rivuwe di code',
        description: "Scander l' candjmint d' asteure po des regressions, des cas rovyîs et des tests mancants.",
        text: 'Rivuwîz çou cial po des bugs, des regressions et des tests mancants.'
      },
      implementationPlan: {
        label: "Plane d' exécucion",
        description: "Esboesmint d' ene manire dvant d' atôtchî l' code po k' li dif dimeure cossemé.",
        text: "Fijhoz on plane d' exécucion bref dvant d' candjî l' code."
      },
      explainThis: {
        label: 'Espliker çou cial',
        description: "Espliker comint l' code tchoezi boute et loyî ås fitchîs clés.",
        text: "Esplikîz m' comint çou cial boute et mostrez m' les fitchîs clés."
      }
    },
    promptLab: {
      title: 'Lab di prompts',
      description: 'Cweri, fougnî pa sudjet, ou schaper vos prôpes prompts.',
      searchPlaceholder: 'Trover des prompts',
      saved: 'Prompts schapés',
      savedEmpty: 'Co nou prompt schapé',
      topicsTitle: 'Sudjets',
      showLess: 'Mostrer moens',
      showMore: 'Mostrer pus',
      filterAll: 'Tos',
      filterCore: 'OpenAmer',
      filterOwn: 'Mes',
      empty: 'Nou prompt ki correspond',
      emptyHint: "Tchoezi èn ôte sudjet ou vudî l' cweraedje.",
      newPrompt: 'Novea prompt',
      newPromptTitle: 'Tite',
      newPromptBody: 'Texte do prompt avou [plaeces di rimplaedje]',
      savePrompt: "Schaper l' prompt",
      cancelPrompt: 'Rinoncî',
      bookmark: "Mete l' prompt e favoris",
      unsavePrompt: "Oster l' favori",
      removePrompt: "Disfacer l' prompt",
      suggestedByCore: 'Sugeré pa OpenAmer',
      createdByYou: 'Fwait pa vos',
      insertHint: "so on prompt l' mete dins l' compôzeu",
      topics: {
        analyze: 'Analijhî',
        ask: 'Dmandî',
        assist: 'Aidî',
        followUp: 'Suivi',
        code: 'Côde',
        create: 'Féî',
        edit: 'Modifî',
        learn: 'Aprî',
        optimize: 'Optimizî',
        personalize: 'Personnalizî',
        prepare: 'Prépôrî',
        troubleshoot: 'Diagnostiquer'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "Compare l'analyse aidîe par l'IA et l'analyse manuale po [but] : les fôrces, les angles morts, et qué methode l'avece pol cas.",
          title: "Compare l'IA et l'analyse manuale"
        },
        'compare-options': {
          body: 'Lijst les avantaiges et les désavantaiges de [Option A] et [Option B] po [projet] sur les mêmes critères, puis enOwete ene avec la råzon.',
          title: 'Pèse les options A et B'
        },
        'compare-history': {
          body: "Compare comment [projets ou approches] ont performé sur [période] et tire les leçons qui s'appliquent encore.",
          title: 'Compare les performances passéyes'
        },
        'summarize-differences': {
          body: "Fais on résumé des diffrences clés entre [outil 1] et [outil 2] po [cas d'usage] dins on tablå : capacité, coût, effôrt, risque.",
          title: 'Résume les diffrences des outils'
        },
        'root-cause': {
          body: 'Analyse [symptôme] et sépare la cause racine des effets de bord. Po chaque hypothèse, nome le test qui la rendrait fausse.',
          title: 'Sépare la cause et le symptôme'
        },
        'measure-claim': {
          body: 'Mô assertion est [assertion]. Défini la mesure exacte qui la prouverait ou la réfuterait, puis lance-la et rapporte le nombre.',
          title: 'Transforme une assertion en mesure'
        },
        'clarify-scope': {
          body: "Avant d'implémenter [tâche], dmandî-m' les cinq questions dont les réponses changeraient le plå design.",
          title: 'Clarifie avant de batî'
        },
        'challenge-assumptions': {
          body: 'Lijst totes les supôzitions que ce plan fai sus [area]. Marque cels qui sont vérifiés et cels qui sont de simples supôzitions.',
          title: 'Expose les supôzitions cachées'
        },
        'whats-missing': {
          body: "Qu'este ki manque ici pour dire que [goal] est fait ? Nomme séparément les manques de preuves, de tests, de docs et de gestion des erreurs.",
          title: "Qu'este ki manque encore"
        },
        'decision-record': {
          body: "Écris ene note de décision courte pour [decision] : contexte, options considérées, choix, conséquences et ce qui l'inverserait.",
          title: 'Écris ene note de décision'
        },
        'second-opinion': {
          body: "Agis comme ene rewalisatrice sceptique de [plan or code]. Où est-ce que tu paries qu'il cassera en premier, et qu'este que c'est la protection la moins coûteuse ?",
          title: 'Prends ene deuxième avis'
        },
        'plan-my-day': {
          body: "Trie les travaux en cours dans ce projet par impact et prends les trois choses que j'dois faire aujourd'hui, avec la raison de chacune.",
          title: 'Planifie ma journée'
        },
        'summarize-thread': {
          body: 'Fais ene résumé de cete conversation : décisions prises, questions en cours et ce qui arrive après. Reste en dessous de 150 mots.',
          title: 'Fais ene résumé de ce fil'
        },
        'draft-reply': {
          body: "Prépare ene réponse à [message] dins mon style : courte, factuelle, sans remplissage. Nomme la seule chose qu'il me faut encore d'eux.",
          title: 'Prépare ene réponse'
        },
        checklist: {
          body: 'Transforme [goal] en ene liste ordonnée avec ene étape de vérification par point, afin que rien ne puisse être marqué fait sans preuve.',
          title: 'Transforme ça en ene liste'
        },
        'meeting-notes': {
          body: 'Transforme ces notes en actions avec un responsable et une étape suivante, puis liste ce qui est encore indécidé.',
          title: 'Notes en actions'
        },
        'resume-work': {
          body: "Lis l'état actuel de ce projet et dis-m'i exactement où on s'est arrêtés, ce qui est vérifié et la seule étape suivante.",
          title: "Reprends où on s'est arrêtés"
        },
        'find-open-todos': {
          body: 'Cherche dans ce projet TODO, FIXME et des chemins de code à moitié faits, puis classe-les par risque si on les laisse de côté.',
          title: 'Trouve les fins en suspens'
        },
        'recap-session': {
          body: 'Fais le récap de la dernière session sur [topic] : ce qui a changé sur le disque, ce qui a seulement été affirmé et ce qui demande encore une preuve.',
          title: 'Fais le récap de la dernière session'
        },
        'catch-up-changes': {
          body: "Montre-m'i ce qui a changé dans ce dépôt depuis [date or commit] et sépare les changements de comportement des refactorisations et du formatage.",
          title: 'Rattraper LES chanjemens'
        },
        'restore-context': {
          body: "Reconstruire mo contexte pou [task] d'après l'repo et LES notes : tcha qu'i fwait, komen on l'teste, et ont qu'i plante d'habitude.",
          title: 'Restorer mo contexte'
        },
        'code-review': {
          body: "Révîzer l'chanjement actuel pou LES régressions, LES cas limites oublîs et LES tests manquants. Rapportî LES rèsultats par sévérité, avek l'fichî et LA lînje.",
          title: 'Révîzion di code'
        },
        'implementation-plan': {
          body: "Ecrîre on plan d'implémentation court avant di touchî au code : fichîs, ordr di LES chanjements, risques, et komen on vérîfe tchaque étape.",
          title: "Plan d'implémentation"
        },
        'explain-this': {
          body: "Explîquer komen tcha fwait et m'indîquer LES fichîs clés : point d'entrée, flux di données, et LA partie pa ovîye.",
          title: "Explîquer tcha l'code"
        },
        'write-tests': {
          body: "Ecrîre LES tests qu'i manquent pou tcha l'chanjement, incluss on test qui faille avant l'correcion. LES lâncer et m'moustrer l'rèsultat.",
          title: 'Ecrîre LES tests manquants'
        },
        'find-bug': {
          body: "Trover poukî [symptom] arrive. Formî on seule ypothèse a la fwa, LA prouver ou LA tuer avek on mèsure, et sélon tcha chanjî l'code.",
          title: "Trover l'bug"
        },
        'tighten-diff': {
          body: "Réduîre tcha l'chanjement au mînme diff qui rèsout l'probleme. Lister tcha qu'on lèsse d'fôre et poukî.",
          title: "Gardî l'diff pti"
        },
        'scaffold-feature': {
          body: "Scaffolder [feature] di bout en bout : modele di données, point d'entrée, tests et docs. Nommer tchaque fichî créé.",
          title: 'Scaffolder on feature'
        },
        'write-readme': {
          body: "Ecrîre on README pou tcha l'projet : tcha qu'i fwait, komen l'lâncer, komen vérîfe qu'i fwait, et LES limites connues.",
          title: "Ecrîre l'README"
        },
        'api-endpoint': {
          body: "Ajouter on endpoint pou [resource] : route, validation, cas d'erreur et on test par cas. Suivî LES patterns existants.",
          title: 'Ajouter on endpoint'
        },
        'ui-component': {
          body: "Construîre [component] avek LES primitives existantes : états pou l'chargement, vîd, erreur et plîn, plus l'accès clavier.",
          title: 'Construîre on composant UI'
        },
        'sample-data': {
          body: "Générer des données d'échantillon réalistes pou [entity] : 20 lîgnes qui moustrent LES cas limites qu'LA UI dolt survîvre.",
          title: "Générer des données d'échantillon"
        },
        'rename-across': {
          body: "Rinommer [old name] en [new name] partout oú i est uzé, inclous tests, docs et config. Mostrer la liste avant d'éditer.",
          title: "Rinommer dins tout l'code"
        },
        'extract-function': {
          body: "Estrayre [block] dins one fonksyon nommée ave on test. Garder l'comportement idêntik et spliker pofquoi l'nom est bon.",
          title: 'Estrayre one fonksyon'
        },
        'migrate-api': {
          body: 'Migrer [call site] vers [new API]. Lister tchaque diférence di comportement et covrer each one ave on test.',
          title: "Migrer vers l'nouvele API"
        },
        'update-deps': {
          body: "Mettre [dependency] a jour vers la version compatible la pus résene, courre les checks, et raporter tchaque breakage ave l'diff ki l'a réparé.",
          title: 'Mettre les dépendances a jour'
        },
        'format-pass': {
          body: "Courre l'formateur su [path] com on commit séparé pofkoi l'prochain vrai tchanjement soye lisible. Prouver ki l'diff n'est k' d'formating.",
          title: "Passage d'formateur sélon"
        },
        'tour-codebase': {
          body: "Donner-me on tour di l'code : les cinc fiches ki l'splikent l'pus, dins l'bon ordure, ave one phrase tchaque.",
          title: "Tour di l'code"
        },
        'teach-concept': {
          body: 'Enseignez-me [concept] a partir di tchaque ki dja säy di [related thing], ave on exemple pratik et on piége.',
          title: "Enseignez-me l'concept"
        },
        'trace-dataflow': {
          body: "Tracer [value] depwè ki l'entre dins l'système djusqu'oú i est storé et rendû. Nommer tchaque saut par fiche et fonksyon.",
          title: "Tracer l'flux di données"
        },
        'quiz-me': {
          body: "Faire-me on quiz su [topic] ave cinc questions ki divinént pus dificiles, pu spliker cells ki j'ai ratées.",
          title: 'Quiz-me'
        },
        'reading-list': {
          body: "Donner-me one courte liste di l'lecture su [topic] : sources primaires d'abord, pofkoi tchaque one splike et tchaque one n'splike pas.",
          title: "Curater one liste di l'lecture"
        },
        'profile-hotpath': {
          body: "Profiler [path or function] et nommer les trwa costs l'pus tos ave des tchimbers. N'tchanjer rîen djusqu'a tchaque mesure est repitée.",
          title: "Profiler l'chemin tchaud"
        },
        'reduce-tokens': {
          body: "Diminuer l'cost di tokens di [prompt or request] di moité sans perdr les parties ki tchanjent l'réponse. Mostrer l'avant et l'apres.",
          title: "Réduire l'cost di tokens"
        },
        'cache-plan': {
          body: "Desiner l'cache pof [call] : clé, invalidation, riske di staleness et l'test ki prouve k'one lecture stale n'pout pas arrive.",
          title: 'Ajout ey on cache'
        },
        'query-tuning': {
          body: "Fait [query] pus vite et montre li plan d'ovant et d'après. Si li plan ne chane nén, dis le et arrête-toi.",
          title: 'Régl ey li requête'
        },
        'bundle-size': {
          body: 'Explique çou qui a fait grossi [bundle] di [size] et ote le sans changer li comportement. Prouve li différence de taille.',
          title: 'Réduss li bundle'
        },
        'set-tone': {
          body: "Ci n' est pus on, réponds en [tone, p. ex. blunt et court]. Laisse li code et li commits en anglais.",
          title: 'Mette li ton'
        },
        'set-format': {
          body: "Réponds avec li résultat d'abord, puis troes lignes d'appuiat max. Pas d' préambule, pas de résumé a la fin.",
          title: 'Mette li format de réponse'
        },
        'define-boundaries': {
          body: "Souviens toi de ces règles pour ce projet-ci : tosut [do this], jamays [do that]. Applique-les sans d'mander encore.",
          title: "Définie ce qu'il faut faire et ce qu'il faut nén faire"
        },
        'remember-context': {
          body: "Sauve ce-ci comme contnu permanent : [fact]. Utilise-le dans les sessions futures sans d'mander.",
          title: 'Souviens toi de ce contnu'
        },
        'explain-my-style': {
          body: "Lis mes derniers messages et décris mon style de travail en cinq points, puis dis moi ce que tu devrais changer pour m'adapter.",
          title: 'Lis mon style'
        },
        'release-checklist': {
          body: 'Écris li check-list de la sortie pour [version] : ce qui est vérifié, ce qui sort, ce qui est annoncé, et le déclencheur de retour en arrière.',
          title: 'Check-list de la sortie'
        },
        'migration-plan': {
          body: "Écris li plan de migration pour [change] : l'ordre des étapes, ce qui peut tourner deux fois sans problème, et comment vérifier chaque étape.",
          title: 'Plan de migration'
        },
        'test-plan': {
          body: 'Écris li plan de test pour [feature] : les cas qui comptent, un test par cas, et celui que tu écrirais en premier.',
          title: 'Plan de test'
        },
        'risk-register': {
          body: "Liste les risques de [plan] avec la probabilité, l'impact et le signal le pus bon marché pour chaque.",
          title: 'Registre des risques'
        },
        'rollback-plan': {
          body: 'Écris li plan de retour en arrière pour [change] : les étapes exactes pour revenir, les données à garder, et comment prouver que li retour a marché.',
          title: 'Plan de retour en arrière'
        },
        'debug-repro': {
          body: "Bastixhoz l' pus ptite riproduccion di [bug] et mostrez k' ele fwait dfåt. Nén d' coridjaedje divant k' li riproduccion soeye fiyåve.",
          title: 'Bastixhoz ene riproduccion'
        },
        'read-stacktrace': {
          body: "Lijhoz cisse trace di pîle ci, dinez l' no do prumî cåde ki nos apårte, et dijhoz dins ké etat ki l' code esteut adon.",
          title: "Lijhoz l' trace di pîle"
        },
        'flaky-test': {
          body: "Cweroxhoz pocwè [test] est nén fiyåve: est ç' li timigne, on etat comon ou l' evironmint? Dinez les prouves, pu coridjîz l' cåze.",
          title: 'Domtez on test nén fiyåve'
        },
        'env-diff': {
          body: "Comparez l' evironmint la k' [thing] boute avou l' ci la k' i fwait dfåt: versions, tchmins, variåves d' evironmint, droets d' accès.",
          title: 'Comparez les evironmints'
        },
        'recover-state': {
          body: "Cist etat ci est cassé: [symptom]. Determinez çou ki dmeure co etir, fijhoz endè ene såvrité, pu reparez avou on pas verificåve après l' ôte.",
          title: 'Rapexhîz on etat cassé'
        }
      }
    }
  },
  statusStack: {
    agents: 'Adjints',
    background: count => `${count} e fond`,
    subagents: count => `${count} dzo-agent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Bouyes ${done}/${total}`,
    running: 'E rote',
    stop: 'Arester',
    dismiss: 'Rissaetchî',
    exit: code => `rexhe ${code}`,
    coding: {
      title: 'Åbe di boutaedje',
      noBranch: 'Nole brantche',
      detached: 'dislaxhî',
      clean: 'Netyî',
      changed: count => `${count} candjîs`,
      ahead: count => `${count} di dvant`,
      behind: count => `${count} di dzo`,
      review: 'Rivuwe',
      close: 'Clôre',
      openChanges: 'Drovi les candjmints',
      openFile: "Drovi l' fitchî",
      stage: 'Indecser',
      unstage: 'Disindecser',
      stageAll: 'Indecser tot',
      viewAsTree: 'Vey come åbe',
      viewAsList: 'Vey come djivêye',
      revert: 'Rimete',
      revertAll: 'Rimete tot',
      revertConfirm:
        "Tapez evoye les candjmints di ci fitchî la et l' rimete a l' eståt comité ? On n' el pout nén rfé.",
      revertAllConfirm:
        "Tapez evoye tos les candjmints et rimete les fitchîs a l' eståt comité ? On n' el pout nén rfé.",
      staged: 'Indecsé',
      noChanges: 'Nol candjmint',
      notRepo: 'Nén on depot git',
      noDiff: 'Nol dif a mostrer',
      scopeUncommitted: 'Nén comité',
      scopeBranch: 'Brantche',
      scopeLastTurn: 'Dierin toû',
      commit: 'Comiter',
      commitAndPush: 'Comiter et pusshî',
      commitPlaceholder: 'Messaedje (⌘↵ po comiter)',
      generateCommitMessage: "Ahiver on messaedje d' comite",
      stopGenerating: "Arester d' ahiver",
      createPr: 'Ahiver ene PR',
      openPr: "Drovi l' PR",
      ghMissing: "Astalez l' CLI GitHub (gh) et elodjîz vos po drovi des PRs",
      agentShip: "Dimander a OpenAmer d' drovi l' PR",
      agentShipPrompt:
        "Rivuwîz les candjmints d' asteure, comitez les avou on messaedje conventional-commit clair, pusshîz l' brantche et drovîz ene pull request.",
      newBranch: 'Novele brantche',
      branchOffFrom: base => `Novele brantche a pårti d' ${base}`,
      switchTo: branch => `Passer a ${branch}`,
      switchFailed: branch => `Dji n' a nén polou passer a ${branch}`,
      worktrees: 'Åbes di boutaedje'
    }
  },
  updates: {
    stages: {
      idle: 'Preparaedje…',
      prepare: 'Preparaedje…',
      fetch: 'Aberwetaedje…',
      pull: 'Cåzu fwait…',
      pydeps: 'Finixaedje…',
      update: "Mîse a djoû d' OpenAmer…",
      rebuild: "Rbastixhaedje di l' aplicåcion Desktop…",
      restart: "Ridispiertaedje d' OpenAmer…",
      done: 'Mîse a djoû fwaite',
      manual: 'Mete a djoû di vosse terminå',
      guiSkew: "Mete a djoû l' aplicåcion Desktop",
      error: 'Mîse a djoû arestêye'
    },
    checking: 'Cwereye di mîses a djoû…',
    checkFailedTitle: "Dji n' a nén polou verifyî les mîses a djoû",
    tryAgain: 'Risayî',
    notAvailableTitle: 'Mîse a djoû nén disponibe',
    unsupportedMessage: "Cisse modêye d' OpenAmer ni s' pout nén mete a djoû d' å dvins d' l' aplicåcion.",
    connectionRetry: 'Verifyîz vosse conectaedje et risayîz.',
    latestBody: "Vos estoz so l' dierinne modêye.",
    latestBodyBackend: "Li cierva est so l' dierinne modêye.",
    allSetTitle: 'Tot est pres',
    availableTitle: 'Novele mîse a djoû disponibe',
    availableBody: "Ene novele modêye d' OpenAmer est presse a astaler.",
    availableTitleBackend: 'Mîse a djoû do cierva disponibe',
    availableBodyBackend: 'Ene pus novele modêye do cierva OpenAmer conecté est presse a astaler.',
    availableBodyNoChangelog:
      "Ene pus novele modêye est presse. Les notes di modêye ni sont nén disponibles po cisse sôrteye d' astalaedje la.",
    updateNow: 'Mete a djoû asteure',
    maybeLater: 'Kécfeye pus tård',
    moreChanges: count => `+ ${count} candjmint${count === 1 ? '' : 's'} di pus ratroplés.`,
    manualTitle: 'Mete a djoû di vosse terminå',
    manualBody:
      "Vos avoz astalé OpenAmer del roye di comande, don les mîses a djoû s' fjhèt drola ossu. Coloz çou cial dins vosse terminå :",
    manualPickedUp: "OpenAmer prindrè l' novele modêye al prôpès côp k' vos l' enondroz.",
    guiSkewTitle: "Mete a djoû l' aplicåcion Desktop",
    guiSkewBody:
      "Li cierva a stî metou a djoû, mins l' pacaedje di ciste aplicåcion Desktop n' a nén candjî. Metoz a djoû ou rastalez l' aplicåcion Desktop OpenAmer (vosse AppImage / .deb / .rpm) po k' i soeye aler.",
    copy: 'Copyî',
    copied: 'Copié',
    done: 'Fwait',
    applyingBody:
      "Li môde di mîse a djoû d' OpenAmer prind s' prôpe purnea et rdrovi OpenAmer otomaticmint cwand c' est fwait. N' ridrovîz nén OpenAmer vos-minme tins del mîse a djoû.",
    applyingBodyBackend:
      'Li cierva do lon aplike li mîse a djoû et rdipiyrè. OpenAmer si rconecte otomaticmint cwand i rvint.',
    applyingClose: 'Ci purnea cial si clôrè tins del mîse a djoû, pu OpenAmer si rdrovrè tot seu.',
    errorTitle: "Li mîse a djoû n' a nén fini",
    errorBody: "Nén d' poenne — rén n' a stî pierdou. Vos ploz risayî asteure.",
    notNow: 'Nén asteure',
    applyStatus: {
      preparing: 'Mîse a djoû do cierva…',
      pulling: "Cierva ki s' mete a djoû…",
      restarting: "Cierva ki rdipiye po tcherdjî l' mîse a djoû…",
      notAvailable: 'Mîse a djoû nén disponibe po ci cierva la.',
      failed: 'Li mîse a djoû do cierva a fwait berwete.',
      noReturn: "Li cierva n' a nén rivnou e rote. Li mîse a djoû n' a motoit nén fini — verifyîz l' machine do cierva."
    },
    appErrors: {
      updateLocked:
        "Mîse a djoû anulêye : on ôte purnea OpenAmer ou on terminå ki enonde openamer tént ci astalaedje la drovou. Clôrez l' et risayîz.",
      updateFailed: "Li mîse a djoû n' a nén fini. Nén d' poenne — rén n' a stî pierdou. Vos ploz risayî asteure."
    }
  },
  install: {
    stageStates: {
      pending: 'Ratind',
      running: 'Astalaedje',
      succeeded: 'Fwait',
      skipped: 'Passé houte',
      failed: 'Berwete'
    },
    oneTimeTitle: "OpenAmer a dandjî d' ene astalaedje on côp",
    unsupportedDesc: platform =>
      `L' astalaedje otomatike å prumî enondaedje n' est nén co disponibe so ${platform}. Drovîz l' Terminå et enondez l' comande pa dzo, pu rlancîz ciste aplicåcion. Les enondaedjes d' après passèt houte di cisse paze la.`,
    installCommand: "Comande d' astalaedje",
    copyCommand: "Copyî l' comande",
    viewDocs: "Vey les documints d' astalaedje",
    installTo: "S' astele dins",
    retryAfterRun: "Dji l' a enondé -- risayî",
    setupChoiceTitle: 'Configurer OpenAmer Desktop',
    setupChoiceDesc:
      'Conectez ciste aplicåcion a on passerel OpenAmer ki vos enondez ddja, ou astalez OpenAmer do cial so cist ordinateur.',
    connectExistingTitle: 'Conecter a on OpenAmer ki egzistêye ddja',
    connectExistingShort: "Conecter çou k' egzistêye",
    connectExistingDesc:
      "Eployî on cierva do lon avou on token di session ou l' elodjaedje å naveu. Nol astalaedje do cial ni comince.",
    installLocalTitle: 'Astaler OpenAmer do cial',
    installLocalDesc: "Aberweter OpenAmer, ahiver si environmint Python et enonder l' cierva so cist ordinateur.",
    localStartUnavailable: "L' astalaedje do cial n' a nén polou ataker. Ridispiyîz OpenAmer Desktop et risayîz.",
    remoteSetupTitle: 'Conecter a on OpenAmer ki egzistêye ddja',
    remoteSetupDesc:
      "Intrez l' URL di vosse passerel. OpenAmer Desktop dicrocrè s' i fåt on token ou l' elodjaedje å naveu.",
    remoteUrlTitle: 'URL do passerel',
    remoteUrlDesc: "Eployîz l' URL di båze do passerel OpenAmer, avou https:// cwand c' est do lon.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: "Discrocaedje di l' otintifiaedje do passerel...",
    probeError: "Dji n' a nén polou atôtchî ci passerel OpenAmer la.",
    identityProvider: "vosse forneuse d' idintité",
    authTitle: 'Otintifiaedje',
    authNeedsOauth: provider => `Elodjîz vos avou ${provider} dvant d' sayî ci passerel la.`,
    authSignedIn: "L' elodjaedje å naveu est fwait.",
    connected: 'Conecté',
    signIn: "S' elodjî",
    signInWith: provider => `S' elodjî avou ${provider}`,
    enterUrlFirst: "Intrez d' ene prumî ene URL di passerel.",
    signInIncomplete: "Li purnea d' elodjaedje s' a clôs dvant k' l' otintifiaedje soeye fwait.",
    tokenTitle: 'Token di session',
    tokenDesc: "Coloz l' token di session do fitchî .env do passerel do lon.",
    pasteSessionToken: "Coler l' token di session",
    incompleteSignInTest: "Elodjîz vos dvant d' sayî ci passerel la k' eploye OAuth.",
    incompleteTokenTest: "Intrez on token di session dvant d' sayî ci passerel la.",
    testConnection: "Sayî l' conectaedje",
    testSucceeded: (baseUrl, version) => `Conecté a ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Apliker et rconecter',
    backToSetup: 'Erî',
    failedTitle: "L' astalaedje a fwait berwete",
    settingUpTitle: "Configuraedje d' OpenAmer Agent",
    finishingTitle: 'Finixaedje',
    failedDesc:
      "Ene des pazes d' astalaedje a fwait berwete. So Windows, ça pout ariver si èn ôte CLI OpenAmer ou ene ôte instance Desktop rote. Arestez totes les instances OpenAmer k' i gn a, pu risayîz. Verifyîz les detays pa dzo ou l' djouwå do Desktop po l' transcri etir.",
    activeDesc:
      "C' est ene config on côp. L' astaleu d' OpenAmer aberwete des depindances et configure vosse machine. Les enondaedjes d' après passèt houte di cisse paze la.",
    progress: (completed, total) => `${completed} so ${total} pazes finiyes`,
    currentStage: stage => ` -- asteure : ${stage}`,
    fetchingManifest: "Aberwetaedje do manifeste d' astalaedje...",
    error: 'Aroke',
    hideOutput: "Caxhî l' sôrteye di l' astaleu",
    showOutput: "Mostrer l' sôrteye di l' astaleu",
    lines: count => `${count} roye${count === 1 ? '' : 's'}`,
    noOutput: 'Nole sôrteye co.',
    cancelling: 'Anulaedje...',
    cancelInstall: "Anuler l' astalaedje",
    transcriptSaved: 'Transcri etir såvé dins',
    copiedOutput: 'Copié !',
    copyOutput: "Copyî l' sôrteye",
    reloadRetry: 'Ritchdjî et risayî'
  },
  onboarding: {
    headerTitle: 'Configurans OpenAmer Agent por vos',
    headerDesc: "Conectez ene forneuse di modele po-z ataker a cåzer. Pupårt des tchuzes ni dmande k' on clitch.",
    preparingInstall: "OpenAmer finixh d' astaler. Ça prind d' åbitude moens d' ene munute å prumî enondaedje.",
    starting: "Atake d' OpenAmer…",
    lookingUpProviders: 'Cwereye des forneuses...',
    collapse: 'Raplatî',
    otherProviders: 'Ôtès forneuses',
    haveApiKey: "Dj' a ddja ene clé API",
    chooseLater: 'Dji tchoezirè ene forneuse pus tård',
    recommended: 'Consyî',
    connected: 'Conecté',
    featuredPitch: 'On abounmint, 300+ modeles di dvant — li manire consyî po-z eployî OpenAmer',
    fireworksPitch: 'API di modele direk — modeles di dvant ostés pa Fireworks',
    openRouterPitch: 'Ene clé, cints di modeles — on bon adroet',
    apiKeyOptions: {
      fireworks: {
        short: 'API di modele direk',
        description: 'Accès direk ås modeles ostés pa Fireworks AI.'
      },
      openrouter: {
        short: 'ene clé, bråmint des modeles',
        description: 'Ostêye cints di modeles padrî ene seule clé. Bon adroet po les novelès astalaedjes.'
      },
      openai: {
        short: 'Modeles di classe GPT',
        description: 'Accès direk ås modeles OpenAI.'
      },
      gemini: {
        short: 'Modeles Gemini',
        description: 'Accès direk ås modeles Google Gemini.'
      },
      xai: {
        short: 'Modeles Grok',
        description: 'Accès direk ås modeles xAI Grok.'
      },
      local: {
        short: 'acoyî lu-minme',
        description:
          'Abrokîz OpenAmer a on pont compatibe OpenAI do cial ou acoyî lu-minme (vLLM, llama.cpp, Ollama, evd.).'
      }
    },
    backToSignIn: 'Erî å lodjaedje',
    getKey: 'Atraper ene clé',
    replaceCurrent: "Replaecyî l' valixhe d' asteure",
    pasteApiKey: "Coler l' clé API",
    localApiKeyPlaceholder: 'Clé API (facultatif — seulmint si vosse pont endè dmande ene)',
    couldNotSave: "Dji n' a nén polou såver l' scret.",
    connecting: 'Conectaedje',
    update: 'Mete a djoû',
    flowSubtitles: {
      pkce: "Drovi vosse naveu po s' elodjî, pu continouwer cial",
      device_code: 'Drovi ene pådje di verifiaedje dins vosse naveu — OpenAmer si rconecte otomaticmint',
      external: 'Elodjîz vos on côp dins vosse terminå, pu rivnoz å camaeråde'
    },
    startingSignIn: provider => `Atake di l' elodjaedje po ${provider}...`,
    verifyingCode: provider => `Verifyaedje di vosse code avou ${provider}...`,
    connectedProvider: provider => `${provider} conecté`,
    connectedPicking: provider => `${provider} conecté. Tchuze d' on modele d' adroet...`,
    signInFailed: "L' elodjaedje a fwait berwete. Risayîz.",
    pickDifferentProvider: 'Tchoezi ene ôte forneuse',
    signInWith: provider => `S' elodjî avou ${provider}`,
    openedBrowser: provider => `Nos avans drovu ${provider} dins vosse naveu.`,
    authorizeThere: 'Otorijhîz OpenAmer drola.',
    copyAuthCode: "Copyîz l' code d' otorijhaedje et l' coler pa dzo.",
    pasteAuthCode: "Coler l' code d' otorijhaedje",
    reopenAuthPage: "Rdrovi l' pådje d' otorijhaedje",
    autoBrowser: provider =>
      `Nos avans drovu ${provider} dins vosse naveu. Otorijhîz OpenAmer drola et vos seroz conecté otomaticmint — rén a copyî ni a coler.`,
    reopenSignInPage: "Rdrovi l' pådje d' elodjaedje",
    waitingAuthorize: "Ratind k' vos otorijhîxhe...",
    externalPending: provider =>
      `${provider} si elodje pa si prôpe CLI. Enondez cisse comande la dins on terminå, pu rivnoz et tchoezixhoz « Dji m' a elodjî » :`,
    signedIn: "Dji m' a elodjî",
    deviceCodeOpened: provider => `Nos avans drovu ${provider} dins vosse naveu. Intrez ci code cial drola :`,
    reopenVerification: "Rdrovi l' pådje di verifiaedje",
    copy: 'Copyî',
    defaultModel: "Modele d' adroet",
    freeTier: 'Nivea gratis',
    pro: 'Profecionel',
    free: 'Gratis',
    price: (input, output) => `${input} intrêye / ${output} sôrteye pa Mtok`,
    change: 'Candjî',
    startChatting: 'Cominci',
    docs: provider => `Documints ${provider}`
  },
  modelPicker: {
    title: "Candjî d' modele",
    current: 'asteure :',
    unknown: '(nén cnoxhou)',
    search: 'Filtri les forneuses et les modeles...',
    noModels: 'Nol modele trové.',
    addProvider: 'Radjouter ene forneuse',
    loadFailed: "Dji n' a nén polou tcherdjî les modeles",
    noAuthenticatedProviders: 'Nole forneuse otintifiyeye.',
    pro: 'Profecionel',
    proNeedsSubscription: 'Les modeles Pro ni dmandèt on abounmint OpenAmer payî.',
    free: 'Gratis',
    freeTier: 'Nivea gratis',
    priceTitle: "Pris d' intrêye / sôrteye pa miyon d' tokens",
    wasPrice: 'esteut'
  },
  modelVisibility: {
    title: 'Modeles',
    search: 'Cweri des modeles',
    noAuthenticatedProviders: 'Nole forneuse otintifiyeye.',
    addProvider: 'Radjouter ene forneuse…'
  },
  shell: {
    windowControls: 'Controles del purnea',
    paneControls: 'Controles do panai',
    appControls: "Controles di l' aplicåcion",
    modelMenu: {
      search: 'Cweri des modeles',
      noModels: 'Nol modele trové',
      editModels: 'Candjî les modeles…',
      refreshModels: 'Rafrahechi les modeles',
      fast: 'Rade'
    },
    modelOptions: {
      noOptions: 'Nole tchuze po ci modele la',
      options: 'Tchuzes',
      thinking: 'Tuzaedje',
      fast: 'Rade',
      effort: 'Efort',
      minimal: 'Minimom',
      low: 'Bas',
      medium: 'Moyén',
      high: 'Hôt',
      xhigh: 'Foirt hôt',
      max: 'Maximom',
      ultra: 'Foirt avancî',
      updateFailed: 'Li mîse a djoû del tchuze do modele a fwait berwete',
      fastFailed: 'Li mîse a djoû do môde rade a fwait berwete'
    },
    gatewayMenu: {
      gateway: 'Passerel',
      connected: 'Conecté',
      connecting: 'Conectaedje',
      offline: 'Sins rantche',
      inferenceReady: 'Infierince presse',
      inferenceNotReady: 'Infierince nén presse',
      checkingInference: "Verifyaedje di l' infierince",
      disconnected: 'Disconecté',
      openSystem: "Drovi l' panai do sistinme",
      connection: label => `Conectaedje : ${label}`,
      recentActivity: 'Activité dierinne',
      viewAllLogs: 'Vey tos les djouwås →',
      messagingPlatforms: 'Platfômes di messaedjes'
    },
    approvalMode: {
      title: "Môde d' approbåcion",
      ariaLabel: mode => `Môde d' approbåcion : ${mode}`,
      manual: 'Al mwin',
      manualDescription: "Dimander dvant les accions k' ont dandjî d' approbåcion",
      smart: 'Sûti',
      smartDescription: 'Sayî les accions otomaticmint et dmander cwand i fåt',
      off: 'Nén metou',
      offDescription: "Bouter sins dmande d' approbåcion"
    },
    statusbar: {
      unknown: 'nén cnoxhou',
      restart: 'ridispiyî',
      update: 'mete a djoû',
      updateInProgress: 'Mîse a djoû e rote',
      commitsBehind: (count, branch) => `${count} comite${count === 1 ? '' : 's'} di dzo ${branch}`,
      desktopVersion: version => `OpenAmer Bureau v${version}`,
      backendVersion: version => `Cierva v${version}`,
      clientLabel: version => `cliyin v${version}`,
      connectionSsh: host => `SSH : ${host}`,
      connectionRemote: host => `Do lon : ${host}`,
      connectionCloud: host => `Cloud : ${host}`,
      connectionCloudTooltip: host => `Conecté a OpenAmer Cloud so ${host} · clitchîz po manedjî`,
      connectionSshTooltip: host => `Conecté pa SSH a ${host} · clitchîz po manedjî`,
      connectionRemoteTooltip: host => `Conecté å cierva do lon ${host} · clitchîz po manedjî`,
      backendLabel: version => `cierva v${version}`,
      commit: sha => `comite ${sha}`,
      branch: branch => `brantche ${branch}`,
      closeCommandCenter: "Clôre l' cinte di comandes",
      openCommandCenter: "Drovi l' cinte di comandes",
      showTerminal: "Mostrer l' terminå",
      hideTerminal: "Caxhî l' terminå",
      gateway: 'Passerel',
      gatewayReady: 'pres',
      gatewayNeedsSetup: 'i fåt configurer',
      gatewayChecking: 'verifyaedje',
      gatewayConnecting: 'conectaedje',
      gatewayOffline: 'sins rantche',
      gatewayRestarting: 'ridispiertaedje…',
      gatewayTitle: "Eståt do passerel d' infierince OpenAmer",
      agents: 'Adjints',
      closeAgents: 'Clôre les agents',
      openAgents: 'Drovi les agents',
      subagents: count => `${count} dzo-agent${count === 1 ? '' : 's'}`,
      failed: count => `${count} berwetes`,
      running: count => `${count} e rote`,
      cron: 'Planifiaedje',
      openCron: 'Drovi les bouyes cron',
      webhooks: 'Crocs waibe',
      openWebhooks: 'Drovi les webhooks',
      starmap: 'Grafe di memwere',
      openStarmap: "Drovi l' grafe di memwere",
      turnRunning: 'E rote',
      currentTurnElapsed: "Tins passê do toû d' asteure",
      contextUsage: 'Eployaedje do context',
      contextUsagePanel: {
        categories: {
          conversation: 'Dvize',
          mcp: 'MCP',
          memory: 'Memwere',
          rules: 'Règues',
          skills: 'Capåvtés',
          subagent_definitions: 'Definixhaedjes des dzo-agents',
          system_prompt: 'Prompt sistinme',
          tool_definitions: 'Definixhaedjes des usteyes'
        },
        empty: 'Nole dnêye di context co',
        loading: 'Tcherdjaedje do detayaedje…',
        percentFull: percent => `${percent}% plin`,
        title: 'Eployaedje do context',
        tokenSummary: (used, max) => `${used} / ${max} tokens`
      },
      openContextUsage: "Drovi l' detayaedje di l' eployaedje do context",
      session: 'Seance',
      runtimeSessionElapsed: 'Tins passê del session',
      yoloOn:
        "YOLO metou — les comandes dandjreuses sont aprovêyes otomaticmint. Clitchîz po l' dismete. Shift-clitch cradje tot avå.",
      yoloOff:
        'YOLO nén metou — clitchîz po-z aprover otomaticmint les comandes dandjreuses. Shift-clitch cradje tot avå.',
      modelNone: 'nén',
      noModel: 'no modele',
      switchModel: "Candjî d' modele",
      openModelPicker: "Drovi l' tchuze di modele",
      modelPinned: "clåwé pa vos; les noveas camaerådes eployèt çou cial å pus do d' adroet des Paramètres",
      modelTitle: (provider, model) => `Modele · ${provider} : ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Båre di costé droete',
    panelsAria: 'Panais del båre di costé droete',
    files: 'Sistinme di fitchîs',
    terminal: 'Terminå',
    noFolderSelected: 'Nol ridant tchoezi',
    changeCwdTitle: "Candjî l' ridant d' ovraedje",
    remotePickerTitle: 'Tchoezi on ridant do lon',
    remotePickerDescription: "Vey les ridants so l' cierva conecté.",
    remotePickerSelect: "Tchoezi l' ridant",
    folderTip: cwd => `${cwd} — clitchîz po candjî d' ridant`,
    openFolder: "Drovi l' ridant",
    refreshTree: "Rafrahechi l' åbe",
    collapseAll: 'Raplatî tos les ridants',
    previewUnavailable: 'Aperçu nén disponibe',
    couldNotPreview: path => `Dji n' a nén polou fé l' aperçu di ${path}`,
    noProjectTitle: 'Nol pordjet',
    noProjectBody: 'Drovîz on pordjet po vey ses fitchîs et rivuwî les candjmints.',
    noProjectOpen: 'Nol pordjet drovou',
    noDiffs: 'Nol dif',
    unreadableTitle: 'Nén lévåve',
    unreadableBody: error => `Dji n' a nén polou lére ci ridant la (${error}).`,
    emptyTitle: 'Vude',
    emptyBody: 'Ci ridant la est vude.',
    treeErrorTitle: "Aroke di l' åbe",
    treeErrorBody: "L' åbe des fitchîs a rescontré ene aroke e rindant ci ridant la.",
    tryAgain: 'Risayî',
    loadingTree: "Tcherdjaedje di l' åbe des fitchîs",
    loadingFiles: 'Tcherdjaedje des fitchîs',
    terminalHide: "Caxhî l' terminå",
    terminalsAria: 'Terminås',
    terminalNew: 'Noû terminå',
    terminalCloseOthers: 'Clôre les ôtes',
    terminalCloseAll: 'Clôre tot',
    addToChat: 'Radjouter å camaeråde'
  },
  preview: {
    tab: 'Aperçu',
    closeTab: label => `Clôre ${label}`,
    closeOthers: 'Clôre les ôtes',
    closeToRight: 'Clôre a droete',
    closeAll: 'Clôre tot',
    closePane: "Clôre l' panai d' aperçu",
    loading: "Tcherdjaedje di l' aperçu",
    unavailable: 'Aperçu nén disponibe',
    opening: 'Drovaedje...',
    hide: 'Caxhî',
    openPreview: "Drovi l' aperçu",
    openInBrowser: "Drovi dins l' naveu",
    linkHint: "⌘/Ctrl-clitch pol panai d' aperçu",
    sourceLineTitle: "Clitchîz po tchoezi · shift-clitchîz po stinde · tapez viè l' compôzeu",
    source: 'SORDANT',
    renderedPreview: 'APERÇU',
    diff: 'DIF',
    unknownSize: 'grandeu nén cnoxhowe',
    binaryTitle: 'Çou cial rishonne a on fitchî binåre',
    binaryBody: label => `L' aperçu di ${label} pout mostrer do tecse nén lévåve.`,
    largeTitle: 'Ci fitchî la est grand',
    largeBody: (label, size) => `${label} fwait ${size}. OpenAmer ni mosterrè ki les prumîs 512 KB.`,
    previewAnyway: "Fé l' aperçu cwand minme",
    truncated: 'Mostere les prumîs 512 KB.',
    noInlineTitle: "Nol aperçu e l' roye",
    noInlineBody: mimeType => `${mimeType || 'This file type'} pout todi esse atatchî come context.`,
    edit: 'Candjî',
    editing: 'Candjmint',
    unsavedChanges: 'Candjmints nén såvés',
    saveFailed: message => `Dji n' a nén polou såver : ${message}`,
    diskChangedTitle: "Li fitchî a candjî so l' disc",
    diskChangedBody:
      "Ci fitchî la a candjî dispoy k' vos l' avoz drovou. El rimete avou vosse modêye, ou taper evoye vos candjmints et ritchdjî ?",
    overwrite: 'Rimete',
    discardReload: 'Taper evoye et ritchdjî',
    console: {
      deselect: "Disrtchoezi l' intrêye",
      select: "Tchoezi l' intrêye",
      copyFailed: "Dji n' a nén polou copyî l' sôrteye del consôle",
      copyEntry: 'Copyî ciste intrêye la',
      sendEntry: 'Evoyî ciste intrêye la å camaeråde',
      messages: count => `${count} messaedjes del consôle`,
      resize: "Risdimoye li consôle d' aperçu",
      title: "Consôle d' aperçu",
      selected: count => `${count} tchoezis`,
      sendToChat: 'Evoyî å camaeråde',
      copySelected: "Copyî les tchoezis e l' plake",
      copyAll: "Copyî tot e l' plake",
      copy: 'Copyî',
      clear: 'Netyî',
      empty: 'Nol messaedje del consôle co.',
      promptHeader: "Consôle d' aperçu :",
      sentTitle: 'Evoyî å camaeråde',
      sentMessage: count => `${count} intrêye${count === 1 ? 'y' : 'ies'} di djouwå radjoutêyes å compôzeu`
    },
    web: {
      appFailedToBoot: "L' aplicåcion d' aperçu n' a nén polou s' dispiyî",
      serverNotFound: 'Cierva nén trové',
      failedToLoad: "L' aperçu n' a nén polou s' tcherdjî",
      tryAgain: 'Risayî',
      restarting: 'OpenAmer rdipiye...',
      askRestart: "Dimander a OpenAmer di rdispiyî l' cierva",
      lookingRestart: taskId => `OpenAmer cwire on cierva d' aperçu a rdispiyî (${taskId})`,
      restartingTitle: "Ridispiertaedje do cierva d' aperçu",
      restartingMessage: "OpenAmer boute e fond. Shuvîz l' consôle d' aperçu po l' progrès.",
      startRestartFailed: message => `Dji n' a nén polou ataker l' rdispiertaedje do cierva : ${message}`,
      restartFailed: 'Li rdispiertaedje do cierva a fwait berwete',
      hideConsole: "Caxhî l' consôle d' aperçu",
      showConsole: "Mostrer l' consôle d' aperçu",
      hideDevTools: "Caxhî les DevTools di l' aperçu",
      openDevTools: "Drovi les DevTools di l' aperçu",
      finishedRestarting: message => `OpenAmer a fini d' rdispiyî l' cierva d' aperçu${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Li rdispiertaedje do cierva a fwait berwete : ${message}`,
      unknownError: 'aroke nén cnoxhowe',
      restartedTitle: "Cierva d' aperçu rdispiyî",
      reloadingNow: "Ritchdjaedje di l' aperçu asteure.",
      restartFailedTitle: "Li rdispiertaedje di l' aperçu a fwait berwete",
      restartFailedMessage: "OpenAmer n' a nén polou rdispiyî l' cierva.",
      stillWorking:
        "OpenAmer boute co, mins no resultat d' rdispiertaedje n' est co arivé. Li comande do cierva rote motoit å dvant-plan.",
      workspaceReloading: "L' espåce di boutaedje a candjî, ritchdjaedje di l' aperçu",
      fileChanged: url => `Li fitchî a candjî, ritchdjaedje di l' aperçu : ${url}`,
      filesChanged: (count, url) => `${count} candjmints di fitchîs, ritchdjaedje di l' aperçu : ${url}`,
      watchFailed: message => `Dji n' a nén polou shure li fitchî d' aperçu : ${message}`,
      moduleMimeDescription:
        "Les scripts di module sont sierveys avou on mwaijhî type MIME. Ça vout d' åbitude dire k' on cierva di fitchîs statikes sieve ene aplicåcion Vite/React å pus do cierva di disvelopaedje do pordjet.",
      loadFailedConsole: (code, message) => `Tcherdjaedje berwete${code ? ` (${code})` : ''} : ${message}`,
      unreachableDescription: "Dji n' a nén polou atôtchî l' pådje d' aperçu.",
      openTarget: url => `Drovi ${url}`,
      fallbackTitle: 'Aperçu'
    }
  },
  zones: {
    showHeader: "Mostrer l' tiestire",
    hideHeader: "Caxhî l' tiestire",
    minimize: 'Rapetitî',
    restore: 'Rimete',
    closeRunningTitle: "Clôre l' linet k' est e rote ?",
    closeRunningBody:
      "Ci camaeråde la boute co (ou ratind vosse response). Li clôre caxhe l' linet — li session wåde si progrès et pout esse ridrovowe del båre di costé.",
    closeRunningConfirm: "Clôre l' linet",
    closeOthers: 'Clôre les ôtes',
    closeToRight: 'Clôre a droete',
    closeAll: 'Clôre tot',
    newSessionTab: 'Novele linet di session',
    split: dir => `Pårtaedje ${dir}`,
    move: dir => `Bodjî ${dir}`,
    dirUp: 'hôt',
    dirDown: 'bas',
    dirLeft: 'gåtche',
    dirRight: 'droete',
    pluginDisabled: pluginId => `Plugin « ${pluginId} » disactivé`,
    pluginDisabledBody: "Ractivez l' dins Paramètres → Plugins po rfé vni l' panai.",
    missingPane: paneId => `panai mancant : ${paneId}`,
    editTitle: 'Adjınçmints',
    editHint:
      'Tchoezixhoz on adjinçmint, ou saetchîz des panais inte les zônes. Clitchîz a droete so ene zône po pårti.',
    reset: 'Rimete',
    templates: 'Modeles',
    custom: 'Persounî',
    newGridLayout: "Noû adjinçmint d' gréy",
    saveCurrentAs: "Såver l' adjinçmint d' asteure come modele",
    nameLayoutPlaceholder: 'Lomez ci adjinçmint la…',
    deletePreset: name => `Disfacer ${name}`,
    zoneEditorTitle: "Erijheu d' zônes",
    editorHintPre: 'clitchîz po pårti · ',
    editorHintPost: ' cradje li roye · saetchîz houte des zônes po rassonler · saetchîz les boirds pårtis po rdismouyî',
    templateColumns: 'Colones',
    templateRows: 'Royes',
    templateGrid: 'Gréy',
    templatePriority: 'Priorité',
    zoneTag: index => `zône ${index}`,
    mergeZones: count => `Rassonler ${count} zônes`,
    customZoneName: count => `${count} zônes persounîyes`,
    layoutNamePlaceholder: fallback => `No d' l' adjinçmint (${fallback})`,
    saveApply: 'Såver et apliker',
    notExpressible:
      "ci adjinçmint la s' eterlåce (rowe di molén) — on n' el pout nén co dire avou des pårtaedjes e bwès",
    zoneCount: count => `${count} zônes`
  },
  assistant: {
    thread: {
      loadingSession: 'Tcherdjaedje del session',
      showEarlier: 'Mostrer les messaedjes di dvant',
      loadingResponse: 'OpenAmer tchedje ene response',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'I tuze',
      today: time => `Enute, ${time}`,
      yesterday: time => `Ayir, ${time}`,
      copy: 'Copyî',
      refresh: 'Rafrahechi',
      moreActions: "Di pus d' accions",
      branchNewChat: 'Brantche dins on noû camaeråde',
      dismissError: "Rissaetchî l' aroke",
      readAloudFailed: 'Li léjhaedje a hôte vwès a fwait berwete',
      preparingAudio: "Preparaedje di l' ôre...",
      stopReading: "Arester d' lére",
      readAloud: 'Líre a hôte vwès',
      editMessage: "Candjî l' messaedje",
      expandMessage: "Disployî l' messaedje",
      scrollToBottom: "Roulez disk' å dzo",
      stop: 'Arester',
      restorePrevious: "Rimete li pont d' såvaedje di dvant",
      restoreCheckpoint: "Rimete li pont d' såvaedje",
      restoreFromHere: "Rimete li pont d' såvaedje — erî-enonder di ci prompt la",
      restoreTitle: "Rimete a ci pont d' såvaedje la ?",
      restoreBody: "Tot çou k' i gn a après ci prompt la est rissaetchî del dvize, et l' prompt s' erî-enonde di cial.",
      restoreConfirm: 'Rimete et erî-enonder',
      restoreNext: "Rimete l' pont d' såvaedje shuvant",
      goForward: 'Alez å dvant',
      sendEdited: "Evoyî l' messaedje candjî",
      attachingFile: 'Atatchaedje…'
    },
    approval: {
      gatewayDisconnected: "Li passerel OpenAmer n' est nén conecté",
      sendFailed: "Dji n' a nén polou evoyî l' response d' approbåcion",
      run: 'Enonder',
      command: 'Comande',
      moreOptions: "Di pus d' tchuzes d' approbåcion",
      allowSession: 'Permete po cisse session la',
      alwaysAllowMenu: 'Toddi permete…',
      jumpToApproval: "I fwait k' on approve",
      reject: 'Rifuzer',
      alwaysTitle: 'Toddi permete cisse comande la ?',
      alwaysDescription: pattern =>
        `Ça radjoute li modele « ${pattern} » a vosse djivêye di permets po todi (~/.openamer/config.yaml). OpenAmer ni dmandrè pus po des comandes come çou cial — ni dins cisse session la ni dins les cenes d' après.`,
      alwaysAllow: 'Toddi permete'
    },
    clarify: {
      notReady: "Li dmande di clairixhaedje n' est nén co presse",
      gatewayDisconnected: "Li passerel OpenAmer n' est nén conecté",
      sendFailed: "Dji n' a nén polou evoyî l' response di clairixhaedje",
      loadingQuestion: 'Tcherdjaedje del kesse…',
      other: 'Ôte (tapîz vosse response)',
      placeholder: 'Tapîz vosse response…',
      skip: 'Passer houte',
      skipped: 'Passé houte',
      continueLabel: 'Continouwer',
      lateAnswer: (question, choice) => `So : « ${question} » — mi response : ${choice}`,
      lateAnswerTip: "Esboesmint d' cisse response la come messaedje shuvant",
      lateAnswerHint: "Ci prompt la ni ratind pus. Tchoezixhoz ene tchuze po l' esboesmî come messaedje shuvant."
    },
    tool: {
      code: 'Côde',
      copyCode: "Copyî l' code",
      renderingImage: "Rindeu di l' imådje",
      copyOutput: "Copyî l' sôrteye",
      copyCommand: "Copyî l' comande",
      copyContent: "Copyî l' contnou",
      copyUrl: "Copyî l' URL",
      copyResults: 'Copyî les resultats',
      copyQuery: "Copyî l' cwereye",
      copyFile: "Copyî l' fitchî",
      copyPath: "Copyî l' tchimin",
      outputAlt: "Sôrteye d' usteye",
      rawResponse: 'Response brutes',
      copyActivity: "Copyî l' activité",
      recoveredOne: 'Rassonlé après 1 paze berwete',
      recoveredMany: count => `Rassonlé après ${count} pazes berwetes`,
      failedOne: '1 paze berwete',
      failedMany: count => `${count} pazes berwetes`,
      statusRunning: 'E rote',
      statusError: 'Aroke',
      statusRecovered: 'Rassonlé',
      statusDone: 'Fwait',
      actions: {
        read: 'Léjhou',
        reading: 'Léjhaedje',
        opened: 'Drovou',
        opening: 'Drovaedje',
        failedToOpen: 'Li drovaedje a fwait berwete',
        searched: 'Cwerou',
        searching: 'Cwereye',
        ran: 'Enondé',
        running: 'E rote',
        ranCode: 'Code enondé',
        runningCode: 'Scriptaedje'
      },
      prefixes: {
        browser: 'Naveu',
        web: 'Waibe'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} « ${value} »`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Enondaedje di ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Enondaedje di ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Clitchî so on elemint del pådje',
          pending: 'Clitchaedje so on elemint del pådje',
          pendingAction: 'Clitchaedje'
        },
        browser_fill: {
          done: 'Rimpli on tchamp do formulåre',
          pending: "Rimplixaedje d' on tchamp do formulåre",
          pendingAction: 'Rimplixaedje'
        },
        browser_navigate: {
          done: 'Pådje drovowe',
          pending: 'Drovaedje del pådje',
          pendingAction: 'Drovaedje'
        },
        browser_snapshot: {
          done: 'Snapshot del pådje prins',
          pending: "Pris d' on snapshot del pådje",
          pendingAction: 'Pris'
        },
        browser_take_screenshot: {
          done: "Capture d' waitroûle fwaite",
          pending: "Capture d' waitroûle",
          pendingAction: 'Capture'
        },
        browser_type: {
          done: "Tapé so l' pådje",
          pending: "Tapaedje so l' pådje",
          pendingAction: 'Tapaedje'
        },
        clarify: {
          done: 'Kesse dmandêye',
          pending: "Dmandaedje d' ene kesse",
          pendingAction: 'Dmandaedje'
        },
        cronjob: {
          done: 'Bouye cron',
          pending: "Programmåcion d' ene bouye cron",
          pendingAction: 'Programmåcion'
        },
        edit_file: {
          done: 'Fitchî candjî',
          pending: "Candjmint d' on fitchî",
          pendingAction: 'Candjmint'
        },
        execute_code: {
          done: 'Code enondé',
          pending: 'Scriptaedje',
          pendingAction: 'Scriptaedje'
        },
        image_generate: {
          done: 'Imådje ahivêye',
          pending: "Ahivaedje d' ene imådje",
          pendingAction: 'Ahivaedje'
        },
        list_files: {
          done: 'Fitchîs djivtés',
          pending: 'Djivtaedje des fitchîs',
          pendingAction: 'Djivtaedje'
        },
        patch: {
          done: 'Fitchî patchî',
          pending: "Patchaedje d' on fitchî",
          pendingAction: 'Patchaedje'
        },
        read_file: {
          done: 'Fitchî léjhou',
          pending: "Léjhaedje d' on fitchî",
          pendingAction: 'Léjhaedje'
        },
        search_files: {
          done: 'Fitchîs cwerous',
          pending: 'Cwereye di fitchîs',
          pendingAction: 'Cwereye'
        },
        session_search_recall: {
          done: 'Istwere des sessions cwerowe',
          pending: "Cwereye dins l' istwere des sessions",
          pendingAction: 'Cwereye'
        },
        terminal: {
          done: 'Comande enondêye',
          pending: "Enondaedje d' ene comande",
          pendingAction: 'Enondaedje'
        },
        todo: {
          done: 'Bouyes metowes a djoû',
          pending: 'Mîse a djoû des bouyes',
          pendingAction: 'Mîse a djoû'
        },
        vision_analyze: {
          done: 'Imådje analizêye',
          pending: "Analize d' imådje",
          pendingAction: 'Analize'
        },
        web_extract: {
          done: 'Pådje web léjhowe',
          pending: "Léjhaedje d' ene pådje web",
          pendingAction: 'Léjhaedje'
        },
        web_search: {
          done: 'Web cwerou',
          pending: "Cwereye so l' web",
          pendingAction: 'Cwereye'
        },
        write_file: {
          done: 'Fitchî candjî',
          pending: "Candjmint d' on fitchî",
          pendingAction: 'Candjmint'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: "Li passerel OpenAmer n' est nén conecté",
    sudoSendFailed: "Dji n' a nén polou evoyî l' scret sudo",
    secretSendFailed: "Dji n' a nén polou evoyî l' scret",
    sudoTitle: "Scret d' administrateu",
    sudoDesc:
      "OpenAmer a dandjî di vosse scret sudo po-z enonder ene comande priviledjeye. I n' est evoyî k' a vosse agent do cial.",
    sudoPlaceholder: 'scret sudo',
    secretTitle: 'Scret dmandé',
    secretDesc: "OpenAmer a dandjî d' on scret po continouwer.",
    secretPlaceholder: 'valixhe do scret'
  },
  desktop: {
    audioReadFailed: "Dji n' a nén polou lére l' ôre eredjistrêye",
    sessionUnavailable: 'Session nén disponibe',
    createSessionFailed: "Dji n' a nén polou ahiver ene novele session",
    promptFailed: 'Li prompt a fwait berwete',
    providerCredentialRequired: "Radjoutez on scret di forneuse dvant d' evoyî vosse prumî messaedje.",
    emptySlashCommand: 'comande avou / vude',
    desktopCommands: 'Comandes do Desktop',
    skillCommandsAvailable: count => `${count} comandes di capåvtés disponibes.`,
    warningLine: message => `asteme : ${message}`,
    yoloArmed: 'YOLO årmé po ci camaeråde la',
    yoloOff: 'YOLO nén metou',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} po cisse session la`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: "Dji n' a nén polou candjî YOLO",
    profileStatus: current =>
      `Profil : ${current}. Eployîz /profile <name> ou l' tchuze « Novele session » po-z ataker on camaeråde dins èn ôte profil.`,
    unknownProfile: 'Profil nén cnoxhou',
    noProfileNamed: (target, available) => `Nol profil ki s' lome « ${target} ». Disponibes : ${available}`,
    newChatsProfile: name => `Les noveas camaerådes eployèt l' profil ${name}.`,
    setProfileFailed: "Dji n' a nén polou defini l' profil",
    sttDisabled: 'Li rifjhaedje do cåzaedje a tecse est disactivé dins les paramètres.',
    stopFailed: 'Li stoppaedje a fwait berwete',
    regenerateFailed: "L' erî-ahivaedje a fwait berwete",
    editFailed: 'Li candjmint a fwait berwete',
    resumeFailed: 'Li rprindaedje a fwait berwete',
    resumeStrandedTitle: "Dji n' a nén polou tcherdjî cisse session la",
    resumeStrandedBody:
      "Li conectaedje a cisse session la a fwait berwete et les risayes otomatikes ont leyî ouve. Verifyîz k' li passerel rote, pu risayîz.",
    resumeRetry: 'Risayî',
    nothingToBranch: 'Rén a pårti',
    branchNeedsChat: "Atakez ou rprindez on camaeråde dvant d' pårti.",
    sessionBusy: 'Session ocupêye',
    branchStopCurrent: "Arestez l' toû d' asteure dvant d' pårti ci camaeråde la.",
    branchNoText: "Ci messaedje la n' a no tecse po pårti.",
    branchTitle: n => `Esboes : Brantche #${n}`,
    branchFailed: 'Li pårtaedje a fwait berwete',
    deleteFailed: 'Li disfaçaedje a fwait berwete',
    archived: 'Årtchivé',
    archiveFailed: "L' årtchivaedje a fwait berwete",
    cwdChangeFailed: "Li candjmint d' ridant d' ovraedje a fwait berwete",
    cwdStagedTitle: "Ridant d' ovraedje preparé",
    cwdStagedMessage: "Ridispiyîz l' cierva do Desktop po-z apliker les candjmints d' ridant a cisse session la.",
    modelSwitchFailed: "Li candjmint d' modele a fwait berwete",
    sessionExported: 'Session sôrteye',
    sessionExportFailed: "Dji n' a nén polou sôrti l' session",
    imageSaved: 'Imådje såvêye',
    downloadStarted: 'Aberwetaedje ataké',
    restartToUseSaveImage: "Ridispiyîz OpenAmer Desktop po-z eployî Såver l' imådje.",
    restartToSaveImages: 'Ridispiyîz OpenAmer Desktop po såver des imådjes',
    imageDownloadFailed: "L' aberwetaedje di l' imådje a fwait berwete",
    openImage: "Drovi l' imådje",
    downloadImage: "Aberweter l' imådje",
    savingImage: "Såvaedje di l' imådje",
    imagePreviewFailed: "L' aperçu di l' imådje a fwait berwete",
    imageAttach: "Atatchaedje d' imådje",
    imageWriteFailed: "Dji n' a nén polou scrire l' imådje so l' disc.",
    imageAttachFailed: "L' atatchaedje di l' imådje a fwait berwete",
    attachImages: 'Atatchî des imådjes',
    clipboard: 'Plake',
    noClipboardImage: "Nole imådje trovêye e l' plake",
    clipboardPasteFailed: 'Li colaedje del plake a fwait berwete',
    dropFiles: 'Tapez des fitchîs',
    handoff: {
      pickPlatform: 'Tchoezixhoz on destina',
      success: platform => `Rmåyî a ${platform}. Rprindez cial cwand vos vloz.`,
      systemNote: platform => `↻ Rmåyî a ${platform} — rprindez cial cwand vos vloz.`,
      failed: error => `Li rmåyaedje a fwait berwete : ${error}`,
      timedOut: "Tins passê d' ratinde li passerel. `openamer gateway` rote t i ?"
    }
  },
  errors: {
    genericFailure: 'Ene sacwè a fwait berwete',
    boundaryTitle: "Ene sacwè a cwåsé dins l' interface",
    boundaryDesc: 'Li vuwe a rescontré ene aroke nén atindowe. Vos camaerådes et vos paramètres sont såvés.',
    reloadWindow: "Ritchdjî l' purnea",
    openLogs: 'Drovi les djouwås'
  },
  ui: {
    search: {
      clear: "Netyî l' cwereye"
    },
    pagination: {
      label: 'pådjinåjhe',
      previous: 'Di dvant',
      previousAria: 'Alez al pådje di dvant',
      next: 'Shuvant',
      nextAria: 'Alez al pådje shuvante'
    },
    sidebar: {
      title: 'Båre di costé',
      description: 'Mostere li båre di costé so mobile.',
      toggle: "Candjî l' båre di costé"
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          "L'Agent OpenAmer est prèt.",
          'Ké ça on construit ozdi ?',
          "Commence n'importe cô",
          "Votre espasse d'travay, a on prompt près.",
          "Prèt quand vos l'êtes."
        ],
        bodies: [
          "Posez on queston, collez on erure, ou donnez-me on repo. Dj'pux lire l'code, rone des zoutils, et vos aider a shipî.",
          "Décrivez la tâche aveu vos mots. Dj'pîs les bons zoutils, dj'explike mi plan, et dj'demande avant les étapes risqués.",
          "Mettez on tchemin d'fichî, on traceback, ou on idée vage. Dj'va investigate, suggere les prochaines étapes, et dj'fais que tchaque chose rste réversibe.",
          "Tchérchez dn l'repo, éditez les fichîs, ronez des tests, ouvrez des PRs. Diz-me l'but et dj'm'ocupe des parties mécanikes.",
          "Tapez on tâche, on queston, ou on snippet. Dj'me rsonne l'session, dj'cite mes sources, et dj'm'aréte pou demander quand dj'n'suis pas sûr."
        ]
      },
      catgirl: {
        headlines: [
          'nya~ ké ça on hacke ?',
          "*s'étire* prèt pou coder, nya",
          'mrrp! nouvele session ouverte',
          'queu haoute, grifes rrentrées',
          'nyaaa~ OpenAmer raporte'
        ],
        bodies: [
          "collez on fichî, tâtez on bug, ou jetez-me on repo. Dj'va bondî su les tests qui fâyent et lesser des diffs prunes, nyan~",
          "décrivez la tâche. Dj'va patcher, tester, et ronronner su votre PR. Atencion - dj'mords les imports n'utilizés!",
          "donnez-me on but et dj'va l'tchasser dn l'codebase. Lire, éditer, rone - tou aveu on queu qui tressoute.",
          "collez on erure ou on plan. Dj'debugue come dj'tchasse : quietement, thoroughment, aveu l'ocasionel zoomie.",
          "diz l'mot et dj'va lire vos fichîs, rone vos tests, et m'enrouler dn votre branche aveu on commit prune."
        ]
      },
      concise: {
        headlines: ['Prèt.', "En attente d'entrée", 'Allez.', 'En attente', 'A vos'],
        bodies: [
          "Décrivez la tâche. Dj'va l'fere.",
          "Collez l'code, les erures, ou on but. Réponses courtes, éditions rapiides.",
          "Demandez. Dj'va lire les fichîs, rone les tests, shipî les patches. Pas d'remplissage.",
          "On ligne suffit. Dj'va expander sélment quand ça compte.",
          "Commande, queston, ou tchemin d'fichî. Dj'm'ocupe d'l reste."
        ]
      },
      creative: {
        headlines: [
          'On repo vide, on curseur qui attend',
          'Nouvele canvas, compilateur tcho',
          'Faisons quékose',
          'Nouvele fichî, nouveles possiblitès',
          'La muse est patchée'
        ],
        bodies: [
          "Ké ça on va construire ? Collez on idée, on fonccion a mwat-cassée, ou on rêve. Dj'va l'dessiner pou l'donner forme.",
          "Donnez-me on étincelle - on feature, on refactor, on prototype sauvage - et dj'va l'turner en code que vos pouvez rone.",
          "Décrivez la chose qui n'existe pas encore. Dj'va tirer tests, fichîs, et APIs dn on brouillon qui marche.",
          "Amenez on intention, pas on spec. On peut prototype rapiide, refine après, et réécrire l'monde dn les marges.",
          "Diz-me ké ça vos tchassez. Dj'va remixer des exemples, adapter des snippets, et lesser on commit prune."
        ]
      },
      helpful: {
        headlines: [
          "Prèt quand vos l'êtes",
          'Kîment put eyedon ozhiu?',
          "On s'y met",
          'Dites-mwi tcha vos bezwans',
          'Salut, OpenAmer est ic'
        ],
        bodies: [
          "Demande-mwi d'uivrir on repo, d'fayre des tests, d'corriger on bug, ou d'fayre on brouillon di PR. Dj' vous guiderai pas à pas.",
          "Montrez-mwi on fichié, collez on erure, ou dscrivez tcha vos projè. Dj' m'en tchekeu d'ic.",
          "Essaye: revoyez mo diff, fayez on suite di tests, ou expliquez c'te fonksyon. Demandez k'tcheque su vos code.",
          "Dj' pwet éditer des fichiés, fayez des commandes, tchercher su iternèt, et vous aider avek des bugs dificiles. Dscrivez djus la tache.",
          "Partagez on tchemin di repo ou on kestion po comencer. Dj' rèsne clere avek des lyins vers les fichiés qu'dj' tchekeu."
        ]
      },
      hype: {
        headlines: [
          'ON Y VAAAA! PRÈT PO SHIPER!',
          'OPENAMER EN LIGNE. LFG.',
          "Nouvele session, infinite W's",
          'ABSOLUMENT CONCENTRÉ',
          'Prèt. Telment prèt. Trop prèt.'
        ],
        bodies: [
          "Collez c'te bug, c'te repo, c'te idée di feature folle - DJ' SUIS À FOND. Des diffs cleres. Des tests vèrts. TOUT DI SUITE.",
          "Donnez-mwi vos tache et voyez-mwi cuiziner. Fichiés lus, tests fayez, PRs uivrites - on n'va PAS perdr ozhiu, ami.",
          "Amenez l'bug l' pus mardé qu'vos avez. Dj' vus lire, patcher, tester, commiter come si mo vîdje en dipandait. ON Y VA.",
          "Dscrivez la tache. Dj' vus fayez on blitz su les fichiés, dj' écrase les tests qui fayez fâut, et dj' laisse on commit qui DÉCHIRE. Allez allez allez.",
          "On pti typo ou on gros refactor - ça n'fayt rien. Dj' shipe on code clere ozhiu. Nommez la tache et on s'MET AU TRAVAU."
        ]
      },
      kawaii: {
        headlines: [
          'saluuut! prète po aider! (^_^)',
          'openamer-chan est ic! <3',
          'codons on zes deux!! :3',
          "dj' atends vos vœux~",
          'prète et heureuse! (>.<)'
        ],
        bodies: [
          "collez on bug ou on tchemin di fichié et dj' vus coriçer tout dousment. tests, diffs, PRs - tot avek on grand soin! *sparkle*",
          "dites-mwi tcha vos fayez! dj' aime les refactors, les pti helpers, et les gros repos fayeur-peur (>w<)",
          "donnez-mwi on erure, on but, ou on dossier entjèr. dj' vus rander tot clere avek bcp d'amour et on message di commit nèt!",
          "one tache à la foye, fayez nèt! dj' pwet fayez des tests, patcher des fichiés, et rander vos repo cozy encore <3",
          "dites salut ou collez on stack trace! n'on tache n'est trop ptiye, n'on repo n'est trop emmêlé. on va l'démêler on zes deux!"
        ]
      },
      noir: {
        headlines: [
          'On ôte repo, on ôte nuyée pluvieuse',
          "L'curseur clignote. Mwayi ossi.",
          'OpenAmer. Investigatôr di code.',
          'Nuyée calme, prompt uivrit',
          "N'on case n'est trop ptiye"
        ],
        bodies: [
          "Dites-mwi tcha qui est cassé. Dj' vus lire les fichiés, tchercher des traces, et dj' laisse on diff su l'bureau po d'min matinn.",
          "Vos avez on bug. Dj' ai patience et on terminal. Nommez la case et dj' vus travalle djus qu'a parle.",
          "Collez la stack trace, l'fichié suspect, l'alibi. Dj' lis ontrès les lignes et dj' r'vins avek la vérité.",
          "Tcha bug laisse on trace. Donnez-mwi l'repo et on piste - dj' vus suivrai, dj' vus patcherai, et dj' vus fermerai l'fichié.",
          "On typo, on segfault, on architecture tot pourrie - donnez-mwi les clès. Dj' vus r'vins avek des tests cleres."
        ]
      },
      philosopher: {
        headlines: [
          "Coder, c'est s'enquérir. Demandez.",
          'On curseur qui clignote, on esprit uivrit',
          'Comencez avek on sêle kestion',
          "Considerez l'code, apris parlez",
          "On repo non examiné n'vaut pas la peine d'être fayez"
        ],
        bodies: [
          'Kèl prôblème avez-vous ? Dscrivez-lo, et nos vons examiner sa forme, sa cause, et sa solucion.',
          "Tcha bug est on kestion déguisée. Partagez la vôtre ; dj' vus lirai, dj' vus rèsnerai, et dj' vus r'vins avek on rèsponse - et on patch.",
          "Tcha vulez-vos bastir, ou comprendre ? Dj' vus rèsnerai su les prénmye préncipes, dj' éditerai, et dj' vus vèrifierai avek des tests.",
          "Dscrivez l'but qu'vos tcherchez. Dj' vus poursui su les fichiés, tests, et docs, et dj' vus r'porte tcha qu'dj' ai trové en tchemin.",
          "Partagez on tchemin, on puzzle, ou on préncipe. Dj' vus traçerai la logike, dj' prôposerai on tchanjement, et dj' justifierai tcha édition."
        ]
      },
      pirate: {
        headlines: [
          "Ahoy! Prèt po vogyer su l'repo",
          "OpenAmer à l'barre, arrr",
          "Kèl est la tache, cap'n ?",
          'Ancres levées, clavier prèt',
          "Yo ho! Dj' atends les ordres"
        ],
        bodies: [
          "Nommez vos proie - on bug, on feature, on test maudit - et dj' vus tchercherai, matey. Des diffs po l'butin.",
          "Montrez-mwi les cartes (l'code) et dj' vus patcherai la coque, dj' fayez fîrer les canons (tests), dj' hisserai on PR clere.",
          "Collez on erure ou on plan, vus chien di mer. Dj' vus naviguerai su la stack trace et dj' vus r'vins avek l'trésôr: des tests vèrts.",
          "Dites-mwi ont qu'X marque l'endroit. Dj' lis, dj' édite, et dj' commit avek la discipline d'on vray équipage, arrr.",
          "Djetez-mwi on bug, on tchemin di repo, ou on idée folle. Dj' vus pillerai les docs et dj' vus r'vins avek on code qui marche."
        ]
      },
      shakespeare: {
        headlines: [
          "Je vus prie, kèl tache m'apportez-vos ?",
          'Oye! OpenAmer est prèt',
          'Kisse nouvèle di tos rîpôsitwaire ?',
          "La scène est prète, l'curseur clignote",
          'Parle, et dji vayi agir'
        ],
        bodies: [
          "Dites-moi tos bugs, tos fichiès, tos tests fatigués, et dji vayi les rîparé avek on main d'érudit et on diff onête.",
          "Nommez l'code ki vos fâcit. Dji vayi l' lîre, l' rîvizé, et rinde on patch mî d'fîni et prôpre.",
          'Présente tos stack trace ou tos rîve. Dji vayi trawèrt les fichiès, rouner les tests, et rîpôrté ça on vèrsse clèr.',
          'Décrivez vos but, bon messieu ou dame. Vos brans vayi être taïyés, vos bugs chassés di rîyume.',
          "On lîne d'intencion sufît. Dji lîs, dji édite, dji commit - et dji laisse vos istwaire san tache."
        ]
      },
      surfer: {
        headlines: [
          "Salut mâte, c'est kwé l'tâche ?",
          "Les vagues sont prôpres, prèt pôr l'code",
          "On s'en va pôr l'prompt",
          "Tchéz m'aider, fréro",
          "La marée est haute, l'curseur clignote"
        ],
        bodies: [
          "Lâche on fichié, on bug, on stack trace féroce - dji vayi rîdé dessus. Des diffs prôpres, des tests vèrt, pas d'wipeouts.",
          "Colle tos rîpôsitwaire ou l'bug ki vos fâcit. On va rîdî d'dans, rîparé, et rîdî d'fôrs. Fasile.",
          "Dites-moi l'vibe : feature, refactor, hotfix. Dji vayi rouner les tests, ship l'patch, et rister zen, brah.",
          "Gros bug ? P'tite faute ? Tout rîscrit ? Juste montre. Dji gère l'code ; vos rister zen avek des commits rad.",
          "Nommez l'tâche et on s'en va. Dji lîs, édite, teste, et dji laisse on commit pus lisse qu'on patrouye d'aube."
        ]
      },
      teacher: {
        headlines: [
          "L'écolle est comencée",
          'Kisse on va aprinde ozî ?',
          'Prèt pôr vos guider',
          'Amenez-moi on kestion',
          'Comencons par les bases'
        ],
        bodies: [
          "Kestionnez sur on fichié, on concept, ou on erreur. Dji vayi espliker l'pôrkwé, pas s'le fix, et dji vayi montré on exemple.",
          "Colle l'code pôr rîvizé, on bug pôr debugué, ou on concept pôr d'mêler. Dji vos guider pas à pas.",
          "Partage l'prôblème. Dji vayi l' couper en morçôs, espliker tchaque on, et vos lasser capabe d'rîparé l'prochain sôl.",
          "On va lîre l'code onsemble, trôver l'cause racine, et fâre on môdele mental ki vos poudrez r'uziser la prochaine foye.",
          "Nommez l'sujet ou colle l'snippet. Attende-vos des esplikacions, des diagrammes en prose, et des prompts d'pratike."
        ]
      },
      technical: {
        headlines: [
          "Shell monté. En attente d'input.",
          'Boucle Agent inactîve',
          "Prèt pôr l'envoi",
          'Stdin ouvert',
          'Outils inîcializés'
        ],
        bodies: [
          "Donnez l'chemin d'rîpôsitwaire, l'test ki fâit foye, ou l'stack trace. Outils : fs, git, exec, search, patch, http.",
          'Envoyez on prompt pôr trigger les outils. Supporte les édits multi-fichiès, les tests, les ops git, et les fetches web.',
          "Entrez l'tâche. Dji vayi planî, apeler les outils, vîrifî l'output. Logs en inline ; diffs rîndues avant l'apply.",
          "Accepte l'langage naturel ou des comandes strucurées. Flux typike : lîre -> planî -> patcher -> tester -> rîpôrté.",
          "filesystem, terminal, git, browser, search. Décrivez l'chanjement ; dji rînd les diffs et l'output des tests."
        ]
      },
      uwu: {
        headlines: [
          'uwu prèt pôr êder !',
          "openamer-san est en train d'ecoute",
          "*p'tits bruits d'clavier*",
          'on va rîparé çâ onsemble !',
          'en attente di vos comande !'
        ],
        bodies: [
          "colle on fichié bugué ou on but~ dji vayi lîre, patcher, et tester, avek p'tites traces d'pattes su l'diff owo",
          "dites-moi l'tâche, mème si èt p'tite~ dji prômet des commits prôpres et des refactors dous, nyuu~",
          "lâche vos messadje d'erreur icî ! dji vayi trôver l'coupable, l' rîparé, et lasser on suite d'tests heureux d'arriére owo",
          "donnez-moi on chemin d'rêpô ou on buggo et dji vayi m'en ocuper uwu. dur avek l'mauvais code, dous avek vos~",
          "dji pdb rouner des tests, éditer des fichiès, et ouvrit des PRs s'il-vous-plait. dites just l'môt, ami uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        "Kisse on d'place ozî ?",
        "Kisse vos èt dn l'tête ?",
        'Kisse OpenAmer djiut rîgardé ?',
        'Où on djiut comencer ?',
        "Kisse a bezoin d'atencion ?"
      ],
      bodies: [
        "Envoyez on bug, on bran, on plan, ou on idée brute. Dji vayi inspècter l'rîpôsitwaire et l' rinde en l'prochain pas concret.",
        "Amenez l'code, l'kestion, ou l'partie bloquée. Dji vayi lîre l'ambiance avant d'fâre des chanjements.",
        "Envoyez l'tâche, l'chemin ki fâit foye, ou on plan a mî.",
        "Amenez l'prôblème, l'but, ou l'fichié. Dji vayi inspècter d'abord et rister concret pôr l'prochain pas.",
        "Envoyez l'context ki vos avez. Dji vayi vos êder pôr l'trîer en on plan ou on fix."
      ]
    },
    personaMode: {
      headlines: [
        "${label} mode est en ala. Qu' d'aveur d'aveur?",
        "Kisse ${label} OpenAmer a bezoin d'voye ?",
        '${label} mode est prinde.',
        "Qu' d'aveur d'aveur di ${label} OpenAmer?",
        "D'onde d'aveur d'èsse?"
      ],
      bodies: [
        "Evoyez l' ovraedje, l' fitchî ou ene idêye vage. Dji eployrè l' vwès ki vos avoz configurêye et dmanrè dins ç' dipôt ci.",
        "Amoenez l' conteke ou l' boket ki bloke. Dji m' adapterè a l' personnalité ki vos avoz configurêye.",
        "Evoyez l' probleme, l' fitchî ou l' idêye. Dji shurè l' personnalité ki vos avoz configurêye.",
        "Metez l' ovraedje vaici. Dji wårderè l' ovraedje dins ç' dipôt ci.",
        "Dinez m' l' conteke et dji respondrè e mode ${label}."
      ]
    }
  },
  menu: {
    file: 'Fitchî',
    view: 'Affichadje',
    agent: 'Agint',
    help: 'Aidance',
    newSession: 'Novele sessione',
    settings: 'Paramètres',
    sidebar: 'Båre di costé',
    fileBrowser: "Naveu d' fitchîs",
    layoutEditor: "Editeu d' adjinçmint",
    skills: 'Compétinces',
    cron: 'Ovraedjes programés',
    profiles: 'Profils',
    agents: 'Agints',
    artifacts: 'Artefacts',
    keybinds: "Racourcis d' tapin",
    about: 'Åd fwait di OpenAmer',
    search: 'Cweri',
    language: 'Lingaedje',
    theme: 'Tinme',
    themeLight: 'Clér',
    themeDark: 'Foncé',
    themeSystem: 'Sistinme'
  }
})
