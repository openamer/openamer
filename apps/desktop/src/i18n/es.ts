import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/es'

// es — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const es = defineLocale({
  common: {
    apply: 'Aplicar',
    back: 'Atrás',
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
    copyFailed: 'No se pudo copiar',
    delete: 'Eliminar',
    docs: 'Documentación',
    done: 'Hecho',
    error: 'Error',
    expand: 'Expandir',
    failed: 'Error',
    formatJson: 'Formatear JSON',
    free: 'Gratis',
    loading: 'Cargando…',
    notSet: 'Sin configurar',
    refresh: 'Actualizar',
    remove: 'Quitar',
    replace: 'Reemplazar',
    retry: 'Reintentar',
    run: 'Ejecutar',
    send: 'Enviar',
    set: 'Establecer',
    skip: 'Omitir',
    update: 'Actualizar',
    tryHint: term => `Prueba con “${term}”`,
    on: 'Activado',
    off: 'Desactivado'
  },
  fileMenu: {
    revealFinder: 'Mostrar en Finder',
    revealExplorer: 'Mostrar en el Explorador de archivos',
    revealFileManager: 'Abrir carpeta contenedora',
    revealInSidebar: 'Mostrar en el árbol de archivos',
    copyPath: 'Copiar ruta',
    copyRelativePath: 'Copiar ruta relativa',
    rename: 'Renombrar…',
    delete: 'Eliminar',
    renameTitle: 'Renombrar',
    renameLabel: 'Nuevo nombre',
    deleteTitle: name => `¿Eliminar ${name}?`,
    deleteBody: 'Se moverá a la Papelera — puedes restaurarlo desde allí.',
    pathCopied: 'Ruta copiada'
  },
  boot: {
    ready: 'OpenAmer Desktop está listo',
    desktopBootFailedWithMessage: message => `Error al iniciar el escritorio: ${message}`,
    steps: {
      connectingGateway: 'Conectando con la pasarela del escritorio',
      loadingSettings: 'Cargando la configuración de OpenAmer',
      loadingSessions: 'Cargando sesiones recientes',
      startingDesktopConnection: 'Iniciando conexión de escritorio',
      startingOpenAmerDesktop: 'Iniciando OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'El proceso en segundo plano de OpenAmer finalizó.',
      backgroundExitedDuringStartup: 'El proceso en segundo plano de OpenAmer finalizó durante el arranque.',
      backendStopped: 'El backend se detuvo',
      desktopBootFailed: 'Error al iniciar el escritorio',
      gatewayConnectionLost: 'Se perdió la conexión con la pasarela',
      gatewaySignInRequired: 'Se requiere iniciar sesión en la pasarela',
      ipcBridgeUnavailable: 'El puente IPC del escritorio no está disponible.'
    },
    failure: {
      title: 'OpenAmer no pudo iniciarse',
      description:
        'La pasarela en segundo plano no arrancó. Prueba uno de los pasos de recuperación indicados abajo. Aquí no se eliminan tus chats ni tu configuración.',
      remoteTitle: 'Se requiere iniciar sesión en la pasarela remota',
      remoteDescription:
        'Tu sesión de la pasarela remota ha expirado. Vuelve a iniciar sesión para reconectar. Aquí no se eliminan tus chats ni tu configuración.',
      retry: 'Reintentar',
      repairInstall: 'Reparar instalación',
      useLocalGateway: 'Usar pasarela local',
      gatewaySettings: 'Ajustes de la pasarela',
      back: 'Atrás',
      openLogs: 'Abrir registros',
      repairHint: 'La reparación vuelve a ejecutar el instalador y puede tardar unos minutos en una máquina nueva.',
      remoteSignInHint: signInLabel =>
        `Cierra la sesión guardada del navegador remoto y abre ${signInLabel}. Usa "Usar pasarela local" para cambiar al backend incluido.`,
      signOutAndSignIn: 'Cerrar sesión e iniciar sesión',
      remoteFailureHint:
        'Comprueba la URL y el inicio de sesión en los ajustes de la pasarela, o cambia a la pasarela local.',
      hideRecentLogs: 'Ocultar registros recientes',
      showRecentLogs: 'Mostrar registros recientes',
      signedInTitle: 'Sesión iniciada',
      signedInMessage: 'Reconectando con la pasarela remota…',
      signInIncompleteTitle: 'Inicio de sesión incompleto',
      signInIncompleteMessage: 'La ventana de inicio de sesión se cerró antes de terminar la autenticación.',
      signInFailed: 'Error al iniciar sesión',
      signInToRemoteGateway: 'Iniciar sesión en la pasarela remota',
      signInWithProvider: provider => `Iniciar sesión con ${provider}`,
      identityProvider: 'tu proveedor de identidad'
    }
  },
  notifications: {
    region: 'Notificaciones',
    hide: 'Ocultar',
    show: 'Mostrar',
    more: count => `${count} más ${count === 1 ? 'notificación' : 'notificaciones'}`,
    clearAll: 'Borrar todo',
    dismiss: 'Descartar notificación',
    details: 'Detalles',
    copyDetail: 'Copiar detalle',
    copyDetailFailed: 'No se pudo copiar el detalle de la notificación',
    backendOutOfDateTitle: 'Backend desactualizado',
    backendOutOfDateMessage:
      'Tu backend de OpenAmer es más antiguo que esta versión de escritorio y puede no funcionar correctamente. Actualízalo para alinearlos.',
    installMethodUnsupportedTitle: 'Método de instalación no compatible',
    updateOpenAmer: 'Actualizar OpenAmer',
    updateReadyTitle: 'Actualización lista',
    updateReadyMessage: count => `${count} nuevo ${count === 1 ? 'cambio' : 'cambios'} disponible.`,
    seeWhatsNew: 'Ver novedades',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT necesita ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs rechazó la clave de API (401).',
      gatewayAuthFailed: 'Error de autenticación de la pasarela — revisa tu API_SERVER_KEY.',
      methodNotAllowed:
        'El backend del escritorio rechazó esa solicitud (405 Method Not Allowed). Prueba a reiniciar OpenAmer Desktop.',
      microphonePermission: 'Se denegó el permiso del micrófono.',
      openaiRejectedApiKey: 'OpenAI rechazó la clave de API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI rechazó la clave de API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS necesita VOICE_TOOLS_OPENAI_KEY o OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Configura la voz a texto para usar el modo de voz.',
      couldNotStartSession: 'No se pudo iniciar la sesión de voz',
      microphoneAccessDenied: 'Acceso al micrófono denegado.',
      microphoneConstraintsUnsupported: 'Las restricciones de micrófono no son compatibles con este dispositivo.',
      microphoneFailed: 'Error en el micrófono',
      microphoneInUse: 'El micrófono ya está en uso por otra aplicación.',
      microphonePermissionDenied: 'Se denegó el permiso del micrófono.',
      microphoneStartFailed: 'No se pudo iniciar la grabación del micrófono.',
      microphoneUnsupported: 'Este entorno no admite la grabación de micrófono.',
      noMicrophone: 'No se encontró ningún micrófono.',
      noSpeechDetected: 'No se detectó voz',
      playbackFailed: 'Error en la reproducción de voz',
      recordingFailed: 'Error en la grabación de voz',
      transcriptionFailed: 'Error en la transcripción de voz',
      transcriptionUnavailable: 'La transcripción de voz aún no está disponible.',
      tryRecordingAgain: 'Prueba a grabar de nuevo.',
      unavailable: 'Voz no disponible'
    },
    native: {
      approvalTitle: 'Aprobación necesaria',
      approveAction: 'Aprobar',
      rejectAction: 'Rechazar',
      inputTitle: 'Entrada necesaria',
      inputBody: 'OpenAmer espera tu respuesta.',
      turnDoneTitle: 'OpenAmer terminó',
      turnDoneBody: 'La respuesta está lista.',
      turnErrorTitle: 'El turno falló',
      backgroundDoneTitle: 'Tarea en segundo plano finalizada',
      backgroundFailedTitle: 'La tarea en segundo plano falló',
      creditsTitle: 'Créditos'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Renderizado por software activo — pantalla remota detectada (${reason}). La aceleración por GPU está desactivada para evitar parpadeos.`
  },
  billingBlock: {
    titleOpenamer: 'Sin créditos de OpenAmer',
    titleProvider: provider => `Sin créditos — ${provider}`,
    fallbackMessage: 'Tu cuenta no tiene créditos. Añade créditos para continuar.',
    openBilling: 'Abrir facturación',
    addCredits: 'Añadir créditos',
    dismiss: 'Descartar'
  },
  titlebar: {
    hideSidebar: 'Ocultar barra lateral',
    showSidebar: 'Mostrar barra lateral',
    search: 'Buscar',
    searchTitle: 'Buscar sesiones, vistas y acciones',
    swapSidebarSides: 'Cambiar el lado de la barra lateral',
    swapSidebarSidesTitle: 'Intercambiar los lados de sesiones y navegador de archivos',
    hideRightSidebar: 'Ocultar barra lateral derecha',
    showRightSidebar: 'Mostrar barra lateral derecha',
    muteHaptics: 'Silenciar háptica',
    unmuteHaptics: 'Activar háptica',
    openSettings: 'Abrir ajustes',
    openStarmap: 'Abrir grafo de memoria',
    openKeybinds: 'Atajos de teclado',
    layoutEditor: 'Editor de diseño',
    layoutEditorTitle: 'Editor de diseño — ⌘-click restablece el diseño',
    minimize: 'Minimizar',
    maximize: 'Maximizar',
    closeWindow: 'Cerrar'
  },
  keybinds: {
    title: 'Atajos de teclado',
    subtitle: open => `Haz clic en un atajo para reasignarlo · ${open} vuelve a abrir este panel.`,
    search: 'Buscar atajos…',
    rebind: 'Reasignar',
    reset: 'Restablecer al valor predeterminado',
    resetAll: 'Restablecer todo',
    pressKey: 'Pulsa una tecla…',
    set: 'asignado',
    conflictWith: label => `También asignado a “${label}”`,
    categories: {
      composer: 'Compositor',
      profiles: 'Perfiles',
      session: 'Sesión',
      navigation: 'Navegación',
      view: 'Vista'
    },
    actions: {
      'keybinds.openPanel': 'Abrir atajos de teclado',
      'nav.commandPalette': 'Abrir paleta de comandos',
      'nav.commandCenter': 'Abrir centro de comandos',
      'nav.settings': 'Abrir ajustes',
      'nav.profiles': 'Abrir perfiles',
      'nav.skills': 'Abrir capacidades',
      'nav.messaging': 'Abrir mensajería',
      'nav.artifacts': 'Abrir artefactos',
      'nav.cron': 'Abrir trabajos programados',
      'nav.agents': 'Abrir agentes',
      'session.new': 'Nueva sesión',
      'session.newTab': 'Nueva pestaña de sesión',
      'session.newWindow': 'Nueva ventana',
      'session.next': 'Siguiente sesión',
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
      'session.togglePin': 'Fijar / desfijar la sesión actual',
      'workspace.newWorktree': 'Nuevo worktree',
      'composer.focus': 'Enfocar el compositor',
      'composer.modelPicker': 'Abrir selector de modelo',
      'composer.voice': 'Iniciar / detener conversación de voz',
      'view.toggleSidebar': 'Alternar barra lateral de sesiones',
      'view.toggleRightSidebar': 'Alternar navegador de archivos',
      'view.toggleReview': 'Alternar panel de revisión',
      'view.showFiles': 'Mostrar navegador de archivos',
      'view.showTerminal': 'Alternar terminal',
      'view.newTerminal': 'Nueva terminal',
      'view.nextTerminal': 'Siguiente terminal',
      'view.prevTerminal': 'Terminal anterior',
      'view.closeTerminal': 'Cerrar terminal',
      'view.terminalSelection': 'Enviar selección de terminal al compositor',
      'view.closeTab': 'Cerrar pestaña',
      'view.reopenTab': 'Reabrir pestaña cerrada',
      'view.flipPanes': 'Cambiar el lado de la barra lateral',
      'appearance.toggleMode': 'Alternar claro / oscuro',
      'profile.default': 'Cambiar al perfil predeterminado',
      'profile.switch.1': 'Cambiar al perfil 1',
      'profile.switch.2': 'Cambiar al perfil 2',
      'profile.switch.3': 'Cambiar al perfil 3',
      'profile.switch.4': 'Cambiar al perfil 4',
      'profile.switch.5': 'Cambiar al perfil 5',
      'profile.switch.6': 'Cambiar al perfil 6',
      'profile.switch.7': 'Cambiar al perfil 7',
      'profile.switch.8': 'Cambiar al perfil 8',
      'profile.switch.9': 'Cambiar al perfil 9',
      'profile.switch.10': 'Cambiar al perfil 10',
      'profile.switch.11': 'Cambiar al perfil 11',
      'profile.switch.12': 'Cambiar al perfil 12',
      'profile.switch.13': 'Cambiar al perfil 13',
      'profile.switch.14': 'Cambiar al perfil 14',
      'profile.switch.15': 'Cambiar al perfil 15',
      'profile.switch.16': 'Cambiar al perfil 16',
      'profile.switch.17': 'Cambiar al perfil 17',
      'profile.switch.18': 'Cambiar al perfil 18',
      'profile.next': 'Siguiente perfil',
      'profile.prev': 'Perfil anterior',
      'profile.toggleAll': 'Alternar vista de todos los perfiles',
      'profile.create': 'Crear perfil',
      'composer.send': 'Enviar mensaje',
      'composer.newline': 'Insertar salto de línea',
      'composer.steer': 'Redirigir el turno en curso',
      'composer.queue': 'Poner mensaje en cola',
      'composer.sendQueued': 'Enviar el siguiente turno en cola',
      'composer.mention': 'Referenciar archivos, carpetas, URL',
      'composer.slash': 'Paleta de comandos con barra',
      'composer.help': 'Ayuda rápida',
      'composer.history': 'Alternar panel emergente / historial',
      'composer.cancel': 'Cerrar panel emergente · cancelar ejecución'
    }
  },
  language: {
    label: 'Idioma',
    description: 'Elige el idioma de la interfaz de escritorio.',
    saving: 'Guardando idioma…',
    saveError: 'Error al actualizar el idioma',
    switchTo: 'Cambiar idioma',
    searchPlaceholder: 'Buscar idiomas…',
    noResults: 'No se encontraron idiomas'
  },
  settings: {
    closeSettings: 'Cerrar ajustes',
    exportConfig: 'Exportar configuración',
    importConfig: 'Importar configuración',
    resetToDefaults: 'Restablecer valores predeterminados',
    resetConfirm: '¿Restablecer todos los ajustes a los valores de OpenAmer?',
    exportFailed: 'Error al exportar',
    resetFailed: 'Error al restablecer',
    nav: {
      providers: 'Proveedores',
      providerAccounts: 'Cuentas',
      providerApiKeys: 'Claves de API',
      providerCustomEndpoints: 'Endpoints personalizados',
      gateway: 'Puerta de enlace',
      apiKeys: 'Herramientas y claves',
      keybinds: 'Atajos de teclado',
      keysTools: 'Herramientas',
      keysSettings: 'Ajustes',
      mcp: 'MCP',
      archivedChats: 'Chats archivados',
      about: 'Acerca de',
      billing: 'Facturación',
      notifications: 'Notificaciones',
      plugins: 'Complementos',
      groups: {
        chat: 'Chat y respuestas',
        connect: 'Acceso y claves',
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
        fallback: 'Modelos de respaldo',
        auxiliary: 'Modelos auxiliares',
        subagents: 'Subagentes',
        moa: 'Mezcla de agentes'
      }
    },
    plugins: {
      title: 'Plugins de escritorio',
      blurb:
        'Extensiones de interfaz cargadas en esta aplicación — incluidas con la compilación o añadidas a la carpeta de plugins de escritorio (incluidos los que escribe OpenAmer). Desactivar descarga un plugin en vivo y sobrevive a los reinicios.',
      count: n => `${n} instalados`,
      openFolder: 'Abrir carpeta de plugins',
      rescan: 'Volver a escanear',
      reveal: 'Mostrar en el gestor de archivos',
      enable: 'Activar',
      disable: 'Desactivar',
      failed: 'con error',
      empty: 'Aún no hay plugins de escritorio instalados.',
      kinds: {
        bundled: 'incluido',
        disk: 'en disco',
        runtime: 'en ejecución'
      },
      manage: 'Gestionar complementos del agente'
    },
    notifications: {
      title: 'Notificaciones',
      intro:
        'Notificaciones nativas de escritorio, independientes de los avisos dentro de la aplicación. Son locales del dispositivo: cada equipo guarda sus propios ajustes.',
      enableAll: 'Activar notificaciones',
      enableAllDesc: 'Interruptor principal. Desactívalo para silenciar todas las notificaciones siguientes.',
      focusedHint: 'Las alertas de finalización solo se activan cuando OpenAmer está en segundo plano.',
      kinds: {
        approval: {
          label: 'Aprobación necesaria',
          description: 'Hay un comando esperando que lo apruebes o rechaces.'
        },
        input: {
          label: 'Entrada necesaria',
          description: 'OpenAmer hizo una pregunta o necesita una contraseña o un secreto.'
        },
        turnDone: {
          label: 'Respuesta lista',
          description: 'Un turno terminó mientras OpenAmer estaba en segundo plano.'
        },
        turnError: {
          label: 'El turno falló',
          description: 'Un turno terminó con un error.'
        },
        backgroundDone: {
          label: 'Tarea en segundo plano finalizada',
          description: 'Un comando de terminal en segundo plano se completó.'
        },
        credits: {
          label: 'Alertas de créditos',
          description: 'El acceso a créditos se pausó o se restauró.'
        }
      },
      test: 'Enviar notificación de prueba',
      testTitle: 'OpenAmer',
      testBody: 'Las notificaciones funcionan.',
      testSent:
        'Prueba enviada. Si no aparece nada, revisa los permisos de notificación del sistema y el modo No molestar.',
      testUnsupported: 'Este sistema no admite notificaciones nativas.',
      completionSoundTitle: 'Sonido de finalización',
      completionSoundDesc: 'Suena cuando termina un turno del agente. Elige un preset y pruébalo aquí.',
      completionSoundPreview: 'Probar'
    },
    sections: {
      model: 'Modelo',
      chat: 'Conversación',
      appearance: 'Apariencia',
      workspace: 'Espacio de trabajo',
      safety: 'Seguridad',
      memory: 'Memoria y contexto',
      voice: 'Voz',
      advanced: 'Avanzado'
    },
    searchPlaceholder: {
      about: 'Acerca de OpenAmer Desktop',
      config: 'Buscar ajustes…',
      gateway: 'Conexión de la pasarela…',
      keys: 'Buscar claves de API…',
      mcp: 'Buscar servidores MCP…',
      sessions: 'Buscar sesiones archivadas…'
    },
    modeOptions: {
      light: {
        label: 'Claro',
        description: 'Superficies de escritorio luminosas'
      },
      dark: {
        label: 'Oscuro',
        description: 'Espacio de trabajo con bajo deslumbramiento'
      },
      system: {
        label: 'Sistema',
        description: 'Seguir la apariencia del sistema operativo'
      }
    },
    appearance: {
      title: 'Apariencia',
      intro:
        'Estas son preferencias de visualización solo de escritorio. El modo controla el brillo; el tema controla la paleta de acentos y el estilo del chat.',
      colorMode: 'Modo de color',
      colorModeDesc: 'Elige un modo fijo o deja que OpenAmer siga la configuración de tu sistema.',
      toolViewTitle: 'Visualización de llamadas a herramientas',
      toolViewDesc: 'Producto oculta los datos crudos de las herramientas; Técnico muestra la entrada/salida completa.',
      uiScaleTitle: 'Escala de la interfaz',
      uiScaleDesc: (percent: number) =>
        `Escala el texto y los controles de toda la aplicación. También funcionan Cmd/Ctrl con +, - y 0. Actual: ${percent}%.`,
      translucencyTitle: 'Translucidez de la ventana',
      translucencyDesc: 'Ve tu escritorio a través de toda la ventana. Solo en macOS y Windows.',
      backdropTitle: 'Fondo del chat',
      backdropDesc: 'La tenue imagen de estatua detrás de la conversación.',
      embedsTitle: 'Contenidos incrustados',
      embedsDesc:
        'Las vistas previas se cargan desde sitios de terceros (YouTube, X, …). Preguntar muestra un marcador hasta que permitas cada uno; Siempre los carga automáticamente; Desactivado mantiene enlaces simples.',
      embedsAsk: 'Preguntar',
      embedsAlways: 'Siempre',
      embedsOff: 'Desactivado',
      embedsReset: (count: number) => `Restablecer ${count} permitido ${count === 1 ? 'servicio' : 'servicios'}`,
      product: 'Producto',
      productDesc: 'Actividad de herramientas amigable con resúmenes concisos.',
      technical: 'Técnico',
      technicalDesc: 'Incluye argumentos/resultados crudos y detalles de bajo nivel.',
      themeTitle: 'Tema',
      themeDesc: 'Solo paletas de escritorio. El modo seleccionado se aplica encima.',
      themeProfileNote: profile => `Guardado para el perfil ${profile} — cada perfil conserva su propio tema.`,
      installTitle: 'Instalar desde VS Code',
      installDesc:
        'Pega un id de extensión del Marketplace (p. ej. dracula-theme.theme-dracula) para convertir su tema de color en una paleta de escritorio.',
      installPlaceholder: 'publicador.extensión',
      installButton: 'Instalar',
      installing: 'Instalando…',
      installError: 'No se pudo instalar ese tema.',
      installed: name => `Se instaló “${name}”.`,
      removeTheme: 'Quitar tema',
      importedBadge: 'Importado',
      pet: {
        title: 'Mascota',
        intro:
          'Adopta una mascota animada de petdex que flota sobre la app y reacciona a lo que hace OpenAmer: corre mientras se ejecutan las herramientas, celebra los éxitos y se enfurruña con los errores.',
        restartHint:
          'Las mascotas necesitan reiniciar la app: la versión en ejecución se inició antes de añadir esta función. Cierra y vuelve a abrir OpenAmer, y luego vuelve aquí.',
        on: 'Activado',
        off: 'Desactivado',
        scaleTitle: 'Tamaño',
        scaleDesc: 'Cambia el tamaño de la mascota flotante. Se aplica al instante en todas partes.',
        roamTitle: 'Vagar',
        roamDesc: 'Deja que la mascota recorra la ventana por su cuenta cuando esté inactiva.',
        chooseTitle: 'Elige una mascota',
        chooseDesc: 'Al elegir una se instala (si hace falta) y se activa.',
        searchPlaceholder: 'Buscar mascotas…',
        unreachable: 'No se pudo acceder a la galería de petdex. Comprueba tu conexión y vuelve a abrir esta página.',
        noMatch: query => `Ninguna mascota coincide con "${query}".`,
        installedTag: 'instalado',
        generatedTag: 'Generado',
        countCapped: (cap, total) => `Mostrando ${cap} de ${total} — escribe para filtrar.`,
        count: n => `${n} ${n === 1 ? 'mascota' : 'mascotas'}.`,
        uninstall: name => `Desinstalar ${name}`,
        delete: name => `Eliminar ${name}`,
        deleteTitle: name => `¿Eliminar ${name}?`,
        deleteBody: 'Esto elimina la mascota de forma permanente — no se puede reinstalar.',
        deleteConfirm: 'Eliminar',
        rename: name => `Renombrar ${name}`,
        renameTitle: 'Renombrar mascota',
        renamePlaceholder: 'Nombra tu mascota',
        renameSave: 'Guardar',
        exportPet: name => `Exportar ${name}`,
        adoptFailed: slug => `No se pudo adoptar ${slug}`,
        uninstallFailed: slug => `No se pudo desinstalar ${slug}`,
        renameFailed: slug => `No se pudo renombrar ${slug}`,
        exportFailed: slug => `No se pudo exportar ${slug}`,
        noneAvailable: 'No hay mascotas disponibles para activar en este momento.',
        turnOnFailed: 'No se pudo activar la mascota.',
        turnOffFailed: 'No se pudo desactivar la mascota.'
      },
      themeDescriptions: {
        cyberpunk: 'Verde neón sobre negro — terminal Matrix',
        ember: 'Carmesí cálido y bronce — ambiente de forja',
        midnight: 'Azul-violeta profundo con acentos fríos',
        mono: 'Escala de grises limpia — minimalista y enfocada',
        openamer: 'Neutros de cristal con acentos azules OpenAmer',
        'openamer-2026': 'Grises neutros, acciones casi negras, compositor en píldora — el estándar de 2026',
        slate: 'Azul pizarra frío — tema de desarrollador enfocado',
        'openamer-2027': 'Lienzo de papel en capas, negro obsidiana, una señal azul: el estándar de 2027'
      },
      themeSearchPlaceholder: 'Busca tus temas o en el Marketplace de VS Code…',
      themeMarketplaceTag: 'Del Marketplace de VS Code'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Escritorio',
      version: value => `Versión ${value}`,
      versionUnavailable: 'Versión no disponible',
      updates: 'Actualizaciones',
      checkNow: 'Comprobar ahora',
      checking: 'Comprobando…',
      seeWhatsNew: 'Ver las novedades',
      updateNow: 'Actualizar ahora',
      releaseNotes: 'Notas de la versión',
      onLatest: 'Tienes la última versión.',
      installing: 'Se está instalando una actualización.',
      cantUpdate: 'Esta compilación no puede actualizarse desde dentro de la aplicación.',
      cantReach: 'No pudimos conectar con el servidor de actualizaciones.',
      tapCheck: 'Toca "Comprobar ahora" para buscar actualizaciones.',
      updateReady: count =>
        `Hay una nueva actualización lista (${count} ${count === 1 ? 'cambio' : 'cambios'} incluido).`,
      lastChecked: age => `Última comprobación: ${age}`,
      justNowSuffix: ' · ahora mismo',
      automaticUpdates: 'Actualizaciones automáticas',
      automaticUpdatesDesc:
        'OpenAmer busca actualizaciones automáticamente en segundo plano y te avisa cuando hay una disponible.',
      branchCommit: (branch, commit) => `Rama ${branch} · Confirmación ${commit}`,
      never: 'nunca',
      justNow: 'ahora mismo',
      minAgo: count => `hace ${count} min`,
      hoursAgo: count => `hace ${count} horas`,
      daysAgo: count => `hace ${count} días`
    },
    config: {
      none: 'Ninguno',
      noneParen: '(ninguno)',
      builtinOnly: 'Solo integrado',
      notSet: 'Sin configurar',
      commaSeparated: 'valores separados por comas',
      loading: 'Cargando configuración de OpenAmer...',
      emptyTitle: 'Nada que configurar',
      emptyDesc: 'Esta sección no tiene ajustes configurables.',
      failedLoad: 'No se pudieron cargar los ajustes',
      autosaveFailed: 'Error al guardar automáticamente',
      imported: 'Configuración importada',
      invalidJson: 'JSON de configuración no válido',
      keepAwakeTitle: 'Mantener el equipo despierto',
      keepAwakeDesc:
        'Evita que este equipo entre en reposo para que las ejecuciones largas o nocturnas continúen. La pantalla aún puede atenuarse.'
    },
    credentials: {
      pasteKey: 'Pegar clave',
      pasteLabelKey: label => `Pegar ${label} clave`,
      optional: 'Opcional',
      enterValueFirst: 'Introduce un valor primero.',
      couldNotSave: 'No se pudo guardar la credencial.',
      remove: 'Quitar',
      getKey: 'Obtener una clave',
      saving: 'Guardando'
    },
    envActions: {
      actionsFor: label => `Acciones para ${label}`,
      credentialActions: 'Acciones de la credencial',
      manageInKeys: 'Gestionar en Claves de API',
      docs: 'Documentación',
      hideValue: 'Ocultar valor',
      revealValue: 'Mostrar valor',
      replace: 'Reemplazar',
      set: 'Establecer',
      clear: 'Borrar'
    },
    gateway: {
      loading: 'Cargando configuración de la puerta de enlace...',
      unavailableTitle: 'Configuración de la puerta de enlace no disponible',
      unavailableDesc: 'El puente IPC de escritorio no expone la configuración de la puerta de enlace.',
      title: 'Conexión de la puerta de enlace',
      envOverride: 'anulación por entorno',
      intro:
        'OpenAmer Desktop inicia su propia puerta de enlace local de forma predeterminada. Usa una puerta de enlace remota cuando quieras que esta aplicación controle un backend de OpenAmer que ya se está ejecutando en otra máquina o detrás de un proxy de confianza. Elige un perfil a continuación para darle su propio host remoto.',
      appliesTo: 'Se aplica a',
      allProfiles: 'Todos los perfiles',
      defaultConnection: 'Conexión predeterminada para cada perfil que no tenga su propia anulación.',
      profileConnection: profile =>
        `Conexión usada solo cuando “${profile}” es el perfil activo. Elige Usar puerta de enlace predeterminada para quitar su anulación.`,
      envOverrideTitle: 'Las variables de entorno controlan esta sesión de escritorio.',
      envOverrideDesc:
        'Quita OPENAMER_DESKTOP_REMOTE_URL y OPENAMER_DESKTOP_REMOTE_TOKEN para usar la configuración guardada a continuación.',
      modeTitle: 'Modo de conexión',
      localTitle: 'Puerta de enlace local',
      localDesc:
        'Inicia un backend privado de OpenAmer en localhost. Esta es la opción predeterminada y funciona sin conexión.',
      inheritTitle: 'Usar puerta de enlace predeterminada',
      inheritDesc: 'Quita la anulación de este perfil y usa la conexión predeterminada.',
      remoteTitle: 'Puerta de enlace remota',
      remoteDesc: 'Conecta esta interfaz de escritorio a un backend remoto de OpenAmer.',
      remoteAuthHint:
        'Las puertas de enlace alojadas usan OAuth o un nombre de usuario y contraseña; las autoalojadas pueden usar un token de sesión.',
      cloudTitle: 'OpenAmer Nube',
      cloudDesc:
        'Inicia sesión una vez en OpenAmer Cloud y elige entre los agentes de tu cuenta — no hay que pegar ninguna URL.',
      cloudSignInTitle: 'OpenAmer Nube',
      cloudSignIn: 'Inicia sesión en OpenAmer Cloud',
      cloudSignedIn: 'Sesión iniciada en OpenAmer Cloud',
      cloudNeedsSignIn: 'Inicia sesión en OpenAmer Cloud para descubrir los agentes de tu cuenta.',
      cloudSignedInDesc: 'Has iniciado sesión. Elige un agente abajo; la sesión se actualiza automáticamente.',
      cloudAgentsTitle: 'Tus agentes',
      cloudOrgPickerTitle: 'Elige una organización',
      cloudOrgSelect: 'Seleccionar',
      cloudOrgChange: 'Cambiar organización',
      cloudOrgRole: role => `Rol: ${role}`,
      cloudLoadingAgents: 'Cargando tus agentes…',
      cloudNoAgents: {
        before: 'No se encontraron agentes en esta cuenta. Crea uno en el ',
        linkText: 'Portal de OpenAmer',
        after: ', luego actualiza.'
      },
      cloudRefresh: 'Actualizar',
      cloudConnect: 'Conectar',
      cloudConnecting: 'Conectando…',
      cloudDiscoverFailed: 'No se pudieron cargar tus agentes de OpenAmer Cloud',
      cloudConnectFailed: 'No se pudo conectar con ese agente',
      cloudSignInFailed: 'No se pudo iniciar sesión en OpenAmer Cloud',
      cloudSignedOutTitle: 'Sesión cerrada en OpenAmer Cloud',
      cloudSignedOutMessage: 'Se borró la sesión de OpenAmer Cloud.',
      cloudConnectedTitle: 'Conectado',
      cloudConnectedPill: 'Conectado',
      cloudConnectedTo: name => `Conectado a ${name}.`,
      cloudAgentProvisioning: 'Aprovisionando…',
      cloudStatusLabel: status => `Estado: ${status}`,
      remoteUrlTitle: 'URL remota',
      remoteUrlDesc: 'URL base del backend del panel remoto. Se admiten prefijos de ruta, por ejemplo /openamer.',
      probing: 'Comprobando cómo se autentica esta puerta de enlace…',
      probeError:
        'Aún no se pudo contactar con esta puerta de enlace. Comprueba la URL: el método de autenticación aparecerá cuando responda.',
      signedIn: 'Sesión iniciada',
      signIn: 'Iniciar sesión',
      signOut: 'Cerrar sesión',
      signInWith: provider => `Iniciar sesión con ${provider}`,
      authTitle: 'Autenticación',
      authSignedInPassword:
        'Esta puerta de enlace usa nombre de usuario y contraseña. Tienes la sesión iniciada; la sesión se renueva automáticamente.',
      authSignedInOauth:
        'Esta puerta de enlace usa OAuth. Tienes la sesión iniciada; la sesión se renueva automáticamente.',
      authNeedsPassword:
        'Esta puerta de enlace usa nombre de usuario y contraseña. Inicia sesión para autorizar esta aplicación de escritorio.',
      authNeedsOauth: provider =>
        `Esta puerta de enlace usa OAuth. Inicia sesión con ${provider} para autorizar esta aplicación de escritorio.`,
      tokenTitle: 'Token de sesión',
      tokenDesc:
        'El token de sesión del panel usado para el acceso REST y WebSocket. Déjalo en blanco para conservar el token guardado.',
      existingToken: value => `Token existente ${value}`,
      savedToken: 'guardado',
      pasteSessionToken: 'Pega el token de sesión',
      testRemote: 'Probar remoto',
      saveForRestart: 'Guardar para el próximo reinicio',
      saveAndReconnect: 'Guardar y reconectar',
      diagnostics: 'Diagnóstico',
      diagnosticsDesc: 'Muestra desktop.log en tu gestor de archivos: útil cuando la puerta de enlace no se inicia.',
      openLogs: 'Abrir registros',
      incompleteTitle: 'Pasarela remota incompleta',
      incompleteSignIn: 'Introduce una URL remota e inicia sesión antes de cambiar al modo remoto.',
      incompleteToken: 'Introduce una URL remota y un token de sesión antes de cambiar al modo remoto.',
      incompleteSignInTest: 'Introduce una URL remota e inicia sesión antes de probar.',
      incompleteTokenTest: 'Introduce una URL remota y un token de sesión antes de probar.',
      enterUrlFirst: 'Primero introduce una URL remota.',
      restartingTitle: 'Reiniciando la conexión de la pasarela',
      savedTitle: 'Ajustes de la pasarela guardados',
      restartingMessage: 'OpenAmer Escritorio se reconectará con los ajustes guardados: la interfaz permanece abierta.',
      savedMessage: 'Guardado para el próximo reinicio.',
      connectedTo: (baseUrl, version) => `Conectado a ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Pasarela remota accesible',
      signedOutTitle: 'Sesión cerrada',
      signedOutMessage: 'Se borró la sesión de la pasarela remota.',
      failedLoad: 'No se pudieron cargar los ajustes de la puerta de enlace',
      signInFailed: 'Error al iniciar sesión',
      signOutFailed: 'Error al cerrar sesión',
      testFailed: 'Error en la prueba de la puerta de enlace remota',
      applyFailed: 'No se pudieron aplicar los ajustes de la puerta de enlace',
      saveFailed: 'No se pudieron guardar los ajustes de la puerta de enlace',
      sshTitle: 'Conectar por SSH',
      sshDesc:
        'OpenAmer se inicia en el servidor remoto por SSH y se canaliza a esta app: no hay nada que iniciar ni exponer. Requiere que funcione el acceso SSH por clave al servidor.',
      sshTrustHint: 'La primera clave de host presentada se confía y fija; los cambios posteriores se rechazan.',
      sshHostTitle: 'Anfitrión',
      sshHostDesc: 'usuario@servidor, o un alias de servidor de ~/.ssh/config.',
      sshHostPick: 'Selecciona un servidor…',
      sshHostPickTitle: 'Anfitrión',
      sshHostPickDesc: 'Un alias de servidor de ~/.ssh/config, o Personalizado para escribir uno.',
      sshHostCustom: 'Personalizado (introducir manualmente)…',
      sshUserTitle: 'Usuario',
      sshUserDesc: 'En blanco = ~/.ssh/config o tu usuario actual.',
      sshUserPlaceholder: 'de ~/.ssh/config',
      sshPortTitle: 'Puerto',
      sshPortDesc: 'En blanco = 22 o el puerto de ~/.ssh/config.',
      sshKeyTitle: 'Archivo de identidad',
      sshKeyDesc: 'Ruta de la clave privada. En blanco = ssh-agent o ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Ruta de OpenAmer (opcional)',
      sshOpenAmerPathDesc: 'Ruta completa al binario openamer remoto. En blanco = detección automática.',
      sshOpenAmerPathPlaceholder: 'detección automática',
      sshTestConnection: 'Probar SSH',
      sshConnect: 'Conectar',
      sshButtonsHint: 'Guardar se aplica en el próximo inicio. Conectar reconecta ahora.',
      sshReachable: (host, platform) => `Accesible: ${host} (${platform}) — OpenAmer encontrado`,
      sshIncompleteHost: 'Introduce un host SSH antes de conectar.',
      sshErrUnreachable: 'No se pudo acceder a ese host por SSH. Comprueba el host, el puerto y tu red.',
      sshErrAuth:
        'La autenticación SSH falló. Carga tu clave en ssh-agent (ssh-add) o define un IdentityFile en ~/.ssh/config — OpenAmer ejecuta ssh de forma no interactiva.',
      sshErrHostKey:
        'La clave del host ha CAMBIADO desde la última conexión. Verifica que sea lo esperado y luego ejecuta ssh-keygen -R <host> y vuelve a conectar.',
      sshErrNotInstalled:
        'OpenAmer no está instalado en el host remoto. Instálalo allí (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) o configura la ruta de OpenAmer.',
      sshErrPlatform:
        'Plataforma remota no compatible. El modo SSH de OpenAmer Desktop admite hosts remotos Linux, macOS y Windows.',
      sshErrTimeout:
        'Se agotó el tiempo de espera de la conexión SSH. Puede que el host no sea accesible o esté suspendido.',
      sshErrUpdateRequired: 'Actualiza OpenAmer en el host remoto antes de conectar con el modo SSH de Desktop.',
      sshErrUnknown: 'La conexión SSH falló.'
    },
    keys: {
      loading: 'Cargando claves de API y credenciales...',
      failedLoad: 'No se pudieron cargar las claves de API',
      empty: 'Aún no hay nada configurado en esta categoría.'
    },
    mcp: {
      loading: 'Cargando servidores MCP...',
      failedLoad: 'No se pudo cargar la configuración de MCP',
      nameRequiredTitle: 'Nombre obligatorio',
      nameRequiredMessage: 'Asigna una clave de configuración a este servidor MCP.',
      objectRequired: 'La configuración del servidor debe ser un objeto JSON',
      invalidJson: 'JSON de MCP no válido',
      saveFailed: 'Error al guardar',
      removeFailed: 'Error al eliminar',
      gatewayUnavailableTitle: 'Pasarela no disponible',
      gatewayUnavailableMessage: 'Reconecta la puerta de enlace antes de recargar MCP.',
      reloadedTitle: 'Herramientas MCP recargadas',
      reloadedMessage: 'Los nuevos esquemas de herramientas se aplican a turnos nuevos.',
      reloadFailed: 'Error al recargar MCP',
      savedTitle: 'Servidor MCP guardado',
      savedMessage: name => `${name} se aplica después de recargar MCP.`,
      newServer: 'Nuevo servidor',
      reload: 'Recargar MCP',
      reloading: 'Recargando...',
      emptyTitle: 'No hay servidores MCP',
      emptyDesc: 'Añade un servidor stdio o HTTP para exponer herramientas MCP.',
      disabled: 'desactivado',
      editServer: 'Editar servidor',
      name: 'Nombre',
      serverJson: 'JSON del servidor',
      remove: 'Quitar',
      saveServer: 'Guardar servidor',
      test: 'Probar conexión',
      testing: 'Probando...',
      testOk: count => `Conectado — ${count} ${count === 1 ? 'herramienta' : 'herramientas'} disponible`,
      testFailed: 'Error de conexión',
      enableServer: name => `Activar ${name}`,
      disableServer: name => `Desactivar ${name}`,
      serverEnabled: name => `${name} activado — se aplica a sesiones nuevas.`,
      serverDisabled: name => `${name} desactivado — se aplica a sesiones nuevas.`,
      toggleFailed: name => `No se pudo cambiar ${name}`,
      tabServers: 'Servidores',
      tabCatalog: 'Catálogo',
      catalogLoading: 'Cargando catálogo MCP...',
      catalogLoadFailed: 'No se pudo cargar el catálogo MCP',
      catalogEmpty: 'No hay entradas de catálogo disponibles.',
      catalogInstalled: 'Instalado',
      catalogEnabled: 'Habilitado',
      catalogNeedsInstall: 'Requiere compilación',
      catalogInstall: 'Instalar',
      catalogInstalling: 'Instalando...',
      catalogInstallStarted: name => `Instalando ${name}... se aplicará a las nuevas sesiones al terminar.`,
      catalogInstallFailed: name => `No se pudo instalar ${name}`,
      catalogEnvPrompt: name => `${name} requiere credenciales`,
      catalogEnvRequired: 'Rellena los valores obligatorios antes de instalar.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} habilitado`,
      statusConnecting: 'Conectando…',
      statusNeedsAuth: 'Necesita autenticación',
      statusError: 'Error',
      statusOff: 'Desactivado',
      allServers: 'Todos los servidores',
      authenticatedTitle: 'Autenticado',
      authenticatedMessage: (server, count) => `${server}: ${count} herramientas`,
      waitingForBrowser: 'Esperando al navegador…',
      authenticate: 'Autenticar',
      unsavedConnect: 'Sin guardar — guarda mcp.json para conectar.',
      enableTool: tool => `Habilitar ${tool}`,
      disableTool: tool => `Deshabilitar ${tool}`,
      noOutput: 'Aún no hay salida.'
    },
    model: {
      loading: 'Cargando configuración del modelo...',
      appliesDesc:
        'Se aplica a nuevas sesiones. Usa el selector de modelo en el compositor para cambiar al instante el chat activo.',
      provider: 'Proveedor',
      model: 'Modelo',
      applying: 'Aplicando...',
      defaultsLabel: 'Predeterminados',
      reasoning: 'Razonamiento',
      reasoningOff: 'Desactivado',
      defaultsFailed: 'No se pudieron guardar los valores predeterminados del modelo',
      auxiliaryTitle: 'Modelos auxiliares',
      resetAllToMain: 'Restablecer todo al principal',
      auxiliaryDesc:
        'Las tareas auxiliares se ejecutan en el modelo principal de forma predeterminada. Asigna un modelo dedicado a cualquier tarea para anularlo.',
      setToMain: 'Usar el principal',
      change: 'Cambiar',
      autoUseMain: 'auto · usar modelo principal',
      providerDefault: '(predeterminado del proveedor)',
      fallbackAdd: 'Añadir alternativo',
      fallbackEmpty: 'Sin modelos alternativos: se usa el modelo predeterminado salvo que falle.',
      notInCatalog: 'no está en la lista de modelos de este proveedor: las llamadas pueden recurrir a uno de reserva.',
      tasks: {
        vision: {
          label: 'Visión',
          hint: 'Análisis de imágenes'
        },
        web_extract: {
          label: 'Extracción web',
          hint: 'Resumen de páginas'
        },
        compression: {
          label: 'Compresión',
          hint: 'Compactación de contexto'
        },
        skills_hub: {
          label: 'Centro de habilidades',
          hint: 'Búsqueda de habilidades'
        },
        approval: {
          label: 'Aprobación',
          hint: 'Aprobación automática inteligente'
        },
        mcp: {
          label: 'MCP',
          hint: 'Enrutamiento de herramientas MCP'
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
      moaDesc:
        'Configura preajustes con nombre que aparecen como modelos en el proveedor Mixture of Agents. El agregador es el modelo activo: ejecuta cada paso del bucle de herramientas y la mayor parte del coste de la ejecución se factura a su proveedor.',
      staleAux: (count, names, provider) =>
        `${count} ${count === 1 ? 'task' : 'tareas'} (${names}) sigue ejecutándose en ${provider}, no en tu modelo principal.`,
      otherProviders: 'otros proveedores',
      setDefault: 'Establecer predeterminado',
      addPreset: 'Añadir preajuste',
      addReference: 'Añadir modelo de referencia',
      aggregator: 'Agregador'
    },
    providers: {
      connectAccount: 'Conectar una cuenta',
      haveApiKey: '¿Tienes una clave de API?',
      intro:
        'Inicia sesión con una suscripción: no hay que copiar ninguna clave de API. OpenAmer hace el inicio de sesión del navegador por ti, aquí mismo en la app.',
      connected: 'Conectado',
      collapse: 'Contraer',
      connectAnother: 'Conectar otro proveedor',
      otherProviders: 'Otros proveedores',
      disconnect: 'Desconectar',
      disconnectInTerminal: 'Desconectar (ejecuta el comando de eliminación en la terminal)',
      removeConfirm: provider => `¿Eliminar ${provider}?`,
      removeExternalGeneric: provider => `${provider} se gestiona con su propia CLI: elimínalo allí.`,
      removeKeyManaged: provider => `${provider} se configura desde una clave de API. Elimínalo desde Claves de API.`,
      removeTerminalConfirm: (provider, command) =>
        `¿Desconectar ${provider}? Esto ejecuta "${command}" en la terminal para borrar la credencial.`,
      removeTerminalRunning: provider => `Ejecutando la desconexión de ${provider} en la terminal…`,
      removedTitle: 'Cuenta eliminada',
      removedMessage: provider => `Se eliminó ${provider}.`,
      failedRemove: provider => `No se pudo eliminar ${provider}`,
      noProviderKeys: 'No hay claves de API de proveedores disponibles.',
      searchKeys: 'Buscar proveedores…',
      noKeysMatch: 'Ningún proveedor coincide con tu búsqueda.',
      localEndpoint: {
        title: 'Endpoint local / personalizado',
        description:
          'Apunta OpenAmer a cualquier endpoint compatible con OpenAI (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Cargando proveedores...'
    },
    sessions: {
      loading: 'Cargando sesiones archivadas…',
      archivedTitle: 'Sesiones archivadas',
      archivedIntro:
        'Los chats archivados se ocultan de la barra lateral pero conservan todos sus mensajes. Haz Ctrl/⌘-clic en un chat de la barra lateral para archivarlo.',
      emptyArchivedTitle: 'Nada archivado',
      emptyArchivedDesc: 'Archiva un chat para ocultarlo aquí.',
      unarchive: 'Desarchivar',
      deletePermanently: 'Eliminar permanentemente',
      messages: count => `${count} ${count === 1 ? 'mensaje' : 'mensajes'}`,
      restored: 'Restaurado',
      deleteConfirm: title => `¿Eliminar permanentemente "${title}"? Esta acción no se puede deshacer.`,
      autoArchiveTitle: 'Autoarchivar chats inactivos',
      autoArchiveDesc:
        'Archiva automáticamente los chats que no hayas tocado en un tiempo. Los chats fijados nunca se archivan y no se elimina nada: los chats archivados solo se mueven aquí.',
      autoArchiveDaysLabel: 'Archivar después de',
      autoArchiveDaysUnit: 'días de inactividad',
      autoArchiveFailed: 'No se pudo actualizar el autoarchivo',
      defaultDirTitle: 'Directorio de proyecto predeterminado',
      defaultDirDesc:
        'Las sesiones nuevas se inician en esta carpeta a menos que elijas otra. Déjalo sin configurar para usar tu directorio personal.',
      defaultDirUpdated:
        'Directorio de proyecto predeterminado actualizado: inicia un chat nuevo (Ctrl/⌘+N) para que se aplique',
      defaultsTo: label => `Predeterminado: ${label}.`,
      change: 'Cambiar',
      choose: 'Elegir',
      clear: 'Borrar',
      notSet: 'Sin configurar',
      failedLoad: 'No se pudieron cargar las sesiones archivadas',
      unarchiveFailed: 'No se pudo desarchivar',
      deleteFailed: 'No se pudo eliminar',
      updateDirFailed: 'No se pudo actualizar el directorio predeterminado',
      clearDirFailed: 'No se pudo borrar el directorio predeterminado'
    },
    toolsets: {
      loadingConfig: 'Cargando configuración',
      savedTitle: 'Credencial guardada',
      savedMessage: key => `${key} actualizado.`,
      removedTitle: 'Credencial eliminada',
      removedMessage: key => `Se eliminó ${key}.`,
      failedSave: key => `No se pudo guardar ${key}`,
      failedRemove: key => `No se pudo eliminar ${key}`,
      failedReveal: key => `No se pudo revelar ${key}`,
      removeConfirm: key => `¿Eliminar ${key} de .env?`,
      set: 'Configurado',
      notSet: 'No configurado',
      selectedTitle: 'Proveedor seleccionado',
      selectedMessage: provider => `${provider} ya está activo.`,
      failedSelect: provider => `No se pudo seleccionar ${provider}`,
      failedLoad: 'No se pudo cargar la configuración de la herramienta',
      noProviderOptions:
        'Este conjunto de herramientas no tiene opciones de proveedor: actívalo y funcionará con tu configuración actual.',
      noProviders: 'No hay proveedores disponibles para este conjunto de herramientas en este momento.',
      ready: 'Listo',
      needsSignIn: 'Requiere inicio de sesión',
      needsSetup: 'Requiere configuración',
      openamerIncluded: 'Incluido con una suscripción de OpenAmer; inicia sesión en OpenAmer Portal para activarlo.',
      openamerAuthNeededTitle: 'Inicia sesión en OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `Se guardó ${provider}, pero no se activará hasta que inicies sesión en OpenAmer Portal.`,
      openamerAuthSignIn: 'Iniciar sesión',
      openamerAuthDoneTitle: 'OpenAmer Portal conectado',
      openamerAuthDoneMessage: 'Los servicios backend de tu suscripción ya están activos.',
      openamerAuthFailed: 'El inicio de sesión en OpenAmer Portal no se completó',
      noApiKeyRequired: 'No se requiere clave de API.',
      postSetupHint: step =>
        `Este backend necesita una instalación única (${step}). Se ejecuta en esta máquina; puede tardar unos minutos.`,
      postSetupInstalledHint: 'Instalado. Vuelve a ejecutar la configuración solo si algo falla.',
      postSetupRun: 'Ejecutar configuración',
      postSetupRerun: 'Volver a ejecutar configuración',
      postSetupInstalled: 'Instalado',
      postSetupRunning: 'Instalando…',
      postSetupStarting: 'Iniciando…',
      postSetupCompleteTitle: 'Configuración completada',
      postSetupCompleteMessage: step => `${step} instalado.`,
      postSetupErrorTitle: 'La configuración terminó con errores',
      postSetupErrorMessage: step => `Revisa el registro de ${step}.`,
      postSetupFailed: step => `No se pudo ejecutar la configuración de ${step}`,
      webSearchActive: backend => `Búsqueda: ${backend}`,
      webExtractActive: backend => `Extracción: ${backend}`,
      webCapabilityUnset: 'sin definir',
      webUseForSearch: 'Usar para búsqueda',
      webUseForExtract: 'Usar para extracción',
      webUsedForSearch: 'Backend de búsqueda',
      webUsedForExtract: 'Backend de extracción',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} ahora gestiona ${capability} web.`,
      failedSelectCapability: provider => `No se pudo establecer ${provider}`,
      loadingModels: 'Cargando catálogo de modelos...',
      modelSectionTitle: 'Modelo',
      modelCount: count => `${count} ${count === 1 ? 'modelo' : 'modelos'}`,
      modelInUse: 'En uso',
      modelDefault: 'predeterminado',
      modelInactiveHint: 'Selecciona primero este backend para cambiar su modelo.',
      modelSelectedTitle: 'Modelo seleccionado',
      modelSelectedMessage: model => `${model} se aplica a las sesiones nuevas.`,
      failedSelectModel: model => `No se pudo seleccionar ${model}`,
      terminalBackend: {
        sectionTitle: 'Backend de ejecución',
        loading: 'Comprobando backends de ejecución…',
        failedLoad: 'No se pudieron cargar los backends de terminal',
        ready: 'Listo',
        needsSetup: 'Requiere configuración',
        unavailable: 'No disponible',
        inUse: 'En uso',
        selectedTitle: 'Backend seleccionado',
        selectedMessage: backend =>
          `Los comandos de terminal ahora se ejecutan mediante ${backend}. Se aplica a las sesiones nuevas.`,
        failedSelect: backend => `No se pudo seleccionar ${backend}`,
        needsSetupHint:
          'Ya puedes seleccionar este backend; los comandos fallarán hasta que se complete la configuración.'
      }
    },
    customEndpoints: {
      title: 'Endpoints personalizados',
      delete: 'Eliminar endpoint',
      emptyTitle: 'No hay endpoints personalizados',
      emptyDesc: 'Añade abajo un endpoint compatible con OpenAI.',
      providerId: 'ID del proveedor',
      endpointUrl: 'URL del endpoint',
      defaultModel: 'Modelo predeterminado',
      apiKey: 'Clave de API',
      useForNewChats: 'Usar para chats nuevos',
      discover: 'Descubrir modelos',
      newEndpoint: 'Nuevo punto de conexión'
    },
    computerUse: {
      checking: 'Comprobando el estado de Uso del ordenador…',
      installHint: 'Instala el backend cua-driver de abajo para controlar esta máquina.',
      screenRecording: 'Grabación de pantalla',
      driverHealth: 'Estado del controlador',
      ready: 'El uso del ordenador está listo. Pide al agente que capture una app y haga clic.'
    },
    uninstall: {
      dangerZone: 'Zona de peligro',
      confirm: 'Confirmar desinstalación',
      action: 'Desinstalar OpenAmer',
      guiTitle: 'Desinstalar solo la GUI de chat',
      guiDesc: 'Elimina esta app de escritorio. El agente de OpenAmer, tu configuración y tus chats se mantienen.',
      guiConsequence: 'la GUI de chat de escritorio (esta app y sus datos)',
      liteTitle: 'Desinstalar GUI + agente, conservar mis datos',
      liteDesc:
        'Elimina la app y el agente de OpenAmer, pero conserva la configuración, los chats y los secretos para una futura reinstalación.',
      liteConsequence:
        'la GUI de chat y el agente de OpenAmer (se conservan la configuración, los chats y los secretos)',
      fullTitle: 'Desinstalar todo',
      fullDesc:
        'Elimina la app, el agente y todos los datos de usuario: configuración, chats, tareas programadas, secretos y registros.',
      fullConsequence:
        'TODO: la GUI de chat, el agente de OpenAmer y toda tu configuración, chats, secretos y registros'
    },
    billingUi: {
      threshold: 'Umbral',
      thresholdAria: 'Umbral de recarga automática',
      reloadTo: 'Recargar para',
      reloadToAria: 'Cantidad de recarga automática',
      turnOffQuestion: '¿Desactivar la recarga automática?',
      turnOff: 'Desactivar',
      disable: 'Deshabilitar',
      openVerification: 'Abrir página de verificación',
      dismiss: 'Descartar',
      waiting: 'Esperando el enlace de verificación…',
      verifyToContinue: 'Verifica para continuar',
      openPortal: 'Abrir portal',
      currentPlan: 'Plan actual',
      scheduled: 'Programado',
      downgrade: 'Bajar de plan',
      backToBilling: 'Volver a facturación',
      plans: 'Planes',
      noPlans: 'No hay planes disponibles para cambiar en este momento.',
      tryAgain: 'Intentar de nuevo'
    },
    memoryProvider: {
      loadFailed: error => `No se pudo cargar la configuración del proveedor de memoria: ${error}`,
      retry: 'Reintentar',
      loading: 'Cargando la configuración del proveedor de memoria...',
      settingsTitle: label => `Configuración de ${label}`,
      pillSet: label => `${label} configurado`,
      pillUnset: label => `${label} sin configurar`,
      fullConfig: 'Configuración completa…'
    }
  },
  skills: {
    tabSkills: 'Habilidades',
    tabToolsets: 'Herramientas',
    tabMcp: 'MCP',
    tabHub: 'Explorar Hub',
    all: 'Todos',
    searchSkills: 'Buscar habilidades...',
    searchToolsets: 'Buscar herramientas...',
    refresh: 'Actualizar habilidades',
    refreshing: 'Actualizando habilidades',
    loading: 'Cargando capacidades...',
    noSkillsTitle: 'No se encontraron habilidades',
    noSkillsDesc: 'Prueba una búsqueda más amplia o una categoría diferente.',
    noToolsetsTitle: 'No se encontraron conjuntos de herramientas',
    noToolsetsDesc: 'Prueba una consulta de búsqueda más amplia.',
    noDescription: 'Sin descripción.',
    configured: 'Configurado',
    needsKeys: 'Requiere claves',
    visionModelHint:
      'Visión usa tu configuración de modelo auxiliar — el modelo compatible con imágenes se elige allí, no por proveedor aquí.',
    visionModelLink: 'Elige el modelo de visión en Configuración → Modelos',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} conjuntos de herramientas habilitados`,
    configureToolset: label => `Configurar ${label}`,
    toggleToolset: label => `Alternar ${label} conjunto de herramientas`,
    skillsLoadFailed: 'No se pudieron cargar las habilidades',
    toolsetsRefreshFailed: 'No se pudieron actualizar los conjuntos de herramientas',
    skillEnabled: 'Habilidad habilitada',
    skillDisabled: 'Habilidad desactivada',
    toolsetEnabled: 'Conjunto de herramientas activado',
    toolsetDisabled: 'Conjunto de herramientas desactivado',
    appliesToNewSessions: name => `${name} se aplica a nuevas sesiones.`,
    failedToUpdate: name => `Error al actualizar ${name}`,
    sortMostUsed: 'Más usados',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Más usados',
    sortLeastUsedAsc: '↑ Menos usados',
    enableAll: 'Activar todo',
    disableAll: 'Desactivar todo',
    disableUnused: 'Desactivar no usados',
    bulkUpdated: count => `Actualizado ${count} ${count === 1 ? 'elemento' : 'elementos'} para nuevas sesiones.`,
    bulkNoChange: 'No hay cambios.',
    usageCount: count => `usado ${count}×`,
    provenance: {
      agent: 'Aprendido',
      bundled: 'Integrado',
      hub: 'Centro'
    },
    emptyNoneFound: noun => `No se encontró ningún ${noun}`,
    emptyNothingMatches: query => `Nada coincide con “${query}”.`,
    emptyNoneAvailable: noun => `No hay ${noun} disponible aún.`,
    changesApplyNewSessions: 'Los cambios se aplican a nuevas sesiones.',
    skillUpdated: 'Habilidad actualizada',
    edit: 'Editar',
    archive: 'Archivar',
    skillArchivedTitle: 'Habilidad archivada',
    skillArchivedMessage: 'Restaurable con openamer curator restore.',
    hub: {
      searchPlaceholder: 'Buscar en el centro de habilidades',
      search: 'Buscar',
      searching: 'Buscando...',
      connectingHubs: 'Conectando con los centros de habilidades...',
      connectedHubs: 'Centros conectados:',
      featured: 'Habilidades destacadas',
      landingHint: 'Busca en el hub habilidades instalables del índice oficial, GitHub y fuentes de la comunidad.',
      noResults: 'No se encontraron habilidades coincidentes en el hub.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'resultado' : 'resultados'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tiempo de espera agotado: ${sources}`,
      installed: 'Instalada',
      install: 'Instalar',
      installing: 'Instalando...',
      uninstall: 'Desinstalar',
      uninstalling: 'Desinstalando...',
      updateAll: 'Actualizar instaladas',
      updating: 'Actualizando...',
      preview: 'Vista previa',
      scan: 'Escanear',
      scanning: 'Escaneando...',
      close: 'Cerrar',
      files: 'Archivos',
      noReadme: 'Esta habilidad no tiene vista previa de SKILL.md.',
      trust: {
        builtin: 'integrada',
        trusted: 'de confianza',
        community: 'comunidad'
      },
      verdictSafe: 'Segura',
      verdictCaution: 'Precaución',
      verdictDangerous: 'Peligrosa',
      policyAllow: 'Instalación permitida',
      policyAsk: 'Revisar antes de instalar',
      policyBlock: 'Instalación bloqueada por política',
      findings: count => `${count} ${count === 1 ? 'hallazgo' : 'hallazgos'}`,
      noFindings: 'Sin hallazgos de seguridad.',
      installStarted: name => `Instalando ${name}...`,
      uninstallStarted: name => `Desinstalando ${name}...`,
      updateStarted: 'Actualizando habilidades instaladas...',
      actionFailed: 'Error en la acción de la habilidad',
      actionLog: 'Registro de acciones',
      loadFailed: 'No se pudo cargar el centro de habilidades',
      previewFailed: 'No se pudo previsualizar la habilidad',
      scanFailed: 'Error en el análisis de seguridad',
      searchFailed: 'Error en la búsqueda del centro'
    },
    tabPlugins: 'Complementos',
    searchPlugins: 'Buscar complementos...',
    pluginsCount: n => `${n} complementos`,
    pluginsEmptyTitle: 'No se encontraron complementos',
    pluginsEmptyDesc:
      'Instala uno desde un repositorio Git arriba; los complementos del agente permanecen inertes hasta que se habilitan.',
    pluginsNoMatch: 'Ningún complemento coincide con esta búsqueda',
    pluginsLoadFailed: 'No se pudieron cargar los complementos',
    pluginsInstall: 'Instalar',
    pluginsInstallOk: name => `Complemento "${name}" instalado`,
    pluginsInstallFailed: 'Error de instalación',
    pluginsInstallPlaceholder: 'propietario/repo o https://github.com/propietario/repo',
    pluginsRescan: 'Reescanear',
    pluginsRescanFailed: 'Error al reescanear',
    pluginsStatusDisabled: 'deshabilitado',
    pluginsStatusEnabled: 'habilitado',
    pluginsSearchFailed: 'Error en la búsqueda de GitHub',
    pluginsDiscoverAction: query => `Buscar "${query}" en GitHub`,
    pluginsDiscoverResults: (n, query) => `${n} repositorios etiquetados con openamer-plugin para "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Nada en GitHub para "${query}"; la búsqueda solo encuentra repositorios con el tema openamer-plugin, y la búsqueda de GitHub no autenticada tiene un límite de velocidad. Instala un propietario/repo exacto arriba.`,
    pluginsStatusInactive: 'inactivo',
    pluginsToggleFailed: 'No se pudo cambiar el estado del complemento'
  },
  starmap: {
    title: 'Grafo de memoria',
    subtitle: (nodes, clusters) => `${nodes} habilidades en ${clusters} categorías`,
    close: 'Cerrar grafo de memoria',
    refresh: 'Actualizar',
    memory: 'Memoria',
    filterAll: 'Todos',
    filterUsed: 'Usado',
    filterLearned: 'Aprendido',
    viewGraph: 'Grafo',
    loadFailed: 'No se pudo cargar el grafo de memoria',
    loading: 'Cargando…',
    emptyTitle: 'Aún no se ha aprendido nada',
    emptyDesc: 'A medida que OpenAmer crea habilidades y memorias para tu trabajo, aparecen aquí.',
    share: 'Compartir mapa',
    shareHint:
      'Copia el código para compartir este mapa o pega uno para cargarlo. Solo incluye la disposición, no tu memoria ni el texto de habilidades.',
    shareTitle: 'Importar / exportar mapa',
    sharePlaceholder: 'Pega un código de mapa…',
    copy: 'Copiar código de mapa',
    copied: '¡Copiado!',
    importMap: 'Importar un mapa',
    importBtn: 'Cargar',
    importEmpty: 'Pega un código de mapa para cargarlo.',
    importSuccess: nodes => `Se cargó un mapa con ${nodes} ${nodes === 1 ? 'nodo' : 'nodos'}.`,
    importedBadge: 'mapa importado',
    resetToMine: 'Volver a mi mapa'
  },
  agents: {
    close: 'Cerrar agentes',
    title: 'Árbol de subagentes',
    subtitle: 'Actividad en vivo de los subagentes en el turno actual.',
    emptyTitle: 'No hay subagentes en vivo',
    emptyDesc: 'Cuando un turno delega trabajo, los agentes hijos transmiten su progreso aquí.',
    running: 'En ejecución',
    failed: 'Fallido',
    done: 'Completado',
    streaming: 'Transmisión',
    files: 'Archivos',
    moreFiles: count => `+${count} archivos más`,
    delegation: index => `Delegación ${index}`,
    workers: count => `${count} trabajadores`,
    workersActive: count => `${count} activos`,
    agentsCount: count => `${count} ${count === 1 ? 'agente' : 'agentes'}`,
    activeCount: count => `${count} activos`,
    failedCount: count => `${count} fallidos`,
    toolsCount: count => `${count} herramientas`,
    filesCount: count => `${count} archivos`,
    updatedAgo: age => `actualizado ${age}`,
    ageNow: 'ahora',
    ageSeconds: seconds => `hace ${seconds}s`,
    ageMinutes: minutes => `hace ${minutes}m`,
    ageHours: hours => `hace ${hours}h`,
    ageDays: days => `hace ${days}d`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} s`,
    tokens: value => `${value} tokens`
  },
  commandCenter: {
    close: 'Cerrar centro de comandos',
    paletteTitle: 'Paleta de comandos',
    back: 'Atrás',
    searchPlaceholder: 'Buscar sesiones, vistas y acciones',
    goTo: 'Ir a',
    goToSession: 'Ir a la sesión',
    branches: 'Ramas',
    commands: 'Comandos',
    startInBranch: branch => `Nueva conversación en ${branch}`,
    commandCenter: 'Centro de comandos',
    appearance: 'Apariencia',
    settings: 'Configuración',
    changeTheme: 'Cambiar tema',
    changeColorMode: 'Cambiar modo de color…',
    pets: {
      title: 'Mascotas',
      placeholder: 'Buscar mascotas…',
      loading: 'Cargando la galería de petdex…',
      error: 'No se pudo acceder a la galería de petdex.',
      staleBackend: 'Reinicia OpenAmer para usar mascotas — el backend es anterior a esta función.',
      empty: 'No hay mascotas coincidentes.',
      turnOff: 'Desactivar',
      turnOn: 'Activar',
      installed: 'Instalado',
      generatedTag: 'Generado',
      adoptFailed: 'No se pudo adoptar esa mascota.',
      toggleFailed: 'No se pudo alternar la mascota.',
      noneAvailable: 'No hay mascotas disponibles: elige una abajo para instalar.'
    },
    generatePet: {
      title: 'Genera una mascota',
      placeholder: 'Describe una mascota para generar…',
      promptHint: 'Escribe una descripción, luego pulsa Enter para crear cuatro estilos',
      readyHint: 'Pulsa Enter para crear cuatro estilos desde tu descripción',
      generate: 'Generar',
      generating: 'Generando…',
      retry: 'Reintentar',
      hatch: 'Eclosionar',
      spawning: 'Creando…',
      hatching: 'Eclosionando tu mascota…',
      hatchingSub: 'Dándole vida…',
      hatched: '¡Ha eclosionado!',
      hatchRow: (_state, done, total) => `Dibujando el fotograma ${done} de ${total}…`,
      hatchComposing: 'Uniendo las piezas…',
      hatchSaving: 'Casi listo…',
      namePlaceholder: 'Nombra a tu mascota',
      staleBackend: 'Actualiza OpenAmer para generar mascotas.',
      backgroundHint: 'Puedes cerrar esto; OpenAmer te avisará cuando termine.',
      slowProviderHint: 'Puede tardar varios minutos',
      remix: 'Remezclar',
      remixConfirmTitle: '¿Remezclar este diseño?',
      remixConfirmBody:
        'Esto genera un nuevo conjunto de borradores usando este como punto de partida. Puede tardar varios minutos.',
      genericError: 'La generación falló: inténtalo de nuevo o elige una sugerencia.',
      referenceImageTooLarge: 'La imagen de referencia es demasiado grande. Usa una de menos de 16 MB.',
      referenceImageInvalid: 'No se pudo leer esa imagen de referencia. Prueba con PNG, JPG, WebP o GIF.',
      adopt: 'Adoptar',
      startOver: 'Empezar de nuevo'
    },
    installTheme: {
      title: 'Instalar tema…',
      pageTitle: 'Instalar tema',
      placeholder: 'Buscar en el Marketplace de VS Code...',
      loading: 'Buscando en el Marketplace...',
      error: 'No se pudo acceder al Marketplace.',
      empty: 'No hay temas coincidentes.',
      install: 'Instalar',
      installing: 'Instalando...',
      installed: 'Instalado',
      installs: count => `${count} instalaciones`
    },
    settingsFields: 'Campos de configuración',
    mcpServers: 'Servidores MCP',
    archivedChats: 'Chats archivados',
    sections: {
      maintenance: 'Mantenimiento',
      sessions: 'Sesiones',
      system: 'Sistema',
      usage: 'Uso'
    },
    sectionDescriptions: {
      maintenance: 'Diagnósticos, copias de seguridad, curador y datos de memoria',
      sessions: 'Buscar y gestionar sesiones',
      system: 'Estado, registros y acciones del sistema',
      usage: 'Actividad de tokens, costos y habilidades a lo largo del tiempo'
    },
    nav: {
      newChat: {
        title: 'Nueva sesión',
        detail: 'Iniciar una sesión nueva'
      },
      settings: {
        title: 'Ajustes',
        detail: 'Configurar OpenAmer de escritorio'
      },
      skills: {
        title: 'Capacidades',
        detail: 'Habilidades, herramientas y servidores MCP'
      },
      messaging: {
        title: 'Mensajería',
        detail: 'Configura Telegram, Slack, Discord y más'
      },
      artifacts: {
        title: 'Artefactos',
        detail: 'Explorar resultados generados'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel de sesiones',
        detail: 'Buscar, fijar y gestionar sesiones'
      },
      system: {
        title: 'Panel del sistema',
        detail: 'Estado de la puerta de enlace, registros, reinicio/actualización'
      },
      usage: {
        title: 'Panel de uso',
        detail: 'Actividad de tokens, costo y habilidades'
      }
    },
    providerNavigate: 'Navegar',
    providerSessions: 'Sesiones',
    refresh: 'Actualizar',
    refreshing: 'Actualizando...',
    noResults: 'No se encontraron resultados coincidentes.',
    pinSession: 'Fijar sesión',
    unpinSession: 'Desfijar sesión',
    exportSession: 'Exportar sesión',
    deleteSession: 'Eliminar sesión',
    noSessions: 'Aún no hay sesiones.',
    gatewayRunning: 'Puerta de enlace de mensajería en ejecución',
    gatewayStopped: 'Puerta de enlace de mensajería detenida',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sesiones activas ${count}`,
    restartGateway: 'Reiniciar puerta de enlace',
    gatewayRestartFailed: 'Error al reiniciar la puerta de enlace.',
    updateOpenAmer: 'Actualizar OpenAmer',
    actionRunning: 'en ejecución',
    actionDone: 'completado',
    actionFailed: 'fallido',
    actionStartedWaiting: 'Acción iniciada, esperando estado...',
    loadingStatus: 'Cargando estado...',
    recentLogs: 'Registros recientes',
    noLogs: 'Aún no hay registros cargados.',
    days: count => `${count}d`,
    statSessions: 'Sesiones',
    statApiCalls: 'Llamadas a la API',
    statTokens: 'Tokens entrada/salida',
    statCost: 'Coste est.',
    actualCost: cost => `real ${cost}`,
    loadingUsage: 'Cargando uso...',
    noUsage: period => `Sin uso en los últimos ${period} días.`,
    retry: 'Reintentar',
    dailyTokens: 'Tokens diarios',
    input: 'entrada',
    output: 'salida',
    noDailyActivity: 'Sin actividad diaria.',
    topModels: 'Modelos principales',
    noModelUsage: 'Aún no hay uso de modelos.',
    topSkills: 'Habilidades principales',
    noSkillActivity: 'Aún no hay actividad de habilidades.',
    actions: count => `${count} acciones`,
    logFile: 'Archivo de registro',
    logLevel: 'Nivel',
    logSearchPlaceholder: 'Filtrar líneas de registro...',
    maintenance: {
      runOps: 'Diagnósticos',
      doctor: 'Ejecutar doctor',
      doctorDesc: 'Comprobar instalación, configuración y proveedores',
      securityAudit: 'Auditoría de seguridad',
      securityAuditDesc: 'Analizar configuración y habilidades en busca de ajustes riesgosos',
      backup: 'Crear copia de seguridad',
      backupDesc: 'Comprimir configuración, memorias, habilidades y sesiones en zip',
      debugShare: 'Compartir depuración',
      debugShareDesc: 'Sube un informe censurado + registros y obtén enlaces para compartir (se elimina en 6 h)',
      debugShareRunning: 'Subiendo informe de depuración...',
      debugShareLinks: 'Enlaces para compartir',
      debugShareFailed: 'Error al compartir la depuración',
      copyLink: 'Copiar enlace',
      linkCopied: 'Enlace copiado',
      curator: 'Curador de habilidades',
      curatorDesc: 'Revisión en segundo plano que archiva habilidades obsoletas creadas por el agente',
      curatorPaused: 'En pausa',
      curatorActive: 'Activo',
      curatorDisabled: 'Deshabilitado',
      curatorLastRun: when => `Última ejecución ${when}`,
      curatorNeverRan: 'Nunca se ejecutó',
      pause: 'Pausar',
      resume: 'Reanudar',
      runNow: 'Ejecutar ahora',
      memoryData: 'Datos de memoria',
      memoryDataDesc: 'Archivos de memoria integrados que se inyectan en cada sesión',
      memoryProvider: name => `Proveedor activo: ${name}`,
      builtinMemory: 'integrado',
      memoryFile: 'Memoria del agente (MEMORY.md)',
      userFile: 'Perfil de usuario (USER.md)',
      bytes: size => size,
      empty: 'vacío',
      resetMemory: 'Restablecer memoria',
      resetUser: 'Restablecer perfil',
      resetAll: 'Restablecer ambos',
      resetConfirm: target => `Eliminar ${target}? Esto no se puede deshacer.`,
      resetDone: files => `Eliminado ${files}.`,
      resetFailed: 'Error al restablecer la memoria',
      actionStarted: name => `${name} iniciado — siguiendo el registro...`,
      actionFailed: name => `No se pudo iniciar ${name}`,
      running: 'En ejecución...',
      viewLog: 'Registro de acciones'
    }
  },
  messaging: {
    search: 'Buscar en mensajería...',
    loading: 'Cargando plataformas de mensajería...',
    loadFailed: 'Error al cargar las plataformas de mensajería',
    states: {
      connected: 'Conectado',
      connecting: 'Conectando',
      disabled: 'Deshabilitado',
      fatal: 'Error',
      gateway_stopped: 'Puerta de enlace de mensajería detenida',
      not_configured: 'Requiere configuración',
      pending_restart: 'Es necesario reiniciar',
      retrying: 'Reintentando',
      startup_failed: 'Falló el inicio'
    },
    unknown: 'Desconocido',
    hintPendingRestart: 'Reinicia la pasarela desde la barra de estado para aplicar este cambio.',
    hintGatewayStopped: 'Inicia la pasarela desde la barra de estado para conectar.',
    credentialsSet: 'Credenciales configuradas',
    needsSetup: 'Requiere configuración',
    gatewayStopped: 'Pasarela de mensajería detenida',
    getCredentials: 'Obtén tus credenciales',
    openSetupGuide: 'Abrir guía de configuración',
    required: 'Obligatorio',
    recommended: 'Recomendado',
    advanced: count => `Avanzado (${count})`,
    noTokenNeeded:
      'Esta plataforma no necesita un token aquí. Usa la guía de configuración de arriba y luego actívala abajo.',
    enabled: 'Activado',
    disabled: 'Desactivado',
    unsavedChanges: 'Cambios sin guardar',
    saving: 'Guardando...',
    saveChanges: 'Guardar cambios',
    saved: 'Guardado',
    replaceValue: 'Reemplazar el valor actual',
    openDocs: 'Abrir documentación',
    clearField: key => `Borrar ${key}`,
    enableAria: name => `Activar ${name}`,
    disableAria: name => `Desactivar ${name}`,
    platformEnabled: name => `${name} activado`,
    platformDisabled: name => `${name} desactivado`,
    restartToApply: 'Este cambio se aplica después de reiniciar la pasarela.',
    setupSaved: name => `Configuración de ${name} guardada`,
    restartToReconnect: 'Las nuevas credenciales se aplican tras reiniciar la puerta de enlace.',
    keyCleared: key => `Se borró ${key}`,
    setupUpdated: name => `La configuración de ${name} se actualizó.`,
    failedUpdate: name => `No se pudo actualizar ${name}`,
    failedSave: name => `No se pudo guardar ${name}`,
    failedClear: key => `No se pudo borrar ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token del bot',
        help: 'Crea un bot con @BotFather y pega el token que te dé.',
        placeholder: 'Pega el token del bot de Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'IDs de usuario de Telegram permitidos',
        help: 'Recomendado. IDs numéricos separados por comas de @userinfobot. Sin esto, cualquiera puede enviar mensajes directos a tu bot.'
      },
      TELEGRAM_PROXY: {
        label: 'URL del proxy',
        help: 'Solo se necesita en redes donde Telegram esté bloqueado.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token del bot',
        help: 'Crea una aplicación en el Portal de desarrolladores de Discord, añade un bot y pega su token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'IDs de usuario de Discord permitidos',
        help: 'Recomendado. IDs de usuario de Discord separados por comas.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Estilo de respuesta',
        help: 'primero, todos o desactivado.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Permitir a todos los usuarios de Discord',
        help: 'Solo para desarrollo. Si es true, cualquiera puede enviar mensajes directos al bot sin lista de permitidos.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID del canal principal',
        help: 'Canal donde el bot envía mensajes proactivos (salida de cron, recordatorios).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Nombre del canal principal',
        help: 'Nombre para mostrar del canal principal en los registros y la salida de estado.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Permitir todos los usuarios de iMessage',
        help: 'Si está activado, omite la lista de permitidos de BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Permitir todos los usuarios de Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Canal principal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Permitir todos los usuarios de QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Canal principal de QQ',
        help: 'Canal o grupo predeterminado para la entrega de cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Nombre del canal principal de QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token del bot de Slack',
        help: 'Usa el token del bot de OAuth y permisos después de instalar tu app de Slack.',
        placeholder: 'Pega el token del bot de Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token de la app de Slack',
        help: 'Usa el token de nivel de app requerido para el modo Socket.',
        placeholder: 'Pega el token de la app de Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID de usuario de Slack permitidos',
        help: 'Recomendado. ID de usuario de Slack separados por comas.'
      },
      MATTERMOST_URL: {
        label: 'URL del servidor',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token del bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID de usuario permitidos',
        help: 'Recomendado. ID de usuario de Mattermost separados por comas.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL del homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token de acceso'
      },
      MATRIX_USER_ID: {
        label: 'ID de usuario del bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'IDs de usuario de Matrix permitidos',
        help: 'Recomendado. IDs de usuario separados por comas en formato @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL del puente de Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL de un puente REST de signal-cli en ejecución.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Número de teléfono',
        help: 'El número registrado en tu puente de signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Usuarios de Signal permitidos',
        help: 'Recomendado. Identificadores de Signal separados por comas.'
      },
      WHATSAPP_ENABLED: {
        label: 'Habilitar puente de WhatsApp',
        help: 'Se establece automáticamente con el interruptor de abajo. No lo cambies a menos que sepas que lo necesitas.'
      },
      WHATSAPP_MODE: {
        label: 'Modo de puente'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Usuarios de WhatsApp permitidos',
        help: 'Recomendado. Números de teléfono o IDs de WhatsApp separados por comas.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Buscar webhooks...',
    loading: 'Cargando webhooks...',
    loadFailed: 'No se pudieron cargar los webhooks',
    subscriptions: (count: number) => `Suscripciones (${count})`,
    hint: 'Los cambios de suscripción se recargan en caliente cuando el receptor está en ejecución. Las suscripciones deshabilitadas rechazan los eventos entrantes.',
    empty: 'Aún no hay suscripciones a webhooks.',
    disabledTitle: 'Receptor de webhooks deshabilitado',
    disabledBody:
      'Los webhooks son su propia plataforma de puerta de enlace. Habilítalos aquí para aceptar eventos HTTP entrantes; los canales de chat solo son necesarios cuando una suscripción entrega a Telegram, Discord, Slack u otro canal.',
    enable: 'Habilitar webhooks',
    enabling: 'Habilitando...',
    enabled: (name: string) => `Habilitado: "${name}"`,
    disabled: (name: string) => `Deshabilitado: "${name}"`,
    enableRow: 'Habilitar',
    disableRow: 'Deshabilitar',
    delete: 'Eliminar',
    deleting: 'Eliminando...',
    deleted: 'Webhook eliminado',
    deleteTitle: 'Eliminar webhook',
    deleteDescPrefix: 'Esto eliminará permanentemente ',
    deleteDescSuffix: '. Esto no se puede deshacer.',
    deleteFailed: (name: string) => `No se pudo eliminar "${name}"`,
    toggleFailed: (name: string) => `No se pudo actualizar "${name}"`,
    newSubscription: 'Nueva suscripción',
    restarting: 'Reiniciando la puerta de enlace...',
    restartNeeded:
      'Los webhooks están habilitados, pero la puerta de enlace aún necesita reiniciarse para que el receptor pueda estar en línea.',
    restartGateway: 'Reiniciar puerta de enlace',
    restartingGateway: 'Reiniciando...',
    restartFailed: (detail: string) => `Error al reiniciar la puerta de enlace${detail}`,
    enabledRestarting: 'Webhooks habilitados; reiniciando la puerta de enlace...',
    all: '(todos)',
    deliverOnly: 'solo entregar',
    createdTitle: 'Suscripción creada',
    createdSecretHint: 'Copia el secreto ahora — solo se muestra una vez.',
    webhookUrl: 'URL del webhook',
    secretOnce: 'Secreto (se muestra una vez)',
    done: 'Hecho',
    fieldName: 'Nombre',
    fieldNamePlaceholder: 'p. ej. github-push',
    fieldDescription: 'Descripción',
    fieldDescriptionPlaceholder: 'Qué hace este webhook (opcional)',
    fieldEvents: 'Eventos',
    fieldEventsPlaceholder: 'separados por comas, déjalo vacío para todos',
    fieldSkills: 'Habilidades',
    fieldSkillsPlaceholder: 'nombres de habilidades separados por comas (opcional)',
    fieldDeliver: 'Entregar a',
    fieldDeliverOnly: 'Entregar solo el payload',
    fieldPrompt: 'Indicación',
    fieldPromptPlaceholder: 'Instrucciones para el agente cuando se active este webhook (opcional)',
    nameRequired: 'Nombre obligatorio',
    create: 'Crear',
    creating: 'Creando...',
    created: 'Creado',
    createFailed: (detail: string) => `Error al crear: ${detail}`,
    copy: 'Copiar',
    deliverOptions: {
      log: 'Registro',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Correo electrónico',
      github_comment: 'Comentario de GitHub'
    }
  },
  profiles: {
    close: 'Cerrar perfiles',
    nameHint: 'Letras minúsculas, dígitos, guiones y guiones bajos. Debe comenzar con una letra o un dígito.',
    title: 'Perfiles',
    count: count => `${count} ${count === 1 ? 'perfil' : 'perfiles'}`,
    search: 'Buscar perfiles...',
    loading: 'Cargando perfiles...',
    newProfile: 'Nuevo perfil',
    allProfiles: 'Todos los perfiles',
    showAllProfiles: 'Mostrar todos los perfiles',
    switchToProfile: name => `Cambiar a ${name}`,
    manageProfiles: 'Gestionar perfiles…',
    actionsFor: name => `Acciones para ${name}`,
    color: 'Color…',
    colorFor: name => `Color de ${name}`,
    setColor: color => `Establecer color ${color}`,
    autoColor: 'Automático',
    noProfiles: 'Aún no hay perfiles.',
    selectPrompt: 'Selecciona un perfil para ver sus detalles.',
    refresh: 'Actualizar perfiles',
    refreshing: 'Actualizando perfiles',
    default: 'predeterminado',
    skills: count => `${count} ${count === 1 ? 'habilidad' : 'habilidades'}`,
    env: 'entorno',
    defaultBadge: 'Predeterminado',
    rename: 'Cambiar nombre',
    renameMenu: 'Cambiar nombre…',
    editSoul: 'Editar SOUL.md…',
    copySetup: 'Copiar configuración',
    copying: 'Copiando...',
    modelLabel: 'Modelo',
    skillsLabel: 'Habilidades',
    notSet: 'Sin definir',
    soulDesc: 'El prompt del sistema y las instrucciones de persona integrados en este perfil.',
    soulOptional: 'opcional',
    soulPlaceholder: mode => `El prompt del sistema / la persona para este perfil.
Déjalo en blanco para mantener el valor predeterminado de ${mode}.`,
    soulPlaceholderCloned: 'clonado',
    soulPlaceholderEmpty: 'vacío',
    unsavedChanges: 'Cambios sin guardar',
    loadingSoul: 'Cargando SOUL.md...',
    emptySoul: 'SOUL.md vacío — empieza a escribir la persona...',
    saving: 'Guardando...',
    saveSoul: 'Guardar SOUL.md',
    deleteTitle: '¿Eliminar perfil?',
    deleteDescPrefix: 'Esto eliminará ',
    deleteDescMid: ' y eliminará su ',
    deleteDescSuffix: ' directorio. Esto no se puede deshacer.',
    deleting: 'Eliminando...',
    createDesc: 'Los perfiles son entornos independientes de OpenAmer: configuración, habilidades y SOUL.md separados.',
    nameLabel: 'Nombre',
    cloneFrom: 'Clonar desde',
    cloneFromNone: 'Ninguno (en blanco)',
    cloneFromDesc: 'Copia la configuración, las habilidades y SOUL.md desde el perfil de origen seleccionado.',
    cloneFromDefault: 'Clonar desde el predeterminado',
    cloneFromDefaultDesc: 'Copia la configuración, las habilidades y SOUL.md desde tu perfil predeterminado.',
    invalidName: hint => `Nombre no válido. ${hint}`,
    nameRequired: 'El nombre es obligatorio.',
    creating: 'Creando...',
    createAction: 'Crear perfil',
    renameTitle: 'Renombrar perfil',
    renameDescPrefix: 'Cambiar el nombre actualiza el directorio del perfil y los scripts de envoltura en ',
    renameDescSuffix: '.',
    newNameLabel: 'Nuevo nombre',
    renaming: 'Cambiando el nombre...',
    created: 'Perfil creado',
    renamed: 'Perfil renombrado',
    deleted: 'Perfil eliminado',
    setupCopied: 'Comando de configuración copiado',
    soulSaved: 'SOUL.md guardado',
    failedLoad: 'No se pudieron cargar los perfiles',
    failedDelete: 'No se pudo eliminar el perfil',
    failedCopy: 'No se pudo copiar el comando de configuración',
    failedLoadSoul: 'No se pudo cargar SOUL.md',
    failedSaveSoul: 'No se pudo guardar SOUL.md',
    failedCreate: 'No se pudo crear el perfil',
    failedRename: 'No se pudo cambiar el nombre del perfil'
  },
  cron: {
    close: 'Cerrar cron',
    title: 'Tareas programadas',
    count: count => `${count} ${count === 1 ? 'trabajo' : 'trabajos'}`,
    search: 'Buscar tareas cron...',
    loading: 'Cargando tareas cron...',
    states: {
      enabled: 'habilitado',
      scheduled: 'programado',
      running: 'en ejecución',
      paused: 'en pausa',
      disabled: 'deshabilitado',
      error: 'error',
      completed: 'completado'
    },
    deliveryLabels: {
      local: 'Este equipo',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Correo'
    },
    scheduleLabels: {
      daily: 'Diario',
      weekdays: 'Días laborables',
      weekly: 'Semanal',
      monthly: 'Mensual',
      hourly: 'Cada hora',
      'every-15-minutes': 'Cada 15 minutos',
      custom: 'Personalizado'
    },
    scheduleHints: {
      daily: 'Todos los días a las 9:00',
      weekdays: 'De lunes a viernes a las 9:00',
      weekly: 'Todos los lunes a las 9:00',
      monthly: 'El primer día de cada mes a las 9:00',
      hourly: 'Al inicio de cada hora',
      'every-15-minutes': 'Cada 15 minutos',
      custom: 'Sintaxis Cron o lenguaje natural'
    },
    days: {
      '0': 'Domingo',
      '1': 'Lunes',
      '2': 'Martes',
      '3': 'Miércoles',
      '4': 'Jueves',
      '5': 'Viernes',
      '6': 'sábado',
      '7': 'domingo'
    },
    dayFallback: value => `día ${value}`,
    everyDayAt: time => `Todos los días a las ${time}`,
    weekdaysAt: time => `Días laborables a las ${time}`,
    everyDayOfWeekAt: (day, time) => `Cada ${day} a las ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mensual el día ${dayOfMonth} a las ${time}`,
    topOfHour: 'Al inicio de cada hora',
    everyHourAt: minute => `Cada hora a las :${minute}`,
    newCron: 'Nuevo cron',
    emptyDescNew:
      'Programa una instrucción para que se ejecute con una expresión cron. OpenAmer la ejecutará y enviará los resultados al destino que elijas.',
    emptyDescSearch: 'Prueba con una búsqueda más amplia.',
    emptyTitleNew: 'Aún no hay tareas programadas',
    emptyTitleSearch: 'Sin coincidencias',
    last: 'Última:',
    next: 'Próxima:',
    noRuns: 'Aún no hay ejecuciones',
    manage: 'Gestionar',
    showRuns: 'Mostrar ejecuciones',
    hideRuns: 'Ocultar ejecuciones',
    runHistory: 'Historial de ejecuciones',
    actionsFor: title => `Acciones para ${title}`,
    actionsTitle: 'Acciones de la tarea cron',
    resume: 'Reanudar cron',
    pause: 'Pausar cron',
    resumeTitle: 'Reanudar',
    pauseTitle: 'Pausar',
    triggerNow: 'Ejecutar ahora',
    edit: 'Editar cron',
    deleteTitle: '¿Eliminar la tarea cron?',
    deleteDescPrefix: 'Esto eliminará ',
    deleteDescSuffix: ' de forma permanente. Dejará de ejecutarse de inmediato.',
    deleting: 'Eliminando...',
    resumed: 'Cron reanudado',
    paused: 'Cron en pausa',
    triggered: 'Cron ejecutado',
    deleted: 'Cron eliminado',
    created: 'Cron creado',
    updated: 'Cron actualizado',
    failedLoad: 'No se pudieron cargar las tareas cron',
    failedUpdate: 'No se pudo actualizar la tarea cron',
    failedTrigger: 'No se pudo ejecutar la tarea cron',
    failedDelete: 'No se pudo eliminar la tarea cron',
    failedSave: 'No se pudo guardar la tarea cron',
    editTitle: 'Editar tarea cron',
    createTitle: 'Nueva tarea cron',
    editDesc:
      'Actualiza la programación, la indicación o el destino de entrega. Los cambios se aplican en la próxima ejecución.',
    createDesc:
      'Programa una indicación para que se ejecute automáticamente. Usa sintaxis cron o una frase natural como "cada 15 minutos".',
    nameLabel: 'Nombre',
    namePlaceholder: 'Informe matutino',
    promptLabel: 'Indicación',
    promptPlaceholder: 'Resume mis hilos de Slack no leídos y envíame por correo los 5 mejores...',
    frequencyLabel: 'Frecuencia',
    deliverLabel: 'Enviar a',
    deliverNeedsHomeChannel: 'configura primero un canal principal',
    modelLabel: 'Modelo',
    modelDefault: 'Predeterminado (modelo global)',
    customScheduleLabel: 'Programación personalizada',
    customPlaceholder: '0 9 * * * o días laborables a las 9',
    customHint: 'Expresión cron, o frases como "cada hora" o "días laborables a las 9:00".',
    optional: 'Opcional',
    promptRequired: 'El prompt es obligatorio.',
    promptScheduleRequired: 'El prompt y la programación son obligatorios.',
    scheduleRequired: 'La programación es obligatoria.',
    scriptOnlyEditHint: 'Tarea solo de script (sin prompt de IA). ID de tarea:',
    saveChanges: 'Guardar cambios',
    createAction: 'Crear cron',
    tabs: {
      jobs: 'Tareas',
      blueprints: 'Planes'
    },
    blueprints: {
      tab: 'Planes',
      startFrom: 'Empezar desde',
      custom: 'Personalizado',
      subtitle: 'Automatizaciones predeterminadas',
      dialogDesc: 'Completa los detalles y prográmala.',
      scheduleIt: 'Programarla',
      scheduling: 'Programando...',
      scheduled: 'Plan programado',
      loading: 'Cargando planes...',
      failedLoad: 'No se pudieron cargar los planes',
      emptyTitle: 'No hay planes disponibles',
      emptyDesc: 'No hay planes de automatización disponibles en este backend.'
    },
    runOk: 'Aceptar',
    runFailed: 'Error'
  },
  artifacts: {
    search: 'Buscar artefactos...',
    refresh: 'Actualizar artefactos',
    refreshing: 'Actualizando artefactos',
    indexing: 'Indexando artefactos de la sesión reciente',
    tabAll: 'Todo',
    tabImages: 'Imágenes',
    tabFiles: 'Archivos',
    tabLinks: 'Enlaces',
    noArtifactsTitle: 'No se encontraron artefactos',
    noArtifactsDesc: 'Las imágenes y archivos generados aparecerán aquí a medida que se produzcan en las sesiones.',
    failedLoad: 'Error al cargar los artefactos',
    openFailed: 'Error al abrir',
    itemsImage: 'imágenes',
    itemsLink: 'enlaces',
    itemsFile: 'archivos',
    itemsGeneric: 'elementos',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} de ${total}`,
    goToPage: (itemLabel, page) => `Ir a la página ${itemLabel} ${page}`,
    colTitleLink: 'Título del enlace',
    colTitleFile: 'Nombre',
    colTitleDefault: 'Título / nombre',
    colLocationLink: 'URL',
    colLocationFile: 'Ruta',
    colLocationDefault: 'Ubicación',
    colSession: 'Sesión',
    kindImage: 'imagen',
    kindFile: 'archivo',
    kindLink: 'enlace',
    chat: 'Conversación',
    copyUrl: 'Copiar URL',
    copyPath: 'Copiar ruta'
  },
  sidebar: {
    nav: {
      'new-session': 'Nueva sesión',
      skills: 'Capacidades',
      messaging: 'Mensajería',
      artifacts: 'Artefactos'
    },
    searchAria: 'Buscar sesiones',
    searchPlaceholder: 'Buscar sesiones…',
    clearSearch: 'Borrar búsqueda',
    noMatch: query => `Ninguna sesión coincide con “${query}”.`,
    results: 'Resultados',
    pinned: 'Fijadas',
    sessions: 'Sesiones',
    cronJobs: 'Tareas cron',
    groupAriaGrouped: 'Mostrar sesiones como una sola lista',
    groupAriaUngrouped: 'Agrupar sesiones por espacio de trabajo',
    showProjects: 'Mostrar proyectos',
    showSessions: 'Mostrar sesiones',
    groupTitleGrouped: 'Desagrupar sesiones',
    groupTitleUngrouped: 'Agrupar por espacio de trabajo',
    allPinned: 'Todo aquí está fijado. Desfija un chat para mostrarlo en recientes.',
    shiftClickHint: 'Mayús-clic en un chat para fijarlo',
    noWorkspace: 'Sin espacio de trabajo',
    noProject: 'Sin proyecto',
    projectEmpty: 'Aún no hay sesiones',
    noSessions: 'Aún no hay sesiones',
    projects: {
      sectionLabel: 'Proyectos',
      newButton: 'Nuevo proyecto',
      createTitle: 'Nuevo proyecto',
      createDesc: 'Nombra un espacio de trabajo y añade una o más carpetas.',
      renameTitle: 'Renombrar proyecto',
      addFolderTitle: 'Añadir carpeta',
      namePlaceholder: 'p. ej., Skunkworks',
      foldersLabel: 'Carpetas',
      ideaLabel: 'Ideas',
      ideaPlaceholder: '¿De qué trata este proyecto? (se guarda en IDEA.md)',
      ideaGenerate: 'Generar idea',
      ideaGenerating: 'Generando…',
      ideaShuffle: 'Mezclar plantillas',
      noFolders: 'Aún no hay carpetas añadidas.',
      addFolder: 'Añadir carpeta',
      primaryBadge: 'principal',
      removeFolder: 'Quitar',
      create: 'Crear',
      menu: 'Acciones del proyecto',
      menuRename: 'Renombrar',
      menuAppearance: 'Apariencia',
      noColor: 'Sin color',
      menuAddFolder: 'Añadir carpeta',
      menuSetActive: 'Establecer como activo',
      menuDelete: 'Eliminar',
      reveal: 'Mostrar en la carpeta',
      copyPath: 'Copiar ruta',
      removeFromSidebar: 'Ocultar de la barra lateral',
      createFailed: 'No se pudo crear el proyecto',
      staleBackend:
        'Actualiza el backend de OpenAmer para crear proyectos — tu backend es más antiguo que esta aplicación de escritorio (Configuración → Actualizaciones → Backend).',
      deleteConfirm:
        'Esto elimina el proyecto guardado de OpenAmer. Los archivos, repositorios de git y árboles de trabajo permanecen intactos.',
      startWork: 'Nuevo árbol de trabajo',
      newWorktreeTitle: 'Nuevo árbol de trabajo',
      newWorktreeDesc: 'Nombra la rama para este árbol de trabajo.',
      branchPlaceholder: 'p. ej. mi-funcionalidad',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Buscar ramas…',
      baseBranchNone: 'No se encontraron ramas',
      startWorkFailed: 'No se pudo crear el árbol de trabajo',
      convertBranch: 'Convertir una rama…',
      convertBranchTitle: 'Convertir una rama',
      convertBranchDesc: 'Abre ramas ya extraídas o crea un árbol de trabajo para una rama libre.',
      convertBranchPlaceholder: 'Buscar ramas…',
      convertBranchInstead: 'Convertir una rama existente',
      branchOpenExisting: 'Abrir',
      branchSwitchHome: 'cambiar a inicio',
      branchCreateWorktree: 'nuevo árbol de trabajo',
      branchesLoading: 'Cargando ramas…',
      noBranches: 'No se encontraron ramas',
      removeWorktree: 'Eliminar árbol de trabajo',
      removeWorktreeFailed: 'No se pudo eliminar el árbol de trabajo (¿cambios sin confirmar?)',
      removeWorktreeConfirm:
        'Quítalo de git (borra el directorio del árbol de trabajo; la rama se conserva) o solo oculta el carril de la barra lateral y deja el árbol de trabajo en el disco.',
      removeWorktreeDirty:
        'Este árbol de trabajo tiene cambios sin confirmar. Fuerza su eliminación (descarta esos cambios) o solo oculta el carril y consérvalo en el disco.',
      forceRemove: 'Forzar eliminación',
      enter: label => `Abrir ${label}`,
      reorder: label => `Reordenar ${label}`,
      toggle: label => `Alternar sesiones de ${label}`,
      back: 'Todos los proyectos'
    },
    newSessionIn: label => `Nueva sesión en ${label}`,
    showMoreIn: (count, label) => `Mostrar ${count} más en ${label}`,
    loading: 'Cargando…',
    loadMore: 'Cargar más',
    loadCount: step => `Cargar ${step} más`,
    row: {
      pin: 'Fijar',
      unpin: 'Desfijar',
      copyId: 'Copiar ID',
      export: 'Exportar',
      branchFrom: 'Rama',
      rename: 'Renombrar',
      archive: 'Archivar',
      newWindow: 'Nueva ventana',
      hideTabBar: 'Ocultar barra de pestañas',
      openInNewTab: 'Abrir en pestaña nueva',
      openInSplit: 'Abrir en vista dividida',
      copyIdFailed: 'No se pudo copiar el ID de sesión',
      actionsFor: title => `Acciones para ${title}`,
      sessionActions: 'Acciones de sesión',
      sessionRunning: 'Sesión en ejecución',
      needsInput: 'Requiere tu intervención',
      waitingForAnswer: 'Esperando tu respuesta',
      finishedUnread: 'Finalizado — sin leer',
      backgroundRunning: 'Tarea en segundo plano en ejecución',
      handoffOrigin: platform => `Transferido desde ${platform}`,
      ownedByProfile: profile => `Perfil: ${profile}`,
      renamed: 'Renombrado',
      renameFailed: 'Error al renombrar',
      renameTitle: 'Renombrar sesión',
      renameDesc: 'Dale a este chat un título memorable. Déjalo vacío para borrarlo.',
      untitledPlaceholder: 'Sesión sin título',
      untitledChat: id => `Chat ${id}`,
      ageNow: 'ahora',
      ageDay: 'd',
      ageHour: 'h',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Hoy más temprano',
      yesterday: 'Ayer',
      thisWeek: 'A principios de esta semana',
      lastWeek: 'La semana pasada',
      thisMonth: 'A principios de este mes'
    }
  },
  composer: {
    message: 'Mensaje',
    wakingProfile: profile => `Despertando ${profile}…`,
    placeholderStarting: 'Iniciando OpenAmer...',
    placeholderReconnecting: 'Reconectando con OpenAmer…',
    placeholderFollowUp: 'Enviar seguimiento',
    newSessionPlaceholders: [
      '¿Qué estamos creando?',
      'Dale una tarea a OpenAmer',
      '¿Qué tienes en mente?',
      'Describe lo que necesitas',
      '¿Qué abordamos?',
      'Pregunta lo que quieras',
      'Empieza con un objetivo'
    ],
    followUpPlaceholders: [
      'Envía un seguimiento',
      'Añade más contexto',
      'Refina la solicitud',
      '¿Qué sigue?',
      'Sigue así',
      'Llévalo más lejos',
      'Ajusta o continúa'
    ],
    startVoice: 'Iniciar conversación de voz',
    queueMessage: 'Mensaje en cola',
    steer: 'Dirige la ejecución actual',
    stop: 'Detener',
    send: 'Enviar',
    speaking: 'Hablando',
    transcribing: 'Transcribiendo',
    thinking: 'Pensando',
    muted: 'Silenciado',
    listening: 'Escuchando',
    muteMic: 'Silenciar micrófono',
    unmuteMic: 'Reactivar micrófono',
    stopListening: 'Dejar de escuchar y enviar',
    stopShort: 'Detener',
    endConversation: 'Finalizar conversación de voz',
    endShort: 'Finalizar',
    stopDictation: 'Detener dictado',
    transcribingDictation: 'Transcribiendo dictado',
    voiceDictation: 'Dictado por voz',
    speakReplies: 'Leer respuestas en voz alta',
    stopSpeakingReplies: 'Dejar de leer respuestas en voz alta',
    lookupLoading: 'Buscando…',
    lookupNoMatches: 'Sin coincidencias.',
    lookupTry: 'Prueba',
    lookupOr: 'o',
    commonCommands: 'Comandos comunes',
    hotkeys: 'Atajos',
    helpFooter: 'abre el panel completo · retroceso lo cierra',
    commandDescs: {
      '/help': 'lista completa de comandos + atajos',
      '/clear': 'iniciar una sesión nueva',
      '/resume': 'reanudar una sesión anterior',
      '/details': 'controlar el nivel de detalle de la transcripción',
      '/copy': 'copiar la selección o el último mensaje del asistente',
      '/quit': 'salir de OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'referenciar archivos, carpetas, URLs, git',
      'composer.slash': 'paleta de comandos con barra diagonal',
      'composer.help': 'esta ayuda rápida (borrar para cerrar)',
      'composer.sendNewline': 'enviar · Shift+Enter para nueva línea',
      'composer.sendQueued': 'enviar el siguiente turno en cola',
      'keybinds.openPanel': 'todos los atajos de teclado',
      'composer.cancel': 'cerrar ventana emergente · cancelar ejecución',
      'composer.history': 'alternar ventana emergente / historial'
    },
    attachUrlTitle: 'Adjuntar una URL',
    attachUrlDesc: 'OpenAmer obtendrá la página y la incluirá como contexto para este turno.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Incluye la URL completa, p. ej. ',
    attach: 'Adjuntar',
    queued: count => `${count} En cola`,
    queuedPaused: count => `${count} En cola — en pausa`,
    attachmentOnly: 'Turno solo con adjuntos',
    emptyTurn: 'Turno vacío',
    attachments: count => `${count} ${count === 1 ? 'adjunto' : 'adjuntos'}`,
    editingInComposer: 'Editando en el compositor',
    editingQueuedInComposer: 'Editando turno en cola en el compositor',
    queueEdit: 'Editar',
    queueSendNext: 'Siguiente',
    queueSend: 'Enviar',
    queueDelete: 'Eliminar',
    queueResume: 'Reanudar',
    queueResumeTip: 'Pausado por Detener — reanuda el envío de los turnos en cola',
    queueStuckTitle: 'Mensaje en cola sin enviar',
    queueStuckBody: 'Un turno en cola seguía fallando al enviarse. Sigue en la cola; intenta enviarlo de nuevo.',
    previewUnavailable: 'Vista previa no disponible',
    previewLabel: label => `Vista previa ${label}`,
    couldNotPreview: label => `No se pudo previsualizar ${label}`,
    removeAttachment: label => `Quitar ${label}`,
    dictating: 'Dictando',
    preparingAudio: 'Preparando audio',
    speakingResponse: 'Pronunciando la respuesta',
    readingAloud: 'Leyendo en voz alta',
    themeSuggestions: 'Sugerencias de temas del escritorio',
    noMatchingThemes: 'No hay temas coincidentes.',
    themeTryPre: 'Prueba ',
    themeTryPost: '.',
    attachLabel: 'Adjuntar',
    files: 'Archivos…',
    folder: 'Carpeta…',
    images: 'Imágenes…',
    pasteImage: 'Pegar imagen',
    url: 'URL…',
    promptSnippets: 'Fragmentos de indicaciones…',
    tipPre: 'Consejo: escribe ',
    tipPost: ' para referenciar archivos en línea.',
    snippetsTitle: 'Fragmentos de prompt',
    snippetsDesc: 'Elige un prompt inicial para añadir al compositor.',
    dropFiles: 'Suelta archivos para adjuntar',
    dropSession: 'Suelta para vincular este chat',
    snippets: {
      codeReview: {
        label: 'Revisión de código',
        description: 'Audita el cambio actual en busca de regresiones, casos límite omitidos y pruebas faltantes.',
        text: 'Por favor, revisa esto en busca de errores, regresiones y pruebas faltantes.'
      },
      implementationPlan: {
        label: 'Plan de implementación',
        description: 'Esboza un enfoque antes de tocar el código para que el diff se mantenga enfocado.',
        text: 'Por favor, crea un plan de implementación conciso antes de cambiar el código.'
      },
      explainThis: {
        label: 'Explicar esto',
        description: 'Analiza cómo funciona el código seleccionado y vincula los archivos clave.',
        text: 'Por favor, explica cómo funciona esto e indícame los archivos clave.'
      }
    },
    promptLab: {
      title: 'Laboratorio de prompts',
      description: 'Busca, explora por tema o guarda tus propios prompts.',
      searchPlaceholder: 'Buscar prompts',
      saved: 'Prompts guardados',
      savedEmpty: 'Aún no hay prompts guardados',
      topicsTitle: 'Temas',
      showLess: 'Mostrar menos',
      showMore: 'Mostrar más',
      filterAll: 'Todos',
      filterCore: 'OpenAmer',
      filterOwn: 'Míos',
      empty: 'Ningún prompt coincide',
      emptyHint: 'Elige otro tema o borra la búsqueda.',
      newPrompt: 'Nuevo prompt',
      newPromptTitle: 'Título',
      newPromptBody: 'Texto del prompt con [marcadores de posición]',
      savePrompt: 'Guardar prompt',
      cancelPrompt: 'Cancelar',
      bookmark: 'Marcar prompt',
      unsavePrompt: 'Quitar marcador',
      removePrompt: 'Eliminar prompt',
      suggestedByCore: 'Sugerido por OpenAmer',
      createdByYou: 'Creado por ti',
      insertHint: 'en un prompt lo inserta en el compositor',
      topics: {
        analyze: 'Analizar',
        ask: 'Preguntar',
        assist: 'Asistir',
        followUp: 'Seguimiento',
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
          body: 'Compara el análisis asistido por IA con el análisis manual para [propósito]: fortalezas, puntos ciegos y qué método gana en cada caso.',
          title: 'Comparar IA con análisis manual'
        },
        'compare-options': {
          body: 'Enumera pros y contras de [Opción A] y [Opción B] para [proyecto] con los mismos criterios y recomienda una con el motivo.',
          title: 'Sopesar opciones A y B'
        },
        'compare-history': {
          body: 'Compara cómo rindieron [proyectos o enfoques] durante [rango de tiempo] y extrae las lecciones que aún aplican.',
          title: 'Comparar rendimiento pasado'
        },
        'summarize-differences': {
          body: 'Resume en una tabla las diferencias clave entre [herramienta 1] y [herramienta 2] para [caso de uso]: capacidad, costo, esfuerzo, riesgo.',
          title: 'Resumir diferencias entre herramientas'
        },
        'root-cause': {
          body: 'Analiza [síntoma] y separa la causa raíz del efecto secundario. Para cada hipótesis, indica la comprobación que la refutaría.',
          title: 'Separar causa de síntoma'
        },
        'measure-claim': {
          body: 'Mi afirmación es [afirmación]. Define la medición exacta que la probaría o refutaría, luego ejecútala e informa el número.',
          title: 'Convertir una afirmación en medición'
        },
        'clarify-scope': {
          body: 'Antes de implementar [tarea], hazme las cinco preguntas cuyas respuestas cambiarían más el diseño.',
          title: 'Aclarar antes de construir'
        },
        'challenge-assumptions': {
          body: 'Enumera cada suposición que este plan hace sobre [area]. Marca cuáles están verificadas y cuáles son suposiciones.',
          title: 'Revela las suposiciones ocultas'
        },
        'whats-missing': {
          body: '¿Qué falta aquí para dar [goal] por terminado? Nombra por separado las carencias de evidencia, pruebas, documentación y manejo de errores.',
          title: 'Qué falta aún'
        },
        'decision-record': {
          body: 'Escribe un registro de decisión breve para [decision]: contexto, opciones consideradas, elección, consecuencias y qué la revertiría.',
          title: 'Escribe un registro de decisión'
        },
        'second-opinion': {
          body: 'Actúa como revisor escéptico de [plan or code]. ¿Dónde apostarías a que se rompe primero y cuál es la protección más barata contra eso?',
          title: 'Pide una segunda opinión'
        },
        'plan-my-day': {
          body: 'Ordena el trabajo pendiente de este proyecto por impacto y elige las tres cosas que debería hacer hoy, con el motivo de cada una.',
          title: 'Planifica mi día'
        },
        'summarize-thread': {
          body: 'Resume esta conversación: decisiones tomadas, preguntas abiertas y qué sigue. Máximo 150 palabras.',
          title: 'Resume este hilo'
        },
        'draft-reply': {
          body: 'Redacta una respuesta a [message] en mi tono: breve, factual, sin relleno. Nombra lo único que aún necesito de ellos.',
          title: 'Redacta una respuesta'
        },
        checklist: {
          body: 'Convierte [goal] en una lista de pasos ordenada con una verificación por cada punto, para que nada pueda marcarse como hecho sin evidencia.',
          title: 'Convierte esto en una lista de verificación'
        },
        'meeting-notes': {
          body: 'Convierte estas notas en tareas con responsable y siguiente paso, y luego enumera lo que sigue sin decidir.',
          title: 'Notas en acciones'
        },
        'resume-work': {
          body: 'Lee el estado actual de este proyecto y dime exactamente dónde nos quedamos, qué está verificado y cuál es el siguiente paso.',
          title: 'Retoma donde lo dejamos'
        },
        'find-open-todos': {
          body: 'Busca en este proyecto TODO, FIXME y rutas de código a medio terminar, y ordénalas por riesgo si se dejan sin tocar.',
          title: 'Encuentra cabos sueltos'
        },
        'recap-session': {
          body: 'Haz un resumen de la última sesión sobre [topic]: qué cambió en disco, qué solo se afirmó y qué aún necesita pruebas.',
          title: 'Resume la última sesión'
        },
        'catch-up-changes': {
          body: 'Muéstrame qué cambió en este repositorio desde [date or commit] y separa los cambios de comportamiento de las refactorizaciones y el formato.',
          title: 'Ponte al día con los cambios'
        },
        'restore-context': {
          body: 'Reconstruye mi contexto para [task] a partir del repositorio y las notas: qué hace, cómo se prueba y dónde suele fallar.',
          title: 'Restaura mi contexto'
        },
        'code-review': {
          body: 'Revisa el cambio actual en busca de regresiones, casos límite omitidos y pruebas faltantes. Informa los hallazgos por gravedad, con el archivo y la línea.',
          title: 'Revisión de código'
        },
        'implementation-plan': {
          body: 'Escribe un plan de implementación breve antes de tocar el código: archivos, orden de cambios, riesgos y cómo se verifica cada paso.',
          title: 'Plan de implementación'
        },
        'explain-this': {
          body: 'Explica cómo funciona esto y señálame los archivos clave: punto de entrada, flujo de datos y la parte no obvia.',
          title: 'Explica este código'
        },
        'write-tests': {
          body: 'Escribe las pruebas que le faltan a este cambio, incluida una que falle antes de la corrección. Ejecútalas y muestra la salida.',
          title: 'Escribe las pruebas faltantes'
        },
        'find-bug': {
          body: 'Averigua por qué ocurre [symptom]. Formula una hipótesis a la vez, confírmala o descártala con una medición y solo entonces cambia el código.',
          title: 'Encuentra el error'
        },
        'tighten-diff': {
          body: 'Reduce este cambio a la diferencia más pequeña que resuelva el problema. Enumera qué dejarías fuera y por qué.',
          title: 'Mantén la diferencia pequeña'
        },
        'scaffold-feature': {
          body: 'Prepara [feature] de principio a fin: modelo de datos, punto de entrada, pruebas y documentación. Nombra cada archivo que crees.',
          title: 'Prepara una funcionalidad'
        },
        'write-readme': {
          body: 'Escribe un README para este proyecto: qué hace, cómo ejecutarlo, cómo verificar que funciona y los límites conocidos.',
          title: 'Escribe el README'
        },
        'api-endpoint': {
          body: 'Añade un endpoint para [resource]: ruta, validación, casos de error y una prueba por caso. Sigue los patrones existentes.',
          title: 'Añade un endpoint'
        },
        'ui-component': {
          body: 'Construye [component] con las primitivas existentes: estados de carga, vacío, error y completo, además de acceso por teclado.',
          title: 'Construye un componente de UI'
        },
        'sample-data': {
          body: 'Genera datos de muestra realistas para [entity]: 20 filas que expongan los casos límite que la UI debe soportar.',
          title: 'Genera datos de muestra'
        },
        'rename-across': {
          body: 'Renombra [old name] a [new name] en todos los lugares donde se usa, incluidos tests, docs y configuración. Muestra la lista antes de editar.',
          title: 'Renombrar en todo el código'
        },
        'extract-function': {
          body: 'Extrae [block] a una función con nombre y un test. Mantén el comportamiento idéntico y explica por qué el nombre es el adecuado.',
          title: 'Extraer una función'
        },
        'migrate-api': {
          body: 'Migra [call site] a [new API]. Enumera todas las diferencias de comportamiento y cubre cada una con un test.',
          title: 'Migrar a la nueva API'
        },
        'update-deps': {
          body: 'Actualiza [dependency] a la versión compatible más reciente, ejecuta las comprobaciones e informa de qué se rompió junto con el diff que lo arregló.',
          title: 'Actualizar dependencias'
        },
        'format-pass': {
          body: 'Ejecuta el formateador en [path] como un commit aparte para que el próximo cambio real sea legible. Demuestra que el diff es solo de formato.',
          title: 'Pasada solo de formato'
        },
        'tour-codebase': {
          body: 'Hazme una visita guiada de lectura de este código: los cinco archivos que mejor lo explican, en el orden correcto, con una frase cada uno.',
          title: 'Recorrer el código'
        },
        'teach-concept': {
          body: 'Enséñame [concept] empezando por lo que ya sé de [related thing], con un ejemplo resuelto y una trampa.',
          title: 'Enséñame el concepto'
        },
        'trace-dataflow': {
          body: 'Rastrea [value] desde donde entra al sistema hasta donde se almacena y se renderiza. Nombra cada salto por archivo y función.',
          title: 'Rastrear el flujo de datos'
        },
        'quiz-me': {
          body: 'Hazme un cuestionario sobre [topic] con cinco preguntas de dificultad creciente y luego explica las que falle.',
          title: 'Cuestionario'
        },
        'reading-list': {
          body: 'Dame una lista breve de lectura sobre [topic]: primero las fuentes primarias y, para cada una, qué responde y qué no.',
          title: 'Curar una lista de lectura'
        },
        'profile-hotpath': {
          body: 'Perfila [path or function] y señala los tres mayores costes con números. No cambies nada hasta repetir la medición.',
          title: 'Perfilar la ruta crítica'
        },
        'reduce-tokens': {
          body: 'Reduce a la mitad el coste de tokens de [prompt or request] sin perder las partes que cambian la respuesta. Muestra el antes y el después.',
          title: 'Reducir el coste de tokens'
        },
        'cache-plan': {
          body: 'Diseña la caché para [call]: clave, invalidación, riesgo de obsolescencia y el test que demuestra que no puede ocurrir una lectura obsoleta.',
          title: 'Añadir una caché'
        },
        'query-tuning': {
          body: 'Haz que [query] sea más rápido y muestra el plan antes y después. Si el plan no cambia, dilo y detente.',
          title: 'Ajustar la consulta'
        },
        'bundle-size': {
          body: 'Explica qué hizo que [bundle] creciera [size] y elimínalo sin cambiar el comportamiento. Demuestra la diferencia de tamaño.',
          title: 'Reducir el bundle'
        },
        'set-tone': {
          body: 'A partir de ahora responde en [tone, e.g. blunt and short]. Mantén el código y los commits en inglés.',
          title: 'Fijar el tono'
        },
        'set-format': {
          body: 'Responde con el resultado primero y luego como máximo tres líneas de apoyo. Sin preámbulo ni resumen al final.',
          title: 'Fijar el formato de respuesta'
        },
        'define-boundaries': {
          body: 'Recuerda estas reglas para este proyecto: siempre [do this], nunca [do that]. Aplícalas sin volver a preguntar.',
          title: 'Definir qué hacer y qué no'
        },
        'remember-context': {
          body: 'Guarda esto como contexto permanente: [fact]. Úsalo en sesiones futuras sin preguntar.',
          title: 'Recordar este contexto'
        },
        'explain-my-style': {
          body: 'Lee mis últimos mensajes y describe mi estilo de trabajo en cinco puntos, luego dime qué deberías cambiar para ajustarte a él.',
          title: 'Leer mi estilo'
        },
        'release-checklist': {
          body: 'Escribe la lista de verificación de la versión [version]: qué se verifica, qué se lanza, qué se anuncia y el disparador de reversión.',
          title: 'Lista de verificación de la versión'
        },
        'migration-plan': {
          body: 'Escribe el plan de migración para [change]: orden de los pasos, qué se puede ejecutar dos veces de forma segura y cómo verificar cada etapa.',
          title: 'Plan de migración'
        },
        'test-plan': {
          body: 'Escribe el plan de pruebas para [feature]: los casos que importan, una prueba por caso y cuál escribirías primero.',
          title: 'Plan de pruebas'
        },
        'risk-register': {
          body: 'Enumera los riesgos de [plan] con probabilidad, impacto y la señal temprana más barata para cada uno.',
          title: 'Registro de riesgos'
        },
        'rollback-plan': {
          body: 'Escribe el plan de reversión para [change]: pasos exactos para volver atrás, qué datos deben conservarse y cómo demostrar que la reversión funcionó.',
          title: 'Plan de reversión'
        },
        'debug-repro': {
          body: 'Crea la reproducción más pequeña de [bug] y muéstrala fallando. No arregles nada hasta que la reproducción sea fiable.',
          title: 'Crea una reproducción'
        },
        'read-stacktrace': {
          body: 'Lee este stack trace, nombra el primer frame que es nuestro y di en qué estado estaba el código en ese punto.',
          title: 'Lee el stack trace'
        },
        'flaky-test': {
          body: 'Averigua por qué [test] es inestable: ¿es el timing, el estado compartido o el entorno? Reporta las pruebas y luego corrige la causa.',
          title: 'Controla un test inestable'
        },
        'env-diff': {
          body: 'Compara el entorno donde [thing] funciona con el que falla: versiones, rutas, variables de entorno, permisos.',
          title: 'Compara entornos'
        },
        'recover-state': {
          body: 'Este estado está roto: [symptom]. Determina qué sigue intacto, haz una copia de seguridad y repara con un paso verificable a la vez.',
          title: 'Recupera un estado roto'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agentes',
    background: count => `${count} Fondo`,
    subagents: count => `${count} ${count === 1 ? 'Subagente' : 'Subagentes'}`,
    todos: (done, total) => `Tareas ${done}/${total}`,
    running: 'Ejecutando',
    stop: 'Detener',
    dismiss: 'Descartar',
    exit: code => `salir ${code}`,
    coding: {
      title: 'Árbol de trabajo',
      noBranch: 'Sin rama',
      detached: 'desconectado',
      clean: 'Limpio',
      changed: count => `${count} cambios`,
      ahead: count => `${count} por delante`,
      behind: count => `${count} por detrás`,
      review: 'Revisar',
      close: 'Cerrar',
      openChanges: 'Abrir cambios',
      openFile: 'Abrir archivo',
      stage: 'Preparar',
      unstage: 'Quitar del índice',
      stageAll: 'Preparar todo',
      viewAsTree: 'Ver como árbol',
      viewAsList: 'Ver como lista',
      revert: 'Revertir',
      revertAll: 'Revertir todo',
      revertConfirm:
        '¿Descartar los cambios de este archivo y restaurarlo al estado confirmado? Esta acción no se puede deshacer.',
      revertAllConfirm:
        '¿Descartar todos los cambios y restaurar los archivos al estado confirmado? Esta acción no se puede deshacer.',
      staged: 'Preparado',
      noChanges: 'Sin cambios',
      notRepo: 'No es un repositorio de git',
      noDiff: 'No hay diferencias que mostrar',
      scopeUncommitted: 'Sin confirmar',
      scopeBranch: 'Rama',
      scopeLastTurn: 'Último turno',
      commit: 'Confirmar',
      commitAndPush: 'Confirmar y enviar',
      commitPlaceholder: 'Mensaje (⌘↵ para confirmar)',
      generateCommitMessage: 'Generar mensaje de confirmación',
      stopGenerating: 'Detener generación',
      createPr: 'Crear PR',
      openPr: 'Abrir PR',
      ghMissing: 'Instala la CLI de GitHub (gh) e inicia sesión para abrir PR',
      agentShip: 'Pide a OpenAmer que abra un PR',
      agentShipPrompt:
        'Revisa los cambios actuales, haz commit con un mensaje claro de commit convencional, sube la rama y abre una solicitud de extracción.',
      newBranch: 'Nueva rama',
      branchOffFrom: base => `Nueva rama desde ${base}`,
      switchTo: branch => `Cambiar a ${branch}`,
      switchFailed: branch => `No se pudo cambiar a ${branch}`,
      worktrees: 'Árboles de trabajo'
    }
  },
  updates: {
    stages: {
      idle: 'Preparando…',
      prepare: 'Preparando…',
      fetch: 'Descargando…',
      pull: 'Casi listo…',
      pydeps: 'Finalizando…',
      update: 'Actualizando OpenAmer…',
      rebuild: 'Reconstruyendo la aplicación de escritorio…',
      restart: 'Reiniciando OpenAmer…',
      done: 'Actualización completada',
      manual: 'Actualiza desde tu terminal',
      guiSkew: 'Actualiza la aplicación de escritorio',
      error: 'Actualización en pausa'
    },
    checking: 'Buscando actualizaciones…',
    checkFailedTitle: 'No se pudo comprobar si hay actualizaciones',
    tryAgain: 'Reintentar',
    notAvailableTitle: 'Actualización no disponible',
    unsupportedMessage: 'Esta versión de OpenAmer no puede actualizarse desde dentro de la aplicación.',
    connectionRetry: 'Comprueba tu conexión e inténtalo de nuevo.',
    latestBody: 'Estás usando la última versión.',
    latestBodyBackend: 'El backend ejecuta la última versión.',
    allSetTitle: 'Todo listo',
    availableTitle: 'Nueva actualización disponible',
    availableBody: 'Hay una nueva versión de OpenAmer lista para instalarse.',
    availableTitleBackend: 'Actualización del backend disponible',
    availableBodyBackend: 'Hay una versión más reciente del backend de OpenAmer conectado lista para instalarse.',
    availableBodyNoChangelog:
      'Hay una versión más reciente lista. Las notas de la versión no están disponibles para este tipo de instalación.',
    updateNow: 'Actualizar ahora',
    maybeLater: 'Quizás más tarde',
    moreChanges: count => `+ ${count} cambio más ${count === 1 ? 'cambio' : 'cambios'} incluido.`,
    manualTitle: 'Actualiza desde tu terminal',
    manualBody:
      'Instalaste OpenAmer desde la línea de comandos, así que las actualizaciones también se ejecutan allí. Pega esto en tu terminal:',
    manualPickedUp: 'OpenAmer tomará la nueva versión la próxima vez que lo inicies.',
    guiSkewTitle: 'Actualiza la aplicación de escritorio',
    guiSkewBody:
      'El backend se actualizó, pero este paquete de la aplicación de escritorio no cambió. Actualiza o reinstala la aplicación de escritorio OpenAmer (tu AppImage / .deb / .rpm) para que coincida.',
    copy: 'Copiar',
    copied: 'Copiado',
    done: 'Hecho',
    applyingBody:
      'El actualizador de OpenAmer se abre en su propia ventana y vuelve a abrir OpenAmer automáticamente al terminar. No vuelvas a abrir OpenAmer mientras se actualiza.',
    applyingBodyBackend:
      'El backend remoto está aplicando la actualización y se reiniciará. OpenAmer se reconecta automáticamente cuando vuelva.',
    applyingClose:
      'Esta ventana se cerrará mientras se ejecuta la actualización; luego OpenAmer se vuelve a abrir solo.',
    errorTitle: 'La actualización no terminó',
    errorBody: 'No te preocupes: no se perdió nada. Puedes intentarlo de nuevo ahora.',
    notNow: 'Ahora no',
    applyStatus: {
      preparing: 'Actualizando backend…',
      pulling: 'Backend actualizándose…',
      restarting: 'Reiniciando el backend para cargar la actualización…',
      notAvailable: 'La actualización no está disponible para este backend.',
      failed: 'Falló la actualización del backend.',
      noReturn:
        'El backend no volvió a estar en línea. Puede que la actualización no se haya completado; revisa el host del backend.'
    },
    appErrors: {
      updateLocked:
        'Actualización cancelada: otra ventana de OpenAmer o una terminal que ejecuta openamer mantiene abierta esta instalación. Ciérrala y vuelve a intentarlo.',
      updateFailed:
        'La actualización no se completó. No te preocupes: no se perdió nada. Puedes intentarlo de nuevo ahora.'
    }
  },
  install: {
    stageStates: {
      pending: 'Pendiente',
      running: 'Instalando',
      succeeded: 'Hecho',
      skipped: 'Omitido',
      failed: 'Falló'
    },
    oneTimeTitle: 'OpenAmer necesita una instalación única',
    unsupportedDesc: platform =>
      `La instalación automática en el primer inicio aún no está disponible en ${platform}. Abre Terminal y ejecuta el comando de abajo; luego vuelve a abrir esta app. Los siguientes inicios omitirán este paso.`,
    installCommand: 'Comando de instalación',
    copyCommand: 'Copiar comando',
    viewDocs: 'Ver documentación de instalación',
    installTo: 'Se instalará en',
    retryAfterRun: 'Ya lo ejecuté -- reintentar',
    setupChoiceTitle: 'Configurar OpenAmer Desktop',
    setupChoiceDesc:
      'Conecta esta aplicación a una puerta de enlace de OpenAmer que ya tengas en ejecución, o instala OpenAmer localmente en este equipo.',
    connectExistingTitle: 'Conectar con OpenAmer existente',
    connectExistingShort: 'Conectar uno existente',
    connectExistingDesc:
      'Usa un backend remoto con un token de sesión o inicio de sesión en el navegador. No se iniciará ninguna instalación local.',
    installLocalTitle: 'Instalar OpenAmer localmente',
    installLocalDesc: 'Descarga OpenAmer, crea su entorno de Python y ejecuta el backend en este equipo.',
    localStartUnavailable: 'La instalación local no pudo iniciarse. Reinicia OpenAmer Desktop e inténtalo de nuevo.',
    remoteSetupTitle: 'Conectar con OpenAmer existente',
    remoteSetupDesc:
      'Introduce la URL de tu puerta de enlace. OpenAmer Desktop detectará si necesita un token o inicio de sesión en el navegador.',
    remoteUrlTitle: 'URL de la puerta de enlace',
    remoteUrlDesc: 'Usa la URL base de la puerta de enlace de OpenAmer, incluyendo https:// si es remota.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Detectando la autenticación de la puerta de enlace...',
    probeError: 'No se pudo conectar con esa puerta de enlace de OpenAmer.',
    identityProvider: 'tu proveedor de identidad',
    authTitle: 'Autenticación',
    authNeedsOauth: provider => `Inicia sesión con ${provider} antes de probar esta puerta de enlace.`,
    authSignedIn: 'Inicio de sesión en el navegador completado.',
    connected: 'Conectado',
    signIn: 'Iniciar sesión',
    signInWith: provider => `Iniciar sesión con ${provider}`,
    enterUrlFirst: 'Introduce primero una URL de puerta de enlace.',
    signInIncomplete: 'La ventana de inicio de sesión se cerró antes de completar la autenticación.',
    tokenTitle: 'Token de sesión',
    tokenDesc: 'Pega el token de sesión del archivo .env de la puerta de enlace remota.',
    pasteSessionToken: 'Pega el token de sesión',
    incompleteSignInTest: 'Inicia sesión antes de probar esta puerta de enlace con OAuth.',
    incompleteTokenTest: 'Introduce un token de sesión antes de probar esta puerta de enlace.',
    testConnection: 'Probar conexión',
    testSucceeded: (baseUrl, version) => `Conectado a ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Aplicar y reconectar',
    backToSetup: 'Atrás',
    failedTitle: 'La instalación falló',
    settingUpTitle: 'Configurando OpenAmer Agent',
    finishingTitle: 'Finalizando',
    failedDesc:
      'Uno de los pasos de instalación falló. En Windows, esto puede ocurrir si otra instancia de OpenAmer CLI o de escritorio está en ejecución. Detén cualquier instancia de OpenAmer en ejecución y vuelve a intentarlo. Consulta los detalles a continuación o el registro de la aplicación de escritorio para ver la transcripción completa.',
    activeDesc:
      'Esta es una configuración única. El instalador de OpenAmer está descargando dependencias y configurando tu equipo. Los lanzamientos posteriores omitirán este paso.',
    progress: (completed, total) => `${completed} de ${total} pasos completados`,
    currentStage: stage => ` -- ahora: ${stage}`,
    fetchingManifest: 'Obteniendo el manifiesto del instalador...',
    error: 'Error',
    hideOutput: 'Ocultar salida del instalador',
    showOutput: 'Mostrar salida del instalador',
    lines: count => `${count} ${count === 1 ? 'línea' : 'líneas'}`,
    noOutput: 'Aún no hay salida.',
    cancelling: 'Cancelando...',
    cancelInstall: 'Cancelar instalación',
    transcriptSaved: 'Transcripción completa guardada en',
    copiedOutput: '¡Copiado!',
    copyOutput: 'Copiar salida',
    reloadRetry: 'Recargar y reintentar'
  },
  onboarding: {
    headerTitle: 'Vamos a configurar OpenAmer Agent',
    headerDesc: 'Conecta un proveedor de modelos para empezar a chatear. La mayoría de las opciones requieren un clic.',
    preparingInstall: 'OpenAmer está terminando la instalación. Suele tardar menos de un minuto la primera vez.',
    starting: 'Iniciando OpenAmer…',
    lookingUpProviders: 'Buscando proveedores...',
    collapse: 'Contraer',
    otherProviders: 'Otros proveedores',
    haveApiKey: 'Tengo una clave de API',
    chooseLater: 'Elegiré un proveedor más tarde',
    recommended: 'Recomendado',
    connected: 'Conectado',
    featuredPitch: 'Una suscripción, más de 300 modelos de vanguardia — la forma recomendada de ejecutar OpenAmer',
    fireworksPitch: 'API directa de modelos — modelos de vanguardia alojados en Fireworks',
    openRouterPitch: 'Una clave, cientos de modelos — una buena opción predeterminada',
    apiKeyOptions: {
      fireworks: {
        short: 'API directa de modelos',
        description: 'Acceso directo a modelos alojados por Fireworks AI.'
      },
      openrouter: {
        short: 'una clave, muchos modelos',
        description:
          'Aloja cientos de modelos con una sola clave. Buena opción predeterminada para instalaciones nuevas.'
      },
      openai: {
        short: 'Modelos de clase GPT',
        description: 'Acceso directo a los modelos de OpenAI.'
      },
      gemini: {
        short: 'Modelos Gemini',
        description: 'Acceso directo a los modelos Gemini de Google.'
      },
      xai: {
        short: 'Modelos Grok',
        description: 'Acceso directo a los modelos xAI Grok.'
      },
      local: {
        short: 'autoalojado',
        description:
          'Apunta OpenAmer a un endpoint local o autoalojado compatible con OpenAI (vLLM, llama.cpp, Ollama, etc.).'
      }
    },
    backToSignIn: 'Volver a iniciar sesión',
    getKey: 'Obtener una clave',
    replaceCurrent: 'Reemplazar el valor actual',
    pasteApiKey: 'Pegar clave de API',
    localApiKeyPlaceholder: 'Clave de API (opcional — solo si tu endpoint la requiere)',
    couldNotSave: 'No se pudo guardar la credencial.',
    connecting: 'Conectando',
    update: 'Actualizar',
    flowSubtitles: {
      pkce: 'Abre tu navegador para iniciar sesión y luego continúa aquí',
      device_code: 'Abre una página de verificación en tu navegador — OpenAmer se conecta automáticamente',
      external: 'Inicia sesión una vez en tu terminal y luego vuelve al chat'
    },
    startingSignIn: provider => `Iniciando sesión para ${provider}...`,
    verifyingCode: provider => `Verificando tu código con ${provider}...`,
    connectedProvider: provider => `${provider} conectado`,
    connectedPicking: provider => `${provider} conectado. Eligiendo un modelo predeterminado...`,
    signInFailed: 'No se pudo iniciar sesión. Inténtalo de nuevo.',
    pickDifferentProvider: 'Elige otro proveedor',
    signInWith: provider => `Iniciar sesión con ${provider}`,
    openedBrowser: provider => `Abrimos ${provider} en tu navegador.`,
    authorizeThere: 'Autoriza OpenAmer allí.',
    copyAuthCode: 'Copia el código de autorización y pégalo abajo.',
    pasteAuthCode: 'Pegar código de autorización',
    reopenAuthPage: 'Volver a abrir la página de autorización',
    autoBrowser: provider =>
      `Abrimos ${provider} en tu navegador. Autoriza OpenAmer allí y te conectarás automáticamente: no hay nada que copiar ni pegar.`,
    reopenSignInPage: 'Volver a abrir la página de inicio de sesión',
    waitingAuthorize: 'Esperando tu autorización...',
    externalPending: provider =>
      `${provider} inicia sesión mediante su propia CLI. Ejecuta este comando en una terminal, luego vuelve y elige "He iniciado sesión":`,
    signedIn: 'He iniciado sesión',
    deviceCodeOpened: provider => `Abrimos ${provider} en tu navegador. Introduce este código allí:`,
    reopenVerification: 'Volver a abrir la página de verificación',
    copy: 'Copiar',
    defaultModel: 'Modelo predeterminado',
    freeTier: 'Nivel gratuito',
    pro: 'Pro',
    free: 'Gratis',
    price: (input, output) => `${input} de entrada / ${output} de salida por Mtok`,
    change: 'Cambiar',
    startChatting: 'Comenzar',
    docs: provider => `Documentación de ${provider}`
  },
  modelPicker: {
    title: 'Cambiar de modelo',
    current: 'actual:',
    unknown: '(desconocido)',
    search: 'Filtrar proveedores y modelos...',
    noModels: 'No se encontraron modelos.',
    addProvider: 'Agregar proveedor',
    loadFailed: 'No se pudieron cargar los modelos',
    noAuthenticatedProviders: 'No hay proveedores autenticados.',
    pro: 'Pro',
    proNeedsSubscription: 'Los modelos Pro requieren una suscripción de pago a OpenAmer.',
    free: 'Gratis',
    freeTier: 'Plan gratuito',
    priceTitle: 'Precio de entrada / salida por millón de tokens',
    wasPrice: 'estaba'
  },
  modelVisibility: {
    title: 'Modelos',
    search: 'Buscar modelos',
    noAuthenticatedProviders: 'No hay proveedores autenticados.',
    addProvider: 'Añadir proveedor…'
  },
  shell: {
    windowControls: 'Controles de ventana',
    paneControls: 'Controles de panel',
    appControls: 'Controles de la aplicación',
    modelMenu: {
      search: 'Buscar modelos',
      noModels: 'No se encontraron modelos',
      editModels: 'Editar modelos…',
      refreshModels: 'Actualizar modelos',
      fast: 'Rápido'
    },
    modelOptions: {
      noOptions: 'No hay opciones para este modelo',
      options: 'Opciones',
      thinking: 'Pensamiento',
      fast: 'Rápido',
      effort: 'Esfuerzo',
      minimal: 'Mínimo',
      low: 'Bajo',
      medium: 'Medio',
      high: 'Alto',
      xhigh: 'Extra alto',
      max: 'Máximo',
      ultra: 'Ultra',
      updateFailed: 'Error al actualizar la opción del modelo',
      fastFailed: 'Error al actualizar el modo rápido'
    },
    gatewayMenu: {
      gateway: 'Puerta de enlace',
      connected: 'Conectado',
      connecting: 'Conectando',
      offline: 'Desconectado',
      inferenceReady: 'Inferencia lista',
      inferenceNotReady: 'Inferencia no lista',
      checkingInference: 'Comprobando inferencia',
      disconnected: 'Desconectado',
      openSystem: 'Abrir panel del sistema',
      connection: label => `Conexión: ${label}`,
      recentActivity: 'Actividad reciente',
      viewAllLogs: 'Ver todos los registros →',
      messagingPlatforms: 'Plataformas de mensajería'
    },
    approvalMode: {
      title: 'Modo de aprobación',
      ariaLabel: mode => `Modo de aprobación: ${mode}`,
      manual: 'Manual',
      manualDescription: 'Preguntar antes de acciones que requieran aprobación',
      smart: 'Inteligente',
      smartDescription: 'Evaluar acciones automáticamente y preguntar cuando sea necesario',
      off: 'Desactivado',
      offDescription: 'Ejecutar sin solicitudes de aprobación'
    },
    statusbar: {
      unknown: 'desconocido',
      restart: 'reiniciar',
      update: 'actualizar',
      updateInProgress: 'Actualización en curso',
      commitsBehind: (count, branch) =>
        `${count} commit ${count === 1 ? 'confirmación' : 'confirmaciones'} detrás de ${branch}`,
      desktopVersion: version => `OpenAmer Desktop v${version}`,
      backendVersion: version => `Servidor v${version}`,
      clientLabel: version => `cliente v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Remoto: ${host}`,
      connectionCloud: host => `Nube: ${host}`,
      connectionCloudTooltip: host => `Conectado a OpenAmer Cloud en ${host} · haz clic para gestionar`,
      connectionSshTooltip: host => `Conectado por SSH a ${host} · haz clic para gestionar`,
      connectionRemoteTooltip: host => `Conectado al servidor remoto ${host} · haz clic para gestionar`,
      backendLabel: version => `servidor v${version}`,
      commit: sha => `confirmación ${sha}`,
      branch: branch => `rama ${branch}`,
      closeCommandCenter: 'Cerrar Centro de comandos',
      openCommandCenter: 'Abrir Centro de comandos',
      showTerminal: 'Mostrar terminal',
      hideTerminal: 'Ocultar terminal',
      gateway: 'Puerta de enlace',
      gatewayReady: 'listo',
      gatewayNeedsSetup: 'requiere configuración',
      gatewayChecking: 'comprobando',
      gatewayConnecting: 'conectando',
      gatewayOffline: 'desconectado',
      gatewayRestarting: 'reiniciando…',
      gatewayTitle: 'Estado de la puerta de enlace de inferencia de OpenAmer',
      agents: 'Agentes',
      closeAgents: 'Cerrar agentes',
      openAgents: 'Abrir agentes',
      subagents: count => `${count} ${count === 1 ? 'subagente' : 'subagentes'}`,
      failed: count => `${count} fallidos`,
      running: count => `${count} en ejecución`,
      cron: 'Cron',
      openCron: 'Abrir tareas cron',
      webhooks: 'Webhooks',
      openWebhooks: 'Abrir webhooks',
      starmap: 'Grafo de memoria',
      openStarmap: 'Abrir grafo de memoria',
      turnRunning: 'En ejecución',
      currentTurnElapsed: 'Tiempo transcurrido del turno actual',
      contextUsage: 'Uso de contexto',
      contextUsagePanel: {
        categories: {
          conversation: 'Conversación',
          mcp: 'MCP',
          memory: 'Memoria',
          rules: 'Reglas',
          skills: 'Habilidades',
          subagent_definitions: 'Definiciones de subagentes',
          system_prompt: 'Instrucción del sistema',
          tool_definitions: 'Definiciones de herramientas'
        },
        empty: 'Aún no hay datos de contexto',
        loading: 'Cargando desglose…',
        percentFull: percent => `${percent}% Lleno`,
        title: 'Uso del contexto',
        tokenSummary: (used, max) => `${used} / ${max} tokens`
      },
      openContextUsage: 'Abrir desglose del uso del contexto',
      session: 'Sesión',
      runtimeSessionElapsed: 'Tiempo transcurrido de la sesión de ejecución',
      yoloOn:
        'YOLO activado — aprobación automática de comandos peligrosos. Haz clic para desactivar. Shift+click alterna globalmente',
      yoloOff:
        'YOLO desactivado — haz clic para aprobar automáticamente comandos peligrosos. Shift+click alterna globalmente',
      modelNone: 'ninguno',
      noModel: 'sin modelo',
      switchModel: 'Cambiar modelo',
      openModelPicker: 'Abrir selector de modelo',
      modelPinned: 'fijado por ti; los chats nuevos usan esto en lugar del predeterminado de Ajustes',
      modelTitle: (provider, model) => `Modelo · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Barra lateral derecha',
    panelsAria: 'Paneles de la barra lateral derecha',
    files: 'Sistema de archivos',
    terminal: 'Terminal',
    noFolderSelected: 'Ninguna carpeta seleccionada',
    changeCwdTitle: 'Cambiar directorio de trabajo',
    remotePickerTitle: 'Elegir carpeta remota',
    remotePickerDescription: 'Explora las carpetas del backend conectado.',
    remotePickerSelect: 'Seleccionar carpeta',
    folderTip: cwd => `${cwd} — haz clic para cambiar de carpeta`,
    openFolder: 'Abrir carpeta',
    refreshTree: 'Actualizar árbol',
    collapseAll: 'Contraer todas las carpetas',
    previewUnavailable: 'Vista previa no disponible',
    couldNotPreview: path => `No se pudo previsualizar ${path}`,
    noProjectTitle: 'Sin proyecto',
    noProjectBody: 'Abre un proyecto para explorar sus archivos y revisar los cambios.',
    noProjectOpen: 'No hay proyecto abierto',
    noDiffs: 'Sin diferencias',
    unreadableTitle: 'Ilegible',
    unreadableBody: error => `No se pudo leer esta carpeta (${error}).`,
    emptyTitle: 'Vacía',
    emptyBody: 'Esta carpeta está vacía.',
    treeErrorTitle: 'Error del árbol',
    treeErrorBody: 'El árbol de archivos encontró un error al mostrar esta carpeta.',
    tryAgain: 'Reintentar',
    loadingTree: 'Cargando árbol de archivos',
    loadingFiles: 'Cargando archivos',
    terminalHide: 'Ocultar terminal',
    terminalsAria: 'Terminales',
    terminalNew: 'Nueva terminal',
    terminalCloseOthers: 'Cerrar otras',
    terminalCloseAll: 'Cerrar todas',
    addToChat: 'Añadir al chat'
  },
  preview: {
    tab: 'Vista previa',
    closeTab: label => `Cerrar ${label}`,
    closeOthers: 'Cerrar otras',
    closeToRight: 'Cerrar a la derecha',
    closeAll: 'Cerrar todas',
    closePane: 'Cerrar panel de vista previa',
    loading: 'Cargando vista previa',
    unavailable: 'Vista previa no disponible',
    opening: 'Abriendo...',
    hide: 'Ocultar',
    openPreview: 'Abrir vista previa',
    openInBrowser: 'Abrir en el navegador',
    linkHint: '⌘/Ctrl-clic para el panel de vista previa',
    sourceLineTitle: 'Clic para seleccionar · Mayús-clic para ampliar · arrastrar al compositor',
    source: 'FUENTE',
    renderedPreview: 'VISTA PREVIA',
    diff: 'DIFERENCIAS',
    unknownSize: 'tamaño desconocido',
    binaryTitle: 'Parece un archivo binario',
    binaryBody: label => `La vista previa de ${label} puede mostrar texto ilegible.`,
    largeTitle: 'Este archivo es grande',
    largeBody: (label, size) => `${label} mide ${size}. OpenAmer solo mostrará los primeros 512 KB.`,
    previewAnyway: 'Previsualizar de todos modos',
    truncated: 'Mostrando los primeros 512 KB.',
    noInlineTitle: 'Sin vista previa integrada',
    noInlineBody: mimeType => `${mimeType || 'This file type'} aún se puede adjuntar como contexto.`,
    edit: 'Editar',
    editing: 'Editando',
    unsavedChanges: 'Cambios sin guardar',
    saveFailed: message => `No se pudo guardar: ${message}`,
    diskChangedTitle: 'El archivo cambió en el disco',
    diskChangedBody:
      'Este archivo cambió desde que lo abriste. ¿Sobrescribirlo con tu versión o descartar tus cambios y volver a cargarlo?',
    overwrite: 'Sobrescribir',
    discardReload: 'Descartar y recargar',
    console: {
      deselect: 'Deseleccionar entrada',
      select: 'Seleccionar entrada',
      copyFailed: 'No se pudo copiar la salida de la consola',
      copyEntry: 'Copiar esta entrada',
      sendEntry: 'Enviar esta entrada al chat',
      messages: count => `${count} mensajes de consola`,
      resize: 'Redimensionar consola de vista previa',
      title: 'Consola de vista previa',
      selected: count => `${count} seleccionados`,
      sendToChat: 'Enviar al chat',
      copySelected: 'Copiar selección al portapapeles',
      copyAll: 'Copiar todo al portapapeles',
      copy: 'Copiar',
      clear: 'Limpiar',
      empty: 'Aún no hay mensajes de consola.',
      promptHeader: 'Consola de vista previa:',
      sentTitle: 'Enviado al chat',
      sentMessage: count => `${count} entrada de registro ${count === 1 ? 'y' : 'ies'} añadida al compositor`
    },
    web: {
      appFailedToBoot: 'La app de vista previa no pudo iniciarse',
      serverNotFound: 'Servidor no encontrado',
      failedToLoad: 'No se pudo cargar la vista previa',
      tryAgain: 'Reintentar',
      restarting: 'OpenAmer se está reiniciando...',
      askRestart: 'Pide a OpenAmer que reinicie el servidor',
      lookingRestart: taskId => `OpenAmer está buscando un servidor de vista previa para reiniciar (${taskId})`,
      restartingTitle: 'Reiniciando el servidor de vista previa',
      restartingMessage:
        'OpenAmer está trabajando en segundo plano. Sigue la consola de vista previa para ver el progreso.',
      startRestartFailed: message => `No se pudo iniciar el reinicio del servidor: ${message}`,
      restartFailed: 'Error al reiniciar el servidor',
      hideConsole: 'Ocultar consola de vista previa',
      showConsole: 'Mostrar consola de vista previa',
      hideDevTools: 'Ocultar herramientas de desarrollo de la vista previa',
      openDevTools: 'Abrir herramientas de desarrollo de la vista previa',
      finishedRestarting: message =>
        `OpenAmer terminó de reiniciar el servidor de vista previa${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Error al reiniciar el servidor: ${message}`,
      unknownError: 'error desconocido',
      restartedTitle: 'Servidor de vista previa reiniciado',
      reloadingNow: 'Recargando la vista previa ahora.',
      restartFailedTitle: 'Error al reiniciar la vista previa',
      restartFailedMessage: 'OpenAmer no pudo reiniciar el servidor.',
      stillWorking:
        'OpenAmer sigue trabajando, pero aún no ha llegado el resultado del reinicio. Puede que el comando del servidor se esté ejecutando en primer plano.',
      workspaceReloading: 'El espacio de trabajo cambió, recargando la vista previa',
      fileChanged: url => `Archivo cambiado, recargando la vista previa: ${url}`,
      filesChanged: (count, url) => `${count} cambios de archivo, recargando la vista previa: ${url}`,
      watchFailed: message => `No se pudo vigilar el archivo de vista previa: ${message}`,
      moduleMimeDescription:
        'Los scripts de módulo se sirven con un tipo MIME incorrecto. Normalmente esto significa que un servidor de archivos estáticos sirve una app de Vite/React en lugar del servidor de desarrollo del proyecto.',
      loadFailedConsole: (code, message) => `Error de carga${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'No se pudo acceder a la página de vista previa.',
      openTarget: url => `Abrir ${url}`,
      fallbackTitle: 'Vista previa'
    }
  },
  zones: {
    showHeader: 'Mostrar encabezado',
    hideHeader: 'Ocultar encabezado',
    minimize: 'Minimizar',
    restore: 'Restaurar',
    closeRunningTitle: '¿Cerrar la pestaña en ejecución?',
    closeRunningBody:
      'Este chat sigue trabajando (o espera tu respuesta). Cerrar la pestaña lo oculta: la sesión conserva su progreso y se puede reabrir desde la barra lateral.',
    closeRunningConfirm: 'Cerrar pestaña',
    closeOthers: 'Cerrar las demás',
    closeToRight: 'Cerrar a la derecha',
    closeAll: 'Cerrar todas',
    newSessionTab: 'Nueva pestaña de sesión',
    split: dir => `Dividir ${dir}`,
    move: dir => `Mover ${dir}`,
    dirUp: 'arriba',
    dirDown: 'abajo',
    dirLeft: 'izquierda',
    dirRight: 'derecha',
    pluginDisabled: pluginId => `Complemento "${pluginId}" deshabilitado`,
    pluginDisabledBody: 'Vuelve a activarlo en Ajustes → Complementos para recuperar el panel.',
    missingPane: paneId => `panel faltante: ${paneId}`,
    editTitle: 'Diseños',
    editHint: 'Elige un diseño o arrastra paneles entre zonas. Haz clic derecho en una zona para dividirla.',
    reset: 'Restablecer',
    templates: 'Plantillas',
    custom: 'Personalizado',
    newGridLayout: 'Nuevo diseño de cuadrícula',
    saveCurrentAs: 'Guardar la disposición actual como plantilla',
    nameLayoutPlaceholder: 'Nombrar este diseño…',
    deletePreset: name => `Eliminar ${name}`,
    zoneEditorTitle: 'Editor de zonas',
    editorHintPre: 'clic para dividir · ',
    editorHintPost:
      ' invierte la línea · arrastra entre zonas para fusionar · arrastra los bordes compartidos para redimensionar',
    templateColumns: 'Columnas',
    templateRows: 'Filas',
    templateGrid: 'Cuadrícula',
    templatePriority: 'Prioridad',
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Fusionar ${count} zonas`,
    customZoneName: count => `Personalizado de ${count} zonas`,
    layoutNamePlaceholder: fallback => `Nombre del diseño (${fallback})`,
    saveApply: 'Guardar y aplicar',
    notExpressible: 'esta disposición se entrelaza (molinillo) — aún no se puede expresar como divisiones anidadas',
    zoneCount: count => `${count} zonas`
  },
  assistant: {
    thread: {
      loadingSession: 'Cargando sesión',
      showEarlier: 'Mostrar mensajes anteriores',
      loadingResponse: 'OpenAmer está cargando una respuesta',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Pensando',
      today: time => `Hoy, ${time}`,
      yesterday: time => `Ayer, ${time}`,
      copy: 'Copiar',
      refresh: 'Actualizar',
      moreActions: 'Más acciones',
      branchNewChat: 'Crear rama en nuevo chat',
      dismissError: 'Descartar error',
      readAloudFailed: 'Error al leer en voz alta',
      preparingAudio: 'Preparando audio...',
      stopReading: 'Detener lectura',
      readAloud: 'Leer en voz alta',
      editMessage: 'Editar mensaje',
      expandMessage: 'Expandir mensaje',
      scrollToBottom: 'Ir al final',
      stop: 'Detener',
      restorePrevious: 'Restaurar punto de control anterior',
      restoreCheckpoint: 'Restaurar punto de control',
      restoreFromHere: 'Restaurar punto de control — volver a ejecutar desde este prompt',
      restoreTitle: '¿Restaurar a este punto de control?',
      restoreBody:
        'Todo lo que sigue a este mensaje se elimina de la conversación y el mensaje se vuelve a ejecutar desde aquí.',
      restoreConfirm: 'Restaurar y volver a ejecutar',
      restoreNext: 'Restaurar siguiente punto de control',
      goForward: 'Avanzar',
      sendEdited: 'Enviar mensaje editado',
      attachingFile: 'Adjuntando…'
    },
    approval: {
      gatewayDisconnected: 'La pasarela de OpenAmer no está conectada',
      sendFailed: 'No se pudo enviar la respuesta de aprobación',
      run: 'Ejecutar',
      command: 'Comando',
      moreOptions: 'Más opciones de aprobación',
      allowSession: 'Permitir en esta sesión',
      alwaysAllowMenu: 'Permitir siempre…',
      jumpToApproval: 'Se necesita aprobación',
      reject: 'Rechazar',
      alwaysTitle: '¿Permitir siempre este comando?',
      alwaysDescription: pattern =>
        `Esto añade el patrón «${pattern}» a tu lista de permitidos permanente (~/.openamer/config.yaml). OpenAmer no volverá a preguntar por comandos como este, ni en esta sesión ni en futuras.`,
      alwaysAllow: 'Permitir siempre'
    },
    clarify: {
      notReady: 'La solicitud de aclaración aún no está lista',
      gatewayDisconnected: 'La pasarela de OpenAmer no está conectada',
      sendFailed: 'No se pudo enviar la respuesta de aclaración',
      loadingQuestion: 'Cargando pregunta…',
      other: 'Otro (escribe tu respuesta)',
      placeholder: 'Escribe tu respuesta…',
      skip: 'Omitir',
      skipped: 'Omitido',
      continueLabel: 'Continuar',
      lateAnswer: (question, choice) => `Re: "${question}" — mi respuesta: ${choice}`,
      lateAnswerTip: 'Redactar esta respuesta como mensaje de seguimiento',
      lateAnswerHint: 'Este prompt ya no está en espera. Elige una opción para redactarlo como mensaje de seguimiento.'
    },
    tool: {
      code: 'Código',
      copyCode: 'Copiar código',
      renderingImage: 'Renderizando imagen',
      copyOutput: 'Copiar salida',
      copyCommand: 'Copiar comando',
      copyContent: 'Copiar contenido',
      copyUrl: 'Copiar URL',
      copyResults: 'Copiar resultados',
      copyQuery: 'Copiar consulta',
      copyFile: 'Copiar archivo',
      copyPath: 'Copiar ruta',
      outputAlt: 'Salida de la herramienta',
      rawResponse: 'Respuesta en bruto',
      copyActivity: 'Copiar actividad',
      recoveredOne: 'Recuperado tras 1 paso fallido',
      recoveredMany: count => `Recuperado tras ${count} pasos fallidos`,
      failedOne: '1 paso fallido',
      failedMany: count => `${count} pasos fallidos`,
      statusRunning: 'En ejecución',
      statusError: 'Error',
      statusRecovered: 'Recuperado',
      statusDone: 'Listo',
      actions: {
        read: 'Leído',
        reading: 'Leyendo',
        opened: 'Abierto',
        opening: 'Abriendo',
        failedToOpen: 'Error al abrir',
        searched: 'Buscado',
        searching: 'Buscando',
        ran: 'Ejecutado',
        running: 'Ejecutando',
        ranCode: 'Código ejecutado',
        runningCode: 'Ejecutando script'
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
        runningPrefixedTool: (prefix, action) => `Ejecutando ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Ejecutando ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Elemento de página clicado',
          pending: 'Haciendo clic en elemento de página',
          pendingAction: 'Haciendo clic'
        },
        browser_fill: {
          done: 'Campo de formulario completado',
          pending: 'Completando campo de formulario',
          pendingAction: 'Completando'
        },
        browser_navigate: {
          done: 'Página abierta',
          pending: 'Abriendo página',
          pendingAction: 'Abriendo'
        },
        browser_snapshot: {
          done: 'Instantánea de página capturada',
          pending: 'Capturando instantánea de página',
          pendingAction: 'Capturando'
        },
        browser_take_screenshot: {
          done: 'Captura de pantalla tomada',
          pending: 'Tomando captura de pantalla',
          pendingAction: 'Capturando'
        },
        browser_type: {
          done: 'Escrito en la página',
          pending: 'Escribiendo en la página',
          pendingAction: 'Escribiendo'
        },
        clarify: {
          done: 'Pregunta realizada',
          pending: 'Haciendo una pregunta',
          pendingAction: 'Preguntando'
        },
        cronjob: {
          done: 'Tarea cron',
          pending: 'Programando tarea cron',
          pendingAction: 'Programando'
        },
        edit_file: {
          done: 'Archivo editado',
          pending: 'Editando archivo',
          pendingAction: 'Editando'
        },
        execute_code: {
          done: 'Código ejecutado',
          pending: 'Programando',
          pendingAction: 'Programando'
        },
        image_generate: {
          done: 'Imagen generada',
          pending: 'Generando imagen',
          pendingAction: 'Generando'
        },
        list_files: {
          done: 'Archivos listados',
          pending: 'Listando archivos',
          pendingAction: 'Listando'
        },
        patch: {
          done: 'Archivo parcheado',
          pending: 'Parcheando archivo',
          pendingAction: 'Parcheando'
        },
        read_file: {
          done: 'Archivo leído',
          pending: 'Leyendo archivo',
          pendingAction: 'Leyendo'
        },
        search_files: {
          done: 'Archivos buscados',
          pending: 'Buscando archivos',
          pendingAction: 'Buscando'
        },
        session_search_recall: {
          done: 'Historial de sesión buscado',
          pending: 'Buscando historial de sesión',
          pendingAction: 'Buscando'
        },
        terminal: {
          done: 'Comando ejecutado',
          pending: 'Ejecutando comando',
          pendingAction: 'Ejecutando'
        },
        todo: {
          done: 'Tareas actualizadas',
          pending: 'Actualizando tareas',
          pendingAction: 'Actualizando'
        },
        vision_analyze: {
          done: 'Imagen analizada',
          pending: 'Analizando imagen',
          pendingAction: 'Analizando'
        },
        web_extract: {
          done: 'Página web leída',
          pending: 'Leyendo página web',
          pendingAction: 'Leyendo'
        },
        web_search: {
          done: 'Búsqueda web realizada',
          pending: 'Buscando en la web',
          pendingAction: 'Buscando'
        },
        write_file: {
          done: 'Archivo editado',
          pending: 'Editando archivo',
          pendingAction: 'Editando'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'La puerta de enlace de OpenAmer no está conectada',
    sudoSendFailed: 'No se pudo enviar la contraseña de sudo',
    secretSendFailed: 'No se pudo enviar el secreto',
    sudoTitle: 'Contraseña de administrador',
    sudoDesc:
      'OpenAmer necesita su contraseña de sudo para ejecutar un comando privilegiado. Solo se envía a su agente local.',
    sudoPlaceholder: 'contraseña de sudo',
    secretTitle: 'Se requiere secreto',
    secretDesc: 'OpenAmer necesita una credencial para continuar.',
    secretPlaceholder: 'valor del secreto'
  },
  desktop: {
    audioReadFailed: 'No se pudo leer el audio grabado',
    sessionUnavailable: 'Sesión no disponible',
    createSessionFailed: 'No se pudo crear una sesión nueva',
    promptFailed: 'Error en el prompt',
    providerCredentialRequired: 'Añada una credencial de proveedor antes de enviar su primer mensaje.',
    emptySlashCommand: 'comando de barra vacío',
    desktopCommands: 'Comandos de escritorio',
    skillCommandsAvailable: count => `${count} comandos de habilidad disponibles.`,
    warningLine: message => `advertencia: ${message}`,
    yoloArmed: 'YOLO activado para este chat',
    yoloOff: 'YOLO desactivado',
    yoloSystem: active => `YOLO ${active ? 'activado' : 'desactivado'} para esta sesión`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'No se pudo cambiar YOLO',
    profileStatus: current =>
      `Perfil: ${current}. Usa /profile <name> o el selector "Nueva sesión" para iniciar un chat en otro perfil.`,
    unknownProfile: 'Perfil desconocido',
    noProfileNamed: (target, available) => `No hay ningún perfil llamado "${target}". Disponibles: ${available}`,
    newChatsProfile: name => `Los chats nuevos usarán el perfil ${name}.`,
    setProfileFailed: 'No se pudo establecer el perfil',
    sttDisabled: 'La conversión de voz a texto está desactivada en los ajustes.',
    stopFailed: 'No se pudo detener',
    regenerateFailed: 'No se pudo regenerar',
    editFailed: 'No se pudo editar',
    resumeFailed: 'No se pudo reanudar',
    resumeStrandedTitle: 'No se pudo cargar esta sesión',
    resumeStrandedBody:
      'La conexión con esta sesión falló y los reintentos automáticos se agotaron. Comprueba que la puerta de enlace esté en ejecución y vuelve a intentarlo.',
    resumeRetry: 'Reintentar',
    nothingToBranch: 'Nada que bifurcar',
    branchNeedsChat: 'Inicia o reanuda un chat antes de bifurcar.',
    sessionBusy: 'Sesión ocupada',
    branchStopCurrent: 'Detén el turno actual antes de bifurcar este chat.',
    branchNoText: 'Este mensaje no tiene texto para bifurcar.',
    branchTitle: n => `Borrador: Rama #${n}`,
    branchFailed: 'Error al bifurcar',
    deleteFailed: 'Error al eliminar',
    archived: 'Archivado',
    archiveFailed: 'Error al archivar',
    cwdChangeFailed: 'Error al cambiar el directorio de trabajo',
    cwdStagedTitle: 'Directorio de trabajo preparado',
    cwdStagedMessage:
      'Reinicia el backend de escritorio para aplicar los cambios de directorio de trabajo a esta sesión activa.',
    modelSwitchFailed: 'Error al cambiar de modelo',
    sessionExported: 'Sesión exportada',
    sessionExportFailed: 'No se pudo exportar la sesión',
    imageSaved: 'Imagen guardada',
    downloadStarted: 'Descarga iniciada',
    restartToUseSaveImage: 'Reinicia OpenAmer Desktop para usar Guardar imagen.',
    restartToSaveImages: 'Reinicia OpenAmer Desktop para guardar imágenes',
    imageDownloadFailed: 'Error al descargar la imagen',
    openImage: 'Abrir imagen',
    downloadImage: 'Descargar imagen',
    savingImage: 'Guardando imagen',
    imagePreviewFailed: 'Error al previsualizar la imagen',
    imageAttach: 'Adjuntar imagen',
    imageWriteFailed: 'Error al escribir la imagen en el disco.',
    imageAttachFailed: 'Error al adjuntar la imagen',
    attachImages: 'Adjuntar imágenes',
    clipboard: 'Portapapeles',
    noClipboardImage: 'No se encontró ninguna imagen en el portapapeles',
    clipboardPasteFailed: 'Error al pegar desde el portapapeles',
    dropFiles: 'Suelta archivos',
    handoff: {
      pickPlatform: 'Elige un destino',
      success: platform => `Transferido a ${platform}. Continúa aquí cuando quieras.`,
      systemNote: platform => `↻ Transferido a ${platform} — continúa aquí cuando quieras.`,
      failed: error => `Error en la transferencia: ${error}`,
      timedOut: 'Se agotó el tiempo de espera para el gateway. ¿Se está ejecutando `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'Algo salió mal',
    boundaryTitle: 'Algo falló en la interfaz',
    boundaryDesc: 'La vista tuvo un error inesperado. Tus chats y ajustes están a salvo.',
    reloadWindow: 'Recargar ventana',
    openLogs: 'Abrir registros'
  },
  ui: {
    search: {
      clear: 'Borrar búsqueda'
    },
    pagination: {
      label: 'paginación',
      previous: 'Anterior',
      previousAria: 'Ir a la página anterior',
      next: 'Siguiente',
      nextAria: 'Ir a la página siguiente'
    },
    sidebar: {
      title: 'Barra lateral',
      description: 'Muestra la barra lateral móvil.',
      toggle: 'Alternar barra lateral'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent está listo.',
          '¿Qué vamos a construir hoy?',
          'Empieza desde cualquier lugar.',
          'Tu espacio de trabajo, a un prompt de distancia.',
          'Listo cuando tú lo estés.'
        ],
        bodies: [
          'Haz una pregunta, pega un error o indícame un repo. Puedo leer código, ejecutar herramientas y ayudarte a lanzar.',
          'Describe la tarea con tus propias palabras. Elegiré las herramientas adecuadas, explicaré mi plan y consultaré antes de pasos riesgosos.',
          'Suelta una ruta de archivo, un traceback o una idea general. Investigaré, sugeriré los siguientes pasos y mantendré todo reversible.',
          'Busca en el repo, edita archivos, ejecuta pruebas, abre PRs. Dime el objetivo y yo me encargaré de las partes mecánicas.',
          'Escribe una tarea, pregunta o fragmento. Recuerdo la sesión, cito mis fuentes y me detengo a preguntar cuando no estoy seguro.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ ¿en qué estamos hackeando?',
          '*se estira* listo para programar, nya',
          'mrrp! nueva sesión abierta',
          'cola arriba, garras guardadas',
          'nyaaa~ OpenAmer reportándose'
        ],
        bodies: [
          'pega un archivo, ara un bug o lánzame un repo. saltaré sobre las pruebas fallidas y dejaré diffs limpios, nyan~',
          'describe la tarea. parchearé, probaré y ronronearé sobre tu PR. ¡cuidado, muerdo las importaciones no utilizadas!',
          'dame un objetivo y lo perseguiré por todo el código. lecturas, ediciones, ejecuciones, todo con la cola inquieta.',
          'pega un error o un plan. depuro como cazo: silenciosamente, a fondo y con algún zoomie ocasional.',
          'di la palabra y leeré tus archivos, ejecutaré tus pruebas y me acurrucaré en tu rama con un commit ordenado.'
        ]
      },
      concise: {
        headlines: ['Listo.', 'Esperando entrada', 'Ir.', 'En espera', 'Tu turno'],
        bodies: [
          'Describe la tarea. Yo lo haré.',
          'Pega código, errores o un objetivo. Respuestas cortas, ediciones rápidas.',
          'Pregunta. Leeré archivos, ejecutaré pruebas, enviaré parches. Sin relleno.',
          'Una línea es suficiente. Me expandiré solo cuando sea importante.',
          'Comando, pregunta o ruta de archivo. Yo me encargo del resto.'
        ]
      },
      creative: {
        headlines: [
          'Un repo vacío, un cursor esperando',
          'Lienzo fresco, compilador caliente',
          'Hagamos algo',
          'Archivo nuevo, nuevas posibilidades',
          'La musa ha sido parcheada'
        ],
        bodies: [
          '¿Qué construiremos? Pega una idea, una función a medio romper o un sueño. Le daré forma.',
          'Dame una chispa: una funcionalidad, una refactorización, un prototipo salvaje, y lo convertiré en código ejecutable.',
          'Describe aquello que aún no existe. Reuniré pruebas, archivos y APIs en un borrador funcional.',
          'Trae una intención, no una especificación. Podemos prototipar rápido, refinar después y reescribir el mundo en los márgenes.',
          'Dime qué estás persiguiendo. Mezclaré ejemplos, adaptaré fragmentos y dejaré un commit ordenado.'
        ]
      },
      helpful: {
        headlines: [
          'Listo cuando tú lo estés',
          '¿Cómo puedo ayudar hoy?',
          'Empecemos',
          'Dime lo que necesitas',
          'Hola, OpenAmer aquí'
        ],
        bodies: [
          'Pídele que abra un repositorio, ejecute pruebas, solucione un error o redacte un PR. Te guiaré paso a paso.',
          'Apunta a un archivo, pega un error o describe lo que estás construyendo. Yo me encargo después.',
          'Prueba: revisa mi diff, ejecuta la suite de pruebas o explica esta función. Pregunta lo que quieras sobre tu código.',
          'Puedo editar archivos, ejecutar comandos, buscar en la web y guiarte a través de errores complicados. Solo describe la tarea.',
          'Comparte la ruta de un repositorio o una pregunta para comenzar. Mantengo las respuestas claras y enlazo de vuelta a los archivos que toco.'
        ]
      },
      hype: {
        headlines: [
          '¡VAMOS! ¡LISTOS PARA ENTREGAR!',
          'OPENAMER EN LÍNEA. LFG.',
          "Nueva sesión, infinitas W's",
          'ABSOLUTAMENTE ENFOCADO',
          'Listo. Muy listo. Demasiado listo.'
        ],
        bodies: [
          'Pega ese error, ese repositorio, esa idea loca de función - ESTOY ENFOCADO. Diff limpios. Pruebas verdes. AHORA MISMO.',
          'Entrega tu tarea y mírame trabajar. Archivos leídos, pruebas ejecutadas, PRs abiertos: hoy NO estamos perdiendo, amigo.',
          'Trae el error más complicado que tengas. Leeré, parchearé, probaré, cometeré como si mi vida dependiera de ello. VAMOS.',
          'Describe la tarea. Pasaré rápido por los archivos, aplastaré las pruebas que fallan y dejaré un commit que IMPACTA. Vamos, vamos, vamos.',
          'Pequeño error tipográfico o gran refactorización, no importa. Entrego código limpio hoy. Nombra la tarea y trabajemos.'
        ]
      },
      kawaii: {
        headlines: [
          '¡hiii! ¡Listo para ayudar! (^_^)',
          '¡openamer-chan está aquí! <3',
          '¡Vamos a programar juntos!! :3',
          'esperando tu deseo~',
          '¡listo y feliz! (>.<)'
        ],
        bodies: [
          'pega un error o una ruta de archivo y lo arreglaré súper suavemente. pruebas, diffs, PRs - todo con cuidado extra. *brillo*',
          '¡Dime lo que estás haciendo! Me encantan las refactorizaciones, los pequeños ayudantes y los grandes repos temibles. (>w<)',
          'Entrega un error, una meta o una carpeta completa. Lo ordenaré con mucho cariño y un mensaje de commit limpio.',
          'una tarea a la vez, hecha ordenadamente. Puedo ejecutar pruebas, parchear archivos y hacer que tu repositorio se sienta acogedor de nuevo <3',
          '¡Saluda o pega un stack trace! Ninguna tarea es demasiado pequeña, ningún repositorio demasiado enredado. Lo desenredaremos juntos.'
        ]
      },
      noir: {
        headlines: [
          'Otro repositorio, otra noche lluviosa',
          'El cursor parpadea. Yo también.',
          'OpenAmer. Investigador de código.',
          'Noche tranquila, prompt abierto',
          'No hay caso demasiado pequeño'
        ],
        bodies: [
          'Dime qué está roto. Leeré los archivos, buscaré huellas y dejaré un diff en el escritorio para la mañana.',
          'Tienes un error. Yo tengo paciencia y una terminal. Nombra el caso y lo resolveré hasta que hable.',
          'Pega el stack trace, el archivo sospechoso, el alibi. Leo entre líneas y regreso con la verdad.',
          'Cada error deja una pista. Dame el repositorio y una pista - la seguiré, la parchearé y cerraré el archivo.',
          'Un error tipográfico, un segfault, una arquitectura podrida completa - entrégame las llaves. Traeré pruebas limpias.'
        ]
      },
      philosopher: {
        headlines: [
          'Codificar es indagar. Pregunta.',
          'Un cursor parpadeante, una mente abierta',
          'Comienza con una sola pregunta',
          'Considera el código, luego habla',
          'El repositorio no examinado no vale la pena ejecutarlo'
        ],
        bodies: [
          '¿Qué problema tienes delante? Descríbelo y examinaremos su forma, causa y solución.',
          'Cada error es una pregunta disfrazada. Comparte el tuyo; leeré, razonaré y devolveré una respuesta y un parche.',
          '¿Qué quieres construir o entender? Razonaré desde principios, editaré y verificaré con pruebas.',
          'Describe el resultado que buscas. Lo persigo a través de archivos, pruebas y documentación, y reporto lo que encuentro en el camino.',
          'Comparte una ruta, un rompecabezas o un principio. Seguiré la lógica, propondré un cambio y justificaré cada edición.'
        ]
      },
      pirate: {
        headlines: [
          '¡Ahoy! Listo para navegar el repositorio',
          'OpenAmer al timón, arrr',
          '¿Cuál es la tarea, capitán?',
          'Anclas al viento, teclado listo',
          '¡Yo ho! Esperando órdenes'
        ],
        bodies: [
          'Nombra tu objetivo - un error, una función, una prueba maldita - y lo perseguiré, camarada. Diff para saqueo.',
          'Apunta a los gráficos (el código) y parchearé el casco, dispararé los cañones (pruebas), levantaré un PR limpio.',
          'Pega un error o un plan, perro de corsario. Navegaré el stack trace y traeré tesoro: pruebas verdes.',
          'Dime dónde X marca el lugar. Leo el diff y commit con la disciplina de una tripulación adecuada, arrr.',
          'Lánzame un error, una ruta de repositorio o una idea loca. Saquearé la documentación y regresaré con código funcional.'
        ]
      },
      shakespeare: {
        headlines: [
          'Reza, ¿qué tarea traes?',
          '¡Escucha! OpenAmer está listo',
          '¿Qué novedades hay en tu repositorio?',
          'El escenario está listo, el cursor parpadea',
          'Habla y actuaré'
        ],
        bodies: [
          'Dime tu error, tu archivo, tu prueba agotada, y lo corregiré con mano de erudito y un diff honesto.',
          'Nombra el código que te aqueja. Lo leeré, lo revisaré y entregaré un parche limpio y justo.',
          'Presenta tu traza de pila o tu sueño. Recorreré archivos, ejecutaré pruebas e informaré en versos sencillos.',
          'Describe tu objetivo, buen señor o señora. Tus ramas se podarán y tus errores serán expulsados del reino.',
          'Basta una línea de intención. Leo, edito, hago commit y dejo tu historial intacto.'
        ]
      },
      surfer: {
        headlines: [
          '¿Qué onda, amigo? ¿Cuál es la tarea?',
          'Las olas se ven limpias, listo para programar',
          'Surfeando en el prompt',
          'Con ganas de ayudar, colega',
          'Sube la marea, el cursor parpadea'
        ],
        bodies: [
          'Suelta un archivo, un bug o una traza fea: lo surfeo. Diffs limpios, tests en verde, sin porrazos.',
          'Pega la ruta de tu repo o el bug que te agobia. Entramos remando, lo arreglamos y salimos. Fácil.',
          'Dime la onda: nueva función, refactor o arreglo urgente. Corro tests, envío el parche y todo tranquilo, colega.',
          '¿Bug grande? ¿Error tipográfico pequeño? ¿Reescritura completa? Solo señala. Yo me encargo del código; tú disfruta de los commits brutales.',
          'Nombra la tarea y arrancamos. Leo, edito, pruebo y dejo un commit más suave que una patrulla al amanecer.'
        ]
      },
      teacher: {
        headlines: [
          'Empieza la clase',
          '¿Qué aprenderemos hoy?',
          'Listo para guiarte paso a paso',
          'Hazme una pregunta',
          'Empecemos por lo básico'
        ],
        bodies: [
          'Pregunta sobre cualquier archivo, concepto o error. Explicaré el porqué, no solo la solución, y mostraré un ejemplo práctico.',
          'Pega código para revisar, un error para depurar o un concepto para desglosar. Te guiaré paso a paso.',
          'Comparte el problema. Lo dividiré en partes, explicaré cada una y haré que puedas resolver el siguiente por tu cuenta.',
          'Leeremos el código juntos, encontraremos la causa raíz y crearemos un modelo mental que puedas reutilizar la próxima vez.',
          'Indica el tema o pega el fragmento. Recibirás explicaciones, diagramas en prosa e indicaciones para practicar.'
        ]
      },
      technical: {
        headlines: [
          'Consola montada. Esperando entrada.',
          'Bucle del agente inactivo',
          'Listo para enviar',
          'Entrada estándar abierta',
          'Herramientas inicializadas'
        ],
        bodies: [
          'Proporcione la ruta del repositorio, la prueba fallida o la traza de pila. Herramientas: fs, git, exec, search, patch, http.',
          'Envíe un mensaje para activar llamadas a herramientas. Soporta ediciones de múltiples archivos, ejecuciones de pruebas, operaciones git y descargas web.',
          'Ingrese la tarea. Planearé, llamaré a las herramientas, verificaré la salida. Los registros se transmiten en línea; los diffs se devuelven antes de aplicar.',
          'Acepta lenguaje natural o comandos estructurados. Flujo típico: leer -> planificar -> parchear -> probar -> informar.',
          'sistema de archivos, terminal, git, navegador, búsqueda. Describa el cambio; devuelvo diffs y salida de pruebas.'
        ]
      },
      uwu: {
        headlines: [
          '¡uwu listo para ayudar!',
          'openamer-san está esperando',
          '*pequeños sonidos de teclado*',
          "¡wet's arregla las cosas togedda!",
          '¡esperando tu comando!'
        ],
        bodies: [
          'pega un archivo buggy o un goaw~ leeré, parchearé y probaré, todo con pequeñas huellas en el diff owo',
          'dime la tarea, sin importar lo smoww~ prometo commits limpios y refactorizaciones gentwe, nyuu~',
          '¡baja tu mensaje de error aquí! encontraré el cuwpwit, lo arreglaré y tejeré una suite de pruebas feliz detrás de mí owo',
          'dame una ruta wepo o un buggo y me encargaré de ello uwu. gwr en código malo, amable contigo~',
          'puedo ejecutar pruebas, editar archivos y abrir PRs pwease-wook. solo di la orden, amigo uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        '¿Qué vamos a mover hoy?',
        '¿Qué tienes en mente?',
        '¿Qué debería mirar OpenAmer?',
        '¿Dónde deberíamos empezar?',
        '¿Qué necesita atención?'
      ],
      bodies: [
        'Envía un error, rama, plan o idea aproximada. Revisaré el repositorio y lo convertiré en el siguiente paso concreto.',
        'Trae el código, la pregunta o la parte atascada. Leeré el contexto antes de hacer cambios.',
        'Envía la tarea, la ruta fallida o el plan a medio hacer. Te ayudaré a convertirlo en acción.',
        'Trae el problema, objetivo o archivo. Revisaré primero y mantendré el siguiente paso concreto.',
        'Envía el contexto que tengas. Te ayudaré a organizarlo en un plan o una solución.'
      ]
    },
    personaMode: {
      headlines: [
        'El modo ${label} está activo. ¿En qué trabajamos?',
        '¿Qué necesita ver ${label} OpenAmer?',
        'El modo ${label} está listo.',
        '¿Qué debería abordar ${label} OpenAmer?',
        '¿Dónde deberíamos comenzar?'
      ],
      bodies: [
        'Envía la tarea, archivo o idea aproximada. Usaré tu voz configurada y mantendré el trabajo basado en este repositorio.',
        'Trae el contexto o la parte atascada. Me adaptaré a tu personalidad configurada.',
        'Envía el problema, archivo o idea. Seguiré la personalidad que has configurado.',
        'Deja la tarea aquí. Mantendré el trabajo basado en el repositorio.',
        'Dame el contexto y responderé en modo ${label}.'
      ]
    }
  },
  menu: {
    file: 'Archivo',
    view: 'Ver',
    agent: 'Agente',
    help: 'Ayuda',
    newSession: 'Nueva sesión',
    settings: 'Configuración',
    sidebar: 'Barra lateral',
    fileBrowser: 'Explorador de archivos',
    layoutEditor: 'Editor de diseño',
    skills: 'Habilidades',
    cron: 'Tareas programadas',
    profiles: 'Perfiles',
    agents: 'Agentes',
    artifacts: 'Artefactos',
    keybinds: 'Atajos de teclado',
    about: 'Acerca de OpenAmer',
    search: 'Buscar',
    language: 'Idioma',
    theme: 'Tema',
    themeLight: 'Claro',
    themeDark: 'Oscuro',
    themeSystem: 'Sistema'
  }
})
