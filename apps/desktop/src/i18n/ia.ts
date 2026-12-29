import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ia — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ia = defineLocale({
  common: {
    apply: 'Applicar',
    back: 'Retro',
    save: 'Salvar',
    saving: 'Salvante…',
    cancel: 'Cancellar',
    change: 'Cambiar',
    choose: 'Seliger',
    clear: 'Vacuar',
    close: 'Clauder',
    collapse: 'Contraher',
    confirm: 'Confirmar',
    connect: 'Connecter',
    connecting: 'Connectente',
    continue: 'Continuar',
    copied: 'Copiate',
    copy: 'Copiar',
    copyFailed: 'Copia fallite',
    delete: 'Deler',
    docs: 'Documentos',
    done: 'Finite',
    expand: 'Expander',
    failed: 'Fallite',
    formatJson: 'Formatar JSON',
    free: 'Libere',
    loading: 'Cargante…',
    notSet: 'Non definite',
    refresh: 'Refrescar',
    remove: 'Remover',
    replace: 'Reimplaciar',
    retry: 'Retentar',
    run: 'Executar',
    send: 'Inviar',
    set: 'Definir',
    skip: 'Saltar',
    update: 'Actualisar',
    on: 'Active',
    off: 'Inactive',
    error: 'Error',
    tryHint: term => `Prova “${term}”`
  },
  fileMenu: {
    revealFinder: 'Revelar in Finder',
    revealExplorer: 'Revelar in File Explorer',
    revealFileManager: 'Aperir dossier continente',
    revealInSidebar: 'Monstrar in arbore de files',
    copyPath: 'Copiar cammino',
    copyRelativePath: 'Copiar cammino relative',
    rename: 'Renominar…',
    delete: 'Deler',
    renameTitle: 'Renominar',
    renameLabel: 'Nove nomine',
    deleteBody: 'Isto essera movite al corbe — vos pote restaurar lo desde illac.',
    pathCopied: 'Cammino copiate',
    deleteTitle: name => `Eliminare ${name}?`
  },
  notifications: {
    voice: {
      transcriptionUnavailable: 'Transcription vocal non es ancora disponibile.',
      tryRecordingAgain: 'Prova registrar de novo.',
      unavailable: 'Voce indisponibile',
      configureSpeechToText: 'Configura transcription vocal pro usar modo vocal.',
      couldNotStartSession: 'Non poteva initiar session vocal',
      microphoneAccessDenied: 'Accesso al microphono denegate.',
      microphoneConstraintsUnsupported: 'Le restrictiones del microphono non es supportate per iste dispositivo.',
      microphoneFailed: 'Microphono fallite',
      microphoneInUse: 'Le microphono es jam in uso per un altere application.',
      microphonePermissionDenied: 'Permission de microphono denegate.',
      microphoneStartFailed: 'Non poteva initiar le enregistramento del microphono.',
      microphoneUnsupported: 'Iste ambiente de execution non supporta enregistramento del microphono.',
      noMicrophone: 'Nulle microphono esseva trovate.',
      noSpeechDetected: 'Nulle parola detegite',
      playbackFailed: 'Reproduction vocal fallite',
      recordingFailed: 'Enregistramento vocal fallite',
      transcriptionFailed: 'Transcription vocal fallite'
    },
    native: {
      approvalTitle: 'Approbation necessari',
      approveAction: 'Approbare',
      rejectAction: 'Rejectar',
      inputTitle: 'Entrata necessari',
      inputBody: 'OpenAmer attende tu responsa.',
      turnDoneTitle: 'OpenAmer ha finite',
      turnDoneBody: 'Le responsa es preste.',
      turnErrorTitle: 'Le turno ha fallite',
      backgroundDoneTitle: 'Tarea de fundo finite',
      backgroundFailedTitle: 'Tarea de fundo fallite',
      creditsTitle: 'Creditos'
    },
    region: 'Notificationes',
    hide: 'Celar',
    show: 'Monstrar',
    clearAll: 'Vacuar toto',
    dismiss: 'Discartar notification',
    details: 'Detalios',
    copyDetail: 'Copiar detalio',
    copyDetailFailed: 'Non poteva copiar detalio del notification',
    backendOutOfDateTitle: 'Backend non actual',
    backendOutOfDateMessage:
      'Tu backend OpenAmer es plus vetule que iste version desktop e pote non functionar correctemente. Actualisa pro alinear los.',
    installMethodUnsupportedTitle: 'Methodo de installation non supportate',
    updateOpenAmer: 'Actualisar OpenAmer',
    updateReadyTitle: 'Actualisation preste',
    seeWhatsNew: 'Vider novitates',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT necessita ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs rejectava le clave API (401).',
      gatewayAuthFailed: 'Authentication del gateway fallite — verifica tu API_SERVER_KEY.',
      methodNotAllowed:
        'Le backend desktop rejectava iste requesta (405 Method Not Allowed). Prova reinitiar OpenAmer Desktop.',
      microphonePermission: 'Permission de microphono denegate.',
      openaiRejectedApiKey: 'OpenAI rejectava le clave API.',
      openaiTtsNeedsKey: 'OpenAI TTS necessita VOICE_TOOLS_OPENAI_KEY o OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI ha rifiutato la chiave API (${status} invalid_api_key).`
    },
    more: count => `${count} altere ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} nove modification${count === 1 ? '' : 's'} disponibile.`
  },
  billingBlock: {
    titleOpenamer: 'Sin creditos OpenAmer',
    fallbackMessage: 'Tu conto es sin creditos. Adde creditos pro continuar.',
    openBilling: 'Aperir facturation',
    addCredits: 'Adder creditos',
    dismiss: 'Dimitter',
    titleProvider: provider => `Crediti esauriti — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Celar barra lateral',
    showSidebar: 'Monstrar barra lateral',
    search: 'Cercar',
    searchTitle: 'Cercar sessiones, vistas e actiones',
    swapSidebarSides: 'Cambiar lateres del barra lateral',
    swapSidebarSidesTitle: 'Cambiar le lateres de sessiones e navigator de files',
    hideRightSidebar: 'Celar barra lateral dextre',
    showRightSidebar: 'Monstrar barra lateral dextre',
    muteHaptics: 'Silentiar haptica',
    unmuteHaptics: 'Reactivar haptica',
    openSettings: 'Aperir configurationes',
    openStarmap: 'Aperir grapho de memoria',
    openKeybinds: 'Comandos de clavier',
    layoutEditor: 'Editor de disposition',
    layoutEditorTitle: 'Editor de disposition — clic con ⌘ resetta le disposition',
    minimize: 'Minimisar',
    maximize: 'Maximisar',
    closeWindow: 'Clauder'
  },
  keybinds: {
    title: 'Comandos de clavier',
    search: 'Cercar comandos de clavier…',
    rebind: 'Religar',
    reset: 'Restaurar predefinition',
    resetAll: 'Restaurar toto',
    pressKey: 'Preme un clave…',
    set: 'Definir',
    categories: {
      composer: 'Compositor',
      profiles: 'Profilos',
      view: 'Vista',
      session: 'Session',
      navigation: 'Navigation'
    },
    actions: {
      'keybinds.openPanel': 'Aperir accessos de claviero',
      'nav.commandPalette': 'Aperir paletta de commandos',
      'nav.commandCenter': 'Aperir centro de commandos',
      'nav.settings': 'Aperir parametros',
      'nav.profiles': 'Aperir profilos',
      'nav.skills': 'Aperir habilitates',
      'nav.messaging': 'Aperir messageria',
      'nav.artifacts': 'Aperir artefactos',
      'nav.cron': 'Aperir labores programmate',
      'nav.agents': 'Aperir agentes',
      'session.new': 'Nove session',
      'session.newTab': 'Nove scheda de session',
      'session.newWindow': 'Nove fenestra',
      'session.next': 'Session sequente',
      'session.prev': 'Session precedente',
      'session.slot.1': 'Cambiar al session recente 1',
      'session.slot.2': 'Cambiar al session recente 2',
      'session.slot.3': 'Cambiar al session recente 3',
      'session.slot.4': 'Cambiar al session recente 4',
      'session.slot.5': 'Cambiar al session recente 5',
      'session.slot.6': 'Cambiar al session recente 6',
      'session.slot.7': 'Cambiar al session recente 7',
      'session.slot.8': 'Cambiar al session recente 8',
      'session.slot.9': 'Cambiar al session recente 9',
      'session.focusSearch': 'Cercar sessions',
      'session.togglePin': 'Fixar / disfixar session actual',
      'workspace.newWorktree': 'Nove arbore de labor',
      'composer.focus': 'Focalisar compositor',
      'composer.modelPicker': 'Aperir selector de modello',
      'composer.voice': 'Iniciar / stoppar conversation vocal',
      'view.toggleSidebar': 'Alternar barra lateral de sessions',
      'view.toggleRightSidebar': 'Alternar navigator de files',
      'view.toggleReview': 'Alternar pannello de revision',
      'view.showFiles': 'Monstrar navigator de files',
      'view.showTerminal': 'Commutar terminal',
      'view.newTerminal': 'Nove terminal',
      'view.nextTerminal': 'Terminal sequente',
      'view.prevTerminal': 'Terminal precedente',
      'view.closeTerminal': 'Clauder terminal',
      'view.terminalSelection': 'Inviar selection de terminal al compositor',
      'view.closeTab': 'Clauder scheda',
      'view.reopenTab': 'Reaperir scheda claudite',
      'view.flipPanes': 'Cambiar lateres del barra lateral',
      'appearance.toggleMode': 'Commutar clar / obscur',
      'profile.default': 'Cambiar al profilo predefinite',
      'profile.switch.1': 'Cambiar al profilo 1',
      'profile.switch.2': 'Cambiar al profilo 2',
      'profile.switch.3': 'Cambiar al profilo 3',
      'profile.switch.4': 'Cambiar al profilo 4',
      'profile.switch.5': 'Cambiar al profilo 5',
      'profile.switch.6': 'Cambiar al profilo 6',
      'profile.switch.7': 'Cambiar al profilo 7',
      'profile.switch.8': 'Cambiar al profilo 8',
      'profile.switch.9': 'Cambiar al profilo 9',
      'profile.switch.10': 'Cambiar al profilo 10',
      'profile.switch.11': 'Cambiar al profilo 11',
      'profile.switch.12': 'Cambiar al profilo 12',
      'profile.switch.13': 'Cambiar al profilo 13',
      'profile.switch.14': 'Cambiar al profilo 14',
      'profile.switch.15': 'Cambiar al profilo 15',
      'profile.switch.16': 'Cambiar al profilo 16',
      'profile.switch.17': 'Cambiar al profilo 17',
      'profile.switch.18': 'Cambiar al profilo 18',
      'profile.next': 'Profilo sequente',
      'profile.prev': 'Profilo precedente',
      'profile.toggleAll': 'Commutar vista de tote le profilos',
      'profile.create': 'Crear profilo',
      'composer.send': 'Inviar message',
      'composer.newline': 'Inserer nove linea',
      'composer.steer': 'Diriger le tornata in execution',
      'composer.queue': 'Poner message in cauda',
      'composer.sendQueued': 'Inviar le proxime tornata in cauda',
      'composer.mention': 'Referer archivos, dossieres, URLs',
      'composer.slash': 'Palette de commandos a barra oblique',
      'composer.help': 'Rapide adjuta',
      'composer.history': 'Cyclo popover / historia',
      'composer.cancel': 'Cluder popover · cancelar execution'
    },
    subtitle: open => `Clicca su una scorciatoia per riassegnarla · ${open} riapre questo pannello.`,
    conflictWith: label => `Assegnato anche a “${label}”`
  },
  boot: {
    ready: 'OpenAmer Desktop es preste',
    steps: {
      connectingGateway: 'Connexion al portal de desktop in directo',
      loadingSettings: 'Cargante configurationes de OpenAmer',
      loadingSessions: 'Cargante sessiones recente',
      startingDesktopConnection: 'Iniciante connexion al desktop',
      startingOpenAmerDesktop: 'Iniciante OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Le processo de fundo de OpenAmer ha finite.',
      backgroundExitedDuringStartup: 'Le processo de fundo de OpenAmer ha finite durante le initio.',
      backendStopped: 'Backend stoppate',
      desktopBootFailed: 'Le initio del desktop ha fallite',
      gatewayConnectionLost: 'Perdite de connexion al portal',
      gatewaySignInRequired: 'Authentication al portal requirite',
      ipcBridgeUnavailable: 'Le ponte IPC del desktop non es disponibile.'
    },
    failure: {
      title: 'OpenAmer non poteva initiar',
      description:
        'Le portal de fundo non se ha initiate. Proba un del passos de recuperation ci infra. Nihil ci dele tu conversationes o configurationes.',
      remoteTitle: 'Authentication al portal remote requirite',
      remoteDescription:
        'Tu session del portal remote ha expirate. Authentica te de novo pro reconnecter. Nihil ci dele tu conversationes o configurationes.',
      retry: 'Retentar',
      repairInstall: 'Reparar installation',
      useLocalGateway: 'Usar portal local',
      gatewaySettings: 'Configurationes del portal',
      back: 'Retro',
      openLogs: 'Aperir registros',
      repairHint: 'Reparar re-executa le installator e pote prender alicun minutas sur un machina nove.',
      signOutAndSignIn: 'Clauder session & aperir session',
      remoteFailureHint:
        'Verifica le URL del portal e le authentication sub Configurationes del portal, o cambia al portal local.',
      hideRecentLogs: 'Celar registros recente',
      showRecentLogs: 'Monstrar registros recente',
      signedInTitle: 'Session aperte',
      signedInMessage: 'Reconnectente al portal remote…',
      signInIncompleteTitle: 'Session incomplete',
      signInIncompleteMessage: 'Le fenestra de login se claudeva ante que le authentication finiva.',
      signInFailed: 'Session fallite',
      signInToRemoteGateway: 'Aperir session al gateway remote',
      identityProvider: 'tu fornitor de identitate',
      remoteSignInHint: signInLabel =>
        `Disconnette la sessione del browser remoto salvata, quindi apre ${signInLabel}. Usa il gateway locale per passare al backend integrato.`,
      signInWithProvider: provider => `Accedi con ${provider}`
    },
    desktopBootFailedWithMessage: message => `Avvio desktop fallito: ${message}`
  },
  settings: {
    searchPlaceholder: {
      keys: 'Cercar claves API...',
      mcp: 'Cercar servitores MCP...',
      sessions: 'Cercar sessiones archivate...',
      about: 'Super OpenAmer Desktop',
      config: 'Cerca configurationes...',
      gateway: 'Connection de gateway...'
    },
    modeOptions: {
      light: {
        label: 'Clar',
        description: 'Superficies de scriptorio brillante'
      },
      dark: {
        label: 'Obscur',
        description: 'Spatio de labor de basse reflexion'
      },
      system: {
        label: 'Systema',
        description: 'Sequer apparentia del systema operative'
      }
    },
    appearance: {
      title: 'Apparentia',
      intro:
        'Iste es preferentias de monstra solmente pro scriptorio. Le modo controla le brillantia; le tema controla le paletta de accentuation e le stilo del superficie de chat.',
      colorMode: 'Modo de color',
      colorModeDesc: 'Elige un modo fixe o permitte que OpenAmer seque tu configuration del systema.',
      toolViewTitle: 'Presentation del appellos de instrumento',
      toolViewDesc: 'Producto cela datos brute del instrumentos; Technic monstra input/output complete.',
      uiScaleTitle: 'Scala del interfacie',
      translucencyTitle: 'Translucentia del fenestra',
      translucencyDesc: 'Vide tu scriptorio a traverso tote le fenestra. Solmente macOS e Windows.',
      backdropTitle: 'Fundo del chat',
      backdropDesc: 'Le imagine pallide del statua detra le conversation.',
      embedsTitle: 'Incastrates in linea',
      embedsDesc:
        'Previstas ric se carga ab sitos de tertie parte (YouTube, X, …). Demandar monstra un substituente usque tu permitte cata un; Semper los carga automaticamente; Inactive conserva ligamines simple.',
      embedsAsk: 'Demandar',
      embedsAlways: 'Semper',
      embedsOff: 'Inactive',
      product: 'Producto',
      productDesc: 'Activitate de instrumentos amical al humanos con summarios concise.',
      technical: 'Technic',
      technicalDesc: 'Include argumentos/resultatos brute del instrumentos e detalios de basse nivello.',
      themeTitle: 'Tema',
      themeDesc: 'Solmente palettas de scriptorio. Le modo seligite es applicate super.',
      installTitle: 'Installar ab VS Code',
      installDesc:
        'Colla un identificator de extension del Marketplace (p.ex. dracula-theme.theme-dracula) pro converter su tema de color in un paletta de scriptorio.',
      installButton: 'Installar',
      installing: 'Installante…',
      installError: 'Non poteva installar ille tema.',
      removeTheme: 'Remover tema',
      importedBadge: 'Importate',
      pet: {
        title: 'Mascota',
        intro:
          'Adopta un mascotte animate de petdex que flotta super le app e reacciona a que OpenAmer face — currente durante que instrumentos executa, celebrante super successo, melancolice super errores.',
        restartHint:
          'Mascottes besonia un rapide reinicio — le app in execution comenciava ante que iste function esseva addite. Quitta e reaperi OpenAmer, tunc reveni hic.',
        on: 'Activato',
        off: 'Desactivato',
        scaleTitle: 'Dimension',
        scaleDesc: 'Redimensiona le mascotte flottante. Applica ubique instantanee.',
        roamTitle: 'Vaga',
        roamDesc: 'Lassa le mascotte vagar le fenestra per su proprio conto durante inactivitate.',
        chooseTitle: 'Selige un mascotte',
        chooseDesc: 'Seliger un lo installa (si necessari) e lo face active.',
        searchPlaceholder: 'Cercha mascottes…',
        unreachable: 'Non potte attinger le galleria de petdex. Verifica tu connection e reaperi iste pagina.',
        noMatch: query => `Nessun pet corrisponde a "${query}".`,
        installedTag: 'installate',
        generatedTag: 'Generate',
        countCapped: (cap, total) => `Visualizzazione ${cap} di ${total} — digita per filtrare.`,
        count: n => `${n} animal de compania${n === 1 ? '' : 's'}.`,
        uninstall: name => `Disinstalla ${name}`,
        delete: name => `Elimina ${name}`,
        deleteTitle: name => `Eliminare ${name}?`,
        deleteBody: 'Isto elimina permanentemente le mascotte — illo non pote esser reinstallate.',
        deleteConfirm: 'Elimina',
        rename: name => `Rinomina ${name}`,
        renameTitle: 'Renomina mascotte',
        renamePlaceholder: 'Nomina tu mascotte',
        renameSave: 'Salva',
        exportPet: name => `Exporta ${name}`,
        adoptFailed: slug => `Impossibile adottare ${slug}`,
        uninstallFailed: slug => `Impossibile disinstallare ${slug}`,
        renameFailed: slug => `Impossibile rinominare ${slug}`,
        exportFailed: slug => `Impossibile esportare ${slug}`,
        noneAvailable: 'Null mascottes disponibile pro activar nunc.',
        turnOnFailed: 'Non potte accender le animal domestic.',
        turnOffFailed: 'Non potte extinguere le animal domestic.'
      },
      uiScaleDesc: (percent: number) =>
        `Ridimensiona testo e controlli in tutta l'app. Funzionano anche Cmd/Ctrl con +, - e 0. Attuale: ${percent}%.`,
      embedsReset: (count: number) => `Reinitialisation ${count} permittite ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Salvato per il profilo ${profile} — ogni profilo mantiene il proprio tema.`,
      installPlaceholder: 'publicator.extension',
      installed: name => `Installato “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Verde neon super nigro — terminal matrix',
        ember: 'Crimson calide e bronzo — sensation de forgia',
        midnight: 'Blu-violace profunde con accentos freschi',
        mono: 'Grisescale pur — minimal e concentrate',
        openamer: 'Neutros vitrei con accentos bleu de OpenAmer',
        'openamer-2026': 'Grises neutre, actiones quasi nigre, compositor in pilula — le standard 2026',
        slate: 'Bleu ardesia fresche — tema concentrate de developpator',
        'openamer-2027': 'Tela de papiro stratificate, obscur de obsidiana, un signal blau — le standard de 2027'
      },
      themeSearchPlaceholder: 'Cercara tu temas o le VS Code Marketplace…',
      themeMarketplaceTag: 'Ex le VS Code Marketplace'
    },
    config: {
      none: 'Necun',
      noneParen: '(necun)',
      builtinOnly: 'Solmente incorporate',
      notSet: 'Non definite',
      commaSeparated: 'valores separate per virgulas',
      loading: 'Cargante configuration de OpenAmer...',
      emptyTitle: 'Nihil a configurar',
      emptyDesc: 'Iste section non ha parametros adjustabile.',
      failedLoad: 'Carga de parametros falleva',
      autosaveFailed: 'Autosalvamento falleva',
      imported: 'Configuration importate',
      invalidJson: 'JSON de configuration invalide',
      keepAwakeTitle: 'Mantener le computator active',
      keepAwakeDesc:
        'Impedi que iste machina se adormi, a fin que executiones de longe duration o durante le nocte continua. Le schermo pote ancora obscurar se.'
    },
    credentials: {
      pasteKey: 'Collar clave',
      enterValueFirst: 'Inserer un valor primo.',
      couldNotSave: 'Non poteva salvar le credential.',
      remove: 'Remover',
      getKey: 'Obtener un clave',
      saving: 'Salvante',
      pasteLabelKey: label => `Incolla chiave ${label}`,
      optional: 'Opzionale'
    },
    envActions: {
      credentialActions: 'Actiones de credential',
      manageInKeys: 'Gestionar in Claves API',
      docs: 'Documentation',
      hideValue: 'Celar valor',
      revealValue: 'Revelar valor',
      replace: 'Substituer',
      set: 'Definir',
      clear: 'Vacuar',
      actionsFor: label => `Azioni per ${label}`
    },
    gateway: {
      loading: 'Cargante parametros de gateway...',
      unavailableTitle: 'Parametros de gateway indisponibile',
      unavailableDesc: 'Le ponte IPC del scriptorio non expone parametros de gateway.',
      title: 'Connexion al gateway',
      envOverride: 'superscription per env',
      intro:
        'OpenAmer Desktop lancea su proprie gateway local per default. Usa un gateway remote quando tu vole que iste app controla un backend OpenAmer ja in execution sur un altere machina o detra un proxy de confidentia. Elige un profilo ci infra pro darle su proprie host remote.',
      appliesTo: 'Se applica a',
      allProfiles: 'Tote le profilos',
      defaultConnection: 'Connexion predefinite pro cata profilo que non ha su proprie superscription.',
      envOverrideTitle: 'Variabiles de ambiente controla iste session de scriptorio.',
      envOverrideDesc:
        'Remove le definition de OPENAMER_DESKTOP_REMOTE_URL e OPENAMER_DESKTOP_REMOTE_TOKEN pro usar le parametro salvate ci infra.',
      profileConnection: profile =>
        `Connessione utilizzata solo quando “${profile}” è il profilo attivo. Scegli 'Usa gateway predefinito' per rimuovere l'override.`,
      modeTitle: 'Modo de connexion',
      localTitle: 'Gateway local',
      localDesc: 'Initiar un backend Openamer private sur localhost. Iste es le default e functiona offline.',
      inheritTitle: 'Usar le gateway default',
      inheritDesc: 'Remover le substitution de iste profile e usar le connexion default.',
      remoteTitle: 'Gateway remote',
      remoteDesc: 'Connecter iste shell de bureau a un backend Openamer remote.',
      remoteAuthHint:
        'Gateways hospitate usa OAuth o un nomine de usator e contrasigno; illos auto-hospitate pote usar un token de session.',
      cloudTitle: 'OpenAmer Nube',
      cloudDesc: 'Signar in un vice a OpenAmer Cloud e seliger inter le agentos in tu conto — null URL a pegar.',
      cloudSignInTitle: 'OpenAmer Nube',
      cloudSignIn: 'Signar in a OpenAmer Cloud',
      cloudSignedIn: 'Signate in a OpenAmer Cloud',
      cloudNeedsSignIn: 'Signar in a OpenAmer Cloud pro discoperir le agentos in tu conto.',
      cloudSignedInDesc: 'Tu es signate in. Selige un agento infra; le session se actualisa automaticamente.',
      cloudAgentsTitle: 'Tue agentos',
      cloudOrgPickerTitle: 'Seliger un organisation',
      cloudOrgSelect: 'Seliger',
      cloudOrgChange: 'Cambiar organisation',
      cloudOrgRole: role => `Ruolo: ${role}`,
      cloudLoadingAgents: 'Cargamento de vostre agentias…',
      cloudNoAgents: {
        before: 'Nulla agentias trovate in iste conto. Crea un in le',
        linkText: 'portale OpenAmer',
        after: ', tunc refresca.'
      },
      cloudRefresh: 'Refresca',
      cloudConnect: 'Connecte',
      cloudConnecting: 'Connection…',
      cloudDiscoverFailed: 'Non potite cargar vostre agentias OpenAmer Cloud',
      cloudConnectFailed: 'Non potite connecter a iste agentia',
      cloudSignInFailed: 'Signatura in OpenAmer Cloud fallite',
      cloudSignedOutTitle: 'Disconnectate de OpenAmer Cloud',
      cloudSignedOutMessage: 'Session OpenAmer Cloud clarificate.',
      cloudConnectedTitle: 'Connectite',
      cloudConnectedPill: 'Connectite',
      cloudConnectedTo: name => `Connesso a ${name}.`,
      cloudAgentProvisioning: 'Provisionamento…',
      cloudStatusLabel: status => `Stato: ${status}`,
      remoteUrlTitle: 'URL remote',
      remoteUrlDesc:
        'URL de base pro le backend del dashboard remote. Prefixos de via es supportate, per exemplo /openamer.',
      probing: 'Verification como iste gateway autentifica…',
      probeError:
        'Non potite attinger iste gateway ancora. Verifica le URL — le methodo de autentication appareara quando illo respondera.',
      signedIn: 'Signate in',
      signIn: 'Connexion',
      signOut: 'Deconnexion',
      signInWith: provider => `Accedi con ${provider}`,
      authTitle: 'Autentification',
      authSignedInPassword:
        'Iste gateway usa un nomine de usager e un password. Vos es connectate; le session se actualisa automaticamente.',
      authSignedInOauth: 'Iste gateway usa OAuth. Vos es connectate; le session se actualisa automaticamente.',
      authNeedsPassword:
        'Iste gateway usa un nomine de usager e un password. Connecta vos pro autorisar iste application de bureau.',
      authNeedsOauth: provider =>
        `Questo gateway usa OAuth. Accedi con ${provider} per autorizzare questa app desktop.`,
      tokenTitle: 'Token de session',
      tokenDesc:
        'Le token de session del dashboard usate pro accesso REST e WebSocket. Lassa in blanco pro conservar le token conservate.',
      existingToken: value => `Token esistente ${value}`,
      savedToken: 'conservate',
      pasteSessionToken: 'Incoller token de session',
      testRemote: 'Testar remote',
      saveForRestart: 'Conservar pro le proxime reinitiation',
      saveAndReconnect: 'Conservar e reconnectar',
      diagnostics: 'Diagnosticas',
      diagnosticsDesc: 'Monstrar desktop.log in vostre gestor de files — utile quando le gateway non pote initiar.',
      openLogs: 'Aperir logs',
      incompleteTitle: 'Gateway remote incomplete',
      incompleteSignIn: 'Introduce un URL remote e connecta vos ante cambiar a remote.',
      incompleteToken: 'Introduce un URL remote e token de session ante cambiar a remote.',
      incompleteSignInTest: 'Introduce un URL remote e connecta vos ante testar.',
      incompleteTokenTest: 'Introduce un URL remote e un token de session ante testar.',
      enterUrlFirst: 'Introduce un URL remote in primo loco.',
      restartingTitle: 'Reinicio de connexion de gateway',
      savedTitle: 'Configurationes de gateway salvate',
      restartingMessage:
        'OpenAmer Desktop se reconnectera usando le configurationes salvate — le shell remane aperite.',
      savedMessage: 'Salvate pro le proxime reinicio.',
      connectedTo: (baseUrl, version) => `Connesso a ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Gateway remote accessibile',
      signedOutTitle: 'Disconnectate',
      signedOutMessage: 'Session de gateway remote eliminite.',
      failedLoad: 'Configurationes de gateway non potite cargar',
      signInFailed: 'Connexion fallite',
      signOutFailed: 'Deconnexion fallite',
      testFailed: 'Test de gateway remote fallite',
      applyFailed: 'Non potite applicar configurationes de gateway',
      saveFailed: 'Non potite salvar configurationes de gateway',
      sshTitle: 'Connectar via SSH',
      sshDesc:
        'OpenAmer es lanciate sur le remote via SSH e tunnelate a iste app — nulla a initiar o exponer. Require accesso SSH basate sur clave functionante al host.',
      sshTrustHint: 'Le prime clave de host presentate es fidate e fixate; subsequent modificationes fallite claudite.',
      sshHostTitle: 'Servitor',
      sshHostDesc: 'user@host, o un alias Host de ~/.ssh/config.',
      sshHostPick: 'Selige un host…',
      sshHostPickTitle: 'Servitor',
      sshHostPickDesc: 'Un alias de host de ~/.ssh/config, o Personalisate pro scriber un.',
      sshHostCustom: 'Personalisate (insere manualmente)…',
      sshUserTitle: 'Usator',
      sshUserDesc: 'Vacue = ~/.ssh/config o tu usator actual.',
      sshUserPlaceholder: 'de ~/.ssh/config',
      sshPortTitle: 'Porto',
      sshPortDesc: 'Vacue = 22 o le porto de ~/.ssh/config.',
      sshKeyTitle: 'File de identitate',
      sshKeyDesc: 'Via de clave private. Vacue = ssh-agent o ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Via de OpenAmer (optionale)',
      sshOpenAmerPathDesc: 'Via complete al binary openamer remote. Vacue = auto-detecta.',
      sshOpenAmerPathPlaceholder: 'auto-detecta',
      sshTestConnection: 'Proba SSH',
      sshConnect: 'Connecter',
      sshButtonsHint: 'Salvar applica al proxime lancio. Connecter reconnecte ora.',
      sshReachable: (host, platform) => `Raggiungibile: ${host} (${platform}) — OpenAmer trovato`,
      sshIncompleteHost: 'Insere un host SSH ante connecter.',
      sshErrUnreachable: 'Non potte attinger iste host via SSH. Verifica le host, le porto, e tu rete.',
      sshErrAuth:
        'Autentication SSH fallite. Carga tu clave in le ssh-agent (ssh-add) o configura un IdentityFile in ~/.ssh/config — OpenAmer executa ssh non-interactivemente.',
      sshErrHostKey:
        'Le clave del host HA CAMBIATE desde que tu connectava le ultime vice. Verifica que isto es expectate, tunc executa ssh-keygen -R <host> e reconnecta.',
      sshErrNotInstalled:
        'OpenAmer non es installate sur le host remote. Installa lo ibi (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) o configura le via de OpenAmer.',
      sshErrPlatform:
        'Platforma remote non supportate. Le modo SSH de OpenAmer Desktop supporta hostes remote Linux, macOS, e Windows.',
      sshErrTimeout: 'Connection SSH expirare. Le host pote esser inacessibile o in dormita.',
      sshErrUpdateRequired: 'Actualisa OpenAmer sur le host remote ante connectar con Desktop SSH.',
      sshErrUnknown: 'Connection SSH fallite.'
    },
    mcp: {
      reloadFailed: 'Recarga MCP fallite',
      savedTitle: 'Servitor MCP salvate',
      newServer: 'Nove servitor',
      reload: 'Recargar MCP',
      reloading: 'Recargante...',
      emptyTitle: 'Nulle servitores MCP',
      emptyDesc: 'Adde un servitor stdio o HTTP pro exponer instrumentos MCP.',
      disabled: 'disactivate',
      editServer: 'Editar servitor',
      name: 'Nomine',
      serverJson: 'JSON del servitor',
      remove: 'Remover',
      saveServer: 'Salvar servitor',
      test: 'Testar connexion',
      testing: 'Testante...',
      testFailed: 'Connexion fallite',
      tabServers: 'Servitores',
      tabCatalog: 'Catalogo',
      catalogLoading: 'Cargante catalogo MCP...',
      catalogLoadFailed: 'Carga del catalogo MCP fallite',
      catalogEmpty: 'Nulle entratas de catalogo disponibile.',
      catalogInstalled: 'Installate',
      catalogEnabled: 'Activate',
      catalogNeedsInstall: 'Require construction',
      catalogInstall: 'Installar',
      catalogInstalling: 'Installante...',
      catalogEnvRequired: 'Completa le valores requirite ante de installar.',
      statusConnecting: 'Connectente…',
      statusNeedsAuth: 'Require authentication',
      statusOff: 'Inactive',
      allServers: 'Tote le servitores',
      authenticatedTitle: 'Authenticate',
      waitingForBrowser: 'Attendente le navigator…',
      authenticate: 'Authenticar',
      unsavedConnect: 'Non salvate — salva mcp.json pro connecter.',
      noOutput: 'Nulle output ancora.',
      loading: 'Cargamento de servidores MCP...',
      failedLoad: 'Configuration MCP fallite a cargar',
      nameRequiredTitle: 'Nomine require',
      nameRequiredMessage: 'Da a iste server MCP un clave de configuration.',
      objectRequired: 'Configuration del server debe esser un objecto JSON',
      invalidJson: 'JSON MCP invalide',
      saveFailed: 'Salvamento fallite',
      removeFailed: 'Remotion fallite',
      gatewayUnavailableTitle: 'Porta de accesso non disponibile',
      gatewayUnavailableMessage: 'Reconnecta le porta de accesso ante recargar MCP.',
      reloadedTitle: 'Instrumentos MCP recargate',
      reloadedMessage: 'Nove schematas de instrumento applica a nove tornos.',
      savedMessage: name => `${name} se applica post le recargamento de MCP.`,
      testOk: count => `Connectite — ${count} instrumento${count === 1 ? '' : 's'} disponibile`,
      enableServer: name => `Abilita ${name}`,
      disableServer: name => `Disabilita ${name}`,
      serverEnabled: name => `${name} activate — se applica a nove sessiones.`,
      serverDisabled: name => `${name} disactivate — se applica a nove sessiones.`,
      toggleFailed: name => `Impossibile commutare ${name}`,
      catalogInstallStarted: name => `Installazione di ${name}... si applicherà alle nuove sessioni al termine.`,
      catalogInstallFailed: name => `Impossibile installare ${name}`,
      catalogEnvPrompt: name => `${name} require credentiales`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} activate`,
      statusError: 'Error',
      authenticatedMessage: (server, count) => `${server}: ${count} instrumentos`,
      enableTool: tool => `Abilita ${tool}`,
      disableTool: tool => `Disabilita ${tool}`
    },
    model: {
      loading: 'Cargante configuration del modello...',
      appliesDesc:
        'Se applica a nove sessiones. Usa le selector de modello in le compositor pro cambiar instantaneemente le chat active.',
      provider: 'Fornitor',
      model: 'Modello',
      applying: 'Applicante...',
      defaultsLabel: 'Predefinites',
      reasoning: 'Ratiocination',
      reasoningOff: 'Inactive',
      defaultsFailed: 'Non poteva salvar le predefinites del modello',
      auxiliaryTitle: 'Modellos auxiliar',
      resetAllToMain: 'Reinitiar toto al principal',
      auxiliaryDesc:
        'Le tarefas auxiliar se executa sur le modello principal per predefinition. Assigna un modello dedicate a qualcunque tarefa pro surscriber.',
      setToMain: 'Assignar al principal',
      change: 'Cambiar',
      autoUseMain: 'auto · usar modello principal',
      providerDefault: '(predefinition del fornitor)',
      fallbackAdd: 'Adder reserva',
      fallbackEmpty: 'Nulle modellos de reserva — le modello predefinite es usate salvo si illo falleva.',
      notInCatalog: 'non es in le lista de modellos de iste fornitor — le appellos pote recurrer a un reserva.',
      tasks: {
        vision: {
          hint: 'Analyse de imagines',
          label: 'Vision'
        },
        web_extract: {
          label: 'Extraction web',
          hint: 'Summarisation de paginas'
        },
        compression: {
          hint: 'Compactation del contexto',
          label: 'Compression'
        },
        skills_hub: {
          label: 'Centro de habilitates',
          hint: 'Recerca de habilitates'
        },
        approval: {
          label: 'Approbation',
          hint: 'Auto-approbation intelligente'
        },
        mcp: {
          hint: 'Routamento de instrumentos MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Gen. de titulo',
          hint: 'Titulos de session'
        },
        curator: {
          hint: 'Revision del uso de habilitates',
          label: 'Curatore'
        }
      },
      moaDesc:
        'Configura presets nominate que appare como modelos sub le provider Mixture of Agents. Le aggregator es le modelo active - il executa tote le passos del cyclo de utensiles e le major parte del costo de l execution es facturate a su provider.',
      staleAux: (count, names, provider) =>
        `${count} task auxiliar ${count === 1 ? '' : 's'} (${names}) ancora executa super ${provider}, non super tu modelo principal.`,
      otherProviders: 'altere providers',
      setDefault: 'Definir como predefinite',
      addPreset: 'Adder preset',
      addReference: 'Adder modelo de reference',
      aggregator: 'aggregator'
    },
    providers: {
      connectAccount: 'Connecter un conto',
      haveApiKey: 'Ha un clave API in vice?',
      intro:
        'Aperir session con un subscription — nulle clave API a copiar. OpenAmer executa le apertura de session del navigator pro te, hic mesmo in le application.',
      connected: 'Connectite',
      collapse: 'Contraher',
      connectAnother: 'Connecter un altere fornitor',
      otherProviders: 'Altere fornitors',
      disconnect: 'Disconnecter',
      disconnectInTerminal: 'Disconnecter (executa le commando de remotion in le terminal)',
      removedTitle: 'Conto removite',
      noProviderKeys: 'Nulle claves API de providor disponibile.',
      searchKeys: 'Cercar providores…',
      noKeysMatch: 'Nulle providor corresponde a tu recerca.',
      localEndpoint: {
        title: 'Endpoint local / personalisate',
        description:
          'Dirige OpenAmer verso qualcunque endpoint compatibile con OpenAI (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Cargante providores...',
      removeConfirm: provider => `Rimuovere ${provider}?`,
      removeExternalGeneric: provider => `${provider} es gerite per su proprie CLI — remove lo ibi.`,
      removeKeyManaged: provider => `${provider} es configurate con un clave API. Remove lo de Claves API.`,
      removeTerminalConfirm: (provider, command) =>
        `Disconnettere ${provider}? Questo eseguirà "${command}" nel terminale per cancellare le credenziali.`,
      removeTerminalRunning: provider => `Esecuzione disconnessione ${provider} nel terminale…`,
      removedMessage: provider => `${provider} esseva removite.`,
      failedRemove: provider => `Impossibile rimuovere ${provider}`
    },
    sessions: {
      loading: 'Cargante sessiones archivates…',
      archivedTitle: 'Sessiones archivates',
      emptyArchivedTitle: 'Nihil archivite',
      emptyArchivedDesc: 'Archiva un chat pro celar lo hic.',
      unarchive: 'Disarchivar',
      deletePermanently: 'Deler permanentemente',
      restored: 'Restaurate',
      autoArchiveTitle: 'Auto-archivar chats inactiv',
      autoArchiveDesc:
        'Archiva automaticamente chats que tu non ha toccate desde un tempore. Le chats fixate nunquam es archivite, e nihil es delite — le chats archivates simplemente se move hic.',
      autoArchiveDaysLabel: 'Archivar post',
      autoArchiveDaysUnit: 'dies de inactivitate',
      autoArchiveFailed: 'Non poteva actualisar auto-archivo',
      defaultDirTitle: 'Directorio de projecto predefinite',
      defaultDirDesc:
        'Nove sessiones comencia in iste plica a minus que tu selige un altere. Lassa lo non definite pro usar tu directorio domiciliari.',
      change: 'Cambiar',
      choose: 'Seliger',
      clear: 'Clarar',
      notSet: 'Non definite',
      failedLoad: 'Non poteva cargar sessiones archivates',
      unarchiveFailed: 'Disarchivar falleva',
      deleteFailed: 'Deler falleva',
      updateDirFailed: 'Non poteva actualisar directorio predefinite',
      clearDirFailed: 'Non poteva clarar directorio predefinite',
      archivedIntro:
        'Le chats archivates es celate del barra lateral ma conserva tote lor messages. Ctrl/⌘-click un chat in le barra lateral pro archivar lo.',
      defaultDirUpdated:
        'Directorio de projecto predefinite actualisate — comencia un nove chat (Ctrl/⌘+N) pro que illo entra in effecto',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Eliminare definitivamente "${title}"? L'operazione è irreversibile.`,
      defaultsTo: label => `Predefinito su ${label}.`
    },
    toolsets: {
      loadingConfig: 'Cargante configuration',
      savedTitle: 'Credential salveguardate',
      removedTitle: 'Credential removite',
      set: 'Definite',
      notSet: 'Non definite',
      selectedTitle: 'Providor seligite',
      failedLoad: 'Non poteva cargar le configuration de instrumentos',
      savedMessage: key => `${key} actualisate.`,
      removedMessage: key => `${key} removite.`,
      failedSave: key => `Impossibile salvare ${key}`,
      failedRemove: key => `Impossibile rimuovere ${key}`,
      failedReveal: key => `Impossibile mostrare ${key}`,
      removeConfirm: key => `Rimuovere ${key} da .env?`,
      selectedMessage: provider => `${provider} es ora active.`,
      failedSelect: provider => `Impossibile selezionare ${provider}`,
      noProviderOptions:
        'Iste conjunto de instrumentos non ha optiones de provider — activate lo e illo functiona con vostre configuration actual.',
      noProviders: 'Nulle providers es disponibile pro iste conjunto de instrumentos nunc.',
      ready: 'Pronte',
      needsSignIn: 'Requere inscription',
      needsSetup: 'Requere configuration',
      openamerIncluded: 'Includite con un subscription OpenAmer — inscribite in OpenAmer Portal pro activar.',
      openamerAuthNeededTitle: 'Inscribite in OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} es salvate ma non se activara usque tu accede al Portal OpenAmer.`,
      openamerAuthSignIn: 'Inscribite',
      openamerAuthDoneTitle: 'OpenAmer Portal connectite',
      openamerAuthDoneMessage: 'Vostre backends de subscription es nunc active.',
      openamerAuthFailed: 'Le inscription in OpenAmer Portal non esseva completate',
      noApiKeyRequired: 'Nulle clave API requirite.',
      postSetupHint: step =>
        `Iste backend necessita un installation unico (${step}). Esquece super iste machine — pote includer some minutos.`,
      postSetupInstalledHint: 'Installate. Re-executa configuration solmente si algo es ruptite.',
      postSetupRun: 'Executa configuration',
      postSetupRerun: 'Re-executa configuration',
      postSetupInstalled: 'Installate',
      postSetupRunning: 'Installation…',
      postSetupStarting: 'Initiation…',
      postSetupCompleteTitle: 'Configuration complete',
      postSetupCompleteMessage: step => `${step} installate.`,
      postSetupErrorTitle: 'Configuration finite con errores',
      postSetupErrorMessage: step => `Consulte le registro de ${step}.`,
      postSetupFailed: step => `Impossibile executar le configuration de ${step}`,
      webSearchActive: backend => `Cerca: ${backend}`,
      webExtractActive: backend => `Extrahe: ${backend}`,
      webCapabilityUnset: 'non establishite',
      webUseForSearch: 'Usar pro recerca',
      webUseForExtract: 'Usar pro extraction',
      webUsedForSearch: 'Backend de recerca',
      webUsedForExtract: 'Backend de extraction',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} ora tracta le web ${capability}.`,
      failedSelectCapability: provider => `Impossibile definir ${provider}`,
      loadingModels: 'Cargamento de catalogo de modelos...',
      modelSectionTitle: 'Modello',
      modelCount: count => `Modello ${count}${count === 1 ? '' : 's'}`,
      modelInUse: 'In uso',
      modelDefault: 'per defecto',
      modelInactiveHint: 'Seleccione iste backend prime pro cambiar su modello.',
      modelSelectedTitle: 'Modello selectite',
      modelSelectedMessage: model => `${model} se applica a nove sessiones.`,
      failedSelectModel: model => `Impossibile seligere ${model}`,
      terminalBackend: {
        sectionTitle: 'Backend de execution',
        loading: 'Verification de backends de execution…',
        failedLoad: 'Non potite cargar backends de terminal',
        ready: 'Pronte',
        needsSetup: 'Requere configuration',
        unavailable: 'Non disponibile',
        inUse: 'In uso',
        selectedTitle: 'Backend selectite',
        selectedMessage: backend => `Le commandos de terminal ora execute per ${backend}. Applica se a nove sessiones.`,
        failedSelect: backend => `Impossibile seligere ${backend}`,
        needsSetupHint: 'Vos pote selectar iste backend nunc — commandos fallera fin que configuration es complete.'
      }
    },
    closeSettings: 'Cluder optiones',
    exportConfig: 'Exportar configuration',
    importConfig: 'Importar configuration',
    resetToDefaults: 'Restituer a valores per default',
    resetConfirm: 'Restituer tote optiones a valores per default de OpenAmer?',
    exportFailed: 'Exportation fallite',
    resetFailed: 'Restoration fallite',
    nav: {
      providers: 'Proveedores',
      providerAccounts: 'Contos',
      providerApiKeys: 'Claves API',
      providerCustomEndpoints: 'Punctos de accesso personalisate',
      gateway: 'Porta',
      apiKeys: 'Instrumentos & Claves',
      keybinds: 'Abbreviationes de claviere',
      keysTools: 'Instrumentos',
      keysSettings: 'Configurationes',
      mcp: 'MCP',
      archivedChats: 'Conversationes archivate',
      about: 'Super',
      billing: 'Facturation',
      notifications: 'Notificationes',
      plugins: 'Plugines',
      groups: {
        chat: 'Chat e responsas',
        connect: 'Accesso e claves',
        behavior: 'Comportamento',
        surface: 'Interfacie',
        system: 'Systema'
      },
      appearanceViews: {
        display: 'Visualisation',
        language: 'Lingua',
        pet: 'companhion',
        theme: 'Thema'
      },
      modelViews: {
        main: 'Modello principal',
        fallback: 'Modellos de reserva',
        auxiliary: 'Modellos auxiliar',
        subagents: 'Subagentes',
        moa: 'Mixtura de agentes'
      }
    },
    plugins: {
      title: 'Plugines de scriptorio',
      blurb:
        'Extensiones UI cargate in iste app — incluse in le construction, o ponite in le cartella desktop-plugins (incluse illos que OpenAmer scribe). Disabilitar descarga un plugin in vivo e survive reinitiationes.',
      count: n => `${n} installate`,
      openFolder: 'Aperir cartella de plugines',
      rescan: 'Reexplorar',
      reveal: 'Monstrar in gestor de archivos',
      enable: 'Activar',
      disable: 'Disabilitar',
      failed: 'Fallite',
      empty: 'Nulle plugins de scriptorio installate ancora.',
      kinds: {
        bundled: 'Includite',
        disk: 'Sur disco',
        runtime: 'ambiente de execution'
      },
      manage: 'Gerir plugines del agente'
    },
    notifications: {
      title: 'Notificationes',
      intro:
        'Notificationes native de scriptorio, separate ab tostas in-app. Iste es local al dispositivo — cata computator conserva su proprie configurationes.',
      enableAll: 'Activar notificationes',
      enableAllDesc: 'Interruptor principal. Disactivate isto pro silenciar omne notificationes infra.',
      focusedHint: 'Alertas de completion solmente se activa durante que OpenAmer es in background.',
      kinds: {
        approval: {
          label: 'Approbation requirite',
          description: 'Un commanda attende que vos lo approba o rejicte.'
        },
        input: {
          label: 'Entrada requirite',
          description: 'OpenAmer ha questionate o besonia un password o un secreto.'
        },
        turnDone: {
          label: 'Response preste',
          description: 'Un turno ha finite durante que OpenAmer esseva in background.'
        },
        turnError: {
          label: 'Turno fallite',
          description: 'Un turno ha finite con un error.'
        },
        backgroundDone: {
          label: 'Tasca in background finite',
          description: 'Un commanda de terminal in background ha completate.'
        },
        credits: {
          label: 'Alertas de credito',
          description: 'Acceso de credito es pausate o restaurate.'
        }
      },
      test: 'Invia notification de prova',
      testTitle: 'OpenAmer',
      testBody: 'Notificationes functiona.',
      testSent:
        'Prova inviate. Si nihil appare, verifica le permissiones de notification de tu OS e Focus/Non Deranger.',
      testUnsupported: 'Iste systema non supporta notificationes native.',
      completionSoundTitle: 'Son de completion',
      completionSoundDesc: 'Reproduce se quando un turno de agente finisce. Selige un preset e previsualisa lo hic.',
      completionSoundPreview: 'Previsualisation'
    },
    sections: {
      model: 'Modello',
      chat: 'Conversation',
      appearance: 'Apparentia',
      workspace: 'Spacio de travail',
      safety: 'Securitate',
      memory: 'Memoria & Context',
      voice: 'Voce',
      advanced: 'Avanciate'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer pro scriptorio',
      version: value => `Version ${value}`,
      versionUnavailable: 'Version non disponibile',
      updates: 'Actualisationes',
      checkNow: 'Verificar ora',
      checking: 'Verificando…',
      seeWhatsNew: 'Vider lo nove',
      updateNow: 'Actualisar ora',
      releaseNotes: 'Notas de liberation',
      onLatest: 'Vos es sur le plus recente version.',
      installing: 'Un actualisation se instala actualmente.',
      cantUpdate: 'Iste construction non se pote actualisar se mesme de intra le application.',
      cantReach: 'Nos non potte attinger le server de actualisation.',
      tapCheck: 'Tocca "Verificar ora" pro buscar actualisationes.',
      updateReady: count => `Un nuovo aggiornamento è pronto (incluse ${count} modifica${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Ultimo controllo ${age}`,
      justNowSuffix: '· justo ora',
      automaticUpdates: 'Actualisationes automatic',
      automaticUpdatesDesc:
        'OpenAmer verifica actualisationes automatic in le background e informa vos quando un es prest.',
      branchCommit: (branch, commit) => `Ramo ${branch} · Revision ${commit}`,
      never: 'jamais',
      justNow: 'justo ora',
      minAgo: count => `Ante ${count} minutas`,
      hoursAgo: count => `Ante ${count} horas`,
      daysAgo: count => `Ante ${count} dies`
    },
    keys: {
      loading: 'Cargamento de claves API e credentias...',
      failedLoad: 'Claves API fallite a cargar',
      empty: 'Nihil configurate in iste categoria ancora.'
    },
    customEndpoints: {
      title: 'Endpoints personalisate',
      delete: 'Deler endpoint',
      emptyTitle: 'Nulle endpoints personalisate',
      emptyDesc: 'Adde infra un endpoint compatibile con OpenAI.',
      providerId: 'ID del providitor',
      endpointUrl: 'URL del endpoint',
      defaultModel: 'Modello predefinite',
      apiKey: 'Clave API',
      useForNewChats: 'Usar pro nove chats',
      discover: 'Discoperir modelos',
      newEndpoint: 'Nove endpoint'
    },
    computerUse: {
      checking: 'Verification del stato de Uso del computator…',
      installHint: 'Installa le backend cua-driver ci infra pro controlar iste machina.',
      screenRecording: 'Registration de schermo',
      driverHealth: 'Stato del driver',
      ready: 'Uso del computator es preste. Demanda al agente de capturar un application e cliccar circum.'
    },
    uninstall: {
      dangerZone: 'Zona de periculo',
      confirm: 'Confirmar disinstallation',
      action: 'Disinstallar OpenAmer',
      guiTitle: 'Disinstallar solmente Chat GUI',
      guiDesc: 'Remover iste application de scriptorio. Le agente OpenAmer, tu configuration e chats remane.',
      guiConsequence: 'le Chat GUI de scriptorio (iste application e su datos)',
      liteTitle: 'Disinstallar GUI + agente, conservar mi datos',
      liteDesc:
        'Remover le application e le agente OpenAmer, ma conservar configuration, chats e secretos pro un reinstallation futur.',
      liteConsequence: 'le Chat GUI e le agente OpenAmer (configuration, chats e secretos es conservate)',
      fullTitle: 'Disinstallar toto',
      fullDesc:
        'Remover le application, le agente e tote le datos de usator - configuration, chats, tareas programmate, secretos, registros.',
      fullConsequence: 'TOTO - le Chat GUI, le agente OpenAmer e tote tu configuration, chats, secretos e registros'
    },
    billingUi: {
      threshold: 'Limite',
      thresholdAria: 'Limite de replenation automatic',
      reloadTo: 'Recargar a',
      reloadToAria: 'Quantitate de recarga automatic',
      turnOffQuestion: 'Disactivar le recarga automatic?',
      turnOff: 'Disactivar',
      disable: 'Disactivar',
      openVerification: 'Aperir le pagina de verification',
      dismiss: 'Clauder',
      waiting: 'Attendente le ligamine de verification…',
      verifyToContinue: 'Verificar pro continuar',
      openPortal: 'Aperir portal',
      currentPlan: 'Plan actual',
      scheduled: 'Programmate',
      downgrade: 'Reducer plano',
      backToBilling: 'Retornar a facturation',
      plans: 'Planos',
      noPlans: 'Nulle planos es disponibile pro cambiar ora.',
      tryAgain: 'Essayer de novo'
    },
    memoryProvider: {
      loadFailed: error => `Non poteva cargar le parametros del fornitor de memoria: ${error}`,
      retry: 'Retentar',
      loading: 'Cargante le parametros del fornitor de memoria…',
      settingsTitle: label => `Parametros de ${label}`,
      pillSet: label => `${label} definite`,
      pillUnset: label => `${label} non definite`,
      fullConfig: 'Configuration complete…'
    }
  },
  commandCenter: {
    branches: 'Brancas',
    commands: 'Commandos',
    commandCenter: 'Centro de Commandos',
    appearance: 'Apparentia',
    settings: 'Parametros',
    changeTheme: 'Cambiar tema',
    changeColorMode: 'Cambiar modo de color…',
    pets: {
      title: 'Animales de compania',
      placeholder: 'Cercar animales de compania…',
      loading: 'Cargante le galeria petdex…',
      error: 'Non poteva attinger le galeria petdex.',
      staleBackend: 'Reinicia OpenAmer pro usar animales de compania — le parte posterior es anterior a iste function.',
      empty: 'Nulle animales de compania correspondente.',
      turnOff: 'Disactivar',
      turnOn: 'Activar',
      installed: 'Installate',
      generatedTag: 'Generate',
      adoptFailed: 'Non poteva adoptar ille animal de compania.',
      toggleFailed: 'Non poteva alternar le animal de compania.',
      noneAvailable: 'Nulle animales de compania disponibile — elige un infra pro installar.'
    },
    generatePet: {
      title: 'Generar un animal de compania',
      placeholder: 'Describe un animal de compania pro generar…',
      promptHint: 'Scribe un description, pois preme Enter pro rediger quatro aspectos.',
      readyHint: 'Preme Enter pro rediger quatro aspectos a partir de tu description.',
      generate: 'Generar',
      generating: 'Generante…',
      retry: 'Retentar',
      hatch: 'Eclosionar',
      spawning: 'Creante…',
      hatching: 'Eclosionante tu animal de compania…',
      hatchingSub: 'Dante vita a illo…',
      hatched: 'Illo ha eclosionate!',
      hatchComposing: 'Assemblante lo…',
      hatchSaving: 'Quasi ibi…',
      namePlaceholder: 'Nomina tu animal de compania',
      staleBackend: 'Actualisa OpenAmer pro generar animales de compania.',
      backgroundHint: 'Tu pote clauder isto — OpenAmer te notificara quando illo es finite.',
      slowProviderHint: 'Isto pote prender alicun minutos',
      remix: 'Remixar',
      remixConfirmTitle: 'Remixar iste aspecto?',
      hatchRow: (_state, done, total) => `Skissando frame ${done} de ${total}…`,
      remixConfirmBody:
        'Isto genera un nove serie de esquissos usando iste como puncto de partida. Pote requirer plure minutas.',
      genericError: 'Generation fallite — tentar de novo o seliger un suggestion.',
      referenceImageTooLarge: 'Imagine de reference es troppo grande. Usa un sub 16 MB.',
      referenceImageInvalid: 'Non potite leger iste imagine de reference. Tenta un PNG, JPG, WebP, o GIF.',
      adopt: 'Adoptar',
      startOver: 'Recominciar'
    },
    close: 'Clauder centro de commandos',
    paletteTitle: 'Paletta de commandos',
    back: 'Retro',
    searchPlaceholder: 'Cercar sessiones, vistas, e actiones',
    goTo: 'Ir a',
    goToSession: 'Ir a session',
    startInBranch: branch => `Nova conversation in ${branch}`,
    installTheme: {
      title: 'Installar tema…',
      pageTitle: 'Installar tema',
      placeholder: 'Cercar in le Marketplace de VS Code...',
      loading: 'Cercante in le Marketplace...',
      error: 'Non potite attinger le Marketplace.',
      empty: 'Null temas correspondente.',
      install: 'Installar',
      installing: 'Installante...',
      installed: 'Installate',
      installs: count => `${count} installationes`
    },
    settingsFields: 'Campi de configurationes',
    mcpServers: 'Servidores MCP',
    archivedChats: 'Chattas archiviate',
    sections: {
      maintenance: 'Mantenentia',
      sessions: 'Sessiones',
      system: 'Systema',
      usage: 'Uso'
    },
    sectionDescriptions: {
      maintenance: 'Diagnosticas, reservas, curator, e datas de memoria',
      sessions: 'Cercar e gerer sessiones',
      system: 'Stato, registros, e actiones de systema',
      usage: 'Token, costo, e activitate de habilitate per tempore'
    },
    nav: {
      newChat: {
        title: 'Nove session',
        detail: 'Comenciar un nove session'
      },
      settings: {
        title: 'Configurationes',
        detail: 'Configurar OpenAmer desktop'
      },
      skills: {
        title: 'Capacitates',
        detail: 'Habilitates, instrumentos, e servidores MCP'
      },
      messaging: {
        title: 'Messagiamento',
        detail: 'Configurar Telegram, Slack, Discord, e plus'
      },
      artifacts: {
        title: 'Artefactos',
        detail: 'Explorar resultatos generate'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel de sessiones',
        detail: 'Cercar, fixar, e gerer sessiones'
      },
      system: {
        title: 'Panello de systema',
        detail: 'Stato de gateway, registros, reiniciar/actualizar'
      },
      usage: {
        title: 'Panello de uso',
        detail: 'Token, costo, e activitate de habilitate'
      }
    },
    providerNavigate: 'Navigar',
    providerSessions: 'Sessiones',
    refresh: 'Actualizar',
    refreshing: 'Actualisante...',
    noResults: 'Nulle resultatos correspondente trovate.',
    pinSession: 'Fixar session',
    unpinSession: 'Desfixar session',
    exportSession: 'Exportar session',
    deleteSession: 'Eliminar session',
    noSessions: 'Ancora nulle sessiones.',
    gatewayRunning: 'Gateway de messagiamento functionante',
    gatewayStopped: 'Gateway de messagiamento arrestate',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sessiones active ${count}`,
    restartGateway: 'Reiniciar gateway',
    gatewayRestartFailed: 'Reinicio de gateway fallite.',
    updateOpenAmer: 'Actualizar OpenAmer',
    actionRunning: 'currante',
    actionDone: 'completate',
    actionFailed: 'fallite',
    actionStartedWaiting: 'Action initiate, attende status...',
    loadingStatus: 'Cargante status...',
    recentLogs: 'Recente logs',
    noLogs: 'Nulle logs cargate ancora.',
    days: count => `${count} dies`,
    statSessions: 'Sessiones',
    statApiCalls: 'Appelos API',
    statTokens: 'Tokens intra/extra',
    statCost: 'Costo estim.',
    actualCost: cost => `real ${cost}`,
    loadingUsage: 'Cargante uso...',
    noUsage: period => `Nulle uso in le ultime ${period} dies.`,
    retry: 'Reattemptar',
    dailyTokens: 'Tokens journaliere',
    input: 'entrada',
    output: 'sortita',
    noDailyActivity: 'Nulle activitate journaliere.',
    topModels: 'Melior modelos',
    noModelUsage: 'Nulle uso de modelos ancora.',
    topSkills: 'Melior habilitates',
    noSkillActivity: 'Nulle activitate de habilitate ancora',
    actions: count => `${count} actiones`,
    logFile: 'File de registro',
    logLevel: 'Nivello',
    logSearchPlaceholder: 'Filtrar lineas de registro...',
    maintenance: {
      runOps: 'Diagnostica',
      doctor: 'Executar doctor',
      doctorDesc: 'Verificar sanitate del installation, configuration, e provideres',
      securityAudit: 'Audit de securitate',
      securityAuditDesc: 'Scannear configuration e habilitates pro parametros riscose',
      backup: 'Crear respaldo',
      backupDesc: 'Comprimir configuration, memorias, habilitates, e sessiones',
      debugShare: 'Partition de depuration',
      debugShareDesc: 'Cargar un rapporto redactate + registros, obtener ligamines compartibile (auto-elimina in 6h)',
      debugShareRunning: 'Cargando rapporto de depuration...',
      debugShareLinks: 'Ligamines de partition',
      debugShareFailed: 'Partition de depuration fallite',
      copyLink: 'Copiar ligamine',
      linkCopied: 'Ligamine copiate',
      curator: 'Curator de habilitates',
      curatorDesc: 'Revision in background que archiva habilitates vetule create per agent',
      curatorPaused: 'Pausate',
      curatorActive: 'activ',
      curatorDisabled: 'Disabilitate',
      curatorLastRun: when => `Ultime execution ${when}`,
      curatorNeverRan: 'Nunquam executate',
      pause: 'Pausar',
      resume: 'Reprender',
      runNow: 'Executar ora',
      memoryData: 'Datos de memoria',
      memoryDataDesc: 'Files de memoria incorporate injectate in cata session',
      memoryProvider: name => `Furnitor active: ${name}`,
      builtinMemory: 'incorporate',
      memoryFile: 'Memoria de agent (MEMORY.md)',
      userFile: 'Profilo de usator (USER.md)',
      bytes: size => size,
      empty: 'vacue',
      resetMemory: 'Resetear memoria',
      resetUser: 'Resetear profilo',
      resetAll: 'Resetear ambe',
      resetConfirm: target => `Deler ${target}? Isto non pote esser anulate.`,
      resetDone: files => `${files} delestate.`,
      resetFailed: 'Reset de memoria fallite',
      actionStarted: name => `${name} initiate — sequimento del registro...`,
      actionFailed: name => `${name} non poteva esser initiate`,
      running: 'In execution...',
      viewLog: 'Registro de actiones'
    }
  },
  messaging: {
    fieldCopy: {
      DISCORD_REPLY_TO_MODE: {
        label: 'Stilo de responsa',
        help: 'prime, tote, o inactive.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Permitter tote le usatores Discord',
        help: 'Solo disveloppamento. Quando ver, qualcunque pote inviar message directe al bot sin lista de permission.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID del canal principal',
        help: 'Canal ubi le bot invia messages proactive (resultato de cron, rememorationes).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Nomine del canal principal',
        help: 'Nomine monstrate pro le canal principal in registros e resultato de stato.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Permitter tote le usatores iMessage',
        help: 'Quando ver, saltar le lista de permission de BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Permitter tote le usatores Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Canal principal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Permitter tote le usatores QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Canal principal QQ',
        help: 'Canal o gruppo predefinite pro livration de cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Nomine del canal principal QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token del bot Slack',
        help: 'Usa le token del bot de OAuth & Permissions post installar tu application Slack.',
        placeholder: 'Colla le token del bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token del application Slack',
        help: 'Usa le token a nivello de application requirite pro Socket Mode.',
        placeholder: 'Colla le token del application Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'IDs de usatores Slack permittite',
        help: 'Recommendate. IDs de usatores Slack separate per commas.'
      },
      MATTERMOST_URL: {
        label: 'URL del servitor',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token del bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'IDs de usatores permittite',
        help: 'Recommendate. IDs de usatores Mattermost separate per commas.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL del servitor principal',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token de accesso'
      },
      MATRIX_USER_ID: {
        label: 'ID del usator bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'IDs de usatores Matrix permittite',
        help: 'Recommendate. IDs de usatores separate per commas in formato @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL del ponte Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL de un ponte REST signal-cli in execution.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Numero de telephono',
        help: 'Le numero registrate con tu ponte signal-cli.'
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'Token de bot',
        help: 'Crea un bot con @BotFather, tunc pega le token que illo te da.',
        placeholder: 'Pega token de bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'IDs de usator Telegram permitite',
        help: 'Recomendate. IDs numeric separate per virgula de @userinfobot. Sin isto, qualcunque pote DM tu bot.'
      },
      TELEGRAM_PROXY: {
        label: 'URL de proxy',
        help: 'Solmente necessari in redes ubi Telegram es blocate.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token de bot',
        help: 'Crear un application in le Discord Developer Portal, addir un bot, tunc collar su token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'IDs de usator Discord permitite',
        help: 'Recomandate. IDs de usator Discord separate per commas.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Usatores Signal permitite',
        help: 'Recomandate. Identificatores Signal separate per commas.'
      },
      WHATSAPP_ENABLED: {
        label: 'Activar ponte WhatsApp',
        help: 'Configurate automaticamente per le commutator infra. Lassa lo sol a minus que tu sape que tu lo besonia.'
      },
      WHATSAPP_MODE: {
        label: 'Modo de ponte'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Usatores WhatsApp permitite',
        help: 'Recomandate. Numeros de telephone o IDs WhatsApp separate per commas.'
      }
    },
    search: 'Recerca de messagiamento...',
    loading: 'Cargamento de platformas de messagerie...',
    loadFailed: 'Platformas de messagerie non cargate',
    states: {
      connected: 'Connectite',
      connecting: 'Connectente',
      disabled: 'Disactivate',
      fatal: 'Error',
      gateway_stopped: 'Porta de messagerie arrestate',
      not_configured: 'Require configuration',
      pending_restart: 'Reinicio require',
      retrying: 'Reintentante',
      startup_failed: 'Demarrage fallite'
    },
    unknown: 'Incognite',
    hintPendingRestart: 'Reiniciar le porta ab le barra de stato pro applicar iste change.',
    hintGatewayStopped: 'Demarrar le porta ab le barra de stato pro connecter.',
    credentialsSet: 'Credenciales establishite',
    needsSetup: 'Require configuration',
    gatewayStopped: 'Porta de messagerie arrestate',
    getCredentials: 'Obtener vostre credenciales',
    openSetupGuide: 'Aperir guide de configuration',
    required: 'Require',
    recommended: 'Recomendate',
    advanced: count => `Avancate (${count})`,
    noTokenNeeded:
      'Iste platforma non require un token hic. Usa le guida de configuration supra, tunc activa lo infra.',
    enabled: 'Activate',
    disabled: 'Desactivate',
    unsavedChanges: 'Modificationes non salvate',
    saving: 'Salvage...',
    saveChanges: 'Salva modificationes',
    saved: 'Salvate',
    replaceValue: 'Reemplaza valor actual',
    openDocs: 'Aperir documentationes',
    clearField: key => `Vacuar ${key}`,
    enableAria: name => `Activa ${name}`,
    disableAria: name => `Disactiva ${name}`,
    platformEnabled: name => `${name} activate`,
    platformDisabled: name => `${name} disactivate`,
    restartToApply: 'Iste modification entra in vigor post un reinitiation del gateway.',
    setupSaved: name => `Configuration de ${name} salvate`,
    restartToReconnect: 'Nove credentias entra in vigor post un reinitiation del gateway.',
    keyCleared: key => `${key} vacuate`,
    setupUpdated: name => `Le configuration de ${name} esseva actualisate.`,
    failedUpdate: name => `Impossibile actualisar ${name}`,
    failedSave: name => `Impossibile salveguardar ${name}`,
    failedClear: key => `Impossibile vacuar ${key}`,
    platformIntro: {}
  },
  profiles: {
    renameMenu: 'Renominar…',
    editSoul: 'Editar SOUL.md…',
    copySetup: 'Copiar configuration',
    copying: 'Copiante...',
    modelLabel: 'Modello',
    skillsLabel: 'Habilitates',
    notSet: 'Non definite',
    soulDesc: 'Le prompt de systema e le instructiones de persona incorporate in iste profilo.',
    soulPlaceholderCloned: 'clonate',
    soulPlaceholderEmpty: 'vacue',
    unsavedChanges: 'Modificationes non salveguardate',
    loadingSoul: 'Cargante SOUL.md...',
    emptySoul: 'SOUL.md vacue — comencia a scriber le persona...',
    saving: 'Salveguardante...',
    saveSoul: 'Salveguardar SOUL.md',
    deleteTitle: 'Deletar profilo?',
    deleteDescPrefix: 'Isto va deletar',
    deleteDescMid: 'e remover su',
    deleteDescSuffix: 'directorio. Isto non pote esser disfacite.',
    deleting: 'Deletante...',
    createDesc: 'Profilos es ambientes OpenAmer independente: configuration, habilitates e SOUL.md separate.',
    nameLabel: 'Nomine',
    cloneFrom: 'Clonar desde',
    cloneFromNone: 'Nulle (vacue)',
    cloneFromDesc: 'Copia configuration, habilitates e SOUL.md desde le profilo fonte seligite.',
    cloneFromDefault: 'Clonar desde predefinite',
    cloneFromDefaultDesc: 'Copia configuration, habilitates e SOUL.md desde tu profilo predefinite.',
    nameRequired: 'Le nomine es requisiste.',
    creating: 'Creante...',
    createAction: 'Crear profilo',
    renameTitle: 'Renominar profilo',
    renameDescPrefix: 'Renominar actualisa le directorio del profilo e qualcunque scripts de involtura in',
    renameDescSuffix: '.',
    newNameLabel: 'Nove nomine',
    renaming: 'Renominante...',
    created: 'Profilo create',
    renamed: 'Profilo renominate',
    deleted: 'Profilo deletate',
    setupCopied: 'Commando de configuration copiate',
    close: 'Clauder profili',
    nameHint: 'Litteras minuscule, digitos, hyphens, e underscores. Debe comenciar con un litera o un digito.',
    title: 'Profili',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Cercar profili...',
    loading: 'Cargante profili...',
    newProfile: 'Nove profile',
    allProfiles: 'Omne profili',
    showAllProfiles: 'Monstrar omne profili',
    switchToProfile: name => `Commuta a ${name}`,
    manageProfiles: 'Gerere profili…',
    actionsFor: name => `Actiones pro ${name}`,
    color: 'Color...',
    colorFor: name => `Color pro ${name}`,
    setColor: color => `Define color ${color}`,
    autoColor: 'Automatic',
    noProfiles: 'Nulle profili ancora.',
    selectPrompt: 'Seliger un profile pro vider su detailes.',
    refresh: 'Actualisar profili',
    refreshing: 'Actualisante profili',
    default: 'standard',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'ambiente',
    defaultBadge: 'Standard',
    rename: 'Renominar',
    soulOptional: 'optionale',
    soulPlaceholder: mode => `Le prompt de systema / persona de iste profilo.
Lassa vacu pro conservar le default de ${mode}.`,
    invalidName: hint => `Nombe invalide. ${hint}`,
    soulSaved: 'SOUL.md salvate',
    failedLoad: 'Fallite cargar profiles',
    failedDelete: 'Fallite eliminar profile',
    failedCopy: 'Fallite copiar commando de configuration',
    failedLoadSoul: 'Fallite cargar SOUL.md',
    failedSaveSoul: 'Fallite salvar SOUL.md',
    failedCreate: 'Fallite crear profile',
    failedRename: 'Fallite renominar profile'
  },
  updates: {
    applyStatus: {
      noReturn:
        'Le backend non ha retornate in linea. Le actualisation pote non haber essite completate — verifica le host del backend.',
      preparing: 'Actualisante le backend…',
      pulling: 'Backend in actualisation…',
      restarting: 'Backend reiniciante pro cargar le actualisation…',
      notAvailable: 'Actualisation non disponibile pro iste backend.',
      failed: 'Le actualisation del backend ha fallite.'
    },
    appErrors: {
      updateLocked:
        'Actualisation abortate: un altere fenestra de OpenAmer o un terminal que executa openamer ten iste installation aperte. Claude lo e retenta.',
      updateFailed: 'Le actualisation non se completava. Sin problemas — nihil esseva perdite. Tu pote retentar ora.'
    },
    stages: {
      idle: 'Preparando…',
      prepare: 'Preparando…',
      fetch: 'Descargando…',
      pull: 'Quasi ibi…',
      pydeps: 'Finalizando…',
      update: 'Actualisante OpenAmer…',
      rebuild: 'Reconstruente le application de scriptorio…',
      restart: 'Reiniciando OpenAmer…',
      done: 'Actualisation complete',
      manual: 'Actualisar de tu terminal',
      guiSkew: 'Actualisar le application de scriptorio',
      error: 'Actualisation pausate'
    },
    checking: 'Cerchando actualisationes…',
    checkFailedTitle: 'Non potiva verificar actualisationes',
    tryAgain: 'Probar de novo',
    notAvailableTitle: 'Actualisation non disponibile',
    unsupportedMessage: 'Iste version de OpenAmer non pote actualisar se mesme ab intra le application.',
    connectionRetry: 'Verifica tu connexion e tenta de novo.',
    latestBody: 'Tu executa le plus recent version.',
    latestBodyBackend: 'Le backend executa le plus recent version.',
    allSetTitle: 'Tu es prest',
    availableTitle: 'Nove actualisation disponibile',
    availableBody: 'Un nove version de OpenAmer es prest a installar.',
    availableTitleBackend: 'Actualisation de backend disponibile',
    availableBodyBackend: 'Un plus nove version del connectite OpenAmer backend es prest a installar.',
    availableBodyNoChangelog:
      'Un plus nove version es prest. Notas de liberation non es disponibile pro iste typo de installation.',
    updateNow: 'Actualisa ora',
    maybeLater: 'Fortasse plus tard',
    moreChanges: count => `+ ${count} modification${count === 1 ? '' : 's'} additional includite.`,
    manualTitle: 'Actualisa ab tu terminal',
    manualBody:
      'Tu installava OpenAmer ab le linea de commandos, donc actualisationes curre ibi anque. Pone isto in tu terminal:',
    manualPickedUp: 'OpenAmer prendera le nove version le proxime vice que tu lo lancia.',
    guiSkewTitle: 'Actualisa le application de scriptorio',
    guiSkewBody:
      'Le backend esseva actualisate, ma iste pacchetto de application de scriptorio non esseva cambiate. Actualisa o reinstalla le application de scriptorio OpenAmer (tu AppImage / .deb / .rpm) pro concordar.',
    copy: 'Copiar',
    copied: 'Copiate',
    done: 'Facto',
    applyingBody:
      'Le actualisator de Openamer assume le control in su proprie fenestra e reaperte Openamer automaticamente quando illo es finite. Per favor, non reaperte Openamer vos mesme durante que illo se actualisa.',
    applyingBodyBackend:
      'Le backend remote applica le actualisation e va reiniciar. Openamer se reconecta automaticamente quando illo retorna.',
    applyingClose:
      'Iste fenestra se claudera durante que le actualisation curre, poy Openamer se reaperte de su proprio.',
    errorTitle: 'Le actualisation non ha finite',
    errorBody: 'Non preoccupa — nihil esse perdite. Vos pote tentar de novo ora.',
    notNow: 'Non ora'
  },
  install: {
    stageStates: {
      pending: 'Pendente',
      running: 'Installante',
      succeeded: 'Facite',
      skipped: 'Saltate',
      failed: 'Fallite'
    },
    oneTimeTitle: 'OpenAmer require un installation a un sol vice',
    installCommand: 'Commando de installation',
    copyCommand: 'Copiar commando',
    viewDocs: 'Vider documentation de installation',
    installTo: 'Se installara in',
    retryAfterRun: 'Io lo ha executate -- retenta',
    setupChoiceTitle: 'Configurar OpenAmer Desktop',
    setupChoiceDesc:
      'Connecte iste application a un gateway OpenAmer que tu jam executa, o installa OpenAmer localmente sur iste computator.',
    connectExistingTitle: 'Connecter a OpenAmer existente',
    connectExistingShort: 'Connecter existente',
    connectExistingDesc:
      'Usa un backend remote con un token de session o authentication per navigator. Nulle installation local se initiara.',
    installLocalTitle: 'Installa OpenAmer localmente',
    installLocalDesc: 'Discarga OpenAmer, crea su ambiente Python, e executa le backend sur iste computator.',
    localStartUnavailable: 'Le installation local non poteva initiar. Reinitia OpenAmer Desktop e retenta.',
    remoteSetupTitle: 'Connecter a OpenAmer existente',
    remoteSetupDesc:
      'Entra tu URL de gateway. OpenAmer Desktop detectara si illo require un token o authentication per navigator.',
    remoteUrlTitle: 'URL de gateway',
    remoteUrlDesc: 'Usa le URL base del gateway OpenAmer, includente https:// quando remote.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Detectante authentication del gateway...',
    probeError: 'Non poteva attinger ille gateway OpenAmer.',
    identityProvider: 'tu provisor de identitate',
    authSignedIn: 'Authentication per navigator completate.',
    connected: 'Connectite',
    signIn: 'Authenticar se',
    enterUrlFirst: 'Entra primo un URL de gateway.',
    signInIncomplete: 'Le fenestra de authentication se claudeva ante que le authentication esseva completate.',
    tokenTitle: 'Token de session',
    tokenDesc: 'Colla le token de session del file .env del gateway remote.',
    pasteSessionToken: 'Colla token de session',
    incompleteSignInTest: 'Authentica te ante de testar iste gateway protegite per OAuth.',
    incompleteTokenTest: 'Insere un token de session ante testar iste porta de accesso.',
    testConnection: 'Testar connexion',
    applyRemote: 'Applicar e reconnexer',
    backToSetup: 'Retro',
    failedTitle: 'Installation fallite',
    settingUpTitle: 'Configurar OpenAmer Agent',
    finishingTitle: 'Finalisation',
    failedDesc:
      'Un del passos de installation ha fallite. In Windows, isto pote occurrer si un altere instancia de OpenAmer CLI o de scriptorio es in execution. Stopa omne instancias de OpenAmer in execution, pois retenta. Verifica le detalios ci infra o le registro del scriptorio pro le transcripto complete.',
    activeDesc:
      'Isto es un configuration de un sol vice. Le installator de OpenAmer discarga dependentias e configura tu machina. Lanceamentos subsequente saltara iste passo.',
    fetchingManifest: 'Obtinente le manifesto del installator...',
    hideOutput: 'Celar le sortita del installator',
    showOutput: 'Monstrar le sortita del installator',
    noOutput: 'Nulle sortita ancora.',
    cancelling: 'Cancellante...',
    cancelInstall: 'Cancellar installation',
    transcriptSaved: 'Transcripto complete salvate in',
    copiedOutput: 'Copiate!',
    copyOutput: 'Copiar sortita',
    reloadRetry: 'Recargar e retentar',
    unsupportedDesc: platform =>
      `Le installation automatic al prime lanceamento non es ancora disponibile sur ${platform}. Aperi le terminal e executa le commando infra, pois relancea iste application. Le lanceamentos subsequente saltara iste passo.`,
    authTitle: 'Autentication',
    authNeedsOauth: provider => `Signe intra con ${provider} ante testar iste porta.`,
    signInWith: provider => `Signe intra con ${provider}`,
    testSucceeded: (baseUrl, version) => `Connectite a ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} de ${total} passos completate`,
    currentStage: stage => ` -- ora: ${stage}`,
    error: 'Error',
    lines: count => `${count} linea${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Que nos te configura con OpenAmer Agent',
    headerDesc:
      'Connecte un fornitor de modelos pro comenciar a conversar. Le majoritate del optiones require un sol clic.',
    preparingInstall:
      'OpenAmer sta finiente le installation. Isto usualmente prende minus de un minuta al prime lanceamento.',
    starting: 'Iniciante OpenAmer…',
    lookingUpProviders: 'Cercante fornidores...',
    collapse: 'Contraher',
    otherProviders: 'Altere fornidores',
    haveApiKey: 'Io ha un clave API',
    chooseLater: 'Io selige un fornitor plus tarde',
    recommended: 'Recommendate',
    connected: 'Connectite',
    featuredPitch: 'Un subscription, 300+ modelos de frontiera — le maniera recommendate de executar OpenAmer',
    fireworksPitch: 'API de modello directe — modelos de frontiera hospitate per Fireworks',
    openRouterPitch: 'Un clave, centos de modelos — un option predefinite solide',
    apiKeyOptions: {
      fireworks: {
        short: 'API de modello directe',
        description: 'Accesso directe a modelos hospitate per Fireworks AI.'
      },
      openrouter: {
        short: 'un clave, multe modelos',
        description: 'Hospita centos de modelos detra un sol clave. Bon option predefinite pro nove installationes.'
      },
      openai: {
        short: 'Modelos de classe GPT',
        description: 'Accesso directe a modelos OpenAI.'
      },
      gemini: {
        short: 'Modelos Gemini',
        description: 'Acceso directe a modelos Gemini de Google.'
      },
      xai: {
        short: 'Modelos Grok',
        description: 'Acceso directe a modelos Grok de xAI.'
      },
      local: {
        short: 'auto-hospitate',
        description:
          'Dirige Openamer vers un puncto de fin local o auto-hospitate compatible con OpenAI (vLLM, llama.cpp, Ollama, etc).'
      }
    },
    backToSignIn: 'Retro al registration',
    getKey: 'Obtener un clave',
    replaceCurrent: 'Replacer le valore actual',
    pasteApiKey: 'Collar le clave API',
    localApiKeyPlaceholder: 'Clave API (optional — solmente si tu endpoint lo require)',
    couldNotSave: 'Non potte salvar le credencial.',
    connecting: 'Conectante',
    update: 'Actualisar',
    flowSubtitles: {
      pkce: 'Apre tu navigator pro registrar se, tunc continua hic',
      device_code: 'Apre un pagina de verification in tu navigator — OpenAmer se connecta automaticamente',
      external: 'Registra se un vice in tu terminal, tunc retorna al chat'
    },
    startingSignIn: provider => `Initiando signation pro ${provider}...`,
    verifyingCode: provider => `Verificando tu codice con ${provider}...`,
    connectedProvider: provider => `${provider} connectite`,
    connectedPicking: provider => `${provider} connectite. Selection de un modello predefinite...`,
    signInFailed: 'Le registration ha fallite. Proba de novo.',
    pickDifferentProvider: 'Selige un provider differente',
    signInWith: provider => `Signe intra con ${provider}`,
    openedBrowser: provider => `Nos apertava ${provider} in tu navegador.`,
    authorizeThere: 'Autorisa OpenAmer illac.',
    copyAuthCode: 'Copia le codigo de autorisation e pon lo infra.',
    pasteAuthCode: 'Poner le codigo de autorisation',
    reopenAuthPage: 'Reaperir le pagina de autorisation',
    autoBrowser: provider =>
      `Nos apertava ${provider} in tu navegador. Authoriza OpenAmer ibi e tu essera connectite automaticmente — nul cosa a copiar o colar.`,
    reopenSignInPage: 'Reaperir le pagina de registration',
    waitingAuthorize: 'Attendente que tu autorisa...',
    externalPending: provider =>
      `${provider} aperi session per su proprie CLI. Executa iste commando in un terminal, pois retorna e selige "Io ha aperite session":`,
    signedIn: 'Io ha registrate me',
    deviceCodeOpened: provider => `Nos apertava ${provider} in tu navegador. Introduce iste codice ibi:`,
    reopenVerification: 'Re-aperir pagina de verification',
    copy: 'Copiar',
    defaultModel: 'Modello predefinite',
    freeTier: 'Nivello gratuite',
    pro: 'Professional',
    free: 'Gratuite',
    price: (input, output) => `${input} de entrata / ${output} de exita per Mtok`,
    change: 'Cambiar',
    startChatting: 'Comenciar',
    docs: provider => `Documentation de ${provider}`
  },
  remoteDisplayBanner: {
    message: reason =>
      `Rendering software attivo — display remoto rilevato (${reason}). L'accelerazione GPU è disabilitata per prevenire sfarfallii.`
  },
  language: {
    label: 'Lingua',
    description: 'Electe le lingua pro le interface de scriptorio.',
    saving: 'Salvation de lingua…',
    saveError: 'Actualisation de lingua fallite',
    switchTo: 'Cambiar lingua',
    searchPlaceholder: 'Cerca linguas…',
    noResults: 'Null linguas trovate'
  },
  skills: {
    tabSkills: 'Habilitates',
    tabToolsets: 'Instrumentos',
    tabMcp: 'MCP',
    tabHub: 'Explorar Hub',
    all: 'Omne',
    searchSkills: 'Cercar habilitates...',
    searchToolsets: 'Cercar instrumentos...',
    refresh: 'Actualizar habilitates',
    refreshing: 'Actualisante habilitates',
    loading: 'Cargante capacitates...',
    noSkillsTitle: 'Nulle habilitates trovate',
    noSkillsDesc: 'Proba un recerca plus ample o un altere categoria.',
    noToolsetsTitle: 'Nulle coniuntos de instrumentos trovate',
    noToolsetsDesc: 'Proba un consulta de recerca plus ample.',
    noDescription: 'Nulle description.',
    configured: 'Configurate',
    needsKeys: 'Necessita claves',
    visionModelHint:
      'Vision usa tu configuration de modelo auxiliary — le modelo capace de imagine es selectite ibi, non per provider hic.',
    visionModelLink: 'Selige modelo de vision in Configurationes → Modelos',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} insimules de instrumentos activate`,
    configureToolset: label => `Configura ${label}`,
    toggleToolset: label => `Commuta le conjunto de utensiles de ${label}`,
    skillsLoadFailed: 'Abilitates ha fallite a cargar',
    toolsetsRefreshFailed: 'Conjuntos de instrumentos ha fallite a actualisar',
    skillEnabled: 'Abilitate activate',
    skillDisabled: 'Abilitate disactivate',
    toolsetEnabled: 'Conjunto de instrumentos activate',
    toolsetDisabled: 'Conjunto de instrumentos disactivate',
    appliesToNewSessions: name => `${name} se applica a nove sessiones.`,
    failedToUpdate: name => `Impossibile actualisar ${name}`,
    sortMostUsed: 'Plus usate',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Plus usate',
    sortLeastUsedAsc: '↑ Minime usate',
    enableAll: 'Activate tote',
    disableAll: 'Disactivate tote',
    disableUnused: 'Disactivate non usate',
    bulkUpdated: count => `Actualisate ${count} ${count === 1 ? 'item' : 'items'} pro nove sessiones.`,
    bulkNoChange: 'Nulle cosa a cambiar.',
    usageCount: count => `usate ${count}×`,
    provenance: {
      agent: 'Apprendite',
      bundled: 'Incorporate',
      hub: 'Centro'
    },
    emptyNoneFound: noun => `Nulle ${noun} trovate`,
    emptyNothingMatches: query => `Nihil coincide con “${query}”.`,
    emptyNoneAvailable: noun => `Ancora nulle ${noun} disponibile.`,
    changesApplyNewSessions: "Changees s'applica a nove sessiones.",
    skillUpdated: 'Habilitate actualisate',
    edit: 'Modificar',
    archive: 'Archivar',
    skillArchivedTitle: 'Habilitate archiviate',
    skillArchivedMessage: 'Restaurabile via openamer curator restore.',
    hub: {
      searchPlaceholder: 'Cercar le hub de habilitates',
      search: 'Cercar',
      searching: 'Cercante...',
      connectingHubs: 'Conectante a hubs de habilitates...',
      connectedHubs: 'Hubs connectite:',
      featured: 'Habilitates presentate',
      landingHint:
        'Cercar le hub pro navigar habilitates installabile del indice official, GitHub, e fontes communitarian.',
      noResults: 'Nulle habilitates correspondente trovate in le hub.',
      resultCount: (count, ms) => `${count} resultato${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tempore finite: ${sources}`,
      installed: 'Installate',
      install: 'Installar',
      installing: 'Installante...',
      uninstall: 'Desinstallar',
      uninstalling: 'Desinstallante...',
      updateAll: 'Actualisar installate',
      updating: 'Actualisante...',
      preview: 'Previsualisation',
      scan: 'Scansion',
      scanning: 'Scansion...',
      close: 'Cluder',
      files: 'Archivos',
      noReadme: 'Iste habilitate non ha un previsualisation de SKILL.md.',
      trust: {
        builtin: 'incorporate',
        trusted: 'de confidence',
        community: 'communitate'
      },
      verdictSafe: 'Secur',
      verdictCaution: 'Attention',
      verdictDangerous: 'Periculose',
      policyAllow: 'Installation permitte',
      policyAsk: 'Revisar ante installar',
      policyBlock: 'Installation blocate per politica',
      findings: count => `${count} constatation${count === 1 ? '' : 's'}`,
      noFindings: 'Null resultatos de securitate.',
      installStarted: name => `Installando ${name}...`,
      uninstallStarted: name => `Disinstallando ${name}...`,
      updateStarted: 'Actualisation de habilitates installate...',
      actionFailed: 'Action de habilitate fallite',
      actionLog: 'Registro de actiones',
      loadFailed: 'Hub de habilitates non potite cargar',
      previewFailed: 'Previsualisation de habilitate fallite',
      scanFailed: 'Scansion de securitate fallite',
      searchFailed: 'Recerca in hub fallite'
    },
    tabPlugins: 'Plugines',
    searchPlugins: 'Cercar plugines...',
    pluginsCount: n => `${n} extensiones`,
    pluginsEmptyTitle: 'Nul plugin trovate',
    pluginsEmptyDesc:
      'Installa uno de un repositorio Git supra — plugines del agente permanece inerte usque al activation.',
    pluginsNoMatch: 'Nul plugin corresponde a iste ricerca',
    pluginsLoadFailed: 'Non possibile carregar plugines',
    pluginsInstall: 'Installa',
    pluginsInstallOk: name => `Plugin "${name}" installate`,
    pluginsInstallFailed: 'Installation fallite',
    pluginsInstallPlaceholder: 'proprietario/repo o https://github.com/proprietario/repo',
    pluginsRescan: 'Rescanar',
    pluginsRescanFailed: 'Rescan fallite',
    pluginsStatusDisabled: 'desactivate',
    pluginsStatusEnabled: 'activate',
    pluginsSearchFailed: 'Ricerca in GitHub fallite',
    pluginsDiscoverAction: query => `Cercar in GitHub pro "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositorios etiquettate openamer-plugin pro "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Nul cosa in GitHub pro "${query}" — le ricerca sol trova repositorios con le topic openamer-plugin, e le ricerca non authenticate in GitHub es limitate. Installa un proprietario/repo exact supra in loco.`,
    pluginsStatusInactive: 'inactiv',
    pluginsToggleFailed: 'Non possibile cambiar le stato del plugin'
  },
  starmap: {
    title: 'Grapho de memoria',
    subtitle: (nodes, clusters) => `${nodes} competentias in ${clusters} categorias`,
    close: 'Clauder grapho de memoria',
    refresh: 'Actualisar',
    memory: 'Memoria',
    filterAll: 'Toto',
    filterUsed: 'Usate',
    filterLearned: 'Apprendite',
    viewGraph: 'Grapho',
    loadFailed: 'Non potite cargar grapho de memoria',
    loading: 'Cargante…',
    emptyTitle: 'Nihil apprendite ancor',
    emptyDesc: 'Durante que OpenAmer construi habilitates e memorias pro tu lavoro, illes appare hic.',
    share: 'Partir mappa',
    shareHint:
      'Copiar le code pro partir iste mappa, o inserer un pro cargar. Illo include solmente le disposition, non tu memoria o texto de habilitate.',
    shareTitle: 'Importar / exportar mappa',
    sharePlaceholder: 'Inserer un code de mappa…',
    copy: 'Copiar code de mappa',
    copied: 'Copiate!',
    importMap: 'Importar un mapa',
    importBtn: 'Cargar',
    importEmpty: 'Pegar un codigo de mapa pro cargar lo.',
    importSuccess: nodes => `Cargate un mappa con ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'mapa importate',
    resetToMine: 'Retornar a mi mapa'
  },
  agents: {
    close: 'Clauder agentias',
    title: 'Generar arbore',
    subtitle: 'Activitate de subagentias in vivo pro le tornio actual.',
    emptyTitle: 'Null subagentias in vivo',
    emptyDesc: 'Quando un tornio delega labor, agentias filia transmite lor progresso hic.',
    running: 'Functionante',
    failed: 'Fallite',
    done: 'Finite',
    streaming: 'Transmittente',
    files: 'Ffiles',
    moreFiles: count => `+${count} altere files`,
    delegation: index => `Delegation ${index}`,
    workers: count => `${count} executores`,
    workersActive: count => `${count} active`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} active`,
    failedCount: count => `${count} fallite`,
    toolsCount: count => `${count} instrumentos`,
    filesCount: count => `${count} documentos`,
    updatedAgo: age => `actualisate ${age}`,
    ageNow: 'ora',
    ageSeconds: seconds => `${seconds} s retro`,
    ageMinutes: minutes => `${minutes} min retro`,
    ageHours: hours => `${hours} h retro`,
    ageDays: days => `${days} d retro`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} s`,
    tokens: value => `${value} jetones`
  },
  webhooks: {
    search: 'Cercar webhooks...',
    loading: 'Cargamento de webhooks...',
    loadFailed: 'Webhooks ha fallite a cargar',
    subscriptions: (count: number) => `Subscriptiones (${count})`,
    hint: 'Cambios de subscription recarga in calde un vice que le receptor functiona. Subscriptiones disactivate rejicte evenimentos entrante.',
    empty: 'Nulle subscriptiones de webhook ancora.',
    disabledTitle: 'Receptor de webhook disactivate',
    disabledBody:
      'Webhooks es lor proprie platforma de porta. Activa los hic pro acceptar evenimentos HTTP entrante; canales de chat es solmente necessari quando un subscription entrega a Telegram, Discord, Slack, o un altere canal.',
    enable: 'Activar webhooks',
    enabling: 'Activation...',
    enabled: (name: string) => `Activate: "${name}"`,
    disabled: (name: string) => `Disactivate: "${name}"`,
    enableRow: 'Activar',
    disableRow: 'Desactivar',
    delete: 'Eliminar',
    deleting: 'Eliminando...',
    deleted: 'Webhook eliminate',
    deleteTitle: 'Eliminar webhook',
    deleteDescPrefix: 'Iste eliminara permanentemente',
    deleteDescSuffix: '. Iste non pote esser revocate.',
    deleteFailed: (name: string) => `Impossibile delever “${name}”`,
    toggleFailed: (name: string) => `Impossibile actualisar “${name}”`,
    newSubscription: 'Nova subscription',
    restarting: 'Gateway reiniciando...',
    restartNeeded:
      'Webhooks es activate, ma le gateway ancora besonia un reinicio ante que le receptor pote venir online.',
    restartGateway: 'Reiniciar gateway',
    restartingGateway: 'Reiniciando...',
    restartFailed: (detail: string) => `Le reinicio del gateway fallis${detail}`,
    enabledRestarting: 'Webhooks activate; gateway reiniciando...',
    all: '(toto)',
    deliverOnly: 'deliverar solmente',
    createdTitle: 'Subscription create',
    createdSecretHint: 'Copia le secreto ora — il es monstrate solmente un vice.',
    webhookUrl: 'URL de webhook',
    secretOnce: 'Secreto (monstrate un vice)',
    done: 'Finite',
    fieldName: 'Nomine',
    fieldNamePlaceholder: 'ex. github-push',
    fieldDescription: 'Description',
    fieldDescriptionPlaceholder: 'Que iste webhook face (optionale)',
    fieldEvents: 'Eventos',
    fieldEventsPlaceholder: 'separate per commas, lassa vacue pro tote',
    fieldSkills: 'Habilitates',
    fieldSkillsPlaceholder: 'nomines de habilitates separate per commas (optionale)',
    fieldDeliver: 'Liverar a',
    fieldDeliverOnly: 'Liverar solmente le payload',
    fieldPrompt: 'Prompto',
    fieldPromptPlaceholder: 'Instructiones pro le agente quando iste webhook se activa (optionale)',
    nameRequired: 'Nomine requirite',
    create: 'Crear',
    creating: 'Creante...',
    created: 'Create',
    createFailed: (detail: string) => `Impossibile crear: ${detail}`,
    copy: 'Copiar',
    deliverOptions: {
      log: 'Journal',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Posta electronic',
      github_comment: 'Commentario GitHub'
    }
  },
  cron: {
    close: 'Clauder cron',
    title: 'Trabalhos programmate',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Cercar trabalhos cron...',
    loading: 'Cargando trabalhos cron...',
    states: {
      enabled: 'activato',
      scheduled: 'programmate',
      running: 'functionante',
      paused: 'pausate',
      disabled: 'desactivato',
      error: 'errore',
      completed: 'completate'
    },
    deliveryLabels: {
      local: 'Iste desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail'
    },
    scheduleLabels: {
      daily: 'Quotidie',
      weekdays: 'Dies de septimana',
      weekly: 'Hebdomadariemente',
      monthly: 'Mensualmente',
      hourly: 'Horariemente',
      'every-15-minutes': 'Cada 15 minutas',
      custom: 'Personalisate'
    },
    scheduleHints: {
      daily: 'Cada die a 9:00 AM',
      weekdays: 'Lunedi a venerdi a 9:00 AM',
      weekly: 'Cada lunedi a 9:00 AM',
      monthly: 'Le prime die de cada mense a 9:00 AM',
      hourly: 'Al comitiamento de cada hora',
      'every-15-minutes': 'Cada 15 minutas',
      custom: 'Syntaxe cron o lingua natural'
    },
    days: {
      '0': 'Dominica',
      '1': 'Lunedi',
      '2': 'Martedi',
      '3': 'Mercuridi',
      '4': 'Jovedi',
      '5': 'Venerdi',
      '6': 'Sabbato',
      '7': 'Dominica'
    },
    dayFallback: value => `die ${value}`,
    everyDayAt: time => `Quolibdie a ${time}`,
    weekdaysAt: time => `Dies del semaine a ${time}`,
    everyDayOfWeekAt: (day, time) => `Quolibdie ${day} a ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Cata mense le die ${dayOfMonth} a ${time}`,
    topOfHour: 'Al tosto de cata hora',
    everyHourAt: minute => `Cata hora a :${minute}`,
    newCron: 'Novo cron',
    emptyDescNew:
      'Programmate un prompt a currer super un expression cron. OpenAmer lo executara e delivera le resultatos al destination que tu selige.',
    emptyDescSearch: 'Proba un consulta de recerca plus ample.',
    emptyTitleNew: 'Ancora nulle travalios programmate',
    emptyTitleSearch: 'Nulle correspondentias',
    last: 'Ultime:',
    next: 'Proxime:',
    noRuns: 'Ancora nulle executiones',
    manage: 'Gerer',
    showRuns: 'Monstrar executiones',
    hideRuns: 'Celar executiones',
    runHistory: 'Historial de executiones',
    actionsFor: title => `Actiones pro ${title}`,
    actionsTitle: 'Actiones de travalio cron',
    resume: 'Reprender cron',
    pause: 'Pausar cron',
    resumeTitle: 'Reprender',
    pauseTitle: 'Pausa',
    triggerNow: 'Trigger nunc',
    edit: 'Modificar cron',
    deleteTitle: 'Eliminar travalio cron?',
    deleteDescPrefix: 'Iste eliminara',
    deleteDescSuffix: 'permanentemente. Illo cessara trigger immediatemente.',
    deleting: 'Eliminante...',
    resumed: 'Cron resumite',
    paused: 'Cron pausate',
    triggered: 'Cron triggerate',
    deleted: 'Cron eliminate',
    created: 'Cron create',
    updated: 'Cron actualisate',
    failedLoad: 'Fallite cargar travalios cron',
    failedUpdate: 'Fallite actualisar travalio cron',
    failedTrigger: 'Fallite trigger travalio cron',
    failedDelete: 'Fallite eliminar travalio cron',
    failedSave: 'Fallite salvar travalio cron',
    editTitle: 'Modificar travalio cron',
    createTitle: 'Nove travalio cron',
    editDesc: 'Actualisar le horario, le prompt, o le destination de delivery. Cambios apply al proxime execution.',
    createDesc:
      'Programmar un prompt a currer automaticamente. Usar syntax cron o un phrase natural como "cada 15 minutos".',
    nameLabel: 'Nomine',
    namePlaceholder: 'Briefing matinal',
    promptLabel: 'Instruction',
    promptPlaceholder: 'Resumir mi threads Slack non legite e email me le top 5...',
    frequencyLabel: 'Frequentia',
    deliverLabel: 'Deliverar a',
    deliverNeedsHomeChannel: 'definir un canal principal prime',
    modelLabel: 'Modello',
    modelDefault: 'Default (modello global)',
    customScheduleLabel: 'Horario personalisate',
    customPlaceholder: '0 9 * * * o die de semana a 9am',
    customHint: 'Expression cron, o phrases como "cada hora" o "die de semana a 9am".',
    optional: 'optionale',
    promptRequired: 'Prompt es requirite.',
    promptScheduleRequired: 'Prompt e horario es requirite.',
    scheduleRequired: 'Horario es requirite.',
    scriptOnlyEditHint: 'Job solo script (null prompt AI). Job id:',
    saveChanges: 'Salvar cambios',
    createAction: 'Crear cron',
    tabs: {
      jobs: 'Trabalhos',
      blueprints: 'Planos'
    },
    blueprints: {
      tab: 'Planos',
      startFrom: 'Comenzar de',
      custom: 'Personalisate',
      subtitle: 'Automatisationes prefabricate',
      dialogDesc: 'Complete le detalios e planifica lo.',
      scheduleIt: 'Planifica lo',
      scheduling: 'Planification...',
      scheduled: 'Plano planificate',
      loading: 'Cargamento de planos...',
      failedLoad: 'Fallite cargar planos',
      emptyTitle: 'Nulle planos disponibile',
      emptyDesc: 'Nulle planos de automatisation es disponibile in iste backend.'
    },
    runOk: 'Bene',
    runFailed: 'Fallite'
  },
  artifacts: {
    search: 'Recercar artefactos...',
    refresh: 'Actualisar artefactos',
    refreshing: 'Actualisation de artefactos',
    indexing: 'Indicisation de artefactos de session recent',
    tabAll: 'Omne',
    tabImages: 'Imagines',
    tabFiles: 'Archivos',
    tabLinks: 'Ligamines',
    noArtifactsTitle: 'Null artefactos trovate',
    noArtifactsDesc: 'Imagines generate e resultatos de files appare hic durante que sessiones los produce.',
    failedLoad: 'Artefactos non potite cargar',
    openFailed: 'Aperir fallite',
    itemsImage: 'imagines',
    itemsLink: 'ligamines',
    itemsFile: 'archivos',
    itemsGeneric: 'articulos',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} de ${total}`,
    goToPage: (itemLabel, page) => `Vade al pagina ${itemLabel} ${page}`,
    colTitleLink: 'Titulo de ligamine',
    colTitleFile: 'Nomine',
    colTitleDefault: 'Titulo / nomine',
    colLocationLink: 'URL',
    colLocationFile: 'Via',
    colLocationDefault: 'Localisation',
    colSession: 'Session',
    kindImage: 'imagine',
    kindFile: 'archivo',
    kindLink: 'ligamine',
    chat: 'Conversation',
    copyUrl: 'Copiar URL',
    copyPath: 'Copiar ruta'
  },
  sidebar: {
    nav: {
      'new-session': 'Nova session',
      skills: 'Capacitates',
      messaging: 'Messagerie',
      artifacts: 'Artefactos'
    },
    searchAria: 'Cercar sessiones',
    searchPlaceholder: 'Cercar sessiones…',
    clearSearch: 'Nettar cercar',
    noMatch: query => `Nulle session corresponde a “${query}”.`,
    results: 'Resultatos',
    pinned: 'Fixate',
    sessions: 'Sessiones',
    cronJobs: 'Tracas cron',
    groupAriaGrouped: 'Monstrar sessiones como un lista unice',
    groupAriaUngrouped: 'Gruppar sessiones per area de travail',
    showProjects: 'Monstrar projectos',
    showSessions: 'Monstrar sessiones',
    groupTitleGrouped: 'Desgruppar sessiones',
    groupTitleUngrouped: 'Gruppar per area de travail',
    allPinned: 'Omne hic es pinnate. Depinnate un chatte pro monstrar lo in recent.',
    shiftClickHint: 'Shift-clicca un chatte pro pinnar',
    noWorkspace: 'Null spatio de travail',
    noProject: 'Null projecto',
    projectEmpty: 'Null sessiones ancor',
    noSessions: 'Null sessiones ancor',
    projects: {
      sectionLabel: 'Projectos',
      newButton: 'Nove projecto',
      createTitle: 'Nove projecto',
      createDesc: 'Nomina un spatio de travail e adde un o plus cartellas.',
      renameTitle: 'Renomina projecto',
      addFolderTitle: 'Adde cartella',
      namePlaceholder: 'ex. Skunkworks',
      foldersLabel: 'Cartellas',
      ideaLabel: 'idea',
      ideaPlaceholder: 'De que tracta iste projecto? (salvate in IDEA.md)',
      ideaGenerate: 'Genera idea',
      ideaGenerating: 'Generante…',
      ideaShuffle: 'Misce templates',
      noFolders: 'Null cartellas adite ancor.',
      addFolder: 'Adder cartella',
      primaryBadge: 'primari',
      removeFolder: 'Remover',
      create: 'Crear',
      menu: 'Actiones de projecto',
      menuRename: 'Renominar',
      menuAppearance: 'Apparentia',
      noColor: 'Null color',
      menuAddFolder: 'Adder cartella',
      menuSetActive: 'Fixer active',
      menuDelete: 'Eliminar',
      reveal: 'Monstrar in cartella',
      copyPath: 'Copiar via',
      removeFromSidebar: 'Celer in barra lateral',
      createFailed: 'Non potebat crear projecto',
      staleBackend:
        'Actualisar le backend de Openamer pro crear projectos — vostre backend es plus vetere que iste application de scriptorio (Configurationes → Actualisationes → Backend).',
      deleteConfirm: 'Isto remove le projecto salvate de Openamer. Files, repos git, e worktrees remane intacte.',
      startWork: 'Nove worktree',
      newWorktreeTitle: 'Nove worktree',
      newWorktreeDesc: 'Nomina le branch pro iste worktree.',
      branchPlaceholder: 'p. ex. mi-functionalitate',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Cerca branches…',
      baseBranchNone: 'Nulle branch trovate',
      startWorkFailed: 'Impossible crear worktree',
      convertBranch: 'Convertir un branch…',
      convertBranchTitle: 'Convertir un branch',
      convertBranchDesc: 'Aperir branches verificate, o crear un worktree pro un branch libere.',
      convertBranchPlaceholder: 'Cerca branches…',
      convertBranchInstead: 'Convertir un branch existente',
      branchOpenExisting: 'aperir',
      branchSwitchHome: 'cambiar home',
      branchCreateWorktree: 'nove worktree',
      branchesLoading: 'Cargante branches…',
      noBranches: 'Nulle branch trovate',
      removeWorktree: 'Remover worktree',
      removeWorktreeFailed: 'Non potiva remover worktree (cambiamentos non commitite?)',
      removeWorktreeConfirm:
        'Remover lo de git (elimina le directorio del worktree; le branch remane), o solmente celar le lane del barra lateral e lassar le worktree sur disco.',
      removeWorktreeDirty:
        'Iste worktree ha cambiamentos non commitite. Forzar su removal (elimina iste cambiamentos), o solmente celar le lane e mantener lo sur disco.',
      forceRemove: 'Forzar removal',
      enter: label => `Aperir ${label}`,
      reorder: label => `Reordinar ${label}`,
      toggle: label => `Alternar le sessiones de ${label}`,
      back: 'Omne projectos'
    },
    newSessionIn: label => `Nove session in ${label}`,
    showMoreIn: (count, label) => `Monstrar ${count} de plus in ${label}`,
    loading: 'Cargamento…',
    loadMore: 'Cargar plus',
    loadCount: step => `Cargar ${step} de plus`,
    row: {
      pin: 'Fixer',
      unpin: 'Defixer',
      copyId: 'Copiar ID',
      export: 'Exportar',
      branchFrom: 'Ramification',
      rename: 'Renominar',
      archive: 'Archivar',
      newWindow: 'Nova fenestra',
      hideTabBar: 'Celar barra de linguettas',
      openInNewTab: 'Aperir in nova linguetta',
      openInSplit: 'Aperir in division',
      copyIdFailed: 'Non potuit copiar ID de session',
      actionsFor: title => `Actiones pro ${title}`,
      sessionActions: 'Actiones de session',
      sessionRunning: 'Session in execution',
      needsInput: 'Besonia vostre input',
      waitingForAnswer: 'Attendente vostre responsa',
      finishedUnread: 'Finite — non legite',
      backgroundRunning: 'Tassa in background in execution',
      handoffOrigin: platform => `Transferite de ${platform}`,
      ownedByProfile: profile => `Profilo: ${profile}`,
      renamed: 'Renominate',
      renameFailed: 'Renominar fallite',
      renameTitle: 'Renominar session',
      renameDesc: 'Da a iste chat un titulo memorabile. Lassa vacue pro clarificar.',
      untitledPlaceholder: 'Session sin titulo',
      untitledChat: id => `Conversation ${id}`,
      ageNow: 'ora',
      ageDay: 'd',
      ageHour: 'h',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Ante hodie',
      yesterday: 'Her',
      thisWeek: 'Ante iste septimana',
      lastWeek: 'Le septimana passate',
      thisMonth: 'Ante iste mense'
    }
  },
  composer: {
    message: 'Message',
    wakingProfile: profile => `Reactivante ${profile}…`,
    placeholderStarting: 'Initiando OpenAmer...',
    placeholderReconnecting: 'Reconectando a OpenAmer…',
    placeholderFollowUp: 'Invia sequente',
    newSessionPlaceholders: [
      'Que construe nos?',
      'Da un carga a OpenAmer',
      'A que pensa tu?',
      'Describe lo que tu necessita',
      'De que debe nos occupar nos?',
      'Demanda qualcunque cosa',
      'Comencia con un objectivo'
    ],
    followUpPlaceholders: [
      'Invia un message de sequito',
      'Adde plus de contexto',
      'Raffina le requesta',
      'Que seque?',
      'Continua assi',
      'Va plus longe',
      'Adjusta o continua'
    ],
    startVoice: 'Initiar conversation vocal',
    queueMessage: 'Poner message in cola',
    steer: 'Dirige le execution actual',
    stop: 'Stoppa',
    send: 'Manda',
    speaking: 'Parlante',
    transcribing: 'Transcribente',
    thinking: 'Pensante',
    muted: 'Mutate',
    listening: 'Audiente',
    muteMic: 'Mutar microphone',
    unmuteMic: 'Demutar microphone',
    stopListening: 'Cessa audir e manda',
    stopShort: 'Stoppa',
    endConversation: 'Finir conversation vocal',
    endShort: 'Finir',
    stopDictation: 'Cessa dictation',
    transcribingDictation: 'Transcribente dictation',
    voiceDictation: 'Dictation vocal',
    speakReplies: 'Leger responsas ad alta voce',
    stopSpeakingReplies: 'Cessa leger responsas ad alta voce',
    lookupLoading: 'Recercante…',
    lookupNoMatches: 'Nulle correspondentias.',
    lookupTry: 'Proba',
    lookupOr: 'o',
    commonCommands: 'Commandos commune',
    hotkeys: 'Tastos calde',
    helpFooter: 'aperte le panel complete · backspace dismisse',
    commandDescs: {
      '/help': 'lista complete de commandos + tastos calde',
      '/clear': 'initia un nove session',
      '/resume': 'resume un session anterior',
      '/details': 'controlla nivel de detail del transcripto',
      '/copy': 'copia selection o ultime message del assistente',
      '/quit': 'exite openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'referentia files, cartellas, urls, git',
      'composer.slash': 'paletta de commandos slash',
      'composer.help': 'iste aide rapide (delete pro dismittere)',
      'composer.sendNewline': 'envia · Shift+Enter pro nove linea',
      'composer.sendQueued': 'envia proxime turno in cola',
      'keybinds.openPanel': 'tote tastos de abreviation',
      'composer.cancel': 'claude popover · cancella execution',
      'composer.history': 'cycla popover / historia'
    },
    attachUrlTitle: 'Attachar un URL',
    attachUrlDesc: 'OpenAmer obtine le pagina e lo include como context pro iste turno.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Include le complete URL, ex.',
    attach: 'Attachar',
    queued: count => `${count} In cauda`,
    queuedPaused: count => `${count} In cauda — in pausa`,
    attachmentOnly: 'Turno con solmente attachment',
    emptyTurn: 'Vacue turno',
    attachments: count => `${count} annexo${count === 1 ? '' : 's'}`,
    editingInComposer: 'Edition in compositor',
    editingQueuedInComposer: 'Edition de turno in cola in compositor',
    queueEdit: 'Editar',
    queueSendNext: 'Proxime',
    queueSend: 'Mitter',
    queueDelete: 'Eliminar',
    queueResume: 'Reprender',
    queueResumeTip: 'Pausate per Stop — reprender le expedition del turnos in cola',
    queueStuckTitle: 'Message in cola non mittite',
    queueStuckBody:
      'Un turno in cola continuava fallar a mittar. Illo es ancora in le cola — essayar mittar lo de novo.',
    previewUnavailable: 'Previsualisation non disponibile',
    previewLabel: label => `Previsualisar ${label}`,
    couldNotPreview: label => `Impossibile previsualisar ${label}`,
    removeAttachment: label => `Remover ${label}`,
    dictating: 'Dictante',
    preparingAudio: 'Preparation de audio',
    speakingResponse: 'Parlante response',
    readingAloud: 'Lectura ad alta voce',
    themeSuggestions: 'Suggestiones de tema de scriptorio',
    noMatchingThemes: 'Nulle temas correspondente.',
    themeTryPre: 'Proba',
    themeTryPost: '.',
    attachLabel: 'Attachar',
    files: 'Archivos…',
    folder: 'Cartella…',
    images: 'Imagines…',
    pasteImage: 'Pegar imagine',
    url: 'URL…',
    promptSnippets: 'Fragmentos de prompt…',
    tipPre: 'Consilio: scribe',
    tipPost: 'pro referer files in linea.',
    snippetsTitle: 'Fragmentos de prompt',
    snippetsDesc: 'Selige un prompt initial pro collocar in le compositor.',
    dropFiles: 'Lassa cader files pro attachar',
    dropSession: 'Lassa cader pro ligar iste chat',
    snippets: {
      codeReview: {
        label: 'Revision de codigo',
        description: 'Audita le modification actual pro regressiones, casos marginal omitite, e testes mancante.',
        text: 'Per favor revisiona isto pro bugs, regressiones, e testes mancante.'
      },
      implementationPlan: {
        label: 'Plan de implementation',
        description: 'Skissa un approccio ante modificar le codigo pro que le diff remainda focusate.',
        text: 'Crea un plan de implementation concise ante cambiar le codigo.'
      },
      explainThis: {
        label: 'Explica isto',
        description: 'Describe como le codigo selectate functiona e referi a le archivos principal.',
        text: 'Per favore explica como isto functiona e monstra me le archivos principal.'
      }
    },
    promptLab: {
      title: 'Laboratorio de instructiones',
      description: 'Cerca, explora per topico, o salveguarda tu proprie instructiones.',
      searchPlaceholder: 'Cercar instructiones',
      saved: 'Instructiones salveguardate',
      savedEmpty: 'Necun instructiones salveguardate ancora',
      topicsTitle: 'Topicos',
      showLess: 'Monstrar minus',
      showMore: 'Monstrar plus',
      filterAll: 'Totes',
      filterCore: 'OpenAmer',
      filterOwn: 'Mie',
      empty: 'Necun instruction corresponde',
      emptyHint: 'Selige un altere topico o vacua le recerca.',
      newPrompt: 'Nove instruction',
      newPromptTitle: 'Titulo',
      newPromptBody: 'Texto del instruction con [marcatores de position]',
      savePrompt: 'Salveguardar instruction',
      cancelPrompt: 'Cancellar',
      bookmark: 'Marcar instruction',
      unsavePrompt: 'Remover marca',
      removePrompt: 'Deler instruction',
      suggestedByCore: 'Suggestite per OpenAmer',
      createdByYou: 'Create per te',
      insertHint: 'Sur un instruction, lo insere in le compositor',
      topics: {
        analyze: 'Analisar',
        ask: 'Demandar',
        assist: 'Assister',
        followUp: 'Sequimento',
        code: 'Codigo',
        create: 'Crear',
        edit: 'Editar',
        learn: 'Apprender',
        optimize: 'Optimizar',
        personalize: 'Personalizar',
        prepare: 'Preparar',
        troubleshoot: 'Solutionar'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Comparar analysa assistite per AI con analysa manual pro [purpose]: fortitudes, punctos cecos, e qual methodo vence pro qual caso.',
          title: 'Comparar AI con analysa manual'
        },
        'compare-options': {
          body: 'Listar pros e contras de [Option A] e [Option B] pro [project] contra le mesmo criterios, postea recomendar uno con le ration.',
          title: 'Ponderar optiones A e B'
        },
        'compare-history': {
          body: 'Comparar como [projects or approaches] performava super [time range] e extraher le lectiones que ancora applica.',
          title: 'Comparar performantia passate'
        },
        'summarize-differences': {
          body: 'Summarisar le differentias clave inter [tool 1] e [tool 2] pro [use case] in un tabulla: capacitate, costo, efforto, risco.',
          title: 'Summarisar differentias de instrumento'
        },
        'root-cause': {
          body: 'Analyser [symptom] e separar causa radical de effecto lateral. Pro cada hypothesi nominar le verification que lo falsificava.',
          title: 'Separar causa de symptoma'
        },
        'measure-claim': {
          body: 'Me claim es [claim]. Definir le mensuration exacte que lo probrava o disprobrava, postea executar lo e reportar le numero.',
          title: 'Converter un claim in un mensuration'
        },
        'clarify-scope': {
          body: 'Ante que tu implementar [task], demandar a me le cinque questiones whose responsas alterava le design le plus.',
          title: 'Clarificar ante construir'
        },
        'challenge-assumptions': {
          body: 'Lista tote le assumptiones que iste plano face re [area]. Marca le que es verificate e le que es supposite.',
          title: 'Expose le assumptiones occultate.'
        },
        'whats-missing': {
          body: 'Que manca hic pro appellar [goal] complet? Nomina lacunas in evidenti, testes, documentos e tractamento de errores separate.',
          title: 'Que ancora manca.'
        },
        'decision-record': {
          body: 'Scrive un registro de decision breve pro [decision]: contexto, optiones considerate, electio, consequentes, e que revertir lo.',
          title: 'Scrive un registro de decision.'
        },
        'second-opinion': {
          body: 'Agite como un recensore sceptico de [plan or code]. Ubi tu suppone que illo falle prime, e qual es le protectio le plus economiose contra illo?',
          title: 'Obtene un secunde opinion.'
        },
        'plan-my-day': {
          body: 'Ordina le labor aperte in iste projecto per impacto e selige le tres cosas que io debe facer hodie, con le ration pro cata.',
          title: 'Planifica mi die.'
        },
        'summarize-thread': {
          body: 'Resume iste conversation: decisiones facite, questiones aperte, e que succede sequente. Mantene lo sub 150 parolas.',
          title: 'Resume iste filo.'
        },
        'draft-reply': {
          body: 'Redige un responsa a [message] in mi voce: breve, factual, sin relleno. Nomina le un cosa que io ancora necessita de illes.',
          title: 'Redige un responsa.'
        },
        checklist: {
          body: 'Transforma [goal] in un lista de verifications ordinate con un passo de verification pro cata elemento, assi nulle pote esser marcate complet sin evidenti.',
          title: 'Transforma isto in un lista de verifications.'
        },
        'meeting-notes': {
          body: 'Transforma iste notas in items de action con proprietario e proxime passo, e postea lista le que ancora es indecide.',
          title: 'Notas in actiones.'
        },
        'resume-work': {
          body: 'Legite le stato currente de iste projecto e dice me exacte ubi nos arrestava, que es verificate, e le unico proxime passo.',
          title: 'Resume ubi nos arrestava.'
        },
        'find-open-todos': {
          body: 'Cerca in iste projecto pro TODO, FIXME e vias de codice semi-finit, e postea ordina illos per risco si lassate sol.',
          title: 'Trova fines aperte.'
        },
        'recap-session': {
          body: 'Resume le ultime session super [topic]: que cambie in disco, que era solmente claimate, e que ancora necessita prova.',
          title: 'Resume le ultime session.'
        },
        'catch-up-changes': {
          body: 'Monstra me que cambie in iste repo ex [date or commit] e separa le cambiamentos de comportamento de refactorizationes e formatationes.',
          title: 'Actualisa te sur le cambiamentos'
        },
        'restore-context': {
          body: 'Reconstrui mi contexto pro [task] a partir del repositorio e del notas: que illo face, como illo es testate, e ubi illo usualmente se rumpe.',
          title: 'Restaura mi contexto'
        },
        'code-review': {
          body: 'Revisa le cambiamento currente pro regressions, casos limite perdite e tests mancante. Reporta le resultatos per severitate, con le file e le linea.',
          title: 'Revision de codice'
        },
        'implementation-plan': {
          body: 'Scribe un breve plano de implementation ante de toccar le codice: files, ordine del cambiamentos, riscos, e como cata passo es verificate.',
          title: 'Plano de implementation'
        },
        'explain-this': {
          body: 'Explica como isto functiona e indica me le files clave: puncto de entrata, fluxo de datos, e le parte non evidente.',
          title: 'Explica iste codice'
        },
        'write-tests': {
          body: 'Scribe le tests que falta a iste cambiamento, includente un que falli ante le correction. Executa los e monstra le resultato.',
          title: 'Scribe le tests mancante'
        },
        'find-bug': {
          body: 'Trova porque [symptom] occurre. Forma un hypothese a un vice, proba lo o refuta lo con un mesura, e solmente alora cambia le codice.',
          title: 'Trova le error'
        },
        'tighten-diff': {
          body: 'Reduce iste cambiamento al differentia le plus parve que resolve le problema. Lista lo que tu omitterea e proque.',
          title: 'Mantene le differentia parve'
        },
        'scaffold-feature': {
          body: 'Structura [feature] de principio a fin: modello de datos, puncto de entrata, tests e documentation. Nomina cata file que tu crea.',
          title: 'Structura un function'
        },
        'write-readme': {
          body: 'Scribe un README pro iste projecto: que illo face, como executar lo, como verificar que illo functiona, e le limites cognoscite.',
          title: 'Scribe le README'
        },
        'api-endpoint': {
          body: 'Adde un puncto de accesso pro [resource]: ruta, validation, casos de error e un test per caso. Seque le patronos existente.',
          title: 'Adde un puncto de accesso'
        },
        'ui-component': {
          body: 'Construe [component] con le primitivas existente: estados pro carga, vacue, error e plen, plus accesso per claviero.',
          title: 'Construe un componente de UI'
        },
        'sample-data': {
          body: 'Genera datos de exemplo realistic pro [entity]: 20 lineas que expone le casos limite que le UI debe supportar.',
          title: 'Genera datos de exemplo'
        },
        'rename-across': {
          body: 'Renommer [old name] a [new name] ubique ubi illo es usate, includite tests, documentation e configuration. Monstrar le lista ante de editar.',
          title: 'Renommer in tote le codebase'
        },
        'extract-function': {
          body: 'Extraher [block] in un function nominate con un test. Mantener le comportamento identic e dicer proque le nomine es juste.',
          title: 'Extraher un function'
        },
        'migrate-api': {
          body: 'Migrar [call site] a [new API]. Listar tote le differentias de comportamento e coperir cata un con un test.',
          title: 'Migrar al nove API'
        },
        'update-deps': {
          body: 'Actualisar [dependency] al version plus nove compatibile, executar le comprobationes, e reportar lo que se rupeva con le diff que lo reparava.',
          title: 'Actualisar le dependencias'
        },
        'format-pass': {
          body: 'Executar le formatador super [path] como un commit separate pro que le proxime cambio real es legibile. Provar que le diff es solmente de formatation.',
          title: 'Solmente formatation'
        },
        'tour-codebase': {
          body: 'Donar me un tour de lectura de iste codebase: le cinque files que lo explica le plus, in le juste ordine, con un sentence cata un.',
          title: 'Facer un tour del codebase'
        },
        'teach-concept': {
          body: 'Enseñar me [concept] comenciando ab lo que io ja sape de [related thing], con un exemplo resolvite e un trappa.',
          title: 'Enseñar me le concepto'
        },
        'trace-dataflow': {
          body: 'Sequer [value] ab ubi illo entra in le systema usque ubi illo es memorate e rendite. Nominar cata salto per file e function.',
          title: 'Sequer le fluxo de datos'
        },
        'quiz-me': {
          body: 'Interrogar me super [topic] con cinque questiones que deven plus difficile, pois explicar le que io manca.',
          title: 'Interrogar me'
        },
        'reading-list': {
          body: 'Donar me un breve lista de lectura super [topic]: fontes primarie primeiro, pro cata un lo que illo responde e lo que illo non fa.',
          title: 'Curar un lista de lectura'
        },
        'profile-hotpath': {
          body: 'Profilatar [path or function] e nominar le tres custos principal con numeros. Non cambiar nada usque le mesura es repetite.',
          title: 'Profilatar le via calide'
        },
        'reduce-tokens': {
          body: 'Reducer le costo de tokens de [prompt or request] a la mitate sin perder le partes que cambia le responsa. Monstrar le ante e le post.',
          title: 'Reducer le costo de tokens'
        },
        'cache-plan': {
          body: 'Disegnar le cache pro [call]: clave, invalidation, risco de obsolescentia e le test que prova que un lectura obsolete non pote evenir.',
          title: 'Adde un cache'
        },
        'query-tuning': {
          body: 'Fange [query] plus rapid e monstra le plan ante e post. Si le plan non cambia, dice lo e stoppa.',
          title: 'Ajusta le query'
        },
        'bundle-size': {
          body: 'Explica que ha facite crescere [bundle] de [size] e remove lo sin cambiar le comportamento. Prova le differentia de dimension.',
          title: 'Reduce le bundle'
        },
        'set-tone': {
          body: 'De ora in avanti responde in [tone, p.ex. directe e breve]. Mantene le code e le commits in Angles.',
          title: 'Define le tono'
        },
        'set-format': {
          body: 'Responde con le resultato primeiro, poi al maximo tres lineas de supporto. Sin preambulo, sin sumario al fin.',
          title: 'Define le formato del resposta'
        },
        'define-boundaries': {
          body: 'Recorda iste regulas pro iste project: sempre [face iste], nunquam [face illo]. Applica illos sin questionar de novo.',
          title: 'Define que facer e que non facer'
        },
        'remember-context': {
          body: 'Guarda iste como contexto durabile: [facto]. Usa lo in sessiones future sin questionar.',
          title: 'Recorda iste contexto'
        },
        'explain-my-style': {
          body: 'Lege mi ultime messages e describe mi stilo de labor in cinque punctos, poi dice mi ce que tu debet cambiar pro adapter se.',
          title: 'Lege mi stilo'
        },
        'release-checklist': {
          body: 'Scribe le checklist de publication pro [version]: que es verificate, que es dispedite, que es annunciate, e le disparador de rollback.',
          title: 'Checklist de publication'
        },
        'migration-plan': {
          body: 'Scribe le plan de migration pro [change]: ordine del passos, que pote currer duple sin problema, e como verificar cada stadio.',
          title: 'Plan de migration'
        },
        'test-plan': {
          body: 'Scribe le plan de test pro [feature]: le casos que importa, un test cata un, e qual tu scriberea primeiro.',
          title: 'Plan de test'
        },
        'risk-register': {
          body: 'Lista le riscos de [plan] con probabilitate, impacto e le signal anticipate le plus economic.',
          title: 'Registro de riscos'
        },
        'rollback-plan': {
          body: 'Scribe le plan de rollback pro [change]: passos exacte de retorno, que datos debe esser preservate, e como provar que le rollback ha functionate.',
          title: 'Plan de rollback'
        },
        'debug-repro': {
          body: 'Construer le plus parve reproduction de [bug] e monstrar que illo falli. Nulle correction ante que le repro sia reliabile.',
          title: 'Construer un reproduction'
        },
        'read-stacktrace': {
          body: 'Lege iste tracia de pila, nomina le prime quadro que es nostre, e dice in qual stato esseva le codice in ille puncto.',
          title: 'Lege le tracia de pila'
        },
        'flaky-test': {
          body: 'Deteger proque [test] es instabile: es le tempore, le stato compartite o le ambiente? Reporta le evidentia, pois corrige le causa.',
          title: 'Doma un test instabile'
        },
        'env-diff': {
          body: 'Compara le ambiente ubi [thing] functiona con illo ubi illo falli: versiones, camminos, variabiles de ambiente, permissiones.',
          title: 'Compara ambientes'
        },
        'recover-state': {
          body: 'Iste stato es rupte: [symptom]. Determina lo que ancora es intacte, face un copia de securitate, pois repara con un passo verificabile a un vice.',
          title: 'Recupera un stato rupte'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agentes',
    background: count => `${count} In fundo`,
    subagents: count => `${count} Subagente${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Cargas ${done}/${total}`,
    running: 'In execution',
    stop: 'Arreta',
    dismiss: 'Ignora',
    exit: code => `exir ${code}`,
    coding: {
      title: 'Arbore de travail',
      noBranch: 'Nulle ramification',
      detached: 'Detachate',
      clean: 'Pulite',
      changed: count => `${count} modificate`,
      ahead: count => `${count} in avante`,
      behind: count => `${count} in retardo`,
      review: 'Revision',
      close: 'Claude',
      openChanges: 'Aperir Cambios',
      openFile: 'Aperir File',
      stage: 'Prepara',
      unstage: 'De-prepara',
      stageAll: 'Prepara tote',
      viewAsTree: 'Vider como arbore',
      viewAsList: 'Vider como lista',
      revert: 'Reverter',
      revertAll: 'Reverter tote',
      revertConfirm:
        'Eliminar alterationes a iste archivo e restaurar lo al stato committe? Isto non pote esser annullate.',
      revertAllConfirm:
        'Eliminar omne alterationes e restaurar archivos al stato committe? Isto non pote esser annullate.',
      staged: 'Preparate',
      noChanges: 'Null alterationes',
      notRepo: 'Non un repositorio git',
      noDiff: 'Null diff a monstrar',
      scopeUncommitted: 'Non committe',
      scopeBranch: 'Brancha',
      scopeLastTurn: 'Ultime turno',
      commit: 'Committer',
      commitAndPush: 'Committer e pusher',
      commitPlaceholder: 'Message (⌘↵ pro committer)',
      generateCommitMessage: 'Generar message de commit',
      stopGenerating: 'Cessar generation',
      createPr: 'Crear PR',
      openPr: 'Aperir PR',
      ghMissing: 'Installar le GitHub CLI (gh) e registrar se pro aperir PRs',
      agentShip: 'Pregar OpenAmer aperir PR',
      agentShipPrompt:
        'Revisar le modificationes actual, committer los con un message conventional-clare, pusshar le branch, e aperir un pull request.',
      newBranch: 'Nove branch',
      branchOffFrom: base => `Nove branca a partir de ${base}`,
      switchTo: branch => `Passar a ${branch}`,
      switchFailed: branch => `Impossibile passar a ${branch}`,
      worktrees: 'Arbores de labor'
    }
  },
  modelPicker: {
    title: 'Cambiar modello',
    current: 'actual:',
    unknown: '(incognite)',
    search: 'Filtrar provider e modelos...',
    noModels: 'Nulle modelos trovate.',
    addProvider: 'Adder provider',
    loadFailed: 'Non potite cargar modelos',
    noAuthenticatedProviders: 'Nulle provider autenticate.',
    pro: 'Professional',
    proNeedsSubscription: 'Modelos Pro require un subscription OpenAmer pagate.',
    free: 'Gratuite',
    freeTier: 'Nivello gratuite',
    priceTitle: 'Preço de input / output per million de tokens',
    wasPrice: 'era'
  },
  modelVisibility: {
    title: 'Modelos',
    search: 'Cercar modelos',
    noAuthenticatedProviders: 'Nulle provider autenticate.',
    addProvider: 'Adder provider…'
  },
  shell: {
    windowControls: 'Controles de fenestra',
    paneControls: 'Controles de panel',
    appControls: 'Controles de application',
    modelMenu: {
      search: 'Cercar modelos',
      noModels: 'Nulle modelos trovate',
      editModels: 'Modificar modelos…',
      refreshModels: 'Actualizar modelos',
      fast: 'Rapide'
    },
    modelOptions: {
      noOptions: 'Nulle optiones pro iste modelo',
      options: 'Optiones',
      thinking: 'Pensante',
      fast: 'Rapide',
      effort: 'Esfortio',
      minimal: 'Minimal',
      low: 'Basse',
      medium: 'Medie',
      high: 'Alta',
      xhigh: 'Extra alta',
      max: 'Maxime',
      ultra: 'Ultra',
      updateFailed: 'Actualisation de option de modelo fallite',
      fastFailed: 'Actualisation de modo rapide fallite'
    },
    gatewayMenu: {
      gateway: 'Porta',
      connected: 'Connectite',
      connecting: 'Connectedo',
      offline: 'Fora de linea',
      inferenceReady: 'Inferentia preste',
      inferenceNotReady: 'Inferentia non preste',
      checkingInference: 'Verification de inferentia',
      disconnected: 'Disconnectite',
      openSystem: 'Aperir panel de systema',
      connection: label => `Connexion: ${label}`,
      recentActivity: 'Activitate recente',
      viewAllLogs: 'Vider tote le logs →',
      messagingPlatforms: 'Platformas de messagerie'
    },
    approvalMode: {
      title: 'Modo de approbation',
      ariaLabel: mode => `Modo de approbation: ${mode}`,
      manual: 'Manual',
      manualDescription: 'Pregunta ante actiones que require approbation',
      smart: 'Intelligente',
      smartDescription: 'Evaluar automaticamente actiones e pregunta quando necessari',
      off: 'Extincte',
      offDescription: 'Executar sin prompts de approbation'
    },
    statusbar: {
      unknown: 'incognite',
      restart: 'reiniciar',
      update: 'actualisar',
      updateInProgress: 'Actualisation in curso',
      commitsBehind: (count, branch) => `${count} revision${count === 1 ? '' : 's'} detra ${branch}`,
      desktopVersion: version => `OpenAmer pro scriptorio v${version}`,
      backendVersion: version => `Servitor v${version}`,
      clientLabel: version => `cliente v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Distante: ${host}`,
      connectionCloud: host => `Nube: ${host}`,
      connectionCloudTooltip: host => `Connectite al Nube de OpenAmer in ${host} · clica pro gerir`,
      connectionSshTooltip: host => `Connectite per SSH a ${host} · clica pro gerir`,
      connectionRemoteTooltip: host => `Connectite a backend remote ${host} · clica pro gerir`,
      backendLabel: version => `motor version ${version}`,
      commit: sha => `revision ${sha}`,
      branch: branch => `ramo ${branch}`,
      closeCommandCenter: 'Clauder Centro de Commandos',
      openCommandCenter: 'Aperir Centro de Commandos',
      showTerminal: 'Monstrar terminal',
      hideTerminal: 'Celer terminal',
      gateway: 'Porta',
      gatewayReady: 'preste',
      gatewayNeedsSetup: 'requere configuration',
      gatewayChecking: 'verificante',
      gatewayConnecting: 'connectente',
      gatewayOffline: 'fora de linea',
      gatewayRestarting: 'reiniciando…',
      gatewayTitle: 'Stato del gateway de inference OpenAmer',
      agents: 'Agentes',
      closeAgents: 'Clauder agentes',
      openAgents: 'Aperir agentes',
      subagents: count => `${count} subagente${count === 1 ? '' : 's'}`,
      failed: count => `${count} fallite`,
      running: count => `${count} in execution`,
      cron: 'Planificator',
      openCron: 'Aperir travalios cron',
      webhooks: 'Appellos de retorno web',
      openWebhooks: 'Aperir webhooks',
      starmap: 'Grapho de memoria',
      openStarmap: 'Aperir grapho de memoria',
      turnRunning: 'Functionante',
      currentTurnElapsed: 'Tempo transcurite del turno actual',
      contextUsage: 'Uso de context',
      contextUsagePanel: {
        categories: {
          conversation: 'Conversation',
          mcp: 'MCP',
          memory: 'Memoria',
          rules: 'Regulas',
          skills: 'Habilitates',
          subagent_definitions: 'Definitiones de subagentes',
          system_prompt: 'Prompt del systema',
          tool_definitions: 'Definitiones de instrumentos'
        },
        empty: 'Nulle datos de context ancora',
        loading: 'Cargamento del detalio…',
        percentFull: percent => `${percent}% plen`,
        title: 'Uso del context',
        tokenSummary: (used, max) => `${used} / ${max} jetones`
      },
      openContextUsage: 'Aperir detalio del uso del context',
      session: 'Session',
      runtimeSessionElapsed: 'Session de execution transcurrite',
      yoloOn:
        'YOLO activate — approbation automatic de commandos periculose. Clickar pro disactivate. Shift+click alterna lo globalmente.',
      yoloOff:
        'YOLO disactivate — clickar pro approbar automatic commandos periculose. Shift+click alterna lo globalmente.',
      modelNone: 'ningun',
      noModel: 'null modelo',
      switchModel: 'Cambiar modelo',
      openModelPicker: 'Aperir selector de modelo',
      modelPinned: 'fixate per te; nove chats usa iste in loco del predefinite del Configurationes',
      modelTitle: (provider, model) => `Modello · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Barra lateral dextre',
    panelsAria: 'Panelles del barra lateral dextre',
    files: 'Systema de archivos',
    terminal: 'Terminal',
    noFolderSelected: 'Nulle cartella selectite',
    changeCwdTitle: 'Cambiar directorio de trabalho',
    remotePickerTitle: 'Seliger cartella remote',
    remotePickerDescription: 'Explorar cartellas sur le backend connectate.',
    remotePickerSelect: 'Selecter cartella',
    folderTip: cwd => `${cwd} — clicca pro cambiar dossier`,
    openFolder: 'Aperir cartella',
    refreshTree: 'Actualisar arbore',
    collapseAll: 'Collapsar tote cartellas',
    previewUnavailable: 'Previsualisation non disponibile',
    couldNotPreview: path => `Non possibile previsualisar ${path}`,
    noProjectTitle: 'Null projecto',
    noProjectBody: 'Aperir un projecto pro navigar su files e revider alterationes.',
    noProjectOpen: 'Null projecto aperite',
    noDiffs: 'Null differentias',
    unreadableTitle: 'Illegibile',
    unreadableBody: error => `Non possible leger iste carpeta (${error}).`,
    emptyTitle: 'Vacue',
    emptyBody: 'Iste cartella es vacue.',
    treeErrorTitle: 'Error de arbore',
    treeErrorBody: 'Le arbore de files ha incontrate un error rendente iste cartella.',
    tryAgain: 'Essayar de novo',
    loadingTree: 'Cargamento de arbore de files',
    loadingFiles: 'Cargamento de files',
    terminalHide: 'Celer terminal',
    terminalsAria: 'Terminales',
    terminalNew: 'Nove terminal',
    terminalCloseOthers: 'Clauder alteres',
    terminalCloseAll: 'Clauder tote',
    addToChat: 'Adder al chat'
  },
  preview: {
    tab: 'Previsualisation',
    closeTab: label => `Cerrar ${label}`,
    closeOthers: 'Clauder alteres',
    closeToRight: 'Clauder a dextra',
    closeAll: 'Clauder tote',
    closePane: 'Clauder panel de previsualisation',
    loading: 'Cargante previsualisation',
    unavailable: 'Previsualisation non disponibile',
    opening: 'Aperiente...',
    hide: 'Celer',
    openPreview: 'Aperir previsualisation',
    openInBrowser: 'Aperir in navigator',
    linkHint: '⌘/Ctrl-clic pro panel de previsualisation',
    sourceLineTitle: 'Clic pro selectar · shift-clic pro extender · traher al compositor',
    source: 'FONTE',
    renderedPreview: 'PREVISUALISATION',
    diff: 'DIFFERENTIA',
    unknownSize: 'dimension incognite',
    binaryTitle: 'Isto pare un file binari',
    binaryBody: label => `Previsualisar ${label} pote mostrar texto non legible.`,
    largeTitle: 'Iste file es grande',
    largeBody: (label, size) => `${label} es ${size}. OpenAmer monstrara solmente le prime 512 KB.`,
    previewAnyway: 'Previsualisar totevia',
    truncated: 'Monstrate le prime 512 KB.',
    noInlineTitle: 'Null previsualisation in linea',
    noInlineBody: mimeType => `${mimeType || 'This file type'} pote ancora esser attachate como contexto.`,
    edit: 'Modificar',
    editing: 'Modification',
    unsavedChanges: 'Change non salvate',
    saveFailed: message => `Non possible salvar: ${message}`,
    diskChangedTitle: 'File cambiate sur disco',
    diskChangedBody:
      'Iste file ha cambiate desde que tu lo aperite. Rescribite lo con tu version, o rejicite tu modificationes e recargate?',
    overwrite: 'Rescribir',
    discardReload: 'Rejicite & recargate',
    console: {
      deselect: 'Deselectionar inscription',
      select: 'Selectionar inscription',
      copyFailed: 'Non potite copiar le output del console',
      copyEntry: 'Copiar iste inscription',
      sendEntry: 'Mandar iste inscription al chat',
      messages: count => `${count} messages del consola`,
      resize: 'Redimensionar console de previsualisation',
      title: 'Console de Previsualisation',
      selected: count => `${count} seligite`,
      sendToChat: 'Mandar al chat',
      copySelected: 'Copiar le selection al clipboard',
      copyAll: 'Copiar tote al clipboard',
      copy: 'Copiar',
      clear: 'Clarificar',
      empty: 'Nulle messages de console ancora.',
      promptHeader: 'Console de previsualisation:',
      sentTitle: 'Transmittite al chat',
      sentMessage: count => `${count} entrata${count === 1 ? 'y' : 'ies'} del registro addite al compositor`
    },
    web: {
      appFailedToBoot: 'Le application de previsualisation ha fallite a initiar',
      serverNotFound: 'Servitor non trovate',
      failedToLoad: 'Previsualisation ha fallite a cargar',
      tryAgain: 'Essaya de novo',
      restarting: 'OpenAmer reinitia...',
      askRestart: 'Prega OpenAmer a reiniciar le servitor',
      lookingRestart: taskId => `OpenAmer busca un servidor de previsualisation pro reiniciar (${taskId})`,
      restartingTitle: 'Reiniciar le servitor de previsualisation',
      restartingMessage: 'OpenAmer travalia in le background. Observa le console de previsualisation pro progresso.',
      startRestartFailed: message => `Non possible iniciar le reinicio del servidor: ${message}`,
      restartFailed: 'Reiniciar del servitor ha fallite',
      hideConsole: 'Celar console de previsualisation',
      showConsole: 'Monstrar console de previsualisation',
      hideDevTools: 'Celar DevTools de previsualisation',
      openDevTools: 'Aperir DevTools de previsualisation',
      finishedRestarting: message =>
        `OpenAmer fini le reinicio del servidor de previsualisation${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Le reinicio del servidor falliva: ${message}`,
      unknownError: 'error incognite',
      restartedTitle: 'Servidor de previsualisation reiniciate',
      reloadingNow: 'Recargamento del previsualisation nunc.',
      restartFailedTitle: 'Reinicio del previsualisation fallite',
      restartFailedMessage: 'OpenAmer non poterea reiniciar le servidor.',
      stillWorking:
        'OpenAmer ancora functiona, sed nulle resultato de reinicio ha arrivate ancora. Le commanda del servidor pote functionar in le foreground.',
      workspaceReloading: 'Spacio de travail mutate, recargamento del previsualisation',
      fileChanged: url => `File cambiate, recargando previsualisation: ${url}`,
      filesChanged: (count, url) => `${count} cambios de file, recargamento del previsualisation: ${url}`,
      watchFailed: message => `Non possible vigilar file de previsualisation: ${message}`,
      moduleMimeDescription:
        'Scriptos de modulo es servite con le typo MIME incorrecte. Isto usualmente significa que un servidor de files static serve un app Vite/React in loco del servidor de development del projecto.',
      loadFailedConsole: (code, message) => `Carga falliva${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Le pagina de previsualisation non poterea esser attingite.',
      openTarget: url => `Aperir ${url}`,
      fallbackTitle: 'Previsualisation'
    }
  },
  zones: {
    showHeader: 'Monstrar capite',
    hideHeader: 'Concelar capite',
    minimize: 'Minimisar',
    restore: 'Restaurar',
    closeRunningTitle: 'Clauder tabula in function?',
    closeRunningBody:
      'Iste chat ancora functiona (o attende vostre input). Clauder le tabula lo celera — le session retine su progresso e pote esser reaperite del barra lateral.',
    closeRunningConfirm: 'Clauder tabula',
    closeOthers: 'Clauder le alteres',
    closeToRight: 'Clauder a dextra',
    closeAll: 'Clauder tote',
    newSessionTab: 'Nove scheda de session',
    split: dir => `Divider ${dir}`,
    move: dir => `Mover ${dir}`,
    dirUp: 'supra',
    dirDown: 'infra',
    dirLeft: 'sinistre',
    dirRight: 'dextre',
    pluginDisabled: pluginId => `Plugin "${pluginId}" desactivate`,
    pluginDisabledBody: 'Reactivar lo in Configuration → Plugines pro restaurar le panel.',
    missingPane: paneId => `pane mancante: ${paneId}`,
    editTitle: 'Dispositiones',
    editHint: 'Selige un disposition, o traha panel inter zonas. Click-dextre un zona pro divider.',
    reset: 'Restituir',
    templates: 'Modellos',
    custom: 'Personalisate',
    newGridLayout: 'Nove disposition in griglia',
    saveCurrentAs: 'Salvar le disposition actual como un modello',
    nameLayoutPlaceholder: 'Nomina iste disposition…',
    deletePreset: name => `Deleter ${name}`,
    zoneEditorTitle: 'Editor de zonas',
    editorHintPre: 'click pro divider ·',
    editorHintPost: 'invierte le linea · traha trans zonas pro fusionar · traha bordos commun pro redimensionar',
    templateColumns: 'Columnas',
    templateRows: 'Lineas',
    templateGrid: 'Griglia',
    templatePriority: 'Prioritate',
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Fusionar zonas ${count}`,
    customZoneName: count => `Zona custom ${count}`,
    layoutNamePlaceholder: fallback => `Nom del layout (${fallback})`,
    saveApply: 'Salvar e applicar',
    notExpressible: "iste disposition s'interclava (pinwheel) — non exprimibile como divisiones imbricate ancora",
    zoneCount: count => `${count} zonas`
  },
  assistant: {
    thread: {
      loadingSession: 'Cargamento de session',
      showEarlier: 'Monstrar messages anterior',
      loadingResponse: 'OpenAmer carga un responsa',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Pensante',
      today: time => `Hodie, ${time}`,
      yesterday: time => `Heri, ${time}`,
      copy: 'Copiar',
      refresh: 'Actualisar',
      moreActions: 'Plus actiones',
      branchNewChat: 'Ramificar in nove chat',
      dismissError: 'Ignorar error',
      readAloudFailed: 'Lectura ad alta voce fallite',
      preparingAudio: 'Preparation de audio...',
      stopReading: 'Stoppar lectura',
      readAloud: 'Leger ad alta voce',
      editMessage: 'Modificar message',
      expandMessage: 'Expander message',
      scrollToBottom: 'Scrollar al basso',
      stop: 'Stoppar',
      restorePrevious: 'Restaurar checkpoint previe',
      restoreCheckpoint: 'Restaurar checkpoint',
      restoreFromHere: 'Restaurar checkpoint — reexecutar ab iste prompt',
      restoreTitle: 'Restaurar a iste checkpoint?',
      restoreBody: 'Omne post iste prompt es remote del conversation, e le prompt executa de novo ab hic.',
      restoreConfirm: 'Restaurar & reexecutar',
      restoreNext: 'Restaurar proxime checkpoint',
      goForward: 'Vader in avant',
      sendEdited: 'Mandar message editate',
      attachingFile: 'Attachante…'
    },
    approval: {
      gatewayDisconnected: 'Le gateway OpenAmer non es connectate',
      sendFailed: 'Non potebat mandar responsa de approbation',
      run: 'Executar',
      command: 'Commando',
      moreOptions: 'Plus options de approbation',
      allowSession: 'Permitter iste session',
      alwaysAllowMenu: 'Semper permitter…',
      jumpToApproval: 'Approbation requirite',
      reject: 'Rejicter',
      alwaysTitle: 'Semper permitter iste commando?',
      alwaysDescription: pattern =>
        `Iste adde le patron "${pattern}" a tu lista de permission permanente (~/.openamer/config.yaml). OpenAmer non demandera ulteriormente pro commandos como iste — in iste session o in ulque future session.`,
      alwaysAllow: 'Sempre permitter'
    },
    clarify: {
      notReady: 'Requesto de clarification non es presto ancora',
      gatewayDisconnected: 'Porta OpenAmer non es connectite',
      sendFailed: 'Non potebat mitter response de clarification',
      loadingQuestion: 'Cargando question…',
      other: 'Altere (scribe vostre response)',
      placeholder: 'Scribe vostre response…',
      skip: 'Saltar',
      skipped: 'Saltate',
      continueLabel: 'Continuar',
      lateAnswer: (question, choice) => `Re: "${question}" — me response: ${choice}`,
      lateAnswerTip: 'Redacter iste response como un message de sequito',
      lateAnswerHint: 'Iste prompt non attende plus. Selige un option pro redacter lo como un message de sequito.'
    },
    tool: {
      code: 'Codice',
      copyCode: 'Copiar code',
      renderingImage: 'Rendition de imagine',
      copyOutput: 'Copiar output',
      copyCommand: 'Copiar command',
      copyContent: 'Copiar contento',
      copyUrl: 'Copiar URL',
      copyResults: 'Copiar resultatos',
      copyQuery: 'Copiar consulta',
      copyFile: 'Copiar file',
      copyPath: 'Copiar path',
      outputAlt: 'Output del tool',
      rawResponse: 'Response crude',
      copyActivity: 'Copiar activitate',
      recoveredOne: 'Recuperate post 1 passo fallite',
      recoveredMany: count => `Recuperate post ${count} passos fallive`,
      failedOne: '1 passo fallite',
      failedMany: count => `${count} passos fallite`,
      statusRunning: 'Functionante',
      statusError: 'Error',
      statusRecovered: 'Recuperate',
      statusDone: 'Finite',
      actions: {
        read: 'Legite',
        reading: 'Legente',
        opened: 'Aperite',
        opening: 'Aperiente',
        failedToOpen: 'Fallite aperir',
        searched: 'Searchate',
        searching: 'Searchante',
        ran: 'Executive',
        running: 'Functionante',
        ranCode: 'Code execute',
        runningCode: 'Scriptation'
      },
      prefixes: {
        browser: 'Navigator',
        web: 'Rete'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Executando ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Executando ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Elemento de pagina cliccate',
          pending: 'Cliccante elemento de pagina',
          pendingAction: 'Cliccante'
        },
        browser_fill: {
          done: 'Campo de formulario completate',
          pending: 'Completante campo de formulario',
          pendingAction: 'Completante'
        },
        browser_navigate: {
          done: 'Pagina aperite',
          pending: 'Aperiente pagina',
          pendingAction: 'Aperiente'
        },
        browser_snapshot: {
          done: 'Instantanea de pagina capturate',
          pending: 'Capturante instantanea de pagina',
          pendingAction: 'Capturante'
        },
        browser_take_screenshot: {
          done: 'Captura de schermo capturate',
          pending: 'Capturante captura de schermo',
          pendingAction: 'Capturante'
        },
        browser_type: {
          done: 'Tastate sur pagina',
          pending: 'Tastante sur pagina',
          pendingAction: 'Tastation'
        },
        clarify: {
          done: 'Demandate un question',
          pending: 'Demandante un question',
          pendingAction: 'Demanda'
        },
        cronjob: {
          done: 'Trabalho cron',
          pending: 'Programmante trabalho cron',
          pendingAction: 'Programmation'
        },
        edit_file: {
          done: 'File editate',
          pending: 'Editante file',
          pendingAction: 'Edition'
        },
        execute_code: {
          done: 'Code executate',
          pending: 'Scriptation',
          pendingAction: 'Scriptation'
        },
        image_generate: {
          done: 'Imagine generat',
          pending: 'Generante imagine',
          pendingAction: 'Generation'
        },
        list_files: {
          done: 'Files listate',
          pending: 'Listante files',
          pendingAction: 'Listage'
        },
        patch: {
          done: 'File patchate',
          pending: 'Patchage de file',
          pendingAction: 'Patchage'
        },
        read_file: {
          done: 'File legite',
          pending: 'Lectura de file',
          pendingAction: 'Lectura'
        },
        search_files: {
          done: 'Files recercate',
          pending: 'Recerca de files',
          pendingAction: 'Recerca'
        },
        session_search_recall: {
          done: 'Historic de session recercate',
          pending: 'Recerca de historic de session',
          pendingAction: 'Recerca'
        },
        terminal: {
          done: 'Commando executite',
          pending: 'Execution de commando',
          pendingAction: 'Execution'
        },
        todo: {
          done: 'Cosas a facer actualisate',
          pending: 'Actualisation de cosas a facer',
          pendingAction: 'Actualisation'
        },
        vision_analyze: {
          done: 'Imagine analysate',
          pending: 'Analysar imagine',
          pendingAction: 'Analysar'
        },
        web_extract: {
          done: 'Leger pagina web',
          pending: 'Legente pagina web',
          pendingAction: 'Legente'
        },
        web_search: {
          done: 'Recercate web',
          pending: 'Recercar web',
          pendingAction: 'Recercar'
        },
        write_file: {
          done: 'File editate',
          pending: 'Editar file',
          pendingAction: 'Editar'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Le gateway OpenAmer non es connectate',
    sudoSendFailed: 'Non potebat transmitter le password sudo',
    secretSendFailed: 'Non potebat transmitter le secreto',
    sudoTitle: 'Password de administrator',
    sudoDesc:
      'OpenAmer besonia tu password sudo pro exequer un commando privilegiate. Illo es transmitte solmente a tu agente local.',
    sudoPlaceholder: 'password sudo',
    secretTitle: 'Secreto requirite',
    secretDesc: 'OpenAmer besonia un credencial pro continuar.',
    secretPlaceholder: 'valore de secreto'
  },
  desktop: {
    audioReadFailed: 'Non potte leger audio registrate',
    sessionUnavailable: 'Session non disponibile',
    createSessionFailed: 'Non potte crear un nove session',
    promptFailed: 'Prompt fallite',
    providerCredentialRequired: 'Adde un credencial de provider ante enviar vostre prime message.',
    emptySlashCommand: 'commando slash vacue',
    desktopCommands: 'Commandos de desktop',
    skillCommandsAvailable: count => `${count} commandos de competentias disponibile.`,
    warningLine: message => `advertentie: ${message}`,
    yoloArmed: 'YOLO armate pro iste chat',
    yoloOff: 'YOLO disactivate',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} pro iste session`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Non potte commutar YOLO',
    profileStatus: current =>
      `Profilo: ${current}. Usa /profile <nomine> o le selector "Nove session" pro initiar un conversation in un altere profilo.`,
    unknownProfile: 'Profile incognite',
    noProfileNamed: (target, available) => `Nulle profilo nominate "${target}". Disponibile: ${available}`,
    newChatsProfile: name => `Nove conversationes usara le profilo ${name}.`,
    setProfileFailed: 'Fallite a establecer profile',
    sttDisabled: 'Speech-to-text es disactivate in configurationes.',
    stopFailed: 'Stop fallite',
    regenerateFailed: 'Regenerar fallite',
    editFailed: 'Modificar fallite',
    resumeFailed: 'Reprender fallite',
    resumeStrandedTitle: 'Non potte cargar iste session',
    resumeStrandedBody:
      'Le connection a iste session fallite e le tentativas automatiche cessava. Verifica que le gateway functiona, tunc tenta de novo.',
    resumeRetry: 'Reintentar',
    nothingToBranch: 'Nihil a ramificar',
    branchNeedsChat: 'Initiar o resumar un chat ante ramificar.',
    sessionBusy: 'Session occupate',
    branchStopCurrent: 'Arrestar le current turno ante ramificar iste chat.',
    branchNoText: 'Iste message non ha texto a ramificar.',
    branchTitle: n => `Version preliminar: Ramo #${n}`,
    branchFailed: 'Ramification fallite',
    deleteFailed: 'Deletion fallite',
    archived: 'Archiviate',
    archiveFailed: 'Archivation fallite',
    cwdChangeFailed: 'Mutation de directorio de travail fallite',
    cwdStagedTitle: 'Directorio de travail preparate',
    cwdStagedMessage: 'Reiniciar le backend de desktop pro applicar mutationes de cwd a iste session active.',
    modelSwitchFailed: 'Mutation de modelo fallite',
    sessionExported: 'Session exportate',
    sessionExportFailed: 'Non potite exportar session',
    imageSaved: 'Imagine salvate',
    downloadStarted: 'Descargamento initiate',
    restartToUseSaveImage: 'Reiniciar OpenAmer Desktop pro usar Salvar Imagine.',
    restartToSaveImages: 'Reiniciar OpenAmer Desktop pro salvar imagines',
    imageDownloadFailed: 'Descargamento de imagine fallite',
    openImage: 'Aperir imagine',
    downloadImage: 'Descargar imagine',
    savingImage: 'Salvage de imagine',
    imagePreviewFailed: 'Previsualisation de imagine fallite',
    imageAttach: 'Attachment de imagine',
    imageWriteFailed: 'Fallite scriber imagine al disco.',
    imageAttachFailed: 'Attachment de imagine fallite',
    attachImages: 'Attachiar imagines',
    clipboard: 'Area de transferentia',
    noClipboardImage: 'Null imagine trovate in clipboard',
    clipboardPasteFailed: 'Collage de clipboard fallite',
    dropFiles: 'Deponer files',
    handoff: {
      pickPlatform: 'Seliger un destination',
      success: platform => `Transferite a ${platform}. Reprende hic quando tu vole.`,
      systemNote: platform => `↻ Transferite a ${platform} — reprende hic quando tu vole.`,
      failed: error => `Transferimento fallite: ${error}`,
      timedOut: 'Tempo exhaurite attendente le gateway. Es `openamer gateway` in functionamento?'
    }
  },
  errors: {
    genericFailure: 'Algo ha gitate mal',
    boundaryTitle: 'Algo ha ruptite in le interface',
    boundaryDesc: 'Le vista ha incontrate un error inexpectate. Vostre chats e configurationes es secure.',
    reloadWindow: 'Recargar fenestra',
    openLogs: 'Aperir logs'
  },
  ui: {
    search: {
      clear: 'Clarificar recerca'
    },
    pagination: {
      label: 'Pagination',
      previous: 'Ante',
      previousAria: 'Vader a pagina precedente',
      next: 'Prox',
      nextAria: 'Vader a pagina proxime'
    },
    sidebar: {
      title: 'Barra lateral',
      description: 'Monstra le barra lateral mobile.',
      toggle: 'Commutar barra lateral'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent es ready.',
          'Que construim nos hodie?',
          'Commencia in ubi.',
          'Tu spatium de travalio, a un prompt de distantia.',
          'Ready quando tu lo es.'
        ],
        bodies: [
          'Face un question, paste un erro, o indica un repo. Io pote leger codice, executar instrumentos, e adjutar te a deliverar.',
          'Descrive le tarea in tu proprie parole. Io selector le instrumentos correcte, explicara mi plano, e conferira ante passos risicose.',
          'Lassa un camino de archivo, un traceback, o un idea grosse. Io investigara, suggerera passos sequente, e manutenera le cosas reversibile.',
          'Cercar le repo, editar archivos, executar tests, abrir PRs. Dic me le meta e io manutenera le partes mechanice.',
          'Scribe un tarea, question, o snippet. Io recorda le session, cita mi fontes, e stop pro questionar quando io non es secure.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ in que nos hackea?',
          '*se estira* ready pro codificar, nya',
          'mrrp! nove session aperte',
          'cauda in alto, unguis protecte',
          'nyaaa~ openamer reporta'
        ],
        bodies: [
          'paste un archivo, toca un bug, o lassa me un repo. io saltara super tests fallite e lassara diffs curate, nyan~',
          'descrive le tarea. io patchara, testara, e ronronara super tu PR. attente - io morde imports non usate!',
          'da me un meta e io lo perseguara per le codebase. lecturas, editions, executions - todo con un cauda agitante.',
          'paste un erro o un plano. io debugga como io caccia: silentiemente, thoroughemente, con le occasional zoomie.',
          'dic le parola e io legera tu archivos, executara tu tests, e me curvara in tu branch con un commit curate.'
        ]
      },
      concise: {
        headlines: ['Preste.', 'Attendente input', 'Va.', 'In attesa', 'Tu turno'],
        bodies: [
          'Descrive le tarea. Io lo facera.',
          'Paste codice, erros, o un meta. Responsas curate, editions rapide.',
          'Questiona. Io legera archivos, executara tests, deliverara patches. Sin relleno.',
          'Un linea es sufficiente. Io expandera sol quando es important.',
          'Commando, question, o camino de archivo. Io maneja le resto.'
        ]
      },
      creative: {
        headlines: [
          'Un repo vacue, un cursor attendente',
          'Canvas nove, compilator calide',
          'Faciam aliquid',
          'Nove archivo, nove possibilitates',
          'Le musa es patchate'
        ],
        bodies: [
          'Que construim nos? Paste un idea, un function semi-fracte, o un sogno. Io lo esboccara in forma.',
          'Da me un scintilla - un function, un refactor, un prototype foce - e io lo convertira in codice que tu pote executar.',
          'Describe le cosa que non existi ancora. Io colligera tests, files, e APIs in un borrador functional.',
          'Apporta un intention, non un specification. Nos pote prototypar rapidemente, refinar posterior, e rescriber le mundo in le margines.',
          'Dice me what tu persegue. Io remixara exemplos, adaptara fragmentos, e lassara un commit ordinate.'
        ]
      },
      helpful: {
        headlines: [
          'Pronto quando tu lo es',
          'Como io pote adjutar hodie?',
          'Comenciamos',
          'Dice me what tu necessitate',
          'Salve, OpenAmer hic es'
        ],
        bodies: [
          'Pede me abrir un repo, executar tests, correger un bug, o borrar un PR. Io guidara te per le passos.',
          'Indica me un file, paster un erro, o describe what tu constructe. Io assumera ab illo punto.',
          'Prova: revisa me diff, executa le suite de test, o explica iste function. Pede qualque cosa super tuo codice.',
          'Io pote editar files, executar commandos, cercar in le web, e guidar te per bugs difficile. Simplemente describe le tarea.',
          'Comparti un path de repo o un question pro comenciar. Io mantenera le responsas clar e linkara retro al files que io toca.'
        ]
      },
      hype: {
        headlines: [
          'VAMOS! PRONTO PRO SHIPPAR!',
          'OPENAMER IN LINEA. LFG.',
          "Nove session, infinite W's",
          'ABSULUTEMENTE CONCENTRATE',
          'Pronto. Si pronto. Troppo pronto.'
        ],
        bodies: [
          'Paster illo bug, illo repo, illo foce idea de function - IO ES CONCENTRATE. Diffs curate. Tests verde. NUMERO.',
          'Lassa tuo tarea e vide me cocinar. Files lecte, tests execute, PRs aperte - nos NON perdera hodie, amico.',
          'Apporta le bug le plus gnarly que tu habes. Io lectara, patchara, testara, committara como si me vita dependera de illo. VAMOS.',
          'Describe le tarea. Io blitzara per le files, crushara tests fallente, e lassara un commit que SLAPS. Va va va.',
          'Petit typo o grande refactor - non importa. Io shippara codice curate hodie. Nomina le tarea e vamos TRABALLAR.'
        ]
      },
      kawaii: {
        headlines: [
          'holaaa! pronto pro adjutar! (^_^)',
          'openamer-chan es hic! <3',
          'codificamos insimul!! :3',
          'attendente tuo desiderio~',
          'pronto e felic! (>.<)'
        ],
        bodies: [
          'paster un bug o un path de file e io lo corregera super gentilmente. tests, diffs, PRs - todo con extra cura! *sparkle*',
          'dice me what tu fabrica! io ama refactors, petit adjutores, e grande repos scary per equal (>w<)',
          'lassa un erro, un meta, o un folder complete. io lo ordinara con multe amor e un messaggio de commit curate!',
          'un tarea a la vez, facte curate! io pote executar tests, patchar files, e facer que tuo repo se senta cozy novemente <3',
          'dice salve o paster un stack trace! null tarea es troppo petite, null repo troppo intricate. nos lo desintricara insimul!'
        ]
      },
      noir: {
        headlines: [
          'Un altro repo, un altro nocte pluvioso',
          'Le cursor clinca. Io tamben.',
          'OpenAmer. Investigator de codice.',
          'Nocte silente, prompt aperte',
          'Null caso es troppo petite'
        ],
        bodies: [
          'Dice me what es rupte. Io lectara le files, cercara fingerprints, e lassara un diff super le escritorio pro le matin.',
          'Tu habes un bug. Io habes patientia e un terminal. Nomina le caso e io laborara in illo usque quando illo parla.',
          'Paster le stack trace, le file suspecte, le alibi. Io lege inter le lineas e retorna con le veritate.',
          'Omni bug lassa un traza. Da me le repo e un pista - io lo sequera, patchara, e cludera le file.',
          'Un typo, un segfault, un architectura complete putride - da me le claves. Io returnara con tests curate.'
        ]
      },
      philosopher: {
        headlines: [
          'Codificar es inquirir. Pede.',
          'Un cursor clincante, un mente aperte',
          'Comencia con un singul question',
          'Considera le codice, postea parla',
          'Le repo non examinate non vale la pena de executar'
        ],
        bodies: [
          'Qual problema sitta ante te? Describe lo, e nos examinara su forma, su causa, e su solution.',
          'Omni bug es un question dissimulate. Comparti le tuo; io lectara, razonara, e returnara un responsa - e un patch.',
          'What tu desea fabricar, o comprender? Io razonara ab primas principes, editara, e verificara con tests.',
          'Describe le fin que tu busca. Io lo persegue per files, tests, e docs, e reportara what io trovara in le camino.',
          'Comparti un path, un puzzle, o un principio. Io traçara le logica, proposera un cambio, e justificara cada edit.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Pronto pro navegar le repo',
          'OpenAmer al timon, arrr',
          'Qual es le tarea, capitano?',
          'Ancoras levate, claviero preste',
          'Yo ho! Attende ordines'
        ],
        bodies: [
          'Nomina tu preda - un defecto, un functionalitate, un test maledicte - e io lo persequera, companio. Differentias pro spolia.',
          'Indica me le cartas (le codice) e io remendara le carina, tirara le cannones (tests), hissara un PR nette.',
          'Colla un error o un plano, canalia. Io navigara le tracia de pila e retornara con thesauro: tests verde.',
          'Dice me ubi X marca le loco. Io lege, modifica e committe con le disciplina de un equipage proprie, arrr.',
          'Jecta me un defecto, un cammino de repositorio, o un idea salvage. Io spoliara le documentation e retornara con codice functionante.'
        ]
      },
      shakespeare: {
        headlines: [
          'Prego, qual tarea porta tu?',
          'Ascolta! OpenAmer sta preste',
          'Qual novas de tu repositorio?',
          'Le scena es preste, le cursor pisca',
          'Parla, e io agira'
        ],
        bodies: [
          'Parla de tuo bug, tuo archivo, tuo teste lassite, e io lo reparara con manus de scholar e diff honesto.',
          'Nomina le codice que te vexa. Io legera, revisara, e renderara un patch multo belle e pure.',
          'Presenta tuo stack trace o tuo sogno. Io transversara archivos, executara testes, e reportara in verso le plus simple.',
          'Describe tuo meta, bone senhor o señora. Tuo ramos essera recortate, tuo bugs expulse del regno.',
          'Un linea de intention suffice. Io lege, io edita, io committe - e lassa tuo historia sin macula.'
        ]
      },
      surfer: {
        headlines: [
          'Yo dude, qual es le tarea?',
          'Ondas pare pure, ready pro codar',
          "Hangin' ten in le prompt",
          'Stoked pro adjutar, bro',
          'Marea es alte, cursor clignota'
        ],
        bodies: [
          'Lassa un archivo, un bug, un stack trace gnarly - io lo cavalcarara. Diffs pure, testes verde, nulla wipeouts.',
          'Colla your via de repositorio o le bug que te frustra. Nosnos remaremos intra, lo corrigere, e remaremos extra. Facile.',
          'Dic me le vibe: feature, refactor, hotfix. Io executara le testes, mandara le patch, e lo mantere mellow, brah.',
          'Bug grande? Typo petite? Rewrite complete? Solmente indica. Io maneja le codice; tu relaxa con le commits rad.',
          'Nomina le tarea e nos partira. Io lege, edita, testa, e deixa un commit plus suave que un dawn patrol.'
        ]
      },
      teacher: {
        headlines: [
          'Le classe es in session',
          'Que apprendera nos hodie?',
          'Pronto pro guidar te',
          'Trahe me un question',
          'Comenciamos con le basices'
        ],
        bodies: [
          'Questiona super qualsi archivo, concepto, o erro. Io explicara le proque, non solmente le correction, e mostrara un exemplo practico.',
          'Colla codice pro review, un bug pro debug, o un concepto pro analysar. Io guidara te passo a passo.',
          'Comparti le problema. Io lo dividera in partes, explicara cada una, e te laissara capable de solver le proximo solo.',
          'Legera le codice insimul, trovara le causa radice, e construira un modello mental que tu pote reusar proxima tempore.',
          'Nomina le topic o colla le snippet. Expecta explanationes, diagrammas in prosa, e prompts de practica.'
        ]
      },
      technical: {
        headlines: [
          'Shell montate. Attende input.',
          'Loop del agente idle',
          'Pronto pro dispatch',
          'Stdin aperte',
          'Instrumentos initialisate'
        ],
        bodies: [
          'Provide via del repo, teste fallente, o stack trace. Instrumentos: fs, git, exec, search, patch, http.',
          'Sende un prompt pro trigger llamadas de instrumento. Supporta editiones multi-archivo, executiones de teste, operationes git, e fetches web.',
          'Entra tarea. Io planificara, llamara instrumentos, verificara output. Logs fluye inline; diffs retorna pre-application.',
          'Accepta linguage natural o commandos structurate. Flujo typical: lege -> planifica -> patch -> testa -> reporta.',
          'filesystem, terminal, git, browser, search. Describe le cambio; io retorna diffs e output de teste.'
        ]
      },
      uwu: {
        headlines: [
          'uwu pronto pro hewp!',
          'openamer-san es wistening',
          '*sonos de keyboard petite*',
          "wet's fix cosas togedda!",
          'attende yur command!'
        ],
        bodies: [
          'colla un fiwe buggy o un goaw~ io wead, patch, e test, aww con petite pawprints in le diff owo',
          'teww me le tarea, non importa quanto smoww~ io pwomise commits cwean e refactors gentwe, nyuu~',
          'dwop yur ewwor message hewe! io trovara le cuwprit, lo fix, e laissara un happy test suite behind me owo',
          'da me un wepo path ow un buggo e io take cawe of it uwu. gwr at bad code, kind to yu~',
          'io pote wun tests, edit fiwes, e open pwease-wook PRs. solmente dic da wowd, fwend uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Que movemos hodie?',
        'Que es in tu mente?',
        'Que debe OpenAmer regarder?',
        'Ubi debe nos comenciar?',
        'Que necessita attention?'
      ],
      bodies: [
        'Sende un bug, branch, plan, o idea grosse. Io inspectara le repo e lo transformara in le proximo passo concrete.',
        'Trahe le codice, question, o parte stuck. Io legera le ambiente ante facer cambios.',
        'Sende le tarea, via fallente, o plan semi-formate. Io ayudara transformar lo in action.',
        'Trahe le problema, meta, o archivo. Io inspectara prime e mantere le proximo passo concrete.',
        'Sende le contexto que tu habes. Io ayudara organizar lo in un plan o un correction.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} modo es active. Sur que deberea nos laborar?',
        'Que debe ${label} OpenAmer vider?',
        '${label} modo es preste.',
        'Que debe ${label} OpenAmer tackle?',
        'Ube debe nos comenciar?'
      ],
      bodies: [
        'Sende le tarea, archivo, o idea grosse. Io usara tu voce configurate e mantere le labor fundate in iste repo.',
        'Trahe le contexto o le parte stuck. Io me adaptara a tu personalitate configurate.',
        'Sende le problema, archivo, o idea. Io sequera le personalitate que tu ha configurate.',
        'Drop le tarea hic. Io mantera le labor fundate in le repo.',
        'Da me le contexto e io respondera in modo ${label}.'
      ]
    }
  },
  menu: {
    file: 'Filo',
    view: 'Vista',
    agent: 'Agente',
    help: 'Adjuta',
    newSession: 'Nove session',
    settings: 'Parametros',
    sidebar: 'Barra lateral',
    fileBrowser: 'Navigator de files',
    layoutEditor: 'Editor de disposition',
    skills: 'Habilitates',
    cron: 'Tareas programmate',
    profiles: 'Profilos',
    agents: 'Agentes',
    artifacts: 'Artefactos',
    keybinds: 'Accessos de clavier',
    about: 'A proposito de OpenAmer',
    search: 'Cercar',
    language: 'Lingua',
    theme: 'Tema',
    themeLight: 'Clar',
    themeDark: 'Obscur',
    themeSystem: 'Systema'
  }
})
