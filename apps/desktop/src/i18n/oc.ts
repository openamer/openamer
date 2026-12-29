import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// oc — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const oc = defineLocale({
  fileMenu: {
    revealFileManager: 'Dobrir lo dorsièr contengut',
    revealInSidebar: "Revelar dins l'arborescéncia",
    copyPath: 'Copiar lo camin',
    copyRelativePath: 'Copiar lo camin relativ',
    rename: 'Renomenar…',
    delete: 'Escafar',
    renameTitle: 'Renomenar',
    renameLabel: 'Novèl nom',
    deleteBody: "Sarà desplaçat dins la paperassa — lo poiretz restaurar d'allà.",
    pathCopied: 'Camin copiat',
    revealFinder: 'Revelar en Finder',
    revealExplorer: "Revelar en l'Explorador de fitichiers",
    deleteTitle: name => `Zmazać ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop es prèst',
    steps: {
      connectingGateway: 'Connexion al portal de burèu en temps real',
      loadingSettings: 'Cargament dels paramètres OpenAmer',
      loadingSessions: 'Cargament de las sessions recents',
      startingDesktopConnection: 'Aviada de la connexion burèu',
      startingOpenAmerDesktop: 'Aviada de OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: "Lo procès en rèireplan d'OpenAmer es sortit.",
      backgroundExitedDuringStartup: "Lo procès en rèireplan d'OpenAmer es sortit pendent l'aviada.",
      backendStopped: 'Backend arrestat',
      desktopBootFailed: "L'aviada del burèu a fracassat",
      gatewayConnectionLost: 'Connexion perduda al portal',
      gatewaySignInRequired: 'Connexion al portal requerida',
      ipcBridgeUnavailable: "Pont IPC de l'escrivanhon es indisponible."
    },
    failure: {
      signInIncompleteTitle: 'Connexion incomplèta',
      signInIncompleteMessage: "La fenèstra de connexion s'es tèrre abans que l'autentificacion s'achivés.",
      signInFailed: 'Connexion fracassat',
      signInToRemoteGateway: 'Se connectar a la pòtia remòta',
      identityProvider: "vòstre proveidor d'identitat",
      title: 'OpenAmer a pas pogut aviar',
      description:
        "Lo portal en rèireplan n'a pas pogut s'aviar. Prova una de las passes de recuperacion çaijós. Nulle cosa aquí suprimís vòstres discussions o paramètres.",
      remoteTitle: 'Connexion al portal distant requerida',
      remoteDescription:
        'Vòstra sesilha al portal distant es expirada. Connectatz-vos tornamai per tornar a connectar. Nulle cosa aquí suprimís vòstres discussions o paramètres.',
      retry: 'Ensajar tornamai',
      repairInstall: "Reparar l'installacion",
      useLocalGateway: 'Utilizar lo portal local',
      gatewaySettings: 'Paramètres del portal',
      back: 'Enrèri',
      openLogs: 'Dobrir los logs',
      repairHint: "Reparar relança l'installador e pòt prene qualques minutas sus una maquina novèla.",
      signOutAndSignIn: 'Se desconnectar e se connectar',
      remoteFailureHint:
        "Verificatz l'URL del portal e connectatz-vos dins los paramètres del portal, o cambiatz al portal local.",
      hideRecentLogs: 'Amagar los logs recents',
      showRecentLogs: 'Afichar los logs recents',
      signedInTitle: 'Connectat',
      signedInMessage: 'Tornada a connectar al portal distant…',
      remoteSignInHint: signInLabel =>
        `Se desconnecta de la session del navegador remot salvada, e puesqu'abre ${signInLabel}. Utilizatz la passa-porta local per passar al backend integrat.`,
      signInWithProvider: provider => `Přihlásit se přes ${provider}`
    },
    desktopBootFailedWithMessage: message => `L'arranca del buraus a falla: ${message}`
  },
  notifications: {
    region: 'Notificacions',
    hide: 'Amagar',
    show: 'Afichar',
    clearAll: 'Escafar tot',
    dismiss: 'Rebòrtar la notificacion',
    details: 'Detalhs',
    copyDetail: 'Copiar lo detalh',
    copyDetailFailed: 'Impossible de copiar lo detalh de la notificacion',
    backendOutOfDateTitle: 'Backend obsolèt',
    backendOutOfDateMessage:
      "Vòstre backend OpenAmer es mai ancian que la version d'aqueste desktop e pòt pas foncionar corrèctament. Metre a jorn per l'armonizar.",
    installMethodUnsupportedTitle: "Metòde d'installacion pas supòrtada",
    updateOpenAmer: 'Metre a jorn OpenAmer',
    updateReadyTitle: 'Metre a jorn prèst',
    seeWhatsNew: 'Veire las novetats',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT necessita ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs a refutat la clau API (401).',
      gatewayAuthFailed: "L'autentificacion del gateway a fallat — verificatz vòstra API_SERVER_KEY.",
      methodNotAllowed:
        'Lo backend desktop a refutat aquesta requesta (405 Method Not Allowed). Essayatz de redemarrar OpenAmer Desktop.',
      microphonePermission: 'La permession del micròfon a estat refutada.',
      openaiRejectedApiKey: 'OpenAI a refutat la clau API.',
      openaiTtsNeedsKey: 'OpenAI TTS necessita VOICE_TOOLS_OPENAI_KEY o OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI zamítlo API klíč (${status} invalid_api_key).`
    },
    voice: {
      transcriptionUnavailable: 'La transcripció de vòis non es pas disponible encara.',
      tryRecordingAgain: "Torneu a provar d'enregistrar.",
      unavailable: 'Vòis indisponible',
      configureSpeechToText: 'Configuratz la reconeissença vocal per usar lo mode vòis.',
      couldNotStartSession: 'Impossible de demarrar la session vòis',
      microphoneAccessDenied: 'Accés al micròfon refutat.',
      microphoneConstraintsUnsupported: 'Las constraints del micròfon son pas suportadas per aqueste dispositiu.',
      microphoneFailed: 'Micròfon fallit',
      microphoneInUse: 'Lo micròfon es ja en us per una altra aplicacion.',
      microphonePermissionDenied: 'La permession del micròfon a estat refutada.',
      microphoneStartFailed: "Impossible de demarrar l'enregistrament del micròfon.",
      microphoneUnsupported: "Aqueste runtime suporta pas l'enregistrament del micròfon.",
      noMicrophone: 'Cap micròfon trobat.',
      noSpeechDetected: 'Cap parlar detectat',
      playbackFailed: 'La lectura vòis a fallat',
      recordingFailed: "L'enregistrament vòis a fallat",
      transcriptionFailed: 'La transcripcion vòis a fallat'
    },
    native: {
      approvalTitle: 'Aprovacion necessària',
      approveAction: 'Aprovar',
      rejectAction: 'Refusar',
      inputTitle: 'Entrada necessària',
      inputBody: 'OpenAmer espera vòstra resposta.',
      turnDoneTitle: 'OpenAmer terminat',
      turnDoneBody: 'La resposta es presta.',
      turnErrorTitle: 'Torn fallit',
      backgroundDoneTitle: 'Tasca en segond plan terminada',
      backgroundFailedTitle: 'Tasca en segond plan fallida',
      creditsTitle: 'Crèdits'
    },
    more: count => `${count} de mai ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} cambiament novèl${count === 1 ? '' : 's'} disponible.`
  },
  titlebar: {
    showSidebar: 'Afichar la barra lateral',
    search: 'Cercar',
    searchTitle: 'Cercar las sessions, las vistas e las accions',
    swapSidebarSides: 'Invertir los costat de la barra lateral',
    swapSidebarSidesTitle: 'Invertir los costat del session e del navegador de fichièrs',
    hideRightSidebar: 'Amagar la barra lateral a la drecha',
    showRightSidebar: 'Afichar la barra lateral a la drecha',
    muteHaptics: 'Silenciar los haptics',
    unmuteHaptics: 'Activar los haptics',
    openSettings: 'Dobrir los paramètres',
    openStarmap: 'Dobrir lo grafico de memòria',
    openKeybinds: 'Acorchis del clavièr',
    layoutEditor: 'Editor de disposicion',
    layoutEditorTitle: 'Editor de disposicion — ⌘-clic reïnicializa la disposicion',
    hideSidebar: 'Amagar barra lateral',
    minimize: 'Minimizar',
    maximize: 'Maximizar',
    closeWindow: 'Tancar'
  },
  keybinds: {
    title: 'Acorchis del clavièr',
    search: 'Cercar los acorchis…',
    rebind: 'Reassignar',
    reset: 'Reïnicializar a la valor per defaut',
    resetAll: 'Reïnicializar tot',
    pressKey: 'Presa una tòca…',
    actions: {
      'view.showTerminal': 'Alternar terminal',
      'view.newTerminal': 'Novèl terminal',
      'view.nextTerminal': 'Terminal seguent',
      'view.prevTerminal': 'Terminal precedent',
      'view.closeTerminal': 'Tampar terminal',
      'view.terminalSelection': 'Mandar la seleccion del terminal al compositor',
      'view.closeTab': 'Tampar onglet',
      'view.reopenTab': "Tornar dobrir l'onglet tampat",
      'view.flipPanes': 'Invertir los costats de la barra laterala',
      'appearance.toggleMode': 'Alternar clar / fosc',
      'profile.default': 'Cambiar al perfil per defaut',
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
      'profile.next': 'Perfil seguent',
      'profile.prev': 'Perfil precedent',
      'profile.toggleAll': 'Alternar vista tot los perfils',
      'profile.create': 'Crear perfil',
      'composer.send': 'Mandar messatge',
      'composer.newline': 'Inserir linha novèla',
      'composer.steer': 'Dirigir lo turn en cors',
      'composer.queue': 'Metre en fila lo messatge',
      'composer.sendQueued': 'Mandar lo turn seguent en fila',
      'composer.mention': 'Referenciar fichièrs, dorsièrs, URLs',
      'composer.slash': 'Paleta de comanda /',
      'session.prev': 'Sessió precedenta',
      'session.slot.1': 'Cambiar a la sessió recenta 1',
      'session.slot.2': 'Cambiar a la sessió recenta 2',
      'session.slot.3': 'Cambiar a la sessió recenta 3',
      'session.slot.4': 'Cambiar a la sessió recenta 4',
      'session.slot.5': 'Cambiar a la sessió recenta 5',
      'session.slot.6': 'Cambiar a la sessió recenta 6',
      'session.slot.7': 'Cambiar a la sessió recenta 7',
      'session.slot.8': 'Cambiar a la sessió recenta 8',
      'session.slot.9': 'Cambiar a la sessió recenta 9',
      'session.focusSearch': 'Cercar sessións',
      'session.togglePin': 'Fixar / desfixar la sessió actuala',
      'workspace.newWorktree': 'Novèl worktree',
      'composer.focus': 'Focusar lo compositor',
      'composer.modelPicker': 'Obrir lo selector de model',
      'composer.voice': 'Començar / arrestar la conversacion vocal',
      'view.toggleSidebar': 'Basculhar la barra lateral de sessións',
      'view.toggleRightSidebar': 'Basculhar lo navigador de fichièrs',
      'view.toggleReview': 'Basculhar lo panèl de revision',
      'view.showFiles': 'Mostrar lo navigador de fichièrs',
      'keybinds.openPanel': 'Obrir los racourcis de clavièr',
      'nav.commandPalette': 'Obrir la paleta de comandas',
      'nav.commandCenter': 'Obrir lo centre de comandas',
      'nav.settings': 'Obrir los paramètrages',
      'nav.profiles': 'Obrir los profils',
      'nav.skills': 'Obrir las competéncias',
      'nav.messaging': 'Obrir la messageria',
      'nav.artifacts': 'Obrir los artefacts',
      'nav.cron': 'Obrir los travaux programats',
      'nav.agents': 'Obrir los agents',
      'session.new': 'Nova sessió',
      'session.newTab': 'Novel onglet de sessió',
      'session.newWindow': 'Nova fenèstra',
      'session.next': 'Seguenta sessió',
      'composer.help': 'Ajud rapid',
      'composer.history': 'Ciclar popover / istoric',
      'composer.cancel': 'Tancar popover · anullar execucion'
    },
    set: 'Configurar',
    categories: {
      composer: 'Compositor',
      profiles: 'Profils',
      session: 'Sessió',
      navigation: 'Navegacion',
      view: 'Vista'
    },
    subtitle: open => `Klikněte na zkratku pro její změnu · ${open} znovu otevře tento panel.`,
    conflictWith: label => `Také přiřazeno k „${label}“`
  },
  settings: {
    nav: {
      providerCustomEndpoints: 'Punts personalizats',
      gateway: 'Porta',
      apiKeys: 'Aisinas e claus',
      keybinds: 'Acorchis del clavièr',
      keysTools: 'Aisinas',
      keysSettings: 'Paramètres',
      archivedChats: 'Conversacions archivadas',
      about: 'A prepaus',
      billing: 'Facturacion',
      notifications: 'Notificacions',
      providers: 'Proveidors',
      providerAccounts: 'Comptes',
      providerApiKeys: 'Claus API',
      plugins: 'Extensions',
      mcp: 'MCP',
      groups: {
        chat: 'Convèrsa e responsas',
        connect: 'Accès e claus',
        behavior: 'Comportament',
        surface: 'Interfàcia',
        system: 'Sistèma'
      },
      appearanceViews: {
        display: 'Afichatge',
        language: 'Lenga',
        pet: 'Companhon',
        theme: 'Tèma'
      },
      modelViews: {
        main: 'Modèl principal',
        fallback: 'Modèls de recors',
        auxiliary: 'Modèls auxiliars',
        subagents: 'Sosagents',
        moa: "Mescla d'agents"
      }
    },
    plugins: {
      title: 'Plugins de burèu',
      blurb:
        "Extensions d'interfàcia cargadas dins aquesta aplicacion — incluidas amb la construccion o depositadas dins lo dorsièr desktop-plugins (inclús las que OpenAmer escriu). Desactivar descarrega un plugin en temps real e lo manté en vida aprèp los reaviaments.",
      openFolder: 'Dobrir lo dorsièr de plugins',
      rescan: 'Reanalizar',
      reveal: 'Mostrar dins lo gestionari de fichièrs',
      enable: 'Activar',
      disable: 'Desactivar',
      failed: 'Fracassat',
      empty: 'Cap extension de burèu instalada per ara.',
      kinds: {
        bundled: 'empaquetat',
        disk: 'sul disc',
        runtime: 'execució'
      },
      count: n => `${n} installat`,
      manage: "Gestionar los plugins de l'agent"
    },
    closeSettings: 'Tancar parametres',
    exportConfig: 'Exportar config',
    importConfig: 'Importar config',
    resetToDefaults: 'Restablir per defaut',
    resetConfirm: "Restablir tots los parametres als valors per defaut d'OpenAmer ?",
    exportFailed: 'Export fallit',
    resetFailed: 'Restabliment fallit',
    notifications: {
      title: 'Notificacions',
      intro:
        "Notificacions natives del burèu, separadas dels missatges de l'aplicacion. Son locals al dispositiu — cada computador manté sa configuracion.",
      enableAll: 'Activar las notificacions',
      enableAllDesc: 'Interruptor principal. Desactivatz-lo per far tacer totes las notificacions de sota.',
      focusedHint: 'Las alertas de finalizacion son triggeradas solament mentre OpenAmer es en segond plan.',
      kinds: {
        approval: {
          label: 'Aprovacion necessària',
          description: 'Una comanda espera vòstra aprovacion o refut.'
        },
        input: {
          label: 'Entrada necessària',
          description: 'OpenAmer a demandat una question o necessita un mot de passe o un secret.'
        },
        turnDone: {
          label: 'Resposta presta',
          description: "Un torn s'acabèt mentre OpenAmer èra en segond plan."
        },
        turnError: {
          label: 'Torn fallit',
          description: "Un torn s'acabèt amb un error."
        },
        backgroundDone: {
          label: 'Tasca en segond plan finida',
          description: "Una comanda de terminal en segond plan s'es completada."
        },
        credits: {
          label: 'Alertas de crèdit',
          description: "L'accés al crèdit es pausat o restaurat."
        }
      },
      test: 'Enviar una notificacion de test',
      testTitle: 'OpenAmer',
      testBody: 'Las notificacions funcionan.',
      testSent:
        'Test enviat. Se res apareix, verificatz los permessos de notificacion del vòstre OS e Focus/No Deranjar.',
      testUnsupported: 'Aqueste sistema non suporta las notificacions natives.',
      completionSoundTitle: 'Son de completament',
      completionSoundDesc: "Sona quan un torn d'agent se termina. Triagez un preset e previsualizatz-lo aquí.",
      completionSoundPreview: 'Previsualizacion'
    },
    sections: {
      appearance: 'Aparença',
      workspace: 'Espaci de travail',
      safety: 'Seguretat',
      memory: 'Memòria & Context',
      voice: 'Vòis',
      advanced: 'Avancat',
      model: 'Modèl',
      chat: 'Xat'
    },
    searchPlaceholder: {
      about: 'Quant a OpenAmer Desktop',
      config: 'Recercar los parametres...',
      gateway: 'Connexión de portal...',
      keys: 'Recercar las claus API...',
      mcp: 'Recercar los servidors MCP...',
      sessions: 'Recercar las sessions archivadas...'
    },
    modeOptions: {
      light: {
        label: 'Clar',
        description: 'Superfícies de burèu claras'
      },
      dark: {
        label: 'Fosc',
        description: 'Espaci de trabalh sens esclar'
      },
      system: {
        label: 'Sistema',
        description: "Seguir l'aparença del SO"
      }
    },
    appearance: {
      title: 'Aparença',
      intro:
        "Aquestas son preferéncias d'afichatge solament per burèu. Lo mode controla la claror; lo tema controla la paleta d'accent e l'estilh de la superfícia de chat.",
      colorMode: 'Mode de color',
      colorModeDesc: 'Triage un mode fixat o deixatz OpenAmer seguir vostre parametre de sistema.',
      toolViewTitle: "Afichatge d'apèl de ferramenta",
      toolViewDesc: "Lo producte amaga las cargas brutas de ferramenta; Lo tècnic mostra l'entrada/sortida completa.",
      uiScaleTitle: 'Escala UI',
      translucencyTitle: 'Translucéncia de fenèstra',
      translucencyDesc: 'Vejatz vostre burèu trauèr tota la fenèstra. Només macOS e Windows.',
      backdropTitle: 'Arrieraplan de chat',
      backdropDesc: "La imatge de l'estatua febla darrèr la conversacion.",
      embedsTitle: 'Incrustacions en línia',
      embedsDesc:
        'Las previsualizacions ricas se cargan de sites de terceras partes (YouTube, X, …). Demanar mostra un marcaplassa fins que los autorizatz; Sempre los carga automaticament; Desactivat manté los enlaços simples.',
      embedsAsk: 'Demandar',
      embedsAlways: 'Sempre',
      embedsOff: 'Desactivat',
      product: 'Producte',
      productDesc: "Activitat d'einas amigabla per humans amb resums concisos.",
      technical: 'Tècnic',
      technicalDesc: "Incloure args/resultats bruts d'einas e detalls de bas nivèl.",
      themeTitle: 'Tema',
      themeDesc: "Només paletas d'escritòri. Lo mode seleccionat s'aplica damunt.",
      installTitle: 'Installar desde VS Code',
      installDesc:
        "Enganchar un ID d'extensió del Marketplace (p.ex. dracula-theme.theme-dracula) per convertir son tema de colors en una paleta d'escritòri.",
      installPlaceholder: 'editor.extensió',
      installButton: 'Installar',
      installing: 'Installant…',
      installError: "No s'a pogut installar aquèl tema.",
      removeTheme: 'Suprimir lo tema',
      importedBadge: 'Importat',
      pet: {
        title: 'Mascota',
        intro:
          "Adoptatz una mascota animada del petdex que flauta sus l'aplicacion e reacciona al que fa OpenAmer — corrent mentre s'executan las ferramentas, celebrant al success, fachent la morra als errors.",
        restartHint:
          "Las mascotas cal un reinici rapid — l'aplicacion en cors començèt abans que aquesta funcionalitat fos afegida. Quitatz e reobretz OpenAmer, puès tornatz aquí.",
        on: 'Activat',
        off: 'Desactivat',
        scaleTitle: 'Talha',
        scaleDesc: "Redimensionatz la mascota flotanta. S'aplica pertot instantanèment.",
        roamTitle: 'Vagar',
        roamDesc: 'Lessatz la mascota vagar per la fenestra per son compte quant es en repaus.',
        chooseTitle: 'Triagez una mascota',
        chooseDesc: "Triage'n una l'instala (se cal) e la fa activa.",
        searchPlaceholder: 'Cercar mascotas…',
        unreachable:
          'Poguèt pas accezir a la galeria del petdex. Verificatz vòstra connexión e reobretz aquesta pagina.',
        installedTag: 'installat',
        generatedTag: 'Generat',
        deleteBody: 'Aqueste suprimís definitivament la mascota — la podètz pas reinstallar.',
        deleteConfirm: 'Suprimir',
        renameTitle: 'Renomar la mascota',
        renamePlaceholder: 'Donatz un nom a vòstra mascota',
        renameSave: 'Enregistrar',
        noneAvailable: 'Cap mascota disponible per activar ara.',
        turnOnFailed: "No s'ha pogut activar la mascota.",
        turnOffFailed: "No s'ha pogut desactivar la mascota.",
        noMatch: query => `Žádný mazlíček neodpovídá „${query}“.`,
        countCapped: (cap, total) => `Zobrazuji ${cap} z ${total} — pište pro zúžení výběru.`,
        count: n => `${n} mascota${n === 1 ? '' : 's'}.`,
        uninstall: name => `Odinstalovat ${name}`,
        delete: name => `Smazat ${name}`,
        deleteTitle: name => `Smazat ${name}?`,
        rename: name => `Přejmenovat ${name}`,
        exportPet: name => `Exportar ${name}`,
        adoptFailed: slug => `Nepodařilo se adoptovat ${slug}`,
        uninstallFailed: slug => `Nepodařilo se odinstalovat ${slug}`,
        renameFailed: slug => `Nepodařilo se přejmenovat ${slug}`,
        exportFailed: slug => `Nepodařilo se exportovat ${slug}`
      },
      uiScaleDesc: (percent: number) =>
        `Měřítko textu a ovládacích prvků v celé aplikaci. Funguje i Cmd/Ctrl s +, - a 0. Aktuálně: ${percent} %.`,
      embedsReset: (count: number) => `Reïnicializar ${count} autorizat ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Uloženo pro profil ${profile} — každý profil si udržuje vlastní téma.`,
      installed: name => `Nainstalováno „${name}“.`,
      themeDescriptions: {
        cyberpunk: 'Verd neon sus negre — terminal matritz',
        ember: 'Carmesin caud e bronze — ambiança de farga',
        midnight: 'Blau-violet prigond amb accents freges',
        mono: 'Escala de griss — minimalista e concentrada',
        openamer: 'Neutres de veire amb accents blaus OpenAmer',
        'openamer-2026': 'Griss neutres, accions quasi negras, compositor en pilula — la norma de 2026',
        slate: 'Blau ardesia fre — tema de desvelopador concentrada',
        'openamer-2027': "Tela de papièr superpausat, fosc obsidiana, un senhal blau — l'estandard de 2027"
      },
      themeSearchPlaceholder: 'Cercatz vos tèmas o la Marketplace de VS Code…',
      themeMarketplaceTag: 'De la Marketplace de VS Code'
    },
    about: {
      never: 'jamai',
      justNow: 'ara mateix',
      versionUnavailable: 'Versió no disponible',
      updates: 'Actualizacions',
      checkNow: 'Verificar ara',
      checking: 'Verificando…',
      seeWhatsNew: 'Veire las novetats',
      updateNow: 'Actualizar ara',
      releaseNotes: 'Notes de version',
      onLatest: 'Estatz sur la última version.',
      installing: "Una actualizacion s'instala actualament.",
      cantUpdate: "Aquesta compilacion no se pòt actualizar ela mateixa de dins l'aplicacion.",
      cantReach: "No poguèm accedir al servidor d'actualizacion.",
      tapCheck: 'Tocat "Verificar ara" per buscar actualizacions.',
      justNowSuffix: '· fa un moment',
      automaticUpdates: 'Actualizacions automaticas',
      automaticUpdatesDesc:
        'OpenAmer verifica las actualizacions automaticament en segond plan e vos informa quan una es presta.',
      heading: 'OpenAmer per burèu',
      version: value => `Version ${value}`,
      updateReady: count => `Una novèla mesa a jorn es prèsta (${count} cambiament${count === 1 ? '' : 's'} inclús).`,
      lastChecked: age => `Naposledy zkontrolováno ${age}`,
      branchCommit: (branch, commit) => `Větev ${branch} · Commit ${commit}`,
      minAgo: count => `Fa ${count} min`,
      hoursAgo: count => `Fa ${count} oras`,
      daysAgo: count => `Fa ${count} jorns`
    },
    config: {
      none: 'Cap',
      noneParen: '(cap)',
      builtinOnly: "Només l'integrat",
      notSet: 'Pas definít',
      commaSeparated: 'valors separats per comas',
      loading: 'Carregament de la configuracion OpenAmer...',
      emptyTitle: 'Rien a configurar',
      emptyDesc: 'Aquesta seccion non te cap parametre ajustable.',
      failedLoad: 'Los parametres an falhat al cargar',
      autosaveFailed: "L'ensalvament automatic a falhat",
      imported: 'Config importada',
      invalidJson: 'JSON de config invalid',
      keepAwakeTitle: "Mantenir l'ordinador despert",
      keepAwakeDesc:
        "Empedir que aquesta maquina dorma gaire temps per que las executacions de nuèch continuen. La pantaua pot sempre s'atenuar."
    },
    credentials: {
      pasteKey: 'Collar la clau',
      optional: 'Opcional',
      enterValueFirst: 'Intrer un valor primer.',
      couldNotSave: "Pas pogut ensalvar l'identifiant.",
      remove: 'Suprimir',
      getKey: 'Obtenir una clau',
      saving: 'Enregistrament',
      pasteLabelKey: label => `Vložit klíč ${label}`
    },
    envActions: {
      credentialActions: 'Accions de credencials',
      manageInKeys: 'Gestionar en claus API',
      docs: 'Doc',
      hideValue: 'Amagar valor',
      revealValue: 'Revelar valor',
      replace: 'Reemplaçar',
      set: 'Definir',
      clear: 'Netejar',
      actionsFor: label => `Akce pro ${label}`
    },
    gateway: {
      loading: 'Carregament de la configuracion de la passerela...',
      unavailableTitle: 'Configuracion de la passerela indisponible',
      unavailableDesc: 'Lo pont IPC de burèu non expon la configuracion de la passerela.',
      title: 'Connexió de la passerela',
      envOverride: "sobreescritura d'env",
      intro:
        "OpenAmer Desktop demarra sa pròpia passerela local per defaut. Utilizatz una passerela remota quan volètz que aquesta aplicacion controla un backend OpenAmer ja en marcha sus una altra maquina o darrere d'un proxy de confiança. Seleccionatz un perfil mai jos per donar-li son pròpi host remòt.",
      appliesTo: "S'aplica a",
      allProfiles: 'Tots los perfils',
      defaultConnection: 'Connexió per defaut per cada perfil que non a pas de sobreescritura pròpia.',
      envOverrideTitle: "Las variables d'ambient controlan aquesta sessió de burèu.",
      envOverrideDesc:
        'Desassignar OPENAMER_DESKTOP_REMOTE_URL e OPENAMER_DESKTOP_REMOTE_TOKEN per utilizar la configuracion enregistrada mai avall.',
      modeTitle: 'Mode de connexión',
      localTitle: 'Passarelha locala',
      localDesc: 'Demarrar un backend Openamer privat sus localhost. Aquest es lo defaut e funciona hors-linha.',
      inheritTitle: 'Utilizar la passarelha per defaut',
      inheritDesc: "Suprimir la sobrecargada d'aquest perfil e utilizar la connexión per defaut.",
      remoteTitle: 'Passarelha remota',
      remoteDesc: 'Connectar aquesta coquilla de burèu a un backend Openamer remot.',
      remoteAuthHint:
        "Las passarelhas hostejadas utilizan OAuth o un nom d'usuari e un mot de passe; las auto-hostejadas pòdon utilizar un token de sessión.",
      cloudDesc:
        'Se connectar una vegada a OpenAmer Cloud e triar entre los agents del vòstre compte — cap URL a pegar.',
      cloudSignIn: 'Se connectar a OpenAmer Cloud',
      cloudSignedIn: 'Connectat a OpenAmer Cloud',
      cloudNeedsSignIn: 'Se connectar a OpenAmer Cloud per descobrir los agents del vòstre compte.',
      cloudSignedInDesc: "Estatz connectat. Triar un agent mai avall; la sessió s'actualiza automaticament.",
      cloudAgentsTitle: 'Vòstres agents',
      cloudOrgPickerTitle: 'Triar una organizacion',
      cloudOrgSelect: 'Seleccionar',
      incompleteSignInTest: 'Entrez una URL remota e connectatz-vos abans de testar.',
      incompleteTokenTest: 'Entrez una URL remota e un token de session abans de testar.',
      enterUrlFirst: 'Entrez una URL remota primer.',
      restartingTitle: 'Reinici de la connexión de la passerèla',
      savedTitle: 'Paramètres de la passerèla enregistrats',
      restartingMessage:
        'OpenAmer Desktop se reconnectarà amb los paramètres enregistrats — la linia de comandas resta aberta.',
      savedMessage: 'Enregistrat per lo proper reinici.',
      reachableTitle: 'Passerèla remota accessible',
      signedOutTitle: 'Deconnectat',
      signedOutMessage: 'Session de la passerèla remota netejada.',
      failedLoad: 'Echec del cargament dels paramètres de la passerèla',
      signInFailed: 'Echec de la connexión',
      signOutFailed: 'Echec de la deconnexión',
      testFailed: 'Echec del test de la passerèla remota',
      applyFailed: "Impossible d'aplicar los paramètres de la passerèla",
      saveFailed: "Impossible d'enregistrar los paramètres de la passerèla",
      sshTitle: 'Connectar via SSH',
      sshDesc:
        "OpenAmer es lanciat sul remot per SSH e tunelat vers aquesta aplicacion — res a demarrar ni a exposar. Cal un accés SSH basat sus claus funcionant vers l'òst.",
      sshTrustHint:
        "La primera clau d'òst presentada es de confiança e fixada; los cambiaments posteriors echouan tancats.",
      sshHostTitle: 'Òst',
      sshErrAuth:
        "L'autentificacion SSH a fallhat. Cargatz vòstra clau dins l'ssh-agent (ssh-add) o definissi un IdentityFile dins ~/.ssh/config — Openamer fa correr ssh de manera non-interactiva.",
      sshErrHostKey:
        "La clau de l'òstal a CAMBIAT depuei vòstra darrièra connexión. Verificatz que açò s'espera, alavetz executatz ssh-keygen -R <òstal> e reconnectatz-vos.",
      sshErrNotInstalled:
        "OpenAmer pas instalhat sus l'òstal remot. Installatz-lo ací (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) o definissi lo camin d'OpenAmer.",
      sshErrPlatform:
        "Plataforma remota no suportada. Lo mode SSH Desktop d'OpenAmer suporta los òstals remots Linux, macOS, e Windows.",
      sshErrTimeout: "La connexión SSH a expirat. L'òstal pòt èsser inacessible o en son.",
      sshErrUpdateRequired: "Actualizatz OpenAmer sus l'òstal remot abans de connectar-vos amb Desktop SSH.",
      sshErrUnknown: 'La connexión SSH a fallhat.',
      profileConnection: profile =>
        `Připojení se používá pouze tehdy, když je „${profile}“ aktivním profilem. Pro odstranění tohoto přepsání zvolte Použít výchozí bránu.`,
      cloudTitle: 'Nívol OpenAmer',
      cloudSignInTitle: 'Nívol OpenAmer',
      cloudOrgChange: "Cambiar d'organizacion",
      cloudOrgRole: role => `Ròtle : ${role}`,
      cloudLoadingAgents: 'Carregament de vòstres agents…',
      cloudNoAgents: {
        before: 'Cap agent trobat sus aqueste compte. Ne crear un dins lo',
        linkText: 'Portal OpenAmer',
        after: ', puèi refrescar.'
      },
      cloudRefresh: 'Refrescar',
      cloudConnect: 'Connectar',
      cloudConnecting: 'Connectant…',
      cloudDiscoverFailed: 'Impossible de carregar vòstres agents OpenAmer Cloud',
      cloudConnectFailed: 'Impossible de se connectar a aquèl agent',
      cloudSignInFailed: 'La connexió a OpenAmer Cloud a falhat',
      cloudSignedOutTitle: "Desconnectat d'OpenAmer Cloud",
      cloudSignedOutMessage: 'Sessión OpenAmer Cloud netejada.',
      cloudConnectedTitle: 'Connectat',
      cloudConnectedPill: 'Connectat',
      cloudConnectedTo: name => `Připojeno k ${name}.`,
      cloudAgentProvisioning: 'Provisionament…',
      cloudStatusLabel: status => `Estat : ${status}`,
      remoteUrlTitle: 'URL remota',
      remoteUrlDesc:
        'URL de base per lo backend del taulet de bord remòt. Los prefixos de camin son suportats, per exemple /openamer.',
      probing: "Verificacion de l'autentificacion d'aquesta passerela…",
      probeError:
        "Pas pogut accedir a aquesta passerela encara. Verificatz l'URL — lo métode d'autentificacion apareisserà quant responderà.",
      signedIn: 'Connectat',
      signIn: 'Se connectar',
      signOut: 'Se deconnectar',
      signInWith: provider => `Přihlásit se přes ${provider}`,
      authTitle: 'Autentificacion',
      authSignedInPassword:
        "Aquesta passerela utilizá un nom d'usuari e un mot de passe. Estetz connectat; la sessión se refrésca automaticament.",
      authSignedInOauth: 'Aquesta passerela utilizá OAuth. Estetz connectat; la sessión se refrésca automaticament.',
      authNeedsPassword:
        "Aquesta passerela utilizá un nom d'usuari e un mot de passe. Connectatz-vos per autorizar aquesta aplicacion de burèu.",
      authNeedsOauth: provider =>
        `Tato brána používá OAuth. Přihlaste se přes ${provider}, abyste autorizovali tuto desktopovou aplikaci.`,
      tokenTitle: 'Token de sessión',
      tokenDesc:
        "Token de sessión del taulet de bord utilizat per l'accés REST e WebSocket. Laissatz blanc per conservar lo token enregistrat.",
      existingToken: value => `Existující token ${value}`,
      savedToken: 'enregistrat',
      pasteSessionToken: 'Engluissatz lo token de sessión',
      testRemote: 'Testar lo remòt',
      saveForRestart: 'Enregistrar per lo proper reinici',
      saveAndReconnect: 'Enregistrar e reconnectar',
      diagnostics: 'Diagnòstics',
      diagnosticsDesc:
        'Mostrar desktop.log en vòstre gestor de fichiers — utile quan la passerela fallísca a demarrar.',
      openLogs: 'Obrir los journals',
      incompleteTitle: 'Passerela remota incompleta',
      incompleteSignIn: 'Introduir una URL remota e connectar-vos abans de passar al mode remot.',
      incompleteToken: 'Introduir una URL remota e un token de sessiò abans de passar al mode remot.',
      connectedTo: (baseUrl, version) => `Připojeno k ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshHostDesc: 'user@host, o un alias Host de ~/.ssh/config.',
      sshHostPick: 'Seleccionar un host…',
      sshHostPickTitle: 'Òste',
      sshHostPickDesc: 'Un alias Host de ~/.ssh/config, o Personalizat per introduir-ne un.',
      sshHostCustom: 'Personalizat (introduir manualament)…',
      sshUserTitle: 'Utilizaire',
      sshUserDesc: 'Buid = ~/.ssh/config o vòstre utilizaire actual.',
      sshUserPlaceholder: 'de ~/.ssh/config',
      sshPortTitle: 'Pòrt',
      sshPortDesc: 'Buid = 22 o lo port de ~/.ssh/config.',
      sshKeyTitle: "Fichier d'identitat",
      sshKeyDesc: 'Camin de la clau privada. Buid = ssh-agent o ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Camin OpenAmer (opcional)',
      sshOpenAmerPathDesc: 'Camin complet cap al binari openamer remot. Buid = auto-detectar.',
      sshOpenAmerPathPlaceholder: 'auto-detectar',
      sshTestConnection: 'Testar SSH',
      sshConnect: 'Connectar',
      sshButtonsHint: "Enregistrar s'aplica al proper llançament. Connectar se reconnecta ara.",
      sshReachable: (host, platform) => `Dostupné: ${host} (${platform}) — OpenAmer nalezen`,
      sshIncompleteHost: 'Entrar un host SSH abans de connectar.',
      sshErrUnreachable: "Pogut pas atinguer aquèl host per SSH. Verificar l'host, lo port, e vòstra ret."
    },
    keys: {
      loading: 'Cargament de las claus API e credencials...',
      failedLoad: 'Las claus API an fallhat de cargar',
      empty: 'Rien configurat en aquesta categoria per ara.'
    },
    mcp: {
      loading: 'Cargament dels servidors MCP...',
      failedLoad: 'La config MCP a fallhat de cargar',
      nameRequiredTitle: 'Nom requerit',
      nameRequiredMessage: 'Donatz una clau de config a aquest servidor MCP.',
      objectRequired: 'La config del servidor deu èsser un objecte JSON',
      invalidJson: 'JSON MCP invalid',
      saveFailed: "L'enregistrament a fallhat",
      removeFailed: 'La suprimission a fallhat',
      gatewayUnavailableTitle: 'Passarela indisponible',
      gatewayUnavailableMessage: 'Reconnectatz la passarela abans de recargar MCP.',
      reloadedTitle: 'Einas MCP recarregadas',
      reloadedMessage: "Novèls esquemas d'einas s'aplican a novèls torns.",
      reloadFailed: 'Recarregament MCP fallit',
      savedTitle: 'Servidor MCP enregistrat',
      newServer: 'Novèl servidor',
      reload: 'Recarregar MCP',
      reloading: 'Recarregament...',
      emptyTitle: 'Cap servidor MCP',
      emptyDesc: 'Ajonar un servidor stdio o HTTP per exponre las einas MCP.',
      disabled: 'desactivat',
      editServer: 'Modificar servidor',
      name: 'Nom',
      serverJson: 'Servidor JSON',
      remove: 'Suprimir',
      saveServer: 'Enregistrar servidor',
      test: 'Testar connexión',
      testing: 'Test...',
      testFailed: 'Connexión fallida',
      tabServers: 'Servidors',
      tabCatalog: 'Catalogue',
      catalogLoading: 'Cargament del catalog MCP...',
      catalogLoadFailed: 'Fracàs del cargament del catalog MCP',
      catalogEmpty: 'Cap entrada de catalog disponible.',
      catalogInstalled: 'Installat',
      catalogEnabled: 'Activat',
      catalogNeedsInstall: 'Cal construir',
      catalogInstall: 'Installar',
      catalogInstalling: 'Installacion...',
      catalogEnvRequired: "Remplissètz los valors obligatoris abans d'installar.",
      statusConnecting: 'Connexión...',
      statusNeedsAuth: 'Cal autentificacion',
      statusOff: 'Desactivat',
      allServers: 'Tots los servidors',
      authenticatedTitle: 'Autentificat',
      waitingForBrowser: 'Espera del navigador...',
      authenticate: 'Autentificar',
      unsavedConnect: 'Non guardat — guardatz mcp.json per connectar.',
      noOutput: 'Cap sortida per ara.',
      savedMessage: name => `${name} s'aplica aprèp lo recargament de MCP.`,
      testOk: count => `Connectat — ${count} aisina${count === 1 ? '' : 's'} disponibla`,
      enableServer: name => `Zapnout ${name}`,
      disableServer: name => `Vypnout ${name}`,
      serverEnabled: name => `${name} activat — s'aplica a las novèlas sessions.`,
      serverDisabled: name => `${name} desactivat — s'aplica a las novèlas sessions.`,
      toggleFailed: name => `Nepodařilo se přepnout ${name}`,
      catalogInstallStarted: name => `Instalace ${name}... po dokončení se aplikuje na nové relace.`,
      catalogInstallFailed: name => `Nepodařilo se nainstalovat ${name}`,
      catalogEnvPrompt: name => `${name} necessita d'identificants`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} activat`,
      statusError: 'Error',
      authenticatedMessage: (server, count) => `${server} : ${count} aisinas`,
      enableTool: tool => `Zapnout ${tool}`,
      disableTool: tool => `Vypnout ${tool}`
    },
    model: {
      appliesDesc:
        "S'aplica a novèlas sessions. Utilizatz lo selector de model dins lo compositor per permutar lo chat activ.",
      provider: 'Proveidor',
      applying: 'Aplicacion...',
      defaultsLabel: 'Per defaut',
      reasoning: 'Raisonament',
      reasoningOff: 'Desactivat',
      defaultsFailed: "Echec d'enregistrar los defauts del model",
      auxiliaryTitle: 'Models auxiliars',
      resetAllToMain: 'Restablir tot al principal',
      auxiliaryDesc:
        "Las tachas d'ajuda s'executan sul model principal per defaut. Assignatz un model dedicat a una tacha per substituir.",
      setToMain: 'Definir al principal',
      change: 'Cambiar',
      autoUseMain: 'auto · utilizar lo model principal',
      providerDefault: '(defaut del proveidor)',
      fallbackAdd: 'Ajouter repli',
      fallbackEmpty: "Cap model de repli — lo model per defaut es utilizat a mens qu'eg falle.",
      notInCatalog: "n'es pas en la lista de models d'aquest proveidor — las cridas pòdon recular vers una sauvegarda.",
      tasks: {
        vision: {
          hint: "Analisi d'imatge",
          label: 'Vision'
        },
        web_extract: {
          label: 'Extracion web',
          hint: 'Resum de pàgina'
        },
        compression: {
          hint: 'Compactatge de context',
          label: 'Compressions'
        },
        skills_hub: {
          label: 'Centre de competències',
          hint: 'Recerca de competència'
        },
        approval: {
          label: 'Approvacion',
          hint: 'Auto-approvacion inteligent'
        },
        mcp: {
          hint: "Rutatge d'einas MCP",
          label: 'MCP'
        },
        title_generation: {
          label: 'Generacion de títol',
          hint: 'Títols de sessiò'
        },
        curator: {
          label: 'Curador',
          hint: "Revision d'ús de competències"
        }
      },
      loading: 'Cargament de la configuracion del model...',
      model: 'Modèl',
      moaDesc:
        "Configuratz los prerejèsts nomenats que apareisson coma modèls jos lo proveedor Mixture of Agents. L'agregador es lo modèl actuant - executa cada etapa de la boucle d'òrils e la major part del cost de l'execucion es facturada a son proveedor.",
      staleAux: (count, names, provider) =>
        `${count} tàche auxiliar ${count === 1 ? '' : 's'} (${names}) s'executan totjorn sus ${provider}, pas sul vòstre modèl principal.`,
      otherProviders: 'autres proveidors',
      setDefault: 'Definir per defaut',
      addPreset: 'Apondre un prerejèst',
      addReference: 'Apondre un modèl de referéncia',
      aggregator: 'Agregador'
    },
    providers: {
      connectAccount: 'Connectar un compte',
      haveApiKey: 'Tenes una clau API en loc?',
      intro:
        "Connectar-se amb un abonament — cap clau API a copiar. OpenAmer fa la connexión del navegador per tu, aquí mateix a l'aplicacion.",
      connected: 'Connectat',
      collapse: 'Plegar',
      connectAnother: 'Connectar un altre proveidor',
      otherProviders: 'Autres proveïdors',
      disconnect: 'Desconnectar',
      disconnectInTerminal: 'Desconnectar (executa lo comandament de suprimir dins lo terminal)',
      removeConfirm: provider => `Odstranit ${provider}?`,
      removeExternalGeneric: provider => `${provider} es gerit per son pròpri CLI — suprimissètz-lo aquí.`,
      removeKeyManaged: provider => `${provider} es configurat amb una clau API. Suprimissètz-lo dins Claus API.`,
      removeTerminalConfirm: (provider, command) =>
        `Odpojit ${provider}? V terminálu se spustí „${command}“ pro vymazání přihlašovacích údajů.`,
      removeTerminalRunning: provider => `Spouštění odpojení ${provider} v terminálu…`,
      removedTitle: 'Compte suprimit',
      removedMessage: provider => `${provider} es estat suprimit.`,
      failedRemove: provider => `Nepodařilo se odstranit ${provider}`,
      noProviderKeys: 'Cap clau API de proveïdor disponible.',
      searchKeys: 'Cercar proveïdors…',
      noKeysMatch: 'Cap proveïdor correspond a vòstra recerca.',
      localEndpoint: {
        title: 'Local / punt de final personalizat',
        description:
          'Aponta OpenAmer cap a qualunque punt final compatible OpenAI (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Cargament dels proveïdors...'
    },
    toolsets: {
      selectedTitle: 'Proveidor seleccionat',
      failedLoad: "La configuracion de l'outil a falhat de cargar",
      noProviderOptions:
        "Aquest conjunt d'outils na pas d'opcions de proveidor — activatz-lo e funcionarà amb vòstra configuracion actuala.",
      noProviders: "Cap proveidor es disponibel per aquest conjunt d'outils ara.",
      ready: 'Prest',
      needsSignIn: 'Cal identificar-se',
      needsSetup: 'Cal configurar',
      openamerIncluded: 'Inclús amb un abonament OpenAmer — identifiquetz-vos al Portal OpenAmer per activar.',
      openamerAuthNeededTitle: 'Identificar-se al Portal OpenAmer',
      openamerAuthSignIn: 'Identificar-se',
      openamerAuthDoneTitle: 'Portal OpenAmer connectat',
      openamerAuthDoneMessage: "Los vostres servidors d'abonament son ara activos.",
      openamerAuthFailed: "La connexió al Portal OpenAmer s'es pas completada",
      noApiKeyRequired: 'Cap clau API requerida.',
      postSetupInstalledHint: 'Installat. Tornatz a executar la configuracion solament si quicòm es cassat.',
      postSetupRun: 'Executar la configuracion',
      postSetupRerun: 'Tornar a executar la configuracion',
      postSetupInstalled: 'Installat',
      postSetupRunning: 'Installacion…',
      postSetupStarting: 'Demarrage…',
      terminalBackend: {
        selectedTitle: 'Backend seleccionat',
        needsSetupHint:
          'Podetz seleccionar aquest backend ara — las comandas falliran fins que la configuracion sia completa.',
        sectionTitle: "Motor d'execucion",
        loading: "Verificacion dels motors d'execucion…",
        failedLoad: 'Impossible de cargar los motors de terminal',
        ready: 'Prest',
        needsSetup: 'Necessita configuracion',
        unavailable: 'Indisponible',
        inUse: 'En utilizacion',
        selectedMessage: backend =>
          `Las comandas del terminal s'executan ara via ${backend}. S'aplica a las sessions novèlas.`,
        failedSelect: backend => `Impossible de seleccionar ${backend}`
      },
      postSetupCompleteTitle: 'Configuracion completada',
      postSetupErrorTitle: 'Configuracion finalizada amb errors',
      webCapabilityUnset: 'pas definitch',
      webUseForSearch: 'Utilizar per la recèrca',
      webUseForExtract: "Utilizar per l'extraccion",
      webUsedForSearch: 'Motor de recèrca',
      webUsedForExtract: "Motor d'extraccion",
      loadingModels: 'Cargament del catalogue de modèls...',
      modelSectionTitle: 'Modèl',
      modelInUse: 'En utilizacion',
      modelDefault: 'per defaut',
      modelInactiveHint: 'Seleccionatz primer aquest motor per cambiar son modèl.',
      modelSelectedTitle: 'Modèl seleccionat',
      loadingConfig: 'Cargament de la configuracion',
      savedTitle: 'Credencial enregistrada',
      savedMessage: key => `${key} mes a jorn.`,
      removedTitle: 'Credencial suprimida',
      removedMessage: key => `${key} suprimit.`,
      failedSave: key => `Nepodařilo se uložit ${key}`,
      failedRemove: key => `Nepodařilo se odstranit ${key}`,
      failedReveal: key => `Nepodařilo se zobrazit ${key}`,
      removeConfirm: key => `Odstranit ${key} z .env?`,
      set: 'Definitch',
      notSet: 'Pas definitch',
      selectedMessage: provider => `${provider} es ara actiu.`,
      failedSelect: provider => `Nepodařilo se vybrat ${provider}`,
      openamerAuthNeededMessage: provider =>
        `${provider} es enregistrat mas s'activarà pas abans que vos connectetz al portal OpenAmer.`,
      postSetupHint: step =>
        `Tento backend vyžaduje jednorázovou instalaci (${step}). Spouští se na tomto počítači — může to trvat několik minut.`,
      postSetupCompleteMessage: step => `${step} installat.`,
      postSetupErrorMessage: step => `Zkontrolujte protokol ${step}.`,
      postSetupFailed: step => `Nepodařilo se spustit nastavení ${step}`,
      webSearchActive: backend => `Recèrca : ${backend}`,
      webExtractActive: backend => `Extrakce: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} gerís ara lo web ${capability}.`,
      failedSelectCapability: provider => `Impossible de definir ${provider}`,
      modelCount: count => `Modèl ${count}${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} s'aplica a las sessions novèlas.`,
      failedSelectModel: model => `Impossible de seleccionar ${model}`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    sessions: {
      loading: 'Cargament de las sessions archivadas…',
      archivedTitle: 'Sessions archivadas',
      archivedIntro:
        "Los chats archivats son amagats de la barra lateral mas conservan totes lor messatges. Ctrl/⌘-clic un chat dins la barra lateral per l'archivar.",
      emptyArchivedTitle: 'Res archivat',
      emptyArchivedDesc: "Archiva un chat per l'amagar aquí.",
      unarchive: 'Desarchivar',
      deletePermanently: 'Suprimir permanentament',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Restaurat',
      deleteConfirm: title => `Trvale smazat „${title}“? Tato akce je nezvratná.`,
      autoArchiveTitle: 'Auto-archivar chats antics',
      autoArchiveDesc:
        "Archiva automaticament los chats que n'avetz pas tocat depuei un moment. Los chats afixats son jamai archivats, e res es suprimit — los chats archivats se desplaçan solament aquí.",
      autoArchiveDaysLabel: 'Archivar aprèp',
      autoArchiveDaysUnit: "jornadas d'inactivitat",
      autoArchiveFailed: "Pogut pas actualitzar l'auto-archivament",
      defaultDirTitle: 'Directori de projecte per defaut',
      defaultDirDesc:
        "Las novèlas sessions començan en aquest dossièr a mens que n'escolhatz un altre. Laissatz-lo sensa definir per utilizar vòstre directori personal.",
      defaultDirUpdated:
        'Directori de projecte per defaut actualizat — començatz un novèl chat (Ctrl/⌘+N) per que prenguètz efecte',
      defaultsTo: label => `Výchozí hodnota je ${label}.`,
      change: 'Cambiar',
      choose: 'Escollir',
      clear: 'Netejar',
      notSet: 'Pas definitch',
      failedLoad: 'Pogut pas cargar las sessions archivadas',
      unarchiveFailed: 'Desarchivacion fallida',
      deleteFailed: 'Supression fallida',
      updateDirFailed: 'Pogut pas actualizar lo directori per defaut',
      clearDirFailed: 'Pogut pas netejar lo directori per defaut'
    },
    customEndpoints: {
      title: "Punts d'accès personalizats",
      delete: "Suprimir lo punt d'accès",
      emptyTitle: "Cap de punt d'accès personalizat",
      emptyDesc: "Apondre çaijós un punt d'accès compatible amb OpenAI.",
      providerId: 'ID del provesidor',
      endpointUrl: "URL del punt d'accès",
      defaultModel: 'Modèl per defaut',
      apiKey: 'Clau API',
      useForNewChats: 'Utilizar per las novas conversations',
      discover: 'Descobrir los modèls',
      newEndpoint: 'Nòu endpoint'
    },
    computerUse: {
      checking: "Verificacion de l'estat de Computer Use…",
      installHint: 'Installatz lo backend cua-driver ci-dessous per pilotar aquesta maquina.',
      screenRecording: "Enregistrament de l'ecran",
      driverHealth: 'Santat del driver',
      ready: "Computer Use es prèp. Demandez a l'agent de captur una aplicacion e de clicar a l'entorn."
    },
    uninstall: {
      dangerZone: 'Zona de dangier',
      confirm: 'Confirmar la desinstallacion',
      action: 'Desinstallar OpenAmer',
      guiTitle: "Desinstallar solament l'interfàcia Chat",
      guiDesc:
        "Suprimir aquesta aplicacion de burèu. L'agent OpenAmer, vòstre configuracion e las conversations demòran.",
      guiConsequence: "l'interfàcia Chat de burèu (aquesta aplicacion e sas donadas)",
      liteTitle: "Desinstallar l'interfàcia + l'agent, conservar las donadas",
      liteDesc:
        "Suprimir l'aplicacion e l'agent OpenAmer, mas conservar la configuracion, las conversations e los secrets per una reinstallacion futura.",
      liteConsequence:
        "l'interfàcia Chat e l'agent OpenAmer (la configuracion, las conversations e los secrets son conservats)",
      fullTitle: 'Desinstallar tot',
      fullDesc:
        "Suprimir l'aplicacion, l'agent e totas las donadas utilizaire - configuracion, conversations, tasques planificadas, secrets, logs.",
      fullConsequence:
        "TOT - l'interfàcia Chat, l'agent OpenAmer e tota vòstre configuracion, conversations, secrets e logs"
    },
    billingUi: {
      threshold: 'Seuil',
      thresholdAria: 'Seuil de reempleniment automatic',
      reloadTo: 'Rechargar a',
      reloadToAria: 'Montant de recharge del reempleniment automatic',
      turnOffQuestion: 'Atudar lo reompliment automatic ?',
      turnOff: 'Atudar',
      disable: 'Desactivar',
      openVerification: 'Obrir la pagina de verificacion',
      dismiss: 'Ignorar',
      waiting: 'Esperant lo ligam de verificacion…',
      verifyToContinue: 'Verificatz per contunhar',
      openPortal: 'Obrir lo portal',
      currentPlan: 'Plan actual',
      scheduled: 'Programat',
      downgrade: 'Retrogradar',
      backToBilling: 'Tornar a la facturacion',
      plans: 'Plans',
      noPlans: 'I a pas cap de plan disponible per cambiar ara.',
      tryAgain: 'Tornar ensajar'
    },
    memoryProvider: {
      loadFailed: error => `Los paramètres del provesidor de memòria an pas pogut cargar : ${error}`,
      retry: 'Tornar ensajar',
      loading: 'Cargament dels paramètres del provesidor de memòria...',
      settingsTitle: label => `Paramètres de ${label}`,
      pillSet: label => `${label} definit`,
      pillUnset: label => `${label} pas definit`,
      fullConfig: 'Config completa…'
    }
  },
  commandCenter: {
    sections: {
      maintenance: 'Mantencion',
      system: 'Sistèma',
      usage: 'Utilizacion',
      sessions: 'Sesions'
    },
    sectionDescriptions: {
      maintenance: 'Diagnòstics, salvaments, curador e memòria',
      sessions: 'Recercar e gerir sessions',
      system: 'Estat, logs e accions sistèma',
      usage: 'Token, cost e activitat de competéncias amb lo temps'
    },
    nav: {
      newChat: {
        title: 'Novèla session',
        detail: 'Començar una session novèla'
      },
      settings: {
        title: 'Paramètres',
        detail: "Configurar OpenAmer de l'escritori"
      },
      skills: {
        title: 'Capacitats',
        detail: 'Compéténcias, ustens e servidors MCP'
      },
      messaging: {
        title: 'Messatjariá',
        detail: 'Configurar Telegram, Slack, Discord e mai'
      },
      artifacts: {
        detail: 'Percórrer las sortidas generadas',
        title: 'Artefactes'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panèl de sessions',
        detail: 'Recercar, fijar e gerir sessions'
      },
      system: {
        title: 'Panèl sistèma',
        detail: 'Estat del portal, logs, reaviar/actualizar'
      },
      usage: {
        title: "Panèl d'utilizacion",
        detail: 'Token, cost e activitat de competéncias'
      }
    },
    providerNavigate: 'Navegar',
    refresh: 'Actualizar',
    refreshing: 'Actualizant...',
    noResults: 'Cap de resultat correspondent pas trobat.',
    pinSession: 'Fixar session',
    unpinSession: 'Desfijar session',
    exportSession: 'Exportar session',
    deleteSession: 'Suprimir session',
    noSessions: 'Pas encara de sessions.',
    gatewayRunning: 'Portal de messatjariá en cors',
    gatewayStopped: 'Portal de messatjariá arrestat',
    restartGateway: 'Reaviar portal',
    gatewayRestartFailed: 'Reaviada del portal fracassat.',
    updateOpenAmer: 'Actualizar OpenAmer',
    actionRunning: 'en cors',
    close: 'Tancar lo centre de comandament',
    paletteTitle: 'Paleta de comandas',
    back: 'Enarrièr',
    searchPlaceholder: 'Cercar sessions, vistas, e accions',
    goTo: 'Anar a',
    goToSession: 'Anar a la session',
    branches: 'Brancas',
    commands: 'Comandas',
    commandCenter: 'Centre de comandas',
    appearance: 'Aparença',
    settings: 'Paramètres',
    changeTheme: 'Cambiar de tema',
    changeColorMode: 'Cambiar lo mode de color…',
    pets: {
      title: 'Mascòtas',
      placeholder: 'Cercar mascòtas…',
      loading: 'Carregament de la galeria del petdex…',
      error: 'Pogut pas accedir a la galeria del petdex.',
      staleBackend: 'Redemarrar OpenAmer per usar mascòtas — lo backend es anterior a aquesta funcionalitat.',
      empty: 'Cap mascòta correspondenta.',
      turnOff: 'Desactivar',
      turnOn: 'Activar',
      installed: 'Installat',
      generatedTag: 'Generat',
      adoptFailed: 'Pogut pas adoptar aquesta mascòta.',
      toggleFailed: "Pòt pas bascular l'animal.",
      noneAvailable: "Cap animal disponible — n'escolhètz un jos per installar."
    },
    generatePet: {
      remix: 'Remescla',
      remixConfirmTitle: 'Remesar aquest aspecte?',
      remixConfirmBody:
        "Aquest genera un conjunt fresc d'esbòs utilizant aquest com a punt de departida. Pot durar diversos minuts.",
      genericError: 'La generacion a fallat — tornatz a provar o triatz una suggestion.',
      referenceImageTooLarge: "L'imatge de referéncia es massa gran. Utilizatz n'una de menys de 16 MB.",
      referenceImageInvalid: 'Non pòt legir aquesta imagina de referéncia. Provatz un PNG, JPG, WebP, o GIF.',
      adopt: 'Adoptar',
      startOver: 'Recomençar',
      title: 'Generar un animal',
      placeholder: 'Descriure un animal per generar…',
      generate: 'Generar',
      generating: 'Generacion…',
      retry: 'Tornar a provar',
      hatch: 'Eclore',
      spawning: 'Naissença…',
      hatching: "Vòstre animal s'eclòs…",
      hatchingSub: 'Donar-li vida…',
      hatched: "S'eclòs!",
      hatchComposing: 'Assemblar-lo…',
      hatchSaving: 'Quasi lá…',
      namePlaceholder: 'Nomar vòstre animal',
      staleBackend: 'Actualizar OpenAmer per generar animals.',
      backgroundHint: 'Pòtz tançar — Openamer vos notificarà quant serà fach.',
      slowProviderHint: 'Pòt durar diverses minutas',
      promptHint: 'Escribètz una descripcion, puèi premètz Enter per generar quatre ideas.',
      readyHint: 'Premètz Enter per generar quatre ideas a partir de la descripcion.',
      hatchRow: (_state, done, total) => `Esbòs de l’imatge ${done} sus ${total}…`
    },
    installTheme: {
      title: 'Installar lo tema…',
      pageTitle: 'Installar lo tema',
      placeholder: 'Cercar sul Marketplace de VS Code...',
      loading: 'Cercant sul Marketplace...',
      error: 'Non pòt acceder al Marketplace.',
      empty: 'Cap tema correspondent.',
      install: 'Installar',
      installing: 'Installant...',
      installed: 'Installat',
      installs: count => `${count} installacions`
    },
    settingsFields: 'Camps de configuracion',
    mcpServers: 'Servidors MCP',
    archivedChats: 'Conversas archivadas',
    maintenance: {
      viewLog: "Jornal d'accions",
      curatorActive: 'Actiu',
      curatorDisabled: 'Desactivat',
      curatorNeverRan: 'Jamai executat',
      pause: 'Pausa',
      resume: 'Reprendre',
      runNow: 'Executar ara',
      memoryData: 'Donadas de memoria',
      memoryDataDesc: 'Fichièrs de memoria integrats injectats dins cada sesion',
      builtinMemory: 'integrat',
      memoryFile: 'Memòria de l’agent (MEMORY.md)',
      userFile: 'Profil de l’utilizaire (USER.md)',
      empty: 'void',
      resetMemory: 'Reinicializar la memoria',
      resetUser: 'Reinicializar lo perfil',
      resetAll: 'Reinicializar los dos',
      resetFailed: 'Reinicializacion de la memoria fracassada',
      running: 'S’executa...',
      runOps: 'Diagnòstics',
      doctor: 'Executar lo doctor',
      doctorDesc: 'Verificar install, config, proveidors',
      securityAudit: 'Audita de seguretat',
      securityAuditDesc: 'Escanear config e competéncias per paràmetres perilhós',
      backup: 'Crear còpia de seguretat',
      backupDesc: 'Comprimir config, memories, competéncias, sessions',
      debugShare: 'Partatge de depuracion',
      debugShareDesc: 'Pujar rapport expurgat + logs, obtenir liens (auto-del 6h)',
      debugShareRunning: 'Pujada del rapport de depuracion...',
      debugShareLinks: 'Liens de partatge',
      debugShareFailed: 'Partatge depuracion fallit',
      copyLink: 'Copiar lien',
      linkCopied: 'Lien copiat',
      curator: 'Curator de competéncias',
      curatorDesc: 'Revision segond plan archiva competéncias agent obsoletas',
      curatorPaused: 'Pausat',
      curatorLastRun: when => `Darrièra execucion ${when}`,
      memoryProvider: name => `Provesidor actiu : ${name}`,
      bytes: size => size,
      resetConfirm: target => `Suprimir ${target} ? Aquesta accion es irreversibla.`,
      resetDone: files => `${files} suprimit.`,
      actionStarted: name => `${name} aviat — seguiment del jornal...`,
      actionFailed: name => `Impossible d'aviar ${name}`
    },
    providerSessions: 'Sesions',
    startInBranch: branch => `Novèla conversacion dins ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sessions activas ${count}`,
    actionDone: 'Fait',
    actionFailed: 'Fallit',
    actionStartedWaiting: "Accion començada, en espera d'estat...",
    loadingStatus: "Carregament de l'estat...",
    recentLogs: 'Journals recents',
    noLogs: 'Cap journal carregat per ara.',
    days: count => `${count}j`,
    statSessions: 'Sessions',
    statApiCalls: 'Apels API',
    statTokens: 'Tokens entrants/sortints',
    statCost: 'Cost estimat',
    actualCost: cost => `real ${cost}`,
    loadingUsage: "Carregament de l'ús...",
    noUsage: period => `Cap d'utilizacion pendent los ${period} darrièrs jorns.`,
    retry: 'Tornar a provar',
    dailyTokens: 'Tokens quotidiens',
    input: 'entrada',
    output: 'sortida',
    noDailyActivity: 'Cap activitat quotidiana.',
    topModels: 'Models principals',
    noModelUsage: 'Cap ús de model per ara.',
    topSkills: 'Competències principals',
    noSkillActivity: 'Cap activitat de competència per ara.',
    actions: count => `${count} accions`,
    logFile: 'Fichier de journal',
    logLevel: 'Nivell',
    logSearchPlaceholder: 'Filtrar linias de journal...'
  },
  common: {
    error: 'Erròr',
    expand: 'Expandir',
    failed: 'Fallit',
    free: 'Lliure',
    loading: 'Carregament…',
    notSet: 'Non definitch',
    refresh: 'Rafraichir',
    remove: 'Suprimir',
    replace: 'Reemplaçar',
    retry: 'Tornar a provar',
    run: 'Executar',
    send: 'Enviar',
    set: 'Definir',
    skip: 'Saltar',
    update: 'Actualizar',
    on: 'Activ',
    off: 'Desactiv',
    apply: 'Aplicar',
    back: 'Enrere',
    save: 'Enregistrar',
    saving: 'Enregistrament…',
    cancel: 'Anullar',
    change: 'Cambiar',
    choose: 'Trieu',
    clear: 'Netejar',
    close: 'Tancar',
    collapse: 'Reduir',
    confirm: 'Confirmar',
    connect: 'Connectar',
    connecting: 'Connexió',
    continue: 'Continuar',
    copied: 'Copiat',
    copy: 'Copiar',
    copyFailed: 'Còpia fallida',
    delete: 'Suprimir',
    done: 'Fet',
    docs: 'Documènts',
    formatJson: 'Formatar JSON',
    tryHint: term => `Skusite „${term}“`
  },
  billingBlock: {
    titleOpenamer: 'Sens credits OpenAmer',
    fallbackMessage: 'Vòstre compte es sens credits. Anejatz credits per continuar.',
    openBilling: 'Obrir facturacion',
    addCredits: 'Anejar credits',
    dismiss: 'Ignorar',
    titleProvider: provider => `Kredity vyčerpány — ${provider}`
  },
  language: {
    label: 'Lenga',
    description: "Triage la lenga per l'interfàcia de burèu.",
    saving: 'Enregistrament de la lenga…',
    saveError: 'Actualizacion de la lenga fallida',
    switchTo: 'Cambiar de lenga',
    searchPlaceholder: 'Recercar lengas…',
    noResults: 'Cap lenga trobada'
  },
  skills: {
    tabSkills: 'Competéncias',
    tabToolsets: 'Einas',
    tabHub: 'Explorar lo Hub',
    all: 'Tot',
    searchSkills: 'Recercar competéncias...',
    searchToolsets: 'Recercar einas...',
    refresh: 'Actualizar competéncias',
    refreshing: 'Actualizacion de competéncias',
    loading: 'Cargament de capacitats...',
    noSkillsTitle: 'Cap competéncia trobada',
    noSkillsDesc: 'Probau una recerca mai larga o una categoria diferenta.',
    noToolsetsTitle: "Cap conjunt d'einas trobat",
    noToolsetsDesc: 'Probau una consulta de recerca mailarga.',
    noDescription: 'Cap descripcion.',
    configured: 'Configurat',
    needsKeys: 'Necessita claus',
    visionModelHint:
      "Vision utiliza vòstra configuracion de model auxiliar — lo model capaç d'imatges es triat là, pas per proveidor aquí.",
    edit: 'Modificar',
    archive: 'Arxivar',
    skillArchivedTitle: 'Habilitat arxivat',
    skillArchivedMessage: 'Restaurable via openamer curator restore.',
    hub: {
      searchPlaceholder: 'Cercar lo hub de habilitats',
      search: 'Cercar',
      searching: 'Cercant...',
      connectingHubs: 'Connexion als hubs de habilitats...',
      connectedHubs: 'Hubs connectats:',
      featured: 'Habilitats destacadas',
      landingHint:
        "Cercar lo hub per navegar las habilitats instalhables de l'index oficial, GitHub, e fonts comunitarias.",
      noResults: 'Cap habilitat correspondenta trobada al hub.',
      installed: 'Installat',
      install: 'Installar',
      installing: 'Installant...',
      uninstall: 'Desinstallar',
      uninstalling: 'Desinstallant...',
      updateAll: "Actualizar l'installat",
      updating: 'Actualisant...',
      preview: 'Previsualizacion',
      scan: 'Escaner',
      scanning: 'Escanejament en cors...',
      close: 'Tancar',
      files: 'Fichièrs',
      noReadme: 'Aquesta habilitat non té previsualizacion SKILL.md.',
      trust: {
        builtin: 'integrat',
        trusted: 'de confiança',
        community: 'comunautat'
      },
      verdictSafe: 'Segur',
      verdictCaution: 'Atencion',
      verdictDangerous: 'Perilós',
      policyAllow: 'Installacion autorizada',
      policyAsk: "Revisar abans d'installar",
      policyBlock: 'Installacion bloca per la politica',
      noFindings: 'Cap resultat de seguretat.',
      updateStarted: 'Actualizacion de las habilitats installadas...',
      actionFailed: "Accion d'habilitat fallida",
      actionLog: "Journal d'accions",
      loadFailed: "Lo centri d'habilitats a pas pogut cargar",
      previewFailed: "Previsualizacion d'habilitat fallida",
      scanFailed: "L'escanada de seguretat a fracassat",
      searchFailed: 'La recèrca dins la Naus a fracassat',
      resultCount: (count, ms) => `${count} resultat${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Temps d’espèra depassat : ${sources}`,
      findings: count => `${count} constatacion${count === 1 ? '' : 's'}`,
      installStarted: name => `Installacion de ${name}...`,
      uninstallStarted: name => `Desinstallacion de ${name}...`
    },
    toolsetEnabled: 'Outillatge activat',
    toolsetDisabled: 'Outillatge desactivat',
    sortMostUsed: 'Lo mai utilizat',
    sortMostUsedDesc: '↓ Lo mai utilizat',
    sortLeastUsedAsc: '↑ Lo mens utilizat',
    enableAll: "Activar tot l'outillatge",
    disableAll: "Desactivar tot l'outillatge",
    disableUnused: "Desactivar l'outillatge inutilizat",
    bulkNoChange: 'Cap a cambiar.',
    provenance: {
      agent: 'Aprengut',
      bundled: 'Integrat',
      hub: 'Naus'
    },
    changesApplyNewSessions: "Los cambiaments s'aplican a las novas sesions.",
    skillUpdated: 'Competéncia actualizada',
    tabMcp: 'MCP',
    visionModelLink: 'Triagez lo model de vision en Parametres → Models',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} jòcs d'aisinas activats`,
    configureToolset: label => `Configurar ${label}`,
    toggleToolset: label => `Activar o desactivar lo jòc d’aisinas ${label}`,
    skillsLoadFailed: 'Fallit de cargar las competéncias',
    toolsetsRefreshFailed: "Los ensembles d'outils an fallit de s'actualizar",
    skillEnabled: 'Competéncia activada',
    skillDisabled: 'Competéncia desactivada',
    appliesToNewSessions: name => `${name} s’aplica a las novèlas sessions.`,
    failedToUpdate: name => `Fracàs de la mesa a jorn de ${name}`,
    sortAlpha: 'A–Z',
    bulkUpdated: count => `${count} ${count === 1 ? 'item' : 'items'} mes a jorn per las novèlas sessions.`,
    usageCount: count => `utilizat ${count}×`,
    emptyNoneFound: noun => `Cap de ${noun} trobat`,
    emptyNothingMatches: query => `Pas res correspond a « ${query} ».`,
    emptyNoneAvailable: noun => `Cap de ${noun} disponible pel moment.`,
    tabPlugins: 'Extensions',
    searchPlugins: 'Cercar plugins...',
    pluginsCount: n => `${n} extensions`,
    pluginsEmptyTitle: 'Nen plugins trobats',
    pluginsEmptyDesc:
      "Instalatz-ne un d'un repositori Git susceptibility — los plugins de l'agent restan inerts fins a l'activacion.",
    pluginsNoMatch: 'Nen plugin correspon a aquesta recerca',
    pluginsLoadFailed: 'Impossible de carregar los plugins',
    pluginsInstall: 'Installar',
    pluginsInstallOk: name => `Plugin "${name}" instalat`,
    pluginsInstallFailed: "L'instalacion a falla",
    pluginsInstallPlaceholder: 'propietari/repo o https://github.com/propietari/repo',
    pluginsRescan: 'Rescanar',
    pluginsRescanFailed: 'Lo rescan a falla',
    pluginsStatusDisabled: 'desactivat',
    pluginsStatusEnabled: 'activat',
    pluginsSearchFailed: 'La recerca GitHub a falla',
    pluginsDiscoverAction: query => `Cercar sur GitHub per "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} depauses etiquetats openamer-plugin per "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Rien sur GitHub per "${query}" — la recerca troba solament los repositoris que portan lo tòpic openamer-plugin, e la recerca GitHub non autenticada es limitada. Instalatz un propietari/repo exact a l'onaut.`,
    pluginsStatusInactive: 'inactiu',
    pluginsToggleFailed: "Impossible de cambiar l'estat del plugin"
  },
  starmap: {
    importMap: 'Importar un mapa',
    importBtn: 'Cargar',
    importEmpty: 'Enganchar un còdi de mapa per cargar-lo.',
    importedBadge: 'mapa importat',
    resetToMine: 'Tornar al meu mapa',
    title: 'Graf de memòria',
    close: 'Tancar lo graf de memòria',
    refresh: 'Actualizar',
    memory: 'Memòria',
    filterAll: 'Tot',
    filterUsed: 'Utilizat',
    filterLearned: 'Aprengut',
    viewGraph: 'Graf',
    loadFailed: 'Pas possible de cargar lo graf de memòria',
    loading: 'Cargament…',
    emptyTitle: "Encara cap d'apren",
    emptyDesc: 'A mesura que OpenAmer crea competéncias e memòrias per lo vòstre trabalh, apareisson aquí.',
    share: 'Partilhar la mapa',
    shareHint:
      'Copièt lo còdi per partir esta mapa, o ennega un per la cargar. Include solament la disposicion, pas lo tèxt de la memòria o de la competéncia.',
    shareTitle: 'Importar / exportar la mapa',
    sharePlaceholder: 'Ennega un còdi de mapa…',
    copy: 'Copiar lo còdi de la mapa',
    copied: 'Copiat !',
    subtitle: (nodes, clusters) => `${nodes} competéncias dins ${clusters} categorias`,
    importSuccess: nodes => `Mapa cargada amb ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Tancar agents',
    title: 'Crear arbre',
    subtitle: 'Activitat de subagents en viu per lo torn actual.',
    emptyTitle: 'Cap subagent en viu',
    emptyDesc: 'Quant un torn delega lo travail, los agents fills transmeten lor progres aquí.',
    running: 'En curs',
    failed: 'Fallit',
    done: 'Fait',
    streaming: 'En streaming',
    files: 'Fichièrs',
    ageNow: 'ara',
    moreFiles: count => `+${count} fichièrs de mai`,
    delegation: index => `Delegacion ${index}`,
    workers: count => `${count} agents`,
    workersActive: count => `${count} actius`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} actius`,
    failedCount: count => `${count} fracassats`,
    toolsCount: count => `${count} aisinas`,
    filesCount: count => `${count} fichièrs`,
    updatedAgo: age => `mes a jorn ${age}`,
    ageSeconds: seconds => `fa ${seconds} s`,
    ageMinutes: minutes => `fa ${minutes} min`,
    ageHours: hours => `fa ${hours} h`,
    ageDays: days => `fa ${days} j`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} s`,
    tokens: value => `${value} getons`
  },
  messaging: {
    search: 'Recercar messatgeria...',
    loading: 'Carregament de las plataformas de messatgeria...',
    loadFailed: 'Fracàs del carregament de las plataformas de messatgeria',
    states: {
      connected: 'Connectat',
      connecting: 'Connexió en cors',
      disabled: 'Desactivat',
      gateway_stopped: 'Passarelha de messatgeria arrestada',
      not_configured: 'Cal configurar',
      pending_restart: 'Reinici necessari',
      retrying: 'Tornant a provar',
      startup_failed: 'Demarrage falhat',
      fatal: 'Errora'
    },
    unknown: 'Desconegut',
    hintPendingRestart: "Reiniciatz la passarelha des de la barra d'estat per aplicar aqueste cambiam.",
    hintGatewayStopped: "Demaratz la passarelha des de la barra d'estat per connectar.",
    credentialsSet: 'Credencials configurats',
    needsSetup: 'Cal configurar',
    gatewayStopped: 'Passarelha de messatgeria arrestada',
    getCredentials: 'Obtenetz vòstras credencials',
    openSetupGuide: 'Dobrir lo guida de configuracion',
    required: 'Obligat',
    recommended: 'Recomandat',
    noTokenNeeded:
      'Esta plataforma pas besonhava un token aqui. Utiliza lo guida de configuracion sususent, puèi activa lo jos.',
    enabled: 'Activat',
    disabled: 'Desactivat',
    unsavedChanges: 'Cambis pas enregistrats',
    saving: 'Enregistrament...',
    saveChanges: 'Enregistrar los cambis',
    saved: 'Enregistrat',
    replaceValue: 'Substituir la valor actual',
    openDocs: 'Dobrir la documentacion',
    restartToApply: 'Aqueste cambiament prèpja effecte aprèp lo redrebut de la passarela.',
    restartToReconnect: 'Las novèis credENCIAS prèpjan effecte aprèp lo redrebut de la passarela.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token del bot',
        help: 'Crea un bot amb @BotFather, puèi cola lo token que te dona.',
        placeholder: 'Colar lo token del bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'IDs d’utilizaires Telegram autorizats',
        help: 'Recomandat. IDs numerics separats per virgulas, de @userinfobot. Sense això, qualqu’un pòt vos mandar un messatge directe a vòstre bot.'
      },
      TELEGRAM_PROXY: {
        label: 'URL de pròxi',
        help: 'Solament necessari sus las redes ont Telegram es blocat.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token del bot',
        help: 'Crear app Discord Developer Portal, afegir bot, copiar token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'IDs Discord autorizats',
        help: 'Recomanat. IDs Discord separats per virgulas.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Estil de resposta',
        help: 'primier, tot, o desactivat.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Permetre tots los utilizaires Discord',
        help: "Desenvolupament solament. Quant es vertat, tothom pòt mandar un DM al bot sens lista d'autorizacion."
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID del canal principal',
        help: 'Canal ont lo bot envia messatges proactius (sortida cron, recordatoris).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Nom del canal principal',
        help: "Nom d'afichatge per lo canal principal dins los logs e la sortida d'estat."
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Permetre tots los utilizaires iMessage',
        help: "Quant es vertat, saltar la lista d'autorizacion BlueBubbles."
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Permetre tots los utilizaires Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Canal principal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Permetre tots los utilizaires QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Canal principal QQ',
        help: 'Canal o grup per defaut per la livraison cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Nom del canal principal QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token del bot Slack',
        help: "Utilitzar lo token del bot d'OAuth & Permissions aprèp aver installat vòstra aplicacion Slack.",
        placeholder: 'Engluissar token del bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: "Token de l'aplicacion Slack",
        help: "Utilizatz lo token d'aplicacion requerit per lo mode Socket.",
        placeholder: "Engluissatz lo token d'aplicacion Slack"
      },
      SLACK_ALLOWED_USERS: {
        label: "IDs d'utilizaires Slack autorizats",
        help: "Recomanat. IDs d'utilizaires Slack separats per vergulas."
      },
      MATTERMOST_URL: {
        label: 'URL del servidor',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token del bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: "IDs d'utilizaires autorizats",
        help: "Recomanat. IDs d'utilizaires Mattermost separats per vergulas."
      },
      MATRIX_HOMESERVER: {
        label: 'URL del servidor principal',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: "Token d'accés"
      },
      MATRIX_USER_ID: {
        label: "ID d'utilizaire del bot",
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: "IDs d'utilizaires Matrix autorizats",
        help: "Recomanat. IDs d'utilizaires separats per vergulas en format @user:servidor."
      },
      SIGNAL_HTTP_URL: {
        label: 'URL del pont Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: "URL d'un pont REST signal-cli en funcionament."
      },
      SIGNAL_ACCOUNT: {
        label: 'Numero de telefon',
        help: 'Lo numero enregistrat amb vòstre pont signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Utilizaires Signal autorizats',
        help: 'Recomanat. Identificadors Signal separats per vergulas.'
      },
      WHATSAPP_ENABLED: {
        label: 'Activar lo pont WhatsApp',
        help: "Definit automàticament pel comutador de sota. Lessatz sol a men que sabètz que l'avètz besonh."
      },
      WHATSAPP_MODE: {
        label: 'Mode pont'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Utilizaires WhatsApp autorizats',
        help: 'Recomanat. Numeros de telèfon o IDs WhatsApp separats per vergulas.'
      }
    },
    advanced: count => `Avançat (${count})`,
    clearField: key => `Escafar ${key}`,
    enableAria: name => `Activar ${name}`,
    disableAria: name => `Desactivar ${name}`,
    platformEnabled: name => `${name} activat`,
    platformDisabled: name => `${name} desactivat`,
    setupSaved: name => `Configuracion de ${name} enregistrada`,
    keyCleared: key => `${key} escafat`,
    setupUpdated: name => `La configuracion de ${name} es estada mesa a jorn.`,
    failedUpdate: name => `Impossible de metre a jorn ${name}`,
    failedSave: name => `Impossible d'enregistrar ${name}`,
    failedClear: key => `Impossible d'escafar ${key}`,
    platformIntro: {}
  },
  preview: {
    editing: 'Edicion',
    unsavedChanges: 'Cambis pas enregistrats',
    diskChangedTitle: 'Fichièr modificat sul disc',
    diskChangedBody:
      "Aqueste fichièr a cambiat dempuèi que l'avètz dobèrt. Volètz l'ecraçar amb vòstra version, o tirar vòstras modificacions e lo recharger?",
    overwrite: 'Ecraçar',
    discardReload: 'Tirar e recharger',
    console: {
      deselect: "Deseleccionar l'entrada",
      select: "Seleccionar l'entrada",
      copyFailed: 'Se pòt pas copiar la sortida de la consola',
      copyEntry: 'Copiar aquesta entrada',
      sendEntry: 'Mandar aquesta entrada al chat',
      resize: 'Redimensionar la consola de prèvisualizacion',
      title: 'Consola de prèvisualizacion',
      sendToChat: 'Mandar al chat',
      copySelected: 'Copiar la seleccionacion dins lo copiator',
      copyAll: 'Copiar tot dins lo copiator',
      copy: 'Copiar',
      clear: 'Esborrar',
      empty: 'Cap de message de consola pel moment.',
      promptHeader: 'Consola de prèvisualizacion :',
      sentTitle: 'Enviat al chat',
      messages: count => `${count} messatges de consòla`,
      selected: count => `${count} seleccionats`,
      sentMessage: count => `${count} entrada de registre ${count === 1 ? 'y' : 'ies'} aponduda al compausador`
    },
    web: {
      appFailedToBoot: "L'aplicacion de prèvisualizacion a pas demarrat",
      serverNotFound: 'Servidor pas trobat',
      failedToLoad: 'La prèvisualizacion a pas cargat',
      tryAgain: 'Tornar tastar',
      restarting: 'OpenAmer se reinicia...',
      askRestart: 'Demandar a OpenAmer de reiniciar lo servidor',
      restartingTitle: 'Reiniciacion del servidor de prèvisualizacion',
      restartingMessage:
        'OpenAmer trabalha en rèireplan. Susvelhatz la consòla de previsualizacion per veire lo progrès.',
      restartFailed: 'Reiniciacion del servidor fracassada',
      hideConsole: 'Amagar la consola de prèvisualizacion',
      showConsole: 'Mostrar la consola de prèvisualizacion',
      hideDevTools: 'Amagar los DevTools de prèvisualizacion',
      openDevTools: 'Dobrir los DevTools de prèvisualizacion',
      unknownError: 'Error desconegut',
      restartedTitle: 'Servidor de prèvisualizacion reiniciat',
      reloadingNow: 'La prèvisualizacion se recharge ara.',
      restartFailedTitle: 'Reiniciacion de la prèvisualizacion fracassada',
      restartFailedMessage: 'OpenAmer a pas pogut reiniciar lo servidor.',
      stillWorking:
        'OpenAmer continua de travailler, mas cap de resultat de reiniciacion pas encara arrive. La comanda del servidor pòt èsser en execucion al primièr plan.',
      lookingRestart: taskId => `OpenAmer recèrca un servidor de previsualizacion per reaviar (${taskId})`,
      startRestartFailed: message => `Impossible de començar la reaviada del servidor: ${message}`,
      finishedRestarting: message =>
        `OpenAmer a acabat de reaviar lo servidor de previsualizacion${message ? `: ${message}` : ''}`,
      failedRestarting: message => `La reaviada del servidor a fracassat: ${message}`,
      workspaceReloading: 'Espaci de trabalh cambiat, recarga de la previsualizacion',
      fileChanged: url => `Fichièr cambiat, recarga de la previsualizacion: ${url}`,
      filesChanged: (count, url) => `${count} cambiaments de fichièrs, recarga de la previsualizacion: ${url}`,
      watchFailed: message => `Impossible de susvelhar lo fichièr de previsualizacion: ${message}`,
      moduleMimeDescription:
        "Los scripts de modul son servits amb un tipe MIME incorrècte. Aquò significa normalament qu'un servidor de fichièrs estatics servís una aplicacion Vite/React al luòc del servidor de desvolopament del projècte.",
      loadFailedConsole: (code, message) => `Cargament fracassat${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'La pagina de previsualizacion es pas accessibla.',
      openTarget: url => `Dobrir ${url}`,
      fallbackTitle: 'Previsualizacion'
    },
    tab: 'Apercebut',
    closeTab: label => `Tampar ${label}`,
    closeOthers: 'Tampar los autres',
    closeToRight: 'Tampar a drecha',
    closeAll: 'Tampar tot',
    closePane: "Tampar lo panèl d'apercebut",
    loading: "Cargament de l'apercebut",
    unavailable: 'Apercebut indisponible',
    opening: 'Obrissent...',
    hide: 'Amagar',
    openPreview: "Obrir l'apercebut",
    openInBrowser: 'Obrir dins lo navegador',
    linkHint: "⌘/Ctrl-clic per lo panèl d'apercebut",
    sourceLineTitle: 'Clic per seleccionar · Maj+clic per estendre · arrossegar cap al compausador',
    source: 'FONT',
    renderedPreview: 'APERCEBUT',
    diff: 'DIFERÉNCIA',
    unknownSize: 'talha desconeguda',
    binaryTitle: 'Aquò sembla un fichièr binari',
    binaryBody: label => `La previsualizacion de ${label} pòt mostrar de tèxte illegible.`,
    largeTitle: 'Aqueste fichièr es grand',
    largeBody: (label, size) => `${label} es ${size}. OpenAmer mostrarà solament los primièrs 512 KB.`,
    previewAnyway: 'Previsualizar totun',
    truncated: 'Afichatge dels primièrs 512 KB.',
    noInlineTitle: 'Pas de previsualizacion en linha',
    noInlineBody: mimeType => `${mimeType || 'This file type'} pòt encara èsser apondut coma contèxte.`,
    edit: 'Modificar',
    saveFailed: message => `Impossible de salvar: ${message}`
  },
  remoteDisplayBanner: {
    message: reason =>
      `Aktivní softwarové vykreslování — detekován vzdálený displej (${reason}). Akcelerace GPU je zakázána, aby se zabránilo blikání.`
  },
  webhooks: {
    search: 'Cercar webhooks...',
    loading: 'Carregament dels webhooks...',
    loadFailed: 'Los webhooks han fallit a carregar',
    subscriptions: (count: number) => `Abonaments (${count})`,
    hint: "Los cambiaments d'abonament se recargan a chaud un cop que lo receptor funciona. Los abonaments desactivats refusan los eveniments entrants.",
    empty: 'Cap abonament webhook per ara.',
    disabledTitle: 'Receptor webhook desactivat',
    disabledBody:
      'Los webhooks son la lor pròpia plataforma de passerela. Activatz-los aquí per acceptar los eveniments HTTP entrants; los canals de chat son necessaris solament quan un abonament livra a Telegram, Discord, Slack, o un autre canal.',
    enable: 'Activar los webhooks',
    enabling: 'Activacion...',
    enabled: (name: string) => `Activat : "${name}"`,
    disabled: (name: string) => `Desactivat : "${name}"`,
    enableRow: 'Activar',
    disableRow: 'Desactivar',
    delete: 'Suprimir',
    deleting: 'Supression...',
    deleted: 'Webhook suprimit',
    deleteTitle: 'Suprimir lo webhook',
    deleteDescPrefix: 'Aqueste suprimirà permanentement',
    deleteDescSuffix: '. Aquò non pòt èsser annulat.',
    deleteFailed: (name: string) => `Impossible de suprimir "${name}"`,
    toggleFailed: (name: string) => `Impossible de metre a jorn "${name}"`,
    newSubscription: 'Novèla subscripcion',
    restarting: 'Passarelha reiniciant...',
    restartNeeded:
      'Los webhooks son activats, mas la passarelha necessita sempre un reinici abans que lo receptor pòtga tornar en linia.',
    restartGateway: 'Reiniciar la passarelha',
    restartingGateway: 'Reiniciant...',
    restartFailed: (detail: string) => `Fracàs del reaviament de la palanca${detail}`,
    enabledRestarting: 'Webhooks activats; passarelha reiniciant...',
    all: '(tot)',
    deliverOnly: 'livrar solament',
    createdTitle: 'Subscripcion creada',
    createdSecretHint: 'Copiatz lo secret ara — es mostrat una sola vès.',
    webhookUrl: 'URL del webhook',
    secretOnce: 'Secret (mostrat una vès)',
    done: 'Fait',
    fieldName: 'Nom',
    fieldNamePlaceholder: 'p.ex. github-push',
    fieldDescription: 'Descripcion',
    fieldDescriptionPlaceholder: 'Quò fa aquest webhook (opcional)',
    fieldEvents: 'Eveniments',
    fieldEventsPlaceholder: 'separats per vergulas, deixatz buit per tot',
    fieldSkills: 'Competéncias',
    fieldSkillsPlaceholder: 'noms de competéncias separats per comas (opcional)',
    fieldDeliver: 'Livrar a',
    fieldDeliverOnly: 'Livrar solament la carga útil',
    fieldPrompt: 'Consigna',
    fieldPromptPlaceholder: "Instruccions per l'agent quan aquest webhook s'active (opcional)",
    nameRequired: 'Nom obligatori',
    create: 'Crear',
    creating: 'Creacion...',
    created: 'Creat',
    createFailed: (detail: string) => `Impossible de crear : ${detail}`,
    copy: 'Copiar',
    deliverOptions: {
      log: 'Registre',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Corrièr electronic',
      github_comment: 'Comentari GitHub'
    }
  },
  profiles: {
    close: 'Tancar los perfils',
    nameHint: "letras minúsculas, xifres, traits d'union, e underscores. Deu començar per una lletra o un xifre.",
    title: 'Perfils',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Cercar perfils...',
    loading: 'Carregament dels perfils...',
    newProfile: 'Novèl profil',
    allProfiles: 'Tots los perfils',
    showAllProfiles: 'Mostrar tots los perfils',
    switchToProfile: name => `Passar a ${name}`,
    manageProfiles: 'Gestionar los perfils…',
    actionsFor: name => `Accions per ${name}`,
    color: 'Colòr…',
    colorFor: name => `Color per ${name}`,
    setColor: color => `Definir la color ${color}`,
    autoColor: 'Automatic',
    noProfiles: 'Cap perfil per ara.',
    selectPrompt: 'Seleccionar un perfil per veire ses detalhs.',
    refresh: 'Actualizar los perfils',
    refreshing: 'Actualizacion dels perfils',
    default: 'per defaut',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'envir.',
    defaultBadge: 'Per defaut',
    rename: 'Renomar',
    renameMenu: 'Renomar…',
    editSoul: 'Modificar SOUL.md…',
    copySetup: 'Copiar la configuracion',
    copying: 'Copiant...',
    modelLabel: 'Modèl',
    skillsLabel: 'Competéncias',
    notSet: 'Pas definitch',
    soulDesc: 'Lo prompt del sistema e las instruccions de persona integradas en aquest perfil.',
    soulOptional: 'opcional',
    soulPlaceholder: mode => `L'instruccion sistèma / la personalitat d'aqueste perfil.
Daissatz void per gardar la valor per defaut de ${mode}.`,
    soulPlaceholderCloned: 'clonat',
    soulPlaceholderEmpty: 'buid',
    unsavedChanges: 'Modificacions no guardadas',
    loadingSoul: 'Carregament de SOUL.md...',
    emptySoul: 'SOUL.md buid — començar a escriure la persona...',
    saving: 'Guardatge...',
    saveSoul: 'Guardar SOUL.md',
    deleteTitle: 'Suprimir lo perfil?',
    deleteDescPrefix: 'Aquest suprimirà',
    deleteDescMid: 'e suprimirà son',
    deleteDescSuffix: 'directori. Aquest non pot èsser annulat.',
    deleting: 'Supression...',
    createDesc: 'Los perfils son ambients OpenAmer independents: config, habilitats, e SOUL.md separats.',
    nameLabel: 'Nom',
    cloneFrom: 'Clonar de',
    cloneFromNone: 'Cap (buid)',
    cloneFromDesc: 'Copia la config, las habilitats, e SOUL.md del perfil font seleccionat.',
    cloneFromDefault: 'Clonar del per defaut',
    cloneFromDefaultDesc: 'Copia la config, las habilitats, e SOUL.md del vòstre perfil per defaut.',
    invalidName: hint => `Nom invalid. ${hint}`,
    nameRequired: 'Lo nom es obligatori.',
    creating: 'Creacion...',
    createAction: 'Crear perfil',
    renameTitle: 'Renomar perfil',
    renameDescPrefix: "Renomar actualiza lo directori del perfil e tots los scripts d'encaissa dins",
    renameDescSuffix: '.',
    newNameLabel: 'Nòu nom',
    renaming: 'Renomacion...',
    created: 'Perfil creat',
    renamed: 'Perfil renomat',
    deleted: 'Perfil suprimit',
    setupCopied: 'Comanda de configuracion copiada',
    soulSaved: 'SOUL.md enregistrat',
    failedLoad: 'Impossible de cargar los perfils',
    failedDelete: 'Impossible de suprimir lo perfil',
    failedCopy: 'Impossible de copiar la comanda de configuracion',
    failedLoadSoul: 'Impossible de cargar SOUL.md',
    failedSaveSoul: "Impossible d'enregistrar SOUL.md",
    failedCreate: 'Impossible de crear lo perfil',
    failedRename: 'Impossible de renomar lo perfil'
  },
  cron: {
    close: 'Tancar cron',
    title: 'Tèchas programadas',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Cercar tèchas cron...',
    loading: 'Cargament de tèchas cron...',
    states: {
      enabled: 'activat',
      scheduled: 'programat',
      running: 'en cors',
      paused: 'pausat',
      disabled: 'desactivat',
      error: 'erròr',
      completed: 'completat'
    },
    deliveryLabels: {
      local: 'Aquest escriptòri',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Corrièr electronic'
    },
    scheduleLabels: {
      daily: 'Quotidian',
      weekdays: 'Jorns de setmana',
      weekly: 'Setmanal',
      monthly: 'Mensuel',
      hourly: 'Orari',
      'every-15-minutes': 'Cada 15 minutas',
      custom: 'Personalizat'
    },
    scheduleHints: {
      daily: 'Cada jorn a 9:00 AM',
      weekdays: 'De diluns a divendres a 9:00 AM',
      weekly: 'Cada diluns a 9:00 AM',
      monthly: 'Lo primier jorn de cada mes a 9:00 AM',
      hourly: 'A cada hora en punt',
      'every-15-minutes': 'Cada 15 minutas',
      custom: 'Sintaxi cron o lengatge natural'
    },
    days: {
      '0': 'Dimenge',
      '1': 'Diluns',
      '2': 'Dimars',
      '3': 'Mèrcre',
      '4': 'Jòus',
      '5': 'Divendres',
      '6': 'Dissabte',
      '7': 'Dimenge'
    },
    dayFallback: value => `jorn ${value}`,
    everyDayAt: time => `Cada jorn a ${time}`,
    weekdaysAt: time => `Los jorns obrièrs a ${time}`,
    everyDayOfWeekAt: (day, time) => `Cada ${day} a ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Cada mes lo jorn ${dayOfMonth} a ${time}`,
    topOfHour: 'A cada hora en punt',
    everyHourAt: minute => `Cada ora a :${minute}`,
    newCron: 'Nòu cron',
    emptyDescNew:
      "Programar un prompt per executar segon una expressió cron. OpenAmer l'executarà e livrarà los resultats a la destinacion que avètz escachat.",
    emptyDescSearch: 'Probau una recèrca mai ampla.',
    emptyTitleNew: 'Cap feina programada encara',
    emptyTitleSearch: 'Cap correspondéncia',
    last: 'Darrièr:',
    next: 'Seguent:',
    noRuns: 'Cap execució encara',
    manage: 'Gestionar',
    showRuns: 'Mostrar las execucions',
    hideRuns: 'Amagar las execucions',
    runHistory: "Istoric d'execucions",
    actionsFor: title => `Accions per ${title}`,
    actionsTitle: 'Accions de tasca cron',
    resume: 'Reprendre lo cron',
    pause: 'Pausar lo cron',
    resumeTitle: 'Reprendre',
    pauseTitle: 'Pausar',
    triggerNow: 'Executar ara',
    edit: 'Modificar lo cron',
    deleteTitle: 'Suprimir la tasca cron?',
    deleteDescPrefix: 'Aquest suprimirà',
    deleteDescSuffix: 'permanentament. Se pararà immediatament.',
    deleting: 'Supression...',
    resumed: 'Cron repris',
    paused: 'Cron en pausa',
    triggered: 'Tasca programada lançada',
    deleted: 'Tasca programada suprimida',
    created: 'Tasca programada creada',
    updated: 'Tasca programada actualizada',
    failedLoad: 'Impossible de cargar las tascas programadas',
    failedUpdate: "Impossible d'actualizar la tasca programada",
    failedTrigger: 'Impossible de lançar la tasca programada',
    failedDelete: 'Impossible de suprimir la tasca programada',
    failedSave: "Impossible d'enregistrar la tasca programada",
    editTitle: 'Modificar la tasca cron',
    createTitle: 'Novèla tasca cron',
    editDesc:
      "Modificatz la planificacion, la consigna o la destinacion. Los cambiaments s'aplican a l'execucion venenta.",
    createDesc:
      "Planificatz l'execucion automatica d'una consigna. Utilizatz la sintaxi cron o una frasa naturala coma « cada 15 minutas ».",
    nameLabel: 'Nom',
    namePlaceholder: 'Resumit del matin',
    promptLabel: 'Consigna',
    promptPlaceholder: 'Resumissètz mos fils Slack pas legits e mandatz-me los 5 mai importants per corrièl...',
    frequencyLabel: 'Frequéncia',
    deliverLabel: 'Mandar a',
    deliverNeedsHomeChannel: "definissètz d'en primièr un canal principal",
    modelLabel: 'Modèl',
    modelDefault: 'Per defaut (modèl global)',
    customScheduleLabel: 'Planificacion personalizada',
    customPlaceholder: '0 9 * * * o los jorns obrièrs a 9 h',
    customHint: 'Expression cron, o frasas coma "cada ora" o "los jorns obrièrs a 9 h".',
    optional: 'Facultatiu',
    promptRequired: 'La consigna es obligatòria.',
    promptScheduleRequired: 'La consigna e la planificacion son obligatòrias.',
    scheduleRequired: 'La planificacion es obligatòria.',
    scriptOnlyEditHint: 'Tasca amb escript solament (sens consigna AI). Identificant de la tasca :',
    saveChanges: 'Enregistrar las modificacions',
    createAction: 'Crear una tasca cron',
    tabs: {
      jobs: 'Tascas',
      blueprints: 'Plans'
    },
    blueprints: {
      tab: 'Plans',
      startFrom: 'Començar a partir de',
      custom: 'Personalizat',
      subtitle: 'Automatisations prontas',
      dialogDesc: 'Complètz los detalhs e programatz-lo.',
      scheduleIt: 'Programar',
      scheduling: 'Programacion...',
      scheduled: 'Plan programat',
      loading: 'Carregament dels plans...',
      failedLoad: 'Falla de carregament dels plans',
      emptyTitle: 'Nen plans disponibles',
      emptyDesc: "Nen plans d'automatisation son disponibles sur aquest backend."
    },
    runOk: "D'acòrdi",
    runFailed: 'Falhit'
  },
  artifacts: {
    search: 'Cercar artifacts...',
    refresh: 'Actualizar artifacts',
    refreshing: "Actualizacion d'artifacts",
    indexing: "Indexacion d'artifacts de la session recenta",
    tabAll: 'Tots',
    tabImages: 'Imatges',
    tabFiles: 'Fichièrs',
    tabLinks: 'Lienç',
    noArtifactsTitle: "Pas cap d'artifactes pas trobat",
    noArtifactsDesc:
      'Las imatges e las sortidas de fichièrs generadas apareisseràn aquí quand las sessions las produiran.',
    failedLoad: 'Fracàs de cargament dels artifactes',
    openFailed: "Fracàs d'obertura",
    itemsImage: 'imatges',
    itemsLink: 'vinculis',
    itemsFile: 'fichièrs',
    itemsGeneric: 'elements',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} de ${total}`,
    goToPage: (itemLabel, page) => `Anar a la pagina ${itemLabel} ${page}`,
    colTitleLink: 'Títol del vincul',
    colTitleFile: 'Nom',
    colTitleDefault: 'Títol / nom',
    colLocationLink: 'URL',
    colLocationFile: 'Camin',
    colLocationDefault: 'Emplaçament',
    colSession: 'Session',
    kindImage: 'imatge',
    kindFile: 'fichièr',
    kindLink: 'vincul',
    chat: 'Bavardatge',
    copyUrl: "Copiar l'URL",
    copyPath: 'Copiar lo camin'
  },
  sidebar: {
    nav: {
      'new-session': 'Novèla sesilha',
      skills: 'Capacitats',
      messaging: 'Messatjariá',
      artifacts: 'Artefactes'
    },
    searchAria: 'Recercar sesilhas',
    searchPlaceholder: 'Recercar sesilhas…',
    clearSearch: 'Escafar la recèrca',
    noMatch: query => `Cap de sesilha correspond pas a “${query}”.`,
    results: 'Resultats',
    pinned: 'Fixat',
    sessions: 'Sessions',
    cronJobs: 'Tâches cron',
    groupAriaGrouped: 'Afichar las sesilhas coma una sola lista',
    groupAriaUngrouped: 'Agrupar las sesilhas per espaci de trabalh',
    showProjects: 'Afichar los projèctes',
    showSessions: 'Afichar las sesilhas',
    groupTitleGrouped: 'Desagrupar las sesilhas',
    groupTitleUngrouped: 'Agrupar per espaci de trabalh',
    allPinned: "Tot aquò es fixat. Desfixar un bavardatge per l'afichar dins los recents.",
    shiftClickHint: 'Clicar Shift sus un bavardatge per lo fixar',
    noWorkspace: "Pas cap d'espaci de trabalh",
    noProject: 'Pas cap de projècte',
    projectEmpty: 'Pas cap de sesilha encara',
    noSessions: 'Pas cap de sesilha encara',
    projects: {
      sectionLabel: 'Projèctes',
      newButton: 'Novèl projècte',
      createTitle: 'Novèl projècte',
      createDesc: 'Nommar un espaci de trabalh e apondre un o mantun dorsièrs.',
      renameTitle: 'Renommar lo projècte',
      addFolderTitle: 'Apondre un dorsièr',
      namePlaceholder: 'p.e. Skunkworks',
      foldersLabel: 'Dorsièrs',
      ideaLabel: 'Idée',
      ideaPlaceholder: "De quina es la natura d'aqueste projècte? (salvat dins IDEA.md)",
      ideaGenerate: 'Generar una idea',
      ideaGenerating: 'Generacion…',
      ideaShuffle: 'Mesclar los modèls',
      noFolders: 'Pas cap de dorsièrs aponduts encara.',
      addFolder: 'Apondre un dorsièr',
      primaryBadge: 'principal',
      removeFolder: 'Suprimir',
      create: 'Crear',
      menu: 'Accions del projècte',
      menuRename: 'Renommar',
      menuAppearance: 'Aparéncia',
      noColor: 'Pas de color',
      menuAddFolder: 'Apondre un dorsièr',
      menuSetActive: 'Definir coma activ',
      menuDelete: 'Escafar',
      reveal: 'Revelar dins lo dorsièr',
      copyPath: 'Copiar lo camin',
      removeFromSidebar: 'Amagar de la barra laterala',
      createFailed: 'Impossible de crear lo projècte',
      staleBackend:
        'Metre a jorn lo backend OpenAmer per crear de projèctes — vòstre backend es mai vèlh que aquesta aplicacion de burèu (Paramètres → Metre a jorn → Backend).',
      deleteConfirm:
        'Aquò suprimís lo projècte salvà de OpenAmer. Los fichièrs, los repos git e los worktrees demanàn intègnats.',
      startWork: 'Novèl worktree',
      newWorktreeTitle: 'Novèl worktree',
      newWorktreeDesc: 'Nomar la branca per aqueste worktree.',
      branchPlaceholder: 'p.e. mon-funcion',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Recercar las branques…',
      baseBranchNone: 'Cap de branca pas trobada',
      startWorkFailed: 'Impossible de crear lo worktree',
      convertBranch: 'Convertir una branca…',
      convertBranchTitle: 'Convertir una branca',
      convertBranchDesc: 'Dobrir las branques seleccionadas, o crear un worktree per una branca libre.',
      convertBranchPlaceholder: 'Recercar las branques…',
      convertBranchInstead: 'Convertir una branca existent',
      branchOpenExisting: 'dobrir',
      branchSwitchHome: "passar a la pagina d'acuèlh",
      branchCreateWorktree: 'novèl worktree',
      branchesLoading: 'Cargament de las branques…',
      noBranches: 'Cap de branca pas trobada',
      removeWorktree: 'Suprimir lo worktree',
      removeWorktreeFailed: 'Impossible de suprimir lo worktree (modificacions pas commitadas?)',
      removeWorktreeConfirm:
        'Suprimir lo de git (suprimís lo dorsièr del worktree; la branca demana), o simplement amagar la lane de la barra laterala e deixar lo worktree sul disc.',
      removeWorktreeDirty:
        'Aqueste worktree a de modificacions pas commitadas. Suprimir fòrt (despreza aquelas modificacions), o simplement amagar la lane e lo gardar sul disc.',
      forceRemove: 'Suprimir fòrt',
      enter: label => `Dobrir ${label}`,
      reorder: label => `Reordenar ${label}`,
      toggle: label => `Alternar las sessions ${label}`,
      back: 'Totes los projèctes'
    },
    newSessionIn: label => `Novèla session dins ${label}`,
    showMoreIn: (count, label) => `Mostrar ${count} mai dins ${label}`,
    loading: 'Cargament…',
    loadMore: 'Cargar mai',
    loadCount: step => `Cargar ${step} mai`,
    row: {
      pin: 'Fixar',
      unpin: 'Desfixar',
      copyId: "Copiar l'ID",
      export: 'Exportar',
      branchFrom: 'Branca',
      rename: 'Renomenar',
      archive: 'Archivar',
      newWindow: 'Novèla fenèstra',
      hideTabBar: "Amagar la barra d'onglets",
      openInNewTab: 'Dobrir dins un onglet novèl',
      openInSplit: 'Dobrir en division',
      copyIdFailed: "Impossible de copiar l'ID de la session",
      actionsFor: title => `Accions per ${title}`,
      sessionActions: 'Accions de la session',
      sessionRunning: 'Session en cors',
      needsInput: 'Necessita vòstra entrada',
      waitingForAnswer: 'En espèra de vòstra responsa',
      finishedUnread: 'Acabat — non legit',
      backgroundRunning: 'Tasca de rèireplan en cors',
      handoffOrigin: platform => `Transmés dempuèi ${platform}`,
      ownedByProfile: profile => `Perfil: ${profile}`,
      renamed: 'Renomenada',
      renameFailed: 'Renomenament fracassat',
      renameTitle: 'Renomenar la session',
      renameDesc: 'Donatz a aquesta convèrsa un títol memorable. Daissatz-la vuèja per escafar.',
      untitledPlaceholder: 'Session sens títol',
      untitledChat: id => `Convèrsa ${id}`,
      ageNow: 'ara',
      ageDay: 'j',
      ageHour: 'h',
      ageMin: 'min'
    },
    dateDivider: {
      today: "Abans d'uèi",
      yesterday: 'Ièr',
      thisWeek: "Mai d'ora aquesta setmana",
      lastWeek: 'La setmana passada',
      thisMonth: "Mai d'ora aqueste mes"
    }
  },
  composer: {
    message: 'Messatge',
    wakingProfile: profile => `Revelhant ${profile}…`,
    placeholderStarting: 'Començant OpenAmer...',
    placeholderReconnecting: 'Reconnexion a OpenAmer…',
    placeholderFollowUp: 'Enviar un seguiment',
    newSessionPlaceholders: [
      'Que bastissèm?',
      'Donar una tasca a OpenAmer',
      'A qué pensas?',
      'Descriure çò que necessitas',
      'Sus qué nos cal trabalhar ?',
      'Demanda quicòm',
      'Comença amb un objectiu'
    ],
    followUpPlaceholders: [
      'Envia una relança',
      'Apond mai de contèxte',
      'Afina la demanda',
      'Qué ven après ?',
      'Contunha',
      'Vai mai luènh',
      'Ajusta o contunha'
    ],
    startVoice: 'Comença una conversacion vocala',
    queueMessage: 'Mete lo messatge en fila',
    steer: "Guidar l'execucion actuala",
    stop: 'Arrestar',
    send: 'Enviar',
    speaking: 'Parla',
    transcribing: 'Transcriu',
    thinking: 'Pensant',
    muted: 'Mut',
    listening: 'Escota',
    muteMic: 'Silenciar lo microfòn',
    unmuteMic: 'Reactivar lo microfòn',
    stopListening: "Arrestar d'escotar e enviar",
    stopShort: 'Arrestar',
    endConversation: 'Acabar la conversacion vocala',
    endShort: 'Acabar',
    stopDictation: 'Arrestar la dictada',
    transcribingDictation: 'Transcripcion de la dictada',
    voiceDictation: 'Dictada vocala',
    speakReplies: 'Legir las responsas a nauta votz',
    stopSpeakingReplies: 'Arrestar de legir las responsas a nauta votz',
    lookupLoading: 'Recèrca…',
    lookupNoMatches: 'Cap de resultat.',
    lookupTry: 'Ensajar',
    lookupOr: 'o',
    commonCommands: 'Comandas comunas',
    hotkeys: 'Atajos de teclado',
    helpFooter: 'òbre lo panel complet · la touche Retòrn arraca',
    commandDescs: {
      '/help': 'lista completa de comandes + atajos de teclado',
      '/clear': 'comença una nova sesion',
      '/resume': 'reprèp una sesion anteriora',
      '/details': 'contròla lo nivèl de detall de la transcripcion',
      '/copy': 'copia la seleccion o lo darrièr messatge de l’assistant',
      '/quit': 'sortir d’OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'referéncia los fichièrs, dorsièrs, URLs e Git',
      'composer.slash': 'paleta de comandes slash',
      'composer.help': 'aquesta ajuda rapide (suprimir per arracar)',
      'composer.sendNewline': 'enviar · Shift+Enter per una novèla linha',
      'composer.sendQueued': 'enviar la pròcha pensada en fila',
      'keybinds.openPanel': 'totes los atajos de teclado',
      'composer.cancel': 'tancar lo popover · anullar l’execucion',
      'composer.history': 'fai alternar lo popover e l’istoric'
    },
    attachUrlTitle: 'Adjunta una URL',
    attachUrlDesc: 'OpenAmer va cercar la pagina e l’incluirà coma context per aquesta pensada.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Incloze l’URL complet, p. e. ',
    attach: 'Adjunta',
    queued: count => `${count} En coa`,
    queuedPaused: count => `${count} En coa — en pausa`,
    attachmentOnly: 'Pensada solament amb pièces jointas',
    emptyTurn: 'Pensada voida',
    attachments: count => `${count} adjunt${count === 1 ? '' : 's'}`,
    editingInComposer: 'Edicion dins lo compositor',
    editingQueuedInComposer: 'Edicion de la pensada en fila dins lo compositor',
    queueEdit: 'Editar',
    queueSendNext: 'Seguent',
    queueSend: 'Enviar',
    queueDelete: 'Suprimir',
    queueResume: 'Reprèp',
    queueResumeTip: 'Pausat per l’arrèst — reprèp l’enviament de las pensadas en fila',
    queueStuckTitle: 'Messatge en fila pas enviat',
    queueStuckBody:
      'Una pensada en fila a continuat de fallar l’enviament. Es encara en la fila — tries de l’enviar de novèl.',
    previewUnavailable: 'Previsualizacion indisponible',
    previewLabel: label => `Apercebut ${label}`,
    couldNotPreview: label => `Impossible de previsualizar ${label}`,
    removeAttachment: label => `Suprimir ${label}`,
    dictating: 'A dictar',
    preparingAudio: 'Prepara l’audio',
    speakingResponse: 'A dire la responsada',
    readingAloud: 'Lectura a viva voz',
    themeSuggestions: 'Sugestions de tema de burèu',
    noMatchingThemes: 'Cap de tema correspondent.',
    themeTryPre: 'Tracta ',
    themeTryPost: '.',
    attachLabel: 'Adjunta',
    files: 'Fichièrs…',
    folder: 'Dorsièr…',
    images: 'Imatges…',
    pasteImage: 'Colar una imatge',
    url: 'URL…',
    promptSnippets: 'Fragments de prompt…',
    tipPre: 'Consèlh : tipeja ',
    tipPost: ' per referenciar los fichièrs dins lo text.',
    snippetsTitle: 'Fragments de prompt',
    snippetsDesc: 'Escolh un prompt de partida per largar dins lo compositor.',
    dropFiles: 'Laca los fichièrs per los adjuntar',
    dropSession: 'Laca per liar aquesta conversacion',
    snippets: {
      codeReview: {
        label: 'Revizion de codi',
        description: 'Audita lo cambiament actual per las regressions, los cases limins e los tests que mancan.',
        text: 'Té, reviza aquò per las bugs, las regressions e los tests que mancan.'
      },
      implementationPlan: {
        label: 'Plan d’implementacion',
        description: 'Esbossatz una apròcha abans de tocar lo còdi per que lo diff demòre focalizat.',
        text: "Fasètz un plan d'implementacion concís abans de modificar lo còdi."
      },
      explainThis: {
        label: 'Explicatz aquò',
        description: 'Explicatz pas a pas cossí fonciona lo còdi seleccionat e metètz de ligams cap als fichièrs clau.',
        text: 'Explicatz cossí fonciona aquò e indicatz-me los fichièrs clau.'
      }
    },
    promptLab: {
      title: 'Laboratòri de consignas',
      description: 'Cercar, navigar per tèma o enregistrar vòstras pròprias consignas.',
      searchPlaceholder: 'Trobar de consignas',
      saved: 'Consignas enregistradas',
      savedEmpty: 'Cap de consigna enregistrada pel moment',
      topicsTitle: 'Tèmas',
      showLess: 'Mostrar mens',
      showMore: 'Mostrar mai',
      filterAll: 'Totas',
      filterCore: 'OpenAmer',
      filterOwn: 'Las miás',
      empty: 'Cap de consigna correspond pas',
      emptyHint: 'Causir un autre tèma o escafar la recèrca.',
      newPrompt: 'Consigna novèla',
      newPromptTitle: 'Títol',
      newPromptBody: 'Tèxte de la consigna amb [emplaçadors]',
      savePrompt: 'Enregistrar la consigna',
      cancelPrompt: 'Anullar',
      bookmark: 'Apondre la consigna als favorits',
      unsavePrompt: 'Levar la consigna dels favorits',
      removePrompt: 'Suprimir la consigna',
      suggestedByCore: 'Suggerida per OpenAmer',
      createdByYou: 'Creada per vos',
      insertHint: "sus una consigna, l'inserís dins lo compositor",
      topics: {
        analyze: 'Analisar',
        ask: 'Demandar',
        assist: 'Assistir',
        followUp: 'Relançar',
        code: 'Còde',
        create: 'Crear',
        edit: 'Modificar',
        learn: 'Aprene',
        optimize: 'Optimizar',
        personalize: 'Personalizar',
        prepare: 'Preparar',
        troubleshoot: 'Diagnosticar'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Comparar l’analisi assistida per IA amb l’analisi manuala per [purpose]: fòrças, punts cècs e quin metòde ganha per cada cas.',
          title: 'Comparar l’IA amb l’analisi manuala'
        },
        'compare-options': {
          body: 'Listar los avantatges e los inconvenients de [Option A] e [Option B] per [project] segon los metesisses critèris, puèi recomandar un amb la rason.',
          title: 'Pesar las opcions A e B'
        },
        'compare-history': {
          body: 'Comparar los resultats de [projects or approaches] sus [time range] e extraire las leiçons que s’aplican encara.',
          title: 'Comparar los resultats passats'
        },
        'summarize-differences': {
          body: 'Resumir las principalas diferéncias entre [tool 1] e [tool 2] per [use case] dins un tablèu: capacitat, cost, esfòrç, risc.',
          title: 'Resumir las diferéncias entre las aisinas'
        },
        'root-cause': {
          body: 'Analisar [symptom] e separar la causa raiç de l’efièch segondari. Per cada ipotèsi, nomenar la verificacion que la falsariá.',
          title: 'Separar la causa del simptòma'
        },
        'measure-claim': {
          body: 'Ma afirmacion es [claim]. Definir la mesura exacta que la provariá o la refutariá, puèi executar-la e donar lo nombre.',
          title: 'Transformar una afirmacion en una mesura'
        },
        'clarify-scope': {
          body: 'Abans d’implementar [task], demanda-me las cinc questions que las responsas cambiarián mai lo dessenh.',
          title: 'Esclarzir abans de bastir'
        },
        'challenge-assumptions': {
          body: 'Listar totas las ipòtesis que aqueste plan fa sus [area]. Indicar qualas son verificadas e qualas son endevinacions.',
          title: 'Exposar las ipòtesis amagadas'
        },
        'whats-missing': {
          body: "Què manca aicí per dire [goal] acabat? Nomenar los lacunes en las prèvas, la documentacion e lo tractament d'errors, cadun a despart.",
          title: 'Què manca encara'
        },
        'decision-record': {
          body: 'Escribir un breu registre de decision per [decision] : lo context, las opcions consideradas, la eleccion, las consequéncias e çò que lo aniria revèrser.',
          title: 'Escribir un registre de decision'
        },
        'second-opinion': {
          body: 'Agir coma un revisor esceptic de [plan or code]. Onde apostarièria que se rompèsse en primièr, e qual es la proteccion la mai barata contra aquò?',
          title: 'Demandar un segond avís'
        },
        'plan-my-day': {
          body: 'Triar lo trabalh pendent de projècte per impacte e triar las tres cosas que deuriéi far uèi, amb la rason de cada una.',
          title: 'Planificar ma jornada'
        },
        'summarize-thread': {
          body: 'Resumir aquesta conversacion : las decisions preses, las questions pendentas e çò que passa aprèp. Mantenèr lo jos de 150 mots.',
          title: 'Resumir aqueste fil'
        },
        'draft-reply': {
          body: "Redactar una respuesta a [message] dins ma vos : curta, factuala, sense emplissar. Nomenar l'unica cosa que me cal encara de eles.",
          title: 'Redactar una respuesta'
        },
        checklist: {
          body: "Transformar [goal] en una lista de verificacion ordonada amb una etapa de verificacion per cada element, per que res pòsca èsser marcat d'acabat sens prèvas.",
          title: 'Transformar aquò en una lista de verificacion'
        },
        'meeting-notes': {
          body: "Transformar aquestas notas en tasques d'accion amb un responsable e una etapa seguenta, puèi listar çò que es pas encara decidit.",
          title: 'De las notas a las accions'
        },
        'resume-work': {
          body: "Legir l'estat actual de projècte e me dire exactament ont nos èrem arrests, çò que es verificat e la sola etapa seguenta.",
          title: 'Reprendre ont nos èrem arrests'
        },
        'find-open-todos': {
          body: 'Cercar dins projècte TODO, FIXME e los camins de codi a mitat, puèi los classar per risc se los daissam.',
          title: 'Trobar los fins en suspens'
        },
        'recap-session': {
          body: 'Far lo recap de la darrièra sesion sus [topic] : çò que a cambiat sus lo disc, çò que es èra solament afirmat e çò que encara a besonhs de prèvas.',
          title: 'Recap de la darrièra sesion'
        },
        'catch-up-changes': {
          body: 'Mostrar me çò que a cambiat dins aqueste depòsit dempuèi [date or commit] e separar los cambiaments de comportament dels refactors e de la formatacion.',
          title: 'Actualizar los cambis'
        },
        'restore-context': {
          body: 'Reconstruire mon contèxt per [task] a partir del depaus e de las nòtas: çò que fa, cossí es testat e ont se trinca abitualament.',
          title: 'Restaurar mon contèxt'
        },
        'code-review': {
          body: 'Revisar lo cambiament actual per regressions, cases limit abandonats e tests mancants. Raportar los resultats per gravetat, amb lo fichièr e la linha.',
          title: 'Revision de còdi'
        },
        'implementation-plan': {
          body: "Escriure un plan cort d'implementacion abans de tocar lo còdi: fichièrs, òrdre dels cambis, riscs e cossí se verifica cada etapa.",
          title: "Plan d'implementacion"
        },
        'explain-this': {
          body: "Explicar cossí fonciona e indicar los fichièrs clau: ponch d'intrada, flux de donadas e la part pas evidenta.",
          title: 'Explicar aqueste còdi'
        },
        'write-tests': {
          body: 'Escriure los tests que mancan a aqueste cambiament, comprés un que falle abans de la correccion. Los executar e mostrar la sortida.',
          title: 'Escriure los tests mancants'
        },
        'find-bug': {
          body: 'Trobar perqué arriba [symptom]. Formular una sola ipotèsi a cada còp, la provar o la rebutar amb una mesura, e sonque après cambiar lo còdi.',
          title: 'Trobar lo bug'
        },
        'tighten-diff': {
          body: 'Reduire aqueste cambiament al diff mai pichon que resòlv lo problèma. Listar çò que caldriá daissar de costat e perqué.',
          title: 'Gardar lo diff pichon'
        },
        'scaffold-feature': {
          body: "Bastir [feature] de cap a la fin: modèl de donadas, ponch d'intrada, tests e documentacion. Nomenar cada fichièr que creatz.",
          title: 'Bastir una foncionalitat'
        },
        'write-readme': {
          body: "Escriure un README per aqueste projècte: çò que fa, cossí l'executar, cossí verificar que fonciona e las limitas conegudas.",
          title: 'Escriure lo README'
        },
        'api-endpoint': {
          body: "Apondre un ponch d'accès per [resource]: rota, validacion, cases d'error e un test per cada cas. Seguir los patrons existents.",
          title: "Apondre un ponch d'accès"
        },
        'ui-component': {
          body: 'Bastir [component] amb los primitius existents: estats de cargament, vuege, error e plen, mai accès amb lo clavier.',
          title: "Bastir un compausant d'interfàcia"
        },
        'sample-data': {
          body: "Generar de donadas d'exemple realisticas per [entity]: 20 linhas que mòstran los cases limit que l'interfàcia deu suportar.",
          title: "Generar de donadas d'exemple"
        },
        'rename-across': {
          body: 'Tornar [old name] en [new name] dins totes los luòcs ont es utilizat, incloses los tests, la doc e la configuracion. Mostrar la lista abans de modificar.',
          title: 'Tornar dins la base de còdi'
        },
        'extract-function': {
          body: 'Extraire [block] dins una foncion nomenada amb un test. Mantener lo comportament identic e dire perque lo nom es just.',
          title: 'Extraire una foncion'
        },
        'migrate-api': {
          body: 'Migrar [call site] cap a [new API]. Enumerar totas las diferéncias de comportament e cobrir cada una amb un test.',
          title: 'Migrar cap a la novèla API'
        },
        'update-deps': {
          body: "Actualizar [dependency] a la version compatibla mai novèla, executar los controls, e raportar çò que s'es cassat amb lo diff que l'a corregit.",
          title: 'Actualizar las dependéncias'
        },
        'format-pass': {
          body: 'Executar lo formatador sus [path] dins un commit separat per que la pròxima modificacion real siegue legibla. Prouver que lo diff es solament de formatacion.',
          title: 'Passada solament de formatacion'
        },
        'tour-codebase': {
          body: "Donar me una visita de lectura dins aquesta base de còdi: los cinc fichièrs que lo expliquan mai, dins l'òrdre just, amb una frasèza per cada.",
          title: 'Visitar la base de còdi'
        },
        'teach-concept': {
          body: 'Ensenhar me [concept] a partir de çò que ja sai de [related thing], amb un exemple resolgut e una trapèla.',
          title: 'Ensenhar me lo concèpte'
        },
        'trace-dataflow': {
          body: 'Traçar [value] dempuèi ont entra dins lo sistèma fins a ont es stockat e afichat. Nomenar cada etapa pel fichièr e la foncion.',
          title: 'Traçar lo flux de donadas'
        },
        'quiz-me': {
          body: 'Questionar me sus [topic] amb cinc questions de difficultat creissenta, puè explicar las que me mancan.',
          title: 'Questionar me'
        },
        'reading-list': {
          body: 'Donar me una lista de lectura curta sus [topic]: primièr las fonts primariás, per cada una çò que respón e çò que pas.',
          title: 'Preparar una lista de lectura'
        },
        'profile-hotpath': {
          body: 'Profilar [path or function] e nomenar los tres mai grans còsts amb de números. Cambiar pas res fins a la repeticion de la mesura.',
          title: 'Profilar lo camin crit'
        },
        'reduce-tokens': {
          body: 'Reduire per la mitat lo còst de tokens de [prompt or request] sens perdre las parts que cambian la respuesta. Mostrar lo davant e lo aprèp.',
          title: 'Reduire lo còst de tokens'
        },
        'cache-plan': {
          body: "Concepbir lo cache per [call]: la clau, l'invalidacion, lo risc d'obsolètat e lo test que pròva qu'una lectura obsolèta pòt pas averne.",
          title: 'Aponde una cache'
        },
        'query-tuning': {
          body: "Fas [query] mai rapid e mostra lo plan abans e aprèp. Se lo plan non cambia, digue-o e s'escampa.",
          title: 'Regla la consulta'
        },
        'bundle-size': {
          body: 'Explica çò que fèt [bundle] créisser de [size] e retire-lo sens cambiar lo comportament. Prèva la diferéncia de talha.',
          title: 'Reduís lo bundle'
        },
        'set-tone': {
          body: "A partir d'ara respond en [tone, per ex. brusc e curt]. Tén lo còdi e los commits en anglés.",
          title: 'Fixa lo ton'
        },
        'set-format': {
          body: "Respond amb lo resultat prèmier, aprèp al maximum tres linhas d'argument. Pas de prèambule, pas de resum a la fin.",
          title: 'Fixa lo format de la respuesta'
        },
        'define-boundaries': {
          body: 'Memóra aquestas règras per aqueste projècte: totjorn [fàz aqueste], jamai [fàz aqueste]. Aplica-las sens demandar mai.',
          title: 'Define lo que cal far e lo que cal pas far'
        },
        'remember-context': {
          body: 'Enregistra aqueste còntèxt duradís: [fact]. Utiliza-lo dins las sessions futures sens demandar.',
          title: 'Memóra aqueste còntèxt'
        },
        'explain-my-style': {
          body: 'Lija mes darrièrs messatges e descriu mon estil de trabalh en cinc punts, aprèp dis-me çò que deuriès cambiar per i adapted.',
          title: 'Lija mon estil'
        },
        'release-checklist': {
          body: "Escribe la lista de control de la sortida per [version]: çò que es verificat, çò que parte, çò que s'anuncia e lo declencheur de retorn.",
          title: 'Lista de control de la sortida'
        },
        'migration-plan': {
          body: "Escribe lo plan de migracion per [change]: l'òrdre de las etapas, çò que pòt córrer dos còps en segur e coma verificar cada etapa.",
          title: 'Plan de migracion'
        },
        'test-plan': {
          body: 'Escribe lo plan de tèsts per [feature]: los cas que comptan, un tèst per cas, e qual tu escririas primièr.',
          title: 'Plan de tèsts'
        },
        'risk-register': {
          body: "Enumera los riscos de [plan] amb la probabilitat, l'impacte e lo senal mai bon mercat per cada un.",
          title: 'Registre dels riscos'
        },
        'rollback-plan': {
          body: 'Escribe lo plan de retorn per [change]: las etapas exactas de retorn, las donas que cal conservar e coma prèvar que lo retorn a foncionat.',
          title: 'Plan de retorn'
        },
        'debug-repro': {
          body: 'Construsir la reproduccion mai petita de [bug] e mostrar que fracassa. Cap de correccion abans que la reproduccion siegue fiable.',
          title: 'Construsir una reproduccion'
        },
        'read-stacktrace': {
          body: 'Legir aquesta traça de la pila, nomenar lo premier quadre que nos aparten e dire que estat avia lo codici en aquel moment.',
          title: 'Legir la traça de la pila'
        },
        'flaky-test': {
          body: "Descobrir per que [test] es instable: es lo temps, l'estat compartit o l'environament? Raportar las prèvas, puèi corregir la causa.",
          title: 'Domar un test instable'
        },
        'env-diff': {
          body: "Comparar l'environament ont [thing] fonciona amb celui ont fracassa: versions, camins, variables d'environament, permissions.",
          title: 'Comparar los environaments'
        },
        'recover-state': {
          body: 'Aqueste estat es cassat: [symptom]. Determinar çò que es totjorn intacte, far una còpia de seguretat, puèi reparar pas a pas, amb una etapa verificabla a cada còp.',
          title: 'Recuperar un estat cassat'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agents',
    background: count => `${count} Rèireplan`,
    subagents: count => `${count} Sosagent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Tascas ${done}/${total}`,
    running: 'En cors',
    stop: 'Arrestar',
    dismiss: 'Tampar',
    exit: code => `Sortir ${code}`,
    coding: {
      title: 'Arbre de trabalh',
      noBranch: 'Sens branca',
      detached: 'destacat',
      clean: 'Net',
      changed: count => `${count} modificats`,
      ahead: count => `${count} en davant`,
      behind: count => `${count} en darrièr`,
      review: 'Revisar',
      close: 'Tampar',
      openChanges: 'Dobrir modificacions',
      openFile: 'Dobrir fichièr',
      stage: 'Indexar',
      unstage: 'Desindexar',
      stageAll: 'Indexar tot',
      viewAsTree: 'Veire en arbre',
      viewAsList: 'Veire en lista',
      revert: 'Anullar',
      revertAll: 'Anullar tot',
      revertConfirm:
        "Abandonar las modificacions d'aqueste fichièr e lo restablir a l'estat validat? Aquò se pòt pas anullar.",
      revertAllConfirm:
        "Abandonar cada modificacion e restablir los fichièrs a l'estat validat? Aquò pòt pas èsser anullat.",
      staged: 'Indexat',
      noChanges: 'Cap de modificacion',
      notRepo: 'Es pas un depaus git',
      noDiff: 'Cap de diferéncia a mostrar',
      scopeUncommitted: 'Pas validat',
      scopeBranch: 'Branca',
      scopeLastTurn: 'Darrièr torn',
      commit: 'Validar',
      commitAndPush: 'Validar e empénher',
      commitPlaceholder: 'Messatge (⌘↵ per validar)',
      generateCommitMessage: 'Generar lo messatge de validacion',
      stopGenerating: 'Arrestar la generacion',
      createPr: 'Crear PR',
      openPr: 'Dobrir PR',
      ghMissing: 'Installar la CLI de GitHub (gh) e se connectar per dobrir de PR',
      agentShip: 'Demandar a OpenAmer de dobrir una PR',
      agentShipPrompt:
        'Revisar las modificacions actualas, las cometre amb un messatge de commit convencional clar, butar la branca e dobrir una demanda de traccion.',
      newBranch: 'Branca novèla',
      branchOffFrom: base => `Branca novèla a partir de ${base}`,
      switchTo: branch => `Passar a ${branch}`,
      switchFailed: branch => `Impossible de passar a ${branch}`,
      worktrees: 'Arbres de trabalh'
    }
  },
  updates: {
    stages: {
      idle: 'Preparacion…',
      prepare: 'Se prepara…',
      fetch: 'Telecargament…',
      pull: 'Quasi i sèm…',
      pydeps: 'Acabament…',
      update: "Actualizacion d'OpenAmer…",
      rebuild: "Reconstruccion de l'aplicacion de burèu…",
      restart: "Reaviada d'OpenAmer…",
      done: 'Actualizacion acabada',
      manual: 'Actualizar dempuèi vòstre terminal',
      guiSkew: "Actualizar l'aplicacion de burèu",
      error: 'Actualizacion en pausa'
    },
    checking: "Recèrca d'actualizacions…",
    checkFailedTitle: 'Impossible de verificar las mesas a jorn',
    tryAgain: 'Tornar ensajar',
    notAvailableTitle: 'Mesa a jorn pas disponibla',
    unsupportedMessage: 'Aquesta version d’OpenAmer se pòt pas metre a jorn dempuèi l’aplicacion.',
    connectionRetry: 'Verificatz vòstra connexion e tornatz ensajar.',
    latestBody: 'Utilizatz la darrièra version.',
    latestBodyBackend: 'Lo backend utiliza la darrièra version.',
    allSetTitle: 'Tot es prèst',
    availableTitle: 'Nova mesa a jorn disponibla',
    availableBody: 'Una novèla version d’OpenAmer es prèsta d’installar.',
    availableTitleBackend: 'Mesa a jorn del backend disponibla',
    availableBodyBackend: 'Una version mai recenta del backend OpenAmer connectat es prèsta d’installar.',
    availableBodyNoChangelog:
      'Una version mai recenta es prèsta. Las nòtas de version son pas disponiblas per aqueste tipe d’installacion.',
    updateNow: 'Actualizar ara',
    maybeLater: 'Benlèu mai tard',
    moreChanges: count => `+ ${count} mai de modificacions ${count === 1 ? '' : 's'} inclusas.`,
    manualTitle: 'Actualizar dempuèi vòstre terminal',
    manualBody:
      'Avètz installat OpenAmer dempuèi la linha de comanda, doncas las actualizacions se fan tanben aquí. Pegatz aquò dins vòstre terminal :',
    manualPickedUp: 'OpenAmer prendrà la version novèla al pròxim lançament.',
    guiSkewTitle: 'Actualizar l’aplicacion d’ordenador',
    guiSkewBody:
      'Lo backend foguèt actualizat, mas aqueste paquet de l’aplicacion d’ordenador es pas estat cambiat. Actualizatz o tornatz installar l’aplicacion d’ordenador OpenAmer (vòstre AppImage / .deb / .rpm) per la far correspondre.',
    copy: 'Copiar',
    copied: 'Copiat',
    done: 'Acabat',
    applyingBody:
      'Lo programa de mesa a jorn d’OpenAmer pren la mança dins sa pròpria fenèstra e torna dubrir OpenAmer automaticament a la fin. Dobrigatz pas OpenAmer vos meteis pendent la mesa a jorn.',
    applyingBodyBackend:
      'Lo servici dorsalièr remot aplica la mesa a jorn e va reiniciar. OpenAmer se reconnecta automaticament quand torna.',
    applyingClose: 'Aquesta fenèstra se va barrar pendent la mesa a jorn, puèi OpenAmer se torna dubrir tot sol.',
    errorTitle: 'La mesa a jorn s’es pas acabada',
    errorBody: 'Cap de problèma — se perdèt pas res. Podètz tornar ensajar ara.',
    notNow: 'Pas ara',
    applyStatus: {
      preparing: 'Mesa a jorn del servici dorsalièr…',
      pulling: 'Servici dorsalièr en mesa a jorn…',
      restarting: 'Lo servici dorsalièr reinicia per cargar la mesa a jorn…',
      notAvailable: 'Mesa a jorn pas disponibla per aqueste servici dorsalièr.',
      failed: 'La mesa a jorn del servici dorsalièr a fracassat.',
      noReturn:
        'Lo servici dorsalièr es pas tornat en linha. La mesa a jorn es benlèu pas acabada — verificatz l’òst del servici dorsalièr.'
    },
    appErrors: {
      updateLocked:
        'Meteja anullada: una autra fenèstra OpenAmer o un terminal amb openamer en cors manté aquesta installacion dobèrta. Tampar e tornar.',
      updateFailed: 'La meteja es pas estada complida. Pas de problèmas — res es pas perdut. Podètz tornar ara.'
    }
  },
  install: {
    stageStates: {
      pending: 'En espèra',
      running: 'En installacion',
      succeeded: 'Fait',
      skipped: 'Ignorat',
      failed: 'Fracassat'
    },
    oneTimeTitle: 'OpenAmer necessita una installacion una sola vira',
    unsupportedDesc: platform =>
      `L'installacion automatica a la primièra avada es pas disponibla sus ${platform} encara. Dobrir Terminal e executar la comanda çaijós, puèi reaviar aquesta aplicacion. Las avadas seguentas ignoraran aquesta etapa.`,
    installCommand: "Comanda d'installacion",
    copyCommand: 'Copiar comanda',
    viewDocs: "Veire las documentacions d'installacion",
    installTo: "S'installarà a",
    retryAfterRun: 'Ai executat — tornar',
    setupChoiceTitle: 'Configurar OpenAmer Desktop',
    setupChoiceDesc:
      'Connectar aquesta aplicacion a un portal OpenAmer que gerissètz ja, o installar OpenAmer localament sus aqueste ordenador.',
    connectExistingTitle: 'Connectar a un OpenAmer existent',
    connectExistingShort: 'Connectar existent',
    connectExistingDesc:
      "Utilizar un backend distant amb un token de sesilha o una connexion per navegador. Cap installacion local s'aviarà pas.",
    installLocalTitle: 'Installar OpenAmer localament',
    installLocalDesc:
      'Telecargar OpenAmer, crear son environament Python, e executar lo backend sus aqueste ordenador.',
    localStartUnavailable: "L'installacion local a pas pogut s'aviar. Reaviar OpenAmer Desktop e tornar.",
    remoteSetupTitle: 'Connectar a un OpenAmer existent',
    remoteSetupDesc:
      "Picar l'URL de vòstre portal. OpenAmer Desktop detectarà se necessita un token o una connexion per navegador.",
    remoteUrlTitle: 'URL del portal',
    remoteUrlDesc: "Utilizar l'URL de basa del portal OpenAmer, amb https:// quand es distant.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: "Detectant l'autentificacion del portal...",
    probeError: "Impossible d'arribar a aquel portal OpenAmer.",
    identityProvider: "vòstre proveidor d'identitat",
    authTitle: 'Autentificacion',
    authNeedsOauth: provider => `Se connecter amb ${provider} abans de testar aqueste portal.`,
    authSignedIn: 'Connexion per navegador complida.',
    connected: 'Connectat',
    signIn: 'Se connecter',
    signInWith: provider => `Se connecter amb ${provider}`,
    enterUrlFirst: 'Picar un URL de portal per primièr.',
    signInIncomplete: "La fenèstra de connexion s'es tampada abans que l'autentificacion s'aviés complida.",
    tokenTitle: 'Token de sesilha',
    tokenDesc: 'Pegar lo token de sesilha dempuèi lo fichièr .env del portal distant.',
    pasteSessionToken: 'Pegar lo token de sesilha',
    incompleteSignInTest: 'Se connecter abans de testar aqueste portal amb OAuth.',
    incompleteTokenTest: 'Picar un token de sesilha abans de testar aqueste portal.',
    testConnection: 'Testar la connexion',
    testSucceeded: (baseUrl, version) => `Connectat a ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Aplicar e reconnectar',
    backToSetup: 'Enrere',
    failedTitle: "L'installacion a fracassat",
    settingUpTitle: "Configurar l'Agent OpenAmer",
    finishingTitle: 'Terminant',
    failedDesc:
      "Una des las etapas d'installacion a fracassat. Sus Windows, aquò pòt passar se una autra instance CLI o desktop OpenAmer es en cors. Arrestar totes las instances OpenAmer en cors, puèi tornar. Consultar las detalhs çaijós o lo log del desktop per la transcripció completa.",
    activeDesc:
      "Aquò es una configuracion una sola vira. L'installador OpenAmer telecarga las dependéncias e configura vòstra maquina. Las avadas seguentas ignoraran aquesta etapa.",
    progress: (completed, total) => `${completed} de ${total} etapas complidas`,
    currentStage: stage => ` -- ara: ${stage}`,
    fetchingManifest: "Recuperant lo manifest de l'installador...",
    error: 'Error',
    hideOutput: "Amagar la sortida de l'installador",
    showOutput: "Afichar la sortida de l'installador",
    lines: count => `${count} linha${count === 1 ? '' : 's'}`,
    noOutput: 'Pas encara de sortida.',
    cancelling: 'Anullant...',
    cancelInstall: "Anullar l'installacion",
    transcriptSaved: 'Transcripció completa salvada a',
    copiedOutput: 'Copiat!',
    copyOutput: 'Copiar la sortida',
    reloadRetry: 'Recargar e tornar ensajar'
  },
  onboarding: {
    headerTitle: 'Anem a configurar OpenAmer Agent',
    headerDesc:
      'Connectatz un fornisseire de modèls per començar a conversar. La majoritat de las opcions demandan un sol clic.',
    preparingInstall: "OpenAmer acaba l'installacion. Aquò pren generalament mens d'una minuta al primièr lançament.",
    starting: 'Aviam OpenAmer…',
    lookingUpProviders: 'Recèrca de provesidors...',
    collapse: 'Reduire',
    otherProviders: 'Autres provesidors',
    haveApiKey: 'Ai una clau API',
    chooseLater: 'Causirèi un provesidor mai tard',
    recommended: 'Recomandat',
    connected: 'Connectat',
    featuredPitch: "Un abonament, 300+ modèls d'avantgarda — la manièra recomandada de far foncionar OpenAmer",
    fireworksPitch: "API dirècta de modèls — modèls d'avantgarda albergats per Fireworks",
    openRouterPitch: 'Una clau, de centenats de modèls — una causida per defaut solida',
    apiKeyOptions: {
      fireworks: {
        short: 'API dirècta de modèls',
        description: 'Accès dirècte als modèls albergats per Fireworks AI.'
      },
      openrouter: {
        short: 'una clau, fòrça modèls',
        description:
          'Òsta de centenats de modèls darrièr una clau unica. Bona causida per defaut per las installacions novèlas.'
      },
      openai: {
        short: 'Modèls de classa GPT',
        description: 'Accès dirècte als modèls OpenAI.'
      },
      gemini: {
        short: 'Modèls Gemini',
        description: 'Accès dirècte als modèls Google Gemini.'
      },
      xai: {
        short: 'Modèls Grok',
        description: 'Accès dirècte als modèls xAI Grok.'
      },
      local: {
        short: 'autoallotjat',
        description:
          'Puntatz OpenAmer cap a un endpoint local o autoallotjat compatible amb OpenAI (vLLM, llama.cpp, Ollama, etc).'
      }
    },
    backToSignIn: 'Tornar a la connexion',
    getKey: 'Obténer una clau',
    replaceCurrent: 'Remplaça la valor actuala',
    pasteApiKey: 'Pega la clau API',
    localApiKeyPlaceholder: "Clau API (facultativa — solament se vòstre punt d'accès ne demanda una)",
    couldNotSave: "Impossible de salvar l'identificant.",
    connecting: 'Connexion',
    update: 'Actualizar',
    flowSubtitles: {
      pkce: 'Durbís vòstre navigador per vos connectar, puèi contunha aquí',
      device_code: 'Durbís una pagina de verificacion dins vòstre navigador — OpenAmer se connècta automaticament',
      external: 'Connectatz-vos un còp dins vòstre terminal, puèi tornatz a la discussion'
    },
    startingSignIn: provider => `Començam la connexion per ${provider}...`,
    verifyingCode: provider => `Verificam vòstre còdi amb ${provider}...`,
    connectedProvider: provider => `${provider} connectat`,
    connectedPicking: provider => `${provider} connectat. Causida d'un modèl per defaut...`,
    signInFailed: 'La connexion a fracassat. Tornatz ensajar.',
    pickDifferentProvider: 'Causissètz un autre fornidor',
    signInWith: provider => `Connexion amb ${provider}`,
    openedBrowser: provider => `Avèm dobèrt ${provider} dins vòstre navigador.`,
    authorizeThere: 'Autorizatz OpenAmer aquí.',
    copyAuthCode: "Copiatz lo còdi d'autorizacion e pegatz-lo çaijós.",
    pasteAuthCode: "Pegatz lo còdi d'autorizacion",
    reopenAuthPage: "Tornar dobrir la pagina d'autorizacion",
    autoBrowser: provider =>
      `Avèm dobèrt ${provider} dins vòstre navigador. Autorizatz OpenAmer aquí e seretz connectat automaticament — res de copiar ni de pegar.`,
    reopenSignInPage: 'Tornar dobrir la pagina de connexion',
    waitingAuthorize: 'Esperam que vos autorizetz...',
    externalPending: provider =>
      `${provider} se connècta per sa pròpria CLI. Executatz aquesta comanda dins un terminal, puèi tornatz e causissètz «M'ai connectat» :`,
    signedIn: "M'ai connectat",
    deviceCodeOpened: provider => `Avèm dobèrt ${provider} dins vòstre navegador. Picatz aqueste còde aquí :`,
    reopenVerification: 'Tornar dobrir la pagina de verificacion',
    copy: 'Copiar',
    defaultModel: 'Modèl per defaut',
    freeTier: 'Nivèl gratuit',
    pro: 'Professional',
    free: 'Gratuit',
    price: (input, output) => `${input} en entrada / ${output} en sortida per Mtok`,
    change: 'Cambiar',
    startChatting: 'Començar',
    docs: provider => `${provider} documentacion`
  },
  modelPicker: {
    title: 'Cambiar de modèl',
    current: 'actual:',
    unknown: '(desconegut)',
    search: 'Filtrar fornidors e modèls...',
    noModels: 'Cap de modèl trobat.',
    addProvider: 'Apondre un fornidor',
    loadFailed: 'Impossible de cargar los modèls',
    noAuthenticatedProviders: 'Cap de fornidor autentificat.',
    pro: 'Pro',
    proNeedsSubscription: 'Los modèls Pro necessitan un abonament OpenAmer pagat.',
    free: 'Gratuit',
    freeTier: 'Nivèl gratuit',
    priceTitle: "Prètz d'entrada / de sortida per milion de getons",
    wasPrice: 'èra'
  },
  modelVisibility: {
    title: 'Modèls',
    search: 'Cercar de modèls',
    noAuthenticatedProviders: 'Cap de provesidor autentificat.',
    addProvider: 'Apondre un provesidor…'
  },
  shell: {
    windowControls: 'Contraròtles de la fenèstra',
    paneControls: 'Contraròtles del panèl',
    appControls: "Contraròtles de l'aplicacion",
    modelMenu: {
      search: 'Cercar de modèls',
      noModels: 'Cap de modèl trobat',
      editModels: 'Modificar los modèls…',
      refreshModels: 'Actualizar los modèls',
      fast: 'Rapid'
    },
    modelOptions: {
      noOptions: "Cap d'opcion per aqueste modèl",
      options: 'Opcions',
      thinking: 'Pensament',
      fast: 'Rapid',
      effort: 'Esfòrç',
      minimal: 'Minimal',
      low: 'Bas',
      medium: 'Mejan',
      high: 'Naut',
      xhigh: 'Extra naut',
      max: 'Maximum',
      ultra: 'Ultra',
      updateFailed: "Mesa a jorn de l'opcion de modèl fracassada",
      fastFailed: 'Mesa a jorn del mòde rapid fracassada'
    },
    gatewayMenu: {
      gateway: 'Passarèla',
      connected: 'Connectat',
      connecting: 'Connexion',
      offline: 'Fòra linha',
      inferenceReady: 'Inferéncia prèsta',
      inferenceNotReady: 'Inferéncia pas prèsta',
      checkingInference: "Verificacion de l'inferéncia",
      disconnected: 'Desconnectat',
      openSystem: 'Dobrir lo panèl del sistèma',
      connection: label => `Connexion: ${label}`,
      recentActivity: 'Activitat recenta',
      viewAllLogs: 'Veire totes los registres →',
      messagingPlatforms: 'Plataformas de messatjariá'
    },
    approvalMode: {
      title: "Mòde d'aprobacion",
      ariaLabel: mode => `Mòde d'aprobacion: ${mode}`,
      manual: 'Manual',
      manualDescription: 'Demandar abans las accions que necessitan aprobacion',
      smart: 'Intelligent',
      smartDescription: 'Avaluar automaticament las accions e demandar quand cal',
      off: 'Desactivat',
      offDescription: "Executar sens demandas d'aprobacion"
    },
    statusbar: {
      unknown: 'desconegut',
      restart: 'reiniciar',
      update: 'metre a jorn',
      updateInProgress: 'Metre a jorn en cors',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} en retard sus ${branch}`,
      desktopVersion: version => `OpenAmer Burèu v${version}`,
      backendVersion: version => `Servidor v${version}`,
      clientLabel: version => `clien v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `A distància: ${host}`,
      connectionCloud: host => `Nube: ${host}`,
      connectionCloudTooltip: host => `Connectat a OpenAmer Nube a ${host} · clicatz per gerir`,
      connectionSshTooltip: host => `Connectat per SSH a ${host} · clicatz per gerir`,
      connectionRemoteTooltip: host => `Connectat al backend distant ${host} · clicatz per gerir`,
      backendLabel: version => `servidor v${version}`,
      commit: sha => `consignament ${sha}`,
      branch: branch => `branca ${branch}`,
      closeCommandCenter: 'Tampar lo Centre de Comanda',
      openCommandCenter: 'Dobrir lo Centre de Comanda',
      showTerminal: 'Afichar lo terminal',
      hideTerminal: 'Amagar lo terminal',
      gateway: 'Passarèla',
      gatewayReady: 'prèst',
      gatewayNeedsSetup: 'necessita configuracion',
      gatewayChecking: 'verificant',
      gatewayConnecting: 'connectant',
      gatewayOffline: 'desconnectat',
      gatewayRestarting: 'reaviant…',
      gatewayTitle: "Estat del portal d'inferéncia OpenAmer",
      agents: 'Agents',
      closeAgents: 'Tampar los agents',
      openAgents: 'Dobrir los agents',
      subagents: count => `${count} sosagent${count === 1 ? '' : 's'}`,
      failed: count => `${count} fracassat`,
      running: count => `${count} en cors`,
      cron: 'Cron',
      openCron: 'Dobrir los prètz cron',
      webhooks: 'Notificacions web',
      openWebhooks: 'Dobrir los webhooks',
      starmap: 'Grafico de memòria',
      openStarmap: 'Dobrir lo grafico de memòria',
      turnRunning: 'En cors',
      currentTurnElapsed: 'Temps actual transcorrent',
      contextUsage: 'Utilizacion del context',
      contextUsagePanel: {
        categories: {
          conversation: 'Conversacion',
          mcp: 'MCP',
          memory: 'Memòria',
          rules: 'Reglas',
          skills: 'Competéncias',
          subagent_definitions: 'Definicions de subagents',
          system_prompt: 'Prompt del sistèma',
          tool_definitions: "Definicions d'aisinas"
        },
        empty: 'Pas encara de donadas de context',
        loading: 'Cargament del desgloce…',
        percentFull: percent => `${percent}% plen`,
        title: 'Utilizacion del context',
        tokenSummary: (used, max) => `${used} / ${max} Getons`
      },
      openContextUsage: "Dobrir lo desgloce d'utilizacion del context",
      session: 'Sessió',
      runtimeSessionElapsed: 'Temps de session en cors',
      yoloOn:
        'YOLO activat — aprova automaticament las comandas perilhòusas. Clicatz per desactivar. Shift+clic activa/désactiva globalament.',
      yoloOff:
        'YOLO desactivat — clicatz per aprovar automaticament las comandas perilhòusas. Shift+clic activa/désactiva globalament.',
      modelNone: 'pas cap',
      noModel: 'pas cap de model',
      switchModel: 'Cambiar de model',
      openModelPicker: 'Dobrir lo selector de model',
      modelPinned: "Fixat per vos; las novèlas conversacions l'utilizan al luòc del per defaut de las Paramètres",
      modelTitle: (provider, model) => `Modèl · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Barra laterala drecha',
    panelsAria: 'Panèls de la barra laterala drecha',
    files: 'Sistèma de fichièrs',
    terminal: 'Terminal',
    noFolderSelected: 'Pas cap de dorsièr seleccionat',
    changeCwdTitle: 'Cambiar lo dorsièr de trabalh',
    remotePickerTitle: 'Seleccionar un dorsièr distant',
    remotePickerDescription: 'Percórrer los dorsièrs sul backend connectat.',
    remotePickerSelect: 'Seleccionar lo dorsièr',
    folderTip: cwd => `${cwd} — clicar per cambiar de repertòri`,
    openFolder: 'Dobrir lo dorsièr',
    refreshTree: "Actualizar l'arborescéncia",
    collapseAll: 'Reduire totes los dorsièrs',
    previewUnavailable: 'Apercebut indisponible',
    couldNotPreview: path => `Impossible d'apercebut ${path}`,
    noProjectTitle: 'Pas cap de projècte',
    noProjectBody: 'Dobrir un projècte per percórrer ses fichièrs e revisar las modificacions.',
    noProjectOpen: 'Pas cap de projècte dobèrt',
    noDiffs: 'Cap de diferéncias',
    unreadableTitle: 'Illesible',
    unreadableBody: error => `Impossible de legir aqueste dorsièr (${error}).`,
    emptyTitle: 'Vuèit',
    emptyBody: 'Aqueste dorsièr es vuèit.',
    treeErrorTitle: "Error d'arbre",
    treeErrorBody: "L'arbre dels fichièrs a rencontrat una error en afichar aqueste dorsièr.",
    tryAgain: 'Tornatz ensajar',
    loadingTree: "Cargament de l'arbre dels fichièrs",
    loadingFiles: 'Cargament dels fichièrs',
    terminalHide: 'Amagar lo terminal',
    terminalsAria: 'Terminaux',
    terminalNew: 'Terminal novèl',
    terminalCloseOthers: 'Tampar los autres',
    terminalCloseAll: 'Tampar tot',
    addToChat: 'Apondre al chat'
  },
  zones: {
    showHeader: "Mostrar l'entèsta",
    hideHeader: "Amagar l'entèsta",
    minimize: 'Minimizar',
    restore: 'Restaurar',
    closeRunningTitle: "Tampar l'onglet en cors?",
    closeRunningBody:
      "Aquesta discussion fonciona encara (o espera vòstra entrada). Tampar l'onglet l'amaga — la session garda son progrès e se pòt tornar dobrir dempuèi la barra laterala.",
    closeRunningConfirm: "Tampar l'onglet",
    closeOthers: 'Tampar los autres',
    closeToRight: 'Tampar a drecha',
    closeAll: 'Tampar tot',
    newSessionTab: 'Onglet de session novèla',
    split: dir => `Dividir ${dir}`,
    move: dir => `Desplaçar ${dir}`,
    dirUp: 'amont',
    dirDown: 'avalon',
    dirLeft: 'esquèrra',
    dirRight: 'dreta',
    pluginDisabled: pluginId => `Extension "${pluginId}" desactivada`,
    pluginDisabledBody: 'Reactivar-la dins Paramètres → Extensions per tornar mostrar lo panèl.',
    missingPane: paneId => `panèl mancant : ${paneId}`,
    editTitle: 'Disposicions',
    editHint:
      'Causissètz una disposicion, o arrossegatz los panèls entre las zònas. Clic drech sus una zòna per la devesir.',
    reset: 'Reïnicializar',
    templates: 'Modèls',
    custom: 'Personalizat',
    newGridLayout: 'Novèla disposicion de grasilha',
    saveCurrentAs: "Salvar l'arranjament actual coma modèl",
    nameLayoutPlaceholder: 'Nomar aquesta disposicion…',
    deletePreset: name => `Suprimir ${name}`,
    zoneEditorTitle: 'Editor de zònas',
    editorHintPre: 'clic per devesir · ',
    editorHintPost:
      ' invertís la linha · arrossegatz entre zònas per fusionar · arrossegatz las bòrdas comunas per redimensionar',
    templateColumns: 'Colomnas',
    templateRows: 'Linhas',
    templateGrid: 'Grasilha',
    templatePriority: 'Prioritat',
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Fusionar ${count} zonas`,
    customZoneName: count => `Zona personalizada ${count}`,
    layoutNamePlaceholder: fallback => `Nom de disposicion (${fallback})`,
    saveApply: 'Enregistrar e aplicar',
    notExpressible: "Aquesta disposicion s'engrana (molinet) — pas encara exprimibla coma partiments imbricats",
    zoneCount: count => `${count} zonas`
  },
  assistant: {
    thread: {
      loadingSession: 'Cargament de la session',
      showEarlier: 'Mostrar los messatges anteriors',
      loadingResponse: 'OpenAmer es a cargar una responsa',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Pensant',
      today: time => `Uèi, ${time}`,
      yesterday: time => `Ièr, ${time}`,
      copy: 'Copiar',
      refresh: 'Actualizar',
      moreActions: "Mai d'accions",
      branchNewChat: 'Brancar dins un novèl chat',
      dismissError: "Ignorar l'error",
      readAloudFailed: 'La lectura en votz nauta a fracassat',
      preparingAudio: "Preparant l'àudio...",
      stopReading: 'Arrestar la lectura',
      readAloud: 'Lèger a votz alta',
      editMessage: 'Editar lo messatge',
      expandMessage: 'Expandir lo messatge',
      scrollToBottom: "Defilar jusqu'a la fin",
      stop: 'Arrestar',
      restorePrevious: 'Restaurar lo pont de control anterior',
      restoreCheckpoint: 'Restaurar lo pont de control',
      restoreFromHere: "Restaurar lo pont de control — relançar a partir d'aquesta prompt",
      restoreTitle: 'Restaurar a aquest pont de control?',
      restoreBody: "Tot çò que ven aprés aquesta prompt es removut de la conversacion, e la prompt se relança d'ací.",
      restoreConfirm: 'Restaurar e relançar',
      restoreNext: 'Restaurar lo pont de control seguent',
      goForward: 'Anar en avant',
      sendEdited: 'Enviar lo messatge editat',
      attachingFile: 'Ajauntando…'
    },
    approval: {
      gatewayDisconnected: "La passarela OpenAmer n'es pas conectada",
      sendFailed: "Impossible d'enviar la resposta d'aprobacion",
      run: 'Executar',
      command: 'Comanda',
      moreOptions: "Mais opcions d'aprobacion",
      allowSession: 'Autorizar aquesta session',
      alwaysAllowMenu: 'Autorizar totjorn…',
      jumpToApproval: 'Aprobacion necessària',
      reject: 'Rejetar',
      alwaysTitle: 'Autorizar totjorn aquesta commanda?',
      alwaysDescription: pattern =>
        `Aqueste a a a lo patron “${pattern}” a vostra lista d'autorisacion permanenta (~/.openamer/config.yaml). OpenAmer ne demandara mai mai per a comandas coma aquesta — dins aquesta session o dins las seguentas.`,
      alwaysAllow: 'Autorizar totjorn'
    },
    clarify: {
      notReady: "La clarificacion de la demanda n'es pas pronta encara",
      gatewayDisconnected: "La passarela OpenAmer n'es pas conectada",
      sendFailed: "Impossible d'enviar la resposta de clarificacion",
      loadingQuestion: 'Carregament de la question…',
      other: 'Autre (escrivetz vostra resposta)',
      placeholder: 'Escrivetz vostra resposta…',
      skip: 'Sautar',
      skipped: 'Sautat',
      continueLabel: 'Continuar',
      lateAnswer: (question, choice) => `Re: "${question}" — ma resposta: ${choice}`,
      lateAnswerTip: 'Esboçar aquesta resposta coma un messatge de seguiment',
      lateAnswerHint:
        "Aquesta prompt n'espera mai mai. Escolhissatz una opcion per l'esboçar coma un messatge de seguiment."
    },
    tool: {
      code: 'Còdi',
      copyCode: 'Copiar lo còdi',
      renderingImage: "Rendissage de l'imatge",
      copyOutput: 'Copiar la sortida',
      copyCommand: 'Copiar la commanda',
      copyContent: 'Copiar lo contingut',
      copyUrl: "Copiar l'URL",
      copyResults: 'Copiar los resultats',
      copyQuery: 'Copiar la requeta',
      copyFile: 'Copiar lo fichier',
      copyPath: 'Copiar lo camin',
      outputAlt: "Sortida de l'ostal",
      rawResponse: 'Resposta bruta',
      copyActivity: "Copiar l'activitat",
      recoveredOne: 'Recuperat aprés 1 pas faliu',
      recoveredMany: count => `Recuperat aprés ${count} pas falius`,
      failedOne: '1 pas a faliu',
      failedMany: count => `${count} etapes fallidas`,
      statusRunning: 'En cours',
      statusError: 'Errada',
      statusRecovered: 'Recuperat',
      statusDone: 'Finit',
      actions: {
        read: 'Lèit',
        reading: 'Lègent',
        opened: 'Kert',
        opening: 'Dobrissent',
        failedToOpen: 'Impossible de dobrir',
        searched: 'Cercat',
        searching: 'En cèrca',
        ran: 'Executat',
        running: 'En cors',
        ranCode: 'Còde executat',
        runningCode: "Programacion d'escripts"
      },
      prefixes: {
        browser: 'Navegador',
        web: 'Ret'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `En cors ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `En cors ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Element de pagina clicat',
          pending: 'Clicant element de pagina',
          pendingAction: 'Clicant'
        },
        browser_fill: {
          done: 'Camp de formulari emplenat',
          pending: 'Emplenant camp de formulari',
          pendingAction: 'Emplenant'
        },
        browser_navigate: {
          done: 'Pagina dobèrta',
          pending: 'Dobrissent la pagina',
          pendingAction: 'Dobrissent'
        },
        browser_snapshot: {
          done: 'Instantanèu de pagina capturat',
          pending: 'Capturant instantanèu de pagina',
          pendingAction: 'Capturant'
        },
        browser_take_screenshot: {
          done: "Captura d'ecran capturada",
          pending: "Captura d'ecran",
          pendingAction: 'Captura'
        },
        browser_type: {
          done: 'Escrich sus la pagina',
          pending: 'Escrivent sus la pagina',
          pendingAction: 'Escrivent'
        },
        clarify: {
          done: 'Question pausada',
          pending: 'Pausant una question',
          pendingAction: 'Pausant'
        },
        cronjob: {
          done: 'Trabalh cron',
          pending: 'Programacion del trabalh cron',
          pendingAction: 'Programacion'
        },
        edit_file: {
          done: 'Fichièr modificat',
          pending: 'Edicion del fichièr',
          pendingAction: 'Edicion'
        },
        execute_code: {
          done: 'Còde executat',
          pending: 'Escriptatge',
          pendingAction: 'Escriptatge'
        },
        image_generate: {
          done: 'Imatge generada',
          pending: "Generacion d'imatge",
          pendingAction: 'Generacion'
        },
        list_files: {
          done: 'Fichièrs listats',
          pending: 'Listatge de fichièrs',
          pendingAction: 'Listatge'
        },
        patch: {
          done: 'Fichièr pedaçat',
          pending: 'Aplicacion de pegat al fichièr',
          pendingAction: 'Aplicacion de pegats'
        },
        read_file: {
          done: 'Legir lo fichièr',
          pending: 'Lectura del fichièr',
          pendingAction: 'Lectura'
        },
        search_files: {
          done: 'Fichièrs cercats',
          pending: 'Recèrca de fichièrs',
          pendingAction: 'Recèrca'
        },
        session_search_recall: {
          done: 'Istoric de session cercat',
          pending: "Recèrca dins l'istoric de session",
          pendingAction: 'Recèrca'
        },
        terminal: {
          done: 'Comanda executada',
          pending: 'Executant la comanda',
          pendingAction: 'Executant'
        },
        todo: {
          done: 'Tascas actualizadas',
          pending: 'Actualizant las tascas',
          pendingAction: 'Actualizant'
        },
        vision_analyze: {
          done: 'Imatge analizat',
          pending: "Analizant l'imatge",
          pendingAction: 'Analizant'
        },
        web_extract: {
          done: 'Pagina web legida',
          pending: 'Legint la pagina web',
          pendingAction: 'Legint'
        },
        web_search: {
          done: 'Cercat sul web',
          pending: 'Recèrca sul web',
          pendingAction: 'Recèrca'
        },
        write_file: {
          done: 'Fichièr modificat',
          pending: 'Modificacion del fichièr',
          pendingAction: 'Modificacion'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'La passarelha OpenAmer es pas connectada',
    sudoSendFailed: "Impossible d'enviar lo senhal sudo",
    secretSendFailed: "Impossible d'enviar lo secret",
    sudoTitle: "Senhal d'administrator",
    sudoDesc:
      'OpenAmer a besonh de vòstre senhal sudo per executar una comanda privilegiada. Es enviat sonque a vòstre agent local.',
    sudoPlaceholder: 'senhal sudo',
    secretTitle: 'Secret requist',
    secretDesc: "OpenAmer a besonh d'una credenciala per contunhar.",
    secretPlaceholder: 'valor secret'
  },
  desktop: {
    audioReadFailed: "Impossible de legir l'àudio enregistrat",
    sessionUnavailable: 'Session indisponible',
    createSessionFailed: 'Impossible de crear una session novèla',
    promptFailed: "L'invitacion a fracassat",
    providerCredentialRequired: "Ajustatz una credenciala de provesidor abans d'enviar vòstre primièr messatge.",
    emptySlashCommand: 'comanda barra vuèja',
    desktopCommands: 'Comandas del burèu',
    skillCommandsAvailable: count => `${count} comandas de competéncias disponiblas.`,
    warningLine: message => `avertiment: ${message}`,
    yoloArmed: 'YOLO armat per aquesta conversacion',
    yoloOff: 'YOLO desactivat',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} per aquesta session`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Impossible de commutar YOLO',
    profileStatus: current =>
      `Perfil: ${current}. Utilizatz /profile <name> o lo selector "Sessió novèla" per començar una conversacion dins un autre perfil.`,
    unknownProfile: 'Perfil desconegut',
    noProfileNamed: (target, available) => `Cap de perfil nomenat "${target}". Disponibles: ${available}`,
    newChatsProfile: name => `Las conversacions novèlas utilizaràn lo perfil ${name}.`,
    setProfileFailed: 'Impossible de definir lo perfil',
    sttDisabled: 'La transcripcion vocala es desactivada dins los paramètres.',
    stopFailed: "Impossible d'arrestar",
    regenerateFailed: 'Impossible de regenerar',
    editFailed: 'La modificacion a fracassat',
    resumeFailed: 'La represa a fracassat',
    resumeStrandedTitle: 'Impossible de cargar aquesta session',
    resumeStrandedBody:
      'La connexion a aquesta session a fracassat e los ensages automatics an abandonat. Verificatz que la passarèla fonciona, puèi tornatz ensajar.',
    resumeRetry: 'Tornar ensajar',
    nothingToBranch: 'Ren a brancar',
    branchNeedsChat: 'Començatz o reprenètz una discussion abans de brancar.',
    sessionBusy: 'Session ocupada',
    branchStopCurrent: 'Aturatz lo torn actual abans de brancar aquesta discussion.',
    branchNoText: 'Aqueste messatge a pas de tèxte per brancar.',
    branchTitle: n => `Esbòç: Branca #${n}`,
    branchFailed: 'Brancar a fracassat',
    deleteFailed: 'La supression a fracassat',
    archived: 'Archivat',
    archiveFailed: "L'archivatge a fracassat",
    cwdChangeFailed: 'Lo cambiament de repertòri de travail a fracassat',
    cwdStagedTitle: 'Repertòri de travail en espera',
    cwdStagedMessage:
      'Redemarratz lo backend de burèu per aplicar los cambiaments de repertòri de travail a aquesta sesion activa.',
    modelSwitchFailed: 'Lo cambiament de modèl a fracassat',
    sessionExported: 'Sesion exportada',
    sessionExportFailed: 'Pas cap de exportar la sesion',
    imageSaved: 'Imatge salvada',
    downloadStarted: 'Lo telecargament a comensat',
    restartToUseSaveImage: "Redemarratz OpenAmer Desktop per usar Salvar l'imatge.",
    restartToSaveImages: 'Redemarratz OpenAmer Desktop per salvar los imatges',
    imageDownloadFailed: "Lo telecargament de l'imatge a fracassat",
    openImage: "Dobrir l'imatge",
    downloadImage: "Telecargar l'imatge",
    savingImage: "Enregistra l'imatge",
    imagePreviewFailed: "L'aperçu de l'imatge a fracassat",
    imageAttach: "Atachar l'imatge",
    imageWriteFailed: "Fracàs d'escriure l'imatge sus lo disc.",
    imageAttachFailed: "L'atachament de l'imatge a fracassat",
    attachImages: 'Atachar los imatges',
    clipboard: 'Pressapapiers',
    noClipboardImage: "Cap d'imatge trobat dins lo pressapapiers",
    clipboardPasteFailed: 'Lo collage del pressapapiers a fracassat',
    dropFiles: 'Depòsa los fichièrs',
    handoff: {
      pickPlatform: 'Causissètz una destination',
      success: platform => `Passat a ${platform}. Repren aquí a tot moment.`,
      systemNote: platform => `↻ Passat a ${platform} — repren aquí a tot moment.`,
      failed: error => `Passatge fracassat: ${error}`,
      timedOut: 'Delai depassat en esperar la passarela. `openamer gateway` es en execució?'
    }
  },
  errors: {
    genericFailure: 'Qualque cosa a anat mal',
    boundaryTitle: "Qualque cosa s'es copada dins l'interfàcia",
    boundaryDesc: "La vista a.Basicament cap d'error. Vos discussions e los vòstres paramètres son a l'abon.",
    reloadWindow: 'Recargar la fenèstra',
    openLogs: 'Dobrir los registres'
  },
  ui: {
    search: {
      clear: 'Esbòra la recèrca'
    },
    pagination: {
      label: 'paginacion',
      previous: 'Prec',
      previousAria: 'Anar a la pagina anterior',
      next: 'Seguent',
      nextAria: 'Anar a la pagina seguenta'
    },
    sidebar: {
      title: 'Barra laterala',
      description: 'Aficha la barra laterala mobila.',
      toggle: 'Bascular la barra laterala'
    }
  },
  menu: {
    file: 'Fichièr',
    view: 'Vista',
    agent: 'Agent',
    help: 'Ajuda',
    newSession: 'Nova session',
    settings: 'Parametres',
    sidebar: 'Barra lateral',
    fileBrowser: 'Explorador de fichièrs',
    layoutEditor: 'Editor de disposicion',
    skills: 'Competéncias',
    cron: 'Tàs programadas',
    profiles: 'Perfils',
    agents: 'Agents',
    artifacts: 'Artefactes',
    keybinds: 'Raccourcis de teclat',
    about: "A prop d'OpenAmer",
    search: 'Recercar',
    language: 'Lenga',
    theme: 'Tèma',
    themeLight: 'Clàr',
    themeDark: 'Escur',
    themeSystem: 'Sistèma'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent es prèst.',
          'Qué construïm auèi?',
          'Començatz ont volètz.',
          'Vòstre espaci de travail, a una prompt de distància.',
          'Prèst quand vos siatz.'
        ],
        bodies: [
          "Posez una question, pegatz un error, o indicatz-me un depòt. Pòdi legir lo còdi, executar d'utans e vos ajudar a lliurar.",
          'Describètz la tasca amb vòstres pròpras paraules. Causiré los bons utans, esplicaré mon plan e vos consultaré abans las etapas riscadas.',
          'Depòsatz un chemin de fichièr, una traça de pila o una idèja en borrador. Investigaré, prepausaré las etapas seguentas e mantindré tot reversib.',
          "Cercatz dins lo depòt, modificatz los fichièrs, executatz los tests, dobritz los PR. Dites-me l'objektif e ieu farai las parts mecanicas.",
          'Escrivètz una tasca, una question o un fragment. Me soveniré de la sesion, citaré mas fonts e me stoparai per vos demandar quand doubti.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ sus qué travalhèm?',
          "*s'estira* prèst per codar, nya",
          'mrrp! nova sesion dobèrta',
          'còrda en aut, grapas amagadas',
          'nyaaa~ openamer a rapòrtar'
        ],
        bodies: [
          'pegatz un fichièr, grapatz un bug, o lancètz-me un depòt. me botaré sus los tests que fracassan e deixaré de diffs nets, nyan~',
          'describètz la tasca. corregiré, testaré e ronronarai sus vòstre PR. attention - mosquejo los imports pas utilizats!',
          'dòtz-me un objectiu e lo seguiré dins lo còdi. legir, modificar, executar - tot amb la còrda nerviosa.',
          'pegatz un error o un plan. depuro coma cacè: en silenci, a fons, amb qualque zoomie de temps en temps.',
          'ditz lo mot e legirai vòstres fichièrs, executarai vòstres tests e me curlarai dins vòstra branch amb un commit ben ordenat.'
        ]
      },
      concise: {
        headlines: ['Prèst.', "En espera d'una entrada", 'Vai.', 'En espèra', 'Ton torn'],
        bodies: [
          'Descriu la tasca. O farai.',
          'Pèga de còde, errors o un objectiu. Respostas cortas, edicions rapidas.',
          'Demanda. Legirai de fichièrs, executarai de tèsts, liurarai de pedaç. Sens farfalhas.',
          'Una linha sufís. Espandirai solament quand es important.',
          'Comanda, question o camin de fichièr. Me ocupi de la rèsta.'
        ]
      },
      creative: {
        headlines: [
          "Un depòt vuèg, un cursor qu'espèra",
          'Tela nòva, compilador caud',
          'Fasèm quicòm',
          'Fichièr nòu, possibilitats nòvas',
          'La musa es brancada'
        ],
        bodies: [
          'Qué bastirem? Pegatz una idèa, una foncion mièg trencada o un sòmi. Ne farai un esbòs e li donarai forma.',
          'Donatz-me una espurnha — una foncionalitat, una refactorizacion, un prototipe fòl — e ne farai de còdi que podètz executar.',
          "Descrivètz çò qu'existís pas encara. Reunirai de tèsts, de fichièrs e d'APIs dins un esbòs foncional.",
          'Portatz una intencion, pas una especificacion. Podèm prototipar lèu, rafinar mai tard e reescriure lo mond dins las marges.',
          "Diga'm çò que cèrques. Tornarai mesclar d'exemples, adaptarai d'extrachs e daissarai un commit net darrièr."
        ]
      },
      helpful: {
        headlines: [
          'Prèst quand o vòles',
          'Cossí pòdi ajudar uèi?',
          'Començam',
          "Diga'm çò que te cal",
          'Bonjorn, OpenAmer aicí'
        ],
        bodies: [
          'Demanda-me de dobrir un repo, executar de tèsts, corregir un bug o preparar una PR. Te guidarai per las etapas.',
          "Indica-me un fichièr, pega una error o descriu çò que construisses. Prendrai lo relèu a partir d'aquí.",
          'Ensaja: revisar mon diff, executar la suite de tèsts o explicar aquesta foncion. Demanda çò que vòles sus ton còde.',
          'Pòdi modificar de fichièrs, executar de comandas, cercar sul web e te guidar dins de bugs malaisits. Descriu simplament la tasca.',
          'Parteja un camin de repo o una question per començar. Gardi de responsas claras e fau de ligams cap als fichièrs que tòqui.'
        ]
      },
      hype: {
        headlines: [
          'ANEM-I ! PRÈST A LIURAR !',
          'OPENAMER EN LINHA. ANEM!',
          'Session novèla, de victòrias sens fin',
          'ABSOLUTAMENT A PUNT',
          'Prèst. Tan prèst. Tròp prèst.'
        ],
        bodies: [
          'Pega aquel bug, aquel repo, aquela idèa fòla de foncionalitat - SOI A FONS. Diffs netas. Tèsts verds. ARA METEIS.',
          'Daissa ta tasca e gaita-me cosinar. Fichièrs legits, tèsts executats, PR dubèrts - uèi PERDEM PAS, amic.',
          "Pòrta lo bug mai salvatge qu'as. Legirai, corregirai, testarai, farai lo commit coma se ma vida ne dependèsse. ANEM!",
          'Descriu la tasca. Passarai pels fichièrs a tota velocitat, esclafarai los tèsts que fracassan e daissarai un commit que tua. Anem, anem, anem.',
          'Una pichona error de picada o un refactor colossal - pauc importa. Uèi liuri de còdi net. Ditz la tasca e TRABALHEM.'
        ]
      },
      kawaii: {
        headlines: [
          'holaaa! a punt per ajudar! (^_^)',
          'OpenAmer-chan es aquí! <3',
          'codem ensemble!! :3',
          'en espera de ton desir~',
          'prèst e content! (>.<)'
        ],
        bodies: [
          'pega una anomalia o un camin de fichièr e o corregirai amb fòrça doçor. tèsts, diferéncias, PRs - tot amb un suènh extra! *espurle*',
          'diga-me çò que fas! aimi las refactorizacions, los pichons ajudants, e los grands depauses espaurugants (>w<)',
          'daissa una error, un objectiu, o un dorsièr entièr. o metrai en òrdre amb fòrça amor e un messatge de commit net!',
          'una tasca a la vegada, facha netament! pòdi lançar de tèsts, corregir de fichièrs, e far que ton depaus se sentisca acoledor tornamai <3',
          'diga bonjorn o pega una traça de pila! cap de tasca tròp pichona, cap de depaus tròp embolhat. lo desembolharem ensemble!'
        ]
      },
      noir: {
        headlines: [
          'Un autre depaus, una autra nuèch plujosa',
          'Lo cursor parpelleja. Ieu tanben.',
          'OpenAmer. Investigador de còdi.',
          'Nuèch tranquilla, invitacion dubèrta',
          'Cap de cas tròp pichon'
        ],
        bodies: [
          "Digatz-me çò qu'es trencat. Legirai los fichièrs, levarai las empremtas e daissarai una diferéncia sus l'escritòri abans deman matin.",
          'Avètz un error. Ieu ai de paciéncia e un terminal. Nomatz lo cas e lo trabalharai fins que parle.',
          "Pegatz la traça de pila, lo fichièr suspect, l'alibi. Legissi entre las linhas e torni amb la vertat.",
          'Cada error daissa una pista. Donatz-me lo repositori e una pista - la seguirèi, la corregirèi e clauserèi lo fichièr.',
          'Una fauta de picatge, un error de segmentacion, tota una arquitectura poirida - donatz-me las claus. Tornarai amb de tèsts nets.'
        ]
      },
      philosopher: {
        headlines: [
          'Programar es enquerir. Demandatz.',
          'Un cursor que cluca, un esperit dobèrt',
          'Començatz per una sola question',
          'Consideratz lo còde, puèi parlatz',
          "Lo repositori pas examinat merita pas d'èsser executat"
        ],
        bodies: [
          'Quin problèma se tròba davant vos? Descrivez-lo, e examinarem sa forma, sa causa e sa solucion.',
          'Cada error es una question desguisada. Partejatz la vòstra; legirai, raonarai e tornarai amb una responsa - e una correccion.',
          'Que volètz bastir o comprendre? Raissonarai a partir de los premisses fundamentals, editarai e verifiquerei amb los tèstes.',
          'Describatz la fin que cercatz. La persecuirai per los fichiers, los tèstes e la documentacion, e raportarai çò que trobèri pel camins.',
          'Partatge un chemin, una enigma o un principi. Seguirai la logica, prepausarai una modificacion e justificarei cada edicion.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Prèts a navegar lo repositori',
          'OpenAmer al timon, arr',
          'Qual es la tasca, capità?',
          'Àncoras levadas, clavièr prèst',
          "I jo! En espera d'òrdres"
        ],
        bodies: [
          'Nomenatz vòstra presa — un bug, una foncion, un tèst maldit — e la seguirai jos, companhon. Diffs pel butin.',
          'Mostratz-me las cartas (lo còdi) e patcharai lo cascòt, tiraré los canons (los tèstes), hissarai un PR net.',
          'Encolatz un error o un plan, malgrat puèrc. Navegarai lo stack trace e totornaré un tresor: tèstes verts.',
          "Ditz-me ont X marca lo luèc. Liure, edite e commite amb la disciplina d'una tripacion ben fòrta, arr.",
          'Balha-me un bug, un camin de repositori o una idèa fòla. Saquejarai la documentacion e tornarai amb de còdi que fonciona.'
        ]
      },
      shakespeare: {
        headlines: [
          'Diga, quina tasca aportas ?',
          'Escota ! OpenAmer es prèst',
          'Quinas novèlas de ton repositori ?',
          'La scèna es prèsta, lo cursor parpelheja',
          'Parla, e agirai'
        ],
        bodies: [
          'Parla de ton bug, de ton fichièr, de ton test cansat, e lo remendarai amb una man de saberut e un diff onèst.',
          'Nomena lo còdi que te turmenta. Lo legirai, lo revisarai e liurarai un pedaç plan bèl e net.',
          'Presenta ta traça de pila o ton sòmi. Percorrerai de fichièrs, executarai de tests e farai un rapòrt en vèrses plan simples.',
          'Descriu ton objectiu, brave senhor o madama. Tas brancas seràn podadas, tes bugs gitats del reialme.',
          "Una linha d'intencion sufís. Legissi, editi, cometi - e daissi ton istoric sens taca."
        ]
      },
      surfer: {
        headlines: [
          'Eh, companh, quina es la tasca ?',
          'Las èrsas son netas, prèst a codar',
          "Sus la plancha a l'invit",
          "Encatat d'ajudar, fraire",
          'La marèa monta, lo cursor parpèla'
        ],
        bodies: [
          "Manda un fichièr, un bug, una traça de pila salvatja - passarai l'onda. Diffs nets, tèsts verds, cap de casuda.",
          'Pega lo camin de ton depaus o lo bug que te tirassa. Ramam dedins, lo reparem, ramam defòra. Facil.',
          'Digas-me lo genre: foncionalitat, refactoratge, correccion urgenta. Lançi los tèsts, liuri lo patch, e demòri suau, fraire.',
          "Bug grand? Pichona fauta? Reescritura completa? Mostra solament. Ieu m'ocupe del còde; tu repausa amb los commits fòrts.",
          "Nomena la tasca e partèm. Legissi, editi, tèsti, e daissi un commit mai lis que una patrolha de l'alba."
        ]
      },
      teacher: {
        headlines: [
          'La classa comença',
          'Qué aprendèm uèi?',
          'Prèst a te guidar pas a pas',
          'Pòrta-me una question',
          'Començam per las basas'
        ],
        bodies: [
          'Demanda sus un fichièr, un concèpte o una error. Explicarai lo perqué, pas solament la correccion, e mostrarai un exemple trabalhat.',
          'Pega de còdi per revisar, una error per depurar o un concèpte per desembolhar. Te guidarai pas a pas.',
          'Partatja lo problèma. Lo coparai en partidas, explicarai caduna, e te daissarai capable de resòlvre lo seguent sol.',
          'Legirem lo còdi ensemble, trobarem la causa raiç, e bastirem un modèl mental que poiràs reutilizar lo còp seguent.',
          "Nomena lo subjècte o pega lo fragment. Conta amb d'explicacions, d'esquèmas en pròsa e de questions de practica."
        ]
      },
      technical: {
        headlines: [
          "Interprèta montat. En espera d'entrada.",
          "Bocla de l'agent inactiva",
          "Prèst per l'enviament",
          'Entrada estandard dobèrta',
          'Aisinas inicializadas'
        ],
        bodies: [
          'Fornissètz lo chemin del repo, lo test que fracassa o la traça de la pila. Tools: fs, git, exec, search, patch, http.',
          "Enviatz una prompt per declencher los apèls d'outils. Supòrta las modificacions de maiors fichiers, las execucions de tests, las operacions git e las recèrcas web.",
          "Intratz la tàcha. Planificarai, cridarai los outils, verificarai la sortida. Los logs s'en streamed en linha; los diffs son tornats abans de l'aplicacion.",
          'Accepta las òrdres en lenga naturala o estructuradas. Fluxe tipic: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Describetz lo changement; jo torni los diffs e la sortida dels tests.'
        ]
      },
      uwu: {
        headlines: [
          'uwu prèp a ajudar!',
          "openamer-san es a l'escotar",
          '*pichons sons de clavièr*',
          'anem a arranjar las cosas ensemble!',
          'en espèra de vòstre òrdre!'
        ],
        bodies: [
          'colatz un fichier buguejat o un goaw~ jo legirai, corregirai e testarei, aww amb de pichonas patadas sul diff owo',
          'ditatz-me la tàcha, whatever que siá pas grand~ prometi vos commits limpios e refactors gentils, nyuu~',
          "depòsa ton messatge d'error aquí! trobarai lo culpable, lo corregiré e faré teissir una suite de tests feliç al darrèr owo",
          "donam un chemin de repo o un bug e me n'encargaré uwu. farai cresire lo mal code, vos trujié~",
          "pòri far los tests, editar los fichièrs e ubrir de PRs que foncionan. dis-me simplament lo mot, l'amic uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        'Què movem uèi?',
        'Què avètz en tèsta?',
        'Que dèja OpenAmer regardar?',
        'Per onè comencar?',
        "Què a besonh d'atenció?"
      ],
      bodies: [
        'Manda un bug, una branca, un plan o una idea fòrça. Inspectarai lo repo e lo faraivenir lo pròxim pas concret.',
        'Pòrt lo còdi, la question o la part blocada. Legirai la sala abans de far de modificacions.',
        "Manda la tasca, lo chemin que fa fracàs o lo plan a mitja forma. Te'n farèi una accion.",
        "Pòrt lo problèma, l'objectiu o lo fichièr. Inspectarai d'abord e mantindrai lo pròxim pas concret.",
        "Manda lo context que avètz. Te'n ajutaré a ordinar en un plan o una correccion."
      ]
    },
    personaMode: {
      headlines: [
        '${label} mòde es actiu. Sus què volètz trabalhar?',
        'Que dèja ${label} OpenAmer veire?',
        '${label} mòde es prèst.',
        'Que dèja ${label} OpenAmer prendre en charge?',
        'Per onè comencar?'
      ],
      bodies: [
        'Manda la tasca, lo fichièr o una idea fòrça. Utilizarai la vòstra vos configurada e mantindrai lo trabalh ben bastit dins aqueste repo.',
        "Pòrt lo context o la part blocada. M'adaptarai a la personalitat configurada.",
        "Manda lo problèma, lo fichièr o l'idea. seguirai la personalitat que avètz configurada.",
        'Depòsa la tasca aquí. Mantindrai lo trabalh ben bastit dins lo repo.',
        'Dona-m lo context e respondrai en mòde ${label}.'
      ]
    }
  }
})
