import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// an — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const an = defineLocale({
  common: {
    apply: 'Aplicar',
    back: 'Tornar',
    save: 'Alzar',
    saving: 'Alzando…',
    cancel: 'Cancelar',
    change: 'Cambiar',
    choose: 'Trigar',
    clear: 'Limpiar',
    close: 'Zarrar',
    collapse: 'Plegar',
    confirm: 'Confirmar',
    connect: 'Connectar',
    connecting: 'Connectando',
    continue: 'Continar',
    copied: 'Copiau',
    copy: 'Copiar',
    copyFailed: 'A copia falló',
    delete: 'Borrar',
    docs: 'Documentos',
    done: 'Feito',
    expand: 'Expandir',
    failed: 'Falló',
    formatJson: 'Formatear JSON',
    free: 'Libre',
    loading: 'Cargando…',
    notSet: 'No definiu',
    refresh: 'Refrescar',
    remove: 'Quitar',
    replace: 'Reemplazar',
    retry: 'Reintentar',
    run: 'Executar',
    send: 'Ninviar',
    set: 'Establir',
    skip: 'Omitir',
    update: 'Actualizar',
    on: 'Activau',
    off: 'Desactivau',
    error: 'Error',
    tryHint: term => `Prueba “${term}”`
  },
  fileMenu: {
    revealFinder: 'Amostrar en Finder',
    revealExplorer: "Amostrar en l'Explorador de fichers",
    revealFileManager: 'Ubrir carpeta contenedora',
    revealInSidebar: "Amostrar en l'árbol de fichers",
    copyPath: 'Copiar ruta',
    copyRelativePath: 'Copiar ruta relativa',
    rename: 'Renombrar…',
    delete: 'Borrar',
    renameTitle: 'Renombrar',
    renameLabel: 'Nuevo nombre',
    deleteBody: 'Se moverá a la Paperera — puedes restaurar-lo dende astí.',
    pathCopied: 'Ruta copiada',
    deleteTitle: name => `¿Eliminar ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop ye listo',
    steps: {
      connectingGateway: "Conectando a la pasarela d'escritorio en vivo",
      loadingSettings: "Cargando achustes d'OpenAmer",
      loadingSessions: 'Cargando sesions recients',
      startingDesktopConnection: "Iniciando connexión d'escritorio",
      startingOpenAmerDesktop: 'Iniciando OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: "O proceso en segundo plano d'OpenAmer ha saliu.",
      backgroundExitedDuringStartup: "O proceso en segundo plano d'OpenAmer ha saliu mientres l'inicio.",
      backendStopped: 'Backend aturau',
      desktopBootFailed: "L'arranque d'escritorio ha fallau.",
      gatewayConnectionLost: 'Connexión perdida con a pasarela',
      gatewaySignInRequired: 'Cal iniciar sesión en a pasarela',
      ipcBridgeUnavailable: "O puent IPC d'escritorio no ye disponible."
    },
    failure: {
      title: 'OpenAmer no ha podiu iniciar-se',
      description:
        "A pasarela en segundo plano no ha plegau. Preba una d'as pasos de recuperación d'abaixo. Res d'aquí no borra os tuyos chats ni a configuración.",
      remoteTitle: 'Cal iniciar sesión en a pasarela remota',
      remoteDescription:
        "A tuya sesión d'a pasarela remota ha caducau. Inicia sesión de nuevo pa reconectar. Res d'aquí no borra os tuyos chats ni a configuración.",
      retry: 'Tornar a prebar',
      repairInstall: 'Reparar instalación',
      useLocalGateway: 'Usar a pasarela local',
      gatewaySettings: "Configuración d'a pasarela",
      back: 'Tornar',
      openLogs: 'Ubrir rechistros',
      repairHint: 'A reparación executa de nuevo o instalador y puede tardar uns menutos en una máquina nueva.',
      signOutAndSignIn: 'Zarrar sesión y iniciar sesión',
      remoteFailureHint:
        "Compreba a URL d'a pasarela y o inicio de sesión en Configuración d'a pasarela, u cambia a la pasarela local.",
      hideRecentLogs: 'Amagar rechistros recients',
      showRecentLogs: 'Amostrar rechistros recients',
      signedInTitle: 'Sesión iniciada',
      signedInMessage: 'Reconectando con a pasarela remota…',
      signInIncompleteTitle: 'Inicio de sesión incompleto',
      signInIncompleteMessage: "A finestra d'inicio de sesión se zarró antis que rematase a autenticación.",
      signInFailed: 'Inicio de sesión falliu',
      signInToRemoteGateway: 'Iniciar sesión en a puerta remota',
      identityProvider: "o tuyo furnidor d'identidat",
      remoteSignInHint: signInLabel =>
        `Cierra la sesión del navegador remoto guardado y abre ${signInLabel}. Usa la puerta de enlace local para cambiar al backend integrado.`,
      signInWithProvider: provider => `Iniciar sesión con ${provider}`
    },
    desktopBootFailedWithMessage: message => `Error de arranque de escritorio: ${message}`
  },
  notifications: {
    region: 'Notificacions',
    hide: 'Amagar',
    show: 'Amostrar',
    clearAll: 'Borrar tot',
    dismiss: 'Descartar notificación',
    details: 'Detalls',
    copyDetail: 'Copiar detalle',
    copyDetailFailed: "No s'ha podiu copiar o detalle d'a notificación",
    backendOutOfDateTitle: 'Backend desactualizau',
    backendOutOfDateMessage:
      "O tuyo backend d'OpenAmer ye más viello que ista versión d'escritorio y puede no funcionar correctament. Actualiza-los pa aliniar-los.",
    installMethodUnsupportedTitle: "Método d'instalación no soportau",
    updateOpenAmer: 'Actualizar OpenAmer',
    updateReadyTitle: 'Actualización lista',
    seeWhatsNew: 'Veyer novedaz',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT necesita ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: "ElevenLabs refusó a clau d'API (401).",
      gatewayAuthFailed: "A autenticación d'a gateway falló — revisa API_SERVER_KEY.",
      methodNotAllowed:
        "O backend d'escritorio refusó ixa solicitut (405 Method Not Allowed). Preba de reiniciar OpenAmer Desktop.",
      microphonePermission: "O permiso d'o micrófono fue negau.",
      openaiRejectedApiKey: "OpenAI refusó a clau d'API.",
      openaiTtsNeedsKey: 'OpenAI TTS necesita VOICE_TOOLS_OPENAI_KEY u OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI rechazó la clave API (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Configura a voz a texto pa usar o modo de voz.',
      couldNotStartSession: 'No se podió iniciar a sesión de voz.',
      microphoneAccessDenied: "Acceso d'o micrófono denegau.",
      microphoneConstraintsUnsupported: "Iste dispositivo no admite restriccions d'o micrófono.",
      microphoneFailed: 'O micrófono falló.',
      microphoneInUse: 'O micrófono ya ye en uso por una atra aplicación.',
      microphonePermissionDenied: "O permiso d'o micrófono fue negau.",
      microphoneStartFailed: "No se podió iniciar a gravación d'o micrófono.",
      microphoneUnsupported: "Iste runtime no admite a gravación d'o micrófono.",
      noMicrophone: 'No se trobó garra micrófono.',
      noSpeechDetected: 'No se detectó voz.',
      playbackFailed: 'Falló a reproducción de voz.',
      recordingFailed: 'Falló a gravación de voz.',
      transcriptionFailed: 'Falló a transcripción de voz.',
      transcriptionUnavailable: 'A transcripción de voz no ye disponible encara.',
      tryRecordingAgain: 'Torna a gravar.',
      unavailable: 'Voz no disponible'
    },
    native: {
      approvalTitle: 'Cal aprobación',
      approveAction: 'Aprobar',
      rejectAction: 'Rechazar',
      inputTitle: 'Cal entrada',
      inputBody: 'OpenAmer ye asperando a tuya respuesta.',
      turnDoneTitle: 'OpenAmer remató.',
      turnDoneBody: 'A respuesta ye lista.',
      turnErrorTitle: 'Turno falliu',
      backgroundDoneTitle: 'Tarea en segundo plano rematada',
      backgroundFailedTitle: 'Tarea en segundo plano fallida',
      creditsTitle: 'Creditos'
    },
    more: count => `${count} mas ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} cambio${count === 1 ? '' : 's'} nuevo disponible.`
  },
  billingBlock: {
    titleOpenamer: "Sin creditos d'OpenAmer",
    fallbackMessage: 'A tuya cuenta no tien creditos. Anyade creditos pa continar.',
    openBilling: 'Ubrir facturación',
    addCredits: 'Anyadir creditos',
    dismiss: 'Descartar',
    titleProvider: provider => `Sin créditos — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Amagar barra lateral',
    showSidebar: 'Amostrar barra lateral',
    search: 'Buscar',
    searchTitle: 'Buscar sesions, vistas y accions',
    swapSidebarSides: "Cambiar cantos d'a barra lateral",
    swapSidebarSidesTitle: 'Cambiar cantos de sesions y navegador de fichers',
    hideRightSidebar: 'Amagar barra lateral dreita',
    showRightSidebar: 'Amostrar barra lateral dreita',
    muteHaptics: 'Silenciar haptica',
    unmuteHaptics: 'Activar haptica',
    openSettings: 'Ubrir configuración',
    openStarmap: 'Ubrir grafo de memoria',
    openKeybinds: 'Atallos de teclau',
    layoutEditor: 'Editor de disposición',
    layoutEditorTitle: 'Editor de disposición — ⌘-clic reinicia a disposición',
    minimize: 'Minimizar',
    maximize: 'Maximizar',
    closeWindow: 'Zarrar'
  },
  keybinds: {
    title: 'Atallos de teclau',
    search: 'Buscar atallos…',
    rebind: 'Reasignar',
    reset: 'Restablir por defecto',
    resetAll: 'Restablir tot',
    pressKey: 'Preta una tecla…',
    set: 'Establir',
    categories: {
      composer: 'Compositor',
      profiles: 'Perfils',
      session: 'Sesión',
      navigation: 'Navegación',
      view: 'Vista'
    },
    actions: {
      'keybinds.openPanel': 'Ubrir atallos de teclau',
      'nav.commandPalette': 'Ubrir paleta de comandos',
      'nav.commandCenter': 'Ubrir centro de comandos',
      'nav.settings': 'Ubrir configuración',
      'nav.profiles': 'Ubrir perfils',
      'nav.skills': 'Ubrir habilidatz',
      'nav.messaging': 'Ubrir mensachería',
      'nav.artifacts': 'Ubrir artefactos',
      'nav.cron': 'Ubrir treballos programaus',
      'nav.agents': 'Ubrir achents',
      'session.new': 'Nueva sesión',
      'session.newTab': 'Nueva pestanya de sesión',
      'session.newWindow': 'Nueva finestra',
      'session.next': 'Siguient sesión',
      'session.prev': 'Sesión anterior',
      'session.slot.1': 'Cambiar ta la sesión recient 1',
      'session.slot.2': 'Cambiar ta la sesión recient 2',
      'session.slot.3': 'Cambiar ta la sesión recient 3',
      'session.slot.4': 'Cambiar ta la sesión recient 4',
      'session.slot.5': 'Cambiar ta la sesión recient 5',
      'session.slot.6': 'Cambiar ta la sesión recient 6',
      'session.slot.7': 'Cambiar ta la sesión recient 7',
      'session.slot.8': 'Cambiar ta la sesión recient 8',
      'session.slot.9': 'Cambiar ta la sesión recient 9',
      'session.focusSearch': 'Buscar sesions',
      'session.togglePin': 'Fixar / desfixar a sesión actual',
      'workspace.newWorktree': 'Nuevo árbol de treballo',
      'composer.focus': 'Enfocar o compositor',
      'composer.modelPicker': 'Ubrir selector de modelo',
      'composer.voice': 'Empecipiar / aturar conversación de voz',
      'view.toggleSidebar': 'Alternar barra lateral de sesions',
      'view.toggleRightSidebar': 'Alternar navegador de fichers',
      'view.toggleReview': 'Alternar panel de revisión',
      'view.showFiles': 'Amostrar navegador de fichers',
      'view.showTerminal': 'Alternar terminal',
      'view.newTerminal': 'Nuevo terminal',
      'view.nextTerminal': 'Terminal siguient',
      'view.prevTerminal': 'Terminal anterior',
      'view.closeTerminal': 'Zarrar terminal',
      'view.terminalSelection': "Ninviar a selección d'o terminal a lo compositor",
      'view.closeTab': 'Zarrar pestanya',
      'view.reopenTab': 'Ubrir de nuevo a pestanya zarrada',
      'view.flipPanes': "Cambiar cantos d'a barra lateral",
      'appearance.toggleMode': 'Alternar claro / escuro',
      'profile.default': 'Cambiar a lo perfil predeterminau',
      'profile.switch.1': 'Cambiar a lo perfil 1',
      'profile.switch.2': 'Cambiar a lo perfil 2',
      'profile.switch.3': 'Cambiar a lo perfil 3',
      'profile.switch.4': 'Cambiar a lo perfil 4',
      'profile.switch.5': 'Cambiar a lo perfil 5',
      'profile.switch.6': 'Cambiar a lo perfil 6',
      'profile.switch.7': 'Cambiar a lo perfil 7',
      'profile.switch.8': 'Cambiar a lo perfil 8',
      'profile.switch.9': 'Cambiar a lo perfil 9',
      'profile.switch.10': 'Cambiar ta o perfil 10',
      'profile.switch.11': 'Cambiar ta o perfil 11',
      'profile.switch.12': 'Cambiar ta o perfil 12',
      'profile.switch.13': 'Cambiar ta o perfil 13',
      'profile.switch.14': 'Cambiar ta o perfil 14',
      'profile.switch.15': 'Cambiar ta o perfil 15',
      'profile.switch.16': 'Cambiar ta o perfil 16',
      'profile.switch.17': 'Cambiar ta o perfil 17',
      'profile.switch.18': 'Cambiar ta o perfil 18',
      'profile.next': 'Perfil siguient',
      'profile.prev': 'Perfil anterior',
      'profile.toggleAll': 'Alternar vista de totz os perfils',
      'profile.create': 'Crear perfil',
      'composer.send': 'Ninviar mensache',
      'composer.newline': 'Insertar salto de linia',
      'composer.steer': 'Dirichir o turno en curso',
      'composer.queue': 'Encolar mensache',
      'composer.sendQueued': 'Ninviar o siguient turno en coda',
      'composer.mention': 'Referenciar fichers, carpetas, URLs',
      'composer.slash': 'Paleta de comandos de barra',
      'composer.help': 'Aduya rapida',
      'composer.history': 'Rotar popover / historial',
      'composer.cancel': 'Zarrar popover · cancelar execución'
    },
    subtitle: open => `Haz clic en un acceso directo para reasignarlo · ${open} vuelve a abrir este panel.`,
    conflictWith: label => `También asignado a “${label}”`
  },
  language: {
    label: 'Luenga',
    description: "Tría a luenga d'a interficie d'escritorio.",
    saving: 'Salvando a luenga…',
    saveError: "Ha fallau l'actualización d'a luenga",
    switchTo: 'Cambiar de luenga',
    searchPlaceholder: 'Buscar luengas…',
    noResults: "No s'han trobau luengas"
  },
  settings: {
    closeSettings: 'Zarrar achustes',
    exportConfig: 'Exportar configuración',
    importConfig: 'Importar configuración',
    resetToDefaults: 'Restablir valors predeterminaus',
    resetConfirm: "Restablir toz os achustes a os valors predeterminaus d'OpenAmer?",
    exportFailed: 'Exportación fallida',
    resetFailed: 'Ha fallau o restablimento',
    nav: {
      providers: 'Provedors',
      providerAccounts: 'Cuentas',
      providerApiKeys: 'Claus API',
      providerCustomEndpoints: 'Endpoints personalizaus',
      gateway: 'Pasarela',
      apiKeys: 'Ferramientas y claus',
      keybinds: 'Alcorces de teclau',
      keysTools: 'Ferramientas',
      keysSettings: 'Ajustes',
      archivedChats: 'Chats archivaus',
      about: 'Arredol de',
      billing: 'Facturación',
      notifications: 'Notificacions',
      mcp: 'MCP',
      plugins: 'Complementos',
      groups: {
        chat: 'Chat y respuestas',
        connect: 'Acceso y claus',
        behavior: 'Comportamiento',
        surface: 'Interfaz',
        system: 'Sistema'
      },
      appearanceViews: {
        display: 'Pantalla',
        language: 'Idioma',
        pet: 'Compañero',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Modelo principal',
        fallback: 'Modelos de reserva',
        auxiliary: 'Modelos auxiliars',
        subagents: 'Subachents',
        moa: "Mezcla d'achents"
      }
    },
    plugins: {
      title: "Plugins d'escritorio",
      blurb:
        "Extensions d'a UI cargadas en ista aplicación — incluyidas en a compilación, u deixadas en a carpeta desktop-plugins (incluyindo as que escribe OpenAmer). Desactivar descarga un plugin en vivo y sobrevive a reinicios.",
      openFolder: 'Ubrir a carpeta de plugins',
      rescan: 'Tornar a escanear',
      reveal: 'Amostrar en o cherenciador de fichers',
      enable: 'Activar',
      disable: 'Desactivar',
      failed: 'falló',
      empty: "Encara no i hai plugins d'escritorio instalaus.",
      kinds: {
        bundled: 'incluyiu',
        disk: 'en disco',
        runtime: 'execución'
      },
      count: n => `${n} instalau`,
      manage: "Xestió de plugins d'axente"
    },
    notifications: {
      title: 'Notificacions',
      intro:
        "Notificacions nativas d'escritorio, separadas d'os avisos internos d'a aplicación. Son locals d'o dispositivo — cada ordinador mantiene a suya configuración.",
      enableAll: 'Activar notificacions',
      enableAllDesc: "Interruptor cheneral. Desactiva-lo pa silenciar todas as notificacions d'abaixo.",
      focusedHint: "Os avisos de finalización nomás s'envían mientres OpenAmer ye en segundo plano.",
      kinds: {
        approval: {
          label: 'Cal aprobación',
          description: "Un comando ye esperando que l'aprebes u lo refuces."
        },
        input: {
          label: 'Cal entrada',
          description: 'OpenAmer ha feito una pregunta u necesita una contrasenya u un secreto.'
        },
        turnDone: {
          label: 'Respuesta lista',
          description: 'Un turno remató mientres OpenAmer yera en segundo plano.'
        },
        turnError: {
          label: 'Turno falliu',
          description: 'Un turno remató con un error.'
        },
        backgroundDone: {
          label: 'Tarea en segundo plano rematada',
          description: 'Un comando de terminal en segundo plano ha rematáu.'
        },
        credits: {
          label: 'Avisos de credito',
          description: "L'acceso a creditos ye pausau u restaurau."
        }
      },
      test: 'Ninviar notificación de preba',
      testTitle: 'OpenAmer',
      testBody: 'As notificacions funcionan.',
      testSent:
        "Preba ninviada. Si no aparece cosa, revisa os permisos de notificacions d'o tuyo SO y Concentración/No molestar.",
      testUnsupported: 'Este sistema no suporta notificacions nativas.',
      completionSoundTitle: 'Son de finalización',
      completionSoundDesc: "Se reproduz quan remata un turno d'achent. Tría una predefinición y previsualiza-la aquí.",
      completionSoundPreview: 'Previsualizar'
    },
    sections: {
      model: 'Modelo',
      appearance: 'Aparencia',
      workspace: 'Espacio de treballo',
      safety: 'Seguridat',
      memory: 'Memoria y contexto',
      voice: 'Voz',
      advanced: 'Abanzau',
      chat: 'Conversa'
    },
    searchPlaceholder: {
      about: 'Sobre OpenAmer Desktop',
      config: 'Buscar achustes...',
      gateway: "Conexión d'a pasarela...",
      keys: "Buscar claus d'API...",
      mcp: 'Buscar servidors MCP...',
      sessions: 'Buscar sesions archivadas...'
    },
    modeOptions: {
      light: {
        label: 'Claro',
        description: "Superficies d'escritorio luminosas"
      },
      dark: {
        label: 'Escuro',
        description: 'Espacio de treballo sin brilo'
      },
      system: {
        label: 'Sistema',
        description: "Seguir l'aspecto d'o SO"
      }
    },
    appearance: {
      title: 'Aspecto',
      intro:
        "Istas son preferencias de visualización nomás pa escritorio. O modo controla a brillor; o tema controla a paleta d'acento y l'estilo d'a superficie d'o chat.",
      colorMode: 'Modo de color',
      colorModeDesc: "Tría un modo fixo u deixa que OpenAmer siga a configuración d'o tuyo sistema.",
      toolViewTitle: 'Visualización de clamadas de ferramientas',
      toolViewDesc:
        "Producto amaga as cargas útils crudas d'as ferramientas; Técnico amuestra a entrada/salida completa.",
      uiScaleTitle: "Escala d'a interficie",
      translucencyTitle: "Translucencia d'a finestra",
      translucencyDesc: 'Veye o tuyo escritorio a traviés de toda a finestra. Nomás macOS y Windows.',
      backdropTitle: "Fundo d'o chat",
      backdropDesc: "A imachen tenue d'a estatua dezaga d'a conversación.",
      embedsTitle: 'Incrustacions en linia',
      embedsDesc:
        'As previsualizacions ricas se cargan dende sitios de tercers (YouTube, X, …). Preguntar muestra un puesto reservau dica que permitas cada una; Siempre las carga automaticament; Desactivau mantiene os vinclos normals.',
      embedsAsk: 'Preguntar',
      embedsAlways: 'Siempre',
      embedsOff: 'Desactivau',
      product: 'Producto',
      productDesc: 'Actividat de ferramientas amigable con resumens concisos.',
      technical: 'Tecnico',
      technicalDesc: "Incluye argumentos/resultaus crudos d'as ferramientas y detalles de baixo livel.",
      themeTitle: 'Tema',
      themeDesc: "Solo paletas d'escritorio. O modo seleccionau s'aplica dencima.",
      installTitle: 'Instalar dende VS Code',
      installDesc:
        "Pega un id d'extensión d'o Marketplace (p. ex. dracula-theme.theme-dracula) pa convertir o suyo tema de colors en una paleta d'escritorio.",
      installButton: 'Instalar',
      installing: 'Instalando…',
      installError: "No s'ha puesto instalar ixe tema.",
      removeTheme: 'Quitar tema',
      importedBadge: 'Importau',
      pet: {
        title: 'Mascota',
        intro:
          "Adopta una mascota animada de petdex que flota sobre a aplicación y reacciona a o que ye fendo OpenAmer — corre mientras s'executan as ferramientas, celebra os exitos, s'enfurruña en os errors.",
        restartHint:
          "As mascotas necesitan un reinicio rapido — a aplicación en execución s'inició antes de que s'adhibise ista función. Zarra y torna a ubrir OpenAmer, dimpués torna aquí.",
        on: 'Activau',
        off: 'Desactivau',
        scaleTitle: 'Grandaria',
        scaleDesc: "Cambia a grandaria d'a mascota flotant. S'aplica en totz os puestos a l'inte.",
        roamTitle: 'Paseyar',
        roamDesc: 'Deixa que a mascota paseye por a finestra por sí mesma mientras ye inactiva.',
        chooseTitle: 'Tría una mascota',
        chooseDesc: "En trigar una, s'instala (si cal) y se fa activa.",
        searchPlaceholder: 'Buscar mascotas…',
        unreachable:
          "No s'ha puesto accedir a la galería de petdex. Compreba a tuya connexión y torna a ubrir ista pachina.",
        installedTag: 'instalada',
        generatedTag: 'Chenerada',
        deleteBody: 'Isto borra a mascota permanentment — no se puet tornar a instalar.',
        deleteConfirm: 'Borrar',
        renameTitle: 'Renombrar mascota',
        renamePlaceholder: "Nombre d'a mascota",
        renameSave: 'Alzar',
        noneAvailable: 'No i hai mascotas disponibles pa activar agora.',
        turnOnFailed: 'No se podió encender a mascota.',
        turnOffFailed: 'No se podió apagar a mascota.',
        noMatch: query => `No hay mascotas que coincidan con "${query}".`,
        countCapped: (cap, total) => `Mostrando ${cap} de ${total}: escribe para filtrar.`,
        count: n => `${n} mascota${n === 1 ? '' : 's'}.`,
        uninstall: name => `Desinstalar ${name}`,
        delete: name => `Eliminar ${name}`,
        deleteTitle: name => `¿Eliminar ${name}?`,
        rename: name => `Renombrar ${name}`,
        exportPet: name => `Exportar ${name}`,
        adoptFailed: slug => `No se pudo adoptar ${slug}`,
        uninstallFailed: slug => `No se pudo desinstalar ${slug}`,
        renameFailed: slug => `No se pudo renombrar ${slug}`,
        exportFailed: slug => `No se pudo exportar ${slug}`
      },
      uiScaleDesc: (percent: number) =>
        `Escala el texto y los controles de toda la aplicación. Cmd/Ctrl con +, - y 0 también funciona. Actual: ${percent}%.`,
      embedsReset: (count: number) => `Restablir ${count} permitiu ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Guardado para el perfil ${profile}: cada perfil mantiene su propio tema.`,
      installPlaceholder: 'publicador.extensión',
      installed: name => `Instalado “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Verde neón sobre negro — terminal matrix',
        ember: 'Carmesí calient y bronce — ambiente de ferrería',
        midnight: 'Azul violeta fundo con accentos fríos',
        mono: 'Escala de grises limpia — minimalista y enfocau',
        openamer: "Neutros de vidre con accents azuls d'OpenAmer",
        'openamer-2026': "Grisos neutros, accions quasi negras, compositor de pastilla — l'estándard de 2026",
        slate: 'Azul pizarra fredo — tema enfocau ta desembolicadors',
        'openamer-2027': "Lienzo de papel por capas, fosco obsidiana, una sinyal azul — l'estándar de 2027"
      },
      themeSearchPlaceholder: 'Busca os tuyos temas u o VS Code Marketplace…',
      themeMarketplaceTag: 'Dende o VS Code Marketplace'
    },
    about: {
      versionUnavailable: 'Versión no disponible',
      updates: 'Actualizacions',
      checkNow: 'Comprobar agora',
      checking: 'Comprobando…',
      seeWhatsNew: 'Veyer as novedatz',
      updateNow: 'Actualizar agora',
      releaseNotes: "Notas d'a versión",
      onLatest: 'Yes en a zaguera versión.',
      installing: "S'ye instalando una actualización.",
      cantUpdate: "Esta compilación no puede actualizar-se dende drento d'a app.",
      cantReach: "No podimos connectar con o servidor d'actualizacions.",
      tapCheck: 'Pica "Comprobar agora" pa buscar actualizacions.',
      justNowSuffix: '· agora mesmo',
      automaticUpdates: 'Actualizacions automaticas',
      automaticUpdatesDesc:
        'OpenAmer comproba actualizacions automaticament en segundo plano y te avisa cuan una ye lista.',
      never: 'nunca',
      justNow: 'agora mesmo',
      heading: 'OpenAmer Escritorio',
      version: value => `Versión ${value}`,
      updateReady: count =>
        `Hay una nueva actualización disponible (incluye ${count} cambio${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Última comprobación ${age}`,
      branchCommit: (branch, commit) => `Rama ${branch} · Commit ${commit}`,
      minAgo: count => `Fa ${count} minutos`,
      hoursAgo: count => `Fa ${count} horas`,
      daysAgo: count => `Fa ${count} días`
    },
    config: {
      none: 'Dengún',
      noneParen: '(dengún)',
      builtinOnly: 'Nomás integrau',
      notSet: 'No establiu',
      commaSeparated: 'valors separaus por comas',
      loading: "Cargando a configuración d'OpenAmer...",
      emptyTitle: 'Nada que configurar',
      emptyDesc: 'Esta sección no tien achustes achustables.',
      failedLoad: "No s'han podiu cargar os achustes",
      autosaveFailed: 'Fallo en o alzau automatico',
      imported: 'Configuración importada',
      invalidJson: 'JSON de configuración no valido',
      keepAwakeTitle: 'Mantién o ordenador despierto',
      keepAwakeDesc:
        'Evita que ista máquina se duerma pa que as execucions largas u nocturnas continúen. A pantalla encara se puet atenuar.'
    },
    credentials: {
      pasteKey: 'Pegar clau',
      optional: 'Opcional',
      enterValueFirst: 'Introduce un valor primero.',
      couldNotSave: "No s'ha podiu alzar a credencial.",
      remove: 'Quitar',
      getKey: 'Obtener una clau',
      saving: 'Guardando',
      pasteLabelKey: label => `Pegar clave ${label}`
    },
    envActions: {
      credentialActions: 'Accions de credencials',
      manageInKeys: 'Chestionar en claus API',
      hideValue: 'Amagar valor',
      revealValue: 'Amostrar valor',
      replace: 'Reemplazar',
      set: 'Definir',
      clear: 'Borrar',
      actionsFor: label => `Acciones para ${label}`,
      docs: 'Documentos'
    },
    gateway: {
      loading: "Cargando achustes d'a pasarela...",
      unavailableTitle: "Achustes d'a pasarela no disponibles",
      unavailableDesc: "O puent IPC d'escritorio no exposa os achustes d'a pasarela.",
      title: "Conexión d'a pasarela",
      envOverride: "anulación d'entorno",
      intro:
        "OpenAmer Desktop inicia a suya propia pasarela local por defecto. Use una pasarela remota quan quiera que ista aplicación controle un backend OpenAmer ya en execución en atro equipo u dezaga d'un proxy de confianza. Trigue un perfil debaixo pa dar-le o suyo propio host remoto.",
      appliesTo: "S'aplica a",
      allProfiles: 'Totz os perfils',
      defaultConnection: 'Conexión por defecto pa cada perfil que no tienga una anulación propia.',
      envOverrideTitle: "As variables d'entorno controlan ista sesión d'escritorio.",
      envOverrideDesc:
        'Desactive OPENAMER_DESKTOP_REMOTE_URL y OPENAMER_DESKTOP_REMOTE_TOKEN pa usar o achuste alzau de debaixo.',
      modeTitle: 'Modo de connexión',
      localTitle: 'Gateway local',
      localDesc: "Inicia un backend privau d'OpenAmer en localhost. Ye o predeterminau y funciona sin connexión.",
      inheritTitle: 'Usar o gateway predeterminau',
      inheritDesc: "Quitar a substitución d'este perfil y usar a connexión predeterminada.",
      remoteTitle: 'Gateway remoto',
      remoteDesc: "Connecta ista shell d'escritorio a un backend remoto d'OpenAmer.",
      remoteAuthHint:
        "Os gateways alochaus fan servir OAuth u un nombre d'usuario y una contrasenya; os autoalochaus pueden usar un token de sesión.",
      cloudDesc:
        "Inicia sesión una vegada en OpenAmer Cloud y tría entre os agents d'a tuya cuenta — no cal apegar garra URL.",
      cloudSignIn: 'Iniciar sesión en OpenAmer Cloud',
      cloudSignedIn: 'Sesión iniciada en OpenAmer Cloud',
      cloudNeedsSignIn: "Inicia sesión en OpenAmer Cloud pa descubrir os agents d'a tuya cuenta.",
      cloudSignedInDesc: "Ya yes con sesión iniciada. Tría un agent abaixo; a sesión s'actualiza automaticament.",
      cloudAgentsTitle: 'Os tuyos agents',
      cloudOrgPickerTitle: 'Tría una organización',
      cloudOrgSelect: 'Seleccionar',
      cloudOrgChange: "Cambiar d'organización",
      cloudLoadingAgents: 'Cargando os tuyos agents…',
      cloudNoAgents: {
        before: "No s'han trobau agents en ista cuenta. Crea-ne un en o",
        linkText: 'portal OpenAmer',
        after: ', dimpués refresca.'
      },
      cloudRefresh: 'Refrescar',
      cloudConnect: 'Conectar',
      cloudConnecting: 'Conectando…',
      cloudDiscoverFailed: "No s'han podiu cargar os tuyos agents d'OpenAmer Cloud",
      cloudConnectFailed: "No s'ha podiu connectar a ixe agent",
      cloudSignInFailed: 'Fallo en iniciar sesión en OpenAmer Cloud',
      cloudSignedOutTitle: "Sesión zarrata d'OpenAmer Cloud",
      cloudSignedOutMessage: "S'ha limpiu a sesión d'OpenAmer Cloud.",
      cloudConnectedTitle: 'Conectau',
      cloudConnectedPill: 'Conectau',
      cloudAgentProvisioning: 'Aprovisionando…',
      remoteUrlTitle: 'URL remota',
      remoteUrlDesc: "URL base d'o backend remoto d'o panel. S'adeducen prefixos de ruta, por eixemplo /openamer.",
      probing: "Comprobando cómo s'autentica ista gateway…",
      probeError:
        "No s'ha podiu accedir encara a ista gateway. Compreba a URL — o metodo d'autenticación apareixerá quan responda.",
      signedIn: 'Sesión iniciata',
      signIn: 'Iniciar sesión',
      signOut: 'Zarrar sesión',
      authTitle: 'Autenticación',
      authSignedInPassword:
        "Iste gateway fa servir un nombre d'usuario y una contrasenya. Yes connectau; a sesión se refresca automaticament.",
      authSignedInOauth: 'Iste gateway fa servir OAuth. Yes connectau; a sesión se refresca automaticament.',
      authNeedsPassword:
        "Iste gateway fa servir un nombre d'usuario y una contrasenya. Dentra ta autorizar ista aplicación d'escritorio.",
      tokenTitle: 'Token de sesión',
      tokenDesc:
        "O token de sesión d'o panel usau ta acceso REST y WebSocket. Deixa-lo en blanco ta mantener o token alzau.",
      savedToken: 'alzau',
      pasteSessionToken: 'Pegar token de sesión',
      testRemote: 'Probar remoto',
      saveForRestart: 'Alzar ta o siguient reinicio',
      saveAndReconnect: 'Alzar y reconectar',
      diagnostics: 'Diagnosticos',
      diagnosticsDesc: 'Amostrar desktop.log en o tuyo gestor de fichers — útil quan o gateway no puet iniciar-se.',
      openLogs: 'Ubrir rechistros',
      incompleteTitle: 'Gateway remoto incompleto',
      incompleteSignIn: 'Introduce una URL remota y inicia sesión antis de cambiar a remoto.',
      incompleteToken: 'Introduce una URL remota y un token de sesión antis de cambiar a remoto.',
      incompleteSignInTest: 'Introduce una URL remota y inicia sesión antis de probar.',
      incompleteTokenTest: 'Introduce una URL remota y un token de sesión antis de probar.',
      enterUrlFirst: 'Primero introduce una URL remota.',
      restartingTitle: "Reiniciando a connexión d'a pasarela",
      savedTitle: "Configuración d'a pasarela alzada",
      restartingMessage: 'OpenAmer Desktop se reconnectarà usando a configuración alzada — a shell remane ubierta.',
      savedMessage: 'Alzau pa o proximo reinicio.',
      reachableTitle: 'Pasarela remota accesible',
      signedOutTitle: 'Sesión zarrata',
      signedOutMessage: "S'ha borrau a sesión d'a pasarela remota.",
      failedLoad: "Fallo en cargar a configuración d'a pasarela",
      signInFailed: 'Fallo en iniciar sesión',
      signOutFailed: 'Fallo en zarrar sesión',
      testFailed: "Fallo en a preba d'a pasarela remota",
      applyFailed: "No s'ha podido aplicar a configuración d'a pasarela",
      saveFailed: "No s'ha podido alzar a configuración d'a pasarela",
      sshTitle: 'Connectar per SSH',
      sshDesc:
        "OpenAmer s'executa en o remoto per SSH y se tunela enta esta app — no cal iniciar ni exposar cosa tu mesmo. Requiere acceso SSH per clave que funcione a lo host.",
      sshTrustHint: "A primera clau d'host presentada se confía y se fixa; os cambios posteriors fallan zarratos.",
      sshHostDesc: 'usuario@host, u un alias de Host de ~/.ssh/config.',
      sshHostPick: 'Selecciona un host…',
      sshHostPickDesc: 'Un alias de host de ~/.ssh/config, u Personalizau pa escribir-ne un.',
      sshHostCustom: 'Personalizau (escribir a man)…',
      sshUserTitle: 'Usuario',
      sshUserDesc: 'Buit = ~/.ssh/config u o tuyo usuario actual.',
      sshUserPlaceholder: 'de ~/.ssh/config',
      sshPortTitle: 'Puerto',
      sshPortDesc: 'Buit = 22 u o puerto de ~/.ssh/config.',
      sshKeyTitle: "Fichero d'identidat",
      sshKeyDesc: "Camín d'a clau privada. Buit = ssh-agent u ~/.ssh/config.",
      sshOpenAmerPathTitle: "Camín d'OpenAmer (opcional)",
      sshOpenAmerPathDesc: 'Camín completo ta o binario openamer remoto. Buit = detección automatica.',
      sshOpenAmerPathPlaceholder: 'Detección automatica',
      sshTestConnection: 'Probar SSH',
      sshConnect: 'Connectar',
      sshButtonsHint: "Guardar s'aplica en o proximo inicio. Connectar reconnecta agora.",
      sshIncompleteHost: 'Escribe un host SSH antes de connectar.',
      sshErrUnreachable: "No s'ha puesto plegar a ixe host por SSH. Compreba o host, o puerto y a tuya ret.",
      sshErrAuth:
        'A autenticación SSH ha fallau. Carga a tuya clau en o ssh-agent (ssh-add) u define un IdentityFile en ~/.ssh/config — OpenAmer executa ssh de forma no interactiva.',
      sshErrHostKey:
        "A clau d'o host ha CAMBIAU dende a zaguera connexión. Verifica que isto ye esperau, dimpués executa ssh-keygen -R <host> y reconnecta.",
      sshErrNotInstalled:
        "OpenAmer no ye instalau en o host remoto. Instala-lo astí (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) u establi a ruta d'OpenAmer.",
      sshErrPlatform:
        "Plataforma remota no suportada. O modo SSH d'OpenAmer Desktop suporta hosts remotos Linux, macOS y Windows.",
      sshErrTimeout: "A connexión SSH ha excediu o tiempo d'espera. O host puede no ser accesible u estar dormiu.",
      sshErrUpdateRequired: 'Actualiza OpenAmer en o host remoto antes de connectar con Desktop SSH.',
      sshErrUnknown: 'A connexión SSH ha fallau.',
      profileConnection: profile =>
        `Conexión utilizada solo cuando “${profile}” es el perfil activo. Elige 'Usar puerta de enlace predeterminada' para eliminar la anulación.`,
      cloudTitle: 'OpenAmer Nube',
      cloudSignInTitle: 'OpenAmer Nube',
      cloudOrgRole: role => `Rol: ${role}`,
      cloudConnectedTo: name => `Conectado a ${name}.`,
      cloudStatusLabel: status => `Estau: ${status}`,
      signInWith: provider => `Iniciar sesión con ${provider}`,
      authNeedsOauth: provider =>
        `Esta puerta de enlace usa OAuth. Inicia sesión con ${provider} para autorizar esta aplicación de escritorio.`,
      existingToken: value => `Token existente ${value}`,
      connectedTo: (baseUrl, version) => `Conectado a ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshHostTitle: 'Anfitrión',
      sshHostPickTitle: 'Anfitrión',
      sshReachable: (host, platform) => `Alcanzable: ${host} (${platform}) — OpenAmer encontrado`
    },
    keys: {
      loading: 'Cargando claus API y credencials...',
      failedLoad: "No s'han podiu cargar as claus API",
      empty: 'Encara no bi ha res configurado en ista categoría.'
    },
    mcp: {
      loading: 'Cargando servidors MCP...',
      failedLoad: "No s'ha podiu cargar a configuración MCP",
      nameRequiredTitle: 'Nombre obligatorio',
      nameRequiredMessage: 'Assigna una clau de configuración a iste servidor MCP.',
      objectRequired: "A configuración d'o servidor ha d'estar un obchecto JSON.",
      invalidJson: 'JSON MCP no valido',
      saveFailed: "No s'ha podiu guardar",
      removeFailed: "No s'ha podiu borrar",
      gatewayUnavailableTitle: 'Gateway no disponible',
      gatewayUnavailableMessage: 'Reconnecta o gateway antes de recargar MCP.',
      reloadedTitle: 'Ferramientas MCP recargadas',
      reloadedMessage: "Os nuevos esquemas de ferramientas s'aplican a os nuevos turnos.",
      reloadFailed: 'A recarga de MCP ha fallau',
      savedTitle: 'Servidor MCP guardau',
      newServer: 'Nuevo servidor',
      reload: 'Recargar MCP',
      reloading: 'Recargando...',
      emptyTitle: 'No i hai servidors MCP',
      emptyDesc: 'Adhibe un servidor stdio u HTTP pa exposar ferramientas MCP.',
      disabled: 'desactivau',
      editServer: 'Editar servidor',
      name: 'Nombre',
      serverJson: "JSON d'o servidor",
      remove: 'Eliminar',
      saveServer: 'Guardar servidor',
      test: 'Probar connexión',
      testing: 'Probando...',
      testFailed: 'Connexión fallida',
      tabServers: 'Servidors',
      tabCatalog: 'Catalogo',
      catalogLoading: 'Cargando catalogo MCP...',
      catalogLoadFailed: "A carga d'o catalogo MCP ha fallau",
      catalogEmpty: 'No bi ha dentradas de catalogo disponibles.',
      catalogInstalled: 'Instalau',
      catalogEnabled: 'Activau',
      catalogNeedsInstall: 'Cal compilar',
      catalogInstall: 'Instalar',
      catalogInstalling: 'Instalando...',
      catalogEnvRequired: "Replena os valores obligatorios antis d'instalar.",
      statusConnecting: 'Connectando…',
      statusNeedsAuth: 'Necesita autenticación',
      statusOff: 'Desactivau',
      allServers: 'Totz os servidors',
      authenticatedTitle: 'Autenticau',
      waitingForBrowser: 'Aguardando o navegador…',
      authenticate: 'Autenticar',
      unsavedConnect: 'Sin alzar — alza mcp.json ta connectar.',
      noOutput: 'Encara no bi ha salida.',
      savedMessage: name => `${name} s'aplica dimpués de recargar MCP.`,
      testOk: count => `Connectau — ${count} ferramienta${count === 1 ? '' : 's'} a disposición`,
      enableServer: name => `Habilitar ${name}`,
      disableServer: name => `Deshabilitar ${name}`,
      serverEnabled: name => `${name} activau — s'aplica a las nuevas sesions.`,
      serverDisabled: name => `${name} desactivau — s'aplica a las nuevas sesions.`,
      toggleFailed: name => `Error al alternar ${name}`,
      catalogInstallStarted: name => `Instalando ${name}... se aplicará a las nuevas sesiones al finalizar.`,
      catalogInstallFailed: name => `Error al instalar ${name}`,
      catalogEnvPrompt: name => `${name} requiere credencials`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} activau`,
      statusError: 'Error',
      authenticatedMessage: (server, count) => `${server}: ${count} ferramientas`,
      enableTool: tool => `Habilitar ${tool}`,
      disableTool: tool => `Deshabilitar ${tool}`
    },
    model: {
      loading: "Cargando a configuración d'o modelo...",
      appliesDesc:
        "S'aplica a nuevas sessions. Usa o selector de modelo en o compositor ta cambiar en calient a conversa activa.",
      provider: 'Proveedor',
      model: 'Modelo',
      applying: 'Aplicando...',
      defaultsLabel: 'Predeterminaus',
      reasoning: 'Raciocinio',
      reasoningOff: 'Desactivau',
      defaultsFailed: "No s'han podiu alzar os predeterminaus d'o modelo",
      auxiliaryTitle: 'Modelos auxiliars',
      resetAllToMain: 'Restablir tot a o principal',
      auxiliaryDesc:
        "As tasques d'aduya s'executan en o modelo principal por defecto. Asigna un modelo dedicau a una tasca pa sobrescribir.",
      setToMain: 'Establir a o principal',
      change: 'Cambiar',
      autoUseMain: 'auto · usar o modelo principal',
      providerDefault: "(predeterminau d'o proveedor)",
      fallbackAdd: 'Adhibir respaldo',
      fallbackEmpty: "No i hai modelos de respaldo — s'usa o modelo predeterminau si no falla.",
      notInCatalog: "no ye en a lista de modelos d'este proveedor — as cridas pueden recurrir a un respaldo.",
      tasks: {
        vision: {
          label: 'Visión',
          hint: "Analís d'imachens"
        },
        web_extract: {
          label: 'Extracción web',
          hint: 'Resumen de pachina'
        },
        compression: {
          label: 'Compresión',
          hint: 'Compactación de contexto'
        },
        skills_hub: {
          label: "Centro d'habilidaz",
          hint: "Busqueda d'habilidaz"
        },
        approval: {
          label: 'Aprobación',
          hint: 'Autoaprobación intelixent'
        },
        mcp: {
          hint: 'Enrutamiento de ferramientas MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Cheneración de títols',
          hint: 'Títols de sesión'
        },
        curator: {
          label: 'Curador',
          hint: "Revisión d'uso d'habilidaz"
        }
      },
      moaDesc:
        "Configura preajustes con nombre que apareixen como modelos baixo o proveedor Mixture of Agents. L'agregador ye o modelo que actúa - executa cada paso d'o bucle de ferramientas y a mayor parti d'o coste d'a execución se factura a o suyo proveedor.",
      staleAux: (count, names, provider) =>
        `${count} tarea auxiliar${count === 1 ? '' : 's'} (${names}) encara s'executa en ${provider}, no en o tuyo modelo principal.`,
      otherProviders: 'Atros proveedors',
      setDefault: 'Establir por defecto',
      addPreset: 'Adhibir preajuste',
      addReference: 'Adhibir modelo de referencia',
      aggregator: 'Agregador'
    },
    providers: {
      connectAccount: 'Conectar una cuenta',
      haveApiKey: '¿Una clau API en o suyo puesto?',
      intro:
        "Inicia sesión con una suscripción — no cal copiar garra clau API. OpenAmer fa o inicio de sesión en o navegador por tu, aquí mesmo en l'aplicación.",
      connected: 'Conectau',
      collapse: 'Plegar',
      connectAnother: 'Conectar atro furnidor',
      otherProviders: 'Atros furnidors',
      disconnect: 'Desconectar',
      disconnectInTerminal: "Desconnectar (executa o comando d'eliminación en o terminal)",
      removedTitle: 'Cuenta eliminada',
      noProviderKeys: 'No bi ha claus API de proveedor disponibles.',
      searchKeys: 'Buscar proveedors…',
      noKeysMatch: 'No bi ha proveedors que coincidan con a tuya busca.',
      localEndpoint: {
        title: 'Endpoint local / personalizau',
        description:
          'Apunta OpenAmer a cualsiquier endpoint compatible con OpenAI (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Cargando proveedors...',
      removeConfirm: provider => `¿Eliminar ${provider}?`,
      removeExternalGeneric: provider => `${provider} se chestiona dende a suya propia CLI — elimina-lo allí.`,
      removeKeyManaged: provider => `${provider} se configura con una clau d'API. Elimina-lo de Claus d'API.`,
      removeTerminalConfirm: (provider, command) =>
        `¿Desconectar ${provider}? Esto ejecuta "${command}" en la terminal para borrar la credencial.`,
      removeTerminalRunning: provider => `Ejecutando desconexión de ${provider} en la terminal…`,
      removedMessage: provider => `${provider} s'ha eliminau.`,
      failedRemove: provider => `No se pudo eliminar ${provider}`
    },
    sessions: {
      loading: 'Cargando sesions archivadas…',
      archivedTitle: 'Sesions archivadas',
      emptyArchivedTitle: 'No bi ha cosa archivada',
      emptyArchivedDesc: 'Archiva una charrada ta amagar-la aquí.',
      unarchive: 'Desarchivar',
      deletePermanently: 'Eliminar permanentment',
      restored: 'Restaurada',
      autoArchiveTitle: 'Auto-archivar charradas inactivas',
      autoArchiveDesc:
        "Archiva automaticament as charradas que no has tocau fa tiempo. As charradas fixadas nunca s'archivan, y no s'elimina cosa — as charradas archivadas simplament se mueven aquí.",
      autoArchiveDaysLabel: 'Archivar dimpués de',
      autoArchiveDaysUnit: "días d'inactividat",
      autoArchiveFailed: "No s'ha puesto actualizar l'autoarchivo",
      defaultDirTitle: 'Directorio de prochecto por defecto',
      defaultDirDesc:
        "As nuevas sesions prencipian en ista carpeta si no en trigas atra. Deixa-lo sin definir pa usar o tuyo directorio d'inicio.",
      change: 'Cambiar',
      choose: 'Trigar',
      clear: 'Borrar',
      notSet: 'No definiu',
      failedLoad: "No s'ha puesto cargar as sesions archivadas",
      unarchiveFailed: "No s'ha puesto desarchivar",
      deleteFailed: "No s'ha puesto borrar",
      updateDirFailed: "No s'ha puesto actualizar o directorio por defecto",
      clearDirFailed: "No s'ha puesto borrar o directorio por defecto",
      archivedIntro:
        "As conversas archivadas s'amagan d'a barra lateral pero conservan toz os suyos mensaches. Ctrl/⌘-clic en una conversa en a barra lateral pa archivar-la.",
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `¿Eliminar permanentemente "${title}"? Esta acción no se puede deshacer.`,
      defaultDirUpdated:
        "Directorio d'o prochecto por defecto actualizau — prencipia una nueva conversa (Ctrl/⌘+N) pa que faiga efecto",
      defaultsTo: label => `Predeterminado a ${label}.`
    },
    toolsets: {
      loadingConfig: 'Cargando configuración',
      savedTitle: 'Credencial guardada',
      removedTitle: 'Credencial quitada',
      set: 'Definiu',
      notSet: 'No definiu',
      selectedTitle: 'Proveedor seleccionau',
      failedLoad: "No s'ha puesto cargar a configuración d'as ferramientas",
      noProviderOptions:
        'Iste conchunto de ferramientas no tien opcions de proveedor — activa-lo y funciona con a tuya configuración actual.',
      noProviders: 'Agora no i hai proveedors disponibles pa iste conchunto de ferramientas.',
      ready: 'Listo',
      needsSignIn: 'Cal iniciar sesión',
      needsSetup: 'Cal configurar',
      openamerIncluded: 'Incluito en una suscripción OpenAmer — inicia sesión en OpenAmer Portal pa activar-lo.',
      openamerAuthNeededTitle: 'Inicia sesión en OpenAmer Portal',
      openamerAuthSignIn: 'Iniciar sesión',
      openamerAuthDoneTitle: 'OpenAmer Portal connectau',
      openamerAuthDoneMessage: "Os backends d'a tuya suscripción ya son activos.",
      openamerAuthFailed: "L'inicio de sesión en OpenAmer Portal no s'ha completau.",
      noApiKeyRequired: "No cal clau d'API.",
      postSetupInstalledHint: 'Instalau. Torna a configurar nomás si bella cosa no funciona.',
      postSetupRun: 'Executar configuración',
      postSetupRerun: 'Tornar a configurar',
      postSetupInstalled: 'Instalau',
      postSetupRunning: 'Instalando…',
      postSetupStarting: 'Empecipiando…',
      postSetupCompleteTitle: 'Configuración completa',
      postSetupErrorTitle: 'Configuración rematada con errors',
      webCapabilityUnset: 'No establiu',
      webUseForSearch: 'Usar pa Busca',
      webUseForExtract: 'Usar pa Extracción',
      webUsedForSearch: 'Backend de busca',
      webUsedForExtract: "Backend d'extracción",
      loadingModels: 'Cargando catalogo de modelos...',
      modelSectionTitle: 'Modelo',
      modelInUse: 'En uso',
      modelDefault: 'por defecto',
      modelInactiveHint: 'Selecciona este backend primero pa cambiar o suyo modelo.',
      modelSelectedTitle: 'Modelo seleccionau',
      terminalBackend: {
        sectionTitle: "Backend d'execución",
        loading: "Comprobando backends d'execución…",
        failedLoad: "No s'han podiu cargar os backends de terminal",
        ready: 'Listo',
        needsSetup: 'Necesita configuración',
        unavailable: 'No disponible',
        inUse: 'En uso',
        selectedTitle: 'Backend seleccionau',
        needsSetupHint:
          'Puedes seleccionar este backend agora — os comandos fallarán dica que se complete a configuración.',
        selectedMessage: backend =>
          `Los comandos de terminal agora se ejecutan a traviés de ${backend}. Aplica a las nuevas sesiones.`,
        failedSelect: backend => `Fallo al seleccionar ${backend}`
      },
      savedMessage: key => `${key} s'ha actualizau.`,
      removedMessage: key => `${key} s'ha eliminau.`,
      failedSave: key => `Error al guardar ${key}`,
      failedRemove: key => `Error al eliminar ${key}`,
      failedReveal: key => `Error al mostrar ${key}`,
      removeConfirm: key => `¿Eliminar ${key} de .env?`,
      selectedMessage: provider => `${provider} agora ye activo.`,
      failedSelect: provider => `Error al seleccionar ${provider}`,
      openamerAuthNeededMessage: provider =>
        `${provider} s'ha alzau, pero no s'activará dica que inicies sesión en o portal d'OpenAmer.`,
      postSetupHint: step =>
        `Este backend requiere una instalación única (${step}). Se ejecuta en esta máquina; puede tardar unos minutos.`,
      postSetupCompleteMessage: step => `${step} instalau.`,
      postSetupErrorMessage: step => `Consulta el registro de ${step}.`,
      postSetupFailed: step => `Error al ejecutar la configuración de ${step}`,
      webSearchActive: backend => `Buscar: ${backend}`,
      webExtractActive: backend => `Extraer: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} agora chestiona ${capability} web.`,
      failedSelectCapability: provider => `Fallo al establecer ${provider}`,
      modelCount: count => `Modelo ${count}${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} s'aplica a las nuevas sesions.`,
      failedSelectModel: model => `Fallo al seleccionar ${model}`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Endpoints personalizaus',
      delete: 'Borrar endpoint',
      emptyTitle: 'No endpoints personalizaus',
      emptyDesc: 'Adhibe abaixo un endpoint compatible con OpenAI.',
      providerId: "ID d'o proveedor",
      endpointUrl: "URL d'o endpoint",
      defaultModel: 'Modelo por defecto',
      apiKey: "Clau d'API",
      useForNewChats: 'Usar pa nuevos chates',
      discover: 'Descubrir modelos',
      newEndpoint: 'Nuevo punto de conexión'
    },
    computerUse: {
      checking: "Comprobando l'estau de Computer Use…",
      installHint: 'Instala lo backend cua-driver debán pa condur esta maquina.',
      screenRecording: 'Grabación de pantalla',
      driverHealth: 'Salude do driver',
      ready: "Computer Use ye listo. Pide a l'agente que capture una app y faga clic por aquí."
    },
    uninstall: {
      dangerZone: 'Zona de periglo',
      confirm: 'Confirmar a desinstalación',
      action: 'Desinstalar OpenAmer',
      guiTitle: 'Desinstalar solo lo Chat GUI',
      guiDesc: "Elimina esta aplicación de escritorio. L'agente OpenAmer, a tuya configuración y os chates remainen.",
      guiConsequence: 'lo Chat GUI de escritorio (esta app y os suyos datos)',
      liteTitle: 'Desinstalar GUI + agente, conservar os míos datos',
      liteDesc:
        "Elimina l'app y l'agente OpenAmer, pero conserva configuración, chates y segredos pa una futura reinstalación.",
      liteConsequence: "lo Chat GUI y l'agente OpenAmer (se conservan configuración, chates y segredos)",
      fullTitle: 'Desinstalar tot',
      fullDesc:
        "Elimina l'app, l'agente y totz os datos d'usuario - configuración, chates, tareas programadas, segredos, registros.",
      fullConsequence: "TO - lo Chat GUI, l'agente OpenAmer y toda a tuya configuración, chates, segredos y registros"
    },
    billingUi: {
      threshold: 'Umbral',
      thresholdAria: 'Umbal de rellenado automático',
      reloadTo: 'Rellenar hasta',
      reloadToAria: 'Quantidat de rellenado automático',
      turnOffQuestion: 'Desactivar o rellenado automático?',
      turnOff: 'Desactivar',
      disable: 'Inhabilitar',
      openVerification: 'Ubrir a pachina de verificación',
      dismiss: 'Descartar',
      waiting: 'Aguardando o vinclo de verificación…',
      verifyToContinue: 'Verifica pa continar',
      openPortal: 'Ubrir o portal',
      currentPlan: 'Plan actual',
      scheduled: 'Programau',
      downgrade: 'Baixar de plan',
      backToBilling: 'Tornar a facturación',
      plans: 'Planes',
      noPlans: 'No i hai plans disponibles pa cambiar agora.',
      tryAgain: 'Tornar a intentar'
    },
    memoryProvider: {
      loadFailed: error => `No s'han puesto cargar os achustes d'o proveedor de memoria: ${error}`,
      retry: 'Reintentar',
      loading: "Cargando os achustes d'o proveedor de memoria...",
      settingsTitle: label => `Achustes de ${label}`,
      pillSet: label => `${label} configurau`,
      pillUnset: label => `${label} no configurau`,
      fullConfig: 'Configuración completa…'
    }
  },
  skills: {
    tabSkills: 'Habilidaz',
    tabToolsets: 'Ferramientas',
    tabHub: 'Explorar Hub',
    all: 'Totz',
    searchSkills: 'Buscar habilidaz...',
    searchToolsets: 'Buscar ferramientas...',
    refresh: 'Actualizar habilidaz',
    refreshing: 'Actualizando habilidaz',
    loading: 'Cargando capacidaz...',
    noSkillsTitle: "No s'han trobau habilidaz",
    noSkillsDesc: 'Preba una busca mas ampla u una categoría diferent.',
    noToolsetsTitle: "No s'han trobau conchuntos de ferramientas",
    noToolsetsDesc: 'Preba una consulta de busca mas ampla.',
    noDescription: 'Sin descripción.',
    configured: 'Configurau',
    needsKeys: 'Necesita claus',
    visionModelHint:
      "A visión fa servir a tuya configuración de modelo auxiliar — o modelo capable d'imachens se triga allí, no por proveedor aquí.",
    visionModelLink: 'Triga o modelo de visión en Ajustes → Modelos',
    skillsLoadFailed: "No s'han puesto cargar as habilidaz",
    toolsetsRefreshFailed: "Conchuntos d'ainas no refrescaus",
    skillEnabled: 'Habilidat activada',
    skillDisabled: 'Habilidat desactivada',
    toolsetEnabled: "Conchunto d'ainas activau",
    toolsetDisabled: "Conchunto d'ainas desactivau",
    sortMostUsed: 'Más usau',
    sortMostUsedDesc: '↓ Más usau',
    sortLeastUsedAsc: '↑ Menos usau',
    enableAll: 'Activar tot',
    disableAll: 'Desactivar tot',
    disableUnused: 'Desactivar no usaus',
    bulkNoChange: 'No cal cambiar cosa.',
    provenance: {
      agent: 'Aprendida',
      bundled: 'Integrada',
      hub: 'Centro'
    },
    changesApplyNewSessions: "Os cambios s'aplican en nuevas sesions.",
    skillUpdated: 'Habilidat actualizada',
    edit: 'Editar',
    archive: 'Archivar',
    skillArchivedTitle: 'Habilidat archivada',
    skillArchivedMessage: 'Restaurable mediante openamer curator restore.',
    hub: {
      searchPlaceholder: "Buscar en o hub d'habilidaz",
      search: 'Buscar',
      searching: 'Buscando...',
      connectingHubs: "Connectando a os hubs d'habilidaz...",
      connectedHubs: 'Hubs connectaus:',
      featured: 'Habilidaz destacadas',
      landingHint:
        "Busca en o hub pa navegar por as habilidaz instalables d'o indiz oficial, GitHub y fuents d'a comunidat.",
      noResults: "No s'han trobau habilidaz que coincidan en o hub.",
      installed: 'Instaladas',
      install: 'Instalar',
      installing: 'Instalando...',
      uninstall: 'Desinstalar',
      uninstalling: 'Desinstalando...',
      updateAll: 'Actualizar instaladas',
      updating: 'Actualizando...',
      preview: 'Vista previa',
      scan: 'Escanear',
      scanning: 'Escaneando...',
      close: 'Zarrar',
      files: 'Fichers',
      noReadme: 'Ista habilidat no tiene previsualización de SKILL.md.',
      trust: {
        builtin: 'integrado',
        trusted: 'de confianza',
        community: 'comunidat'
      },
      verdictSafe: 'Seguro',
      verdictCaution: 'Cudio',
      verdictDangerous: 'Peligroso',
      policyAllow: 'Instalación permitida',
      policyAsk: "Revisar antes d'instalar",
      policyBlock: 'Instalación bloquiada por política',
      noFindings: "No s'han trobau problemas de seguridat.",
      updateStarted: 'Actualizando habilidatz instaladas...',
      actionFailed: "Falló a acción d'a habilidat",
      actionLog: "Rechistro d'accions",
      loadFailed: "Falló a carga d'o hub d'habilidatz",
      previewFailed: "Falló a previsualización d'a habilidat",
      scanFailed: 'Falló o escaneo de seguridat',
      searchFailed: 'Falló a busca en o hub',
      resultCount: (count, ms) => `${count} resultau${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tiempo agotado: ${sources}`,
      findings: count => `${count} troballa${count === 1 ? '' : 's'}`,
      installStarted: name => `Instalando ${name}...`,
      uninstallStarted: name => `Desinstalando ${name}...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} conchuntos de ferramientas activaus`,
    configureToolset: label => `Configurar ${label}`,
    toggleToolset: label => `Alternar el conjunto de herramientas ${label}`,
    appliesToNewSessions: name => `${name} s'aplica a las sesions nuevas.`,
    failedToUpdate: name => `Fallo al actualizar ${name}`,
    sortAlpha: 'A–Z',
    bulkUpdated: count => `Actualizau ${count} ${count === 1 ? 'item' : 'items'} pa las nuevas sesions.`,
    usageCount: count => `usau ${count}×`,
    emptyNoneFound: noun => `No se trobó ${noun}`,
    emptyNothingMatches: query => `No iha correspondencia con “${query}”.`,
    emptyNoneAvailable: noun => `No hay ${noun} disponible encara.`,
    tabPlugins: 'Complementos',
    searchPlugins: 'Buscar plugins...',
    pluginsCount: n => `${n} complementos`,
    pluginsEmptyTitle: 'Ningún plugin trobat',
    pluginsEmptyDesc:
      "Instala un d'un repositorio Git d'asueue — os plugins d'axente permanecen inertes hasta que s'activan.",
    pluginsNoMatch: 'Ningún plugin coincideu a esta busca',
    pluginsLoadFailed: "No s'han podido cargar os plugins",
    pluginsInstall: 'Instalar',
    pluginsInstallOk: name => `Plugin "${name}" instalado`,
    pluginsInstallFailed: "L'instalación ha fallao",
    pluginsInstallPlaceholder: 'propietario/repo o https://github.com/propietario/repo',
    pluginsRescan: 'Reescaneyar',
    pluginsRescanFailed: 'O reescaneyao ha fallao',
    pluginsStatusDisabled: 'desactivao',
    pluginsStatusEnabled: 'activao',
    pluginsSearchFailed: 'A busca en GitHub ha fallao',
    pluginsDiscoverAction: query => `Buscar en GitHub "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositorios etiquetaus con openamer-plugin para "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Res en GitHub para "${query}" — a busca sol trobar repositorios que tengan o topic openamer-plugin, y a busca en GitHub sin autenticar ten un límite de velocidat. Instala un propietario/repo exacto asueue.`,
    pluginsStatusInactive: 'inactivo',
    pluginsToggleFailed: "No s'ha podido cambiar o estado d'o plugin"
  },
  starmap: {
    title: 'Grafo de memoria',
    close: 'Zarrar o grafo de memoria',
    refresh: 'Actualizar',
    memory: 'Memoria',
    filterAll: 'Tot',
    filterUsed: 'Usau',
    filterLearned: 'Aprendiu',
    viewGraph: 'Grafo',
    loadFailed: "No s'ha puesto cargar o grafo de memoria",
    loading: 'Cargando…',
    emptyTitle: "Encara no s'ha aprendiu cosa",
    emptyDesc: 'Mientres OpenAmer creya habilidatz y memorias ta o tuyo treballo, apareixen aquí.',
    share: 'Compartir mapa',
    shareHint:
      "Copia o codigo ta compartir este mapa, u pega un codigo ta cargar-lo. Nomás incluye o disenyo, no o texto d'a tuya memoria u habilidat.",
    shareTitle: 'Importar / exportar mapa',
    sharePlaceholder: 'Pega un codigo de mapa…',
    copy: "Copiar codigo d'o mapa",
    copied: 'Copiau!',
    importMap: 'Importar un mapa',
    importBtn: 'Cargar',
    importEmpty: 'Pega un código de mapa ta cargar-lo.',
    importedBadge: 'mapa importau',
    resetToMine: 'Tornar a o mío mapa',
    subtitle: (nodes, clusters) => `${nodes} habilidatz en ${clusters} categorías`,
    importSuccess: nodes => `S'ha cargau un mapa con ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Zarrar achents',
    title: 'Creyar árbol',
    subtitle: "Actividat en vivo d'os subachents ta o turno actual.",
    emptyTitle: 'No i hai subachents en vivo',
    emptyDesc: 'Cuan un turno delega treballo, os achents fillos transmiten o suyo progreso aquí.',
    running: 'En execución',
    failed: 'Fallau',
    done: 'Feito',
    streaming: 'Transmitindo',
    files: 'Fichers',
    ageNow: 'agora',
    moreFiles: count => `+${count} archivos más`,
    delegation: index => `Delegación ${index}`,
    workers: count => `${count} treballadors`,
    workersActive: count => `${count} activos`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} activos`,
    failedCount: count => `${count} fallaus`,
    toolsCount: count => `${count} ferramientas`,
    filesCount: count => `${count} fichers`,
    updatedAgo: age => `actualizau ${age}`,
    ageSeconds: seconds => `fa ${seconds} s`,
    ageMinutes: minutes => `fa ${minutes} min`,
    ageHours: hours => `fa ${hours} h`,
    ageDays: days => `fa ${days} d`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} s`,
    tokens: value => `${value} fichas`
  },
  commandCenter: {
    close: 'Zarrar o centro de mandos',
    paletteTitle: 'Paleta de mandos',
    back: 'Tornar',
    searchPlaceholder: 'Buscar sesions, vistas y accions',
    goTo: 'Ir ta',
    goToSession: 'Ir ta la sesión',
    branches: 'Ramas',
    commands: 'Comandos',
    commandCenter: 'Centro de comandos',
    appearance: 'Aparencia',
    settings: 'Achustes',
    changeTheme: 'Cambiar tema',
    changeColorMode: 'Cambiar modo de color…',
    pets: {
      title: 'Mascotas',
      placeholder: 'Buscar mascotas…',
      loading: 'Cargando a galería de petdex…',
      error: "No s'ha puesto contactar con a galería de petdex.",
      staleBackend: 'Reiniciar OpenAmer ta usar mascotas — o backend ye anterior a ista funcionalidat.',
      empty: 'No bi ha mascotas que coincidan.',
      turnOff: 'Desactivar',
      turnOn: 'Activar',
      installed: 'Instaladas',
      generatedTag: 'Cheneradas',
      adoptFailed: "No s'ha puesto adoptar ixa mascota.",
      toggleFailed: "No s'ha puesto cambiar l'estau d'a mascota.",
      noneAvailable: 'No bi ha mascotas disponibles — tria una abaixo ta instalar.'
    },
    generatePet: {
      title: 'Chenerar una mascota',
      placeholder: 'Describir una mascota pa chenerar…',
      generate: 'Chenerar',
      generating: 'Chenerando…',
      retry: 'Tornar a intentar',
      hatch: 'Esclatar',
      spawning: 'Apareixendo…',
      hatching: 'Fendo naxer a tuya mascota…',
      hatchingSub: 'Dando-le vida…',
      hatched: 'Ha naixiu!',
      hatchComposing: 'Montando-lo…',
      hatchSaving: 'Ya quasi…',
      namePlaceholder: 'Nombra a tuya mascota',
      staleBackend: 'Actualiza OpenAmer pa chenerar mascotas.',
      backgroundHint: 'Puez zarrar esto — OpenAmer te notificará quan remate.',
      slowProviderHint: 'Esto puet tardar quantos menutos.',
      remix: 'Remezclar',
      remixConfirmTitle: 'Remezclar ista apariencia?',
      remixConfirmBody:
        'Isto chenera un nuevo conchunto de borradors usando iste como punto de partida. Puet tardar bells menutos.',
      genericError: 'A cheneración ha fallau — torna a prebar u triga una suxerencia.',
      referenceImageTooLarge: 'A imachen de referencia ye masiau gran. Usa una de menos de 16 MB.',
      referenceImageInvalid: "No s'ha puesto leyer ixa imachen de referencia. Preba con PNG, JPG, WebP u GIF.",
      adopt: 'Adoptar',
      startOver: 'Tornar a empecipiar',
      promptHint: 'Escripe una descripción y dimpués premi Enter pa creyar cuatre aspectos.',
      readyHint: "Premi Enter pa creyar cuatre aspectos a partir d'a tuya descripción.",
      hatchRow: (_state, done, total) => `Esbozando el marco ${done} de ${total}…`
    },
    installTheme: {
      title: 'Instalar tema…',
      pageTitle: 'Instalar tema',
      placeholder: 'Buscar en o Marketplace de VS Code...',
      loading: 'Buscando en o Marketplace...',
      error: "No s'ha puesto acceder a o Marketplace.",
      empty: 'No i ha temas coincidents.',
      install: 'Instalar',
      installing: 'Instalando...',
      installed: 'Instalau',
      installs: count => `${count} instalacions`
    },
    settingsFields: "Campos d'achustes",
    mcpServers: 'Servidors MCP',
    archivedChats: 'Chats archivaus',
    sections: {
      maintenance: 'Mantenimiento',
      sessions: 'Sesions',
      system: 'Sistema',
      usage: 'Uso'
    },
    sectionDescriptions: {
      maintenance: 'Diagnosticos, copias de seguranza, curador y datos de memoria',
      sessions: 'Buscar y chestionar sessions',
      system: "Estau, rechistros y accions d'o sistema",
      usage: 'Tokens, coste y actividat de habilidatz en o tiempo'
    },
    nav: {
      newChat: {
        title: 'Nueva sesión',
        detail: 'Encetar una sesión nueva'
      },
      settings: {
        title: 'Ajustes',
        detail: "Configurar o escritorio d'OpenAmer"
      },
      skills: {
        title: 'Capacitats',
        detail: 'Habilidatz, ferramientas y servidors MCP'
      },
      messaging: {
        title: 'Mensachería',
        detail: 'Configurar Telegram, Slack, Discord y más'
      },
      artifacts: {
        title: 'Artefactos',
        detail: 'Navegar por resultatos cheneraus'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel de sessions',
        detail: 'Buscar, fixar y chestionar sessions'
      },
      system: {
        title: "Panel d'o sistema",
        detail: "Estau d'a pasarela, rechistros, reiniciar/actualizar"
      },
      usage: {
        title: "Panel d'uso",
        detail: "Tokens, coste y actividat d'habilidatz"
      }
    },
    providerNavigate: 'Navegar',
    providerSessions: 'Sesions',
    refresh: 'Actualizar',
    refreshing: 'Actualizando...',
    noResults: "No s'han trobau resultaus coincidents.",
    pinSession: 'Clavar sesión',
    unpinSession: 'Desclavar sesión',
    exportSession: 'Exportar sesión',
    deleteSession: 'Borrar sesión',
    noSessions: 'Encara no i hai sesions.',
    gatewayRunning: 'Pasarela de mensachería en execución',
    gatewayStopped: 'Pasarela de mensachería aturada',
    restartGateway: 'Reiniciar pasarela',
    gatewayRestartFailed: "Ha fallau o reinicio d'a pasarela.",
    updateOpenAmer: 'Actualizar OpenAmer',
    actionRunning: 'en execución',
    actionDone: 'feito',
    actionFailed: 'fallau',
    actionStartedWaiting: 'Acción iniciada, aguardando estau...',
    loadingStatus: 'Cargando estau...',
    recentLogs: 'Rechistros recients',
    noLogs: "Encara no s'ha cargau garra rechistro.",
    statSessions: 'Sesions',
    statApiCalls: 'Clamadas API',
    statTokens: 'Tokens dentrada/eixida',
    statCost: 'Coste est.',
    loadingUsage: 'Cargando uso...',
    retry: 'Reintentar',
    dailyTokens: 'Tokens diarios',
    input: 'dentrada',
    output: 'eixida',
    noDailyActivity: 'Sin actividat diaria.',
    topModels: 'Modelos prencipals',
    noModelUsage: 'Encara no i hai uso de modelos.',
    topSkills: 'Habilidaz prencipals',
    noSkillActivity: "Encara no i hai actividat d'habilidaz.",
    logFile: 'Fichero de rechistro',
    logLevel: 'Nivel',
    maintenance: {
      curatorNeverRan: 'Nunca executau',
      pause: 'Pausar',
      resume: 'Continar',
      runNow: 'Executar agora',
      memoryData: 'Datos de memoria',
      memoryDataDesc: 'Fichers de memoria integraus inxectaus en cada sesión',
      builtinMemory: 'integrado',
      memoryFile: "Memoria de l'achent (MEMORY.md)",
      userFile: "Perfil d'usuario (USER.md)",
      empty: 'vuedo',
      resetMemory: 'Restablir memoria',
      resetUser: 'Restablir perfil',
      resetAll: 'Restablir tot',
      resetFailed: 'Fallo en restablir memoria',
      running: 'Executando...',
      viewLog: "Rechistro d'accions",
      runOps: 'Diagnosticos',
      doctor: 'Executar doctor',
      doctorDesc: "Comprobar a salut d'a instalación, configuración y proveedors",
      securityAudit: 'Auditoría de seguridat',
      securityAuditDesc: 'Escanear configuración y habilidatz por achustes de risgo',
      backup: 'Crear copia de seguridat',
      backupDesc: 'Comprimir configuración, memorias, habilidatz y sesions',
      debugShare: 'Compartir depuración',
      debugShareDesc:
        "Puyar un informe censurau + rechistros, obtener enlaces compartibles (s'elimina automaticament en 6h)",
      debugShareRunning: 'Puyando informe de depuración...',
      debugShareLinks: 'Enlaces para compartir',
      debugShareFailed: 'Ha fallau compartir depuración',
      copyLink: 'Copiar enlace',
      linkCopied: 'Enlace copiau',
      curator: 'Curador de habilidatz',
      curatorDesc: "Revisión en segundo plano que archiva habilidatz obsoletas creyadas por l'agente",
      curatorPaused: 'Pausau',
      curatorActive: 'Activo',
      curatorDisabled: 'Desactivau',
      curatorLastRun: when => `Última ejecución ${when}`,
      memoryProvider: name => `Proveedor activo: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Eliminar ${target}? Isto no se puede revertir.`,
      resetDone: files => `Eliminau ${files}.`,
      actionStarted: name => `${name} iniciau — seguindo o rechistro...`,
      actionFailed: name => `No s'ha puesto iniciar ${name}`
    },
    logSearchPlaceholder: 'Filtrar linias de rechistro...',
    startInBranch: branch => `Nueva conversación en ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sesiones activas ${count}`,
    days: count => `${count}d`,
    actualCost: cost => `real ${cost}`,
    noUsage: period => `No hay uso en los últimos ${period} días.`,
    actions: count => `${count} accions`
  },
  messaging: {
    search: 'Mirar mensachería...',
    loading: 'Cargando plataformas de mensachería...',
    loadFailed: 'Fallo en cargar plataformas de mensachería',
    states: {
      connected: 'Connectau',
      connecting: 'Connectando',
      disabled: 'Desactivau',
      gateway_stopped: 'Pasarela de mensaches aturada',
      not_configured: 'Necesita configuración',
      pending_restart: 'Cal reiniciar',
      retrying: 'Reintentando',
      startup_failed: "Falló l'inicio",
      fatal: 'Error'
    },
    unknown: 'Desconoixiu',
    hintPendingRestart: "Reinicia la pasarela dende a barra d'estau pa aplicar iste cambio.",
    hintGatewayStopped: "Inicia la pasarela dende a barra d'estau pa connectar.",
    credentialsSet: 'Credencials configuradas',
    needsSetup: 'Necesita configuración',
    gatewayStopped: 'Pasarela de mensaches aturada',
    getCredentials: 'Obtiene as tuyas credencials',
    openSetupGuide: 'Ubrir guida de configuración',
    required: 'Obligatorio',
    recommended: 'Recomendau',
    noTokenNeeded:
      "Ista plataforma no necesita un token aquí. Usa la guida de configuración d'alto, dimpués activa-lo abaixo.",
    enabled: 'Activau',
    disabled: 'Desactivau',
    unsavedChanges: 'Cambios sin guardar',
    saving: 'Guardando...',
    saveChanges: 'Guardar cambios',
    saved: 'Guardau',
    replaceValue: 'Reemplazar o valor actual',
    openDocs: 'Ubrir docs',
    restartToApply: 'Iste cambio prene efecto dimpués de reiniciar o gateway.',
    restartToReconnect: 'As credencials nuevas prenen efecto dimpués de reiniciar o gateway.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: "Token d'o bot",
        help: 'Crea un bot con @BotFather, dimpués pega o token que te da.',
        placeholder: "Pega o token d'o bot de Telegram"
      },
      TELEGRAM_ALLOWED_USERS: {
        label: "IDs d'usuario de Telegram permitius",
        help: 'Recomendau. IDs numericos separaus por comas de @userinfobot. Sin esto, qualsiquier persona puede ninviar mensaches directos a o tuyo bot.'
      },
      TELEGRAM_PROXY: {
        label: "URL d'o proxy",
        help: 'Solo necesario en rets an Telegram ye bloquiau.'
      },
      DISCORD_BOT_TOKEN: {
        label: "Token d'o bot",
        help: 'Crea una aplicación en o Portal de Desenvolvedors de Discord, anyade un bot y dimpués pega o suyo token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: "IDs d'usuario de Discord permitius",
        help: "Recomendau. IDs d'usuario de Discord separaus por comas."
      },
      SLACK_APP_TOKEN: {
        help: "Usa o token de livel d'aplicación necesario ta o modo Socket.",
        placeholder: "Pega o token d'aplicación de Slack",
        label: "Token d'a aplicación de Slack"
      },
      SLACK_ALLOWED_USERS: {
        label: "IDs d'usuario de Slack permitius",
        help: "Recomendau. IDs d'usuario de Slack separaus por comas."
      },
      MATTERMOST_URL: {
        label: "URL d'o servidor",
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: "Token d'o bot"
      },
      MATTERMOST_ALLOWED_USERS: {
        label: "IDs d'usuario permitius",
        help: "Recomendau. IDs d'usuario de Mattermost separaus por comas."
      },
      MATRIX_HOMESERVER: {
        label: "URL d'o homeserver",
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: "Token d'acceso"
      },
      MATRIX_USER_ID: {
        label: "ID d'usuario d'o bot",
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: "IDs d'usuario de Matrix permitius",
        help: "Recomendau. IDs d'usuario separaus por comas en formato @user:server."
      },
      SIGNAL_HTTP_URL: {
        label: "URL d'o puent de Signal",
        placeholder: 'http://127.0.0.1:8080',
        help: "URL d'un puent REST de signal-cli en execución."
      },
      SIGNAL_ACCOUNT: {
        label: 'Numero de telefono',
        help: 'O numero rechistrau con a tuya puent signal-cli.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Estilo de respuesta',
        help: 'primero, totz, u desactivau.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Permitir a totz os usuarios de Discord',
        help: 'Nomás desembolique. Si ye true, qualsiquier puede ninviar DM a o bot sin lista de permitius.'
      },
      DISCORD_HOME_CHANNEL: {
        label: "ID d'o canal prencipal",
        help: 'Canal a on o bot ninvia mensaches proactivos (salida de cron, recordatorios).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: "Nombre d'o canal prencipal",
        help: "Nombre visible d'o canal prencipal en rechistros y salida d'estau."
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: "Permitir a totz os usuarios d'iMessage",
        help: 'Si ye true, omitir a lista de permitius de BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Permitir a totz os usuarios de Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Canal prencipal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Permitir a totz os usuarios de QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Canal prencipal de QQ',
        help: 'Canal u grupo por defecto pa la entrega de cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: "Nombre d'o canal prencipal de QQ"
      },
      SLACK_BOT_TOKEN: {
        label: "Token d'o bot de Slack",
        help: "Usar o token d'o bot d'OAuth & Permissions dimpués d'instalar a tuya aplicación de Slack.",
        placeholder: "Pegar o token d'o bot de Slack"
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Usuarios de Signal permitius',
        help: 'Recomendau. Identificadors de Signal separaus por comas.'
      },
      WHATSAPP_ENABLED: {
        label: 'Activar a puent de WhatsApp',
        help: "S'achusta automaticament con o commutador d'abaixo. No lo toques si no sabes que lo necesitas."
      },
      WHATSAPP_MODE: {
        label: 'Modo puent'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Usuarios de WhatsApp permitius',
        help: 'Recomendau. Numeros de telefono u IDs de WhatsApp separaus por comas.'
      }
    },
    advanced: count => `Abanzau (${count})`,
    clearField: key => `Limpiar ${key}`,
    enableAria: name => `Activar ${name}`,
    disableAria: name => `Desactivar ${name}`,
    platformEnabled: name => `${name} activau`,
    platformDisabled: name => `${name} desactivau`,
    setupSaved: name => `Configuración de ${name} alzada`,
    keyCleared: key => `${key} limpiau`,
    setupUpdated: name => `S'ha actualizau la configuración de ${name}.`,
    failedUpdate: name => `Fallo al actualizar ${name}`,
    failedSave: name => `Fallo al guardar ${name}`,
    failedClear: key => `Fallo al limpiar ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Buscar webhooks...',
    loading: 'Cargando webhooks...',
    loadFailed: "No s'han puesto cargar os webhooks",
    hint: 'Os cambios de subscripción se recargan en calient una vegada que o receptor ye en marcha. As subscripcions desactivadas refusan os eventos entrants.',
    empty: 'Encara no i hai subscripcions de webhooks.',
    disabledTitle: 'Receptor de webhooks desactivau',
    disabledBody:
      "Os webhooks son una plataforma de puerta d'entrada propia. Activa-los aquí pa acceptar eventos HTTP entrants; os canals de chat només calen quan una subscripción entrega a Telegram, Discord, Slack u atro canal.",
    enable: 'Activar webhooks',
    enabling: 'Activando...',
    enableRow: 'Activar',
    disableRow: 'Desactivar',
    delete: 'Borrar',
    deleting: 'Eliminando...',
    deleted: 'Webhook eliminau',
    deleteTitle: 'Eliminar webhook',
    deleteDescPrefix: 'Isto eliminará permanentment',
    deleteDescSuffix: '. Isto no se puet desfer.',
    newSubscription: 'Nueva suscripción',
    restarting: 'Reiniciando gateway...',
    restartNeeded:
      'Os webhooks son activaus, pero a gateway encara necesita reiniciar-se antes que o receptor pueda connectar-se.',
    restartGateway: 'Reiniciar gateway',
    restartingGateway: 'Reiniciando...',
    enabledRestarting: 'Webhooks activaus; reiniciando gateway...',
    all: '(totz)',
    deliverOnly: 'solament entregar',
    createdTitle: 'Suscripción creyada',
    createdSecretHint: 'Copia o secreto agora — solament se muestra una vegada.',
    webhookUrl: "URL d'o webhook",
    secretOnce: 'Secreto (mostrau una vegada)',
    done: 'Feito',
    fieldName: 'Nombre',
    fieldNamePlaceholder: 'p. ex. github-push',
    fieldDescription: 'Descripción',
    fieldDescriptionPlaceholder: 'Qué fa iste webhook (opcional)',
    fieldEvents: 'Eventos',
    fieldEventsPlaceholder: 'separaus por comas, deixar vuedo pa tot',
    fieldSkills: 'Habilidatz',
    fieldSkillsPlaceholder: "nombres d'habilidatz separaus por comas (opcional)",
    fieldDeliver: 'Entregar a',
    fieldDeliverOnly: 'Entregar nomás o payload',
    fieldPrompt: 'Indicación',
    fieldPromptPlaceholder: "Instruccions pa l'achent quan se dispare iste webhook (opcional)",
    nameRequired: 'Nombre obligatorio',
    create: 'Crear',
    creating: 'Creyando...',
    created: 'Creyau',
    copy: 'Copiar',
    deliverOptions: {
      log: 'Rechistro',
      email: 'Correu',
      github_comment: 'Comentario de GitHub',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    subscriptions: (count: number) => `Suscriptions (${count})`,
    enabled: (name: string) => `Activau: "${name}"`,
    disabled: (name: string) => `Desactivau: "${name}"`,
    deleteFailed: (name: string) => `Fallo al eliminar "${name}"`,
    toggleFailed: (name: string) => `Fallo al actualizar "${name}"`,
    restartFailed: (detail: string) => `Reinicio del gateway falló${detail}`,
    createFailed: (detail: string) => `Fallo al crear: ${detail}`
  },
  profiles: {
    close: 'Zarrar perfils',
    nameHint: "Letras minusclas, dichitos, guions y guions baixos. Ha d'empecipiar con una letra u un dichito.",
    title: 'Perfils',
    search: 'Buscar perfils...',
    loading: 'Cargando perfils...',
    newProfile: 'Nuevo perfil',
    allProfiles: 'Totz os perfils',
    showAllProfiles: 'Amostrar totz os perfils',
    manageProfiles: 'Chestionar perfils…',
    noProfiles: 'Encara no i hai perfils.',
    selectPrompt: 'Seleccione un perfil pa veyer os suyos detalles.',
    refresh: 'Actualizar perfils',
    refreshing: 'Actualizando perfils',
    default: 'predeterminau',
    defaultBadge: 'Predeterminau',
    rename: 'Renombrar',
    renameMenu: 'Renombrar…',
    editSoul: 'Editar SOUL.md…',
    copySetup: 'Copiar configuración',
    copying: 'Copiando...',
    modelLabel: 'Modelo',
    skillsLabel: 'Habilidaz',
    notSet: 'No definito',
    soulDesc: "O prompt d'o sistema y as instruccions de persona incrustadas en iste perfil.",
    soulOptional: 'opcional',
    soulPlaceholderCloned: 'clonau',
    soulPlaceholderEmpty: 'vuedo',
    unsavedChanges: 'Cambios sin alzar',
    loadingSoul: 'Cargando SOUL.md...',
    emptySoul: 'SOUL.md vuedo — prencipia a escribir a persona...',
    saving: 'Alzando...',
    saveSoul: 'Alzar SOUL.md',
    deleteTitle: 'Borrar perfil?',
    deleteDescPrefix: 'Isto borrará',
    deleteDescMid: 'y quitará o suyo',
    deleteDescSuffix: 'directorio. Isto no se puede desfer.',
    deleting: 'Eliminando...',
    createDesc: 'Os perfils son entornos OpenAmer independients: configuración, habilidatz y SOUL.md separaus.',
    nameLabel: 'Nombre',
    cloneFrom: 'Clonar dende',
    cloneFromNone: 'Dengún (vuedo)',
    cloneFromDesc: "Copia configuración, habilidatz y SOUL.md d'o perfil d'orichen trigau.",
    cloneFromDefault: 'Clonar dende o predeterminau',
    cloneFromDefaultDesc: "Copia configuración, habilidatz y SOUL.md d'o tuyo perfil predeterminau.",
    nameRequired: 'O nombre ye obligatorio.',
    creating: 'Creyando...',
    createAction: 'Creyar perfil',
    renameTitle: 'Renombrar perfil',
    renameDescPrefix: "O renombramiento actualiza o directorio d'o perfil y qualsequier script envolvedor en",
    renameDescSuffix: '.',
    newNameLabel: 'Nuevo nombre',
    renaming: 'Renombrando...',
    created: 'Perfil creyau',
    renamed: 'Perfil renombrau',
    deleted: 'Perfil eliminau',
    setupCopied: 'Comando de configuración copiau',
    soulSaved: 'SOUL.md guardau',
    failedLoad: 'No se podioron cargar os perfils',
    failedDelete: 'No se podió borrar o perfil',
    failedCopy: 'No se podió copiar o comando de configuración',
    failedLoadSoul: 'No se podió cargar SOUL.md',
    failedSaveSoul: 'No se podió guardar SOUL.md',
    failedCreate: 'No se podió crear o perfil',
    failedRename: 'No se podió renombrar o perfil',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Cambiar a ${name}`,
    actionsFor: name => `Accions pa ${name}`,
    color: '색상…',
    colorFor: name => `Color pa ${name}`,
    setColor: color => `Establecer color ${color}`,
    autoColor: 'Automatico',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'entorno',
    soulPlaceholder: mode => `El prompt del sistema / persona para este perfil.
Dejar en blanco para mantener el valor por defecto ${mode}.`,
    invalidName: hint => `Nombre inválido. ${hint}`
  },
  cron: {
    close: 'Zarrar cron',
    title: 'Treballos programaus',
    search: 'Buscar treballos cron...',
    loading: 'Cargando treballos cron...',
    states: {
      enabled: 'activau',
      scheduled: 'programau',
      running: 'executando',
      paused: 'pausau',
      disabled: 'desactivau',
      completed: 'completau',
      error: '오류'
    },
    deliveryLabels: {
      local: 'Este escritorio',
      email: 'Correu',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Diariament',
      weekdays: 'Días laborables',
      weekly: 'Semanalment',
      monthly: 'Mensualment',
      hourly: 'Cada hora',
      'every-15-minutes': 'Cada 15 minutos',
      custom: 'Personalizau'
    },
    scheduleHints: {
      daily: 'Cada día a las 9:00',
      weekdays: 'De luns a viernes a las 9:00',
      weekly: 'Cada luns a las 9:00',
      monthly: 'Primer día de cada mes a las 9:00',
      hourly: 'A cada hora en punto',
      'every-15-minutes': 'Cada 15 minutos',
      custom: 'Sintaxi Cron u luengache natural'
    },
    days: {
      '0': 'Domingo',
      '1': 'Luns',
      '2': 'Martes',
      '3': 'Miercols',
      '4': 'Chueves',
      '5': 'Viernes',
      '6': 'Sabado',
      '7': 'Domingo'
    },
    topOfHour: 'A cada hora en punto',
    newCron: 'Nuevo cron',
    emptyDescNew:
      'Programa un prompt ta executar-lo con una expresión cron. OpenAmer lo executará y ninviará os resultaus a lo destín que trigas.',
    emptyDescSearch: 'Preba una busca más ampla.',
    emptyTitleNew: 'Encara no i hai treballos programaus',
    emptyTitleSearch: 'No i hai coincidencias',
    last: 'Zaguer:',
    next: 'Siguient:',
    noRuns: 'Encara no i hai execucions',
    manage: 'Chestionar',
    showRuns: 'Amostrar execucions',
    hideRuns: 'Amagar execucions',
    runHistory: "Historial d'execucions",
    actionsTitle: 'Accions de treballo cron',
    resume: 'Reanudar cron',
    pause: 'Pausar cron',
    resumeTitle: 'Reanudar',
    pauseTitle: 'Pausar',
    triggerNow: 'Executar agora',
    edit: 'Editar cron',
    deleteTitle: '¿Eliminar a tarea cron?',
    deleteDescPrefix: 'Isto eliminará',
    deleteDescSuffix: "permanentment. Deixará d'executar-se immediatament.",
    deleting: 'Eliminando...',
    resumed: 'Cron reanudau',
    paused: 'Cron pausau',
    triggered: 'Cron executau',
    deleted: 'Cron eliminau',
    created: 'Cron creyau',
    updated: 'Cron actualizau',
    failedLoad: 'No se podioron cargar as tareas cron',
    failedUpdate: 'No se podió actualizar a tarea cron',
    failedTrigger: 'No se podió executar a tarea cron',
    failedDelete: 'No se podió eliminar a tarea cron',
    failedSave: "No s'ha puesto alzar a tarea cron",
    editTitle: 'Editar tarea cron',
    createTitle: 'Nueva tarea cron',
    editDesc: "Actualiza l'horario, a indicación u o destín d'entrega. Os cambeos s'aplican en a siguient execución.",
    createDesc:
      'Programa una indicación pa executar-se automaticament. Usa sintaxi cron u una frase natural como «cada 15 menutos».',
    nameLabel: 'Nombre',
    namePlaceholder: "Resumen d'o maitín",
    promptLabel: 'Indicación',
    promptPlaceholder: 'Resume os míos filos de Slack no leitos y ninvia-me por correu os 5 prencipals...',
    frequencyLabel: 'Frecuencia',
    deliverLabel: 'Entregar a',
    deliverNeedsHomeChannel: "Estableix primero un canal d'inicio",
    modelLabel: 'Modelo',
    modelDefault: 'Por defecto (modelo global)',
    customScheduleLabel: 'Horario personalizau',
    customPlaceholder: '0 9 * * * u dias laborables a las 9',
    customHint: 'Expresión cron, u frases como «cada hora» u «dias laborables a las 9».',
    optional: 'Opcional',
    promptRequired: 'La indicación ye obligatoria.',
    promptScheduleRequired: "La indicación y l'horario son obligatorios.",
    scheduleRequired: 'La programación ye obligatoria.',
    scriptOnlyEditHint: "Treballo nomás de script (sin prompt d'IA). Id. de treballo:",
    saveChanges: 'Alzar cambios',
    createAction: 'Crear cron',
    tabs: {
      jobs: 'Treballos',
      blueprints: 'Plantillas'
    },
    blueprints: {
      tab: 'Plantillas',
      startFrom: 'Empezar dende',
      custom: 'Personalizau',
      subtitle: 'Automatizacions listas',
      dialogDesc: 'Replena os detalles y programa-lo.',
      scheduleIt: 'Programar-lo',
      scheduling: 'Programando...',
      scheduled: 'Plantilla programada',
      loading: 'Cargando plantillas...',
      failedLoad: 'Error en cargar plantillas',
      emptyTitle: 'No i hai plantillas disponibles',
      emptyDesc: "No i hai plantillas d'automatización disponibles en iste backend."
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `día ${value}`,
    everyDayAt: time => `Cada día a las ${time}`,
    weekdaysAt: time => `Días laborables a las ${time}`,
    everyDayOfWeekAt: (day, time) => `Cada ${day} a las ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mensual el día ${dayOfMonth} a las ${time}`,
    everyHourAt: minute => `Cada hora a las :${minute}`,
    actionsFor: title => `Accions pa ${title}`,
    runOk: 'Correcto',
    runFailed: 'Fallo'
  },
  artifacts: {
    search: 'Buscar artefactos...',
    refresh: 'Actualizar artefactos',
    refreshing: 'Actualizando artefactos',
    indexing: "Indexando artefactos recients d'a sesión",
    tabAll: 'Tot',
    tabImages: 'Imachens',
    tabFiles: 'Fichers',
    tabLinks: 'Vinclos',
    noArtifactsTitle: "No s'han trobau artefactos",
    noArtifactsDesc:
      'As imachens cheneradas y as salidas de fichers apareixerán aquí a midida que as sesions las produzcan.',
    failedLoad: "No s'han podiu cargar os artefactos",
    openFailed: "No s'ha podiu ubrir",
    itemsImage: 'imachens',
    itemsLink: 'vinclos',
    itemsFile: 'fichers',
    itemsGeneric: 'elementos',
    zero: '0',
    colTitleLink: "Títol d'o vinclo",
    colTitleFile: 'Nombre',
    colTitleDefault: 'Títol / nombre',
    colLocationLink: 'URL',
    colLocationFile: 'Ruta',
    colLocationDefault: 'Localización',
    colSession: 'Sesión',
    kindImage: 'imachen',
    kindFile: 'fichero',
    kindLink: 'vinclo',
    copyUrl: 'Copiar URL',
    copyPath: 'Copiar ruta',
    rangeOf: (start, end, total) => `${start}-${end} de ${total}`,
    goToPage: (itemLabel, page) => `Ir a la página ${itemLabel} ${page}`,
    chat: 'Charra'
  },
  sidebar: {
    groupAriaUngrouped: 'Agrupar sesions per espacio de treballo',
    showProjects: 'Amostrar prochectos',
    showSessions: 'Amostrar sesions',
    groupTitleGrouped: 'Desagrupar sesions',
    groupTitleUngrouped: 'Agrupar per espacio de treballo',
    allPinned: 'Tot aquí ye fixau. Desfixa un chat pa amostrar-lo en recients.',
    noWorkspace: 'Sin espacio de treballo',
    noProject: 'Sin prochecto',
    projectEmpty: 'Encara no i hai sesions',
    noSessions: 'Encara no i hai sesions',
    projects: {
      sectionLabel: 'Prochectos',
      newButton: 'Nuevo prochecto',
      createTitle: 'Nuevo prochecto',
      createDesc: 'Nombra un espacio de treballo y anyade una u mas carpetas.',
      renameTitle: 'Renombrar prochecto',
      addFolderTitle: 'Anyadir carpeta',
      namePlaceholder: 'p. ex. Skunkworks',
      foldersLabel: 'Carpetas',
      ideaPlaceholder: '¿De qué tracta iste prochecto? (guardau en IDEA.md)',
      ideaGenerate: 'Generar ideya',
      ideaGenerating: 'Generando…',
      ideaShuffle: 'Barachar plantillas',
      noFolders: "Encara no s'ha adhibiu garra carpeta.",
      addFolder: 'Adhibir carpeta',
      primaryBadge: 'primario',
      removeFolder: 'Quitar',
      create: 'Crear',
      menu: "Accions d'o prochecto",
      menuRename: 'Renombrar',
      menuAppearance: 'Aparencia',
      noColor: 'Sin color',
      menuAddFolder: 'Adhibir carpeta',
      menuSetActive: 'Activar',
      menuDelete: 'Borrar',
      reveal: 'Amostrar en carpeta',
      copyPath: 'Copiar ruta',
      removeFromSidebar: "Amagar d'a barra lateral",
      createFailed: "No s'ha puesto crear o prochecto",
      staleBackend:
        "Actualiza o backend d'OpenAmer ta creyar prochectos — o tuyo backend ye más viello que ista aplicación d'escritorio (Configuración → Actualizacions → Backend).",
      deleteConfirm:
        "Isto quita o prochecto alzau d'OpenAmer. Os fichers, os repos de git y os árbols de treballo no se tocan.",
      startWork: 'Nuevo árbol de treballo',
      newWorktreeTitle: 'Nuevo árbol de treballo',
      newWorktreeDesc: 'Nombra a rama ta iste árbol de treballo.',
      branchPlaceholder: 'p. eix. my-feature',
      baseBranchPlaceholder: 'Buscar ramas…',
      baseBranchNone: "No s'han trobau ramas",
      startWorkFailed: "No s'ha podiu creyar o árbol de treballo",
      convertBranch: 'Convertir una rama…',
      convertBranchTitle: 'Convertir una rama',
      convertBranchDesc: 'Ubrir ramas con checkout, u creyar un árbol de treballo ta una rama libre.',
      convertBranchPlaceholder: 'Buscar ramas…',
      convertBranchInstead: 'Convertir una rama existent',
      branchOpenExisting: 'ubrir',
      branchSwitchHome: 'cambiar ta inicio',
      branchCreateWorktree: 'nuevo árbol de treballo',
      branchesLoading: 'Cargando ramas…',
      noBranches: "No s'han trobau ramas",
      removeWorktree: 'Quitar árbol de treballo',
      removeWorktreeFailed: "No s'ha puesto quitar o worktree (¿cambeos sin confirmar?)",
      removeWorktreeConfirm:
        "Quitar-lo de git (borra o directorio d'o worktree; a rama se mantiene), u nomás amagar o carril d'a barra lateral y deixar o worktree en o disco.",
      removeWorktreeDirty:
        'Este worktree tien cambeos sin confirmar. Quitar-lo a la fuerza (descarta ixos cambeos), u nomás amagar o carril y mantener-lo en o disco.',
      forceRemove: 'Quitar a la fuerza',
      back: 'Totz os prochectos',
      ideaLabel: 'Idee',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Ubrir ${label}`,
      reorder: label => `Reordenar ${label}`,
      toggle: label => `Alternar as sesions de ${label}`
    },
    nav: {
      'new-session': 'Nueva sesión',
      skills: 'Capacidatz',
      messaging: 'Mensachería',
      artifacts: 'Artefactos'
    },
    searchAria: 'Buscar sesions',
    searchPlaceholder: 'Buscar sesions…',
    clearSearch: 'Limpiar busca',
    results: 'Resultaus',
    pinned: 'Fixaus',
    sessions: 'Sesions',
    cronJobs: 'Tarefas cron',
    groupAriaGrouped: 'Amostrar as sesions como una sola lista',
    loading: 'Cargando…',
    loadMore: 'Cargar más',
    row: {
      pin: 'Ficar',
      unpin: 'Desficar',
      copyId: 'Copiar ID',
      export: 'Exportar',
      branchFrom: 'Rama',
      rename: 'Renombrar',
      archive: 'Archivar',
      newWindow: 'Nueva finestra',
      hideTabBar: 'Amagar a barra de pestanyas',
      openInNewTab: 'Ubrir en una nueva pestanya',
      openInSplit: 'Ubrir en división',
      copyIdFailed: "No s'ha puesto copiar o ID d'a sesión",
      sessionActions: "Accions d'a sesión",
      sessionRunning: 'Sesión en execución',
      needsInput: 'Necesita a tuya dentrada',
      waitingForAnswer: 'Asperando a tuya respuesta',
      finishedUnread: 'Rematado — no leito',
      backgroundRunning: 'Tarea en segundo plano en execución',
      renamed: 'Renombrada',
      renameFailed: 'Renombramiento fallau',
      renameTitle: 'Renombrar sesión',
      renameDesc: 'Da a iste chat un títol memorable. Deixa-lo vuedo pa limpiar.',
      untitledPlaceholder: 'Sesión sin títol',
      ageNow: 'agora',
      actionsFor: title => `Accions ta ${title}`,
      handoffOrigin: platform => `Transferiu dende ${platform}`,
      ownedByProfile: profile => `Perfil: ${profile}`,
      untitledChat: id => `Charra ${id}`,
      ageDay: 'd',
      ageHour: 'h',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Hue mas temprano',
      yesterday: 'Ahiere',
      thisWeek: 'Antes ista semana',
      lastWeek: 'Zaguera semana',
      thisMonth: 'Antes iste mes'
    },
    noMatch: query => `No hay sesiones que coincidan con “${query}”.`,
    shiftClickHint: 'Clic con Shift en una charra pa fixar-la',
    newSessionIn: label => `Nueva sesión en ${label}`,
    showMoreIn: (count, label) => `Amostrar ${count} mas en ${label}`,
    loadCount: step => `Cargar ${step} mas`
  },
  composer: {
    message: 'Mensache',
    placeholderStarting: 'Encetando OpenAmer...',
    placeholderReconnecting: 'Reconnectando a OpenAmer…',
    placeholderFollowUp: 'Ninviar seguimiento',
    startVoice: 'Encetar conversación de voz',
    queueMessage: 'Encolar mensache',
    steer: 'Guiar a execución actual',
    stop: 'Aturar',
    send: 'Ninviar',
    speaking: 'Parlando',
    transcribing: 'Transcribindo',
    thinking: 'Pensando',
    muted: 'Silenciau',
    listening: 'Ascuitando',
    muteMic: 'Silenciar o micrófono',
    unmuteMic: 'Activar o micrófono',
    stopListening: "Deixar d'ascuitar y ninviar",
    stopShort: 'Aturar',
    endConversation: 'Rematar conversación de voz',
    endShort: 'Rematar',
    stopDictation: 'Aturar dictau',
    transcribingDictation: 'Transcribindo dictau',
    voiceDictation: 'Dictau por voz',
    speakReplies: 'Leyer respuestas en voz alta',
    stopSpeakingReplies: 'Aturar leyer respuestas en voz alta',
    lookupLoading: 'Buscando…',
    lookupNoMatches: 'No i hai coincidencias.',
    lookupTry: 'Preba',
    lookupOr: 'u',
    commonCommands: 'Comandos comuns',
    hotkeys: 'Atallos de teclau',
    helpFooter: 'ubre o panel completo · retroceso zarra',
    commandDescs: {
      '/help': 'lista completa de comandos + atallos',
      '/clear': 'encetar una nueva sesión',
      '/resume': 'reanudar una sesión anterior',
      '/details': "controlar o nivel de detalle d'a transcripción",
      '/copy': "copiar a selección u o zaguer mensache de l'asistent",
      '/quit': "eixir d'openamer"
    },
    hotkeyDescs: {
      'composer.mention': 'referenciar fichers, carpetas, urls, git',
      'composer.slash': 'paleta de comandos slash',
      'composer.help': 'esta aduya rapida (borrar pa descartar)',
      'composer.sendNewline': 'ninviar · Shift+Enter pa nueva linia',
      'composer.sendQueued': 'ninviar o siguient turno en coda',
      'keybinds.openPanel': 'totz os atallos de teclau',
      'composer.cancel': 'zarrar popover · cancelar execución',
      'composer.history': 'cambiar popover / historial'
    },
    attachUrlTitle: 'Adhibir una URL',
    attachUrlDesc: 'OpenAmer trayerá a pachina y la incluirá como contexto pa este turno.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Incluir a URL completa, p. eix.',
    attach: 'Adhibir',
    attachmentOnly: "Turno nomás d'adchuntos",
    emptyTurn: 'Turno vuedo',
    editingInComposer: 'Editando en o compositor',
    editingQueuedInComposer: 'Editando o turno en coda en o compositor',
    queueEdit: 'Editar',
    queueSendNext: 'Siguient',
    queueSend: 'Ninviar',
    queueDelete: 'Borrar',
    queueResume: 'Continuar',
    queueResumeTip: 'Pausau por Stop — continar ninviando os turnos en coda',
    queueStuckTitle: 'Mensache en coda no ninviato',
    queueStuckBody:
      'Un turno en coda continó fallando en ninviar-se. Encara ye en a coda — preba a ninviar-lo de nuevo.',
    previewUnavailable: 'Vista previa no disponible',
    dictating: 'Dictando',
    preparingAudio: "Preparando l'audio",
    speakingResponse: 'Decindo a respuesta',
    readingAloud: 'Leyendo en voz alta',
    themeSuggestions: "Sucherencias de temas d'escritorio",
    noMatchingThemes: 'No i hai temas que coincidan.',
    themeTryPre: 'Preba',
    themeTryPost: '.',
    attachLabel: 'Adchuntar',
    files: 'Ficheros…',
    folder: 'Carpeta…',
    images: 'Imachens…',
    pasteImage: 'Pegar imachen',
    promptSnippets: 'Retallos de prompt…',
    tipPre: 'Consello: escribe',
    tipPost: 'ta referenciar ficheros en linia.',
    snippetsTitle: 'Retallos de prompt',
    snippetsDesc: 'Tría un prompt inicial pa ficar-lo en o compositor.',
    dropFiles: 'Suelta fichers pa adchuntar',
    dropSession: 'Suelta pa enlazar este chat',
    snippets: {
      codeReview: {
        label: 'Revisión de código',
        description: 'Audita o cambio actual por regresions, casos limite pasaus y prebas faltants.',
        text: 'Revisa esto por fallos, regresions y prebas faltants.'
      },
      implementationPlan: {
        label: "Plan d'implementación",
        description: 'Esbosa un enfoque antes de tocar o código pa mantener o diff centrau.',
        text: "Fes un plan d'implementación conciso antes de cambiar código."
      },
      explainThis: {
        label: 'Explica esto',
        description: 'Recorre cómo funciona o código seleccionau y enlaza os fichers clau.',
        text: 'Explica cómo funciona esto y indica-me os fichers clau.'
      }
    },
    wakingProfile: profile => `Despertando a ${profile}…`,
    newSessionPlaceholders: [
      'Qué imos a construir?',
      'Da-le una fayena a OpenAmer',
      '¿Qué tienes en mente?',
      'Describe lo que necesitas',
      '¿Qué queremos abordar?',
      'Pregunta cualquier cosa',
      'Empieza con un objetivo'
    ],
    followUpPlaceholders: [
      'Enviar un seguimiento',
      'Añadir más contexto',
      'Refinar la solicitud',
      '¿Qué sigue?',
      'Sigue adelante',
      'Impúlselo más',
      'Ajustar o continuar'
    ],
    queued: count => `${count} En coda`,
    queuedPaused: count => `${count} En coda — en pausa`,
    attachments: count => `${count} adchunto${count === 1 ? '' : 's'}`,
    previewLabel: label => `Vista previa ${label}`,
    couldNotPreview: label => `No se pudo previsualizar ${label}`,
    removeAttachment: label => `Borrar ${label}`,
    url: 'URL…',
    promptLab: {
      title: 'Laboratorio de prompts',
      description: 'Busca, navega por temas u guarda os teus propios prompts.',
      searchPlaceholder: 'Trobar prompts',
      saved: 'Prompts guardados',
      savedEmpty: 'Encara no hai prompts guardados',
      topicsTitle: 'Temas',
      showLess: 'Mostrar menos',
      showMore: 'Mostrar más',
      filterAll: 'Todos',
      filterCore: 'OpenAmer',
      filterOwn: 'Os míos',
      empty: 'Ningún prompt coincide',
      emptyHint: 'Tria outro tema u limpia a busca.',
      newPrompt: 'Nuevo prompt',
      newPromptTitle: 'Título',
      newPromptBody: 'Texto do prompt con [placeholders]',
      savePrompt: 'Guardar prompt',
      cancelPrompt: 'Cancelar',
      bookmark: 'Marcar prompt como favorito',
      unsavePrompt: 'Quitar marcador',
      removePrompt: 'Eliminar prompt',
      suggestedByCore: 'Sugerido per OpenAmer',
      createdByYou: 'Creado per tu',
      insertHint: 'sobre un prompt lo inserta en o compositor',
      topics: {
        analyze: 'Analizar',
        ask: 'Preguntar',
        assist: 'Asistir',
        followUp: 'Seguimiento',
        code: 'Codigo',
        create: 'Crear',
        edit: 'Editar',
        learn: 'Aprender',
        optimize: 'Optimizar',
        personalize: 'Personalizar',
        prepare: 'Preparar',
        troubleshoot: 'Diagnosticar'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "Compara l'analís asistiu por IA con l'analís manual pa [purpose]: fortalezas, puntos ciegos y qué metodo gana en cada caso.",
          title: 'Comparar IA con analís manual'
        },
        'compare-options': {
          body: 'Lista pros y contras de [Option A] y [Option B] pa [project] con os mesmos criterios, y dimpués recomienda uno con a razón.',
          title: 'Sopesar as opcions A y B'
        },
        'compare-history': {
          body: "Compara cómo s'han comportau [projects or approaches] mientres [time range] y saca as leccions que encara s'aplican.",
          title: 'Comparar rendimiento pasau'
        },
        'summarize-differences': {
          body: 'Resume as diferencias clau entre [tool 1] y [tool 2] pa [use case] en una tabla: capacidat, coste, esfuerzo, riesgo.',
          title: 'Resumir diferencias entre ferramientas'
        },
        'root-cause': {
          body: "Analiza [symptom] y separa a causa radiz de l'efecto secundario. Pa cada hipotesi, nombra a preba que la falsaría.",
          title: 'Separar causa de sintoma'
        },
        'measure-claim': {
          body: "A mía afirmación ye [claim]. Define a mesura exacta que la probaría u la refutaría, dimpués executa-la y informa d'o numero.",
          title: 'Convertir una afirmación en una mesura'
        },
        'clarify-scope': {
          body: "Antes d'implementar [task], pregúnta-me as cinco preguntas que más cambiarían o disenyo con as suyas respuestas.",
          title: 'Aclarir antes de construir'
        },
        'challenge-assumptions': {
          body: 'Lista todas as suposicions que este plan fa sobre [area]. Marca quais son verificadas y cuales son suposicions.',
          title: 'Exposa as suposicions ocultas'
        },
        'whats-missing': {
          body: "Qué falta aquí para dar [goal] por complet? Nombra por separado os lacunos en evidencias, pruebas, documentación y gestión d'errores.",
          title: 'Qué falta encara'
        },
        'decision-record': {
          body: 'Escribe un breu registro de decisión para [decision]: contexto, opciones consideradas, elección, consecuencias y qué lo revertiría.',
          title: 'Escribe un registro de decisión'
        },
        'second-opinion': {
          body: 'Actúa como revisor escéptico de [plan or code]. Onde apostaría que se rompe primero, y cuál es la protección más barata contra eso?',
          title: 'Pide una segunda opinión'
        },
        'plan-my-day': {
          body: "Ordena o trabajo pendiente d'este proyecto por impacto y elige as tres cosas que debería fer hui, con a razón de cada una.",
          title: 'Planifica o mío día'
        },
        'summarize-thread': {
          body: 'Resume esta conversación: decisiones tomadas, preguntas abiertas y qué pasa a continuación. Mantén-lo en menos de 150 palabras.',
          title: 'Resume este fil'
        },
        'draft-reply': {
          body: "Redacta una resposta a [message] en o mío tono: curta, factual, sin relleno. Nombra a única cosa que encara necesito d'ellos.",
          title: 'Redacta una resposta'
        },
        checklist: {
          body: 'Converte [goal] en una lista de verificación ordenada con un paso de verificación por elemento, para que nada se pueda marcar como complet sin evidencias.',
          title: 'Converte isto en una lista de verificación'
        },
        'meeting-notes': {
          body: 'Converte estas notas en tarefas con responsable y próximo paso, y luego lista o que encara está sin decidir.',
          title: 'Notas en acciones'
        },
        'resume-work': {
          body: "Lê o estado actual d'este proyecto y dime exactamente onde paramos, qué está verificado y cuál é o próximo paso.",
          title: 'Continua onde paramos'
        },
        'find-open-todos': {
          body: 'Busca en este proyecto TODO, FIXME y rutas de código a medias, y ordénalos por riesgo si se deixan así.',
          title: 'Troba os cabos sueltos'
        },
        'recap-session': {
          body: 'Resume a última sesión sobre [topic]: qué cambió en disco, qué solo se afirmó y qué encara necesita pruebas.',
          title: 'Resume a última sesión'
        },
        'catch-up-changes': {
          body: "Amuestra-me qué cambió neste repositorio dende [date or commit] y separa os cambios de comportamiento d'os refactors y o formato.",
          title: 'Posa-te al día con os cambios'
        },
        'restore-context': {
          body: 'Torna a construyir o mío contexto pa [task] dende o repositorio y as notas: qué fa, cómo se preba y dónde gosa fallar.',
          title: 'Restaura o mío contexto'
        },
        'code-review': {
          body: "Revisa o cambio actual por regresions, casos limite perdius y prebas faltants. Informa d'os resultatos por gravedat, con o fichero y a linia.",
          title: 'Revisión de codigo'
        },
        'implementation-plan': {
          body: "Escribe un plan d'implementación curto antis de tocar o codigo: fichers, orden d'os cambios, risgos y cómo se verifica cada paso.",
          title: "Plan d'implementación"
        },
        'explain-this': {
          body: "Explica cómo funciona esto y indica-me os fichers clau: punto d'entrada, fluxo de datos y a parti no evident.",
          title: 'Explica este codigo'
        },
        'write-tests': {
          body: "Escribe as prebas que le faltan a este cambio, incluindo una que falla antis d'a corrección. Executa-las y amuestra a salida.",
          title: 'Escribe as prebas faltants'
        },
        'find-bug': {
          body: 'Troba por qué ocurre [symptom]. Formula una hipotesi a la vegada, confirma-la u descarta-la con una mesura y solo alavez cambia o codigo.',
          title: 'Troba o fallo'
        },
        'tighten-diff': {
          body: 'Reduce este cambio a o diff más chicot que soluciona o problema. Lista qué deixarías fuera y por qué.',
          title: 'Mantién o diff chicot'
        },
        'scaffold-feature': {
          body: "Cria l'esqueleto de [feature] de cabo a rabo: modelo de datos, punto d'entrada, prebas y documentación. Nombra cada fichero que creyes.",
          title: "Cria l'esqueleto d'una funcionalidat"
        },
        'write-readme': {
          body: 'Escribe un README pa este prochecto: qué fa, cómo executar-lo, cómo verificar que funciona y as limitacions conoixidas.',
          title: 'Escribe o README'
        },
        'api-endpoint': {
          body: "Anyade un endpoint pa [resource]: ruta, validación, casos d'error y una preba por caso. Sigue os patrons existents.",
          title: 'Anyade un endpoint'
        },
        'ui-component': {
          body: 'Construye [component] con as primitivas existents: estaus pa cargando, vuedo, error y pleno, más acceso por teclau.',
          title: "Construye un component d'UI"
        },
        'sample-data': {
          body: 'Genera datos de muestra reals pa [entity]: 20 ringleras que amuestren os casos limite que a UI ha de sobrevivir.',
          title: 'Genera datos de muestra'
        },
        'rename-across': {
          body: "Cambia el nombre [old name] a [new name] en tot ye'l que se fa servir, inclús os tests, a documentación y a configuración. Amuestra a lista antes d'editar.",
          title: 'Cambia o nombre en tot o codigo'
        },
        'extract-function': {
          body: 'Extrae [block] a una función con nombre y un test. Mantén o comportamiento igual y explica por qué o nombre ye correcto.',
          title: 'Extrae una función'
        },
        'migrate-api': {
          body: 'Migra [call site] a [new API]. Lista cada diferencia de comportamiento y cubri cada una con un test.',
          title: 'Migra a la nueva API'
        },
        'update-deps': {
          body: "Actualiza [dependency] a la versión compatible más moderna, executa as comprobacions y informa d'o que se rompé con o diff que lo corrigió.",
          title: 'Actualiza as dependencias'
        },
        'format-pass': {
          body: 'Executa o formatador sobre [path] como un commit separado pa que o próximo cambio real sia llegible. Demuestra que o diff solo ye de formato.',
          title: 'Pasada solo de formato'
        },
        'tour-codebase': {
          body: "Dame una visita de lectura d'este codigo: os cinco archivos que lo esplican más, en o orden correcto, con una frase cada uno.",
          title: 'Visita o codigo'
        },
        'teach-concept': {
          body: "Enséñame [concept] a partir d'o que ya sé de [related thing], con un exemplo resolto y una trampa.",
          title: 'Enséñame o concepto'
        },
        'trace-dataflow': {
          body: 'Rastrea [value] dende onde entra no sistema dica onde se guarda y se renderiza. Nombra cada salto per archivo y función.',
          title: 'Rastrea o flujo de datos'
        },
        'quiz-me': {
          body: 'Pregúntame sobre [topic] con cinco preguntas que van puchando más, y luego esplica as que falle.',
          title: 'Pregúntame'
        },
        'reading-list': {
          body: 'Dame una lista corta de lectura sobre [topic]: primero as fontes primarias, pa cada una o que contesta y o que no contesta.',
          title: 'Prepara una lista de lectura'
        },
        'profile-hotpath': {
          body: 'Perfila [path or function] y nombra os tres maiores costos con números. No cambies nada dica que se repita a medición.',
          title: 'Perfila o camino caliente'
        },
        'reduce-tokens': {
          body: 'Reduce a metade o coste de tokens de [prompt or request] sin perder as partes que cambian a resposta. Amuestra o antes y o después.',
          title: 'Reduce o coste de tokens'
        },
        'cache-plan': {
          body: 'Deseña a caché pa [call]: clau, invalidación, riesgo de obsolescencia y o test que demuestra que no se puede dar una lectura obsoleta.',
          title: 'Anyadir una caché'
        },
        'query-tuning': {
          body: 'Fes que [query] vaiga más rapido y amuestra o plan antes y dimpués. Si o plan no cambia, diz-lo y para.',
          title: 'Achusta la consulta'
        },
        'bundle-size': {
          body: 'Explica qué fació creixer [bundle] en [size] y elimina-lo sin cambiar o comportamiento. Demuestra a diferencia de grandaria.',
          title: 'Reduce o paquete'
        },
        'set-tone': {
          body: 'Dende agora responde en [tone, e.g. blunt and short]. Mantién o codigo y os commits en anglés.',
          title: 'Define o tono'
        },
        'set-format': {
          body: 'Responde primero con o resultau, dimpués como muito tres líneas de refirme. Sin preambulo, sin resumen a la fin.',
          title: "Define o formato d'a respuesta"
        },
        'define-boundaries': {
          body: 'Recuerda estas reglas pa este prochecto: siempre [do this], nunca [do that]. Aplica-las sin preguntar atra vegada.',
          title: 'Define qué fer y qué no fer'
        },
        'remember-context': {
          body: 'Guarda esto como contexto durable: [fact]. Usa-lo en sesions futuras sin preguntar.',
          title: 'Recuerda este contexto'
        },
        'explain-my-style': {
          body: 'Leye os míos zaguers mensaches y describe o mío estilo de treballo en cinco puntos, dimpués dime qué deberías cambiar pa adaptar-te a él.',
          title: 'Leye o mío estilo'
        },
        'release-checklist': {
          body: "Escribe a lista de comprobación de publicación pa [version]: qué se verifica, qué se publica, qué s'anuncia y o disparador de reversión.",
          title: 'Lista de comprobación de publicación'
        },
        'migration-plan': {
          body: "Escribe o plan de migración pa [change]: orden d'os pasos, qué se executa dos vegadas de forma segura y cómo verificar cada etapa.",
          title: 'Plan de migración'
        },
        'test-plan': {
          body: 'Escribe o plan de prebas pa [feature]: os casos que importan, una preba pa cada uno y cuál escribirías primero.',
          title: 'Plan de prebas'
        },
        'risk-register': {
          body: 'Lista os riesgos de [plan] con probabilidat, impacto y a sinyal temprana más barata pa cada uno.',
          title: 'Rechistro de riesgos'
        },
        'rollback-plan': {
          body: 'Escribe o plan de reversión pa [change]: pasos exactos pa tornar enta zaga, qué datos cal conservar y cómo demostrar que a reversión funcionó.',
          title: 'Plan de reversión'
        },
        'debug-repro': {
          body: 'Construe la reproducción más chicota de [bug] y amuestra que falla. No repares dica que la reproducción sía fiable.',
          title: 'Construe una reproducción'
        },
        'read-stacktrace': {
          body: 'Leye esta traza de pila, nombra lo primer cuadro que ye nuestro y di en qué estau yera lo codigo en ixe punto.',
          title: 'Leye la traza de pila'
        },
        'flaky-test': {
          body: "Esbrina por qué [test] ye inestable: ¿ye por tiempos, por estau compartiu u por l'entorno? Informa d'a evidencia y dimpués correche la causa.",
          title: 'Amansa un test inestable'
        },
        'env-diff': {
          body: "Compara l'entorno a on [thing] funciona con l'entorno a on falla: versions, rutas, variables d'entorno, permisos.",
          title: 'Compara entornos'
        },
        'recover-state': {
          body: 'Este estau ye trencau: [symptom]. Determina qué ye encara intacto, fes-ne una copia de seguridat y dimpués repara con un paso verificable a la vegada.',
          title: 'Recupera un estau trencau'
        }
      }
    }
  },
  statusStack: {
    agents: 'Achents',
    running: 'Executando',
    stop: 'Aturar',
    dismiss: 'Descartar',
    coding: {
      title: 'Arbol de treballo',
      noBranch: 'Sin branca',
      detached: 'deseparau',
      clean: 'Limpio',
      review: 'Revisar',
      close: 'Zarrar',
      openChanges: 'Ubrir cambeos',
      openFile: 'Ubrir fichero',
      stage: 'Preparar',
      unstage: 'Quitar',
      stageAll: 'Preparar tot',
      viewAsTree: 'Veyer como árbol',
      viewAsList: 'Veyer como lista',
      revert: 'Revertir',
      revertAll: 'Revertir tot',
      revertConfirm:
        "¿Descartar os cambeos d'este fichero y restaurar-lo a o estau confirmau? Isto no se puede desfer.",
      revertAllConfirm:
        '¿Descartar totz os cambeos y restaurar os ficheros a o estau confirmau? Isto no se puede desfer.',
      staged: 'Preparau',
      noChanges: 'Sin cambeos',
      notRepo: 'No ye un repositorio git',
      noDiff: 'No bi ha diferencias pa amostrar',
      scopeUncommitted: 'Sin confirmar',
      scopeBranch: 'Rama',
      scopeLastTurn: 'Zaguera vuelta',
      commitAndPush: 'Commit y Push',
      generateCommitMessage: 'Chenerar mensache de commit',
      stopGenerating: 'Aturar de chenerar',
      createPr: 'Creyar PR',
      openPr: 'Ubrir PR',
      ghMissing: 'Instala a GitHub CLI (gh) y inicia sesión ta ubrir PRs',
      agentShip: 'Pedir a OpenAmer que ubra a PR',
      agentShipPrompt:
        'Revisa os cambeos actuals, confirma-los con un mensache claro de conventional-commit, publica a rama y ubre una pull request.',
      newBranch: 'Nueva rama',
      changed: count => `${count} mutaghayyir`,
      ahead: count => `${count} lil-amam`,
      behind: count => `${count} lil-khalf`,
      commit: 'Confirmar',
      commitPlaceholder: 'Mensache (⌘↵ pa confirmar)',
      branchOffFrom: base => `Faru' jadid min ${base}`,
      switchTo: branch => `Tabdil ila ${branch}`,
      switchFailed: branch => `Ta'adhdhara al-tabdil ila ${branch}`,
      worktrees: 'Árbols de treballo'
    },
    background: count => `${count} Khalfiyya`,
    subagents: count => `${count} Wakil far'i${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Mahamm ${done}/${total}`,
    exit: code => `khuruj ${code}`
  },
  updates: {
    stages: {
      idle: 'Preparando…',
      prepare: 'Preparando…',
      fetch: 'Descargando…',
      pull: 'Quasi plegando…',
      pydeps: 'Rematando…',
      update: 'Actualizando OpenAmer…',
      rebuild: "Reconstruyindo a aplicación d'escritorio…",
      restart: 'Reiniciando OpenAmer…',
      done: 'Actualización completa',
      manual: 'Actualiza dende o terminal',
      guiSkew: "Actualiza l'aplicación d'escritorio",
      error: 'Actualización pausada'
    },
    checking: 'Buscando actualizacions…',
    checkFailedTitle: "No s'ha puesto buscar actualizacions",
    tryAgain: 'Torna a prebar',
    notAvailableTitle: 'Actualización no disponible',
    unsupportedMessage: "Ista versión d'OpenAmer no puede actualizar-se dende dentro d'a aplicación.",
    connectionRetry: 'Compreba a tuya conexión y torna a prebar.',
    latestBody: 'Yes executando a versión más recient.',
    latestBodyBackend: 'O backend ye executando a versión más recient.',
    allSetTitle: 'Ya yes listo',
    availableTitle: 'Nueva actualización disponible',
    availableBody: "Una nueva versión d'OpenAmer ye lista ta instalar.",
    availableTitleBackend: "Actualización d'o backend disponible",
    availableBodyBackend: "Una versión más recient d'o backend d'OpenAmer connectau ye lista ta instalar.",
    availableBodyNoChangelog:
      "Una versión más recient ye lista. As notas de versión no son disponibles ta iste tipo d'instalación.",
    updateNow: 'Actualiza agora',
    maybeLater: 'Talment dimpués',
    manualTitle: 'Actualizar dende o tuyo terminal',
    manualBody:
      "Has instalau OpenAmer dende a linia de comandos, asinas que as actualizacions tamién s'executan allí. Pega isto en o tuyo terminal:",
    manualPickedUp: 'OpenAmer cargará a nueva versión a proxima vegada que lo ubrigas.',
    guiSkewTitle: "Actualizar a aplicación d'escritorio",
    guiSkewBody:
      "O backend s'ha actualizau, pero iste paquete d'a aplicación d'escritorio no ha cambiau. Actualiza u reinstala a aplicación d'escritorio d'OpenAmer (o tuyo AppImage / .deb / .rpm) ta que coincidan.",
    copy: 'Copiar',
    copied: 'Copiau',
    done: 'Feito',
    applyingBody:
      "L'actualizador d'OpenAmer prene o control en a suya propia finestra y reubrirá OpenAmer automaticament quan remate. No reubras OpenAmer tú mesmo mientres s'actualiza.",
    applyingBodyBackend:
      "O backend remoto ye aplicando l'actualización y se reiniciará. OpenAmer se reconecta automaticament quan torne.",
    applyingClose:
      "Ista finestra se zarrará mentre s'executa l'actualización; dimpués OpenAmer se reubrirá por sí solo.",
    errorTitle: "L'actualización no ha rematau",
    errorBody: "No te preocupez — no s'ha perdiu cosa. Puez tornar a intentar-lo agora.",
    notNow: 'Agora no',
    applyStatus: {
      preparing: 'Actualizando o backend…',
      pulling: 'Backend actualizando…',
      restarting: "Backend reiniciando ta cargar l'actualización…",
      notAvailable: 'Actualización no disponible ta iste backend.',
      failed: "L'actualización d'o backend ha fallau.",
      noReturn:
        "O backend no ha tornau a estar en linia. Ye posible que l'actualización no haiga rematau — comproba o host d'o backend."
    },
    appErrors: {
      updateLocked:
        "Actualización abortada: una atra finestra d'OpenAmer u un terminal que ye executando openamer mantiene ista instalación ubierta. Zarra-la y torna a intentar.",
      updateFailed:
        "L'actualización no ha rematau. No te preocupes — no s'ha perdiu res. Puez tornar a intentar-lo agora."
    },
    moreChanges: count => `+ ${count} taghyir${count === 1 ? '' : 's'} idafi mudman.`
  },
  install: {
    stageStates: {
      pending: 'Pendient',
      running: 'Instalando',
      succeeded: 'Feito',
      skipped: 'Saltau',
      failed: 'Falliu'
    },
    oneTimeTitle: 'OpenAmer necesita una instalación única',
    installCommand: "Comando d'instalación",
    copyCommand: 'Copiar comando',
    viewDocs: "Veyer documentación d'instalación",
    installTo: "S'instalará en",
    retryAfterRun: 'Ya lo he executau -- torna a intentar',
    setupChoiceTitle: 'Configurar OpenAmer Desktop',
    setupChoiceDesc:
      'Connecta ista aplicación a una pasarela OpenAmer que ya executes, u instala OpenAmer localment en iste ordinador.',
    connectExistingTitle: 'Connectar a un OpenAmer existent',
    connectExistingShort: 'Connectar existent',
    connectExistingDesc:
      "Usa un backend remoto con un token de sesión u inicio de sesión en o navegador. No s'iniciará garra instalación local.",
    installLocalTitle: 'Instalar OpenAmer localment',
    installLocalDesc: 'Descarga OpenAmer, creya o suyo entorno de Python y executa o backend en iste ordinador.',
    localStartUnavailable:
      "La instalación local no s'ha puesto iniciar. Reinicia OpenAmer Desktop y preba atra vegada.",
    remoteSetupTitle: 'Connectar a un OpenAmer existent',
    remoteSetupDesc:
      "Introduce la URL d'a gateway. OpenAmer Desktop detectará si necesita un token u inicio de sesión en o navegador.",
    remoteUrlTitle: "URL d'a gateway",
    remoteUrlDesc: "Usa la URL base d'a gateway d'OpenAmer, incluyindo https:// si ye remota.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: "Detectando autenticación d'a gateway...",
    probeError: "No s'ha puesto acceder a ixa gateway d'OpenAmer.",
    identityProvider: "o tuyo proveedor d'identidat",
    authTitle: 'Autenticación',
    authSignedIn: 'Inicio de sesión en o navegador completau.',
    connected: 'Connectau',
    signIn: 'Iniciar sesión',
    enterUrlFirst: "Introduce primero una URL d'a gateway.",
    signInIncomplete: "La finestra d'inicio de sesión se zarró antes de completar l'autenticación.",
    tokenTitle: 'Token de sesión',
    tokenDesc: "Pega o token de sesión d'o fichero .env d'a gateway remota.",
    pasteSessionToken: 'Pega o token de sesión',
    incompleteSignInTest: 'Inicia sesión antes de prebar ista gateway con OAuth.',
    incompleteTokenTest: 'Introduce un token de sesión antes de prebar ista pasarela.',
    testConnection: 'Prebar conexión',
    applyRemote: 'Aplicar y reconectar',
    backToSetup: 'Tornar',
    failedTitle: 'Instalación fallida',
    settingUpTitle: 'Configurando OpenAmer Agent',
    finishingTitle: 'Rematando',
    failedDesc:
      "Una d'as etapas d'instalación ha fallau. En Windows, isto puede ocurrir si una atra instancia d'OpenAmer CLI u d'o escritorio ye en execución. Atura cualsiquier instancia d'OpenAmer que sía en execución y torna a prebar. Revisa os detalles d'abaixo u o rechistro d'o escritorio ta la transcripción completa.",
    activeDesc:
      "Isto ye una configuración d'una sola vegada. L'instalador d'OpenAmer ye baixando dependencias y configurando a tuya máquina. Os inicios posteriors omitirán ista etapa.",
    fetchingManifest: "Obtenendo o manifiesto d'o instalador...",
    hideOutput: "Amagar a salida d'o instalador",
    showOutput: "Amostrar a salida d'o instalador",
    noOutput: 'No hi hai salida encara.',
    cancelling: 'Cancelando...',
    cancelInstall: 'Cancelar instalación',
    transcriptSaved: 'Transcripción completa guardada en',
    copiedOutput: 'Copiau!',
    copyOutput: 'Copiar a salida',
    reloadRetry: 'Recargar y tornar a prebar',
    unsupportedDesc: platform =>
      `La instalación automática al primer lanzamiento no está disponible en ${platform} todavía. Abre Terminal y ejecuta el comando de abajo, luego reinicia esta aplicación. Los lanzamientos posteriores omitirán este paso.`,
    authNeedsOauth: provider => `Inicia sesión con ${provider} antes de probar este gateway.`,
    signInWith: provider => `Inicia sesión con ${provider}`,
    testSucceeded: (baseUrl, version) => `Conectau a ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} de ${total} pasos completaus`,
    currentStage: stage => ` -- ahora: ${stage}`,
    error: 'Error',
    lines: count => `${count} línea${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Vamos a configurar-te con OpenAmer Agent',
    headerDesc:
      "Connecta un proveedor de modelos pa empezar a charrar. A mayoría d'as opcions nomás necesitan un clic.",
    preparingInstall:
      "OpenAmer ye rematando d'instalar-se. Por un regular tarda menos d'un menuto en o primer arranque.",
    starting: 'Empecipiando OpenAmer…',
    lookingUpProviders: 'Buscando proveedors...',
    collapse: 'Plegar',
    otherProviders: 'Atros proveedors',
    haveApiKey: 'Tiengo una clau API',
    chooseLater: 'Trigaré un proveedor dimpués',
    recommended: 'Recomendau',
    connected: 'Connectau',
    featuredPitch: "Una suscripción, 300+ modelos frontier — a manera recomendada d'executar OpenAmer",
    fireworksPitch: 'API directa de modelos — modelos frontier alochaus en Fireworks',
    openRouterPitch: 'Una clau, cientos de modelos — una opción por defecto solida',
    apiKeyOptions: {
      fireworks: {
        short: 'API directa de modelos',
        description: 'Acceso directo a modelos alochaus por Fireworks AI.'
      },
      openrouter: {
        short: 'una clau, muitos modelos',
        description:
          "Alocha cientos de modelos dezaga d'una sola clau. Buena opción por defecto pa nuevas instalacions."
      },
      openai: {
        short: 'Modelos de clase GPT',
        description: "Acceso directo a modelos d'OpenAI."
      },
      gemini: {
        short: 'Modelos Gemini',
        description: 'Acceso directo a los modelos Gemini de Google.'
      },
      xai: {
        short: 'Modelos Grok',
        description: 'Acceso directo a los modelos Grok de xAI.'
      },
      local: {
        short: 'autoalochau',
        description:
          'Punta OpenAmer a un endpoint compatible con OpenAI, local u autoalochau (vLLM, llama.cpp, Ollama, etc).'
      }
    },
    backToSignIn: 'Tornar ta iniciar sesión',
    getKey: 'Obtener una clau',
    replaceCurrent: 'Reemplazar o valor actual',
    pasteApiKey: 'Pegar a clau API',
    localApiKeyPlaceholder: 'Clau API (opcional — nomás si tu endpoint la requiere)',
    couldNotSave: "No s'ha puesto guardar a credencial.",
    connecting: 'Conectando',
    update: 'Actualizar',
    flowSubtitles: {
      pkce: 'Ubre o tuyo navegador ta iniciar sesión y dimpués contina aquí',
      device_code: 'Ubre una pachina de verificación en o tuyo navegador — OpenAmer se connecta automaticament',
      external: 'Inicia sesión una vegada en o tuyo terminal y dimpués torna ta o chat'
    },
    signInFailed: "No s'ha puesto iniciar sesión. Torna a prebar.",
    pickDifferentProvider: 'Tría un furnidor diferent',
    authorizeThere: 'Autoriza OpenAmer astí.',
    copyAuthCode: "Copia o codigo d'autorización y apegalo abaixo.",
    pasteAuthCode: "Apegar codigo d'autorización",
    reopenAuthPage: "Tornar ubrir a pachina d'autorización",
    reopenSignInPage: "Tornar ubrir a pachina d'inicio de sesión",
    waitingAuthorize: 'Aguardando que autorices...',
    signedIn: 'Ya he encetau sesión',
    reopenVerification: 'Tornar ubrir a pachina de verificación',
    copy: 'Copiar',
    defaultModel: 'Modelo por defecto',
    freeTier: 'Nivel gratuito',
    free: 'Gratuito',
    change: 'Cambiar',
    startChatting: 'Empecipiar',
    startingSignIn: provider => `Iniciando inicio de sesión para ${provider}...`,
    verifyingCode: provider => `Verificando su código con ${provider}...`,
    connectedProvider: provider => `${provider} conectado`,
    connectedPicking: provider => `${provider} conectau. Seleccionando un modelo por defecto...`,
    signInWith: provider => `Inicia sesión con ${provider}`,
    openedBrowser: provider => `Hemos ubierto ${provider} en o tuyo navegador.`,
    autoBrowser: provider =>
      `Hemos ubierto ${provider} en o tuyo navegador. Autoriza OpenAmer allí y te connectarás automaticament — no cal copiar ni pegar.`,
    externalPending: provider =>
      `${provider} inicia sesión a traviés d'a suya propia CLI. Executa este comando en un terminal, dimpués torna y tria "Ya he iniciato sesión":`,
    deviceCodeOpened: provider => `Hemos ubierto ${provider} en o tuyo navegador. Introduce este codigo allí:`,
    pro: 'Profesional',
    price: (input, output) => `${input} dentrada / ${output} salida por Mtok`,
    docs: provider => `Documentación de ${provider}`
  },
  modelPicker: {
    title: 'Cambiar de modelo',
    current: 'actual:',
    unknown: '(desconoixiu)',
    search: 'Filtrar proveedors y modelos...',
    noModels: "No s'han trobau modelos.",
    addProvider: 'Adhibir proveedor',
    loadFailed: 'No se podioron cargar os modelos',
    noAuthenticatedProviders: 'No bi ha proveedors autenticaus.',
    proNeedsSubscription: 'Os modelos Pro requieren una suscripción de pago a OpenAmer.',
    free: 'Gratis',
    freeTier: 'Nivel gratis',
    priceTitle: "Precio d'entrada / eixida por millón de tokens",
    wasPrice: 'yera',
    pro: 'Profesional'
  },
  modelVisibility: {
    title: 'Modelos',
    search: 'Buscar modelos',
    noAuthenticatedProviders: 'No bi ha proveedors autenticaus.',
    addProvider: 'Adhibir proveedor…'
  },
  shell: {
    windowControls: "Controls d'a finestra",
    paneControls: "Controls d'o panel",
    appControls: "Controls d'a aplicación",
    modelMenu: {
      search: 'Buscar modelos',
      noModels: "No s'han trobau modelos",
      editModels: 'Editar modelos…',
      refreshModels: 'Actualizar modelos',
      fast: 'Rapido'
    },
    modelOptions: {
      noOptions: 'No i hai opcions ta este modelo',
      options: 'Opcions',
      thinking: 'Pensando',
      fast: 'Rapido',
      effort: 'Esfuerzo',
      minimal: 'Minimo',
      low: 'Baixo',
      medium: 'Meyo',
      high: 'Alto',
      xhigh: 'Extra Alto',
      max: 'Maximo',
      updateFailed: "Fallo en actualizar a opcion d'o modelo",
      fastFailed: 'Fallo en actualizar o modo rapido',
      ultra: 'Ultra'
    },
    gatewayMenu: {
      gateway: 'Pasarela',
      connected: 'Conectau',
      connecting: 'Conectando',
      offline: 'Desconectau',
      inferenceReady: 'Inferencia presta',
      inferenceNotReady: 'Inferencia no presta',
      checkingInference: 'Comprobando inferencia',
      disconnected: 'Desconnectau',
      openSystem: "Ubrir panel d'o sistema",
      recentActivity: 'Actividat recient',
      viewAllLogs: 'Veyer totz os rechistros →',
      messagingPlatforms: 'Plataformas de mensaches',
      connection: label => `Connexión: ${label}`
    },
    approvalMode: {
      title: "Modo d'aprebación",
      manualDescription: "Preguntar antes d'accions que requieren aprebación",
      smart: 'Intelchent',
      smartDescription: 'Evaluar automaticament as accions y preguntar quan calga',
      off: 'Desactivau',
      offDescription: "Executar sin preguntas d'aprebación",
      ariaLabel: mode => `Modo de aprobación: ${mode}`,
      manual: 'Manual'
    },
    statusbar: {
      unknown: 'desconoxiu',
      restart: 'reiniciar',
      update: 'actualizar',
      updateInProgress: 'Actualización en curso',
      closeCommandCenter: 'Zarrar Centro de Comandos',
      openCommandCenter: 'Ubrir Centro de Comandos',
      showTerminal: 'Amostrar terminal',
      hideTerminal: 'Amagar terminal',
      gatewayReady: 'listo',
      gatewayNeedsSetup: 'cal configurar',
      gatewayChecking: 'comprobando',
      gatewayConnecting: 'connectando',
      gatewayOffline: 'fora de linia',
      gatewayRestarting: 'reiniciando…',
      gatewayTitle: "Estau d'o gateway d'inferencia d'OpenAmer",
      agents: 'Achents',
      closeAgents: 'Zarrar achents',
      openAgents: 'Ubrir achents',
      openCron: 'Ubrir treballos cron',
      openWebhooks: 'Ubrir webhooks',
      starmap: 'Grafo de memoria',
      openStarmap: 'Ubrir grafo de memoria',
      turnRunning: 'Executando',
      currentTurnElapsed: 'Turno actual transcurriu',
      openModelPicker: 'Ubrir selector de modelos',
      modelPinned: "Fixau per tú; os chats nuevos usan esto en lugar d'a opción por defecto d'Ajustes",
      contextUsage: "Uso d'o contexto",
      contextUsagePanel: {
        categories: {
          conversation: 'Conversación',
          memory: 'Memoria',
          rules: 'Reglas',
          skills: 'Habilidatz',
          subagent_definitions: 'Definicions de subagents',
          system_prompt: "Prompt d'o sistema",
          tool_definitions: "Definicions d'as ferramientas",
          mcp: 'MCP'
        },
        empty: 'Encara no i hai datos de contexto',
        loading: 'Cargando o desglose…',
        title: "Uso d'o contexto",
        percentFull: percent => `${percent}% pleno`,
        tokenSummary: (used, max) => `${used} / ${max} Fichas`
      },
      openContextUsage: "Ubrir o desglose d'uso d'o contexto",
      session: 'Sesión',
      runtimeSessionElapsed: "Tiempo transcurrito d'a sesión d'execución",
      modelNone: 'garra',
      noModel: 'sin modelo',
      switchModel: 'Cambiar de modelo',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} detrás ${branch}`,
      desktopVersion: version => `OpenAmer Escritorio v${version}`,
      backendVersion: version => `Motor v${version}`,
      clientLabel: version => `cliente v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Remoto: ${host}`,
      connectionCloud: host => `Nuble: ${host}`,
      connectionCloudTooltip: host => `Connectau a OpenAmer Nuble en ${host} · clica pa administrar`,
      connectionSshTooltip: host => `Connectau por SSH a ${host} · clica pa administrar`,
      connectionRemoteTooltip: host => `Connectau a o servidor remoto ${host} · clica pa administrar`,
      backendLabel: version => `servidor v${version}`,
      commit: sha => `confirmación ${sha}`,
      branch: branch => `branca ${branch}`,
      gateway: 'Pasarela',
      subagents: count => `${count} subachent${count === 1 ? '' : 's'}`,
      failed: count => `${count} fallaus`,
      running: count => `${count} executando`,
      cron: 'Planificador',
      webhooks: 'Ganchos web',
      yoloOn:
        'YOLO activau — aprobando automaticament comandos periglosos. Clic pa desactivar. Shift+click lo cambia globalment.',
      yoloOff:
        'YOLO desactivau — clic pa aprobar automaticament comandos periglosos. Shift+click lo cambia globalment.',
      modelTitle: (provider, model) => `Modelo · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Barra lateral dreita',
    panelsAria: "Panels d'a barra lateral dreita",
    files: 'Sistema de fichers',
    noFolderSelected: "No s'ha seleccionau garra carpeta",
    changeCwdTitle: 'Cambiar o directorio de treballo',
    remotePickerTitle: 'Trigar carpeta remota',
    remotePickerDescription: 'Navegar por as carpetas en o backend connectau.',
    remotePickerSelect: 'Seleccionar carpeta',
    openFolder: 'Ubrir carpeta',
    refreshTree: "Actualizar l'árbol",
    collapseAll: 'Plegar todas as carpetas',
    previewUnavailable: 'Previsualización no disponible',
    noProjectTitle: 'Garra prochecto',
    noProjectBody: 'Ubrir un prochecto pa navegar por os suyos fichers y revisar cambios.',
    noProjectOpen: 'No bi ha garra prochecto ubierto',
    noDiffs: 'No bi ha diferencias',
    unreadableTitle: 'No leible',
    emptyTitle: 'Vuedo',
    emptyBody: 'Ista carpeta ye vueda.',
    treeErrorTitle: "Error d'árbol",
    treeErrorBody: "L'árbol de ficheros tenió un error en renderizar ista carpeta.",
    tryAgain: 'Tornar a prebar',
    loadingTree: 'Cargando árbol de ficheros',
    loadingFiles: 'Cargando ficheros',
    terminalHide: 'Amagar terminal',
    terminalNew: 'Nuevo terminal',
    terminalCloseOthers: 'Zarrar atros',
    terminalCloseAll: 'Zarrar tot',
    addToChat: 'Adhibir a chat',
    terminal: 'Consola',
    folderTip: cwd => `${cwd} — clic pa cambiar carpeta`,
    couldNotPreview: path => `No se podió previsualizar ${path}`,
    unreadableBody: error => `No se podió leyer ista carpeta (${error}).`,
    terminalsAria: 'Terminales'
  },
  preview: {
    tab: 'Vista previa',
    closeOthers: 'Zarrar atros',
    closeToRight: 'Zarrar a la dreita',
    closeAll: 'Zarrar tot',
    closePane: 'Zarrar panel de vista previa',
    loading: 'Cargando vista previa',
    unavailable: 'Vista previa no disponible',
    opening: 'Ubrindo...',
    hide: 'Amagar',
    openPreview: 'Ubrir previsualización',
    openInBrowser: 'Ubrir en o navegador',
    sourceLineTitle: 'Clic ta seleccionar · Mayús-clic ta extender · arrastrar ta o compositor',
    source: 'FUENT',
    renderedPreview: 'PREVISUALIZACIÓN',
    diff: 'DIF',
    unknownSize: 'grandaria desconoixida',
    binaryTitle: 'Isto pareixe un fichero binario',
    largeTitle: 'Este fichero ye gran',
    previewAnyway: 'Previsualizar igualment',
    truncated: 'Amostrando os primers 512 KB.',
    noInlineTitle: 'Sin previsualización en linia',
    edit: 'Editar',
    editing: 'Editando',
    unsavedChanges: 'Cambeos sin alzar',
    diskChangedTitle: 'Fichero cambiau en o disco',
    diskChangedBody:
      'Este fichero ha cambiau dende que lo ubriés. ¿Sobrescribir-lo con a tuya versión, u descartar as tuyas edicions y recargar?',
    overwrite: 'Sobrescribir',
    discardReload: 'Descartar y recargar',
    console: {
      deselect: 'Deseleccionar entrada',
      select: 'Seleccionar entrada',
      copyFailed: "No se podió copiar a salida d'a consola",
      copyEntry: 'Copiar ista entrada',
      sendEntry: 'Ninviar ista entrada a o chat',
      resize: 'Redimensionar a consola de previsualización',
      title: 'Consola de previsualización',
      sendToChat: 'Ninviar a o chat',
      copySelected: 'Copiar seleccionau a o portapapels',
      copyAll: 'Copiar tot a o portapapels',
      copy: 'Copiar',
      clear: 'Limpiar',
      empty: 'No i hai mensaches de consola encara.',
      promptHeader: 'Consola de previsualización:',
      sentTitle: 'Ninviau a o chat',
      messages: count => `${count} mensaches de consola`,
      selected: count => `${count} seleccionau`,
      sentMessage: count => `${count} entrada de registro${count === 1 ? 'y' : 'ies'} añadida al compositor`
    },
    web: {
      appFailedToBoot: "A aplicación de previsualización no s'encetó",
      serverNotFound: 'Servidor no trobau',
      failedToLoad: 'A previsualización no se cargó',
      tryAgain: 'Tornar a probar',
      restarting: "OpenAmer s'está reiniciando...",
      askRestart: 'Pedir a OpenAmer que reinicie o servidor',
      restartingTitle: 'Reiniciando o servidor de vista previa',
      restartingMessage: 'OpenAmer ye treballando en segundo plano. Mira la consola de vista previa ta ver o progreso.',
      restartFailed: "Falló o reinicio d'o servidor",
      hideConsole: 'Amagar consola de vista previa',
      showConsole: 'Amostrar consola de vista previa',
      hideDevTools: 'Amagar DevTools de vista previa',
      openDevTools: 'Ubrir DevTools de vista previa',
      unknownError: 'error desconoixiu',
      restartedTitle: 'Servidor de vista previa reiniciado',
      reloadingNow: 'Recargando a vista previa agora.',
      restartFailedTitle: "Falló o reinicio d'a vista previa",
      restartFailedMessage: 'OpenAmer no podió reiniciar o servidor.',
      stillWorking:
        "OpenAmer encara ye treballando, pero no ha plegau garra resultau de reinicio. O comando d'o servidor puede estar executando-se en primer plano.",
      workspaceReloading: 'Espacio de treballo cambiado, recargando vista previa',
      moduleMimeDescription:
        "Os scripts de modulo s'están sirvindo con o tipo MIME incorrecto. Esto normalment significa que un servidor de fichers estaticos sirve una app Vite/React en cuenta d'o servidor de desembolique d'o prochecto.",
      unreachableDescription: "No s'ha puesto plegar a la pachina de vista previa.",
      fallbackTitle: 'Vista previa',
      lookingRestart: taskId => `OpenAmer busca un servidor de previsualización para reiniciarlo (${taskId})`,
      startRestartFailed: message => `No se pué iniciar l reinicio d o servidor: ${message}`,
      finishedRestarting: message =>
        `OpenAmer ha acabau de reiniciar o servidor de previsualización${message ? `: ${message}` : ''}`,
      failedRestarting: message => `L reinicio d o servidor ha fallau: ${message}`,
      fileChanged: url => `L archivo ha cambiat, recargando a previsualización: ${url}`,
      filesChanged: (count, url) => `${count} cambios en archivos, recargando a previsualización: ${url}`,
      watchFailed: message => `No se pué observar l archivo de previsualización: ${message}`,
      loadFailedConsole: (code, message) => `A carga ha fallau${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Abrir ${url}`
    },
    closeTab: label => `Zarrar ${label}`,
    linkHint: '⌘/Ctrl-click pa lo panel de previsualización',
    binaryBody: label => `Previsualizar ${label} puede amostrar texto no leible.`,
    largeBody: (label, size) => `${label} ye ${size}. OpenAmer nomás amostrará os primers 512 KB.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} encara se puede adhibir como contexto.`,
    saveFailed: message => `No se podió alzar: ${message}`
  },
  zones: {
    showHeader: 'Amostrar cabecera',
    hideHeader: 'Amagar cabecera',
    minimize: 'Minimizar',
    restore: 'Restaurar',
    closeRunningTitle: '¿Zarrar a pestanya en execución?',
    closeRunningBody:
      'Esta conversa encara ye treballando (u aguardando a tuya entrada). Zarrar a pestanya la amaga — a sesión mantiene o suyo progreso y se puet reubrir dende a barra lateral.',
    closeRunningConfirm: 'Zarrar pestanya',
    closeOthers: 'Zarrar atras',
    closeToRight: 'Zarrar a la dreita',
    closeAll: 'Zarrar totas',
    newSessionTab: 'Nueva pestanya de sesión',
    dirUp: 'alto',
    dirDown: 'baixo',
    dirLeft: 'cucha',
    dirRight: 'dreita',
    pluginDisabledBody: 'Torna a activar en Ajustes → Complementos pa fer tornar o panel.',
    editTitle: 'Disposicions',
    editHint: 'Tría una disposición, u arrastra panels entre zonas. Clic dreito en una zona pa dividir.',
    reset: 'Restablir',
    templates: 'Plantillas',
    custom: 'Personalizau',
    newGridLayout: 'Nueva disposición de quadricula',
    saveCurrentAs: 'Guardar a disposición actual como plantilla',
    nameLayoutPlaceholder: 'Nombrar ista disposición…',
    zoneEditorTitle: 'Editor de zonas',
    editorHintPre: 'clic ta dividir ·',
    editorHintPost:
      'chira a linia · arrastra por as zonas ta fusionar · arrastra as bordas compartidas ta redimensionar',
    templateColumns: 'Columnas',
    templateRows: 'Filas',
    templateGrid: 'Quadricula',
    templatePriority: 'Prioridat',
    saveApply: 'Guardar y aplicar',
    notExpressible: "ista disposición s'encaxa (molinet) — encara no se puede expresar como divisions niadas",
    split: dir => `Dividir ${dir}`,
    move: dir => `Mover ${dir}`,
    pluginDisabled: pluginId => `Complemento "${pluginId}" desactivau`,
    missingPane: paneId => `Falta o panel: ${paneId}`,
    deletePreset: name => `Borrar ${name}`,
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Fusionar ${count} zonas`,
    customZoneName: count => `Zona personalizada ${count}`,
    layoutNamePlaceholder: fallback => `Nombre d'a disposición (${fallback})`,
    zoneCount: count => `${count} zonas`
  },
  assistant: {
    thread: {
      loadingSession: 'Cargando sesión',
      showEarlier: 'Amostrar mensaches anteriors',
      loadingResponse: 'OpenAmer ye cargando una respuesta',
      thinking: 'Pensando',
      copy: 'Copiar',
      refresh: 'Refrescar',
      moreActions: 'Mas accions',
      branchNewChat: 'Ramificar en nuevo chat',
      dismissError: 'Descartar error',
      readAloudFailed: 'La lectura en voz alta falló',
      preparingAudio: 'Preparando audio...',
      stopReading: 'Aturar lectura',
      readAloud: 'Leyer en voz alta',
      editMessage: 'Editar mensache',
      expandMessage: 'Expandir mensache',
      scrollToBottom: 'Desplazar enta o final',
      stop: 'Aturar',
      restorePrevious: 'Restaurar punto de control anterior',
      restoreCheckpoint: 'Restaurar punto de control',
      restoreFromHere: 'Restaurar punto de control — reexecutar dende iste prompt',
      restoreTitle: '¿Restaurar a iste punto de control?',
      restoreBody:
        "Tot o que vien dimpués d'iste prompt se quita d'a conversación, y o prompt se torna a executar dende aquí.",
      restoreConfirm: 'Restaurar y reexecutar',
      restoreNext: 'Restaurar o siguient punto de control',
      goForward: 'Abanzar',
      sendEdited: 'Ninviar mensache editau',
      attachingFile: 'Adhibindo…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Hue, ${time}`,
      yesterday: time => `Ahiere, ${time}`
    },
    approval: {
      gatewayDisconnected: "A pasarela d'OpenAmer no ye connectada",
      sendFailed: "No s'ha puesto ninviar a respuesta d'aprobación",
      run: 'Executar',
      command: 'Comando',
      moreOptions: "Más opcions d'aprobación",
      allowSession: 'Permitir ista sesión',
      alwaysAllowMenu: 'Permitir siempre…',
      jumpToApproval: 'Cal aprobación',
      reject: 'Refusar',
      alwaysTitle: 'Permitir siempre este comando?',
      alwaysAllow: 'Permitir siempre',
      alwaysDescription: pattern =>
        `Esto adhibe o patrón “${pattern}” a la tuya lista blanca permanent (~/.openamer/config.yaml). OpenAmer no tornará a preguntar por comandos como iste — en ista sesión ni en garra futura.`
    },
    clarify: {
      notReady: "A solicitut d'aclaración encara no ye lista",
      gatewayDisconnected: "A pasarela d'OpenAmer no ye connectada",
      sendFailed: "No s'ha puesto ninviar a respuesta d'aclaración",
      loadingQuestion: 'Cargando pregunta…',
      other: 'Atro (escribe a tuya respuesta)',
      placeholder: 'Escribe a tuya respuesta…',
      skip: 'Blincar',
      skipped: 'Blincau',
      continueLabel: 'Continar',
      lateAnswerTip: 'Redacta esta respuesta como mensache de seguimiento',
      lateAnswerHint:
        'Esta indicación ya no ye esperando. Tría una opción pa redactar-la como mensache de seguimiento.',
      lateAnswer: (question, choice) => `Resp.: "${question}" — a mía respuesta: ${choice}`
    },
    tool: {
      code: 'Código',
      copyCode: 'Copiar código',
      renderingImage: 'Rendindo imachen',
      copyOutput: 'Copiar salida',
      copyCommand: 'Copiar comando',
      copyContent: 'Copiar conteniu',
      copyUrl: 'Copiar URL',
      copyResults: 'Copiar resultaus',
      copyQuery: 'Copiar consulta',
      copyFile: 'Copiar fichero',
      copyPath: 'Copiar ruta',
      outputAlt: "Salida d'a ferramienta",
      rawResponse: 'Respuesta cruda',
      copyActivity: 'Copiar actividat',
      recoveredOne: 'Recuperau dimpués de 1 paso falliu',
      failedOne: '1 paso falliu',
      statusRunning: 'Executando',
      statusRecovered: 'Recuperau',
      statusDone: 'Feito',
      actions: {
        read: 'Leyiu',
        reading: 'Leyendo',
        opened: 'Ubierto',
        opening: 'Ubrindo',
        failedToOpen: "No s'ha puesto ubrir",
        searched: 'Buscau',
        searching: 'Buscando',
        ran: 'Executau',
        running: 'Executando',
        ranCode: 'Codigo executau',
        runningCode: 'Scripts'
      },
      prefixes: {
        browser: 'Navegador',
        web: 'Güeb'
      },
      titles: {
        browser_click: {
          done: 'Elemento de pachina clicau',
          pending: 'Clicando elemento de pachina',
          pendingAction: 'Clicando'
        },
        browser_fill: {
          done: 'Campo de formulario replenau',
          pending: 'Replenando campo de formulario',
          pendingAction: 'Emplenando'
        },
        browser_navigate: {
          done: 'Pachina ubierta',
          pending: 'Ubrindo pachina',
          pendingAction: 'Ubrindo'
        },
        browser_snapshot: {
          done: 'Instantania de pachina presa',
          pending: 'Capturando instantania de pachina',
          pendingAction: 'Capturando'
        },
        browser_take_screenshot: {
          done: 'Captura de pantalla presa',
          pending: 'Capturando captura de pantalla',
          pendingAction: 'Capturando'
        },
        browser_type: {
          done: 'Escrito en a pachina',
          pending: 'Escribindo en a pachina',
          pendingAction: 'Escribindo'
        },
        clarify: {
          done: 'Pregunta feita',
          pending: 'Fendo una pregunta',
          pendingAction: 'Preguntando'
        },
        cronjob: {
          done: 'Tarea cron',
          pending: 'Programando tarea cron',
          pendingAction: 'Programando'
        },
        edit_file: {
          done: 'Fichero editau',
          pending: 'Editando fichero',
          pendingAction: 'Editando'
        },
        execute_code: {
          done: 'Codigo executau',
          pending: 'Guionización',
          pendingAction: 'Guionización'
        },
        image_generate: {
          done: 'Imachen chenerada',
          pending: 'Chenerando imachen',
          pendingAction: 'Chenerando'
        },
        list_files: {
          done: 'Ficheros listaus',
          pending: 'Listando ficheros',
          pendingAction: 'Listando'
        },
        patch: {
          done: 'Fichero parcheau',
          pending: 'Parcheando fichero',
          pendingAction: 'Parcheando'
        },
        read_file: {
          done: 'Fichero leyiu',
          pending: 'Leyendo fichero',
          pendingAction: 'Leyendo'
        },
        search_files: {
          done: 'Ficheros buscaus',
          pending: 'Buscando ficheros',
          pendingAction: 'Buscando'
        },
        session_search_recall: {
          done: 'Historial de sesions buscau',
          pending: 'Buscando o historial de sesions',
          pendingAction: 'Buscando'
        },
        terminal: {
          done: 'Comando executau',
          pending: 'Executando comando',
          pendingAction: 'Executando'
        },
        todo: {
          done: 'Tareas actualizadas',
          pending: 'Actualizando tareas',
          pendingAction: 'Actualizando'
        },
        vision_analyze: {
          done: 'Imachen analizada',
          pending: 'Analizando imachen',
          pendingAction: 'Analizando'
        },
        web_extract: {
          done: 'Pachina web leida',
          pending: 'Leyendo pachina web',
          pendingAction: 'Leyendo'
        },
        web_search: {
          done: 'Web buscada',
          pending: 'Buscando en a web',
          pendingAction: 'Buscando'
        },
        write_file: {
          done: 'Fichero editau',
          pending: 'Editando fichero',
          pendingAction: 'Edición'
        }
      },
      recoveredMany: count => `Recuperau dimpués de ${count} pasos fallius`,
      failedMany: count => `${count} pasos fallius`,
      statusError: 'Error',
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Executando ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Executando ${action.toLowerCase()}`
      }
    }
  },
  prompts: {
    gatewayDisconnected: "A pasarela d'OpenAmer no ye connectada",
    sudoSendFailed: 'No se podió ninviar a contrasenya de sudo',
    secretSendFailed: 'No se podió ninviar o secreto',
    sudoTitle: "Contrasenya d'administrador",
    sudoDesc:
      'OpenAmer necesita a tuya contrasenya de sudo pa executar una orden privilechiada. Nomás se ninvia a lo tuyo achent local.',
    sudoPlaceholder: 'contrasenya de sudo',
    secretTitle: 'Secreto requeriu',
    secretDesc: 'OpenAmer necesita una credencial pa continar.',
    secretPlaceholder: "valor d'o secreto"
  },
  desktop: {
    audioReadFailed: "No se podió leyer l'audio gravau",
    sessionUnavailable: 'Sesión no disponible',
    createSessionFailed: 'No se podió creyar una nueva sesión',
    promptFailed: 'O prompt falló',
    providerCredentialRequired: "Adhibe una credencial de proveedor antes d'enviar o tuyo primer mensache.",
    emptySlashCommand: 'comando de barra vuedo',
    desktopCommands: "Comandos d'escritorio",
    yoloArmed: 'YOLO armau pa iste chat',
    yoloOff: 'YOLO desactivau',
    yoloToggleFailed: 'No se pudo cambiar YOLO',
    unknownProfile: 'Perfil desconoixiu',
    setProfileFailed: 'Fallo en establir perfil',
    sttDisabled: 'A voz a texto ye desactivada en as opcions.',
    stopFailed: 'Fallo en aturar',
    regenerateFailed: 'Fallo en rechenerar',
    editFailed: 'Fallo en editar',
    resumeFailed: 'Fallo en reanudar',
    resumeStrandedTitle: 'No se pudo cargar ista sesión',
    resumeStrandedBody:
      "A connexión a ista sesión falló y os reintentos automaticos s'aturoron. Comprebe que o gateway ye en execución, y torne a intentar.",
    resumeRetry: 'Reintentar',
    nothingToBranch: 'Nada ta ramificar',
    branchNeedsChat: 'Empecipia u reanuda una charrada antes de ramificar.',
    sessionBusy: 'Sesión ocupada',
    branchStopCurrent: 'Atura o turno actual antes de ramificar ista charrada.',
    branchNoText: 'Iste mensache no tien texto ta ramificar.',
    branchFailed: 'Fallo en ramificar',
    deleteFailed: 'Fallo en borrar',
    archived: 'Archivau',
    archiveFailed: 'Fallo en archivar',
    cwdChangeFailed: 'Fallo en cambiar o directorio de treballo',
    cwdStagedTitle: 'Directorio de treballo preparau',
    cwdStagedMessage: "Reinicia o backend d'o escritorio ta aplicar os cambios de cwd a ista sesión activa.",
    modelSwitchFailed: 'Fallo en cambiar o modelo',
    sessionExported: 'Sesión exportada',
    sessionExportFailed: "No s'ha puesto exportar a sesión",
    imageSaved: 'Imachen guardada',
    downloadStarted: 'Descarga iniciada',
    restartToUseSaveImage: 'Reinicia OpenAmer Desktop ta usar Guardar imachen.',
    restartToSaveImages: 'Reinicia OpenAmer Desktop ta guardar imachens',
    imageDownloadFailed: 'Fallo en descargar a imachen',
    openImage: 'Ubrir imachen',
    downloadImage: 'Descargar imachen',
    savingImage: 'Guardando imachen',
    imagePreviewFailed: 'Fallo en previsualizar a imachen',
    imageAttach: 'Adjuntar imachen',
    imageWriteFailed: 'Fallo en escribir a imachen en o disco.',
    imageAttachFailed: 'Fallo en adjuntar a imachen',
    attachImages: 'Adjuntar imachens',
    clipboard: 'Portafuellas',
    noClipboardImage: "No s'ha trobau garra imachen en o portafuellas",
    clipboardPasteFailed: "No s'ha podiu pegar d'o portafuellas",
    dropFiles: 'Soltar fichers',
    handoff: {
      pickPlatform: 'Trigar un destín',
      timedOut: "S'ha esgotau o tiempo d'aspera ta o gateway. ¿Ye en execución `openamer gateway`?",
      success: platform => `Trespasau a ${platform}. Contina aquí quan quiers.`,
      systemNote: platform => `↻ Trespasau a ${platform} — contina aquí quan quiers.`,
      failed: error => `Fallo en lo trespaso: ${error}`
    },
    skillCommandsAvailable: count => `${count} comandos d'habilidat disponibles.`,
    warningLine: message => `aviso: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} por ista sesión`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Perfil: ${current}. Usa /profile <nombre> u lo selector "Nueva sesión" pa encetar una charla en unatro perfil.`,
    noProfileNamed: (target, available) => `No i hai garra perfil clamau "${target}". Disponibles: ${available}`,
    newChatsProfile: name => `Las nuevas charlas usarán lo perfil ${name}.`,
    branchTitle: n => `Borrador: Rama #${n}`
  },
  errors: {
    genericFailure: 'Bella cosa ha fallau',
    boundaryTitle: "Bella cosa s'ha trencau en a interficie",
    boundaryDesc: 'A vista ha trobau una error inesperada. As tuyas conversas y achustes son seguros.',
    reloadWindow: 'Recargar a finestra',
    openLogs: 'Ubrir rechistros'
  },
  ui: {
    search: {
      clear: 'Limpiar a busca'
    },
    pagination: {
      label: 'pachinación',
      previous: 'Anterior',
      previousAria: 'Ir ta la pachina anterior',
      next: 'Siguient',
      nextAria: 'Ir ta la pachina siguient'
    },
    sidebar: {
      title: 'Barra lateral',
      description: 'Amostra a barra lateral móvil.',
      toggle: 'Alternar barra lateral'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Renderizado por software activo: se detectó pantalla remota (${reason}). La aceleración por GPU está desactivada para evitar parpadeos.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          "L'Axente d'OpenAmer está listo.",
          '¿Qué vamos a construir güei?',
          "Comeiza d'cualquier parte.",
          'O tuyo espacio de traball, a un prompt de distancia.',
          'Listo quando tu lo estés.'
        ],
        bodies: [
          'Fa un pregunta, pega un error, o indícame un repo. Puedo leer código, ejecutar herramientas, y axudarte a lanzar.',
          'Describe a tarea a tu manera. Yo esculliré as herramientas correctas, explicaré o meu plan, y consultaré antes de pasos riscosos.',
          'Deja una ruta de archivo, un traceback, o una idea bruta. Yo investigaré, suxeriré os siguientes pasos, y mantendré as cousas reversibles.',
          'Busca en o repo, edita archivos, ejecuta tests, abre PRs. Dime o obxetivo y yo me encargo de as partes mecánicas.',
          'Escribe una tarea, pregunta, o un fragmento. Recuerdo a sesión, cito as mies fuentes, y paro a preguntar quando no estoy seguro.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ ¿en qué estamos hackeando?',
          "*s'estira* listo para programar, nya",
          'mrrp! sesión nueva abierta',
          'cola arriba, uñas guardadas',
          'nyaaa~ OpenAmer reportando'
        ],
        bodies: [
          'pega un archivo, busca un bug, o tírame un repo. saltaré sobre os tests que fallan y dejaré diffs limpios, nyan~',
          "describe a tarea. yo parcharé, testearé, y ronronearé sobre tu PR. cuidado - muerdo os imports que no s'usan!",
          'dame un obxetivo y lo perseguiré por todo o código. lecturas, edicions, ejecucions - todo con a cola moviéndose.',
          'pega un error o un plan. debugueo como cazó: silenciosamente, a fondo, con o ocasional zoomie.',
          'di a palabra y leeré tus archivos, ejecutaré tus tests, y me acurrucaré en tu rama con un commit nítido.'
        ]
      },
      concise: {
        headlines: ['Listo.', 'Esperando entrada', 'Va.', 'En espera', 'Tuyo turno'],
        bodies: [
          'Describe a tarea. Yo lo haré.',
          'Pega código, errores, o un obxetivo. Respuestas cortas, edicions rápidas.',
          'Pregunta. Leeré archivos, ejecutaré tests, lanzaré parches. Sin relleno.',
          'Una liña es suficiente. Expandiré solo quando importe.',
          "Comando, pregunta, o ruta de archivo. Yo me encargo d'o resto."
        ]
      },
      creative: {
        headlines: [
          'Un repo vacío, un cursor esperando',
          'Lienzo fresco, compilador caldo',
          'Hagamos algo',
          'Archivo nuevo, posibilidades nuevas',
          'A musa está parchada'
        ],
        bodies: [
          '¿Qué vamos a construir? Pega una idea, una función a medias, o un sueño. Yo lo daré forma.',
          'Dame una chispa - una característica, un refactor, un prototipo loco - y lo convertiré en código que puedes ejecutar.',
          'Describe a cosa que encara no existe. Yo traeré tests, archivos, y APIs a un borrador funcional.',
          'Trae una intención, no una especificación. Podemos prototipar rápido, refinar después, y reescribir o mundo en os márgenes.',
          'Dime qué estás persiguiendo. Yo remezclaré exemplos, adaptaré fragmentos, y dejaré un commit nítido.'
        ]
      },
      helpful: {
        headlines: [
          'Listo quando tu lo estés',
          '¿En qué te puedo aduyar hue?',
          'Prencipiemos.',
          'Dime qué te fa falta.',
          'Hola, aquí OpenAmer.'
        ],
        bodies: [
          'Pídeme que ubra un repo, que faiga prebas, que arregle un fallo u que redacte un PR. Te guiaré por os pasos.',
          "Indica-me un fichero, pega un error u describe qué construyes. Dende astí me n'encargo yo.",
          'Preba: revisa o mío diff, executa a suite de prebas u explica-me esta función. Pregunta lo que quiers sobre o tuyo codigo.',
          'Puedo editar fichers, executar comandes, buscar en a web y guiar-te por bugs complicaus. Nomás describe a tarea.',
          "Comparte una ruta de repo u una pregunta pa empezar. Mantengo as respuestas claras y enlazo t'os fichers que toco."
        ]
      },
      hype: {
        headlines: [
          '¡VAMOS! ¡LISTOS PA PUBLICAR!',
          'OPENAMER EN LINIA. VAMOS.',
          "Sesión nueva, W's infinitas",
          'TOTALMENTE ENFOCAU',
          'Listo. Muit listo. Masiau listo.'
        ],
        bodies: [
          'Pega ixe bug, ixe repo, ixa ideya de funcionalidat salvatge - SOY TOTALMENTE ENFOCAU. Diffs limpios. Tests verdes. AGORA MESMO.',
          'Deixa a tuya tarea y mira-me cocinar. Fichers leitos, tests executaus, PRs ubiertos - hue NO perdemos, amigo.',
          "Trai o bug mas retorciu que tiengas. Voi leyer, parchearé, probaré y faré commit como si a mía vida dependese d'ixo. VAMOS.",
          'Describe a tarea. Recorreré os fichers a toda velocidat, machacaré os tests que fallen y deixaré un commit que IMPRESIONA. Vamos, vamos, vamos.',
          'Una errata chicota u un refactor enorme - no importa. Hue entrego codigo limpio. Dime a tarea y TREBALLEMOS.'
        ]
      },
      kawaii: {
        headlines: [
          'holaaa! presto a aduyar! (^_^)',
          'openamer-chan ye aquí! <3',
          'programemos chuntos!! :3',
          'aguardando o tuyo deseyo~',
          'listo y contento! (>.<)'
        ],
        bodies: [
          'pega un error u un camín de fichero y lo arreglaré con muito cudiau. probas, diffs, PRs - tot con cudiau extra! *brilo*',
          "di-me qué yes fendo! m'encantan as refactorizacions, os aduyants chicorrons y os repos grans y espantosos por igual (>w<)",
          'deixa un error, un obchectivo u una carpeta entera. lo ordenaré con muito amor y un mensache de commit limpio!',
          'una tarea a la vegada, feita con polideza! puedo executar probas, parchear ficheros y fer que o tuyo repo torne a estar acogedor <3',
          'saluda u pega una traza de pila! no i hai tarea demasiau chicota ni repo demasiau embolicau. lo desembolicaremos chuntos!'
        ]
      },
      noir: {
        headlines: [
          'Atro repo, atra nueit pleviosa',
          'O cursor parpalla. Yo tamién.',
          'OpenAmer. Investigador de codigo.',
          'Nueit tranquila, prompt ubierto',
          'No i hai caso demasiau chicot'
        ],
        bodies: [
          'Di-me qué ye crebau. Leiré os ficheros, buscaré rastros y deixaré un diff sobre o escritorio ta o maitín.',
          'Tiens un error. Yo tiengo paciencia y un terminal. Nombra o caso y lo treballaré dica que charre.',
          "Pega o rastro d'a pila, o archivo sospechoso, l'alibi. Yo leo entre lines y torno con a verdat.",
          'Cada bug deixa un rastro. Dona-me o repo y una pista - yo lo seguiré, lo parchearé y cerraré o archivo.',
          'Una errata, un segfault, toda una arquitectura podrita - donna-me as claves. Tornaré con tests limpios.'
        ]
      },
      philosopher: {
        headlines: [
          'Codificar ye preguntar. Pregunta.',
          'Un cursor que parpadea, una mente aberta',
          'Comeenza con una sola pregunta',
          'Considera o codigo, despues parla',
          'O repo no examinado no val a pena ejecutar'
        ],
        bodies: [
          '¿Qué problema tienes davant? Descríbe-lo, y examinarém a sua forma, a sua causa y a sua solución.',
          'Cada bug ye una pregunta disfrazada. Comparte a tuya; yo leeré, razonaré y tornaré con una respuesta - y un parche.',
          "¿Qué desees construir, o entender? Razonaré d'es principios primarios, editaré y verificaré con tests.",
          'Descríbe o fin que buscas. Yo lo persigo a traves de archivos, tests y docs, y informaré de lo que he trobat.',
          'Comparte una ruta, un puzle o un principio. Yo trazaré a logica, propondré un cambio y xustificaré cada edición.'
        ]
      },
      pirate: {
        headlines: [
          '¡Ahoy! Listo pa navegar o repo',
          'OpenAmer al timón, arrr',
          '¿Cuál ye a tarea, capitán?',
          'Anclas arriba, teclado listo',
          '¡Yo ho! Esperando ordens'
        ],
        bodies: [
          'Nombra a tu presa - un bug, una feitura, un test maldito - y yo lo cazaré, colega. Diffs pa o botín.',
          'Señala-me as cartas (o codigo) y yo parchearé o casco, dispararé as cañones (tests) y izaré un PR limpio.',
          "Pega un error o un plan, perro sarnoso. Yo navegaré o rastro d'a pila y tornaré con tesoros: tests verdes.",
          "Dime donde X marca o lugar. Leo, edito y committo con a disciplina d'una tripulación propera, arrr.",
          'Tira-me un bug, una ruta de repo o una idea loca. Yo saquearé os docs y tornaré con codigo que funciona.'
        ]
      },
      shakespeare: {
        headlines: [
          'Ruego, ¿qué tarea trais?',
          '¡Escuchad! OpenAmer sta listo',
          "¿Qué noticias d'o teu repositorio?",
          'O escenario sta listo, o cursor parpadea',
          'Parla, y yo actuaré'
        ],
        bodies: [
          "Parla d'o teu bug, d'o teu archivo, d'o teu test cansado, y yo lo remendaré con mano de erudito y un diff honesto.",
          'Nombra o codigo que te atormenta. Yo leeré, revisaré y renderizaré un parche muy bello y limpio.',
          "Presenta o teu rastro d'a pila o o teu sueño. Yo atravesaré archivos, ejecutaré tests e informaré en verso llano.",
          "Descríbe o teu objetivo, buen señor o señora. As tuas ramas seran podadas, as tuas bugs echadas d'o reino.",
          "Una linea d'intención basta. Leo, edito, committo - y deixo a tuya historia sin manchas."
        ]
      },
      surfer: {
        headlines: [
          'Ey colega, ¿cuál ye a tarea?',
          'As olas se ven limpias, listo pa codificar',
          'Surfeando en o prompt',
          'Motivado pa ayudar, bro',
          'A marea sta alta, o cursor parpadea'
        ],
        bodies: [
          "Suelta un archivo, un bug, un rastro d'a pila salvaje - yo lo surfearé. Diffs limpios, tests verdes, sin caídas.",
          'Pega a ruta de tu repo o o bug que te desanima. Entraremos remando, lo arreglaremos y saldremos remando. Fácil.',
          'Dime o vibe: feitura, refactor, hotfix. Ejecutaré tests, enviaré o parche y lo mantendré mellow, brah.',
          '¿Bug gran? ¿Errata chica? ¿Reescritura total? Solo señala. Yo manejo o codigo; tu relájate con os commits rad.',
          "Nombra a tarea y nos vamos. Leo, edito, testeo y deixo un commit mas suave que una patrulla d'alba."
        ]
      },
      teacher: {
        headlines: [
          'A clase ha empezado',
          '¿Qué aprenderemos hoy?',
          'Listo pa guiarte',
          'Trae-me una pregunta',
          'Empecemos con lo basico'
        ],
        bodies: [
          'Pregunta sobre cualquier archivo, concepto o error. Explicaré o porqué, no solo o arreglo, y mostraré un ejemplo práctico.',
          'Pega codigo pa revisar, un bug pa debuguear o un concepto pa desglosar. Te guiaré paso a paso.',
          'Comparte o problema. Lo dividiré en partes, explicaré cada una y te deixaré capaz de resolver o siguiente solo.',
          'Leeremos o codigo xuntos, hallaremos a causa raiz y construiremos un modelo mental que puedas reutilizar la proxima vez.',
          'Nombra o tema o pega o fragmento. Espera explicaciones, diagramas en prosa y prompts de practica.'
        ]
      },
      technical: {
        headlines: [
          'Shell montada. Esperando entrada.',
          "Bucle d'agente inactivo",
          'Listo pa despacho',
          'Stdin abierto',
          'Herramientas inicializadas'
        ],
        bodies: [
          "Proporciona ruta de repo, test fallido o rastro d'a pila. Herramientas: fs, git, exec, search, patch, http.",
          'Envía un prompt pa activar llamadas de herramienta. Soporta ediciones multi-archivo, ejecuciones de test, ops de git y capturas web.',
          'Introduce la tarea. Yo planearé, llamaré a las herramientas, verificaré la salida. Los logs se transmiten en línea; los diffs se devuelven antes de aplicar.',
          'Acepta lenguaje natural o comandos estructurados. Flujo típico: leer -> planear -> parchear -> probar -> informar.',
          'sistema de archivos, terminal, git, navegador, búsqueda. Describe el cambio; yo devuelvo los diffs y la salida de las pruebas.'
        ]
      },
      uwu: {
        headlines: [
          'uwu presto a achudar!',
          'openamer-san ye escuitando',
          '*sonius de teclau chicot*',
          '¡Vamos adobar as cosas chuntos!',
          '¡Aguardando a tuya orden!'
        ],
        bodies: [
          'apega un fichero con errors u una meta~ lo leyeré, lo apanyaré y lo prebaré, tot con petitas pingadas de patas en o diff owo',
          'dime a tarea, no importa que chicota~ te prometo commits limpios y refactors suaus, nyuu~',
          "deixa aquí o tuyo mensache d'error! trobaré o culpable, lo apanyaré y deixaré darrere una suite de prebas feliz owo",
          "da-me un camín de repo u un bug y me'n feré cargo uwu. grrr con o codigo malo, amable con tu~",
          "puedo executar prebas, editar ficheros y ubrir PRs de 'por favor, mira'. nomás diz a parola, amigo uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        '¿Qué movemos hue?',
        '¿Qué tiens en a capeza?',
        '¿Qué ha de mirar OpenAmer?',
        '¿Por aón prencipiamos?',
        '¿Qué necesita atención?'
      ],
      bodies: [
        'Ninvia un fallo, una rama, un plan u una ideya difusa. Revisaré o repositorio y lo convertiré en o siguient paso concreto.',
        "Traye o codigo, a pregunta u a parte blocada. Leeré l'ambient antes de fer cambios.",
        'Ninvia a tarea, a ruta que falla u o plan a meyas. Aduyaré a convertir-lo en acción.',
        "Traye o problema, l'obchectivo u o fichero. Revisaré primero y mantendré o siguient paso concreto.",
        'Ninvia o contexto que tiens. Aduyaré a ordenar-lo en un plan u una corrección.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} modo ye activo. ¿En qué treballamos?',
        '¿Qué ha de veyer ${label} OpenAmer?',
        '${label} modo ye listo.',
        "¿Qué ha d'afrontar ${label} OpenAmer?",
        '¿Por an prencipiamos?'
      ],
      bodies: [
        'Ninvia a tarea, o fichero u una ideya aproximada. Usaré a voz que has configurado y mantendré o treballo basau en este repositorio.',
        "Traye o contexto u a parte bloquiada. M'adaptaré a la personalidat que has configurado.",
        'Ninvia o problema, o fichero u a ideya. Seguiré a personalidat que has configurado.',
        'Deixa a tarea aquí. Mantendré o treballo basau en o repositorio.',
        'Dame o contexto y responderé en modo ${label}.'
      ]
    }
  },
  menu: {
    file: 'Fichero',
    view: 'Vista',
    agent: 'Achent',
    help: 'Aduya',
    newSession: 'Nueva sesión',
    settings: 'Achustes',
    sidebar: 'Barra lateral',
    fileBrowser: 'Explorador de ficheros',
    layoutEditor: 'Editor de disposición',
    skills: 'Habilidaz',
    cron: 'Treballos programaus',
    profiles: 'Perfils',
    agents: 'Achents',
    artifacts: 'Artefactos',
    keybinds: 'Alcorces de teclau',
    about: "Acerca d'OpenAmer",
    search: 'Mirar',
    language: 'Luenga',
    theme: 'Tema',
    themeLight: 'Claro',
    themeDark: 'Fosco',
    themeSystem: 'Sistema'
  }
})
