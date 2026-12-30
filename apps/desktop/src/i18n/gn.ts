import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// gn — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const gn = defineLocale({
  common: {
    apply: 'Aplicar',
    back: 'Voltar',
    save: 'Guardar',
    saving: 'Guardando…',
    cancel: 'Cancelar',
    change: 'Cambiar',
    choose: 'Elegir',
    clear: 'Limpiar',
    close: 'Cerrar',
    collapse: 'Contraer',
    confirm: 'Confirmar',
    connect: 'Conectar',
    connecting: 'Conectando',
    continue: 'Continuar',
    copied: 'Copiado',
    copy: 'Copiar',
    copyFailed: 'Copia fallida',
    delete: 'Eliminar',
    docs: 'Documentos',
    done: 'Hecho',
    error: 'Erro',
    expand: 'Expandir',
    failed: 'Fracassar',
    formatJson: 'Formato JSON',
    free: 'Lliure',
    loading: 'Cargando…',
    notSet: 'No posto',
    refresh: 'Actualizar',
    remove: 'Remover',
    replace: 'Reemplazar',
    retry: 'Reintentar',
    run: 'Ejecutar',
    send: 'Enviar',
    set: 'Poner',
    skip: 'Omitir',
    update: 'Actualizar',
    on: 'Activar',
    off: 'Apagado',
    tryHint: term => `Prueba “${term}”`
  },
  fileMenu: {
    revealFinder: 'Revelar no Finder',
    revealExplorer: 'Revelar no File Explorer',
    revealFileManager: 'Abre carpeta contenedora',
    revealInSidebar: 'Mostrar en árbol de archivos',
    copyPath: 'Copiar Camino',
    copyRelativePath: 'Copiar Camino Relativo',
    rename: 'Renombrar…',
    delete: 'Eliminar',
    renameTitle: 'Renombrar',
    renameLabel: 'Nuevo nombre',
    deleteBody: 'Será movido ao Papelera — pode restauralo dende ali.',
    pathCopied: 'Camino copiado',
    deleteTitle: name => `¿Eliminar ${name}?`
  },
  boot: {
    errors: {
      gatewayConnectionLost: 'Perdimos conexión con la puerta de entrada',
      gatewaySignInRequired: 'Entrada necesaria en la puerta de entrada',
      ipcBridgeUnavailable: 'El puente IPC del escritorio no está disponible',
      backgroundExited: 'O proceso de background de OpenAmer terminou.',
      backgroundExitedDuringStartup: 'O proceso de background de OpenAmer terminou durante o arranque.',
      backendStopped: 'Backend parouse',
      desktopBootFailed: 'Arranque de Desktop fallou'
    },
    failure: {
      title: 'OpenAmer no pudo iniciar',
      description:
        'El gateway de fondo no se activó. Intenta uno de los pasos de recuperación. Nada aquí borra tus chats o ajustes.',
      remoteTitle: 'Entrada necesaria en la puerta de entrada remota',
      remoteDescription:
        'Tu sesión en la puerta de entrada remota ha expirado. Inicia sesión de nuevo para reconectarte. Nada aquí borra tus chats o ajustes.',
      retry: 'Reintentar',
      repairInstall: 'Reparar instalación',
      useLocalGateway: 'Usar puerta de entrada local',
      gatewaySettings: 'Ajustes de la puerta de entrada',
      back: 'Atrás',
      openLogs: 'Abrir registros',
      repairHint: 'Reparar vuelve a ejecutar el instalador y puede tardar unos minutos en una máquina nueva.',
      signOutAndSignIn: 'Cerrar sesión e iniciar sesión',
      remoteFailureHint:
        'Verifica la URL de la puerta de entrada y la entrada en los ajustes de la puerta de entrada, o cambia a la puerta de entrada local.',
      hideRecentLogs: 'Ocultar registros recientes',
      showRecentLogs: 'Mostrar registros recientes',
      signedInTitle: 'Conectado',
      signedInMessage: 'Reconectándose a la puerta de entrada remota…',
      signInIncompleteTitle: 'Acceso incompleto',
      signInIncompleteMessage: 'A ventá de acceso pechouse antes de que a autenticación rematase.',
      signInFailed: 'Acceso fallou',
      signInToRemoteGateway: 'Acceder a gateway remoto',
      identityProvider: 'o seu provedor de identidade',
      remoteSignInHint: signInLabel =>
        `Cierra la sesión del navegador remoto guardado y luego abre ${signInLabel}. Usa la puerta de enlace local para cambiar al backend incluido.`,
      signInWithProvider: provider => `Iniciar sesión con ${provider}`
    },
    ready: 'O Desktop de OpenAmer está listo',
    steps: {
      connectingGateway: 'Conectando gateway ao vivo',
      loadingSettings: 'Cargando configuracións de OpenAmer',
      loadingSessions: 'Cargando sesións recentes',
      startingDesktopConnection: 'Iniciando conexión de escritorio',
      startingOpenAmerDesktop: 'Iniciando O Desktop de OpenAmer…'
    },
    desktopBootFailedWithMessage: message => `El arranque de escritorio falló: ${message}`
  },
  keybinds: {
    actions: {
      'session.prev': 'Sesión anterior',
      'session.slot.1': 'Cambiar a sesión reciente 1',
      'session.slot.2': 'Cambiar a sesión reciente 2',
      'session.slot.3': 'Cambiar a sesión reciente 3',
      'session.slot.4': 'Cambiar a sesión reciente 4',
      'session.slot.5': 'Cambiar a sesión reciente 5',
      'session.slot.6': 'Cambiar a sesión reciente 6',
      'session.slot.7': 'Cambiar a sesión reciente 7',
      'session.slot.8': 'Cambiar a sesión reciente 8',
      'session.slot.9': 'Cambiar a sesión reciente 9',
      'session.focusSearch': 'Buscar sesiones',
      'session.togglePin': 'Fijar / desfijar sesión actual',
      'workspace.newWorktree': 'Nuevo árbol de trabajo',
      'composer.focus': 'Enfocar compositor',
      'composer.modelPicker': 'Abrir selector de modelo',
      'composer.voice': 'Iniciar / detener conversación por voz',
      'view.toggleSidebar': 'Alternar barra lateral de sesiones',
      'view.toggleRightSidebar': 'Alternar explorador de archivos',
      'view.toggleReview': 'Alternar panel de revisión',
      'view.showFiles': 'Mostrar explorador de archivos',
      'keybinds.openPanel': 'Abrir atajos de teclado',
      'nav.commandPalette': 'Abrir paleta de comandos',
      'nav.commandCenter': 'Abrir centro de comandos',
      'nav.settings': 'Abrir ajustes',
      'nav.profiles': 'Abrir perfiles',
      'nav.skills': 'Abrir habilidades',
      'nav.messaging': 'Abrir mensajería',
      'nav.artifacts': 'Abrir artefactos',
      'nav.cron': 'Abrir tareas programadas',
      'nav.agents': 'Abrir agentes',
      'session.new': 'Nueva sesión',
      'session.newTab': 'Nueva pestaña de sesión',
      'session.newWindow': 'Nueva ventana',
      'session.next': 'Siguiente sesión',
      'view.showTerminal': 'Alternar terminal',
      'view.newTerminal': 'Nueva terminal',
      'view.nextTerminal': 'Siguiente terminal',
      'view.prevTerminal': 'Terminal anterior',
      'view.closeTerminal': 'Cerrar terminal',
      'view.terminalSelection': 'Enviar selección de terminal al compositor',
      'view.closeTab': 'Cerrar pestaña',
      'view.reopenTab': 'Reabrir pestaña cerrada',
      'view.flipPanes': 'Intercambiar lados de la barra lateral',
      'appearance.toggleMode': 'Alternar claro / oscuro',
      'profile.default': "Eiporu mba'ete ijypykuéva",
      'profile.switch.1': "Eiporu mba'ete 1",
      'profile.switch.2': "Eiporu mba'ete 2",
      'profile.switch.3': "Eiporu mba'ete 3",
      'profile.switch.4': "Eiporu mba'ete 4",
      'profile.switch.5': "Eiporu mba'ete 5",
      'profile.switch.6': "Eiporu mba'ete 6",
      'profile.switch.7': "Eiporu mba'ete 7",
      'profile.switch.8': "Eiporu mba'ete 8",
      'profile.switch.9': "Ehasa mba'ete 9-pe",
      'profile.switch.10': "Ehasa mba'ete 10-pe",
      'profile.switch.11': "Ehasa mba'ete 11-pe",
      'profile.switch.12': "Ehasa mba'ete 12-pe",
      'profile.switch.13': "Ehasa mba'ete 13-pe",
      'profile.switch.14': "Ehasa mba'ete 14-pe",
      'profile.switch.15': "Ehasa mba'ete 15-pe",
      'profile.switch.16': "Ehasa mba'ete 16-pe",
      'profile.switch.17': "Ehasa mba'ete 17-pe",
      'profile.switch.18': "Ehasa mba'ete 18-pe",
      'profile.next': "Mba'ete oúva",
      'profile.prev': "Mba'ete mboyvegua",
      'profile.toggleAll': "Emyendy/embogue opaite mba'ete jehecha",
      'profile.create': "Ejapo mba'ete",
      'composer.send': 'Emondo marandu',
      'composer.newline': 'Emoĩ tairenda pyahu',
      'composer.steer': 'Emboguata jere oikóva',
      'composer.queue': 'Emoĩ marandu tysýipe',
      'composer.sendQueued': 'Emondo jere oúva tysýipe',
      'composer.mention': 'Embojoaju marandurenda, ñongatuha ha URLs',
      'composer.slash': 'Tembiapoukapy / ryru',
      'composer.help': "Ñepytyvõ pya'e",
      'composer.history': 'Ehasa ovetãmi / tembiasakuére',
      'composer.cancel': 'Emboty ovetãmi · ejoko ñemboguata'
    },
    title: 'Atajos de teclado',
    search: 'Buscar atajos…',
    rebind: 'Reasignar',
    reset: 'Restablecer a predeterminado',
    resetAll: 'Restablecer todo',
    pressKey: 'Pulsa una tecla…',
    set: 'Establecer',
    categories: {
      composer: 'Compositor',
      profiles: 'Perfiles',
      session: 'Sesión',
      navigation: 'Navegación',
      view: 'Vista'
    },
    subtitle: open => `Haz clic en un acceso directo para reasignarlo · ${open} vuelve a abrir este panel.`,
    conflictWith: label => `También asignado a “${label}”`
  },
  settings: {
    plugins: {
      empty: 'Não tem plugins de desktop ainda.',
      kinds: {
        bundled: 'bundlado',
        disk: 'no disco',
        runtime: 'Ñemboguata jave'
      },
      title: "Mba'apoha ñemoĩvekuéra",
      blurb:
        "Ñemohendaha jehechapy rehegua oñemyenyhẽva ko tembiporúpe — oúva hendive, térã oñemoĩva mba'apoha-ñemoĩve ñongatuhápe (oike avei umi OpenAmer ohaíva). Embogue ramo, ñemoĩve ojeipe'a upepete ha opyta péicha emoñepyrũ jeýramo jepe.",
      count: n => `${n} oñemoĩmbyre`,
      openFolder: "Eipe'a ñemoĩvekuéra ñongatuha",
      rescan: 'Eheka jey',
      reveal: 'Ehechauka marandurenda ñangarekohápe',
      enable: 'Emyandy',
      disable: 'Embogue',
      failed: 'Ojavy',
      manage: 'Eñangareko agente plugin-kuéra'
    },
    notifications: {
      title: 'Notificações',
      intro:
        'Notificações de desktop nativas, separadas dos pop-ups. São locais do dispositivo — cada computador guarda suas próprias configurações.',
      enableAll: 'Habilitar notificações',
      enableAllDesc: 'Interruptor mestre. Desligue para silenciar todas as notificações abaixo.',
      focusedHint: 'Alertas de conclusão apenas acendem enquanto OpenAmer está em segundo plano.',
      kinds: {
        approval: {
          label: 'Aprovação necessária',
          description: 'Uma comando espera sua aprovação ou rejeição.'
        },
        input: {
          label: 'Entrada necessária',
          description: 'OpenAmer pediu uma pergunta ou precisa de uma senha ou segredo.'
        },
        turnDone: {
          label: 'Resposta pronta',
          description: 'Uma rodada terminou enquanto OpenAmer estava em segundo plano.'
        },
        turnError: {
          label: 'Rodada falhou',
          description: 'Uma rodada terminou com um erro.'
        },
        backgroundDone: {
          label: 'Tarefa em segundo plano concluída',
          description: 'Comando terminal em segundo plano concluído.'
        },
        credits: {
          label: 'Alertas de crédito',
          description: 'Kredito jeporu oñemombyta térã oñemoĩjey.'
        }
      },
      test: "Emondo marandu ñeha'ãrã",
      testTitle: 'OpenAmer',
      testBody: "Marandukuéra omba'apo porã.",
      testSent:
        "Ñeha'ã oñemondo. Ndaipóriramo ojehecháva, ehecha ne apopyvusu ñemboguata marandu ñemoneĩ ha Eñatende/Ani chemyangekói.",
      testUnsupported: 'Ko apopyvusu ndoipurukuaái marandu tee.',
      completionSoundTitle: "Ñemohu'ã pu",
      completionSoundDesc: "Ipu opávo pytyvõhára jere. Eiporavo peteĩ oñembohekopyréva ha ehendu ko'ápe.",
      completionSoundPreview: 'Ehendu raẽ'
    },
    searchPlaceholder: {
      keys: 'Buscar chaves API...',
      mcp: 'Buscar servidores MCP...',
      sessions: 'Buscar sesiones archivadas...',
      about: 'OpenAmer mohendahápe rehegua',
      config: 'Eheka ñemboheko...',
      gateway: 'Joaju okẽrusu ndive...'
    },
    modeOptions: {
      light: {
        label: 'Claro',
        description: 'Escritorio brillante'
      },
      dark: {
        label: 'Oscuro',
        description: 'Trabajo sin reflejos'
      },
      system: {
        label: 'Sistema',
        description: 'Seguir apariencia del SO'
      }
    },
    appearance: {
      title: 'Apariencia',
      intro:
        'Estas preferencias de pantalla son exclusivas para escritorio. El modo controla la brillantez; el tema controla los colores de acento y la superficie de chat.',
      colorMode: 'Modo de color',
      colorModeDesc: 'Elije un modo fijo o deja que OpenAmer siga tu ajuste del sistema.',
      toolViewTitle: 'Visualización de llamada de herramientas',
      toolViewDesc: 'Producto oculta paquetes crudos; Technical muestra entrada/salida completa.',
      uiScaleTitle: 'Escala de UI',
      translucencyTitle: 'Transparencia de ventana',
      translucencyDesc: 'Ver escritorio a través de toda ventana. Solo macOS y Windows.',
      backdropTitle: 'Fondo de chat',
      backdropDesc: 'Imagen tenue de estatua detrás de conversación.',
      embedsTitle: 'Embedidos Inline',
      embedsDesc:
        'Pré-visualizações ricas carregam de sites de terceiros (YouTube, X, …). Pergunta mostra um placeholder até que você permita cada um; Sempre carrega automaticamente; Desligado mantém links simples.',
      embedsAsk: 'Pergunta',
      embedsAlways: 'Sempre',
      embedsOff: 'Desligado',
      product: 'Produto',
      productDesc: 'Atividade amigável de ferramentas com resumos concisos.',
      technical: 'Técnico',
      technicalDesc: 'Incluir argumentos/resultados brutos e detalhes de baixo nível.',
      themeTitle: 'Tema',
      themeDesc: 'Apenas paletas de desktop. O modo selecionado é aplicado no topo.',
      installTitle: 'Instalar do VS Code',
      installDesc:
        'Colar um id de extensão da loja (ex. dracula-theme.theme-dracula) para converter seu tema de cores em uma paleta de desktop.',
      installButton: 'Instalar',
      installing: 'Instalando…',
      installError: 'Não foi possível instalar aquele tema.',
      removeTheme: 'Remover tema',
      importedBadge: 'Importado',
      uiScaleDesc: (percent: number) =>
        `Omohenda jehaipy ha ñangarekoha tuichakue tembipuru'i tuichakuépe. Cmd/Ctrl ndive +, - ha 0 avei oiko. Ko'ág̃a: ${percent}%.`,
      embedsReset: (count: number) => `Emoñepyrũjey ${count} oñemoneĩva ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Oñongatu ${profile} mba’ete peguarã — peteĩteĩ mba’ete oguereko ijehegua téma.`,
      installPlaceholder: 'moherakuãhára.jepysokue',
      installed: name => `Oñemohenda “${name}”.`,
      pet: {
        title: 'Tymba',
        intro:
          'Eguereko peteĩ tymba ra’anga oku’éva, ovevéva tembipuru’i ári ha ombohováiva OpenAmer rembiapo — oñani tembipuru omba’apo aja, ovy’a osẽporãramo ha ipochy oĩramo jejavy.',
        restartHint:
          'Tymbakuéra oikotevẽ emoñepyrũjey — tembipuru’i oñepyrũkuri ko tembiapo pyahu oñemoĩ mboyve. Emboty ha eipe’ajey OpenAmer, upéi ejujey ko’ápe.',
        on: 'Hendy',
        off: 'Ogue',
        scaleTitle: 'Tuichakue',
        scaleDesc: 'Emoambue tymba ra’anga ovevéva tuichakue. Ojeporu pya’e opa hendápe.',
        roamTitle: 'Toiko sãso',
        roamDesc: "Eheja ne rymba toguata ijehegui ovetãre mba'eve ndojejapói aja.",
        chooseTitle: 'Eiporavo peteĩ tymba',
        chooseDesc: "Eiporavóramo peteĩ, oñemohenda (tekotevẽramo) ha oñemoĩ omba'apo hag̃ua.",
        searchPlaceholder: 'Eheka tymba…',
        unreachable: "Ndaikatúi ojeike petdex ra'ãngaryrúpe. Ehecha ne joaju ha eipe'a jey ko kuatiarogue.",
        noMatch: query => `Ndaipóri tymba ojogueraháva "${query}" ndive.`,
        installedTag: 'oñemohendámava',
        generatedTag: 'Ojejapopyréva',
        countCapped: (cap, total) => `Ojehechauka ${cap}, ${total} apytégui — ehai emomichĩ hag̃ua tysýi.`,
        count: n => `${n} tymba${n === 1 ? '' : 's'}.`,
        uninstall: name => `Eipe'a ${name} ñemohenda`,
        delete: name => `Embogue ${name}`,
        deleteTitle: name => `¿Embogue ${name}?`,
        deleteBody: "Kóva omboguéta mymba opa ára g̃uarã — ndaikatumo'ãi emohenda jey.",
        deleteConfirm: 'Embogue',
        rename: name => `Embohéra jey ${name}`,
        renameTitle: 'Embohéra jey mymba',
        renamePlaceholder: 'Embohéra ne mymba',
        renameSave: 'Eñongatu',
        exportPet: name => `Egueraha okápe ${name}`,
        adoptFailed: slug => `Ndaikatúi ojereko ${slug} mymbaramo`,
        uninstallFailed: slug => `Ndaikatúi ojeipe'a ${slug}`,
        renameFailed: slug => `Ndaikatúi oñembohéra jey ${slug}`,
        exportFailed: slug => `Ndaikatúi ojegueraha okápe ${slug}`,
        noneAvailable: 'Ndaipóri mymba emyendy hag̃ua koʼág̃a.',
        turnOnFailed: 'Ndaikatúi oñemyendy pe mymba.',
        turnOffFailed: 'Ndaikatúi oñembogue pe mymba.'
      },
      themeDescriptions: {
        cyberpunk: 'Verde neón rejasy — terminal matrix',
        ember: "Carmesí ñe'ẽmbý ha bronce — vibe oñe'ẽ",
        midnight: 'Azul-violeta pukute ha acentos frios',
        mono: 'Gris limpio — minimalista ha concentrado',
        openamer: 'Neutros de cristal ha acentos azul OpenAmer',
        'openamer-2026': 'Grises neutros, acciones casi negras, compositor en píldoras — el estándar de 2026',
        slate: 'Azul pizarra frío — tema enfocado en desarrolladores',
        'openamer-2027': 'Papiro paraguáipa, obsidian dark, one blue signal — el estandar 2027'
      },
      themeSearchPlaceholder: 'Buscá tus temas o en el VS Code Marketplace…',
      themeMarketplaceTag: 'Del VS Code Marketplace'
    },
    credentials: {
      saving: 'Guardar',
      pasteKey: 'Pegar llave',
      optional: 'Opcional',
      enterValueFirst: 'Primero ingrese un valor.',
      couldNotSave: 'No se pudo guardar la credencial.',
      remove: 'Eliminar',
      getKey: 'Obtener una llave',
      pasteLabelKey: label => `Emboja ${label} ñemigua`
    },
    envActions: {
      credentialActions: 'Acciones de credenciales',
      manageInKeys: 'Gestionar en claves API',
      docs: 'Documentación',
      hideValue: 'Ocultar valor',
      revealValue: 'Mostrar valor',
      replace: 'Reemplazar',
      set: 'Establecer',
      clear: 'Borrar',
      actionsFor: label => `Tembiaporã ${label} rehegua`
    },
    gateway: {
      loading: 'Cargando configuración de puerta...',
      unavailableTitle: 'Configuración de puerta no disponible',
      unavailableDesc: 'Puente IPC de escritorio no expone configuración de puerta.',
      title: 'Conexión de puerta',
      envOverride: 'override de variables de entorno',
      intro:
        'OpenAmer Desktop inicia su propia puerta local por defecto. Use una puerta remota cuando desee que esta aplicación controle un backend de OpenAmer ya corriendo en otra máquina o detrás de un proxy confiable. Elija un perfil abajo para darle su propio host remoto.',
      appliesTo: 'Aplica a',
      allProfiles: 'Todos los perfiles',
      defaultConnection: 'Conexión predeterminada para todos los perfiles sin override.',
      envOverrideTitle: 'Variables de entorno controlan esta sesión de escritorio.',
      envOverrideDesc:
        'Vacíe OPENAMER_DESKTOP_REMOTE_URL y OPENAMER_DESKTOP_REMOTE_TOKEN para usar la configuración guardada abajo.',
      cloudNoAgents: {
        before: 'No agentes atopetíndes con esta conta. Crea unha en el.',
        after: ', luego refresca.',
        linkText: 'Portal de OpenAmer'
      },
      cloudRefresh: 'Refrescar',
      cloudConnect: 'Conectar',
      cloudConnecting: 'Conectando…',
      cloudDiscoverFailed: 'No podes cargar os agentes da Nube de OpenAmer',
      cloudConnectFailed: 'No podes conectar con ese agente',
      cloudSignInFailed: 'Inicio de sesión fallido de la Nube de OpenAmer',
      cloudSignedOutTitle: 'Desconectado de la Nube de OpenAmer',
      cloudSignedOutMessage: 'Borrada a sessión de la Nube de OpenAmer.',
      cloudConnectedTitle: 'Conectado',
      cloudConnectedPill: 'Conectado',
      cloudAgentProvisioning: 'Provisionando…',
      remoteUrlTitle: 'URL remoto',
      remoteUrlDesc:
        'URL base para o backend do panel remoto. Prefixos de caminho son suportados, por exemplo /openamer.',
      probing: 'Verificando como autentica este gateway…',
      probeError:
        'Non podes chegar a este gateway todavía. Revisa a URL — o método de autenticación aparecerá cando responda.',
      signedIn: 'Entrado',
      signIn: 'Entrar',
      sshErrNotInstalled:
        'OpenAmer no ta instalado en el host remoto. Instálalo ahí (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) o configura a ruta de OpenAmer.',
      sshErrPlatform:
        'Plataforma remota descontinuada. El modo SSH de OpenAmer Desktop soporta Linux, macOS y Windows hosts remotos.',
      sshErrTimeout: 'Conexión SSH agotada. El host puede estar sin respuesta o durmiendo.',
      sshErrUpdateRequired: 'Actualiza OpenAmer en el host remoto antes de conectar con Desktop SSH.',
      sshErrUnknown: 'Conexión SSH fallida.',
      enterUrlFirst: 'Introduza unha URL remota primeiro.',
      restartingTitle: 'Gateway reiniciando a conexión',
      savedTitle: 'Guardou a configuración de Gateway',
      restartingMessage: 'OpenAmer Desktop reconnacerá usando as configuracións gardadas — a shell permanece aberta.',
      savedMessage: 'Guardou para o seguinte reinicio.',
      reachableTitle: 'Gateway remoto alcanzable',
      signedOutTitle: 'Desautenticado',
      signedOutMessage: 'Limpo a sesión do gateway remoto.',
      failedLoad: 'Fallou ao cargar a configuración de Gateway',
      signInFailed: 'Fallou o acceso',
      signOutFailed: 'Fallou a saída',
      testFailed: 'Fallou a proba do gateway remoto',
      applyFailed: 'Fallou ao aplicar a configuración de Gateway',
      saveFailed: 'Fallou ao gardar a configuración de Gateway',
      sshTitle: 'Conectar polo SSH',
      sshDesc:
        'OpenAmer é lanzado no remoto polo SSH e tunnelado a esta app — nada que comezar ou expose vostede. Require acceso SSH por chaves axeitado ao hospedeiro.',
      sshTrustHint:
        'A primeira chave hospedeira presentada é confiada e clavada; os cambios posteriores fallan pechados.',
      sshHostTitle: 'Hospedeiro',
      sshHostDesc: 'usuario@hospedeiro, ou un alias de Hospedeiro de ~/.ssh/config.',
      sshHostPick: 'Seleccione un hospedeiro…',
      sshHostPickTitle: 'Hoshi',
      sshHostPickDesc: 'Un alias de Hoshi desde ~/.ssh/config, o Custom para escribir uno.',
      sshHostCustom: 'Custom (escriba manualmente)…',
      sshUserTitle: 'Usuario',
      sshUserDesc: 'Blanco = ~/.ssh/config o su usuario actual.',
      sshUserPlaceholder: 'desde ~/.ssh/config',
      sshPortTitle: 'Puerto',
      sshPortDesc: 'Blanco = 22 o el puerto de ~/.ssh/config.',
      sshKeyTitle: 'Archivo de identidad',
      sshKeyDesc: 'Camino de llave privada. Blanco = ssh-agent o ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Camino de OpenAmer (opcional)',
      sshOpenAmerPathDesc: 'Camino completo al binario remoto de OpenAmer. Blanco = auto-detectar.',
      sshOpenAmerPathPlaceholder: 'auto-detectar',
      sshTestConnection: 'Probar SSH',
      sshConnect: 'Conectar',
      sshButtonsHint: 'Guardar se aplica en el siguiente lanzamiento. Conectar reconecta ahora.',
      sshIncompleteHost: 'Escriba un host SSH antes de conectar.',
      sshErrUnreachable: 'No pudo alcanzarse ese host sobre SSH. Verifique el host, puerto y red.',
      sshErrAuth:
        'Autenticación SSH fallida. Cargue su llave en el ssh-agent (ssh-add) o defina un IdentityFile en ~/.ssh/config — OpenAmer ejecuta ssh sin interacción.',
      sshErrHostKey:
        'La clave de host cambió desde la última conexión. Verifique que sea esperado, luego ejecute ssh-keygen -R <host> y reconecte.',
      cloudOrgSelect: 'Ele',
      cloudOrgChange: 'Moambue organización',
      cloudLoadingAgents: 'Cargando sus agentes…',
      signOut: 'Desloguearse',
      authTitle: 'Autenticación',
      authSignedInPassword:
        'Esta pasarela usa un usuario y contraseña. Está autenticado; a sessión se recarga automaticamente.',
      authSignedInOauth: 'Esta pasarela usa OAuth. Está autenticado; a sessión se recarga automaticamente.',
      authNeedsPassword:
        'Esta pasarela usa un usuario y contraseña. Autentíquese para autorizar esta aplicación de escritorio.',
      tokenTitle: 'Token de sessión',
      tokenDesc:
        'O token de sessión do painel usado para o acesso REST e WebSocket. Deixe em branco para manter o token salvo.',
      savedToken: 'Salvo',
      pasteSessionToken: 'Pegar token de sessión',
      testRemote: 'Testar remoto',
      saveForRestart: 'Guardar para o próximo reinício',
      saveAndReconnect: 'Guardar e reconectar',
      diagnostics: 'Diagnósticos',
      diagnosticsDesc: 'Revelar desktop.log no seu gerenciador de arquivos — útil quando a passarela falha ao iniciar.',
      openLogs: 'Abrir logs',
      incompleteTitle: 'Gateway remoto incompleto',
      incompleteSignIn: 'Ingrese um URL remoto e autentíquese antes de mudar para remoto.',
      incompleteToken: 'Ingrese um URL remoto e token de sessão antes de mudar para remoto.',
      incompleteSignInTest: 'Ingrese um URL remoto e autentíquese antes de testar.',
      incompleteTokenTest: 'Ingrese um URL remoto e token de sessão antes de testar.',
      profileConnection: profile =>
        `Ko joaju ojeporu “${profile}” ha’éramo añoite mba’ete ojeporúva. Eiporavo Eiporu jeikeha ijypykuéva eipe’a hag̃ua iñemboheko tee.`,
      modeTitle: 'Joaju reko',
      localTitle: 'Jeikeha ko mohendahapegua',
      localDesc:
        'Emoñepyrũ peteĩ OpenAmer rembiguái ñemigua ne mohendahápe. Kóva ha’e pe ijypykuéva ha omba’apo ñanduti’ỹre.',
      inheritTitle: 'Eiporu jeikeha ijypykuéva',
      inheritDesc: 'Eipe’a ko mba’ete ñemboheko tee ha eiporu joaju ijypykuéva.',
      remoteTitle: 'Jeikeha mombyrygua',
      remoteDesc: "Embojoaju ko mba'apo renda ape peteĩ OpenAmer sistema kupepegua mombyryguáre.",
      remoteAuthHint:
        "Jeikeha oñemohendáva ambue rendápe oiporu OAuth térã puruhára réra ha ñe'ẽñemi; umi nde reñemohendáva ikatu oiporu tembiapo jehechaukaha.",
      cloudTitle: 'OpenAmer Arai',
      cloudDesc:
        "Eike peteĩ jey OpenAmer Araípe ha eiporavo umi pytyvõhára nde mba'etépe oĩva apytégui — natekotevẽi emboja URL.",
      cloudSignInTitle: 'OpenAmer Arai',
      cloudSignIn: 'Eike OpenAmer Araípe',
      cloudSignedIn: 'Reikéma OpenAmer Araípe',
      cloudNeedsSignIn: "Eike OpenAmer Araípe ehecha hag̃ua umi pytyvõhára nde mba'etépe oĩva.",
      cloudSignedInDesc: 'Reikéma. Eiporavo peteĩ pytyvõhára iguýpe; ne tembiapo oñembopyahu ijehegui.',
      cloudAgentsTitle: 'Ne pytyvõharakuéra',
      cloudOrgPickerTitle: 'Eiporavo peteĩ atyguasu',
      cloudOrgRole: role => `Rol: ${role}`,
      cloudConnectedTo: name => `Konektado ${name}-pe.`,
      cloudStatusLabel: status => `Estado: ${status}`,
      signInWith: provider => `Eñembo'y ${provider}-ndive`,
      authNeedsOauth: provider => `Ko gateway oipuru OAuth. Eñembo'y ${provider}-ndive ko app-pe g̃uarã.`,
      existingToken: value => `Token orekóva ${value}`,
      connectedTo: (baseUrl, version) => `Konektado ${baseUrl}-pe${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Oikoteĩ: ${host} (${platform}) — OpenAmer ojehecha`
    },
    config: {
      none: 'Nada',
      noneParen: 'Nada',
      builtinOnly: 'Solo incorporado',
      notSet: 'No configurado',
      commaSeparated: 'Valores separados por comas',
      loading: 'Cargando configuración de OpenAmer...',
      emptyTitle: 'Nada para configurar',
      emptyDesc: 'Esta sección no tiene ajustes configurables.',
      failedLoad: 'Error al cargar los ajustes',
      autosaveFailed: 'Error en el guardado automático',
      imported: 'Configuración importada',
      invalidJson: 'Configuración JSON inválida',
      keepAwakeTitle: 'Mantener la computadora despierta',
      keepAwakeDesc:
        'Detener este equipo de dormir por mucho tiempo, o que las ejecuciones nocturnas continúen. La pantalla puede seguir encendida.'
    },
    keys: {
      loading: 'Cargando llaves API y credenciales...',
      failedLoad: 'Llaves API fallaron al cargar',
      empty: 'Nada configurado nesta categoría todavía.'
    },
    mcp: {
      loading: 'Cargando servidores MCP...',
      failedLoad: 'Configuración MCP falló al cargar',
      nameRequiredTitle: 'Nombre requerido',
      nameRequiredMessage: 'Dale esta clave de configuración a este servidor MCP.',
      objectRequired: 'La configuración del servidor debe ser un objeto JSON',
      invalidJson: 'JSON MCP inválido',
      saveFailed: 'Guardar fallido',
      removeFailed: 'Eliminar fallido',
      gatewayUnavailableTitle: 'Puerta de enlace no disponible',
      gatewayUnavailableMessage: 'Reconecta la puerta de enlace antes de recargar MCP.',
      reloadedTitle: 'Herramientas MCP recargadas',
      reloadedMessage: 'Nuevos esquemas de herramientas aplican a nuevas conversaciones.',
      reloadFailed: 'Reiniciar MCP falló',
      savedTitle: 'MCP servidor guardado',
      newServer: 'Nuevo servidor',
      reload: 'Reiniciar MCP',
      reloading: 'Cargando...',
      emptyTitle: 'No hay servidores MCP',
      emptyDesc: 'Añadir servidor stdio o HTTP para herramientas MCP.',
      disabled: 'deshabilitado',
      editServer: 'Editar servidor',
      name: 'Nombre',
      serverJson: 'JSON del servidor',
      remove: 'Eliminar',
      saveServer: 'Guardar servidor',
      test: 'Probar conexión',
      testing: 'Probando...',
      testFailed: 'Conexión fallida',
      tabServers: 'Servidores',
      tabCatalog: 'Catálogo',
      catalogLoading: 'Cargando catálogo MCP...',
      catalogLoadFailed: 'Catálogo MCP no se cargó',
      catalogEmpty: 'No hay entradas de catálogo disponibles.',
      catalogInstalled: 'Instalado',
      catalogEnabled: 'Activado',
      catalogNeedsInstall: 'Necesita build',
      catalogInstall: 'Instalar',
      catalogInstalling: 'Instalando...',
      catalogEnvRequired: 'Complete os valores necessários antes de instalar.',
      statusConnecting: 'Conectando…',
      statusNeedsAuth: 'Necesita autenticación',
      statusError: 'Erro',
      allServers: 'Todos os servidores',
      authenticatedTitle: 'Autenticado',
      waitingForBrowser: 'Esperando por navegador…',
      authenticate: 'Autenticar',
      unsavedConnect: 'Sem guardar — guarde mcp.json para conectar.',
      noOutput: 'Aun no hay salida.',
      savedMessage: name => `${name} oñepyrũta MCP oñemyatyrõ jey rire.`,
      testOk: count => `Konektado — ${count} tool${count === 1 ? '' : 's'} oĩ`,
      enableServer: name => `Kygua ${name}`,
      disableServer: name => `Pe'a ${name}`,
      serverEnabled: name => `${name} oñemoñepyrũma — ojejapóta sesión pyahúpe.`,
      serverDisabled: name => `${name} oñembogue — ojejapóta sesión pyahúpe.`,
      toggleFailed: name => `Ndopenai ${name} okygua`,
      catalogInstallStarted: name => `Oñemoĩramo ${name}... oipytyvõ sesión pyahupe`,
      catalogInstallFailed: name => `Ndopenai oñemoĩ ${name}`,
      catalogEnvPrompt: name => `${name} oikotevẽ credencial.`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} oñemoñepyrũma`,
      statusOff: 'Oñembogue',
      authenticatedMessage: (server, count) => `${server}: ${count} tembiporu`,
      enableTool: tool => `Kygua ${tool}`,
      disableTool: tool => `Pe'a ${tool}`
    },
    model: {
      model: 'Modelo',
      applying: 'Aplicando...',
      defaultsLabel: 'Predios',
      reasoning: 'Razonamiento',
      reasoningOff: 'Desconectado',
      defaultsFailed: 'Error al guardar los predios del modelo',
      auxiliaryTitle: 'Modelos auxiliares',
      resetAllToMain: 'Restablecer todo al modelo principal',
      auxiliaryDesc:
        'Tareas auxiliares usan el modelo principal por defecto. Asigne un modelo dedicado para sobrescribir.',
      setToMain: 'Establecer al modelo principal',
      change: 'Cambiar',
      autoUseMain: 'auto · usar modelo principal',
      providerDefault: '(predeterminado del proveedor)',
      fallbackAdd: 'Añadir modelo de respaldo',
      fallbackEmpty: 'Sin modelos de respaldo — se usa el modelo principal a menos que falle.',
      notInCatalog: 'no está en la lista de modelos de este proveedor — las llamadas pueden volver a un respaldo.',
      tasks: {
        vision: {
          label: 'Visión',
          hint: 'Análisis de imagen'
        },
        web_extract: {
          label: 'Extracción web',
          hint: 'Resumen de página'
        },
        compression: {
          label: 'Compresión',
          hint: 'Compactación de contexto'
        },
        skills_hub: {
          label: 'Hub de habilidades',
          hint: 'Búsqueda de habilidades'
        },
        approval: {
          label: 'Aprobación',
          hint: 'Aprobar automáticamente inteligente'
        },
        mcp: {
          hint: 'Ruteo de herramientas MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Generación de títulos',
          hint: 'Títulos de sesión'
        },
        curator: {
          label: 'Curador',
          hint: 'Revisión de uso de habilidades'
        }
      },
      loading: 'Cargando configuración del modelo...',
      appliesDesc: 'Aplica a nuevas sesiones. Cambie el modelo en el compositor.',
      provider: 'Proveedor',
      moaDesc:
        'Configurá preajustes con nombre que aparecen como modelos bajo el proveedor Mixture of Agents. El agregador es el modelo enacting: ejecuta cada paso del bucle de herramientas y la mayor parte del costo de la ejecución se factura a su proveedor.',
      staleAux: (count, names, provider) =>
        `${count} tembiapo pytyvõ${count === 1 ? '' : 's'} (${names}) ojejapo gueteri ${provider}-pe, ndaha'éi nde modelo tenondegua.`,
      otherProviders: 'otros proveedores',
      setDefault: 'Establecer como predeterminado',
      addPreset: 'Agregar preajuste',
      addReference: 'Agregar modelo de referencia',
      aggregator: 'Agregador'
    },
    providers: {
      connectAccount: 'Conecte una cuenta',
      haveApiKey: '¿Tiene una clave de API en su lugar?',
      intro:
        'Inicie sesión con una suscripción — no hay clave de API que copiar. OpenAmer realiza el inicio de sesión en el navegador por usted, aquí mismo en la aplicación.',
      connected: 'Conectado',
      collapse: 'Colapsar',
      connectAnother: 'Conecte otro proveedor',
      otherProviders: 'Otros proveedores',
      disconnect: 'Desconecte',
      disconnectInTerminal: 'Desconecta (executa o comando de remoção no terminal)',
      removedTitle: 'Conta removida',
      noProviderKeys: 'Não há chaves API de provedor disponíveis.',
      searchKeys: 'Buscar provedores…',
      noKeysMatch: 'Nenhum provedor corresponde à sua busca.',
      localEndpoint: {
        title: 'Local / endpoint personalizado',
        description:
          'Aponte o OpenAmer para qualquer endpoint compatível com OpenAI (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Carregando provedores...',
      removeConfirm: provider => `¿Sapy'ã ${provider}?`,
      removeExternalGeneric: provider => `${provider} oñeñangareko iCLI tee rupive — eipe'a upégui.`,
      removeKeyManaged: provider => `${provider} oñembohete peteĩ API ñe'ẽñemi rupive. Eipe'a API ñe'ẽñemi kuéragui.`,
      removeTerminalConfirm: (provider, command) =>
        `¿Konektado pe'a ${provider}? Ko'ãva oipytyvõ "${command}" terminal-pe credential-pe g̃uarã.`,
      removeTerminalRunning: provider => `Oñembopy ${provider} disconnect terminal-pe…`,
      removedMessage: provider => `${provider} ojeipe'a.`,
      failedRemove: provider => `Ndopenai ojepe'a ${provider}`
    },
    sessions: {
      autoArchiveFailed: 'No atualizou auto-arquivo',
      defaultDirTitle: 'Diretorio proyéctilo padrón',
      defaultDirDesc:
        'Nuevas sesións nesta carpeta a menos que elijas outra. Sen configurar usa o directorio principal.',
      change: 'Cambiar',
      choose: 'Escolher',
      clear: 'Limpar',
      notSet: 'Sen configurar',
      failedLoad: 'No podiu cargar sesións arquivadas',
      unarchiveFailed: 'Falhou desarquivado',
      deleteFailed: 'Falhou excluído',
      updateDirFailed: 'No podiu actualizar directorio padrón',
      clearDirFailed: 'No podiu limpar directorio padrón',
      loading: 'Carregando sessões arquivadas...',
      archivedTitle: 'Sessões arquivadas',
      emptyArchivedTitle: 'Nada arquivado',
      emptyArchivedDesc: 'Arquive um chat para ocultá-lo aqui.',
      unarchive: 'Desarquive',
      deletePermanently: 'Excluir permanentemente',
      restored: 'Restaurado',
      autoArchiveTitle: 'Arquivar automaticamente chats antigos',
      autoArchiveDesc:
        'Arquivar automaticamente os chats que você não tocou há um tempo. Os chats fixados nunca são arquivados e nada é excluído — os chats arquivados apenas se movem aqui.',
      autoArchiveDaysLabel: 'Arquivar após',
      autoArchiveDaysUnit: 'dias de inatividade',
      archivedIntro:
        "Chat archived-va ndojehechái kováipe, hákatu oĩ opaite ñe'ẽ. Ctrl/⌘-click peteĩ chat-pe archive-g̃uarã.",
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `¿Sapy'ã permanently "${title}"? Ko'ãva ndaikatúi oñemoĩ pyahu.`,
      defaultDirUpdated: "Project directory default ojehepyme'ẽ — eñepyrũ chat pyahu (Ctrl/⌘+N) oikove g̃uarã",
      defaultsTo: label => `Default ${label}-pe.`
    },
    toolsets: {
      loadingConfig: 'Cargando configuración',
      savedTitle: 'Credencial gardada',
      removedTitle: 'Credencial removida',
      set: 'Configurar',
      notSet: 'Sen configurar',
      selectedTitle: 'Proveedor escollido',
      failedLoad: 'Configuración de ferramienta fallou ao cargar',
      noProviderOptions:
        'Esta ferramienta non ten opciónes de proveedores — activa e funciona co seu actual configuración.',
      noProviders: 'Agora non hai provedores dispoñíbeis para esta ferramienta.',
      ready: 'Listo',
      needsSignIn: 'Precisa inicio de sesión',
      needsSetup: 'Precisa configuración',
      openamerIncluded: 'Incluído cunha subscrición OpenAmer — iníciate en OpenAmer Portal para activar.',
      openamerAuthNeededTitle: 'Iníciate en OpenAmer Portal',
      openamerAuthSignIn: 'Iníciate',
      openamerAuthDoneTitle: 'OpenAmer Portal conectado',
      openamerAuthDoneMessage: 'Os backendes de subscrición están agora activos.',
      openamerAuthFailed: 'O início de sesión en OpenAmer Portal non completouse',
      noApiKeyRequired: 'Sen chave de API requirexa.',
      postSetupInstalledHint: 'Instalado. Re-executa setup soeiro que algo esteia quebrado.',
      postSetupRun: 'Executa setup',
      postSetupRerun: 'Re-executa setup',
      postSetupInstalled: 'Instalado',
      postSetupRunning: 'Instalando…',
      postSetupStarting: 'Comezando…',
      postSetupCompleteTitle: 'Configuración completa',
      postSetupErrorTitle: 'Configuración rematou con erros',
      webCapabilityUnset: 'no se definió',
      webUseForSearch: 'Usar para Buscar',
      webUseForExtract: 'Usar para Extracción',
      webUsedForSearch: 'Backend de búsqueda',
      webUsedForExtract: 'Backend de extracción',
      loadingModels: 'Cargando catálogo de modelo...',
      modelSectionTitle: 'Modelo',
      modelInUse: 'En uso',
      modelDefault: 'predeterminado',
      modelInactiveHint: 'Seleccione este backend primero para cambiar su modelo.',
      modelSelectedTitle: 'Modelo seleccionado',
      terminalBackend: {
        sectionTitle: 'Backend de ejecución',
        loading: 'Verificando backends de ejecución…',
        failedLoad: 'No se pudieron cargar los backends de terminal',
        ready: 'Listo',
        needsSetup: 'Necesita configuración',
        unavailable: 'No disponible',
        inUse: 'En uso',
        selectedTitle: 'Backend seleccionado',
        needsSetupHint:
          'Puede seleccionar este backend ahora — las comandos fallarán hasta que la configuración esté completa.',
        selectedMessage: backend => `Terminal commands oñembopy ko'ág̃a ${backend}-pe. Oipytyvõ sesión pyahupe.`,
        failedSelect: backend => `Ndopenai ojelecho ${backend}`
      },
      savedMessage: key => `${key} oñembohekopyrũ.`,
      removedMessage: key => `${key} ojeipe'a.`,
      failedSave: key => `Ndopenai oñemoĩ ${key}`,
      failedRemove: key => `Ndopenai ojepe'a ${key}`,
      failedReveal: key => `Ndopenai ojehecha ${key}`,
      removeConfirm: key => `¿Sapy'ã ${key} .env-guiçua?`,
      selectedMessage: provider => `${provider} oikóma ko'ág̃a.`,
      failedSelect: provider => `Ndopenai ojelecho ${provider}`,
      openamerAuthNeededMessage: provider => `${provider} oñeñongatu, hákatu ndoikomo'ãi OpenAmer Portal-pe eike peve.`,
      postSetupHint: step =>
        `Ko backend oiporũva peteĩ install (${step}). Omba'apo ko máquinape — ikatu ohe'ẽ peteĩ minutu`,
      postSetupCompleteMessage: step => `${step} instalado.`,
      postSetupErrorMessage: step => `Ehecha ${step} log.`,
      postSetupFailed: step => `Ndopenai oñembopy ${step} setup`,
      webSearchActive: backend => `Buscar: ${backend}`,
      webExtractActive: backend => `Extraer: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} ahora maneja la web ${capability}.`,
      failedSelectCapability: provider => `Ndopenai oñemoĩ ${provider}`,
      modelCount: count => `${count} modelo${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} se aplica a sesiones nuevas.`,
      failedSelectModel: model => `Ndopenai ojelecho ${model}`
    },
    closeSettings: 'Emboty ñemboheko',
    exportConfig: 'Emondo ñemboheko',
    importConfig: 'Egueru ñemboheko',
    resetToDefaults: 'Emoĩjey ñemboheko ypykue',
    resetConfirm: 'Emoĩjey opaite ñemboheko OpenAmer ñemboheko ypykuépe?',
    exportFailed: 'Ñeguenohẽ osẽ vai',
    resetFailed: 'Ñemoñepyrũjey osẽ vai',
    nav: {
      providers: 'Me’ẽhára',
      providerAccounts: 'Mba’ete',
      providerApiKeys: 'API ñemiguaha',
      providerCustomEndpoints: 'Joajuha oñembohekopyréva',
      gateway: 'Jeike rokẽ',
      apiKeys: 'Tembiporu ha ñemiguaha',
      keybinds: 'Tairenda jeike pya’eha',
      keysTools: 'Tembiporu',
      keysSettings: 'Ñemboheko',
      mcp: 'MCP',
      archivedChats: 'Ñomongeta oñeñongatúva',
      about: 'Marandu',
      billing: 'Jepagakuéra',
      notifications: "Marandu'i",
      plugins: 'Ñemoĩvekuéra',
      groups: {
        chat: 'Ñemongeta ha mbohovái',
        connect: 'Jeike ha okẽkuéra',
        behavior: 'Teko',
        surface: "Mba'erechauka",
        system: 'Sistema'
      },
      appearanceViews: {
        display: 'Hechauka',
        language: "Ñe'ẽ",
        pet: 'Irũ',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Modelo tuichavéva',
        fallback: 'Modelo ñepytyvõrã',
        auxiliary: 'Modelo pytyvõ',
        subagents: 'Agente michĩ',
        moa: "Agente jehe'a"
      }
    },
    sections: {
      model: 'Tembiecharã',
      chat: 'Ñomongeta',
      appearance: 'Hechapy',
      workspace: "Mba'aporenda",
      safety: 'Tekorosã',
      memory: "Mandu'a ha Jeregua",
      voice: "Ñe'ẽ",
      advanced: 'Ñemboheko tenondegua'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer mesa arigua',
      version: value => `Peteĩchagua ${value}`,
      versionUnavailable: 'Peteĩchagua ndojekuaái',
      updates: 'Ñembohekopyahu',
      checkNow: 'Ehecha koʼág̃a',
      checking: 'Ojehechahína…',
      seeWhatsNew: 'Ehecha mbaʼépa ipyahu',
      updateNow: 'Embohekopyahu koʼág̃a',
      releaseNotes: 'Ñeguenohẽ rehegua ñehaipy',
      onLatest: 'Reiporu apopyre ipyahuvéva.',
      installing: 'Oñemohenda hína peteĩ ñembopyahu.',
      cantUpdate: 'Ko apopyre ndaikatúi oñembopyahu tembiporu ryepýgui.',
      cantReach: 'Ndoroikekuaái ñembopyahu mohendahavusúpe.',
      tapCheck: 'Eikutu "Ehecha ko\'ág̃a" eheka hag̃ua ñembopyahu.',
      updateReady: count => `Oĩma peteĩ ñembopyahu pyahu (oguereko ${count} ñemoambue${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Ojehecha ramovéva ${age}`,
      justNowSuffix: " · ko'ág̃aite",
      automaticUpdates: 'Ñembopyahu ijeheguíva',
      automaticUpdatesDesc: 'OpenAmer oheka ijehegui ñembopyahu tapykuépe ha nemomarandu oĩma vove peteĩ.',
      branchCommit: (branch, commit) => `Takã ${branch} · Ñemoañete ${commit}`,
      never: "araka'eve",
      justNow: 'Ko’ag̃aite',
      minAgo: count => `Ojapo ${count} aravo’i`,
      hoursAgo: count => `Ojapo ${count} aravo`,
      daysAgo: count => `Ojapo ${count} ára`
    },
    customEndpoints: {
      title: 'Tenda jeporavóva',
      delete: 'Mboguevi tenda',
      emptyTitle: 'Ndaipóri tenda jeporavóva',
      emptyDesc: 'Emoĩ guýpe peteĩ tenda ojoguáva OpenAI-pe.',
      providerId: "ID me'ẽhára",
      endpointUrl: 'URL tenda',
      defaultModel: 'Modelo ijypyguáva',
      apiKey: 'API okẽ',
      useForNewChats: 'Eiporu ñemongeta pyahúpe',
      discover: 'Eheka modelos',
      newEndpoint: 'Endpoint nuevo'
    },
    computerUse: {
      checking: 'Eheka estado de Computer Use…',
      installHint: "Ehai ñe'ẽ backend cua-driver ha rehe ha'ei ko máquina.",
      screenRecording: 'Eñatamby kuaatia',
      driverHealth: 'Estado del driver',
      ready: "Computer Use oĩma. Ehai agent pe ambue che ñe'ẽ ha click."
    },
    uninstall: {
      dangerZone: 'Zona peligroosa',
      confirm: "Ehecha ñe'ẽmo",
      action: "Eipe'a OpenAmer",
      guiTitle: "Eipe'a Chat GUI añoite",
      guiDesc: "Eipe'a ko desktop app. OpenAmer agent, re config ha chats opa oĩ.",
      guiConsequence: 'ko desktop Chat GUI (ko app ha ko datos)',
      liteTitle: "Eipe'a GUI + agent, eipy so'o che datos",
      liteDesc:
        "Eipe'a aplicación ha agente OpenAmer, ha eñongatu configuración, chat ha secretos peteĩ reinstalación tenonderã.",
      liteConsequence: 'ko Chat GUI ha OpenAmer agent (config, chats ha secrets oĩkue)',
      fullTitle: "Eipe'a opa",
      fullDesc: "Eipe'a ko app, agent ha opa usuario datos - config, chats, ñe'ẽme ñemohenda, secrets, logs.",
      fullConsequence: 'OPA - ko Chat GUI, OpenAmer agent ha opa che config, chats, secrets ha logs'
    },
    billingUi: {
      threshold: 'Umbral',
      thresholdAria: 'Umbral de auto-llenado',
      reloadTo: 'Volver a cargar a',
      reloadToAria: 'Monto de recarga del auto-llenado',
      turnOffQuestion: '¿Apagar auto-llenado?',
      turnOff: 'Apagar',
      disable: "Eipe'a",
      openVerification: "Eipe'a página de verificación",
      dismiss: "Eipe'a",
      waiting: 'Očaha peteĩ link de verificación…',
      verifyToContinue: 'Ehecha porã oke ocontinuá',
      openPortal: "Eipe'a portal",
      currentPlan: 'Plan aktual',
      scheduled: 'Oñemoĩ porã',
      downgrade: "Eipe'a ñe'ẽ",
      backToBilling: "Eho ja'e billing",
      plans: 'Planes',
      noPlans: "Ndaipóri plan oĩva oĩva hína ko'ág̃a.",
      tryAgain: "Eha'ãjey"
    },
    memoryProvider: {
      loadFailed: error => `Umi memoria ome'ẽva ñemboheko ndaikatúi ojegueru: ${error}`,
      retry: "Eha'ãjey",
      loading: "Oñemoĩ eñe'ẽ ñe'ẽmemoria...",
      settingsTitle: label => `${label} ñemohenda`,
      pillSet: label => `${label} oñemohenda`,
      pillUnset: label => `${label} ndoñemohendái`,
      fullConfig: "Eñe'ẽ hovy..."
    }
  },
  skills: {
    toolsetsRefreshFailed: 'Herramientas non refrescarán',
    skillEnabled: 'Habilitado',
    skillDisabled: 'Deshabilitado',
    toolsetEnabled: 'Habilitado',
    toolsetDisabled: 'Deshabilitado',
    sortMostUsed: 'Más usados',
    sortMostUsedDesc: '↓ Más usados',
    sortLeastUsedAsc: '↑ Menos usados',
    enableAll: 'Habilitar todo',
    disableAll: 'Deshabilitar todo',
    disableUnused: 'Deshabilitar sin usar',
    bulkNoChange: 'Nada que cambiar.',
    provenance: {
      agent: 'Aprendido',
      bundled: 'Integrado',
      hub: 'Centro'
    },
    changesApplyNewSessions: 'Cambios se aplican a nuevas sesiones.',
    skillUpdated: 'Actualizado',
    edit: 'Editar',
    archive: 'Archivar',
    tabSkills: 'Habilidades',
    tabToolsets: 'Herramientas',
    tabHub: 'Explorar Centro',
    all: 'Todas',
    searchSkills: 'Buscar habilidades...',
    searchToolsets: 'Buscar herramientas...',
    refresh: 'Actualizar habilidades',
    refreshing: 'Actualizando habilidades',
    loading: 'Cargando capacidades...',
    noSkillsTitle: 'No se encontraron habilidades',
    noSkillsDesc: 'Intente una búsqueda más amplia o una categoría diferente.',
    noToolsetsTitle: 'No se encontraron conjuntos de herramientas',
    noToolsetsDesc: 'Intente una consulta de búsqueda más amplia.',
    noDescription: 'Sin descripción.',
    configured: 'Configurado',
    needsKeys: 'Necesita claves',
    visionModelHint:
      'La visión usa su configuración auxiliar del modelo. El modelo de imagen se selecciona allí, no aquí por proveedor.',
    visionModelLink: 'Elija el modelo de visión en Configuración → Modelos',
    skillsLoadFailed: 'Habilidades fallaron al cargarse',
    skillArchivedTitle: 'Habilidad archivada',
    skillArchivedMessage: 'Recuperable via restore del curator openamer.',
    hub: {
      searchPlaceholder: 'Buscar en el centro de habilidades',
      search: 'Buscar',
      searching: 'Buscando...',
      connectingHubs: 'Conectando a los centros de habilidades...',
      connectedHubs: 'Centros conectados:',
      featured: 'Habilidades destacadas',
      landingHint:
        'Busque en el centro para explorar habilidades instalables desde el índice oficial, GitHub y las fuentes comunitarias.',
      noResults: 'No se encontraron habilidades coincidentes en el centro.',
      installed: 'Instaladas',
      install: 'Instalar',
      installing: 'Instalando...',
      uninstall: 'Desinstalar',
      uninstalling: 'Desinstalando...',
      updateAll: 'Atualizado instalado',
      updating: 'Atualizando...',
      preview: 'Visor',
      scan: 'Escanear',
      scanning: 'Escanando...',
      close: 'Cerrar',
      files: 'Archivos',
      noReadme: 'Esta habilidad non ten presentación de SKILL.md.',
      trust: {
        trusted: 'confiável',
        community: 'komunitario',
        builtin: 'Hyepypegua'
      },
      verdictSafe: 'Seguro',
      verdictCaution: 'Cuidado',
      verdictDangerous: 'Peligroso',
      policyAllow: 'Instalación permitida',
      policyAsk: 'Revisar antes de instalar',
      policyBlock: 'Instalación bloqueada por política',
      noFindings: 'Non ten hallazgos de seguridad.',
      updateStarted: 'Actualizando habilidads instaladas...',
      actionFailed: 'Acción de habilidad falló.',
      actionLog: 'Registro de accións.',
      loadFailed: 'Hub de habilidad fallou para cargar.',
      previewFailed: 'Presentación de habilidad fallou.',
      scanFailed: 'Escaneo de seguridad fallou.',
      searchFailed: 'Busqueda de hub fallou.',
      resultCount: (count, ms) => `${count} resultado${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Oñembohasa ára: ${sources}`,
      findings: count => `${count} jeheka${count === 1 ? '' : 's'}`,
      installStarted: name => `Oñemohenda hína ${name}...`,
      uninstallStarted: name => `Oñembogue hína ${name}...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} tembiporu aty oikóva`,
    configureToolset: label => `Emohenda ${label}`,
    toggleToolset: label => `Emoambue ${label} tembiporu aty`,
    appliesToNewSessions: name => `${name} oikóta sesión pyahúpe.`,
    failedToUpdate: name => `Ndoikoporãi update ${name}`,
    sortAlpha: 'A–Z',
    bulkUpdated: count => `Updated ${count} ${count === 1 ? 'item' : 'items'} pyahu session-pe g̃uarã.`,
    usageCount: count => `oñemoĩ ${count}×`,
    emptyNoneFound: noun => `Ndoreko ${noun}`,
    emptyNothingMatches: query => `Nada oñemoîva “${query}”.`,
    emptyNoneAvailable: noun => `Ndoreko ${noun} available`,
    tabPlugins: 'Extensiones',
    searchPlugins: 'Rekove plugins...',
    pluginsCount: n => `${n} extensiones`,
    pluginsEmptyTitle: 'Ndoreko plugins',
    pluginsEmptyDesc: "Install peteĩ Git repository-gui — agent plugins ndoikéi okygua'ỹre.",
    pluginsNoMatch: 'Ndoreko plugin oñemoîva ko rekutúpe',
    pluginsLoadFailed: 'Ndohaihúi plugins',
    pluginsInstall: 'Instalar',
    pluginsInstallOk: name => `Plugin "${name}" oñemoĩma`,
    pluginsInstallFailed: 'Install ndoikoporãi',
    pluginsInstallPlaceholder: 'owner/repo térã https://github.com/owner/repo',
    pluginsRescan: 'Volver a escanear',
    pluginsRescanFailed: 'Rescan ndoikoporãi',
    pluginsStatusDisabled: 'ndoikoporãi',
    pluginsStatusEnabled: 'oikoporãi',
    pluginsSearchFailed: 'GitHub rekutú ndoikoporãi',
    pluginsDiscoverAction: query => `Rekutú GitHub-pe "${query}"`,
    pluginsDiscoverResults: (n, query) => `Repositorios "${n}" etiquetados como openamer-plugin para "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Nada oĩ GitHub-pe "${query}"-pe g̃uarã — ko rekutú oreko repositories openamer-plugin topic-gui, ha GitHub rekutú ndoikoporãi aníke oñemoĩ account. Install peteĩ owner/repo arriba`,
    pluginsStatusInactive: 'ndoikói',
    pluginsToggleFailed: 'Ndoikoporãi ñemoambue ko plugin estado'
  },
  starmap: {
    title: 'Gráfica de Memoria',
    close: 'Cerrar gráfica de memoria',
    refresh: 'Actualizar',
    memory: 'Memoria',
    filterAll: 'Todo',
    filterUsed: 'Usado',
    filterLearned: 'Aprendido',
    viewGraph: 'Gráfica',
    loadFailed: 'No se pudo cargar la gráfica de memoria',
    loading: 'Cargando…',
    emptyTitle: 'Aún no se aprendió nada',
    emptyDesc: 'A medida que OpenAmer construye habilidades y memorias para su trabajo, aparecen aquí.',
    share: 'Compartir mapa',
    shareHint:
      'Copie el código para compartir este mapa, o pegue uno para cargarlo. Solo incluye el diseño, no su texto de memoria ni de habilidades.',
    shareTitle: 'Importar / exportar mapa',
    sharePlaceholder: 'Pegue un código de mapa…',
    copy: 'Copiar código de mapa',
    copied: 'Copiado!',
    importMap: 'Importar un mapa',
    importBtn: 'Cargar',
    importEmpty: 'Pega un código de mapa para cargalo.',
    importedBadge: 'mapa importado',
    resetToMine: 'Volver al meu mapa.',
    subtitle: (nodes, clusters) => `${nodes} katupyry ${clusters} atýpe`,
    importSuccess: nodes => `Loaded peteĩ map ${nodes} ${nodes === 1 ? 'node' : 'nodes'} ndive.`
  },
  commandCenter: {
    sectionEntries: {
      usage: {
        title: 'Panel de uso',
        detail: 'Token, costo y actividad de habilidad'
      },
      sessions: {
        title: 'Sesiones panel',
        detail: 'Rekuaa, eñemoĩ ha remaneja sesión-kuéra'
      },
      system: {
        title: 'Sistema panel',
        detail: 'Gateway estado, logs, restart/update'
      }
    },
    providerNavigate: 'Navegar',
    providerSessions: 'Sesiones',
    refresh: 'Actualizar',
    refreshing: 'Actualizando...',
    noResults: 'No hay resultados coincidentes.',
    pinSession: 'Fijar sesión',
    unpinSession: 'Desfijar sesión',
    exportSession: 'Exportar sesión',
    deleteSession: 'Eliminar sesión',
    noSessions: 'Aún no hay sesiones.',
    gatewayRunning: 'Gateway corriendo',
    gatewayStopped: 'Gateway detenido',
    restartGateway: 'Reiniciar gateway',
    gatewayRestartFailed: 'Falló el reinicio del gateway.',
    updateOpenAmer: 'Actualizar OpenAmer',
    actionRunning: 'corriendo',
    actionDone: 'hecho',
    actionFailed: 'fallido',
    maintenance: {
      curatorNeverRan: 'Não rodou',
      pause: 'Pausa',
      resume: 'Retomar',
      runNow: 'Rodar agora',
      memoryData: 'Dados de memória',
      memoryDataDesc: 'Arquivos de memória integrados injetados em cada sessão',
      builtinMemory: 'Integrado',
      memoryFile: 'Memória do agente (MEMORY.md)',
      userFile: 'Perfil do usuário (USER.md)',
      empty: 'Vazio',
      resetMemory: 'Redefinir memória',
      resetUser: 'Redefinir perfil',
      resetAll: 'Redefinir ambos',
      resetFailed: 'Falha ao redefinir memória',
      running: 'Rodando...',
      viewLog: 'Log de ações',
      runOps: 'Diagnóstico',
      doctor: 'Jogua doctor',
      doctorDesc: 'Health-check install, config ha providers',
      securityAudit: 'Seguridad auditoría',
      securityAuditDesc: 'Scan config ha skills risky settings-pe g̃uarã',
      backup: 'Mbohapy respaldo',
      backupDesc: 'Zip config, memories, skills ha sesiones',
      debugShare: 'Debug compartir',
      debugShareDesc: 'Upload report + logs, jaha shareable links-pe (oñemomba 6h-pe)',
      debugShareRunning: 'Subiendo debug informe...',
      debugShareLinks: 'Compartir enlaces',
      debugShareFailed: 'Debug share ndoikoporãi',
      copyLink: 'Copiar enlace',
      linkCopied: 'Link oñekopia',
      curator: 'Habilidad curador',
      curatorDesc: "Background review oñemoñepy'apyva agent-created skills",
      curatorPaused: 'Pausado',
      curatorActive: 'Activo',
      curatorDisabled: 'Oñemboyke',
      curatorLastRun: when => `Último ejecución ${when}`,
      memoryProvider: name => `Proveedor activo: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Embopy'apy ${target}? Ko mba'e ndoikoporãi jey.`,
      resetDone: files => `Oñembopy'apy ${files}.`,
      actionStarted: name => `${name} oñepyrũ — ohechahína registro...`,
      actionFailed: name => `${name} ndoñepyrũkuaái`
    },
    actionStartedWaiting: 'Acción iniciada, esperando estado...',
    loadingStatus: 'Cargando estado...',
    recentLogs: 'Registros recientes',
    noLogs: 'Aún no se cargaron registros.',
    statSessions: 'Sesiones',
    statApiCalls: 'Llamadas API',
    statTokens: 'Tokens entrante/saliente',
    statCost: 'Coste estimado',
    loadingUsage: 'Cargando uso...',
    retry: 'Reintentar',
    dailyTokens: 'Tokens diarios',
    input: 'Entrada',
    output: 'Salida',
    noDailyActivity: 'Sin actividad diaria.',
    topModels: 'Modelos principales',
    noModelUsage: 'Aún no hay uso de modelo.',
    topSkills: 'Habilidades principales',
    noSkillActivity: 'Aún no hay actividad de habilidad.',
    logFile: 'Archivo de registro',
    logLevel: 'Nivel',
    close: 'Cerrahávo command center',
    paletteTitle: 'Comando paleta',
    back: 'Peve',
    searchPlaceholder: 'Rekutú session, views, ha actions',
    goTo: 'Ahávo',
    goToSession: 'Ahávo session',
    branches: 'Ramakuéra',
    commands: 'Comandokuéra',
    startInBranch: branch => `Conversación pyahu ${branch}-pe`,
    commandCenter: 'Comando Centro',
    appearance: 'Jehecha',
    settings: 'Ñemboheko',
    changeTheme: 'Embue theme',
    changeColorMode: 'Embue color mode…',
    pets: {
      title: 'Mymba',
      placeholder: 'Rekutú pets…',
      loading: 'Oñemyanyhẽ petdex galería…',
      error: 'Ndoikoporãi ahávo petdex gallery-pe.',
      staleBackend: 'Restart OpenAmer oiporũ haguã pets — ko backend oiko ko feature mboyve.',
      empty: 'Ndoreko pets oñemoîva.',
      turnOff: 'Off',
      turnOn: 'On',
      installed: 'Oñemohendapyre',
      generatedTag: 'Ojejapopyre',
      adoptFailed: 'Ndoikoporãi adoptávo ko pet',
      toggleFailed: 'Ndoikoporãi toggle-vo ko pet',
      noneAvailable: 'Ndoreko pets available — eleẽ peteĩ install haguã.'
    },
    generatePet: {
      title: 'Generate pet',
      placeholder: 'Emoĩ peteĩ pet description generate haguã…',
      promptHint: "Ehai peteĩ mombe'u, upéi eikutu Enter ejapo hag̃ua irundy techa.",
      readyHint: "Eikutu Enter ejapo hag̃ua irundy techa nde mombe'u guive.",
      generate: 'Ejapo',
      generating: 'Ojejapóvo…',
      retry: "Eha'ã jey",
      hatch: 'Eclosionar',
      spawning: 'Generando…',
      hatching: 'Eclosionando tu mascota…',
      hatchingSub: 'Dando vida…',
      hatched: '¡Eclosionó!',
      hatchRow: (_state, done, total) => `Dibujando el fotograma ${done} de ${total}…`,
      hatchComposing: 'Armando…',
      hatchSaving: 'Casi está listo…',
      namePlaceholder: 'Asigná un nombre a tu mascota',
      staleBackend: 'Actualizá OpenAmer para generar mascotas.',
      backgroundHint: 'Podés cerrar esto — OpenAmer te avisará cuando termine.',
      slowProviderHint: 'Esto puede tardar varios minutos',
      remix: 'Emoambue',
      remixConfirmTitle: '¿Emoambuéta ko jehecha?',
      remixConfirmBody:
        "Kóva omoheñói peteĩ aty pyahu kuatia ñepyrũrã, kóva ojeporúvo ñepyrũrã ramo. Ikatu ohasa heta aravo'i.",
      genericError: "Ojavy ñemoheñói — eñeha'ã jey térã eiporavo peteĩ ñe'ẽme'ẽ.",
      referenceImageTooLarge: "Ta'anga jehechauka ituichaiterei. Eiporu peteĩ 16 MB guýpe.",
      referenceImageInvalid: "Ndaikatúi ojelee ta'anga jehechauka. Eñeha'ã PNG, JPG, WebP térã GIF.",
      adopt: 'Eiporu',
      startOver: 'Eñepyrũ jey'
    },
    installTheme: {
      title: 'Emoinge téma…',
      pageTitle: 'Emoinge téma',
      placeholder: 'Eheka VS Code Marketplace-pe...',
      loading: 'Ojeheka hína Marketplace-pe...',
      error: 'Ndajekuaái oho Marketplace-pe.',
      empty: 'Ndorekoい tema ñanderehe.',
      install: 'Emohenda',
      installing: 'Oñemoambue...',
      installed: 'Oñemoambue',
      installs: count => `${count} instalación`
    },
    settingsFields: 'Settings rekove',
    mcpServers: 'MCP servidoras',
    archivedChats: "Chat-kuéra oñemoñepy'apyva",
    sections: {
      maintenance: 'Ñangareko',
      sessions: 'Sesión',
      system: 'Sistema',
      usage: 'Tembiapo'
    },
    sectionDescriptions: {
      maintenance: 'Diagnósticos, backup, curator ha memory dato-kuéra',
      sessions: 'Rekuaa ha remaneja sesión-kuéra',
      system: 'Estado, logs ha system action-kuéra',
      usage: 'Token, costo ha skill activity ára ha ára'
    },
    nav: {
      newChat: {
        title: 'Sesión pyahu',
        detail: 'Eñepyrũ sesión pyahu'
      },
      settings: {
        title: 'Configuración',
        detail: 'Mbohapy OpenAmer desktop'
      },
      skills: {
        title: 'Capacidades',
        detail: 'Skills, tools ha MCP servidoras'
      },
      messaging: {
        title: 'Mensajería',
        detail: 'Emoambue Telegram, Slack, Discord ha ambue'
      },
      artifacts: {
        title: "Mba'e osẽva",
        detail: "Ereko'ã outputs ojehecháva"
      }
    },
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sesiones active ${count}`,
    days: count => `${count} ára`,
    actualCost: cost => `ag̃agua ${cost}`,
    noUsage: period => `Ndorekoい tembiapo ${period} ára rupi.`,
    actions: count => `${count} tembiapo`,
    logSearchPlaceholder: 'Filtra log lines...'
  },
  messaging: {
    search: 'Buscar mensagens...',
    loading: 'Carregando plataformas de mensagens...',
    loadFailed: 'Falha ao carregar plataformas de mensagens',
    states: {
      connected: 'Conectado',
      connecting: 'Conectando',
      disabled: 'Oñemboyke',
      fatal: 'Jejavy',
      gateway_stopped: 'Messaging gateway opara',
      not_configured: 'Configuración precisio',
      pending_restart: 'Reinicio precisio',
      retrying: 'Reintentando',
      startup_failed: 'Inicio falló'
    },
    disabled: 'Desabilitado',
    unsavedChanges: 'Cambios no guardados',
    saving: 'Guardando...',
    saveChanges: 'Guardar cambios',
    saved: 'Guardado',
    replaceValue: 'Reemplazar valor actual',
    openDocs: 'Abrir documentación',
    restartToApply: 'Este cambio entrará en vigor después de reiniciar la puerta de enlace.',
    restartToReconnect: 'Nuevas credenciales entrarán en vigor después de reiniciar la puerta de enlace.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token de bot',
        help: 'Crea un bot con @BotFather, luego pega el token que te da.',
        placeholder: 'Pega el token de Telegram bot'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'IDs permitidos de Telegram',
        help: 'Recomendado. IDs numéricos separados por comas de @userinfobot. Sin esto, cualquiera puede DMear tu bot.'
      },
      TELEGRAM_PROXY: {
        label: 'URL de proxy',
        help: 'Solo necesario en redes donde está bloqueado Telegram.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token de bot',
        help: 'Crea una aplicación en el portal de desarrolladores de Discord, añade un bot, luego pega su token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'IDs permitidos de Discord',
        help: 'Recomendado. IDs de usuarios de Discord separados por comas.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Estilo de resposta',
        help: 'primeiro, todos ou desligado.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Permitir todos os usuários Discord',
        help: 'Apenas para desenvolvimento. Quando verdadeiro, qualquer pessoa pode enviar mensagens diretas ao bot sem lista de permissões.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID do canal principal',
        help: 'Canal onde o bot envia mensagens proativas (saída do cron, lembretes).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Nome do canal principal',
        help: 'Nome exibido para o canal principal nos registros e status.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Permitir todos os usuários iMessage',
        help: 'Quando verdadeiro, pular a lista de permissões BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Permitir todos os usuários Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Canal principal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Permitir todos os usuários QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Canal principal QQ',
        help: 'Canal ou grupo padrão para entrega do cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Nome do canal principal QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token do bot Slack',
        help: 'Use o token do bot obtido com OAuth & Permissões após instalar seu aplicativo Slack.',
        placeholder: 'Colar token do bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token do aplicativo Slack',
        help: 'Eipuru token app-pe oikotevẽva Socket Mode-pe.',
        placeholder: 'Emboja Slack app token'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Slack poruhára ID oñemoneĩva',
        help: "Oñemomorã. Slack poruhára ID oñemboja'óva komápe."
      },
      MATTERMOST_URL: {
        label: 'URL servidor',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID puruhára oñemoneĩva',
        help: 'Oñemoañete. ID puruhára Mattermost oñembojáva komápe.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token jeike'
      },
      MATRIX_USER_ID: {
        label: 'ID puruhára bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID puruhára Matrix oñemoneĩva',
        help: 'Oñemoañete. ID puruhára oñembojáva komápe, formato @user:server-pe.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL joaju Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL peteĩ joaju REST signal-cli oikóva.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Pumbyry papapy',
        help: 'Pe papapy ojehaíva nde signal-cli bridge-pe.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Signal poruhára oñemoneíva',
        help: "Ojehecharamóva. Signal ID oñemboja'óva komápe."
      },
      WHATSAPP_ENABLED: {
        label: 'Emoneĩ WhatsApp bridge',
        help: 'Pe toggle oĩva guýpe omohenda ijehegui. Ani repoko hese, ndereikuaáiramo reikotevẽha.'
      },
      WHATSAPP_MODE: {
        label: 'Bridge modo'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'WhatsApp poruhára oñemoneíva',
        help: "Ojehecharamóva. Pumbyry papapy térã WhatsApp ID oñemboja'óva komápe."
      }
    },
    unknown: 'Jasuka',
    hintPendingRestart: 'Restart-e gateway status bar-gui ko change-pe g̃uarã.',
    hintGatewayStopped: 'Start-e gateway status bar-gui oikytĩ hag̃ua.',
    credentialsSet: 'Credenciales mbohapy',
    needsSetup: 'Oikotevê ñemohenda',
    gatewayStopped: 'Marandu jeikeha oñemboyke',
    getCredentials: 'Eguereko nde jeikeha marandu',
    openSetupGuide: "Eipe'a kuatiañe'ẽ jeheraguapy",
    required: 'Tekotevẽva',
    recommended: "Oñemokyre'ỹva",
    advanced: count => `Oñemotenondeva (${count})`,
    noTokenNeeded:
      "Ko plataforma ndojeruréi peteĩ token ko'ápe. Eiporu kuatiañe'ẽ jeheraguapy oĩva yvate, ha upéi emombarete iguýpe.",
    enabled: 'Oñemombarete',
    clearField: key => `Embogue ${key}`,
    enableAria: name => `Emombarete ${name}`,
    disableAria: name => `Emboyke ${name}`,
    platformEnabled: name => `${name} oñemombarete`,
    platformDisabled: name => `${name} oñemboyke`,
    setupSaved: name => `${name} jeheraguapy oñeñongatu`,
    keyCleared: key => `${key} oñemopotĩ`,
    setupUpdated: name => `${name} ñemohenda oñembopyahu.`,
    failedUpdate: name => `Ndoikatúi oñembopyahu ${name}`,
    failedSave: name => `Ndoikatúi oñeñongatu ${name}`,
    failedClear: key => `Ndoikatúi oñemopotĩ ${key}`,
    platformIntro: {}
  },
  profiles: {
    renameMenu: 'Renombrar…',
    editSoul: 'Editar SOUL.md…',
    copySetup: 'Copiar configuración',
    copying: 'Copiando…',
    modelLabel: 'Modelo',
    skillsLabel: 'Habilidades',
    notSet: 'No definido',
    soulDesc: 'El sistema de prompts y las instrucciones de la persona incrustadas en este perfil.',
    soulOptional: 'opcional',
    soulPlaceholderCloned: 'clonado',
    soulPlaceholderEmpty: 'vacío',
    unsavedChanges: 'Cambios sin guardar',
    loadingSoul: 'Cargando SOUL.md…',
    emptySoul: 'SOUL.md vacío — comience escribiendo la persona…',
    saving: 'Guardando…',
    saveSoul: 'Guardar SOUL.md',
    deleteTitle: '¿Eliminar perfil?',
    deleteDescPrefix: 'Esto eliminará',
    deleteDescMid: 'y eliminará su',
    deleteDescSuffix: 'directorio. Esto no se puede deshacer.',
    soulSaved: 'SOUL.md gardi',
    failedLoad: 'Profailas nahera',
    failedDelete: 'Profailas haha',
    failedCopy: "Comando setup ha'a",
    failedLoadSoul: 'SOUL.md nahera',
    failedSaveSoul: 'SOUL.md gardi',
    failedCreate: "Profailas ha'e",
    failedRename: 'Profailas renomear',
    close: 'Cerrar perfiles',
    nameHint: 'Letras minúsculas, dígitos, guiones y guiones bajos. Debe empezar con letra o dígito.',
    title: 'Perfiles',
    search: 'Buscar perfiles...',
    loading: 'Cargando perfiles...',
    newProfile: 'Nuevo perfil',
    allProfiles: 'Todos los perfiles',
    showAllProfiles: 'Mostrar todos los perfiles',
    manageProfiles: 'Administrar perfiles…',
    autoColor: 'Automático',
    noProfiles: 'Aún no hay perfiles.',
    selectPrompt: 'Seleccione un perfil para ver sus detalles.',
    refresh: 'Actualizar perfiles',
    refreshing: 'Actualizando perfiles',
    default: 'Predeterminado',
    env: 'Entorno',
    defaultBadge: 'Predeterminado',
    rename: 'Renombrar',
    deleting: 'Eliminando...',
    createDesc: 'Los perfiles son entornos independientes de OpenAmer: configuración, habilidades y SOUL.md separados.',
    nameLabel: 'Nombre',
    cloneFrom: 'Clonar desde',
    cloneFromNone: 'Ninguno (en blanco)',
    cloneFromDesc: 'Copia la configuración, las habilidades y SOUL.md del perfil fuente seleccionado.',
    cloneFromDefault: 'Clonar desde predeterminado',
    cloneFromDefaultDesc: 'Copia la configuración, las habilidades y SOUL.md de su perfil predeterminado.',
    nameRequired: 'El nombre es obligatorio.',
    creating: 'Creando...',
    createAction: 'Crear perfil',
    renameTitle: 'Renombrar perfil',
    renameDescPrefix: 'El renombrar actualiza el directorio del perfil y cualquier script envolvente en',
    renameDescSuffix: '.',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Emoambue ${name}-pe`,
    actionsFor: name => `Tembiapo ${name}-pe g̃uarã`,
    color: 'Kolóre…',
    colorFor: name => `Kolóre ${name}-pe g̃uarã`,
    setColor: color => `Emohenda kolóre ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `System prompt / persona profile ko'ápe.
Eheja vakáre OpenAmer default ${mode} g̃uarã.`,
    invalidName: hint => `Téra ndoikói. ${hint}`,
    newNameLabel: 'Téra pyahu',
    renaming: 'Oñemoambue...',
    created: 'Profile oikambúma',
    renamed: 'Profile oñemoambue',
    deleted: 'Profile oñembohasáma',
    setupCopied: 'Setup command oñembohapýma'
  },
  cron: {
    close: 'Cron haha',
    title: 'Jogos programados',
    search: 'Buscar jogos cron...',
    loading: 'Carregando jogos cron...',
    states: {
      enabled: 'habilitado',
      scheduled: 'programado',
      running: 'corriendo',
      paused: 'pausado',
      disabled: 'desabilitado',
      error: 'erro',
      completed: 'completado'
    },
    deliveryLabels: {
      local: 'Este desktop',
      email: 'Correo',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Diariamente',
      weekdays: 'días de la semana',
      weekly: 'Semanalmente',
      monthly: 'Mensualmente',
      hourly: 'Por hora',
      'every-15-minutes': 'Cada 15 minutos',
      custom: 'Personalizado'
    },
    scheduleHints: {
      daily: 'Todos los días a las 9:00 AM',
      weekdays: 'De lunes a viernes a las 9:00 AM',
      weekly: 'Cada lunes a las 9:00 AM',
      monthly: 'El primer día de cada mes a las 9:00 AM',
      hourly: 'Al inicio de cada hora',
      'every-15-minutes': 'Cada 15 minutos',
      custom: 'Sintaxis de cron o lenguaje natural'
    },
    days: {
      '0': 'domingo',
      '1': 'lunes',
      '2': 'Martes',
      '3': 'Miércoles',
      '4': 'Jueves',
      '5': 'Viernes',
      '6': 'Sábado',
      '7': 'Domingo'
    },
    failedSave: 'Falta surje crono job',
    editTitle: 'Modificar crono job',
    createTitle: 'Nuevo crono job',
    editDesc: 'Atualizar programación, prompt o destinatario. Cambios aplican en próximo run.',
    createDesc:
      'Programar prompt pa surjir automaticamente. Uso sintaxis crono o frase natural como "cada 15 minutos".',
    nameLabel: 'Nome',
    namePlaceholder: 'Resumo matinal',
    promptPlaceholder: 'Resumi meis threads desunreados de Slack y me envía os 5 primarios...',
    frequencyLabel: 'Frecuencia',
    deliverLabel: 'Destinar a',
    deliverNeedsHomeChannel: 'Primeiro defina un canal de inicio',
    modelLabel: 'Modelo',
    modelDefault: 'Predeterminado (modelo global)',
    customScheduleLabel: 'Crono personalizado',
    customPlaceholder: '0 9 * * * o días laborables ás 9:00',
    customHint: 'Expresión crono, o frases como "cada hora" ou "días laborables ás 9:00".',
    optional: 'Opcional',
    promptRequired: 'Prompt é requerido.',
    promptScheduleRequired: 'Prompt e programación son requeridos.',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `ára ${value}`,
    everyDayAt: time => `Opa ára ${time}-pe`,
    weekdaysAt: time => `Ára rembiapo ${time}-pe`,
    everyDayOfWeekAt: (day, time) => `Opa ${day} ${time}-pe`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mes ára ${dayOfMonth} ${time}-pe`,
    topOfHour: 'Opa hora ñepyrũvo',
    everyHourAt: minute => `Opa hora :${minute}-pe`,
    newCron: 'Cron pyahu',
    emptyDescNew: 'Emohenda prompt petẽi cron expression-pe. OpenAmer ombohasata ha emohenda results-pe reiporũva.',
    emptyDescSearch: "Ejerure ambue mba'épe",
    emptyTitleNew: 'Ndói kei job schedule-va',
    emptyTitleSearch: 'Ndói match-va',
    last: 'Kuarahy:',
    next: 'Upéi:',
    noRuns: 'Ndói run-va',
    manage: 'Maneja',
    showRuns: 'Ehecha run-kuéra',
    hideRuns: "Emohye'ã run-kuéra",
    runHistory: "Oñe'ẽ araka'e",
    actionsFor: title => `Tembiapo ${title}-pe g̃uarã`,
    actionsTitle: 'Cron job tembiapo',
    resume: 'Epytyvõ cron',
    pause: 'Epytyvõ cron',
    resumeTitle: 'Epytyvõ',
    pauseTitle: 'Mbyepoti',
    triggerNow: "Embohasa ko'ág̃a",
    edit: 'Mbojapova cron',
    deleteTitle: '¿Emohasáta cron job?',
    deleteDescPrefix: "Ko'ápe oñembohasáta ",
    deleteDescSuffix: " tapeteapy. Ohejáta pya'eite ojejapo.",
    deleting: "Ojeipe'ahína...",
    resumed: 'Cron oñepyrũjeýma',
    paused: 'Cron oñemboyke',
    triggered: 'Cron ojejapo',
    deleted: "Cron ojeipe'áma",
    created: 'Cron oñemoheñóima',
    updated: 'Cron oñembohekopyahúma',
    failedLoad: 'Ndoikói oñemyenyhẽ cron rembiapo',
    failedUpdate: 'Ndoikói oñembohekopyahu cron rembiapo',
    failedTrigger: 'Ndoikói ojejapo cron rembiapo',
    failedDelete: "Ndoikói ojeipe'a cron rembiapo",
    promptLabel: "Ñe'ẽme'ẽ",
    scheduleRequired: 'Oñeikotevẽ aravo.',
    scriptOnlyEditHint: "Tembiapo script añónte (ndaipóri AI ñe'ẽme'ẽ). Tembiapo ID:",
    saveChanges: 'Eñongatu ñemoambue',
    createAction: 'Ejapo cron',
    tabs: {
      jobs: 'Tembiapo',
      blueprints: 'Plano'
    },
    blueprints: {
      tab: 'Plano',
      startFrom: 'Eñepyrũ guive',
      custom: 'Ndeipotáva',
      subtitle: 'Automatización ojejapopáma',
      dialogDesc: "Emyenyhẽ umi mba'emi'i ha emoĩ aravo.",
      scheduleIt: 'Programá ey',
      scheduling: 'Programando...',
      scheduled: 'Plano programado',
      loading: 'Cargando planos...',
      failedLoad: 'No se pudieron cargar los planos',
      emptyTitle: 'No hay planos disponibles',
      emptyDesc: 'No hay planos de automatización disponibles en este servidor.'
    },
    runOk: 'Oĩma',
    runFailed: 'Ndoikói'
  },
  artifacts: {
    refreshing: 'Arra refreshena',
    indexing: 'Arreia recente sesión indexando',
    tabAll: 'Ora',
    tabImages: 'Imágenes',
    tabFiles: 'Arreia',
    tabLinks: 'Enlaces',
    noArtifactsTitle: 'Arreia nenhũ',
    noArtifactsDesc: 'Imágenes generadas y outputs de arreia aparecerán aquí.',
    failedLoad: 'Arreia no cargaron',
    openFailed: 'Apertura falló',
    itemsImage: 'Imágenes',
    itemsLink: 'Enlaces',
    itemsFile: 'Arreia',
    itemsGeneric: 'Elementos',
    zero: '0',
    colTitleLink: 'Titular del enlace',
    colTitleFile: 'Nombre',
    colTitleDefault: 'Titular / nombre',
    colLocationLink: 'URL',
    colLocationFile: 'Camino',
    search: 'Buscar artefactos...',
    refresh: 'Actualizar artefactos',
    rangeOf: (start, end, total) => `${start}-${end} de ${total}`,
    goToPage: (itemLabel, page) => `Ir a ${itemLabel} la página ${page}`,
    colLocationDefault: 'Tenda',
    colSession: 'Ñembyaty',
    kindImage: "Ta'anga",
    kindFile: 'Kuatia',
    kindLink: 'Joaju',
    chat: 'Ñemongeta',
    copyUrl: 'Embohasa URL',
    copyPath: 'Embohasa tape'
  },
  sidebar: {
    groupAriaUngrouped: 'Añípare sesiones por espacio de trabajo',
    showProjects: 'Mostrar proyectos',
    showSessions: 'Mostrar sesiones',
    groupTitleGrouped: 'Desagrupar sesiones',
    groupTitleUngrouped: 'Agrupar por espacio de trabajo',
    allPinned: 'Todo aquí está fijado. Desenganche un chat para mostrarlo en los últimos.',
    shiftClickHint: 'Clique con Shift para fijar un chat',
    noWorkspace: 'Sin espacio de trabajo',
    noProject: 'Sin proyecto',
    projectEmpty: 'Sin sesiones aún',
    noSessions: 'Sin sesiones aún',
    projects: {
      sectionLabel: 'Proyectos',
      newButton: 'Nuevo proyecto',
      createTitle: 'Nuevo proyecto',
      createDesc: 'Nombre un espacio de trabajo y añadir uno o más carpetas.',
      renameTitle: 'Renombrar proyecto',
      addFolderTitle: 'Añadir carpeta',
      namePlaceholder: 'p. ej. Skunkworks',
      foldersLabel: 'Carpetas',
      ideaLabel: 'Ideia',
      ideaPlaceholder: 'Que es este proyecto? (guardado en IDEA.md)',
      ideaGenerate: 'Generar idea',
      ideaGenerating: 'Generando…',
      ideaShuffle: 'Barajar plantillas',
      noFolders: 'Sin carpetas añadidas.',
      addFolder: 'Añadir carpeta',
      primaryBadge: 'Primario',
      removeFolder: 'Quitar',
      create: 'Crear',
      menu: 'Acciones del proyecto',
      menuRename: 'Renombrar',
      menuAppearance: 'Apariencia',
      noColor: 'Sin color',
      menuAddFolder: 'Añadir carpeta',
      menuSetActive: 'Establecer activo',
      menuDelete: 'Eliminar',
      reveal: 'Mostrar en carpeta',
      copyPath: 'Copiar ruta',
      removeFromSidebar: 'Ocultar en barra lateral',
      createFailed: 'No se pudo crear el proyecto',
      staleBackend:
        'Actualizar el backend de OpenAmer para crear proyectos — tu backend es más antiguo que esta aplicación de escritorio (Configuración → Actualizaciones → Backend).',
      deleteConfirm:
        'Esto elimina el proyecto guardado de OpenAmer. Archivos, repos de git y worktrees permanecen sin tocar.',
      startWork: 'Nuevo worktree',
      newWorktreeTitle: 'Nuevo worktree',
      newWorktreeDesc: 'Nombre la rama para este worktree.',
      branchPlaceholder: 'p. ej. mi-característica',
      baseBranchPlaceholder: 'Buscar ramas…',
      baseBranchNone: 'No se encontraron ramas',
      startWorkFailed: 'No se pudo crear worktree',
      convertBranch: 'Convertir una rama…',
      convertBranchTitle: 'Convertir una rama',
      convertBranchDesc: 'Abrir ramas verificadas, o crear un worktree para una rama libre.',
      convertBranchPlaceholder: 'Buscar ramas…',
      convertBranchInstead: 'Convertir una rama existente',
      branchOpenExisting: 'abrir',
      branchSwitchHome: 'cambiar al hogar',
      branchCreateWorktree: 'nuevo worktree',
      branchesLoading: 'Cargando ramas…',
      noBranches: 'No se encontraron ramas',
      removeWorktree: 'Eliminar worktree',
      removeWorktreeFailed: 'No se pudo eliminar worktree (Cambios no confirmados?)',
      removeWorktreeConfirm:
        'Eliminarlo de git (borra el directorio del worktree; la rama permanece), o simplemente ocultar la vía del lateral y dejar el worktree en el disco.',
      removeWorktreeDirty:
        'Este worktree tiene cambios no confirmados. Elimínalo forzadamente (descarta esos cambios), o simplemente oculta la vía y manténlo en el disco.',
      forceRemove: 'Eliminar forzadamente',
      back: 'Todos los proyectos',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Eipe'a ${label}`,
      reorder: label => `Embojopyru jey ${label}`,
      toggle: label => `Emoambue ${label} sesión`
    },
    nav: {
      messaging: 'Mensajería',
      artifacts: 'Artefactos',
      'new-session': 'Ñembyaty pyahu',
      skills: 'Ikatúva'
    },
    searchAria: 'Sesiones de busca',
    searchPlaceholder: 'Sesiones de busca…',
    clearSearch: 'Limpiar búsqueda',
    results: 'Resultados',
    pinned: 'Fijado',
    sessions: 'Sesiones',
    cronJobs: 'Tareas cron',
    groupAriaGrouped: 'Mostrar sesiones en una lista',
    loading: 'Cargando…',
    loadMore: 'Cargar más',
    row: {
      pin: 'Fijar',
      unpin: 'Desfijar',
      copyId: 'Copiar ID',
      export: 'Eguenohẽ',
      branchFrom: 'Takuára',
      rename: 'Emoambue héra',
      archive: 'Eñongatu',
      newWindow: 'Ovetã pyahu',
      hideTabBar: 'Eñomi pestaña barra',
      openInNewTab: "Ire'ẽ taquaty pyahu",
      openInSplit: "Ire'ẽ taquaty joaju",
      copyIdFailed: 'Ndajukytýi session ID',
      actionsFor: title => `Tembiapo ${title} guarã`,
      sessionActions: 'Session tembiapo',
      sessionRunning: "Session oñembosako'i",
      needsInput: 'Oprecisa ne rembiapo',
      waitingForAnswer: 'Orepoty ne ñembohovái',
      finishedUnread: "Katu — nda'ejúi",
      backgroundRunning: "Tembiapo oñembosako'i yvoty",
      handoffOrigin: platform => `Oñemoambue ${platform} guive`,
      ownedByProfile: profile => `Perfil: ${profile}`,
      renamed: 'Oñemoambue',
      renameFailed: 'Ndambueíi',
      renameTitle: 'Emoambue session',
      renameDesc: "Eme'ẽ ko ñemongu'e peve peteĩ téra. He'i'i ramo oñembyahýi.",
      untitledPlaceholder: "Session he'ise'i",
      untitledChat: id => `Ñomongeta ${id}`,
      ageNow: "ko'ágã",
      ageDay: 'á',
      ageHour: 'ar',
      ageMin: 'min'
    },
    noMatch: query => `Ndaipóri ñembyaty ojojáva “${query}”.`,
    newSessionIn: label => `Sesión pyahu ${label}-pe`,
    showMoreIn: (count, label) => `Ehechauka ${count} hetave ${label}-pe`,
    loadCount: step => `Ehenyhẽ ${step} hetave`,
    dateDivider: {
      today: 'Ko ára',
      yesterday: 'Kuehe',
      thisWeek: 'Ko semana',
      lastWeek: 'Semana okakuaa',
      thisMonth: 'Ko jasy'
    }
  },
  composer: {
    placeholderStarting: 'Iniciando OpenAmer...',
    placeholderReconnecting: 'Reconectando con OpenAmer…',
    placeholderFollowUp: 'Enviar seguimiento',
    startVoice: 'Iniciar conversación de voz',
    queueMessage: 'Fila mensaje',
    steer: 'Dirigir la ejecución actual',
    stop: 'Parar',
    send: 'Enviar',
    speaking: 'Hablando',
    transcribing: 'Transcribiendo',
    thinking: 'Pensando',
    muted: 'Silenciado',
    listening: 'Escuchando',
    muteMic: 'Silenciar micrófono',
    unmuteMic: 'Reactivar micrófono',
    stopListening: 'Parar escucha y enviar',
    stopShort: 'Parar',
    endConversation: 'Terminar conversación de voz',
    endShort: 'Terminar',
    stopDictation: 'Parar dictado',
    transcribingDictation: 'Transcribiendo dictado',
    voiceDictation: 'Dictado de voz',
    speakReplies: 'Leer respuestas en voz alta',
    stopSpeakingReplies: 'Parar de leer respuestas en voz alta',
    lookupLoading: 'Buscando…',
    lookupNoMatches: 'Sin coincidencias.',
    lookupTry: 'Intente',
    lookupOr: 'o',
    commonCommands: 'Comandos comunes',
    hotkeys: 'Atajos',
    helpFooter: 'abre el panel completo · tecla de retroceso desinstala',
    commandDescs: {
      '/help': 'lista completa de comandos + atajos',
      '/clear': 'iniciar una nueva sesión',
      '/resume': 'continuar una sesión previa',
      '/details': 'controlar el nivel de detalle del transcript',
      '/copy': 'copiar selección o último mensaje del asistente',
      '/quit': 'salir de openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'referenciar archivos, carpetas, urls, git',
      'composer.slash': 'paleta de comandos slash',
      'composer.help': 'esta ayuda rápida (eliminar para cancelar)',
      'composer.sendNewline': 'envia · Shift+Enter ypy pyahu',
      'composer.sendQueued': 'envia pe turn oñemoirũva',
      'keybinds.openPanel': 'atuete keyboard shortcuts',
      'composer.cancel': 'perre popover · pytyvõ',
      'composer.history': "Mbojere ovetã'i / tembiasakue"
    },
    queueStuckTitle: "Porã oquejapegua oje'ẽ",
    queueStuckBody: "Oquejapegua porã oje'ẽ. Oje'ẽ oquejapegua.",
    previewUnavailable: "Porã oje'ẽ",
    dictating: "Oje'ẽ",
    preparingAudio: "Oha'e oje'ẽ",
    speakingResponse: "Oha'e oje'ẽ",
    readingAloud: "Oha'e oje'ẽ",
    themeSuggestions: "Oha'e oje'ẽ oha'e",
    noMatchingThemes: "Oha'e oje'ẽ oha'e",
    themeTryPre: "Oje'ẽ",
    themeTryPost: '.',
    attachLabel: "Oje'ẽ",
    files: "Oha'e oje'ẽ",
    folder: "Oha'e oje'ẽ",
    images: "Oha'e oje'ẽ",
    pasteImage: "Oje'ẽ oha'e",
    url: "Oha'e oje'ẽ",
    promptSnippets: "Oha'e oje'ẽ oha'e",
    tipPre: "Oje'ẽ oha'e",
    tipPost: "Oha'e oje'ẽ oha'e",
    message: 'Marandu',
    wakingProfile: profile => `Oñemombarete ${profile}...`,
    newSessionPlaceholders: [
      "Mba'épa ñambogue?",
      "Eme'ẽ OpenAmer peteĩ tembiapo",
      "Mba'épa reipota?",
      "Emyatyrõ mba'épa reprecisa",
      "Mba'épa ñambohopy?",
      'Epreguntáke',
      'Eñepyrũ peteĩ meta'
    ],
    followUpPlaceholders: [
      "Emoĩ peteĩ ñemongu'e",
      "Eme'ẽ ambue tata",
      'Ehechaukave',
      "Mba'épa oho?",
      'Eseguíke',
      "Eme'ẽve",
      'Emoambue térã seguíke'
    ],
    attachUrlTitle: 'Emoĩ peteĩ URL',
    attachUrlDesc: "OpenAmer ojekuaa pe página ha ome'ẽ context ko turn-pe.",
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Emoĩ pe URL pukuku, paje: ',
    attach: 'Emoĩ',
    queued: count => `${count} Oha'arõ`,
    queuedPaused: count => `${count} Oha'arõ — ojejoko`,
    attachmentOnly: 'Turn attachment añónte',
    emptyTurn: 'Turn yvoty',
    attachments: count => `${count} adjunto${count === 1 ? '' : 's'}`,
    editingInComposer: 'Oñemoambue composer-pe',
    editingQueuedInComposer: 'Oñemoambue turn oñemoirũva composer-pe',
    queueEdit: 'Emoambue',
    queueSendNext: 'Upéi',
    queueSend: 'Envia',
    queueDelete: 'Epytyvõ',
    queueResume: 'Eseguíke',
    queueResumeTip: 'Oñepara Stop-pe — seguíke envia pe turn oñemoirũva',
    previewLabel: label => `Jehecha mboyve ${label}`,
    couldNotPreview: label => `Ndajukytýi preview ${label}`,
    removeAttachment: label => `Saka ${label}`,
    snippetsTitle: "Ñe'ẽme'ẽ pehẽngue",
    snippetsDesc: "Eiporavo peteĩ ñe'ẽme'ẽ ñepyrũrã oñemoĩ hag̃ua jehaipyrépe.",
    dropFiles: 'Eity marandurenda embojuaju hag̃ua',
    dropSession: 'Eitypo embojoaju hag̃ua ko ñomongeta',
    snippets: {
      codeReview: {
        label: 'Kódigo jehechajey',
        description: "Ehechajey ko ñemoambue ko'ág̃a rehegua: jepysokue, caso límite ojehejáva ha prueba oikymbyréva.",
        text: "Ehechajey ko mba'e jejavy, jepysokue ha prueba oikymbyréva rehe."
      },
      implementationPlan: {
        label: 'Plan implementación',
        description: "Ehai peteĩ rape rejapo mboyve kódigo, upéicha ñemoambue oñemomba'e peteĩ mba'e ári.",
        text: 'Ejapo peteĩ plan implementación mbykymi reñemoambue mboyve kódigo.'
      },
      explainThis: {
        label: "Emohesakã ko mba'e",
        description: "Emombe'u mba'éichapa oiko kódigo ojeiporavóva ha embojoaju umi kuatiañe'ẽ tee ndive.",
        text: "Emohesakã mba'éichapa oiko ko mba'e ha ehechauka chéve umi kuatiañe'ẽ tee."
      }
    },
    promptLab: {
      title: 'Laboratorio de prompts',
      description: 'Eheka, eheka por tema, térã ñehesakỹ che prompts.',
      searchPlaceholder: 'Eheka prompts',
      saved: 'Prompts ñehesakỹ',
      savedEmpty: 'Ndaipóri prompt ñehesakỹ',
      topicsTitle: 'Temakỹ',
      showLess: 'Ehecha menos',
      showMore: 'Ehecha mbyve',
      filterAll: 'Opavavé',
      filterCore: 'OpenAmer',
      filterOwn: 'Che añe',
      empty: 'Ndaipóri prompt oĩ',
      emptyHint: 'Eiporavo tema ambue térã emopotĩe eheka.',
      newPrompt: 'Prompt pyahu',
      newPromptTitle: 'Ñeisatyrý',
      newPromptBody: 'Texto prompt con [placeholders]',
      savePrompt: 'Ñehesakỹ prompt',
      cancelPrompt: 'Eheja',
      bookmark: 'Eñemoatĩ prompt',
      unsavePrompt: "Eipe'a moatĩ",
      removePrompt: "Eipe'a prompt",
      suggestedByCore: "OpenAmer oñemoñe'ẽ",
      createdByYou: "Che oñemohu'ã",
      insertHint: 'prompt je ojoguáva o compositor-pe',
      topics: {
        analyze: 'Eanalisá',
        ask: 'Preguntá',
        assist: 'Asistí',
        followUp: 'Seguimiento',
        code: 'Código',
        create: 'Creá',
        edit: 'Editá',
        learn: 'Aprendé',
        optimize: 'Optimizá',
        personalize: 'Personalizá',
        prepare: 'Prepará',
        troubleshoot: 'Diagnosticá'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Compará el análisis asistido por IA con el análisis manual para [purpose]: fortalezas, puntos ciegos y qué método gana en cada caso.',
          title: 'Compará la IA con el análisis manual'
        },
        'compare-options': {
          body: 'Listá las ventajas y desventajas de [Option A] y [Option B] para [project] con los mismos criterios, y recomendá una con la razón.',
          title: 'Pesá las opciones A y B'
        },
        'compare-history': {
          body: 'Compará cómo se comportaron [projects or approaches] durante [time range] y extraé las lecciones que todavía aplican.',
          title: 'Compará el rendimiento pasado'
        },
        'summarize-differences': {
          body: 'Resumí las diferencias clave entre [tool 1] y [tool 2] para [use case] en una tabla: capacidad, costo, esfuerzo, riesgo.',
          title: 'Resumí las diferencias entre herramientas'
        },
        'root-cause': {
          body: 'Analizá [symptom] y separá la causa raíz del efecto secundario. Para cada hipótesis, nombrá la comprobación que la refutaría.',
          title: 'Separá la causa del síntoma'
        },
        'measure-claim': {
          body: 'Mi afirmación es [claim]. Definí la medición exacta que la probaría o refutaría, luego ejecutala y reportá el número.',
          title: 'Convertí una afirmación en una medición'
        },
        'clarify-scope': {
          body: 'Antes de implementar [task], preguntame las cinco preguntas cuyas respuestas cambiarían más el diseño.',
          title: 'Aclará antes de construir'
        },
        'challenge-assumptions': {
          body: "Emoirũ opaite pe tembiapo ko'ápe ojejehecha va'ekue [area] rehegua. Emarka mba'épa ojehechaukue haguã ha mba'épa ha'e peteĩ jehecha",
          title: 'Ehechauka tembiapo ndojehecháiva'
        },
        'whats-missing': {
          body: "Mba'épa ojehecha'ỹva ko'ápe ikatu haguã [goal] oje'éva opa? Emoirũ pe ojehecha'ỹva evidence, tests, docs ha error handling-pe",
          title: "Mba'épa ojehecha'ỹva"
        },
        'decision-record': {
          body: "Emymbapy peteĩ decision record [decision] rehegua: context, options considered, choice, consequences, ha mba'épa ikatu omoambue",
          title: 'Emymbapy peteĩ decision record'
        },
        'second-opinion': {
          body: "Reikatu ha'e peteĩ reviewer skeptik [plan or code] rehegua. Moõpa rehecha ikatu oñembyai ha mba'épa hína pe guard ipy'aguapyvéva",
          title: 'Ejerure peteĩ opinion'
        },
        'plan-my-day': {
          body: "Emoirũ pe tembiapo open ko project-pe impact-pe ha eiporũ mbohapy mba'e apyta haguã ko árape, ha imba'épa",
          title: 'Eplaniza che ára'
        },
        'summarize-thread': {
          body: "Esumariza ko conversation: decisions made, open questions, ha mba'épa oiko upéi. Epyta 150 words guasápe",
          title: 'Esumariza ko thread'
        },
        'draft-reply': {
          body: "Emymbapy peteĩ reply [message]-pe che voice-pe: short, factual, no filler. Emoirũ pe peteĩ mba'e apyta haguã",
          title: 'Emymbapy peteĩ reply'
        },
        checklist: {
          body: "Emoirũ [goal] peteĩ ordered checklist-pe verification step-ndive, ikatu haguã mba'eve oje'éva opa evidence-ndive",
          title: "Emoirũ ko'ápe peteĩ checklist"
        },
        'meeting-notes': {
          body: "Emoirũ ko'ã notes action items-pe owner ha next step-ndive, upéi emoirũ mba'épa ndoje'éiva",
          title: 'Notes action items-pe'
        },
        'resume-work': {
          body: "Ekenẽ pe current state ko project-pe ha echeme moõpa ñaoñembyaty, mba'épa ojehechauka ha pe single next step",
          title: 'Epyta moõ jepýpe'
        },
        'find-open-todos': {
          body: 'Esearch ko project-pe TODO, FIXME ha half-finished code paths, upéi e-rank risk-pe',
          title: 'Eheká open ends'
        },
        'recap-session': {
          body: "Erecap pe last session [topic] rehegua: mba'épa oñemoambue disk-pe, mba'épa oje'éiva ha mba'épa oikotevẽ proof",
          title: 'Erecap pe last session'
        },
        'catch-up-changes': {
          body: "Ehechauka che mba'épa oñemoambue ko repo-pe [date or commit]-gui ha e-separate behaviour changes refactors ha formatting-gui",
          title: 'Ehecha los cambios'
        },
        'restore-context': {
          body: 'Reconstruí mi contexto para [task] a partir del repo y las notas: qué hace, cómo se prueba y dónde suele romperse.',
          title: 'Restaurá mi contexto'
        },
        'code-review': {
          body: 'Revisá el cambio actual buscando regresiones, casos límite perdidos y tests faltantes. Informá los hallazgos por severidad, con el archivo y la línea.',
          title: 'Revisión de código'
        },
        'implementation-plan': {
          body: 'Escribí un plan de implementación breve antes de tocar el código: archivos, orden de los cambios, riesgos y cómo se verifica cada paso.',
          title: 'Plan de implementación'
        },
        'explain-this': {
          body: 'Explicame cómo funciona esto y señalame los archivos clave: punto de entrada, flujo de datos y la parte no obvia.',
          title: 'Explicame este código'
        },
        'write-tests': {
          body: 'Escribí los tests que le faltan a este cambio, incluido uno que falle antes de la corrección. Ejecutalos y mostrame la salida.',
          title: 'Escribí los tests que faltan'
        },
        'find-bug': {
          body: 'Descubrí por qué pasa [symptom]. Formulá una hipótesis a la vez, probala o refutala con una medición y solo después cambiá el código.',
          title: 'Encontrá el error'
        },
        'tighten-diff': {
          body: 'Reducí este cambio al diff más pequeño que resuelve el problema. Listá lo que dejarías afuera y por qué.',
          title: 'Mantené el diff pequeño'
        },
        'scaffold-feature': {
          body: 'Armá [feature] de punta a punta: modelo de datos, punto de entrada, tests y documentación. Nombrá cada archivo que creás.',
          title: 'Armá una funcionalidad'
        },
        'write-readme': {
          body: 'Escribí un README para este proyecto: qué hace, cómo se ejecuta, cómo se verifica que funciona y los límites conocidos.',
          title: 'Escribí el README'
        },
        'api-endpoint': {
          body: 'Agregá un endpoint para [resource]: ruta, validación, casos de error y un test por caso. Seguí los patrones existentes.',
          title: 'Agregá un endpoint'
        },
        'ui-component': {
          body: 'Construí [component] con los primitivos existentes: estados de carga, vacío, error y lleno, más acceso por teclado.',
          title: 'Construí un componente de UI'
        },
        'sample-data': {
          body: 'Generá datos de muestra realistas para [entity]: 20 filas que expongan los casos límite que la UI debe soportar.',
          title: 'Generá datos de muestra'
        },
        'rename-across': {
          body: "Emoambue [old name] ko [new name] opa ohova'erãme, oĩva'erã testyrã, dokumentyrã ha configuración-pe. Ehecha lista oĩva'erã mboyve emoambue.",
          title: 'Emoambue ko kódigo opavóme'
        },
        'extract-function': {
          body: "Eipe'a [block] ha ehai funzione jepegua, oĩ test. Eipyvy ko behaviour ogueregua, ha ehai mba'e reko che ñe'ẽ rrécha.",
          title: "Eipe'a ha ehai funzione"
        },
        'migrate-api': {
          body: "Eiguerove [call site] ko [new API]-g̃uarã. Ehai opa behaviour-diferencia, ha oĩ test ohova'erãme peteĩrã.",
          title: 'Eiguerove ko API nuevág̃uarã'
        },
        'update-deps': {
          body: "Emoambue [dependency] ko versión compatible nuevapy, eñe'ẽ chek-rã, ha ehai mba'e que broke ha diff que omy.",
          title: 'Emoambue dependénci-arã'
        },
        'format-pass': {
          body: "Eñe'ẽ formatter [path]-pe ko commit ipekua, ko che mba'e real oúva va'ekue oje reads hag̃ua. Ehai prueba diff formato añónte.",
          title: 'Formato-pase añónte'
        },
        'tour-codebase': {
          body: "Che ñe'ẽ tour de lectura ko kódigo añeteguáre: cinco archivos que oexplika opavóme, orden che rrécha, peteĩ frase peteĩrã.",
          title: "Eñe'ẽ tour ko kódigo añeteguáre"
        },
        'teach-concept': {
          body: "Eñe'ẽ che [concept] ha'e añetegua, ema'épa che [related thing] reko ñe'ẽmba'e, peteĩ ejemplo resuelto ha peteĩ trampa.",
          title: "Eñe'ẽ che añetegua"
        },
        'trace-dataflow': {
          body: "Eseguí [value] emi sistema-pe oje enters ha'e oñeñaty ha oje render. Emoambue peteĩ salto je archivo ha función.",
          title: "Eseguí datos ñe'ẽmba'e"
        },
        'quiz-me': {
          body: 'Ehasá che [topic] reko cinco pregunta que oikovéva, ha ehai ko ohayhuva che.',
          title: 'Ehasá che'
        },
        'reading-list': {
          body: "Che ñe'ẽ lista de lectura mbyky [topic] reko: fuente priméra oúva mboyve, peteĩrã je mba'e opa'ỹva ha mba'e no opa'ỹva.",
          title: 'Ehai lista de lectura'
        },
        'profile-hotpath': {
          body: "Eñe'ẽ perfil [path or function] ha ehai top tres kosto númerorã. Eimomba'ẽve mba'e hasta que medición oje repiti.",
          title: "Eñe'ẽ perfil ko path caliente"
        },
        'reduce-tokens': {
          body: "Eipyvy [prompt or request] token kosto mbohapy ha eipyvy mba'e oikovéva mba'e opa'ỹva. Ehecha oĩva mboyve ha oĩva oúva.",
          title: 'Eipyvy token kosto'
        },
        'cache-plan': {
          body: "Ehai ñe'ẽ cache [call] reko: clave, invalidación, vevýi riesgo ha test que ohecha'ẽve lectura vevýi no oiko.",
          title: 'Emoji caché'
        },
        'query-tuning': {
          body: 'Hacé [query] más rápido y mostrá el plan antes y después. Si el plan no cambia, decilo y pará.',
          title: 'Ajustá la consulta'
        },
        'bundle-size': {
          body: 'Explicá qué hizo crecer [bundle] en [size] y quitalo sin cambiar el comportamiento. Probá la diferencia de tamaño.',
          title: 'Achicá el bundle'
        },
        'set-tone': {
          body: 'De ahora en más respondé en [tone, p. ej. directo y corto]. Mantené el código y los commits en inglés.',
          title: 'Fijá el tono'
        },
        'set-format': {
          body: 'Respondé con el resultado primero, después como máximo tres líneas de apoyo. Sin preámbulo, sin resumen al final.',
          title: 'Fijá el formato de la respuesta'
        },
        'define-boundaries': {
          body: 'Acordate estas reglas para este proyecto: siempre [hacé esto], nunca [hacé aquello]. Aplicalas sin volver a preguntar.',
          title: 'Definí lo que sí y lo que no'
        },
        'remember-context': {
          body: 'Guardá esto como contexto permanente: [fact]. Usalo en sesiones futuras sin preguntar.',
          title: 'Acordate este contexto'
        },
        'explain-my-style': {
          body: 'Leé mis últimos mensajes y describí mi estilo de trabajo en cinco puntos, después decime qué deberías cambiar para ajustarme a él.',
          title: 'Leé mi estilo'
        },
        'release-checklist': {
          body: 'Escribí la lista de verificación de la versión [version]: qué está verificado, qué se lanza, qué se anuncia y cuál es el disparador de la reversión.',
          title: 'Lista de verificación de la versión'
        },
        'migration-plan': {
          body: 'Escribí el plan de migración para [change]: orden de los pasos, qué se puede ejecutar dos veces sin problema y cómo verificar cada etapa.',
          title: 'Plan de migración'
        },
        'test-plan': {
          body: 'Escribí el plan de pruebas para [feature]: los casos que importan, una prueba cada uno y cuál escribirías primero.',
          title: 'Plan de pruebas'
        },
        'risk-register': {
          body: 'Enumerá los riesgos de [plan] con probabilidad, impacto y la señal temprana más barata para cada uno.',
          title: 'Registro de riesgos'
        },
        'rollback-plan': {
          body: 'Escribí el plan de reversión para [change]: pasos exactos para volver atrás, qué datos hay que preservar y cómo probar que la reversión funcionó.',
          title: 'Plan de reversión'
        },
        'debug-repro': {
          body: 'Construí la reproducción más pequeña de [bug] y mostrala fallando. Nada de corrección antes de que la reproducción sea confiable.',
          title: 'Construí una reproducción'
        },
        'read-stacktrace': {
          body: 'Leé esta traza de la pila, nombrá el primer marco que nos pertenece y decí en qué estado estaba el código en ese momento.',
          title: 'Leé la traza de la pila'
        },
        'flaky-test': {
          body: 'Descubrí por qué [test] es inestable: ¿es por tiempo, estado compartido o el entorno? Reportá la evidencia y después corregí la causa.',
          title: 'Domestiká un test inestable'
        },
        'env-diff': {
          body: 'Compará el entorno donde [thing] funciona con el que falla: versiones, rutas, variables de entorno, permisos.',
          title: 'Compará entornos'
        },
        'recover-state': {
          body: 'Este estado está roto: [symptom]. Determiná qué sigue intacto, hacé una copia de seguridad y después reparalo con un paso verificable a la vez.',
          title: 'Recuperá un estado roto'
        }
      }
    }
  },
  statusStack: {
    coding: {
      scopeLastTurn: 'Última vuelta',
      commit: 'Confirmar',
      commitAndPush: 'Confirmar y Enviar',
      generateCommitMessage: 'Generar mensaje',
      stopGenerating: 'Detener generación',
      createPr: 'Crear PR',
      openPr: 'Abrir PR',
      ghMissing: 'Instalar la CLI de GitHub (gh) e iniciar sesión para abrir PRs',
      agentShip: 'Preguntar a OpenAmer para abrir PR',
      agentShipPrompt:
        'Revisar los cambios actuales, confirmarlos con un mensaje claro de estilo convencional, subir la rama y abrir una solicitud de Pull Request.',
      newBranch: 'Nueva rama',
      worktrees: 'Áreas de trabajo',
      title: 'Yvyra tembiapo',
      noBranch: 'Ramo ndaipóri',
      detached: "Ojeipe'áva",
      clean: 'Potĩ',
      changed: count => `${count} oñemoambue`,
      ahead: count => `${count} tenondépe`,
      behind: count => `${count} tapykuépe`,
      review: 'Ehechajey',
      close: 'Mboty',
      openChanges: 'Embojuruja ñemoambue',
      openFile: 'Embojuruja kuatia',
      stage: 'Emoĩ',
      unstage: "Eipe'a",
      stageAll: 'Emoĩ opavave',
      viewAsTree: 'Ehecha yvyramáta ramo',
      viewAsList: 'Ehecha lista ramo',
      revert: 'Embojevy',
      revertAll: 'Embojevy opavave',
      revertConfirm: "¿Reity ko kuatiañe'ẽ moambue ha regueruje estado oñemoneĩmavape? Ndaikatúi ojejapo jey.",
      revertAllConfirm: "¿Reity opa moambue ha regueruje umi kuatiañe'ẽ estado oñemoneĩmavape? Ndaikatúi ojejapo jey.",
      staged: 'Oñembyaty',
      noChanges: 'Ndaipóri moambue',
      notRepo: "Nda'éi peteĩ git ñongatuha",
      noDiff: "Ndaipóri mba'e ojehechauka",
      scopeUncommitted: 'Ndoñemoneĩi',
      scopeBranch: 'Ramo',
      commitPlaceholder: 'Marandu (⌘↵ oñemoneĩ hag̃ua)',
      branchOffFrom: base => `Ramo pyahu ${base}gui`,
      switchTo: branch => `Emoambue ${branch}pe`,
      switchFailed: branch => `Ndaikatúi oñemoambue ${branch}pe`
    },
    agents: 'Agentekuéra',
    background: count => `${count} Tapiagua`,
    subagents: count => `${count} Subagente${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Tembiapo ${done}/${total}`,
    running: "Oñemongu'e",
    stop: 'Joko',
    dismiss: 'Mboyke',
    exit: code => `Sẽ ${code}`
  },
  updates: {
    stages: {
      idle: 'Listo…',
      prepare: 'Listo…',
      fetch: 'Descargando…',
      pull: 'Casi ahí…',
      pydeps: 'Terminando…',
      update: 'Actualizando OpenAmer…',
      rebuild: 'Reconstruyendo la aplicación de escritorio…',
      restart: 'Reiniciando OpenAmer…',
      done: 'Atualização concluída',
      manual: 'Atualize desde seu terminal',
      guiSkew: 'Atualize o aplicativo de desktop',
      error: 'Atualização pausada'
    },
    maybeLater: "Mba'é retũ",
    manualTitle: 'Actualizar desde su terminal',
    manualBody:
      'Instaló OpenAmer desde la línea de comandos, así las actualizaciones también se ejecutan allí. Pegue esto en su terminal:',
    manualPickedUp: 'OpenAmer va a tomar la nueva versión la próxima vez que lo lance.',
    guiSkewTitle: 'Actualizar la aplicación de escritorio',
    guiSkewBody:
      'El backend fue actualizado, pero este paquete de aplicación de escritorio no cambió. Actualice o reinstale la aplicación de escritorio de OpenAmer (su AppImage / .deb / .rpm) para coincidir.',
    copy: 'Copiar',
    copied: 'Copiado',
    done: 'Listo',
    applyingBody:
      'El actualizador de OpenAmer toma el control en su propia ventana y reabre OpenAmer automáticamente cuando ha terminado. Por favor, no reabra OpenAmer usted mismo mientras se actualiza.',
    applyingBodyBackend:
      'El backend remoto está aplicando la actualización y reiniciará. OpenAmer se reconecta automáticamente cuando vuelva.',
    applyingClose: 'Esta ventana se cerrará mientras se ejecuta la actualización, luego OpenAmer se abrirá solo.',
    errorTitle: 'La actualización no terminó',
    errorBody: 'No hay problema — nada se perdió. Puede intentar de nuevo ahora.',
    notNow: 'Ahora no',
    applyStatus: {
      preparing: 'Actualizando backend…',
      pulling: 'Backend actualizando…',
      restarting: 'Backend reiniciando para cargar la actualización…',
      notAvailable: 'La actualización no está disponible para este backend.',
      failed: 'La actualización del backend falló.',
      noReturn: 'Backend no llegó online. La actualización puede no haber completado — revise el host del backend.'
    },
    checking: 'Buscando atualizações…',
    checkFailedTitle: 'Não foi possível verificar atualizações',
    tryAgain: 'Tente novamente',
    notAvailableTitle: 'Atualização não está disponível',
    unsupportedMessage: 'Esta versão do OpenAmer não pode atualizar-se dentro do aplicativo.',
    connectionRetry: 'Verifique sua conexão e tente novamente.',
    latestBody: 'Você está executando a última versão.',
    latestBodyBackend: 'O backend está executando a última versão.',
    allSetTitle: 'Você está tudo pronto.',
    availableTitle: 'Nova atualização disponível',
    availableBody: 'Uma nova versão do OpenAmer está pronta para instalar.',
    availableTitleBackend: 'Atualização do backend disponível',
    availableBodyBackend: 'Uma versão mais recente do backend conectado do OpenAmer está pronta para instalar.',
    availableBodyNoChangelog:
      'Uma versão mais recente está pronta. As notas de lançamento não estão disponíveis para este tipo de instalação.',
    updateNow: 'Atualize agora',
    appErrors: {
      updateLocked:
        'Actualización cancelada: otra ventana de OpenAmer o una terminal con openamer mantiene esta instalación abierta. Cierre y reintente.',
      updateFailed: 'La actualización no completó. No se preocupe — nada se perdió. Puede intentarlo ahora.'
    },
    moreChanges: count => `+ ${count} moambueve ${count === 1 ? '' : 's'} oikehápe.`
  },
  install: {
    stageStates: {
      pending: 'Pendiente',
      running: 'Instalando',
      succeeded: 'Hecho',
      skipped: 'Omitido',
      failed: 'Fallido'
    },
    oneTimeTitle: 'OpenAmer necesita una instalación única',
    installCommand: 'Comando de instalación',
    copyCommand: 'Copiar comando',
    viewDocs: 'Ver documentos de instalación',
    installTo: 'Instalará en',
    retryAfterRun: 'Lo he corrido — reintente',
    setupChoiceTitle: 'Configurar OpenAmer Desktop',
    setupChoiceDesc:
      'Conecte esta aplicación a una puerta de enlace OpenAmer que ya ejecuta, o instale OpenAmer localmente en este computador.',
    connectExistingTitle: 'Conectar con OpenAmer existente',
    connectExistingShort: 'Conectar existente',
    connectExistingDesc:
      'Use un backend remoto con un token de sesión o inicio de sesión en el navegador. No se iniciará la instalación local.',
    installLocalTitle: 'Instalar OpenAmer localmente',
    incompleteTokenTest: 'Ingresar un token de sesión antes de probar esta pasarela.',
    testConnection: 'Probar conexión',
    applyRemote: 'Aplicar y reconecta',
    backToSetup: 'Voltar',
    failedTitle: 'Instalación falló',
    settingUpTitle: 'Configurando OpenAmer Agente',
    finishingTitle: 'Terminando',
    failedDesc:
      'Falló un paso de instalación. En Windows, puede pasar si otra instancia de OpenAmer CLI o escritorio está corriendo. Detenga las instancias de OpenAmer que estén corriendo, luego reintente. Revisa los detalles abajo o el registro del escritorio para la transcripción completa.',
    activeDesc:
      'Esta es una configuración única. El instalador de OpenAmer está descargando dependencias y configurando su máquina. Lanzamientos posteriores omitirán este paso.',
    fetchingManifest: 'Descargando manifiesto del instalador...',
    hideOutput: 'Ocultar salida del instalador',
    showOutput: 'Mostrar salida del instalador',
    noOutput: 'Sin salida aún.',
    cancelling: 'Cancelando...',
    cancelInstall: 'Cancelar instalación',
    transcriptSaved: 'Transcripción completa guardada en',
    copiedOutput: 'Copiado!',
    copyOutput: 'Copiar salida',
    reloadRetry: 'Recargar y reintentar',
    unsupportedDesc: platform =>
      `Ñepyrũha peteĩha ñemohenda ijeheguíva ndojeguerekói gueteri ${platform}-pe. Eike Terminal-pe ha emongu’e pe tembiapoukapy oĩva ko’ápe, upéi emoñepyrũjey ko tembiporu’i. Ñepyrũ tenondegua rire, ndojapojeýmo’ãi ko mba’e.`,
    installLocalDesc: 'Emboguejy OpenAmer, ejapo ipypegua Python, ha emongu’e backend ko mohendahápe.',
    localStartUnavailable: 'Ndaikatúi oñepyrũ ñemohenda tendaguápe. Emoñepyrũjey OpenAmer Desktop ha eha’ãjey.',
    remoteSetupTitle: 'Embojoaju OpenAmer oĩmavare',
    remoteSetupDesc:
      'Ehai ne gateway URL. OpenAmer Desktop ohechakuaáta oikotevẽpa peteĩ token térã eike hag̃ua kundahára rupive.',
    remoteUrlTitle: 'URL del gateway',
    remoteUrlDesc: 'Eipuru OpenAmer gateway URL iñepyrũha, emoĩhápe https:// mombyrygua ramo.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Ojehechakuaa hína gateway jeike hag̃ua...',
    probeError: 'Ndaikatúi oñeg̃uahẽ upe OpenAmer gateway-pe.',
    identityProvider: 'ne reko tee me’ẽha',
    authTitle: 'Mbohechakuaa',
    authNeedsOauth: provider => `Eike ${provider} ndive eha'ã mboyve ko okẽ.`,
    authSignedIn: "Jeike kundahárape oñemohu'ã.",
    connected: 'Ojoajúma',
    signIn: 'Eike',
    signInWith: provider => `Eike ${provider} ndive`,
    enterUrlFirst: 'Emoĩ peteĩ URL okẽ rehegua raẽ.',
    signInIncomplete: "Ventána jeikegua oñemboty mbohechakuaa oñemohu'ã mboyve.",
    tokenTitle: 'Tóken sesión',
    tokenDesc: 'Emoĩ tóken sesión .env marandurenda okẽ mombyryguágui.',
    pasteSessionToken: 'Emoĩ tóken sesión',
    incompleteSignInTest: "Eike eha'ã mboyve ko okẽ OAuth ojeruréva.",
    testSucceeded: (baseUrl, version) => `Conektado a ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} de ${total} pasos completados`,
    currentStage: stage => ` -- ahora: ${stage}`,
    error: 'Jejavy',
    lines: count => `${count} línea${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Apeko porã oha ohetegua OpenAmer Agent',
    headerDesc: "Apeko porã oha ohetegua model provider para oha oha. Mokoko oje oje py'á.",
    preparingInstall: "OpenAmer ohetegua. Oje py'á oje oje oje py'á.",
    starting: 'Ohetegua OpenAmer…',
    lookingUpProviders: "Opy'a ohetegua…",
    collapse: 'Apeko',
    otherProviders: "Ohetegua oje py'á",
    haveApiKey: "Ohetegua API oje py'á",
    chooseLater: "Ohetegua oje py'á oje oje py'á",
    recommended: "Opy'á ohetegua",
    connected: 'Ohetegua',
    featuredPitch: "Ohetegua oje py'á, 300+ ohetegua py'á — ohetegua oje py'á oje ohetegua OpenAmer",
    fireworksPitch: "Ohetegua model API — ohetegua py'á ohetegua Fireworks",
    openRouterPitch: "Ohetegua oje py'á, mokoko ohetegua oje py'á — oje py'á oje ohetegua",
    apiKeyOptions: {
      fireworks: {
        short: 'Ohetegua model API',
        description: "Ohetegua oje py'á ohetegua py'á ohetegua Fireworks AI."
      },
      openrouter: {
        short: "Ohetegua oje py'á, mokoko ohetegua oje py'á",
        description: "Ohetegua mokoko ohetegua oje py'á ohetegua oje py'á. Oje py'á oje ohetegua oje oje py'á."
      },
      openai: {
        short: "Ohetegua GPT oje py'á",
        description: "Ohetegua oje py'á ohetegua OpenAI oje py'á."
      },
      gemini: {
        short: 'Modelos Gemini',
        description: 'Acceso directo a modelos Gemini'
      },
      xai: {
        short: 'Modelos Grok',
        description: 'Acceso directo a modelos Grok'
      },
      local: {
        short: 'autoalojado',
        description: 'Apunte OpenAmer a un endpoint OpenAI local o autoalojado (vLLM, llama.cpp, Ollama, etc)'
      }
    },
    backToSignIn: 'Volver al inicio de sesión',
    getKey: 'Obtener clave',
    replaceCurrent: 'Reemplazar valor actual',
    pasteApiKey: 'Pegar clave API',
    localApiKeyPlaceholder: 'Clave API (opcional)',
    couldNotSave: 'No se pudo guardar credencial.',
    connecting: 'Conectando',
    update: 'Actualizar',
    flowSubtitles: {
      pkce: 'Abre navegador para iniciar sesión, luego aquí',
      device_code: 'Abre página de verificación en navegador — OpenAmer se conecta automáticamente',
      external: 'Inicia sesión en terminal, luego regresa al chat'
    },
    signInFailed: 'Inicio de sesión fallido. Reinténtalo',
    pickDifferentProvider: 'Seleccionar proveedor diferente',
    authorizeThere: 'Autoriza OpenAmer allí',
    startingSignIn: provider => `Iniciando sesión para ${provider}...`,
    verifyingCode: provider => `Verificando tu código con ${provider}...`,
    connectedProvider: provider => `${provider} conectado`,
    connectedPicking: provider => `${provider} conectado. Elegiendo un modelo predeterminado...`,
    signInWith: provider => `Iniciar sesión con ${provider}`,
    openedBrowser: provider => `Abrimos ${provider} en tu navegador.`,
    copyAuthCode: 'Copiá el código de autorización y pegalo debajo.',
    pasteAuthCode: 'Emoĩ kodigo autorización',
    reopenAuthPage: "Ejepe'a jey kuatiarogue autorización",
    autoBrowser: provider =>
      `Rombojuruja ${provider} nde kundahárape. Emoneĩ OpenAmer upépe ha reñeñapytĩta ijeheguiete — ndaipóri mba'e rekokuaa térã remoĩva.`,
    reopenSignInPage: "Ejepe'a jey kuatiarogue jeike",
    waitingAuthorize: "Roha'arõ remoneĩ hag̃ua...",
    externalPending: provider =>
      `${provider} oike CLI tee rupive. Emongu'e ko comando peteĩ terminal-pe, ha upéi eju jey ha eiporavo "Aikéma":`,
    signedIn: 'Aikéma',
    deviceCodeOpened: provider => `Rombojuruja ${provider} nde kundahárape. Emoĩ ko kodigo upépe:`,
    reopenVerification: "Ejepe'a jey kuatiarogue jehechajey",
    copy: 'Embohasa',
    defaultModel: 'Modelo ypykue',
    freeTier: 'Nivel reí',
    pro: 'Profesional',
    free: 'Rei',
    price: (input, output) => `${input} ike / ${output} osẽ peteĩ Mtok-pe`,
    change: 'Moambue',
    startChatting: 'Ñepyrũ',
    docs: provider => `${provider} documentos`
  },
  shell: {
    statusbar: {
      contextUsage: 'Contexto de uso',
      contextUsagePanel: {
        categories: {
          conversation: 'Conversa',
          memory: 'Memoria',
          rules: 'Reglas',
          skills: 'Habilidades',
          subagent_definitions: 'Definiciones de subagente',
          system_prompt: 'Prompt del sistema',
          tool_definitions: 'Definiciones de herramienta',
          mcp: 'MCP'
        },
        empty: 'Sin datos de contexto aún',
        loading: 'Cargando desglose…',
        title: 'Contexto de uso',
        percentFull: percent => `${percent}% Henyhẽ`,
        tokenSummary: (used, max) => `${used} / ${max} Tóken`
      },
      openContextUsage: 'Abrir desglose de contexto',
      session: 'Sesión',
      runtimeSessionElapsed: 'Tiempo de ejecución sesión transcurrido',
      modelNone: 'ninguno',
      noModel: 'sin modelo',
      switchModel: 'Cambiar modelo',
      openModelPicker: 'Abre modelo',
      modelPinned: 'Fixado por ti; novos chats usam isto em vez do padrão',
      agents: 'Agentes',
      closeAgents: 'Fechar agentes',
      openAgents: 'Abrir agentes',
      openCron: 'Abrir tarefas cron',
      openWebhooks: 'Abrir webhooks',
      starmap: 'Memoria grafo',
      openStarmap: 'Abrir memoria grafo',
      turnRunning: 'Correndo',
      currentTurnElapsed: 'Tempo da rodada decorrido',
      unknown: 'desconocido',
      restart: 'reiniciar',
      update: 'actualizar',
      updateInProgress: 'Actualización en curso',
      commitsBehind: (count, branch) => `${count} commít${count === 1 ? '' : 's'} tapykue ${branch}`,
      desktopVersion: version => `OpenAmer Escritorio v${version}`,
      backendVersion: version => `Hupytyha v${version}`,
      clientLabel: version => `cliente v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Remoto: ${host}`,
      connectionCloud: host => `Nube: ${host}`,
      connectionCloudTooltip: host => `Conectado a OpenAmer Cloud en ${host} · clic para gestionar`,
      connectionSshTooltip: host => `Conectado por SSH a ${host} · clic para gestionar`,
      connectionRemoteTooltip: host => `Conectado al backend remoto ${host} · clic para gestionar`,
      backendLabel: version => `hupytyha v${version}`,
      commit: sha => `commít ${sha}`,
      branch: branch => `rama ${branch}`,
      closeCommandCenter: 'Emboty Command Center',
      openCommandCenter: 'Ipyrú Command Center',
      showTerminal: 'Ehecha terminal',
      hideTerminal: 'Emoñe terminal',
      gateway: 'Okẽha',
      gatewayReady: 'iporã',
      gatewayNeedsSetup: "Oikotevẽ ñehesa'yhy",
      gatewayChecking: 'ehechakue',
      gatewayConnecting: 'Ojejoajúvo',
      gatewayOffline: "Red'ỹre",
      gatewayRestarting: 'Oñepyrũjey…',
      gatewayTitle: "OpenAmer ñeimo'ã jeikeha rekotee",
      subagents: count => `${count} subagente${count === 1 ? '' : 's'}`,
      failed: count => `${count} ndoikói`,
      running: count => `${count} oiko hína`,
      cron: 'Arare',
      webhooks: 'Webhook-kuéra',
      yoloOn: 'YOLO on — autoaprobando comandos perigosos. Click para apagar. Shift+click lo alterna globalmente.',
      yoloOff: 'YOLO off — click para autoaprobar comandos perigosos. Shift+click lo alterna globalmente.',
      modelTitle: (provider, model) => `Modelo · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'Controles de la ventana',
    paneControls: 'Controles del panel',
    appControls: 'Controles de la aplicación',
    modelMenu: {
      search: 'Buscar modelos',
      noModels: 'No se encontraron modelos',
      editModels: 'Editar modelos…',
      refreshModels: 'Actualizar modelos',
      fast: 'Rápido'
    },
    modelOptions: {
      noOptions: 'Sin opciones para este modelo',
      options: 'Jeporavokuéra',
      thinking: 'Pensando',
      fast: 'Rápido',
      effort: "Ñeha'ã",
      minimal: "Sa'ivéva",
      low: 'Bajo',
      medium: 'Medio',
      high: 'Alto',
      xhigh: 'Extra alto',
      max: 'Tuichavéva',
      ultra: 'Tuichaitéva',
      updateFailed: 'Falló la actualización de la opción del modelo',
      fastFailed: 'Falló la actualización del modo rápido'
    },
    gatewayMenu: {
      gateway: 'Jeikeha',
      connected: 'Conectado',
      connecting: 'Conectando',
      offline: "Línea'ỹre",
      inferenceReady: 'Inferencia lista',
      inferenceNotReady: 'Inferencia no lista',
      checkingInference: 'Verificando la inferencia',
      disconnected: 'Desconectado',
      openSystem: 'Abrir el panel del sistema',
      connection: label => `Conexión: ${label}`,
      recentActivity: 'Actividad reciente',
      viewAllLogs: 'Ver todos los registros →',
      messagingPlatforms: 'Plataformas de mensajería'
    },
    approvalMode: {
      title: 'Modo de aprobación',
      ariaLabel: mode => `Modo de aprobación: ${mode}`,
      manual: 'Po rehegua',
      manualDescription: 'Preguntar antes de acciones que requieren aprobación',
      smart: 'Katupyry',
      smartDescription: 'Evaluar las acciones automáticamente y preguntar cuando sea necesario',
      off: 'Apagado',
      offDescription: 'Ejecutar sin avisos de aprobación'
    }
  },
  rightSidebar: {
    aria: 'Barra lateral direita',
    panelsAria: 'Panel lateral direito',
    files: 'Sistema de arquivos',
    noFolderSelected: 'Sem pasta selecionada',
    changeCwdTitle: 'Mudar pasta de trabalho',
    remotePickerTitle: 'Selecionar pasta remota',
    remotePickerDescription: 'Navegar por pastas no backend conectado.',
    remotePickerSelect: 'Selecionar pasta',
    openFolder: 'Abrir pasta',
    refreshTree: 'Recarregar árvore',
    collapseAll: 'Recolher todas as pastas',
    previewUnavailable: 'Pré-visualização indisponível',
    noProjectTitle: 'Sem projeto',
    noProjectBody: 'Abrir projeto para navegar arquivos e revisar alterações.',
    noProjectOpen: 'Sem projeto aberto',
    noDiffs: 'Sem diferenças',
    unreadableTitle: 'Indecifrável',
    emptyTitle: 'Vazio',
    emptyBody: 'Esta pasta está vazia.',
    treeErrorTitle: 'Erro na árvore',
    treeErrorBody: 'A árvore de arquivos encontrou um erro ao renderizar esta pasta.',
    tryAgain: 'Tente novamente',
    loadingTree: 'Carregando árvore de arquivos',
    loadingFiles: 'Carregando arquivos',
    terminalHide: 'Ocultar terminal',
    terminalsAria: 'Terminais',
    terminalNew: 'Novo terminal',
    terminalCloseOthers: 'Fechar outros',
    terminalCloseAll: 'Fechar todos',
    addToChat: 'Adicionar ao chat',
    terminal: 'Terináal',
    folderTip: cwd => `${cwd} — Eikutu emoambue hag̃ua ñongatuha`,
    couldNotPreview: path => `Ndaijúi ojehechávo ${path}`,
    unreadableBody: error => `Ndaijúi oñemoĩva ko folder-pe (${error}).`
  },
  titlebar: {
    showSidebar: 'Mostrar barra lateral',
    search: 'Buscar',
    searchTitle: 'Buscar sesiones, vistas y acciones',
    swapSidebarSides: 'Intercambiar lados de la barra lateral',
    swapSidebarSidesTitle: 'Intercambiar sesiones y explorador de archivos',
    hideRightSidebar: 'Ocultar la barra lateral derecha',
    showRightSidebar: 'Mostrar la barra lateral derecha',
    muteHaptics: 'Silenciar vibraciones',
    unmuteHaptics: 'Activar vibraciones',
    openSettings: 'Abrir ajustes',
    openStarmap: 'Abrir gráfico de memoria',
    openKeybinds: 'Atajos de teclado',
    layoutEditor: 'Editor de diseños',
    hideSidebar: 'Ocultar barra lateral',
    layoutEditorTitle: 'Editor de diseño: ⌘-clic restablece el diseño',
    minimize: 'Mbykymi',
    maximize: 'Haku',
    closeWindow: "Pe'a"
  },
  notifications: {
    region: 'Notificacións',
    hide: 'Ocultar',
    show: 'Mostrar',
    clearAll: 'Limpar todo',
    dismiss: 'Ignorar notificación',
    details: 'Detalles',
    copyDetail: 'Copiar detalle',
    copyDetailFailed: 'Non se pudo copiar o detalle da notificación',
    backendOutOfDateTitle: 'Backend desactualizado',
    backendOutOfDateMessage:
      'O seu backend de OpenAmer é máis antigo ca esta build do Desktop e pode non funcionar correctamente. Actualice para axustalos.',
    installMethodUnsupportedTitle: 'Método de instalación non soportado',
    updateOpenAmer: 'Actualizar OpenAmer',
    updateReadyTitle: 'Actualización lista',
    seeWhatsNew: 'Ver o que hai novo',
    errors: {
      elevenLabsNeedsKey: 'O ElevenLabs STT precisa ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs rechazó la clave API (401).',
      gatewayAuthFailed: 'La autenticación de la puerta de enlace falló; verifica tu API_SERVER_KEY.',
      methodNotAllowed:
        'El backend de escritorio rechazó la solicitud (405 Método No Permitido). Intenta reiniciar OpenAmer Desktop.',
      microphonePermission: 'Se denegó el permiso del micrófono.',
      openaiRejectedApiKey: 'OpenAI rechazó la clave API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI rechazó la clave API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS requiere VOICE_TOOLS_OPENAI_KEY o OPENAI_API_KEY.'
    },
    more: count => `${count} hetave ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `Oĩ ${count} ñemoambue pyahu${count === 1 ? '' : 's'}.`,
    voice: {
      configureSpeechToText: 'Configura el dictado de voz para usar el modo de voz.',
      couldNotStartSession: 'No se pudo iniciar la sesión de voz',
      microphoneAccessDenied: 'Acceso al micrófono denegado.',
      microphoneConstraintsUnsupported: 'Las restricciones del micrófono no son compatibles con este dispositivo.',
      microphoneFailed: 'El micrófono falló',
      microphoneInUse: 'El micrófono ya está siendo usado por otra aplicación.',
      microphonePermissionDenied: 'Se denegó el permiso del micrófono.',
      microphoneStartFailed: 'No se pudo iniciar la grabación del micrófono.',
      microphoneUnsupported: 'Este entorno de ejecución no admite la grabación de micrófono.',
      noMicrophone: 'No se encontró ningún micrófono.',
      noSpeechDetected: 'No se detectó voz',
      playbackFailed: 'La reproducción de voz falló',
      recordingFailed: 'La grabación de voz falló',
      transcriptionFailed: 'La transcripción de voz falló',
      transcriptionUnavailable: 'La transcripción de voz aún no está disponible.',
      tryRecordingAgain: 'Intenta grabar de nuevo.',
      unavailable: 'Voz no disponible'
    },
    native: {
      approvalTitle: 'Aprobación necesaria',
      approveAction: 'Aprobar',
      rejectAction: 'Rechazar',
      inputTitle: 'Entrada necesaria',
      inputBody: 'OpenAmer está esperando tu respuesta.',
      turnDoneTitle: 'OpenAmer terminó',
      turnDoneBody: 'La respuesta está lista.',
      turnErrorTitle: 'El turno falló',
      backgroundDoneTitle: 'Tarea de fondo finalizada',
      backgroundFailedTitle: 'Tarea de fondo fallida',
      creditsTitle: 'Viru jepururã'
    }
  },
  agents: {
    close: 'Cerrar agentes.',
    title: 'Árbol de generación.',
    subtitle: 'Actividade ao vivo para a volta actual.',
    emptyTitle: 'Nenhuns agentes ao vivo.',
    emptyDesc: 'Cando unha volta delega traballo, os agentes fillos transmiten o seu progreso aquí.',
    running: 'Executándose.',
    failed: 'Fallado.',
    done: 'Feito.',
    streaming: 'Transmitindo.',
    files: 'Archivos.',
    ageNow: 'agora',
    moreFiles: count => `+${count} ambue archivo`,
    delegation: index => `Ñembohasa ${index}`,
    workers: count => `${count} mba’apohára`,
    workersActive: count => `${count} oikóva`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} oikóva`,
    failedCount: count => `${count} ndoikói`,
    toolsCount: count => `${count} tembiporu`,
    filesCount: count => `${count} marandurenda`,
    updatedAgo: age => `oñembohekopyahu ${age}`,
    ageSeconds: seconds => `${seconds} segúndo oikóvo`,
    ageMinutes: minutes => `${minutes} minúto oikóvo`,
    ageHours: hours => `${hours} óra oikóvo`,
    ageDays: days => `${days} ára oikóvo`,
    durationSeconds: seconds => `${seconds} segúndo`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} seg`,
    tokens: value => `${value} token`
  },
  webhooks: {
    copy: 'Copiar',
    deliverOptions: {
      log: 'Registro',
      telegram: 'Telegram',
      email: 'Correo electrónico',
      github_comment: 'Comentario de GitHub',
      discord: 'Discord',
      slack: 'Slack'
    },
    search: 'Eheka webhooks...',
    loading: 'Oñemyasãi webhooks...',
    loadFailed: 'Webhooks ndoñemyasãiri',
    subscriptions: (count: number) => `Jehaipyre (${count})`,
    hint: "Umi jehaipyre ñemoambue oñemyandyrã jey pya'e oñepyrũvo pe recebidor. Umi jehaipyre oñemboykeva ndoguerohorýi umi evento oúva.",
    empty: 'Webhook jehaipyre ndaipóri gueteri.',
    disabledTitle: 'Webhook recebidor oñemboyke',
    disabledBody:
      "Webhook ha'e peteĩ plataforma gateway ojeíva. Emyandyrã ko'ápe eguerohory hag̃ua umi evento HTTP oúva; umi chat kanál oikotevẽnte jave peteĩ jehaipyre ombohasa Telegram, Discord, Slack térã ambue kanálpe.",
    enable: 'Emyandyrã webhook',
    enabling: 'Oñemyandyrãvo...',
    enabled: (name: string) => `Oñemyandyrã: "${name}"`,
    disabled: (name: string) => `Oñemboyke: "${name}"`,
    enableRow: 'Emyandyrã',
    disableRow: 'Emboyke',
    delete: 'Embogue',
    deleting: 'Oñemboguehína...',
    deleted: 'Webhook oñembogue',
    deleteTitle: 'Embogue webhook',
    deleteDescPrefix: "Kóva oipe'áta tapiaite ",
    deleteDescSuffix: '. Ndaikatúi oñembojevy.',
    deleteFailed: (name: string) => `Ndoñemboguekuaái "${name}"`,
    toggleFailed: (name: string) => `Ndoñembohekopyahukuaái "${name}"`,
    newSubscription: 'Ñeñapytĩ pyahu',
    restarting: 'Gateway oñepyrũhína jey...',
    restartNeeded: "Webhook-kuéra oñemoneĩmba, ha katu gateway oñepyrũ jey va'erã receptor ikatu hag̃ua oike línea-pe.",
    restartGateway: 'Emoñepyrũ jey gateway',
    restartingGateway: 'Oñepyrũhína jey...',
    restartFailed: (detail: string) => `Okẽ oñepyrũ jey ndoikói${detail}`,
    enabledRestarting: 'Webhooks oñemoneĩ; okẽ oñepyrũ jey hína...',
    all: '(opa)',
    deliverOnly: "eme'ẽ añónte",
    createdTitle: 'Suscripción ojejapo',
    createdSecretHint: 'Ekopi ko ñemi ág̃a — ojehechauka peteĩ jey añónte.',
    webhookUrl: 'URL del Webhook',
    secretOnce: 'Ñemi (ojehechauka peteĩ jey)',
    done: 'Ojejapo',
    fieldName: 'Téra',
    fieldNamePlaceholder: 'techapyrã: github-push',
    fieldDescription: "Ñemombe'u",
    fieldDescriptionPlaceholder: "Mba'épa rejapo webhook ko'ápe (opcional)",
    fieldEvents: 'Areguáre',
    fieldEventsPlaceholder: 'comma-separated, reguáre opaite',
    fieldSkills: 'Katupyry',
    fieldSkillsPlaceholder: 'téra skill-kuéra comma-separated (opcional)',
    fieldDeliver: 'Emohenda',
    fieldDeliverOnly: 'Emohenda payload añónte',
    fieldPrompt: 'Marandu',
    fieldPromptPlaceholder: "Instrucción agente-pe arapáre webhook ko'ápe (opcional)",
    nameRequired: 'Téra oñembyaty',
    create: 'Ikambú',
    creating: 'Oikambúma...',
    created: 'Oikambúma',
    createFailed: (detail: string) => `Ndóiike ikambúvo: ${detail}`
  },
  preview: {
    tab: 'Pré-visualização',
    closeOthers: 'Fechar outros',
    closeToRight: 'Fechar à direita',
    closeAll: 'Fechar todos',
    closePane: 'Fechar painel de pré-visualização',
    loading: 'Carregando pré-visualização',
    unavailable: 'Pré-visualização indisponível',
    opening: 'Abrindo...',
    hide: 'Ocultar',
    openPreview: 'Abrir pré-visualização',
    openInBrowser: 'Abrir no navegador',
    closeTab: label => `Pe'a ${label}`,
    linkHint: '⌘/Ctrl-click para el panel de previsualización',
    sourceLineTitle: 'Click para seleccionar · shift-click para extender · arrastrar al compositor',
    source: 'FUENTE',
    renderedPreview: 'JEHECHA',
    diff: 'DIFERENSA',
    unknownSize: 'Ndojeikuaái tuichakue',
    binaryTitle: "Kóva ha'e peteĩ marandurenda binario",
    binaryBody: label => `Jahecha jave ${label} ikatu ohechauka jehaipyre ndojeikuaái.`,
    largeTitle: 'Ko marandurenda tuicha',
    largeBody: (label, size) => `${label} ha'e ${size}. OpenAmer ohechaukáta añónte peteĩha 512 KB.`,
    previewAnyway: 'Ehecha jepe',
    truncated: 'Ohechauka peteĩha 512 KB.',
    noInlineTitle: 'Ndaipóri jehecha hendapýpe',
    noInlineBody: mimeType => `${mimeType || 'This file type'} ikatu gueteri oñembojoapy contexto ramo.`,
    edit: 'Moambue',
    editing: 'Ojeedita hína',
    unsavedChanges: 'Ñemoambue noñeñongatúi',
    saveFailed: message => `Ndojeñongatúi: ${message}`,
    diskChangedTitle: 'Marandurenda ojeambue diskópe',
    diskChangedBody:
      "Ko marandurenda ojeambue reipe'a guive. ¿Eñongatu hi'ári ne versión-pe, térã eheja ne ñemoambue ha eike jey?",
    overwrite: "Eñongatu hi'ári",
    discardReload: 'Eheja ha eike jey',
    console: {
      deselect: "Eipe'a poravo jehaipy",
      select: 'Eiporavo jehaipy',
      copyFailed: 'Ndikatúi ojecopia konsola osẽva',
      copyEntry: 'Emocopia ko jehaipy',
      sendEntry: 'Emondo ko jehaipy ñomongetápe',
      messages: count => `${count} marandu consola`,
      resize: 'Emoambue tuichakue consola jehechauka',
      title: 'Consola jehechauka',
      selected: count => `${count} poravopyre`,
      sendToChat: 'Emondo ñomongetápe',
      copySelected: 'Embohasa poravopyre kuatia ñongatuhápe',
      copyAll: "Embohasa opa mba'e kuatia ñongatuhápe",
      copy: 'Embohasa',
      clear: 'Mopotĩ',
      empty: 'Ndaipóri gueteri marandu consola',
      promptHeader: 'Consola jehechauka:',
      sentTitle: 'Oñemondo ñomongetápe',
      sentMessage: count => `Oñemoĩ ${count} registro jeike ${count === 1 ? 'y' : 'ies'} compositor-pe`
    },
    web: {
      appFailedToBoot: 'App jehechauka ndoñepyrũi',
      serverNotFound: 'Servidor ndojejuhúi',
      failedToLoad: 'Jehechauka ndojehupytyrýi',
      tryAgain: "Eha'ã jey",
      restarting: 'OpenAmer oñepyrũjey hína...',
      askRestart: 'Ejerure OpenAmer-pe oñepyrũjey hag̃ua servidor',
      lookingRestart: taskId => `OpenAmer oheka hína peteĩ servidor jehechauka oñepyrũjey hag̃ua (${taskId})`,
      restartingTitle: 'Oñepyrũjey hína servidor jehechauka',
      restartingMessage: "OpenAmer omba'apo hína tapykuepe. Ema'ẽ consola jehechauka-pe oñemotenonde hag̃ua.",
      startRestartFailed: message => `Ndaikatúi oñepyrũ servidor ñepyrũjey: ${message}`,
      restartFailed: 'Servidor ñepyrũjey ndoikói',
      hideConsole: 'Erase konsola de mbeigy',
      showConsole: 'Ehecha konsola de mbeigy',
      hideDevTools: 'Erase DevTools de mbeigy',
      openDevTools: "Eipe'a DevTools de mbeigy",
      finishedRestarting: message =>
        `OpenAmer he'i ojejapo oje restarta rejey server de mbeigy${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Oje restarta rejey server nojereve: ${message}`,
      unknownError: "Jaha añeteg̃u'i",
      restartedTitle: 'Server de mbeigy oje restarta',
      reloadingNow: 'Ambue oje recarga mbeigy.',
      restartFailedTitle: 'Oje restarta mbeigy nojereve',
      restartFailedMessage: 'OpenAmer noipota oje restarta rejey server.',
      stillWorking: "OpenAmer ambue oñe'ẽ, pero noha'e mba'e oje restarta. Ko mba'e server oiporúva oñe'ẽ ñe'ẽme.",
      workspaceReloading: 'Teko gua changed, ojejokóva preview',
      fileChanged: url => `Archivo ojecambia, oñembohasa jey preview: ${url}`,
      filesChanged: (count, url) => `${count} marandurenda moambue, oñemyanyhẽjey jehechauka: ${url}`,
      watchFailed: message => `Ndaijúi ojehechávo ko preview archivo: ${message}`,
      moduleMimeDescription:
        "Módulo scripts ojeentega MIME type incorrecto. Ko'ã mba'e ohẽva ku'ã ojeentega servidor archivo estático ojeporú app Vite/React, ojej̃ekúvo proyecto dev server.",
      loadFailedConsole: (code, message) => `Ndaijúi oñembohasa ${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Ndaikatúi jeikéi kaa preview.',
      openTarget: url => `Uke ${url}`,
      fallbackTitle: 'Jehechauka'
    }
  },
  assistant: {
    tool: {
      actions: {
        opening: 'Apertura',
        failedToOpen: 'No podes abrir',
        searched: 'Buscado',
        searching: 'Buscando',
        ran: 'Ejecutado',
        running: 'Ejecutando',
        ranCode: 'Ejecutó código',
        runningCode: 'Escribiendo script',
        read: 'Ojelee',
        reading: 'Ojeleévo',
        opened: "Ojepe'a"
      },
      prefixes: {
        browser: 'Navegador',
        web: 'Ñandutí'
      },
      titles: {
        browser_click: {
          done: 'Hizo clic en elemento de página',
          pending: 'Haciendo clic en elemento de página',
          pendingAction: 'Haciendo clic'
        },
        browser_fill: {
          done: 'Rellenó campo de formulario',
          pending: 'Rellenando campo de formulario',
          pendingAction: 'Rellenando'
        },
        browser_navigate: {
          done: 'Apertura de página',
          pending: 'Aperturando página',
          pendingAction: 'Aperturando'
        },
        browser_snapshot: {
          done: 'Capturó instantánea de página',
          pending: 'Capturando instantánea de página',
          pendingAction: 'Capturando'
        },
        browser_take_screenshot: {
          done: 'Capturó captura de pantalla',
          pending: 'Capturando captura de pantalla',
          pendingAction: 'Capturando'
        },
        browser_type: {
          done: 'Tipó en página',
          pending: 'Tipando en página',
          pendingAction: 'Tipando'
        },
        clarify: {
          done: 'Hizo una pregunta',
          pending: 'Haciendo una pregunta',
          pendingAction: 'Haciendo'
        },
        cronjob: {
          pending: 'Programando cron job',
          pendingAction: 'Programando',
          done: 'Cron tembiapo'
        },
        edit_file: {
          done: 'Editó archivo',
          pending: 'Editando archivo',
          pendingAction: 'Editando'
        },
        execute_code: {
          done: 'Ejecutó código',
          pending: 'Escribiendo script',
          pendingAction: 'Escribiendo script'
        },
        image_generate: {
          done: "Ta'anga ojejapóva",
          pending: "Ojejapo hína ta'anga",
          pendingAction: 'Ojejapo hína'
        },
        list_files: {
          done: 'Marandurenda ojehechaukáva',
          pending: 'Ojehechauka hína marandurenda',
          pendingAction: 'Ojehechauka hína'
        },
        patch: {
          done: 'Marandurenda oñemyatyrõva',
          pending: 'Oñemyatyrõ hína marandurenda',
          pendingAction: 'Oñemyatyrõ hína'
        },
        read_file: {
          done: 'Marandurenda ojeleéva',
          pending: 'Ojelee hína marandurenda',
          pendingAction: 'Ojelee hína'
        },
        search_files: {
          done: "Ojeheka va'ekue marandu'aty",
          pending: "Ojeheka hína marandu'aty",
          pendingAction: 'Ojeheka hína'
        },
        session_search_recall: {
          done: "Ojeheka va'ekue sesión rembiasakue",
          pending: 'Ojeheka hína sesión rembiasakue',
          pendingAction: 'Ojeheka hína'
        },
        terminal: {
          done: "Ojapo va'ekue je'epy",
          pending: "Ojapo hína je'epy",
          pendingAction: 'Ojapo hína'
        },
        todo: {
          done: "Oñembohekopyahu va'ekue tembiaporã",
          pending: 'Oñembohekopyahu hína tembiaporã',
          pendingAction: 'Oñembohekopyahu hína'
        },
        vision_analyze: {
          done: 'Imaxe analizáva',
          pending: 'Analizando imaxe',
          pendingAction: 'Analizando'
        },
        web_extract: {
          done: 'Webpaje rejeyó',
          pending: 'Rejeyando webpaje',
          pendingAction: 'Rejeyando'
        },
        web_search: {
          done: 'Web buskó',
          pending: 'Buskando web',
          pendingAction: 'Buskando'
        },
        write_file: {
          done: "Akore ñe'ẽva",
          pending: "Akore ñe'ẽndo",
          pendingAction: "Ñe'ẽndo"
        }
      },
      code: 'Ayvu',
      copyCode: 'Embohasa ayvu',
      renderingImage: "Oñembosako'i ta'ãnga",
      copyOutput: 'Embohasa osẽva',
      copyCommand: 'Embohasa jerure',
      copyContent: "Embohasa mba'epy",
      copyUrl: 'Embohasa URL',
      copyResults: 'Embohasa resultado',
      copyQuery: 'Embohasa porandu',
      copyFile: 'Kopia marandurenda',
      copyPath: 'Kopia tape',
      outputAlt: 'Tembiporu osẽva',
      rawResponse: "Ñe'ẽmbou oñemba'apó'ỹva",
      copyActivity: 'Kopia tembiapo',
      recoveredOne: 'Oñemyatyrõ 1 jepyso ojejavy rire',
      recoveredMany: count => `Oñemyatyrõ ${count} jepyso ojejavy rire`,
      failedOne: '1 jepyso ojejavy',
      failedMany: count => `${count} jepyso ojejavy`,
      statusRunning: 'Oikóvo',
      statusError: 'Jejavy',
      statusRecovered: 'Oñemyatyrõ',
      statusDone: 'Ojejapo',
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Oñemýi ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Oñemýi ${action.toLowerCase()}`
      }
    },
    thread: {
      loadingSession: 'Ojejokóva sesión',
      showEarlier: 'Ehecha mensajes anteriores',
      loadingResponse: 'OpenAmer ojejokóva respuesta',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: "Oñeñe'ẽ",
      today: time => `Ko ára, ${time}`,
      yesterday: time => `Kuehe, ${time}`,
      copy: 'Emombojo',
      refresh: 'Ejejere',
      moreActions: 'Hetave jejapo',
      branchNewChat: 'Emoheñói rakã ñemongeta pyahúpe',
      dismissError: 'Embogue jejavy',
      readAloudFailed: "Ojejavy oñemoñe'ẽvo",
      preparingAudio: "Oñembosako'i hína audio...",
      stopReading: "Embogue ñemoñe'ẽ",
      readAloud: "Emoñe'ẽ pu'aka",
      editMessage: 'Emoambue marandu',
      expandMessage: 'Embotuicha marandu',
      scrollToBottom: 'Embosyry guýpe',
      stop: 'Ejok',
      restorePrevious: 'Embojevy tenda jesarekoha mboyvegua',
      restoreCheckpoint: 'Embojevy tenda jesarekoha',
      restoreFromHere: 'Embojevy tenda jesarekoha — eñepyrũjey ko jerure guive',
      restoreTitle: 'Embojevy ko tenda jesarekohápe?',
      restoreBody: "Opa mba'e ko jerure rire oñembogue ñemongeta gui, ha ko jerure oñepyrũjey ko'águi.",
      restoreConfirm: 'Embojevy ha eñepyrũjey',
      restoreNext: 'Embojevy tenda jesarekoha tenondegua',
      goForward: 'Tereho tenondépe',
      sendEdited: 'Mondo marandu oñemyatyrõva',
      attachingFile: 'Oñemoĩhína…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer jeikeha ndojoajúi',
      sendFailed: 'Ndaikatúi oñemondo ñemoneĩ mbohovái',
      run: "Mongu'e",
      command: "Ñe'ẽme'ẽ",
      moreOptions: 'Hetave ñemoneĩ jeporavo',
      allowSession: 'Eheja ko sesión',
      alwaysAllowMenu: 'Eheja tapia…',
      jumpToApproval: 'Oñeikotevẽ ñemoneĩ',
      reject: 'Mboyke',
      alwaysTitle: '¿Emoneĩ meme ko komándo?',
      alwaysDescription: pattern =>
        `Ko omoĩ pe patrón “${pattern}” nde lista permanente de permisos-pe (~/.openamer/config.yaml). OpenAmer ndaiporandúi jey ko'ãichagua komándore — ko sesiónpe térã peteĩ sesión oútavape.`,
      alwaysAllow: 'Emoneĩ meme'
    },
    clarify: {
      notReady: 'Jerure ñemyesakã ndoikói gueteri',
      gatewayDisconnected: 'OpenAmer gateway ndojoajúi',
      sendFailed: 'Ndaikatúi oñemondo pe mbohovái ñemyesakã',
      loadingQuestion: 'Ojekarga hína porandu…',
      other: 'Ambue (ehaí nde mbohovái)',
      placeholder: 'Ehaí nde mbohovái…',
      skip: 'Eheja',
      skipped: 'Ojeheja',
      continueLabel: 'Motenonde',
      lateAnswer: (question, choice) => `Re: "${question}" — che mbohovái: ${choice}`,
      lateAnswerTip: 'Ehai ko mbohovái peteĩ marandu oúvape',
      lateAnswerHint: "Ko jerure ndoha'arõvéimai. Eiporavo peteĩ jeporavo ehai haguã peteĩ marandu oúvape."
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Renderizado de software activo: se detectó pantalla remota (${reason}). La aceleración por GPU está desactivada para evitar parpadeos.`
  },
  billingBlock: {
    titleOpenamer: 'Sin créditos de OpenAmer',
    titleProvider: provider => `Sin créditos — ${provider}`,
    fallbackMessage: 'Tu cuenta se ha quedado sin créditos. Añade créditos para continuar.',
    openBilling: 'Abrir facturación',
    addCredits: 'Añadir créditos',
    dismiss: 'Descartar'
  },
  language: {
    label: "Ñe'ẽ",
    description: "Eiporavo mba'erechaha ñe'ẽ.",
    saving: "Oñongatu ñe'ẽ…",
    saveError: "Ndaikatúi oñembopyahu ñe'ẽ",
    switchTo: "Emoambue ñe'ẽ",
    searchPlaceholder: "Eheka ñe'ẽnguéra…",
    noResults: "Ndojejuhúi ñe'ẽ"
  },
  modelPicker: {
    title: 'Moambue modelo',
    current: 'Ag̃agua:',
    unknown: '(ndojeikuaái)',
    search: 'Mbojohéi proveedor ha modelo...',
    noModels: 'Ndojejuhúi modelo.',
    addProvider: 'Embojoapy proveedor',
    loadFailed: 'No se pudieron cargar los modelos',
    noAuthenticatedProviders: 'No hay proveedores autenticados.',
    pro: 'Profesional',
    proNeedsSubscription: 'Los modelos Pro requieren una suscripción paga de OpenAmer.',
    free: 'Gratis',
    freeTier: 'Nivel gratuito',
    priceTitle: 'Precio de entrada / salida por millón de tokens',
    wasPrice: 'era'
  },
  modelVisibility: {
    title: 'Modelokuéra',
    search: 'Buscar modelos',
    noAuthenticatedProviders: 'No hay proveedores autenticados.',
    addProvider: 'Agregar proveedor…'
  },
  zones: {
    showHeader: 'Ehechá header',
    hideHeader: 'Ehide header',
    minimize: 'Emini',
    restore: 'Ejere',
    closeRunningTitle: "¿Emboty tab oñeñe'ẽ?",
    closeRunningBody:
      "Ko chat añónte oñeñe'ẽ (o oguereko nde reipotára). Emboty tab oescondé — sesión oguereko ojejajáva, ojeike ha ojeipe'a ojeikei barra lateral.",
    closeRunningConfirm: 'Emboty tab',
    closeOthers: 'Emboty ambue',
    closeToRight: "Emboty che ñe'ẽme",
    closeAll: 'Emboty opa',
    newSessionTab: 'Tab sesión nuevo',
    split: dir => `Epyta ${dir}`,
    move: dir => `Embohasa ${dir}`,
    dirUp: 'yvy',
    dirDown: 'yvate',
    dirLeft: 'asvy',
    dirRight: 'ipe',
    pluginDisabled: pluginId => `Plugin "${pluginId}" oñemopytu'u`,
    pluginDisabledBody: 'Ejere ha embohasa Settings → Plugins kóva ojejere pane.',
    missingPane: paneId => `ndaijúi pane: ${paneId}`,
    editTitle: 'Disposiciones',
    editHint: "Eiporavo disposición, o emyengy pane entre zonas. Eclick derecho zona kóva oñe'ẽ.",
    reset: 'Tornar',
    templates: 'Plantillas',
    custom: 'Eig̃uaháva',
    newGridLayout: 'Disposición rejilla nueva',
    saveCurrentAs: "Eñongatu ñe'ẽme ko'ág̃agua oñe'ẽme plantilla",
    nameLayoutPlaceholder: "Eñe'ẽme ko'á…",
    deletePreset: name => `Epyta ${name}`,
    zoneEditorTitle: 'Editor zona',
    editorHintPre: "Eclick oñe'ẽ · ",
    editorHintPost: " ojejere línea · emyengy zonas oñemoĩve · emyengy borde común oñemoĩve ñe'ẽme",
    templateColumns: 'Columnas',
    templateRows: 'Filas',
    templateGrid: 'Rejilla',
    templatePriority: 'Prioridad',
    zoneTag: index => `Zona ${index}`,
    mergeZones: count => `Embojoaju ${count} zones`,
    customZoneName: count => `Personalizado ${count}-zona`,
    layoutNamePlaceholder: fallback => `Layout téra (${fallback})`,
    saveApply: 'Eñongatu & ohohó',
    notExpressible: "ko ñe'ẽme añónte oñemoĩve (pinwheel) — ndaikatúi ojeñe'ẽ ñe'ẽme anidada",
    zoneCount: count => `${count} zona`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer jeikeha ndojoajúi',
    sudoSendFailed: "Ndaikatúi amondo sudo ñe'ẽñemi",
    secretSendFailed: "Ndaikatúi amondo mba'eñemi",
    sudoTitle: "Sãmbyhyhára ñe'ẽñemi",
    sudoDesc:
      "OpenAmer oikotevẽ nde sudo ñe'ẽñemi rehe oiporu hag̃ua peteĩ komando privilegiado. Oñemondo añónte nde agente local-pe.",
    sudoPlaceholder: "sudo ñe'ẽñemi",
    secretTitle: "Oikotevẽ mba'eñemi",
    secretDesc: 'OpenAmer oikotevẽ peteĩ credencial oñemotenonde hag̃ua.',
    secretPlaceholder: "mba'eñemi valor"
  },
  desktop: {
    audioReadFailed: "Ndaikatúi amoñe'ẽ audio oñeñongatúva",
    sessionUnavailable: 'Sesión ndoikói',
    createSessionFailed: 'Ndaikatúi ajapo peteĩ sesión pyahu',
    promptFailed: 'Ndoikói pe jerure',
    providerCredentialRequired: "Emoĩ peteĩ mba'ekuaarã me'ẽha rehegua emondo mboyve nde ñe'ẽme'ẽ peteĩha.",
    emptySlashCommand: 'comando slash nandi',
    desktopCommands: 'Comandos mesa arigua',
    skillCommandsAvailable: count => `${count} comandos katupyry oĩ.`,
    warningLine: message => `Kyhyjerã: ${message}`,
    yoloArmed: "YOLO oñembosako'i ko ñemongetápe",
    yoloOff: 'YOLO oñembotymby',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} ko tembiapope`,
    yoloTitle: 'Reikove peteĩ jey',
    yoloToggleFailed: 'Ndoikatúi oñembohasa YOLO',
    profileStatus: current =>
      `Perfil: ${current}. Eipuru /profile <téra> térã pe jeporavo "Sesión pyahu" eñepyrũ hag̃ua ñemongeta ambue perfilpe.`,
    unknownProfile: 'Perfil desconocido',
    noProfileNamed: (target, available) => `No hay perfil llamado "${target}". Disponibles: ${available}`,
    newChatsProfile: name => `Los chats nuevos usarán el perfil ${name}.`,
    setProfileFailed: 'No se pudo establecer el perfil',
    sttDisabled: 'La transcripción de voz está desactivada en los ajustes.',
    stopFailed: 'No se pudo detener',
    regenerateFailed: 'No se pudo regenerar',
    editFailed: 'No se pudo editar',
    resumeFailed: 'No se pudo reanudar',
    resumeStrandedTitle: 'No se pudo cargar esta sesión',
    resumeStrandedBody:
      'Falló la conexión con esta sesión y los reintentos automáticos se agotaron. Verificá que la puerta de enlace esté en ejecución y volvé a intentarlo.',
    resumeRetry: 'Reintentar',
    nothingToBranch: 'Nada que ramificar',
    branchNeedsChat: 'Iniciá o reanudá un chat antes de ramificar.',
    sessionBusy: 'Sesión ocupada',
    branchStopCurrent: 'Detené el turno actual antes de ramificar este chat.',
    branchNoText: 'Este mensaje no tiene texto del cual ramificar.',
    branchTitle: n => `Borrador: Rama #${n}`,
    branchFailed: 'No se pudo ramificar',
    deleteFailed: 'No se pudo eliminar',
    archived: 'Archivado',
    archiveFailed: 'No se pudo archivar',
    cwdChangeFailed: 'No se pudo cambiar el directorio de trabajo',
    cwdStagedTitle: 'Directorio de trabajo preparado',
    cwdStagedMessage:
      'Reiniciá el backend de escritorio para aplicar los cambios de directorio de trabajo a esta sesión activa.',
    modelSwitchFailed: 'No se pudo cambiar el modelo',
    sessionExported: 'Sesión exportada',
    sessionExportFailed: 'No se pudo exportar la sesión',
    imageSaved: 'Imagen guardada',
    downloadStarted: 'Descarga iniciada',
    restartToUseSaveImage: 'Reiniciá OpenAmer Desktop para usar Guardar imagen.',
    restartToSaveImages: 'Reiniciá OpenAmer Desktop para guardar imágenes',
    imageDownloadFailed: 'Falló la descarga de la imagen',
    openImage: 'Abrir imagen',
    downloadImage: 'Descargar imagen',
    savingImage: 'Guardando imagen',
    imagePreviewFailed: 'Falló la vista previa de la imagen',
    imageAttach: 'Adjuntar imagen',
    imageWriteFailed: 'No se pudo escribir la imagen en el disco.',
    imageAttachFailed: 'No se pudo adjuntar la imagen',
    attachImages: 'Adjuntar imágenes',
    clipboard: 'Portapapeles',
    noClipboardImage: 'No se encontró ninguna imagen en el portapapeles',
    clipboardPasteFailed: 'No se pudo pegar desde el portapapeles',
    dropFiles: 'Soltar archivos',
    handoff: {
      pickPlatform: 'Elegí un destino',
      success: platform => `Transferido a ${platform}. Reanudá aquí cuando quieras.`,
      systemNote: platform => `↻ Transferido a ${platform} — reanudá aquí cuando quieras.`,
      failed: error => `Falló la transferencia: ${error}`,
      timedOut: 'Se agotó el tiempo de espera de la puerta de enlace. ¿Está en ejecución `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'Algo salió mal',
    boundaryTitle: 'Algo se rompió en la interfaz',
    boundaryDesc: 'La vista encontró un error inesperado. Tus chats y ajustes están a salvo.',
    reloadWindow: 'Recargar ventana',
    openLogs: 'Abrir registros'
  },
  ui: {
    search: {
      clear: "Eipe'a ñehesa'ỹijo"
    },
    pagination: {
      label: 'paginación',
      previous: 'Anterior',
      previousAria: 'Eho kóga anterior-pe',
      next: 'Sigiente',
      nextAria: 'Eho kóga sigiente-pe'
    },
    sidebar: {
      title: 'Barra lateral',
      description: 'Ohecha barra lateral móvil.',
      toggle: 'Eñemoambue barra lateral'
    }
  },
  menu: {
    file: 'Kuatia',
    view: 'Ehecha',
    agent: 'Agente',
    help: 'Pytyvõ',
    newSession: 'Sesión pyahu',
    settings: 'Configuracion',
    sidebar: 'Kovái',
    fileBrowser: 'Kuatia rekove',
    layoutEditor: 'Ñemohenda mohendahára',
    skills: 'Kuaapy',
    cron: "Tembiapo mapu'ã",
    profiles: 'Perfil',
    agents: 'Tembiguái',
    artifacts: "Mba'ejapopyre",
    keybinds: 'Teclado atajo',
    about: 'OpenAmer rehegua',
    search: 'Eheka',
    language: "Ñe'ẽ",
    theme: 'Tema',
    themeLight: 'Hasy',
    themeDark: 'Poty',
    themeSystem: 'Sistema'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent está listo.',
          '¿Qué vamos a construir hoy?',
          'Empezá donde quieras.',
          'Tu espacio de trabajo, a un prompt de distancia.',
          'Listo cuando vos lo estés.'
        ],
        bodies: [
          'Eporandu, emboja peteĩ jejavy, térã ehechauka chéve peteĩ repo. Ikatu aiporu código, amboguata tembiporu, ha aipytyvõ ndéve emosẽ hag̃ua.',
          "Emombe'u tembiapo nde ñe'ẽme. Aiporavo tembiporu oikóva, amohesakã che apañuãi, ha aporandu ndéve mboyve jajapo mba'e iñarakuáva.",
          "Emoĩ peteĩ tape marandurenda, peteĩ traceback, térã peteĩ idea ojejapóva. Ahechakuaa, ahechauka mba'e oúva, ha ambyaty mba'e ikatu hag̃ua ojejapo jey.",
          "Eheka repo-pe, emoambue marandurenda, emoguata prueba, eipe'a PR. Ehechauka chéve mba'épa pe objetivo ha ajapo umi mba'e mecánica.",
          "Ehai peteĩ tembiapo, porandu, térã snippet. Aimandu pe sesión, ahechauka che ñe'ẽnguéra, ha aheja aporandu ndéve ndaikuaáiramo."
        ]
      },
      catgirl: {
        headlines: [
          "nya~ mba'épa ñamomba'apo?",
          '*ojepysóvo* aime codificar hag̃ua, nya',
          'mrrp! ojejapo peteĩ sesión pyahu',
          'Tuguái yvate, pysã oñemi',
          "nyaaa~ OpenAmer omombe'u"
        ],
        bodies: [
          "Emboja peteĩ marandurenda, epoko peteĩ jejavy, térã eme'ẽ chéve peteĩ repo. Añapytĩ umi prueba ojavyva, ha aheja diff ipotĩva, nyan~",
          "Emombe'u tembiapo. Amoambue, amboguata prueba, ha ambopurahéi nde PR ári. ¡Ema'ẽ - aikytĩ umi import ndojeporúiva!",
          "Eme'ẽ chéve peteĩ objetivo ha ahekáta codebase-pe. Amoñe'ẽ, amohenda, amongu'e — opa mba'e peteĩ tuguái kũi kũi ndive.",
          "Emboja peteĩ error térã peteĩ plan. Ahecháta mba'épa oiko, jaguáicha: kirirĩme, opa mba'e, ha sapy'ánte peteĩ zoomie.",
          "Ere peteĩ ñe'ẽ ha amoñe'ẽ nde archivo, amongu'e nde test, ha ake nde branch-pe peteĩ commit porã."
        ]
      },
      concise: {
        headlines: ['Oĩma.', "Aha'arõ jehai.", 'Jaha.', "Aha'arõvo.", 'Nde turno.'],
        bodies: [
          "Emombe'u tembiapo. Ajapóta.",
          "Emboja código, error térã peteĩ objetivo. Ñe'ẽ mbyky, edición pya'e.",
          "Eporandu. Amoñe'ẽ archivo, amongu'e test, amondo patch. Ndaipóri ñe'ẽ rei.",
          'Peteĩ línea oiko. Ambotuichave añónte oikotevẽramo.',
          'Umi, karandu térã jepe araka. Che ajoguáta che restope.'
        ]
      },
      creative: {
        headlines: [
          "Repo ipekue, cursor oñeha'arõi",
          'Lienzo nuevo, compilador caliente',
          'Eñemoĩ peteĩ añó',
          "Archivo nuevo, mba'eichapa mba'eve",
          'La musa oñemoĩva che kópe'
        ],
        bodies: [
          "¿Mba'e eñemoĩta? Emohenda peteĩ idea, peteĩ función che mbere, térã peteĩ sueño. Che oñemohenda ha añó.",
          'Emóõ che ha peteĩ chaha - peteĩ característica, peteĩ refactor, peteĩ prototipo salvaje - ha che oñemoĩta código emohenda.',
          "Emoñe'ẽ mba'e tsy oĩva ko'ápe. Che oñemoĩta tests, archivos ha APIs peteĩ borrador funcional.",
          "Emohenda peteĩ intención, ndaha'éi peteĩ especificación. Eñemoĩta prototipo rápido, oñemohenda taytamarãve, ha oñescrituriza mundo paragua.",
          "Eñe'ẽ che mba'e oñehasáva. Che oñemixuáta ejemplos, oñemoĩta snippets, ha oñeĩta peteĩ commit asu."
        ]
      },
      helpful: {
        headlines: [
          "Taymba'e reko emohenda",
          "¿Mba'épa ñe'ẽme ko'ápe?",
          "Eñe'ẽ emoháramo",
          "Eñe'ẽ mba'épa reikua",
          "Hola, OpenAmer ko'ápe"
        ],
        bodies: [
          "Eñe'ẽ ha eñe'ẽme hajapo: emoháva repo, oñe'ẽme test, emoipyhy bug, ojejapóva PR. Che ñe'ẽme ha reikua.",
          "Ehecha archivo, oñemoháva error, oñe'ẽme mba'épa reimo. Che oguero.",
          "Ehai: ehecha che diff, eñe'ẽme test reko, oñe'ẽme mba'épa ojapo ko función. Eñe'ẽme mba'épa reipota che kódi.",
          "Che aikóva emoipyhy archivo, oñe'ẽme commande, oñe'ẽme web, ha che ñe'ẽme bug apu'ã. Eñe'ẽme mba'épa reikua.",
          "Embohasa peteĩ ruta repo térã peteĩ porandu ñepyrũ. Emyengovia ta'anga che rohayhu ha embohasa che ombojape."
        ]
      },
      hype: {
        headlines: [
          "¡EÑE'ẼE! ¡REIKUA OJEJAPÓVA!",
          "OPENAMER ONLINE. ¡EÑE'ẼE!",
          "Sesión nova, W's infinita",
          'PERFECTAMENTE AJUSTADO',
          'Listo. Tan listo. Demasiado listo.'
        ],
        bodies: [
          'Pegá ese bug, ese repo, esa idea de feature salvaje - YO ESTOY ENFOCADO. Diffs limpios. Tests en verde. AHORA MISMO.',
          'Soltá tu tarea y mirame cocinar. Archivos leídos, tests ejecutados, PRs abiertos - HOY NO PERDEMOS, amigo.',
          'Traé el bug más enrevesado que tengas. Voy a leer, parchear, testear y commitear como si mi vida dependiera de eso. VAMOS.',
          'Describí la tarea. Voy a cruzar los archivos a toda velocidad, aplastar los tests que fallan y dejar un commit que PEGA. Dale dale dale.',
          'Un typo chiquito o un refactor gigante - da igual. Hoy entrego código limpio. Nombrá la tarea y TRABAJEMOS.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! listo para ayudar! (^_^)',
          'openamer-chan está aquí! <3',
          '¡codifiquemos juntos!! :3',
          'esperando tu deseo~',
          '¡listo y feliz! (>.<)'
        ],
        bodies: [
          "emohenda va'ekue térã térã térã ha ema'arãta peteĩ jepe. tests, diffs, PRs - opa ohendúva! *sparkle*",
          "e'u mba'épa rejapo! ai añeteg̃u refactors, mbyky helper-kue, ha mba'e iju pachakua repo-kue (>w<)",
          "hai va'ekue, aimba'e térã térã, térã jeikaha. aipota emopotĩ ha ema'arãta mba'e iju pukukue commit message!",
          "peteĩ tarea peteĩteĩ, ema'arãta ipekua! aikuaa ema'arãta tests, ema'arãta patch files, ha ema'arãta nde repo ha'emýi hogã <3",
          "e'u \"hi\" térã emohenda stack trace! ndaikéi tarea mbyky, ndaikéi repo jokua. ema'arãta ajogua che ñe'ẽ!"
        ]
      },
      noir: {
        headlines: [
          "Repo peteĩteĩ, ñemi mba'e peteĩteĩ",
          'Cursor ojejogua. Che too.',
          'OpenAmer. Kódigo ohaijajáva.',
          'Ñemi kirirĩ, prompt iabierto',
          'Ndaikéi caso mbyky'
        ],
        bodies: [
          "E'u mba'épa oñemoherakuáva. Ajogua maranduk'a, ajogua ñandeve mba'e iju, ha ajohéi diff mesa rréne ko'ág̃a.",
          "Ndepo va'ekue. Chepo sãmbyekue ha terminal. E'u caso ha ema'arãta che rohayhu peve.",
          'Emoĩ pe pila rapykuere, kuatia’atã rehegua, térã mba’e ojehecha vaíva. Alee umi ñe’ẽ mbytépe ha agueru pe añetegua.',
          'Káda apañuãi oheja hapykuere. Eme’ẽ chéve pe repo ha peteĩ techaukaha; aha’arõta, amyatyrõta ha ambotýta pe káso.',
          'Peteĩ jehai vai, segfault, térã peteĩ arquitectura tuicha oñembyaíva: eme’ẽ chéve pe llave. Aguerúta jehasa porãva umi prueba.'
        ]
      },
      philosopher: {
        headlines: [
          'Aprograma ha’e porandu. Eporandu.',
          'Cursor omimbipáva, akã ojepe’áva',
          'Eñepyrũ peteĩ porandu año reheve',
          'Ehesa’ỹijo pe código, upéi eñe’ẽ',
          'Pe repo ndojehechaporãiva ndovaléi oñemboguata'
        ],
        bodies: [
          'Mba’e apañuãi piko renondépe? Emombe’u, ha jahecháta mba’éichapa, mba’érepa ha mba’éichapa ñasolusionáta.',
          'Káda apañuãi ha’e peteĩ porandu oñeñomíva. Emombe’u chéve ne mba’e; amoñe’ẽta, ajepy’amongetáta ha aguerúta mbohovái ha peteĩ myatyrõ.',
          'Mba’épa remopu’ãse térã reikũmbyse? Añe’ẽta umi principio ñepyrũ guive, amoambuéta ha ahechajeyta umi prueba rupive.',
          'Emombe’u pe paha rehupytyséva. Aha hese kuatia’atã, prueba ha kuatiañ’ẽ rupive, ha amombe’úta ndéve mba’épa ajuhu tape pukukue.',
          "Embohasy ñe'ẽ, un problema térã un principio. Emohatyrõ pe rã, emyatyõ ñemoamby'ỹ ha ema'ẽcheguáme opavavéme."
        ]
      },
      pirate: {
        headlines: [
          "¡Ahoy! Apy'ỹma ñe'ẽme repo",
          'OpenAmer ohóga rupive, arrr',
          "¿Mba'e pa'i, kapitã?",
          "Ankue oñe'ẽ, teclado apy'ỹma",
          "¡Yo ho! Oma'ẽrõ ñe'ẽme"
        ],
        bodies: [
          "Ehai ñe'ẽme — un mba'e, un ñe'ẽ térã un test ñe'ẽmbyky — ha ema'ẽcheguáme, che róga. Diffs ñe'ẽme ojejuhúi.",
          "Ehecha ñe'ẽme karaku (kódigo) ha emoamby'ũ ñe'ẽme, emopu'ã mbare (tests), emyendy PR iñarandúva.",
          "Embohasa un error térã un plan, che mba'e ñe'ẽmbyky. Emohatyrõ stack trace ha emyendy tekove: tests jaha.",
          "Ehai ñe'ẽme X ojejuhúi. Ajohéi, emoamby'ũ ha emocommiti ñe'ẽme ñe'ẽmbyky crew, arrr.",
          "Eme'ẽ mba'e, repo ñe'ẽ térã un idea rarã. Emohai dokumentu ha emyendy kódigo ojejuhúi."
        ]
      },
      shakespeare: {
        headlines: [
          "Tayta, mba'e pa'i ohai?",
          '¡Escuchá! OpenAmer está listo',
          '¿Qué noticias hay de tu repositorio?',
          'El escenario está preparado, el cursor parpadea',
          'Hablá, y yo actuaré'
        ],
        bodies: [
          'Hablá tu bug, tu archivo, tu test cansado, y yo lo repararé con mano de erudito y un diff honesto.',
          'Nombrá el código que te aflige. Yo leeré, revisaré y generaré un parche justo y limpio.',
          'Presentá tu stack trace o tu sueño. Recorreré archivos, ejecutaré tests y lo reportaré en la verso más llano.',
          'Describí tu objetivo, buen señor o señora. Tus ramas serán podadas, tus bugs arrojados del reino.',
          'Una línea de intención alcanza. Leo, edito, hago commit - y dejo tu historial intacto.'
        ]
      },
      surfer: {
        headlines: [
          'Ey, che, ¿cuál es la tarea?',
          'Las olas se ven limpias, listo para codear',
          'Colgando de a diez en el prompt',
          "Avy'aeterei roipytyvõ haguã, che kyvy",
          'Y guasu ojupi, cursor osapy'
        ],
        bodies: [
          "Eity peteĩ file, peteĩ bug, peteĩ stack trace ijetu'úva - aha'ãta. Diffs potĩ, tests hovy, ndaipóri mba'e vai",
          "Emoĩ nde repo rape térã pe bug ndéve ijetu'úva. Roike, rojapo porã, rojepoi. Hasy'ỹ",
          "Ere chéve mba'épa: feature, refactor, hotfix. Ajapóta tests, amondóta patch, ha apyta py'aguapýpe, che kyvy",
          "Bug guasu? Typo michĩ? Reescritura oĩmbáva? Ehechauka chéve. Che ajapo código; nde eipyta py'aguapýpe, commits porã ndive",
          "Emombe'u tembiapo ha roñepyrũ. Añemoñe'ẽ, amoambue, ajapo test, ha aheja peteĩ commit potĩ peteĩ pyhareve guive"
        ]
      },
      teacher: {
        headlines: [
          'Clase oñepyrũma',
          "Mba'épa jaikuaáta ko árape?",
          'Aĩma ndéve roipytyvõvo ehasávo',
          'Eru chéve peteĩ porandu',
          'Jañepyrũta básico guive'
        ],
        bodies: [
          'Pregunta sobre cualquier archivo, concepto o error. Explicaré el porqué, no solo la solución, y mostraré un ejemplo resuelto.',
          'Pegá el código para revisar, un error para depurar o un concepto para desglosar. Te guiaré paso a paso.',
          'Compartí el problema. Lo dividiré en partes, explicaré cada una y te dejaré capaz de resolver el próximo por tu cuenta.',
          'Vamos a leer el código juntos, encontrar la causa raíz y construir un modelo mental que puedas reutilizar la próxima vez.',
          'Nombrá el tema o pegá el fragmento. Esperá explicaciones, diagramas en prosa y consignas de práctica.'
        ]
      },
      technical: {
        headlines: [
          'Shell montado. Esperando entrada.',
          'Ciclo del agente inactivo',
          'Listo para despacho',
          'Stdin abierto',
          'Herramientas inicializadas'
        ],
        bodies: [
          'Proporcioná la ruta del repositorio, la prueba que falla o la traza de pila. Herramientas: fs, git, exec, search, patch, http.',
          'Enviá un prompt para activar las llamadas a herramientas. Admite ediciones de varios archivos, ejecuciones de pruebas, operaciones de git y descargas web.',
          'Ehai tarea. Che planeara, llamo herramientas, verifico la salida. Los logs se muestran en línea; los diffs se devuelven antes de aplicar.',
          'Acepta comandos en lenguaje natural o estructurados. Flujo típico: leer -> planificar -> parchar -> probar -> informar.',
          'sistema de archivos, terminal, git, navegador, búsqueda. Describí el cambio; te devuelvo diffs y la salida de las pruebas.'
        ]
      },
      uwu: {
        headlines: [
          'uwu listo para ayudar!',
          'openamer-san está escuchando',
          '*sonidos chiquitos del teclado*',
          '¡vamos a arreglar las cosas juntos!',
          '¡esperando tu comando!'
        ],
        bodies: [
          'pegá un archivo con errores o un fallo~ voy a leer, parchar y probar, con huellitas en el diff owo',
          'decime la tarea, por más pequeña que sea~ prometo commits limpios y refactors amables, nya~',
          'soltá tu mensaje de error acá! voy a encontrar al culpable, arreglarlo y dejar una suite de pruebas feliz atrás owo',
          'dame un camino claro o un bug y me encargo uwu. Cuidado con el código malo, amable con vos~',
          "i can wun tests, edit fiwes, and open pwease-wook PRs. simply eñe'ẽ, amigó ñe'ẽ ñe'ẽ"
        ]
      }
    },
    fallback: {
      headlines: [
        "Mba'e rejapo ko árape?",
        "Mba'e ohóva nde róga?",
        "Mba'e oñehecha OpenAmer?",
        "Mba'épe rejapo ñepyrũ?",
        "Mba'e oguereko tekoporã?"
      ],
      bodies: [
        'Embohasa peteĩ bug, branch, plan térã idea ñemohenda. Ehecha repo ha ambohasa peteĩ paso concreto.',
        "Embohasa código, porandu térã parte oñemombyky. Ehecha ñe'ẽ mboyve ema'ẽ.",
        "Embohasa tarea, ruta oñemohenda térã plan ñemi. Amypy oñemoherakuáta ha ambohasa ha'e.",
        'Embohasa problema, meta térã archivo. Ehecha teko ha eipyso paso siguiente concreto.',
        "Embohasa contexto ohova. Amypy oñemohenda ha'e plan térã solución-pe."
      ]
    },
    personaMode: {
      headlines: [
        "${label} modo hendy. Mba'épa jajapóta?",
        "Mba'e oguereko ${label} OpenAmer oñehecha?",
        '${label} modo oĩma.',
        "Mba'e oñeñeñe ${label} OpenAmer?",
        "Mba'épe ñepyrũ?"
      ],
      bodies: [
        "Embohasa tarea, archivo térã idea ñemohenda. Eipyso nde reko ñe'ẽ ha emyengovia ko trabajo ñe'ẽ repo-pe.",
        'Embohasa contexto térã parte oñemombyky. Emoambue nde reko personalidad.',
        'Embohasa problema, archivo térã idea. Emohenda nde reko personalidad.',
        "Ehai tarea ko'ápe. Emyengovia ko trabajo ñe'ẽ repo-pe.",
        "Eme'ẽ contexto ha emohenda ${label} modo-pe."
      ]
    }
  }
})
