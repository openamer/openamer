import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// wo — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const wo = defineLocale({
  common: {
    error: 'Ndogal',
    expand: 'Dáal',
    failed: 'Jàmm',
    formatJson: 'Kum JSON',
    free: 'Gratis',
    loading: 'Demb…',
    notSet: 'Buñu kos',
    refresh: 'Soffali',
    remove: 'Ót',
    replace: 'Sibb',
    retry: 'Yóbbu',
    run: 'Lan',
    send: 'Yobbi',
    set: 'Kos',
    skip: 'Tëdd',
    update: 'Mbark',
    on: 'Bu togg',
    off: 'Extinct',
    apply: 'Jàl',
    back: 'Tey',
    save: 'Kat',
    saving: 'Kat…',
    cancel: 'Fandal',
    change: 'Ublig',
    choose: 'Taam',
    clear: 'Sëf',
    close: 'Tëk',
    collapse: 'Réduire',
    confirm: 'Confirmer',
    connect: 'Konekte',
    connecting: 'Konekte',
    continue: 'Kontine',
    copied: 'Kopié',
    copy: 'Kopier',
    copyFailed: 'Kopi bi gëna',
    delete: 'Sëf',
    docs: 'Dokiman',
    done: 'Fini',
    tryHint: term => `Sétit “${term}”`
  },
  fileMenu: {
    revealFinder: 'Soxal Finder',
    revealExplorer: 'Soxal Explorer Fichier',
    revealFileManager: 'Lop folder bu ngor',
    revealInSidebar: 'Nan nekk fi Seen bu Fichiers',
    copyPath: 'Kopiy Chemin',
    copyRelativePath: 'Kopiy Chemin Relatif',
    rename: 'Kòonin…',
    delete: 'Far',
    renameTitle: 'Kòonin',
    renameLabel: 'Ndox bu néew',
    deleteBody: 'Di naŋseen Trash — fii lay amr a jàm nga kóotay.',
    pathCopied: 'Chemin kópi',
    deleteTitle: name => `Faj ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop prëgg',
    steps: {
      connectingGateway: 'Koneksyon ak gateway desktop bu dikk',
      loadingSettings: 'Ka charge paramètres OpenAmer',
      loadingSessions: 'Ka charge sessions bu gaaw',
      startingDesktopConnection: 'Ka tambali koneksyon desktop',
      startingOpenAmerDesktop: 'Ka tambali OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Proses OpenAmer bu stops.',
      backgroundExitedDuringStartup: 'Proses OpenAmer bu stops ci demarrage.',
      backendStopped: 'Backend bu stops',
      desktopBootFailed: 'Demarrage desktop di fails',
      gatewayConnectionLost: 'Koneksion ak passerelle bi tog bu yóbbu',
      gatewaySignInRequired: 'Koneksion ak passerelle bi sàg ci biŋoy',
      ipcBridgeUnavailable: 'Pond IPC desktop bi am dison.'
    },
    failure: {
      signInIncompleteTitle: 'Sa konesa n’a soxla',
      signInIncompleteMessage: 'Fen konesa bi d’ closed xéey nyiafa kéno mbir.',
      signInFailed: 'Konesa a defa',
      signInToRemoteGateway: 'Konesa lii baatgateway',
      identityProvider: 'mooy nyiafa bu yours',
      title: 'OpenAmer man dem',
      description:
        "Passerelle d'arrière-plan bi man dugg. Jéemle tur de restauration yi ci asamaan. Lool bi mooy effacer sunu conversations wallu paramètres.",
      remoteTitle: 'Koneksion ak passerelle à distance bi sàg ci biŋoy',
      remoteDescription:
        'Session passerelle à distance bi a fini son temps. Konektë lag bu kenn reconnecter. Lool bi mooy effacer sunu conversations wallu paramètres.',
      retry: 'Yóbbu',
      repairInstall: 'Mbarete installation',
      useLocalGateway: 'Jëmnal passerelle locale bi',
      gatewaySettings: 'Paramètres passerelle bi',
      back: 'Déguer',
      openLogs: 'Ubri logs yi',
      repairHint: 'Réparation bi relance installateur bi, te di waxtu yóbbu benn dakku yi ci benn machine bu bees.',
      signOutAndSignIn: 'Déguer & konektë',
      remoteFailureHint:
        'Jéem URL passerelle bi, konektë ci Paramètres passerelle bi, wala jëmnal passerelle locale bi.',
      hideRecentLogs: 'Masqué logs récents yi',
      showRecentLogs: 'Ninna logs récents yi',
      signedInTitle: 'Konektë',
      signedInMessage: 'Rekonection à passerelle à distance…',
      remoteSignInHint: signInLabel =>
        `Genna ci session remote browser bi, soga foti ${signInLabel}. Jëfandiku local gateway ngir soppi backend bi.`,
      signInWithProvider: provider => `Entré ak ${provider}`
    },
    desktopBootFailedWithMessage: message => `Boot desktop bi gëna: ${message}`
  },
  notifications: {
    region: 'Baatisms',
    hide: 'Masquer',
    show: 'Booy',
    clearAll: 'Netal saf',
    dismiss: 'Masquer baatism',
    details: 'Kàt bu fine',
    copyDetail: 'Kopiy kàt bu fine',
    copyDetailFailed: 'Mén àk kopiy kàt baatism',
    backendOutOfDateTitle: 'Backend bi lépp',
    backendOutOfDateMessage:
      'Backend bu OpenAmer bi dial build desktop bi, te di toromtu teg wallid. Soppi ka soxla wóot teg.',
    installMethodUnsupportedTitle: 'Méthode installation bi ma dëm',
    updateOpenAmer: 'OpenAmer soppi',
    updateReadyTitle: 'Soppi di waxt',
    seeWhatsNew: 'Gis novë bi',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT di nekk `ELEVENLABS_API_KEY`.',
      elevenLabsRejectedKey: 'OpenAmer bi rejete code API bi (401).',
      gatewayAuthFailed: 'Baakl passerelle bi a ràkk — sopp API_SERVER_KEY.',
      methodNotAllowed:
        'Serveur OpenAmer Desktop bi rejete demande bi (405 méthode non autorisée). Hazard demm OpenAmer Desktop.',
      microphonePermission: 'Awdaris mikrofon bi deneen.',
      openaiRejectedApiKey: 'OpenAI bi rejete code API bi.',
      openaiTtsNeedsKey: 'OpenAI TTS-il doit VOICE_TOOLS_OPENAI_KEY walla OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI dafa refé API key bi (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Karamben reconaisans vocal bi ngay def mode vocal.',
      couldNotStartSession: 'Duggay dem session vocal bi.',
      microphoneAccessDenied: 'Dequal mikrofon bi oppañ.',
      microphoneConstraintsUnsupported: 'Contraintes mikrofon bi, appareil bi man ka def soxla.',
      microphoneFailed: 'Mikrofon bi a ràkk.',
      microphoneInUse: 'Mikrofon bi topp defur app bi benn.',
      microphonePermissionDenied: 'Awdaris mikrofon bi deneen.',
      microphoneStartFailed: 'Duggay dem enregistrement mikrofon bi.',
      microphoneUnsupported: 'Runtime bi man ka def enregistrement mikrofon.',
      noMicrophone: 'Topp na mikrofon bi.',
      noSpeechDetected: 'Topp na vocal bi.',
      playbackFailed: 'Lecture vocale bi a ràkk.',
      recordingFailed: 'Enregistrement vocal bi a ràkk.',
      transcriptionFailed: 'Transcription vocale bi a ràkk.',
      transcriptionUnavailable: 'Bind bu kuy mi nëg yeccati.',
      tryRecordingAgain: 'Ɗal recording bu yóbbu na.',
      unavailable: 'Kuy bu nu bees.'
    },
    native: {
      approvalTitle: 'Apprwobasi na yeccati.',
      approveAction: 'Apprwob',
      rejectAction: 'Baas',
      inputTitle: 'Bëccër bu yeccati.',
      inputBody: 'OpenAmer na lay dund bu jaaw lay.',
      turnDoneTitle: 'OpenAmer a togg',
      turnDoneBody: 'Jaaw bi gëm na.',
      turnErrorTitle: 'Fas bi a dëpp.',
      backgroundDoneTitle: 'Travay gu bëccëg a togg.',
      backgroundFailedTitle: 'Travay gu bëccëg a dëpp.',
      creditsTitle: 'Kredits'
    },
    more: count => `${count} yeneen ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} coppite bu bees${count === 1 ? '' : 's'} jàppandi na.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer nëg kredits.',
    fallbackMessage: 'Kont nga nëg kredits. Bëss kredits ngay topp ngay.',
    openBilling: 'Làkk billanti bi.',
    addCredits: 'Bëss kredits',
    dismiss: 'Tëmmbite',
    titleProvider: provider => `Crédit yi jéex nañu — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Narb baat bi.',
    showSidebar: 'Montar barre kunn',
    search: 'Sos',
    searchTitle: 'Sos sesyon, disple ak aksyon',
    swapSidebarSides: 'Sotp taat bu barre kunn',
    swapSidebarSidesTitle: 'Sotp taat bu sesyon ak taat bu navigateur fichier',
    hideRightSidebar: 'Masquer barre kunn bu dloat',
    showRightSidebar: 'Montar barre kunn bu dloat',
    muteHaptics: 'Brule vibrasyon',
    unmuteHaptics: 'Débru vibrasyon',
    openSettings: 'Ouvri paramètre',
    openStarmap: 'Ouvri grafik memwa',
    openKeybinds: 'Raccourcis touche',
    layoutEditor: 'Modil layout',
    layoutEditorTitle: 'Modil layout — klik ⌘- remett layout la',
    minimize: 'Wàññi',
    maximize: 'Yékketi',
    closeWindow: 'Tudd'
  },
  keybinds: {
    title: 'Raccourcis touche',
    search: 'Sos raccourcis…',
    rebind: 'Réassocier touche',
    reset: 'Rétablir valeur par défaut',
    resetAll: 'Rétablir tout',
    pressKey: 'Appuyez touche…',
    set: 'Pos',
    categories: {
      composer: 'Kompozitör',
      profiles: 'Profil',
      session: 'Sesyon',
      navigation: 'Navigasiyon',
      view: 'Wiew'
    },
    actions: {
      'keybinds.openPanel': 'Lii raccourcis clavier',
      'nav.commandPalette': 'Lii palette de commandes',
      'nav.commandCenter': 'Lii centre de commandes',
      'nav.settings': 'Lii paramètres',
      'nav.profiles': 'Lii profils',
      'nav.skills': 'Lii compétences',
      'nav.messaging': 'Lii messagerie',
      'nav.artifacts': 'Lii artefacts',
      'nav.cron': 'Lii tâches planifiées',
      'nav.agents': 'Lii agents',
      'session.new': 'Nouvelle sesyon',
      'session.newTab': 'Nouvel onglet de sesyon',
      'session.newWindow': 'Nouvelle fenêtre',
      'session.next': 'Sesyon suivante',
      'session.prev': 'Session bu bees',
      'session.slot.1': 'D.other ci session 1 bu yool bu bees',
      'session.slot.2': 'D.other ci session 2 bu yool bu bees',
      'session.slot.3': 'D.other ci session 3 bu yool bu bees',
      'session.slot.4': 'D.other ci session 4 bu yool bu bees',
      'session.slot.5': 'D.other ci session 5 bu yool bu bees',
      'session.slot.6': 'D.other ci session 6 bu yool bu bees',
      'session.slot.7': 'D.other ci session 7 bu yool bu bees',
      'session.slot.8': 'D.other ci session 8 bu yool bu bees',
      'session.slot.9': 'D.other ci session 9 bu yool bu bees',
      'session.focusSearch': 'Find session',
      'session.togglePin': 'Téén / otiéén session bi',
      'workspace.newWorktree': 'Créér worktree bu bees',
      'composer.focus': 'Dingal composer',
      'composer.modelPicker': 'Ouvrir model picker',
      'composer.voice': 'Démarrer / arrêter conversation vocale',
      'view.toggleSidebar': 'Bascule barre latérale session',
      'view.toggleRightSidebar': 'Bascule navigateur fichiers',
      'view.toggleReview': 'Bascule volet revue',
      'view.showFiles': 'Afficher navigateur fichiers',
      'view.showTerminal': 'Bascule tèrminal',
      'view.newTerminal': 'Tèrminal bu mara',
      'view.nextTerminal': 'Tèrminal bu topp',
      'view.prevTerminal': 'Tèrminal bu bees',
      'view.closeTerminal': 'Ferm tèrminal',
      'view.terminalSelection': 'Mandar élection tèrminal bu composer',
      'view.closeTab': 'Ferm tab',
      'view.reopenTab': 'Roul tab dal',
      'view.flipPanes': 'Badbuy kàt bu sidebar',
      'appearance.toggleMode': 'Bascule klere/tèkhe',
      'profile.default': 'Dugg profil par défaut',
      'profile.switch.1': 'Dugg profil 1',
      'profile.switch.2': 'Dugg profil 2',
      'profile.switch.3': 'Dugg profil 3',
      'profile.switch.4': 'Dugg profil 4',
      'profile.switch.5': 'Dugg profil 5',
      'profile.switch.6': 'Dugg profil 6',
      'profile.switch.7': 'Dugg profil 7',
      'profile.switch.8': 'Dugg profil 8',
      'profile.switch.9': 'Dugg profil 9',
      'profile.switch.10': 'Jéem sal profil 10',
      'profile.switch.11': 'Jéem sal profil 11',
      'profile.switch.12': 'Jéem sal profil 12',
      'profile.switch.13': 'Jéem sal profil 13',
      'profile.switch.14': 'Jéem sal profil 14',
      'profile.switch.15': 'Jéem sal profil 15',
      'profile.switch.16': 'Jéem sal profil 16',
      'profile.switch.17': 'Jéem sal profil 17',
      'profile.switch.18': 'Jéem sal profil 18',
      'profile.next': 'Profil bu bees',
      'profile.prev': 'Profil bu bees gaal',
      'profile.toggleAll': 'Boumli vue bu seen profil',
      'profile.create': 'Sos profil',
      'composer.send': 'Fo baat',
      'composer.newline': 'Dugg khop',
      'composer.steer': 'Taklane tourn bi ki doe',
      'composer.queue': 'Def baat',
      'composer.sendQueued': 'Fo tourn bu bees bu def',
      'composer.mention': 'Bu saw fichiers, dosier, URL',
      'composer.slash': 'Men bu nyuup slash',
      'composer.help': 'Dembës bu gaaw',
      'composer.history': 'Togg popover / istorik',
      'composer.cancel': 'Ferm popover · Generated tekti'
    },
    subtitle: open => `Klicki shortcut ngir soppi ko · ${open} day foti panel bi`,
    conflictWith: label => `Bound itam ci “${label}”`
  },
  language: {
    label: 'Làkk',
    description: 'Choisir làkk bu kombiwa desktop.',
    saving: 'Nàkk làkk…',
    saveError: 'Nàkk làkk bi daraas tekti',
    switchTo: 'Bëcc làkk',
    searchPlaceholder: 'Secc làkku…',
    noResults: 'Làkk ci gëm dëgg bu def'
  },
  settings: {
    closeSettings: 'Ferm tektin',
    exportConfig: 'Evu konfigurasiyon',
    importConfig: 'Impòrt konfigurasiyon',
    resetToDefaults: 'Rétablir par défaut',
    resetConfirm: 'Rétablir tout tektin ci par défaut OpenAmer?',
    exportFailed: 'Konfigurasiyon bi daraas tekti',
    resetFailed: 'Rétablissement bi daraas tekti',
    nav: {
      providers: 'Fournisseurs',
      providerAccounts: 'Kont',
      providerApiKeys: 'Këy API',
      providerCustomEndpoints: 'Li kàkàr API bu kër-a-bis',
      gateway: 'Li kàkàr',
      apiKeys: 'Li baara & li kunc',
      keybinds: 'Li sorc-këy',
      keysTools: 'Li baara',
      keysSettings: 'Li paramètre',
      archivedChats: 'Waat bu arsiv',
      about: 'Ci seen bi',
      billing: 'Dëgg dëgg',
      notifications: 'Awaat bu gaar',
      plugins: 'Li plugin',
      mcp: 'MCP',
      groups: {
        chat: 'Waxtaan ak tontu',
        connect: 'Jot ak caabi',
        behavior: 'Jikko',
        surface: 'Xeet',
        system: 'Nosteg'
      },
      appearanceViews: {
        display: 'Wone',
        language: 'Làkk',
        pet: 'Ndimbir',
        theme: 'Melokaan'
      },
      modelViews: {
        main: 'Modél bu njëkk',
        fallback: 'Modél yu delloo',
        auxiliary: 'Modél yu jàppale',
        subagents: 'Su-agent',
        moa: 'Boole agents'
      }
    },
    plugins: {
      title: 'Li plugin desktop',
      blurb:
        'Extensions UI loaded ci app bi — pack ci build bi, wala dugg ci dossier desktop-plugins (y compris those OpenAmer y writes). Disabling unloads a plugin live and survives restarts.',
      openFolder: 'Sàgg li fii plugins',
      rescan: 'Sëkanaat',
      reveal: 'Dugg ci manajë fii',
      enable: 'Aktiv',
      disable: 'Nël',
      failed: 'Jéem bu baal',
      empty: 'Enm plugins desktop installs lépp.',
      kinds: {
        bundled: 'buud',
        disk: 'ci disku',
        runtime: 'lépp aji'
      },
      count: n => `${n} sampu na`,
      manage: 'Gérer plugin agent yi'
    },
    notifications: {
      kinds: {
        credits: {
          description: 'Ngor credit bi wara ndox wala di téyi.',
          label: 'Araf kredii'
        },
        approval: {
          label: 'La baara kan',
          description: 'Am command lay dox tok nga dabo wala dusa.'
        },
        input: {
          label: 'Tidjité kan',
          description: 'OpenAmer soxlaaat një question wala kàrdefa password wala secret.'
        },
        turnDone: {
          label: 'Jaawale raxas',
          description: 'Am tourFinished ci àdd baakh OpenAmer ci àdd baakh.'
        },
        turnError: {
          label: 'Tour soss',
          description: 'Am tour soss ak error.'
        },
        backgroundDone: {
          label: 'K fearing defisiku ci àdd baakh',
          description: 'Am commande terminal ci àdd baakh soss.'
        }
      },
      test: 'Yool test dal',
      testTitle: 'OpenAmer',
      testBody: 'Ndogaan yeccu.',
      testSent: 'Test bi d|Refer. Bulk am bu seen, sors nyu koony OS notification permissions ak Focus/Do Not Disturb.',
      testUnsupported: 'Sistim mi amul def notificationsEndat.',
      completionSoundTitle: 'Sons mbir',
      completionSoundDesc: 'D play ci tur waat agent bi tambali. Tannou preset ci kër benn kër it here.',
      completionSoundPreview: 'Kité',
      title: 'Araf buñ',
      intro:
        'Araf buñ desktop buñ gëm na, aparti toast buñ nekk app ci. Gii di ciordinatör kan — ordinatör nu ggala ay paramètres ci yi rooftop.',
      enableAll: 'Karbu raf buñ',
      enableAllDesc: 'Bouton maître. Lisi ci benn ngam Cutu raf buñ toh ci.',
      focusedHint: 'Alert completion yi dañuy sotti rek su OpenAmer nekké ci background'
    },
    sections: {
      model: 'Modèl',
      chat: 'Sëddo',
      appearance: 'Jaant',
      workspace: 'Espas travay',
      safety: 'Sécurité',
      memory: 'Mémoire & Kontext',
      voice: 'Vwa',
      advanced: 'Avanse'
    },
    searchPlaceholder: {
      about: 'Ci OpenAmer Desktop',
      config: 'Hóbale paramètre...',
      gateway: 'Koneksyon gateway...',
      keys: 'Rechercher clés API...',
      mcp: 'Rechercher serveurs MCP...',
      sessions: 'Rechercher sessions archivées...'
    },
    modeOptions: {
      light: {
        label: 'Clair',
        description: 'Surfaces de bureau lumineuses'
      },
      dark: {
        label: 'Sombre',
        description: 'Espace de travail à faible éblouissement'
      },
      system: {
        label: 'Système',
        description: 'Suivre l’apparence du système'
      }
    },
    appearance: {
      title: 'Apparence',
      intro:
        'Ce sont des préférences d’affichage réservées au bureau. Le mode contrôle la luminosité ; le thème contrôle la palette d’accentuation et le style du chat.',
      colorMode: 'Mode de couleur',
      colorModeDesc: 'Choisissez un mode fixe ou laissez OpenAmer suivre le réglage de votre système.',
      toolViewTitle: 'Affichage des appels d’outils',
      toolViewDesc:
        'Produit masque les charges utiles brutes des outils ; Technique affiche toutes les entrées et sorties.',
      uiScaleTitle: 'Échelle de l’interface',
      translucencyTitle: 'Translucidité des fenêtres',
      translucencyDesc: 'Voyez votre bureau à travers toute la fenêtre. macOS et Windows uniquement.',
      backdropTitle: 'Arrière-plan du chat',
      backdropDesc: 'L’image pâle de la statue derrière la conversation.',
      embedsTitle: 'Enrobage en ligne',
      embedsDesc:
        "Aperçus riches se chargent depuis des sites tiers (YouTube, X, …). Soow affiche un espace réservé jusqu'à ce que vous autorisiez chacun ; Dal les charge automatiquement ; Ñu off conserve les liens simples.",
      embedsAsk: 'Soow',
      embedsAlways: 'Dal',
      embedsOff: 'Ñu off',
      product: 'Mbath',
      productDesc: 'Aktivite ara woyf wul ga baat yi mbind bu gis.',
      technical: 'Teknik',
      technicalDesc: 'Inkluder les arguments bruts, les résultats et les détails de bas niveau des outils.',
      themeTitle: 'Li témé',
      themeDesc: 'Kolorama desktop yi soley. Mod ou sala di soxla.',
      installTitle: 'Install bu VS Code',
      installDesc:
        "Paste l'IDextension Marketplace (eg `dracula-theme.theme-dracula`) konu dakone li témé a ngi tradi na palette desktop.",
      installPlaceholder: 'ank.cloneur.extension',
      installing: 'Installation…',
      installError: 'Wallu nga install téma bi.',
      removeTheme: '.Remove thème',
      importedBadge: 'Importé',
      pet: {
        title: 'Ndox',
        intro:
          'Adopte yi masc manim petdex mi lay dugg ci kanam OpenAmer, di bu bëccëgg — ndox lay nga xala, di bëccëgg ci nus, di dôl nga xam xam te erros.',
        restartHint: 'Pet bi dawul wañ ci gaaw yi lew di feature bi nuddoŋ. Tur OpenAmer, lii k IIS dial ba fii benn.',
        on: 'Lale',
        off: 'Kàk',
        scaleTitle: 'Taile',
        scaleDesc: 'Taile maske manim mi lay dugg. LiCreation applies instantly.',
        roamTitle: 'Roy',
        roamDesc: 'Mayal pet bi rog fen fecc nga lekker.',
        chooseTitle: 'Tey pet',
        chooseDesc: 'Teendi yi, li mbebati (sokhi kenn), li lay dal aktif.',
        unreachable: 'Dëggër dëb bu lexer gallery petdex. Jëf connection bi, dial ba fii benn.',
        installedTag: 'Mbebati',
        generatedTag: 'Sosso',
        deleteBody: 'Lii day faj bët bi ba fàww — mënul ñu install ko mane',
        deleteConfirm: 'Sar',
        renameTitle: 'Bale naam pet bi',
        renamePlaceholder: 'Tudd naam pet bi',
        renameSave: 'Katta',
        noneAvailable: 'Kenn pet bi koy lay daképp ci tekki di rewi.',
        turnOnFailed: 'Bëccëg yi mbool a saa.',
        turnOffFailed: 'Bëccëg yi mbool a ko.',
        searchPlaceholder: 'Sétit bët yi…',
        noMatch: query => `Amul bët buy dëggu ak "${query}".`,
        countCapped: (cap, total) => `Wone na ${cap} ci ${total} — bindal ngir gën a wàññi lim bi.`,
        count: n => `${n} rabu kër${n === 1 ? '' : 's'}.`,
        uninstall: name => `Dindi install ${name}`,
        delete: name => `Faj ${name}`,
        deleteTitle: name => `Faj ${name}?`,
        rename: name => `Soppi turu ${name}`,
        exportPet: name => `Génne ${name}`,
        adoptFailed: slug => `Mënul ñu adopt ${slug}`,
        uninstallFailed: slug => `Mënul ñu uninstall ${slug}`,
        renameFailed: slug => `Mënul ñu soppi turu ${slug}`,
        exportFailed: slug => `Mënul ñu export ${slug}`
      },
      uiScaleDesc: (percent: number) =>
        `Yékketi walla wàññi mbind mi ak control yi ci app bi yépp. Cmd/Ctrl ak +, - ak 0 itam day liggéey. Légui: ${percent}%.`,
      embedsReset: (count: number) => `Delloosi ${count} yi ñu may ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Soxla nañu ko ci profil ${profile} — profil bu nekk am na temaam`,
      installButton: 'Samp',
      installed: name => `Install nañu “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Wert neon ci ñuul — terminal matrix',
        ember: 'Rouge bu tàng ak bronze — ambians forge',
        midnight: 'Bleu-violet bu xóot ak accents bu sedd',
        mono: 'Grayscale bu set — minimal te xóot',
        openamer: 'Neutres verre ak accents bleu OpenAmer',
        'openamer-2026': 'Gris neutral, aksyon near-black, konpozitè pil — estanda 2026',
        slate: 'Bleu ardoise frèt — thèm devlopèr konsantre',
        'openamer-2027': 'Kanevaas bu papye bu ñu boole, ñuul bu obsidiyen, benn màndarg bu bulu — standard bu 2027'
      },
      themeSearchPlaceholder: 'Recherchi toz thèm ou oswa VS Code Marketplace…',
      themeMarketplaceTag: 'Ji VS Code Marketplace'
    },
    about: {
      versionUnavailable: 'WiiSun bu baale',
      updates: 'Misee fres',
      checkNow: 'Sool ba ci teŋt',
      checking: 'Sool bu…',
      seeWhatsNew: 'Gis li yiil bu yi',
      updateNow: 'Fres ba ci teŋt',
      releaseNotes: 'Tebbu bu wësso',
      onLatest: 'Ndox yi lay won bu soxlaa.',
      installing: 'Misee fres di bëccëg yi teŋt.',
      cantUpdate: 'WiiSun yi mbool a fii wone fres ci dëkk aplikasiyoon na.',
      cantReach: 'Mbool a dugg sarvisër bu misee fres.',
      tapCheck: 'Dox "Sool ba ci teŋt" ndax li misee fres.',
      justNowSuffix: '· tay yone',
      automaticUpdates: 'Misee fres u saasoto',
      automaticUpdatesDesc: 'OpenAmer di sool misee fres aw yi di sotox, di lay fii nga ku bëccëg yi teŋt.',
      never: 'Dara',
      justNow: 'tay yone',
      heading: 'OpenAmer bu ordinatëër',
      version: value => `Sumb ${value}`,
      updateReady: count => `Yeesal gu bees jàppandi na (${count} coppite${count === 1 ? '' : 's'} ci lañu boole).`,
      lastChecked: age => `Sétit ngénati ${age}`,
      branchCommit: (branch, commit) => `Penc ${branch} · Commit ${commit}`,
      minAgo: count => `${count} simili ci ginnaaw`,
      hoursAgo: count => `${count} waxtu ci ginnaaw`,
      daysAgo: count => `${count} fan ci ginnaaw`
    },
    config: {
      none: 'Wone',
      noneParen: '(wone)',
      builtinOnly: 'Enca built-in koon',
      notSet: 'Teachu',
      commaSeparated: 'Aram bu comma bi dal',
      loading: 'Configuration OpenAmer bi nalis...',
      emptyTitle: 'Lenn bu twees',
      emptyDesc: 'Kete bi ngi diar paramètre bu doy tweak.',
      failedLoad: 'Paramètres bi gagal na nalis.',
      autosaveFailed: 'Enregistrement automatique bi gagal.',
      imported: 'Configuration bi entre.',
      invalidJson: 'Configuration JSON bi di valide.',
      keepAwakeTitle: 'Hay kompi bi waxtu',
      keepAwakeDesc:
        'Balki machine bi soxla, don travaux bu yóbban wala travaux bu ndox di yeem ci kow. Écran bi waral di gloom.'
    },
    credentials: {
      pasteKey: 'Coller clef',
      optional: 'Optionnel',
      enterValueFirst: 'Bingal aryam bi ci kanam.',
      couldNotSave: 'Nanga save credential bi.',
      remove: 'Jéem',
      getKey: 'Jot clef',
      saving: 'Ŋale...',
      pasteLabelKey: label => `Dugal caabi ${label}`
    },
    gateway: {
      cloudNoAgents: {
        before: 'Doomi ngi def ci kont bi. Sos benn doomi ci',
        linkText: 'portal OpenAmer',
        after: ', buug ci refresh.'
      },
      cloudRefresh: 'Buug',
      cloudConnect: 'Konee',
      cloudConnecting: 'Konee di…',
      cloudDiscoverFailed: 'Doomi OpenAmer Cloud ngi def teg nga load',
      cloudConnectFailed: 'Dara mba konee ci doomi bi',
      cloudSignInFailed: 'Koneksi OpenAmer Cloud di sikone',
      cloudSignedOutTitle: 'Ngi diis ci OpenAmer Cloud',
      cloudSignedOutMessage: 'Koneksi OpenAmer Cloud bi dund.',
      cloudConnectedTitle: 'Konee na',
      cloudConnectedPill: 'Konee na',
      cloudAgentProvisioning: 'Dund di…',
      remoteUrlTitle: 'URL yaaga',
      remoteUrlDesc: 'URL baas ci backend bu dashboard yaaga. Prefiks path bi tog, bo ka su dugg /openamer.',
      probing: 'Kont alus li gateway bi konee…',
      probeError: 'Tey dara mba dem gateway bi. Kont URL bi — alus li konee bi lay dugg bu seen bi repondre.',
      signedIn: 'Konee ngi',
      signIn: 'Konee',
      modeTitle: 'Fonn koneksyon',
      localTitle: 'Pasey kebbu',
      localDesc: 'Tambali backend OpenAmer serr lor localhost. Sa yeci ndef default, koni it mbir ci bëcc internet.',
      inheritTitle: 'Isthil pasey default',
      inheritDesc: 'Jay wann override bi ci profil bi, duga i s ist hil koneksyon default bi.',
      remoteTitle: 'Pasey doole',
      remoteDesc: 'Konekso shell desktop bi ci backend OpenAmer doole bi.',
      remoteAuthHint:
        'Pasey ki dund lor sirwiis bi i sthil OAuth wala ndoximeelog konti ak mot de passe; pasey ki dund lor rasin sama bi dëmë nëkk session token.',
      cloudDesc: "Konekso ba bene OpenAmer Cloud waas, duga tay agent yi teyec koy compte bi — URL bi n'i yeel paste.",
      cloudSignIn: 'Konekso fi OpenAmer Cloud',
      cloudSignedIn: 'Konekso na fi OpenAmer Cloud',
      cloudNeedsSignIn: 'Konekso fi OpenAmer Cloud waas ngi man saba agent yi teyec koy compte bi.',
      cloudSignedInDesc: 'Konekso nga. Tay agent ci bi diyi; session bi xaat dib lu sama.',
      cloudAgentsTitle: 'Agents yi',
      cloudOrgPickerTitle: 'Tay organisation',
      cloudOrgSelect: 'Tay',
      cloudOrgChange: 'Samb organisation',
      cloudLoadingAgents: 'Nio agents yi…',
      loading: 'Ŋale paramètre yi gateway...',
      unavailableTitle: 'Paramètre yi gateway man dem',
      unavailableDesc: 'Pont IPC desktop mi lay wone paramètre yi gateway.',
      title: 'Liaison gateway',
      envOverride: 'Rëpp env',
      intro:
        'Par defaut, OpenAmer Desktop di demm gateway local bu bees. Sës koy gateway remote nga bës app bi kontrola backend OpenAmer bi lay MRC koy machine bu bees wala koy proxy bu doy but la. Tey profil ci suuf tey di fay hôte remote bu bees.',
      appliesTo: 'Sërlu',
      allProfiles: 'Profil bu bees',
      defaultConnection: 'Connexion default bi ngir profil yépp yu amul override',
      envOverrideTitle: 'Variables d’environnement di kontrol session desktop bi.',
      envOverrideDesc:
        'Tomm OPENAMER_DESKTOP_REMOTE_URL wala OPENAMER_DESKTOP_REMOTE_TOKEN nga koy sërli paramètre bi énk ci suuf.',
      signOut: 'Denu',
      authTitle: 'Jàmm',
      authSignedInPassword: 'Gateway bi diul nopp ak bala. Nga kɔn; ses bi teg ci tere yagal.',
      authSignedInOauth: 'Gateway bi diul OAuth. Nga kɔn; ses bi teg ci tere yagal.',
      authNeedsPassword: 'Gateway bi diul nopp ak bala. Kɔn ba teŋ application desktop bi yeccas.',
      tokenTitle: 'Token ses bi',
      tokenDesc: 'Token ses bi nu menn ci tablò bi, ba REST ak WebSocket. Tir li ban keep token bi di saves.',
      savedToken: 'Di saves',
      pasteSessionToken: 'Xeey token ses bi',
      testRemote: 'Yokk remote bi',
      saveForRestart: 'Di saves ban teg boot bi.',
      saveAndReconnect: 'Di saves kɔn aŋ benn.',
      diagnostics: 'Andiagnostic',
      diagnosticsDesc:
        'Fii `desktop.log` ci manager fichier bu — naka nga yecc useful ci kasaar gateway bi defi to start.',
      openLogs: 'Sos journal bi',
      incompleteTitle: 'Remote gateway bi man jaali',
      incompleteSignIn: 'Tudd URL remote kɔn sa yoñ nga passe ci remote.',
      incompleteToken: 'Tudd URL remote ak token ses sa yoñ nga passe ci remote.',
      incompleteSignInTest: 'Tudd URL remote kɔn sa yoñ nga yokk.',
      incompleteTokenTest: 'Tudd URL remote ak token ses sa yoñ nga yokk.',
      enterUrlFirst: 'Toya URL lays ci seen kóoy.',
      restartingTitle: 'Koneksyon bu gateway di demara.',
      savedTitle: 'Paramètres bu gateway ñii saves.',
      restartingMessage: '`OpenAmer` Desktop dinay koy teul koy yen settings bi saves — shell bi topp té kan.',
      savedMessage: 'Ñu saves la bu restart ci topp.',
      reachableTitle: 'Gateway bi lays yeñu ci seen.',
      signedOutTitle: 'Ñii dugg bu ses ngay.',
      signedOutMessage: 'Session bu gateway bi lays ñii effacé.',
      failedLoad: 'Chargement paramètres bu gateway amul.',
      signInFailed: 'Connexion amul.',
      signOutFailed: 'Déconnexion amul.',
      testFailed: 'Test bu gateway amul.',
      applyFailed: 'Nii amul apply paramètres bu gateway.',
      saveFailed: 'Nii amul saves paramètres bu gateway.',
      sshTitle: 'Koneksyon par SSH',
      sshDesc:
        '`OpenAmer` bi demara ci machine lays par SSH, di danger teul le tunnel bu app bi ci bi — làmara nkong laye t nia expose. Dugg SSH par clé du host bi doit marcher.',
      sshTrustHint: 'Clé bu host bi premier topp o di confiance, di épinglé; tout modification bu yi la stopper.',
      sshHostTitle: 'Hôte',
      sshHostDesc: '`user@host`, wala alias Host ci `~/.ssh/config`.',
      sshHostPick: 'Choisir un hôte…',
      sshErrNotInstalled:
        'OpenAmer nggen tey ñi ñëw. Install lii tey (`curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh`) wala tekki path OpenAmer.',
      sshErrPlatform:
        'Plateforme distante nëgg bu bees. Mode SSH OpenAmer Desktop supporting Linux, macOS, Windows tey ñi ñëw.',
      sshErrTimeout: 'Kaa SSH konngala. Hôte bi diay tey walla ndox.',
      sshErrUpdateRequired: 'Actualise OpenAmer tey ñi ñëw bala ngë Connecting Desktop SSH.',
      sshErrUnknown: 'Kaa SSH konngala.',
      sshHostPickTitle: 'Ñaaf',
      sshHostPickDesc: 'Àlias ƥaaf bu ~/.ssh/config, wallu Manude bu ngi lay yóbbu.',
      sshHostCustom: 'Manude (cuddiku bum)…',
      sshUserTitle: 'Salla',
      sshUserDesc: 'Cufe = ~/.ssh/config wallu salla toonto.',
      sshUserPlaceholder: 'bu ~/.ssh/config',
      sshPortTitle: 'Poort',
      sshPortDesc: 'Cufe = 22 wallu poort bu ~/.ssh/config.',
      sshKeyTitle: 'Ficchi idantite',
      sshKeyDesc: 'Rëdd bu kle prive. Cufe = ssh-agent wallu ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Rëdd OpenAmer (na ci mbir)',
      sshOpenAmerPathDesc: 'Rëdd bu lop bu openamer bi te sor. Cufe = ba sërloo bi.',
      sshOpenAmerPathPlaceholder: 'Ba sërloo bi',
      sshTestConnection: 'Yess SSH',
      sshConnect: 'Konekt',
      sshButtonsHint: 'Waxtaan di mbolot ci nex topp bi. Konekt di topp-ci di leach.',
      sshIncompleteHost: 'Dugg ñaaf SSH bala kì konekt.',
      sshErrUnreachable: 'Mëgg nga dëgg ñaaf bi ci SSH. Kontol ñaaf, poort, ak rezo.',
      sshErrAuth:
        'Authentication SSH bi dikk naka. Rëkk sa kle ci ssh-agent (ssh-add), wallu defar IdentityFile ci ~/.ssh/config — OpenAmer di lii ssh ci nekk bu musale.',
      sshErrHostKey:
        'Kle ñaaf bi mooy mbir buud bu ngone yóbbu. Dop bu bis bu kër nga soxla, demm ba tir ssh-keygen -R <host> wallu topp konekt.',
      profileConnection: profile =>
        `Connexion bi jëfandiku nañu ko rek su “${profile}” nekké profil bi active. Tànnal Use default gateway ngir dindi override bi.`,
      cloudTitle: 'Niiru OpenAmer',
      cloudSignInTitle: 'Niiru OpenAmer',
      cloudOrgRole: role => `Rôle: ${role}`,
      cloudConnectedTo: name => `Connecté ak ${name}.`,
      cloudStatusLabel: status => `Nekkin: ${status}`,
      signInWith: provider => `Entré ak ${provider}`,
      authNeedsOauth: provider => `Gateway bi jëfandiku OAuth. Entré ak ${provider} ngir autoriser app desktop bi.`,
      existingToken: value => `Token bi am na ${value}`,
      connectedTo: (baseUrl, version) => `Connecté ak ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Am na: ${host} (${platform}) — OpenAmer gise na ko`
    },
    envActions: {
      credentialActions: 'Ayyati identification',
      manageInKeys: 'Sërlu ci API Keys',
      docs: 'Dokima',
      hideValue: 'Fad li mbir',
      revealValue: 'Wone li mbir',
      replace: 'Rëpp',
      set: 'Ɗef',
      clear: 'Tomm',
      actionsFor: label => `Action yi ngir ${label}`
    },
    mcp: {
      reloadFailed: 'Changement MCP tees la',
      savedTitle: 'Serveur MCP biDDu',
      newServer: 'Serveur bu bees',
      reload: 'Changer MCP',
      reloading: 'Changement...',
      emptyTitle: 'Servel MCP bu bees',
      emptyDesc: 'Dugg mo server yi stdio wala HTTP ngay def bopp MCP.',
      disabled: 'Disaable',
      editServer: 'Sos server',
      name: 'Lando',
      serverJson: 'JSON server',
      remove: 'Dëpp',
      saveServer: 'Enregister server',
      test: 'Test connexion',
      testing: 'Test...',
      testFailed: 'Connexion tees la',
      tabServers: 'Server',
      tabCatalog: 'Katalogo',
      catalogLoading: 'Charger katalogo MCP...',
      catalogLoadFailed: 'Ndef katalogo MCP tees la',
      loading: 'Nakaat les serveurs MCP...',
      failedLoad: 'Configuration MCP a nakaat ci seen',
      nameRequiredTitle: 'Nama rekwa',
      nameRequiredMessage: 'Joxal mo serveur MCP bi key configuration bi.',
      objectRequired: 'Configuration serveur wati JSON object',
      invalidJson: 'JSON MCP bi seen',
      saveFailed: 'Enregistrement a dugg',
      removeFailed: 'Suppression a dugg',
      gatewayUnavailableTitle: 'Gateway nëgg bu bees',
      gatewayUnavailableMessage: 'Reconnecte gateway bi bala nakaat MCP.',
      reloadedTitle: 'Outils MCP ñiiw rechargé',
      reloadedMessage:
        'SchémasPresenter les chaînes de l’interface en wolof, en conservant les termes techniques et les chemins de fichiers tels quels.',
      catalogEmpty: 'Budin katalog bi di nu seen.',
      catalogInstalled: "L'installer",
      catalogEnabled: "L'active",
      catalogNeedsInstall: 'Sos build',
      catalogInstall: 'Installer',
      catalogInstalling: 'Installation...',
      catalogEnvRequired: 'Fii valeurs obligatoires raxas ci installation.',
      statusConnecting: 'Connexion…',
      statusNeedsAuth: "Sos s'authentifier",
      statusError: 'Erreur',
      statusOff: 'Éteint',
      allServers: 'Serveurs yi',
      authenticatedTitle: 'Authentifié',
      waitingForBrowser: 'Ndoy browser…',
      authenticate: "S'authentifier",
      unsavedConnect: 'Non enregistré — katale `mcp.json` ngay connexion.',
      noOutput: 'Sortie bi di topp.',
      savedMessage: name => `${name} dina jëfe gannaaw yebaatug MCP.`,
      testOk: count => `Lëkkaloo na — jumtukaay yu jàppandi: ${count}${count === 1 ? '' : 's'}`,
      enableServer: name => `Activer ${name}`,
      disableServer: name => `Désactiver ${name}`,
      serverEnabled: name => `${name} suqali nañu ko — dina jëfe ci sesiyoŋ yu bees yi.`,
      serverDisabled: name => `${name} suuxal nañu ko — dina jëfe ci sesiyoŋ yu bees yi.`,
      toggleFailed: name => `Mënul soppi ${name}`,
      catalogInstallStarted: name => `Instale ${name}... su jeexee dafay jëf ci sesiyoŋ yu bees.`,
      catalogInstallFailed: name => `Mënul instale ${name}`,
      catalogEnvPrompt: name => `${name} soxla na ay xibaar yu wóoral sa dugg`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} suqali nañu ko`,
      authenticatedMessage: (server, count) => `${server}: ${count} jumtukaay`,
      enableTool: tool => `Aktive ${tool}`,
      disableTool: tool => `Dëkk ${tool}`
    },
    keys: {
      loading: 'Nakaat les clés API ak les credentials...',
      failedLoad: 'Les clés API a nakaat ci seen',
      empty: 'Bëccëg tey categoria bi nggen.'
    },
    model: {
      loading: 'Chargement configuration modèle...',
      appliesDesc:
        "Li di s'appliquer sessions yi nu. Use modèle picker bi ci composer bi changer chat actif bi rapidement.",
      provider: 'Fournisseur',
      model: 'Modèl',
      applying: 'Ŋu bë...',
      defaultsLabel: 'Defaut',
      reasoning: 'Raisonnement',
      reasoningOff: 'Ñu serri',
      defaultsFailed: 'Ëgg njëgg seen modèl defaut',
      auxiliaryTitle: 'Modèl ndàam',
      resetAllToMain: 'TekkiInvocation ci modèl principal',
      auxiliaryDesc: 'Jaam ndàam yeu chocket modèl principal par défaut. Tekki modèl獨 à chaque jaam pour changer.',
      setToMain: 'Tekki ci modèl principal',
      change: 'Sos',
      autoUseMain: 'auto · chocket modèl principal',
      providerDefault: '(defaut fournisseur)',
      fallbackAdd: 'Ɓàkk fallback',
      fallbackEmpty: 'Amul modèl backup — modèl defalu lay chi dokhal.',
      notInCatalog: 'dokhal ci liste modèl fournisseur bi — lay fallback ci modèl backup.',
      tasks: {
        vision: {
          label: 'Yaram',
          hint: "Analyse d'image"
        },
        web_extract: {
          label: 'Extraction web',
          hint: 'Résumé de page'
        },
        compression: {
          label: 'Kompansi',
          hint: 'Kondensasi kontekstu'
        },
        skills_hub: {
          label: 'Manjew kompètans',
          hint: 'Rëccëg kompètans'
        },
        approval: {
          label: 'Apwobasyon',
          hint: 'Apwobasyon otomatik intelligent'
        },
        mcp: {
          hint: 'Acheminement zory MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Jenr tit',
          hint: 'Titru sesyon'
        },
        curator: {
          label: 'Ëmfeel',
          hint: 'Samsul itilizasyon kompètans'
        }
      },
      moaDesc:
        'Konfigire presèt non ki parèt kòm modèl anba founisèr Mixture of Agents. Agrégatè a se modèl k ap travay — li lan chak etap nan bouk la, ak majorite pati kout la a fakture founisèr li.',
      staleAux: (count, names, provider) =>
        `${count} travay oksilèr${count === 1 ? '' : 's'} (${names}) ap kontinye sou ${provider}, se pa sou modèl prensipal ou.`,
      otherProviders: 'lòt founisèr',
      setDefault: 'Fè defo',
      addPreset: 'Ajoute presèt',
      addReference: 'Ajoute modèl referans',
      aggregator: 'Agrégatè'
    },
    sessions: {
      autoArchiveFailed: 'Impossible de mettre à jour l’archivage automatique',
      defaultDirTitle: 'Répertoire par défaut du projet',
      defaultDirDesc:
        'Les nouvelles sessions démarrent dans ce dossier sauf si vous en choisissez un autre. Laissez-le vide pour utiliser votre répertoire personnel.',
      defaultDirUpdated:
        'Répertoire par défaut du projet mis à jour — commencez une nouvelle discussion (Ctrl/⌘+N) pour l’appliquer',
      change: 'Modifier',
      choose: 'Choisir',
      clear: 'Effacer',
      notSet: 'Non défini',
      failedLoad: 'Impossible de charger les sessions archivées',
      unarchiveFailed: 'Échec de la désarchivage',
      deleteFailed: 'La suppression a échoué',
      updateDirFailed: 'Impossible de mettre à jour le répertoire par défaut',
      clearDirFailed: 'Impossible d’effacer le répertoire par défaut',
      loading: 'Dembar seans archivé…',
      archivedTitle: 'Seans archivé',
      archivedIntro:
        'Seans archivé biq hidden ngi ci sidebar, waaw messagesou gëm gis. Ctrl/⌘-click bi chat ci sidebar ba kàngne ko archivé.',
      emptyArchivedTitle: 'Naka benn seans archivé',
      emptyArchivedDesc: 'Archivé chat ba tambali ko ci kàt.',
      unarchive: 'Désarchivé',
      deletePermanently: 'Supprimé defini',
      restored: 'Restauré',
      autoArchiveTitle: 'Archivé automatique chats inveter',
      autoArchiveDesc:
        "Automatically archive les chats que tu n'as pas touchés depuis longtemps. Les chats épinglés ne sont jamais archivés, et rien n'est supprimé — les chats archivés se déplacent juste ici.",
      autoArchiveDaysLabel: 'Archivé après',
      autoArchiveDaysUnit: 'Bës bu lexer',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Dindi "${title}" ba fàww? Lii mënul ñu sàkkal ko`,
      defaultsTo: label => `Lii mooy ${label} ci default.`
    },
    toolsets: {
      loadingConfig: 'Chargement de la configuration',
      savedTitle: 'Identifiants enregistrés',
      removedTitle: 'Identifiants supprimés',
      set: 'Définir',
      notSet: 'Non défini',
      selectedTitle: 'Fournisseur sélectionné',
      failedLoad: 'Échec du chargement de la configuration des outils',
      noProviderOptions: 'Toolset bi amul provider options — aktive ko te dina dox ak li nga am',
      noProviders: "Aucun provider n'est disponible pour ce toolset pour le moment.",
      ready: 'Niooy',
      needsSignIn: 'Sos dugg',
      needsSetup: 'Sos konfigurasi',
      openamerIncluded: 'Niooy ak abbonne OpenAmer — dugg ci OpenAmer Portal pour aktiver.',
      openamerAuthNeededTitle: 'Dugg ci OpenAmer Portal',
      openamerAuthSignIn: 'Dugg',
      openamerAuthDoneTitle: 'OpenAmer Portal soxlé',
      openamerAuthDoneMessage: 'Seen serveur d’abonnement di aktifpour.',
      openamerAuthFailed: 'Dugg ci OpenAmer Portal man demm a staat',
      noApiKeyRequired: 'Nоgg clé API laobligat.',
      postSetupInstalledHint: 'Install na. Re-run setup bi bu fekké am na lu probate',
      postSetupRun: 'Lancer konfigurasi',
      postSetupRerun: 'Relance konfigurasi',
      postSetupInstalled: 'Instalé',
      postSetupRunning: 'Instalaci…',
      postSetupStarting: 'Tambali…',
      postSetupCompleteTitle: 'Konfigurasi komplete',
      postSetupErrorTitle: 'Konfigurasi finie ci erreur',
      webCapabilityUnset: 'Tey bu man',
      webUseForSearch: 'Yone sa research',
      webUseForExtract: 'Yone sa extraction',
      webUsedForSearch: 'Backend de la recherche',
      webUsedForExtract: 'Backend de l’extraction',
      loadingModels: 'Katálogo modèl di na charge…',
      modelSectionTitle: 'Modèl',
      modelInUse: 'Bu utilisation',
      modelDefault: 'De defaut',
      modelInactiveHint: 'Choosis backend bi vodou ci tey ngay modèl bi.',
      modelSelectedTitle: 'Modèl bi selleckoo',
      terminalBackend: {
        sectionTitle: 'Backend d’exécution',
        loading: 'Ndool backends d’exécution…',
        failedLoad: 'Dockoo terminal backends mi',
        ready: 'Til',
        needsSetup: 'Configur bu ngàm',
        unavailable: 'Mbaa dem',
        inUse: 'Bu utilisation',
        selectedTitle: 'Backend bi selleckoo',
        needsSetupHint: 'Yoo nekk-s chooser backend bi tamà — commandes yi thaw dëgg konfigur bi completed.',
        selectedMessage: backend =>
          `Ndigali palanteeru ndigal yi dañuy dox léegi jaar ci ${backend}. Dafay jëfe ci sesiyoŋ yu bees.`,
        failedSelect: backend => `Tànn ${backend} antuwul`
      },
      savedMessage: key => `Yeesal nañu ${key}.`,
      removedMessage: key => `Dindinañu ${key}.`,
      failedSave: key => `Amul woon beneen ngir save ${key}`,
      failedRemove: key => `Amul woon beneen ngir dindi ${key}`,
      failedReveal: key => `Amul woon beneen ngir won ${key}`,
      removeConfirm: key => `Dindi ${key} ci .env?`,
      selectedMessage: provider => `${provider} dox na léegi.`,
      failedSelect: provider => `Amul woon beneen ngir tànn ${provider}`,
      openamerAuthNeededMessage: provider => `${provider} aar nañu ko, waaye du dox ba nga dugg ci dalu OpenAmer.`,
      postSetupHint: step =>
        `Backend bi soxla install bu benn yoon (${step}). Day dox ci machine bi — mën na jël ay minute`,
      postSetupCompleteMessage: step => `Samp nañu ${step}.`,
      postSetupErrorMessage: step => `Xool log ${step} bi.`,
      postSetupFailed: step => `Amul woon beneen ngir doxal setup ${step}`,
      webSearchActive: backend => `Seet: ${backend}`,
      webExtractActive: backend => `Génne: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} moo yor léegi ${capability} ci web bi.`,
      failedSelectCapability: provider => `Tëral ${provider} antuwul`,
      modelCount: count => `Royukaayu ${count}${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} dafay jëfe ci sesiyoŋ yu bees.`,
      failedSelectModel: model => `Tànn ${model} antuwul`
    },
    providers: {
      disconnectInTerminal: 'Bés kàtak (lance la commande de suppression dans le terminal)',
      removedTitle: 'Kont mbask bi nnial',
      noProviderKeys: 'Naka benn loobaas cle API provider.',
      searchKeys: 'Ndaw providers…',
      noKeysMatch: 'Naka benn provider match bu search bu yi.',
      localEndpoint: {
        title: 'Endo local / endpoint personnalisé',
        description: 'Bokk OpenAmer ci endpoint OpenAI-compatible rekk (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Dembar providers...',
      connectAccount: 'Konek yi konto',
      haveApiKey: 'Doy mo klu API?',
      intro:
        "Konek-ni ak abònman — n shouldn klu API kene ko kopye. OpenAmer di k'Or batel konèksyon pou ndox, hapa nan aplikasyon.",
      connected: 'Konek',
      collapse: 'Fanne',
      connectAnother: 'Konek yi lòm fournissè',
      otherProviders: 'Lòm fournissè',
      disconnect: 'Dekonek',
      removeConfirm: provider => `Dindi ${provider}?`,
      removeExternalGeneric: provider => `${provider}, CLI bu boppam moo koy saytu — fa nga koy dindee.`,
      removeKeyManaged: provider => `${provider} dañu ko jekkale ak caabi API. Dindil ko ci Caabi API yi.`,
      removeTerminalConfirm: (provider, command) =>
        `Dindi ${provider}? Lii day doxal "${command}" ci terminal bi ngir dindi credential bi.`,
      removeTerminalRunning: provider => `Day doxal ${provider} disconnect ci terminal bi…`,
      removedMessage: provider => `Dindinañu ${provider}.`,
      failedRemove: provider => `Amul woon beneen ngir dindi ${provider}`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Ponkal yu bopp',
      delete: 'Far ponkal',
      emptyTitle: 'Amul ponkal yu bopp',
      emptyDesc: 'Yokk ponkal bu mëna dox ak OpenAI ci suuf.',
      providerId: 'ID bu joxekat',
      endpointUrl: 'URL bu ponkal',
      defaultModel: 'Modél bu njàttu',
      apiKey: 'Caabi API',
      useForNewChats: 'Jëfandikoo ci waxtaan yu bees',
      discover: 'Sàgg-aat modèl',
      newEndpoint: 'Endispointe bu bees'
    },
    computerUse: {
      checking: 'Nay bu status Computer Use…',
      installHint: 'Installi backend cua-driver ci biyii ngoy bu doroy kiwii.',
      screenRecording: 'Enregistreman ekran',
      driverHealth: 'Sante driver',
      ready: 'Computer Use di ready. Jéem agent bu kapta yi app di click bu bees.'
    },
    uninstall: {
      dangerZone: 'Zone danger',
      confirm: 'Konfirme uninstall',
      action: 'Dindi OpenAmer',
      guiTitle: 'Uninstall Chat GUI kanak',
      guiDesc: 'Kata yi desktop app bi. Agent OpenAmer, config yi, chats yi di gëm wér.',
      guiConsequence: 'Chat GUI desktop bi (app bi mooy data bi)',
      liteTitle: 'Uninstall GUI + agent, hay data yi',
      liteDesc: 'Kata app bi ak agent OpenAmer, walay config, chats, secrets di gëm wér bu reinstall bu bees.',
      liteConsequence: 'Chat GUI bi ak agent OpenAmer (config, chats, secrets di gëm wér)',
      fullTitle: 'Uninstall lépp',
      fullDesc: 'Kata app bi, agent bi, ak data yi gëm lépp - config, chats, scheduled jobs, secrets, logs.',
      fullConsequence: 'LÉPP - Chat GUI bi, agent OpenAmer, ak config yi gëm lépp, chats, secrets, logs'
    },
    billingUi: {
      threshold: 'Seuil',
      thresholdAria: 'Seuil refill automatique',
      reloadTo: 'Rechaj bu',
      reloadToAria: 'Montant rechaj bu refill automatique',
      turnOffQuestion: 'Ñu soq refill automatique off?',
      turnOff: 'Soq off',
      disable: 'Dëgëral',
      openVerification: 'Ubbi xët wu seetlu',
      dismiss: 'Bàyyi',
      waiting: 'Xaar lienu seetlu…',
      verifyToContinue: 'Seetlu ngir jëm kanam',
      openPortal: 'Ubbi portal',
      currentPlan: 'Plan bi fi mu ne',
      scheduled: 'Yees nañu ko',
      downgrade: 'Wàññi',
      backToBilling: 'Dellu ci facturation',
      plans: 'Plan yi',
      noPlans: 'Amul plan yu ñu mën a soppi ci léegi.',
      tryAgain: 'Jéemaat'
    },
    memoryProvider: {
      loadFailed: error => `Tënki joxekat mémwar mënul a yeb: ${error}`,
      retry: 'Jéemaat',
      loading: 'Di yeb tënki joxekat mémwar...',
      settingsTitle: label => `Tënki ${label}`,
      pillSet: label => `${label} tënk na`,
      pillUnset: label => `${label} tënkuwul`,
      fullConfig: 'Config bu mat…'
    }
  },
  skills: {
    tabSkills: 'Kompétans',
    tabToolsets: 'Nii ngay def',
    tabHub: 'Hub Browse',
    all: 'Lu Magellan',
    searchSkills: 'Ser kompétans...',
    searchToolsets: 'Ser nii ngay def...',
    refresh: 'Soppi kompétans',
    refreshing: 'Kompétansu soppi na',
    loading: 'Kombat yu dilla...',
    noSkillsTitle: 'Kompétans mbir topp',
    noSkillsDesc: 'Jéem ci seet wii ci katool bi, wala lat bu bees.',
    noToolsetsTitle: 'Nii ngay def mbir topp',
    noToolsetsDesc: 'Jéem ci seet bu gaaw wii.',
    noDescription: 'Diloo mbir yeem.',
    configured: '脙gañ',
    needsKeys: 'Dul keys',
    visionModelHint:
      'Vision lay lay konfigirasiyon auxiliary model bu ngay — model bu fay image di picked ci seen bi, mbir per provider.',
    visionModelLink: 'Choose model Vision ci Paramètres → Modèles',
    skillsLoadFailed: 'Kompétansu def tog guAtomic',
    toolsetsRefreshFailed: 'Ndox toolset bi ndoxul teɓ.',
    skillEnabled: 'Kourjale bi bëccëg.',
    skillDisabled: 'Kourjale bi ndox.',
    toolsetEnabled: 'Toolset bi bëccëg.',
    toolsetDisabled: 'Toolset bi ndox.',
    sortMostUsed: 'Yuq yi sotsi',
    sortMostUsedDesc: '↓ Yuq yi sotsi',
    sortLeastUsedAsc: '↑ Yuq yi sotsi suñ',
    enableAll: 'Booba le',
    disableAll: 'Nakk le',
    disableUnused: 'Nakk li diru',
    bulkNoChange: 'Loo may wene.',
    provenance: {
      agent: 'Jàng',
      bundled: 'Mbir def',
      hub: 'Liased'
    },
    changesApplyNewSessions: 'Soxla di teg session bu mag.',
    skillUpdated: 'Kourjale bi woy.',
    edit: 'Topp',
    archive: 'Sok yi na',
    skillArchivedTitle: 'Njirimu safara',
    skillArchivedMessage: 'A ndox `openamer curator restore` fii nirr.',
    hub: {
      searchPlaceholder: 'Soxlaa seb bu njirim',
      search: 'Soxla',
      searching: 'Ndox soxla...',
      connectingHubs: 'Dema dugg seb bu njirim...',
      connectedHubs: 'Seb bu dugg:',
      featured: 'Njirim yu bees',
      landingHint: 'Soxlaa seb bu topp njirim yu ndox installer, katalog ofiseel, GitHub, ak sous koomun.',
      noResults: 'Canx te am njirim tekk matches bu seb.',
      installed: 'Dugg bi',
      install: 'Dugg',
      installing: 'Dugga...',
      uninstall: 'Kata',
      uninstalling: 'Katama...',
      updateAll: 'Misalaa',
      updating: 'Misalaa...',
      preview: 'Prévisualise',
      scan: 'Topp',
      scanning: 'Toppa...',
      close: 'Tug',
      files: 'Fiis',
      noReadme: 'Sëkill bi ndox SKILL.md.',
      trust: {
        builtin: 'built-in',
        trusted: 'ñu ndim',
        community: 'keb-keb'
      },
      verdictSafe: 'Teey saf',
      verdictCaution: 'Tiis',
      verdictDangerous: 'Arug',
      policyAllow: 'Install biTracking',
      policyAsk: 'Seeka-ci bëy tekki Install',
      policyBlock: 'Install buTracking bu politika',
      noFindings: 'Aucune constatation de sécurité.',
      updateStarted: 'Mise à jour des skills installées...',
      actionFailed: 'Aksion sëkill bi dox',
      actionLog: 'Nitali aksion',
      loadFailed: 'Skill hub bi dox tek chwii',
      previewFailed: 'Aperçu sëkill bi dox',
      scanFailed: 'Scan sécurité bi dox',
      searchFailed: 'Recherche hub bi dox',
      resultCount: (count, ms) => `${count} njuréef${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Diir bi jeex na: ${sources}`,
      findings: count => `${count} giseef${count === 1 ? '' : 's'}`,
      installStarted: name => `Mi ngi samp ${name}...`,
      uninstallStarted: name => `Mi ngi dindi ${name}...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} mbooloom jumtukaay yu suqalikoo`,
    configureToolset: label => `Samp ${label}`,
    toggleToolset: label => `Suqali walla suuxal mbooloom jumtukaayu ${label}`,
    appliesToNewSessions: name => `${name} dafay jëfe ci sesiyoŋ yu bees.`,
    failedToUpdate: name => `Yeesal ${name} antuwul`,
    sortAlpha: 'A ba Z',
    bulkUpdated: count => `Yeesal na ${count} ${count === 1 ? 'item' : 'items'} ngir sesiyoŋ yu bees.`,
    usageCount: count => `jëfandikoo nañu ko ${count}×`,
    emptyNoneFound: noun => `Gisuñu ${noun}`,
    emptyNothingMatches: query => `Dara méngoo ak “${query}”.`,
    emptyNoneAvailable: noun => `Amul ${noun} ba léegi.`,
    tabPlugins: 'Sancukaay yi',
    searchPlugins: 'Sëttal plugins...',
    pluginsCount: n => `${n} program yu ñu boole`,
    pluginsEmptyTitle: 'Amul plugins',
    pluginsEmptyDesc: 'Installal beneen ci Git repository bi ci kaw — agent plugins yi dëkk nañu ba aktive ko',
    pluginsNoMatch: 'Amul plugin buy dëkk ak sëttal bi',
    pluginsLoadFailed: 'Amul woon beneen ngir load plugins',
    pluginsInstall: 'Installee',
    pluginsInstallOk: name => `Plugin "${name}" install na`,
    pluginsInstallFailed: 'Install bi amul woon beneen',
    pluginsInstallPlaceholder: 'owner/repo walla https://github.com/owner/repo',
    pluginsRescan: 'Sëttalat',
    pluginsRescanFailed: 'Sëttal bi amul woon beneen',
    pluginsStatusDisabled: 'dëkk na',
    pluginsStatusEnabled: 'aktive na',
    pluginsSearchFailed: 'Sëttal GitHub bi amul woon beneen',
    pluginsDiscoverAction: query => `Sëttal "${query}" ci GitHub`,
    pluginsDiscoverResults: (n, query) => `${n} repo yi ñu tëral openamer-plugin ngir "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Amul lu nekk ci GitHub ngir "${query}" — sëttal bi day jël rek repository yi am openamer-plugin topic, te sëttal GitHub bu amul authentication am na limit. Installal owner/repo bu dëggu ci kaw`,
    pluginsStatusInactive: 'amul action',
    pluginsToggleFailed: 'Amul woon beneen ngir soppi état plugin bi'
  },
  starmap: {
    title: 'Kàrte ya mbir',
    close: 'Tàmbali kàrte ya mbir',
    refresh: 'Yel-waat',
    memory: 'Mbir',
    filterAll: 'Loll',
    filterUsed: 'Jox',
    filterLearned: 'Jàng',
    viewGraph: 'Kàrte',
    loadFailed: 'Dara mëgg lo kàrte ya mbir',
    loading: 'Dimb…',
    emptyTitle: 'Dara fàgg ko si jàng',
    emptyDesc: 'Wxt OpenAmer lay dox skills ak mbir buNd yërës, di seen appeared ci kàrte bi.',
    share: 'Jàmm kàrte',
    shareHint:
      'Kopi kood bi lay jàmm kàrte bi, wala koll kood mbaat wóot karg kàrte. Li man doy xool bu xërës, amaala mbir walla skill buNd.',
    shareTitle: 'Import / export kàrte',
    sharePlaceholder: 'Koll kood ya kàrte…',
    copy: 'Kopi kood ya kàrte',
    copied: 'Kopii na!',
    importMap: 'Import kàrte',
    importBtn: 'Karg',
    importEmpty: 'Liss kode kaarta wagg bu seen naka.',
    importedBadge: 'Kaarta woy importé',
    resetToMine: 'Dugg ci kaarta sama',
    subtitle: (nodes, clusters) => `${nodes} mën-mën ci ${clusters} xeet`,
    importSuccess: nodes => `Yeb na kàrt bu am ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Tagar agent yi',
    title: 'Dug tree',
    subtitle: 'Bujtéeg live agent biy doon bi lay tey.',
    emptyTitle: 'Lay dund agent biy doon',
    emptyDesc: 'Ndox yi woy dele doomu, agent yi yi jur di streamed nanu fii.',
    running: 'Bu dund',
    failed: 'Jéem',
    done: 'Sopp',
    streaming: 'Dilla streaming',
    files: 'Fichié',
    ageNow: 'Leel',
    moreFiles: count => `+${count} yeneen dencukaay`,
    delegation: index => `Jébbal sas ${index}`,
    workers: count => `${count} liggéeykat`,
    workersActive: count => `${count} yiy dox`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} yiy dox`,
    failedCount: count => `${count} lajj nañu`,
    toolsCount: count => `${count} jumtukaay`,
    filesCount: count => `${count} dencukaay`,
    updatedAgo: age => `yeesal nañu ko ${age}`,
    ageSeconds: seconds => `${seconds} segond ci ginnaaw`,
    ageMinutes: minutes => `${minutes} simili ci ginnaaw`,
    ageHours: hours => `${hours} waxtu ci ginnaaw`,
    ageDays: days => `${days} fan ci ginnaaw`,
    durationSeconds: seconds => `${seconds} saa`,
    durationMinutes: (minutes, seconds) => `${minutes} simili ${seconds} saa`,
    tokens: value => `${value} xaaji kàddu`
  },
  commandCenter: {
    close: 'Tagar foon balaf',
    paletteTitle: 'Palette komand',
    back: 'Dugg',
    searchPlaceholder: 'Topp sessyon, vue, ak aksion',
    goTo: 'Khay',
    goToSession: 'Khay sessyon',
    branches: 'Sëpp',
    commands: 'Jii',
    commandCenter: 'Dëgg bu Jii',
    appearance: 'Jéem',
    settings: 'Àt',
    changeTheme: 'Sos téma',
    changeColorMode: 'Sos parange…',
    pets: {
      title: 'Rabal',
      placeholder: 'Samba rabal…',
      loading: 'Dio am petdex gallery…',
      error: 'Mbindu fecc nu doy gallery petdex.',
      staleBackend: 'Déngg OpenAmer bir ngay defar rabal yi — backend bu OpenAmer lii topp ci yool mbir yi.',
      empty: 'Rabal mbir ndox mi.',
      turnOff: 'Soff',
      turnOn: 'Dund',
      installed: 'Difa installer',
      generatedTag: 'Dafa jënd',
      adoptFailed: 'Mbindu dooy ragal bi.',
      toggleFailed: 'Mbindu ub toggler ragal bi.',
      noneAvailable: 'Rabal mbir ndox — tub nal ci biir koni di installer.'
    },
    generatePet: {
      title: 'Genere yi mbir',
      placeholder: 'Safa yi mbir o ngay tey…',
      promptHint: 'Ndax paste sëglu, diɲɣ Enter fii fal sos designs.',
      readyHint: 'Diɲɣ Enter fii fal sos designs bu sëglu bi.',
      generate: 'Genere',
      generating: 'Ngay…',
      retry: 'Haw',
      hatch: 'Fale',
      spawning: 'Fale…',
      hatching: 'Fale yi mbir…',
      hatchingSub: 'Joxal sa bopp…',
      hatched: 'Yi mbir di fale!',
      hatchComposing: 'U nga xaat…',
      hatchSaving: 'Dugg ba…',
      namePlaceholder: 'Toga yi mbir',
      staleBackend: 'Misaaj OpenAmer fii tey mbir.',
      backgroundHint: 'Dalfii dialogue bi — OpenAmer di lay fii ni mbir bi def.',
      slowProviderHint: 'Mi bëccëg ci lekk di minutes',
      remix: 'Sosol',
      remixConfirmTitle: 'Sosol tey bi?',
      remixConfirmBody: 'Ci lay ñëf bu nuus bu drafts, ci kenn as cëmmañ. It may take several minutes.',
      genericError: 'Generation bi def teccu — dibal mbaremi wala tensile suggestion bu.',
      referenceImageTooLarge: 'Suuf references bi doy. Ones under 16 MB.',
      referenceImageInvalid: 'Mene dun read ndiim references bi. Jéem PNG, JPG, WebP wala GIF.',
      adopt: 'Mbool',
      startOver: 'Tambali',
      hatchRow: (_state, done, total) => `Di rëdd kaadar ${done} ci ${total}…`
    },
    installTheme: {
      title: 'Daal thème…',
      pageTitle: 'Daal thème',
      placeholder: 'Lé VS Code Marketplace...',
      loading: 'Lé Marketplace...',
      error: 'Deneŋ Marketplace bi.',
      empty: 'Thème bu dakhal.',
      install: 'Daal',
      installing: 'Daa...',
      installed: 'Daa na',
      installs: count => `${count} yooni samp`
    },
    settingsFields: 'Mayo settings bi',
    mcpServers: 'Serveurs MCP',
    archivedChats: 'Discussions archivées',
    sections: {
      maintenance: 'Entretien',
      sessions: 'Ndox sessions',
      system: 'Sistèm',
      usage: 'Itilizasyon'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostik, kopye sekou, kuratè, ak done memwar',
      sessions: 'Chèche epi jere sesyon yo',
      system: 'Estati, journal, ak aksyon sistèm',
      usage: 'Aktivite token, pri, ak konpetans nan tan'
    },
    nav: {
      newChat: {
        title: 'Sesyon buub',
        detail: 'Kòmanse yon sesyon tout fre'
      },
      settings: {
        title: 'Paramèt',
        detail: 'Konfigire OpenAmer Desktop'
      },
      skills: {
        title: 'Kapabilite',
        detail: 'Konpetans, zouti, ak sèvè MCP'
      },
      messaging: {
        title: 'Mesaj',
        detail: 'Konfigire Telegram, Slack, Discord, ak plis'
      },
      artifacts: {
        title: 'Artefak',
        detail: 'Gade pwodiksyon ki fèt'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Pann sesyon',
        detail: 'Chèche, fikse, epi jere sesyon yo'
      },
      system: {
        title: 'Pann sistèm',
        detail: 'Estati pasaj, journal, redrayane/mizajou'
      },
      usage: {
        title: 'Pañeis d’Uso',
        detail: 'Token, prij, aktivité skil'
      }
    },
    providerNavigate: 'Navigue',
    providerSessions: 'Sesion',
    refresh: 'Rafraichir',
    refreshing: 'Rafraichir...',
    noResults: 'Dëgg dara bu bees war teeñ.',
    pinSession: 'Tàng sesion',
    unpinSession: 'Détàng sesion',
    exportSession: 'Exporter sesion',
    deleteSession: 'Supprimer sesion',
    noSessions: 'Foos sesion yeune.',
    gatewayRunning: 'Le gateway messaging di kàddu.',
    gatewayStopped: 'Le gateway messaging a daraa.',
    restartGateway: 'Redémarrer le gateway',
    gatewayRestartFailed: 'Redémarrage du gateway a échoué.',
    updateOpenAmer: 'Mettre OpenAmer à jour',
    actionRunning: 'di kàddu',
    actionDone: 'terminé',
    actionFailed: 'échoué',
    actionStartedWaiting: 'Kulomb ku bëggënt, ndi lay statis...',
    loadingStatus: 'Ndi lay statis...',
    recentLogs: 'Jounal yooyem',
    noLogs: 'Jounal bi nu bees soxla.',
    statSessions: 'Sesion',
    statApiCalls: 'Sorat API',
    statTokens: 'Token bu dugg/bu dégg',
    statCost: 'Nii layeen',
    loadingUsage: 'Ndi lay itilizasi...',
    retry: 'Yóbbu',
    dailyTokens: 'Token bu bés',
    input: 'Dugg',
    output: 'Dégg',
    noDailyActivity: 'Bés bi bees, dëgg dëgg.',
    topModels: 'Modèl yu topp',
    noModelUsage: 'Modèl bi nu bees itilize.',
    topSkills: 'Kans yu topp',
    noSkillActivity: 'Kans bi nu bees itilize.',
    logFile: 'Faj jounal',
    logLevel: 'Nivo',
    logSearchPlaceholder: 'Sii liyiw log...',
    maintenance: {
      runOps: 'Ɗiagnostik',
      doctor: 'Lépp diagnostik',
      doctorDesc: 'Jàmm installation, konfigurasiyon ak fournisseurs',
      securityAudit: 'Audit sékurité',
      securityAuditDesc: 'Bala konfigurasiyon ak habiletés pour paramètres dangereux',
      backup: 'Sos backup',
      backupDesc: 'Kompress konfigurasiyon, souvenirs, habiletés ak sesyon',
      debugShare: 'Partage débogage',
      debugShareDesc: 'Chargez un rapport expurgé + logs, obtenez des liens partageables (suppression auto dans 6h)',
      debugShareRunning: 'Dépozit rapport débogage...',
      debugShareLinks: 'Liens de partage',
      debugShareFailed: 'Partage débogage échoué',
      copyLink: 'Kopiy lien',
      linkCopied: 'Lien kopiyé',
      curator: 'Kurator habiletés',
      curatorDesc: 'Réexamen en arrière-plan qui archive les habiletés anciennes créées par l’agent',
      curatorPaused: 'En pause',
      curatorActive: 'Actif',
      curatorDisabled: 'Désactivé',
      curatorNeverRan: 'Demba tey dugg',
      pause: 'Digal',
      resume: 'Kontine',
      runNow: 'Demba now',
      memoryData: 'Noyobu memoire',
      memoryDataDesc: 'Fili memoire built-in bëccëg ci këpp session bi yi lay',
      builtinMemory: 'Built-in',
      memoryFile: 'Memoire agent (MEMORY.md)',
      userFile: 'Profil user (USER.md)',
      empty: 'Toto',
      resetMemory: 'Réinitialiser memoire',
      resetUser: 'Réinitialiser profil',
      resetAll: 'Réinitialiser ayo',
      resetFailed: 'Réinitialisation memoire a tey seccoo',
      running: 'Demba...',
      viewLog: 'Ndefa akti',
      curatorLastRun: when => `Yoon bu mujj ${when}`,
      memoryProvider: name => `Joxekat biy dox: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Màbb ${target}? Mënuloo delloo ginnaaw jëf jii.`,
      resetDone: files => `Màbb nañu ${files}.`,
      actionStarted: name => `${name} tàmbali na — di topp bindu xew-xew yi...`,
      actionFailed: name => `${name} mënuñu koo tàmbali`
    },
    startInBranch: branch => `Waxtaan wu bees ci ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sesiyoŋ yu dox ${count}`,
    days: count => `${count} fan`,
    actualCost: cost => `ci dëgg ${cost}`,
    noUsage: period => `Amul jëfandikoo ci ${period} fan yi weesu.`,
    actions: count => `${count} jëf`
  },
  messaging: {
    search: 'Rëpp mesaanji...',
    loading: 'Chargement plateforme mesaanji...',
    loadFailed: 'Chargement plateforme mesaanji a tey seccoo',
    states: {
      connected: 'Mekk',
      connecting: 'Mi ngi lëkkaloo',
      disabled: 'Suuxal nañu ko',
      fatal: 'Njuumte',
      gateway_stopped: 'Buntu bataaxal yi taxaw na',
      not_configured: 'Soxla na jekk-jekkal',
      pending_restart: 'Soxla na tàmbaliwaat',
      retrying: 'Mi ngi jéemaat',
      startup_failed: 'Tàmbali bi antuwul'
    },
    unknown: 'Xameesuko',
    hintPendingRestart: 'Tàmbaliwaatal buntub jokkoo bi ci banqaasu nekkin bi ngir jëfandikoo coppite bii.',
    hintGatewayStopped: 'Tàmbalil buntub jokkoo bi ci banqaasu nekkin bi ngir jokkoo.',
    credentialsSet: 'Xibaari dugg yi jekk nañu',
    needsSetup: 'Soxla na jekk-jekkal',
    gatewayStopped: 'Buntub jokkoo mesaas yi taxaw na',
    getCredentials: 'Jëlal say xibaari dugg',
    openSetupGuide: 'Ubbil tegtalub jekk-jekkal bi',
    required: 'War na am',
    recommended: 'Ñu digle',
    advanced: count => `Yu xóot (${count})`,
    noTokenNeeded:
      'Dëkkukaay bii soxlawul benn jeton fii. Jëfandikool gindikaayu samp bi ci kaw, ba noppi suqali ko ci suuf.',
    enabled: 'Suqali nañu ko',
    disabled: 'Suuxal nañu ko',
    unsavedChanges: 'Soppi yu ñu dencagul',
    saving: 'Mi ngi denc...',
    saveChanges: 'Denc soppi yi',
    saved: 'Denc nañu ko',
    replaceValue: 'Wuutal solo bi fi nekk',
    openDocs: 'Ubbi téerey ndimbal yi',
    clearField: key => `Far ${key}`,
    enableAria: name => `Suqali ${name}`,
    disableAria: name => `Suuxal ${name}`,
    platformEnabled: name => `${name} suqaliku na`,
    platformDisabled: name => `${name} suux na`,
    restartToApply: 'Soppi bii dina am njariñ gannaaw buñu tàmbaliwaat buntujokkoo bi.',
    setupSaved: name => `Reglaasu ${name} denc nañu ko`,
    restartToReconnect: 'Xibaar yu bees yi ñuy duggale dinañu am njariñ gannaaw buñu tàmbaliwaat buntujokkoo bi.',
    keyCleared: key => `${key} far nañu ko`,
    setupUpdated: name => `Yeesal nañu reglaasu ${name}.`,
    failedUpdate: name => `Yeesal ${name} antuwul`,
    failedSave: name => `Denc ${name} antuwul`,
    failedClear: key => `Far ${key} antuwul`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Jetonu bot',
        help: 'Sos ab bot ak @BotFather, te nga taf jeton bi mu la jox.',
        placeholder: 'Taf jetonu botu Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Dantaliy doxandéefu Telegram yi ñu may',
        help: 'Li ñu digle. Dantali lim yi jóge ci @userinfobot, te xaajale leen ak wirgül. Su fekkee ne amul loolu, ku nekk mën na yónnee sa bot bataaxal bu ñuul.'
      },
      TELEGRAM_PROXY: {
        label: 'URL bu proxy',
        help: 'Soxla nañu ko rekk ci lëkkale yi ñu tëye Telegram.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Jetonu bot',
        help: 'Sos ab jëfekaay ci buntu defarkati Discord, yokk ci ab bot, te nga taf jetonam.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Dantaliy doxandéefu Discord yi ñu may',
        help: 'Li ñu digle. Dantaliy doxandéefu Discord yi ñu xaajale ak wirgül.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Melo tontu',
        help: 'bu jëkk bi, yépp, walla suux.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Nangul jëfandikookat yu Discord yépp',
        help: 'Ngir tabax rekk. Bu dëgg la, ku nekk man na yónnee bot bi bataaxal bu sutura te du soxla limu ñi ñu nangul.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID bu kanaalu kër gi',
        help: 'Kanaal bi bot bi di yónnee bataaxal ci boppam (njureefu cron, fàttali).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Turu kanaalu kër gi',
        help: 'Tur wi ñuy wone ngir kanaalu kër gi ci dencukaayi xew-xew ak njureefi nekkin.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Nangul jëfandikookat yu iMessage yépp',
        help: 'Bu dëgg la, bul jëfandikoo limu ñi ñu nangul ci BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Nangul jëfandikookat yu Mattermost yépp'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Kanaalu kër gi'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Nangul jëfandikookat yu QQ yépp'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Kanaalu kër ga ci QQ',
        help: 'Kanaal walla mbooloo bi ñuy yónnee liggéey yiñ tëral.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Tur wi kanaalu kër ga ci QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Caabi robob Slack',
        help: 'Jëfandikool caabi robot bi nekk ci OAuth ak Ndigal yi gannaaw boo sampée sa jëfekaayu Slack.',
        placeholder: 'Tafal caabi robob Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Caabi jëfekaayu Slack',
        help: 'Jëfandikool caabi jëfekaay bi laaj anamu jokkoo bi.',
        placeholder: 'Tafal caabi jëfekaayu Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Ràññeekaayi jëfandikukat yuñ nangu ci Slack',
        help: 'Ñu ngi ko digle. Ràññeekaayi jëfandikukati Slack yuñ tàqñale ak wirgil.'
      },
      MATTERMOST_URL: {
        label: 'Màkkaanu URL bu serwëër bi',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Caabi robot bi'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Dantaliy jëfandikukat yi ñu nangu',
        help: 'Ñu ngi ko digle. Dantaliy jëfandikukat yu Mattermost, yu wirgil séddale.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL bu serwëru kër gi',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Caabi dugg'
      },
      MATRIX_USER_ID: {
        label: 'Dantali jëfandikukatu robot bi',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Dantaliy jëfandikukat yu Matrix yi ñu nangu',
        help: 'Ñu ngi ko digle. Dantaliy jëfandikukat yu wirgil séddale, ci melokaanu @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL bu jokkalekaayu Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL signal-cli REST bridge bu doxé.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Numéro téléphone',
        help: 'Numéro bi nga register ci sa signal-cli bridge.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Signal users yi am permission',
        help: 'Ñu ngi ko digle. Xàjjale xàmmikaayi Signal yi ak virgule.'
      },
      WHATSAPP_ENABLED: {
        label: 'Suqali pont WhatsApp',
        help: 'Butoŋu suuf bi moo koy regleel boppam. Bul ko laal su fekkee xamoo ne soxla nga ko.'
      },
      WHATSAPP_MODE: {
        label: 'Anamu jokkalekaay'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Jëfandikookati WhatsApp yi ñu may',
        help: 'Ñu ngi koy digle. Nimero telefoni walla ID yu WhatsApp, yu wirgil tàqale.'
      }
    },
    platformIntro: {}
  },
  composer: {
    muted: 'Nëbbu',
    listening: 'Déglu',
    muteMic: 'Nëbb mikro',
    unmuteMic: 'Ubbi mikro',
    stopListening: 'Taxawal déglu te yónnee',
    stopShort: 'Taxawal',
    endConversation: 'Jeexal waxtaan ci baat',
    endShort: 'Jeexal',
    stopDictation: 'Taxawal dikte',
    transcribingDictation: 'Tekki dikte',
    voiceDictation: 'Dikte ci baat',
    speakReplies: 'Jàng tontu yi ci kaw',
    stopSpeakingReplies: 'Taxawal jàng tontu yi ci kaw',
    lookupLoading: 'Mungi seet…',
    lookupNoMatches: 'Amul mbir yu mengoo.',
    lookupTry: 'Jéem',
    lookupOr: 'mbaa',
    commonCommands: 'Komaand yu ëpp',
    hotkeys: 'Tastuub yu gaaw',
    helpFooter: 'Ubbi paanel bu mat · backspace dindi',
    commandDescs: {
      '/help': 'Lim bu mat ci komaand + tastuub yu gaaw',
      '/clear': 'Tàmbali session bu bees',
      '/resume': 'Dellu ci session bu jiitu',
      '/details': 'Contrôle tolluwaay detay transcript',
      '/copy': 'Kopye tànn walla bataaxal bu mujj bu jàppale',
      '/quit': 'Génn openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'Refere fichiye, dossier, url, git',
      'composer.slash': 'Palet komaand slash',
      'composer.help': 'Ndimbal bu gaaw bii (delete ngir dindi)',
      'composer.sendNewline': 'Yónnee · Shift+Enter ngir xët bu bees',
      'composer.sendQueued': 'Yónnee tour bi ci topp',
      'keybinds.openPanel': 'Raccourci klavie yépp',
      'composer.cancel': 'Tëj popover · neenal dox',
      'composer.history': 'Wër popover / istwaar'
    },
    attachUrlTitle: 'Tënk URL',
    attachUrlDesc: 'OpenAmer dina jël xët wi te boole ko ci contexte bu tour bii.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Boole URL bu mat, ci misaal',
    attach: 'Tënk',
    attachmentOnly: 'Tour bu tënk rekk',
    message: 'Bataaxal',
    wakingProfile: profile => `Yéeg na ${profile}…`,
    placeholderStarting: 'OpenAmer mu ngi tàmbali...',
    placeholderReconnecting: 'OpenAmer mu ngi tàbbi ci li mu doon…',
    placeholderFollowUp: 'Yoneel benn tontu',
    newSessionPlaceholders: [
      'Lan lañuy tabax?',
      'Joxal OpenAmer liggéey',
      'Lan lañuy xalaat?',
      'Waxal li nga soxla',
      'Lan lañuy tàmbale?',
      'Laajal lu ne',
      'Tàmbale ak goal'
    ],
    followUpPlaceholders: [
      'Yoneel benn tontu',
      'Yékkil xibaar yi',
      'Yékkil li nga laaj',
      'Lan lañuy def léegi?',
      'Continue',
      'Yékkil ko',
      'Soppi walla continue'
    ],
    startVoice: 'Tàmbale waxtu ci kaw',
    queueMessage: 'Denc message',
    steer: 'Dirige li mu ngi def',
    stop: 'Taxaw',
    send: 'Yone',
    speaking: 'Mu ngi wax',
    transcribing: 'Mu ngi bind',
    thinking: 'Mu ngi xalaat',
    queued: count => `${count} Tëral`,
    queuedPaused: count => `${count} Tëral — taxawal`,
    emptyTurn: 'Tour bu nekk',
    attachments: count => `${count} déggal${count === 1 ? '' : 's'}`,
    editingInComposer: 'Mu ngi edit ci composer',
    editingQueuedInComposer: 'Mu ngi edit tour bu denc ci composer',
    queueEdit: 'Soppi',
    queueSendNext: 'Ci kanam',
    queueSend: 'Yone',
    queueDelete: 'Faj',
    queueResume: 'Tàmbale',
    queueResumeTip: 'Téye na ci Stop — tàmbale yone denc yi',
    queueStuckTitle: 'Message bu denc bi yoonuul',
    queueStuckBody: 'Tour bu denc bi dafa fay yone. Mu ngi ci denc bi — tàmbale yone ko',
    previewUnavailable: 'Preview bi amul',
    previewLabel: label => `Xool bu njëkk ${label}`,
    couldNotPreview: label => `Amul preview ${label}`,
    removeAttachment: label => `Dindi ${label}`,
    dictating: 'Mu ngi wax',
    preparingAudio: 'Mu ngi prepare audio',
    speakingResponse: 'Mu ngi tontu ci wax',
    readingAloud: 'Mu ngi jàng',
    themeSuggestions: 'Suggéstion theme desktop',
    noMatchingThemes: 'Amul theme yu dëppoo.',
    themeTryPre: 'Tàmbale ',
    themeTryPost: '.',
    attachLabel: 'Jokk',
    files: 'Fayil…',
    folder: 'Dossier…',
    images: 'Image…',
    pasteImage: 'Tëb nataal',
    url: 'URL…',
    promptSnippets: 'Tëmbi prompt…',
    tipPre: 'Tip: bind ',
    tipPost: ' ngir reference fayil yi.',
    snippetsTitle: 'Tëmbi prompt',
    snippetsDesc: 'Tànnal prompt ngir def ko ci composer.',
    dropFiles: 'Doxal fayil yi ngir attach',
    dropSession: 'Jàll ngir lëkkal chat bii',
    snippets: {
      codeReview: {
        label: 'Saytu code',
        description: 'Saytu soppi bii ngir regresyon, xew-xew yu tollu yu ñu far, ak test yu neen.',
        text: 'Xoolal bii ngir bug, regresyon, ak test yu neen.'
      },
      implementationPlan: {
        label: 'Plan sos',
        description: 'Sos koom ci seen yi lay def te suñu ngir git yi tekk di ci seen bi.',
        text: "Please bu bëccëg plan d'implementassion ci suñu ngir sopp kood."
      },
      explainThis: {
        label: 'Explainte ci bi.',
        description: 'Parcourir kood bu bees bi di tegne ay fichier yi ndaw yi.',
        text: 'Please explainte ci bi di tambali mooy ci ay fichier yi ndaw yi.'
      }
    },
    promptLab: {
      title: 'Laboratoire de prompts',
      description: 'Search, balaa ci tématic, wala savea prompts yi lay.',
      searchPlaceholder: 'Soxla prompts',
      saved: 'Prompts yi saves',
      savedEmpty: 'Fii laay prompts bi saves',
      topicsTitle: 'Tématic',
      showLess: 'Waxa ci seen',
      showMore: 'Waxa ci raw',
      filterAll: 'Yépp',
      filterCore: 'OpenAmer',
      filterOwn: 'Yi lay',
      empty: 'Prompt bi topp ci seen',
      emptyHint: 'Teyali tématic bu bees wala efface search bu.',
      newPrompt: 'Prompt bu bees',
      newPromptTitle: 'Titile',
      newPromptBody: 'Text prompt ci [placeholders]',
      savePrompt: 'Savea prompt',
      cancelPrompt: 'Taw',
      bookmark: 'Mett bookmark ci prompt',
      unsavePrompt: 'Dëpp bookmark',
      removePrompt: 'Supprime prompt',
      suggestedByCore: 'OpenAmer mooy teg',
      createdByYou: 'Yaa mooy dal',
      insertHint: 'Ci prompt bi, dug ko ci composer bi',
      topics: {
        analyze: 'Analysee',
        ask: 'Jéem',
        assist: 'Mënë',
        followUp: 'Dëggaat',
        code: 'Kóde',
        create: 'Sos',
        edit: 'Fal',
        learn: 'Jàng',
        optimize: 'Amel',
        personalize: 'Bu bees',
        prepare: 'Waxtaan',
        troubleshoot: 'Sëf probleem'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "Compare l'analyse assistée par AI et l'analyse manual pour [purpose] : les forces, les angles morts, et quelle méthode l'emporte dans quel cas.",
          title: "Compare AI et l'analyse manual"
        },
        'compare-options': {
          body: 'Liste les avantages et les inconvénients de [Option A] et [Option B] pour [project] selon les mêmes critères, puis recommande-en un avec la raison.',
          title: 'Pèse les options A et B'
        },
        'compare-history': {
          body: "Compare les résultats de [projects or approaches] sur [time range] et tire les leçons qui s'appliquent encore.",
          title: 'Compare les résultats passés'
        },
        'summarize-differences': {
          body: 'Résume les différences clés entre [tool 1] et [tool 2] pour [use case] dans un tableau : capacité, coût, effort, risque.',
          title: 'Résume les différences entre les outils'
        },
        'root-cause': {
          body: "Analyse [symptom] et sépare la cause racine de l'effet secondaire. Pour chaque hypothèse, nomme le test qui la réfuterait.",
          title: 'Sépare la cause du symptôme'
        },
        'measure-claim': {
          body: 'Mon affirmation est [claim]. Définis la mesure exacte qui la prouverait ou la réfuterait, puis exécute-la et rapporte le chiffre.',
          title: 'Transforme une affirmation en mesure'
        },
        'clarify-scope': {
          body: "Avant d'implémenter [task], pose-moi les cinq questions dont les réponses changeraient le plus la conception.",
          title: 'Clarifie avant de construire'
        },
        'challenge-assumptions': {
          body: 'Lisit assomption bu plan bii ci [area]. Marcal ci seen bi verifiy bi tey dox.',
          title: 'Dugg assomption dalal'
        },
        'whats-missing': {
          body: "Mun def ci here ba [goal] yecc? Wonoy gaps ci preuves, tests, docs ak gestion d'erreur.",
          title: 'Mun def ci tey'
        },
        'decision-record': {
          body: 'Bindi rekord dëccision bu gaaw pour [decision]: kontekst, options considered, choix, conséquences, ak mun lay dëgg bu sa aaju.',
          title: 'Bindi rekord dëccision'
        },
        'second-opinion': {
          body: 'Sër ak skeptik reviewer bu [plan or code]. Fan lay yeu nga bësseet tey yi nga dëgg, ak mun lay nga wacci?',
          title: 'Jot ra opinion'
        },
        'plan-my-day': {
          body: 'Classify li.tra travail àccaraat ci projet bii par impact, te yebbu nn def rekk bu bëcc kuy, ak soxla bu kàdd.',
          title: 'Planifie bi bëcc'
        },
        'summarize-thread': {
          body: 'Fëss li yeu ci conversation bii: décisions prises, questions ouvertes, ak mun lay yeu xéy. Fëss la ci 150 mots.',
          title: 'Fëss thread bii'
        },
        'draft-reply': {
          body: 'Draft réponse bu [message] ci woyr bu may: korte, factuel, na filler. Wonoy mun lay sor fi seen.',
          title: 'Draft réponse'
        },
        checklist: {
          body: 'Turn [goal] ci checklist ordonné, step bu verifcation bu kàdd, ba kenn def mark as done sans preuve.',
          title: 'Turn li ci checklist'
        },
        'meeting-notes': {
          body: 'Turn notes yi ci actions items, owner ak step li tocc, te lisit mun def àdd.',
          title: 'Notes ci actions'
        },
        'resume-work': {
          body: 'Read etat actuel bu projet bii, di may kon ngay nga dëgg, mun lay verifiy bi, ak step li tocc.',
          title: 'Kontinu ci fan lay nga dëgg'
        },
        'find-open-todos': {
          body: 'Search projet bii pour TODO, FIXME ak code paths mi nga tëmmin, te classe par risque si kenn tocc.',
          title: 'Find li ubab'
        },
        'recap-session': {
          body: 'Récap dernière session ci [topic]: mun lay ubbu disk, mun lay dëgg dëgg, ak mun lay soxla preuve.',
          title: 'Récap dernière session'
        },
        'catch-up-changes': {
          body: 'Show may mun lay ubbu repo bii depuis [date or commit], te separe changements comportement refactors ak format.',
          title: 'Sàggaat ci biɱ woy'
        },
        'restore-context': {
          body: 'Sos kontekstam ci [task] na ci repo bi ak ci tësër: kine lay teg, kine lanu dëgg, ak ndox lay biɱ woy di bëkke.',
          title: 'Sos kontekstam'
        },
        'code-review': {
          body: 'Sii biɱ woy bi lay teg ci mooy regression, edge case biɱu tësërteey, ak tësër biɱu mbir. Raporte li ngay def teŋ, ak fichier bi ak layeen.',
          title: 'Sii code'
        },
        'implementation-plan': {
          body: "Seysa plan d'implémentation bu gaaw ci kinaa nga touches code: fichiers, lëmbu biɱ woy, risque, ak kine nga verifiyé bu bees.",
          title: "Plan d'implémentation"
        },
        'explain-this': {
          body: "Explique kine lay di yeel, ak tambali mooy fichiers clés: point d'entrée, flux de données, ak parti bi lay xam.",
          title: 'Explique code bi'
        },
        'write-tests': {
          body: 'Seysa tësër bi biɱ woy bi lay def, diŋg ci biɱu fails ci kinaa nga fix. Run bu, demis output bi.',
          title: 'Seysa tësër biɱu mbir'
        },
        'find-bug': {
          body: 'Find nga kine [symptom] di xéey. Formel hypotees bu yenn, soxlaa wala koom bu, ci mesure, dëgg teŋ nga sopp code.',
          title: 'Find bug bi'
        },
        'tighten-diff': {
          body: 'Minimize biɱ woy bi ci diff bu gaaw ci yéem probleem bi. Lëmm biɱ lay def nga tëkk, ak nga kine.',
          title: 'Mbir diff bi bu gaaw'
        },
        'scaffold-feature': {
          body: "Scaffol [feature] bu bees: modèle de données, point d'entrée, tësër ak documentation. Won nom bu bees fichier bi nga créy.",
          title: 'Scaffol yéem fonctionnalité'
        },
        'write-readme': {
          body: 'Seysa README bu project bi: kine lay teg, kine lanu run, kine lanu verifiyé li teg, ak limite biɱu yéem.',
          title: 'Seysa README bi'
        },
        'api-endpoint': {
          body: "Add yéem endpoint bu [resource]: route, validation, cas d'erreur ak yenn tësër bu bees cas. Suivre les patterns biɱu bi.",
          title: 'Add yéem endpoint'
        },
        'ui-component': {
          body: 'Build [component] ci primitives biɱu bi: états bu loading, vide, erreur ak plein, ak accès clavier.',
          title: 'Build yéem composant UI'
        },
        'sample-data': {
          body: "Génère données d'exemple réalistes bu [entity]: 20 ligne bi di gune edge case bi UI bi doit encaisser.",
          title: "Génère données d'exemple"
        },
        'rename-across': {
          body: 'Soppi [old name] nekk [new name] fépp fo mu toolu, including tests, docs ak config. Wonal ma li nga soppi before editing.',
          title: 'Soppi ci codebase bi yépp'
        },
        'extract-function': {
          body: 'Jël [block] boppam ba def ko ci function bu am tur ak test. Taxawu mu liggéey ni mu liggéeyoon te wax lu tax tur bi baax.',
          title: 'Jël function'
        },
        'migrate-api': {
          body: 'Yékkati [call site] ba mu nekk [new API]. Listal li ci soppi yépp te defal lu ko test.',
          title: 'Yékkati ci API bu bees bi'
        },
        'update-deps': {
          body: 'Update [dependency] ba mu nekk version bi gën a bees te compatible, run checks yi, te wax li xàtt ci diff bi fix ko.',
          title: 'Yeesal dependans yi'
        },
        'format-pass': {
          body: 'Run formatter ci [path] ci commit bu boppam ngir li ci gën a leer. Wonne ne formatting rekk la.',
          title: 'Pass formatter rekk'
        },
        'tour-codebase': {
          body: 'Jox ma tour ci codebase bi: fildé yu bees yi ñu gën a explain li ci nekk, ci order bi baax, ak benn sentence ci benn.',
          title: 'Tour codebase bi'
        },
        'teach-concept': {
          body: 'Jàngal ma [concept] te tàmbali ci li ma xam ci [related thing], ak benn example ak benn trap.',
          title: 'Jàngal ma concept bi'
        },
        'trace-dataflow': {
          body: 'Sutural [value] ba mu tàmbali fo mu dugg ci system bi ba fo mu storage ak render. Waxal fildé ak function fo mu jàll.',
          title: 'Sutural data flow bi'
        },
        'quiz-me': {
          body: 'Quiz ma ci [topic] ak jàngu yu bees yi gën a jafe, te explain li ma xàtt.',
          title: 'Quiz ma'
        },
        'reading-list': {
          body: 'Jox ma listu jàngu ci [topic]: primary sources yi first, te wax li benn-benn di answer ak li mu dul answer.',
          title: 'Curate listu jàngu'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] te wax top three costs yi ak numbers. Bul soppi lu nekk ba measurement bi repeat.',
          title: 'Profile hot path bi'
        },
        'reduce-tokens': {
          body: 'Wàññi token cost [prompt or request] ba mu nekk half without losing li ci change answer bi. Wonne li mu doon ak li mu nekk.',
          title: 'Wàññi token cost'
        },
        'cache-plan': {
          body: 'Design cache [call]: key, invalidation, staleness risk ak test bi wonne ne stale read mënul am.',
          title: 'Dugg ci cache'
        },
        'query-tuning': {
          body: 'Jàm [query] di móó teg dëgg seen plan bi nekk fii ci seen bi. Suuf plan bi topp woypp, wax ko kàddu nga doy stop.',
          title: 'Sos query bi'
        },
        'bundle-size': {
          body: 'Explain kàddu [bundle] mooy teg [size] mbaa dem ci seen bi topp woypp. Waxtaan soxla yiiw [size] bi.',
          title: 'Minis bundle bi'
        },
        'set-tone': {
          body: 'Ci suuf dëgg bi, jaaw ci [tone, e.g. blunt and short]. Defar code ak commits ci English.',
          title: 'Buɱ ton bi'
        },
        'set-format': {
          body: 'Jaaw ci soxla bi lépp, di naat seen kàddu ci teŋteŋ. Ndaw preamble, ndaw yecc mbir bi.',
          title: 'Buɱ format jaaw bi'
        },
        'define-boundaries': {
          body: 'Ràmm nàk seen règle bi ci projet bi: bés [do this], dàgg [do that]. Apply ci seen bi ci kàddu nga soxla.',
          title: 'Define kàddu nga dëgg ak kàddu nga dàgg'
        },
        'remember-context': {
          body: 'Dab this ci context bi teŋ seen bi: [fact]. Ndaw it ci session yi yër yi ci kàddu nga soxla.',
          title: 'Ràmm context bi'
        },
        'explain-my-style': {
          body: 'Li my messages yi yër yi, describe my style bi ci faar buñ, di naat wax nga yeel nga sopp ci nga soxla.',
          title: 'Li my style bi'
        },
        'release-checklist': {
          body: 'Sép checklist release bi ci [version]: kàddu bi di verify, kàddu bi di ship, kàddu bi di annonce, ak seen rollback trigger.',
          title: 'Checklist release bi'
        },
        'migration-plan': {
          body: 'Sép plan migration bi ci [change]: lëm buñ bi, kàddu bi di run yi góó ci seen bi, ak kàddu nga verify chaque étape.',
          title: 'Plan migration bi'
        },
        'test-plan': {
          body: 'Sép plan test bi ci [feature]: cas bi amu seen xam, test buñ kër, ak kàddu nga bi nga sàb nga lépp.',
          title: 'Plan test bi'
        },
        'risk-register': {
          body: 'Li les risques bu [plan] ak probabilité, impact, ak signal buñ kër teŋ bi ci kër yi.',
          title: 'Registre des risques bi'
        },
        'rollback-plan': {
          body: 'Sép plan rollback bi ci [change]: pas yi yër yi di seen bi, données bi di dugg, ak kàddu nga waxtaan soxla rollback bi mooy doŋ.',
          title: 'Plan rollback bi'
        },
        'debug-repro': {
          body: 'Defar li gën a ndaw ngir wone [bug] bi ak ni muy doxul. Bul def solution ba repro bi dëgër.',
          title: 'Defar reproduction'
        },
        'read-stacktrace': {
          body: 'Jàngal stack trace bi, waxal frame bi gën a wàllu sunu kood, ak ni kood bi doxoon ci jamono jooxe.',
          title: 'Jàngal stack trace bi'
        },
        'flaky-test': {
          body: 'Xool lu tax [test] bi nekku flaky: ndax timing la, shared state walla environment bi? Joxé xéewal yi, nga def solution bi.',
          title: 'Dëgëral test flaky'
        },
        'env-diff': {
          body: 'Compare environment bi [thing] bi doxul ak environment bi mu dox: version yi, path yi, env vars yi, ak permission yi.',
          title: 'Compare environment yi'
        },
        'recover-state': {
          body: 'État bi broken la: [symptom]. Xool li fi nekk ci place, backup ko, nga def repair bi ci ay étape yu gën a leer.',
          title: 'Recover état broken'
        }
      }
    }
  },
  onboarding: {
    free: 'Mbooloo',
    change: 'Soppi',
    startChatting: 'Tàmbali',
    headerTitle: 'Nañu la waajal ak OpenAmer Agent',
    headerDesc: 'Boole ab joxekat model ngir tàmbali waxtaan. Ña ëpp ci tànneef yi ab klik rekk.',
    preparingInstall: 'OpenAmer di matal instale bi. Lii ëpp lu gàtt ci ab minit ci dox bu njëkk.',
    starting: 'Di tàmbali OpenAmer…',
    lookingUpProviders: 'Di seet joxekat yi...',
    collapse: 'Wañal',
    otherProviders: 'Yeneen joxeekat',
    haveApiKey: 'Am naa API key',
    chooseLater: 'Dinaa tann joxeekat ba léegi',
    recommended: 'Ñu koy digal',
    connected: 'Jokkook na',
    featuredPitch: 'Abonma bu benn, 300+ model yu dox — yooyu ñu koy digal ngir OpenAmer',
    fireworksPitch: 'API model bu jëm kanam — model yu Fireworks di wàll',
    openRouterPitch: 'Benn key, téeméer yu model — default bu baax',
    apiKeyOptions: {
      fireworks: {
        short: 'API model bu jëm kanam',
        description: 'Jokk bu jëm kanam ak model yu Fireworks AI di wàll.'
      },
      openrouter: {
        short: 'benn key, ay model yu bare',
        description: 'Dafay wàll téeméer yu model ci guddiq bu benn key. Default bu baax ngir install yu bees.'
      },
      openai: {
        short: 'Modɛl yu mel ni GPT',
        description: 'Jot bu jekk ci modɛl yu OpenAI.'
      },
      gemini: {
        short: 'Modɛl yu Gemini',
        description: 'Jot bu jekk ci modɛl yu Google Gemini.'
      },
      xai: {
        short: 'Modɛl yu Grok',
        description: 'Jot bu jekk ci modɛl yu xAI Grok.'
      },
      local: {
        short: 'bu ñu bopp di tënk',
        description:
          'Tëraal OpenAmer ci ab bënnu jokkoo bu lokal walla bu ñu bopp di tënk, bu méngoo ak OpenAI (vLLM, llama.cpp, Ollama, ak yeneen).'
      }
    },
    backToSignIn: 'Dellu ci duggu',
    getKey: 'Jot ab caabi',
    replaceCurrent: 'Soppi valeur bi fi mu ne',
    pasteApiKey: 'Takk caabi API bi',
    localApiKeyPlaceholder: 'Caabi API (soo bëgg — rekk su sa wàll la sox)',
    couldNotSave: 'Mënuloo denc xibaar bi.',
    connecting: 'Di jokkoo',
    update: 'Yeesal',
    flowSubtitles: {
      pkce: 'Ubbi sa browser ngir dugg, ginnaaw bii di wéy fii',
      device_code: 'Ubbi xët bu seet ci sa browser — OpenAmer di jokkoo boppam',
      external: 'Dugg benn yoon ci sa terminale, ginnaaw bii dellu ci waxtaan'
    },
    startingSignIn: provider => `Di tàmbali dugg ci ${provider}...`,
    verifyingCode: provider => `Di seet sa kóod ak ${provider}...`,
    connectedProvider: provider => `${provider} jokkoo na`,
    connectedPicking: provider => `${provider} jokkoo na. Di tànn modèle bu njëkk...`,
    signInFailed: 'Dugg bi jàll. Jéemaat.',
    pickDifferentProvider: 'Lu mal woy provider yi ci benn',
    signInWith: provider => `Sokk ci ${provider}`,
    openedBrowser: provider => `Dañu ubbi ${provider} ci sa browser.`,
    authorizeThere: 'Awor OpenAmer lii.',
    copyAuthCode: 'Kopiy code dund bu ci tees bi.',
    pasteAuthCode: 'Tees code dund bu',
    reopenAuthPage: 'Sakass page dund bu',
    autoBrowser: provider =>
      `Dañu ubbi ${provider} ci sa browser. May OpenAmer permission fa, dinga connecté automaticment — amul lu ñuy copy walla collé.`,
    reopenSignInPage: 'Sakass page dugg bu',
    waitingAuthorize: 'Ndi tann dund bu...',
    externalPending: provider =>
      `${provider} dugg ci CLI boppam. Defal kómand bii ci terminal, soo dellusee tann "Duggu naa":`,
    signedIn: 'Nga dugg',
    deviceCodeOpened: provider => `Dañu ubbi ${provider} ci sa browser. Bind kood bi fa:`,
    reopenVerification: 'Sakass page verification bi',
    copy: 'Kopi',
    defaultModel: 'Modèle par défaut',
    freeTier: 'Palier gratis',
    pro: 'Profesionel',
    price: (input, output) => `${input} dugg / ${output} génn ci Mtok`,
    docs: provider => `${provider} dokimaa`
  },
  modelPicker: {
    title: 'Soppi modɛl',
    current: 'léegi:',
    unknown: '(xamul)',
    search: 'Tànn joxkat yi ak modɛl yi...',
    noModels: 'Amul modɛl bu ñu gis.',
    addProvider: 'Yokk joxkat',
    loadFailed: 'Mënul yebbi modɛl yi',
    noAuthenticatedProviders: 'Amul joxkat yu ñu dëggal.',
    proNeedsSubscription: 'Modɛl Pro yi soxla abonmaa OpenAmer bu ñu fay.',
    free: 'Mbooloo',
    freeTier: 'Taxawu mbooloo',
    priceTitle: 'Njëg dugg / génn ci million token',
    wasPrice: 'nekkoon',
    pro: 'Xam-xam'
  },
  modelVisibility: {
    title: 'Modɛl yi',
    search: 'Seet modɛl yi',
    noAuthenticatedProviders: 'Amul joxkat yu ñu dëggal.',
    addProvider: 'Yokk joxkat…'
  },
  shell: {
    windowControls: 'Kontrool fenet yi',
    paneControls: 'Kontrool panoo yi',
    appControls: 'Kontrool app bi',
    modelMenu: {
      search: 'Seet modɛl yi',
      noModels: 'Amul modɛl bu ñu gis',
      editModels: 'Soppi Modɛl yi…',
      refreshModels: 'Yeesal Modɛl yi',
      fast: 'Gaaw'
    },
    modelOptions: {
      noOptions: 'Amul tànn ci modɛl bii',
      options: 'Tànn yi',
      thinking: 'Xalaat',
      fast: 'Gaaw',
      effort: 'Jëf',
      minimal: 'Tuuti',
      low: 'Suuf',
      medium: 'Digg',
      high: 'Kawe',
      xhigh: 'Kawe lool',
      max: 'Maks',
      ultra: 'Ku ëpp',
      updateFailed: 'Mise à jour option modèle bi a rëcc',
      fastFailed: 'Mise à jour mode rapide bi a rëcc'
    },
    gatewayMenu: {
      gateway: 'Bàjje',
      connected: 'Connecté',
      connecting: 'Li connecte',
      offline: 'Amul reso',
      inferenceReady: 'Inference di prêt',
      inferenceNotReady: 'Inference di pas prêt',
      checkingInference: 'Ndi vérifie inference',
      disconnected: 'Déconnecté',
      openSystem: 'Sakass panneau système bi',
      connection: label => `Connexion: ${label}`,
      recentActivity: 'Activité récente',
      viewAllLogs: 'Gis tout logs →',
      messagingPlatforms: 'Plateformes de messagerie'
    },
    approvalMode: {
      title: 'Mode approbation',
      ariaLabel: mode => `Modèl approuvaison: ${mode}`,
      manual: 'Bu loxo',
      manualDescription: 'Dëmande ci girm actions mooy requires approbation',
      smart: 'Xelmu',
      smartDescription: 'Évalue actions automatiquement di teug dund bu si nécessaire',
      off: 'Éteint',
      offDescription: 'Exécute sans invite approbation'
    },
    statusbar: {
      unknown: 'Inconnu',
      restart: 'Redémarrer',
      update: 'Mise à jour',
      updateInProgress: 'Mise à jour di en cours',
      commitsBehind: (count, branch) => `${count} komit${count === 1 ? '' : 's'} ci ginnaaw ${branch}`,
      desktopVersion: version => `OpenAmer Biro v${version}`,
      backendVersion: version => `Sàpp v${version}`,
      clientLabel: version => `Kliaan v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Lokk: ${host}`,
      connectionCloud: host => `Niir: ${host}`,
      connectionCloudTooltip: host => `Connecté ci OpenAmer Cloud ci ${host} · clickal ngir manage`,
      connectionSshTooltip: host => `Connecté via SSH ci ${host} · clickal ngir manage`,
      connectionRemoteTooltip: host => `Connecté ci remote backend ${host} · clickal ngir manage`,
      backendLabel: version => `Ginnaaw v${version}`,
      commit: sha => `Tëral ${sha}`,
      branch: branch => `branche ${branch}`,
      closeCommandCenter: 'Ferme Command Center',
      openCommandCenter: 'Sakass Command Center',
      showTerminal: 'Montre terminal',
      hideTerminal: 'Masque terminal',
      gateway: 'Porte',
      gatewayReady: 'prêt',
      gatewayNeedsSetup: 'Doit être configuré',
      gatewayChecking: 'Ndi vérifie',
      gatewayConnecting: 'Li connecte',
      gatewayOffline: 'Hors ligne',
      gatewayRestarting: 'Li redémarre…',
      gatewayTitle: 'Statu bunt xalaat OpenAmer',
      agents: 'Jëfkat yi',
      closeAgents: 'Tëj jëfkat yi',
      openAgents: 'Ubbi jëfkat yi',
      subagents: count => `${count} jëfkat suuf${count === 1 ? '' : 's'}`,
      failed: count => `${count} jeex na`,
      running: count => `${count} dox na`,
      cron: 'Tàggat',
      openCron: 'Ubbi liggéey yi di tàggat',
      webhooks: 'Jokkoo Web',
      openWebhooks: 'Ubbi jokkoo Web yi',
      starmap: 'Grafik Fattali',
      openStarmap: 'Ubbi grafik fattali',
      turnRunning: 'Mu ngi dox',
      currentTurnElapsed: 'Waxtu turn bi weesu',
      contextUsage: 'Jëfandikoo konteks',
      contextUsagePanel: {
        categories: {
          conversation: 'Waxtaan',
          mcp: 'MCP',
          memory: 'Fattali',
          rules: 'Yoon yi',
          skills: 'Xam-xam yi',
          subagent_definitions: 'Tënki subagent yi',
          system_prompt: 'Ndigëlu sistema',
          tool_definitions: 'Tënki jumtukaay yi'
        },
        empty: 'Kontëks amul ba léegi',
        loading: 'Tëraali bi ngi yeb…',
        percentFull: percent => `${percent}% Mucc`,
        title: 'Jëfandikoo kontëks',
        tokenSummary: (used, max) => `${used} / ${max} Token yi`
      },
      openContextUsage: 'Ubbi tëraali jëfandikoo kontëks',
      session: 'Sesioŋ',
      runtimeSessionElapsed: 'Session runtime bi diay waxtaan',
      yoloOn:
        'YOLO bi dal — command danger yi di auto-approve. Click bu kenn mo off. Shift+click toggles mo yi global.',
      yoloOff: 'YOLO bi ndox — click bu auto-approve command danger yi. Shift+click toggles mo yi global.',
      modelNone: 'kenn',
      noModel: 'modèl kenn',
      switchModel: 'Soxla modèl',
      openModelPicker: 'Open picker modèl bi',
      modelPinned: 'pinne bi nga bëccëg ; chats yi lay yër it mi lay modèl default bi',
      modelTitle: (provider, model) => `Modèl · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  assistant: {
    clarify: {
      notReady: 'Laaj bu leer parewul ba léegi',
      gatewayDisconnected: 'Buntub OpenAmer bokkuwul',
      sendFailed: 'Mënul yónnee tontu laaj bi',
      loadingQuestion: 'Yebal laaj…',
      other: 'Beneen (bind sa tontu)',
      placeholder: 'Bind sa tontu…',
      skip: 'Bàyyi',
      skipped: 'Bàyyi nañu',
      continueLabel: 'Wéy',
      lateAnswerTip: 'Tërale tontu bi niki bataaxal bu topp',
      lateAnswerHint: 'Laaj bi xaarul. Tànn benn xalaat ngir tërale ko niki bataaxal bu topp.',
      lateAnswer: (question, choice) => `Ci: “${question}” — sama tontu: ${choice}`
    },
    tool: {
      code: 'Kod',
      copyCode: 'Kopi kod',
      renderingImage: 'Ci di defar nataal',
      copyOutput: 'Kopi njeelta',
      copyCommand: 'Kopi ndigal',
      copyContent: 'Kopi kontenu',
      copyUrl: 'Kopi URL',
      copyResults: 'Kopi njeelta yi',
      copyQuery: 'Kopi laaj',
      copyFile: 'Kopi dosiye',
      copyPath: 'Kopi yoon',
      outputAlt: 'Njeelta jumtukaay',
      rawResponse: 'Tontu bu ñu defarul',
      copyActivity: 'Kopi jëf',
      recoveredOne: 'Dellu na ginnaaw 1 tàmbu bu jàl',
      failedOne: '1 tàmbu jàl na',
      statusRunning: 'Ci dox',
      statusError: 'Njumte',
      statusRecovered: 'Dellu na',
      statusDone: 'Jeex na',
      actions: {
        read: 'Jàng',
        reading: 'Ci jàng',
        opened: 'Ubbi na',
        opening: 'Ci ubbi',
        failedToOpen: 'Mënul ubbi',
        searched: 'Seet na',
        searching: 'Ci seet',
        ran: 'Doxal na',
        running: 'Ci dox',
        ranCode: 'Doxal na code',
        runningCode: 'Doxal script'
      },
      recoveredMany: count => `Dellu na ginnaaw ${count} étape yu amul ndam`,
      failedMany: count => `${count} étape amul ndam`,
      prefixes: {
        browser: 'Jumtukaayu web',
        web: 'Web'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Muy dox ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Muy dox ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Bësal na mbir bu xët',
          pending: 'Muy bësal mbir bu xët',
          pendingAction: 'Muy bësal'
        },
        browser_fill: {
          done: 'Fars na tool bu form',
          pending: 'Muy fars tool bu form',
          pendingAction: 'Dëbb'
        },
        browser_navigate: {
          done: 'Xët bi ubbiku',
          pending: 'Ubbi xët bi',
          pendingAction: 'Ubbi'
        },
        browser_snapshot: {
          done: 'Nataal xët bi ñu jël',
          pending: 'Di jël nataal xët bi',
          pendingAction: 'Di jël'
        },
        browser_take_screenshot: {
          done: 'Nataal ekraan bi ñu jël',
          pending: 'Di jël nataal ekraan bi',
          pendingAction: 'Di jël'
        },
        browser_type: {
          done: 'Ñu bind ci xët bi',
          pending: 'Di bind ci xët bi',
          pendingAction: 'Bind'
        },
        clarify: {
          done: 'Laaj na laaj',
          pending: 'Mu ngi laaj laaj',
          pendingAction: 'Laaj'
        },
        cronjob: {
          done: 'Liggéey Cron',
          pending: 'Tëral liggéey Cron',
          pendingAction: 'Tëral'
        },
        edit_file: {
          done: 'Soppi na fichier',
          pending: 'Mu ngi soppi fichier',
          pendingAction: 'Soppi'
        },
        execute_code: {
          done: 'Dawal na code',
          pending: 'Bind script',
          pendingAction: 'Defar script'
        },
        image_generate: {
          done: 'Nataal bu ñu sos',
          pending: 'Mungi sos nataal',
          pendingAction: 'Mungi sos'
        },
        list_files: {
          done: 'Fichier yi ñu lim',
          pending: 'Mungi lim fichier yi',
          pendingAction: 'Mungi lim'
        },
        patch: {
          done: 'Fichier bu ñu patch',
          pending: 'Mungi patch fichier bi',
          pendingAction: 'Mungi patch'
        },
        read_file: {
          done: 'Fichier bu ñu jàng',
          pending: 'Mungi jàng fichier bi',
          pendingAction: 'Jàng'
        },
        search_files: {
          done: 'Wut na fichye yi',
          pending: 'Wut fichye yi',
          pendingAction: 'Wut'
        },
        session_search_recall: {
          done: 'Wut na taarix sësion yi',
          pending: 'Wut taarix sësion yi',
          pendingAction: 'Wut'
        },
        terminal: {
          done: 'Def na komaand',
          pending: 'Def komaand',
          pendingAction: 'Dox'
        },
        todo: {
          done: 'Yeesal na todo yi',
          pending: 'Yeesal todo yi',
          pendingAction: 'Yeesal'
        },
        vision_analyze: {
          done: 'Xemmel nataal',
          pending: 'Di xemmel nataal',
          pendingAction: 'Di xemmel'
        },
        web_extract: {
          done: 'Jàng xët web',
          pending: 'Di jàng xët web',
          pendingAction: 'Di jàng'
        },
        web_search: {
          done: 'Wut ci web',
          pending: 'Di wut ci web',
          pendingAction: 'Di wut'
        },
        write_file: {
          done: 'Soppi fiye',
          pending: 'Di soppi fiye',
          pendingAction: 'Ñaɗte'
        }
      }
    },
    thread: {
      loadingSession: 'Di yebbi seans',
      showEarlier: 'Wone bataaxal yu jiitu',
      loadingResponse: 'OpenAmer di yebbi tontu',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Di xalaat',
      today: time => `Tey, ${time}`,
      yesterday: time => `Démb, ${time}`,
      copy: 'Kopi',
      refresh: 'Yeesal',
      moreActions: 'Yeneen jëf',
      branchNewChat: 'Bànqaas ci waxtaan bu bees',
      dismissError: 'Neenal njuumte',
      readAloudFailed: 'Jàng ci kaw doxul',
      preparingAudio: 'Di waajal son...',
      stopReading: 'Taxawal jàng',
      readAloud: 'Jàng ci kaw',
      editMessage: 'Soppi bataaxal',
      expandMessage: 'Raxas bataaxal',
      scrollToBottom: 'Wutu ci suuf',
      stop: 'Taxawal',
      restorePrevious: 'Delloo barab-saytu bi jiitu',
      restoreCheckpoint: 'Delloo barab-saytu',
      restoreFromHere: 'Delloo barab-saytu — defaat ci laaj bii',
      restoreTitle: 'Delloo ci barab-saytu bii?',
      restoreBody: 'Lépp lu nekk ci ginnaaw prompt bii, ñu koy far ci waxtaan wi, te prompt bi dina doxaat fi.',
      restoreConfirm: 'Delloo & doxaat',
      restoreNext: 'Delloo checkpoint bi ci topp',
      goForward: 'Jëm ci kanam',
      sendEdited: 'Yónnee bataaxal bi ñu soppi',
      attachingFile: 'Dokke…'
    },
    approval: {
      gatewayDisconnected: 'Portail OpenAmer bii jokkoowul',
      sendFailed: 'Mënul yónnee tontu ndigal bi',
      run: 'Doxal',
      command: 'Ndigal',
      moreOptions: 'Yeneen cuub ndigal',
      allowSession: 'May session bii',
      alwaysAllowMenu: 'Jox ndigal saa su fekkee…',
      jumpToApproval: 'Ndigal la soxla',
      reject: 'Bañ',
      alwaysTitle: 'Jox sa ndigal komand bii saa su fekkee?',
      alwaysDescription: pattern =>
        `Bii dafay yokk màndarga “${pattern}” ci sa limu ndigal bu sax (~/.openamer/config.yaml). OpenAmer du la laajaat ci komand yu mel noonu — ci bii jollof walla ci yeneen yu ñëw.`,
      alwaysAllow: 'Jox ndigal saa su fekkee'
    }
  },
  desktop: {
    openImage: 'Ubbi nataal',
    downloadImage: 'Yett nataal',
    savingImage: 'Denc nataal',
    imagePreviewFailed: 'Xool nataal bi mënul',
    imageAttach: 'Boole nataal',
    imageWriteFailed: 'Bind nataal bi ci disik bi mënul.',
    imageAttachFailed: 'Boole nataal bi mënul',
    attachImages: 'Boole nataal yi',
    clipboard: 'Klippbord',
    noClipboardImage: 'Amul nataal ci klippbord bi',
    clipboardPasteFailed: 'Tëx ci klippbord bi mënul',
    dropFiles: 'Wàcce fichye yi',
    handoff: {
      pickPlatform: 'Tànn barab',
      timedOut: 'Waxtu xaar gateway bi jeex na. Ndax `openamer gateway` bi dox na?',
      success: platform => `Transféré ci ${platform}. Resume ci kesa waxtu.`,
      systemNote: platform => `↻ Transféré ci ${platform} — resume ci kesa waxtu.`,
      failed: error => `Joxe bi jàll na: ${error}`
    },
    audioReadFailed: 'Mbaal a ngi ko read audio teg bi',
    sessionUnavailable: 'Session bi nyoone',
    createSessionFailed: 'Mbaal a ngi ko create session bu bees bi',
    promptFailed: 'Prompt bi fails',
    providerCredentialRequired: 'Dugg credential provider bi kà nga bobo message bi ci seen bi kàr.',
    emptySlashCommand: 'komand slash bi vide',
    desktopCommands: 'Komand Desktop',
    skillCommandsAvailable: count => `${count} ndigal yu xam-xam a ngi jàppandi.`,
    warningLine: message => `avertissement: ${message}`,
    yoloArmed: 'YOLO bi armed ci chat bi',
    yoloOff: 'YOLO bi ddu',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} ci saas bii`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Mbaal a ngi ko toggle YOLO bi',
    profileStatus: current =>
      `Profile: ${current}. Ñëpp /profile <name> wala picker "Session bu bees" nga start chat ci profile bu bees.`,
    unknownProfile: 'Profile bu mak',
    noProfileNamed: (target, available) => `Naka profile bu mak "${target}". Di soxla: ${available}`,
    newChatsProfile: name => `Chat bu bees di gëst profile ${name}.`,
    setProfileFailed: 'Mbaal a ngi ko sett profile bi',
    sttDisabled: 'Speech-to-text bi nekk ci settings.',
    stopFailed: 'Stop bi fails',
    regenerateFailed: 'Regenerate bi fails',
    editFailed: 'Edit bi fails',
    resumeFailed: 'Resume bi fails',
    resumeStrandedTitle: 'Mbaal a ngi ko charger session bi',
    resumeStrandedBody:
      'Koneksion bi ci session bi fails, baautomatic retries di ddu. Sees gateway bi nga dugg, nga try mbay.',
    resumeRetry: 'Try mbay',
    nothingToBranch: 'Naka fi branch',
    branchNeedsChat: 'Start wala resume chat kàr nga branch chat bi.',
    sessionBusy: 'Session bi mbisse',
    branchStopCurrent: 'Stop tour bi di kàr nga branch chat bi.',
    branchNoText: 'Message bi naka texte bu fi branch.',
    branchTitle: n => `Brouillon: Branch #${n}`,
    branchFailed: 'Branch bi fails',
    deleteFailed: 'Delete bi fails',
    archived: 'Archivé',
    archiveFailed: 'Archive bi fails',
    cwdChangeFailed: 'Change répertoire de travail bi fails',
    cwdStagedTitle: 'Répertoire de travail bi staged',
    cwdStagedMessage: 'Redémarre backend desktop bi nga apply changement cwd ci session active bi.',
    modelSwitchFailed: 'Switch modèle bi fails',
    sessionExported: 'Session bi exporté',
    sessionExportFailed: 'Mbaal a ngi ko export session bi',
    imageSaved: 'Image bi saved',
    downloadStarted: 'Download bi begun',
    restartToUseSaveImage: 'Redémarre OpenAmer Desktop nga gëst Enregistrer image.',
    restartToSaveImages: 'Redémarre OpenAmer Desktop nga save images',
    imageDownloadFailed: 'Download image bi fails'
  },
  errors: {
    genericFailure: 'Am na jëf ju bon',
    boundaryTitle: 'Am na jéex ci interfaas bi',
    boundaryDesc: 'Xool bi jot na njumte bu ñu koy xaaralul. Waxtaan yi ak setti yi am na ñu.',
    reloadWindow: 'Yeesal window bi',
    openLogs: 'Ubbi log yi'
  },
  ui: {
    search: {
      clear: 'Far seet bi'
    },
    pagination: {
      label: 'Pajinasion',
      previous: 'Jiitu',
      previousAria: 'Dem ci xët bi jiitu',
      next: 'Topp',
      nextAria: 'Dem ci xët bi topp'
    },
    sidebar: {
      title: 'Barab këmba',
      description: 'Wone barab këmba bu mobil bi.',
      toggle: 'Soppi barab këmba'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Software rendering active — remote display gise nañu ko (${reason}). GPU acceleration dëkk na ngir féexe ba mu bañ a xuloo.`
  },
  webhooks: {
    search: 'Seet yégle yu web...',
    loading: 'Yeb yégle yu web...',
    loadFailed: 'Yeb yégle yu web yi lajj na',
    subscriptions: (count: number) => `Bindu yi (${count})`,
    hint: 'Soppi yi ci bindu yi dañuy daldi jëfe bu jotukaay bi di dox. Bindu yi ñu suuxal dañuy bañ xew-xew yiy ñëw.',
    empty: 'Amagul benn bindu ci yégle yu web.',
    disabledTitle: 'Jotukaayu yégle yu web suux na',
    disabledBody:
      'Yégle yu web am nañu seen boppu taxawaayu jokkalekaay. Suqali leen fii ngir nangu xew-xew yu HTTP yiy ñëw; yooni waxtaan dañuy soxla rekk bu bindu di yónnee ci Telegram, Discord, Slack walla beneen yoon.',
    enable: 'Sàjj webhooks',
    enabling: 'Mi ngi sàjj...',
    enabled: (name: string) => `Sàjj na: "${name}"`,
    disabled: (name: string) => `Suuxal na: "${name}"`,
    enableRow: 'Sàjj',
    disableRow: 'Suuxal',
    delete: 'Màbb',
    deleting: 'Mi ngi màbb...',
    deleted: 'Màbb nañu webhook bi',
    deleteTitle: 'Màbb webhook bi',
    deleteDescPrefix: 'Lii dina far ba fàww ',
    deleteDescSuffix: '. Kenn mënu koo delloo gannaaw.',
    deleteFailed: (name: string) => `Mëneesul far "${name}"`,
    toggleFailed: (name: string) => `Mëneesul yeesal "${name}"`,
    newSubscription: 'Abonemaŋ bu bees',
    restarting: 'Jàllukaay bi mi ngi tàmbaliwaat...',
    restartNeeded: 'Yégle yu web yi sàjj nañu, waaye fàww jàllukaay bi tàmbaliwaat ngir joteekaay bi man a jokkoo.',
    restartGateway: 'Tàmbaliwaat jàllukaay bi',
    restartingGateway: 'Mi ngi tàmbaliwaat...',
    restartFailed: (detail: string) => `Tàmbaliwaat jàllukaay bi lajj na${detail}`,
    enabledRestarting: 'Yégle yu web yi sàjj nañu; jàllukaay bi mi ngi tàmbaliwaat...',
    all: '(yépp)',
    deliverOnly: 'yónnee rekk',
    createdTitle: 'Sos nañu abonemaŋ bi',
    createdSecretHint: 'Duppil caabi sutura bi léegi — benn yoon rekk lañu koy wone.',
    webhookUrl: 'URL-u woote web',
    secretOnce: 'Caabi sutura (benn yoon rekk lañu koy wone)',
    done: 'Jeex na',
    fieldName: 'Tur',
    fieldNamePlaceholder: 'ci misaal, github-yónnee',
    fieldDescription: 'Faramfàcce',
    fieldDescriptionPlaceholder: 'Li woote web bii di def (warul)',
    fieldEvents: 'Xew-xew yi',
    fieldEventsPlaceholder: 'tàggale ak ay virgule, bàyyil mu neen ngir tànn lépp',
    fieldSkills: 'Mën-mën yi',
    fieldSkillsPlaceholder: 'turi mën-mën yi, tàggale ak ay virgule (warul)',
    fieldDeliver: 'Yónnee ci',
    fieldDeliverOnly: 'Yónnee rootaan yi rekk',
    fieldPrompt: 'Ndénkaane',
    fieldPromptPlaceholder: 'Ndénkaane yi ndaw li war a topp bu woote web bii tàmbalee (bëgg-bëgg)',
    nameRequired: 'Tur war na am',
    create: 'Sos',
    creating: 'Mi ngi sos...',
    created: 'Sos nañu ko',
    createFailed: (detail: string) => `Sos gi antuwul: ${detail}`,
    copy: 'Sotti',
    deliverOptions: {
      log: 'Jaar-jaar',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Bataaxalu elektoronik',
      github_comment: 'Kàddu ci GitHub'
    }
  },
  profiles: {
    close: 'Tëj porofil yi',
    nameHint: 'Araf yu ndaw, sifër, rëdd yu gàtt ak rëdd yu suuf. War na tàmbalee ak araf walla sifër.',
    title: 'Porofil yi',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Seet porofil...',
    loading: 'Yeb porofil yi...',
    newProfile: 'Porofil bu bees',
    allProfiles: 'Porofil yépp',
    showAllProfiles: 'Wone porofil yépp',
    switchToProfile: name => `Jàll ci ${name}`,
    manageProfiles: 'Saytu porofil yi…',
    actionsFor: name => `Jëf yi ngir ${name}`,
    color: 'Melo…',
    colorFor: name => `Melo ngir ${name}`,
    setColor: color => `Tànn melo ${color}`,
    autoColor: 'Ci boppam',
    noProfiles: 'Amagul benn porofil.',
    selectPrompt: 'Tànn porofil ngir gis ay leeralam.',
    refresh: 'Yeesal porofil yi',
    refreshing: 'Yeesal porofil yi di dox',
    default: 'ci ñàkk ndigal',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'wër-ndombo',
    defaultBadge: 'Ci ñàkk ndigal',
    rename: 'Soppi tur',
    renameMenu: 'Soppi tur…',
    editSoul: 'Soppi SOUL.md…',
    copySetup: 'Sotti jekk-jekkal bi',
    copying: 'Mi ngi sotti...',
    modelLabel: 'Royuwaay',
    skillsLabel: 'Mën-mën',
    notSet: 'Sampuñu ko',
    soulDesc: 'Ndénkaanu sistem bi ak ndénkaani jikko yi ñu boole ci bii porofil.',
    soulOptional: 'du lu war',
    soulPlaceholder: mode => `Ndénkaanu sistem / jikko bu bii porofil.
Bàyyil mu neen ngir wéy di jëfandikoo ${mode} bu ñu def ci njëlbéen.`,
    soulPlaceholderCloned: 'ñu sotti ko',
    soulPlaceholderEmpty: 'neen',
    unsavedChanges: 'Soppi yi ñu dencul',
    loadingSoul: 'Mi ngi yeb SOUL.md...',
    emptySoul: 'SOUL.md neen na — tàmbal bind jikko bi...',
    saving: 'Mi ngi denc...',
    saveSoul: 'Denc SOUL.md',
    deleteTitle: 'Màbb porofil bi?',
    deleteDescPrefix: 'Lii dina màbb ',
    deleteDescMid: ' te far ',
    deleteDescSuffix: ' dencukaayam. Mëneesul delloo jëf jii.',
    deleting: 'Mi ngi far...',
    createDesc: 'Porofil yi ay bërabi OpenAmer yu boppu seen bopp: ñu am jekk-jekkal, mën-mën ak SOUL.md yu wuute.',
    nameLabel: 'Tur',
    cloneFrom: 'Sotti jóge ci',
    cloneFromNone: 'Benn (dara nekkul)',
    cloneFromDesc: 'Dafay sotti jekk-jekkal, mën-mën ak SOUL.md jóge ci porofil bi ñu tànn.',
    cloneFromDefault: 'Sotti jóge ci porofil bu ñakk ndigal',
    cloneFromDefaultDesc: 'Sotti jekk-jekkal, mën-mën ak SOUL.md jóge ci sa porofil bu ñakk ndigal.',
    invalidName: hint => `Tur bi baaxul. ${hint}`,
    nameRequired: 'Fàww nga joxe tur.',
    creating: 'Sos...',
    createAction: 'Sos porofil',
    renameTitle: 'Soppi turu porofil',
    renameDescPrefix: 'Soppi tur gi day yeesal dencukaayu porofil bi ak mbindi ëmb yi ci ',
    renameDescSuffix: '.',
    newNameLabel: 'Tur wu bees',
    renaming: 'Soppi tur...',
    created: 'Sos nañu porofil bi',
    renamed: 'Soppi nañu turu porofil bi',
    deleted: 'Far nañu porofil bi',
    setupCopied: 'Duppi nañu ndigalug samp gi',
    soulSaved: 'Denc nañu SOUL.md',
    failedLoad: 'Mëneesul yeb porofil yi',
    failedDelete: 'Mëneesul far porofil bi',
    failedCopy: 'Mëneesul duppi ndigalu samp bi',
    failedLoadSoul: 'Mëneesul yeb SOUL.md',
    failedSaveSoul: 'Mëneesul aar SOUL.md',
    failedCreate: 'Mëneesul sos porofil',
    failedRename: 'Mëneesul soppi turu porofil bi'
  },
  cron: {
    close: 'Tëj waxtali liggéey',
    title: 'Liggéey yiñ tëral',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Seet liggéey yiñ waxtal...',
    loading: 'Yeb liggéey yiñ waxtal...',
    states: {
      enabled: 'Suqali na',
      scheduled: 'Tëral nañu ko',
      running: 'Mi ngi dox',
      paused: 'Taxawlu na',
      disabled: 'Dakkal na',
      error: 'Njuumte',
      completed: 'Jeex na'
    },
    deliveryLabels: {
      local: 'Ordinatëër bii',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Bataaxalu elektaroniig'
    },
    scheduleLabels: {
      daily: 'Bés bu nekk',
      weekdays: 'Bési liggéey',
      weekly: 'Ayu-bés gu nekk',
      monthly: 'Weer wu nekk',
      hourly: 'Waxtu wu nekk',
      'every-15-minutes': 'Simili 15 yu nekk',
      custom: 'Bu ñu solal'
    },
    scheduleHints: {
      daily: 'Bés bu nekk ci 9:00 suba',
      weekdays: 'Altine ba Àjjuma ci 9:00 suba',
      weekly: 'Altine bu nekk ci 9:00 suba',
      monthly: 'Bés bu jëkk ci weer wu nekk ci 9:00 suba',
      hourly: 'Ci tàmbalug waxtu wu nekk',
      'every-15-minutes': 'Lugeen 15 minutes',
      custom: 'Cron syntax walla waxu nit'
    },
    days: {
      '0': 'Dimanche',
      '1': 'Lendi',
      '2': 'Talaata',
      '3': 'Alarba',
      '4': 'Alxamis',
      '5': 'Àjuma',
      '6': 'Sabat',
      '7': 'Dimanche'
    },
    dayFallback: value => `bes ${value}`,
    everyDayAt: time => `Bés bu nekk ci ${time}`,
    weekdaysAt: time => `Bésu liggéey ci ${time}`,
    everyDayOfWeekAt: (day, time) => `Bés bu nekk ${day} ci ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Ba month bu nekk ci bes ${dayOfMonth} ci ${time}`,
    topOfHour: 'Ci tëppu hour bu nekk',
    everyHourAt: minute => `Hour bu nekk ci :${minute}`,
    newCron: 'Cron bu bees',
    emptyDescNew:
      'Programmal prompt bu dox ci cron expression. OpenAmer dina ko doxal te yone résultat yi foofu nga tànn',
    emptyDescSearch: 'Sëttalal lu gën a rëy',
    emptyTitleNew: 'Amul liggéey yu tëral ba léegi.',
    emptyTitleSearch: 'Amul méngoo',
    last: 'Mujj:',
    next: 'Ñëw:',
    noRuns: 'Doxul dara ba léegi',
    manage: 'Say',
    showRuns: 'Wone dox',
    hideRuns: 'Nëbb dox',
    runHistory: 'Jaar-jaar dox',
    actionsFor: title => `Jëf ngir ${title}`,
    actionsTitle: 'Jëf yu liggéey cron',
    resume: 'Dellu cron',
    pause: 'Taxawal cron',
    resumeTitle: 'Dellu',
    pauseTitle: 'Taxawal',
    triggerNow: 'Doxal leegi',
    edit: 'Soppi cron',
    deleteTitle: 'Dindi liggéey cron?',
    deleteDescPrefix: 'Lii dina dindi ',
    deleteDescSuffix: ' ci sax. Dina taxaw leegi.',
    deleting: 'Dindi...',
    resumed: 'Cron dellu na',
    paused: 'Cron taxaw na',
    triggered: 'Cron dox na',
    deleted: 'Cron dindi na',
    created: 'Cron bi sos nañu',
    updated: 'Cron bi yeesal nañu',
    failedLoad: 'Nómbuloo yeb cron jobs yi',
    failedUpdate: 'Nómbuloo yeesal cron job bi',
    failedTrigger: 'Nómbuloo tambali cron job bi',
    failedDelete: 'Nómbuloo dindi cron job bi',
    failedSave: 'Nómbuloo denc cron job bi',
    editTitle: 'Soppi cron job bi',
    createTitle: 'Cron job bu bees',
    editDesc: 'Yeesal tàggat bi, wax bi, walla jublu yónnee bi. Soppi yi dinañu dox ci dox bi ñëw.',
    createDesc: 'Tàggat wax bi mu dox boppam. Jëfandikoo niitu cron walla wax bu xew-xew ni "15 minutes bu nekk".',
    nameLabel: 'Tur',
    namePlaceholder: 'Këralu suba',
    promptLabel: 'Tëral',
    promptPlaceholder: 'Fattalal samay xatou Slack yu ma coherenceul te yone ma 5 yu gëna am solo...',
    frequencyLabel: 'Anu',
    deliverLabel: 'Yone ko ci',
    deliverNeedsHomeChannel: 'dawal benn channelu kër ba pare',
    modelLabel: 'Modël',
    modelDefault: 'Default (modèlu àdduna)',
    customScheduleLabel: 'Programu personnalisé',
    customPlaceholder: '0 9 * * * walla béppu besu liggéey ci 9am',
    customHint: 'Expression cron, walla ay wax ni "béppu hour" walla "bésu liggéey ci 9am".',
    optional: 'Lu am solo',
    promptRequired: 'Faww nga bind prompt bi.',
    promptScheduleRequired: 'Faww nga bind prompt bi ak program bi.',
    scheduleRequired: 'Faww nga bind program bi.',
    scriptOnlyEditHint: 'Liggéeyu script rek (amul prompt AI). Id du liggéey bi:',
    saveChanges: 'Denc li change',
    createAction: 'Créer cron',
    tabs: {
      jobs: 'Liggéey yi',
      blueprints: 'Plan-yu-jàpp'
    },
    blueprints: {
      tab: 'Plan-yu-jàpp',
      startFrom: 'Tàmbalee ci',
      custom: 'Personel',
      subtitle: 'Automations yu ñu def ba pare',
      dialogDesc: 'Bind xam-xam yi te program ko.',
      scheduleIt: 'Program ko',
      scheduling: 'Nu program...',
      scheduled: 'Blueprint bi program nañu ko',
      loading: 'Nu charger blueprints yi...',
      failedLoad: 'Lu mënul charger blueprints yi',
      emptyTitle: 'Amul blueprint',
      emptyDesc: 'Amul automation blueprints ci backend bi.'
    },
    runOk: 'Wàll',
    runFailed: 'Jeex na'
  },
  artifacts: {
    search: 'Sëttal artifacts...',
    refresh: 'Soppe artefakt-yi',
    refreshing: 'Nu refresh artifacts yi',
    indexing: 'Nu indexer artifacts session yi',
    tabAll: 'Yépp',
    tabImages: 'Nataal',
    tabFiles: 'Fayil yi',
    tabLinks: 'Lien yi',
    noArtifactsTitle: 'Amul artifact yu jëgë',
    noArtifactsDesc: 'Ay nataal ak fayil yu généré yi dinañu won fii su session yi produceé leen.',
    failedLoad: 'Artifacts yi mënul charger',
    openFailed: 'Open mënul',
    itemsImage: 'nataal',
    itemsLink: 'lien yi',
    itemsFile: 'fayil yi',
    itemsGeneric: 'élément yi',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} ci ${total}`,
    goToPage: (itemLabel, page) => `Dem ci ${itemLabel} xët ${page}`,
    colTitleLink: 'Titre lien bi',
    colTitleFile: 'Tur',
    colTitleDefault: 'Titre / tur',
    colLocationLink: 'URL',
    colLocationFile: 'Yoon',
    colLocationDefault: 'Bërëb',
    colSession: 'Seesioŋ',
    kindImage: 'Nataal',
    kindFile: 'fayil',
    kindLink: 'lien',
    chat: 'Waxtu',
    copyUrl: 'Copier URL',
    copyPath: 'Copier yoon bi'
  },
  sidebar: {
    nav: {
      'new-session': 'Session bu bees',
      skills: 'Capacités',
      messaging: 'Xam-xam',
      artifacts: 'Xeeti liggéey'
    },
    searchAria: 'Sëttal sessions yi',
    searchPlaceholder: 'Sëttal sessions yi…',
    clearSearch: 'Effacer recherche',
    noMatch: query => `Amul session yu match “${query}”.`,
    results: 'Njuréef yi',
    pinned: 'Taqq',
    sessions: 'Saafara yi',
    cronJobs: 'Tëj cron',
    groupAriaGrouped: 'Woneel session yi ci benn liste',
    groupAriaUngrouped: 'Grupe session yi ci workspace',
    showProjects: 'Woneel projet yi',
    showSessions: 'Woneel session yi',
    groupTitleGrouped: 'Dindi groupe session yi',
    groupTitleUngrouped: 'Grupe ci workspace',
    allPinned: 'Lépp lu nekk fii pinne na. Dindi pinne benn chat ngir mu génn ci recents.',
    shiftClickHint: 'Shift-click ci benn chat ngir pinne ko',
    noWorkspace: 'Amul workspace',
    noProject: 'Amul projet',
    projectEmpty: 'Amul session ba léegi',
    noSessions: 'Amul session ba léegi',
    projects: {
      sectionLabel: 'Projet yi',
      newButton: 'Projet bu bees',
      createTitle: 'Projet bu bees',
      createDesc: 'Joxal workspace bi tur, te nga yokk benn folder walla lu ko ko gën.',
      renameTitle: 'Soppi tur projet bi',
      addFolderTitle: 'Yokk folder',
      namePlaceholder: 'n.ex. Skunkworks',
      foldersLabel: 'Folder yi',
      ideaLabel: 'Xalaat',
      ideaPlaceholder: 'Lan la projet bi di jëf? (dafay sàkkal IDEA.md)',
      ideaGenerate: 'Génne xalaat',
      ideaGenerating: 'Di génne...',
      ideaShuffle: 'Soppi template yi',
      noFolders: 'Amul folder yu yokk ba léegi.',
      addFolder: 'Yokk folder',
      primaryBadge: 'primaire',
      removeFolder: 'Dindi',
      create: 'Sàkk',
      menu: 'Action projet yi',
      menuRename: 'Soppi tur',
      menuAppearance: 'Xarala',
      noColor: 'Amul color',
      menuAddFolder: 'Yokk folder',
      menuSetActive: 'Def active',
      menuDelete: 'Fay',
      reveal: 'Woneel ci folder',
      copyPath: 'Copi chemin',
      removeFromSidebar: 'Fexe ci sidebar',
      createFailed: 'Mënul sàkk projet bi',
      staleBackend:
        'Update OpenAmer backend ngir sàkk projet yi — sa backend dafa yàgg lu ëpp desktop app bi (Settings → Updates → Backend).',
      deleteConfirm: 'Lii day dindi projet bi ci OpenAmer. File yi, git repos yi, ak worktrees yi, dunu ko jëf.',
      startWork: 'Worktree bu bees',
      newWorktreeTitle: 'Worktree bu bees',
      newWorktreeDesc: 'Joxal branch bi tur ngir worktree bi.',
      branchPlaceholder: 'n.ex. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Sëttal branch yi...',
      baseBranchNone: 'Amul branch yu nekk',
      startWorkFailed: 'Mënul sàkk worktree bi',
      convertBranch: 'Soppi branch...',
      convertBranchTitle: 'Soppi branch',
      convertBranchDesc: 'Oubri branch yi checked-out, walla sàkk worktree ngir branch bu nekk free.',
      convertBranchPlaceholder: 'Sëttal branch yi...',
      convertBranchInstead: 'Soppi benn branch bu nekk',
      branchOpenExisting: 'oubri',
      branchSwitchHome: 'dem ci home',
      branchCreateWorktree: 'worktree bu bees',
      branchesLoading: 'Di chargé branch yi...',
      noBranches: 'Gisuñu baat',
      removeWorktree: 'Dindi barab liggéey',
      removeWorktreeFailed: 'Mënul dindi barab liggéey (coppite yu ñu commitewul?)',
      removeWorktreeConfirm:
        'Dindi ko ci git (dindi dossier bu barab liggéey; branche bi dees koo denc), walla rekk nëbb liñ bi ci barabu këng te wàññi barab liggéey bi ci disk.',
      removeWorktreeDirty:
        'Barab liggéey bii am na coppite yu ñu commitewul. Dindi ko ci doole (dindi coppite yépp), walla rekk nëbb liñ bi te denc ko ci disk.',
      forceRemove: 'Dindi ci doole',
      enter: label => `Ubbi ${label}`,
      reorder: label => `Tëralaat ${label}`,
      toggle: label => `Ubbi/tëj ${label} sessions`,
      back: 'Proje yépp'
    },
    newSessionIn: label => `Session bu bees ci ${label}`,
    showMoreIn: (count, label) => `Wone ${count} yu ëpp ci ${label}`,
    loading: 'Mu ngi ñëw…',
    loadMore: 'Yeb ci gën',
    loadCount: step => `Yeb ${step} ci gën`,
    row: {
      pin: 'Takk',
      unpin: 'Dindi takk',
      copyId: 'Kopye ID',
      export: 'Yóoral',
      branchFrom: 'Bànt',
      rename: 'Tuddi',
      archive: 'Arsiif',
      newWindow: 'Palanteer bu bees',
      hideTabBar: 'Nëbb bar bu tab',
      openInNewTab: 'Ubbi ci tab bu bees',
      openInSplit: 'Ubbi ci xaaj',
      copyIdFailed: 'Mënul kopi ID session',
      actionsFor: title => `Jëf ngir ${title}`,
      sessionActions: 'Jëf session',
      sessionRunning: 'Session biy dox',
      needsInput: 'Soob na sa digal',
      waitingForAnswer: 'Xaar na sa tontu',
      finishedUnread: 'Jeex na — jàngul',
      backgroundRunning: 'Liggéey bu ginnaaw biy dox',
      handoffOrigin: platform => `Joxe nañu ko ci ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Tuddu nañu ko',
      renameFailed: 'Soppi tur bi jàppandiwul',
      renameTitle: 'Soppi tur waxtaan bi',
      renameDesc: 'Jox waxtaan bii tur bu ñu fàtt. Bàyyi lu amul ngir set.',
      untitledPlaceholder: 'Waxtaan bu amul tur',
      untitledChat: id => `Waxtaan ${id}`,
      ageNow: 'léegi',
      ageDay: 'b',
      ageHour: 'w',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Bés bii ci kanam',
      yesterday: 'Démb',
      thisWeek: 'Ayubés bii ci kanam',
      lastWeek: 'Sunu ayu jamono',
      thisMonth: 'Ci tënk bi'
    }
  },
  statusStack: {
    agents: 'Ajanti',
    background: count => `${count} Ginnaaw`,
    subagents: count => `${count} Agent bu ndaw${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Liggéey yi ${done}/${total}`,
    running: 'Buŋ',
    stop: 'Tey',
    dismiss: 'Tir',
    exit: code => `génn ${code}`,
    coding: {
      title: 'Garab bu liggéey',
      noBranch: 'Amul ràbb',
      detached: 'Lonku',
      clean: 'Set',
      changed: count => `${count} soppi`,
      ahead: count => `${count} ci kanam`,
      behind: count => `${count} ci ginnaaw`,
      review: 'Xoolaat',
      close: 'Tëj',
      openChanges: 'Ubbi Soppi yi',
      openFile: 'Ubbi Denc',
      stage: 'Tëxal',
      unstage: 'Génne',
      stageAll: 'Tëxal yépp',
      viewAsTree: 'Xool ci garab',
      viewAsList: 'Xool ci liste',
      revert: 'Dellu',
      revertAll: 'Dellu yépp',
      revertConfirm: 'Bàyyi coppite yi ci fiyeer bii te delloo ko ci taxawaayu denc? Lii du mana dellu.',
      revertAllConfirm: 'Bàyyi coppite yépp te delloo fiyeer yi ci taxawaayu denc? Lii du mana dellu.',
      staged: 'Ñu tëxal',
      noChanges: 'Amul coppite',
      notRepo: 'Bii du depo git',
      noDiff: 'Amul diff bu ñu wone',
      scopeUncommitted: 'Bu ñu dencun',
      scopeBranch: 'Barañ',
      scopeLastTurn: 'Turn bu mujj',
      commit: 'Denc',
      commitAndPush: 'Denc & Yónnee',
      commitPlaceholder: 'Bataaxal (⌘↵ ngir denc)',
      generateCommitMessage: 'Sos bataaxal bu denc',
      stopGenerating: 'Taxawal sos',
      createPr: 'Sos PR',
      openPr: 'Ubbi PR',
      ghMissing: 'Samp GitHub CLI (gh) te dugg ngir ubbi PR yi',
      agentShip: 'Bëccëg OpenAmer buñny PR',
      agentShipPrompt:
        'Joxal changes bi, commit ci message conventional-commit bu bees, push branch bi, dëgg buñny pull request.',
      newBranch: 'Branch bu bees',
      branchOffFrom: base => `Branch bu bees bi jóge ci ${base}`,
      switchTo: branch => `Dem ci ${branch}`,
      switchFailed: branch => `Mënul dem ci ${branch}`,
      worktrees: 'Garab yu liggéey'
    }
  },
  updates: {
    stages: {
      idle: 'Dugg bu bëccëg…',
      prepare: 'Dugg bu bëccëg…',
      fetch: 'Download…',
      pull: 'Rëgg rëgg nëbës…',
      pydeps: 'Finishing…',
      update: 'Ndianga OpenAmer…',
      rebuild: 'Ndianga app desktop bi…',
      restart: 'Tudd OpenAmer…',
      done: 'Ndianga bi sak',
      manual: 'Ndianga ci terminal bi',
      guiSkew: 'Ndianga app desktop bi',
      error: 'Ndianga bi dëgg bu tog'
    },
    checking: 'Dëmb ndianga…',
    checkFailedTitle: 'Dëgg naka dëmb ndianga',
    tryAgain: 'Yóbbu kër',
    notAvailableTitle: 'Ndianga bi am nëbës',
    unsupportedMessage: 'Wii OpenAmer version bi, Dëgg naka ndianga ci bopp app bi.',
    connectionRetry: 'Jëf konaksional bi, yóbbu kër.',
    latestBody: 'OpenAmer bi ndi lay version bi.',
    latestBodyBackend: 'Backend bi ndi lay version bi.',
    allSetTitle: 'Buññëk',
    availableTitle: 'Ndianga bu bees am nëbës',
    availableBody: 'Version bu bees OpenAmer rëgg nga install.',
    availableTitleBackend: 'Ndianga backend am nëbës',
    availableBodyBackend: 'Version bu bees backend OpenAmer bu connects bi rëgg nga install.',
    availableBodyNoChangelog: "Version bu bees rëgg. Notes de release am nëbës fii type d'install bi.",
    updateNow: 'Ndianga lëkkë',
    maybeLater: 'Kàrlama',
    moreChanges: count => `+ ${count} yeneen soppi${count === 1 ? '' : 's'} ci biir.`,
    manualTitle: 'Ndianga ci terminal bi',
    manualBody: 'Install OpenAmer ci ligne de commande bi, di ndianga bi di run ci kër bi. Copie this ci terminal bi:',
    manualPickedUp: 'OpenAmer bi mooy version bu bees, soxla nga launch nga so.',
    guiSkewTitle: 'Ndianga app desktop bi',
    guiSkewBody:
      'Backend bi ndianga, ama package app desktop bi, Dëgg naka sop. Ndianga wala reinstall app desktop OpenAmer bi (AppImage / .deb / .rpm bi) bu match.',
    copy: 'Kopiy',
    copied: 'Copié',
    done: 'Sak',
    applyingBody:
      'Updater OpenAmer bi mooy fenêtre bi, reopens OpenAmer automatique ci soxla nga so. Dëgg naka reopens OpenAmer bi tey nga so nga soxla ndianga bi di run.',
    applyingBodyBackend:
      'Backend remote bi di apply ndianga bi, di restart. OpenAmer bi reconnect automatique soxla nga so.',
    applyingClose: 'Fenêtre bi di tog ci ndianga bi di run, di|OpenAmer bi reopens ci bopp bi.',
    errorTitle: 'Ndianga bi Dëgg naka sak',
    errorBody: 'Tëm naka di worry — buññëk naka loss. Yóbbu kër lëkkë.',
    notNow: 'Tey naka',
    applyStatus: {
      preparing: 'Ndianga backend…',
      pulling: 'Backend di ndianga…',
      restarting: 'Backend di restart bu charge ndianga…',
      notAvailable: 'Ndianga bi am nëbës fii backend bi.',
      failed: 'Ndianga backend bi fails.',
      noReturn: 'Backend bi Dëgg naka so online. Ndianga bi, Dëgg naka sak — jëf host backend bi.'
    },
    appErrors: {
      updateLocked:
        'Ndianga bi abort: fenêtre OpenAmer bu bees wala terminal bu run openamer, di hold install bi. Tog li, yóbbu kër.',
      updateFailed: 'Ndianga bi Dëgg naka sak. Tëm naka di worry — buññëk naka loss. Yóbbu kër lëkkë.'
    }
  },
  install: {
    stageStates: {
      pending: 'En attente',
      running: 'Install…',
      succeeded: 'Jeex na',
      skipped: 'Bàyyi nañu ko',
      failed: 'Jéexul'
    },
    oneTimeTitle: 'OpenAmer soxla na insatalasion bu ñu def benn yoon.',
    unsupportedDesc: platform =>
      `Insatalasion otomatik bu ubbi bu njëkk amul ci ${platform} ba léegi. Ubbi Tërminal te doxal komannd bi ci suuf, te ubbi ap bii waat. Ubbi yu ñëw dañuy bàyyi tëxel bii.`,
    installCommand: 'Komannd insatalasion',
    copyCommand: 'Kopi komannd bi',
    viewDocs: 'Xool dokimaa yu insatalasion',
    installTo: 'Dinañu koy installé ci',
    retryAfterRun: 'Ma doxal na ko -- jéemaat',
    setupChoiceTitle: 'Tëral OpenAmer Desktop',
    setupChoiceDesc:
      'Boole app bii ak benn gateway OpenAmer bi nga di doxal ba noppi, walla installé OpenAmer ci komputer bii.',
    connectExistingTitle: 'Boole ak OpenAmer bi fi mu ne',
    connectExistingShort: 'Boole ak bi fi mu ne',
    connectExistingDesc:
      'Jëfandikoo backend bu sore ak token session walla duggu ci browser. Install lokal du tàmbali.',
    installLocalTitle: 'Installé OpenAmer ci lokal',
    installLocalDesc: 'Téléchargé OpenAmer, sos anvironmaa Python bi, te doxal backend bi ci komputer bii.',
    localStartUnavailable: 'Install lokal bi manul tàmbali. Tàmbaliwaat OpenAmer Desktop te jéemaat.',
    remoteSetupTitle: 'Boole ak OpenAmer bi fi mu ne',
    remoteSetupDesc: 'Duggal URL gateway bi. OpenAmer Desktop dina xam ndax token la wara walla duggu ci browser.',
    remoteUrlTitle: 'URL gateway',
    remoteUrlDesc: 'Uze URL baas gateway OpenAmer, en gabaris https:// ci remote.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Ɲaa nga gii authentication gateway...',
    probeError: 'Tey ma dugg te gateway OpenAmer bi.',
    identityProvider: 'fournisseur identité mooy',
    authTitle: 'Tekki',
    authNeedsOauth: provider => `Dugg ci ${provider} kóo tek gateway bi test.`,
    authSignedIn: 'Dugg browser bi tamak.',
    connected: 'Connecté',
    signIn: 'Dugg',
    signInWith: provider => `Dugg ci ${provider}`,
    enterUrlFirst: 'Bind URL bunt bi ci njëkk.',
    signInIncomplete: 'Palanteeru ubbi konto tëj na balaa seet bi mat.',
    tokenTitle: 'Tokenu session',
    tokenDesc: 'Tëx tokenu session bi fiise .env bu bunt bi sore.',
    pasteSessionToken: 'Tëx tokenu session',
    incompleteSignInTest: 'Ubbi konto balaa xool bunt bi OAuth.',
    incompleteTokenTest: 'Bind tokenu session balaa xool bunt bi.',
    testConnection: 'Xool jokkoo',
    testSucceeded: (baseUrl, version) => `Jokkoo nañu ak ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Jëfandikoo te jokkooaat.',
    backToSetup: 'Dellu',
    failedTitle: 'Installation matul.',
    settingUpTitle: 'Dencal OpenAmer Agent',
    finishingTitle: 'Jeexal',
    failedDesc:
      'Benn ci etap yu install bi jàll na. Ci Windows, lii man naa am su fekkee benn OpenAmer CLI walla desktop biy dox. Taxawal OpenAmer yépp biy dox, jéemaat. Xool detail yi ci suuf walla log bu desktop bi ngir transcript bi mat.',
    activeDesc:
      'Lii ab tënk la bu benn yoon. Installer bu OpenAmer bi dafay téléchargé dépendances yi te tënk sa masin. Ubbi yi ci ginnaaw dinañu wàdee etap bii.',
    progress: (completed, total) => `${completed} ci ${total} etap yi mat nañu`,
    currentStage: stage => ` -- léegi: ${stage}`,
    fetchingManifest: 'Dafay jële manifest bu installer bi...',
    error: 'Njuumte',
    hideOutput: 'Nëbb output bu installer bi',
    showOutput: 'Wone output bu installer bi',
    lines: count => `${count} liin${count === 1 ? '' : 's'}`,
    noOutput: 'Amul output ba léegi.',
    cancelling: 'Di neenal...',
    cancelInstall: 'Neenal instale',
    transcriptSaved: 'Denc na mbindu bi mat ci',
    copiedOutput: 'Kopye na!',
    copyOutput: 'Kopye bi ñu génne',
    reloadRetry: 'Yeesal te jéemaat'
  },
  rightSidebar: {
    aria: 'Sidebar diun bi',
    panelsAria: 'Pañu sidebar diun bi',
    files: 'Sistem bu fayl yi',
    terminal: 'Tërminal',
    noFolderSelected: 'Amul dossier bu ñu tann',
    changeCwdTitle: 'Soppi dossier bu liggéey bi',
    remotePickerTitle: 'Tann dossier bu sori',
    remotePickerDescription: 'Xool dossier yi ci backend bi ñu boole.',
    remotePickerSelect: 'Tann dossier',
    folderTip: cwd => `${cwd} — bësal ngir soppi dossier`,
    openFolder: 'Ubbi dossier',
    refreshTree: 'Yeesal garab',
    collapseAll: 'Tëj dossier yépp',
    previewUnavailable: 'Wone balaa amul',
    couldNotPreview: path => `Mënul xool ${path}`,
    noProjectTitle: 'Amul proje',
    noProjectBody: 'Ubbi ab proje ngir xool fise yi ak saytu coppite yi.',
    noProjectOpen: 'Amul proje bu ubbi',
    noDiffs: 'Amul coppite',
    unreadableTitle: 'Mënul jàng',
    unreadableBody: error => `Mënul jàng dos bii (${error}).`,
    emptyTitle: 'Ne',
    emptyBody: 'Dos bii amul dara.',
    treeErrorTitle: 'Njumte ci garab bi',
    treeErrorBody: 'Garab fise bi jot na njumte ci wone dos bii.',
    tryAgain: 'Jéemaat',
    loadingTree: 'Di yeb garab fiye bi',
    loadingFiles: 'Di yeb fiye yi',
    terminalHide: 'Nëbb teerminal bi',
    terminalsAria: 'Teerminal yi',
    terminalNew: 'Teerminal bu bees',
    terminalCloseOthers: 'Tëj yeneen yi',
    terminalCloseAll: 'Tëj lépp',
    addToChat: 'Yokk ci waxtaan bi'
  },
  preview: {
    tab: 'Wone',
    closeTab: label => `Tëj ${label}`,
    closeOthers: 'Tëj yeneen yi',
    closeToRight: 'Tëj ci let bi',
    closeAll: 'Tëj lépp',
    closePane: 'Tëj paneel wone',
    loading: 'Yóbbu wone',
    unavailable: 'Wone amul',
    opening: 'Biy ubbi...',
    hide: 'Nëbb',
    openPreview: 'Ubbi wone',
    openInBrowser: 'Ubbi ci browser',
    linkHint: '⌘/Ctrl-bësal ngir paneel wone',
    sourceLineTitle: 'Bësal ngir tann · Shift-bësal ngir yokk · Tëjjal ci composër',
    source: 'SORS',
    renderedPreview: 'WONE',
    diff: 'WUUTE',
    unknownSize: 'Makk bu ñu xamul',
    binaryTitle: 'Lii mel na ni fiise binary',
    binaryBody: label => `Xool ${label} man naa wone mbind bu ñu manul jàng`,
    largeTitle: 'Fiise bi réy na',
    largeBody: (label, size) => `${label} mooy ${size}. OpenAmer dina wone rek 512 KB bu njëkk`,
    previewAnyway: 'Wone ko sax',
    truncated: 'Mu ngi wone 512 KB bu njëkk',
    noInlineTitle: 'Amul xool ci biir',
    noInlineBody: mimeType => `${mimeType || 'This file type'} man nañu ko teg ni contexte ba léegi`,
    edit: 'Soppi',
    editing: 'Mu ngi soppi',
    unsavedChanges: 'Soppi yu dencagul',
    saveFailed: message => `Mënul denc: ${message}`,
    diskChangedTitle: 'Fiye bi sopp na ci disk bi',
    diskChangedBody:
      'Fiye bi sopp na ca ginaaw bi nga ko ubbi. Dencal ko ak sa wàll, walla dindi sa soppi te ubbi ko waat?',
    overwrite: 'Suqal ko',
    discardReload: 'Dindi & ubbi waat',
    console: {
      deselect: 'Dindi tànn xibaar bi',
      select: 'Tànn xibaar bi',
      copyFailed: 'Mënul kopi njiit bu konsol',
      copyEntry: 'Kopi xibaar bii',
      sendEntry: 'Yónnee xibaar bii ci waxtaan',
      messages: count => `${count} xibaar yu konsol`,
      resize: 'Resize konsool preview',
      title: 'Konsool preview',
      selected: count => `${count} di boor`,
      sendToChat: 'Yokk ci chat',
      copySelected: 'Kopiy li boolek clipboard',
      copyAll: 'Kopiy goll clipboard',
      copy: 'Kopiy',
      clear: 'Sif',
      empty: 'Waqet koox konsool.',
      promptHeader: 'Konsool preview:',
      sentTitle: 'Yokk ci chat',
      sentMessage: count => `${count} log entr${count === 1 ? 'y' : 'ies'} mbICCid ci composer`
    },
    web: {
      appFailedToBoot: 'App preview bu defo dem',
      serverNotFound: 'Server bu gis',
      failedToLoad: 'Preview bu defo charger',
      tryAgain: 'Ɗemal',
      restarting: 'OpenAmer di tabali...',
      askRestart: 'Jàngal OpenAmer ba tabali server',
      lookingRestart: taskId => `OpenAmer mu ngi wut sërver preview ngir restart ko (${taskId})`,
      restartingTitle: 'Tabali server preview',
      restartingMessage: 'OpenAmer di travay en fond. Sii konsool preview bu gor progress.',
      startRestartFailed: message => `Mënul démarrage restart sërver bi: ${message}`,
      restartFailed: 'Restart server bu defo',
      hideConsole: 'Rax konsool preview',
      showConsole: 'Wax konsool preview',
      hideDevTools: 'Rax DevTools preview',
      openDevTools: 'Open DevTools preview',
      finishedRestarting: message => `OpenAmer pare na restart sërver preview bi${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Restart sërver bi fail na: ${message}`,
      unknownError: 'Error bu mak',
      restartedTitle: 'Server preview a tabali',
      reloadingNow: 'Preview di recharger lii.',
      restartFailedTitle: 'Restart preview bu defo',
      restartFailedMessage: 'OpenAmer bu defo tabali server.',
      stillWorking:
        'OpenAmer di kene travay, walima resultat restart bu dey dem. Komenn server bu dëm kene run en foreground.',
      workspaceReloading: 'Workspace bu wacci, preview di recharger',
      fileChanged: url => `Fayli bi soppiku na, mu ngi reload preview bi: ${url}`,
      filesChanged: (count, url) => `${count} soppi ci denc yi, dañuy yéddali wone bi: ${url}`,
      watchFailed: message => `Mënul xool fayl preview bi: ${message}`,
      moduleMimeDescription:
        'Scripts module yi ñu ngi joxé ak MIME type bu jéex. Loolu day tekki ne static file server moo ngi joxé Vite/React app ci place project dev server bi.',
      loadFailedConsole: (code, message) => `Load bi fail na${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Paj preview bu dey dugg.',
      openTarget: url => `Oubil ${url}`,
      fallbackTitle: 'Xool'
    }
  },
  zones: {
    showHeader: 'Wax header',
    hideHeader: 'Rax header',
    minimize: 'Giddu',
    restore: 'Restor',
    closeRunningTitle: 'Ferme tab li di kene run?',
    closeRunningBody:
      "Ce chat travaille encore (ou attend votre entrée). Fermer l'onglet le cache — la session conserve sa progression et peut être rouverte depuis la barre latérale.",
    closeRunningConfirm: 'Ferme tab',
    closeOthers: 'Ferme yi lay',
    closeToRight: 'Ferme ci dirok',
    closeAll: 'Ferme goll',
    newSessionTab: 'Tab session bu bees',
    split: dir => `Séddoo ${dir}`,
    move: dir => `Yobbale ${dir}`,
    dirUp: 'kaw',
    dirDown: 'gëm',
    dirLeft: 'gɔs',
    dirRight: 'drok',
    pluginDisabled: pluginId => `Plugin "${pluginId}" doxul`,
    pluginDisabledBody: 'Delloo ko dox ci Parameetar → Àddon yi ngir delloo wàll bi.',
    missingPane: paneId => `wàll bi nekkul: ${paneId}`,
    editTitle: 'Tëraal yi',
    editHint: 'Tànn ab tëraal, walla yóbb wàll yi ci digg zone yi. Bësal ci ndeyjoor zone ngir séddale.',
    reset: 'Delloo',
    templates: 'Modël yi',
    custom: 'Boppam',
    newGridLayout: 'Tëraal gril bu bees',
    saveCurrentAs: 'Denc tëraal bi fi mu nekk niki ab modël.',
    nameLayoutPlaceholder: 'Tudd tëraal bii…',
    deletePreset: name => `Dindi ${name}`,
    zoneEditorTitle: 'Soppiikat zone',
    editorHintPre: 'Bësal ngir wàlle · ',
    editorHintPost: ' Soppi liin bi · tëx ci wàll yi ngir boole · tëx ci dog yi ñu bokk ngir soppi dayo',
    templateColumns: 'Kolom',
    templateRows: 'Rëdd',
    templateGrid: 'Griy',
    templatePriority: 'Jëkk',
    zoneTag: index => `wàll ${index}`,
    mergeZones: count => `Boole ${count} wàll yi`,
    customZoneName: count => `Wàll ${count} bu ñu tànnal`,
    layoutNamePlaceholder: fallback => `Tur tëral (${fallback})`,
    saveApply: 'Denc & jëfandikoo',
    notExpressible: 'Tëral bi dëppoo (wàll bu wër) — ba léegi manuloo koo wone ci wàll yu ñu boole ci biir',
    zoneCount: count => `${count} zon`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway bi mooy konek',
    sudoSendFailed: 'Mbaal a ngi ko bobo mot de passe sudo bi',
    secretSendFailed: 'Mbaal a ngi ko bobo secret bi',
    sudoTitle: 'Mot de passe administrateur bi',
    sudoDesc:
      'OpenAmer bi daw met mot de passe sudo bi nga run komand priwilé bi. Li diras lépp kan tey agent local bi.',
    sudoPlaceholder: 'mot de passe sudo',
    secretTitle: 'Secret bi soxla',
    secretDesc: 'OpenAmer bi daw ngi credential bi nga continue.',
    secretPlaceholder: 'valeur secret bi'
  },
  menu: {
    file: 'Fayla',
    view: 'Gise',
    agent: 'Agë',
    help: 'Ndimbal',
    newSession: 'Sésse session',
    settings: 'Sétit',
    sidebar: 'Sidebaaru',
    fileBrowser: 'Xool fayla',
    layoutEditor: 'Éditeur layout',
    skills: 'Xam-xam',
    cron: 'Liggéeyu waxtu',
    profiles: 'Profil yi',
    agents: 'Agent yi',
    artifacts: 'Njural yi',
    keybinds: 'Kortu klavye',
    about: 'Ci OpenAmer',
    search: 'Seet',
    language: 'Lakk',
    theme: 'Téma',
    themeLight: 'Leer',
    themeDark: 'Metit',
    themeSystem: 'Sistem'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Agent OpenAmer pare na.',
          'Lan nañu di tabax tey?',
          'Tàmbali fu la neexee.',
          'Sa barab liggéey, benn laaj rekk.',
          'Pare na bu nga pare.'
        ],
        bodies: [
          'Laaj laaj, tëbteel njumte, walla woneel ma repo. Man naa jàng kood, doxal jumtukaay, te jàppale la ci yónnee.',
          'Waxal liggéey bi ci sa baat. Dinaa tann jumtukaay yu baax, tegtal sama xalaat, te laaj la balaa jëf yu naqar.',
          'Tëbteel yoon u fiye, traceback, walla xalaat bu gaaw. Dinaa seet, teg la pexe yu topp, te def lu ñu mana delloo.',
          'Seet ci repo, soppi fiye, doxal test, ubbi PR. Waxal ma li la bëgg, dinaa liggéey ci wàll yu doxal.',
          'Bindal liggéey, laaj, walla xaaj bu kood. Dinaa fàttali session bi, woneel sama souru, te taxaw ngir laaj bu ma xamul.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ lan nañu di def ci kood?',
          '*yóoral* jàpp naa ci code, nya',
          'mrrp! ubbi na session bu bees',
          'bunt bi yéex, baat yi nëbbu',
          'nyaaa~ OpenAmer mi ngi joxe xibaar'
        ],
        bodies: [
          'Takk ab file, tàggat ab bug, walla jox ma ab repo. Dinaa daanu ci tests yu ñuñ, ba noppi bayyi diffs yu set, nyan~',
          'Waxal liggéey bi. Dinaa patch, test, te bég ci sa PR. Xaaral - dinaa ñap imports yu ñàkk jëfandikoo!',
          'Jox ma ab objectif, dinaa koo topp ci codebase bi. Jàng, soppi, doxal - lépp ak ab bunt bu wàll.',
          'Takk ab error walla ab plan. Dinaa debug ni ma koy gaañ: ci dég, ci mat, te saa yi dinaa daw bu gaaw.',
          'Waxal baax, dinaa jàng sa files, doxal sa tests, te toog ci sa branch ak ab commit bu set.'
        ]
      },
      concise: {
        headlines: ['Jàpp na.', 'Xaar na input', 'Dem.', 'Mëna taxaw', 'Sa dox'],
        bodies: [
          'Waxal liggéey bi. Dinaa ko def.',
          'Tëral code, njuumte, walla objectif. Tontu yu gàtt, soppi yu gaaw.',
          'Laajal. Dinaa jàng fichiers, doxal tests, yónnee patches. Amul wax bu coow.',
          'Benn xët dox na. Dinaa yaatal rekk bu am solo.',
          'Commande, laaj, walla yoon fichier. Man naa déel bépp.'
        ]
      },
      creative: {
        headlines: [
          'Repo bu amul dara, curseur bu xaar',
          'Canvas bu bees, compilateur bu tàng',
          'Nanu sos dara',
          'Fichier bu bees, yoon yu bees',
          'Muse bi dugg na'
        ],
        bodies: [
          'Lan la ñu bëgg di tabax? Tëral fii xalaat, fonksiyon bu toq, walla xew-xew. Dinaa koo def ci benn forme.',
          'Jox ma benn xonq - benn njariñ, benn soppali, benn prototype bu tar - dinaa koo soppi ci code bu man nga koo doxal.',
          'Waxal ma li amul ba léegi. Dinaa indi test, fichye, ak API ci benn misaal bu dox.',
          'Indil ma benn xalaat, du benn tëral. Man nañu def prototype bu gaaw, def bu baax ci ginnaaw, te bindaat adduna ci wetu xaaj.',
          'Waxal ma li nga bëgg. Dinaa soppi misaal yi, jëfandikoo snip yu ndaw, te wàññi benn commit bu set.'
        ]
      },
      helpful: {
        headlines: [
          'Pare naa bu nga pare.',
          'Naka laa man a jàppale tey?',
          'Ñu tàmbali.',
          'Waxal ma li nga soxla.',
          'Salaam, OpenAmer la fi.'
        ],
        bodies: [
          'Laaj ma ñu ubbi benn depo, doxal test yi, taxawal benn bug, walla bind benn PR. Dinaa dox ak yow ci étap yi.',
          'Woneel ma benn fichye, tëral benn error, walla waxal ma li nga di tabax. Dinaa koo doxal fi.',
          'Yalla: balaa diff bu ma, runa test suite, wala explain this function. Dee biir sa code bu bees.',
          'Moy na edit fichiers, run commandes, search web, wala walk you through bugs bu gaar. Débis task bu bees.',
          'Partage path bu repo wala question bu yéem. Ndaw replies bu klair, wala link back to fichiers bu ma touch.'
        ]
      },
      hype: {
        headlines: [
          'YAYOO! READY TO SHIP!',
          'OPENAMER ONLINE. YAAKK.',
          "Session bu bees, W's bu infinite",
          'DIALED IN BU ABSOLUT',
          'Ngi ready. Ngi ready dang. Ngi ready bu teem.'
        ],
        bodies: [
          'Paste that bug, that repo, that wild feature idea - I AM LOCKED IN. Diffs bu clean. Tests bu green. RIGHT NOW.',
          'Jox task bu sa, wala watching me cook. Fichiers read, tests run, PRs open - NOU losing today, ami.',
          'Aay bug bu gawlo bu nekk ci seen. Mi bëgg read, patch, test, commit like my life depends on it. YALLA.',
          'Describe task bu bees. Mi bëgg blitz through fichiers, crush tests bu failing, wala leave commit bu SLAPS. Yalla yalla yalla.',
          'Typo bu ndaw walla refactor bu réy - amul solo. Dinaa yónnee code bu set tey. Tudd liggéey bi, nañu LIGGÉEY!'
        ]
      },
      kawaii: {
        headlines: [
          'Salaam! Pare naa ci jàppale! (^_^)',
          'openamer-chan mungi fii! <3',
          'Nañu code ndajé!! :3',
          'Maa ngi xaar sa bëgg-bëgg~',
          'Pare naa te bég naa! (>.<)'
        ],
        bodies: [
          'Takk bug walla yoonu fichier, dinaa ko defar ak muñ bu baax. Tests, diffs, PRs - yépp ak xel bu ëpp! *sparkle*',
          'Wax ma li ngay sos! Bëgg naa refactor yi, ndimbal yu ndaw, ak repo yu mag yu ragal (>w<)',
          'Wàcce error, objectif, walla dossier bu mat. Dinaa ko setal ak bëgg bu ëpp ak message commit bu set!',
          'Benn liggéey ci benn, bu defar bu set! Man naa def test yi, defar fichier yi, te defal sa repo bi mu bégaat <3',
          'Nuyu walla takk stack trace! Amul liggéey bu ndaw lool, amul repo bu xumb lool. Nañu koy defar ndajé!'
        ]
      },
      noir: {
        headlines: [
          'Beneen repo, beneen guddi bu ndox',
          'Kursèy la biyil. Ndaw ma fii.',
          'OpenAmer. Anle soxla kód.',
          'Nit yiir, prompt bu daf open.',
          'Doo benn cas ki doy mbin.'
        ],
        bodies: [
          'Waxali mooy ki bi dara. Mi bës fii yi, mi dund fii, mi top pàr, mi dëp diff bi tey teg soxla bëccëg.',
          'Sa bug bi lay. Mi lay tër yiis nafli ak terminal. Jaxal cas bi, mi bës këli tey ka fës.',
          'Paste stack trace bi, fii bi nekk suspect, alibi bi. Mi dund bin lië met bi, mi deggaat layal.',
          'Bug bi nu soxla bi lay tàkk. Lëkk repo bi ak yiir - mi suxëm, mi patch, mi soxla fii bi.',
          'Typo, segfault, architecture bi bu doy wër - teg mooy clés bi. Mi deggaat tests bu clean.'
        ]
      },
      philosopher: {
        headlines: [
          'Kód koy teg soxla. Jaxal.',
          'Kursèy la biyil, xel bi daf opens.',
          'Tambali bi benn kadi.',
          'Xalaat kood bi, ginnaaw nga wax',
          'Repo bi ñu xoolul jarul dox'
        ],
        bodies: [
          'Ban jafe-jafe moo taxaw ci sa kanam? Wax ko, te nu xool melokaanam, mbir mi ko tax, ak yiwam.',
          'Bug bu nekk laaj bu nëbbu. Wax ma sa bug; dinaa jàng, xalaat, te delloo tontu - ak patch.',
          'Lan nga bëgg sos, walla lan nga bëgg xam? Dinaa xalaat ci principes yi njëkk, soppi, te seet ak test yi.',
          'Waxal li nga bëgg jot. Dinaa ko topp ci file yi, test yi, ak dokimaa yi, te dinaa wax li ma jot ci yoon wi.',
          'Waxal yoon, jafe-jafe, walla principe. Dinaa topp loogik bi, digal soppi, te fàttali soppi bu nekk.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Pare nañu jaarlu ci repo bi',
          'OpenAmer moo jiite, arrr',
          'Lan la liggéey bi, kapiteen?',
          'Ankor yi dañu jël, klawye bi pare',
          'Yo ho! Maa ngi xaar ndigal'
        ],
        bodies: [
          'Tudd li nga bëgg: bug, feature, walla test bu metti; ma na ko wut, xarit. Diff yi ci sa loxo.',
          'Wax ma fi carte yi (code bi) ne; ma na patch bateau bi, tëxal kanon yi (test yi), te yéegal PR bu set.',
          'Takk error walla plan, xarit. Ma na dox ci stack trace bi te indi njëgg: test yu wert.',
          'Wax ma fi X marke spot bi; ma na jàng, soppi, te commit ak disciplina bu ekip bu baax.',
          'Yónnee ma bug, repo path, walla xalaat bu wér. Ma na seet docs yi te dellu ak code bu dox.'
        ]
      },
      shakespeare: {
        headlines: [
          'Wax ma: ban liggéey nga indi?',
          'Déglu! OpenAmer pare na.',
          'Ban xibaar ci sa repository?',
          'Scène bi pare na, curseur bi di leer.',
          'Wax, ma na def.'
        ],
        bodies: [
          'Wax sa bug, sa fichier, sa test bu sonn; ma na ko defar ak loxo bu jàngalekat te diff bu dëgg.',
          'Tudd code bi di la metti. Ma na jàng, soppi, te jox patch bu set te baax.',
          'Woneel ma sa stack trace wala sa xalaat. Dinaa jaar ci fiye yi, def test yi, te jege ci wax yu leer.',
          'Waxal ma li nga bëgg, góor wala jigéen bu baax. Sa branch yi dinañu wàññi, sa bug yi dinañu génne ci dëkk bi.',
          'Benn xët ci li nga bëgg doq na. Dinaa jàng, dinaa soppi, dinaa commit - te dinaa wàlle sa tarix bu set.'
        ]
      },
      surfer: {
        headlines: [
          'Salaam mbokk, lan la liggéey bi?',
          'Mbàmbulaan yi set nañu, dama japp ci kod.',
          'Dama japp ci prompt bi.',
          'Bég naa ci jàppale, mbokk.',
          'Mbeex mi yéex na, curseur bi di leen.'
        ],
        bodies: [
          'Dugal fiye, bug, wala stack trace bu kawe - dinaa ko jàpp. Diff yu set, test yu vert, du am fall.',
          'Tëjjal sa chemin repo wala bug bi nga jaxasoo. Dinañu dug, dinañu ko def, te dinañu génn. Yomb na.',
          'Waxal ma li nga bëgg: feature, refactor, hotfix. Dinaa def test yi, dinaa yónnee patch bi, te dinaa ko nekk ci jàmm, mbokk.',
          'Bug bu rëdd? Typo bu ndaw? Rewrite bu mat? Woneel ma rekk. Maa ngi soppi kod bi; yaw nekk ci jàmm ak commit yu baax.',
          'Tudd liggéey bi, ñu tàmbali. Mangi jàng, soppi, xool, te bàyyi tëral bu woyof.'
        ]
      },
      teacher: {
        headlines: [
          'Njàng bi tàmbali na.',
          'Lan ñu bëgg jàng tey?',
          'Mangi pare di la fàttali ko.',
          'Indil ma laaj.',
          'Ñu tàmbali ci xam-xam bu njëkk.'
        ],
        bodies: [
          'Laaj ci benn fiye, xalaat, walla njuumte. Dinaa fàttali tax bi, du rekk defar bi, te won misaal bu wér.',
          'Tëj kóod ngir xoolaat, njuumte ngir sett, walla xalaat ngir fàttali. Dinaa la joxe ndamli ci ndigalam.',
          'Wone ma jafe-jafe bi. Dinaa ko séddale ci ay wàll, fàttali benn-benn, te bàyyi la mën a dindi bi ñëw ci sa bopp.',
          'Dinañu jàng kóod bi ndaj, gis tax ba, te tabax xalaat bu la man a jëfandikoo beneen yoon.',
          'Tudd sujjet bi walla tëj wàll bu kóod. Xaaral fàttali, nattali ci kàddu, ak laaj yu jàng.'
        ]
      },
      technical: {
        headlines: [
          'Koq bi tëral na. Mangi xaar njoxe.',
          'Agent loop taxaw',
          'Pare ngir yónnee',
          'Stdin ubbeeku',
          'Jumtukaay yi tàmbali na'
        ],
        bodies: [
          'Joxe yoon repo, test bi jotul, walla stack trace. Jumtukaay: fs, git, exec, search, patch, http.',
          'Yónnee prompt ngir woo jumtukaay yi. Dafay jàppale soppi file yu bari, doxal test, git ops, ak jël ci web.',
          'Duggal task bi. Dinaa def plan, woo jumtukaay yi, seet output. Logs di dox ci biir; diffs di ñëw bala apply.',
          'Dafa nangu wax bu naturel walla commande yu wér. Yoonal bu ñu mock: jàng -> plan -> patch -> test -> rapport.',
          'sistem file, terminal, git, naavigatëer, seet. Waxal soppi bi; dinaa delloo diffs ak output test.'
        ]
      },
      uwu: {
        headlines: [
          'uwu pare naa ngir jàppale!',
          'openamer-san dafa déglu.',
          '*baat yu ndaw ci klawye*',
          'nuoy dund defu togedda!',
          'mi ngi doy yur komand!'
        ],
        bodies: [
          'paste fiw bu bees wallo ~ mi yecc defu, patch, test, ak pàtër yi mbin yi ngi ci diff owo',
          'teww mi liggé task, kàddu kay wii how smoww ~ mi pwomis commit bu cwean ak refactor bu gentwe, nyuu ~',
          'drop yur ewwor message ci here! mi yecc cuwpwit, defu, mi weave test suite bu happy ci seen bi owo',
          'teww mi wepo path wala buggo, mi yecc cawe a nga uwu. gwr ci kode bu bad, yi mbind bu nit yu ~',
          'mi can run tests, edit fiwes, open PR pwease-wook. say kel woy, fwend uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Loun san nuoy dund tey?',
        'Loun bi nekk yur xel?',
        'Loun OpenAmer yecc la?',
        'Fuute nuoy yecc la?',
        'Loun bi soxla attention?'
      ],
      bodies: [
        'Yow bug, branch, plan, wala idea bu raf. Mi yecc repo bi, mi këm a ci step bu concrete bi.',
        'Yow kode, soxla, wala kër bu tig. Mi yecc xel wuRoom ci nga bëcc defu.',
        'Yow task, path bu fail, wala plan bu half. Mi dëmb këm a ci action.',
        'Yow probleem, but, wala fiw. Mi yecc bu gaaw, mi keep step bi bu concrete.',
        'Yow contexte bi nga am. Mi dëmb sort a ci plan wala defu.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} doxalin bi ubbiku na. Lan la nu war liggéey?',
        'Lan mooy ${label} OpenAmer wara xool?',
        '${label} doxalin bi pare na.',
        'Lan mooy ${label} OpenAmer wara régler?',
        'Fuute nuoy tàmbali?'
      ],
      bodies: [
        'Yow task, fiw, wala idea bu raf. Mi uses yur voice bu configuré, mi keep travail bi ci repo bi.',
        'Yow contexte wala kër bu tig. Mi adapte yur personnalité bu configuré.',
        'Yow probleem, fiw, wala idea. Mi follows personnalité bi nga configuré.',
        'Drop task bi ci here. Mi keep travail bi ci repo bi.',
        'Jox ma context bi te dinaa la tontu ci ${label} mode.'
      ]
    }
  }
})
