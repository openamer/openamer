import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// gl — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const gl = defineLocale({
  common: {
    error: 'Erro',
    expand: 'Expandir',
    failed: 'Fallou',
    formatJson: 'Formatar JSON',
    free: 'Gratis',
    loading: 'Cargando…',
    notSet: 'Non definido',
    refresh: 'Actualizar',
    remove: 'Eliminar',
    replace: 'Substituir',
    retry: 'Tentar de novo',
    run: 'Executar',
    send: 'Enviar',
    set: 'Definir',
    skip: 'Omitir',
    update: 'Actualizar',
    on: 'Activado',
    off: 'Desactivado',
    apply: 'Aplicar',
    back: 'Atrás',
    save: 'Gardar',
    saving: 'Gardando…',
    cancel: 'Cancelar',
    change: 'Cambiar',
    choose: 'Elegir',
    clear: 'Limpar',
    close: 'Pechar',
    collapse: 'Contraer',
    confirm: 'Confirmar',
    connect: 'Conectar',
    connecting: 'Conectando',
    continue: 'Continuar',
    copied: 'Copiado',
    copy: 'Copiar',
    copyFailed: 'Erro ao copiar',
    delete: 'Eliminar',
    docs: 'Documentos',
    done: 'Feito',
    tryHint: term => `Proba “${term}”`
  },
  fileMenu: {
    revealFinder: 'Mostrar no Finder',
    revealExplorer: 'Mostrar no Explorador de arquivos',
    revealFileManager: 'Abrir a carpeta que contén o ficheiro',
    revealInSidebar: 'Amosar na árbore de ficheiros',
    copyPath: 'Copiar a ruta',
    copyRelativePath: 'Copiar a ruta relativa',
    rename: 'Renomear…',
    delete: 'Eliminar',
    renameTitle: 'Renomear',
    renameLabel: 'Novo nome',
    deleteBody: 'Moverase ao Lixo — poderás restáuralo desde alí.',
    pathCopied: 'Ruta copiada',
    deleteTitle: name => `Eliminar ${name}?`
  },
  boot: {
    errors: {
      gatewayConnectionLost: 'Perdeuse a conexión coa gateway',
      gatewaySignInRequired: 'É obrigatorio iniciar sesión na gateway',
      ipcBridgeUnavailable: 'A ponte IPC do escritorio non está dispoñible.',
      backgroundExited: 'O proceso en segundo plano de OpenAmer finalizou.',
      backgroundExitedDuringStartup: 'O proceso en segundo plano de OpenAmer finalizou durante o arranque.',
      backendStopped: 'O servidor detívose',
      desktopBootFailed: 'Fallou o arranque do escritorio'
    },
    failure: {
      title: 'OpenAmer non puido iniciarse',
      description:
        'A gateway en segundo plano non se iniciou. Proba un dos pasos de recuperación que aparecen a continuación. Nada aquí elimina as túas conversas nin os axustes.',
      remoteTitle: 'É obrigatorio iniciar sesión na gateway remota',
      remoteDescription:
        'A túa sesión na gateway remota caducou. Inicia sesión de novo para reconectarte. Nada aquí elimina as túas conversas nin os axustes.',
      retry: 'Tentar de novo',
      repairInstall: 'Reparar a instalación',
      useLocalGateway: 'Usar a gateway local',
      gatewaySettings: 'Axustes da gateway',
      back: 'Atrás',
      openLogs: 'Abrir os rexistros',
      repairHint: 'Reparar executa o instalador de novo e pode levar uns minutos nun equipo novo.',
      signOutAndSignIn: 'Pechar sesión e iniciar sesión',
      remoteFailureHint: 'Comproba o URL da gateway e inicia sesión nos axustes da gateway, ou cambia á gateway local.',
      hideRecentLogs: 'Ocultar os rexistros recentes',
      showRecentLogs: 'Amosar os rexistros recentes',
      signedInTitle: 'Sesión iniciada',
      signedInMessage: 'Reconectando á gateway remota…',
      signInIncompleteTitle: 'Inicio de sesión incompleto',
      signInIncompleteMessage: 'A xanela de inicio de sesión pechouse antes de que rematase a autenticación.',
      signInFailed: 'Fallou o inicio de sesión',
      signInToRemoteGateway: 'Inicia sesión na porta de acceso remota',
      identityProvider: 'o teu provedor de identidade',
      remoteSignInHint: signInLabel =>
        `Cerra a sesión del navegador remoto guardado y abre ${signInLabel}. Use la pasarela local para cambiar al backend incluido.`,
      signInWithProvider: provider => `Iniciar sesión con ${provider}`
    },
    ready: 'OpenAmer Desktop está preparado',
    steps: {
      connectingGateway: 'Conectando á pasarela do escritorio en directo',
      loadingSettings: 'Cargando os axustes de OpenAmer',
      loadingSessions: 'Cargando as sesións recentes',
      startingDesktopConnection: 'Iniciando a conexión ao escritorio',
      startingOpenAmerDesktop: 'Iniciando OpenAmer Desktop…'
    },
    desktopBootFailedWithMessage: message => `Erro no arranque do escritorio: ${message}`
  },
  notifications: {
    region: 'Notificacións',
    hide: 'Ocultar',
    show: 'Mostrar',
    clearAll: 'Borrar todo',
    dismiss: 'Descartar notificación',
    details: 'Detalles',
    copyDetail: 'Copiar detalle',
    copyDetailFailed: 'Non se puido copiar o detalle da notificación',
    backendOutOfDateTitle: 'Backend desactualizado',
    backendOutOfDateMessage:
      'O backend de OpenAmer é anterior a esta versión do escritorio e pode que non funcione correctamente. Actualízao para alinealos.',
    installMethodUnsupportedTitle: 'Método de instalación non compatible',
    updateOpenAmer: 'Actualizar OpenAmer',
    updateReadyTitle: 'Actualización lista',
    seeWhatsNew: 'Mira as novidades',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT necesita ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs rexeitou a chave API (401).',
      gatewayAuthFailed: 'A autenticación da pasarela fallou — verifica a túa API_SERVER_KEY.',
      methodNotAllowed:
        'O backend do escritorio rexeitou esa solicitude (405 Método non permitido). Proba a reiniciar OpenAmer Desktop.',
      microphonePermission: 'Denegouse o permiso do micrófono.',
      openaiRejectedApiKey: 'OpenAI rexeitou a chave API.',
      openaiTtsNeedsKey: 'OpenAI TTS necesita VOICE_TOOLS_OPENAI_KEY ou OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI rechazó la clave API (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Configura o recoñemento de voz para usar o modo de voz.',
      couldNotStartSession: 'Non se puido iniciar a sesión de voz',
      microphoneAccessDenied: 'Denegouse o acceso ao micrófono.',
      microphoneConstraintsUnsupported: 'Este dispositivo non admite as restricións do micrófono.',
      microphoneFailed: 'Fallou o micrófono',
      microphoneInUse: 'O micrófono xa está en uso por outra aplicación.',
      microphonePermissionDenied: 'Denegouse o permiso do micrófono.',
      microphoneStartFailed: 'Non se puido iniciar a gravación do micrófono.',
      microphoneUnsupported: 'Este runtime non admite a gravación do micrófono.',
      noMicrophone: 'Non se atopou ningún micrófono.',
      noSpeechDetected: 'Non se detectou ningunha voz',
      playbackFailed: 'Fallou a reprodución de voz',
      recordingFailed: 'Fallou a gravación de voz',
      transcriptionFailed: 'Fallou a transcripción de voz',
      transcriptionUnavailable: 'A transcripción de voz aínda non está dispoñible.',
      tryRecordingAgain: 'Téntao grabar de novo.',
      unavailable: 'Voz non dispoñible'
    },
    native: {
      approvalTitle: 'É precisa aprobación',
      approveAction: 'Aprobar',
      rejectAction: 'Rexezar',
      inputTitle: 'É precisa entrada',
      inputBody: 'OpenAmer está agardando a túa resposta.',
      turnDoneTitle: 'OpenAmer rematou',
      turnDoneBody: 'A resposta está lista.',
      turnErrorTitle: 'Fallou o turno',
      backgroundDoneTitle: 'Rematou a tarefa en segundo plano',
      backgroundFailedTitle: 'Fallou a tarefa en segundo plano',
      creditsTitle: 'Créditos'
    },
    more: count => `${count} máis ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `Hai ${count} cambio${count === 1 ? '' : 's'} novo dispoñible.`
  },
  billingBlock: {
    titleOpenamer: 'Non quedan créditos de OpenAmer',
    fallbackMessage: 'A túa conta non ten créditos. Engade créditos para continuar.',
    openBilling: 'Abrir facturación',
    addCredits: 'Engadir créditos',
    dismiss: 'Descartar',
    titleProvider: provider => `Sin créditos — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Ocultar barra lateral',
    showSidebar: 'Mostrar a barra lateral',
    search: 'Buscar',
    searchTitle: 'Buscar sesións, vistas e accións',
    swapSidebarSides: 'Intercambiar os lados da barra lateral',
    swapSidebarSidesTitle: 'Intercambiar os lados das sesións e do explorador de ficheiros',
    hideRightSidebar: 'Ocultar a barra lateral dereita',
    showRightSidebar: 'Mostrar a barra lateral dereita',
    muteHaptics: 'Silenciar os hápticos',
    unmuteHaptics: 'Activar os hápticos',
    openSettings: 'Abrir os axustes',
    openStarmap: 'Abrir o grafo da memoria',
    openKeybinds: 'Atallos de teclado',
    layoutEditor: 'Editor da disposición',
    layoutEditorTitle: 'Editor de disposición — ⌘-clic restablece a disposición',
    minimize: 'Minimizar',
    maximize: 'Maximizar',
    closeWindow: 'Pechar'
  },
  keybinds: {
    title: 'Atallos de teclado',
    search: 'Buscar atallos…',
    rebind: 'Reasignar',
    reset: 'Restablecer o predeterminado',
    resetAll: 'Restablecer todo',
    pressKey: 'Preme unha tecla…',
    set: 'Conxunto',
    categories: {
      composer: 'Compositor',
      profiles: 'Perfís',
      session: 'Sesión',
      navigation: 'Navegación',
      view: 'Vista'
    },
    actions: {
      'keybinds.openPanel': 'Abrir atallos de teclado',
      'nav.commandPalette': 'Abrir paleta de comandos',
      'nav.commandCenter': 'Abrir centro de comandos',
      'nav.settings': 'Abrir axustes',
      'nav.profiles': 'Abrir perfís',
      'nav.skills': 'Abrir habilidades',
      'nav.messaging': 'Abrir mensaxería',
      'nav.artifacts': 'Abrir artefactos',
      'nav.cron': 'Abrir tarefas programadas',
      'nav.agents': 'Abrir axentes',
      'session.new': 'Nova sesión',
      'session.newTab': 'Nova lapela de sesión',
      'session.newWindow': 'Nova xanela',
      'session.next': 'Sesión seguinte',
      'session.prev': 'Sesión anterior',
      'session.slot.1': 'Cambiar á sesión recente 1',
      'session.slot.2': 'Cambiar á sesión recente 2',
      'session.slot.3': 'Cambiar á sesión recente 3',
      'session.slot.4': 'Cambiar á sesión recente 4',
      'session.slot.5': 'Cambiar á sesión recente 5',
      'session.slot.6': 'Cambiar á sesión recente 6',
      'session.slot.7': 'Cambiar á sesión recente 7',
      'session.slot.8': 'Cambiar á sesión recente 8',
      'session.slot.9': 'Cambiar á sesión recente 9',
      'session.focusSearch': 'Buscar sesións',
      'session.togglePin': 'Fixar/desfixar a sesión actual',
      'workspace.newWorktree': 'Novo worktree',
      'composer.focus': 'Enfocar o compositor',
      'composer.modelPicker': 'Abrir o selector de modelo',
      'composer.voice': 'Iniciar/detener a conversa de voz',
      'view.toggleSidebar': 'Alternar a barra lateral de sesións',
      'view.toggleRightSidebar': 'Alternar o explorador de ficheiros',
      'view.toggleReview': 'Alternar o panel de revisión',
      'view.showFiles': 'Mostrar o explorador de ficheiros',
      'view.showTerminal': 'Alternar terminal',
      'view.newTerminal': 'Novo terminal',
      'view.nextTerminal': 'Terminal seguinte',
      'view.prevTerminal': 'Terminal anterior',
      'view.closeTerminal': 'Pechar terminal',
      'view.terminalSelection': 'Enviar a selección do terminal ao compositor',
      'view.closeTab': 'Pechar lapela',
      'view.reopenTab': 'Reabrir lapela pechada',
      'view.flipPanes': 'Intercambiar os lados da barra lateral',
      'appearance.toggleMode': 'Alternar claro / escuro',
      'profile.default': 'Cambiar ao perfil predeterminado',
      'profile.switch.1': 'Cambiar ao perfil 1',
      'profile.switch.2': 'Cambiar ao perfil 2',
      'profile.switch.3': 'Cambiar ao perfil 3',
      'profile.switch.4': 'Cambiar ao perfil 4',
      'profile.switch.5': 'Cambiar ao perfil 5',
      'profile.switch.6': 'Cambiar ao perfil 6',
      'profile.switch.7': 'Cambiar ao perfil 7',
      'profile.switch.8': 'Cambiar ao perfil 8',
      'profile.switch.9': 'Cambiar ao perfil 9',
      'profile.switch.10': 'Cambiar ao perfil 10',
      'profile.switch.11': 'Cambiar ao perfil 11',
      'profile.switch.12': 'Cambiar ao perfil 12',
      'profile.switch.13': 'Cambiar ao perfil 13',
      'profile.switch.14': 'Cambiar ao perfil 14',
      'profile.switch.15': 'Cambiar ao perfil 15',
      'profile.switch.16': 'Cambiar ao perfil 16',
      'profile.switch.17': 'Cambiar ao perfil 17',
      'profile.switch.18': 'Cambiar ao perfil 18',
      'profile.next': 'Perfil seguinte',
      'profile.prev': 'Perfil anterior',
      'profile.toggleAll': 'Alternar a vista de todos os perfís',
      'profile.create': 'Crear perfil',
      'composer.send': 'Enviar mensaxe',
      'composer.newline': 'Insertar salto de liña',
      'composer.steer': 'Redirixir o turno en execución',
      'composer.queue': 'Poñer a mensaxe en cola',
      'composer.sendQueued': 'Enviar o seguinte turno en cola',
      'composer.mention': 'Referenciar ficheiros, carpetas e URLs',
      'composer.slash': 'Paleta de comandos con barra',
      'composer.help': 'Axuda rápida',
      'composer.history': 'Alternar emerxente / historial',
      'composer.cancel': 'Pechar emerxente · cancelar execución'
    },
    subtitle: open => `Haga clic en un acceso directo para reasignarlo · ${open} vuelve a abrir este panel.`,
    conflictWith: label => `También asignado a “${label}”`
  },
  language: {
    label: 'Lingua',
    description: 'Escolle a lingua para a interface do escritorio.',
    saving: 'Gardando a lingua…',
    saveError: 'Falhou a actualización da lingua',
    switchTo: 'Cambiar de lingua',
    searchPlaceholder: 'Buscar linguas…',
    noResults: 'Non se atoparon linguas'
  },
  settings: {
    closeSettings: 'Pechar a configuración',
    exportConfig: 'Exportar configuración',
    importConfig: 'Importar configuración',
    resetToDefaults: 'Restablecer valores predeterminados',
    resetConfirm: 'Restablecer todos os axustes aos valores predeterminados de OpenAmer?',
    exportFailed: 'Falhou a exportación',
    resetFailed: 'Falhou o restablecemento',
    nav: {
      providers: 'Provedores',
      providerAccounts: 'Contas',
      providerApiKeys: 'Chaves API',
      providerCustomEndpoints: 'Endpoints personalizados',
      gateway: 'Porta de enlace',
      apiKeys: 'Ferramentas e chaves',
      keybinds: 'Atallos de teclado',
      keysTools: 'Ferramentas',
      keysSettings: 'Axustes',
      archivedChats: 'Conversas arquivadas',
      about: 'Sobre',
      billing: 'Facturación',
      notifications: 'Notificacións',
      plugins: 'Complementos',
      mcp: 'MCP',
      groups: {
        chat: 'Chat e respostas',
        connect: 'Acceso e chaves',
        behavior: 'Comportamento',
        surface: 'Interfaz',
        system: 'Sistema'
      },
      appearanceViews: {
        display: 'Pantalla',
        language: 'Idioma',
        pet: 'Compañeiro',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Modelo principal',
        fallback: 'Modelos de reserva',
        auxiliary: 'Modelos auxiliares',
        subagents: 'Subagentes',
        moa: 'Mestura de axentes'
      }
    },
    plugins: {
      empty: 'Aínda non hai Complementos instalados.',
      kinds: {
        bundled: 'incluído',
        disk: 'no disco',
        runtime: 'tempo de execución'
      },
      title: 'Complementos de escritorio',
      blurb:
        'Extensións de interface cargadas nesta aplicación — incluídas na compilación ou depositadas na carpeta desktop-plugins (incluídas as que OpenAmer escribe). Desactivar un complemento descárgao en directo e o estado persiste despois dos reinicios.',
      openFolder: 'Abrir a carpeta de complementos',
      rescan: 'Volver escudañar',
      reveal: 'Mostrar no xestor de ficheiros',
      enable: 'Activar',
      disable: 'Desactivar',
      failed: 'fallou',
      count: n => `${n} instalado`,
      manage: 'Xestionar plugins do axente'
    },
    notifications: {
      title: 'Notificacións',
      intro:
        'Notificacións nativas do escritorio, separadas das notificacións da aplicación. Son locais ao dispositivo: cada ordenador mantén os seus propios axustes.',
      enableAll: 'Activar as notificacións',
      enableAllDesc: 'Interruptor principal. Desactívalo para silenciar todas as notificacións seguintes.',
      focusedHint: 'As alertas de finalización só se activan cando OpenAmer está en segundo plano.',
      kinds: {
        approval: {
          label: 'Necesita aprobación',
          description: 'Un comando está esperando a que o aprobes ou rechaces.'
        },
        input: {
          label: 'Necesita información',
          description: 'OpenAmer fixo unha pregunta ou necesita un contrasinal ou segredo.'
        },
        turnDone: {
          label: 'Resposta lista',
          description: 'Unha xornada terminou mentres OpenAmer estaba en segundo plano.'
        },
        turnError: {
          label: 'A xornada fallou',
          description: 'Unha xornada rematou cun erro.'
        },
        backgroundDone: {
          label: 'Tarefa en segundo plano finalizada',
          description: 'Un comando de terminal en segundo plano completouse.'
        },
        credits: {
          label: 'Alertas de créditos',
          description: 'O acceso ao crédito está en pausa ou foi restablecido.'
        }
      },
      test: 'Enviar notification de proba',
      testTitle: 'OpenAmer',
      testBody: 'As notifications funcionan.',
      testSent:
        'Enviouse a proba. Se non aparece nada, comprueba os permisos de notifications do sistema operativo e o modo Enfoque/Non perturbar.',
      testUnsupported: 'Este sistema non admite notifications nativas.',
      completionSoundTitle: 'Sonido de finalización',
      completionSoundDesc: 'Reprodúcese cando remata un turno do agente. Escolle un preset e previsualízao aquí.',
      completionSoundPreview: 'Previsualizar'
    },
    searchPlaceholder: {
      keys: 'Buscar chaves API...',
      mcp: 'Buscar servidores MCP...',
      sessions: 'Buscar sesións arquivadas...',
      about: 'Sobre OpenAmer Desktop',
      config: 'Buscar nos axustes...',
      gateway: 'Conexión ao gateway...'
    },
    modeOptions: {
      light: {
        label: 'Claro',
        description: 'Superficies de escritorio brillantes'
      },
      dark: {
        label: 'Escuro',
        description: 'Espazo de traballo con menos brilliance'
      },
      system: {
        label: 'Sistema',
        description: 'Seguir a appearance do sistema'
      }
    },
    appearance: {
      title: 'Aparencia',
      intro:
        'Estas son preferencias de visualización só para o escritorio. O modo controla a brighten; o tema controla a paleta de acento e o estilo do fondo do chat.',
      colorMode: 'Modo de cor',
      colorModeDesc: 'Escolle un modo fixo ou deixa que OpenAmer siga o axuste do sistema.',
      toolViewTitle: 'Visualización de chamadas de ferramentas',
      toolViewDesc:
        'O modo Produto oculta as cargas útiles brutas das ferramentas; o modo Técnico mostra a entrada e saída completas.',
      uiScaleTitle: 'Escala da interface',
      translucencyTitle: 'Translucidez da xanela',
      translucencyDesc: 'Ves o teu escritorio a través de toda a xanela. Só en macOS e Windows.',
      backdropTitle: 'Fondo do chat',
      backdropDesc: 'A imaxe tenue da estátua que aparece tras a conversa.',
      pet: {
        intro:
          'Adopta unha mascote animada de petdex que flota sobre a aplicación e reacciona ao que OpenAmer está a facer —executándose mentres as ferramentas traballan, celebrando o éxito e amuacándose nos erros.',
        restartHint:
          'As mascotes precisan un reinicio rápido: a aplicación en marcha iniciouse antes de engadir esta función. Sae de OpenAmer, abreo de novo e volve aquí.',
        on: 'Activado',
        off: 'Desactivado',
        scaleTitle: 'Tamaño',
        scaleDesc: 'Redimensiona a mascote flotante. Aplícase en todas partes ao instante.',
        roamTitle: 'Vagar',
        roamDesc: 'Deixa que a mascote vagueie pola xanela por súa conta mentres está inactiva.',
        chooseTitle: 'Escolle unha mascote',
        chooseDesc: 'Ao escoller unha, instálaa (se é preciso) e fai que se active.',
        searchPlaceholder: 'Buscar mascotes…',
        unreachable: 'Non se puider alcanzar a galería de petdex. Comproba a túa conexión e abre de novo esta páxina.',
        installedTag: 'instalada',
        generatedTag: 'Xerada',
        deleteBody: 'Isto elimina permanentemente a mascote; non se pode reinstalar.',
        deleteConfirm: 'Eliminar',
        renameTitle: 'Renomear a mascote',
        renamePlaceholder: 'Dalle un nome á túa mascote',
        renameSave: 'Gardar',
        noneAvailable: 'Non hai mascotes dispoñibles para activar agora mesmo.',
        title: 'Mascota',
        turnOnFailed: 'Non se puido activar a mascota.',
        turnOffFailed: 'Non se puido desactivar a mascota.',
        noMatch: query => `Ninguna mascota coincide con "${query}".`,
        countCapped: (cap, total) => `Mostrando ${cap} de ${total}: escriba para filtrar.`,
        count: n => `${n} mascota${n === 1 ? '' : 's'}.`,
        uninstall: name => `Desinstalar ${name}`,
        delete: name => `Eliminar ${name}`,
        deleteTitle: name => `Eliminar ${name}?`,
        rename: name => `Renombrar ${name}`,
        exportPet: name => `Exportar ${name}`,
        adoptFailed: slug => `No se pudo adoptar ${slug}`,
        uninstallFailed: slug => `No se pudo desinstalar ${slug}`,
        renameFailed: slug => `No se pudo renombrar ${slug}`,
        exportFailed: slug => `No se pudo exportar ${slug}`
      },
      embedsTitle: 'Incrustacións en liña',
      embedsDesc:
        'As vistas previas millóns cargan desde sitios de terceiros (YouTube, X, …). Preguntar mostra un marcador ata que autorizas cada un; Sempre cargalos automaticamente; Desactivado mantén as ligazóns sin formato.',
      embedsAsk: 'Preguntar',
      embedsAlways: 'Sempre',
      embedsOff: 'Desactivado',
      product: 'Produto',
      productDesc: 'Actividade de ferramentas fácil de ler con resumos breves.',
      technical: 'Técnico',
      technicalDesc: 'Incluír os argumentos e resultados brutos das ferramentas e os detalles de baixo nivel.',
      themeTitle: 'Tema',
      themeDesc: 'Só paletas de escritorio. O modo seleccionado aplícase sobre elas.',
      installTitle: 'Instalar desde VS Code',
      installDesc:
        'Pega o identificador dunha extensión de Marketplace (p. ex., dracula-theme.theme-dracula) para converter o seu tema de cor nunha paleta de escritorio.',
      installButton: 'Instalar',
      installing: 'Instalando…',
      installError: 'Non se puido instalar ese tema.',
      removeTheme: 'Eliminar tema',
      importedBadge: 'Importado',
      installPlaceholder: 'extensión.publisher',
      uiScaleDesc: (percent: number) =>
        `Escala el texto y los controles de toda la aplicación. Cmd/Ctrl con +, - y 0 también funciona. Actual: ${percent}%.`,
      embedsReset: (count: number) => `Restablecer ${count} permitidos ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Guardado para el perfil ${profile}: cada perfil mantiene su propio tema.`,
      installed: name => `Instalado “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Verde neón sobre negro — terminal Matrix',
        ember: 'Carmesí cálido e bronce — ambiente de forxa',
        midnight: 'Azul violeta intenso con acentos fríos',
        mono: 'Escala de grises limpa — minimalista e centrada',
        openamer: 'Neutros cristal con acentos azuis de OpenAmer',
        'openamer-2026': 'Grises neutros, accións case negras, compositor tipo pílula — o estándar de 2026',
        slate: 'Azul lousa frío — tema de desenvolvedor enfocado',
        'openamer-2027': 'Lenzo de papel en capas, escuro obsidiana, un sinal azul — o estándar de 2027'
      },
      themeSearchPlaceholder: 'Busca os teus temas ou o VS Code Marketplace…',
      themeMarketplaceTag: 'Do VS Code Marketplace'
    },
    config: {
      none: 'Ningún',
      noneParen: '(ningún)',
      builtinOnly: 'Só integrado',
      notSet: 'Non definido',
      commaSeparated: 'Valores separados por comas',
      loading: 'Cargando a configuración de OpenAmer...',
      emptyTitle: 'Nada que configurar',
      emptyDesc: 'Esta sección non ten axustes modificables',
      failedLoad: 'Non se puideron cargar os axustes',
      autosaveFailed: 'Fallou o gardado automático',
      imported: 'Importouse a configuración',
      invalidJson: 'JSON de configuración non válido',
      keepAwakeTitle: 'Mantén o ordenador activo',
      keepAwakeDesc:
        'Impide que este equipo se suspenda para que as execuções longas ou nocturnas continúen. A pantalla aínda pode atenuarse.'
    },
    credentials: {
      pasteKey: 'Pegar a chave',
      optional: 'Opcional',
      enterValueFirst: 'Introduza un valor primeiro.',
      couldNotSave: 'Non se puido gardar a credencial.',
      remove: 'Eliminar',
      getKey: 'Obter unha chave',
      saving: 'Gardando',
      pasteLabelKey: label => `Pegar clave ${label}`
    },
    envActions: {
      credentialActions: 'Accións de credenciais',
      manageInKeys: 'Xestionar nas chaves API',
      docs: 'Documentación',
      hideValue: 'Ocultar valor',
      revealValue: 'Mostrar valor',
      replace: 'Substituir',
      set: 'Definir',
      clear: 'Limpar',
      actionsFor: label => `Acciones para ${label}`
    },
    gateway: {
      loading: 'Cargando a configuración da porta de enlace...',
      unavailableTitle: 'Configuración da porta de enlace non dispoñible',
      unavailableDesc: 'A ponte IPC de escritorio non expón a configuración da porta de enlace.',
      title: 'Conexión á porta de enlace',
      envOverride: 'substitución de env',
      intro:
        'OpenAmer Desktop inicia a súa propia porta de enlace local por defecto. Usa unha porta de enlace remota cando quieras que esta aplicación controle un backend de OpenAmer xa en execución noutra máquina ou detrás dun proxy de confianza. Escolle un perfil a continuación paralle asignar o seu propio host remoto.',
      appliesTo: 'Aplícase a',
      allProfiles: 'Todos os perfís',
      defaultConnection: 'Conexión predeterminada para cada perfil que non teña a súa propia substitución.',
      envOverrideTitle: 'As variables de entorno están a controlar esta sesión de escritorio.',
      envOverrideDesc:
        'Desdefine OPENAMER_DESKTOP_REMOTE_URL e OPENAMER_DESKTOP_REMOTE_TOKEN para usar a configuración gardada a continuación.',
      cloudNoAgents: {
        before: 'Non se atoparon axentes nesta conta. Crea un en',
        linkText: 'portal OpenAmer',
        after: ', entro actualiza.'
      },
      cloudRefresh: 'Actualizar',
      cloudConnect: 'Conectar',
      cloudConnecting: 'Conectando…',
      cloudDiscoverFailed: 'Non se puideron cargar os teus axentes de OpenAmer Cloud',
      cloudConnectFailed: 'Non se puido conectar con ese axente',
      cloudSignInFailed: 'Fallou o inicio de sesión en OpenAmer Cloud',
      cloudSignedOutTitle: 'Pechouse a sesión en OpenAmer Cloud',
      cloudSignedOutMessage: 'Limpouse a sesión de OpenAmer Cloud.',
      cloudConnectedTitle: 'Conectado',
      cloudConnectedPill: 'Conectado',
      cloudAgentProvisioning: 'Aprovisionando…',
      remoteUrlTitle: 'URL remota',
      remoteUrlDesc: 'URL base para o backend do panel remoto. Admítense prefijos de ruta, por exemplo /openamer.',
      probing: 'Comprobando como se autentica esta porta de entrada…',
      probeError:
        'Aínda non se puido contactar con esta porta de entrada. Comproba a URL: o método de autenticación aparecerá cando responda.',
      signedIn: 'Sesión iniciada',
      signIn: 'Iniciar sesión',
      signOut: 'Pechar sesión',
      authTitle: 'Autenticación',
      authSignedInPassword:
        'Esta pasarela usa un nome de usuario e un contrasinal. Iniciaches sesión; a sesión renóvase automaticamente.',
      authSignedInOauth: 'Esta pasarela usa OAuth. Iniciaches sesión; a sesión renóvase automaticamente.',
      authNeedsPassword:
        'Esta pasarela usa un nome de usuario e un contrasinal. Inicia sesión para autorizar esta aplicación de escritorio.',
      tokenTitle: 'Token de sesión',
      tokenDesc:
        'O token de sesión do panel usado para acceder a REST e WebSocket. Deixao en branco para conservar o token gardado.',
      savedToken: 'gardado',
      pasteSessionToken: 'Pegar o token de sesión',
      testRemote: 'Probar a conexión remota',
      saveForRestart: 'Gardar para o próximo reinicio',
      saveAndReconnect: 'Gardar e reconectar',
      diagnostics: 'Diagnóstico',
      diagnosticsDesc: 'Mostrar `desktop.log` no xestor de ficheiros — útil cando a pasarela non arranca.',
      openLogs: 'Abrir os rexistros',
      incompleteTitle: 'Pasarela remota incompleta',
      incompleteSignIn: 'Introduce unha URL remota e inicia sesión antes de cambiar ao modo remoto.',
      incompleteToken: 'Introduce unha URL remota e un token de sesión antes de cambiar ao modo remoto.',
      incompleteSignInTest: 'Introduce unha URL remota e inicia sesión antes de probar.',
      incompleteTokenTest: 'Introduce unha URL remota e un token de sesión antes de probar.',
      enterUrlFirst: 'Introduce primeiro un URL remoto.',
      restartingTitle: 'Reiniciando a conexión á pasarela',
      savedTitle: 'Gardouse a configuración da pasarela',
      restartingMessage:
        'OpenAmer Desktop voltará a conectarse usando a configuración gardada — a interface permanece aberta.',
      savedMessage: 'Gardado para o próximo reinicio.',
      reachableTitle: 'A pasarela remota é alcanzable',
      signedOutTitle: 'Pechou a sesión',
      signedOutMessage: 'Limpouse a sesión da pasarela remota.',
      failedLoad: 'Non se puideron cargar a configuración da pasarela',
      signInFailed: 'Fallou o inicio de sesión',
      signOutFailed: 'Fallou o peche de sesión',
      testFailed: 'Fallou a proba da pasarela remota',
      applyFailed: 'Non se puideron aplicar a configuración da pasarela',
      saveFailed: 'Non se puideron gardar a configuración da pasarela',
      sshTitle: 'Conectar por SSH',
      sshDesc:
        'OpenAmer lánzase no servidor remoto por SSH e túnelízase cara a esta aplicación — non tes nada que iniciar nin expoñer. Require acceso SSH mediante chaves ao servidor.',
      sshTrustHint:
        'A primeira clave de servidor presentada é de confianza e fica fixada; os cambios posteriores recházanse por seguridade.',
      sshHostTitle: 'Servidor',
      sshHostDesc: 'user@host, ou un alias de servidor de ~/.ssh/config.',
      sshHostPick: 'Selecciona un servidor…',
      sshHostPickTitle: 'Anfitrión',
      sshHostPickDesc: 'Un alias de anfitrión de ~/.ssh/config ou Personalizado para escribir un.',
      sshHostCustom: 'Personalizado (introducir manualmente)…',
      sshUserTitle: 'Usuario',
      sshUserDesc: 'En branco = ~/.ssh/config ou o teu usuario actual.',
      sshUserPlaceholder: 'de ~/.ssh/config',
      sshPortTitle: 'Porto',
      sshPortDesc: 'En branco = 22 ou o porto de ~/.ssh/config.',
      sshKeyTitle: 'Ficheiro de identidade',
      sshKeyDesc: 'Camiño da chave privada. En branco = ssh-agent ou ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Camiño de OpenAmer (opcional)',
      sshOpenAmerPathDesc: 'Camiño completo ao binario openamer remoto. En branco = detección automática.',
      sshOpenAmerPathPlaceholder: 'detección automática',
      sshTestConnection: 'Probar SSH',
      sshConnect: 'Conectar',
      sshButtonsHint: 'Gardar aplícase no próximo inicio. Conectar reconecta agora.',
      sshIncompleteHost: 'Introduce un anfitrión SSH antes de conectar.',
      sshErrUnreachable: 'Non se puido alcanzar ese anfitrión por SSH. Comproba o anfitrión, o porto e a túa rede.',
      sshErrAuth:
        'Fallou a autenticación SSH. Carga a túa chave no ssh-agent (ssh-add) ou configura IdentityFile en ~/.ssh/config — OpenAmer executa ssh de forma non interactiva.',
      sshErrHostKey:
        'A chave do anfitrión CAMBIOU desde a túa última conexión. Verifica que isto é o esperado e, a continuación, executa ssh-keygen -R <host> e vuelve conectar.',
      sshErrNotInstalled:
        'OpenAmer non está instalado no host remoto. Instálao alí (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ou define a ruta de OpenAmer.',
      sshErrPlatform:
        'Plataforma remota non compatible. O modo SSH de OpenAmer Desktop admite hosts remotos Linux, macOS e Windows.',
      sshErrTimeout:
        'A conexión SSH esgotou o tempo de espera. É posible que o host non sexa alcanzable ou estea en repouso.',
      sshErrUpdateRequired: 'Actualiza OpenAmer no host remoto antes de conectarte mediante Desktop SSH.',
      sshErrUnknown: 'Fallou a conexión SSH.',
      modeTitle: 'Modo de conexión',
      localTitle: 'Pasarela local',
      localDesc: 'Inicia un backend privado de OpenAmer en localhost. Este é o predeterminado e funciona sen conexión.',
      inheritTitle: 'Usar a pasarela predeterminada',
      inheritDesc: 'Elimina a anulación deste perfil e usa a conexión predeterminada.',
      remoteTitle: 'Pasarela remota',
      remoteDesc: 'Conecta este shell de escritorio cun backend remoto de OpenAmer.',
      remoteAuthHint:
        'As pasarelas alojadas usan OAuth ou un nome de usuario e un contrasinal; as autoalojadas poden usar un token de sesión.',
      cloudDesc:
        'Inicia sesión unha vez en OpenAmer Cloud e escolle entre os axentes da túa conta — sen URL para pegar.',
      cloudSignIn: 'Iniciar sesión en OpenAmer Cloud',
      cloudSignedIn: 'Sesión iniciada en OpenAmer Cloud',
      cloudNeedsSignIn: 'Inicia sesión en OpenAmer Cloud para descubrir os axentes da túa conta.',
      cloudSignedInDesc: 'Iniciaches sesión. Escolle un axente abaixo; a sesión actualízase automaticamente.',
      cloudAgentsTitle: 'Os teus axentes',
      cloudOrgPickerTitle: 'Escolle unha organización',
      cloudOrgSelect: 'Seleccionar',
      cloudOrgChange: 'Cambiar de organización',
      cloudLoadingAgents: 'Cargando os teus axentes…',
      cloudTitle: 'OpenAmer na nube',
      cloudSignInTitle: 'OpenAmer na nube',
      profileConnection: profile =>
        `Conexión utilizada solo cuando “${profile}” es el perfil activo. Elija 'Usar pasarela predeterminada' para eliminar la anulación.`,
      cloudOrgRole: role => `Rol: ${role}`,
      cloudConnectedTo: name => `Conectado a ${name}.`,
      cloudStatusLabel: status => `Estado: ${status}`,
      signInWith: provider => `Iniciar sesión con ${provider}`,
      authNeedsOauth: provider =>
        `Esta pasarela utiliza OAuth. Inicie sesión con ${provider} para autorizar esta aplicación de escritorio.`,
      existingToken: value => `Token existente ${value}`,
      connectedTo: (baseUrl, version) => `Conectado a ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Alcanzable: ${host} (${platform}) — OpenAmer encontrado`
    },
    keys: {
      loading: 'Cargando as chaves API e as credenciais...',
      failedLoad: 'Non se puideron cargar as chaves API',
      empty: 'Non hai nada configurado aínda nesta categoría.'
    },
    mcp: {
      loading: 'Cargando os servidores MCP...',
      failedLoad: 'Non se puideron cargar a configuración MCP',
      nameRequiredTitle: 'Requírese un nome',
      nameRequiredMessage: 'Asígnale a este servidor MCP unha chave de configuración.',
      objectRequired: 'A configuración do servidor debe ser un obxecto JSON',
      invalidJson: 'JSON MCP non válido',
      saveFailed: 'Non se puido guardar',
      removeFailed: 'Non se puido eliminar',
      gatewayUnavailableTitle: 'Pasarela non dispoñible',
      gatewayUnavailableMessage: 'Reconecta a pasarela antes de recargar MCP.',
      reloadedTitle: 'Ferramentas MCP recargadas',
      reloadedMessage: 'Os novos esquemas de ferramentas aplícanse aos turnos novos.',
      reloadFailed: 'Fallou a recargar MCP',
      savedTitle: 'Servidor MCP gardado',
      newServer: 'Servidor novo',
      reload: 'Recargar MCP',
      reloading: 'Recargando...',
      emptyTitle: 'Non hai servidores MCP',
      emptyDesc: 'Engade un servidor stdio ou HTTP para expoñer as ferramentas MCP.',
      disabled: 'desactivado',
      editServer: 'Editar servidor',
      name: 'Nome',
      serverJson: 'JSON do servidor',
      remove: 'Eliminar',
      saveServer: 'Gardar servidor',
      test: 'Probar a conexión',
      testing: 'Probando...',
      testFailed: 'Fallou a conexión',
      tabServers: 'Servidores',
      tabCatalog: 'Catálogo',
      catalogLoading: 'Cargando o catálogo MCP...',
      catalogLoadFailed: 'Non se puido cargar o catálogo MCP',
      catalogEmpty: 'Non hai entradas de catálogo dispoñibles.',
      catalogInstalled: 'Instalado',
      catalogEnabled: 'Activado',
      catalogNeedsInstall: 'Necesita compilación',
      catalogInstall: 'Instalar',
      catalogInstalling: 'Instalando...',
      catalogEnvRequired: 'Encha os valores obrigatorios antes de instalar.',
      statusConnecting: 'Conectando…',
      statusNeedsAuth: 'Necesita autenticación',
      statusError: 'Erro',
      statusOff: 'Desactivado',
      allServers: 'Todos os servidores',
      authenticatedTitle: 'Autenticado',
      waitingForBrowser: 'Agardando o navegador…',
      authenticate: 'Autenticar',
      unsavedConnect: 'Sen gardar — guarda mcp.json para conectar.',
      noOutput: 'Aínda non hai saída.',
      savedMessage: name => `${name} aplícase tras recargar MCP.`,
      testOk: count => `Conectado — ${count} ferramenta${count === 1 ? '' : 's'} dispoñible`,
      enableServer: name => `Habilitar ${name}`,
      disableServer: name => `Deshabilitar ${name}`,
      serverEnabled: name => `${name} activado — aplícase ás novas sesións.`,
      serverDisabled: name => `${name} desactivado — aplícase ás novas sesións.`,
      toggleFailed: name => `Error al alternar ${name}`,
      catalogInstallStarted: name => `Instalando ${name}... se aplicará a las nuevas sesiones al finalizar.`,
      catalogInstallFailed: name => `Error al instalar ${name}`,
      catalogEnvPrompt: name => `${name} require credenciais`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} activado`,
      authenticatedMessage: (server, count) => `${server}: ${count} ferramentas`,
      enableTool: tool => `Habilitar ${tool}`,
      disableTool: tool => `Deshabilitar ${tool}`
    },
    model: {
      loading: 'Cargando a configuración do modelo...',
      appliesDesc:
        'Aplícase ás sesións novas. Usa o selector de modelo no compositor para cambiar rapidamente o chat activo.',
      provider: 'Provedor',
      model: 'Modelo',
      applying: 'Aplicando...',
      defaultsLabel: 'Predefinicións',
      reasoning: 'Razoamento',
      reasoningOff: 'Desactivado',
      defaultsFailed: 'Non se puideron guardar as predefinicións do modelo',
      auxiliaryTitle: 'Modelos auxiliares',
      resetAllToMain: 'Restablecer todo ao modelo principal',
      auxiliaryDesc:
        'As tarefas auxiliares execútanse no modelo principal de forma predeterminada. Asigna un modelo específico a calquera tarefa para sobrescribilo.',
      setToMain: 'Definir como principal',
      change: 'Cambiar',
      autoUseMain: 'automático · usa o modelo principal',
      providerDefault: '(predeterminación do provedor)',
      fallbackAdd: 'Engadir alternativa',
      fallbackEmpty: 'Non hai modelos alternativos — usarase o modelo predeterminado a menos que falle.',
      notInCatalog: 'non está na lista de modelos deste provedor — as chamadas poderán recorrer a unha alternativa.',
      tasks: {
        vision: {
          label: 'Visión',
          hint: 'Análise de imaxes'
        },
        web_extract: {
          label: 'Extracción web',
          hint: 'Resumo da páxina'
        },
        compression: {
          label: 'Compresión',
          hint: 'Compactación do contexto'
        },
        skills_hub: {
          label: 'Centro de habilidades',
          hint: 'Busca de habilidades'
        },
        approval: {
          label: 'Aprobación',
          hint: 'Autoaprobación intelixente'
        },
        mcp: {
          hint: 'Enrutamento de ferramentas MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Xeración de títulos',
          hint: 'Títulos de sesión'
        },
        curator: {
          label: 'Curador',
          hint: 'Revisión do uso de habilidades'
        }
      },
      moaDesc:
        'Configura predefinidos con nome que aparecen como modelos no provedor Mixture of Agents. O agregador é o modelo actuante: executa cada paso do bucle de ferramentas e a maior parte do custo da execución factúrase ao seu provedor.',
      staleAux: (count, names, provider) =>
        `${count} tarefa auxiliar${count === 1 ? '' : 's'} (${names}) aínda se executa en ${provider}, non no teu modelo principal.`,
      otherProviders: 'outros provedores',
      setDefault: 'Establecer como predeterminado',
      addPreset: 'Engadir predefinido',
      addReference: 'Engadir modelo de referencia',
      aggregator: 'Agregador'
    },
    providers: {
      disconnectInTerminal: 'Desconectar (executa o comando de eliminación no terminal)',
      removedTitle: 'Conta eliminada',
      noProviderKeys: 'Non hai claves API de provedores.',
      searchKeys: 'Buscar provedores…',
      noKeysMatch: 'Non hai provedores que coincidan coa busca.',
      localEndpoint: {
        title: 'Endpoint local / personalizado',
        description: 'Aponta OpenAmer a calquera endpoint compatible con OpenAI (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Cargando provedores...',
      connectAccount: 'Conecta unha conta',
      haveApiKey: 'Prefires unha chave API?',
      intro:
        'Inicia sesión cunha subscrición — non hai chave API que copiar. OpenAmer abre no navegador o inicio de sesión por ti, aquí mesmo na aplicación.',
      connected: 'Conectado',
      collapse: 'Contraer',
      connectAnother: 'Conectar outro provedor',
      otherProviders: 'Outros provedores',
      disconnect: 'Desconectar',
      removeConfirm: provider => `¿Eliminar ${provider}?`,
      removeExternalGeneric: provider => `${provider} xestiónase coa súa propia CLI: elimínao desde alí.`,
      removeKeyManaged: provider => `${provider} configúrase cunha chave de API. Elimínao desde Chaves de API.`,
      removeTerminalConfirm: (provider, command) =>
        `¿Desconectar ${provider}? Esto ejecuta "${command}" en la terminal para borrar la credencial.`,
      removeTerminalRunning: provider => `Ejecutando desconexión de ${provider} en la terminal…`,
      removedMessage: provider => `Eliminouse ${provider}.`,
      failedRemove: provider => `No se pudo eliminar ${provider}`
    },
    sessions: {
      loading: 'Cargando sesións arquivadas…',
      archivedTitle: 'Sesións arquivadas',
      emptyArchivedTitle: 'Nada arquivado',
      emptyArchivedDesc: 'Arquiva unha chat para ocultala aquí.',
      unarchive: 'Desarquivar',
      deletePermanently: 'Eliminar permanentemente',
      restored: 'Restaurada',
      autoArchiveTitle: 'Arquivar automaticamente as chats inactivas',
      autoArchiveDesc:
        'Arquiva automaticamente as chats nas que non traballas hai un tempo. As chats fixadas nunca se arquivan e non se elimina nada: simplemente múvense aquí.',
      autoArchiveDaysLabel: 'Arquivar despois de',
      autoArchiveDaysUnit: 'días de inactividade',
      autoArchiveFailed: 'Non se puido actualizar o arquivado automático',
      defaultDirTitle: 'Directorio de proxecto predeterminado',
      defaultDirDesc:
        'As sesións novas comezan nesta carpeta, a menos que escollas outra. Déixao sen definir para usar o teu directorio persoal.',
      change: 'Cambiar',
      choose: 'Escoller',
      clear: 'Limpar',
      notSet: 'Non definido',
      failedLoad: 'Non se puideron cargar as sesións arquivadas',
      unarchiveFailed: 'Non se puido desarquivar',
      deleteFailed: 'Non se puido eliminar',
      updateDirFailed: 'Non se puido actualizar o directorio predeterminado',
      clearDirFailed: 'Non se puido limpar o directorio predeterminado',
      archivedIntro:
        'As conversas arquivadas están ocultas da barra lateral pero conservan todas as súas mensaxes. Ctrl/⌘-clic nunha conversa na barra lateral para arquivala.',
      defaultDirUpdated:
        'Directorio de proxecto predeterminado actualizado — comeza unha nova conversa (Ctrl/⌘+N) para que se aplique',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `¿Eliminar permanentemente "${title}"? Esta acción no se puede deshacer.`,
      defaultsTo: label => `Predeterminado a ${label}.`
    },
    toolsets: {
      loadingConfig: 'Cargando a configuración',
      savedTitle: 'Credencial gardada',
      removedTitle: 'Credencial eliminada',
      set: 'Definir',
      notSet: 'Non definido',
      selectedTitle: 'Provedor seleccionado',
      failedLoad: 'Non se puido cargar a configuración das ferramentas',
      noProviderOptions:
        'Este conxunto de ferramentas non ten opcións de provedor — actívao e funcionará coa túa configuración actual.',
      noProviders: 'Agora non hai provedores dispoñibles para este conxunto de ferramentas.',
      ready: 'Listo',
      needsSignIn: 'Require inicio de sesión',
      needsSetup: 'Require configuración',
      openamerIncluded: 'Incluído cunha subscrición de OpenAmer — inicia sesión no portal de OpenAmer para activalo.',
      openamerAuthNeededTitle: 'Inicia sesión no portal de OpenAmer',
      openamerAuthSignIn: 'Iniciar sesión',
      openamerAuthDoneTitle: 'Portal de OpenAmer conectado',
      openamerAuthDoneMessage: 'Os backends da túa subscrición xa están activos.',
      openamerAuthFailed: 'O inicio de sesión no portal de OpenAmer non se completou',
      noApiKeyRequired: 'Non require chave API.',
      postSetupInstalledHint: 'Instalado. Volve executar a configuración só se algo non funciona.',
      postSetupRun: 'Executar configuración',
      postSetupRerun: 'Volver executar a configuración',
      postSetupInstalled: 'Instalado',
      postSetupRunning: 'Instalando…',
      postSetupStarting: 'Iniciando…',
      postSetupCompleteTitle: 'Configuración completada',
      postSetupErrorTitle: 'A configuración rematou con erros',
      webCapabilityUnset: 'non definido',
      webUseForSearch: 'Usar para buscar',
      webUseForExtract: 'Usar para extraer',
      webUsedForSearch: 'Backend de busca',
      webUsedForExtract: 'Backend de extracción',
      loadingModels: 'Cargando o catálogo de modelos...',
      modelSectionTitle: 'Modelo',
      modelInUse: 'En uso',
      modelDefault: 'predeterminado',
      modelInactiveHint: 'Selecciona este backend primeiro para cambiar o seu modelo.',
      modelSelectedTitle: 'Modelo seleccionado',
      terminalBackend: {
        sectionTitle: 'Backend de execución',
        loading: 'Comprobando os backends de execución…',
        failedLoad: 'Non se puideron cargar os backends do terminal',
        ready: 'Preparado',
        needsSetup: 'Require configuración',
        unavailable: 'Non dispoñible',
        inUse: 'En uso',
        selectedTitle: 'Backend seleccionado',
        needsSetupHint:
          'Podes seleccionar este backend agora — os comandos fallarán ata que a configuración estea completa.',
        selectedMessage: backend =>
          `As ordes do terminal agora execútanse mediante ${backend}. Aplícase ás novas sesións.`,
        failedSelect: backend => `Non se puido seleccionar ${backend}`
      },
      savedMessage: key => `Actualizouse ${key}.`,
      removedMessage: key => `Eliminouse ${key}.`,
      failedSave: key => `Error al guardar ${key}`,
      failedRemove: key => `Error al eliminar ${key}`,
      failedReveal: key => `Error al mostrar ${key}`,
      removeConfirm: key => `¿Eliminar ${key} de .env?`,
      selectedMessage: provider => `${provider} está activo agora.`,
      failedSelect: provider => `Error al seleccionar ${provider}`,
      openamerAuthNeededMessage: provider =>
        `Gardouse ${provider}, pero non se activará ata que inicies sesión no portal de OpenAmer.`,
      postSetupHint: step =>
        `Este backend requiere una instalación única (${step}). Se ejecuta en este equipo; puede tardar unos minutos.`,
      postSetupCompleteMessage: step => `${step} instalado.`,
      postSetupErrorMessage: step => `Revise el registro de ${step}.`,
      postSetupFailed: step => `Error al ejecutar la configuración de ${step}`,
      webSearchActive: backend => `Buscar: ${backend}`,
      webExtractActive: backend => `Extraer: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} agora xestiona ${capability} web.`,
      failedSelectCapability: provider => `Non se puido establecer ${provider}`,
      modelCount: count => `Modelo ${count}${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} aplícase ás novas sesións.`,
      failedSelectModel: model => `Non se puido seleccionar ${model}`
    },
    sections: {
      model: 'Modelo',
      appearance: 'Aparencia',
      workspace: 'Espazo de traballo',
      safety: 'Seguridade',
      memory: 'Memoria e contexto',
      voice: 'Voz',
      advanced: 'Avanzado',
      chat: 'Conversa'
    },
    about: {
      heading: 'OpenAmer para escritorio',
      versionUnavailable: 'Versión non dispoñible',
      updates: 'Actualizacións',
      checkNow: 'Comprobar agora',
      checking: 'Comprobando…',
      seeWhatsNew: 'Ver as novidades',
      updateNow: 'Actualizar agora',
      releaseNotes: 'Notas da versión',
      onLatest: 'Estás na última versión.',
      installing: 'Está a instalarse unha actualización.',
      cantUpdate: 'Esta versión non se pode actualizar desde dentro da aplicación.',
      cantReach: 'Non puidemos contactar co servidor de actualizacións.',
      tapCheck: 'Toca "Comprobar agora" para buscar actualizacións.',
      justNowSuffix: '· agora mesmo',
      automaticUpdates: 'Actualizacións automáticas',
      automaticUpdatesDesc:
        'OpenAmer busca actualizacións automaticamente en segundo plano e avísate cando una esté lista.',
      never: 'nunca',
      justNow: 'agora mesmo',
      version: value => `Versión ${value}`,
      updateReady: count =>
        `Hay una nueva actualización disponible (incluye ${count} cambio${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Última comprobación ${age}`,
      branchCommit: (branch, commit) => `Rama ${branch} · Commit ${commit}`,
      minAgo: count => `Hai ${count} min`,
      hoursAgo: count => `Hai ${count} horas`,
      daysAgo: count => `Hai ${count} días`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Puntos de acceso personalizados',
      delete: 'Eliminar punto de acceso',
      emptyTitle: 'Sen puntos de acceso personalizados',
      emptyDesc: 'Engade abaixo un punto de acceso compatible con OpenAI.',
      providerId: 'ID do provedor',
      endpointUrl: 'URL do punto de acceso',
      defaultModel: 'Modelo predeterminado',
      apiKey: 'Chave da API',
      useForNewChats: 'Usar para novos chats',
      discover: 'Descubrir modelos',
      newEndpoint: 'Novo endpoint'
    },
    computerUse: {
      checking: 'Comprobando o estado do Uso do ordenador…',
      installHint: 'Instala abaixo o backend cua-driver para controlar esta máquina.',
      screenRecording: 'Gravación de pantalla',
      driverHealth: 'Estado do controlador',
      ready: 'O Uso do ordenador está listo. Pide ao axente que capture unha aplicación e faga clics.'
    },
    uninstall: {
      dangerZone: 'Zona de perigo',
      confirm: 'Confirmar desinstalación',
      action: 'Desinstalar OpenAmer',
      guiTitle: 'Desinstalar só a GUI de chat',
      guiDesc:
        'Elimina esta aplicación de escritorio. O axente OpenAmer, a túa configuración e as conversas permanecen.',
      guiConsequence: 'a GUI de chat de escritorio (esta aplicación e os seus datos)',
      liteTitle: 'Desinstalar a GUI + o axente, conservar os meus datos',
      liteDesc:
        'Elimina a aplicación e o axente OpenAmer, pero conserva a configuración, as conversas e os segredos para unha futura reinstalación.',
      liteConsequence: 'a GUI de chat e o axente OpenAmer (a configuración, as conversas e os segredos consérvanse)',
      fullTitle: 'Desinstalar todo',
      fullDesc:
        'Elimina a aplicación, o axente e todos os datos do usuario: configuración, conversas, traballos programados, segredos e rexistros.',
      fullConsequence:
        'TODO: a GUI de chat, o axente OpenAmer e toda a túa configuración, conversas, segredos e rexistros'
    },
    billingUi: {
      threshold: 'Limiar',
      thresholdAria: 'Limiar de recarga automática',
      reloadTo: 'Recargar ata',
      reloadToAria: 'Cantidade obxectivo da recarga automática',
      turnOffQuestion: 'Desactivar a recarga automática?',
      turnOff: 'Desactivar',
      disable: 'Desactivar',
      openVerification: 'Abrir a páxina de verificación',
      dismiss: 'Descartar',
      waiting: 'Agardando pola ligazón de verificación…',
      verifyToContinue: 'Verifica para continuar',
      openPortal: 'Abrir o portal',
      currentPlan: 'Plan actual',
      scheduled: 'Programado',
      downgrade: 'Rebaixar',
      backToBilling: 'Volver á facturación',
      plans: 'Planos',
      noPlans: 'Non hai plans dispoñibles para cambiar neste momento.',
      tryAgain: 'Téntao de novo'
    },
    memoryProvider: {
      loadFailed: error => `Non se puideron cargar os axustes do provedor de memoria: ${error}`,
      retry: 'Reintentar',
      loading: 'Cargando os axustes do provedor de memoria...',
      settingsTitle: label => `Axustes de ${label}`,
      pillSet: label => `${label} definido`,
      pillUnset: label => `${label} sen definir`,
      fullConfig: 'Configuración completa…'
    }
  },
  skills: {
    skillArchivedTitle: 'Habilidade arquivada',
    skillArchivedMessage: 'Restaurable mediante openamer curator restore.',
    hub: {
      searchPlaceholder: 'Busca no centro de habilidades',
      search: 'Buscar',
      searching: 'Buscando...',
      connectingHubs: 'Conectando cos centros de habilidades...',
      connectedHubs: 'Centros conectados:',
      featured: 'Habilidades destacadas',
      landingHint:
        'Busca no centro para explorar habilidades instalables do índice oficial, de GitHub e de fontes da comunidade.',
      noResults: 'Non se atoparon habilidades coincidentes no centro.',
      installed: 'Instaladas',
      install: 'Instalar',
      installing: 'Instalando...',
      uninstall: 'Desinstalar',
      uninstalling: 'Desinstalando...',
      updateAll: 'Actualizar instaladas',
      updating: 'Actualizando...',
      preview: 'Previsualizar',
      scan: 'Escanear',
      scanning: 'Escaneando...',
      close: 'Pechar',
      files: 'Arquivos',
      noReadme: 'Esta aptitude non ten unha vista previa de SKILL.md.',
      trust: {
        builtin: 'integrada',
        trusted: 'de confianza',
        community: 'comunidade'
      },
      verdictSafe: 'Seguro',
      verdictCaution: 'Precaución',
      verdictDangerous: 'Perigoso',
      policyAllow: 'Instalación permitida',
      policyAsk: 'Revisar antes de instalar',
      policyBlock: 'Instalación bloqueada pola política',
      noFindings: 'Non se atoparon problemas de seguridade.',
      updateStarted: 'Actualizando as aptitudes instaladas...',
      actionFailed: 'Fallou a acción da aptitude',
      actionLog: 'Rexistro de accións',
      loadFailed: 'Fallou ao cargar o centro de aptitudes',
      previewFailed: 'Fallou a vista previa da aptitude',
      scanFailed: 'Fallou o análise de seguridade',
      searchFailed: 'Fallou a busca no centro de aptitudes',
      resultCount: (count, ms) => `${count} resultado${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tempo esgotado: ${sources}`,
      findings: count => `${count} achado${count === 1 ? '' : 's'}`,
      installStarted: name => `Instalando ${name}...`,
      uninstallStarted: name => `Desinstalando ${name}...`
    },
    tabSkills: 'Habilidades',
    tabToolsets: 'Ferramentas',
    tabHub: 'Explorar Hub',
    all: 'Todos',
    searchSkills: 'Buscar habilidades...',
    searchToolsets: 'Buscar ferramentas...',
    refresh: 'Actualizar habilidades',
    refreshing: 'Actualizando habilidades',
    loading: 'Cargando capacidades...',
    noSkillsTitle: 'Non se atoparon habilidades',
    noSkillsDesc: 'Tenta unha busca máis ampla ou outra categoría.',
    noToolsetsTitle: 'Non se atoparon conxuntos de ferramentas',
    noToolsetsDesc: 'Tenta unha consulta de busca máis ampla.',
    noDescription: 'Sen descrición.',
    configured: 'Configurado',
    needsKeys: 'Necesita chaves',
    visionModelHint:
      'A visión usa a configuración do teu modelo auxiliar: o modelo con capacidade de imaxe elíxese aí, non por provedor aquí.',
    visionModelLink: 'Escolle o modelo de visión en Configuración → Modelos',
    skillsLoadFailed: 'Non se puideron cargar as habilidades',
    toolsetsRefreshFailed: 'Non se puideron actualizar os conxuntos de ferramentas',
    skillEnabled: 'Habilidade activada',
    skillDisabled: 'Habilidade desactivada',
    toolsetEnabled: 'Conxunto de ferramentas activado',
    toolsetDisabled: 'Conxunto de ferramentas desactivado',
    sortMostUsed: 'Máis usadas',
    sortMostUsedDesc: '↓ Máis usadas',
    sortLeastUsedAsc: '↑ Menos usadas',
    enableAll: 'Activar todas',
    disableAll: 'Desactivar todas',
    disableUnused: 'Desactivar as non usadas',
    bulkNoChange: 'Nada que cambiar.',
    provenance: {
      agent: 'Aprendida',
      bundled: 'Integrada',
      hub: 'Centro'
    },
    changesApplyNewSessions: 'Os cambios aplícanse a sesións novas.',
    skillUpdated: 'Habilidade actualizada',
    edit: 'Editar',
    archive: 'Archivar',
    sortAlpha: 'A–Z',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} conxuntos de ferramentas activados`,
    configureToolset: label => `Configurar ${label}`,
    toggleToolset: label => `Activar ou desactivar o conxunto de ferramentas ${label}`,
    appliesToNewSessions: name => `${name} aplícase ás novas sesións.`,
    failedToUpdate: name => `Non se puido actualizar ${name}`,
    bulkUpdated: count => `Actualizouse ${count} ${count === 1 ? 'item' : 'items'} para as novas sesións.`,
    usageCount: count => `usado ${count}×`,
    emptyNoneFound: noun => `Non se atopou ${noun}`,
    emptyNothingMatches: query => `Non hai coincidencias con «${query}».`,
    emptyNoneAvailable: noun => `Aínda non hai ${noun} dispoñible.`,
    tabPlugins: 'Complementos',
    searchPlugins: 'Buscar plugins...',
    pluginsCount: n => `${n} complementos`,
    pluginsEmptyTitle: 'Non se atoparon plugins',
    pluginsEmptyDesc:
      'Instala un do repositorio Git de arriba — os plugins do axente permanecen inactivos ata que se habiliten.',
    pluginsNoMatch: 'Non hai plugin que coincida con esta busca',
    pluginsLoadFailed: 'Non se puido cargar os plugins',
    pluginsInstall: 'Instalar',
    pluginsInstallOk: name => `Plugin "${name}" instalado`,
    pluginsInstallFailed: 'Instalación fallida',
    pluginsInstallPlaceholder: 'owner/repo ou https://github.com/owner/repo',
    pluginsRescan: 'Reanalizar',
    pluginsRescanFailed: 'Reanalizar fallou',
    pluginsStatusDisabled: 'desactivado',
    pluginsStatusEnabled: 'activado',
    pluginsSearchFailed: 'Busca en GitHub fallou',
    pluginsDiscoverAction: query => `Buscar en GitHub "${query}"`,
    pluginsDiscoverResults: (n, query) => `Repositorios ${n} etiquetados como openamer-plugin para "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Non hai nada en GitHub para "${query}" — a busca só atopará repositorios con o tema openamer-plugin, e a busca non autenticada en GitHub está limitada por taxa. Instala un owner/repo exacto de arriba no seu lugar.`,
    pluginsStatusInactive: 'inactivo',
    pluginsToggleFailed: 'Non se puido cambiar o estado do plugin'
  },
  starmap: {
    title: 'Grafo de memoria',
    close: 'Pechar o grafo de memoria',
    refresh: 'Actualizar',
    memory: 'Memoria',
    filterAll: 'Todos',
    filterUsed: 'Usadas',
    filterLearned: 'Aprendidas',
    viewGraph: 'Grafo',
    loadFailed: 'Non se puido cargar o grafo de memoria',
    loading: 'Cargando…',
    emptyTitle: 'Aínda non se aprendeu nada',
    emptyDesc: 'A medida que OpenAmer cree habilidades e memorias para o teu traballo, aparecerán aquí.',
    share: 'Compartir mapa',
    shareHint:
      'Copia o código para compartir este mapa, ou pega un para cargalo. Só inclúe a disposición, non a túa memoria nin o texto das habilidades.',
    shareTitle: 'Importar / exportar mapa',
    sharePlaceholder: 'Pega un código de mapa…',
    copy: 'Copiar o código do mapa',
    copied: 'Copiado!',
    importMap: 'Importar un mapa',
    importBtn: 'Cargar',
    importEmpty: 'Pega un código de mapa para cargalo.',
    importedBadge: 'mapa importado',
    resetToMine: 'Volver ao meu mapa',
    subtitle: (nodes, clusters) => `${nodes} habilidades en ${clusters} categorías`,
    importSuccess: nodes => `Cargouse un mapa con ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Pechar os agentes',
    title: 'Crear unha árbore',
    subtitle: 'Actividade en vivo dos subagentes do turno actual.',
    emptyTitle: 'Non hai subagentes en vivo',
    emptyDesc: 'Cando un turno delega traballo, os subagentes fillos transmiten o seu progreso aquí.',
    running: 'En execución',
    failed: 'Fallou',
    done: 'Rematado',
    streaming: 'Transmitindo',
    files: 'Arquivos',
    ageNow: 'agora',
    moreFiles: count => `+${count} ficheiros máis`,
    delegation: index => `Delegación ${index}`,
    workers: count => `${count} traballadores`,
    workersActive: count => `${count} activos`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} activos`,
    failedCount: count => `${count} fallidos`,
    toolsCount: count => `${count} ferramentas`,
    filesCount: count => `${count} ficheiros`,
    updatedAgo: age => `actualizado ${age}`,
    ageSeconds: seconds => `hai ${seconds} s`,
    ageMinutes: minutes => `hai ${minutes} min`,
    ageHours: hours => `hai ${hours} h`,
    ageDays: days => `hai ${days} d`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} s`,
    tokens: value => `${value} tókens`
  },
  commandCenter: {
    close: 'Pechar o centro de comandos',
    paletteTitle: 'Paleta de comandos',
    back: 'Volver',
    searchPlaceholder: 'Busca sesións, vistas e accións',
    goTo: 'Ir a',
    goToSession: 'Ir á sesión',
    branches: 'Ramas',
    commands: 'Comandos',
    commandCenter: 'Centro de comandos',
    appearance: 'Aparencia',
    settings: 'Axustes',
    changeTheme: 'Cambiar o tema',
    changeColorMode: 'Cambiar o modo de cor…',
    pets: {
      title: 'Mascotes',
      placeholder: 'Buscar mascotes…',
      loading: 'Cargando a galería de petdex…',
      error: 'Non se puido acceder á galería de petdex.',
      staleBackend: 'Reinicia OpenAmer para usar mascotes — o backend é anterior a esta función.',
      empty: 'Non hai mascotes coincidentes.',
      turnOff: 'Desactivar',
      turnOn: 'Activar',
      installed: 'Instalado',
      generatedTag: 'Xerado',
      adoptFailed: 'Non se puido adoptar esa mascota.',
      toggleFailed: 'Non se puido activar ou desactivar a mascota.',
      noneAvailable: 'Non hai mascotes dispoñibles — escolle unha abaixo para instalala.'
    },
    generatePet: {
      title: 'Xerar unha mascota',
      placeholder: 'Describe unha mascota para xerar…',
      promptHint: 'Escribe unha descrición e preme Enter para preparar catro variantes.',
      readyHint: 'Preme Enter para preparar catro variantes a partir da túa descrición.',
      generate: 'Xerar',
      generating: 'Xerando…',
      retry: 'Tentar de novo',
      hatch: 'Eclosionar',
      spawning: 'Xurdindo…',
      hatching: 'Eclosando a túa mascota…',
      hatchingSub: 'Dándolle vida…',
      hatched: 'Eclosionou!',
      hatchComposing: 'Montándoo…',
      hatchSaving: 'Case está listo…',
      namePlaceholder: 'Pon un nome á túa mascota',
      staleBackend: 'Actualiza OpenAmer para xerar mascotas.',
      backgroundHint: 'Podes pechar isto; OpenAmer avisarache cando remate.',
      slowProviderHint: 'Isto pode levar varios minutos',
      remix: 'Remestrar',
      remixConfirmTitle: 'Remestrar este aspecto?',
      remixConfirmBody:
        'Isto xera un novo conxunto de borradores usando este como punto de partida. Pode levar varios minutos.',
      genericError: 'Fallou a xeración — inténtao de novo ou escolle unha suxestión.',
      referenceImageTooLarge: 'A imaxe de referencia é demasiado grande. Usa unha de menos de 16 MB.',
      referenceImageInvalid: 'Non se puido ler esa imaxe de referencia. Téntao cun PNG, JPG, WebP ou GIF.',
      adopt: 'Adoptar',
      startOver: 'Comezar de novo',
      hatchRow: (_state, done, total) => `Esbozando o fotograma ${done} de ${total}…`
    },
    installTheme: {
      title: 'Instalar tema…',
      pageTitle: 'Instalar tema',
      placeholder: 'Buscar no Marketplace de VS Code...',
      loading: 'Buscando no Marketplace...',
      error: 'Non se puido contactar co Marketplace.',
      empty: 'Non hai temas coincidentes.',
      install: 'Instalar',
      installing: 'Instalando...',
      installed: 'Instalado',
      installs: count => `${count} instalacións`
    },
    settingsFields: 'Campos de configuración',
    mcpServers: 'Servidores MCP',
    archivedChats: 'Conversas arquivadas',
    sections: {
      maintenance: 'Mantemento',
      sessions: 'Sesións',
      system: 'Sistema',
      usage: 'Uso'
    },
    sectionDescriptions: {
      maintenance: 'Diagnóstico, copias de seguridade, curador e datos de memoria',
      sessions: 'Buscar e xestionar sesións',
      system: 'Estado, rexistros e accións do sistema',
      usage: 'Actividade de tokens, custos e habilidades ao longo do tempo'
    },
    nav: {
      newChat: {
        title: 'Nova sesión',
        detail: 'Comezar unha sesión nova'
      },
      settings: {
        title: 'Axustes',
        detail: 'Configurar OpenAmer para o escritorio'
      },
      skills: {
        title: 'Capacidades',
        detail: 'Habilidades, ferramentas e servidores MCP'
      },
      messaging: {
        title: 'Mensaxería',
        detail: 'Configura Telegram, Slack, Discord e máis'
      },
      artifacts: {
        title: 'Artefactos',
        detail: 'Explorar as saídas xeradas'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel de sesións',
        detail: 'Buscar, fixar e xestionar sesións'
      },
      system: {
        title: 'Panel do sistema',
        detail: 'Estado da porta de enlace, rexistros, reinicio/actualización'
      },
      usage: {
        title: 'Panel de uso',
        detail: 'Actividade de tokens, custos e habilidades'
      }
    },
    providerNavigate: 'Navegar',
    providerSessions: 'Sesións',
    refresh: 'Actualizar',
    refreshing: 'Actualizando...',
    noResults: 'Non se atoparon resultados coincidentes.',
    pinSession: 'Fixar sesión',
    unpinSession: 'Desfixar sesión',
    exportSession: 'Exportar sesión',
    deleteSession: 'Eliminar sesión',
    noSessions: 'Aínda non hai sesións.',
    gatewayRunning: 'Pasarela de mensaxería en execución',
    gatewayStopped: 'Pasarela de mensaxería detida',
    restartGateway: 'Reiniciar pasarela',
    gatewayRestartFailed: 'Non se puido reiniciar a pasarela.',
    updateOpenAmer: 'Actualizar OpenAmer',
    actionRunning: 'en execución',
    actionDone: 'feito',
    actionFailed: 'fallido',
    actionStartedWaiting: 'Acción iniciada, agardando o estado...',
    loadingStatus: 'Cargando o estado...',
    recentLogs: 'Rexistros recentes',
    noLogs: 'Aínda non se cargaron rexistros.',
    statSessions: 'Sesións',
    statApiCalls: 'Chamadas á API',
    statTokens: 'Tokens de entrada/saída',
    statCost: 'Custo est.',
    loadingUsage: 'Cargando o uso...',
    retry: 'Reintentar',
    dailyTokens: 'Tokens diarios',
    input: 'entrada',
    output: 'saída',
    noDailyActivity: 'Non hai actividad diaria.',
    topModels: 'Modelos máis usados',
    noModelUsage: 'Aínda non se usou ningún modelo.',
    topSkills: 'Habilidades máis usadas',
    noSkillActivity: 'Aínda non hai actividad nas habilidades.',
    logFile: 'Ficheiro de rexistro',
    logLevel: 'Nivel',
    logSearchPlaceholder: 'Filtrar liñas do rexistro...',
    maintenance: {
      runOps: 'Diagnóstico',
      doctor: 'Executar diagnóstico',
      doctorDesc: 'Comprobar a instalación, a configuración e os provedores',
      securityAudit: 'Auditoría de seguridade',
      securityAuditDesc: 'Buscar axustes de risco na configuración e nas habilidades',
      backup: 'Crear copia de seguridade',
      backupDesc: 'Compactar a configuración, as memorias, as habilidades e as sesións',
      debugShare: 'Compartir depuración',
      debugShareDesc:
        'Enviar un informe censurado e os rexistros, obter ligazóns para compartir (elimínanse automaticamente en 6 h)',
      debugShareRunning: 'Enviando o informe de depuración...',
      debugShareLinks: 'Ligazóns para compartir',
      debugShareFailed: 'Fallou o intercambio de depuración',
      copyLink: 'Copiar ligazón',
      linkCopied: 'Ligazón copiada',
      curator: 'Curador de habilidades',
      curatorDesc: 'Revisión en segundo plano que arquiva habilidades antigas creadas por agentes',
      curatorPaused: 'En pausa',
      curatorActive: 'Activo',
      curatorDisabled: 'Desactivado',
      curatorNeverRan: 'Nunca se executou',
      pause: 'Pausar',
      resume: 'Retomar',
      runNow: 'Executar agora',
      memoryData: 'Datos de memoria',
      memoryDataDesc: 'Ficheiros de memoria incorporados en cada sesión',
      builtinMemory: 'incorporado',
      memoryFile: 'Memoria do agente (MEMORY.md)',
      userFile: 'Perfil do usuario (USER.md)',
      empty: 'baleiro',
      resetMemory: 'Restablecer memoria',
      resetUser: 'Restablecer perfil',
      resetAll: 'Restablecer ambos',
      resetFailed: 'Non se puido restablecer a memoria',
      running: 'Executando...',
      viewLog: 'Rexistro de accións',
      curatorLastRun: when => `Última execución ${when}`,
      memoryProvider: name => `Provedor activo: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Eliminar ${target}? Non se pode desfacer.`,
      resetDone: files => `Eliminouse ${files}.`,
      actionStarted: name => `${name} iniciado — seguindo o rexistro...`,
      actionFailed: name => `Non se puido iniciar ${name}`
    },
    startInBranch: branch => `Nova conversa en ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sesións activas ${count}`,
    days: count => `${count}d`,
    actualCost: cost => `real ${cost}`,
    noUsage: period => `Sen uso nos últimos ${period} días.`,
    actions: count => `${count} accións`
  },
  messaging: {
    search: 'Buscar mensaxería...',
    loading: 'Cargando plataformas de mensaxería...',
    loadFailed: 'Non se puideron cargar as plataformas de mensaxería',
    states: {
      connected: 'Conectado',
      connecting: 'Conectando',
      disabled: 'Desactivado',
      fatal: 'Erro',
      gateway_stopped: 'A pasarela de mensaxe detívose',
      not_configured: 'Require configuración',
      pending_restart: 'É preciso reiniciar',
      retrying: 'Reintentando',
      startup_failed: 'Fallou o inicio'
    },
    unknown: 'Descoñecido',
    hintPendingRestart: 'Reinicia a pasarela desde a barra de estado para aplicar este cambio.',
    hintGatewayStopped: 'Inicia a pasarela desde a barra de estado para conectar.',
    credentialsSet: 'Credenciais configuradas',
    needsSetup: 'Require configuración',
    gatewayStopped: 'A pasarela de mensaxe detívose',
    getCredentials: 'Obteña as súas credenciais',
    openSetupGuide: 'Abrir a guía de configuración',
    required: 'Obrigatorio',
    recommended: 'Recomendado',
    noTokenNeeded:
      'Esta plataforma non precisa un token aquí. Use a guía de configuración anterior e actíveo a continuación.',
    enabled: 'Activado',
    disabled: 'Desactivado',
    unsavedChanges: 'Cambios sen gardar',
    saving: 'Gardando...',
    saveChanges: 'Gardar cambios',
    saved: 'Gardado',
    replaceValue: 'Substituír o valor actual',
    openDocs: 'Abrir a documentación',
    restartToApply: 'Este cambio entra en vigor despois de reiniciar a gateway.',
    restartToReconnect: 'As novas credenciais entran en vigor despois de reiniciar a gateway.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token do bot',
        help: 'Crea un bot con @BotFather e, a continuación, pega o token que che provide.',
        placeholder: 'Pega o token do bot de Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'IDs de usuarios de Telegram permitidos',
        help: 'Recomendado. IDs numéricos separados por comas de @userinfobot. Sen isto, calquera pode enviarte un mensaje directo.'
      },
      TELEGRAM_PROXY: {
        label: 'URL do proxy',
        help: 'Só é necesario en redes onde Telegram estea bloqueado.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token do bot',
        help: 'Crea unha aplicación no Portal de desenvolvedores de Discord, engade un bot e, a continuación, pega o seu token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'IDs de usuarios de Discord permitidos',
        help: 'Recomendado. IDs de usuarios de Discord separados por comas.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Estilo de resposta',
        help: 'Primeiro, todo ou desactivado.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Permitir a todos os usuarios de Discord',
        help: 'Só para desenvolvemento. Se é verdadeiro, calquera pode enviar un mensaxe directo ao bot sen unha lista de permisos.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID do canal principal',
        help: 'Canal onde o bot envía mensaxes proactivas (resultados de cron, recordatorios).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Nome do canal principal',
        help: 'Nome visible do canal principal nos rexistros e no estado.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Permitir a todos os usuarios de iMessage',
        help: 'Se é verdadeiro, omite a lista de permisos de BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Permitir a todos os usuarios de Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Canal principal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Permitir a todos os usuarios de QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Canal principal de QQ',
        help: 'Canal ou grupo predeterminado para a entrega de cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Nome do canal principal de QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token do bot de Slack',
        help: 'Usa o token do bot de OAuth & Permissions despois de instalar a túa aplicación de Slack.',
        placeholder: 'Pega o token do bot de Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token da aplicación de Slack',
        help: 'Utiliza o token de aplicación requirido para o modo Socket.',
        placeholder: 'Pega o token de aplicación de Slack'
      },
      SIGNAL_ACCOUNT: {
        help: 'O número rexistrado na túa ponte signal-cli.',
        label: 'Número de teléfono'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Usuarios de Signal permitidos',
        help: 'Recomendado. Identificadores de Signal separados por comas.'
      },
      WHATSAPP_ENABLED: {
        label: 'Activar a ponte de WhatsApp',
        help: 'Defínese automaticamente co interruptor de abaixo. Non o modifiques se non sabes que o necesitas.'
      },
      WHATSAPP_MODE: {
        label: 'Modo da ponte'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Usuarios de WhatsApp permitidos',
        help: 'Recomendado. Números de teléfono ou identificadores de WhatsApp separados por comas.'
      },
      SLACK_ALLOWED_USERS: {
        label: 'IDs de usuarios de Slack permitidos',
        help: 'Recomendado. IDs de usuarios de Slack separados por comas.'
      },
      MATTERMOST_URL: {
        label: 'URL do servidor',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token do bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'IDs de usuarios permitidos',
        help: 'Recomendado. IDs de usuarios de Mattermost separados por comas.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL do servidor de inicio',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token de acceso'
      },
      MATRIX_USER_ID: {
        label: 'ID do usuario bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'IDs de usuarios de Matrix permitidos',
        help: 'Recomendado. IDs de usuarios separados por comas no formato @usuario:servidor.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL da ponte de Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL dunha ponte REST signal-cli en execución.'
      }
    },
    advanced: count => `Avanzado (${count})`,
    clearField: key => `Limpar ${key}`,
    enableAria: name => `Activar ${name}`,
    disableAria: name => `Desactivar ${name}`,
    platformEnabled: name => `${name} activado`,
    platformDisabled: name => `${name} desactivado`,
    setupSaved: name => `Configuración de ${name} gardada`,
    keyCleared: key => `${key} limpado`,
    setupUpdated: name => `Actualizouse a configuración de ${name}.`,
    failedUpdate: name => `Non se puido actualizar ${name}`,
    failedSave: name => `Non se puido gardar ${name}`,
    failedClear: key => `Non se puido limpar ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Buscar webhooks...',
    loading: 'Cargando webhooks...',
    loadFailed: 'Non se puideron cargar os webhooks',
    hint: 'As subscricións recargan en caliente unha vez que o receptor está en marcha. As subscricións desativadas rechazan os eventos entrantes.',
    empty: 'Aínda non hai subscricións a webhooks.',
    disabledTitle: 'Receptor de webhooks desactivado',
    disabledBody:
      'Os webhooks son a súa propia plataforma de gateway. Actívaos aquí para aceptar eventos HTTP entrantes; os canais de chat só son necesarios cando unha subscrición entrega a Telegram, Discord, Slack ou a outro canal.',
    enable: 'Activar webhooks',
    enabling: 'Activando...',
    enableRow: 'Activar',
    disableRow: 'Desactivar',
    delete: 'Eliminar',
    deleting: 'Eliminando...',
    deleted: 'Webhook eliminado',
    deleteTitle: 'Eliminar webhook',
    deleteDescPrefix: 'Isto eliminará permanentemente',
    deleteDescSuffix: '. Non se pode desfacer.',
    newSubscription: 'Nova subscrición',
    restarting: 'A pasarela está a reiniciarse...',
    restartNeeded:
      'Os webhooks están activados, pero a pasarela aínda precisa reiniciarse antes de que o receptor poida entrar en servizo.',
    restartGateway: 'Reiniciar pasarela',
    restartingGateway: 'Reiniciando...',
    enabledRestarting: 'Webhooks activados; pasarela reiniciándose...',
    all: '(todos)',
    deliverOnly: 'enviar só',
    createdTitle: 'Subscrición creada',
    createdSecretHint: 'Copia o segredo agora — só se mostra unha vez.',
    webhookUrl: 'URL do webhook',
    secretOnce: 'Segredo (mostrado unha vez)',
    done: 'Feito',
    fieldName: 'Nome',
    fieldNamePlaceholder: 'p. ex. github-push',
    deliverOptions: {
      github_comment: 'Comentario de GitHub',
      log: 'Rexistro',
      email: 'Correo electrónico',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    fieldDescription: 'Descrición',
    fieldDescriptionPlaceholder: 'Que fai este webhook (opcional)',
    fieldEvents: 'Eventos',
    fieldEventsPlaceholder: 'separados por comas, deixar baleiro para todos',
    fieldSkills: 'Competencias',
    fieldSkillsPlaceholder: 'nomes de competencias separados por comas (opcional)',
    fieldDeliver: 'Entregar a',
    fieldDeliverOnly: 'Entregar só o contido',
    fieldPrompt: 'Instrucións',
    fieldPromptPlaceholder: 'Instrucións para o axente cando se dispare este webhook (opcional)',
    nameRequired: 'Nome obrigatorio',
    create: 'Crear',
    creating: 'Creando...',
    created: 'Creado',
    copy: 'Copiar',
    subscriptions: (count: number) => `Subscricións (${count})`,
    enabled: (name: string) => `Activado: "${name}"`,
    disabled: (name: string) => `Desactivado: "${name}"`,
    deleteFailed: (name: string) => `Non se puido eliminar "${name}"`,
    toggleFailed: (name: string) => `Non se puido actualizar "${name}"`,
    restartFailed: (detail: string) => `Non se puido reiniciar a pasarela${detail}`,
    createFailed: (detail: string) => `Non se puido crear: ${detail}`
  },
  profiles: {
    close: 'Pechar perfís',
    nameHint: 'Letras minúsculas, díxitos, hifens e guiones baixos. Debe comezar por unha letra ou díxito.',
    title: 'Perfís',
    search: 'Buscar perfís...',
    loading: 'Cargando perfís...',
    newProfile: 'Novo perfil',
    allProfiles: 'Todos os perfís',
    showAllProfiles: 'Mostrar todos os perfís',
    manageProfiles: 'Xestionar perfís…',
    color: 'Cor…',
    autoColor: 'Automático',
    noProfiles: 'Aínda non hai perfís.',
    selectPrompt: 'Selecciona un perfil para ver os seus detalles.',
    refresh: 'Actualizar perfís',
    refreshing: 'Actualizando perfís',
    default: 'predeterminado',
    env: 'entorno',
    defaultBadge: 'Predeterminado',
    rename: 'Renomear',
    renameMenu: 'Renomear…',
    editSoul: 'Editar SOUL.md…',
    copySetup: 'Copiar configuración',
    copying: 'Copiando...',
    modelLabel: 'Modelo',
    skillsLabel: 'Habilidades',
    notSet: 'Non definido',
    soulDesc: 'As instrucións do sistema e da persona incorporadas neste perfil.',
    soulOptional: 'opcional',
    soulPlaceholderCloned: 'clonado',
    soulPlaceholderEmpty: 'baleiro',
    unsavedChanges: 'Cambios sen guardar',
    loadingSoul: 'Cargando SOUL.md...',
    emptySoul: 'SOUL.md baleiro — comeza a escribir a persona...',
    saving: 'Gardando...',
    saveSoul: 'Gardar SOUL.md',
    deleteTitle: 'Eliminar o perfil?',
    deleteDescPrefix: 'Isto eliminará',
    deleteDescMid: 'e removerá o seu',
    deleteDescSuffix: 'directorio. Isto non se pode desfacer.',
    deleting: 'Eliminando...',
    createDesc: 'Os perfís son ambientes OpenAmer independientes: configuración, habilidades e SOUL.md separados.',
    nameLabel: 'Nome',
    cloneFrom: 'Clonar desde',
    cloneFromNone: 'Ningún (en branco)',
    cloneFromDesc: 'Copia a configuración, as habilidades e SOUL.md do perfil de orixe seleccionado.',
    cloneFromDefault: 'Clonar desde o predeterminado',
    cloneFromDefaultDesc: 'Copia a configuración, as habilidades e SOUL.md do teu perfil predeterminado.',
    nameRequired: 'O nome é obrigatorio.',
    creating: 'Creando...',
    createAction: 'Crear perfil',
    renameTitle: 'Renomear perfil',
    renameDescPrefix: 'Renomear actualiza o directorio do perfil e calquera script envoltorio en',
    renameDescSuffix: '.',
    newNameLabel: 'Novo nome',
    renaming: 'Renomeando...',
    created: 'Perfil creado',
    renamed: 'Perfil renomeado',
    deleted: 'Perfil eliminado',
    setupCopied: 'Comando de configuración copiado',
    soulSaved: 'SOUL.md gardado',
    failedLoad: 'Non se puideron cargar os perfís',
    failedDelete: 'Non se puideron eliminar o perfil',
    failedCopy: 'Non se puideron copiar o comando de configuración',
    failedLoadSoul: 'Non se puideron cargar SOUL.md',
    failedSaveSoul: 'Non se puideron gardar SOUL.md',
    failedCreate: 'Non se puideron crear o perfil',
    failedRename: 'Non se puideron renomear o perfil',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Cambiar a ${name}`,
    actionsFor: name => `Accións para ${name}`,
    colorFor: name => `Cor de ${name}`,
    setColor: color => `Definir a cor ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `A instrución do sistema ou personalidade deste perfil.
Deixa o campo baleiro para manter o valor predeterminado de ${mode}.`,
    invalidName: hint => `Nome non válido. ${hint}`
  },
  cron: {
    close: 'Pechar cron',
    title: 'Tarefas programadas',
    search: 'Buscar tarefas de cron...',
    loading: 'Cargando tarefas de cron...',
    states: {
      enabled: 'activado',
      scheduled: 'programado',
      running: 'executando',
      paused: 'en pausa',
      disabled: 'desactivado',
      error: 'erro',
      completed: 'completado'
    },
    deliveryLabels: {
      local: 'Este escritorio',
      email: 'Correo electrónico',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    days: {
      '0': 'Domingo',
      '1': 'Luns',
      '2': 'Martes',
      '3': 'Mércores',
      '4': 'Xoves',
      '5': 'Venres',
      '6': 'Sábado',
      '7': 'Domingo'
    },
    topOfHour: 'A cada hora en punto',
    newCron: 'Novo cron',
    emptyDescNew:
      'Programa unha solicitude para que se execute segundo unha expresión cron. OpenAmer executarase e entregará os resultados ao destino que elixas.',
    emptyDescSearch: 'Tenta unha consulta de procura máis ampla.',
    emptyTitleNew: 'Aínda non hai tarefas programadas',
    emptyTitleSearch: 'Non hai coincidencias',
    last: 'Última:',
    next: 'Seguinte:',
    noRuns: 'Aínda non hai execucións',
    manage: 'Xestionar',
    showRuns: 'Amosar execucións',
    hideRuns: 'Ocultar execucións',
    runHistory: 'Historial de execucións',
    actionsTitle: 'Accións das tarefas cron',
    resume: 'Reanudar cron',
    pause: 'Pausar cron',
    resumeTitle: 'Reanudar',
    pauseTitle: 'Pausar',
    triggerNow: 'Disparar agora',
    edit: 'Editar cron',
    deleteTitle: 'Eliminar a tarefa cron?',
    deleteDescPrefix: 'Isto eliminará',
    deleteDescSuffix: 'permanentemente. Deterase inmediatamente.',
    deleting: 'Eliminando...',
    resumed: 'Cron reanudado',
    paused: 'Cron pausado',
    triggered: 'Cron disparado',
    deleted: 'Cron eliminado',
    created: 'Cron creado',
    updated: 'Cron actualizado',
    failedLoad: 'Non se puideron cargar as tarefas cron',
    failedUpdate: 'Non se puider actualizar a tarefa cron',
    failedTrigger: 'Non se puider disparar a tarefa cron',
    failedDelete: 'Non se puider eliminar a tarefa cron',
    failedSave: 'Non se puido gardar a tarefa cron',
    editTitle: 'Editar tarefa cron',
    createTitle: 'Nova tarefa cron',
    editDesc: 'Actualiza o horario, a indicación ou o destino de entrega. Os cambios aplícanse na próxima execución.',
    createDesc:
      'Programa unha indicación para executala automaticamente. Usa a sintaxe cron ou unha frase natural como "cada 15 minutos".',
    nameLabel: 'Nome',
    namePlaceholder: 'Resumo matinal',
    promptLabel: 'Indicación',
    promptPlaceholder: 'Resume os meus fíos non lidos de Slack e envíame por correo os 5 principais...',
    frequencyLabel: 'Frecuencia',
    deliverLabel: 'Destino de entrega',
    deliverNeedsHomeChannel: 'primeiro define un canal principal',
    modelLabel: 'Modelo',
    modelDefault: 'Predeterminado (modelo global)',
    customScheduleLabel: 'Horario personalizado',
    customPlaceholder: '0 9 * * * ou os días laborables ás 9 da mañana',
    customHint: 'Expresión cron ou frases como "cada hora" ou "os días laborables ás 9 da mañana".',
    optional: 'Opcional',
    promptRequired: 'A indicación é obrigatoria.',
    promptScheduleRequired: 'A indicación e o horario son obrigatorios.',
    scheduleRequired: 'É obrigatorio programar.',
    scriptOnlyEditHint: 'Traballo só con script (sen prompt de IA). Id do traballo:',
    saveChanges: 'Gardar cambios',
    createAction: 'Crear cron',
    tabs: {
      jobs: 'Traballos',
      blueprints: 'Planos'
    },
    blueprints: {
      tab: 'Planos',
      startFrom: 'Comeza desde',
      custom: 'Personalizado',
      subtitle: 'Automatizacións listas para usar',
      dialogDesc: 'Enche os detalles e prográmao.',
      scheduleIt: 'Programar',
      scheduling: 'Programando...',
      scheduled: 'Plan programado',
      loading: 'Cargando planos...',
      failedLoad: 'Erro ao cargar os planos',
      emptyTitle: 'Non hai planos dispoñibles',
      emptyDesc: 'Non hai plans de automatización dispoñibles neste motor.'
    },
    scheduleLabels: {
      daily: 'Diariamente',
      weekdays: 'Días laborables',
      weekly: 'Semanalmente',
      monthly: 'Mensualmente',
      hourly: 'Cada hora',
      'every-15-minutes': 'Cada 15 minutos',
      custom: 'Personalizado'
    },
    scheduleHints: {
      daily: 'Todos os días ás 9:00 AM',
      weekdays: 'De luns a venres ás 9:00 AM',
      weekly: 'Todos os luns ás 9:00 AM',
      monthly: 'O primeiro día de cada mes ás 9:00 AM',
      hourly: 'A comezo de cada hora',
      'every-15-minutes': 'Cada 15 minutos',
      custom: 'Sintaxe cron ou linguaxe natural'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `día ${value}`,
    everyDayAt: time => `Todos os días ás ${time}`,
    weekdaysAt: time => `De luns a venres ás ${time}`,
    everyDayOfWeekAt: (day, time) => `Cada ${day} ás ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Cada mes o día ${dayOfMonth} ás ${time}`,
    everyHourAt: minute => `Cada hora ás :${minute}`,
    actionsFor: title => `Accións para ${title}`,
    runOk: 'Aceptar',
    runFailed: 'Fallou'
  },
  artifacts: {
    search: 'Buscar artefactos...',
    refresh: 'Actualizar artefactos',
    refreshing: 'Actualizando artefactos',
    indexing: 'Indexando os artefactos da sesión recente',
    tabAll: 'Todos',
    tabImages: 'Imaxes',
    tabFiles: 'Ficheiros',
    tabLinks: 'Enlaces',
    noArtifactsTitle: 'Non se atoparon artefactos',
    noArtifactsDesc: 'As imaxes xeradas e os ficheiros de saída aparecerán aquí a medida que as sesións os produzan.',
    failedLoad: 'Non se puideron cargar os artefactos',
    openFailed: 'Non se puido abrir',
    itemsImage: 'imaxes',
    itemsLink: 'enlaces',
    itemsFile: 'ficheiros',
    itemsGeneric: 'elementos',
    zero: '0',
    colTitleLink: 'Título do enlace',
    colTitleFile: 'Nome',
    colTitleDefault: 'Título / nome',
    colLocationLink: 'URL',
    colLocationFile: 'Camiño',
    colLocationDefault: 'Localización',
    colSession: 'Sesión',
    kindImage: 'imaxe',
    kindFile: 'arquivo',
    kindLink: 'enlace',
    chat: 'Conversa',
    copyUrl: 'Copiar URL',
    copyPath: 'Copiar ruta',
    rangeOf: (start, end, total) => `${start}-${end} de ${total}`,
    goToPage: (itemLabel, page) => `Ir á páxina ${itemLabel} ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Nova sesión',
      skills: 'Capacidades',
      messaging: 'Mensaxería',
      artifacts: 'Artefactos'
    },
    searchAria: 'Buscar sesións',
    searchPlaceholder: 'Buscar sesións…',
    clearSearch: 'Limpar busca',
    results: 'Resultados',
    pinned: 'Fixadas',
    sessions: 'Sesións',
    cronJobs: 'Traballos cron',
    groupAriaGrouped: 'Mostrar as sesións como unha única lista',
    projects: {
      ideaPlaceholder: 'De que trata este proxecto? (gardado en IDEA.md)',
      ideaGenerate: 'Xerar unha idea',
      ideaGenerating: 'Xerando…',
      ideaShuffle: 'Barallar as plantillas',
      noFolders: 'Aínda non se engadiron cartafóis.',
      addFolder: 'Engadir cartafol',
      primaryBadge: 'principal',
      removeFolder: 'Eliminar',
      create: 'Crear',
      menu: 'Accións do proxecto',
      menuRename: 'Renomear',
      menuAppearance: 'Aparencia',
      noColor: 'Sen cor',
      menuAddFolder: 'Engadir cartafol',
      menuSetActive: 'Definir como activo',
      menuDelete: 'Eliminar',
      reveal: 'Mostrar no cartafol',
      copyPath: 'Copiar a ruta',
      removeFromSidebar: 'Ocultar da barra lateral',
      createFailed: 'Non se puido crear o proxecto',
      staleBackend:
        'Actualiza o backend de OpenAmer para crear proxectos: o teu backend é anterior a esta aplicación de escritorio (Configuración → Actualizacións → Backend).',
      deleteConfirm:
        'Isto elimina o proxecto gardado de OpenAmer. Os ficheiros, os repositorios git e as árbores de traballo non se modifican.',
      startWork: 'Nova árbore de traballo',
      newWorktreeTitle: 'Nova árbore de traballo',
      newWorktreeDesc: 'Dale un nome á rama desta árbore de traballo.',
      branchPlaceholder: 'p. ex. a-mi-funcionalidade',
      baseBranchPlaceholder: 'Buscar ramas…',
      baseBranchNone: 'Non se atoparon ramas',
      startWorkFailed: 'Non se puido crear a árbore de traballo',
      convertBranch: 'Convertir unha rama…',
      convertBranchTitle: 'Convertir unha rama',
      convertBranchDesc: 'Abre as ramas nas que xa estás ou crea unha árbore de traballo para unha rama libre.',
      convertBranchPlaceholder: 'Buscar ramas…',
      convertBranchInstead: 'Convertir unha rama existente',
      branchOpenExisting: 'abrir',
      branchSwitchHome: 'ir ao inicio',
      branchCreateWorktree: 'nova árbore de traballo',
      branchesLoading: 'Cargando ramas…',
      noBranches: 'Non se atoparon ramas',
      removeWorktree: 'Eliminar árbore de traballo',
      removeWorktreeFailed: 'Non se puido eliminar o árbore de traballo (hai cambios non confirmados?)',
      removeWorktreeConfirm:
        'Elimínalo de git (elimina o directorio do árbore de traballo; a rama consérvase), ou só oculte o carril da barra lateral e deixe o árbore de traballo no disco.',
      removeWorktreeDirty:
        'Este árbore de traballo ten cambios non confirmados. Fora o á forza (descarta eses cambios), ou só oculte o carril e consérveo no disco.',
      forceRemove: 'Eliminar á forza',
      back: 'Todos os proxectos',
      sectionLabel: 'Proxectos',
      newButton: 'Novo proxecto',
      createTitle: 'Novo proxecto',
      createDesc: 'Dale un nome ao espazo de traballo e engade unha ou máis carpetas.',
      renameTitle: 'Renomear o proxecto',
      addFolderTitle: 'Engadir unha carpeta',
      namePlaceholder: 'p. ex. Skunkworks',
      foldersLabel: 'Carpetras',
      ideaLabel: 'Ideia',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Abrir ${label}`,
      reorder: label => `Reordenar ${label}`,
      toggle: label => `Alternar sesións de ${label}`
    },
    loading: 'Cargando…',
    loadMore: 'Cargar máis',
    row: {
      pin: 'Fixar',
      unpin: 'Desfixar',
      copyId: 'Copiar o ID',
      export: 'Exportar',
      branchFrom: 'Rama',
      rename: 'Renomear',
      archive: 'Arquivar',
      newWindow: 'Nova fiestra',
      hideTabBar: 'Ocultar a barra de lapelas',
      openInNewTab: 'Abrir nunha lapela nova',
      openInSplit: 'Abrir dividido',
      copyIdFailed: 'Non se puido copiar o ID da sesión',
      sessionActions: 'Accións da sesión',
      sessionRunning: 'Sesión en execución',
      needsInput: 'Precisa a túa entrada',
      waitingForAnswer: 'Agardando a túa resposta',
      finishedUnread: 'Rematada — non lida',
      backgroundRunning: 'Tarefa en segundo plano en execución',
      renamed: 'Renomeada',
      renameFailed: 'Non se puido renomear',
      renameTitle: 'Renomear a sesión',
      renameDesc: 'Dálle a este chat un título memorable. Deixalo baleiro para limpar.',
      untitledPlaceholder: 'Sesión sen título',
      ageNow: 'agora',
      ageMin: 'min',
      actionsFor: title => `Accións para ${title}`,
      handoffOrigin: platform => `Transferido desde ${platform}`,
      ownedByProfile: profile => `Perfil: ${profile}`,
      untitledChat: id => `Conversa ${id}`,
      ageDay: 'd',
      ageHour: 'h'
    },
    groupAriaUngrouped: 'Agrupar as sesións por espazo de traballo',
    showProjects: 'Mostrar os proxectos',
    showSessions: 'Mostrar as sesións',
    groupTitleGrouped: 'Desagrupar as sesións',
    groupTitleUngrouped: 'Agrupar por espazo de traballo',
    allPinned: 'Todo aquí está fixado. Desfixa un chat para o mostrar nos recentes.',
    shiftClickHint: 'Shift-clic nun chat para o fixar',
    noWorkspace: 'Sen espazo de traballo',
    noProject: 'Sen proxecto',
    projectEmpty: 'Aínda non hai sesións',
    noSessions: 'Aínda non hai sesións',
    dateDivider: {
      today: 'Antes de hoxe',
      yesterday: 'Onte',
      thisWeek: 'Antes desta semana',
      lastWeek: 'A semana pasada',
      thisMonth: 'Antes deste mes'
    },
    noMatch: query => `Non hai sesións que coincidan con “${query}”.`,
    newSessionIn: label => `Nova sesión en ${label}`,
    showMoreIn: (count, label) => `Mostrar ${count} máis en ${label}`,
    loadCount: step => `Cargar ${step} máis`
  },
  composer: {
    placeholderStarting: 'Iniciando OpenAmer...',
    placeholderReconnecting: 'Reconectando a OpenAmer…',
    placeholderFollowUp: 'Enviar seguimento',
    startVoice: 'Iniciar conversa de voz',
    queueMessage: 'Poner mensaxe na cola',
    steer: 'Dirixir a execución actual',
    stop: 'Deter',
    send: 'Enviar',
    speaking: 'Falando',
    transcribing: 'Transcribindo',
    thinking: 'Pensando',
    muted: 'Silenciado',
    listening: 'Escuchando',
    muteMic: 'Silenciar micrófono',
    unmuteMic: 'Activar micrófono',
    stopListening: 'Deter de escoitar e enviar',
    stopShort: 'Deter',
    endConversation: 'Finalizar conversa de voz',
    endShort: 'Finalizar',
    stopDictation: 'Deter o ditado',
    transcribingDictation: 'Transcribindo a dicta',
    voiceDictation: 'Dicta por voz',
    speakReplies: 'Ler as respostas en voz alta',
    stopSpeakingReplies: 'Deter a lectura das respostas en voz alta',
    lookupLoading: 'Buscando…',
    lookupNoMatches: 'Non hai coincidencias.',
    lookupTry: 'Probar',
    lookupOr: 'ou',
    commonCommands: 'Comandos comúns',
    hotkeys: 'Atallos de teclado',
    helpFooter: 'abre o panel completo · retroceso descarta',
    commandDescs: {
      '/help': 'lista completa de comandos + atallos',
      '/clear': 'iniciar unha sesión nova',
      '/resume': 'retomar unha sesión anterior',
      '/details': 'controlar o grao de detalle da transcrición',
      '/copy': 'copiar a selección ou a última resposta do asistente',
      '/quit': 'saír de OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'referencias a ficheiros, carpetas, urls, git',
      'composer.slash': 'paleta de comandos con barra',
      'composer.help': 'esta axuda rápida (eliminar para descartar)',
      'composer.sendNewline': 'enviar · Shift+Enter para o salto de liña',
      'composer.sendQueued': 'enviar o seguinte turno en cola',
      'keybinds.openPanel': 'todos os atallos de teclado',
      'composer.cancel': 'pechar o menú emerxente · cancelar a execución',
      'composer.history': 'alternar o menú emerxente / o historial'
    },
    attachUrlTitle: 'Adxuntar un URL',
    attachUrlDesc: 'OpenAmer obterá a páxina e incluirao como contexto deste turno.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Inclúe o URL completo, p. ex.',
    attach: 'Adxuntar',
    attachmentOnly: 'Turno só con adxuntos',
    emptyTurn: 'Turno baleiro',
    editingInComposer: 'Editando no compositor',
    editingQueuedInComposer: 'Editando no compositor o turno en cola',
    queueEdit: 'Editar',
    queueSendNext: 'Seguinte',
    queueSend: 'Enviar',
    queueDelete: 'Eliminar',
    queueResume: 'Retomar',
    queueResumeTip: 'Pausado polo botón Detení — retomar o envío dos turnos en cola',
    snippetsTitle: 'Fragmentos de prompt',
    snippetsDesc: 'Escolle un prompt inicial para deixar no editor.',
    dropFiles: 'Solta arquivos para adjuntalos',
    dropSession: 'Solta para vincular este chat',
    snippets: {
      codeReview: {
        label: 'Revisión de código',
        description: 'Audita a cambio actual para detectar regresións, casos límite omitidos e probas ausentes.',
        text: 'Revisa isto para detectar erros, regresións e probas ausentes.'
      },
      implementationPlan: {
        label: 'Plan de implementación',
        description: 'Resume un enfoque antes de tocar o código para manter o diff enfocado.',
        text: 'Fai un plan de implementación conciso antes de cambiar o código.'
      },
      explainThis: {
        label: 'Explica isto',
        description: 'Explica cómo funciona o código seleccionado e enlaza aos arquivos clave.',
        text: 'Explica como funciona isto e indícame os arquivos clave.'
      }
    },
    message: 'Mensaxe',
    queueStuckTitle: 'Mensaxe en cola non enviado',
    queueStuckBody: 'Un turno en cola seguia fallando ao enviarse. Aínda está na cola — tenta envialo de novo.',
    previewUnavailable: 'Vista previa non dispoñible',
    dictating: 'Ditando',
    preparingAudio: 'Preparando o audio',
    speakingResponse: 'Respondendo por voz',
    readingAloud: 'Lectura en voz alta',
    themeSuggestions: 'Suxestións de temas de escritorio',
    noMatchingThemes: 'Non hai temas coincidentes.',
    themeTryPre: 'Tenta',
    themeTryPost: '.',
    attachLabel: 'Adxuntar',
    files: 'Arquivos…',
    folder: 'Cartafol…',
    images: 'Imaxes…',
    pasteImage: 'Pegar imaxe',
    promptSnippets: 'Fragmentos de prompts…',
    tipPre: 'Dica: escribe',
    tipPost: 'para referenciar arquivos no texto.',
    url: 'URL…',
    wakingProfile: profile => `Despertando ${profile}…`,
    newSessionPlaceholders: [
      'Que estamos construindo?',
      'Dale unha tarefa a OpenAmer',
      'Que tes en mente?',
      'Describe o que necesitas',
      'Que debemos abordar?',
      'Pregunta calquera cousa',
      'Comeza cun obxectivo'
    ],
    followUpPlaceholders: [
      'Enviar un seguimento',
      'Engadir máis contexto',
      'Refinar a solicitude',
      'Que segue?',
      'Continúao',
      'Lévao máis longe',
      'Axusta ou continúa'
    ],
    queued: count => `${count} Na cola`,
    queuedPaused: count => `${count} Na cola — en pausa`,
    attachments: count => `${count} anexo${count === 1 ? '' : 's'}`,
    previewLabel: label => `Vista previa de ${label}`,
    couldNotPreview: label => `Non se puido previsualizar ${label}`,
    removeAttachment: label => `Eliminar ${label}`,
    promptLab: {
      title: 'Laboratorio de prompts',
      description: 'Busca, explora por tema ou garda os teus propios prompts.',
      searchPlaceholder: 'Buscar prompts',
      saved: 'Prompts gardados',
      savedEmpty: 'Aínda non hai prompts gardados',
      topicsTitle: 'Temas',
      showLess: 'Mostrar menos',
      showMore: 'Mostrar máis',
      filterAll: 'Todos',
      filterCore: 'OpenAmer',
      filterOwn: 'Meus',
      empty: 'Ningún prompt coincide',
      emptyHint: 'Escolle outro tema ou limpa a busca.',
      newPrompt: 'Novo prompt',
      newPromptTitle: 'Título',
      newPromptBody: 'Texto do prompt con [marcadores]',
      savePrompt: 'Gardar prompt',
      cancelPrompt: 'Cancelar',
      bookmark: 'Marcar prompt',
      unsavePrompt: 'Quitar marcador',
      removePrompt: 'Eliminar prompt',
      suggestedByCore: 'Suxerido por OpenAmer',
      createdByYou: 'Creado por ti',
      insertHint: 'nun prompt insíreo no compositor',
      topics: {
        analyze: 'Analizar',
        ask: 'Preguntar',
        assist: 'Asistir',
        followUp: 'Seguimento',
        code: 'Código',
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
          body: 'Compara a análise asistida por IA coa análise manual para [obxectivo]: fortalezas, puntos cegos e que método gaña en cada caso.',
          title: 'Comparar a IA coa análise manual'
        },
        'compare-options': {
          body: 'Lista as vantaxes e desvantaxes de [Opción A] e [Opción B] para [proxecto] cos mesmos criterios e recomenda unha coa razón.',
          title: 'Pesar as opcións A e B'
        },
        'compare-history': {
          body: 'Compara como rendeu [proxectos ou enfoques] ao longo de [período] e extrae as conclusións que aínda se aplican.',
          title: 'Comparar o rendemento pasado'
        },
        'summarize-differences': {
          body: 'Resume as diferenzas clave entre [ferramenta 1] e [ferramenta 2] para [caso de uso] nunha táboa: capacidade, custo, esforzo, risco.',
          title: 'Resumir as diferenzas entre ferramentas'
        },
        'root-cause': {
          body: 'Analiza [síntoma] e separa a causa raíz do efecto secundario. Para cada hipótese, nomea a comprobación que a refutaría.',
          title: 'Separar a causa do síntoma'
        },
        'measure-claim': {
          body: 'A miña afirmación é [afirmación]. Define a medición exacta que a probaría ou refutaría, execútaa e informa do número.',
          title: 'Converter unha afirmación nunha medición'
        },
        'clarify-scope': {
          body: 'Antes de implementar [tarefa], pregúntame as cinco preguntas cuxas respostas cambiarían máis o deseño.',
          title: 'Aclarar antes de construír'
        },
        'challenge-assumptions': {
          body: 'Enuncia todas as premisas que este plan fai sobre [area]. Indica cales están verificadas e cales son suposicións.',
          title: 'Amosa as premisas ocultas'
        },
        'whats-missing': {
          body: 'Que falta aquí para dar [goal] por concluído? Indica por separado as lagoas en evidencias, probas, documentación e xestión de erros.',
          title: 'Que aínda falta'
        },
        'decision-record': {
          body: 'Redacta un breve rexistro de decisión para [decision]: contexto, opcións consideradas, elección, consecuencias e que a invertería.',
          title: 'Redacta un rexistro de decisión'
        },
        'second-opinion': {
          body: 'Actúa como revisor escéptico de [plan or code]. Onde apostarías que se rompe primeiro, e cal é a protección máis barata contra iso?',
          title: 'Pide unha segunda opinión'
        },
        'plan-my-day': {
          body: 'Ordena o traballo pendente deste proxecto por impacto e escolle as tres cousas que debería facer hoxe, co motivo de cada unha.',
          title: 'Planifica o meu día'
        },
        'summarize-thread': {
          body: 'Resume esta conversa: decisións tomadas, preguntas abertas e o que pasa a continuación. Mantéao por debaixo de 150 palabras.',
          title: 'Resume este fío'
        },
        'draft-reply': {
          body: 'Redacta unha resposta a [message] no meu ton: breve, factual, sen relleno. Indica a única cousa que aínda necesito deles.',
          title: 'Redacta unha resposta'
        },
        checklist: {
          body: 'Converte [goal] nunha lista de comprobación ordenada cun paso de verificación por elemento, para que nada se poida marcar como feito sen evidencias.',
          title: 'Converte isto nunha lista de comprobación'
        },
        'meeting-notes': {
          body: 'Converte estas notas en tarefas con responsable e próximo paso, e logo enumera o que aínda está sen decidir.',
          title: 'Notas en tarefas'
        },
        'resume-work': {
          body: 'Le o estado actual deste proxecto e dime exactamente onde paramos, que está verificado e cal é o único próximo paso.',
          title: 'Retoma onde paramos'
        },
        'find-open-todos': {
          body: 'Busca neste proxecto TODO, FIXME e camiños de código a medio rematar, e ordénalos por risco se os deixas así.',
          title: 'Atopa os fíos abertos'
        },
        'recap-session': {
          body: 'Resume a última sesión sobre [topic]: que cambiou en disco, que só se afirmou e que aínda necesita probas.',
          title: 'Resume a última sesión'
        },
        'catch-up-changes': {
          body: 'Amoime que cambiou neste repositorio desde [date or commit] e separa os cambios de comportamento das refactorizacións e do formato.',
          title: 'Ponte ao día nos cambios'
        },
        'restore-context': {
          body: 'Recupera o meu contexto para [task] a partir do repositorio e das notas: que fai, como se testa e onde normalmente falla.',
          title: 'Restaura o meu contexto'
        },
        'code-review': {
          body: 'Revisa o cambio actual para detectar regresións, casos límite omitidos e probas que faltan. Informa dos achados por severidade, co ficheiro e a liña.',
          title: 'Revisión de código'
        },
        'implementation-plan': {
          body: 'Escribe un plan de implementación breve antes de tocar no código: ficheiros, orde dos cambios, riscos e como se verifica cada paso.',
          title: 'Plan de implementación'
        },
        'explain-this': {
          body: 'Explica como funciona isto e indícame os ficheiros clave: punto de entrada, fluxo de datos e a parte menos evidente.',
          title: 'Explica este código'
        },
        'write-tests': {
          body: 'Escribe as probas que lle faltan a este cambio, incluíndo unha que falle antes da corrección. Execútaas e mostra a saída.',
          title: 'Escribe as probas que faltan'
        },
        'find-bug': {
          body: 'Descobre por que ocorre [symptom]. Formula unha hipótese cada vez, demóstrala ou refútaa cunha medición e só entón cambia o código.',
          title: 'Atopa o erro'
        },
        'tighten-diff': {
          body: 'Reduce este cambio ao diff máis pequeno que resolva o problema. Lista o que deixarías fora e por que.',
          title: 'Mantén o diff pequeno'
        },
        'scaffold-feature': {
          body: 'Crea a estrutura de [feature] de extremo a extremo: modelo de datos, punto de entrada, probas e documentación. Nombra cada ficheiro que crees.',
          title: 'Crea a estrutura dunha funcionalidade'
        },
        'write-readme': {
          body: 'Escribe un README para este proxecto: que fai, como executalo, como verificar que funciona e os límites coñecidos.',
          title: 'Escribe o README'
        },
        'api-endpoint': {
          body: 'Engade un endpoint para [resource]: ruta, validación, casos de erro e unha proba por caso. Sgue os patróns existentes.',
          title: 'Engade un endpoint'
        },
        'ui-component': {
          body: 'Constrúe [component] coas primitivas existentes: estados de carga, baleiro, erro e cheo, máis acceso por teclado.',
          title: 'Constrúe un compoñente de interface'
        },
        'sample-data': {
          body: 'Xera datos de exemplo realistas para [entity]: 20 filas que expoñan os casos límite que a interface debe soportar.',
          title: 'Xera datos de exemplo'
        },
        'rename-across': {
          body: 'Renomear [old name] a [new name] en todas as partes onde se usa, incluíndo tests, documentación e configuración. Amosa a lista antes de editar.',
          title: 'Renomear en toda a base de código'
        },
        'extract-function': {
          body: 'Extrae [block] a unha función con nome e un test. Mantén o comportamento idéntico e explica por que o nome é correcto.',
          title: 'Extraer unha función'
        },
        'migrate-api': {
          body: 'Migrar [call site] a [new API]. Lista todas as diferenzas de comportamento e cobre cada unha cun test.',
          title: 'Migrar á nova API'
        },
        'update-deps': {
          body: 'Actualizar [dependency] á versión compatible máis recente, executar as comprobacións e informar do que se rompeu co diff que o corrixiu.',
          title: 'Actualizar dependencias'
        },
        'format-pass': {
          body: 'Executar o formatador en [path] como commit separado para que o próximo cambio real sexa legible. Demostra que o diff é só de formato.',
          title: 'Pasada só de formato'
        },
        'tour-codebase': {
          body: 'Fai unha visita guiada de lectura desta base de código: os cinco ficheiros que a explican mellor, na orde correcta, cunha frase cada un.',
          title: 'Visitar a base de código'
        },
        'teach-concept': {
          body: 'Ensíname [concept] partindo do que xa sei sobre [related thing], cun exemplo resolto e unha trampa.',
          title: 'Ensíname o concepto'
        },
        'trace-dataflow': {
          body: 'Rastrea [value] desde onde entra no sistema ata onde se almacena e se renderiza. Nombra cada salto polo ficheiro e a función.',
          title: 'Rastrear o fluxo de datos'
        },
        'quiz-me': {
          body: 'Fáme un cuestionario sobre [topic] con cinco preguntas que van poñéndose máis difíciles e despois explica as que falle.',
          title: 'Fáme un cuestionario'
        },
        'reading-list': {
          body: 'Dame unha lista breve de lectura sobre [topic]: primeiro as fontes primarias e, para cada unha, o que responde e o que non.',
          title: 'Preparar unha lista de lectura'
        },
        'profile-hotpath': {
          body: 'Perfila [path or function] e nomea os tres maiores custos con números. Non cambies nada ata repetir a medición.',
          title: 'Perfila o camino crítico'
        },
        'reduce-tokens': {
          body: 'Redu á metade o custo en tokens de [prompt or request] sen perder as partes que cambian a resposta. Amosa o antes e o despois.',
          title: 'Reducir o custo en tokens'
        },
        'cache-plan': {
          body: 'Deseña a caché para [call]: clave, invalidación, risco de obsolescencia e o test que demostra que non pode haber unha lectura obsoleta.',
          title: 'Engade unha caché'
        },
        'query-tuning': {
          body: 'Fai que [query] sexa máis rápida e mostra o plan antes e despois. Se o plan non cambia, indica iso e detente.',
          title: 'Axusta a consulta'
        },
        'bundle-size': {
          body: 'Explica que fixo que [bundle] aumentase en [size] e elimínao sen cambiar o comportamento. Demostra a diferenza de tamaño.',
          title: 'Reduce o paquete'
        },
        'set-tone': {
          body: 'A partir de agora responde en [tone, e.g. blunt and short]. Mantén o código e os commits en inglés.',
          title: 'Define o ton'
        },
        'set-format': {
          body: 'Responde primeiro co resultado e despois con como máximo tres liñas de apoio. Sen preámbulo nin resumo ao final.',
          title: 'Define o formato da resposta'
        },
        'define-boundaries': {
          body: 'Lembra estas regras para este proxecto: sempre [do this], nunca [do that]. Aplícaas sen volver preguntar.',
          title: 'Define o que facer e o que non facer'
        },
        'remember-context': {
          body: 'Garda isto como contexto duradeiro: [fact]. Úsao en futuras sesións sen preguntar.',
          title: 'Lembra este contexto'
        },
        'explain-my-style': {
          body: 'Le as miñas últimas mensaxes e describe o meu estilo de traballo en cinco puntos; despois dime que deberías cambiar para adaptarte.',
          title: 'Le o meu estilo'
        },
        'release-checklist': {
          body: 'Escribe a lista de comprobación do lanzamento para [version]: que se verifica, que se publica, que se anuncia e o detonante da reversión.',
          title: 'Lista de comprobación do lanzamento'
        },
        'migration-plan': {
          body: 'Escribe o plan de migración para [change]: orde dos pasos, que se pode executar dúas veces con seguridade e como verificar cada etapa.',
          title: 'Plan de migración'
        },
        'test-plan': {
          body: 'Escribe o plan de probas para [feature]: os casos que importan, unha proba para cada un e cal escribirías primeiro.',
          title: 'Plan de probas'
        },
        'risk-register': {
          body: 'Enumera os riscos de [plan] coa probabilidade, o impacto e o sinal temperán máis barato para cada un.',
          title: 'Rexistro de riscos'
        },
        'rollback-plan': {
          body: 'Escribe o plan de reversión para [change]: pasos exactos para volver, que datos deben conservarse e como demostrar que a reversión funcionou.',
          title: 'Plan de reversión'
        },
        'debug-repro': {
          body: 'Constrúe a reprodución máis pequena de [bug] e amosa como falla. Non corrixas antes de que a reprodución sexa fiable.',
          title: 'Constrúe unha reprodución'
        },
        'read-stacktrace': {
          body: 'Le a traza de pila, nomea o primeiro marco que nos pertence e di en que estado estaba o código nese punto.',
          title: 'Le a traza de pila'
        },
        'flaky-test': {
          body: 'Averigua por que [test] é inestable: é por tempos, estado compartido ou o contorno? Informa das evidencias e despois corrixe a causa.',
          title: 'Controla unha proba inestable'
        },
        'env-diff': {
          body: 'Compara o contorno onde [thing] funciona co onde falla: versións, rutas, variables de contorno e permisos.',
          title: 'Compara contornos'
        },
        'recover-state': {
          body: 'Este estado está roto: [symptom]. Determina que segue intacto, fai unha copia de seguridade e despois repara cun paso verificable de cada vez.',
          title: 'Recupera un estado roto'
        }
      }
    }
  },
  statusStack: {
    agents: 'Axentes',
    running: 'En execución',
    stop: 'Detén',
    dismiss: 'Descarta',
    coding: {
      title: 'Árbore de traballo',
      noBranch: 'Ningunha rama',
      detached: 'desacoplado',
      clean: 'Limpar',
      review: 'Revisar',
      close: 'Pechar',
      openChanges: 'Abrir cambios',
      openFile: 'Abrir arquivo',
      stage: 'Preparar',
      unstage: 'Despreparar',
      stageAll: 'Preparar todo',
      viewAsTree: 'Ver como árbore',
      viewAsList: 'Ver como lista',
      revert: 'Revertir',
      revertAll: 'Revertir todo',
      revertConfirm: 'Descartar os cambios deste arquivo e restauro ao estado do commit? Non se pode desfacer.',
      revertAllConfirm: 'Descartar todos os cambios e restaurar os arquivos ao estado do commit? Non se pode desfacer.',
      staged: 'Preparado',
      noChanges: 'Sen cambios',
      notRepo: 'Non é un repositorio Git',
      noDiff: 'Non hai diferenzas para amosar',
      scopeUncommitted: 'Sen confirmar',
      scopeBranch: 'Rama',
      scopeLastTurn: 'Última intervención',
      commit: 'Confirmar',
      commitAndPush: 'Confirmar e subir',
      generateCommitMessage: 'Xerar mensaxe de commit',
      stopGenerating: 'Deter a xeración',
      createPr: 'Crear PR',
      openPr: 'Abrir PR',
      ghMissing: 'Instalar GitHub CLI (gh) e iniciar sesión para abrir PRs',
      agentShip: 'Pedirlle a OpenAmer que abra o PR',
      agentShipPrompt:
        'Revisa os cambios actuais, confírmalos cunha mensaxe clara de commit convencional, sube a rama e abre unha solicitude de integración.',
      newBranch: 'Nova rama',
      worktrees: 'Árbores de traballo',
      commitPlaceholder: 'Mensaxe (⌘↵ para confirmar)',
      changed: count => `${count} modificados`,
      ahead: count => `${count} por diante`,
      behind: count => `${count} por detrás`,
      branchOffFrom: base => `Nova rama desde ${base}`,
      switchTo: branch => `Cambiar a ${branch}`,
      switchFailed: branch => `Non se puido cambiar a ${branch}`
    },
    background: count => `${count} Segundo plano`,
    subagents: count => `${count} Subaxente${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Tarefas ${done}/${total}`,
    exit: code => `saír de ${code}`
  },
  updates: {
    stages: {
      idle: 'Preparando…',
      prepare: 'Preparando…',
      fetch: 'Descargando…',
      pull: 'Case está…',
      pydeps: 'Rematando…',
      update: 'Actualizando OpenAmer…',
      rebuild: 'Reconstruíndo a aplicación de escritorio…',
      restart: 'Reiniciando OpenAmer…',
      done: 'Actualización completada',
      manual: 'Actualiza desde o teu terminal',
      guiSkew: 'Actualiza a aplicación de escritorio',
      error: 'Actualización pausada'
    },
    checking: 'Buscando actualizacións…',
    checkFailedTitle: 'Non se puideron comprobar as actualizacións',
    tryAgain: 'Téntao de novo',
    notAvailableTitle: 'Non hai actualización dispoñíbel',
    unsupportedMessage: 'Esta versión de OpenAmer non se pode actualizar desde a propia aplicación.',
    connectionRetry: 'Comproba a conexión e téntao de novo.',
    latestBody: 'Tes a versión máis recente.',
    latestBodyBackend: 'O backend ten a versión máis recente.',
    allSetTitle: 'Todo listo',
    availableTitle: 'Hai unha nova actualización dispoñíbel',
    availableBody: 'Unha nova versión de OpenAmer está lista para instalarse.',
    availableTitleBackend: 'Actualización do backend dispoñíbel',
    availableBodyBackend: 'Unha versión máis recente do backend OpenAmer conectado está lista para instalarse.',
    availableBodyNoChangelog:
      'Unha versión máis recente está lista. Non hai notas da versión para este tipo de instalación.',
    updateNow: 'Actualizar agora',
    maybeLater: 'Quizais máis tarde',
    manualTitle: 'Actualizar desde o teu terminal',
    manualBody:
      'Instalaches OpenAmer dende a liña de comandos, así que as actualizacións execútanse alí tamén. Pega isto no teu terminal:',
    manualPickedUp: 'OpenAmer collerá a nova versión a próxima vez que o abras.',
    guiSkewTitle: 'Actualizar a aplicación de escritorio',
    guiSkewBody:
      'O backend actualizouse, pero este paquete da aplicación de escritorio non cambiou. Actualiza ou reinstala a aplicación de escritorio OpenAmer (a túa AppImage / .deb / .rpm) para que coincida.',
    copy: 'Copiar',
    copied: 'Copiado',
    done: 'Feito',
    applyingBody:
      'O actualizador de OpenAmer faise cargo nunha ventáña propia e reabre OpenAmer automaticamente cando remata. Non reabras OpenAmer ti mesmo mentres se actualiza.',
    applyingBodyBackend:
      'O backend remoto está aplicando a actualización e reiniciarase. OpenAmer conectarase automaticamente cando volva estar dispoñible.',
    applyingClose: 'Esta ventáña pecharase mentres se executa a actualización e logo OpenAmer reabrirase por si só.',
    errorTitle: 'A actualización non rematou',
    errorBody: 'Non te preocupes: non se perdeu nada. Podes tentalo de novo agora.',
    notNow: 'Agora non',
    applyStatus: {
      preparing: 'Actualizando o backend…',
      pulling: 'Backend actualizándose…',
      restarting: 'O backend reiniciarase para cargar a actualización…',
      notAvailable: 'Non hai actualización dispoñible para este backend.',
      failed: 'Fallou a actualización do backend.',
      noReturn: 'O backend non se connectionou. A actualización pode non completarse — comprueba o servidor backend.'
    },
    appErrors: {
      updateLocked:
        'Actualización cancelada: outra fiestra de OpenAmer ou un terminal que execute openamer está mantendo bloqueada esta instalación. Pechaa e téntao de novo.',
      updateFailed:
        'A actualización non se completou. Non hai problema — non se perdeu nada. Podes tentalo de novo agora.'
    },
    moreChanges: count => `+ ${count} cambio${count === 1 ? '' : 's'} máis incluídos.`
  },
  install: {
    stageStates: {
      pending: 'Pendente',
      running: 'Instalando',
      succeeded: 'Feito',
      skipped: 'Ommitido',
      failed: 'Fallou'
    },
    oneTimeTitle: 'OpenAmer necesita unha instalación única',
    installCommand: 'Comando de instalación',
    copyCommand: 'Copiar comando',
    viewDocs: 'Ver documentación da instalación',
    installTo: 'Instalarase en',
    retryAfterRun: 'Xa o executei -- téntao de novo',
    setupChoiceTitle: 'Configurar OpenAmer Desktop',
    setupChoiceDesc:
      'Conecta esta aplicación a un gateway de OpenAmer que xa executes, ou instala OpenAmer localmente neste ordenador.',
    connectExistingTitle: 'Conectar co OpenAmer existente',
    connectExistingShort: 'Conectar existente',
    connectExistingDesc:
      'Usa un backend remoto cun token de sesión ou inicio de sesión no navegador. Non comezará ningunha instalación local.',
    installLocalTitle: 'Instalar OpenAmer localmente',
    installLocalDesc: 'Descarga OpenAmer, crea o seu entorno de Python e executa o backend neste computador.',
    localStartUnavailable: 'Non se puido iniciar a instalación local. Reinicia OpenAmer Desktop e inténtao de novo.',
    remoteSetupTitle: 'Conectar co OpenAmer existente',
    remoteSetupDesc:
      'Introduce o URL da túa pasarela. OpenAmer Desktop detectará se precisa un token ou iniciar sesión no navegador.',
    remoteUrlTitle: 'URL da pasarela',
    remoteUrlDesc: 'Usa o URL base da pasarela OpenAmer, incluíndo https:// cando sexa remota.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Detectando a autenticación da pasarela...',
    probeError: 'Non se puido contactar coa pasarela OpenAmer esa.',
    identityProvider: 'o teu provedor de identidade',
    authTitle: 'Autenticación',
    authSignedIn: 'Autenticación no navegador completada.',
    connected: 'Conectado',
    signIn: 'Iniciar sesión',
    enterUrlFirst: 'Primeiro, introduce un URL da pasarela.',
    signInIncomplete: 'A xanela de inicio de sesión pechouse antes de completar a autenticación.',
    tokenTitle: 'Token de sesión',
    tokenDesc: 'Pega o token de sesión do ficheiro .env da pasarela remota.',
    pasteSessionToken: 'Pega o token de sesión',
    incompleteSignInTest: 'Inicia sesión antes de probar esta pasarela protexida por OAuth.',
    incompleteTokenTest: 'Introduce un token de sesión antes de probar esta porta de enlace.',
    testConnection: 'Probar a conexión',
    applyRemote: 'Aplicar e reconectar',
    backToSetup: 'Atrás',
    failedTitle: 'Fallou a instalación',
    settingUpTitle: 'Configurando o OpenAmer Agent',
    finishingTitle: 'Finalizando',
    failedDesc:
      'Un dos pasos de instalación fallou. En Windows, isto pode ocorrer se hai outra instancia de OpenAmer CLI ou de escritorio en execución. Detén todas as instancias de OpenAmer en execución e volve tentar. Consulta os detalles a continuación ou o rexistro da aplicación para obter a transcripción completa.',
    activeDesc:
      'Esta é unha configuración única. O instalador de OpenAmer está descargando dependencias e configurando a túa máquina. As lanzadas posteriores omitirán este paso.',
    fetchingManifest: 'Obtendo o manifesto do instalador...',
    error: 'Erro',
    hideOutput: 'Agochar a saída do instalador',
    showOutput: 'Amosar a saída do instalador',
    noOutput: 'Aínda non hai saída.',
    cancelling: 'Cancelando...',
    cancelInstall: 'Cancelar a instalación',
    transcriptSaved: 'Transcripción completa gardada en',
    copiedOutput: 'Copiado!',
    copyOutput: 'Copiar a saída',
    reloadRetry: 'Recargar e reintentar',
    unsupportedDesc: platform =>
      `A instalación automática do primeiro inicio non está dispoñible aínda en ${platform}. Abre o Terminal e executa o comando a continuación, e logo reinicia esta aplicación. Os seguintes inicios saltarán este paso.`,
    authNeedsOauth: provider => `Inicia sesión con ${provider} antes de probar esta pasarela.`,
    signInWith: provider => `Inicia sesión con ${provider}`,
    testSucceeded: (baseUrl, version) => `Conectado a ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} de ${total} pasos completados`,
    currentStage: stage => ` -- agora: ${stage}`,
    lines: count => `${count} liña${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Vamos configurarte con OpenAmer Agent',
    headerDesc: 'Conecta un provedor de modelo para comezar a chatear. A maioría das opcións require un clic.',
    preparingInstall:
      'OpenAmer está rematando a instalación. Isto adoita levar menos dun minuto na primeira execución.',
    starting: 'Iniciando OpenAmer…',
    lookingUpProviders: 'Buscando provedores...',
    collapse: 'Contraer',
    otherProviders: 'Outros provedores',
    haveApiKey: 'Dispoño dunha chave API',
    chooseLater: 'Escolleré un provedor máis tarde',
    recommended: 'Recomendado',
    connected: 'Conectado',
    featuredPitch: 'Unha subscrición, máis de 300 modelos de fronteira: a forma recomendada de executar OpenAmer',
    fireworksPitch: 'API de modelo directa: modelos de fronteira alojados por Fireworks',
    openRouterPitch: 'Unha chave, centelleiras de modelos: unha boa opción predeterminada',
    apiKeyOptions: {
      fireworks: {
        short: 'API de modelo directa',
        description: 'Acceso directo a modelos alojados por Fireworks AI.'
      },
      openrouter: {
        short: 'unha chave, moitos modelos',
        description: 'Aloja centelleiras de modelos cunha única chave. Boa opción para novas instalacións.'
      },
      openai: {
        short: 'Modelos da clase GPT',
        description: 'Acceso directo a modelos de OpenAI.'
      },
      gemini: {
        short: 'Modelos Gemini',
        description: 'Acceso directo aos modelos Google Gemini.'
      },
      xai: {
        short: 'Modelos Grok',
        description: 'Acceso directo aos modelos xAI Grok.'
      },
      local: {
        short: 'autohospedado',
        description:
          'Aponta OpenAmer a un punto final local ou autohospedado compatible con OpenAI (vLLM, llama.cpp, Ollama, etc.).'
      }
    },
    backToSignIn: 'Volver ao inicio de sesión',
    getKey: 'Obter unha chave',
    replaceCurrent: 'Substituír o valor actual',
    pasteApiKey: 'Pegar a chave da API',
    localApiKeyPlaceholder: 'Chave da API (opcional — só se o teu punto final a require)',
    couldNotSave: 'Non se puido gardar a credencial.',
    connecting: 'Conectando',
    update: 'Actualizar',
    flowSubtitles: {
      pkce: 'Abre o navegador para iniciar sesión e continúa aquí',
      device_code: 'Abre unha páxina de verificación no navegador — OpenAmer conéctase automaticamente',
      external: 'Inicia sesión unha vez na terminal e vuelve para chatear'
    },
    signInFailed: 'Fallou o inicio de sesión. Téntao de novo.',
    pickDifferentProvider: 'Escolle outro provedor',
    authorizeThere: 'Autoriza OpenAmer alí.',
    copyAuthCode: 'Copia o código de autorización e pégao abaixo.',
    pasteAuthCode: 'Pegar o código de autorización',
    reopenAuthPage: 'Volver abrir a páxina de autorización',
    reopenSignInPage: 'Volver abrir a páxina de inicio de sesión',
    waitingAuthorize: 'Esperando a que autorices...',
    signedIn: 'Iniciei sesión',
    reopenVerification: 'Volver abrir a páxina de verificación',
    copy: 'Copiar',
    defaultModel: 'Modelo predeterminado',
    freeTier: 'Nivel gratuíto',
    free: 'Gratuíto',
    change: 'Cambiar',
    startChatting: 'Comezar',
    startingSignIn: provider => `Iniciando sesión para ${provider}...`,
    verifyingCode: provider => `Verificando o teu código con ${provider}...`,
    connectedProvider: provider => `${provider} conectado`,
    connectedPicking: provider => `${provider} conectado. Escollendo un modelo predeterminado...`,
    signInWith: provider => `Inicia sesión con ${provider}`,
    openedBrowser: provider => `Abrimos ${provider} no teu navegador.`,
    autoBrowser: provider =>
      `Abrimos ${provider} no teu navegador. Autoriza OpenAmer alí e conectarás automaticamente; non hai que copiar nin pegar nada.`,
    externalPending: provider =>
      `${provider} inicia sesión coa súa propia CLI. Executa esta orde nun terminal, volve e escolle «Xa iniciei sesión»:`,
    deviceCodeOpened: provider => `Abrimos ${provider} no teu navegador. Introduce este código alí:`,
    pro: 'Profesional',
    price: (input, output) => `${input} de entrada / ${output} de saída por Mtok`,
    docs: provider => `Documentación de ${provider}`
  },
  rightSidebar: {
    emptyTitle: 'Baleiro',
    emptyBody: 'Esta carpeta está baleira.',
    treeErrorTitle: 'Erro na árbore',
    treeErrorBody: 'A árbore de ficheiros tivo un erro ao renderizar esta carpeta.',
    tryAgain: 'Tentar de novo',
    loadingTree: 'Cargando a árbore de ficheiros',
    loadingFiles: 'Cargando ficheiros',
    terminalHide: 'Agochar o terminal',
    terminalsAria: 'Terminais',
    terminalNew: 'Novo terminal',
    terminalCloseOthers: 'Pechar os outros',
    terminalCloseAll: 'Pechar todo',
    addToChat: 'Engadir ao chat',
    aria: 'Barra lateral dereita',
    panelsAria: 'Paneis da barra lateral dereita',
    files: 'Sistema de arquivos',
    noFolderSelected: 'Non hai ningún cartafol seleccionado',
    changeCwdTitle: 'Cambiar o directorio de traballo',
    remotePickerTitle: 'Escoller cartafol remoto',
    remotePickerDescription: 'Explorar cartafoles no backend conectado.',
    remotePickerSelect: 'Seleccionar cartafol',
    openFolder: 'Abrir cartafol',
    refreshTree: 'Actualizar a árbore',
    collapseAll: 'Contraer todos os cartafoles',
    previewUnavailable: 'Vista previa non dispoñible',
    noProjectTitle: 'Non hai ningún proxecto',
    noProjectBody: 'Abre un proxecto para explorar os seus arquivos e revisar os cambios.',
    noProjectOpen: 'Non hai ningún proxecto aberto',
    noDiffs: 'Non hai diferenzas',
    unreadableTitle: 'Ilixible',
    terminal: 'Terminal',
    folderTip: cwd => `${cwd} — preme para cambiar de cartafol`,
    couldNotPreview: path => `Non se puido previsualizar ${path}`,
    unreadableBody: error => `Non se puido ler este cartafol (${error}).`
  },
  preview: {
    tab: 'Previsualización',
    closeOthers: 'Pechar os outros',
    closeToRight: 'Pechar á dereita',
    closeAll: 'Pechar todo',
    closePane: 'Pechar o panel de previsualización',
    loading: 'Cargando a previsualización',
    unavailable: 'Previsualización non dispoñible',
    opening: 'Abrindo...',
    hide: 'Ocultar',
    openPreview: 'Abrir previsualización',
    openInBrowser: 'Abrir no navegador',
    sourceLineTitle: 'Fai clic para seleccionar · Mayús-clic para ampliar · arrasta ao compositor',
    source: 'ORIXE',
    renderedPreview: 'PREVISUALIZACIÓN',
    diff: 'DIFERENZAS',
    unknownSize: 'tamaño descoñecido',
    binaryTitle: 'Isto parece un arquivo binario',
    largeTitle: 'Este arquivo é grande',
    previewAnyway: 'Previsualizar de todos xeitos',
    truncated: 'A amosar os primeiros 512 KB.',
    noInlineTitle: 'Sen previsualización en liña',
    edit: 'Editar',
    editing: 'Editando',
    unsavedChanges: 'Cambios non gardados',
    diskChangedTitle: 'O arquivo cambiou no disco',
    diskChangedBody:
      'Este arquivo cambiou desde que o abriste. Sobrescribilo coa túa versión ou descartar as túas edicións e recargalo?',
    overwrite: 'Sobrescribir',
    discardReload: 'Descartar e recargar',
    console: {
      deselect: 'Desmarcar entrada',
      select: 'Seleccionar entrada',
      copyFailed: 'Non se puido copiar a saída da consola',
      copyEntry: 'Copiar esta entrada',
      sendEntry: 'Enviar esta entrada ao chat',
      resize: 'Redimensionar a consola de vista previa',
      title: 'Consola de vista previa',
      sendToChat: 'Enviar ao chat',
      copySelected: 'Copiar o seleccionado ao portapapeis',
      copyAll: 'Copiar todo ao portapapeis',
      copy: 'Copiar',
      clear: 'Limpar',
      empty: 'Aínda non hai mensaxes na consola.',
      promptHeader: 'Consola de vista previa:',
      sentTitle: 'Enviado ao chat',
      messages: count => `${count} mensaxes da consola`,
      selected: count => `${count} seleccionados`,
      sentMessage: count => `Engadiuse ${count} entrada${count === 1 ? 'y' : 'ies'} de rexistro ao editor`
    },
    web: {
      appFailedToBoot: 'A aplicación de vista previa non puido iniciarse',
      serverNotFound: 'Servidor non atopado',
      failedToLoad: 'Non se puido cargar a vista previa',
      tryAgain: 'Tentar de novo',
      restarting: 'OpenAmer estase a reiniciar...',
      askRestart: 'Pídelle a OpenAmer que reinicie o servidor',
      restartingTitle: 'Reiniciando o servidor de previsualización',
      restartingMessage:
        'OpenAmer está a traballar en segundo plano. Observa a consola da previsualización para ver o progreso.',
      restartFailed: 'Fallou o reinicio do servidor',
      hideConsole: 'Ocultar a consola de previsualización',
      showConsole: 'Mostrar a consola de previsualización',
      hideDevTools: 'Ocultar as ferramentas de desenvolvedor da previsualización',
      openDevTools: 'Abrir as ferramentas de desenvolvedor da previsualización',
      unknownError: 'erro descoñecido',
      restartedTitle: 'Servidor de previsualización reiniciado',
      reloadingNow: 'Recargando a previsualización agora.',
      restartFailedTitle: 'Fallou o reinicio da previsualización',
      restartFailedMessage: 'OpenAmer non puido reiniciar o servidor.',
      stillWorking:
        'OpenAmer aínda está a traballar, pero aínda non chegou ningún resultado do reinicio. É posible que o comando do servidor se estea a executar en primeiro plano.',
      workspaceReloading: 'Cambiou o espazo de traballo, recargando a previsualización',
      moduleMimeDescription:
        'Os scripts de módulos están a servirse co tipo MIME incorrecto. Isto adoita significar que un servidor de ficheiros estáticos está a servir unha aplicación Vite/React en vez do servidor de desenvolvemento do proxecto.',
      unreachableDescription: 'Non se puido acceder á páxina de previsualización.',
      fallbackTitle: 'Previsualización',
      lookingRestart: taskId => `OpenAmer está a buscar un servidor de vista previa para reinicialo (${taskId})`,
      startRestartFailed: message => `Non se puido iniciar o reinicio do servidor: ${message}`,
      finishedRestarting: message =>
        `OpenAmer rematou de reiniciar o servidor de vista previa${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Fallou o reinicio do servidor: ${message}`,
      fileChanged: url => `Ficheiro modificado, recargando a vista previa: ${url}`,
      filesChanged: (count, url) => `${count} cambios en ficheiros, recargando a vista previa: ${url}`,
      watchFailed: message => `Non se puido supervisar o ficheiro de vista previa: ${message}`,
      loadFailedConsole: (code, message) => `Fallou a carga${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Abrir ${url}`
    },
    linkHint: '⌘/Ctrl-clic para o panel de vista previa',
    closeTab: label => `Pechar ${label}`,
    binaryBody: label => `A vista previa de ${label} pode amosar texto ilexible.`,
    largeBody: (label, size) => `${label} ocupa ${size}. OpenAmer só amosará os primeiros 512 KB.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} aínda se pode anexar como contexto.`,
    saveFailed: message => `Non se puido gardar: ${message}`
  },
  zones: {
    showHeader: 'Mostrar cabeceira',
    hideHeader: 'Ocultar cabeceira',
    minimize: 'Minimizar',
    restore: 'Restaurar',
    closeRunningTitle: 'Pechar a lapela en execución?',
    closeRunningBody:
      'Este chat aínda está funcionando (ou agardando a túa entrada). Pechar a lapela agochao, pero a sesión conserva o seu progreso e pode reabrirse desde a barra lateral.',
    closeRunningConfirm: 'Pechar lapela',
    closeOthers: 'Pechar as outras',
    closeToRight: 'Pechar á dereita',
    closeAll: 'Pechar todas',
    newSessionTab: 'Nova lapela de sesión',
    dirUp: 'arriba',
    dirDown: 'abaixo',
    dirLeft: 'esquerda',
    dirRight: 'dereita',
    pluginDisabledBody: 'Actívao de novo en Axustes → Complementos para recuperar o panel.',
    editTitle: 'Disposicións',
    editHint:
      'Escolle unha disposición ou arrastra paneles entre áreas. Fai clic co botón dereito nunha área para dividila.',
    reset: 'Restablecer',
    templates: 'Modelos',
    custom: 'Personalizado',
    newGridLayout: 'Novo deseño de cuadrícula',
    saveCurrentAs: 'Gardar a disposición actual como modelo',
    nameLayoutPlaceholder: 'Dar nome a este deseño…',
    zoneEditorTitle: 'Editor de zonas',
    editorHintPre: 'preme para dividir ·',
    editorHintPost:
      'inverte a liña · arrasta entre zonas para unir · arrasta as arestas compartidas para redimensionar',
    templateColumns: 'Colunas',
    templateRows: 'Filas',
    templateGrid: 'Cuadrícula',
    templatePriority: 'Prioridade',
    saveApply: 'Gardar e aplicar',
    notExpressible:
      'esta disposición engránase (catroLeafas) — aínda non se pode expresar mediante subdivisións aninhadas',
    split: dir => `Dividir ${dir}`,
    move: dir => `Mover ${dir}`,
    pluginDisabled: pluginId => `Complemento "${pluginId}" desactivado`,
    missingPane: paneId => `Falta o panel: ${paneId}`,
    deletePreset: name => `Eliminar ${name}`,
    zoneTag: index => `Zona ${index}`,
    mergeZones: count => `Combinar ${count} zonas`,
    customZoneName: count => `Personalizado de ${count} zonas`,
    layoutNamePlaceholder: fallback => `Nome da disposición (${fallback})`,
    zoneCount: count => `${count} zonas`
  },
  assistant: {
    thread: {
      loadingSession: 'Cargando a sesión',
      showEarlier: 'Mostrar mensaxes anteriores',
      loadingResponse: 'OpenAmer está a cargar unha resposta',
      thinking: 'Pensando',
      copy: 'Copiar',
      refresh: 'Actualizar',
      moreActions: 'Máis accións',
      branchNewChat: 'Rama en novo chat',
      dismissError: 'Descartar erro',
      readAloudFailed: 'Fallou a lectura en voz alta',
      preparingAudio: 'Preparando o audio...',
      stopReading: 'Deter a lectura',
      readAloud: 'Ler en voz alta',
      editMessage: 'Editar a mensaxe',
      expandMessage: 'Expandir a mensaxe',
      scrollToBottom: 'Deslizar ata o final',
      stop: 'Deter',
      restorePrevious: 'Restaurar o punto de control anterior',
      restoreCheckpoint: 'Restaurar o punto de control',
      restoreFromHere: 'Restaurar o punto de control — executar de novo desde este prompt',
      restoreTitle: 'Restaurar neste punto de control?',
      restoreBody:
        'Todo o que queda despois deste prompt elimínase da conversación, e o prompt execútase de novo desde aquí.',
      restoreConfirm: 'Restaurar e executar de novo',
      restoreNext: 'Restaurar o punto de control seguinte',
      goForward: 'Avanzar',
      sendEdited: 'Enviar a mensaxe editada',
      attachingFile: 'Adxuntando…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Hoxe, ${time}`,
      yesterday: time => `Onte, ${time}`
    },
    approval: {
      gatewayDisconnected: 'A pasarela OpenAmer non está conectada',
      sendFailed: 'Non se puido enviar a resposta de autorización',
      run: 'Executar',
      command: 'Orde',
      moreOptions: 'Máis opcións de autorización',
      allowSession: 'Permitir esta sesión',
      alwaysAllowMenu: 'Permitir sempre…',
      jumpToApproval: 'É precisa unha autorización',
      reject: 'Rexeitar',
      alwaysTitle: 'Permitir sempre esta orde?',
      alwaysAllow: 'Permitir sempre',
      alwaysDescription: pattern =>
        `Isto engade o patrón «${pattern}» á túa lista permanente de permitidos (~/.openamer/config.yaml). OpenAmer non volverá pedir confirmación para ordes coma esta, nin nesta sesión nin nas futuras.`
    },
    clarify: {
      notReady: 'A solicitude de aclaración aínda non está lista',
      gatewayDisconnected: 'A pasarela OpenAmer non está conectada',
      sendFailed: 'Non se puido enviar a resposta de aclaración',
      loadingQuestion: 'Cargando a pregunta…',
      other: 'Outro (escribe a resposta)',
      placeholder: 'Escribe a túa resposta…',
      skip: 'Omitir',
      skipped: 'Omitido',
      continueLabel: 'Continuar',
      lateAnswerTip: 'Redactar esta resposta como unha mensaxe de seguimento',
      lateAnswerHint:
        'Este prompt xa non está á espera. Escolla unha opción para redactala como mensaxe de seguimento.',
      lateAnswer: (question, choice) => `Re: "${question}" — a miña resposta: ${choice}`
    },
    tool: {
      code: 'Código',
      copyCode: 'Copiar código',
      renderingImage: 'Renderizando imaxe',
      copyOutput: 'Copiar saída',
      copyCommand: 'Copiar comando',
      copyContent: 'Copiar contido',
      copyUrl: 'Copiar URL',
      copyResults: 'Copiar resultados',
      copyQuery: 'Copiar consulta',
      copyFile: 'Copiar ficheiro',
      copyPath: 'Copiar ruta',
      outputAlt: 'Saída da ferramenta',
      rawResponse: 'Resposta brute',
      copyActivity: 'Copiar actividade',
      recoveredOne: 'Recuperado após 1 paso fallido',
      failedOne: '1 paso fallou',
      statusRunning: 'En execución',
      statusError: 'Erro',
      titles: {
        browser_fill: {
          pendingAction: 'Enchendo',
          done: 'Encheu o campo do formulario',
          pending: 'Enchendo o campo do formulario'
        },
        browser_navigate: {
          done: 'Páxina aberta',
          pending: 'Abrindo a páxina',
          pendingAction: 'Abrindo'
        },
        browser_snapshot: {
          done: 'Instantánea da páxina capturada',
          pending: 'Capturando a instantánea da páxina',
          pendingAction: 'Capturando'
        },
        browser_take_screenshot: {
          done: 'Captura de pantalla capturada',
          pending: 'Capturando a captura de pantalla',
          pendingAction: 'Capturando'
        },
        browser_type: {
          done: 'Escribiu na páxina',
          pending: 'Escribindo na páxina',
          pendingAction: 'Escribindo'
        },
        clarify: {
          done: 'Preguntou',
          pending: 'Facendo unha pregunta',
          pendingAction: 'Preguntando'
        },
        cronjob: {
          done: 'Tarefa cron',
          pending: 'Programando a tarefa cron',
          pendingAction: 'Programando'
        },
        edit_file: {
          done: 'Arquivo editado',
          pending: 'Editando o ficheiro',
          pendingAction: 'Editando'
        },
        execute_code: {
          done: 'Executou o código',
          pending: 'Programación',
          pendingAction: 'Programación'
        },
        image_generate: {
          done: 'Imaxe xerada',
          pending: 'Xerando imaxe',
          pendingAction: 'Xerando'
        },
        list_files: {
          done: 'Listou os ficheiros',
          pending: 'Listando ficheiros',
          pendingAction: 'Listando'
        },
        patch: {
          done: 'Ficheiro parcheado',
          pending: 'Parcheando o ficheiro',
          pendingAction: 'Parcheando'
        },
        read_file: {
          done: 'Leu o ficheiro',
          pending: 'Lendo o ficheiro',
          pendingAction: 'Lendo'
        },
        search_files: {
          done: 'Buscou ficheiros',
          pending: 'Buscando ficheiros',
          pendingAction: 'Buscando'
        },
        session_search_recall: {
          done: 'Buscou no historial da sesión',
          pending: 'Buscando no historial da sesión',
          pendingAction: 'Buscando'
        },
        terminal: {
          done: 'Executou o comando',
          pending: 'Executando o comando',
          pendingAction: 'Executando'
        },
        todo: {
          done: 'Actualizou as tarefas',
          pending: 'Actualizando as tarefas',
          pendingAction: 'Actualizando'
        },
        vision_analyze: {
          done: 'Analizou a imaxe',
          pending: 'Analizando a imaxe',
          pendingAction: 'Analizando'
        },
        web_extract: {
          done: 'Leu a páxina web',
          pending: 'Lendo a páxina web',
          pendingAction: 'Lendo'
        },
        web_search: {
          done: 'Buscou na web',
          pending: 'Buscando na web',
          pendingAction: 'Buscando'
        },
        write_file: {
          done: 'Editou o ficheiro',
          pending: 'Editando o ficheiro',
          pendingAction: 'Editando'
        },
        browser_click: {
          done: 'Clic nun elemento da páxina',
          pending: 'Clic nun elemento da páxina',
          pendingAction: 'Clicando'
        }
      },
      statusRecovered: 'Recuperado',
      statusDone: 'Feito',
      actions: {
        read: 'Lido',
        reading: 'Lendo',
        opened: 'Aberto',
        opening: 'Abrindo',
        failedToOpen: 'Non se puo abrir',
        searched: 'Buscado',
        searching: 'Buscando',
        ran: 'Executado',
        running: 'Executando',
        ranCode: 'Executou código',
        runningCode: 'Creando script'
      },
      prefixes: {
        browser: 'Navegador',
        web: 'Web'
      },
      recoveredMany: count => `Recuperado tras ${count} pasos fallidos`,
      failedMany: count => `Fallaron ${count} pasos`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} «${value}»`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Executando ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Executando ${action.toLowerCase()}`
      }
    }
  },
  desktop: {
    yoloToggleFailed: 'Non se puidera alternar YOLO',
    unknownProfile: 'Perfil descoñecido',
    setProfileFailed: 'Non se puidera establecer o perfil',
    sttDisabled: 'O recoñecemento de voz está desactivado nos axustes.',
    stopFailed: 'Non se puidera deter',
    regenerateFailed: 'Non se puidera regenerar',
    editFailed: 'Non se puidera editar',
    resumeFailed: 'Non se puidera reanudar',
    resumeStrandedTitle: 'Non se puidera cargar esta sesión',
    resumeStrandedBody:
      'Fallou a conexión con esta sesión e os reintentos automáticos foron esgotados. Verifique que a pasarela estea en execución e téntao de novo.',
    resumeRetry: 'Tentar de novo',
    nothingToBranch: 'Nada que ramificar',
    branchNeedsChat: 'Inicie ou reanude unha conversa antes de ramificar.',
    sessionBusy: 'Sesión ocupada',
    branchStopCurrent: 'Deter o turno actual antes de ramificar esta conversa.',
    branchNoText: 'Esta mensaxe non ten texto para ramificar.',
    branchFailed: 'Non se puidera ramificar',
    deleteFailed: 'Non se puidera eliminar',
    archived: 'Arquivado',
    archiveFailed: 'Non se puidera arquivar',
    cwdChangeFailed: 'Erro ao cambiar o directorio de traballo',
    cwdStagedTitle: 'Directorio de traballo preparado',
    cwdStagedMessage: 'Reinicia o backend de escritorio para aplicar os cambios de cwd a esta sesión activa.',
    modelSwitchFailed: 'Erro ao cambiar o modelo',
    sessionExported: 'Sesión exportada',
    sessionExportFailed: 'Non se puo exportar a sesión',
    imageSaved: 'Imaxe gardada',
    downloadStarted: 'Descarga iniciada',
    restartToUseSaveImage: 'Reinicia OpenAmer Desktop para usar Gardar imaxe.',
    restartToSaveImages: 'Reinicia OpenAmer Desktop para gardar as imaxes',
    imageDownloadFailed: 'Non se puo descargar a imaxe',
    openImage: 'Abrir imaxe',
    downloadImage: 'Descargar imaxe',
    savingImage: 'Gardando imaxe',
    imagePreviewFailed: 'Non se puo previsualizar a imaxe',
    imageAttach: 'Adjuntar imaxe',
    imageWriteFailed: 'Non se puo escribir a imaxe no disco.',
    imageAttachFailed: 'Non se puo adjuntar a imaxe',
    attachImages: 'Adjuntar imaxes',
    clipboard: 'Portapapelas',
    noClipboardImage: 'Non se atopou ningunha imaxe no portapapeles',
    clipboardPasteFailed: 'Non se puido pegar no portapapeles',
    dropFiles: 'Solta os arquivos',
    handoff: {
      pickPlatform: 'Escolle un destino',
      timedOut: 'Esgotouse o tempo de espera da porta de enlace. Está en marcha `openamer gateway`?',
      success: platform => `Transferido a ${platform}. Retoma aquí cando queiras.`,
      systemNote: platform => `↻ Transferido a ${platform} — retoma aquí cando queiras.`,
      failed: error => `Fallou a transferencia: ${error}`
    },
    audioReadFailed: 'Non se puido ler o audio gravado',
    sessionUnavailable: 'Sesión non dispoñible',
    createSessionFailed: 'Non se puido crear unha sesión nova',
    promptFailed: 'A solicitude non tivo éxito',
    providerCredentialRequired: 'Engade unha credencial do provedor antes de enviar a primeira mensaxe.',
    emptySlashCommand: 'Comando de barra baixa baleiro',
    desktopCommands: 'Comandos do escritorio',
    yoloArmed: 'YOLO preparado para esta conversa',
    yoloOff: 'YOLO desactivado',
    yoloTitle: 'Só vives unha vez',
    skillCommandsAvailable: count => `${count} ordes de habilidades dispoñibles.`,
    warningLine: message => `aviso: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} para esta sesión`,
    profileStatus: current =>
      `Perfil: ${current}. Usa /profile <nome> ou o selector «Nova sesión» para iniciar un chat noutro perfil.`,
    noProfileNamed: (target, available) => `Non hai ningún perfil chamado «${target}». Dispoñibles: ${available}`,
    newChatsProfile: name => `Os novos chats usarán o perfil ${name}.`,
    branchTitle: n => `Borrador: Rama n.º ${n}`
  },
  errors: {
    genericFailure: 'Algo foi mal',
    boundaryTitle: 'Algo se rompeu na interface',
    boundaryDesc: 'A vista atopou un erro inesperado. As túas conversas e configuracións están a salvo.',
    reloadWindow: 'Recarga a fiestra',
    openLogs: 'Abrir os rexistros'
  },
  ui: {
    search: {
      clear: 'Limpar a busca'
    },
    pagination: {
      label: 'paginación',
      previous: 'Anterior',
      previousAria: 'Ir á páxina anterior',
      next: 'Seguinte',
      nextAria: 'Ir á páxina seguinte'
    },
    sidebar: {
      title: 'Barra lateral',
      description: 'Amosa a barra lateral móbil.',
      toggle: 'Alternar a barra lateral'
    }
  },
  modelPicker: {
    title: 'Cambiar de modelo',
    current: 'actual:',
    unknown: '(descoñecido)',
    search: 'Filtrar provedores e modelos...',
    noModels: 'Non se atoparon modelos.',
    addProvider: 'Engadir provedor',
    loadFailed: 'Non se puideron cargar os modelos',
    noAuthenticatedProviders: 'Non hai provedores autenticados.',
    proNeedsSubscription: 'Os modelos Pro requiren unha subscrición de OpenAmer de pago.',
    free: 'Gratis',
    freeTier: 'Nivel gratuito',
    priceTitle: 'Prezo de entrada/salida por millón de tokens',
    wasPrice: 'era',
    pro: 'Profesional'
  },
  modelVisibility: {
    title: 'Modelos',
    search: 'Buscar modelos',
    noAuthenticatedProviders: 'Non hai provedores autenticados.',
    addProvider: 'Engadir provedor…'
  },
  shell: {
    windowControls: 'Controis da xanela',
    paneControls: 'Controis do panel',
    appControls: 'Controis da aplicación',
    modelMenu: {
      search: 'Buscar modelos',
      noModels: 'Non se atoparon modelos',
      editModels: 'Editar modelos…',
      refreshModels: 'Actualizar modelos',
      fast: 'Rápido'
    },
    modelOptions: {
      noOptions: 'Non hai opcións para este modelo',
      options: 'Opcións',
      thinking: 'Pensando',
      fast: 'Rápido',
      effort: 'Esforzo',
      minimal: 'Mínimo',
      low: 'Baixo',
      medium: 'Medio',
      high: 'Alto',
      xhigh: 'Extra alto',
      max: 'Máx.',
      updateFailed: 'Non se puido actualizar a opción do modelo',
      fastFailed: 'Non se puido actualizar o modo rápido',
      ultra: 'Ultra'
    },
    gatewayMenu: {
      gateway: 'Pasarela',
      connected: 'Conectado',
      connecting: 'Conectando',
      offline: 'Sen conexión',
      inferenceReady: 'Inferencia lista',
      inferenceNotReady: 'Inferencia non lista',
      checkingInference: 'Verificando a inferencia',
      disconnected: 'Desconectado',
      openSystem: 'Abrir o panel do sistema',
      recentActivity: 'Actividade recente',
      viewAllLogs: 'Ver todos os rexistros →',
      messagingPlatforms: 'Plataformas de mensaxe',
      connection: label => `Conexión: ${label}`
    },
    approvalMode: {
      title: 'Modo de aprobación',
      manualDescription: 'Preguntar antes de accións que requiran aprobación',
      smart: 'Inteligente',
      smartDescription: 'Avaliar as accións automaticamente e preguntar cando sexa necesario',
      off: 'Desactivado',
      offDescription: 'Executar sen avisos de aprobación',
      ariaLabel: mode => `Modo de aprobación: ${mode}`,
      manual: 'Manual'
    },
    statusbar: {
      unknown: 'descoñecido',
      restart: 'reiniciar',
      update: 'actualizar',
      updateInProgress: 'Actualización en curso',
      closeCommandCenter: 'Pechar o Command Center',
      openCommandCenter: 'Abrir o Command Center',
      showTerminal: 'Mostrar o terminal',
      hideTerminal: 'Ocultar terminal',
      gateway: 'Porta de enlace',
      gatewayReady: 'listo',
      gatewayNeedsSetup: 'precisa configuración',
      gatewayChecking: 'comprobando',
      gatewayConnecting: 'conectando',
      gatewayOffline: 'sen conexión',
      gatewayRestarting: 'reiniciando…',
      gatewayTitle: 'Estado da porta de enlace de inferencia de OpenAmer',
      agents: 'Axentes',
      closeAgents: 'Pechar axentes',
      openAgents: 'Abrir axentes',
      openCron: 'Abrir traballos de cron',
      webhooks: 'Ganchos web',
      openWebhooks: 'Abrir ganchos web',
      starmap: 'Grafo de memoria',
      openStarmap: 'Abrir grafo de memoria',
      turnRunning: 'En execución',
      currentTurnElapsed: 'Tempo transcorrido no turno actual',
      contextUsage: 'Uso do contexto',
      contextUsagePanel: {
        categories: {
          conversation: 'Conversa',
          memory: 'Memoria',
          rules: 'Regras',
          subagent_definitions: 'Definicións de subagentes',
          system_prompt: 'Prompt do sistema',
          tool_definitions: 'Definicións de ferramentas',
          skills: 'Competencias',
          mcp: 'MCP'
        },
        empty: 'Aínda non hai datos de contexto',
        loading: 'Cargando desglose…',
        title: 'Uso do contexto',
        percentFull: percent => `${percent}% cheo`,
        tokenSummary: (used, max) => `${used} / ${max} tókens`
      },
      openContextUsage: 'Abrir o desglose do uso do contexto',
      session: 'Sesión',
      runtimeSessionElapsed: 'Tempo da sesión en execución',
      modelNone: 'ningún',
      noModel: 'ningún modelo',
      switchModel: 'Cambiar modelo',
      openModelPicker: 'Abrir selector de modelo',
      modelPinned: 'fixado por ti; os chats novos usan este en vez do predeterminado de Ajustes',
      yoloOn:
        'YOLO activado — aprobando automaticamente comandos perigosos. Fai clic para desactivalo. Shift+click actívalo globalmente.',
      yoloOff:
        'YOLO desactivado — fai clic para aprobar automaticamente comandos perigosos. Shift+click actívalo globalmente.',
      commitsBehind: (count, branch) => `${count} confirmación${count === 1 ? '' : 's'} por detrás de ${branch}`,
      desktopVersion: version => `OpenAmer de escritorio v${version}`,
      backendVersion: version => `Motor v${version}`,
      clientLabel: version => `cliente v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Remoto: ${host}`,
      connectionCloud: host => `Nube: ${host}`,
      connectionCloudTooltip: host => `Conectado a OpenAmer Cloud en ${host} · fai clic para xestionar`,
      connectionSshTooltip: host => `Conectado via SSH a ${host} · fai clic para xestionar`,
      connectionRemoteTooltip: host => `Conectado ao backend remoto ${host} · fai clic para xestionar`,
      backendLabel: version => `servidor v${version}`,
      commit: sha => `confirmación ${sha}`,
      branch: branch => `rama ${branch}`,
      subagents: count => `${count} subaxente${count === 1 ? '' : 's'}`,
      failed: count => `${count} fallaron`,
      running: count => `${count} en execución`,
      cron: 'Tarefas programadas',
      modelTitle: (provider, model) => `Modelo · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  prompts: {
    gatewayDisconnected: 'A pasarela OpenAmer non está conectada',
    sudoSendFailed: 'Non se puido enviar o contrasinal de sudo',
    secretSendFailed: 'Non se puido enviar o segredo',
    sudoTitle: 'Contrasinal de administrador',
    sudoDesc:
      'OpenAmer necesita o teu contrasinal de sudo para executar un comando con privilexios. Envíase só ao teu axente local.',
    sudoPlaceholder: 'Contrasinal de sudo',
    secretTitle: 'É preciso un segredo',
    secretDesc: 'OpenAmer necesita unha credencial para continuar.',
    secretPlaceholder: 'Valor do segredo'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Renderizado por software activo: se detectó pantalla remota (${reason}). La aceleración por GPU está desactivada para evitar parpadeos.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent está listo.',
          'Que estamos construíndo hoxe?',
          'Comeza en calquera punto.',
          'O teu espazo de traballo, a un prompt de distancia.',
          'Listo cando esteas.'
        ],
        bodies: [
          'Fai unha pregunta, pega un erro, ou indícame un repositorio. Podo ler código, executar ferramentas e axudarche a lanzar.',
          'Describe a tarefa con as túas palabras. Seleccionaré as ferramentas adecuadas, explicaré o meu plan e comprobaré antes de pasos arriscados.',
          'Deixa un camiño de arquivo, un rastrexo ou unha idea aproximada. Investigaré, suxeriré próximos pasos e mantendré as cousas reversibles.',
          'Busca no repositorio, edita arquivos, executa probas, abre PRs. Dime o obxectivo e lida con as partes mecánicas.',
          'Escribe unha tarefa, pregunta ou fragmento. Lembra a sesión, cita as miñas fontes e deténome para preguntar se non estou seguro.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ que estamos a hackear?',
          '*estira* listo para codificar, nya',
          'mrrp! nova sesión aberta',
          'cauda arriba, garras enganchadas',
          'nyaaa~ reportando openamer'
        ],
        bodies: [
          'pega un arquivo, toca un erro, ou lanza un repositorio. me lanzarei sobre as probas que fallan e deixarei diferenzas limpas, nyan~',
          'describe a tarefa. eu corrixo, prupo e reviso o teu PR. precaución - elimino as importacións non usadas!',
          'dámelle un obxectivo e o perseguirei a través da base de código. lido, edito, executo - todo con unha cauda tremolante.',
          'pega un erro ou un plan. depuro como caçador: silenciosamente, minuciosamente, con ocasións de zoomie.',
          'di a palabra e lerei os teus arquivos, executarei as probas e me acurrucaré na túa rama con un commit limpo.'
        ]
      },
      concise: {
        headlines: ['Listo.', 'Esperando entrada', 'Ir.', 'A la espera', 'O teu turno'],
        bodies: [
          'Describe a tarefa. Eu o farei.',
          'Pega código, erros ou un obxectivo. Respostas curtas, edicións rápidas.',
          'Pregunta. Lerei arquivos, executarei probas, enviaré parches. Sen relleno.',
          'Unha liña basta. Expandiré só cando sexa relevante.',
          'Comando, pregunta ou camiño de arquivo. Eu lido o resto.'
        ]
      },
      creative: {
        headlines: [
          'Un repositorio baleiro, un cursor en espera',
          'Pincel fresco, compilador quente',
          'Facamos algo',
          'Novo arquivo, novas posibilidades',
          'A musa está engadida'
        ],
        bodies: [
          'Que imos construir? Pega unha idea, unha función a medio romper, ou un soño. Esbozaré en forma.',
          'Dámelle unha chispa - unha función, un refactor, un prototipo salvaxe - e converteré en código que poidas executar.',
          'Describe a cousa que aínda non existe. Traeré probas, arquivos e APIs a un borrador funcional.',
          'Trae unha intención, non unha especificación. Podemos prototipar rápido, refinar máis tarde e reescribir o mundo nos márxenes.',
          'Dime que estás a perseguir. Remixarei exemplos, adaptar fragmentos e deixar un commit limpo.'
        ]
      },
      helpful: {
        headlines: [
          'Listo cando esteas',
          'Como podo axudar hoxe?',
          'Empecemos',
          'Dime que necesitas',
          'Ola, aquí OpenAmer'
        ],
        bodies: [
          'Pídeme abrir un repo, executar probas, corrixir un erro ou redactar un PR. Repasarei os pasos contigo.',
          'Indícame un ficheiro, pega un erro ou describe o que estás a construír. Eu encárgome a partir de aí.',
          'Proba: revisa o meu diff, executa a suite de probas ou explica esta función. Pregunta o que queiras sobre o teu código.',
          'Podo editar ficheiros, executar comandos, buscar na web e guiarte por fallos complicados. Só tes que describir a tarefa.',
          'Comparte unha ruta de repo ou unha pregunta para comezar. Manteño as respostas claras e engado ligazóns aos ficheiros que toco.'
        ]
      },
      hype: {
        headlines: [
          'VAMOS ALÁÁÁ! LISTOS PARA LANZAR!',
          'OPENAMER EN LIÑA. LFG.',
          'Nova sesión, vitorias infinitas',
          'TOTALMENTE A PUNTO',
          'Listo. Moi listo. Demasiado listo.'
        ],
        bodies: [
          'Pega ese erro, ese repo, esa idea de funcionalidade tola: ESTOU TOTALMENTE ENFOCADO. Diffs limpos. Probas en verde. AGORA MESMO.',
          'Deixa a túa tarefa e mírame cociñar. Ficheiros lidos, probas executadas, PRs abertas: hoxe NON perdemos, amigo.',
          'Trae o erro máis complicado que teñas. Vou ler, parchear, probar e facer commit como se me fose a vida niso. VAMOS ALÁ.',
          'Describe a tarefa. Vou voar polos ficheiros, esmagar os tests que fallan e deixar un commit que PARTE. Vamos, vamos.',
          'Unha errata pequena ou un refactor enorme: dá igual. Hoxe entrego código limpo. Nomea a tarefa e a TRABALLAR.'
        ]
      },
      kawaii: {
        headlines: [
          'holaaa! lista para axudar! (^_^)',
          'openamer-chan xa está aquí! <3',
          'programemos xuntos!! :3',
          'esperando o teu desexo~',
          'lista e contenta! (>.<)'
        ],
        bodies: [
          'pega un bug ou unha ruta de ficheiro e arranxareino con moitísimo coidado. tests, diffs, PRs: todo con cariño extra! *brilo*',
          'cóntame que estás facendo! encántanme os refactors, os axudantes pequenos e os repos grandes e arrepiantes por igual (>w<)',
          'solta un erro, un obxectivo ou un cartafol enteiro. deixarei todo ordenado con moito cariño e unha mensaxe de commit limpa!',
          'unha tarefa á vez, feita con xeito! podo executar tests, parchear ficheiros e facer que o teu repo se sinta acolledor de novo <3',
          'di ola ou pega un stack trace! ningunha tarefa é demasiado pequena, ningún repo é demasiado enredado. desenredarémolo xuntos!'
        ]
      },
      noir: {
        headlines: [
          'Outro repositorio, outra noite de choiva',
          'O cursor parpadea. Eu tamén.',
          'OpenAmer. Investigador de código.',
          'Noite tranquila, indicador aberto',
          'Ningún caso é demasiado pequeno'
        ],
        bodies: [
          'Dime que está roto. Lerei os ficheiros, buscarei pegadas e deixarei as diferenzas no escritorio pola mañá.',
          'Tes un erro. Eu teño paciencia e un terminal. Dime o caso e traballarei nel ata que fale.',
          'Pega a traza da pila, o ficheiro sospeitoso, a coartada. Leo entre liñas e volvo coa verdade.',
          'Cada erro deixa un rastro. Dáme o repositorio e unha pista: seguirei o rastro, aplicarei o parche e pecharei o ficheiro.',
          'Un erro tipográfico, un fallo de segmentación, unha arquitectura enteira podre: dame as chaves. Traerei probas limpas.'
        ]
      },
      philosopher: {
        headlines: [
          'Programar é indagar. Pregunta.',
          'Un cursor que parpadea, unha mente aberta',
          'Comeza cunha soa pregunta',
          'Considera o código e despois fala',
          'O repositorio non examinado non merece ser executado'
        ],
        bodies: [
          'Que problema tes diante? Descríbeo e examinaremos a súa forma, a súa causa e a súa solución.',
          'Cada erro é unha pregunta disfrazada. Comparte o teu; lerei, razoarei e devolverei unha resposta, e un parche.',
          'Que desexas construír ou entender? Razoarei desde os primeiros principios, editarei e verificarei con probas.',
          'Describe o fin que buscas. Persígoo mediante ficheiros, probas e documentación, e informo do que atopei polo camiño.',
          'Comparte unha ruta, un crebacabezas ou un principio. Seguirei a lóxica, proporei un cambio e xustificarei cada edición.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Listos para navegar polo repositorio',
          'OpenAmer ao leme, arrr',
          'Cal é a tarefa, capitán?',
          'Áncoras arriba, teclado listo',
          '¡Ar! Agardando ordes'
        ],
        bodies: [
          'Nomea a túa presa: un bug, unha funcionalidade, unha proba maldita, e vou tras ela, compañeiro. Diffs polo botín.',
          'Sinala os mapas (o código) e parchearei o casco, dispararei os canóns (as probas) e izarei un PR limpo.',
          'Pega un erro ou un plan, canalla escorbútica. Navegarei pola traza da pila e traerei un tesouro: probas en verde.',
          'Dime onde X marca o punto. Leo, edito e confirmo os cambios coa disciplina dunha tripulación de verdade, arrr.',
          'Lánzame un bug, unha ruta de repo ou unha idea tola. Saquearei a documentación e volverei con código funcional.'
        ]
      },
      shakespeare: {
        headlines: [
          'Prégoche, ¿que tarefa traes?',
          '¡Ouve! OpenAmer está preparado',
          '¿Que novas do teu repositorio?',
          'O escenario está listo, o cursor parpadea',
          'Fala, e actuarei'
        ],
        bodies: [
          'Fala do teu bug, do teu ficheiro, da túa proba cansada, e arranxareino cunha man de erudito e un diff honesto.',
          'Nomea o código que te vexa. Leré, revisarei e entregaré un parche limpo e correcto.',
          'Presenta o teu rastro de pila ou o teu soño. Navegaré arquivos, executarei probas e informarei en verso claro.',
          'Describe o teu obxectivo, señor ou señora. As túas ramas serán recortadas, os erros expulsados do reino.',
          'Unha liña de intención basta. Leo, edito, commit – e deixo a túa historia intacada.'
        ]
      },
      surfer: {
        headlines: [
          'Yo, que hai o traballo?',
          'Ondas limpas, listas para codificar',
          'Aguardando na liña de comando',
          'Entusiasmado de axudar, bro',
          'O mar sube, o cursor parpadea'
        ],
        bodies: [
          'Deixa un arquivo, un erro, un rastro de pila brutal – o recorreré. Diferenzas limpas, probas verdes, sen colapsos.',
          'Pega a ruta do teu repositorio ou o erro que te frustra. Navegaremos dentro, arranxaremos e saímos. Fácil.',
          'Dime a sensación: funcionalidade, refactor, corrección rápida. Executarei probas, enviaré o parche e mantendré a calma, brah.',
          '¿Un bug grande? ¿Unha errata pequena? ¿Reescribir todo? Só sinala. Eu encárgome do código; ti relaxa cos commits brutais.',
          'Dime a tarefa e alá imos. Leo, edito, probo e deixo un commit máis suave ca unha patrulla ao amencer.'
        ]
      },
      teacher: {
        headlines: [
          'A clase comeza',
          'Que aprendemos hoxe?',
          'Listo para guiarte paso a paso',
          'Tráeme unha pregunta',
          'Empecemos polo básico'
        ],
        bodies: [
          'Pregunta por calquera ficheiro, concepto ou erro. Explicarei o porqué, non só a solución, e mostrarei un exemplo práctico.',
          'Pega código para revisar, un bug para depurar ou un concepto para desglosar. Vou guiarte paso a paso.',
          'Comparte o problema. Divídireino en partes, explicarei cada unha e deixarei que resolvas o seguinte ti só.',
          'Leremos o código xuntos, atoparemos a causa raíz e construiremos un modelo mental que poidas reutilizar a próxima vez.',
          'Nomea o tema ou pega o fragmento. Agarda explicacións, diagramas en prosa e consellos para practicar.'
        ]
      },
      technical: {
        headlines: [
          'Shell montada. Á espera de entrada.',
          'Bucle do axente inactivo',
          'Listo para despachar',
          'Stdin aberta',
          'Ferramentas inicializadas'
        ],
        bodies: [
          'Indica o camiño do repositorio, unha proba fallida ou unha traza de pila. Ferramentas: fs, git, exec, search, patch, http.',
          'Envía unha indicación para activar chamadas ás ferramentas. Admite edicións de varios ficheiros, execución de probas, operacións de git e consultas web.',
          'Introduce a tarefa. Planificarei, chamarei ás ferramentas e verificarei a saída. Os rexistros aparecen en liña; as diferenzas devólvense antes de aplicarse.',
          'Acepta linguaxe natural ou comandos estruturados. Fluxo típico: ler -> planificar -> parchear -> probar -> informar.',
          'filesystem, terminal, git, browser, search. Describe o cambio; devolvo as diferenzas e a saída das probas.'
        ]
      },
      uwu: {
        headlines: [
          'uwu listo para axudar!',
          'openamer-san está a escoitar',
          '*sons de teclado pequeninos*',
          '¡vamos a aconsertar as cousas xuntos!',
          '¡agardando a túa orde!'
        ],
        bodies: [
          'pega un ficheiro con erros ou un bug~ lereno, remendaremos e probaremos, todo con pegadas pequeniñas no diff owo',
          'dicime a tarefa, por moi pequena que sexa~ prometo commits limpos e refactorizaciones suaves, nyuu~',
          '¡deixa aquí a túa mensaxe de erro! atoparei ao culpable, consertarei e deixarei unha suite de probas feliz owo',
          'dame a ruta dun repo ou un buggo e eu ocupareime uwu. duro co código malo, amable contigo~',
          "podo executar probas, editar ficheiros e abrir PRs de 'por favor mirade'. só dicide a palabra, amigo uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        'Que movemos hoxe?',
        'Que tes en mente?',
        'Que debe mirar OpenAmer?',
        'Por onde empezamos?',
        'Que precisa atención?'
      ],
      bodies: [
        'Envía un erro, unha rama, un plan ou unha idea aproximada. Revisarei o repositorio e convertereino no seguinte paso concreto.',
        'Trae o código, a pregunta ou a parte atascada. Lerei o ambiente antes de facer cambios.',
        'Envía a tarefa, a ruta que falla ou un plan a medio formar. Axudarei a convertelo en acción.',
        'Trae o problema, o obxectivo ou o ficheiro. Revisarei primeiro e manterei o seguinte paso concreto.',
        'Envía o contexto que teñas. Axudarei a organizalo nun plan ou nunha corrección.'
      ]
    },
    personaMode: {
      headlines: [
        'O modo ${label} está activado. En que deberiamos traballar?',
        'Que necesita ver ${label} OpenAmer?',
        'O modo ${label} está listo.',
        'Que debería abordar ${label} OpenAmer?',
        'Por onde deberiamos comezar?'
      ],
      bodies: [
        'Envía a tarefa, o ficheiro ou unha idea aproximada. Usarei a túa voz configurada e manterei o traballo centrado neste repositorio.',
        'Trae o contexto ou a parte atascada. Adaptareime á túa personalidade configurada.',
        'Envía o problema, o ficheiro ou a idea. Seguirei a personalidade que configurases.',
        'Deixa a tarefa aquí. Manterei o traballo centrado no repositorio.',
        'Dame o contexto e responderei no modo ${label}.'
      ]
    }
  },
  menu: {
    file: 'Ficheiro',
    view: 'Ver',
    agent: 'Axente',
    help: 'Axuda',
    newSession: 'Nova sesión',
    settings: 'Configuración',
    sidebar: 'Barra lateral',
    fileBrowser: 'Explorador de ficheiros',
    layoutEditor: 'Editor de deseño',
    skills: 'Habilidades',
    cron: 'Tarefas programadas',
    profiles: 'Perfís',
    agents: 'Axentes',
    artifacts: 'Artefactos',
    keybinds: 'Atallos de teclado',
    about: 'Acerca de OpenAmer',
    search: 'Buscar',
    language: 'Idioma',
    theme: 'Tema',
    themeLight: 'Claro',
    themeDark: 'Escuro',
    themeSystem: 'Sistema'
  }
})
