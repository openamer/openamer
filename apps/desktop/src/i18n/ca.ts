import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ca — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ca = defineLocale({
  common: {
    apply: 'Aplicar',
    back: 'Enrere',
    save: 'Desa',
    saving: 'Desant…',
    cancel: 'Cancel·la',
    change: 'Canvia',
    choose: 'Tria',
    clear: 'Neteja',
    close: 'Tanca',
    collapse: 'Collapseix',
    confirm: 'Confirma',
    connect: 'Connecta',
    connecting: 'S’està connectant',
    continue: 'Continua',
    copied: 'Copiat',
    copy: 'Copia',
    copyFailed: 'No s’ha pogut copiar',
    delete: 'Suprimeix',
    docs: 'Documentació',
    done: 'Fet',
    error: 'Error',
    expand: 'Expandeix',
    failed: 'Fracassat',
    formatJson: 'Formatar JSON',
    free: 'Gratuït',
    loading: 'Carregant…',
    notSet: 'No configurat',
    refresh: 'Actualitza',
    remove: 'Elimina',
    replace: 'Reemplaça',
    retry: 'Reintenta',
    run: 'Executa',
    send: 'Envia',
    set: 'Estableix',
    skip: 'Salta',
    update: 'Actualitza',
    tryHint: term => `Prova “${term}”`,
    on: 'Encès',
    off: 'Apagat'
  },
  fileMenu: {
    revealFinder: 'Mostra a Finder',
    revealExplorer: "Mostra a l'Explorador",
    revealFileManager: 'Obre la carpeta contingent',
    revealInSidebar: "Mostra a l'arbre de fitxers",
    copyPath: 'Copia el camí',
    copyRelativePath: 'Copia el camí relatiu',
    rename: 'Renomena…',
    delete: 'Suprimeix',
    renameTitle: 'Renomena',
    renameLabel: 'Nom nou',
    deleteTitle: name => `Elimina ${name}?`,
    deleteBody: "Es mourà a la Paperera — podràs restaurar-lo des d'allà.",
    pathCopied: 'Camí copiat'
  },
  boot: {
    ready: 'OpenAmer Desktop ja està a punt',
    desktopBootFailedWithMessage: message => `Error de boot d'escriptori: ${message}`,
    steps: {
      connectingGateway: "S'està connectant al passarel·la de l'escriptori en directe",
      loadingSettings: "S'està carregant la configuració d'OpenAmer",
      loadingSessions: "S'estan carregant les sessions recents",
      startingDesktopConnection: "S'està iniciant la connexió de l'escriptori",
      startingOpenAmerDesktop: "S'està iniciant OpenAmer Desktop…"
    },
    errors: {
      backgroundExited: "El procés en segon pla d'OpenAmer ha sortit.",
      backgroundExitedDuringStartup: "El procés en segon pla d'OpenAmer ha sortit durant l'inici.",
      backendStopped: "El backend s'ha aturat",
      desktopBootFailed: "Ha fallat l'arrencada de l'escriptori",
      gatewayConnectionLost: "S'ha perdut la connexió amb la passarel·la",
      gatewaySignInRequired: 'Cal iniciar la sessió a la passarel·la',
      ipcBridgeUnavailable: "El pont IPC de l'escriptori no està disponible."
    },
    failure: {
      title: "OpenAmer no s'ha pogut iniciar",
      description:
        "La passarel·la en segon pla no s'ha iniciat. Prova un dels passos de recuperació seguits. Res aquí no elimina els xats ni la configuració.",
      remoteTitle: 'Cal iniciar la sessió a la passarel·la remota',
      remoteDescription:
        'La sessió a la passarel·la remota ha caducat. Torna a iniciar la sessió per reconnectar-te. Res aquí no elimina els xats ni la configuració.',
      retry: 'Torna-ho a provar',
      repairInstall: 'Repara la instal·lació',
      useLocalGateway: 'Utilitza la passarel·la local',
      gatewaySettings: 'Configuració de la passarel·la',
      back: 'Enrere',
      openLogs: 'Obre els registres',
      repairHint: "La reparació torna a executar l'instal·lador i pot trigar uns minuts en una màquina nova.",
      remoteSignInHint: signInLabel =>
        `Tanca la sessió del navegador remot desat i després obre ${signInLabel}. Utilitza la passarel·la local per canviar al backend integrat.`,
      signOutAndSignIn: 'Tanca la sessió i torna a iniciar-la',
      remoteFailureHint:
        "Comprova l'URL de la passarel·la i inicia la sessió a Configuració de la passarel·la, o canvia a la passarel·la local.",
      hideRecentLogs: 'Amaga els registres recents',
      showRecentLogs: 'Mostra els registres recents',
      signedInTitle: 'Sessió iniciada',
      signedInMessage: "S'està reconnectant a la passarel·la remota…",
      signInIncompleteTitle: 'Inici de sessió incomplet',
      signInIncompleteMessage: "La finestra d'inici de sessió es va tancar abans que acabés l'autenticació.",
      signInFailed: "L'inici de sessió ha fallat",
      signInToRemoteGateway: 'Inicia la sessió a la passarel·la remota',
      signInWithProvider: provider => `Inicia sessió amb ${provider}`,
      identityProvider: "el vostre proveïdor d'identitat"
    }
  },
  notifications: {
    region: 'Notificacions',
    hide: 'Amaga',
    show: 'Mostra',
    more: count => `${count} més ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Esborra-ho tot',
    dismiss: 'Descarta la notificació',
    details: 'Detalls',
    copyDetail: 'Copia el detall',
    copyDetailFailed: "No s'ha pogut copiar el detall de la notificació",
    backendOutOfDateTitle: 'El backend està obsolet',
    backendOutOfDateMessage:
      "El backend d'OpenAmer és més antic que aquesta versió d'escriptori i pot no funcionar correctament. Actualitzeu-lo per sincronitzar-los.",
    installMethodUnsupportedTitle: "Mètode d'instal·lació no compatible",
    updateOpenAmer: "Actualitza l'OpenAmer",
    updateReadyTitle: 'Actualització disponible',
    updateReadyMessage: count => `${count} canvi${count === 1 ? '' : 's'} nou disponible.`,
    seeWhatsNew: 'Descobreix les novetats',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT necessita ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs ha rebutjat la clau API (401).',
      gatewayAuthFailed: "Ha fallat l'autenticació del passarel·la: comprova API_SERVER_KEY.",
      methodNotAllowed:
        "El backend d'OpenAmer Desktop ha rebutjat la sol·licitud (405 Mètode no permès). Prova de reiniciar OpenAmer Desktop.",
      microphonePermission: "S'ha denegat el permís del micròfon.",
      openaiRejectedApiKey: 'OpenAI ha rebutjat la clau API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI ha rebutjat la clau de l'API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS necessita VOICE_TOOLS_OPENAI_KEY o OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Configura la transcripció de veu per utilitzar el mode de veu.',
      couldNotStartSession: "No s'ha pogut iniciar la sessió de veu",
      microphoneAccessDenied: 'Accés al micròfon denegat.',
      microphoneConstraintsUnsupported: 'Aquest dispositiu no admet les restriccions del micròfon.',
      microphoneFailed: 'Ha fallat el micròfon',
      microphoneInUse: "El micròfon ja s'està utilitzant en una altra aplicació.",
      microphonePermissionDenied: "S'ha denegat el permís del micròfon.",
      microphoneStartFailed: "No s'ha pogut iniciar l'enregistrament del micròfon.",
      microphoneUnsupported: "Aquest entorn d'execució no admet l'enregistrament del micròfon.",
      noMicrophone: "No s'ha trobat cap micròfon.",
      noSpeechDetected: "No s'ha detectat cap veu",
      playbackFailed: 'Ha fallat la reproducció de veu',
      recordingFailed: "Ha fallat l'enregistrament de veu",
      transcriptionFailed: 'Ha fallat la transcripció de veu',
      transcriptionUnavailable: 'La transcripció de veu encara no està disponible.',
      tryRecordingAgain: 'Torna a provar de gravar.',
      unavailable: 'Veu no disponible'
    },
    native: {
      approvalTitle: 'Cal aprovar',
      approveAction: 'Aprova',
      rejectAction: 'Rebutja',
      inputTitle: 'Cal informació',
      inputBody: 'OpenAmer espera la teva resposta.',
      turnDoneTitle: 'OpenAmer ha finalitzat',
      turnDoneBody: 'La resposta ja està a punt.',
      turnErrorTitle: 'El torn ha fallat',
      backgroundDoneTitle: 'Tasca en segon pla acabada',
      backgroundFailedTitle: 'La tasca en segon pla ha fallat',
      creditsTitle: 'Crèdits'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Renderitzat de programari actiu — s'ha detectat una pantalla remota (${reason}). L'acceleració per GPU està desactivada per evitar parpellejos.`
  },
  billingBlock: {
    titleOpenamer: "No queden crèdits d'OpenAmer",
    titleProvider: provider => `Sense crèdits — ${provider}`,
    fallbackMessage: "El teu compte s'ha quedat sense crèdits. Afegeix-ne per continuar.",
    openBilling: 'Obre la facturació',
    addCredits: 'Afegeix crèdits',
    dismiss: 'Descarta'
  },
  titlebar: {
    hideSidebar: 'Amaga la barra lateral',
    showSidebar: 'Mostra la barra lateral',
    search: 'Cerca',
    searchTitle: 'Cerca sessions, vistes i accions',
    swapSidebarSides: 'Intercanvia els costats de la barra lateral',
    swapSidebarSidesTitle: 'Intercanvia els costats de les sessions i del navegador de fitxers',
    hideRightSidebar: 'Amaga la barra lateral dreta',
    showRightSidebar: 'Mostra la barra lateral dreta',
    muteHaptics: 'Silencia les vibracions',
    unmuteHaptics: 'Activa les vibracions',
    openSettings: 'Obre la configuració',
    openStarmap: 'Obre el graf de memòria',
    openKeybinds: 'Dreceres de teclat',
    layoutEditor: 'Editor de disposició',
    layoutEditorTitle: 'Editor de disposició — ⌘-clic restableix la disposició',
    minimize: 'Minimitza',
    maximize: 'Maximitza',
    closeWindow: 'Tanca'
  },
  keybinds: {
    title: 'Dreceres de teclat',
    subtitle: open => `Fes clic en un accés directe per reassignar-lo · ${open} torna a obrir aquest panell.`,
    search: 'Cerca dreceres…',
    rebind: 'Torna a assignar',
    reset: 'Restableix al valor predeterminat',
    resetAll: 'Restableix-ho tot',
    pressKey: 'Premeu una tecla…',
    set: 'Defineix',
    conflictWith: label => `També assignat a “${label}”`,
    categories: {
      composer: 'Compositor',
      profiles: 'Perfils',
      session: 'Sessió',
      navigation: 'Navegació',
      view: 'Visualització'
    },
    actions: {
      'keybinds.openPanel': 'Obre els dreceres de teclat',
      'nav.commandPalette': 'Obre la paleta de comandes',
      'nav.commandCenter': 'Obre el centre de comandes',
      'nav.settings': 'Obre la configuració',
      'nav.profiles': 'Obre els perfils',
      'nav.skills': 'Obre les habilitats',
      'nav.messaging': 'Obre la missatgeria',
      'nav.artifacts': 'Obre els artefactes',
      'nav.cron': 'Obre les tasques programades',
      'nav.agents': 'Obre els agents',
      'session.new': 'Sessió nova',
      'session.newTab': 'Pestanya de sessió nova',
      'session.newWindow': 'Finestra nova',
      'session.next': 'Sessió següent',
      'session.prev': 'Sessió anterior',
      'session.slot.1': 'Canvia a la sessió recent 1',
      'session.slot.2': 'Canvia a la sessió recent 2',
      'session.slot.3': 'Canvia a la sessió recent 3',
      'session.slot.4': 'Canvia a la sessió recent 4',
      'session.slot.5': 'Canvia a la sessió recent 5',
      'session.slot.6': 'Canvia a la sessió recent 6',
      'session.slot.7': 'Canvia a la sessió recent 7',
      'session.slot.8': 'Canvia a la sessió recent 8',
      'session.slot.9': 'Canvia a la sessió recent 9',
      'session.focusSearch': 'Cerca sessions',
      'session.togglePin': 'Fixa / desfixa la sessió actual',
      'workspace.newWorktree': 'Nou worktree',
      'composer.focus': 'Activa el compositor',
      'composer.modelPicker': 'Obre el selector de models',
      'composer.voice': 'Inicia / atura la conversa de veu',
      'view.toggleSidebar': 'Commuta la barra lateral de sessions',
      'view.toggleRightSidebar': "Commuta l'explorador de fitxers",
      'view.toggleReview': 'Commuta el panell de revisió',
      'view.showFiles': "Mostra l'explorador de fitxers",
      'view.showTerminal': 'Alterna el terminal',
      'view.newTerminal': 'Terminal nou',
      'view.nextTerminal': 'Terminal següent',
      'view.prevTerminal': 'Terminal anterior',
      'view.closeTerminal': 'Tanca el terminal',
      'view.terminalSelection': 'Envia la selecció del terminal al compositor',
      'view.closeTab': 'Tanca la pestanya',
      'view.reopenTab': 'Torna a obrir la pestanya tancada',
      'view.flipPanes': 'Canvia els costats de la barra lateral',
      'appearance.toggleMode': 'Alterna entre clar i fosc',
      'profile.default': 'Canvia al perfil per defecte',
      'profile.switch.1': 'Canvia al perfil 1',
      'profile.switch.2': 'Canvia al perfil 2',
      'profile.switch.3': 'Canvia al perfil 3',
      'profile.switch.4': 'Canvia al perfil 4',
      'profile.switch.5': 'Canvia al perfil 5',
      'profile.switch.6': 'Canvia al perfil 6',
      'profile.switch.7': 'Canvia al perfil 7',
      'profile.switch.8': 'Canvia al perfil 8',
      'profile.switch.9': 'Canvia al perfil 9',
      'profile.switch.10': 'Canvia al perfil 10',
      'profile.switch.11': 'Canvia al perfil 11',
      'profile.switch.12': 'Canvia al perfil 12',
      'profile.switch.13': 'Canvia al perfil 13',
      'profile.switch.14': 'Canvia al perfil 14',
      'profile.switch.15': 'Canvia al perfil 15',
      'profile.switch.16': 'Canvia al perfil 16',
      'profile.switch.17': 'Canvia al perfil 17',
      'profile.switch.18': 'Canvia al perfil 18',
      'profile.next': 'Perfil següent',
      'profile.prev': 'Perfil anterior',
      'profile.toggleAll': 'Alterna la vista de tots els perfils',
      'profile.create': 'Crea un perfil',
      'composer.send': 'Envia el missatge',
      'composer.newline': 'Insereix un salt de línia',
      'composer.steer': 'Redirigeix el torn en execució',
      'composer.queue': 'Posa el missatge en cua',
      'composer.sendQueued': 'Envia el següent torn en cua',
      'composer.mention': 'Referencia fitxers, carpetes, URL',
      'composer.slash': 'Paleta de comandes amb barra',
      'composer.help': 'Ajuda ràpida',
      'composer.history': "Alterna la finestra emergent / l'historial",
      'composer.cancel': "Tanca la finestra emergent · cancel·la l'execució"
    }
  },
  language: {
    label: 'Idioma',
    description: "Tria l'idioma per a la interfície d'escriptori.",
    saving: "S'està guardant l'idioma…",
    saveError: "No s'ha pogut actualitzar l'idioma",
    switchTo: "Canvia l'idioma",
    searchPlaceholder: 'Cerca idiomes…',
    noResults: "No s'ha trobat cap idioma"
  },
  settings: {
    closeSettings: 'Tanca la configuració',
    exportConfig: 'Exporta la configuració',
    importConfig: 'Importa la configuració',
    resetToDefaults: 'Restableix els valors per defecte',
    resetConfirm: "Restableix tota la configuració als valors per defecte d'OpenAmer?",
    exportFailed: "L'exportació ha fallat",
    resetFailed: 'El restabliment ha fallat',
    nav: {
      providers: 'Proveïdors',
      providerAccounts: 'Comptes',
      providerApiKeys: 'Claus API',
      providerCustomEndpoints: 'Punts finals personalitzats',
      gateway: 'Passarel·la',
      apiKeys: 'Eines i tecles',
      keybinds: 'Dreceres de teclat',
      keysTools: 'Eines',
      keysSettings: 'Configuració',
      mcp: 'MCP',
      archivedChats: 'Xats arxivats',
      about: 'Sobre',
      billing: 'Facturació',
      notifications: 'Notificacions',
      plugins: 'Connectors',
      groups: {
        chat: 'Xat i respostes',
        connect: 'Accés i claus',
        behavior: 'Comportament',
        surface: 'Interfície',
        system: 'Sistema'
      },
      appearanceViews: {
        display: 'Visualització',
        language: 'Idioma',
        pet: 'Company',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Model principal',
        fallback: 'Models alternatius',
        auxiliary: 'Models auxiliars',
        subagents: 'Subagents',
        moa: "Mescla d'agents"
      }
    },
    plugins: {
      title: "Connectors d'escriptori",
      blurb:
        "Extensions d'UI carregades en aquesta aplicació — incloses amb la compilació, o deixades a la carpeta desktop-plugins (incloent les que escriu OpenAmer). Desactivar descarrega un connector en temps real i sobreviuen a reinicis.",
      count: n => `${n} instal·lat`,
      openFolder: 'Obre la carpeta de connectors',
      rescan: 'Reanalitza',
      reveal: 'Revela al gestor de fitxers',
      enable: 'Activa',
      disable: 'Desactiva',
      failed: 'fallat',
      empty: "Encara no hi ha cap connector d'escriptori instal·lat.",
      kinds: {
        bundled: 'inclòs',
        disk: 'al disc',
        runtime: "temps d'execució"
      },
      manage: "Gestionar plugins de l'agent"
    },
    notifications: {
      title: 'Notificacions',
      intro:
        "Notificacions natives de l'escriptori, separades de les notificacions flotants de l'aplicació. Són locals del dispositiu: cada ordinador manté la seva configuració.",
      enableAll: 'Activa les notificacions',
      enableAllDesc: "Interruptor principal. Desactiva'l per silenciar totes les notificacions següents.",
      focusedHint: "Els avisos de finalització només s'activen mentre OpenAmer és en segon pla.",
      kinds: {
        approval: {
          label: 'Cal aprovació',
          description: "Una ordre espera que l'aprovis o la rebutis."
        },
        input: {
          label: 'Cal informació',
          description: 'OpenAmer ha fet una pregunta o necessita una contrasenya o un secret.'
        },
        turnDone: {
          label: 'Resposta preparada',
          description: 'Un torn ha acabat mentre OpenAmer era en segon pla.'
        },
        turnError: {
          label: 'El torn ha fallat',
          description: 'Un torn ha acabat amb un error.'
        },
        backgroundDone: {
          label: 'Tasca en segon pla finalitzada',
          description: 'Ha acabat una ordre de terminal executada en segon pla.'
        },
        credits: {
          label: 'Avisos de crèdit',
          description: "L'accés al crèdit està en pausa o restaurat."
        }
      },
      test: 'Envia notificació de prova',
      testTitle: 'OpenAmer',
      testBody: 'Les notificacions funcionen.',
      testSent:
        'Prova enviada. Si no apareix res, comprova els permisos de notificació del teu sistema operatiu i Focus/No molestar.',
      testUnsupported: 'Aquest sistema no admet notificacions natives.',
      completionSoundTitle: 'So de finalització',
      completionSoundDesc: "Sona quan acaba el torn de l'agent. Tria un preset i previsualitza aquí.",
      completionSoundPreview: 'Previsualitza'
    },
    sections: {
      model: 'Model',
      chat: 'Xat',
      appearance: 'Aparença',
      workspace: 'Espai de treball',
      safety: 'Seguretat',
      memory: 'Memòria i context',
      voice: 'Veu',
      advanced: 'Avançat'
    },
    searchPlaceholder: {
      about: 'Sobre OpenAmer Desktop',
      config: 'Configuració de cerca...',
      gateway: 'Connexió de la passarel·la...',
      keys: "Busca claus d'API...",
      mcp: 'Busca servidors MCP...',
      sessions: 'Busca sessions arxivades...'
    },
    modeOptions: {
      light: {
        label: 'Clar',
        description: "Superfícies de l'escriptori clares"
      },
      dark: {
        label: 'Fosc',
        description: 'Espai de treball amb poc enlluerniment'
      },
      system: {
        label: 'Sistema',
        description: "Segueix l'apariència del sistema operatiu"
      }
    },
    appearance: {
      title: 'Aparença',
      intro:
        "Aquestes són preferències de visualització exclusives de l'escriptori. El mode controla la brillantor; el tema controla la paleta d'accent i l'estil del fons de la xerrada.",
      colorMode: 'Mode de color',
      colorModeDesc: 'Trieu un mode fix o deixeu que OpenAmer segueixi la configuració del sistema.',
      toolViewTitle: 'Visualització de crides a eines',
      toolViewDesc:
        "El mode Productiu oculta les càrregues útils en brut de les eines; el mode Tècnic mostra tota l'entrada i la sortida.",
      uiScaleTitle: 'Escala de la interfície',
      uiScaleDesc: (percent: number) =>
        `Escala el text i els controls de tota l'app. Cmd/Ctrl amb +, - i 0 també funciona. Actual: ${percent}%.`,
      translucencyTitle: 'Translucidesa de la finestra',
      translucencyDesc: "Mostra l'escriptori a través de tota la finestra. Només a macOS i Windows.",
      backdropTitle: 'Fons de la xerrada',
      backdropDesc: "La imatge tènue de l'estàtua darrere de la conversa.",
      embedsTitle: 'Incrustacions en línia',
      embedsDesc:
        'Les previsualitzacions rics es carreguen des de llocs de tercers (YouTube, X, …). Pregunta mostra un marcador fins que permetis cada un; Sempre els carrega automàticament; Off manté enllaços simples.',
      embedsAsk: 'Pregunta',
      embedsAlways: 'Sempre',
      embedsOff: 'Desactivat',
      embedsReset: (count: number) => `Restableix ${count} permesos ${count === 1 ? 'service' : 'services'}`,
      product: 'Producte',
      productDesc: "Activitat d'eina amigable amb resums concisos.",
      technical: 'Tècnic',
      technicalDesc: 'Inclou arguments/resultats bruts i detalls de baix nivell.',
      themeTitle: 'Tema',
      themeDesc: "Només paletes d'escriptori. El mode seleccionat s'aplica a sobre.",
      themeProfileNote: profile => `Desat per al perfil ${profile} — cada perfil manté el seu propi tema.`,
      installTitle: 'Instal·la des de VS Code',
      installDesc:
        "Enganxa un id d'extensió del Marketplace (p. ex. dracula-theme.theme-dracula) per convertir el seu tema de color en una paleta d'escriptori.",
      installPlaceholder: 'Extensió del publicador',
      installButton: 'Instal·la',
      installing: 'Instal·lant…',
      installError: "No s'ha pogut instal·lar aquest tema.",
      installed: name => `S'ha instal·lat “${name}”.`,
      removeTheme: 'Elimina el tema',
      importedBadge: 'Importat',
      pet: {
        title: 'Mascota',
        intro:
          "Adopta una mascota animada de petdex que flota sobre l'aplicació i reacciona al que fa OpenAmer: corre mentre s'executen eines, celebra els èxits i s'enfada amb els errors.",
        restartHint:
          "Les mascotes necessiten un reinici ràpid: l'aplicació en execució es va iniciar abans d'afegir aquesta funció. Tanca i torna a obrir OpenAmer i, després, torna aquí.",
        on: 'Activat',
        off: 'Desactivat',
        scaleTitle: 'Mida',
        scaleDesc: "Redimensiona la mascota flotant. S'aplica a tot arreu immediatament.",
        roamTitle: 'Vagarejar',
        roamDesc: 'Deixa que la mascota vaguï per la finestra pel seu compte quan estigui inactiva.',
        chooseTitle: 'Tria una mascota',
        chooseDesc: "En triar-ne una, s'instal·la si cal i es torna activa.",
        searchPlaceholder: 'Cerca mascotes…',
        unreachable:
          "No s'ha pogut connectar amb la galeria de petdex. Comprova la connexió i torna a obrir aquesta pàgina.",
        noMatch: query => `Cap mascota coincideix amb "${query}".`,
        installedTag: 'instal·lada',
        generatedTag: 'Generada',
        countCapped: (cap, total) => `Mostrant ${cap} de ${total} — escriu per filtrar.`,
        count: n => `${n} mascota${n === 1 ? '' : 's'}.`,
        uninstall: name => `Desinstal·la ${name}`,
        delete: name => `Elimina ${name}`,
        deleteTitle: name => `Elimina ${name}?`,
        deleteBody: 'Això suprimeix la mascota permanentment; no es podrà reinstal·lar.',
        deleteConfirm: 'Suprimeix',
        rename: name => `Canvia el nom de ${name}`,
        renameTitle: 'Renombra la mascota',
        renamePlaceholder: 'Posa-li un nom a la mascota',
        renameSave: 'Desa',
        exportPet: name => `Exporta ${name}`,
        adoptFailed: slug => `No s'ha pogut adoptar ${slug}`,
        uninstallFailed: slug => `No s'ha pogut desinstal·lar ${slug}`,
        renameFailed: slug => `No s'ha pogut canviar el nom de ${slug}`,
        exportFailed: slug => `No s'ha pogut exportar ${slug}`,
        noneAvailable: 'Ara mateix no hi ha mascotes disponibles per activar.',
        turnOnFailed: "No s'ha pogut activar el mascote.",
        turnOffFailed: "No s'ha pogut desactivar el mascote."
      },
      themeDescriptions: {
        cyberpunk: 'Verd neó sobre negre — terminal Matrix',
        ember: 'Carmí i bronze càlids — ambient de forja',
        midnight: 'Blau-violeta profund amb accents freds',
        mono: 'Grisos nets — minimalista i concentrat',
        openamer: "Neutrals de vidre amb accents blaus d'OpenAmer",
        'openamer-2026': "Grisos neutrals, accions gairebé negres, compositor en píndola — l'estàndard del 2026",
        slate: 'Blau ardesiac fred — tema de desenvolupador concentrat'
      },
      themeSearchPlaceholder: 'Cerca els teus temes o el VS Code Marketplace…',
      themeMarketplaceTag: 'Del VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: "OpenAmer d'escriptori",
      version: value => `Versió ${value}`,
      versionUnavailable: 'Versió no disponible',
      updates: 'Actualitzacions',
      checkNow: 'Comprova ara',
      checking: "S'està comprovant…",
      seeWhatsNew: 'Veieu què hi ha de nou',
      updateNow: 'Actualitza ara',
      releaseNotes: 'Notes de la versió',
      onLatest: 'Teniu la versió més recent.',
      installing: "S'està instal·lant una actualització.",
      cantUpdate: "Aquesta versió no es pot actualitzar des de l'aplicació.",
      cantReach: "No hem pogut connectar al servidor d'actualitzacions.",
      tapCheck: 'Toqueu «Comprova ara» per buscar actualitzacions.',
      updateReady: count => `Hi ha una nova actualització disponible (inclou ${count} canvi${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Última comprovació ${age}`,
      justNowSuffix: '· ara mateix',
      automaticUpdates: 'Actualitzacions automàtiques',
      automaticUpdatesDesc:
        "OpenAmer comprova automàticament si hi ha actualitzacions en segon pla i us avisa quan n'hi hagi una de preparada.",
      branchCommit: (branch, commit) => `Branca ${branch} · Commit ${commit}`,
      never: 'mai',
      justNow: 'ara mateix',
      minAgo: count => `Fa ${count} min`,
      hoursAgo: count => `Fa ${count} hores`,
      daysAgo: count => `Fa ${count} dies`
    },
    config: {
      none: 'Cap',
      noneParen: '(cap)',
      builtinOnly: 'Només integrat',
      notSet: 'No establert',
      commaSeparated: 'Valors separats per comes',
      loading: "S'està carregant la configuració d'OpenAmer...",
      emptyTitle: 'No hi ha res a configurar',
      emptyDesc: 'Aquesta secció no té opcions ajustables.',
      failedLoad: "No s'han pogut carregar la configuració",
      autosaveFailed: "No s'ha pogut desar el desat automàtic",
      imported: 'Configuració importada',
      invalidJson: 'JSON de configuració no vàlid',
      keepAwakeTitle: "Mantén l'ordinador despert",
      keepAwakeDesc:
        "Evita que aquesta màquina s'adormi perquè les execucions llargues o nocturnes continuïn. La pantalla encara es pot atenuar."
    },
    credentials: {
      pasteKey: 'Clau per enganxar',
      pasteLabelKey: label => `Enganxa la clau ${label}`,
      optional: 'Opcional',
      enterValueFirst: 'Primer, introduïu un valor.',
      couldNotSave: "No s'ha pogut desar la credencial.",
      remove: 'Elimina',
      getKey: 'Obtenir una clau',
      saving: 'Desa'
    },
    envActions: {
      actionsFor: label => `Accions per a ${label}`,
      credentialActions: 'Accions de credencials',
      manageInKeys: 'Gestiona a les claus API',
      docs: 'Documentació',
      hideValue: 'Amaga el valor',
      revealValue: 'Mostra el valor',
      replace: 'Substitueix',
      set: 'Defineix',
      clear: 'Neteja'
    },
    gateway: {
      loading: "S'estan carregant la configuració del gateway...",
      unavailableTitle: 'Configuració del gateway no disponible',
      unavailableDesc: "El pont IPC d'escriptori no exposa la configuració del gateway.",
      title: 'Connexió al gateway',
      envOverride: "Substitució de l'entorn",
      intro:
        "OpenAmer Desktop inicia el seu propi gateway local per defecte. Useu un gateway remot quan vulgueu que aquesta aplicació controli un backend OpenAmer que ja s'executa en una altra màquina o darrere d'un proxy de confiança. Seleccioneu un perfil a continuació per assignar-li el seu propi host remot.",
      appliesTo: "S'aplica a",
      allProfiles: 'Tots els perfils',
      defaultConnection: 'Connexió per defecte per a cada perfil que no tingui la seva pròpia substitució.',
      profileConnection: profile =>
        `Connexió utilitzada només quan “${profile}” és el perfil actiu. Tria 'Utilitza la passarel·la per defecte' per eliminar la substitució.`,
      envOverrideTitle: "Les variables d'entorn estan controlant aquesta sessió d'escriptori.",
      envOverrideDesc:
        'Anuleu OPENAMER_DESKTOP_REMOTE_URL i OPENAMER_DESKTOP_REMOTE_TOKEN per utilitzar la configuració desada a sota.',
      modeTitle: 'Mode de connexió',
      localTitle: 'Passarel·la local',
      localDesc: "Inicia un backend privat d'OpenAmer a localhost. És el predeterminat i funciona sense connexió.",
      inheritTitle: 'Utilitza la passarel·la predeterminada',
      inheritDesc: 'Elimina la sobreposició d’aquest perfil i utilitza la connexió predeterminada.',
      remoteTitle: 'Passarel·la remota',
      remoteDesc: "Connecta aquest shell d'escriptori a un backend remot d'OpenAmer.",
      remoteAuthHint:
        'Les passarel·les allotjades utilitzen OAuth o un nom d’usuari i contrasenya; les autohosted poden usar un token de sessió.',
      cloudTitle: 'OpenAmer Núvol',
      cloudDesc:
        'Inicia sessió una vegada a OpenAmer Cloud i tria entre els agents del teu compte — no cal enganxar URL.',
      cloudSignInTitle: 'OpenAmer Núvol',
      cloudSignIn: 'Inicia sessió a OpenAmer Cloud',
      cloudSignedIn: 'Sessió iniciada a OpenAmer Cloud',
      cloudNeedsSignIn: 'Inicia sessió a OpenAmer Cloud per descobrir els agents del teu compte.',
      cloudSignedInDesc: 'Has iniciat sessió. Tria un agent a sota; la sessió es refresca automàticament.',
      cloudAgentsTitle: 'Els teus agents',
      cloudOrgPickerTitle: 'Tria una organització',
      cloudOrgSelect: 'Selecciona',
      cloudOrgChange: "Canvia d'organització",
      cloudOrgRole: role => `Rol: ${role}`,
      cloudLoadingAgents: 'Carregant els teus agents…',
      cloudNoAgents: {
        before: "No s'han trobat agents en aquest compte. Crea'n un al",
        linkText: "portal d'OpenAmer",
        after: ', i actualitza la pàgina.'
      },
      cloudRefresh: 'Actualitza',
      cloudConnect: 'Connecta',
      cloudConnecting: "S'està connectant…",
      cloudDiscoverFailed: "No s'han pogut carregar els agents d'OpenAmer Cloud",
      cloudConnectFailed: "No s'ha pogut connectar amb aquest agent",
      cloudSignInFailed: "Ha fallat l'inici de sessió d'OpenAmer Cloud",
      cloudSignedOutTitle: "Sessió d'OpenAmer Cloud tancada",
      cloudSignedOutMessage: "S'ha esborrat la sessió d'OpenAmer Cloud.",
      cloudConnectedTitle: 'Connectat',
      cloudConnectedPill: 'Connectat',
      cloudConnectedTo: name => `Connectat a ${name}.`,
      cloudAgentProvisioning: "S'està aprovisionant…",
      cloudStatusLabel: status => `Estat: ${status}`,
      remoteUrlTitle: 'URL remota',
      remoteUrlDesc:
        'URL base del backend del tauler de control remot. Admeten-se prefixos de camí, per exemple /openamer.',
      probing: "S'està comprovant com s'autentica aquesta passarel·la…",
      probeError:
        "Encara no s'ha pogut accedir a aquesta passarel·la. Comproveu l'URL — el mètode d'autenticació apareixerà quan hi respongui.",
      signedIn: 'Sessió iniciada',
      signIn: 'Inicia la sessió',
      signOut: 'Tanca la sessió',
      signInWith: provider => `Inicia sessió amb ${provider}`,
      authTitle: 'Autenticació',
      authSignedInPassword:
        "Aquesta passarel·la utilitza un nom d'usuari i una contrasenya. Has iniciat la sessió; es refresca automàticament.",
      authSignedInOauth: 'Aquesta passarel·la utilitza OAuth. Has iniciat la sessió; es refresca automàticament.',
      authNeedsPassword:
        "Aquesta passarel·la utilitza un nom d'usuari i una contrasenya. Inicia la sessió per autoritzar aquesta aplicació d'escriptori.",
      authNeedsOauth: provider =>
        `Aquesta passarel·la utilitza OAuth. Inicia sessió amb ${provider} per autoritzar aquesta app d'escriptori.`,
      tokenTitle: 'Testimoni de sessió',
      tokenDesc:
        "Testimoni de sessió del tauler utilitzat per accedir a REST i WebSocket. Deixa'l en blanc per conservar el testimoni desat.",
      existingToken: value => `Token existent ${value}`,
      savedToken: 'desat',
      pasteSessionToken: 'Copia el testimoni de sessió',
      testRemote: 'Prova el remot',
      saveForRestart: 'Desa per al proper reinici',
      saveAndReconnect: 'Desa i reconnecta',
      diagnostics: 'Diagnòstic',
      diagnosticsDesc: "Mostra desktop.log al gestor de fitxers; és útil quan la passarel·la no s'inicia.",
      openLogs: 'Obre els registres',
      incompleteTitle: 'Passarel·la remota incompleta',
      incompleteSignIn: 'Introdueix una URL remota i inicia la sessió abans de canviar al mode remot.',
      incompleteToken: 'Introdueix una URL remota i un testimoni de sessió abans de canviar al mode remot.',
      incompleteSignInTest: 'Introdueix una URL remota i inicia la sessió abans de provar.',
      incompleteTokenTest: 'Introdueix una URL remota i un testimoni de sessió abans de provar.',
      enterUrlFirst: 'Introduïu primer una URL remota.',
      restartingTitle: "S'està reiniciant la connexió a la passarel·la",
      savedTitle: "S'han desat els paràmetres de la passarel·la",
      restartingMessage:
        "OpenAmer Desktop es reconnectarà amb els paràmetres desats: l'entorn de shell continuarà obert.",
      savedMessage: 'Desat per al proper reinici.',
      connectedTo: (baseUrl, version) => `Connectat a ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'La passarel·la remota és accessible',
      signedOutTitle: 'Sessió tancada',
      signedOutMessage: "S'ha esborrat la sessió de la passarel·la remota.",
      failedLoad: "No s'han pogut carregar els paràmetres de la passarel·la",
      signInFailed: "Ha fallat l'inici de sessió",
      signOutFailed: 'Ha fallat el tancament de sessió',
      testFailed: 'Ha fallat la prova de la passarel·la remota',
      applyFailed: "No s'han pogut aplicar els paràmetres de la passarel·la",
      saveFailed: "No s'han pogut desar els paràmetres de la passarel·la",
      sshTitle: 'Connexió via SSH',
      sshDesc:
        "OpenAmer s'executa al sistema remot via SSH i s'en tunel·la fins a aquesta aplicació: no hareu d'iniciar res ni d'exposar-vos. Requereix accés SSH funcional basat en claus a l'amfitrió.",
      sshTrustHint:
        "La primera clau d'amfitrió presentada és de confiança i queda fixada; els canvis posteriors es rebuten.",
      sshHostTitle: 'Amfitrió',
      sshHostDesc: 'user@host, o un àlies Host de ~/.ssh/config.',
      sshHostPick: 'Seleccioneu un amfitrió…',
      sshHostPickTitle: 'Amfitrió',
      sshHostPickDesc: "Un àlies d'amfitrió de ~/.ssh/config, o Personalitzat per escriure un.",
      sshHostCustom: 'Personalitzat (introduir manualment)…',
      sshUserTitle: 'Usuari',
      sshUserDesc: 'En blanc = ~/.ssh/config o el teu usuari actual.',
      sshUserPlaceholder: 'de ~/.ssh/config',
      sshPortTitle: 'Port',
      sshPortDesc: 'En blanc = 22 o el port de ~/.ssh/config.',
      sshKeyTitle: "Fitxer d'identitat",
      sshKeyDesc: 'Camí de la clau privada. En blanc = ssh-agent o ~/.ssh/config.',
      sshOpenAmerPathTitle: "Camí d'OpenAmer (opcional)",
      sshOpenAmerPathDesc: "Camí complet a la binària remota d'openamer. En blanc = detecció automàtica.",
      sshOpenAmerPathPlaceholder: 'detecció automàtica',
      sshTestConnection: 'Prova SSH',
      sshConnect: 'Connecta',
      sshButtonsHint: "Desa s'aplica en el proper inici. Connecta es reconnecta ara.",
      sshReachable: (host, platform) => `Accessible: ${host} (${platform}) — OpenAmer trobat`,
      sshIncompleteHost: 'Introdueix un amfitrió SSH abans de connectar.',
      sshErrUnreachable: "No s'ha pogut accedir a l'amfitrió per SSH. Comprova l'amfitrió, el port i la teva xarxa.",
      sshErrAuth:
        "L'autenticació SSH ha fallat. Carrega la teva clau a l'agent ssh (ssh-add) o estableix un IdentityFile a ~/.ssh/config — OpenAmer executa ssh de forma no interactiva.",
      sshErrHostKey:
        "La clau de l'amfitrió ha canviat des de la darrera connexió. Verifica que això és esperat, després executa ssh-keygen -R <host> i reconnecta.",
      sshErrNotInstalled:
        "OpenAmer no està instal·lat a l'amfitrió remot. Instal·leu-lo-hi (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) o definiu el camí d'OpenAmer.",
      sshErrPlatform:
        "Plataforma remota no compatible. El mode SSH d'OpenAmer Desktop admet hosts remots amb Linux, macOS i Windows.",
      sshErrTimeout: "La connexió SSH ha esgotat el temps d'espera. L'amfitrió pot ser inabastable o estar en repòs.",
      sshErrUpdateRequired: "Actualitzeu OpenAmer a l'amfitrió remot abans de connectar-vos amb Desktop SSH.",
      sshErrUnknown: "No s'ha pogut establir la connexió SSH."
    },
    keys: {
      loading: "S'estan carregant les claus API i les credencials...",
      failedLoad: "No s'han pogut carregar les claus API",
      empty: "Encara no s'ha configurat res en aquesta categoria."
    },
    mcp: {
      loading: "S'estan carregant els servidors MCP...",
      failedLoad: "No s'ha pogut carregar la configuració MCP",
      nameRequiredTitle: 'Cal indicar un nom',
      nameRequiredMessage: 'Doneu una clau de configuració a aquest servidor MCP.',
      objectRequired: 'La configuració del servidor ha de ser un objecte JSON',
      invalidJson: 'JSON MCP no vàlid',
      saveFailed: "No s'ha pogut desar",
      removeFailed: "No s'ha pogut eliminar",
      gatewayUnavailableTitle: 'Passarel·la no disponible',
      gatewayUnavailableMessage: 'Reconnecteu la passarel·la abans de tornar a carregar MCP.',
      reloadedTitle: 'Eines MCP recarregades',
      reloadedMessage: "Els nous esquemes d'eines s'apliquen als torns nous.",
      reloadFailed: 'Ha fallat la recàrrega de MCP',
      savedTitle: 'Servidor MCP desat',
      savedMessage: name => `${name} s'aplica després de recarregar MCP.`,
      newServer: 'Servidor nou',
      reload: 'Recarrega MCP',
      reloading: "S'està recarregant...",
      emptyTitle: 'No hi ha servidors MCP',
      emptyDesc: 'Afegiu un servidor stdio o HTTP per exposar eines MCP.',
      disabled: 'desactivat',
      editServer: 'Edita el servidor',
      name: 'Nom',
      serverJson: 'JSON del servidor',
      remove: 'Elimina',
      saveServer: 'Desa el servidor',
      test: 'Prova la connexió',
      testing: "S'està provant...",
      testOk: count => `Connectat — ${count} eina${count === 1 ? '' : 's'} disponible`,
      testFailed: 'La connexió ha fallat',
      enableServer: name => `Habilita ${name}`,
      disableServer: name => `Desactiva ${name}`,
      serverEnabled: name => `${name} activat — s'aplica a les sessions noves.`,
      serverDisabled: name => `${name} desactivat — s'aplica a les sessions noves.`,
      toggleFailed: name => `Error en alternar ${name}`,
      tabServers: 'Servidors',
      tabCatalog: 'Catàleg',
      catalogLoading: "S'està carregant el catàleg MCP...",
      catalogLoadFailed: "No s'ha pogut carregar el catàleg MCP",
      catalogEmpty: 'No hi ha entrades de catàleg disponibles.',
      catalogInstalled: 'Instal·lat',
      catalogEnabled: 'Habilitat',
      catalogNeedsInstall: 'Cal construir',
      catalogInstall: 'Instal·la',
      catalogInstalling: 'Instal·lant...',
      catalogInstallStarted: name => `Instal·lant ${name}... s'aplicarà a les noves sessions quan hagi acabat.`,
      catalogInstallFailed: name => `Error en instal·lar ${name}`,
      catalogEnvPrompt: name => `${name} requereix credencials`,
      catalogEnvRequired: "Ompliu els valors requerits abans d'instal·lar.",
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} activat`,
      statusConnecting: 'Connectant…',
      statusNeedsAuth: 'Cal autenticació',
      statusError: 'Error',
      statusOff: 'Desactivat',
      allServers: 'Tots els servidors',
      authenticatedTitle: 'Autenticat',
      authenticatedMessage: (server, count) => `${server}: ${count} eines`,
      waitingForBrowser: 'Esperant el navegador…',
      authenticate: 'Autentica',
      unsavedConnect: 'No desat — desa mcp.json per connectar.',
      enableTool: tool => `Habilita ${tool}`,
      disableTool: tool => `Desactiva ${tool}`,
      noOutput: 'Encara no hi ha sortida.'
    },
    model: {
      loading: 'Carregant la configuració del model...',
      appliesDesc:
        "S'aplica a noves sessions. Utilitzeu el selector de models al compositor per canviar ràpidament el xat actiu.",
      provider: 'Proveïdor',
      model: 'Model',
      applying: 'Aplicant...',
      defaultsLabel: 'Predeterminats',
      reasoning: 'Razonament',
      reasoningOff: 'Desactivat',
      defaultsFailed: "No s'ha pogut desar els valors predeterminats del model",
      auxiliaryTitle: 'Models auxiliars',
      resetAllToMain: 'Reinicialitza tot a principal',
      auxiliaryDesc:
        "Les tasques d'ajuda s'executen en el model principal per defecte. Assigna un model dedicat a qualsevol tasca per sobreescriure.",
      setToMain: 'Estableix a principal',
      change: 'Canvia',
      autoUseMain: 'auto · utilitza el model principal',
      providerDefault: '(valor per defecte del proveïdor)',
      fallbackAdd: 'Afegir reserva',
      fallbackEmpty: "No hi ha models de reserva — s'utilitza el model per defecte a menys que falli.",
      notInCatalog: "no està a la llista de models d'aquest proveïdor — les trucades poden recórrer a una reserva.",
      tasks: {
        vision: {
          label: 'Visió',
          hint: "Anàlisi d'imatge"
        },
        web_extract: {
          label: 'Extracció web',
          hint: 'Resum de pàgina'
        },
        compression: {
          label: 'Compressió',
          hint: 'Compactació de context'
        },
        skills_hub: {
          label: 'Centre de competències',
          hint: 'Cerca de competències'
        },
        approval: {
          label: 'Aprovació',
          hint: 'Aprovació automàtica intel·ligent'
        },
        mcp: {
          label: 'MCP',
          hint: "Ruteig d'eines MCP"
        },
        title_generation: {
          label: 'Generació de títols',
          hint: 'Títols de sessió'
        },
        curator: {
          label: 'Curador',
          hint: "Revisió d'ús de competències"
        }
      },
      moaDesc:
        "Configura predefinits amb nom que apareixen com a models al proveïdor Mixture of Agents. L'agregador és el model en actiu - executa cada pas del bucle d'eines i la major part del cost de l'execució es factura al seu proveïdor.",
      staleAux: (count, names, provider) =>
        `${count} tasca auxiliar${count === 1 ? '' : 's'} (${names}) encara s'executa a ${provider}, no al teu model principal.`,
      otherProviders: 'altres proveïdors',
      setDefault: 'Establir per defecte',
      addPreset: 'Afegir predefinit',
      addReference: 'Afegir model de referència',
      aggregator: 'Agregador'
    },
    providers: {
      connectAccount: 'Connecta un compte',
      haveApiKey: 'Tens una clau API en lloc?',
      intro:
        "Inicia sessió amb una subscripció — cap clau API per copiar. OpenAmer executa l'inici de sessió al navegador per a tu, aquí mateix a l'aplicació.",
      connected: 'Connectat',
      collapse: 'Reduir',
      connectAnother: 'Connecta un altre proveïdor',
      otherProviders: 'Altres proveïdors',
      disconnect: 'Desconnecta',
      disconnectInTerminal: 'Desconnecta',
      removeConfirm: provider => `Elimina ${provider}?`,
      removeExternalGeneric: provider => `${provider} es gestiona amb la seva pròpia CLI; elimineu-lo des d'allà.`,
      removeKeyManaged: provider => `${provider} es configura amb una clau d'API. Elimineu-lo de Claus d'API.`,
      removeTerminalConfirm: (provider, command) =>
        `Desconnecta ${provider}? Això executa "${command}" al terminal per esborrar la credencial.`,
      removeTerminalRunning: provider => `Executant la desconnexió de ${provider} al terminal…`,
      removedTitle: 'Compte eliminat',
      removedMessage: provider => `S'ha eliminat ${provider}.`,
      failedRemove: provider => `No s'ha pogut eliminar ${provider}`,
      noProviderKeys: 'No hi ha claus API de proveïdors disponibles.',
      searchKeys: 'Cerca proveïdors…',
      noKeysMatch: 'Cap proveïdor coincideix amb la cerca.',
      localEndpoint: {
        title: 'Punt final local / personalitzat',
        description:
          'Apunta OpenAmer a qualsevol punt final compatible amb OpenAI (Zyphra, vLLM, llama.cpp, Ollama, etc.).'
      },
      loading: "S'estan carregant els proveïdors..."
    },
    sessions: {
      loading: "S'estan carregant les sessions arxivades…",
      archivedTitle: 'Sessions arxivades',
      archivedIntro:
        'Els xats arxivats estan ocults de la barra lateral però conserven tots els seus missatges. Fes Ctrl/⌘-clic en un xat de la barra lateral per arxivar-lo.',
      emptyArchivedTitle: 'No hi ha res arxivat',
      emptyArchivedDesc: 'Arxiva un xat per amagar-lo aquí.',
      unarchive: 'Desarxiva',
      deletePermanently: 'Elimina permanentment',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Restaurat',
      deleteConfirm: title => `Elimina permanentment "${title}"? Això no es pot desfer.`,
      autoArchiveTitle: 'Arxiva automàticament els xats inactius',
      autoArchiveDesc:
        "Arxiva automàticament els xats que no has tocat durant un temps. Els xats fixats mai no s'arxiven i no se suprimeix res: els xats arxivats només es mouen aquí.",
      autoArchiveDaysLabel: 'Arxiva després de',
      autoArchiveDaysUnit: "dies d'inactivitat",
      autoArchiveFailed: "No s'ha pogut actualitzar l'arxiu automàtic",
      defaultDirTitle: 'Directori predeterminat del projecte',
      defaultDirDesc:
        'Les sessions noves comencen en aquesta carpeta si no en trieu un altre. Deixeu-lo sense definir per utilitzar el directori inicial.',
      defaultDirUpdated:
        "Directori de projecte per defecte actualitzat — inicia un nou xat (Ctrl/⌘+N) perquè s'apliqui",
      defaultsTo: label => `Per defecte ${label}.`,
      change: 'Canvia',
      choose: 'Tria',
      clear: 'Neteja',
      notSet: 'No definit',
      failedLoad: "No s'han pogut carregar les sessions arxivades",
      unarchiveFailed: "No s'ha pogut desarxivar",
      deleteFailed: "No s'ha pogut suprimir",
      updateDirFailed: "No s'ha pogut actualitzar el directori predeterminat",
      clearDirFailed: "No s'ha pogut esborrar el directori predeterminat"
    },
    toolsets: {
      loadingConfig: "S'està carregant la configuració",
      savedTitle: 'Credencial desada',
      savedMessage: key => `S'ha actualitzat ${key}.`,
      removedTitle: 'Credencial eliminada',
      removedMessage: key => `S'ha eliminat ${key}.`,
      failedSave: key => `Error en desar ${key}`,
      failedRemove: key => `Error en eliminar ${key}`,
      failedReveal: key => `Error en mostrar ${key}`,
      removeConfirm: key => `Elimina ${key} de .env?`,
      set: 'Defineix',
      notSet: 'No definit',
      selectedTitle: 'Proveïdor seleccionat',
      selectedMessage: provider => `${provider} ja està actiu.`,
      failedSelect: provider => `Error en seleccionar ${provider}`,
      failedLoad: "No s'ha pogut carregar la configuració de les eines",
      noProviderOptions:
        'Aquesta eina no té opcions de proveïdor: activeu-la i funcionarà amb la vostra configuració actual.',
      noProviders: 'Actualment, no hi ha cap proveïdor disponible per a aquesta eina.',
      ready: 'A punt',
      needsSignIn: 'Cal iniciar la sessió',
      needsSetup: 'Cal configurar',
      openamerIncluded:
        "Inclòs amb una subscripció d'OpenAmer — inicieu la sessió al portal d'OpenAmer per activar-lo.",
      openamerAuthNeededTitle: "Inicieu la sessió al portal d'OpenAmer",
      openamerAuthNeededMessage: provider =>
        `${provider} s'ha desat, però no s'activarà fins que inicieu la sessió al portal d'OpenAmer.`,
      openamerAuthSignIn: 'Inicia la sessió',
      openamerAuthDoneTitle: "Portal d'OpenAmer connectat",
      openamerAuthDoneMessage: 'Els backends de la vostra subscripció ja estan actius.',
      openamerAuthFailed: "L'inici de sessió al portal d'OpenAmer no s'ha completat",
      noApiKeyRequired: 'No cal cap clau API.',
      postSetupHint: step =>
        `Aquest backend necessita una instal·lació única (${step}). S'executa en aquesta màquina — pot trigar uns minuts.`,
      postSetupInstalledHint: 'Instal·lada. Torneu a executar la configuració només si hi ha algun problema.',
      postSetupRun: 'Executa la configuració',
      postSetupRerun: 'Torna a executar la configuració',
      postSetupInstalled: 'Instal·lada',
      postSetupRunning: "S'està instal·lant…",
      postSetupStarting: "S'està iniciant…",
      postSetupCompleteTitle: 'Configuració completada',
      postSetupCompleteMessage: step => `${step} instal·lat.`,
      postSetupErrorTitle: "La configuració s'ha finalitzat amb errors",
      postSetupErrorMessage: step => `Consulteu el registre de ${step}.`,
      postSetupFailed: step => `No s'ha pogut executar la configuració de ${step}`,
      webSearchActive: backend => `Cerca: ${backend}`,
      webExtractActive: backend => `Extreu: ${backend}`,
      webCapabilityUnset: 'no establert',
      webUseForSearch: 'Utilitza per a la cerca',
      webUseForExtract: "Utilitza per a l'extracció",
      webUsedForSearch: 'Motor de cerca',
      webUsedForExtract: "Motor d'extracció",
      webCapabilitySelectedMessage: (provider, capability) => `${provider} ara gestiona ${capability} web.`,
      failedSelectCapability: provider => `No s'ha pogut establir ${provider}`,
      loadingModels: 'Carregant el catàleg de models...',
      modelSectionTitle: 'Model',
      modelCount: count => `${count} model${count === 1 ? '' : 's'}`,
      modelInUse: 'En ús',
      modelDefault: 'per defecte',
      modelInactiveHint: 'Selecciona aquest backend primer per canviar el seu model.',
      modelSelectedTitle: 'Model seleccionat',
      modelSelectedMessage: model => `${model} s'aplica a les sessions noves.`,
      failedSelectModel: model => `No s'ha pogut seleccionar ${model}`,
      terminalBackend: {
        sectionTitle: "Backend d'execució",
        loading: "Comprovant backends d'execució…",
        failedLoad: "No s'han pogut carregar els backends de terminal",
        ready: 'Prèst',
        needsSetup: 'Cal configurar',
        unavailable: 'No disponible',
        inUse: 'En ús',
        selectedTitle: 'Backend seleccionat',
        selectedMessage: backend =>
          `Les ordres del terminal ara s'executen mitjançant ${backend}. S'aplica a les sessions noves.`,
        failedSelect: backend => `No s'ha pogut seleccionar ${backend}`,
        needsSetupHint:
          'Ara pots seleccionar aquest backend — les comandes fallaran fins que la configuració estigui completa.'
      }
    },
    customEndpoints: {
      title: "Punts d'accés personalitzats",
      delete: "Elimina el punt d'accés",
      emptyTitle: "No hi ha punts d'accés personalitzats",
      emptyDesc: "Afegeix a continuació un punt d'accés compatible amb OpenAI.",
      providerId: 'ID del proveïdor',
      endpointUrl: 'URL del punt de connexió',
      defaultModel: 'Model per defecte',
      apiKey: 'Clau API',
      useForNewChats: 'Utilitza per als xats nous',
      discover: 'Descobreix models',
      newEndpoint: 'Nou punt de connexió'
    },
    computerUse: {
      checking: "S'està comprovant l'estat d'Ús de l'ordinador…",
      installHint: 'Instal·la a continuació el backend cua-driver per controlar aquesta màquina.',
      screenRecording: 'Gravació de pantalla',
      driverHealth: 'Estat del controlador',
      ready: "L'Ús de l'ordinador està a punt. Demana a l'agent que capturi una aplicació i hi faci clics."
    },
    uninstall: {
      dangerZone: 'Zona de perill',
      confirm: 'Confirma la desinstal·lació',
      action: 'Desinstal·la OpenAmer',
      guiTitle: 'Desinstal·la només la GUI del xat',
      guiDesc:
        "Elimina aquesta aplicació d'escriptori. L'agent OpenAmer, la teva configuració i els xats es conserven.",
      guiConsequence: "la GUI de xat d'escriptori (aquesta aplicació i les seves dades)",
      liteTitle: "Desinstal·la la GUI + l'agent, conserva les meves dades",
      liteDesc:
        "Elimina l'aplicació i l'agent OpenAmer, però conserva la configuració, els xats i els secrets per a una futura reinstal·lació.",
      liteConsequence: "la GUI de xat i l'agent OpenAmer (es conserven la configuració, els xats i els secrets)",
      fullTitle: 'Desinstal·la-ho tot',
      fullDesc:
        "Elimina l'aplicació, l'agent i totes les dades d'usuari: configuració, xats, tasques programades, secrets i registres.",
      fullConsequence:
        "TOT: la GUI de xat, l'agent OpenAmer i tota la teva configuració, els xats, els secrets i els registres"
    },
    billingUi: {
      threshold: 'Llindar',
      thresholdAria: 'Llindar de recàrrega automàtica',
      reloadTo: 'Recarrega fins a',
      reloadToAria: 'Import objectiu de recàrrega automàtica',
      turnOffQuestion: 'Desactivar la recàrrega automàtica?',
      turnOff: 'Desactiva',
      disable: 'Inhabilita',
      openVerification: 'Obre la pàgina de verificació',
      dismiss: 'Descarta',
      waiting: "S'està esperant l'enllaç de verificació…",
      verifyToContinue: 'Verifica per continuar',
      openPortal: 'Obre el portal',
      currentPlan: 'Pla actual',
      scheduled: 'Programat',
      downgrade: 'Baixa de pla',
      backToBilling: 'Torna a la facturació',
      plans: 'Plans',
      noPlans: 'Ara mateix no hi ha cap pla disponible per canviar-hi.',
      tryAgain: 'Torna-ho a provar'
    },
    memoryProvider: {
      loadFailed: error => `No s'han pogut carregar els paràmetres del proveïdor de memòria: ${error}`,
      retry: 'Torna-ho a provar',
      loading: "S'estan carregant els paràmetres del proveïdor de memòria...",
      settingsTitle: label => `Paràmetres de ${label}`,
      pillSet: label => `${label} establert`,
      pillUnset: label => `${label} no establert`,
      fullConfig: 'Configuració completa…'
    }
  },
  skills: {
    tabSkills: 'Habilitats',
    tabToolsets: 'Eines',
    tabMcp: 'MCP',
    tabHub: 'Navega Hub',
    all: 'Tot',
    searchSkills: 'Cerca habilitats...',
    searchToolsets: 'Cerca eines...',
    refresh: 'Actualitza habilitats',
    refreshing: 'Actualitzant habilitats',
    loading: 'Carregant capacitats...',
    noSkillsTitle: "No s'han trobat habilitats",
    noSkillsDesc: 'Prova una cerca més àmplia o una categoria diferent.',
    noToolsetsTitle: "No s'han trobat conjunts d'eines",
    noToolsetsDesc: 'Prova una consulta de cerca més àmplia.',
    noDescription: 'Sense descripció.',
    configured: 'Configurat',
    needsKeys: 'Necessita claus',
    visionModelHint:
      "Vision utilitza la teva configuració de model auxiliar — el model capaç d'imatges es selecciona allà, no per proveïdor aquí.",
    visionModelLink: 'Selecciona el model de vision a Configuració → Models',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} conjunts d'eines activats`,
    configureToolset: label => `Configura ${label}`,
    toggleToolset: label => `Activa o desactiva el conjunt d'eines ${label}`,
    skillsLoadFailed: 'Les habilitats han fallat en carregar',
    toolsetsRefreshFailed: "No s'han pogut actualitzar els conjunts d'eines",
    skillEnabled: 'Habilitat',
    skillDisabled: 'Deshabilitat',
    toolsetEnabled: "Conjunt d'eines habilitat",
    toolsetDisabled: "Conjunt d'eines deshabilitat",
    appliesToNewSessions: name => `${name} s'aplica a les sessions noves.`,
    failedToUpdate: name => `No s'ha pogut actualitzar ${name}`,
    sortMostUsed: 'Més utilitzats',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Més utilitzats',
    sortLeastUsedAsc: '↑ Més poc utilitzats',
    enableAll: 'Habilita-ho tot',
    disableAll: 'Deshabilita-ho tot',
    disableUnused: 'Deshabilita els no utilitzats',
    bulkUpdated: count => `S'ha actualitzat ${count} ${count === 1 ? 'item' : 'items'} per a les sessions noves.`,
    bulkNoChange: 'Res a canviar.',
    usageCount: count => `utilitzat ${count}×`,
    provenance: {
      agent: 'Aprés',
      bundled: 'Integrat',
      hub: 'Centre'
    },
    emptyNoneFound: noun => `No s'ha trobat cap ${noun}`,
    emptyNothingMatches: query => `No hi ha cap coincidència amb «${query}».`,
    emptyNoneAvailable: noun => `Encara no hi ha cap ${noun} disponible.`,
    changesApplyNewSessions: "Els canvis s'apliquen a les noves sessions.",
    skillUpdated: 'Habilitat actualitzat',
    edit: 'Edita',
    archive: 'Arxiva',
    skillArchivedTitle: 'Habilitat arxivada',
    skillArchivedMessage: 'Restaurable mitjançant openamer curator restore.',
    hub: {
      searchPlaceholder: "Cerca al centre d'habilitats",
      search: 'Cerca',
      searching: 'Cercant...',
      connectingHubs: "S'està connectant als centres d'habilitats...",
      connectedHubs: 'Centres connectats:',
      featured: 'Habilitats destacades',
      landingHint:
        "Cerca al centre per navegador per les habilitats instal·lables de l'índex oficial, GitHub i fonts de la comunitat.",
      noResults: "No s'han trobat habilitats coincidents al centre.",
      resultCount: (count, ms) => `${count} resultat${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `S'ha esgotat el temps d'espera: ${sources}`,
      installed: 'Instal·lada',
      install: 'Instal·la',
      installing: 'Instal·lant...',
      uninstall: 'Desinstal·la',
      uninstalling: 'Desinstal·lant...',
      updateAll: 'Actualitza les instal·lades',
      updating: 'Actualitzant...',
      preview: 'Previsualitza',
      scan: 'Escaneja',
      scanning: 'Escanejant...',
      close: 'Tanca',
      files: 'Fitxers',
      noReadme: 'Aquesta habilitat no té cap previsualització de SKILL.md.',
      trust: {
        builtin: 'integrada',
        trusted: 'de confiança',
        community: 'comunitària'
      },
      verdictSafe: 'Segur',
      verdictCaution: 'Precaució',
      verdictDangerous: 'Perillós',
      policyAllow: 'Instal·lació permesa',
      policyAsk: "Reviseu abans d'instal·lar",
      policyBlock: 'Instal·lació bloquejada per la política',
      findings: count => `${count} troballa${count === 1 ? '' : 's'}`,
      noFindings: 'Cap resultat de seguretat.',
      installStarted: name => `S'està instal·lant ${name}...`,
      uninstallStarted: name => `S'està desinstal·lant ${name}...`,
      updateStarted: 'Actualitzant les habilitats instal·lades...',
      actionFailed: "L'acció de l'habilitat ha fallat",
      actionLog: "Registre d'accions",
      loadFailed: "No s'ha pogut carregar el hub d'habilitats",
      previewFailed: "No s'ha pogut previsualitzar l'habilitat",
      scanFailed: "L'escaneig de seguretat ha fallat",
      searchFailed: "No s'ha pogut fer la cerca al hub d'habilitats"
    },
    tabPlugins: 'Connectors',
    searchPlugins: 'Cercar plugins...',
    pluginsCount: n => `${n} connectors`,
    pluginsEmptyTitle: "No s'han trobat plugins",
    pluginsEmptyDesc:
      "Instal·la'n-ne un des d'un repositori Git a dalt — els plugins de l'agent romanen inerts fins que s'activen.",
    pluginsNoMatch: 'Cap plugin coincideix amb aquesta cerca',
    pluginsLoadFailed: "No s'han pogut carregar els plugins",
    pluginsInstall: 'Instal·la',
    pluginsInstallOk: name => `Plugin "${name}" instal·lat`,
    pluginsInstallFailed: 'Error en la instal·lació',
    pluginsInstallPlaceholder: 'propietari/repo o https://github.com/propietari/repo',
    pluginsRescan: 'Torna a escanejar',
    pluginsRescanFailed: 'Error en el nou escaneig',
    pluginsStatusDisabled: 'desactivat',
    pluginsStatusEnabled: 'activat',
    pluginsSearchFailed: 'Error en la cerca de GitHub',
    pluginsDiscoverAction: query => `Cercar "${query}" a GitHub`,
    pluginsDiscoverResults: (n, query) => `${n} repositoris etiquetats amb openamer-plugin per a "${query}"`,
    pluginsDiscoverEmpty: query =>
      `No hi ha res a GitHub per a "${query}" — la cerca només troba repositoris amb el tòpic openamer-plugin, i la cerca de GitHub sense autenticació té un límit de freqüència. Instal·la un propietari/repo exacte a dalt.`,
    pluginsStatusInactive: 'inactiu',
    pluginsToggleFailed: "No s'ha pogut canviar l'estat del plugin"
  },
  starmap: {
    title: 'Gràfic de memòria',
    subtitle: (nodes, clusters) => `${nodes} habilitats en ${clusters} categories`,
    close: 'Tanca el gràfic de memòria',
    refresh: 'Actualitza',
    memory: 'Memòria',
    filterAll: 'Tot',
    filterUsed: 'Usat',
    filterLearned: 'Aprés',
    viewGraph: 'Gràfic',
    loadFailed: "No s'ha pogut carregar el gràfic de memòria",
    loading: 'Carregant…',
    emptyTitle: "Encara no s'ha aprés",
    emptyDesc: 'A mesura que OpenAmer crea habilitats i records per al teu treball, apareixen aquí.',
    share: 'Comparteix mapa',
    shareHint:
      "Copia el codi per compartir aquest mapa, o enganxa'n un per carregar. Només inclou la disposició, no el teu record ni el text de les habilitats.",
    shareTitle: 'Importa / exporta mapa',
    sharePlaceholder: 'Enganxa un codi de mapa…',
    copy: 'Copia codi de mapa',
    copied: 'Copiat!',
    importMap: 'Importa un mapa',
    importBtn: 'Carrega',
    importEmpty: 'Enganxeu un codi de mapa per carregar-lo.',
    importSuccess: nodes => `S'ha carregat un mapa amb ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'Mapa importat',
    resetToMine: 'Torna al meu mapa'
  },
  agents: {
    close: 'Tanca els agents',
    title: 'Crea un arbre',
    subtitle: 'Activitat en directe dels subagents del torn actual.',
    emptyTitle: 'No hi ha subagents en directe',
    emptyDesc: 'Quan un torn delega feina, els agents fills mostren el seu progrés aquí.',
    running: 'En execució',
    failed: 'Ha fallat',
    done: 'Fet',
    streaming: 'Transmetent',
    files: 'Fitxers',
    moreFiles: count => `+${count} fitxers més`,
    delegation: index => `Delegació ${index}`,
    workers: count => `${count} treballadors`,
    workersActive: count => `${count} actius`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} actius`,
    failedCount: count => `${count} fallits`,
    toolsCount: count => `${count} eines`,
    filesCount: count => `${count} fitxers`,
    updatedAgo: age => `actualitzat ${age}`,
    ageNow: 'ara',
    ageSeconds: seconds => `fa ${seconds} s`,
    ageMinutes: minutes => `fa ${minutes} min`,
    ageHours: hours => `fa ${hours} h`,
    ageDays: days => `fa ${days} d`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} s`,
    tokens: value => `${value} fitxes`
  },
  commandCenter: {
    close: 'Tanca el centre de comandes',
    paletteTitle: 'Paleta de comandes',
    back: 'Enrere',
    searchPlaceholder: 'Cerca sessions, vistes i accions',
    goTo: 'Vés a',
    goToSession: 'Vés a la sessió',
    branches: 'Branques',
    commands: 'Comandes',
    startInBranch: branch => `Conversa nova a ${branch}`,
    commandCenter: 'Centre de comandes',
    appearance: 'Aparença',
    settings: 'Configuració',
    changeTheme: 'Canvia el tema',
    changeColorMode: 'Canvia el mode de color…',
    pets: {
      title: 'Mascotes',
      placeholder: 'Busca mascotes…',
      loading: 'Carregant la galeria petdex…',
      error: "No s'ha pogut accedir a la galeria petdex.",
      staleBackend: 'Reinicia OpenAmer per utilitzar mascotes: el servei del darrere és anterior a aquesta funció.',
      empty: 'Cap mascota coincideix.',
      turnOff: 'Apaga',
      turnOn: 'Encén',
      installed: 'Instal·lada',
      generatedTag: 'Generada',
      adoptFailed: "No s'ha pogut adoptar aquesta mascota.",
      toggleFailed: "No s'ha pogut activar o desactivar la mascota.",
      noneAvailable: "No hi ha mascotes disponibles — tria'n una a sota per instal·lar-la."
    },
    generatePet: {
      title: 'Genera una mascota',
      placeholder: 'Descriu una mascota per generar-ne…',
      promptHint: 'Escriu una descripció i prem Enter per generar quatre aparences.',
      readyHint: 'Prem Enter per generar quatre aparences a partir de la teva descripció.',
      generate: 'Genera',
      generating: 'Generant…',
      retry: 'Torna-ho a provar',
      hatch: 'Incuba',
      spawning: 'Fent-la néixer…',
      hatching: 'Incubant la teva mascota…',
      hatchingSub: 'Donant-li vida…',
      hatched: 'Ha eclos!',
      hatchRow: (_state, done, total) => `S'està esbossant el fotograma ${done} de ${total}…`,
      hatchComposing: 'Construint-la…',
      hatchSaving: 'Gairebé hi som…',
      namePlaceholder: 'Posa-li nom a la teva mascota',
      staleBackend: 'Actualitza OpenAmer per generar mascotes.',
      backgroundHint: 'Podeu tancar això; OpenAmer us avisarà quan acabi.',
      slowProviderHint: 'Això pot trigar uns quants minuts',
      remix: 'Remixa',
      remixConfirmTitle: 'Remixes aquesta aparença?',
      remixConfirmBody:
        'Això genera un nou conjunt de borradors utilitzant aquest com punt de partida. Pot trigar uns minuts.',
      genericError: 'La generació ha fallat — torna-ho a provar o tria una suggerència.',
      referenceImageTooLarge: 'La imatge de referència és massa gran. Utilitza una inferior a 16\u202FMB.',
      referenceImageInvalid: "No s'ha pogut llegir la imatge de referència. Prova un PNG, JPG, WebP o GIF.",
      adopt: 'Adopta',
      startOver: 'Reinicia'
    },
    installTheme: {
      title: 'Instal·la tema…',
      pageTitle: 'Instal·la tema',
      placeholder: 'Cerca al VS Code Marketplace…',
      loading: 'Cercant al Marketplace…',
      error: "No s'ha pogut accedir al Marketplace.",
      empty: 'No hi ha temes coincidents.',
      install: 'Instal·la',
      installing: 'Instal·lant…',
      installed: 'Instal·lat',
      installs: count => `${count} instal·lacions`
    },
    settingsFields: 'Camps de configuració',
    mcpServers: 'Serveis MCP',
    archivedChats: 'Xats arxivats',
    sections: {
      maintenance: 'Manteniment',
      sessions: 'Sessions',
      system: 'Sistema',
      usage: 'Ús'
    },
    sectionDescriptions: {
      maintenance: 'Diagnòstics, còpies de seguretat, curador i dades de memòria',
      sessions: 'Cerca i gestiona sessions',
      system: 'Estat, registres i accions del sistema',
      usage: 'Activitat de tokens, costos i habilitats al llarg del temps'
    },
    nav: {
      newChat: {
        title: 'Nova sessió',
        detail: 'Inicia una sessió nova'
      },
      settings: {
        title: 'Configuració',
        detail: 'Configura OpenAmer Desktop'
      },
      skills: {
        title: 'Funcionalitats',
        detail: 'Habilitats, eines i servidors MCP'
      },
      messaging: {
        title: 'Missatgeria',
        detail: 'Configura Telegram, Slack, Discord i més'
      },
      artifacts: {
        title: 'Artefacts',
        detail: 'Explora les sortides generades'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panell de sessions',
        detail: 'Cerca, fixa i gestiona sessions'
      },
      system: {
        title: 'Panell del sistema',
        detail: 'Estat de la passarel·la, registres, reinici i actualització'
      },
      usage: {
        title: "Panell d'ús",
        detail: 'Token, cost i activitat de habilitat'
      }
    },
    providerNavigate: 'Navega',
    providerSessions: 'Sessions',
    refresh: 'Actualitza',
    refreshing: 'Actualitzant...',
    noResults: "No s'han trobat resultats coincidents.",
    pinSession: 'Fixar sessió',
    unpinSession: 'Desfixar sessió',
    exportSession: 'Exportar sessió',
    deleteSession: 'Eliminar sessió',
    noSessions: 'Encara no hi ha sessions.',
    gatewayRunning: 'Passarel·la de missatgeria en execució',
    gatewayStopped: 'Passarel·la de missatgeria aturada',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sessions actives ${count}`,
    restartGateway: 'Reinicia la passarel·la',
    gatewayRestartFailed: 'La reinicialització de la passarel·la ha fallat.',
    updateOpenAmer: 'Actualitza OpenAmer',
    actionRunning: 'en execució',
    actionDone: 'fet',
    actionFailed: 'fallat',
    actionStartedWaiting: "Acció iniciada, esperant l'estat...",
    loadingStatus: "Carregant l'estat...",
    recentLogs: 'Registres recents',
    noLogs: "Encara no s'han carregat registres.",
    days: count => `${count}d`,
    statSessions: 'Sessions',
    statApiCalls: 'Crides API',
    statTokens: "Tokens d'entrada/sortida",
    statCost: 'Cost estimat',
    actualCost: cost => `real ${cost}`,
    loadingUsage: 'Carregant ús...',
    noUsage: period => `Sense ús els últims ${period} dies.`,
    retry: 'Reintentar',
    dailyTokens: 'Tokens diaris',
    input: 'Entrada',
    output: 'Sortida',
    noDailyActivity: 'Cap activitat diària.',
    topModels: 'Models principals',
    noModelUsage: 'Cap ús de model encara.',
    topSkills: 'Habilitats principals',
    noSkillActivity: "Cap activitat d'habilitats encara.",
    actions: count => `${count} accions`,
    logFile: 'Fitxer de registre',
    logLevel: 'Nivell',
    logSearchPlaceholder: 'Filtra les línies del registre...',
    maintenance: {
      runOps: 'Diagnòstics',
      doctor: 'Executa la diagnosi',
      doctorDesc: 'Comprova la instal·lació, la configuració i els proveïdors',
      securityAudit: 'Auditoria de seguretat',
      securityAuditDesc: 'Analitza la configuració i les habilitats per detectar ajustos de risc',
      backup: 'Crea una còpia de seguretat',
      backupDesc: 'Comprimeix la configuració, els records, les habilitats i les sessions',
      debugShare: 'Compartició de depuració',
      debugShareDesc:
        "Puja un informe censurat + registres i obtén enllaços compartibles (s'elimina automàticamente en 6 h)",
      debugShareRunning: "S'està pujant l'informe de depuració...",
      debugShareLinks: 'Enllaços per compartir',
      debugShareFailed: "No s'ha pogut compartir la depuració",
      copyLink: "Copia l'enllaç",
      linkCopied: 'Enllaç copiat',
      curator: "Curador d'habilitats",
      curatorDesc: 'Revisió en segon pla que arxiva les habilitats obsoletes creades per agents',
      curatorPaused: 'En pausa',
      curatorActive: 'Actiu',
      curatorDisabled: 'Desactivat',
      curatorLastRun: when => `Última execució ${when}`,
      curatorNeverRan: "Mai s'ha executat",
      pause: 'Pausa',
      resume: 'Reanuda',
      runNow: 'Executa ara',
      memoryData: 'Dades de memòria',
      memoryDataDesc: "Els fitxers de memòria integrats s'injecten a cada sessió",
      memoryProvider: name => `Provider actiu: ${name}`,
      builtinMemory: 'integrat',
      memoryFile: "Memòria de l'agent (MEMORY.md)",
      userFile: "Perfil d'usuari (USER.md)",
      bytes: size => size,
      empty: 'buit',
      resetMemory: 'Reinicia la memòria',
      resetUser: 'Reinicia el perfil',
      resetAll: 'Reinicia-ho tot',
      resetConfirm: target => `Eliminar ${target}? Això no es pot desfer.`,
      resetDone: files => `Eliminat ${files}.`,
      resetFailed: "No s'ha pogut reiniciar la memòria",
      actionStarted: name => `S'ha iniciat ${name} — seguint el registre...`,
      actionFailed: name => `No s'ha pogut iniciar ${name}`,
      running: "S'està executant...",
      viewLog: "Registre d'accions"
    }
  },
  messaging: {
    search: 'Cerca missatgeria...',
    loading: "S'estan carregant les plataformes de missatgeria...",
    loadFailed: "No s'han pogut carregar les plataformes de missatgeria",
    states: {
      connected: 'Connectat',
      connecting: 'Connectant',
      disabled: 'Desactivat',
      fatal: 'Error',
      gateway_stopped: 'Passarel·la de missatgeria parada',
      not_configured: 'Cal configurar',
      pending_restart: 'Cal reiniciar',
      retrying: 'Reintentant',
      startup_failed: 'Inici fallat'
    },
    unknown: 'Desconegut',
    hintPendingRestart: "Reinicia la passarel·la des de la barra d'estat per aplicar aquest canvi.",
    hintGatewayStopped: "Inicia la passarel·la des de la barra d'estat per connectar.",
    credentialsSet: 'Credencials configurades',
    needsSetup: 'Cal configurar',
    gatewayStopped: 'Passarel·la de missatgeria parada',
    getCredentials: 'Obté les teves credencials',
    openSetupGuide: 'Obre la guia de configuració',
    required: 'Requerit',
    recommended: 'Recomanat',
    advanced: count => ` Avançat (${count})`,
    noTokenNeeded:
      "Aquesta plataforma no necessita un token aquí. Utilitza la guia de configuració anterior, i després habilita'l a sota.",
    enabled: 'Habilitat',
    disabled: 'Deshabilitat',
    unsavedChanges: 'Canvis sense desar',
    saving: "S'està desant...",
    saveChanges: 'Desar els canvis',
    saved: 'Desat',
    replaceValue: 'Substitueix el valor actual',
    openDocs: 'Obre la documentació',
    clearField: key => `Netejar ${key}`,
    enableAria: name => `Habilitar ${name}`,
    disableAria: name => `Deshabilitar ${name}`,
    platformEnabled: name => `S'ha activat ${name}`,
    platformDisabled: name => `S'ha desactivat ${name}`,
    restartToApply: 'Aquest canvi tindrà efecte després de reiniciar la passarel·la.',
    setupSaved: name => `S'ha desat la configuració de ${name}`,
    restartToReconnect: 'Les noves credencials tindran efecte després de reiniciar la passarel·la.',
    keyCleared: key => `S'ha esborrat ${key}`,
    setupUpdated: name => `S'ha actualitzat la configuració de ${name}.`,
    failedUpdate: name => `Error en actualitzar ${name}`,
    failedSave: name => `Error en desar ${name}`,
    failedClear: key => `Error en netejar ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Teston del bot',
        help: 'Crea un bot amb @BotFather i després enganxa el teston que et doni.',
        placeholder: 'Enganxa el teston del bot de Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: "IDs d'usuaris de Telegram permesos",
        help: 'Recomanat. IDs numèrics separats per comes de @userinfobot. Sense això, qualsevol persona pot enviar-te missatges directes.'
      },
      TELEGRAM_PROXY: {
        label: 'URL del proxy',
        help: 'Només cal en xarxes on Telegram està bloquejat.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Teston del bot',
        help: 'Crea una aplicació al Discord Developer Portal, afegeix un bot i després enganxa el seu teston.'
      },
      DISCORD_ALLOWED_USERS: {
        label: "IDs d'usuaris de Discord permesos",
        help: "Recomanat. IDs d'usuaris de Discord separats per comes."
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Estil de resposta',
        help: 'primer, tot o desactivat.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Permiteix tots els usuaris de Discord',
        help: 'Només per al desenvolupament. Quan éscert, qualsevol pot enviar missatges directes al bot sense una llista de permisos.'
      },
      DISCORD_HOME_CHANNEL: {
        label: "ID del canal d'inici",
        help: 'Canal on el bot envia missatges proactius (sortides de cron, recordatoris).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: "Nom del canal d'inici",
        help: "Nom visible del canal d'inici als registres i a les sortides d'estat."
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: "Permiteix tots els usuaris d'iMessage",
        help: 'Quan és cert, omet la llista de permisos de BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Permiteix tots els usuaris de Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: "Canal d'inici"
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Permiteix tots els usuaris de QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: "Canal d'inici de QQ",
        help: "Canal o grup predeterminat per a l'entrega de cron."
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: "Nom del canal d'inici de QQ"
      },
      SLACK_BOT_TOKEN: {
        label: 'Teston del bot de Slack',
        help: "Utilitza el teston del bot de «OAuth i permisos» després d'instal·lar l'aplicació de Slack.",
        placeholder: 'Enganxeu el teston del bot de Slack'
      },
      SLACK_APP_TOKEN: {
        label: "Teston de l'aplicació de Slack",
        help: "Utilitza el token a nivell d'aplicació requerit per al Mode Socket.",
        placeholder: "Enganxa el token de l'aplicació Slack"
      },
      SLACK_ALLOWED_USERS: {
        label: "IDs d'usuari Slack permesos",
        help: "Recomanat. IDs d'usuari de Slack separats per comes."
      },
      MATTERMOST_URL: {
        label: 'URL del servidor',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token del bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: "IDs d'usuaris permesos",
        help: "Recomanat. IDs d'usuaris de Mattermost separats per comes."
      },
      MATRIX_HOMESERVER: {
        label: 'URL del homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: "Token d'accés"
      },
      MATRIX_USER_ID: {
        label: "ID d'usuari del bot",
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: "IDs d'usuari de Matrix permesos",
        help: "Recomanat. IDs d'usuari separats per comes en format @usuari:servidor."
      },
      SIGNAL_HTTP_URL: {
        label: 'URL del pont de Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: "URL d'un pont REST de signal-cli en execució."
      },
      SIGNAL_ACCOUNT: {
        label: 'Número de telèfon',
        help: 'El número registrat al pont signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Usuaris de Signal permesos',
        help: 'Recomanat. Identificadors de Signal separats per comes.'
      },
      WHATSAPP_ENABLED: {
        label: 'Activa el pont de WhatsApp',
        help: "S'estableix automàticament amb l'interruptor de sota. No el modifiquis tret que sapiguis que el necessites."
      },
      WHATSAPP_MODE: {
        label: 'Mode del pont'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Usuaris de WhatsApp permesos',
        help: 'Recomanat. Números de telèfon o identificadors de WhatsApp separats per comes.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Cerca webhooks...',
    loading: "S'estan carregant els webhooks...",
    loadFailed: "No s'han pogut carregar els webhooks",
    subscriptions: (count: number) => `Subscripcions (${count})`,
    hint: 'Les subscripcions es recarreguen dinàmicament quan el receptor és actiu. Les subscripcions desactivades rebuten els esdeveniments entrants.',
    empty: 'Encara no hi ha subscripcions a webhooks.',
    disabledTitle: 'Receptor de webhooks desactivat',
    disabledBody:
      "Els webhooks són una plataforma de passarel·la per si mateixa. Activa'ls aquí per acceptar esdeveniments HTTP entrants; els canals de xat només són necessaris quan una subscripció s'envia a Telegram, Discord, Slack o un altre canal.",
    enable: 'Activa els webhooks',
    enabling: 'Activant...',
    enabled: (name: string) => `Activat: "${name}"`,
    disabled: (name: string) => `Desactivat: "${name}"`,
    enableRow: 'Activa',
    disableRow: 'Desactiva',
    delete: 'Suprimeix',
    deleting: "S'està eliminant...",
    deleted: 'Webhook eliminat',
    deleteTitle: 'Eliminar el webhook',
    deleteDescPrefix: 'Això eliminarà permanentment',
    deleteDescSuffix: '. Això no es pot desfer.',
    deleteFailed: (name: string) => `Error en eliminar "${name}"`,
    toggleFailed: (name: string) => `Error en actualitzar "${name}"`,
    newSubscription: 'Nova subscripció',
    restarting: "S'està reiniciant la passarel·la...",
    restartNeeded:
      "Els webhooks estan activats, però la passarel·la encara s'ha de reiniciar perquè el receptor pugui posar-se en marxa.",
    restartGateway: 'Reiniciar la passarel·la',
    restartingGateway: "S'està reiniciant...",
    restartFailed: (detail: string) => `Error en el reinici de la passarel·la${detail}`,
    enabledRestarting: 'Webhooks activats; passarel·la reiniciant-se...',
    all: '(tots)',
    deliverOnly: 'lliurar només',
    createdTitle: 'Subscripció creada',
    createdSecretHint: 'Copieu el secret ara — només es mostra una vegada.',
    webhookUrl: 'URL del webhook',
    secretOnce: 'Secret (es mostra una vegada)',
    done: 'Fet',
    fieldName: 'Nom',
    fieldNamePlaceholder: 'p. ex. github-push',
    fieldDescription: 'Descripció',
    fieldDescriptionPlaceholder: 'Què fa aquest webhook (opcional)',
    fieldEvents: 'Esdeveniments',
    fieldEventsPlaceholder: 'separat per comes, deixar buit per a tots',
    fieldSkills: 'Habilitats',
    fieldSkillsPlaceholder: "noms d'habilitats separats per comes (opcional)",
    fieldDeliver: 'Enviar a',
    fieldDeliverOnly: 'Enviar només el càrrega',
    fieldPrompt: 'Indicació',
    fieldPromptPlaceholder: "Instruccions per a l'agent quan s'activa aquest webhook (opcional)",
    nameRequired: 'Nom obligatori',
    create: 'Crear',
    creating: 'Creant...',
    created: 'Creat',
    createFailed: (detail: string) => `Error en crear: ${detail}`,
    copy: 'Copiar',
    deliverOptions: {
      log: 'Registre',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Correu electrònic',
      github_comment: 'Comentari GitHub'
    }
  },
  profiles: {
    close: 'Tanca perfils',
    nameHint: 'Lletres minúscules, dígits, guions i subratllats. Ha de començar amb una lletres o dígit.',
    title: 'Perfils',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Cerca perfils...',
    loading: 'Carregant perfils...',
    newProfile: 'Perfil nou',
    allProfiles: 'Tots els perfils',
    showAllProfiles: 'Mostra tots els perfils',
    switchToProfile: name => `Canviar a ${name}`,
    manageProfiles: 'Gestiona perfils…',
    actionsFor: name => `Accions per a ${name}`,
    color: 'Color…',
    colorFor: name => `Color per a ${name}`,
    setColor: color => `Establir color ${color}`,
    autoColor: 'Automàtic',
    noProfiles: 'Encara no hi ha perfils.',
    selectPrompt: 'Selecciona un perfil per veure els seus detalls.',
    refresh: 'Actualitza perfils',
    refreshing: 'Actualitzant perfils',
    default: 'per defecte',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'entorn',
    defaultBadge: 'Per defecte',
    rename: 'Reanomena',
    renameMenu: 'Canvia…',
    editSoul: 'Edita SOUL.md…',
    copySetup: 'Copia la configuració',
    copying: 'Copiant…',
    modelLabel: 'Model',
    skillsLabel: 'Habilitats',
    notSet: 'No establert',
    soulDesc: 'El prompt del sistema i les instruccions de la persona integrats en aquest perfil.',
    soulOptional: 'opcional',
    soulPlaceholder: mode => `El prompt del sistema / persona per a aquest perfil.
Deixa-ho buit per mantenir el predeterminat de ${mode}.`,
    soulPlaceholderCloned: 'clonat',
    soulPlaceholderEmpty: 'buit',
    unsavedChanges: 'Canvis no desats',
    loadingSoul: 'Carregant SOUL.md…',
    emptySoul: 'SOUL.md buit — comença a escriure la persona…',
    saving: 'Desant…',
    saveSoul: 'Desa SOUL.md',
    deleteTitle: 'Eliminar perfil?',
    deleteDescPrefix: 'Això eliminarà',
    deleteDescMid: 'i eliminarà el seu',
    deleteDescSuffix: 'directori. Això no es pot desfer.',
    deleting: "S'està suprimint...",
    createDesc: 'Els perfils són entorns OpenAmer independents: configuració, habilitats i SOUL.md separats.',
    nameLabel: 'Nom',
    cloneFrom: 'Clonar des de',
    cloneFromNone: 'Cap (en blanc)',
    cloneFromDesc: "Copia la configuració, les habilitats i SOUL.md del perfil d'origen seleccionat.",
    cloneFromDefault: 'Clonar des del perfil per defecte',
    cloneFromDefaultDesc: 'Copia la configuració, les habilitats i SOUL.md del teu perfil per defecte.',
    invalidName: hint => `Nom invàlid. ${hint}`,
    nameRequired: 'El nom és obligatori.',
    creating: "S'està creant...",
    createAction: 'Crear perfil',
    renameTitle: 'reanomenar perfil',
    renameDescPrefix: "reanomenar actualitza el directori del perfil i els scripts d'embolcall a",
    renameDescSuffix: '.',
    newNameLabel: 'Nom nou',
    renaming: "S'està reanomenant...",
    created: 'Perfil creat',
    renamed: 'Perfil reanomenat',
    deleted: 'Perfil suprimit',
    setupCopied: 'Ordre de configuració copiat',
    soulSaved: 'SOUL.md guardat',
    failedLoad: 'Error al carregar els perfils',
    failedDelete: 'Error al eliminar el perfil',
    failedCopy: "Error al copiar l'ordre d'instal·lació",
    failedLoadSoul: 'Error al carregar SOUL.md',
    failedSaveSoul: 'Error al desar SOUL.md',
    failedCreate: 'Error al crear el perfil',
    failedRename: 'Error al canviar el nom del perfil'
  },
  cron: {
    close: 'Tanca cron',
    title: 'Tasques programades',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Cerca tasques cron...',
    loading: 'Carregant tasques cron...',
    states: {
      enabled: 'habilitat',
      scheduled: 'programat',
      running: 'en execució',
      paused: 'en pausa',
      disabled: 'inhabilitat',
      error: 'error',
      completed: 'completat'
    },
    deliveryLabels: {
      local: 'Aquest escriptori',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Correu electrònic'
    },
    scheduleLabels: {
      daily: 'Diari',
      weekdays: 'Dies de la setmana',
      weekly: 'Setmanal',
      monthly: 'Mensual',
      hourly: 'Horari',
      'every-15-minutes': 'Cada 15 minuts',
      custom: 'Personalitzat'
    },
    scheduleHints: {
      daily: 'Cada dia a les 9:00 AM',
      weekdays: 'Dilluns a divendres a les 9:00 AM',
      weekly: 'Cada dilluns a les 9:00 AM',
      monthly: 'El primer dia de cada mes a les 9:00 AM',
      hourly: 'Al principi de cada hora',
      'every-15-minutes': 'Cada 15 minuts',
      custom: 'Sintaxi Cron o llenguatge natural'
    },
    days: {
      '0': 'Diumenge',
      '1': 'Dilluns',
      '2': 'Dimarts',
      '3': 'Dimecres',
      '4': 'Dijous',
      '5': 'Divendres',
      '6': 'Dissabte',
      '7': 'Diumenge'
    },
    dayFallback: value => `dia ${value}`,
    everyDayAt: time => `Cada dia a les ${time}`,
    weekdaysAt: time => `Dies laborables a les ${time}`,
    everyDayOfWeekAt: (day, time) => `Cada ${day} a les ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mensual el dia ${dayOfMonth} a les ${time}`,
    topOfHour: 'Al principi de cada hora',
    everyHourAt: minute => `Cada hora a les :${minute}`,
    newCron: 'Nou cron',
    emptyDescNew:
      "Programeu un prompt perquè s'executi segons una expressió cron. OpenAmer l'executarà i entregarà els resultats a la destinació que trieu.",
    emptyDescSearch: 'Proveu una consulta de cerca més àmplia.',
    emptyTitleNew: 'Encara no hi ha tasques programades',
    emptyTitleSearch: 'Cap coincidència',
    last: 'Darrere:',
    next: 'Següent:',
    noRuns: 'Encara no hi ha execucions',
    manage: 'Gestiona',
    showRuns: 'Mostra les execucions',
    hideRuns: 'Amaga les execucions',
    runHistory: "Historial d'execucions",
    actionsFor: title => `Accions per a ${title}`,
    actionsTitle: 'Accions de la tasca cron',
    resume: 'Reprendre el cron',
    pause: 'Posar el cron en pausa',
    resumeTitle: 'Reprendre',
    pauseTitle: 'Posar en pausa',
    triggerNow: 'Executar ara',
    edit: 'Editar el cron',
    deleteTitle: 'Voleu suprimir la tasca cron?',
    deleteDescPrefix: 'Això eliminarà',
    deleteDescSuffix: "permanentment. S'aturarà immediatament.",
    deleting: "S'està suprimint...",
    resumed: 'Cron reprès',
    paused: 'Cron en pausa',
    triggered: 'Cron executat',
    deleted: 'Cron suprimit',
    created: 'Cron creat',
    updated: 'Cron actualitzat',
    failedLoad: "No s'han pogut carregar les tasques cron",
    failedUpdate: "No s'ha pogut actualitzar la tasca cron",
    failedTrigger: "No s'ha pogut executar la tasca cron",
    failedDelete: "No s'ha pogut suprimir la tasca cron",
    failedSave: "No s'ha pogut desar el treball cron",
    editTitle: 'Edita el treball cron',
    createTitle: 'Nou treball cron',
    editDesc: "Actualitza l'horari, la proposta o el destí de lliurament. Els canvis s'apliquen a la propera execució.",
    createDesc:
      'Programa una proposta per executar-se automàticament. Utilitza sintaxi cron o una frase natural com "cada 15 minuts".',
    nameLabel: 'Nom',
    namePlaceholder: 'Informe matutí',
    promptLabel: 'Proposta',
    promptPlaceholder: 'Resumir els meus fils de Slack sense llegir i enviar-me per correu els 5 principals...',
    frequencyLabel: 'Freqüència',
    deliverLabel: 'Lliurar a',
    deliverNeedsHomeChannel: "estableix un canal d'inici primer",
    modelLabel: 'Model',
    modelDefault: 'Per defecte (model global)',
    customScheduleLabel: 'Horari personalitzat',
    customPlaceholder: '0 9 * * * o dilluns a divendres a les 9h',
    customHint: 'Expressió cron, o frases com "cada hora" o "dilluns a divendres a les 9h".',
    optional: 'Opcional',
    promptRequired: 'La proposta és obligatòria.',
    promptScheduleRequired: "La proposta i l'horari són obligatoris.",
    scheduleRequired: 'És necessari programar-ho.',
    scriptOnlyEditHint: "Feina només de script (sense cap ordre a l'IA). ID de la feina:",
    saveChanges: 'Desa els canvis',
    createAction: 'Crea el cron',
    tabs: {
      jobs: 'Feines',
      blueprints: 'Esquemes'
    },
    blueprints: {
      tab: 'Esquemes',
      startFrom: 'Comença des de',
      custom: 'Personalitzat',
      subtitle: 'Automatitzacions preparades',
      dialogDesc: 'Ompleix les dades i programa-ho.',
      scheduleIt: 'Programa-ho',
      scheduling: 'Planificant...',
      scheduled: 'Esquema programat',
      loading: "S'estan carregant els esquemes...",
      failedLoad: "No s'han pogut carregar els esquemes",
      emptyTitle: 'No hi ha cap esquema disponible',
      emptyDesc: "No hi ha esquemes d'automatització disponibles en aquest backend."
    }
  },
  artifacts: {
    search: 'Cerca artefactes...',
    refresh: 'Actualitza els artefactes',
    refreshing: 'Actualitzant els artefactes',
    indexing: 'Indexant els artefactes de la sessió recent',
    tabAll: 'Tots',
    tabImages: 'Imatges',
    tabFiles: 'Fitxers',
    tabLinks: 'Enllaços',
    noArtifactsTitle: "No s'han trobat artefactes",
    noArtifactsDesc:
      'Les imatges generades i els fitxers de sortida apareixeran aquí a mesura que les sessions els prodüixin.',
    failedLoad: "No s'han pogut carregar els artefactes",
    openFailed: "No s'ha pogut obrir",
    itemsImage: 'imatges',
    itemsLink: 'enllaços',
    itemsFile: 'fitxers',
    itemsGeneric: 'elements',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} de ${total}`,
    goToPage: (itemLabel, page) => `Ves a la pàgina ${itemLabel} ${page}`,
    colTitleLink: "Títol de l'enllaç",
    colTitleFile: 'Nom',
    colTitleDefault: 'Títol / nom',
    colLocationLink: 'URL',
    colLocationFile: 'Camí',
    colLocationDefault: 'Ubicació',
    colSession: 'Sessió',
    kindImage: 'imatge',
    kindFile: 'fitxer',
    kindLink: 'enllaç',
    chat: 'Xat',
    copyUrl: 'Copia URL',
    copyPath: 'Copia camí'
  },
  sidebar: {
    nav: {
      'new-session': 'Nova sessió',
      skills: 'Capacitats',
      messaging: 'Missatgeria',
      artifacts: 'Artefactes'
    },
    searchAria: 'Cerca sessions',
    searchPlaceholder: 'Cerca sessions…',
    clearSearch: 'Neteja la cerca',
    noMatch: query => `Cap sessió coincideix amb “${query}”.`,
    results: 'Resultats',
    pinned: 'Fixat',
    sessions: 'Sessions',
    cronJobs: 'Tasques cron',
    groupAriaGrouped: 'Mostra sessions com a llista única',
    groupAriaUngrouped: 'Agrupa sessions per espai de treball',
    showProjects: 'Mostra projectes',
    showSessions: 'Mostra sessions',
    groupTitleGrouped: 'Desagrupa sessions',
    groupTitleUngrouped: 'Agrupa per espai de treball',
    allPinned: 'Tot aquí està fixat. Desfija un xat per mostrar-lo als recents.',
    shiftClickHint: 'Shift-click a un xat per fixar',
    noWorkspace: 'Sense espai de treball',
    noProject: 'Sense projecte',
    projectEmpty: 'Encara no hi ha sessions',
    noSessions: 'Encara no hi ha sessions',
    projects: {
      sectionLabel: 'Projectes',
      newButton: 'Nou projecte',
      createTitle: 'Nou projecte',
      createDesc: 'Anomena un espai de treball i afegeix un o més carpetes.',
      renameTitle: 'Canvia el nom del projecte',
      addFolderTitle: 'Afegeix carpeta',
      namePlaceholder: 'p. ex. Skunkworks',
      foldersLabel: 'Carpetes',
      ideaLabel: 'Ideia',
      ideaPlaceholder: 'De què parla aquest projecte? (desat a IDEA.md)',
      ideaGenerate: 'Genera una idea',
      ideaGenerating: "S'està generant…",
      ideaShuffle: 'Barreja les plantilles',
      noFolders: "Encara no s'ha afegit cap carpeta.",
      addFolder: 'Afegeix una carpeta',
      primaryBadge: 'principal',
      removeFolder: 'Elimina',
      create: 'Crea',
      menu: 'Accions del projecte',
      menuRename: 'Reanomena',
      menuAppearance: 'Aparença',
      noColor: 'Cap color',
      menuAddFolder: 'Afegeix una carpeta',
      menuSetActive: 'Defineix com a actiu',
      menuDelete: 'Suprimeix',
      reveal: 'Mostra a la carpeta',
      copyPath: 'Copia el camí',
      removeFromSidebar: 'Amaga de la barra lateral',
      createFailed: "No s'ha pogut crear el projecte",
      staleBackend:
        "Actualitza el backend d'OpenAmer per crear projectes — el teu backend és més antic que aquesta aplicació d'escriptori (Configuració → Actualitzacions → Backend).",
      deleteConfirm:
        "Això elimina el projecte desat d'OpenAmer. Els fitxers, els repositoris git i els arbres de treball no es toquen.",
      startWork: 'Nou arbre de treball',
      newWorktreeTitle: 'Nou arbre de treball',
      newWorktreeDesc: 'Nomena la branca per a aquest arbre de treball.',
      branchPlaceholder: 'p. ex. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Cerca branques…',
      baseBranchNone: "No s'ha trobat cap branca",
      startWorkFailed: "No s'ha pogut crear l'arbre de treball",
      convertBranch: 'Converteix una branca…',
      convertBranchTitle: 'Converteix una branca',
      convertBranchDesc: 'Obre branques ja activades o crea un arbre de treball per a una branca lliure.',
      convertBranchPlaceholder: 'Cerca branques…',
      convertBranchInstead: 'Converteix una branca existent',
      branchOpenExisting: 'obre',
      branchSwitchHome: "torna a l'inici",
      branchCreateWorktree: 'nou arbre de treball',
      branchesLoading: "S'estan carregant les branques…",
      noBranches: "No s'ha trobat cap branca",
      removeWorktree: "Elimina l'arbre de treball",
      removeWorktreeFailed: "No s'ha pogut suprimir el tree de treball (hi ha canvis no desats?)",
      removeWorktreeConfirm:
        "Elimina'l de git (suprimeix el directori del tree de treball; la branca es conserva) o amaga només el carril de la barra lateral i deixa el tree de treball al disc.",
      removeWorktreeDirty:
        "Aquest tree de treball té canvis no desats. Suprimeix-lo a la força (descarta els canvis) o amaga només el carril i conserva'l al disc.",
      forceRemove: 'Suprimeix a la força',
      enter: label => `Obrir ${label}`,
      reorder: label => `Reordenar ${label}`,
      toggle: label => `Alternar sessions de ${label}`,
      back: 'Tots els projectes'
    },
    newSessionIn: label => `Nova sessió a ${label}`,
    showMoreIn: (count, label) => `Mostrar ${count} més a ${label}`,
    loading: 'Carregant…',
    loadMore: "Carrega'n més",
    loadCount: step => `Carregar ${step} més`,
    row: {
      pin: 'Fixar',
      unpin: 'Desfixar',
      copyId: "Copiar l'ID",
      export: 'Exportar',
      branchFrom: 'Branca',
      rename: 'Reanomenar',
      archive: 'Arxivar',
      newWindow: 'Finestra nova',
      hideTabBar: 'Amaga la barra de pestanyes',
      openInNewTab: 'Obre en una pestanya nova',
      openInSplit: 'Obre dividit',
      copyIdFailed: "No s'ha pogut copiar l'ID de la sessió",
      actionsFor: title => `Accions per a ${title}`,
      sessionActions: 'Accions de la sessió',
      sessionRunning: 'Sessió en execució',
      needsInput: 'Necessita la teva entrada',
      waitingForAnswer: 'Esperant la teva resposta',
      finishedUnread: 'Acabat — sense llegir',
      backgroundRunning: 'Tasca en segon pla en execució',
      handoffOrigin: platform => `Traslladat des de ${platform}`,
      ownedByProfile: profile => `Perfil: ${profile}`,
      renamed: 'Reanomenat',
      renameFailed: 'Reanomenament fallit',
      renameTitle: 'Reanomena la sessió',
      renameDesc: 'Dóna a aquesta conversa un títol memorable. Deixa en blanc per esborrar.',
      untitledPlaceholder: 'Sessió sense títol',
      untitledChat: id => `Xat ${id}`,
      ageNow: 'ara',
      ageDay: 'd',
      ageHour: 'h',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Avui abans',
      yesterday: 'Ahir',
      thisWeek: 'Aquesta setmana abans',
      lastWeek: 'La setmana passada',
      thisMonth: 'Aquest mes abans'
    }
  },
  composer: {
    message: 'Missatge',
    wakingProfile: profile => `Despertant ${profile}…`,
    placeholderStarting: 'Iniciant OpenAmer...',
    placeholderReconnecting: "S'està reconnectant a OpenAmer…",
    placeholderFollowUp: 'Enviar missatge de seguiment',
    newSessionPlaceholders: [
      'Què estem construint?',
      'Assigna una tasca a OpenAmer',
      'Què tens al cap?',
      'Descriu què necessites',
      "Què hem d'abordar?",
      'Pregunta el que vulguis',
      'Comença amb un objectiu'
    ],
    followUpPlaceholders: [
      'Envia un missatge de seguiment',
      'Afegeix més context',
      'Afina la petició',
      'Què fem ara?',
      'Continua',
      'Ves més enllà',
      'Ajusta o continua'
    ],
    startVoice: 'Inicia una conversa de veu',
    queueMessage: 'Posar missatge en cua',
    steer: "Guiar l'execució actual",
    stop: 'Atura',
    send: 'Envia',
    speaking: 'Parlant',
    transcribing: 'Transcriu',
    thinking: 'Pensant',
    muted: 'Silenciat',
    listening: 'Escoltant',
    muteMic: 'Silenciar el micròfon',
    unmuteMic: 'Activar el micròfon',
    stopListening: "Atura l'escolta i envia",
    stopShort: 'Atura',
    endConversation: 'Finalitza la conversa de veu',
    endShort: 'Finalitza',
    stopDictation: 'Atura la dicta',
    transcribingDictation: 'Transcriu el dictat',
    voiceDictation: 'Dictació per veu',
    speakReplies: 'Llegeix les respostes en veu alta',
    stopSpeakingReplies: 'Deixa de llegir les respostes en veu alta',
    lookupLoading: "S'està consultant…",
    lookupNoMatches: 'Cap coincidència.',
    lookupTry: 'Prova',
    lookupOr: 'o',
    commonCommands: 'Ordres habituals',
    hotkeys: 'Dreceres de teclat',
    helpFooter: 'obre el panell complet · retrocés per tancar',
    commandDescs: {
      '/help': "llista completa d'ordres + dreceres",
      '/clear': 'inicia una sessió nova',
      '/resume': 'reprèn una sessió anterior',
      '/details': 'controla el nivell de detall de la transcripció',
      '/copy': "copia la selecció o l'últim missatge de l'assistent",
      '/quit': "surt d'OpenAmer"
    },
    hotkeyDescs: {
      'composer.mention': 'fitxers, carpetes, URL i Git de referència',
      'composer.slash': "paleta d'ordres amb /",
      'composer.help': 'aquesta ajuda ràpida (suprimeix per tancar)',
      'composer.sendNewline': 'envia · Shift+Enter per al salt de línia',
      'composer.sendQueued': 'envia el següent torn en cua',
      'keybinds.openPanel': 'totes les dreceres de teclat',
      'composer.cancel': "tanca el popover · cancel·la l'execució",
      'composer.history': "alterna entre el popover i l'historial"
    },
    attachUrlTitle: 'Adjunta un URL',
    attachUrlDesc: "OpenAmer obtindrà la pàgina i l'inclourà com a context per a aquest torn.",
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: "Inclogueu l'URL complet, p. ex.",
    attach: 'Adjunta',
    queued: count => `${count} En cua`,
    queuedPaused: count => `${count} En cua — en pausa`,
    attachmentOnly: 'Torn només amb fitxer adjunt',
    emptyTurn: 'Torn buit',
    attachments: count => `${count} fitxer adjunt${count === 1 ? '' : 's'}`,
    editingInComposer: "S'està editant al compositor",
    editingQueuedInComposer: "S'està editant al compositor un torn en cua",
    queueEdit: 'Edita',
    queueSendNext: 'Següent',
    queueSend: 'Envia',
    queueDelete: 'Suprimeix',
    queueResume: 'Reprèn',
    queueResumeTip: "En pausa per Stop — reprén l'enviament dels torns en cua",
    queueStuckTitle: 'Missatge en cua no enviat',
    queueStuckBody:
      "Un intercanvi en cua ha continuat fallant en l'enviament. Encara està a la cua — intenta enviar-lo de nou.",
    previewUnavailable: 'Previsualització no disponible',
    previewLabel: label => `Previsualitza ${label}`,
    couldNotPreview: label => `No s'ha pogut previsualitzar ${label}`,
    removeAttachment: label => `Elimina ${label}`,
    dictating: 'Dictant',
    preparingAudio: "Preparant l'àudio",
    speakingResponse: 'Parlant la resposta',
    readingAloud: 'Llegint en veu alta',
    themeSuggestions: "Suggeriments de temes d'escriptori",
    noMatchingThemes: 'No hi ha temes coincidents.',
    themeTryPre: 'Prova',
    themeTryPost: '.',
    attachLabel: 'Adjunta',
    files: 'Fitxers…',
    folder: 'Carpeta…',
    images: 'Imatges…',
    pasteImage: 'Enganxa imatge',
    url: 'URL…',
    promptSnippets: 'Fragments de prompt…',
    tipPre: 'Consell: escriu',
    tipPost: 'per referenciar fitxers en línia.',
    snippetsTitle: 'Fragments de prompt',
    snippetsDesc: "Tria un prompt d'inici per inserir al compositor.",
    dropFiles: 'Deixa anar fitxers per adjuntar',
    dropSession: 'Deixa anar per enllaçar aquesta conversa',
    snippets: {
      codeReview: {
        label: 'Revisió de codi',
        description: 'Audita el canvi actual per regressions, casos de frontera perduts i proves faltants.',
        text: 'Revisa això per errors, regressions i proves faltants.'
      },
      implementationPlan: {
        label: "Pla d'implementació",
        description: "Esbós d'un enfoc abans de tocar el codi perquè el diff es mantingui enfocat.",
        text: "Fes un pla d'implementació concís abans de canviar el codi."
      },
      explainThis: {
        label: 'Explica això',
        description: 'Explica com funciona el codi seleccionat i enllaça als fitxers clau.',
        text: "Explica com funciona i indica'm els fitxers clau."
      }
    },
    promptLab: {
      title: 'Laboratori de prompts',
      description: 'Cerca, navega per tema o desa els teus propis prompts.',
      searchPlaceholder: 'Troba prompts',
      saved: 'Prompts desats',
      savedEmpty: 'Encara no hi ha prompts desats',
      topicsTitle: 'Temes',
      showLess: "Mostra'n menys",
      showMore: "Mostra'n més",
      filterAll: 'Tots',
      filterCore: 'OpenAmer',
      filterOwn: 'Meus',
      empty: 'Cap prompt coincideix',
      emptyHint: 'Tria un altre tema o esborra la cerca.',
      newPrompt: 'Prompt nou',
      newPromptTitle: 'Títol',
      newPromptBody: 'Text del prompt amb [placeholders]',
      savePrompt: 'Desa el prompt',
      cancelPrompt: 'Cancel·la',
      bookmark: 'Marca el prompt',
      unsavePrompt: 'Treu el marcador',
      removePrompt: 'Elimina el prompt',
      suggestedByCore: 'Suggerit per OpenAmer',
      createdByYou: 'Creat per tu',
      insertHint: "sobre un prompt l'insereix al compositor",
      topics: {
        analyze: 'Analitza',
        ask: 'Pregunta',
        assist: 'Assisteix',
        followUp: 'Seguiment',
        code: 'Codi',
        create: 'Crea',
        edit: 'Edita',
        learn: 'Aprèn',
        optimize: 'Optimitza',
        personalize: 'Personalitza',
        prepare: 'Prepara',
        troubleshoot: 'Diagnostica'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "Compara l'anàlisi assistida per IA amb l'anàlisi manual per a [finalitat]: punts forts, punts cecs i quin mètode guanya en cada cas.",
          title: "Compara la IA amb l'anàlisi manual"
        },
        'compare-options': {
          body: "Llista els pros i els contres de [Opció A] i [Opció B] per a [projecte] amb els mateixos criteris i, després, recomana'n una amb el motiu.",
          title: 'Pesa les opcions A i B'
        },
        'compare-history': {
          body: 'Compara com van funcionar [projectes o enfocaments] durant [període] i extreu les lliçons que encara apliquen.',
          title: 'Compara el rendiment passat'
        },
        'summarize-differences': {
          body: "Resumeix les diferències clau entre [eina 1] i [eina 2] per a [cas d'ús] en una taula: capacitat, cost, esforç i risc.",
          title: 'Resumeix les diferències entre eines'
        },
        'root-cause': {
          body: "Analitza [símptom] i separa la causa arrel de l'efecte secundari. Per a cada hipòtesi, indica la comprovació que la refutaria.",
          title: 'Separa la causa del síptom'
        },
        'measure-claim': {
          body: 'La meva afirmació és [afirmació]. Defineix la mesura exacta que la provingui o la desmenteixi, executa-la i informa del resultat.',
          title: 'Converteix una afirmació en una mesura'
        },
        'clarify-scope': {
          body: "Abans d'implementar [tasca], em fas les cinc preguntes les respostes de les quals canviarien més el disseny.",
          title: 'Aclareix abans de construir'
        },
        'challenge-assumptions': {
          body: 'Llista cada suposició que fa aquest pla sobre [area]. Marca quines estan verificades i quines són endevinacions.',
          title: 'Exposa les suposicions ocultes'
        },
        'whats-missing': {
          body: "Què falta aquí per considerar [goal] completat? Anomena per separat les mancances en evidències, proves, documentació i gestió d'errors.",
          title: 'Què encara falta'
        },
        'decision-record': {
          body: 'Escriu un registre de decisió curt per a [decision]: context, opcions considerades, elecció, conseqüències i què la revertiria.',
          title: 'Escriu un registre de decisió'
        },
        'second-opinion': {
          body: 'Actua com a revisor escèptic de [plan or code]. On apostaries que es trenca primer i quin és el guard més barat contra això?',
          title: 'Demana una segona opinió'
        },
        'plan-my-day': {
          body: "Ordena la feina pendent d'aquest projecte per impacte i tria les tres coses que hauries de fer avui, amb el motiu de cadascuna.",
          title: 'Planifica el meu dia'
        },
        'summarize-thread': {
          body: 'Resumeix aquesta conversa: decisions preses, preguntes obertes i què passa després. Mantén-ho per sota de 150 paraules.',
          title: 'Resumeix aquest fil'
        },
        'draft-reply': {
          body: "Redacta una resposta a [message] amb el meu to: curta, factual, sense farciment. Nomena l'única cosa que encara necessito d'ells.",
          title: 'Redacta una resposta'
        },
        checklist: {
          body: 'Converteix [goal] en una llista de comprovació ordenada amb un pas de verificació per element, de manera que res es pugui marcar com a fet sense evidències.',
          title: 'Converteix això en una llista de comprovació'
        },
        'meeting-notes': {
          body: 'Converteix aquestes notes en tasques amb responsable i pas següent, i després enumera què continua sense decidir.',
          title: 'Notes en accions'
        },
        'resume-work': {
          body: "Llegeix l'estat actual d'aquest projecte i digue'm exactament on ens vam aturar, què està verificat i quin és l'únic pas següent.",
          title: 'Continua on ens vam aturar'
        },
        'find-open-todos': {
          body: "Cerca en aquest projecte TODO, FIXME i camins de codi a mitges, i ordena'ls pel risc si es deixen tal qual.",
          title: 'Troba els fils oberts'
        },
        'recap-session': {
          body: "Fes un resum de l'última sessió sobre [topic]: què va canviar al disc, què només es va afirmar i què encara necessita proves.",
          title: "Fes un resum de l'última sessió"
        },
        'catch-up-changes': {
          body: "Mostra'm què ha canviat en aquest repositori des de [date or commit] i separa els canvis de comportament dels refactors i del format.",
          title: "Posa't al dia amb els canvis"
        },
        'restore-context': {
          body: 'Reconstrueix el meu context per a [task] a partir del repositori i les notes: què fa, com es prova i on sol fallar.',
          title: 'Restaura el meu context'
        },
        'code-review': {
          body: 'Revisa el canvi actual per detectar regressions, casos límit omesos i proves que falten. Informa de les troballes per gravetat, amb el fitxer i la línia.',
          title: 'Revisió de codi'
        },
        'implementation-plan': {
          body: "Escriu un pla d'implementació breu abans de tocar el codi: fitxers, ordre dels canvis, riscos i com es verifica cada pas.",
          title: "Pla d'implementació"
        },
        'explain-this': {
          body: "Explica com funciona això i assenyala'm els fitxers clau: punt d'entrada, flux de dades i la part no òbvia.",
          title: 'Explica aquest codi'
        },
        'write-tests': {
          body: 'Escriu les proves que falten per a aquest canvi, inclosa una que falli abans de la correcció. Executa-les i mostra la sortida.',
          title: 'Escriu les proves que falten'
        },
        'find-bug': {
          body: 'Esbrina per què passa [symptom]. Formula una hipòtesi alhora, demostra-la o descarta-la amb una mesura i només després canvia el codi.',
          title: "Troba l'error"
        },
        'tighten-diff': {
          body: 'Redueix aquest canvi al diff més petit que resolgui el problema. Llista què deixaries fora i per què.',
          title: 'Mantén el diff petit'
        },
        'scaffold-feature': {
          body: "Crea l'esquelet de [feature] de cap a peus: model de dades, punt d'entrada, proves i documentació. Anomena cada fitxer que creïs.",
          title: "Crea l'esquelet d'una funcionalitat"
        },
        'write-readme': {
          body: 'Escriu un README per a aquest projecte: què fa, com executar-lo, com verificar que funciona i els límits coneguts.',
          title: 'Escriu el README'
        },
        'api-endpoint': {
          body: "Afegeix un endpoint per a [resource]: ruta, validació, casos d'error i una prova per cas. Segueix els patrons existents.",
          title: 'Afegeix un endpoint'
        },
        'ui-component': {
          body: 'Construeix [component] amb les primitives existents: estats de càrrega, buit, error i complet, més accés per teclat.',
          title: "Construeix un component d'interfície"
        },
        'sample-data': {
          body: 'Genera dades de mostra realistes per a [entity]: 20 files que exposin els casos límit que la interfície ha de suportar.',
          title: 'Genera dades de mostra'
        },
        'rename-across': {
          body: "Renameix [old name] a [new name] a tot arreu on s'utilitza, incloses les proves, la documentació i la configuració. Mostra la llista abans d'editar.",
          title: 'Renombra a tot el codi base'
        },
        'extract-function': {
          body: 'Extreu [block] a una funció amb nom i una prova. Mantén el comportament idèntic i explica per què el nom és adequat.',
          title: 'Extreu una funció'
        },
        'migrate-api': {
          body: 'Migra [call site] a [new API]. Enumera totes les diferències de comportament i cobreix-les amb una prova cadascuna.',
          title: 'Migra a la nova API'
        },
        'update-deps': {
          body: "Actualitza [dependency] a la versió compatible més recent, executa les comprovacions i informa del que s'ha trencat amb el diff que ho ha corregit.",
          title: 'Actualitza les dependències'
        },
        'format-pass': {
          body: 'Executa el formatador a [path] com a commit separat perquè el proper canvi real sigui llegible. Demostra que el diff només és de formatatge.',
          title: 'Passada només de formatatge'
        },
        'tour-codebase': {
          body: "Fes-me una visita guiada de lectura d'aquest codi base: els cinc fitxers que l'explicuen més, en l'ordre correcte, amb una frase cadascun.",
          title: 'Visita el codi base'
        },
        'teach-concept': {
          body: "Ensenya'm [concept] partint del que ja sé de [related thing], amb un exemple resolt i una trampa.",
          title: "Ensenya'm el concepte"
        },
        'trace-dataflow': {
          body: "Traça [value] des d'on entra al sistema fins on s'emmagatzema i es renderitza. Anomena cada salt pel fitxer i la funció.",
          title: 'Traça el flux de dades'
        },
        'quiz-me': {
          body: "Fes-me un qüestionari sobre [topic] amb cinc preguntes que es van fent més difícils i després explica'm les que falli.",
          title: 'Fes-me un qüestionari'
        },
        'reading-list': {
          body: "Dona'm una llista de lectura breu sobre [topic]: primer les fonts primàries i, per a cadascuna, què respon i què no.",
          title: 'Prepara una llista de lectura'
        },
        'profile-hotpath': {
          body: 'Perfila [path or function] i anomena els tres costos principals amb xifres. No canviis res fins que la mesura es repeteixi.',
          title: 'Perfila la ruta crítica'
        },
        'reduce-tokens': {
          body: "Redueix a la meitat el cost en tokens de [prompt or request] sense perdre les parts que canvien la resposta. Mostra l'abans i el després.",
          title: 'Redueix el cost en tokens'
        },
        'cache-plan': {
          body: 'Dissenya la memòria cau per a [call]: clau, invalidació, risc de dades obsoletes i la prova que demostra que no es pot llegir cap dada obsoleta.',
          title: 'Afegeix una memòria cau'
        },
        'query-tuning': {
          body: "Fes [query] més ràpida i mostra el pla abans i després. Si el pla no canvia, digues-ho i atura't.",
          title: 'Ajusta la consulta'
        },
        'bundle-size': {
          body: 'Explica què ha fet créixer [bundle] en [size] i elimina-ho sense canviar el comportament. Demostra la diferència de mida.',
          title: 'Redueix el bundle'
        },
        'set-tone': {
          body: "A partir d'ara respon en [tone, e.g. blunt and short]. Mantén el codi i els commits en anglès.",
          title: 'Estableix el to'
        },
        'set-format': {
          body: 'Respon primer amb el resultat i després com a molt tres línies de suport. Sense preàmbul ni resum al final.',
          title: 'Estableix el format de resposta'
        },
        'define-boundaries': {
          body: 'Recorda aquestes regles per a aquest projecte: sempre [do this], mai [do that]. Aplica-les sense tornar a preguntar.',
          title: 'Defineix el què sí i el què no'
        },
        'remember-context': {
          body: 'Desa això com a context durable: [fact]. Fes-lo servir en sessions futures sense preguntar.',
          title: 'Recorda aquest context'
        },
        'explain-my-style': {
          body: 'Llegeix els meus últims missatges i descriu el meu estil de treball en cinc punts, després digues què hauries de canviar per adaptar-te-hi.',
          title: 'Llegeix el meu estil'
        },
        'release-checklist': {
          body: "Escriu la llista de comprovació del llançament per a [version]: què està verificat, què s'envia, què s'anuncia i el disparador de rollback.",
          title: 'Llista de comprovació del llançament'
        },
        'migration-plan': {
          body: 'Escriu el pla de migració per a [change]: ordre dels passos, què es pot executar dues vegades de manera segura i com verificar cada etapa.',
          title: 'Pla de migració'
        },
        'test-plan': {
          body: 'Escriu el pla de proves per a [feature]: els casos que importen, una prova per cas i quin escriuries primer.',
          title: 'Pla de proves'
        },
        'risk-register': {
          body: 'Llista els riscos de [plan] amb probabilitat, impacte i el senyal primerenc més barat per a cadascun.',
          title: 'Registre de riscos'
        },
        'rollback-plan': {
          body: "Escriu el pla de rollback per a [change]: passos exactes per tirar enrere, quines dades s'han de conservar i com demostrar que el rollback ha funcionat.",
          title: 'Pla de rollback'
        },
        'debug-repro': {
          body: 'Construeix la reproducció més petita de [bug] i mostra-la fallant. Cap correcció abans que la reproducció sigui fiable.',
          title: 'Construeix una reproducció'
        },
        'read-stacktrace': {
          body: 'Llegeix aquesta traça de pila, anomena el primer marc que és nostre i digues en quin estat estava el codi en aquell punt.',
          title: 'Llegeix la traça de pila'
        },
        'flaky-test': {
          body: "Esbrina per què [test] és inestable: és el moment, l'estat compartit o l'entorn? Informa de les evidències i després corregeix la causa.",
          title: 'Domina una prova inestable'
        },
        'env-diff': {
          body: "Compara l'entorn on [thing] funciona amb aquell on falla: versions, rutes, variables d'entorn, permisos.",
          title: 'Compara entorns'
        },
        'recover-state': {
          body: "Aquest estat està trencat: [symptom]. Determina què encara és intacte, fes-ne una còpia de seguretat i després repara'l amb un pas verificable cada vegada.",
          title: 'Recupera un estat trencat'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agents',
    background: count => `${count} En segon pla`,
    subagents: count => `${count} Subagent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Tasques ${done}/${total}`,
    running: 'En execució',
    stop: 'Atura',
    dismiss: 'Descarta',
    exit: code => `surt ${code}`,
    coding: {
      title: 'Arbre de treball',
      noBranch: 'Sense branca',
      detached: 'desprès',
      clean: 'Netejar',
      changed: count => `${count} modificats`,
      ahead: count => `${count} per davant`,
      behind: count => `${count} per darrere`,
      review: 'Revisar',
      close: 'Tancar',
      openChanges: 'Obre els canvis',
      openFile: 'Obre el fitxer',
      stage: 'Prepara',
      unstage: 'Desprepara',
      stageAll: 'Prepara-ho tot',
      viewAsTree: 'Mostra com a arbre',
      viewAsList: 'Mostra com a llista',
      revert: 'Reverteix',
      revertAll: 'Reverteix-ho tot',
      revertConfirm:
        "Descarta els canvis d'aquest fitxer i restaura'l a l'estat confirmat? Aquesta acció no es pot desfer.",
      revertAllConfirm:
        "Descarta tots els canvis i restaura els fitxers a l'estat confirmat? Aquesta acció no es pot desfer.",
      staged: 'Preparat',
      noChanges: 'No hi ha canvis',
      notRepo: 'No és un repositori git',
      noDiff: 'No hi ha cap diferència per mostrar',
      scopeUncommitted: 'No confirmat',
      scopeBranch: 'Branca',
      scopeLastTurn: 'Últim pas',
      commit: 'Confirmar',
      commitAndPush: 'Confirmar i pujar',
      commitPlaceholder: 'Missatge (⌘↵ per confirmar)',
      generateCommitMessage: 'Generar missatge de confirmació',
      stopGenerating: 'Aturar generació',
      createPr: 'Crear PR',
      openPr: 'Obrir PR',
      ghMissing: 'Instal·la el GitHub CLI (gh) i inicia sessió per obrir PRs',
      agentShip: "Demana a OpenAmer d'obrir PR",
      agentShipPrompt:
        "Revisa els canvis actuals, confirma'ls amb un missatge de commit convencional clar, puja la branca i obre una sol·licitud de fusió.",
      newBranch: 'Nova branca',
      branchOffFrom: base => `Branca nova a partir de ${base}`,
      switchTo: branch => `Canvia a ${branch}`,
      switchFailed: branch => `No s'ha pogut canviar a ${branch}`,
      worktrees: 'Arbres de treball'
    }
  },
  updates: {
    stages: {
      idle: 'Preparant…',
      prepare: 'Preparant…',
      fetch: 'Descarregant…',
      pull: 'Apropant…',
      pydeps: 'Finalitzant…',
      update: 'Actualitzant OpenAmer…',
      rebuild: "Recompilant l'aplicació d'escriptori…",
      restart: 'Reiniciant OpenAmer…',
      done: 'Actualització completada',
      manual: 'Actualitza des del terminal',
      guiSkew: "Actualitza l'aplicació d'escriptori",
      error: 'Actualització en pausa'
    },
    checking: "S'està cercant actualitzacions…",
    checkFailedTitle: "No s'ha pogut comprovar si hi ha actualitzacions",
    tryAgain: 'Torna-ho a provar',
    notAvailableTitle: 'No hi ha cap actualització disponible',
    unsupportedMessage: "Aquesta versió d'OpenAmer no es pot actualitzar des de l'aplicació.",
    connectionRetry: 'Comprova la connexió i torna-ho a provar.',
    latestBody: 'Esteu executant la versió més recent.',
    latestBodyBackend: 'El backend executa la versió més recent.',
    allSetTitle: 'Tot a punt',
    availableTitle: 'Hi ha una actualització nova disponible',
    availableBody: "Una versió nova d'OpenAmer està a punt per instal·lar-se.",
    availableTitleBackend: 'Hi ha una actualització del backend',
    availableBodyBackend: 'Una versió més recent del backend OpenAmer connectat està a punt per instal·lar-se.',
    availableBodyNoChangelog:
      "Una versió més recent està a punt. Les notes de la versió no estan disponibles per a aquest tipus d'instal·lació.",
    updateNow: 'Actualitza ara',
    maybeLater: 'Potser més tard',
    moreChanges: count => `+ ${count} canvi${count === 1 ? '' : 's'} més inclòs.`,
    manualTitle: 'Actualitza des del terminal',
    manualBody:
      'Heu instal·lat OpenAmer des de la línia d’ordres, així que les actualitzacions també s’executen allí. Enganxeu això al terminal:',
    manualPickedUp: 'OpenAmer agafarà la nova versió la pròxima vegada que l’obriu.',
    guiSkewTitle: 'Actualitza l’aplicació d’escriptori',
    guiSkewBody:
      'El backend s’ha actualitzat, però aquest paquet de l’aplicació d’escriptori no ha canviat. Actualitzeu o reinstal·leu l’aplicació d’escriptori OpenAmer (el vostre AppImage / .deb / .rpm) perquè coincideixi.',
    copy: 'Copiar',
    copied: 'Copiat',
    done: 'Fet',
    applyingBody:
      'L’actualitzador d’OpenAmer es fa càrrec de l’actualització en la seva pròpia finestra i torna a obrir OpenAmer automàticament quan acaba. No obriu OpenAmer vosaltres mateixos mentre s’actualitza.',
    applyingBodyBackend:
      'El backend remot està aplicant l’actualització i es reiniciarà. OpenAmer es reconnectarà automàticament quan torni a estar disponible.',
    applyingClose: 'Aquesta finestra es tancarà mentre es duri l’actualització i després OpenAmer s’obrirà sol.',
    errorTitle: 'L’actualització no s’ha completat',
    errorBody: 'No passa res: no s’ha perdut res. Podeu-ho provar de nou ara.',
    notNow: 'Ara no',
    applyStatus: {
      preparing: 'Actualitzant el backend…',
      pulling: 'Backend en actualització…',
      restarting: 'Reiniciant el backend per carregar l’actualització…',
      notAvailable: 'No hi ha cap actualització disponible per a aquest backend.',
      failed: 'Ha fallat l’actualització del backend.',
      noReturn:
        'El backend no va tornar a estar en línia. Pot ser que l’actualització no s’hagi completat — comproveu l’host del backend.'
    },
    appErrors: {
      updateLocked:
        'Actualització cancel·lada: una altra finestra d’OpenAmer o un terminal on s’executa openamer manté aquesta instal·lació oberta. Tanqueu-la i torneu-ho a provar.',
      updateFailed: 'L’actualització no s’ha completat. No passa res: no s’ha perdut res. Ja podeu tornar-ho a provar.'
    }
  },
  install: {
    stageStates: {
      pending: 'Pendent',
      running: 'S’està instal·lant',
      succeeded: 'Fet',
      skipped: 'Omesa',
      failed: 'Ha fallat'
    },
    oneTimeTitle: 'OpenAmer necessita una instal·lació única',
    unsupportedDesc: platform =>
      `La instal·lació automàtica en iniciar per primer cop encara no està disponible a ${platform}. Obre el Terminal i executa l'ordre següent; després, torna a iniciar l'aplicació. En els inicis posteriors s'ometrà aquest pas.`,
    installCommand: 'Ordre d’instal·lació',
    copyCommand: 'Copiar l’ordre',
    viewDocs: 'Veure la documentació d’instal·lació',
    installTo: 'S’instal·larà a',
    retryAfterRun: 'Ja l’he executat -- torneu-ho a provar',
    setupChoiceTitle: 'Configureu OpenAmer Desktop',
    setupChoiceDesc:
      'Connecteu aquesta aplicació a una passarel·la OpenAmer que ja executeu o instal·leu OpenAmer localment en aquest ordinador.',
    connectExistingTitle: 'Connecta’t a l’OpenAmer existent',
    connectExistingShort: 'Connecta l’existent',
    connectExistingDesc:
      'Utilitzeu un backend remot amb un token de sessió o iniciare la sessió al navegador. No s’iniciarà cap instal·lació local.',
    installLocalTitle: 'Instal·la OpenAmer localment',
    installLocalDesc: 'Baixa OpenAmer, crea el seu entorn Python i executa el backend en aquest ordinador.',
    localStartUnavailable:
      "No s'ha pogut iniciar la instal·lació local. Reinicia OpenAmer Desktop i torna-ho a provar.",
    remoteSetupTitle: "Connecta a l'OpenAmer existent",
    remoteSetupDesc:
      "Introdueix l'URL de la passarel·la. OpenAmer Desktop detectarà si necessita un token o l'inici de sessió al navegador.",
    remoteUrlTitle: 'URL de la passarel·la',
    remoteUrlDesc: "Utilitza l'URL base de la passarel·la d'OpenAmer, incloent-hi https:// quan sigui remota.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: "Detectant l'autenticació de la passarel·la...",
    probeError: "No s'ha pogut connectar amb aquesta passarel·la d'OpenAmer.",
    identityProvider: "el vostre proveïdor d'identitat",
    authTitle: 'Autenticació',
    authNeedsOauth: provider => `Inicia la sessió amb ${provider} abans de provar aquesta passarel·la.`,
    authSignedIn: "S'ha completat l'inici de sessió al navegador.",
    connected: 'Connectat',
    signIn: 'Inicia la sessió',
    signInWith: provider => `Inicia la sessió amb ${provider}`,
    enterUrlFirst: "Introduïu primer l'URL de la passarel·la.",
    signInIncomplete: "La finestra d'inici de sessió s'ha tancat abans de completar l'autenticació.",
    tokenTitle: 'Token de sessió',
    tokenDesc: 'Enganxeu el token de sessió del fitxer .env de la passarel·la remota.',
    pasteSessionToken: 'Enganxeu el token de sessió',
    incompleteSignInTest: 'Inicieu la sessió abans de provar aquesta passarel·la protegida per OAuth.',
    incompleteTokenTest: 'Introdueix un token de sessió abans de provar aquesta passarel·la.',
    testConnection: 'Prova la connexió',
    testSucceeded: (baseUrl, version) => `Connectat a ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Aplica i reconnecta',
    backToSetup: 'Enrere',
    failedTitle: 'Instal·lació fallida',
    settingUpTitle: "Configurant l'Agent OpenAmer",
    finishingTitle: 'Acabant',
    failedDesc:
      "Un dels passos d'instal·lació ha fallat. A Windows, això pot passar si una altra instància de l'OpenAmer CLI o de l'escriptori està en execució. Atura qualsevol instància d'OpenAmer en execució i torna a provar. Consulta els detalls a sota o el registre de l'escriptori per a la transcripció completa.",
    activeDesc:
      "Aquesta és una configuració única. L'instal·lador d'OpenAmer està descarregant dependències i configurant la teva màquina. Les llançaments posteriors ometran aquest pas.",
    progress: (completed, total) => `${completed} de ${total} passos completats`,
    currentStage: stage => ` -- ara: ${stage}`,
    fetchingManifest: "Obtenint el manifest de l'instal·lador...",
    error: 'Error',
    hideOutput: "Amagar la sortida de l'instal·lador",
    showOutput: "Mostrar la sortida de l'instal·lador",
    lines: count => `${count} línia${count === 1 ? '' : 's'}`,
    noOutput: 'Encara no hi ha sortida.',
    cancelling: "S'està cancel·lant...",
    cancelInstall: 'Cancel·la la instal·lació',
    transcriptSaved: 'Transcripció completa desada a',
    copiedOutput: 'Copiat!',
    copyOutput: 'Copiar sortida',
    reloadRetry: 'Recarregar i reintentar'
  },
  onboarding: {
    headerTitle: 'Us posarem en marxa amb OpenAmer Agent',
    headerDesc: "Connecteu un proveïdor de models per començar a xatejar. La majoria d'opcions són a un clic.",
    preparingInstall: "OpenAmer està acabant la instal·lació. Normalment triga menys d'un minut la primera vegada.",
    starting: 'Iniciant OpenAmer…',
    lookingUpProviders: 'Buscant proveïdors...',
    collapse: 'Contraure',
    otherProviders: 'Altres proveïdors',
    haveApiKey: 'Tinc una clau API',
    chooseLater: 'Triaré un proveïdor més tard',
    recommended: 'Recomanat',
    connected: 'Connectat',
    featuredPitch: "Una subscripció, més de 300 models d'avantguarda: la manera recomanada d'executar OpenAmer",
    fireworksPitch: "API directa de models: models d'avantguarda allotjats per Fireworks",
    openRouterPitch: 'Una clau, centenars de models: una opció predeterminada sòlida',
    apiKeyOptions: {
      fireworks: {
        short: 'API directa de models',
        description: 'Accés directe als models allotjats per Fireworks AI.'
      },
      openrouter: {
        short: 'una clau, molts models',
        description:
          'Allotja centenars de models amb una sola clau. Bona opció predeterminada per a noves instal·lacions.'
      },
      openai: {
        short: 'Models de classe GPT',
        description: "Accés directe als models d'OpenAI."
      },
      gemini: {
        short: 'Models Gemini',
        description: 'Accés directe als models Google Gemini.'
      },
      xai: {
        short: 'Models Grok',
        description: 'Accés directe als models xAI Grok.'
      },
      local: {
        short: 'autoallotjat',
        description:
          'Apunta OpenAmer a un endpoint local o autoallotjat compatible amb OpenAI (vLLM, llama.cpp, Ollama, etc.).'
      }
    },
    backToSignIn: 'Torna a iniciar la sessió',
    getKey: 'Obtén una clau',
    replaceCurrent: 'Substitueix el valor actual',
    pasteApiKey: 'Enganxa la clau API',
    localApiKeyPlaceholder: 'Clau API (opcional — només si el teu endpoint en requereix una)',
    couldNotSave: "No s'ha pogut desar la credencial.",
    connecting: "S'està connectant",
    update: 'Actualitza',
    flowSubtitles: {
      pkce: 'Obre el navegador per iniciar la sessió i continua aquí',
      device_code: 'Obre una pàgina de verificació al navegador — OpenAmer es connecta automàticament',
      external: 'Inicia la sessió una vegada al terminal i torna per xatejar'
    },
    startingSignIn: provider => `S'està iniciant la sessió amb ${provider}...`,
    verifyingCode: provider => `S'està verificant el teu codi amb ${provider}...`,
    connectedProvider: provider => `${provider} connectat`,
    connectedPicking: provider => `${provider} connectat. S'està triant un model predeterminat...`,
    signInFailed: "Ha fallat l'inici de sessió. Torna-ho a provar.",
    pickDifferentProvider: 'Tria un altre proveïdor',
    signInWith: provider => `Inicia la sessió amb ${provider}`,
    openedBrowser: provider => `Hem obert ${provider} al navegador.`,
    authorizeThere: 'Autoritza OpenAmer allà.',
    copyAuthCode: "Copia el codi d'autorització i enganxa'l a sota.",
    pasteAuthCode: "Enganxa el codi d'autorització",
    reopenAuthPage: "Torna a obrir la pàgina d'autorització",
    autoBrowser: provider =>
      `Hem obert ${provider} al navegador. Autoritza-hi OpenAmer i et connectaràs automàticament, sense haver de copiar ni enganxar res.`,
    reopenSignInPage: "Torna a obrir la pàgina d'inici de sessió",
    waitingAuthorize: 'Esperant que autoritzis...',
    externalPending: provider =>
      `${provider} inicia la sessió amb la seva pròpia CLI. Executa aquesta ordre en un terminal, torna aquí i tria «Ja he iniciat la sessió»:`,
    signedIn: 'He iniciat sessió',
    deviceCodeOpened: provider => `Hem obert ${provider} al navegador. Introdueix-hi aquest codi:`,
    reopenVerification: 'Torna a obrir la pàgina de verificació',
    copy: 'Copia',
    defaultModel: 'Model per defecte',
    freeTier: 'Nivell gratuït',
    pro: 'Professional',
    free: 'Gratuït',
    price: (input, output) => `${input} d'entrada / ${output} de sortida per milió de tòkens`,
    change: 'Canvia',
    startChatting: 'Comença',
    docs: provider => `Documentació de ${provider}`
  },
  modelPicker: {
    title: 'Canvia model',
    current: 'actual:',
    unknown: '(desconegut)',
    search: 'Filtra proveïdors i models...',
    noModels: "No s'han trobat models.",
    addProvider: 'Afegeix proveïdor',
    loadFailed: "No s'han carregat els models",
    noAuthenticatedProviders: 'No hi ha proveïdors autenticats.',
    pro: 'Professional',
    proNeedsSubscription: "Els models Pro necessiten una subscripció pagada d'OpenAmer.",
    free: 'Gratuït',
    freeTier: 'Nivell gratuït',
    priceTitle: "Preu d'entrada/sortida per milió de tokens",
    wasPrice: 'va'
  },
  modelVisibility: {
    title: 'Models',
    search: 'Cerca models',
    noAuthenticatedProviders: 'No hi ha proveïdors autenticats.',
    addProvider: 'Afegeix proveïdor…'
  },
  shell: {
    windowControls: 'Controls de finestra',
    paneControls: 'Controls de panell',
    appControls: "Controls de l'aplicació",
    modelMenu: {
      search: 'Cerca models',
      noModels: "No s'han trobat models",
      editModels: 'Edita models…',
      refreshModels: 'Actualitza models',
      fast: 'Ràpid'
    },
    modelOptions: {
      noOptions: 'No hi ha opcions per a aquest model',
      options: 'Opcions',
      thinking: 'Pensant',
      fast: 'Ràpid',
      effort: 'Esforç',
      minimal: 'Mínim',
      low: 'Baix',
      medium: 'Mitjà',
      high: 'Alt',
      xhigh: 'Molt alt',
      max: 'Màx',
      ultra: 'Ultra',
      updateFailed: "Actualització de l'opció del model fallida",
      fastFailed: 'Actualització del mode ràpid fallida'
    },
    gatewayMenu: {
      gateway: 'Passarel·la',
      connected: 'Connectat',
      connecting: 'Connectant',
      offline: 'Fora de línia',
      inferenceReady: 'Inferència llesta',
      inferenceNotReady: 'Inferència no llesta',
      checkingInference: 'Comprovant inferència',
      disconnected: 'Desconnectat',
      openSystem: 'Obre el panell del sistema',
      connection: label => `Connexió: ${label}`,
      recentActivity: 'Activitat recent',
      viewAllLogs: 'Veure tots els registres →',
      messagingPlatforms: 'Plataformes de missatgeria'
    },
    approvalMode: {
      title: "Mode d'aprovació",
      ariaLabel: mode => `Mode d'aprovació: ${mode}`,
      manual: 'Manual',
      manualDescription: "Pregunta abans d'accions que requereixen aprovació",
      smart: 'Intelligent',
      smartDescription: 'Avaluar automàticament accions i preguntar quan sigui necessari',
      off: 'Apagat',
      offDescription: 'Executa sense demanar aprovació'
    },
    statusbar: {
      unknown: 'desconegut',
      restart: 'reinicia',
      update: 'actualitza',
      updateInProgress: 'Actualització en curs',
      commitsBehind: (count, branch) => `${count} canvi${count === 1 ? '' : 's'} per darrere de ${branch}`,
      desktopVersion: version => `OpenAmer d'escriptori v${version}`,
      backendVersion: version => `Servei intern v${version}`,
      clientLabel: version => `client v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Remot: ${host}`,
      connectionCloud: host => `Núvol: ${host}`,
      connectionCloudTooltip: host => `Connectat a OpenAmer Cloud a ${host} · fes clic per gestionar`,
      connectionSshTooltip: host => `Connectat per SSH a ${host} · fes clic per gestionar`,
      connectionRemoteTooltip: host => `Connectat al backend remot ${host} · fes clic per gestionar`,
      backendLabel: version => `servidor v${version}`,
      commit: sha => `confirmació ${sha}`,
      branch: branch => `branca ${branch}`,
      closeCommandCenter: 'Tanca el Centre de Comandes',
      openCommandCenter: 'Obre el Centre de Comandes',
      showTerminal: 'Mostra el terminal',
      hideTerminal: 'Amaga el terminal',
      gateway: 'Passarel·la',
      gatewayReady: 'preparat',
      gatewayNeedsSetup: 'necessita configuració',
      gatewayChecking: 'comprovant',
      gatewayConnecting: 'connectant',
      gatewayOffline: 'fora de línia',
      gatewayRestarting: 'reiniciant…',
      gatewayTitle: "Estat de la passarel·la d'inferència OpenAmer",
      agents: 'Agents',
      closeAgents: 'Tanca agents',
      openAgents: 'Obre agents',
      subagents: count => `${count} subagent${count === 1 ? '' : 's'}`,
      failed: count => `${count} amb errors`,
      running: count => `${count} en execució`,
      cron: 'Tasques programades',
      openCron: 'Obre tasques cron',
      webhooks: 'Crides de retorn web',
      openWebhooks: 'Obre webhooks',
      starmap: 'Gràfic de memòria',
      openStarmap: 'Obre el gràfic de memòria',
      turnRunning: 'En execució',
      currentTurnElapsed: 'Temps transcorregut del torn actual',
      contextUsage: 'Ús del context',
      contextUsagePanel: {
        categories: {
          conversation: 'Conversació',
          mcp: 'MCP',
          memory: 'Memòria',
          rules: 'Regles',
          skills: 'Habilitats',
          subagent_definitions: 'Definicions de subagents',
          system_prompt: 'Missatge del sistema',
          tool_definitions: "Definicions d'eines"
        },
        empty: 'Encara no hi ha dades de context',
        loading: 'Carregant desglossament…',
        percentFull: percent => `${percent}% ple`,
        title: 'Ús del context',
        tokenSummary: (used, max) => `${used} / ${max} testimonis`
      },
      openContextUsage: "Desglossament d'ús de context obert",
      session: 'Sessió',
      runtimeSessionElapsed: 'Temps transcorregut de la sessió',
      yoloOn:
        'YOLO activat — aprovació automàtica de comandes perilloses. Fes clic per desactivar. Shift+click commuta globalment.',
      yoloOff:
        'YOLO desactivat — fes clic per aprovar automàticament comandes perilloses. Shift+click commuta globalment.',
      modelNone: 'cap',
      noModel: 'sense model',
      switchModel: 'Canvia model',
      openModelPicker: 'Obre el selector de models',
      modelPinned: 'Fixat per tu; els nous xats usen això en lloc de la configuració per defecte',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Barra lateral dreta',
    panelsAria: 'Panells de la barra lateral dreta',
    files: 'Sistema de fitxers',
    terminal: 'Terminal',
    noFolderSelected: 'Cap carpeta seleccionada',
    changeCwdTitle: 'Canvia el directori de treball',
    remotePickerTitle: 'Tria una carpeta remota',
    remotePickerDescription: 'Explora carpetes al backend connectat.',
    remotePickerSelect: 'Selecciona carpeta',
    folderTip: cwd => `${cwd} — fes clic per canviar de carpeta`,
    openFolder: 'Obre carpeta',
    refreshTree: "Actualitza l'arbre",
    collapseAll: 'Redueix totes les carpetes',
    previewUnavailable: 'Previsualització no disponible',
    couldNotPreview: path => `No s'ha pogut previsualitzar ${path}`,
    noProjectTitle: 'Cap projecte',
    noProjectBody: 'Obre un projecte per explorar els seus fitxers i revisar els canvis.',
    noProjectOpen: 'Cap projecte obert',
    noDiffs: 'Cap diferència',
    unreadableTitle: 'No llegible',
    unreadableBody: error => `No s'ha pogut llegir aquesta carpeta (${error}).`,
    emptyTitle: 'Buit',
    emptyBody: 'Aquest directori està buit.',
    treeErrorTitle: "Error de l'arbre",
    treeErrorBody: "L'arbre de fitxers ha trobat un error en renderitzar aquest directori.",
    tryAgain: 'Reintenta',
    loadingTree: "Carregant l'arbre de fitxers",
    loadingFiles: 'Carregant fitxers',
    terminalHide: 'Amagar terminal',
    terminalsAria: 'Terminols',
    terminalNew: 'Nou terminal',
    terminalCloseOthers: 'Tanca els altres',
    terminalCloseAll: 'Tanca-ho tot',
    addToChat: 'Afegeix a la conversa'
  },
  preview: {
    tab: 'Previsualitza',
    closeTab: label => `Tanca ${label}`,
    closeOthers: 'Tanca els altres',
    closeToRight: 'Tanca a la dreta',
    closeAll: 'Tanca-ho tot',
    closePane: 'Tanca la vista prèvia',
    loading: 'Carregant la previsualització',
    unavailable: 'Previsualització no disponible',
    opening: 'Obertura...',
    hide: 'Amaga',
    openPreview: 'Obre la previsualització',
    openInBrowser: 'Obre al navegador',
    linkHint: '⌘/Ctrl-clic per a la pestanya de previsualització',
    sourceLineTitle: 'Clic per seleccionar · clic + Majúscules per ampliar · arrossega al compositor',
    source: 'ORIGEN',
    renderedPreview: 'PREVISIÓ',
    diff: 'DIFERÈNCIA',
    unknownSize: 'mida desconeguda',
    binaryTitle: 'Això sembla un fitxer binari',
    binaryBody: label => `Previsualitzant ${label} pot mostrar text il·legible.`,
    largeTitle: 'Aquest fitxer és gran',
    largeBody: (label, size) => `${label} ocupa ${size}. OpenAmer només mostrarà els primers 512 KB.`,
    previewAnyway: 'Mostra la previsualització igualment',
    truncated: 'Mostrant els primers 512 KB.',
    noInlineTitle: 'Cap previsualització inserida',
    noInlineBody: mimeType => `${mimeType || 'This file type'} encara es pot adjuntar com a context.`,
    edit: 'Edita',
    editing: 'Editant',
    unsavedChanges: 'Canvis sense desar',
    saveFailed: message => `No s'ha pogut desar: ${message}`,
    diskChangedTitle: 'El fitxer ha canviat al disc',
    diskChangedBody:
      'Aquest fitxer ha canviat des que el vas obrir. El vols sobreescriure amb la teva versió o descartar les edicions i tornar-lo a carregar?',
    overwrite: 'Sobreescriu',
    discardReload: 'Descarta i torna a carregar',
    console: {
      deselect: "Deselecciona l'entrada",
      select: "Selecciona l'entrada",
      copyFailed: "No s'ha pogut copiar la sortida de la consola",
      copyEntry: 'Copia aquesta entrada',
      sendEntry: 'Envia aquesta entrada al xat',
      messages: count => `${count} missatges de la consola`,
      resize: 'Redimensiona la consola de previsualització',
      title: 'Consola de previsualització',
      selected: count => `${count} seleccionats`,
      sendToChat: 'Envia al xat',
      copySelected: 'Copia la selecció al porta-retalls',
      copyAll: 'Copia-ho tot al porta-retalls',
      copy: 'Copia',
      clear: 'Esborra',
      empty: 'Encara no hi ha missatges a la consola.',
      promptHeader: 'Consola de previsualització:',
      sentTitle: 'Enviat al xat',
      sentMessage: count => `S'han afegit ${count} entrades de registre al redactor${count === 1 ? 'y' : 'ies'}`
    },
    web: {
      appFailedToBoot: "No s'ha pogut iniciar la previsualització de l'aplicació",
      serverNotFound: 'Servidor no trobat',
      failedToLoad: "No s'ha pogut carregar la previsualització",
      tryAgain: 'Torna-ho a provar',
      restarting: "OpenAmer s'està reiniciant...",
      askRestart: 'Demana a OpenAmer que reiniciï el servidor',
      lookingRestart: taskId => `OpenAmer està buscant un servidor de previsualització per reiniciar (${taskId})`,
      restartingTitle: "S'està reiniciant el servidor de previsualització",
      restartingMessage:
        'OpenAmer treballa en segon pla. Consulta la consola de previsualització per veure el progrés.',
      startRestartFailed: message => `No s'ha pogut iniciar el reinici del servidor: ${message}`,
      restartFailed: "No s'ha pogut reiniciar el servidor",
      hideConsole: 'Amaga la consola de previsualització',
      showConsole: 'Mostra la consola de previsualització',
      hideDevTools: 'Amaga les eines de desenvolupament de la previsualització',
      openDevTools: 'Obre les eines de desenvolupament de la previsualització',
      finishedRestarting: message =>
        `OpenAmer ha acabat de reiniciar el servidor de previsualització${message ? `: ${message}` : ''}`,
      failedRestarting: message => `El reinici del servidor ha fallat: ${message}`,
      unknownError: 'error desconegut',
      restartedTitle: 'Servidor de previsualització reiniciat',
      reloadingNow: "S'està recarregant la previsualització.",
      restartFailedTitle: "No s'ha pogut reiniciar la previsualització",
      restartFailedMessage: 'OpenAmer no ha pogut reiniciar el servidor.',
      stillWorking:
        "OpenAmer encara treballa, però encara no ha arribat cap resultat del reinici. Pot ser que l'ordre del servidor s'estigui executant en primer pla.",
      workspaceReloading: "L'espai de treball ha canviat; es recarrega la previsualització",
      fileChanged: url => `Fitxer canviat, recarregant la previsualització: ${url}`,
      filesChanged: (count, url) => `${count} canvis al fitxer, es torna a carregar la previsualització: ${url}`,
      watchFailed: message => `No s'ha pogut observar el fitxer de previsualització: ${message}`,
      moduleMimeDescription:
        'Els scripts de mòduls se serveixen amb el tipus MIME incorrecte. Això sol indicar que un servidor de fitxers està servint una aplicació Vite/React en lloc del servidor de desenvolupament del projecte.',
      loadFailedConsole: (code, message) => `La càrrega ha fallat${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: "No s'ha pogut accedir a la pàgina de previsualització.",
      openTarget: url => `Obre ${url}`,
      fallbackTitle: 'Previsualització'
    }
  },
  zones: {
    showHeader: 'Mostra la capçalera',
    hideHeader: 'Amaga la capçalera',
    minimize: 'Minimitza',
    restore: 'Restaura',
    closeRunningTitle: 'Vols tancar la pestanya en execució?',
    closeRunningBody:
      'Aquest xat encara funciona (o espera la vostra entrada). Si tanqueu la pestanya, quedarà oculta: la sessió conserva el progrés i es pot tornar a obrir des de la barra lateral.',
    closeRunningConfirm: 'Tanca la pestanya',
    closeOthers: 'Tanca les altres',
    closeToRight: 'Tanca les pestanyes de la dreta',
    closeAll: 'Tanca-les totes',
    newSessionTab: 'Nova pestanya de sessió',
    split: dir => `Divideix ${dir}`,
    move: dir => `Mou ${dir}`,
    dirUp: 'amunt',
    dirDown: 'avall',
    dirLeft: 'esquerra',
    dirRight: 'dreta',
    pluginDisabled: pluginId => `Connector "${pluginId}" desactivat`,
    pluginDisabledBody: 'Torneu-lo a activar a Configuració → Connectors per recuperar el panell.',
    missingPane: paneId => `pestanya perduda: ${paneId}`,
    editTitle: 'Disposicions',
    editHint: 'Trieu una disposició o arrossegueu els panells entre zones. Feu clic dret a una zona per dividir-la.',
    reset: 'Restableix',
    templates: 'Plantilles',
    custom: 'Personalitzat',
    newGridLayout: 'Nova disposició de quadrícula',
    saveCurrentAs: 'Desa la disposició actual com a plantilla',
    nameLayoutPlaceholder: 'Anomena aquesta disposició…',
    deletePreset: name => `Elimina ${name}`,
    zoneEditorTitle: 'Editor de zones',
    editorHintPre: 'feu clic per dividir ·',
    editorHintPost:
      'gira la línia · arrossegueu per les zones per fusionar-les · arrossegueu les vores compartides per redimensionar-les',
    templateColumns: 'Columnes',
    templateRows: 'Files',
    templateGrid: 'Quadrícula',
    templatePriority: 'Prioritat',
    zoneTag: index => `Zona ${index}`,
    mergeZones: count => `Fusiona ${count} zones`,
    customZoneName: count => `Zona ${count} personalitzada`,
    layoutNamePlaceholder: fallback => `Nom del disseny (${fallback})`,
    saveApply: 'Desa i aplica',
    notExpressible: "aquesta disposició s'encaixa (molineta) — encara no es pot expressar com a divisions anidades",
    zoneCount: count => `Zones de ${count}`
  },
  assistant: {
    thread: {
      loadingSession: "S'està carregant la sessió",
      showEarlier: 'Mostra els missatges anteriors',
      loadingResponse: 'OpenAmer està carregant una resposta',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Pensant',
      today: time => `Avui, ${time}`,
      yesterday: time => `Ahir, ${time}`,
      copy: 'Copia',
      refresh: 'Actualitza',
      moreActions: 'Més accions',
      branchNewChat: 'Comença una branca al xat nou',
      dismissError: "Descarta l'error",
      readAloudFailed: 'La lectura en veu alta ha fallat',
      preparingAudio: "Preparant l'àudio...",
      stopReading: 'Atura la lectura',
      readAloud: 'Llegeix en veu alta',
      editMessage: 'Edita el missatge',
      expandMessage: 'Expandeix el missatge',
      scrollToBottom: "Desplaça't fins al final",
      stop: 'Atura',
      restorePrevious: 'Restaura el punt de control anterior',
      restoreCheckpoint: 'Restaura el punt de control',
      restoreFromHere: "Restaura el punt de control — torna a executar des d'aquesta indicació",
      restoreTitle: 'Voleu restaurar aquest punt de control?',
      restoreBody:
        "Tot el que hi ha després d'aquesta indicació s'elimina de la conversa, i la indicació es torna a executar des d'aquí.",
      restoreConfirm: 'Restaura i torna a executar',
      restoreNext: 'Restaura el punt de control següent',
      goForward: 'Avança',
      sendEdited: 'Envia el missatge editat',
      attachingFile: 'Adjuntant…'
    },
    approval: {
      gatewayDisconnected: 'La passarel·la OpenAmer no està connectada',
      sendFailed: "No s'ha pogut enviar la resposta d'aprovació",
      run: 'Executa',
      command: 'Ordre',
      moreOptions: "Més opcions d'aprovació",
      allowSession: 'Permet aquesta sessió',
      alwaysAllowMenu: 'Permet sempre…',
      jumpToApproval: 'Cal aprovació',
      reject: 'Rebutja',
      alwaysTitle: 'Vols permetre sempre aquest ordre?',
      alwaysDescription: pattern =>
        `Això afegeix el patró “${pattern}” a la teva llista d'acceptació permanent (~/.openamer/config.yaml). OpenAmer no demanarà més vegades com aquests comandaments — en aquesta sessió o en qualsevol altra.`,
      alwaysAllow: 'Permet sempre'
    },
    clarify: {
      notReady: "La sol·licitud d'aclaració encara no està preparada",
      gatewayDisconnected: 'La passarel·la OpenAmer no està connectada',
      sendFailed: "No s'ha pogut enviar la resposta d'aclaració",
      loadingQuestion: "S'està carregant la pregunta…",
      other: 'Altres (escriu la resposta)',
      placeholder: 'Escriu la resposta…',
      skip: 'Omet',
      skipped: 'Omesa',
      continueLabel: 'Continua',
      lateAnswer: (question, choice) => `Re: "${question}" — la meva resposta: ${choice}`,
      lateAnswerTip: 'Redacta aquesta resposta com a missatge de seguiment',
      lateAnswerHint: 'Aquest sol·licitud ja no espera. Tria una opció per redactar-la com a missatge de seguiment'
    },
    tool: {
      code: 'Codi',
      copyCode: 'Copia codi',
      renderingImage: 'Renderitzant imatge',
      copyOutput: 'Copia sortida',
      copyCommand: 'Copia ordre',
      copyContent: 'Copia contingut',
      copyUrl: 'Copia URL',
      copyResults: 'Copia resultats',
      copyQuery: 'Copia consulta',
      copyFile: 'Copia fitxer',
      copyPath: 'Copia camí',
      outputAlt: "Sortida de l'eina",
      rawResponse: 'Resposta bruta',
      copyActivity: 'Copia activitat',
      recoveredOne: "Recuperat després d'un pas fallat",
      recoveredMany: count => `Recuperat després de ${count} passos fallits`,
      failedOne: 'Un pas ha fallat',
      failedMany: count => `Han fallat ${count} passos`,
      statusRunning: 'En execució',
      statusError: 'Error',
      statusRecovered: 'Recuperat',
      statusDone: 'Fet',
      actions: {
        read: 'Llegit',
        reading: 'Llegint',
        opened: 'Obert',
        opening: 'Obrint',
        failedToOpen: "No s'ha pogut obrir",
        searched: 'Buscat',
        searching: 'Buscant',
        ran: 'Executat',
        running: 'En execució',
        ranCode: 'Codi executat',
        runningCode: 'Scriptant'
      },
      prefixes: {
        browser: 'Navegador',
        web: 'Web'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `En execució ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `En execució ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Element de pàgina clicat',
          pending: "Clicant l'element de pàgina",
          pendingAction: 'Clicant'
        },
        browser_fill: {
          done: 'Camp de formulari omplert',
          pending: 'Omplint camp de formulari',
          pendingAction: 'Omplint'
        },
        browser_navigate: {
          done: 'Pàgina oberta',
          pending: 'Obrint la pàgina',
          pendingAction: 'Obrint'
        },
        browser_snapshot: {
          done: 'Instantània de la pàgina capturada',
          pending: 'Capturant una instantània de la pàgina',
          pendingAction: 'Capturant'
        },
        browser_take_screenshot: {
          done: 'Captura de pantalla capturada',
          pending: 'Capturant la captura de pantalla',
          pendingAction: 'Capturant'
        },
        browser_type: {
          done: 'Text introduït a la pàgina',
          pending: 'Escriure a la pàgina',
          pendingAction: 'Escriure'
        },
        clarify: {
          done: 'Pregunta feta',
          pending: 'Fent una pregunta',
          pendingAction: 'Preguntant'
        },
        cronjob: {
          done: 'Tasca cron',
          pending: 'Planificant una tasca cron',
          pendingAction: 'Planificant'
        },
        edit_file: {
          done: 'Fitxer editat',
          pending: 'Editant el fitxer',
          pendingAction: 'Editant'
        },
        execute_code: {
          done: 'Codi executat',
          pending: 'Creació de scripts',
          pendingAction: 'Creació de scripts'
        },
        image_generate: {
          done: 'Imatge generada',
          pending: 'Generant una imatge',
          pendingAction: 'Generant'
        },
        list_files: {
          done: 'Fitxers llistats',
          pending: 'Llistant fitxers',
          pendingAction: 'Llistant'
        },
        patch: {
          done: 'Parça aplicada al fitxer',
          pending: 'Aplicant una parça al fitxer',
          pendingAction: 'Aplicant una parça'
        },
        read_file: {
          done: 'He llegit el fitxer',
          pending: 'Llegint el fitxer',
          pendingAction: 'Llegint'
        },
        search_files: {
          done: 'He cercat fitxers',
          pending: 'Cercant fitxers',
          pendingAction: 'Cercant'
        },
        session_search_recall: {
          done: "Cercat a l'historial de la sessió",
          pending: "Cercant a l'historial de la sessió",
          pendingAction: 'Cercant'
        },
        terminal: {
          done: 'Ordre executat',
          pending: "Executant l'ordre",
          pendingAction: 'En execució'
        },
        todo: {
          done: 'Tasques actualitzades',
          pending: 'Actualitzant les tasques',
          pendingAction: 'Actualitzant'
        },
        vision_analyze: {
          done: 'Imatge analitzada',
          pending: 'Analitzant la imatge',
          pendingAction: 'Analitzant'
        },
        web_extract: {
          done: 'Pàgina web llegida',
          pending: 'Llegint la pàgina web',
          pendingAction: 'Llegint'
        },
        web_search: {
          done: 'Cercat a la web',
          pending: 'Cercant a la web',
          pendingAction: 'Cercant'
        },
        write_file: {
          done: 'Fitxer editat',
          pending: 'Editant el fitxer',
          pendingAction: 'Edició'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway no està connectat',
    sudoSendFailed: "No s'ha pogut enviar la contrasenya sudo",
    secretSendFailed: "No s'ha pogut enviar el secret",
    sudoTitle: "Contrasenya d'administrador",
    sudoDesc:
      'OpenAmer necessita la teva contrasenya sudo per executar una ordre privilegiada. Es envia només al teu agent local.',
    sudoPlaceholder: 'Contrasenya sudo',
    secretTitle: 'Secret requerit',
    secretDesc: 'OpenAmer necessita una credencial per continuar.',
    secretPlaceholder: 'Valor del secret'
  },
  desktop: {
    audioReadFailed: "No s'ha pogut llegir l'àudio gravat",
    sessionUnavailable: 'Sessió no disponible',
    createSessionFailed: "No s'ha pogut crear una nova sessió",
    promptFailed: 'La sol·licitud ha fallat',
    providerCredentialRequired: "Afegeix una credencial del proveïdor abans d'enviar el teu primer missatge.",
    emptySlashCommand: 'ordre de barra buida',
    desktopCommands: "Ordres d'escriptori",
    skillCommandsAvailable: count => `${count} ordres d'habilitats disponibles.`,
    warningLine: message => `avís: ${message}`,
    yoloArmed: 'YOLO armat per a aquesta xat',
    yoloOff: 'YOLO desactivat',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} per a aquesta sessió`,
    yoloTitle: 'Només vius una vegada',
    yoloToggleFailed: "No s'ha pogut activar ni desactivar YOLO",
    profileStatus: current =>
      `Perfil: ${current}. Fes servir /profile <nom> o el selector «Sessió nova» per iniciar un xat amb un altre perfil.`,
    unknownProfile: 'Perfil desconegut',
    noProfileNamed: (target, available) => `No hi ha cap perfil amb el nom «${target}». Disponibles: ${available}`,
    newChatsProfile: name => `Els xats nous faran servir el perfil ${name}.`,
    setProfileFailed: "No s'ha pogut establir el perfil",
    sttDisabled: 'La conversió de veu a text està desactivada als ajustos.',
    stopFailed: "No s'ha pogut aturar",
    regenerateFailed: "No s'ha pogut regenerar",
    editFailed: "No s'ha pogut editar",
    resumeFailed: "No s'ha pogut reprendre",
    resumeStrandedTitle: "No s'ha pogut carregar aquesta sessió",
    resumeStrandedBody:
      "La connexió amb aquesta sessió ha fallat i s'han esgotat els reintents automàtics. Comprova que la passarel·la estigui en execució i torna-ho a provar.",
    resumeRetry: 'Torna-ho a provar',
    nothingToBranch: 'No hi ha res a bifurcar',
    branchNeedsChat: 'Inicia o reprèn un xat abans de bifurcar-lo.',
    sessionBusy: 'Sessió ocupada',
    branchStopCurrent: 'Atura el torn actual abans de bifurcar aquest xat.',
    branchNoText: 'Aquest missatge no conté text per bifurcar.',
    branchTitle: n => `Esborrany: branca núm. ${n}`,
    branchFailed: "No s'ha pogut bifurcar",
    deleteFailed: "No s'ha pogut suprimir",
    archived: 'Arxivada',
    archiveFailed: "No s'ha pogut arxivar",
    cwdChangeFailed: 'El canvi de directori de treball ha fallat',
    cwdStagedTitle: 'Canvi de directori de treball preparat',
    cwdStagedMessage:
      "Reinicia el backend de l'escriptori per aplicar els canvis del directori de treball a aquesta sessió activa.",
    modelSwitchFailed: 'El canvi de model ha fallat',
    sessionExported: 'Sessió exportada',
    sessionExportFailed: "No s'ha pogut exportar la sessió",
    imageSaved: 'Imatge guardada',
    downloadStarted: 'Baixada iniciada',
    restartToUseSaveImage: 'Reinicia OpenAmer Desktop per utilitzar «Desa la imatge».',
    restartToSaveImages: 'Reinicia OpenAmer Desktop per guardar imatges',
    imageDownloadFailed: 'La baixada de la imatge ha fallat',
    openImage: 'Obre la imatge',
    downloadImage: 'Descarrega la imatge',
    savingImage: "S'està guardant la imatge",
    imagePreviewFailed: 'La previsualització de la imatge ha fallat',
    imageAttach: 'Adjunta imatge',
    imageWriteFailed: "No s'ha pogut escriure la imatge al disc.",
    imageAttachFailed: "No s'ha pogut adjuntar la imatge",
    attachImages: 'Adjunta imatges',
    clipboard: 'Portapapells',
    noClipboardImage: "No s'ha trobat cap imatge al porta-retalls",
    clipboardPasteFailed: "No s'ha pogut enganxar el contingut del porta-retalls",
    dropFiles: 'Arrossega fitxers',
    handoff: {
      pickPlatform: 'Tria un lloc de destinació',
      success: platform => `Transferit a ${platform}. Pots reprendre'l aquí quan vulguis.`,
      systemNote: platform => `↻ Transferit a ${platform} — pots reprendre'l aquí quan vulguis.`,
      failed: error => `La transferència ha fallat: ${error}`,
      timedOut: "S'ha esgotat el temps d'espera del passarel·la. El `openamer gateway` està en execució?"
    }
  },
  errors: {
    genericFailure: 'Alguna cosa ha anat malament',
    boundaryTitle: 'Hi ha hagut un problema a la interfície',
    boundaryDesc: 'La vista ha tingut un error inesperat. Els teus xats i la configuració estan segurs.',
    reloadWindow: 'Recarrega la finestra',
    openLogs: 'Obre els registres'
  },
  ui: {
    search: {
      clear: 'Esborra la cerca'
    },
    pagination: {
      label: 'Paginació',
      previous: 'Anterior',
      previousAria: 'Vés a la pàgina anterior',
      next: 'Següent',
      nextAria: 'Vés a la pàgina següent'
    },
    sidebar: {
      title: 'Barra lateral',
      description: 'Mostra la barra lateral mòbil.',
      toggle: 'Alterna la barra lateral'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          "L'Agent d'OpenAmer està llest.",
          'Què construirem avui?',
          'Comença on vulguis.',
          'El teu espai de treball, a un prompt de distància.',
          'Llest quan tu ho estiguis.'
        ],
        bodies: [
          "Fes una pregunta, enganxa un error o indica'm un repo. Puc llegir codi, executar eines i ajudar-te a llançar el projecte.",
          "Descriu la tasca amb les teves paraules. Triaré les eines adequades, t'explicaré el meu pla i et consultaré abans de fer passos arriscats.",
          'Enganxa una ruta de fitxer, un traceback o una idea general. Investigaré, suggeriré els següents passos i mantindré els canvis reversibles.',
          "Cerca al repo, edita fitxers, executa proves, obre PRs. Digues-me l'objectiu i jo m'encarregaré de la part mecànica.",
          "Escriu una tasca, pregunta o fragment de codi. Recordo la sessió, cito les meves fonts i m'aturaré a preguntar quan no estigui segur."
        ]
      },
      catgirl: {
        headlines: [
          'nya~ en què estem programant?',
          "*s'estira* llest per programar, nya",
          'mrrp! nova sessió oberta',
          'cua alts, urpes guardades',
          'nyaaa~ OpenAmer presentant-se'
        ],
        bodies: [
          "enganxa un fitxer, busca un bug o llança'm un repo. em llençaré sobre les proves que fallin i deixaré diffs nets, nyan~",
          'descriu la tasca. faré el patch, provaré i roncaré sobre el teu PR. compte: mordo les importacions no utilitzades!',
          "dona'm un objectiu i el perseguiré per tot el codi. lectura, edició, execució — tot amb la cua movent-se.",
          'enganxa un error o un pla. depuro com caço: en silenci, a fons i amb algun que altre salt imprevist.',
          "digues la paraula i llegiré els teus fitxers, executaré les teves proves i m'enrotllaré a la teva branca amb un commit net."
        ]
      },
      concise: {
        headlines: ['Llest.', 'Esperant entrada', 'Vés.', 'En espera', 'El teu torn'],
        bodies: [
          'Descriu la tasca. Jo ho faré.',
          'Enganxa codi, errors o un objectiu. Respostes curtes, edicions ràpides.',
          'Pregunta. Llegiré fitxers, executaré proves, llançaré patches. Sense farcit.',
          "Una línia és suficient. M'estendré només quan sigui important.",
          "Comanda, pregunta o ruta de fitxer. Jo m'encarrego de la resta."
        ]
      },
      creative: {
        headlines: [
          'Un repo buit, un cursor esperant',
          'Lienzo net, compilador calent',
          'Fem alguna cosa',
          'Fitxer nou, noves possibilitats',
          'La musa està connectada'
        ],
        bodies: [
          'Què construirem? Enganxa una idea, una funció a mig romper o un somni. Li donaré forma.',
          "Dona'm una espira — una funcionalitat, una refactorització, un prototip salvatge — i ho convertiré en codi que puguis executar.",
          'Descriu la cosa que encara no existeix. Traurei proves, fitxers i APIs per crear un esborrany funcional.',
          'Treu una intenció, no una especificació. Podem prototipar ràpidament, refinar després i reescriure el món als marges.',
          'Digues-me què estàs buscant. Remesclaré exemples, adaptaré fragments de codi i deixaré un commit net.'
        ]
      },
      helpful: {
        headlines: [
          'Ready quan tu ho estiguis',
          'Com et puc ajudar avui?',
          'Comencem',
          'Digues-me què necessites',
          'Hola, sóc OpenAmer'
        ],
        bodies: [
          "Demana'm que obri un repo, executi proves, corregeixi un bug o redacti un PR. Et guiaré per tots els passos.",
          "Indica'm un fitxer, enganxa un error o descriu què estàs construint. Jo m'encarregaré de la resta.",
          'Prova: revisa el meu diff, executa el conjunt de proves o explica aquesta funció. Pregunta el que vulguis sobre el teu codi.',
          'Puc editar fitxers, executar comandes, cercar a la web i guiar-te per bugs complicats. Només descriu la tasca.',
          'Comparteix una ruta de repo o una pregunta per començar. Mantinc els respostes clares i enllaz els fitxers que modifiqui.'
        ]
      },
      hype: {
        headlines: [
          'VAMOSSS! READY PER ENVIAR!',
          'OPENAMER EN LÍNIA. LFG.',
          'Nova sessió, infinites victòries',
          'TOTALMENT CENTRADO',
          'Ready. Molt ready. Massa ready.'
        ],
        bodies: [
          'Enganxa aquest bug, aquest repo, aquesta idea salvatge de funcionalitat - ESTIC EN MODE FOCUS. Diffs nets. Proves verdes. ARA mateix.',
          "Deixa la teva tasca i mira'm cuinar. Fitxers llegits, proves executades, PRs oberts - avui NO perdem, amic.",
          'Treu el bug més complicat que tinguis. Llegiré, patxaré, provaré i faré commit com si la meva vida en depenés. VAMOS.',
          'Descriu la tasca. Passaré volant pels fitxers, aixafaré les proves que fallin i deixaré un commit BRUTAL. Go go go.',
          'Una errata petita o una refactorització gegant - no importa. Avui envio codi net. Digues la tasca i PONGUEMOS-NOS A TREBALLAR.'
        ]
      },
      kawaii: {
        headlines: [
          'holiii! ready per ajudar! (^_^)',
          'openamer-chan és aquí! <3',
          'programem junts!! :3',
          'esperant el teu desig~',
          'ready i feliç! (>.<)'
        ],
        bodies: [
          'enganxa un bug o una ruta de fitxer i ho arreglaré amb molta delicadesa. proves, diffs, PRs - tot amb extra de cura! *sparkle*',
          "digues-me què estàs fent! m'encanten les refactoritzacions, els petits ajudants i els repos grans i espantosos (>w<)",
          "deixa un error, un objectiu o una carpeta sencera. ho netejaré amb molt d'amor i un missatge de commit net!",
          'una tasca a la vegada, feta amb cura! puc executar proves, patxar fitxers i fer que el teu repo torni a ser acollidor <3',
          'digues hola o enganxa un stack trace! cap tasca és massa petita, cap repo massa embolicat. ho desenredarem junts!'
        ]
      },
      noir: {
        headlines: [
          'Un altre repo, una altra nit plujosa',
          'El cursor parpel·la. I jo també.',
          'OpenAmer. Investigador de codi.',
          'Nit tranquil·la, prompt obert',
          'Cap cas és massa petit'
        ],
        bodies: [
          'Digues-me què està trencat. Llegiré els fitxers, buscaré empreintes i deixaré un diff sobre la taula abans del matí.',
          'Teniu un bug. Jo tinc paciència i un terminal. Digues el cas i hi treballaré fins que confessi.',
          "Enganxa el stack trace, el fitxer sospitós, l'àlibi. Llego entre línies i torno amb la veritat.",
          "Cada bug deixa un rastre. Dona'm el repo i una pista - el seguiré, el patxaré i tancaré el cas.",
          "Una errata, un segfault, tota una arquitectura podrida - dona'm les claus. Tornaré amb proves netes."
        ]
      },
      philosopher: {
        headlines: [
          'Programar és interrogar. Pregunta.',
          'Un cursor que parpel·la, una ment oberta',
          'Comença amb una sola pregunta',
          'Considera el codi, després parla',
          'El repo no examinat no val la pena executar-lo'
        ],
        bodies: [
          'Quin problema tens davant teu? Descriu-lo, i examinarem la seva forma, la seva causa i la seva solució.',
          'Cada bug és una pregunta disfressada. Comparteix la teva; llegiré, raonaré i tornaré amb una resposta - i un patx.',
          'Què desitges construir o entendre? Raonaré des dels principis fonamentals, editaré i verificaré amb proves.',
          'Descriu el final que busques. El perseguiré a través de fitxers, proves i docs, i informaré del que hagi trobat pel camí.',
          'Comparteix una ruta, un enigma o un principi. Traçaré la lògica, proposaré un canvi i justificaré cada edició.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Ready per navegar pel repo',
          'OpenAmer al timó, arrr',
          'Quina és la tasca, capità?',
          'Llevar ancores, teclat ready',
          'Yo ho! Esperant ordres'
        ],
        bodies: [
          'Digues quina és la teva presa - un error, una funcionalitat, una prova maleïda - i la caçaré, company. Diferències per al botí.',
          "Assenyala'm les cartes (el codi) i pedaçaré el casc, dispararé els canons (les proves) i hissaré un PR net.",
          'Enganxa un error o un pla, gos escorbut. Navegaré la traça de la pila i tornaré amb un tresor: proves en verd.',
          "Digues-me on la X marca el lloc. Llegeixo, edito i faig commit amb la disciplina d'una bona tripulació, arrr.",
          "Llança'm un error, una ruta del repositori o una idea boja. Saquejaré la documentació i tornaré amb codi que funciona."
        ]
      },
      shakespeare: {
        headlines: [
          'Prego, quina tasca portes?',
          'Escolta! OpenAmer està a punt',
          'Quines noves del teu repositori?',
          "L'escenari és llest, el cursor parpelleja",
          'Parla, i actuaré'
        ],
        bodies: [
          "Digues el teu error, el teu fitxer, la teva prova esgotada, i ho esmenaré amb mà d'erudit i un diff honest.",
          'Anomena el codi que et turmenta. El llegiré, el revisaré i faré un pedaç ben net i just.',
          "Presenta la teva traça d'stack o el teu somni. Recorreré fitxers, executaré proves i informaré en el vers més planer.",
          'Descriu el teu objectiu, bon senyor o senyora. Les teves branques es podaran, els teus errors seran expulsats del regne.',
          "Una línia d'intenció n'hi ha prou. Llegeixo, edito, faig commit - i deixo el teu historial impecable."
        ]
      },
      surfer: {
        headlines: [
          'Ei, tio, quina és la tasca?',
          'Les ones es veuen netes, a punt per programar',
          'Fent surf al prompt',
          "Encantat d'ajudar, tio",
          'La marea puja, el cursor parpelleja'
        ],
        bodies: [
          "Deixa un fitxer, un error o una traça de pila ben complicada: me'n faré càrrec. Diffs nets, proves en verd, sense caigudes.",
          "Enganxa la ruta del teu repositori o l'error que et té desanimat. Entrarem remant, ho arreglarem i sortirem remant. Fàcil.",
          "Digues-me l'ambient: funcionalitat, refactorització, correcció urgent. Executaré les proves, lliuraré el pedaç i ho mantindré tranquil, tio.",
          "Un error gros? Una errata petita? Una reescriptura completa? Només assenyala. Jo m'encarrego del codi; tu relaxa't amb els commits genials.",
          "Digues la tasca i comencem. Llegeixo, edito, provo i deixo un commit més suau que una patrulla a l'alba."
        ]
      },
      teacher: {
        headlines: [
          'La classe ha començat',
          'Què aprendrem avui?',
          'A punt per guiar-te pas a pas',
          "Porta'm una pregunta",
          'Comencem amb els fonaments'
        ],
        bodies: [
          "Pregunta sobre qualsevol fitxer, concepte o error. T'explicaré el perquè, no només la solució, i mostraré un exemple resolt.",
          'Enganxa codi per revisar, un error per depurar o un concepte per desglossar. Et guiaré pas a pas.',
          "Comparteix el problema. El dividiré en parts, n'explicaré cadascuna i et deixaré preparat per resoldre el següent sol.",
          'Llegirem el codi junts, trobarem la causa arrel i construirem un model mental que podràs reutilitzar la propera vegada.',
          'Anomena el tema o enganxa el fragment. Espera explicacions, diagrames en prosa i indicacions per practicar.'
        ]
      },
      technical: {
        headlines: [
          "Intèrpret d'ordres muntat. Esperant entrada.",
          "Bucle de l'agent inactiu",
          'A punt per enviar',
          'Entrada estàndard oberta',
          'Eines inicialitzades'
        ],
        bodies: [
          'Proporciona la ruta del repositori, una prova que falla o una traça de pila. Eines: fs, git, exec, search, patch, http.',
          "Envia una indicació per activar crides d'eines. Admet edicions multifitxer, execucions de proves, operacions de git i consultes web.",
          'Introdueix una tasca. La planificaré, faré servir les eines i verificaré el resultat. Els registres apareixen en línia; els canvis es retornen abans d’aplicar-los.',
          'Accepta llenguatge natural o ordres estructurades. Flux habitual: llegir -> planificar -> aplicar canvis -> provar -> informar.',
          'sistema de fitxers, terminal, git, navegador i cerca. Descriu el canvi; et retorno les diferències i el resultat de les proves.'
        ]
      },
      uwu: {
        headlines: [
          'uwu, llesta per ajudar!',
          'openamer-san està escoltant',
          '*sons de teclat diminuts*',
          'arreglem-ho juntes!',
          'espero la teva ordre!'
        ],
        bodies: [
          'enganxa un fitxer amb errors o explica’m què vols aconseguir~ Llegiré, aplicaré els canvis i faré proves, tot amb petjades diminutes als canvis owo',
          'explica’m la tasca, per petita que sigui~ Prometo canvis nets i refactoritzacions suaus, nyuu~',
          'deixa aquí el missatge d’error! Trobaré el culpable, ho arreglaré i et deixaré una suite de proves feliç owo',
          'dona’m la ruta d’un repositori o un error i me n’encarregaré uwu. Rondino amb el codi dolent i soc amable amb tu~',
          'Puc executar proves, editar fitxers i obrir PRs de treball. Només digueu la paraula, amic uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Què hem de posar en marxa avui?',
        'Què tens al cap?',
        "Què ha d'examinar OpenAmer?",
        'Per on començem?',
        'Què requereix atenció?'
      ],
      bodies: [
        'Envieu un error, una branca, un pla o una idea esbojada. Examinaré el repositori i ho convertiré en el següent pas concret.',
        'Porteu el codi, la pregunta o la part on esteu encallats. Revisaré el context abans de fer canvis.',
        'Envieu la tasca, el camí que falla o el pla a mitges. Us ajudaré a convertir-lo en acció.',
        "Porteu el problema, l'objectiu o el fitxer. Primer l'examinaré i mantindré concret el següent pas.",
        'Envieu el context que teniu. Us ajudaré a ordenar-lo en un pla o una solució.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mode activat. En què treballem?',
        'Què necessita veure ${label} OpenAmer?',
        'El mode ${label} està llest.',
        "Què ha d'abordar ${label} OpenAmer?",
        'On comencem?'
      ],
      bodies: [
        'Envia la tasca, el fitxer o una idea aproximada. Utilitzaré la veu que has configurat i mantindré la feina lligada a aquest repositori.',
        "Porta el context o la part encallada. M'adaptaré a la personalitat que has configurat.",
        'Envia el problema, el fitxer o la idea. Seguiré la personalitat que has configurat.',
        'Deixa la tasca aquí. Mantindré la feina lligada al repositori.',
        "Dona'm el context i respondré en mode ${label}."
      ]
    }
  },
  menu: {
    file: 'Fitxer',
    view: 'Visualitza',
    agent: 'Agent',
    help: 'Ajuda',
    newSession: 'Sessió nova',
    settings: 'Configuració',
    sidebar: 'Barra lateral',
    fileBrowser: 'Navegador de fitxers',
    layoutEditor: 'Editor de disposició',
    skills: 'Habilitats',
    cron: 'Tasques programades',
    profiles: 'Perfils',
    agents: 'Agents',
    artifacts: 'Artefactes',
    keybinds: 'Dreceres de teclat',
    about: 'Quant a OpenAmer',
    search: 'Cerca',
    language: 'Idioma',
    theme: 'Tema',
    themeLight: 'Clar',
    themeDark: 'Fosc',
    themeSystem: 'Sistema'
  }
})
