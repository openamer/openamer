import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ie — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ie = defineLocale({
  keybinds: {
    set: 'Definir',
    categories: {
      composer: 'Compositor',
      view: 'Vista',
      profiles: 'Profils',
      session: 'Session',
      navigation: 'Navigation'
    },
    actions: {
      'keybinds.openPanel': 'Aperir accelerators de tastatura',
      'nav.commandPalette': 'Aperir palette de commandos',
      'nav.commandCenter': 'Aperir centro de commandos',
      'nav.settings': 'Aperir configurationes',
      'nav.profiles': 'Aperir profiles',
      'nav.skills': 'Aperir competentias',
      'nav.messaging': 'Aperir messagerie',
      'nav.artifacts': 'Aperir artefatos',
      'nav.cron': 'Aperir tareas programmate',
      'nav.agents': 'Aperir agentes',
      'session.new': 'Nove session',
      'session.newTab': 'Nove schedula de session',
      'session.newWindow': 'Nove fenestra',
      'session.next': 'Proxime session',
      'session.prev': 'Session anterior',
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
      'session.togglePin': 'Fixar / disfixar le session actual',
      'workspace.newWorktree': 'Nove arbore de labor',
      'composer.focus': 'Concentrar le compositor',
      'composer.modelPicker': 'Aperir selector de modelo',
      'composer.voice': 'Iniciar / stoppar conversation vocal',
      'view.toggleSidebar': 'Alternar le barra laterale de sessions',
      'view.toggleRightSidebar': 'Alternar le navigator de files',
      'view.toggleReview': 'Alternar le panel de revision',
      'view.showFiles': 'Exhiber le navigator de files',
      'view.showTerminal': 'Alternar terminale',
      'view.newTerminal': 'Terminale nove',
      'view.nextTerminal': 'Terminale sequente',
      'view.prevTerminal': 'Terminale precedente',
      'view.closeTerminal': 'Claùdere terminale',
      'view.terminalSelection': 'Sende selection del terminale al compositor',
      'view.closeTab': 'Claùdere tabula',
      'view.reopenTab': 'Reaperte tabula claùdite',
      'view.flipPanes': 'Permutar lateres del barra lateral',
      'appearance.toggleMode': 'Alternar clar / obscur',
      'profile.default': 'Cambiar a profilo predefinite',
      'profile.switch.1': 'Cambiar a profilo 1',
      'profile.switch.2': 'Cambiar a profilo 2',
      'profile.switch.3': 'Cambiar a profilo 3',
      'profile.switch.4': 'Cambiar a profilo 4',
      'profile.switch.5': 'Cambiar a profilo 5',
      'profile.switch.6': 'Cambiar a profilo 6',
      'profile.switch.7': 'Cambiar a profilo 7',
      'profile.switch.8': 'Cambiar a profilo 8',
      'profile.switch.9': 'Cambiar a profilo 9',
      'profile.switch.10': 'Cambiar a profilo 10',
      'profile.switch.11': 'Cambiar a profilo 11',
      'profile.switch.12': 'Cambiar a profilo 12',
      'profile.switch.13': 'Cambiar a profilo 13',
      'profile.switch.14': 'Cambiar a profilo 14',
      'profile.switch.15': 'Cambiar a profilo 15',
      'profile.switch.16': 'Cambiar a profilo 16',
      'profile.switch.17': 'Cambiar a profilo 17',
      'profile.switch.18': 'Cambiar a profilo 18',
      'profile.next': 'Profilo sequente',
      'profile.prev': 'Profilo precedente',
      'profile.toggleAll': 'Alternar vista de tote profilos',
      'profile.create': 'Crear profilo',
      'composer.send': 'Sende message',
      'composer.newline': 'Inserer linea nove',
      'composer.steer': 'Guidar turno in execution',
      'composer.queue': 'Poner message in fila',
      'composer.sendQueued': 'Sende proxime turno in fila',
      'composer.mention': 'Referentia de files, cartulas, URLs',
      'composer.slash': 'Paleta de commandos slash',
      'composer.help': 'Auxilie rapid',
      'composer.history': 'Ciclar fenestre flottant / historie',
      'composer.cancel': 'Cluder fenestre flottant · anullar execution'
    },
    title: 'Scellas de tastatura',
    search: 'Cerca scellas…',
    rebind: 'Religar',
    reset: 'Reinitialisar al predefinite',
    resetAll: 'Reinitialisar tote',
    pressKey: 'Pressa un clave…',
    subtitle: open => `Clicca un curtvia por religar it · ${open} reaperte cest panel.`,
    conflictWith: label => `Anc ligat a “${label}”`
  },
  notifications: {
    voice: {
      transcriptionUnavailable: 'Transcription de voce non ancora disponibile.',
      tryRecordingAgain: 'Tenta gravar de novo.',
      unavailable: 'Voce non disponibile',
      configureSpeechToText: 'Configurar speech-to-text por usar li mode vocal.',
      couldNotStartSession: 'Ne posset iniciar li session vocal',
      microphoneAccessDenied: 'Access al microphone refusat.',
      microphoneConstraintsUnsupported: 'Ti aparate ne supporta li restrictiones del microphone.',
      microphoneFailed: 'Li microphone fallit',
      microphoneInUse: 'Li microphone es ja in use de un altri application.',
      microphonePermissionDenied: 'Permission del microfon esset refusat.',
      microphoneStartFailed: 'Ne posset iniciar li registration del microfon.',
      microphoneUnsupported: 'Cest ambient de execution ne suporta registration con li microfon.',
      noMicrophone: 'Null microfon esset trovat.',
      noSpeechDetected: 'Null parlada detectet',
      playbackFailed: 'Reproduction del voce fallit',
      recordingFailed: 'Registration del voce fallit',
      transcriptionFailed: 'Transcription del voce fallit'
    },
    native: {
      approvalTitle: 'Approbation necesse',
      approveAction: 'Approvar',
      rejectAction: 'Rejectar',
      inputTitle: 'Entrada necesse',
      inputBody: 'OpenAmer attende tua responsa.',
      turnDoneTitle: 'OpenAmer finite',
      turnDoneBody: 'La responsa es preste.',
      turnErrorTitle: 'Conversation fallite',
      backgroundDoneTitle: 'Task de fund finite',
      backgroundFailedTitle: 'Task de fund fallite',
      creditsTitle: 'Credites'
    },
    region: 'Notificationes',
    hide: 'Ocultar',
    show: 'Monstrar',
    more: count => `${count} plu ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Vacuar omno',
    dismiss: 'Dismisser notification',
    details: 'Detallies',
    copyDetail: 'Copiar detallie',
    copyDetailFailed: 'Ne posset copiar li detallie del notification',
    backendOutOfDateTitle: 'Backend desactualisat',
    backendOutOfDateMessage:
      'Vor backend OpenAmer es plu old quam ti version de desktop e posse ne functionar corectmen. Actualisar por alinear les.',
    installMethodUnsupportedTitle: 'Métode de installation ne supportat',
    updateOpenAmer: 'Actualisar OpenAmer',
    updateReadyTitle: 'Actualisation prêt',
    updateReadyMessage: count => `${count} nov change${count === 1 ? '' : 's'} disponibil.`,
    seeWhatsNew: 'Vider quo es nov',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT besona ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs rejectet li clave API (401).',
      gatewayAuthFailed: 'Autentification del gateway fallit — verificar vor API_SERVER_KEY.',
      methodNotAllowed:
        'Li backend del desktop rejectet ti petition (405 Method Not Allowed). Provar restarter OpenAmer Desktop.',
      microphonePermission: 'Permission del microphone esset refusat.',
      openaiRejectedApiKey: 'OpenAI rejectet li clave API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI rejectet li clave API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS besona VOICE_TOOLS_OPENAI_KEY o OPENAI_API_KEY.'
    }
  },
  billingBlock: {
    titleOpenamer: 'Credits de OpenAmer exhaustite',
    fallbackMessage: 'Tu conto de credits es exhaustite. Adde credits pro continuar.',
    openBilling: 'Aperte facturation',
    addCredits: 'Adde credits',
    dismiss: 'Dismissar',
    titleProvider: provider => `Sin credites — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Celar barra lateral',
    showSidebar: 'Monstrar barra lateral',
    search: 'Cercar',
    searchTitle: 'Cerca sessiones, vistas e actiones',
    swapSidebarSides: 'Commuta lados del barra lateral',
    swapSidebarSidesTitle: 'Commuta lados del sessiones e del navigatore de files',
    hideRightSidebar: 'Celar barra lateral dextere',
    showRightSidebar: 'Monstrar barra lateral dextere',
    muteHaptics: 'Mutar haptic',
    unmuteHaptics: 'Dismutar haptic',
    openSettings: 'Aperte configurationes',
    openStarmap: 'Aperte grapho de memoria',
    openKeybinds: 'Scellas de tastatura',
    layoutEditor: 'Editor de disposition',
    layoutEditorTitle: 'Editor de disposition — ⌘-clic reinitialisa le disposition',
    minimize: 'Minimisar',
    maximize: 'Maximisar',
    closeWindow: 'Cluder'
  },
  settings: {
    plugins: {
      empty: 'Ancora no es installate plugins de desktop.',
      kinds: {
        bundled: 'inclus',
        disk: 'in disco',
        runtime: 'temp de execution'
      },
      title: 'Extentiones de scritoria',
      blurb:
        'Extentiones de UI cargat in ti-ci application — includet in li construction, o ponet in li fólder de extentiones de scritoria (inclusive ti queles OpenAmer scribe). Desactivar descarga un extention in directe e supervive reinicies.',
      count: n => `${n} installat`,
      openFolder: 'Aperter fólder de extentiones',
      rescan: 'Reexaminar',
      reveal: 'Monstrar in gerente de files',
      enable: 'Activar',
      disable: 'Desactivar',
      failed: 'fallit',
      manage: 'Gérer le agent-plugines'
    },
    notifications: {
      title: 'Notificationes',
      intro:
        'Notificationes native de desktop, separate de toasts intra-app. Istes es local al apparatu — cata computator conserva su propries configurationes.',
      enableAll: 'Activa notificationes',
      enableAllDesc: 'Commutator principal. Disactiva iste pro silentiar tote notificationes sequente.',
      focusedHint: 'Alertas de completion solmente occurre durante que OpenAmer es in le fundo.',
      kinds: {
        approval: {
          label: 'Approbation necessaria',
          description: 'Un commanda attende tu approbation o rejection.'
        },
        input: {
          label: 'Input necessari',
          description: 'OpenAmer ha interrogate te o necessita un password o un secret.'
        },
        turnDone: {
          label: 'Responsa preste',
          description: 'Un turno ha finite durante que OpenAmer es in le fundo.'
        },
        turnError: {
          label: 'Turno fallite',
          description: 'Un turno ha finite con un error.'
        },
        backgroundDone: {
          label: 'Tache de fundo finite',
          description: 'Un commanda de terminal in le fundo ha complete.'
        },
        credits: {
          label: 'Alertas de credito',
          description: 'Accesso de credito es suspendite o restaurate.'
        }
      },
      test: 'Envia un notification de test',
      testTitle: 'OpenAmer',
      testBody: 'Notificationes functiona.',
      testSent:
        'Testificate. Si nada appare, verifica tu permisos de notificationes del systema operative e Foco/Non Disturbe.',
      testUnsupported: 'Iste systema non supporta notificationes native.',
      completionSoundTitle: 'Son de fin de turno',
      completionSoundDesc: 'Reproduce quando un turno de agente finite. Selige un preset e previsualisa lo ici.',
      completionSoundPreview: 'Previsualisa'
    },
    sections: {
      model: 'Modelo',
      appearance: 'Aspecto',
      workspace: 'Spatio de labor',
      safety: 'Securitate',
      memory: 'Memoria & Contexto',
      voice: 'Voce',
      advanced: 'Avanciate',
      chat: 'Conversation'
    },
    searchPlaceholder: {
      about: 'Aperte de OpenAmer Desktop',
      config: 'Cherca configurationes...',
      gateway: 'Connexion de gateway...',
      keys: 'Sök API kiles...',
      mcp: 'Sök MCP serveris...',
      sessions: 'Sök arkhivad sesions...'
    },
    modeOptions: {
      light: {
        label: 'Läht',
        description: 'Brite dasktop-efnes'
      },
      dark: {
        label: 'Obscur',
        description: 'Low-glare workes'
      },
      system: {
        label: 'Sistem',
        description: 'Suiv OS-uform'
      }
    },
    appearance: {
      title: 'Uform',
      intro:
        'Düs düplay präferanses es nulü desktop.\nMod stüert brisnes; tema stüert aksent-palet e tschet-surface-stiling.',
      colorMode: 'Kolmod',
      colorModeDesc: 'Tolev fix mod, o let OpenAmer suiv dü sistem-setting.',
      toolViewTitle: 'Uplö tülcalls',
      toolViewDesc: 'Produkt söker rou tül-pailods; Teknik zäiget full input/output.',
      uiScaleTitle: 'UI-skäl',
      translucencyTitle: 'Vindü-transparens',
      translucencyDesc: 'Se du dasktop döral vo gans vindü. Nü macOS e Windows.',
      backdropTitle: 'Tschet-bakdrop',
      backdropDesc: 'De schwache statü-imäge bakan de konversation.',
      embedsTitle: 'Inline-embeds',
      embedsDesc:
        'Rike previews loadet vo sites tö partiy (YouTube, X, …).\nFråg zäiget en placeholder, dö du allowet kelk;\nDaim loadet si automatik;\nOff behalt enplane links.',
      embedsAsk: 'Fråg',
      embedsAlways: 'Daim',
      product: 'Produkt',
      productDesc: 'Humanik tülaktivitet vo kurze sümaries.',
      technical: 'Teknik',
      technicalDesc: 'Inklud rou tül-args/resultats e detaile lävela-lova.',
      themeTitle: 'Tema',
      themeDesc: 'Nü desktop-paletes. De selekted mod is applied atop.',
      installTitle: 'Instäl vo VS Code',
      installDesc:
        'Paste id de Marketplace extension (e.g. `dracula-theme.theme-dracula`) dö convert de kol-tema in en desktop-palette.',
      installPlaceholder: '`publisher.extension`',
      installButton: 'Instäl',
      installing: 'Instälön…',
      installError: 'No instälono de tema.',
      removeTheme: 'Remov tema',
      importedBadge: 'Impörted',
      pet: {
        title: 'Milü',
        intro:
          'Skaff deg ein animert petdex-maskot som flyt over appen og reagerer på kva OpenAmer gjer — spring når verktøy køyrer, feirar ved suksess, og surlar ved feil.',
        restartHint:
          'Kjæledyr krev ein rask omstart — appen starta før denne funksjonen vart lagt til. Avslutt og opne OpenAmer på nytt, og kom tilbake hit.',
        on: 'På',
        off: 'Av',
        scaleTitle: 'Storleik',
        scaleDesc: 'Endre storleiken på den flytande maskoten. Gjelder overalt med ein gong.',
        roamTitle: 'Vandre',
        roamDesc: 'Lat kjæledyret vandra i vindauget på eiga hand når det er i kvile.',
        chooseTitle: 'Vel eit kjæledyr',
        chooseDesc: 'Val av eit kjæledyr installerer det (viss nødvendig) og gjer det aktivt.',
        searchPlaceholder: 'Søk etter kjæledyr…',
        unreachable: 'Kunne ikkje kople til petdex-galleriet. Sjekk tilkoplinga og opne sida på nytt.',
        noMatch: query => `Ingen kjæledyr samsvarar med «${query}».`,
        installedTag: 'installert',
        generatedTag: 'Generert',
        countCapped: (cap, total) => `Viser ${cap} av ${total} — skriv for å avgrense søket.`,
        count: n => `${n} animale domestic${n === 1 ? '' : 's'}.`,
        uninstall: name => `Desinstallar ${name}`,
        delete: name => `Deletar ${name}`,
        deleteTitle: name => `Deletar ${name}?`,
        deleteBody: 'To deleta permanentmen li animal domestic — it ne posse esser reinstalat.',
        deleteConfirm: 'Deletar',
        rename: name => `Renominar ${name}`,
        renameTitle: 'Renominar animal domestic',
        renamePlaceholder: 'Nominar tui animal domestic',
        renameSave: 'Salvar',
        exportPet: name => `Exportar ${name}`,
        adoptFailed: slug => `Ne posset adoptar ${slug}`,
        uninstallFailed: slug => `Ne posset desinstallar ${slug}`,
        renameFailed: slug => `Ne posset renominar ${slug}`,
        exportFailed: slug => `Ne posset exportar ${slug}`,
        noneAvailable: 'Null animals domestic es disponibil por activar nu.',
        turnOnFailed: 'Ne posset activar li animal domestic.',
        turnOffFailed: 'Ne posset desactivar li animal domestic.'
      },
      uiScaleDesc: (percent: number) =>
        `Scala li textu e li controlas in li tot application. Cmd/Ctrl con +, - e 0 anc functiona. Actual: ${percent}%.`,
      embedsOff: 'Av',
      embedsReset: (count: number) => `Nullstill ${count} tillatt ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Lagra for ${profile}-profilen — kvar profil har sitt eige tema.`,
      installed: name => `Installerte «${name}».`,
      themeDescriptions: {
        cyberpunk: 'Neon verde sur nigri — terminal matrix',
        ember: 'Calid carmesin e bronze — ambient de forge',
        midnight: 'Profund blu-violet con accentos fresc',
        mono: 'Grisa clar — minimal e focusat',
        openamer: 'Neutros vitrei con accentos bluos de OpenAmer',
        'openamer-2026': 'Grisos neutros, actiones quasi-niger, compositor pilula — le standard de 2026',
        slate: 'Blu ardesia fresc — tema de developator focusat',
        'openamer-2027': 'Stratificat canva de paper, obsidian obscur, un signal blu — li standard 2027'
      },
      themeSearchPlaceholder: 'Serca tu temas o le Marketplace de VS Code…',
      themeMarketplaceTag: 'Ex le Marketplace de VS Code'
    },
    about: {
      tapCheck: 'Tappa "Verificar nu" por serchar actualisationes.',
      justNowSuffix: '· just nu',
      automaticUpdates: 'Actualisationes automatic',
      automaticUpdatesDesc: 'OpenAmer sercha actualisationes automaticmen in li funde e informa te quande un es pret.',
      never: 'nequande',
      justNow: 'just nu',
      heading: 'OpenAmer Scriptorio',
      version: value => `Version ${value}`,
      versionUnavailable: 'Versión no disponible',
      updates: 'Actualizaciones',
      checkNow: 'Buscar ahora',
      checking: 'Buscando…',
      seeWhatsNew: 'Ver novedades',
      updateNow: 'Actualizar ahora',
      releaseNotes: 'Notas de la versión',
      onLatest: 'Tienes la última versión.',
      installing: 'Se está instalando una actualización.',
      cantUpdate: 'Esta versión no puede actualizarse desde la aplicación.',
      cantReach: 'No se pudo conectar con el servidor de actualizaciones.',
      updateReady: count =>
        `Hay una nueva actualización disponible (${count} cambio${count === 1 ? '' : 's'} incluido).`,
      lastChecked: age => `Última comprobación ${age}`,
      branchCommit: (branch, commit) => `Rama ${branch} · Commit ${commit}`,
      minAgo: count => `hace ${count} min`,
      hoursAgo: count => `hace ${count} horas`,
      daysAgo: count => `hace ${count} días`
    },
    config: {
      none: 'Null',
      noneParen: '(null)',
      builtinOnly: 'Solmen integrat',
      notSet: 'Ne fixat',
      commaSeparated: 'valores separat per commas',
      loading: 'Cargante configuration de OpenAmer...',
      emptyTitle: 'Null a configurar',
      emptyDesc: 'Ti section have null parametres ajustabil.',
      failedLoad: 'Li parametres fallit a cargar',
      autosaveFailed: 'Auto-salvation fallit',
      imported: 'Configuration importat',
      invalidJson: 'Configuration JSON ínvalid',
      keepAwakeTitle: 'Mantenir li computator vigil',
      keepAwakeDesc:
        'Impedir ti machine de dormir, por que executiones long o nocturn continua. Li display posse ancor devenir obscur.'
    },
    credentials: {
      pasteKey: 'Inserer clave',
      optional: 'Facultativ',
      enterValueFirst: 'Inserer un valore ante.',
      couldNotSave: 'Ne posset salvar credential.',
      remove: 'Remover',
      getKey: 'Obtener un clave',
      saving: 'Salvante',
      pasteLabelKey: label => `Pegar clave ${label}`
    },
    envActions: {
      credentialActions: 'Actiones de credential',
      manageInKeys: 'Administrar in Claves API',
      docs: 'Documentation',
      hideValue: 'Ocultar valore',
      revealValue: 'Revelar valore',
      replace: 'Replazzar',
      set: 'Fixar',
      clear: 'Vacuar',
      actionsFor: label => `Acciones para ${label}`
    },
    gateway: {
      loading: 'Cargante parametres de passage...',
      unavailableTitle: 'Parametres de passage ne es disponibil',
      unavailableDesc: 'Li ponte IPC del scrivanie ne expone parametres de passage.',
      title: 'Connexion de passage',
      envOverride: 'Superscrition de env',
      intro:
        'OpenAmer Desktop inicia su propia puerta de enlace local por defecto. Usa una remota cuando quieras que esta app controle un backend de OpenAmer ya ejecutándose en otra máquina o tras un proxy confiable. Elige un perfil abajo para asignarle su propio host remoto.',
      appliesTo: 'Cuirte i bhfeidhm ar',
      allProfiles: 'Gach próifíl',
      defaultConnection: 'Ceann nasc réamhshocraithe do gach próifíl nach bhfuil socraithe saincheaptha aige.',
      profileConnection: profile =>
        `Tóiríonn an nasc seo amháin nuair is é “${profile}” an próifíl ghníomhach. Roghaigh “Úsáid an geata réamhshocraithe” chun a shocraithe saincheaptha a bhaint.`,
      envOverrideTitle: 'Tá athruithe comhshaoil á rialú ar an seisiún deaiscéadín seo.',
      envOverrideDesc:
        'Fág OPENAMER_DESKTOP_REMOTE_URL agus OPENAMER_DESKTOP_REMOTE_TOKEN gan bhunluach chun an socraithe shábháilte thíos a úsáid.',
      modeTitle: 'Mód an naisc',
      localTitle: 'Geata áitiúil',
      localDesc:
        'Tosaigh backend príobháideach OpenAmer ar localhost. Seo an réamhshocraithe agus oibríonn sé as líne.',
      inheritTitle: 'Úsáid an geata réamhshocraithe',
      inheritDesc: 'Bain socraithe saincheaptha an ch próifíl seo agus úsáid an nasc réamhshocraithe.',
      remoteTitle: 'Geata cianfhíoch',
      remoteDesc: 'Ceangail an cnámh deaiscéadín seo le backend cianfhíoch OpenAmer.',
      remoteAuthHint:
        'Úsáidtear OAuth nó ainm úsáideora agus pasfhocal le geataí atá óstaithe; d’fhéadfadh geataí féin-óstaithe comhartha seisiún a úsáid.',
      cloudTitle: 'OpenAmer Nube',
      cloudDesc:
        'Logáil isteach le OpenAmer Cloud aon uair amháin agus roghnaigh ó na gníomhairí atá ar do chuntas — níl aon URL le pasteáil.',
      cloudSignInTitle: 'OpenAmer Nube',
      cloudSignIn: 'Logáil isteigh i OpenAmer Cloud',
      cloudSignedIn: 'Logáilte isteigh i OpenAmer Cloud',
      cloudNeedsSignIn: 'Logáil isteigh i OpenAmer Cloud chun na gníomhairí ar do chuntas a fháil amach.',
      cloudSignedInDesc: 'Tu es connectet. Selecte un agent infra; li session refresca se automaticmen.',
      cloudAgentsTitle: 'Tui agentes',
      cloudOrgPickerTitle: 'Selecte un organisation',
      cloudOrgSelect: 'Selecte',
      cloudOrgChange: 'Modificar organisation',
      cloudOrgRole: role => `Rol: ${role}`,
      cloudLoadingAgents: 'Cargante tui agentes…',
      cloudNoAgents: {
        before: 'Null agentes trovat in ti-ci conto. Crea un in li ',
        linkText: 'Portal OpenAmer',
        after: ', poy refresca.'
      },
      cloudRefresh: 'Refrescar',
      cloudConnect: 'Conectar',
      cloudConnecting: 'Conectante…',
      cloudDiscoverFailed: 'Ne posset cargar tui agentes de OpenAmer Cloud',
      cloudConnectFailed: 'Ne posset conectar a ti agent',
      cloudSignInFailed: 'Connexion a OpenAmer Cloud fallit',
      cloudSignedOutTitle: 'Desconnectet de OpenAmer Cloud',
      cloudSignedOutMessage: 'Li session de OpenAmer Cloud esset vacuat.',
      cloudConnectedTitle: 'Connectet',
      cloudConnectedPill: 'Connectet',
      cloudConnectedTo: name => `Conectat a ${name}.`,
      cloudAgentProvisioning: 'Preparante…',
      cloudStatusLabel: status => `Statu: ${status}`,
      remoteUrlTitle: 'URL remot',
      remoteUrlDesc:
        'URL de base por li backend del panelle de control remot. Prefixes de via es supportat, por exemple /openamer.',
      probing: 'Verificante qualmen ti ci gateway autentica…',
      probeError:
        'Ancor ne posset atinger ti ci gateway. Verifica li URL — li metode de autentication va aparer quande it responde.',
      signedIn: 'Signat in',
      signIn: 'Signar in',
      signOut: 'Signar ex',
      signInWith: provider => `Signar in con ${provider}`,
      authTitle: 'Autentication',
      authSignedInPassword:
        'Ti ci gateway usa un nómine de usator e un contrasigne. Tu es signat in; li session se refresca automaticmen.',
      authSignedInOauth: 'Ti ci gateway usa OAuth. Tu es signat in; li session se refresca automaticmen.',
      authNeedsPassword:
        'Ti ci gateway usa un nómine de usator e un contrasigne. Signa in por autorisar ti ci application de scritoria.',
      authNeedsOauth: provider =>
        `Ti ci gateway usa OAuth. Signa in con ${provider} por autorisar ti ci application de scritoria.`,
      tokenTitle: 'Token de session',
      tokenDesc:
        'Li token de session del panelle de control usat por accesse REST e WebSocket. Lassa vacui por retener li token salvad.',
      existingToken: value => `Token existent ${value}`,
      savedToken: 'salvad',
      pasteSessionToken: 'Collar li token de session',
      testRemote: 'Testar li remote',
      saveForRestart: 'Conservar por li proxim recomensada',
      saveAndReconnect: 'Conservar e reconectar',
      diagnostics: 'Diagnostica',
      diagnosticsDesc: 'Revelar desktop.log in tu gerente de files — util quande li gateway ne reussi startar.',
      openLogs: 'Aperter li loges',
      incompleteTitle: 'Gateway remot íncomplet',
      incompleteSignIn: 'Inserter un URL remot e inlogar se ante comutar a remot.',
      incompleteToken: 'Inserter un URL remot e li token de session ante comutar a remot.',
      incompleteSignInTest: 'Inserter un URL remot e inlogar se ante testar.',
      incompleteTokenTest: 'Inserter un URL remot e li token de session ante testar.',
      enterUrlFirst: 'Inserter un URL remot prim.',
      restartingTitle: 'Li conexion al gateway recomensa',
      savedTitle: 'Parametres del gateway conservat',
      restartingMessage: 'OpenAmer Desktop va reconectar usante li parametres conservat — li shell resta apert.',
      savedMessage: 'Conservat por li proxim recomensada.',
      connectedTo: (baseUrl, version) => `Conectet a ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Gateway remot atingibil',
      signedOutTitle: 'Inlogat for',
      signedOutMessage: 'Li session del passage remot esset vacuat.',
      failedLoad: 'Parametres del passage ne posset esser cargat',
      signInFailed: 'Connexion fallit',
      signOutFailed: 'Disconnexion fallit',
      testFailed: 'Test del passage remot fallit',
      applyFailed: 'Ne posset aplicar li parametres del passage',
      saveFailed: 'Ne posset salvar li parametres del passage',
      sshTitle: 'Connexter per SSH',
      sshDesc:
        'OpenAmer es lansat sur li remot per SSH e tunnelat a ti-ci application — nequo a iniciar o exposer se. Besona un functionant access SSH per clave al host.',
      sshTrustHint: 'Li unesim clave de host presentat es fidat e fixat; changeamentos posterior falli in securitá.',
      sshHostTitle: 'Servitor',
      sshHostDesc: 'usator@host, o un alias Host de ~/.ssh/config.',
      sshHostPick: 'Selecte un host…',
      sshHostPickTitle: 'Servitor',
      sshHostPickDesc: 'Un alias Host de ~/.ssh/config, o Personal por scrir un.',
      sshHostCustom: 'Personal (entrar manualmen)…',
      sshUserTitle: 'Usator',
      sshUserDesc: 'Vacui = ~/.ssh/config o tui usator actual.',
      sshUserPlaceholder: 'de ~/.ssh/config',
      sshPortTitle: 'Portu',
      sshPortDesc: 'Vacue = 22 o li portu de ~/.ssh/config.',
      sshKeyTitle: 'File de identitá',
      sshKeyDesc: 'Vie del clave privat. Vacue = ssh-agent o ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Vie de OpenAmer (optional)',
      sshOpenAmerPathDesc: 'Vie complet al binari openamer remot. Vacue = auto-detecter.',
      sshOpenAmerPathPlaceholder: 'auto-detecter',
      sshTestConnection: 'Testar SSH',
      sshConnect: 'Conectar',
      sshButtonsHint: 'Salvar vale al proxim lansada. Conectar reconnecte nu.',
      sshReachable: (host, platform) => `Accessibil: ${host} (${platform}) — OpenAmer trovat`,
      sshIncompleteHost: 'Intrar un host SSH ante conectar.',
      sshErrUnreachable: 'Ne posset atinger ti host via SSH. Verificar li host, li portu e tui retage.',
      sshErrAuth:
        'Autentication SSH ne successet. Cargar tui clave in li ssh-agent (ssh-add) o fixar un IdentityFile in ~/.ssh/config — OpenAmer executa ssh ne-interactivmen.',
      sshErrHostKey:
        'Li clave del host ha CAMBIAT desde tui ultim connexion. Verificar que to es expectat, poy executer ssh-keygen -R <host> e reconneter.',
      sshErrNotInstalled:
        'OpenAmer ne es installat sur li host remot. Installar it ta (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) o fixar li vie de OpenAmer.',
      sshErrPlatform:
        'Plattforme remot ne supportat. Li mode SSH de OpenAmer Desktop supporta hostes remot Linux, macOS e Windows.',
      sshErrTimeout: 'Li connexion SSH ha expirat. Li host posse esser inaccessibil o dormient.',
      sshErrUpdateRequired: 'Actualisar OpenAmer sur li host remot ante conectar con Desktop SSH.',
      sshErrUnknown: 'Li connexion SSH ne successet.'
    },
    closeSettings: 'Cluder parametres',
    exportConfig: 'Exportar configuration',
    importConfig: 'Importar configuration',
    resetToDefaults: 'Reinitialisar al valores predefinit',
    resetConfirm: 'Reinitialisar omni parametres al valores predefinit de OpenAmer?',
    exportFailed: 'Exportation ne successat',
    resetFailed: 'Reinitialisation ne successat',
    nav: {
      providers: 'Providentes',
      providerAccounts: 'Contos',
      providerApiKeys: 'Claves API',
      providerCustomEndpoints: 'Punctos final personal',
      gateway: 'Passage',
      apiKeys: 'Utensiles e claves',
      keybinds: 'Accessos rapid de tastatura',
      keysTools: 'Utensiles',
      keysSettings: 'Parametres',
      mcp: 'MCP',
      archivedChats: 'Conversationes archivates',
      about: 'Pri',
      billing: 'Facturation',
      notifications: 'Notificationes',
      plugins: 'Extentiones',
      groups: {
        chat: 'Chat e responses',
        connect: 'Accesse e claves',
        behavior: 'Comportament',
        surface: 'Interfacie',
        system: 'Sistema'
      },
      appearanceViews: {
        display: 'Avisation',
        language: 'Lingue',
        pet: 'Compañon',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Model principal',
        fallback: 'Models de reserva',
        auxiliary: 'Models auxiliari',
        subagents: 'Subagentes',
        moa: 'Mixtion de agentes'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    keys: {
      loading: 'Cargante claves API e credentiales...',
      failedLoad: 'Níorbh fhéidir na heochracha API a luchtú',
      empty: 'Níl aon rud cumraithe sa chatagóir seo fós.'
    },
    mcp: {
      loading: 'Freastalaí MCP á luchtú...',
      failedLoad: 'Níorbh fhéidir cumraíocht MCP a luchtú',
      nameRequiredTitle: 'Tá ainm riachtanach',
      nameRequiredMessage: 'Tabhair eochr cumraithe don fhreastalaí MCP seo.',
      objectRequired: 'Ní mór cumraíocht an fhreastalaí a bheith ina oibiacht JSON',
      invalidJson: 'JSON MCP neamhbhailí',
      saveFailed: 'Theip ar shábháil',
      removeFailed: 'Theip ar bhaint',
      gatewayUnavailableTitle: 'Níl an geata ar fáil',
      gatewayUnavailableMessage: 'Athshocraigh an geata sula ndéanfar MCP a athluchtú.',
      reloadedTitle: 'Uirlise MCP athluchtaithe',
      reloadedMessage: 'Beidh scéimréime nua uirlise i bhfeidhm ar thurntaí nua.',
      reloadFailed: 'Theip ar athluchtú MCP',
      savedTitle: 'Freastalaí MCP sábháilte',
      savedMessage: name => `${name} i bhfeidhm tar éis an athluchtaithe MCP.`,
      newServer: 'Freastalaí nua',
      reload: 'Athluchtaigh MCP',
      reloading: 'Á athluchtú...',
      emptyTitle: 'Null MCP servidores',
      emptyDesc: 'Adde un stdio o HTTP servitor por exposar MCP outils.',
      disabled: 'desactivat',
      editServer: 'Modificar servitor',
      name: 'Nómine',
      serverJson: 'Servitor JSON',
      remove: 'Remover',
      saveServer: 'Salvar servitor',
      test: 'Testar connexion',
      testing: 'Testant...',
      testOk: count => `Connectet — ${count} outil${count === 1 ? '' : 's'} disponibil`,
      testFailed: 'Connexion fallit',
      enableServer: name => `Activar ${name}`,
      disableServer: name => `Desactivar ${name}`,
      serverEnabled: name => `${name} activat — aplica a nov sessions.`,
      serverDisabled: name => `${name} desactivat — aplica a nov sessions.`,
      toggleFailed: name => `Commutar ${name} fallit`,
      tabServers: 'Servitores',
      tabCatalog: 'Katalog',
      catalogLoading: 'Cargante MCP catalog...',
      catalogLoadFailed: 'MCP catalog fallit cargar',
      catalogEmpty: 'Null catalog articulos disponibil.',
      catalogInstalled: 'Installat',
      catalogEnabled: 'Activat',
      catalogNeedsInstall: 'Besonia construction',
      catalogInstall: 'Installar',
      catalogInstalling: 'Installant...',
      catalogInstallStarted: name => `Installant ${name}... aplica a nov sessions quande finit.`,
      catalogInstallFailed: name => `Installar ${name} fallit`,
      catalogEnvPrompt: name => `Teastaíonn creidmheasanna ó ${name}`,
      catalogEnvRequired: 'Lion isteach na luachanna riachtanacha sula dtosóidh tú ag instáláil.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} cumhdaigh`,
      statusConnecting: 'Ag ceangail…',
      statusNeedsAuth: 'Teastaíonn deimhniú',
      statusError: 'Earráid',
      statusOff: 'As',
      allServers: 'Gach freastalaí',
      authenticatedTitle: 'Deimhnithe',
      authenticatedMessage: (server, count) => `${server}: ${count} uirlisí`,
      waitingForBrowser: 'Ag fanacht don bhrabhsálaí…',
      authenticate: 'Deimhnigh',
      unsavedConnect: 'Neamhsábháilte — sábháil mcp.json chun ceangal a dhéanamh.',
      enableTool: tool => `Cumhdaigh ${tool}`,
      disableTool: tool => `Díghníomhaigh ${tool}`,
      noOutput: 'Gan aon tortha fós.'
    },
    model: {
      loading: 'Ag lódáil comhtháthú an mhódail...',
      appliesDesc:
        'Feidhmíonn sé ar sheisiúin nua. Úsáid an roghnóir mhódail sa chomhphléir chun an comhrá gníomhach a mhalartú go tapa.',
      provider: 'Soláthraí',
      model: 'Módail',
      applying: 'Ag feidhmiú...',
      defaultsLabel: 'Réamhshocruithe',
      reasoning: 'Réasúint',
      reasoningOff: 'As',
      defaultsFailed: 'Theip ar shábháil réamhshocruithe an mhódail',
      auxiliaryTitle: 'Módail cúnamh',
      resetAllToMain: 'Athshocraigh go léir chuig an phríomh',
      auxiliaryDesc:
        'Rithonn tascanna cúnamh ar an phríomhmódail mar réamhshocraíocht. Seol módail dírithe do aon tasch chun seo a mhalartú.',
      setToMain: 'Socraigh chuig an phríomh',
      change: 'Athraigh',
      autoUseMain: 'uathoibríoch · úsáid an phríomhmódail',
      providerDefault: '(réamhshocraíocht an tsoláthraí)',
      fallbackAdd: 'Cuir fallbhac leis',
      fallbackEmpty: 'Gan módail fallbhac — úsáidtear an módail réamhshocraithe mura theipeann sé.',
      notInCatalog: "níl sé sa liosta módail an tsoláthraí seo — d'fhéadfaí glaochanna a thitím siar ar bhacup.",
      tasks: {
        vision: {
          label: 'Fís',
          hint: 'Anailís íomhánna'
        },
        web_extract: {
          label: 'Baint as an Idirlíon',
          hint: 'Gearrú leathanaigh'
        },
        compression: {
          label: 'Comhbhrú',
          hint: 'Cruimniú comhthéacs'
        },
        skills_hub: {
          label: 'Lárionad scileanna',
          hint: 'Cuardach scileanna'
        },
        approval: {
          label: 'Ceadú',
          hint: 'Auto-cheadú glic'
        },
        mcp: {
          label: 'MCP',
          hint: 'Marú inghluaiseachta MCP'
        },
        title_generation: {
          label: 'Gin teideal',
          hint: 'Teidil seisiún'
        },
        curator: {
          label: 'Curatóir',
          hint: 'Athbhreithniú úsáide scileanna'
        }
      },
      moaDesc:
        'Configura predefinitiones nominate que appare como modelos sub le provider de Mixtura de Agentes. Le aggregator es le modelo actor — il executa omne passo del circulo de utensiles e le major parte del costo del execuition es facturat a su provider.',
      staleAux: (count, names, provider) =>
        `${count} taska auxiliar ${count === 1 ? '' : 's'} (${names}) ancora executa super ${provider}, non tu modelo principal.`,
      otherProviders: 'altere providers',
      setDefault: 'Defini predefinit',
      addPreset: 'Adde predefinition',
      addReference: 'Adde modelo de referentia',
      aggregator: 'Agregator'
    },
    providers: {
      connectAccount: 'Cumaisc cuntas',
      haveApiKey: 'An bhfuil eochair API agat in ionad?',
      intro:
        'Síníonn isteach le comhroinn — gan eochair API do chóipeáil. Rith OpenAmer an síniú isteach braúisear duit, anseo i gceann an aip.',
      connected: 'Cumaiscthe',
      collapse: 'Titim isteach',
      connectAnother: 'Cumaisc soláthraí eile',
      otherProviders: 'Soláthraithe eile',
      disconnect: 'Discumaisc',
      disconnectInTerminal: 'Discumaisc (rith an t-ordú bainte i dterminal)',
      removeConfirm: provider => `Bain ${provider}?`,
      removeExternalGeneric: provider => `Bainistítear ${provider} ag a CLI féin — bain é ansin.`,
      removeKeyManaged: provider => `Conasctar ${provider} ó eochair API. Bain é ó Eochracha API.`,
      removeTerminalConfirm: (provider, command) =>
        `Discumaisc ${provider}? Rith sé seo "${command}" sa terminal chun an creidmheas a ghlanadh.`,
      removeTerminalRunning: provider => `Ag rith discumaisc ${provider} sa terminal…`,
      removedTitle: 'Cuntas bainte',
      removedMessage: provider => `Baint ${provider}.`,
      failedRemove: provider => `Níorbh fhéidir ${provider} a bhaint`,
      noProviderKeys: 'Gan eochracha API soláthraithe ar fáil.',
      searchKeys: 'Cuardaigh soláthraithe…',
      noKeysMatch: 'Níl aon soláthraithe ag comhlíonadh do chuardaigh.',
      localEndpoint: {
        title: 'Láithreach / pointe teagmhála saincheaptha',
        description:
          'Treoraigh OpenAmer chuig aon pointe teagmhála comhoiriúnach le OpenAI (Zyphra, vLLM, llama.cpp, Ollama, srl).'
      },
      loading: 'Ag lódáil soláthraithe...'
    },
    sessions: {
      loading: 'Ag lódáil seisiún cartlannaithe…',
      archivedTitle: 'Seisiún cartlannaithe',
      archivedIntro:
        'Foltair cainteanna cartlannaithe ón mbar taobh ach coinneann siad a gcóras teachtaireachta. Ctrl/⌘-cliceáil ar chaint sa bharra taobh chun é a chartlannú.',
      emptyArchivedTitle: 'Rud ar bith cartlannaithe',
      emptyArchivedDesc: 'Cartlannaigh caint chun é a fhágáil anseo.',
      unarchive: 'Díchartlannú',
      deletePermanently: 'Eliminar permanentmen',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Restaurat',
      deleteConfirm: title => `Eliminar permanentmen "${title}"? Ti ne posse esser anullat.`,
      autoArchiveTitle: 'Auto-archivar conversationes inactiv',
      autoArchiveDesc:
        'Automaticmen archivar conversationes vu ne ha touchat desde un témpor. Fixat conversationes nequande es archivat, e necos es deletet — archivat conversationes solmen move hie.',
      autoArchiveDaysLabel: 'Archivar pos',
      autoArchiveDaysUnit: 'dies de inactivitá',
      autoArchiveFailed: 'Ne posset actualisar auto-archivar',
      defaultDirTitle: 'Project-directorie per default',
      defaultDirDesc:
        'Nov sessiones comensa in ti cartul nisi vu elekte un altri. Lassa it non-definit por usar vor hem-directorie.',
      defaultDirUpdated:
        'Project-directorie per default actualisat — comensa un nov chat (Ctrl/⌘+N) por que it prenda efecte',
      defaultsTo: label => `Default a ${label}.`,
      change: 'Changear',
      choose: 'Elekte',
      clear: 'Nulificar',
      notSet: 'Non definit',
      failedLoad: 'Ne posset cargar archivat sessiones',
      unarchiveFailed: 'Desarchivar fallit',
      deleteFailed: 'Eliminar fallit',
      updateDirFailed: 'Ne posset actualisar default directorie',
      clearDirFailed: 'Ne posset nulificar default directorie'
    },
    toolsets: {
      loadingConfig: 'Cargant configuration',
      savedTitle: 'Credential salvat',
      savedMessage: key => `${key} actualisat.`,
      removedTitle: 'Credential remotet',
      removedMessage: key => `${key} remotet.`,
      failedSave: key => `Fallit salvar ${key}`,
      failedRemove: key => `Fallit remover ${key}`,
      failedReveal: key => `Fallit revelar ${key}`,
      removeConfirm: key => `Remover ${key} de .env?`,
      set: 'Definir',
      notSet: 'Non definit',
      selectedTitle: 'Provider selectet',
      selectedMessage: provider => `${provider} nu es activ.`,
      failedSelect: provider => `Fallit selecter ${provider}`,
      failedLoad: 'Tool configuration fallit cargar',
      noProviderOptions:
        'Ti toolset have null provider optiones — activar it e it functiona con vor current configuration.',
      noProviders: 'Null providers es disponibil por ti toolset just nu.',
      ready: 'Pret',
      needsSignIn: 'Besonia log-in',
      needsSetup: 'Besonia installation',
      openamerIncluded: 'Inclus in un abonnament OpenAmer — loga vos in OpenAmer Portal por activar.',
      openamerAuthNeededTitle: 'Loga vos in OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} es registrat ma ne va activar til que vu loga vos in OpenAmer Portal.`,
      openamerAuthSignIn: 'Loga vos',
      openamerAuthDoneTitle: 'OpenAmer Portal connectet',
      openamerAuthDoneMessage: 'Vostre abonnament backends es nu activ.',
      openamerAuthFailed: 'OpenAmer Portal log-in ne completat',
      noApiKeyRequired: 'Nul API clave necessi.',
      postSetupHint: step =>
        `Ti backend besonia un installation unic (${step}). Functiona sur ti machine — mey prender quelc minutes.`,
      postSetupInstalledHint: 'Installat. Re-executa installation solmen si alquo es ruptet.',
      postSetupRun: 'Executa installation',
      postSetupRerun: 'Re-executa installation',
      postSetupInstalled: 'Installat',
      postSetupRunning: 'Installant…',
      postSetupStarting: 'Comensant…',
      postSetupCompleteTitle: 'Installation complet',
      postSetupCompleteMessage: step => `${step} installat.`,
      postSetupErrorTitle: 'Installation finit con errors',
      postSetupErrorMessage: step => `Verifica li ${step} log.`,
      postSetupFailed: step => `Executar ${step} installation mislycat`,
      webSearchActive: backend => `Sercha: ${backend}`,
      webExtractActive: backend => `Extrae: ${backend}`,
      webCapabilityUnset: 'ne definiet',
      webUseForSearch: 'Usa por Sercha',
      webUseForExtract: 'Usa por Extrae',
      webUsedForSearch: 'Sercha backend',
      webUsedForExtract: 'Extrae backend',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} nu gesti web ${capability}.`,
      failedSelectCapability: provider => `Definir ${provider} mislycat`,
      loadingModels: 'Cargante model catalog...',
      modelSectionTitle: 'Modelle',
      modelCount: count => `${count} modelle${count === 1 ? '' : 's'}`,
      modelInUse: 'In uso',
      modelDefault: 'standard',
      modelInactiveHint: 'Selekte ti backend prim por changear su model.',
      modelSelectedTitle: 'Model selectet',
      modelSelectedMessage: model => `${model} aplica a nov sessiones.`,
      failedSelectModel: model => `Selekte ${model} mislycat`,
      terminalBackend: {
        sectionTitle: 'Backend de execution',
        loading: 'Verificant backends de execution…',
        failedLoad: 'Ne posset cargar backends de terminal',
        ready: 'Pret',
        needsSetup: 'Besonia installation',
        unavailable: 'Ne disponibil',
        inUse: 'In usage',
        selectedTitle: 'Backend selectet',
        selectedMessage: backend => `Comandas de terminal nu curre via ${backend}. Aplica a nov sessiones.`,
        failedSelect: backend => `Selecter ${backend} mislycat`,
        needsSetupHint: 'Vu posse selecter ti backend nu — comandas va mislycar til installation es complet.'
      }
    },
    customEndpoints: {
      title: 'Punctos final personal',
      delete: 'Deletar punctu final',
      emptyTitle: 'Null punctos final personal',
      emptyDesc: 'Adjunter infra un punctu final compatibil con OpenAI.',
      providerId: 'ID del fornitor',
      endpointUrl: 'URL del punctu final',
      defaultModel: 'Modelle predefinit',
      apiKey: 'Clave API',
      useForNewChats: 'Usar por nov chats',
      discover: 'Descovrir modeles',
      newEndpoint: 'Nov puncto final'
    },
    computerUse: {
      checking: 'Controlant li statu de Usu de Computator…',
      installHint: 'Installar li backend cua-driver infra por controlar ti-ci machine.',
      screenRecording: 'Registration de ecran',
      driverHealth: 'Sanitá del driver',
      ready: 'Usu de Computator es pret. Ples demandar al agent capter un application e clicar circum.'
    },
    uninstall: {
      dangerZone: 'Zone de danger',
      confirm: 'Confirmar desinstallation',
      action: 'Desinstallar OpenAmer',
      guiTitle: 'Desinstallar solmen li Chat GUI',
      guiDesc: 'Remover ti-ci application de scritoria. Li agent OpenAmer, tui config e chats resta omnicos.',
      guiConsequence: 'li Chat GUI de scritoria (ti-ci application e su data)',
      liteTitle: 'Desinstallar GUI + agent, conservar mi data',
      liteDesc:
        'Remover li application e li agent OpenAmer, ma conservar config, chats e secretes por un futur reinstalation.',
      liteConsequence: 'li Chat GUI e li agent OpenAmer (config, chats e secretes es conservat)',
      fullTitle: 'Desinstallar omnicos',
      fullDesc:
        'Remover li application, li agent e omni data de usator - config, chats, tareas programmat, secretes, registros.',
      fullConsequence: 'OMNICOS - li Chat GUI, li agent OpenAmer e omni tui config, chats, secretes e registros'
    },
    billingUi: {
      threshold: 'Limite',
      thresholdAria: 'Limite de replenation automatic',
      reloadTo: 'Recargar a',
      reloadToAria: 'Auto-replenar al quantitá',
      turnOffQuestion: 'Desactivar auto-replenation?',
      turnOff: 'Desactivar',
      disable: 'Inactivar',
      openVerification: 'Aperter li pagina de verification',
      dismiss: 'Cluder',
      waiting: 'Atendent li ligament de verification…',
      verifyToContinue: 'Verificar por continuar',
      openPortal: 'Aperter li portal',
      currentPlan: 'Plan actual',
      scheduled: 'Programmat',
      downgrade: 'Descender',
      backToBilling: 'Retro a facturation',
      plans: 'Planes',
      noPlans: 'Null planes es disponibil por changear nu.',
      tryAgain: 'Provar denov'
    },
    memoryProvider: {
      loadFailed: error => `Falit cargar li parametres del providor de memorie: ${error}`,
      retry: 'Reprovar',
      loading: 'Cargante li parametres del providor de memorie...',
      settingsTitle: label => `Parametres de ${label}`,
      pillSet: label => `${label} fixat`,
      pillUnset: label => `${label} ne fixat`,
      fullConfig: 'Configuration complet…'
    }
  },
  composer: {
    transcribingDictation: 'Transcripter dictation',
    voiceDictation: 'Dictation vocal',
    speakReplies: 'Leger le responsas a voce',
    stopSpeakingReplies: 'Cessar de leger le responsas a voce',
    lookupLoading: 'Consultation…',
    lookupNoMatches: 'Nulle correspondentias.',
    lookupTry: 'Attemptar',
    lookupOr: 'o',
    commonCommands: 'Commandos commun',
    hotkeys: 'Claves rapide',
    helpFooter: 'aperi le pannello complete · retrocesso claude',
    commandDescs: {
      '/help': 'lista complete de commandos + claves rapide',
      '/clear': 'comencia un nove session',
      '/resume': 'reprende un session anterior',
      '/details': 'controla le nivello de detallo del transcripto',
      '/copy': 'copia le selection o le ultime message del assistent',
      '/quit': 'exir OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'files, dossiers, URLs, git de reference',
      'composer.slash': 'palette de commandos per barra oblique',
      'composer.help': 'iste adjuta rapide (delete pro clauder)',
      'composer.sendNewline': 'manda · Shift+Enter pro nove linea',
      'composer.sendQueued': 'manda le proxime turno in fila',
      'keybinds.openPanel': 'tote le combinationes de teclado',
      'composer.cancel': 'claude le popover · cancella le execution',
      'composer.history': 'change inter le popover / historia'
    },
    attachUrlTitle: 'Adjunger un URL',
    attachUrlDesc: 'OpenAmer tirera le pagina e lo includera como contexto pro iste turno.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Includi le URL complete, p. e.',
    attach: 'Adjunger',
    attachmentOnly: 'Turno solmente de adjuncto',
    emptyTurn: 'Turno vacue',
    editingInComposer: 'Edita in le compositor',
    editingQueuedInComposer: 'Edita le turno in fila in le compositor',
    queueEdit: 'Editar',
    queueSendNext: 'Sequente',
    queueSend: 'Manda',
    queueDelete: 'Deler',
    queueResume: 'Reprender',
    queueResumeTip: 'Pausate per Stop — reprende le invio de turnos in fila',
    message: 'Missage',
    wakingProfile: profile => `Våkner ${profile}…`,
    placeholderStarting: 'Starter OpenAmer...',
    placeholderReconnecting: 'Kobler til OpenAmer på nytt…',
    placeholderFollowUp: 'Send oppfølging',
    newSessionPlaceholders: [
      'Hva bygger vi?',
      'Gi OpenAmer en oppgave',
      'Hva tenker du på?',
      'Beskriv hva du trenger',
      'Hva skal vi ta tak i?',
      'Spør om hva som helst',
      'Start med et mål'
    ],
    followUpPlaceholders: [
      'Send en oppfølging',
      'Legg til mer kontekst',
      'Avgrens forespørselen',
      'Hva er neste steg?',
      'Fortsett',
      'Press det videre',
      'Juster eller fortsett'
    ],
    startVoice: 'Start talesamtale',
    queueMessage: 'Kølegg melding',
    steer: 'Styr gjeldende kjøring',
    stop: 'Stoppa',
    send: 'Invia',
    speaking: 'Snakker',
    transcribing: 'Transkriberer',
    thinking: 'Tenker',
    muted: 'Dempet',
    listening: 'Lytter',
    muteMic: 'Demp mikrofon',
    unmuteMic: 'Slå på mikrofon',
    stopListening: 'Stopp lytting og send',
    stopShort: 'Stoppar',
    endConversation: 'Avslutt talesamtale',
    endShort: 'Avslutt',
    stopDictation: 'Stopp diktering',
    queued: count => `${count} In li file`,
    queuedPaused: count => `${count} In li file — pausat`,
    attachments: count => `${count} annexe${count === 1 ? '' : 's'}`,
    queueStuckTitle: 'Kølagt melding ble ikke sendt',
    queueStuckBody: 'En kølagt tur fortsatte å feile ved sending. Den er fortsatt i køen — prøv å sende den på nytt.',
    previewUnavailable: 'Forhåndsvisning utilgjengelig',
    previewLabel: label => `Previsualisation de ${label}`,
    couldNotPreview: label => `Kunne ikke forhåndsvise ${label}`,
    removeAttachment: label => `Fjern ${label}`,
    dictating: 'Dictante',
    preparingAudio: 'Preparante li audio',
    speakingResponse: 'Pronunciante li response',
    readingAloud: 'Leente a alt voce',
    themeSuggestions: 'Suggestiones de temas por li scritotable',
    noMatchingThemes: 'Null concordant temas.',
    themeTryPre: 'Prova ',
    themeTryPost: '.',
    attachLabel: 'Adjunter',
    files: 'Dossieres…',
    folder: 'Fólder…',
    images: 'Imatges…',
    pasteImage: 'Collar image',
    url: 'URL…',
    promptSnippets: 'Fragmentes de instruction…',
    tipPre: 'Consilie: scri ',
    tipPost: ' por referer a files directmen in li text.',
    snippetsTitle: 'Fragmentes de instruction',
    snippetsDesc: 'Selecte un initial instruction por inserter in li redactor.',
    dropFiles: 'Lassa cader files por atachar les',
    dropSession: 'Lassa cader por ligar ti conversation',
    snippets: {
      codeReview: {
        label: 'Revision de code',
        description: 'Controla li actual modification por regressiones, omisset casus-límite e mancant provas.',
        text: 'Ples revisar to por errores, regressiones e mancant provas.'
      },
      implementationPlan: {
        label: 'Plan de implementation',
        description: 'Esquissa un metode ante modificar li code, por que li differenties resta focalisat.',
        text: 'Ples far un concis plan de implementation ante modificar li code.'
      },
      explainThis: {
        label: 'Explica to',
        description: 'Explica qualmen li selectet code functiona e liga al principal files.',
        text: 'Ples explicar qualmen to functiona e indicar me li principal files.'
      }
    },
    promptLab: {
      title: 'Laboratoria de instructiones',
      description: 'Serchar, foliar per temas, o salvar vor propri instructiones.',
      searchPlaceholder: 'Trovar instructiones',
      saved: 'Instructiones salvate',
      savedEmpty: 'Ancor null instructiones salvate',
      topicsTitle: 'Temas',
      showLess: 'Monstrar minus',
      showMore: 'Monstrar plu',
      filterAll: 'Omni',
      filterCore: 'OpenAmer',
      filterOwn: 'Mies',
      empty: 'Null instruction coresponde',
      emptyHint: 'Selecte un altri tema o vacue li sercha.',
      newPrompt: 'Nov instruction',
      newPromptTitle: 'Titul',
      newPromptBody: 'Texto de instruction con [locos de substitution]',
      savePrompt: 'Salvar instruction',
      cancelPrompt: 'Anullar',
      bookmark: 'Marcar instruction',
      unsavePrompt: 'Remover marca',
      removePrompt: 'Deletar instruction',
      suggestedByCore: 'Suggerite de OpenAmer',
      createdByYou: 'Creat de te',
      insertHint: 'sur un instruction inserta it in li compositor',
      topics: {
        analyze: 'Analisar',
        ask: 'Demandar',
        assist: 'Assister',
        followUp: 'Sequi',
        code: 'Codice',
        create: 'Crear',
        edit: 'Editar',
        learn: 'Apprender',
        optimize: 'Optimisar',
        personalize: 'Personalisar',
        prepare: 'Preparar',
        troubleshoot: 'Solver Problemas'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Comparar AI-assistite analys con manual analys pro [purpose]: fortitudes, ciece-ponts, e quale methode vence pro quale caso.',
          title: 'Comparar AI con manual analys'
        },
        'compare-options': {
          body: 'Listar pros e contras de [Option A] e [Option B] pro [project] contra le memes criterias, e postea recomendar uno con le causa.',
          title: 'Pesar options A e B'
        },
        'compare-history': {
          body: 'Comparar como [projects or approaches] performava super [time range] e extraher le lections que ancora applica.',
          title: 'Comparar passate performance'
        },
        'summarize-differences': {
          body: 'Summarisar le clave differencias inter [tool 1] e [tool 2] pro [use case] in un tabella: capacitate, costo, effort, risico.',
          title: 'Summarisar tool differencias'
        },
        'root-cause': {
          body: 'Analyser [symptom] e separar root cause de side effect. Pro cada hypothesise nominar le check que lo falsificara.',
          title: 'Separar causa de symptom'
        },
        'measure-claim': {
          body: 'Me claim es [claim]. Definir le exacte mensuration que lo probara o disprobara, postea executar lo e reportar le numero.',
          title: 'Transformar un claim in un mensuration'
        },
        'clarify-scope': {
          body: 'Ante que tu implementar [task], demandar a me le cinque questiones whose responsas le most change le design.',
          title: 'Clarificar ante construir'
        },
        'challenge-assumptions': {
          body: 'Lista tote suppositiones que iste plan face re [area]. Indica quales es verificate e quales es solmente suppositiones.',
          title: 'Exponi suppositiones occulte'
        },
        'whats-missing': {
          body: 'Che manca hic pro nominar [goal] complite? Nombra separatemente lacunas in evidentia, tests, documentationes e tractamento de errores.',
          title: 'Che manca ancora'
        },
        'decision-record': {
          body: 'Scribe un breve registro de decision pro [decision]: contexto, optiones considerate, election, consequentias, e che reverterea illo.',
          title: 'Scribe un registro de decision'
        },
        'second-opinion': {
          body: 'Actua como revisor sceptic de [plan or code]. Ubi tu pones tu fide que illo franget? E che es le guardia plus economic contra illo?',
          title: 'Obtine un secunde opinion'
        },
        'plan-my-day': {
          body: 'Ordina le labor ancora aperte in iste projecto per impacto e elige le tres cosas que yo debe facer hodie, con le ration pro cata una.',
          title: 'Planifica mi die'
        },
        'summarize-thread': {
          body: 'Resume iste conversation: decisiones facite, questiones aperte, e che evenit sequente. Mantene illo sub 150 parolas.',
          title: 'Resume iste thread'
        },
        'draft-reply': {
          body: 'Redige un responsa a [message] in mea voce: breve, factual, sin plenidade. Nombra le un cosa que me ancora manca de illes.',
          title: 'Redige un responsa'
        },
        checklist: {
          body: 'Converte [goal] in un checklist ordinat con un passo de verification per cata item, pro que nullo pote essere marcate complite sin evidentia.',
          title: 'Converte iste in un checklist'
        },
        'meeting-notes': {
          body: 'Converte iste notas in actiones con responsabile e proximo passo, deinde lista che es ancora indecise.',
          title: 'Notas in actiones'
        },
        'resume-work': {
          body: 'Lee le stato actual de iste projecto e di me exactamente ubi nos stoppava, que es verificate, e le unico proximo passo.',
          title: 'Continua ubi nos stoppava'
        },
        'find-open-todos': {
          body: 'Searcha iste projecto pro TODO, FIXME e vias de code incomplete, deinde rankea illos per risco si illos lassa.',
          title: 'Trova fines aperte'
        },
        'recap-session': {
          body: 'Recapitula le ultime session re [topic]: que mutava in disco, que solmente erat reclamate, e que ancora necessita prova.',
          title: 'Recapitula le ultime session'
        },
        'catch-up-changes': {
          body: 'Monstra me que mutava in iste repo depost [date or commit] e separa mutaciones de comportamento de refactorationes e formatation.',
          title: 'Recupera mutationes'
        },
        'restore-context': {
          body: 'Reconstrui mi contexto pro [task] ex le repo e le notas: what it does, how it is tested, e ubi illo usualmente falla.',
          title: 'Restaurar mi contexto'
        },
        'code-review': {
          body: 'Revisar le current mutation pro regressiones, perdite edge cases e mancante tests. Reportar findings per severitate, con le file e le linea.',
          title: 'Revision de codice'
        },
        'implementation-plan': {
          body: 'Scriber un breve implementation plan ante tocar le code: files, ordine de mutationes, riscos, e how each step is verified.',
          title: 'Plan de implementation'
        },
        'explain-this': {
          body: 'Explicar how this works e indicar me le key files: entry point, data flow, e le non-obvious part.',
          title: 'Explicar iste code'
        },
        'write-tests': {
          body: 'Scriber le tests que iste mutation manca, includente un que falla ante le fix. Executar eos e mostrar le output.',
          title: 'Scriber le mancante tests'
        },
        'find-bug': {
          body: 'Trovar proque [symptom] acontece. Formar un hypothesis per vice, provar o eliminar it con un measurement, e solmente post change code.',
          title: 'Trovar le bug'
        },
        'tighten-diff': {
          body: 'Reducir iste mutation al smallest diff que solve le problema. Listar what you would leave out e proque.',
          title: 'Mantener le diff breve'
        },
        'scaffold-feature': {
          body: 'Scaffold [feature] end to end: data model, entry point, tests e docs. Nominar omne file create.',
          title: 'Scaffold un feature'
        },
        'write-readme': {
          body: 'Scriber un README pro iste project: what it does, how to run it, how to verify it works, e le known limits.',
          title: 'Scriber le README'
        },
        'api-endpoint': {
          body: 'Adder un endpoint pro [resource]: route, validation, error cases e un test per case. Sequer le existing patterns.',
          title: 'Adder un endpoint'
        },
        'ui-component': {
          body: 'Construir [component] con le existing primitives: states pro loading, empty, error e full, plus keyboard access.',
          title: 'Construir un UI component'
        },
        'sample-data': {
          body: 'Generar realistic sample data pro [entity]: 20 rows que expose le edge cases que le UI must survive.',
          title: 'Generar sample data'
        },
        'rename-across': {
          body: 'Renomara [old name] al [new name] ubique illo es usate, include testes, docs e config. Mostra le lista ante editar.',
          title: 'Renomara trans le codebase'
        },
        'extract-function': {
          body: 'Extracte [block] in un nominate function con un teste. Mantene le behaviour identic e dice proque le nom es correct.',
          title: 'Extracte un function'
        },
        'migrate-api': {
          body: 'Migrara [call site] al [new API]. Lista omni behaviour differentia e covere cada un con un teste.',
          title: 'Migrara al nove API'
        },
        'update-deps': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Actualisa dependencies'
        },
        'format-pass': {
          body: 'Executa le formatter sur [path] como un separate commit proque le proxim real change sia legible. Prova que le diff es solmente formatting.',
          title: 'Formatter-solmente pass'
        },
        'tour-codebase': {
          body: 'Da me un reading tour de iste codebase: le cinque files que explica le major parte, in le correcte ordine, con un sentence cada un.',
          title: 'Tour le codebase'
        },
        'teach-concept': {
          body: 'Enseña me [concept] partente de ce que je ja sabe sur [related thing], con un worked example e un trap.',
          title: 'Enseña me le concept'
        },
        'trace-dataflow': {
          body: 'Trace [value] de ubi illo entra le systeme usque ubi illo es storeate e renderate. Nomina cada hop per file e function.',
          title: 'Trace le data flow'
        },
        'quiz-me': {
          body: 'Quiz me sur [topic] con cinque questiones que deveni plus difficile, e postea explica le ones que je miss.',
          title: 'Interroga me'
        },
        'reading-list': {
          body: 'Da me un cort reading list sur [topic]: primare sources prime, pro cada un ce que illo responde e ce que illo non responde.',
          title: 'Curate un reading list'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] e nomina le top tres costs con numeros. Change nihil usque ubi le measurement es repetite.',
          title: 'Profile le hot path'
        },
        'reduce-tokens': {
          body: 'Cut le token cost de [prompt or request] per metade sin perdi le partes que change le response. Mostra le ante e post.',
          title: 'Reducer cost de tokenes'
        },
        'cache-plan': {
          body: 'Designa le cache pro [call]: key, invalidation, staleness risk e le teste que prova que un stale read non pote happen.',
          title: 'Ajoute un cache'
        },
        'query-tuning': {
          body: 'Rende [query] plus rapide e mostra le plan ante e post. Si le plan non change, dice lo e stop.',
          title: 'Optimisa le query'
        },
        'bundle-size': {
          body: 'Explica cosa faceva [bundle] cresce de [size] e remove lo sin change de behaviour. Prova le differentia de size.',
          title: 'Reduce le bundle'
        },
        'set-tone': {
          body: 'De ora in avant responde in [tone, e.g. blunt and short]. Tene code e commits in Anglese.',
          title: 'Fixa le ton'
        },
        'set-format': {
          body: 'Responde con le result prime, poste max tres supportante lineas. Null preamble, null summary al fin.',
          title: 'Fixa le formato de responde'
        },
        'define-boundaries': {
          body: 'Remember iste regulas pro iste project: sempre [do this], jammais [do that]. Aplica los sin demanda ulterior.',
          title: 'Define do e do not'
        },
        'remember-context': {
          body: 'Stora isto como durable context: [fact]. Usa lo in future sessiones sin demanda.',
          title: 'Remember iste context'
        },
        'explain-my-style': {
          body: 'Lige me ultime messajes e describe me working style in cinque puncts, poste dice me cosa tu deve change pro adapte lo.',
          title: 'Lige me style'
        },
        'release-checklist': {
          body: 'Scribe le release checklist pro [version]: cosa es verificate, cosa shipa, cosa es annonciate, e le rollback trigger.',
          title: 'List de control de publication'
        },
        'migration-plan': {
          body: 'Scribe le migration plan pro [change]: ordine de steps, cosa runa duo fote safe, e como verificate cada stage.',
          title: 'Plan de migration'
        },
        'test-plan': {
          body: 'Scribe le test plan pro [feature]: le cases que importa, un test pro cada, e quale tu scribe prime.',
          title: 'Plan de test'
        },
        'risk-register': {
          body: 'Lista le riscos de [plan] con probabilitate, impact e le plus cheap early signal pro cada.',
          title: 'Registre de riscos'
        },
        'rollback-plan': {
          body: 'Scribe le rollback plan pro [change]: exacte steps retro, quale data deve esser preserve, e como prova que le rollback functionava.',
          title: 'Plan de reversion'
        },
        'debug-repro': {
          body: 'Constructe li minu grand reproduction de [bug] e monstra it fallient. Null correction ante que li repro es fidedign.',
          title: 'Constructe un reproduction'
        },
        'read-stacktrace': {
          body: 'Lea ti tracie de pila, nomina li prim cadre quel apartene a nos, e di in quel state li codice esset in ti moment.',
          title: 'Lea li tracie de pila'
        },
        'flaky-test': {
          body: 'Descovrir pro quo [test] es ínstabil: es it li temporisation, li state compartit o li ambient? Raporta li evidentie, poy corecte li cause.',
          title: 'Domta un test ínstabil'
        },
        'env-diff': {
          body: 'Compara li ambient u [thing] functiona con ti u it falli: versiones, vias, variábiles de ambient, permissiones.',
          title: 'Compara ambientes'
        },
        'recover-state': {
          body: 'Ti state es ruptet: [symptom]. Determina quo es ancor intact, salva it, poy repara con un passu verifikabil al vez.',
          title: 'Recupera un state ruptet'
        }
      }
    }
  },
  updates: {
    applyStatus: {
      noReturn:
        'Le backend non retorna en linea. Le actualisation pote non have completate — verifica le host del backend.',
      preparing: 'Actualisante li servitor…',
      pulling: 'Li servitor es actualisat…',
      restarting: 'Li servitor restarta por cargar li actualisation…',
      notAvailable: 'Actualisation ne disponibil por ti servitor.',
      failed: 'Li actualisation del servitor ha fallit.'
    },
    appErrors: {
      updateLocked:
        'Actualisation abortate: un autre fenestra de OpenAmer o un terminal que executa `openamer` tene le installation aperte. Cloze illo e retenta.',
      updateFailed: 'Le actualisation non se completava. Non es un problema — nihil es perdite. Pote retentar ora.'
    },
    stages: {
      idle: 'Preparante se…',
      prepare: 'Preparation…',
      fetch: 'Descargante…',
      pull: 'Presc finit…',
      pydeps: 'Finiente…',
      update: 'Actualisante OpenAmer…',
      rebuild: 'Reconstruente li application de pupitre…',
      restart: 'Restartante OpenAmer…',
      done: 'Actualisation complet',
      manual: 'Actualisa per vor terminale',
      guiSkew: 'Actualisa li application de pupitre',
      error: 'Actualisation pausat'
    },
    checking: 'Serchante actualisationes…',
    checkFailedTitle: 'Ne posset controlar actualisationes',
    tryAgain: 'Provar denov',
    notAvailableTitle: 'Actualisation ne disponibil',
    unsupportedMessage: 'Ti version de OpenAmer ne posse actualisar se self in li application.',
    connectionRetry: 'Controla vor conexion e prova denov.',
    latestBody: 'Vu usa li max recent version.',
    latestBodyBackend: 'Li servitor usa li max recent version.',
    allSetTitle: 'Omnicos es pret',
    availableTitle: 'Nov actualisation disponibil',
    availableBody: 'Un nov version de OpenAmer es pret por installation.',
    availableTitleBackend: 'Actualisation del servitor disponibil',
    availableBodyBackend: 'Un plu nov version del conexet servitor OpenAmer es pret por installation.',
    availableBodyNoChangelog:
      'Un plu nov version es pret. Notes del version ne es disponibil por ti tip de installation.',
    updateNow: 'Actualisar nu',
    maybeLater: 'Forsan plu tard',
    moreChanges: count => `+ ${count} altri modification${count === 1 ? '' : 's'} includet.`,
    manualTitle: 'Actualisar desde vor terminale',
    manualBody:
      'Vu ha installat OpenAmer per li linea de comandes, do li actualisationes anc es fat ta. Collar to in vor terminale:',
    manualPickedUp: 'OpenAmer va usar li nov version li sequent vez que vu lansa it.',
    guiSkewTitle: 'Actualisar li application de pupitre',
    guiSkewBody:
      'Li component de fund esset actualisat, ma li paccage de ti application de pupitre ne esset modificat. Actualisa o reinstalla li application de pupitre OpenAmer (vor AppImage / .deb / .rpm) por far it coresponder.',
    copy: 'Copiar',
    copied: 'Copiat',
    done: 'Finit',
    applyingBody:
      'Li actualisator de OpenAmer continua in su propri fenestre e reaperte OpenAmer automaticmen quande it ha finit. Ples ne reaperter OpenAmer self durant li actualisation.',
    applyingBodyBackend:
      'Li lontan servitor aplica li actualisation e va restartar. OpenAmer se reconexe automaticmen quande it es denov disponibil.',
    applyingClose: 'Ti fenestre va cluder se durant li actualisation, poy OpenAmer se reaperte automaticmen.',
    errorTitle: 'Li actualisation ne ha finit',
    errorBody: 'Ne inquieta vos — nequo ha esset perdit. Vu posse provar denov nu.',
    notNow: 'Ne nu'
  },
  install: {
    stageStates: {
      pending: 'Pendente',
      running: 'Instala',
      succeeded: 'Completate',
      skipped: 'Omisite',
      failed: 'Fallite'
    },
    oneTimeTitle: 'OpenAmer necessita un installation de un sol vice',
    installCommand: 'Commodo de installation',
    copyCommand: 'Comando a copiar',
    viewDocs: 'Vider documentation de installation',
    installTo: 'Va instalar a',
    retryAfterRun: 'Lo he executate -- retenta',
    setupChoiceTitle: 'Configura OpenAmer Desktop',
    setupChoiceDesc:
      'Connecte iste app a un gateway de OpenAmer que tu ja executa, o installa OpenAmer localmente in iste computer.',
    connectExistingTitle: 'Connecte a OpenAmer existente',
    connectExistingShort: 'Connexion existente',
    connectExistingDesc:
      'Usa un backend remote con un token de session o connexion via browser. Nulle installation local va initiar.',
    installLocalTitle: 'Installa OpenAmer localmente',
    installLocalDesc: 'Discarga OpenAmer, crea su environment Python, e executa le backend in iste computer.',
    localStartUnavailable: 'Le installation local non pote initiar. Reinicia OpenAmer Desktop e retenta.',
    remoteSetupTitle: 'Connecte a OpenAmer existente',
    remoteSetupDesc:
      'Introduce tu URL de gateway. OpenAmer Desktop va detectar si illo necessita un token o connexion via browser.',
    remoteUrlTitle: 'URL de gateway',
    remoteUrlDesc: 'Usa le URL base del gateway de OpenAmer, includente `https://` quando remote.',
    remoteUrlPlaceholder: '`https://gateway.example.com/openamer`',
    probing: 'Detection de authentication de gateway...',
    probeError: 'Non poteva accesser a ille gateway de OpenAmer.',
    identityProvider: 'vostre provider de identitate',
    authSignedIn: 'Connexion via browser completate.',
    connected: 'Connectite',
    signIn: 'Connecter',
    enterUrlFirst: 'Introduce primo un URL de gateway.',
    signInIncomplete: 'Le fenestra de connexion se clausit ante que le authentication completava.',
    tokenTitle: 'Token de session',
    tokenDesc: 'Colla le token de session del file `.env` de gateway remote.',
    pasteSessionToken: 'Collar le token de session',
    incompleteSignInTest: 'Connecte te avant de testar iste gateway protected per OAuth.',
    unsupportedDesc: platform =>
      `Li automatic installation al prim lansament ancor ne es disponibil sur ${platform}. Aperte li terminal de comandes e execute li comande infra, poy relansa ti application. Li sequent lansamentes va omisser ti passu.`,
    authTitle: 'Autentication',
    authNeedsOauth: provider => `Aperte un session con ${provider} ante provar ti porta de access.`,
    signInWith: provider => `Aperter un session con ${provider}`,
    incompleteTokenTest: 'Inscrite un jeton de session ante provar ti porta de access.',
    testConnection: 'Provar li conexion',
    testSucceeded: (baseUrl, version) => `Conexet a ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Applicar e reconexer',
    backToSetup: 'Retro',
    failedTitle: 'Installation ne successat',
    settingUpTitle: 'Configurante li agente OpenAmer',
    finishingTitle: 'Finalisation',
    failedDesc:
      'Un del passus del installation ne successat. Sur Windows, to posse evenir si un altri instantie del CLI o del application de scritoria OpenAmer ja es activ. Stoppa omni activ instanties de OpenAmer, poy reprova. Consulta li detallies infra o li diarium del application de scritoria por li complet registre.',
    activeDesc:
      'Ti configuration es besonat un sol vez. Li installator de OpenAmer descarga dependenties e configura vor computator. Li sequent lanciamentes va omisser ti passu.',
    progress: (completed, total) => `${completed} de ${total} passus complet`,
    currentStage: stage => ` -- nu: ${stage}`,
    fetchingManifest: 'Obtenente li manifeste del installator...',
    error: 'Errore',
    hideOutput: 'Celar li resultate del installator',
    showOutput: 'Monstrar li resultate del installator',
    lines: count => `${count} linea${count === 1 ? '' : 's'}`,
    noOutput: 'Ancor null resultate.',
    cancelling: 'Anullante...',
    cancelInstall: 'Anullar installation',
    transcriptSaved: 'Li complet protocol es salvat a',
    copiedOutput: 'Copiat!',
    copyOutput: 'Copiar li resultate',
    reloadRetry: 'Recargar e reprovar'
  },
  modelPicker: {
    loadFailed: 'Non poteva cargar modelos',
    noAuthenticatedProviders: 'Non ha furnitores authenticate.',
    proNeedsSubscription: 'Modelos Pro require un subscription pagate de OpenAmer.',
    free: 'Libere',
    freeTier: 'Nivelle libere',
    priceTitle: 'Precio de entrata / sortida per million de tokens',
    wasPrice: 'esseva',
    title: 'Cambia model',
    current: 'actual:',
    unknown: '(incognite)',
    search: 'Filtra provideres e modelli...',
    noModels: 'Nul modelli trovate.',
    addProvider: 'Adder provider',
    pro: 'Professional'
  },
  modelVisibility: {
    title: 'Modelos',
    search: 'Cerca modelos',
    noAuthenticatedProviders: 'Non ha furnitores authenticate.',
    addProvider: 'Adde furnitor…'
  },
  shell: {
    windowControls: 'Controles de fenestra',
    paneControls: 'Controles de pane',
    appControls: 'Controles de application',
    modelMenu: {
      search: 'Cerca modelos',
      noModels: 'Non ha trovate modelos',
      editModels: 'Modifica modelos…',
      refreshModels: 'Renova modelos',
      fast: 'Rapide'
    },
    modelOptions: {
      noOptions: 'Non ha options pro iste modelo',
      thinking: 'Pensante',
      fast: 'Rapide',
      minimal: 'Minime',
      low: 'Basse',
      medium: 'Medie',
      high: 'Alte',
      xhigh: 'Extra alte',
      max: 'Maxime',
      updateFailed: 'Actualisation de option de modelo fallite',
      fastFailed: 'Actualisation de modo rapide fallite',
      options: 'Optiones',
      effort: 'Efortie',
      ultra: 'Maximal'
    },
    gatewayMenu: {
      connected: 'Connectite',
      connecting: 'Connectente',
      offline: 'Fora linea',
      inferenceReady: 'Inferentia preste',
      inferenceNotReady: 'Inferentia non preste',
      gateway: 'Portale',
      checkingInference: 'Checkente inference',
      disconnected: 'Disconnectite',
      openSystem: 'Aperite system-panel',
      connection: label => `Connexion: ${label}`,
      recentActivity: 'Recente activitate',
      viewAllLogs: 'Vide omne logs →',
      messagingPlatforms: 'Messaging-platformes'
    },
    approvalMode: {
      title: 'Approbation-modo',
      ariaLabel: mode => `Approbation-modo: ${mode}`,
      manual: 'Manual',
      manualDescription: 'Demandar avant actiones que require approbation',
      smart: 'Inteligent',
      smartDescription: 'Automaticmente assessar actiones e demandar quando necessitate',
      off: 'Desactivat',
      offDescription: 'Executar sin approbation-promptes'
    },
    statusbar: {
      unknown: 'incognite',
      restart: 'restartar',
      update: 'actualisar',
      updateInProgress: 'Actualisation in curso',
      commitsBehind: (count, branch) => `${count} consignation${count === 1 ? '' : 's'} detra ${branch}`,
      desktopVersion: version => `OpenAmer Pupitre v${version}`,
      backendVersion: version => `Motor v${version}`,
      clientLabel: version => `cliente v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Distante: ${host}`,
      connectionCloud: host => `Nube: ${host}`,
      connectionCloudTooltip: host => `Connectite al OpenAmer Cloud in ${host} · clica pro gerir`,
      connectionSshTooltip: host => `Connectite per SSH al ${host} · clica pro gerir`,
      connectionRemoteTooltip: host => `Connectite al remote backend ${host} · clica pro gerir`,
      backendLabel: version => `motor v${version}`,
      commit: sha => `revision ${sha}`,
      branch: branch => `branche ${branch}`,
      closeCommandCenter: 'Closer Commando-Centro',
      openCommandCenter: 'Aperir Commando-Centro',
      showTerminal: 'Mostrar terminal',
      hideTerminal: 'Occulter terminal',
      gateway: 'Porta de access',
      gatewayReady: 'pronte',
      gatewayNeedsSetup: 'necessita configuration',
      gatewayChecking: 'verificante',
      gatewayConnecting: 'connectante',
      gatewayOffline: 'hors-ligne',
      gatewayRestarting: 'restartante…',
      gatewayTitle: 'OpenAmer inference-gateway status',
      agents: 'Agentes',
      closeAgents: 'Closer agentes',
      openAgents: 'Aperir agentes',
      subagents: count => `${count} subagente${count === 1 ? '' : 's'}`,
      failed: count => `${count} fallit`,
      running: count => `${count} in execution`,
      cron: 'Planification periodic',
      openCron: 'Aperir cron-jobs',
      webhooks: 'Notificationes web',
      openWebhooks: 'Aperir webhooks',
      starmap: 'Memoria-Grapho',
      openStarmap: 'Aperir memoria-grapho',
      turnRunning: 'Executante',
      currentTurnElapsed: 'Actual turno elapse',
      contextUsage: 'Context-usage',
      contextUsagePanel: {
        categories: {
          conversation: 'Conversation',
          mcp: 'MCP',
          memory: 'Memorie',
          rules: 'Regules',
          skills: 'Capabilitás',
          subagent_definitions: 'Subagent-definitiones',
          system_prompt: 'System-prompt',
          tool_definitions: 'Tool-definitiones'
        },
        empty: 'Null context-data yet',
        loading: 'Chargante breakdown…',
        percentFull: percent => `${percent}% plen`,
        title: 'Context-Usage',
        tokenSummary: (used, max) => `${used} / ${max} Unitás textual`
      },
      openContextUsage: 'Aperir context-usage breakdown',
      session: 'Session',
      runtimeSessionElapsed: 'Runtime-session elapse',
      yoloOn:
        'YOLO on — auto-approbante periculose commandoes. Clica pro desactivar. Shift+clica toggle it globalmente.',
      yoloOff: 'YOLO off — clica pro auto-approbar periculose commandoes. Shift+clica toggle it globalmente.',
      modelNone: 'null',
      noModel: 'null modello',
      switchModel: 'Cambiar modello',
      openModelPicker: 'Aperir modello-selector',
      modelPinned: 'fixite per vu; nove chats usa isto in loco del Settings-defaut',
      modelTitle: (provider, model) => `Modelle · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  skills: {
    provenance: {
      bundled: 'Integrat',
      hub: 'Central',
      agent: 'Apprendet'
    },
    changesApplyNewSessions: 'Modificationes aplica se a nov sessiones.',
    skillUpdated: 'Habilitá actualisat',
    edit: 'Redacter',
    archive: 'Archivar',
    skillArchivedTitle: 'Habilitá archivat',
    skillArchivedMessage: 'Restaurabil per openamer curator restore.',
    hub: {
      searchPlaceholder: 'Serchar li central de habilitás',
      search: 'Serchar',
      searching: 'Serchant...',
      connectingHubs: 'Conectant se a centrales de habilitás...',
      connectedHubs: 'Centrales conectet:',
      featured: 'Habilitás recomendat',
      landingHint:
        'Serchar in li central por navigar habilitás installabil ex li oficial indice, GitHub, e fontes comunitari.',
      noResults: 'Null habilitás correspondent trovet in li central.',
      installed: 'Installat',
      install: 'Installar',
      installing: 'Installant...',
      uninstall: 'Desinstallar',
      uninstalling: 'Desinstallant...',
      updateAll: 'Actualisar installat',
      updating: 'Actualisant...',
      preview: 'Previsualisation',
      scan: 'Scanar',
      scanning: 'Scanant...',
      close: 'Cluder',
      noReadme: 'Ti habilitá have null previsualisation de SKILL.md.',
      trust: {
        builtin: 'integrat',
        trusted: 'fidat',
        community: 'comunitá'
      },
      verdictSafe: 'Secur',
      verdictCaution: 'Cautie',
      verdictDangerous: 'Periculos',
      policyAllow: 'Installation permisat',
      policyAsk: 'Revisar ante installar',
      policyBlock: 'Installation blocat per politica',
      noFindings: 'Null constatationes de securitá.',
      updateStarted: 'Actualisant habilitás installat...',
      resultCount: (count, ms) => `${count} resultant${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tempor exhaurit: ${sources}`,
      files: 'Dossieres',
      findings: count => `${count} trovant${count === 1 ? '' : 's'}`,
      installStarted: name => `Installant ${name}...`,
      uninstallStarted: name => `Desinstallant ${name}...`,
      actionFailed: 'Action de habilitate misset',
      actionLog: 'Registre de actiones',
      loadFailed: 'Central de habilitates misset cargar',
      previewFailed: 'Previsualisation de habilitate misset',
      scanFailed: 'Scann de securitate misset',
      searchFailed: 'Sercha in central misset'
    },
    tabSkills: 'Habilitás',
    tabToolsets: 'Instrumentes',
    tabMcp: 'MCP',
    tabHub: 'Explorar Hub',
    all: 'Omnes',
    searchSkills: 'Serchar habilitás...',
    searchToolsets: 'Serchar instrumentes...',
    refresh: 'Actualisar habilitás',
    refreshing: 'Actualisation de habilitás',
    loading: 'Cargant capacitás...',
    noSkillsTitle: 'Null habilitás trovat',
    noSkillsDesc: 'Prova un plu larg sercha o diferent categorie.',
    noToolsetsTitle: 'Null instrument-settes trovat',
    noToolsetsDesc: 'Prova un plu larg sercha.',
    noDescription: 'Null description.',
    configured: 'Configurat',
    needsKeys: 'Besonia claves',
    visionModelHint:
      'Vision usa vor auxiliari model configuration — li image-capabil model es electet ta, ne per-provider ci.',
    visionModelLink: 'Electe vision model in Settings → Models',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} instrument-settes activat`,
    configureToolset: label => `Configura ${label}`,
    toggleToolset: label => `Commutar ${label} instrument-sette`,
    skillsLoadFailed: 'Habilitás mislycat cargar',
    toolsetsRefreshFailed: 'Instrument-settes mislycat actualisar',
    skillEnabled: 'Habilitá activat',
    skillDisabled: 'Habilitá desactivat',
    toolsetEnabled: 'Instrument-sette activat',
    toolsetDisabled: 'Instrument-sette desactivat',
    appliesToNewSessions: name => `${name} aplica a nov sessiones.`,
    failedToUpdate: name => `Misset actualisar ${name}`,
    sortMostUsed: 'Max usat',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Max usat',
    sortLeastUsedAsc: '↑ Minim usat',
    enableAll: 'Activar omnicos',
    disableAll: 'Desactivar omnicos',
    disableUnused: 'Desactivar neusat',
    bulkUpdated: count => `Actualisat ${count} ${count === 1 ? 'item' : 'items'} por nov sessiones.`,
    bulkNoChange: 'Nulcos a changear.',
    usageCount: count => `usat ${count}×`,
    emptyNoneFound: noun => `Null ${noun} trovat`,
    emptyNothingMatches: query => `Nulcos coresponde a “${query}”.`,
    emptyNoneAvailable: noun => `Null ${noun} ancor disposibil.`,
    tabPlugins: 'Plugines',
    searchPlugins: 'Cercar plugines...',
    pluginsCount: n => `${n} plugines`,
    pluginsEmptyTitle: 'Null plugines trovate',
    pluginsEmptyDesc: 'Installa un del Git-repositorio supra — le agent-plugines resta inerte usque enable',
    pluginsNoMatch: 'Null plugin corresponde a iste cercara',
    pluginsLoadFailed: 'Non possibile cargar le plugines',
    pluginsInstall: 'Installer',
    pluginsInstallOk: name => `Plugin "${name}" installate`,
    pluginsInstallFailed: 'Installation fallite',
    pluginsInstallPlaceholder: 'proprietario/repo o https://github.com/proprietario/repo',
    pluginsRescan: 'Recercar',
    pluginsRescanFailed: 'Recercara fallite',
    pluginsStatusDisabled: 'disable',
    pluginsStatusEnabled: 'enable',
    pluginsSearchFailed: 'GitHub-cercara fallite',
    pluginsDiscoverAction: query => `Cercar GitHub pro "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositorias etiquettat con openamer-plugin por "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Nul cosa sur GitHub pro "${query}" — le cercara trova solmente repositorios con le topic openamer-plugin, e non-authentificate GitHub-cercaras es rate-limite. Installa un exacte proprietario/repo supra in loco.`,
    pluginsStatusInactive: 'inactiv',
    pluginsToggleFailed: 'Non possibile cambiar le plugin-stato'
  },
  sidebar: {
    projects: {
      menuSetActive: 'Activar',
      menuDelete: 'Deletar',
      reveal: 'Revelar in fólder',
      copyPath: 'Copiar ruta',
      removeFromSidebar: 'Occultar del barra lateral',
      createFailed: 'Ne posset crear projecte',
      staleBackend:
        'Actualisar li backend de OpenAmer por crear projectes — tui backend es plu old quam ti ci application de scritoria (Parametres → Actualisationes → Backend).',
      deleteConfirm: 'Ti ci remove li projecte salvate de OpenAmer. Files, repos de git e worktrees resta ne changeat.',
      startWork: 'Nov worktree',
      newWorktreeTitle: 'Nov worktree',
      newWorktreeDesc: 'Nominar li branche por ti ci worktree.',
      branchPlaceholder: 'p. ex. my-feature',
      baseBranchPlaceholder: 'Serchar branches…',
      baseBranchNone: 'Null branches trovat',
      startWorkFailed: 'Ne posset crear worktree',
      convertBranch: 'Convertir un branche…',
      convertBranchTitle: 'Convertir un branche',
      convertBranchDesc: 'Aperter branches check-out, o crear un worktree por un branche líber.',
      convertBranchPlaceholder: 'Serchar branches…',
      convertBranchInstead: 'Convertir un branche existent',
      branchOpenExisting: 'aperter',
      branchSwitchHome: 'Changer a hem',
      branchCreateWorktree: 'nov worktree',
      branchesLoading: 'Cargant branches…',
      noBranches: 'Null branches trovat',
      removeWorktree: 'Remover worktree',
      removeWorktreeFailed: 'Ne posset remover worktree (changes ne commitet?)',
      removeWorktreeConfirm:
        'Remover it de git (deleta li directorie de worktree; li branche resta), o just occultar li lane del barra lateral e lassar li worktree sur li disc.',
      removeWorktreeDirty:
        'Ti ci worktree have changes ne commitet. Remover it per fortie (discarta ti changes), o just occultar li lane e retener it sur li disc.',
      forceRemove: 'Remover per fortie',
      back: 'Omni projectes',
      sectionLabel: 'Projectes',
      newButton: 'Nov project',
      createTitle: 'Nov project',
      createDesc: 'Nominar un laborloc e addir un o pluri dossiers.',
      renameTitle: 'Renominar project',
      addFolderTitle: 'Addir dossier',
      namePlaceholder: 'p.ex. Skunkworks',
      foldersLabel: 'Dossiers',
      ideaLabel: 'Ide',
      ideaPlaceholder: 'Quo es ti project pri? (salvat in IDEA.md)',
      ideaGenerate: 'Generar ide',
      ideaGenerating: 'Generante…',
      ideaShuffle: 'Miscar modelles',
      noFolders: 'Null dossiers addit ancor.',
      addFolder: 'Addir dossier',
      primaryBadge: 'primari',
      removeFolder: 'Remover',
      create: 'Crear',
      menu: 'Actiones de projecte',
      menuRename: 'Renominar',
      menuAppearance: 'Apparentie',
      noColor: 'Null color',
      menuAddFolder: 'Addir dossier',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Apert ${label}`,
      reorder: label => `Reordinar ${label}`,
      toggle: label => `Commutar ${label} sessiones`
    },
    loading: 'Cargant…',
    loadMore: 'Cargar plu',
    row: {
      pin: 'Fixar',
      unpin: 'Desfixar',
      copyId: 'Copiar ID',
      export: 'Exportar',
      branchFrom: 'Branche',
      rename: 'Renominar',
      archive: 'Archivar',
      newWindow: 'Nov fenestre',
      hideTabBar: 'Celar bar de linguettes',
      openInNewTab: 'Apert in nov linguette',
      openInSplit: 'Apert in division',
      copyIdFailed: 'Ne posset copiar ID de session',
      actionsFor: title => `Actiones por ${title}`,
      sessionActions: 'Actiones de session',
      sessionRunning: 'Session current',
      needsInput: 'Besona vor entrada',
      waitingForAnswer: 'Atendente vor response',
      finishedUnread: 'Finite — nelet',
      backgroundRunning: 'Tache de arriere-plan current',
      handoffOrigin: platform => `Transmisset de ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Renominat',
      renameFailed: 'Renominar fallit',
      renameTitle: 'Renominar session',
      renameDesc: 'Da a ti chat un memorabil title. Lassa vacu por clarificar.',
      untitledPlaceholder: 'Session sin title',
      untitledChat: id => `Conversation ${id}`,
      ageNow: 'nu',
      ageDay: 'j',
      ageHour: 'h',
      ageMin: 'min'
    },
    nav: {
      'new-session': 'Nov session',
      skills: 'Capacitás',
      messaging: 'Missages',
      artifacts: 'Artefactes'
    },
    searchAria: 'Serchar sessions',
    searchPlaceholder: 'Serchar sessions…',
    clearSearch: 'Nettoyar sercha',
    noMatch: query => `Null sessions coresponde “${query}”.`,
    results: 'Resultates',
    pinned: 'Fixat',
    sessions: 'Sessiones',
    cronJobs: 'Cron-trabalhos',
    groupAriaGrouped: 'Monstrar sessions quam un sol liste',
    groupAriaUngrouped: 'Grupar sessions per laborloc',
    showProjects: 'Monstrar projectes',
    showSessions: 'Monstrar sessions',
    groupTitleGrouped: 'Desgrupar sessions',
    groupTitleUngrouped: 'Grupar per laborloc',
    allPinned: 'Omni ci es fixat. Desfixar un chat por monstrar it in recent.',
    shiftClickHint: 'Shift-cliccar un chat por fixar',
    noWorkspace: 'Null laborloc',
    noProject: 'Null project',
    projectEmpty: 'Null sessions ancor',
    noSessions: 'Null sessions ancor',
    newSessionIn: label => `Nov session in ${label}`,
    showMoreIn: (count, label) => `Monstrar ${count} plu in ${label}`,
    loadCount: step => `Cargar ${step} plu`,
    dateDivider: {
      today: 'Tidligere i dag',
      yesterday: 'I går',
      thisWeek: 'Tidligere denne uken',
      lastWeek: 'Forrige uke',
      thisMonth: 'Tidligere denne måneden'
    }
  },
  statusStack: {
    running: 'In execution',
    stop: 'Cessar',
    dismiss: 'Dimisser',
    coding: {
      title: 'Arbor de labor',
      noBranch: 'Sin branche',
      detached: 'detachat',
      clean: 'Net',
      review: 'Revisar',
      close: 'Cluder',
      openChanges: 'Aperter modificationes',
      openFile: 'Aperter file',
      stage: 'Indexar',
      unstage: 'Disindexar',
      stageAll: 'Indexar omnes',
      viewAsTree: 'Vider como arbor',
      viewAsList: 'Vider como lista',
      revert: 'Reverter',
      revertAll: 'Reverter omnes',
      revertConfirm:
        'Abandonar li modificationes a ti file e restituer it al state commitet? To ne posse esser desfacit.',
      revertAllConfirm:
        'Abandonar omni modification e restituer li files al state commitet? To ne posse esser desfacit.',
      staged: 'Indexat',
      noChanges: 'Null modificationes',
      notRepo: 'Ne es un repositorie git',
      noDiff: 'Null differentie a monstrar',
      scopeUncommitted: 'Non commitet',
      scopeBranch: 'Branche',
      scopeLastTurn: 'Ultim turn',
      commit: 'Committer',
      commitAndPush: 'Committer e pushar',
      generateCommitMessage: 'Generar missage de commit',
      stopGenerating: 'Cessar generar',
      createPr: 'Crear PR',
      openPr: 'Aperter PR',
      ghMissing: 'Installar li GitHub CLI (gh) e inlogar se por aperter PRs',
      agentShip: 'Petir a OpenAmer aperter PR',
      agentShipPrompt:
        'Revisar li actual modificationes, committer les con un clar missage de commit conventional, pushar li branche, e aperter un pull request.',
      newBranch: 'Nov branche',
      worktrees: 'Arbores de labor',
      commitPlaceholder: 'Missage (⌘↵ por committer)',
      changed: count => `${count} modificat`,
      ahead: count => `${count} in avanse`,
      behind: count => `${count} in retard`,
      branchOffFrom: base => `Nov branche ex ${base}`,
      switchTo: branch => `Cambiar a ${branch}`,
      switchFailed: branch => `Ne posset cambiar a ${branch}`
    },
    agents: 'Agentes',
    background: count => `${count} in fund`,
    subagents: count => `${count} Subagente${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Taches ${done}/${total}`,
    exit: code => `surtida ${code}`
  },
  preview: {
    web: {
      hideDevTools: 'Celar DevTools de prevision',
      openDevTools: 'Aperter DevTools de prevision',
      unknownError: 'error ínconosset',
      restartedTitle: 'Servitor de prevision reinitiat',
      reloadingNow: 'Recargante li prevision nu.',
      restartFailedTitle: 'Reinitiation del prevision fallit',
      restartFailedMessage: 'OpenAmer ne posset reinitiar li servitor.',
      stillWorking:
        'OpenAmer ancor labora, ma null resultate de reinitiation ha ancor arivat. Li comande del servitor posse esser executent in li anteplan.',
      workspaceReloading: 'Spacie de labor changeat, recargante prevision',
      moduleMimeDescription:
        'Scriptes de modulo es servit con un íncorrect typ MIME. To usualmen significa que un servitor de files static servi un application Vite/React vice li servitor de developpation del projecte.',
      unreachableDescription: 'Li págine de prevision ne posset esser atinget.',
      fallbackTitle: 'Prevision',
      appFailedToBoot: 'Li aplication de previsualisation ne posset iniciar se',
      serverNotFound: 'Servitor ne trovat',
      failedToLoad: 'Li previsualisation ne posset cargar se',
      tryAgain: 'Prova denov',
      restarting: 'OpenAmer reinicia se...',
      askRestart: 'Demanda a OpenAmer reiniciar li servitor',
      lookingRestart: taskId => `OpenAmer sercha un servitor de previsualisation a reiniciar (${taskId})`,
      restartingTitle: 'Reinitiation del servitor de previsualisation',
      restartingMessage: 'OpenAmer labora in li funde. Observa li console de previsualisation por vider li progresse.',
      startRestartFailed: message => `Ne posset iniciar li reinitiation del servitor: ${message}`,
      restartFailed: 'Reinitiation del servitor ne successat',
      hideConsole: 'Celar li console de previsualisation',
      showConsole: 'Monstrar li console de previsualisation',
      finishedRestarting: message =>
        `OpenAmer ha finit reinitiar li servitor de previsualisation${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Reinitiation del servitor ne successat: ${message}`,
      fileChanged: url => `Document modificat, recargante li previsualisation: ${url}`,
      filesChanged: (count, url) => `${count} modificationes de documentes, recargante li previsualisation: ${url}`,
      watchFailed: message => `Ne posset observar li document de previsualisation: ${message}`,
      loadFailedConsole: (code, message) => `Cargament ne successat${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Aperter ${url}`
    },
    tab: 'Previsualisation',
    closeTab: label => `Cluda ${label}`,
    closeOthers: 'Cluda autres',
    closeToRight: 'Cluda a dextra',
    closeAll: 'Cluda omne',
    closePane: 'Cluda preview-panello',
    loading: 'Chargente preview',
    unavailable: 'Preview non disponible',
    opening: 'Aperente...',
    hide: 'Hida',
    openPreview: 'Aperi preview',
    openInBrowser: 'Aperi in browser',
    linkHint: '⌘/Ctrl-clica pro preview-panello',
    sourceLineTitle: 'Clica pro selecti · shift-clica pro extendi · trahe al composer',
    source: 'FONTE',
    renderedPreview: 'PREVISUALISATION',
    diff: 'DIFERENTIES',
    unknownSize: 'incognite grandesa',
    binaryTitle: 'Iste pare un binare fili',
    binaryBody: label => `Preview de ${label} pote mostra non legible texto.`,
    largeTitle: 'Iste fili es grande',
    largeBody: (label, size) => `${label} es ${size}. OpenAmer va monstrar solmen li prim 512 KB.`,
    previewAnyway: 'Preview tamen',
    truncated: 'Mostrante prime 512 KB.',
    noInlineTitle: 'Null prevision integrat',
    noInlineBody: mimeType => `${mimeType || 'This file type'} posse ancor esser adjuntet quam contextu.`,
    edit: 'Redacter',
    editing: 'Redaction',
    unsavedChanges: 'Modificationes ne salvat',
    saveFailed: message => `Ne posset salvar: ${message}`,
    diskChangedTitle: 'File modificat sur li disco',
    diskChangedBody:
      'Ti file ha esset modificat desde que vu apertet it. Superscrir it per vor version, o rejecter vor modificationes e recargar?',
    overwrite: 'Superscrir',
    discardReload: 'Rejecter e recargar',
    console: {
      deselect: 'Deselecter element',
      select: 'Selecter element',
      copyFailed: 'Ne posset copiar li resultate del console',
      copyEntry: 'Copiar ti element',
      sendEntry: 'Inviar ti-ci element al conversation',
      messages: count => `${count} missages de console`,
      resize: 'Redimensionar li console de previsualisation',
      title: 'Console de previsualisation',
      selected: count => `${count} selectet`,
      sendToChat: 'Inviar al conversation',
      copySelected: 'Copiar li selectet al memorie de copias',
      copyAll: 'Copiar omnicos al memorie de copias',
      copy: 'Copiar',
      clear: 'Vacuar',
      empty: 'Ancor null missages de console.',
      promptHeader: 'Console de previsualisation:',
      sentTitle: 'Inviat al conversation',
      sentMessage: count => `${count} intrada${count === 1 ? 'y' : 'ies'} del diarium adjuntet al compositor`
    }
  },
  zones: {
    showHeader: 'Monstrar cap',
    hideHeader: 'Celar cap',
    minimize: 'Minimisar',
    restore: 'Restaurar',
    closeRunningTitle: 'Cluder li tab activ?',
    closeRunningBody:
      'Ti ci chat ancor labora (o atende tui input). Cluder li tab cel it — li session conserva su progress e posse esser riaperte desde li panel lateral.',
    closeRunningConfirm: 'Cluder tab',
    closeOthers: 'Cluder altris',
    closeToRight: 'Cluder a dextre',
    closeAll: 'Cluder omnicos',
    newSessionTab: 'Nov tab de session',
    dirUp: 'supra',
    dirDown: 'infra',
    dirLeft: 'sinistre',
    dirRight: 'dextre',
    pluginDisabledBody: 'Reactivar it in Parametres → Plugin por retornar li pane.',
    editTitle: 'Dispositiones',
    editHint: 'Selecter un disposition, o traer panes inter zones. Dextri-clic sur un zone por divider.',
    reset: 'Reinitialisar',
    templates: 'Modeles',
    custom: 'Personal',
    newGridLayout: 'Nov disposition de grille',
    saveCurrentAs: 'Salvar li aranjament current quam model',
    nameLayoutPlaceholder: 'Nominar ti disposition…',
    zoneEditorTitle: 'Editor de zones',
    editorHintPre: 'clic por divider ·',
    editorHintPost: 'flippa li linea · traer trans zones por fusionar · traer margines comun por redimensionar',
    templateColumns: 'Columnes',
    split: dir => `Separar ${dir}`,
    move: dir => `Mover ${dir}`,
    pluginDisabled: pluginId => `Extension "${pluginId}" desactivat`,
    missingPane: paneId => `panel manca: ${paneId}`,
    deletePreset: name => `Deleter ${name}`,
    templateRows: 'Lineas',
    templateGrid: 'Grille',
    templatePriority: 'Prioritá',
    zoneTag: index => `zone ${index}`,
    mergeZones: count => `Fusionar ${count} zones`,
    customZoneName: count => `Personalisat zone ${count}`,
    layoutNamePlaceholder: fallback => `Nómine del arangeament (${fallback})`,
    saveApply: 'Gardar e aplicar',
    notExpressible: 'ti arangeament ingrena (molinette) — ancor ne expressibil quam imbricat divisiones',
    zoneCount: count => `${count} zones`
  },
  common: {
    apply: 'Applicar',
    back: 'Retro',
    save: 'Salvar',
    saving: 'Salvant…',
    cancel: 'Anullar',
    change: 'Changear',
    choose: 'Selecter',
    clear: 'Vacuar',
    close: 'Cluder',
    collapse: 'Plicar',
    confirm: 'Confirmar',
    connect: 'Conectar',
    connecting: 'Conectent',
    continue: 'Continuar',
    copied: 'Copiat',
    copy: 'Copiar',
    copyFailed: 'Copiation fatlida',
    delete: 'Deletar',
    docs: 'Documentes',
    done: 'Finat',
    error: 'Errore',
    expand: 'Expander',
    failed: 'Fallet',
    formatJson: 'Formatar JSON',
    free: 'Gratis',
    loading: 'Cargante…',
    notSet: 'Ne fixat',
    refresh: 'Actualisar',
    remove: 'Remover',
    replace: 'Replazzar',
    retry: 'Retentar',
    run: 'Executar',
    send: 'Inviar',
    set: 'Fixar',
    skip: 'Saltar',
    update: 'Actualisar',
    tryHint: term => `Provar “${term}”`,
    on: 'Activat',
    off: 'Desactivat'
  },
  fileMenu: {
    revealFinder: 'Revelar in Finder',
    revealExplorer: 'Monstrar in li explorator de files',
    revealFileManager: 'Aperter li contenent folder',
    revealInSidebar: 'Monstrar in li arbor de files',
    copyPath: 'Copiar li ruta',
    copyRelativePath: 'Copiar li relativ ruta',
    rename: 'Renominar…',
    delete: 'Deletar',
    renameTitle: 'Renominar',
    renameLabel: 'Nov nómine',
    deleteTitle: name => `Deletar ${name}?`,
    deleteBody: 'It va esser movet al paper-corb — on posse restaurar it de ta.',
    pathCopied: 'Ruta copiat'
  },
  boot: {
    ready: 'OpenAmer Desktop es pret',
    desktopBootFailedWithMessage: message => `Li start del desktop ha fallet: ${message}`,
    steps: {
      connectingGateway: 'Conectent al passage de desktop in direct',
      loadingSettings: 'Cargant li parametres de OpenAmer',
      loadingSessions: 'Cargant li recent sesiones',
      startingDesktopConnection: 'Startant li conexion de desktop',
      startingOpenAmerDesktop: 'Startant OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Li process de fund de OpenAmer ha terminat.',
      backgroundExitedDuringStartup: 'OpenAmer-taustaprosessi päättyi käynnistyksen aikana.',
      backendStopped: 'Taustajärjestelmä pysäytetty',
      desktopBootFailed: 'Työpöydän käynnistys epäonnistui',
      gatewayConnectionLost: 'Yhteys yhdyskäytävään katkesi',
      gatewaySignInRequired: 'Yhdyskäytävän kirjautuminen vaaditaan',
      ipcBridgeUnavailable: 'Työpöydän IPC-silta ei ole käytettävissä.'
    },
    failure: {
      title: 'OpenAmer ei voinut käynnistyä',
      description:
        'Taustayhdyskäytävä ei käynnistynyt. Kokeile alla olevia palautusvaiheita. Mikään näistä ei poista keskustelujasi tai asetuksiasi.',
      remoteTitle: 'Etäyhdyskäytävän kirjautuminen vaaditaan',
      remoteDescription:
        'Etäyhdyskäytävän istunto on vanhentunut. Kirjaudu uudelleen yhdistääksesi. Mikään näistä ei poista keskustelujasi tai asetuksiasi.',
      retry: 'Yritä uudelleen',
      repairInstall: 'Korjaa asennus',
      useLocalGateway: 'Käytä paikallista yhdyskäytävää',
      gatewaySettings: 'Yhdyskäytävän asetukset',
      back: 'Takaisin',
      openLogs: 'Avaa lokit',
      repairHint: 'Korjaus ajaa asennusohjelman uudelleen ja voi kestää muutaman minuutin uudella koneella.',
      remoteSignInHint: signInLabel =>
        `Kirjaa ulos tallennetusta etäselainsessiosta ja avaa sitten ${signInLabel}. Käytä paikallista yhdyskäytävää vaihtaaksesi sisäänrakennettuun taustajärjestelmään.`,
      signOutAndSignIn: 'Kirjaudu ulos ja sisään',
      remoteFailureHint:
        'Tarkista yhdyskäytävän URL-osoite ja kirjautuminen kohdasta Yhdyskäytävän asetukset tai vaihda paikalliseen yhdyskäytävään.',
      hideRecentLogs: 'Ocultar recent loges',
      showRecentLogs: 'Monstrar recent loges',
      signedInTitle: 'Signat in',
      signedInMessage: 'Reconectent al porta remote…',
      signInIncompleteTitle: 'Accesso íncomplet',
      signInIncompleteMessage: 'Li fenestra de accesso cludet se ante que li autentication finit.',
      signInFailed: 'Accesso fallit',
      signInToRemoteGateway: 'Signar in al porta remote',
      signInWithProvider: provider => `Signar in con ${provider}`,
      identityProvider: 'tui provider de identitá'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Rendition per software activ — monstratoria remot detectet (${reason}). Acceleration per GPU es desactivet por prevenir scintillement.`
  },
  language: {
    label: 'Lingue',
    description: 'Selecter li lingue por li interfacie de scritoria.',
    saving: 'Salvant li lingue…',
    saveError: 'Actualisation del lingue ne successat',
    switchTo: 'Changear li lingue',
    searchPlaceholder: 'Serchar lingues…',
    noResults: 'Null lingues trovat'
  },
  starmap: {
    title: 'Graf de memorie',
    subtitle: (nodes, clusters) => `${nodes} habilitates trans ${clusters} categorias`,
    close: 'Cluder graf de memorie',
    refresh: 'Actualisar',
    memory: 'Memorie',
    filterAll: 'Omnicos',
    filterUsed: 'Usat',
    filterLearned: 'Apprendet',
    viewGraph: 'Graf',
    loadFailed: 'Ne posset cargar graf de memorie',
    loading: 'Cargant…',
    emptyTitle: 'Nulcos apprendet ancor',
    emptyDesc: 'Quam OpenAmer construi habilitates e memories por vor labor, ili aparci ci.',
    share: 'Partir carte',
    shareHint:
      'Copiar li code por partir ti carte, o inserer un por cargar. It include solmen li disposition, ne vor memorie o text de habilitá.',
    shareTitle: 'Importar / exportar carte',
    sharePlaceholder: 'Inserer un code de carte…',
    copy: 'Copiar code de carte',
    copied: 'Copiat!',
    importMap: 'Importar un carte',
    importBtn: 'Cargar',
    importEmpty: 'Inserer un code de carte por cargar it.',
    importSuccess: nodes => `Cargat un carte con ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'importat carte',
    resetToMine: 'Retro a mi carte'
  },
  agents: {
    close: 'Cluder agentos',
    title: 'Crear arbore',
    subtitle: 'Activitate de subagentos in vive por li current torn.',
    emptyTitle: 'Null subagentos in vive',
    emptyDesc: 'Quande un torn delega labor, filio-agentos transmisse lor progressu ci.',
    running: 'Current',
    failed: 'Fallit',
    done: 'Fat',
    streaming: 'Transmissent',
    files: 'Filer',
    moreFiles: count => `+${count} plu files`,
    delegation: index => `Delegering ${index}`,
    workers: count => `${count} operarios`,
    workersActive: count => `${count} activ`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} activ`,
    failedCount: count => `${count} fallit`,
    toolsCount: count => `${count} instrumentos`,
    filesCount: count => `${count} documentes`,
    updatedAgo: age => `actualisat ${age}`,
    ageNow: 'nu',
    ageSeconds: seconds => `${seconds}s passat`,
    ageMinutes: minutes => `${minutes}m passat`,
    ageHours: hours => `${hours}h passat`,
    ageDays: days => `${days}d passat`,
    durationSeconds: seconds => `${seconds} sec`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} sec`,
    tokens: value => `${value} signes`
  },
  commandCenter: {
    close: 'Cluder centre de commando',
    paletteTitle: 'Palette de commando',
    back: 'Retro',
    searchPlaceholder: 'Serchar sessiones, vistas, e actiones',
    goTo: 'Ir a',
    goToSession: 'Ir a session',
    branches: 'Ramificationes',
    commands: 'Comandos',
    startInBranch: branch => `Nov conversation in ${branch}`,
    commandCenter: 'Centre de Commando',
    appearance: 'Apparentie',
    settings: 'Adjustamentes',
    changeTheme: 'Changear tema',
    changeColorMode: 'Changear mode de color…',
    pets: {
      title: 'Mascotes',
      placeholder: 'Serchar mascotes…',
      loading: 'Cargante gallerie del petdex…',
      error: 'Ne posset atingere gallerie del petdex.',
      staleBackend: 'Reiniciar OpenAmer por usar mascotes — li backend antecede ti function.',
      empty: 'Nul mascotes concordant.',
      turnOff: 'Extinter',
      turnOn: 'Accender',
      installed: 'Installat',
      generatedTag: 'Generat',
      adoptFailed: 'Ne posset adoptar ti mascote.',
      toggleFailed: 'Ne posset commutar li mascote.',
      noneAvailable: 'Nul mascotes disponibil — electer un sub por installar.'
    },
    generatePet: {
      title: 'Generar un mascote',
      placeholder: 'Descripter un mascote por generar…',
      promptHint: 'Scrir un description, poy presser Enter por esquissar quatri aspectes.',
      readyHint: 'Presser Enter por esquissar quatri aspectes ex vor description.',
      generate: 'Generar',
      generating: 'Generante…',
      retry: 'Reprovar',
      hatch: 'Excluder',
      spawning: 'Nascent…',
      hatching: 'Excludent vor mascote…',
      hatchingSub: 'Dante it vive…',
      hatched: 'It excludet se!',
      hatchRow: (_state, done, total) => `Esquissant cadre ${done} de ${total}…`,
      hatchComposing: 'Assemblar it…',
      hatchSaving: 'Presque ta…',
      namePlaceholder: 'Nominar vor animal domestic',
      staleBackend: 'Actualisar OpenAmer por generar animales domestic.',
      backgroundHint: 'Vu posse cluder ti — OpenAmer va notificar vu quande it es finit.',
      slowProviderHint: 'Ti posse prender quelc minutes',
      remix: 'Recombinar',
      remixConfirmTitle: 'Recombinar ti aspecte?',
      remixConfirmBody:
        'Ti genera un nov serie de ebauches usante ti-ci quam punctu de depart. It posse prender quelc minutes.',
      genericError: 'Generation fallit — provar denov o electer un suggestion.',
      referenceImageTooLarge: 'Imagin de reference es tro grand. Usar un sub 16 MB.',
      referenceImageInvalid: 'Ne posset leer ti imagin de reference. Provar un PNG, JPG, WebP, o GIF.',
      adopt: 'Adoptar',
      startOver: 'Comensar de nov'
    },
    installTheme: {
      title: 'Installar tema…',
      pageTitle: 'Installar tema',
      placeholder: 'Serchar li VS Code Marketplace...',
      loading: 'Serchant li Marketplace...',
      error: 'Ne posset atingir li Marketplace.',
      empty: 'Null concordant temas.',
      install: 'Installar',
      installing: 'Installant...',
      installed: 'Installat',
      installs: count => `${count} installationes`
    },
    settingsFields: 'Campes de adjustmentes',
    mcpServers: 'MCP servidores',
    archivedChats: 'Archivat chats',
    sections: {
      maintenance: 'Mantenentie',
      sessions: 'Sessiones',
      system: 'Systeme',
      usage: 'Uso'
    },
    sectionDescriptions: {
      maintenance: 'Diagnosticas, salvaguardas, curator, e datas de memorie',
      sessions: 'Serchar e gerer sessiones',
      system: 'Statu, logs, e actiones de systeme',
      usage: 'Token, cust, e activitá de habilitás per tempor'
    },
    nav: {
      newChat: {
        title: 'Nov session',
        detail: 'Comensar un fresc session'
      },
      settings: {
        title: 'Adjustmentes',
        detail: 'Configurar OpenAmer desktop'
      },
      skills: {
        title: 'Capacitás',
        detail: 'Habilitás, instrumentes, e servidores MCP'
      },
      messaging: {
        title: 'Communication',
        detail: 'Configurar Telegram, Slack, Discord, e plu'
      },
      artifacts: {
        title: 'Artefactes',
        detail: 'Explorar generat resultates'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel de sessiones',
        detail: 'Serchar, fixar, e gestionar sessiones'
      },
      system: {
        title: 'Panel de systema',
        detail: 'Statu de gateway, logs, reiniciar/actualisar'
      },
      usage: {
        title: 'Panel de usage',
        detail: 'Tokens, cust, e activitá de habilitás'
      }
    },
    providerNavigate: 'Navigar',
    providerSessions: 'Sessiones',
    refresh: 'Actualisar',
    refreshing: 'Actualisation...',
    noResults: 'Nul concordant resultates trovat.',
    pinSession: 'Fixar session',
    unpinSession: 'Defixar session',
    exportSession: 'Exportar session',
    deleteSession: 'Deletar session',
    noSessions: 'Anc null sessiones.',
    gatewayRunning: 'Gateway de communication functionant',
    gatewayStopped: 'Gateway de communication arrestat',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Activ sessiones ${count}`,
    restartGateway: 'Reiniciar gateway',
    gatewayRestartFailed: 'Reiniciar de gateway falliat.',
    updateOpenAmer: 'Actualisar OpenAmer',
    actionRunning: 'functionant',
    actionDone: 'fin',
    actionFailed: 'falliat',
    actionStartedWaiting: 'Action comensat, expectant statu...',
    loadingStatus: 'Cargant statu...',
    recentLogs: 'Ultim logs',
    noLogs: 'Anc null logs cargat.',
    days: count => `${count}djunter`,
    statSessions: 'Sessiones',
    statApiCalls: 'API appelles',
    statTokens: 'Tokens intr/extr',
    statCost: 'Estim. cust',
    actualCost: cost => `faktisk ${cost}`,
    loadingUsage: 'Cargant usage...',
    noUsage: period => `Null usage in li last ${period} dies.`,
    retry: 'Reprovar',
    dailyTokens: 'Quotidien tokens',
    input: 'entrada',
    output: 'sortida',
    noDailyActivity: 'Null activitá quotidian.',
    topModels: 'Max bon modelos',
    noModelUsage: 'Null usage de modelos ancor.',
    topSkills: 'Max bon habilitás',
    noSkillActivity: 'Null activitá de habilitás ancor.',
    actions: count => `${count} actiones`,
    logFile: 'Log archive',
    logLevel: 'Nivelle',
    logSearchPlaceholder: 'Filtrar log lineas...',
    maintenance: {
      runOps: 'Diagnostica',
      doctor: 'Executar doctor',
      doctorDesc: 'Verificar li installation, configuration, e providers',
      securityAudit: 'Audit de securitá',
      securityAuditDesc: 'Scannar config e habilitás por riscosi parametres',
      backup: 'Crear reserve',
      backupDesc: 'Zippar config, memorias, habilitás, e sessiones',
      debugShare: 'Debug partage',
      debugShareDesc: 'Uploadar un redactet report + logs, obtener partageabil links (auto-deleta in 6h)',
      debugShareRunning: 'Uploadant debug report...',
      debugShareLinks: 'Links de partage',
      debugShareFailed: 'Debug partage fallit',
      copyLink: 'Copiar link',
      linkCopied: 'Link copiat',
      curator: 'Curator de habilitás',
      curatorDesc: 'Revision in background que archiva obsolet agent-creat habilitás',
      curatorPaused: 'Pausat',
      curatorActive: 'Activ',
      curatorDisabled: 'Desactivat',
      curatorLastRun: when => `Ultime execution ${when}`,
      curatorNeverRan: 'Nequande executat',
      pause: 'Pausar',
      resume: 'Reprender',
      runNow: 'Executar nu',
      memoryData: 'Datas de memorie',
      memoryDataDesc: 'Incorporat memorie-files injectet in chascun session',
      memoryProvider: name => `Activ provider: ${name}`,
      builtinMemory: 'incorporat',
      memoryFile: 'Agent-memorie (MEMORY.md)',
      userFile: 'Usator-profil (USER.md)',
      bytes: size => size,
      empty: 'vacui',
      resetMemory: 'Resetar memorie',
      resetUser: 'Resetar profil',
      resetAll: 'Resetar ambi',
      resetConfirm: target => `Eliminar ${target}? To ne posse esser anullat.`,
      resetDone: files => `Eliminat ${files}.`,
      resetFailed: 'Memorie-reset fallit',
      actionStarted: name => `${name} comensat — sequente log...`,
      actionFailed: name => `${name} fallit comensar`,
      running: 'Functionant...',
      viewLog: 'Action-log'
    }
  },
  messaging: {
    search: 'Serchar messaging...',
    loading: 'Cargante messaging-platformes...',
    loadFailed: 'Messaging-platformes fallit cargar',
    states: {
      connected: 'Connectet',
      connecting: 'Connectent',
      disabled: 'Desactivat',
      fatal: 'Errore',
      gateway_stopped: 'Messaging-porta arrestat',
      not_configured: 'Besonia installation',
      pending_restart: 'Reiniciar besonat',
      retrying: 'Nov tentatives',
      startup_failed: 'Demarrage fallit'
    },
    unknown: 'Incognit',
    hintPendingRestart: 'Reiniciar li porta del status-bar por aplicar ti change.',
    hintGatewayStopped: 'Comensar li porta del status-bar por connecter.',
    credentialsSet: 'Credentiales fixat',
    needsSetup: 'Besonia installation',
    gatewayStopped: 'Messaging-porta arrestat',
    getCredentials: 'Obtener vor credentiales',
    openSetupGuide: 'Aperter installation-guide',
    required: 'Requerit',
    recommended: 'Recomandat',
    advanced: count => `Avansat (${count})`,
    noTokenNeeded: 'Ti platforma ne besonia un token hic. Usar li installation-guide supra, poy activar it infra.',
    enabled: 'Activat',
    disabled: 'Desactivat',
    unsavedChanges: 'Non registrat changes',
    saving: 'Registration...',
    saveChanges: 'Registrar changes',
    saved: 'Registrat',
    replaceValue: 'Replazzar current valore',
    openDocs: 'Apertar documentation',
    clearField: key => `Nettar ${key}`,
    enableAria: name => `Activar ${name}`,
    disableAria: name => `Desactivar ${name}`,
    platformEnabled: name => `${name} activat`,
    platformDisabled: name => `${name} desactivat`,
    restartToApply: 'Ti change have effect pos un gateway re-start.',
    setupSaved: name => `${name} configuration registrat`,
    restartToReconnect: 'Nov credentials have effect pos un gateway re-start.',
    keyCleared: key => `${key} nettat`,
    setupUpdated: name => `${name} configuration esset actualizat.`,
    failedUpdate: name => `Fallit actualisar ${name}`,
    failedSave: name => `Fallit registrar ${name}`,
    failedClear: key => `Fallit nettar ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot-token',
        help: 'Crear un bot con @BotFather, poy copiar li token it da te.',
        placeholder: 'Copiar Telegram bot token'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Permisset Telegram user IDs',
        help: 'Recomandat. Comma-separat numeric IDs de @userinfobot. Sin ti, omni posse DM tui bot.'
      },
      TELEGRAM_PROXY: {
        label: 'Proxy-URL',
        help: 'Solmen necessat sur retes u Telegram es blocat.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bot-token',
        help: 'Crear un application in li Discord Developer Portal, addir un bot, poy copiar su token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Permisset Discord user IDs',
        help: 'Recomandat. Comma-separat Discord user IDs.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Response stil',
        help: 'prim, omni, o off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Permisser omni Discord users',
        help: 'Solmen por development. Quande ver, omni posse DM li bot sin allowlist.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Hjemmekanal-ID',
        help: 'Channel u li bot misse proactive messages (cron output, reminders).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Hjemmekanalens navn',
        help: 'Monstrat name por li home channel in logs e status output.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Permisser omni usatores iMessage',
        help: 'Quande ver, saltar la allowlist BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Permisser omni usatores Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Canal principal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Permisser omni usatores QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Canal principal QQ',
        help: 'Canal o grup standard por delivery cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Nómine del canal principal QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token bot Slack',
        help: 'Usar token bot de OAuth & Permissions pos installar vostre app Slack.',
        placeholder: 'Inserter token bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token app Slack',
        help: 'Usar token de nivelle app requisit por Mode Socket.',
        placeholder: 'Inserter token app Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'IDs usatores Slack permittet',
        help: 'Recomandat. IDs usatores Slack separat per commas.'
      },
      MATTERMOST_URL: {
        label: 'URL server',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'IDs usatores permittet',
        help: 'Recomandat. IDs usatores Mattermost separat per commas.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token access'
      },
      MATRIX_USER_ID: {
        label: 'ID usator bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'IDs usatores Matrix permittet',
        help: 'Recomandat. IDs usatores separat per commas in format @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL bridge Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL de un bridge signal-cli REST current.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Numeró telefonic',
        help: 'Li numeró registrat con vostre bridge signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Usatores Signal permittet',
        help: 'Recomandat. Identificatores Signal separat per commas.'
      },
      WHATSAPP_ENABLED: {
        label: 'Activar bridge WhatsApp',
        help: 'Definit automatic per li toggle sub. Lassar solmen si vu save que vu besona it.'
      },
      WHATSAPP_MODE: {
        label: 'Mode bridge'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Usatores WhatsApp permittet',
        help: 'Recomandat. Numerós telefonic o IDs WhatsApp separat per commas.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Serchar webhooks...',
    loading: 'Carregant webhooks...',
    loadFailed: 'Webhooks ha falliat carrega',
    subscriptions: (count: number) => `Subscriptiones (${count})`,
    hint: 'Mutationes de subscriptiones recarga automatic quande li receptor functiona. Subscriptiones desactivat recha evenimentes entrant.',
    empty: 'Null subscriptiones de webhook ancor.',
    disabledTitle: 'Receptor de webhook desactivat',
    disabledBody:
      'Webhooks es lor propri platforma de gateway. Activar les ci por acceptar evenimentes HTTP entrant; canales de chat es solmen necessi quande un subscription livera a Telegram, Discord, Slack, o un altri canal.',
    enable: 'Activar webhooks',
    enabling: 'Activant...',
    enabled: (name: string) => `Activat: "${name}"`,
    disabled: (name: string) => `Desactivat: "${name}"`,
    enableRow: 'Activar',
    disableRow: 'Desactivar',
    delete: 'Eliminar',
    deleting: 'Eliminant...',
    deleted: 'Webhook eliminat',
    deleteTitle: 'Eliminar webhook',
    deleteDescPrefix: 'Ti va permanentmen remover ',
    deleteDescSuffix: '. Ti ne posse esser anullat.',
    deleteFailed: (name: string) => `Falliat eliminar "${name}"`,
    toggleFailed: (name: string) => `Falliat actualisar "${name}"`,
    newSubscription: 'Nov subscription',
    restarting: 'Gateway re-comensant...',
    restartNeeded:
      'Webhooks es activat, ma li gateway ancor besona un re-comensa ante que li receptor posse venir online.',
    restartGateway: 'Re-comensar gateway',
    restartingGateway: 'Re-comensant...',
    restartFailed: (detail: string) => `Re-comensa de gateway falliat${detail}`,
    enabledRestarting: 'Webhooks activat; gateway re-comensant...',
    all: '(omnes)',
    deliverOnly: 'liverar solmen',
    createdTitle: 'Subscription creat',
    createdSecretHint: 'Copiar li secret nu — it es monstrat solmen un vez.',
    webhookUrl: 'URL de webhook',
    secretOnce: 'Secret (monstrat un vez)',
    done: 'Fat',
    fieldName: 'Nómine',
    fieldNamePlaceholder: 'p.ex. github-push',
    fieldDescription: 'Descrition',
    fieldDescriptionPlaceholder: 'Quo ti webhook fa (optional)',
    fieldEvents: 'Evenimentes',
    fieldEventsPlaceholder: 'separat per commas, lassa vacu por omnicos',
    fieldSkills: 'Habilitás',
    fieldSkillsPlaceholder: 'nómines de habilitás separat per commas (optional)',
    fieldDeliver: 'Liverar a',
    fieldDeliverOnly: 'Liverar solmen payload',
    fieldPrompt: 'Invitation',
    fieldPromptPlaceholder: 'Instructiones por le agent quande ti webhook ignite (optional)',
    nameRequired: 'Nómine requirit',
    create: 'Crear',
    creating: 'Creante...',
    created: 'Creat',
    createFailed: (detail: string) => `Fallit crear: ${detail}`,
    copy: 'Copiar',
    deliverOptions: {
      log: 'Registre',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail',
      github_comment: 'GitHub comentarie'
    }
  },
  profiles: {
    close: 'Cluder profiles',
    nameHint: 'Minuscul litteras, cifras, hyphens, e underscores. Deve comensar per un litera o cifra.',
    title: 'Profiles',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Serchar profiles...',
    loading: 'Carregant profiles...',
    newProfile: 'Nov profile',
    allProfiles: 'Omni profiles',
    showAllProfiles: 'Monstrar omni profiles',
    switchToProfile: name => `Changear a ${name}`,
    manageProfiles: 'Gerent profiles…',
    actionsFor: name => `Actiones por ${name}`,
    color: 'Farge…',
    colorFor: name => `Color por ${name}`,
    setColor: color => `Fixer color ${color}`,
    autoColor: 'Automatic',
    noProfiles: 'Null profiles ancor.',
    selectPrompt: 'Selecter un profile por vider su details.',
    refresh: 'Actualisar profiles',
    refreshing: 'Actualisant profiles',
    default: 'standard',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'ambient',
    defaultBadge: 'Standard',
    rename: 'Renominar',
    renameMenu: 'Renominar…',
    editSoul: 'Modificar SOUL.md…',
    copySetup: 'Copiar configuration',
    copying: 'Copiante...',
    modelLabel: 'Modelle',
    skillsLabel: 'Habilitás',
    notSet: 'Non definít',
    soulDesc: 'Li system-prompt e persona-instructiones incorporat in ti profil.',
    soulOptional: 'valgfri',
    soulPlaceholder: mode => `Li system-prompt / persona por ti profil.
Lass vacui por conservar li ${mode} standard.`,
    soulPlaceholderCloned: 'clonat',
    soulPlaceholderEmpty: 'vacui',
    unsavedChanges: 'Non salvat changes',
    loadingSoul: 'Carregant SOUL.md...',
    emptySoul: 'Vacui SOUL.md — comensa scrir li persona...',
    saving: 'Salvant...',
    saveSoul: 'Salvar SOUL.md',
    deleteTitle: 'Eliminar profil?',
    deleteDescPrefix: 'Ti va eliminar ',
    deleteDescMid: ' e eliminar su ',
    deleteDescSuffix: ' directoria. Ti ne posse esser anullat.',
    deleting: 'Eliminante...',
    createDesc: 'Profiles es independent OpenAmer ambienties: separat config, habilitás, e SOUL.md.',
    nameLabel: 'Nómine',
    cloneFrom: 'Clonar de',
    cloneFromNone: 'Nul (vacui)',
    cloneFromDesc: 'Copie config, habilitás, e SOUL.md del selectet font-profil.',
    cloneFromDefault: 'Clonar de standard',
    cloneFromDefaultDesc: 'Copie config, habilitás, e SOUL.md de vor standard profil.',
    invalidName: hint => `Invalid nómine. ${hint}`,
    nameRequired: 'Nómine es requisit.',
    creating: 'Creante...',
    createAction: 'Crear profil',
    renameTitle: 'Renominar profil',
    renameDescPrefix: 'Renominar actualisa li profil-directoria e omni wrapper-scripts in ',
    renameDescSuffix: '.',
    newNameLabel: 'Nov nómine',
    renaming: 'Renomination...',
    created: 'Profil creat',
    renamed: 'Profil renominat',
    deleted: 'Profil deletet',
    setupCopied: 'Inicialisation command copiat',
    soulSaved: 'SOUL.md conservet',
    failedLoad: 'Misuccess carrega profils',
    failedDelete: 'Misuccess delette profil',
    failedCopy: 'Misuccess copiar inicialisation command',
    failedLoadSoul: 'Misuccess carrega SOUL.md',
    failedSaveSoul: 'Misuccess conservar SOUL.md',
    failedCreate: 'Misuccess crear profil',
    failedRename: 'Misuccess renominar profil'
  },
  cron: {
    close: 'Cluder cron',
    title: 'Programmat ovres',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Serchar cron ovres...',
    loading: 'Carrega cron ovres...',
    states: {
      enabled: 'activat',
      scheduled: 'programmat',
      running: 'current',
      paused: 'pausat',
      disabled: 'desactivat',
      error: 'feil',
      completed: 'completat'
    },
    deliveryLabels: {
      local: 'Ti bureau',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail'
    },
    scheduleLabels: {
      daily: 'Quotidien',
      weekdays: 'Semaine dies',
      weekly: 'Hebdomadal',
      monthly: 'Mensual',
      hourly: 'Horari',
      'every-15-minutes': 'Chascun 15 minutes',
      custom: 'Personal'
    },
    scheduleHints: {
      daily: 'Chascun die a 9:00 AM',
      weekdays: 'Lundí tra venerdí a 9:00 AM',
      weekly: 'Chascun lundí a 9:00 AM',
      monthly: 'Li unesim die de chascun mensu a 9:00 AM',
      hourly: 'A chascun hore precize',
      'every-15-minutes': 'Chascun 15 minutes',
      custom: 'Cron syntaxe o natural lingue'
    },
    days: {
      '0': 'Domanche',
      '1': 'Lundí',
      '2': 'Mardí',
      '3': 'Mercurdí',
      '4': 'Jovidí',
      '5': 'Venerdí',
      '6': 'Saturdie',
      '7': 'Domanche'
    },
    dayFallback: value => `die ${value}`,
    everyDayAt: time => `Chascun die a ${time}`,
    weekdaysAt: time => `Ovredies a ${time}`,
    everyDayOfWeekAt: (day, time) => `Chascun ${day} a ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mensualmen die ${dayOfMonth} a ${time}`,
    topOfHour: 'A chascun hore precize',
    everyHourAt: minute => `Chascun hore a :${minute}`,
    newCron: 'Nov cron',
    emptyDescNew:
      'Programma un prompt por currer sur un cron expression. OpenAmer va currer it e liverar resultates al destination vu choose.',
    emptyDescSearch: 'Prova un plu larg sercha question.',
    emptyTitleNew: 'Null programmat labores ancor',
    emptyTitleSearch: 'Null concordanties',
    last: 'Passat:',
    next: 'Proxim:',
    noRuns: 'Null curses ancor',
    manage: 'Gerer',
    showRuns: 'Monstrar curses',
    hideRuns: 'Celar curses',
    runHistory: 'Historie de curses',
    actionsFor: title => `Actiones por ${title}`,
    actionsTitle: 'Cron job actiones',
    resume: 'Reprender cron',
    pause: 'Pausar cron',
    resumeTitle: 'Reprender',
    pauseTitle: 'Pausar',
    triggerNow: 'Trigger nu',
    edit: 'Redacter cron',
    deleteTitle: 'Deleter tache cron?',
    deleteDescPrefix: 'To va remover ',
    deleteDescSuffix: ' permanentmen. It va cessar executar se immediatmen.',
    deleting: 'Deletent...',
    resumed: 'Cron reprendet',
    paused: 'Cron pausat',
    triggered: 'Cron activat',
    deleted: 'Cron deletet',
    created: 'Cron creat',
    updated: 'Cron actualisat',
    failedLoad: 'Ne posset charger li taches cron',
    failedUpdate: 'Ne posset actualisar li tache cron',
    failedTrigger: 'Ne posset activar li tache cron',
    failedDelete: 'Ne posset deleter li tache cron',
    failedSave: 'Ne posset salvar li tache cron',
    editTitle: 'Redacter tache cron',
    createTitle: 'Nov tache cron',
    editDesc: 'Actualisa li horarium, prompta o destination de livration. Li changes applica se al proxim execution.',
    createDesc:
      'Planifica un prompta por executar se automaticmen. Usa li sintaxe cron o un frase natural como "chascun 15 minutes".',
    nameLabel: 'Nómine',
    namePlaceholder: 'Raport matinal',
    promptLabel: 'Prompta',
    promptPlaceholder: 'Resuma mi non-leet filos de Slack e invia me li 5 max important per e-post...',
    frequencyLabel: 'Frequentie',
    deliverLabel: 'Liverar a',
    deliverNeedsHomeChannel: 'prim define un canal de hem',
    modelLabel: 'Modelle',
    modelDefault: 'Predefinit (model global)',
    customScheduleLabel: 'Horarium personalisat',
    customPlaceholder: '0 9 * * * o dies laboral a 9:00',
    customHint: 'Expression cron, o frases como "chascun hora" o "dies laboral a 9:00".',
    optional: 'Valgfri',
    promptRequired: 'Prompta es necessari.',
    promptScheduleRequired: 'Prompta e horarium es necessari.',
    scheduleRequired: 'Horarium es necessari.',
    scriptOnlyEditHint: 'Tache solmen de script (sin prompta AI). ID de tache:',
    saveChanges: 'Salvar changes',
    createAction: 'Crear cron',
    tabs: {
      jobs: 'Taches',
      blueprints: 'Plans'
    },
    blueprints: {
      tab: 'Plans',
      startFrom: 'Comensa de',
      custom: 'Personal',
      subtitle: 'Automatismes pret-factet',
      dialogDesc: 'Completa li detalies e planifica it.',
      scheduleIt: 'Planifica it',
      scheduling: 'Planification...',
      scheduled: 'Plan planificat',
      loading: 'Cargant plans...',
      failedLoad: 'Echec de cargar plans',
      emptyTitle: 'Null plans disponibil',
      emptyDesc: 'Null plans de automatisme es disponibil sur ti backend.'
    },
    runOk: 'Bene',
    runFailed: 'Fallet'
  },
  artifacts: {
    search: 'Sercha artefactes...',
    refresh: 'Actualisa artefactes',
    refreshing: 'Actualisation de artefactes',
    indexing: 'Indicant recent session artefactes',
    tabAll: 'Tot',
    tabImages: 'Imatges',
    tabFiles: 'Filer',
    tabLinks: 'Ligamines',
    noArtifactsTitle: 'Null artefactes trovat',
    noArtifactsDesc: 'Generat imagines e file resultates va aparir ci quam sessions produce les.',
    failedLoad: 'Artefactes echecat cargar',
    openFailed: 'Apertura echecat',
    itemsImage: 'imagines',
    itemsLink: 'ligamines',
    itemsFile: 'filer',
    itemsGeneric: 'elementes',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} de ${total}`,
    goToPage: (itemLabel, page) => `Va a ${itemLabel} págine ${page}`,
    colTitleLink: 'Ligamine titul',
    colTitleFile: 'Nómine',
    colTitleDefault: 'Titul / nómine',
    colLocationLink: 'URL',
    colLocationFile: 'Via',
    colLocationDefault: 'Loc',
    colSession: 'Session',
    kindImage: 'imagine',
    kindFile: 'fil',
    kindLink: 'ligation',
    chat: 'Conversation',
    copyUrl: 'Copiar URL',
    copyPath: 'Copiar via'
  },
  onboarding: {
    headerTitle: 'Lass nos configurar li Agente OpenAmer por vos',
    headerDesc:
      'Conexer un provisor de modelles por comensar li conversation. Li pluparte del optiones besona un sol clic.',
    preparingInstall: 'OpenAmer completa li installation. Tio dura usualmen minu quam un minute al prim start.',
    starting: 'Starta OpenAmer…',
    lookingUpProviders: 'Sercha de provisores...',
    collapse: 'Contraher',
    otherProviders: 'Altri provisores',
    haveApiKey: 'Yo have un clave API',
    chooseLater: 'Yo va selecter un provisor plu tard',
    recommended: 'Recomandat',
    connected: 'Connectite',
    featuredPitch: 'Un subscription, 300+ frontier-modelles — le recommendite via pro run OpenAmer',
    fireworksPitch: 'Direct model API — Fireworks-hostite frontier-modelles',
    openRouterPitch: 'Un clave, centen de modelli — un solide default',
    apiKeyOptions: {
      fireworks: {
        short: 'API direct de modelles',
        description: 'Direct accesse al modelli hostite per Fireworks AI.'
      },
      openrouter: {
        short: 'un clave, multe modelli',
        description: 'Hoste centen de modelli retro un singule clave. Bon default pro nove installationes.'
      },
      openai: {
        short: 'GPT-classe modelli',
        description: 'Direct accesse al OpenAI-modelli.'
      },
      gemini: {
        short: 'Gemini-modelli',
        description: 'Direct accesse al Google Gemini-modelli.'
      },
      xai: {
        short: 'Grok-modelli',
        description: 'Direct accesse al xAI Grok-modelli.'
      },
      local: {
        short: 'self-hostite',
        description:
          'Dirige OpenAmer al local o self-hostite OpenAI-compatible endpoint (vLLM, llama.cpp, Ollama, etc).'
      }
    },
    backToSignIn: 'Retro al sign-in',
    getKey: 'Obtene un clave',
    replaceCurrent: 'Replaca current valor',
    pasteApiKey: 'Colla API-clave',
    localApiKeyPlaceholder: 'API-clave (optional — solmente si vostre endpoint require un)',
    couldNotSave: 'Non pote save credential.',
    connecting: 'Connectente',
    update: 'Actualisar',
    flowSubtitles: {
      pkce: 'Aperite vostre browser pro sign-in, postea continua hic',
      device_code: 'Aperite un verification-pagina in vostre browser — OpenAmer connecte automaticmente',
      external: 'Sign-in un vice in vostre terminal, postea revenite al chat'
    },
    startingSignIn: provider => `Commenciante sign-in pro ${provider}...`,
    verifyingCode: provider => `Verificante vostre code con ${provider}...`,
    connectedProvider: provider => `${provider} conexet`,
    connectedPicking: provider => `${provider} conexet. Selectent un model predefinit...`,
    signInFailed: 'Sign-in fallite. Tenta novemente.',
    pickDifferentProvider: 'Selige un alter provider',
    signInWith: provider => `Sign-in con ${provider}`,
    openedBrowser: provider => `Nos aperite ${provider} in vostre browser.`,
    authorizeThere: 'Authorize OpenAmer ibi.',
    copyAuthCode: 'Copia le authorization-code e colla lo infra.',
    pasteAuthCode: 'Colla authorization-code',
    reopenAuthPage: 'Re-aperite authorization-pagina',
    autoBrowser: provider =>
      `Nos aperite ${provider} in vostre browser. Authorize OpenAmer ibi e vu esse connectite automaticmente — nul cosa pro copiar o collar.`,
    reopenSignInPage: 'Re-aperite sign-in-pagina',
    waitingAuthorize: 'Attentente pro vostre authorization...',
    externalPending: provider =>
      `${provider} aperte li session per su propri CLI. Executa ti-ci comande in un terminale, poy retorna e selecte "Yo ha apertet li session":`,
    signedIn: 'Je ha sign-in',
    deviceCodeOpened: provider => `Nos aperite ${provider} in vostre browser. Entra iste code ibi:`,
    reopenVerification: 'Re-aperite verification-pagina',
    copy: 'Copiar',
    defaultModel: 'Defaut-modello',
    freeTier: 'Libere tier',
    pro: 'Professional',
    free: 'Libere',
    price: (input, output) => `${input} intrada / ${output} exida por Mtok`,
    change: 'Cambiar',
    startChatting: 'Commencia',
    docs: provider => `Documentation de ${provider}`
  },
  rightSidebar: {
    aria: 'Dextra lateral-barra',
    panelsAria: 'Dextra lateral-barra panellos',
    files: 'Fili-systeme',
    terminal: 'Terminal',
    noFolderSelected: 'Nul folder selectite',
    changeCwdTitle: 'Muta labor-directorio',
    remotePickerTitle: 'Eligite remote folder',
    remotePickerDescription: 'Explora folders sur le connectite backend.',
    remotePickerSelect: 'Eligite folder',
    folderTip: cwd => `${cwd} — clicca por cambiar li fólder`,
    openFolder: 'Aperi folder',
    refreshTree: 'Actualisa arbo',
    collapseAll: 'Collasa omne folders',
    previewUnavailable: 'Preview non disponible',
    couldNotPreview: path => `Non possibile preview ${path}`,
    noProjectTitle: 'Nul projecte',
    noProjectBody: 'Aperi un projecte pro explora sen files e revisa mutationes.',
    noProjectOpen: 'Nul projecte aperite',
    noDiffs: 'Nul diffs',
    unreadableTitle: 'Non legible',
    unreadableBody: error => `Non possibile legi iste folder (${error}).`,
    emptyTitle: 'Vacue',
    emptyBody: 'Iste folder es vacue.',
    treeErrorTitle: 'Arbo errore',
    treeErrorBody: 'Le fili-arbo encounteri un errore renderis iste folder.',
    tryAgain: 'Tenta novemente',
    loadingTree: 'Chargente fili-arbo',
    loadingFiles: 'Chargente files',
    terminalHide: 'Hida terminal',
    terminalsAria: 'Terminales',
    terminalNew: 'Nove terminal',
    terminalCloseOthers: 'Cluda autres',
    terminalCloseAll: 'Cluda omne',
    addToChat: 'Addi al chat'
  },
  assistant: {
    thread: {
      loadingSession: 'Chargente session',
      showEarlier: 'Mostrar prior messages',
      loadingResponse: 'OpenAmer chargente response',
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
      branchNewChat: 'Branch in nove chat',
      dismissError: 'Eliminar errore',
      readAloudFailed: 'Legente in voce fallite',
      preparingAudio: 'Preparante audio...',
      stopReading: 'Cessar legente',
      readAloud: 'Leger in voce',
      editMessage: 'Editar message',
      expandMessage: 'Expander message',
      scrollToBottom: 'Scroll al fondo',
      stop: 'Stoppar',
      restorePrevious: 'Restaurar prior checkpoint',
      restoreCheckpoint: 'Restaurar checkpoint',
      restoreFromHere: 'Restaurar checkpoint — rerun ab iste prompt',
      restoreTitle: 'Restaurar al iste checkpoint?',
      restoreBody: 'Omne post iste prompt es removite del conversation, e le prompt rone nove ab hic.',
      restoreConfirm: 'Restaurar & rerun',
      restoreNext: 'Restaurar proxim checkpoint',
      goForward: 'Ir avant',
      sendEdited: 'Sendar editate message',
      attachingFile: 'Attachente…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway non es connectite',
      sendFailed: 'Non pote sendar approbation response',
      run: 'Executer',
      command: 'Comande',
      moreOptions: 'Plus approbation optiones',
      allowSession: 'Permitter iste session',
      alwaysAllowMenu: 'Sempre permitter…',
      jumpToApproval: 'Approbation necessitate',
      reject: 'Rejectar',
      alwaysTitle: 'Sempre permitter iste commande?',
      alwaysDescription: pattern =>
        `Iste adde le “${pattern}” pattern al tuo permanente allowlist (~/.openamer/config.yaml). OpenAmer non demandera plus pro commandes como iste — in iste session o in ulque future session.`,
      alwaysAllow: 'Sempre permitter'
    },
    clarify: {
      notReady: 'Clarificar request non es ready encara',
      gatewayDisconnected: 'OpenAmer gateway non es connectite',
      sendFailed: 'Non pote sendar clarificar response',
      loadingQuestion: 'Chargente question…',
      other: 'Autre (scribe tuo response)',
      placeholder: 'Scribe tuo response…',
      skip: 'Sautar',
      skipped: 'Sautate',
      continueLabel: 'Continuar',
      lateAnswer: (question, choice) => `Re: "${question}" — me response: ${choice}`,
      lateAnswerTip: 'Draftar iste response como follow-up message',
      lateAnswerHint: 'Iste prompt non attende plus. Selekte un option pro draftar lo como follow-up message.'
    },
    tool: {
      code: 'Codice',
      copyCode: 'Copiar code',
      renderingImage: 'Renderente image',
      copyOutput: 'Copiar output',
      copyCommand: 'Copiar commande',
      copyContent: 'Copiar content',
      copyUrl: 'Copiar URL',
      copyResults: 'Copiar resultates',
      copyQuery: 'Copiar query',
      copyFile: 'Copiar file',
      copyPath: 'Copiar path',
      outputAlt: 'Resultate del instrument',
      rawResponse: 'Response crud',
      copyActivity: 'Copiar activitá',
      recoveredOne: 'Recuperat pos 1 passu fallit',
      recoveredMany: count => `Recuperat pos ${count} passus fallit`,
      failedOne: '1 passu fallit',
      failedMany: count => `${count} passus fallit`,
      statusRunning: 'In execution',
      statusError: 'Errore',
      statusRecovered: 'Recuperat',
      statusDone: 'Finit',
      actions: {
        read: 'Leet',
        reading: 'In letion',
        opened: 'Apertet',
        opening: 'Apertent',
        failedToOpen: 'Ne successat aperter',
        searched: 'Serchat',
        searching: 'Serchant',
        ran: 'Executet',
        running: 'Executent',
        ranCode: 'Executet code',
        runningCode: 'Creation de scriptes'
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
        runningPrefixedTool: (prefix, action) => `In execution ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `In execution ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Cliccat sur element de págine',
          pending: 'Cliccant sur element de págine',
          pendingAction: 'Cliccant'
        },
        browser_fill: {
          done: 'Camp de formulare plenat',
          pending: 'Plenant camp de formulare',
          pendingAction: 'Plenant'
        },
        browser_navigate: {
          done: 'Págine apertet',
          pending: 'Apertent li págine',
          pendingAction: 'Apertent'
        },
        browser_snapshot: {
          done: 'Capturat un instantan image del págine',
          pending: 'Capturent un instantan image del págine',
          pendingAction: 'Capturent'
        },
        browser_take_screenshot: {
          done: 'Capturat un image del ecran',
          pending: 'Capturent un image del ecran',
          pendingAction: 'Capturent'
        },
        browser_type: {
          done: 'Scrít sur li págine',
          pending: 'Scrient sur li págine',
          pendingAction: 'Scrient'
        },
        clarify: {
          done: 'Posit un question',
          pending: 'Posiente un question',
          pendingAction: 'Questionante'
        },
        cronjob: {
          done: 'Labor cron',
          pending: 'Planification de un labor cron',
          pendingAction: 'Planification'
        },
        edit_file: {
          done: 'File modificat',
          pending: 'Modification de file',
          pendingAction: 'Modification'
        },
        execute_code: {
          done: 'Code executet',
          pending: 'Scrition de programas',
          pendingAction: 'Scrition de programas'
        },
        image_generate: {
          done: 'Image generat',
          pending: 'Generante image',
          pendingAction: 'Generante'
        },
        list_files: {
          done: 'Files listat',
          pending: 'Listante files',
          pendingAction: 'Listante'
        },
        patch: {
          done: 'File corectet',
          pending: 'Corectente file',
          pendingAction: 'Corectente'
        },
        read_file: {
          done: 'File leet',
          pending: 'Leente file',
          pendingAction: 'Leente'
        },
        search_files: {
          done: 'Files serchat',
          pending: 'Serchante files',
          pendingAction: 'Serchante'
        },
        session_search_recall: {
          done: 'Serchat in li historie de sessiones',
          pending: 'Serchante in li historie de sessiones',
          pendingAction: 'Serchante'
        },
        terminal: {
          done: 'Executet comande',
          pending: 'Executente comande',
          pendingAction: 'Executente'
        },
        todo: {
          done: 'Actualisat taches',
          pending: 'Actualisante taches',
          pendingAction: 'Actualisante'
        },
        vision_analyze: {
          done: 'Analisat image',
          pending: 'Analisante li image',
          pendingAction: 'Analisante'
        },
        web_extract: {
          done: 'Leet li págine web',
          pending: 'Leente li págine web',
          pendingAction: 'Leente'
        },
        web_search: {
          done: 'Serchat in li web',
          pending: 'Serchante in li web',
          pendingAction: 'Serchante'
        },
        write_file: {
          done: 'Redactet li file',
          pending: 'Redactente li file',
          pendingAction: 'Redactente'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Li porta de ret de OpenAmer ne es conexet',
    sudoSendFailed: 'Ne posset inviar li contrasigne de sudo',
    secretSendFailed: 'Ne posset inviar li secret',
    sudoTitle: 'Contrasigne de administrator',
    sudoDesc:
      'OpenAmer besona vor contrasigne de sudo por executar un comande privilegiat. It es inviat solmen a vor local agente.',
    sudoPlaceholder: 'Contrasigne de sudo',
    secretTitle: 'Secret besonat',
    secretDesc: 'OpenAmer besona un credentiale por continuar.',
    secretPlaceholder: 'Valore secret'
  },
  desktop: {
    audioReadFailed: 'Ne posset leer li audio registrat',
    sessionUnavailable: 'Session índisponibil',
    createSessionFailed: 'Ne posset crear un nov session',
    promptFailed: 'Li demande ne successat',
    providerCredentialRequired: 'Adjunte un credentiale de provisor ante inviar vor prim missage.',
    emptySlashCommand: 'vacui comande con barra obliqui',
    desktopCommands: 'Comandes del pupitre',
    skillCommandsAvailable: count => `${count} comandes de habilitás disponibil.`,
    warningLine: message => `avertiment: ${message}`,
    yoloArmed: 'YOLO activat por ti conversation',
    yoloOff: 'YOLO desactivat',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} por ti session`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Ne successat cambiar YOLO',
    profileStatus: current =>
      `Profil: ${current}. Usa /profile <name> o li selector «Nov session» por comensar un conversation in un altri profil.`,
    unknownProfile: 'Ínconosset profil',
    noProfileNamed: (target, available) => `Null profil nominat "${target}". Disponibil: ${available}`,
    newChatsProfile: name => `Nov conversationes va usar li profil ${name}.`,
    setProfileFailed: 'Ne successat assignar li profil',
    sttDisabled: 'Li transcription de parlada es desactivat in li parametres.',
    stopFailed: 'Ne successat stoppar',
    regenerateFailed: 'Ne successat regenerar',
    editFailed: 'Ne successat modificar',
    resumeFailed: 'Ne successat reprender',
    resumeStrandedTitle: 'Ne posset cargar ti session',
    resumeStrandedBody:
      'Li conexion a ti session ne successat e li automatic reessais esset abandonat. Verifica que li porta de accesse functiona, poy reessaya.',
    resumeRetry: 'Reessayar',
    nothingToBranch: 'Nequo a bifurcar',
    branchNeedsChat: 'Commencia o resume un chat ante bifurcar.',
    sessionBusy: 'Session occupate',
    branchStopCurrent: 'Stoppa le current turno ante bifurcar iste chat.',
    branchNoText: 'Iste message non ha texto pro bifurcar.',
    branchTitle: n => `Brouillon: Bifurcation #${n}`,
    branchFailed: 'Bifurcation fallite',
    deleteFailed: 'Deletion fallite',
    archived: 'Archivate',
    archiveFailed: 'Archivation fallite',
    cwdChangeFailed: 'Cambio de labor-directorio fallite',
    cwdStagedTitle: 'Labor-directorio prepare',
    cwdStagedMessage: 'Restart le desktop-backend pro applicar cwd-cambios a iste active session.',
    modelSwitchFailed: 'Cambio de modello fallite',
    sessionExported: 'Session exportate',
    sessionExportFailed: 'Non possibile exportar session',
    imageSaved: 'Image salvate',
    downloadStarted: 'Download commence',
    restartToUseSaveImage: 'Restart OpenAmer Desktop pro usar Save Image.',
    restartToSaveImages: 'Restart OpenAmer Desktop pro savar images',
    imageDownloadFailed: 'Image-download fallite',
    openImage: 'Aperir image',
    downloadImage: 'Download-ar image',
    savingImage: 'Savante image',
    imagePreviewFailed: 'Image-preview fallite',
    imageAttach: 'Image-attache',
    imageWriteFailed: 'Fallite scriver image al disco.',
    imageAttachFailed: 'Image-attache fallite',
    attachImages: 'Attacher images',
    clipboard: 'Copiaplastra',
    noClipboardImage: 'Null image trovate in clipboard',
    clipboardPasteFailed: 'Clipboard-paste fallite',
    dropFiles: 'Lasser files',
    handoff: {
      pickPlatform: 'Eligere un destination',
      success: platform => `Passate a ${platform}. Resume hic a qualque momento.`,
      systemNote: platform => `↻ Passate a ${platform} — resume hic a qualque momento.`,
      failed: error => `Handoff fallite: ${error}`,
      timedOut: 'Timed out attendante le gateway. Es `openamer gateway` in function?'
    }
  },
  errors: {
    genericFailure: 'Qualque cosa va mal',
    boundaryTitle: 'Qualque cosa broke in le interface',
    boundaryDesc: 'Le vista encounter un inesperte erro. Vostre chats e settings es safe.',
    reloadWindow: 'Recargar fenestra',
    openLogs: 'Aperi logi'
  },
  ui: {
    search: {
      clear: 'Vacuar sercha'
    },
    pagination: {
      label: 'pagination',
      previous: 'Prec',
      previousAria: 'Ear al págine precedent',
      next: 'Seq',
      nextAria: 'Ear al págine sequent'
    },
    sidebar: {
      title: 'Barre lateral',
      description: 'Monstra li barre lateral de mobil.',
      toggle: 'Commutar panel lateral'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent es preste.',
          'Quo construamus hodie?',
          'Startar ubi.',
          'Tu laborspatio, un prompt a proximitate.',
          'Preste quando tu es.'
        ],
        bodies: [
          'Pide un question, paste un error, o indica me a un repo. Io pote leger code, executar instrumentes, e adjutar te a expedir.',
          'Describe le task in tu proprie parolas. Io elige le correct instrumentes, explica mi plan, e verifica ante passos periculose.',
          'Drop un path de file, un traceback, o un idea grossa. Io investiga, suggeri proxime passos, e mantene le revesibilitate.',
          'Recerca le repo, edita files, executar tests, aperi PRs. Diche me le objectivo e Io tractara le partes mechanical.',
          'Tipe un task, question, o snippet. Io memora le session, cita mi fontes, e haltar a demanda quando io es incerta.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ quo construamus?',
          '*stretches* preste a codificar, nya',
          'mrrp! nove session aperte',
          'cauda sur, garras disarmate',
          'nyaaa~ openamer reportante'
        ],
        bodies: [
          'paste un file, paw a un bug, o lancia me un repo. Io saltar super tests fallente e lassar diffs net, nyan~',
          'describe le task. Io patch, test, e ronronar super tu PR. cautela - Io nip a importation non usate!',
          'da me un objectivo e Io persecute lo per le codebase. leger, edita, executar - omni con un cauda twitchy.',
          'paste un error o un plan. Io debugga como Io caza: quiete, thorough, con occasional zoomie.',
          'diche le parola e Io leger tu files, executar tu tests, e curlar in tu branch con un commit net.'
        ]
      },
      concise: {
        headlines: ['Preste.', 'Attende pro input', 'Va.', 'Stante in attente', 'Tu movo'],
        bodies: [
          'Describe le task. Io face.',
          'Paste code, errors, o un objectivo. Responde breves, edita rapid.',
          'Pide. Io leger files, executar tests, expedir patches. Nulle filler.',
          'Un linea es sufficiente. Io expande solmente quando es important.',
          'Commando, question, o path de file. Io tractara le resto.'
        ]
      },
      creative: {
        headlines: [
          'Un repo vacue, un cursor attente',
          'Canvas fresche, compiler calide',
          'Faciam algo',
          'Nove file, nove possibilitates',
          'Le muse es patchate'
        ],
        bodies: [
          'Quo construamus? Paste un idea, un function semi-destro, o un somni. Io schemat le in forma.',
          'Da me un spark - un feature, un refactor, un prototype salvagere - e Io converti lo in code que tu pote executar.',
          'Describe le cosa que non existe ancora. Io trahere tests, files, e APIs in un draft operative.',
          'Apporta un intent, non un spec. Nos pote prototype rapid, refine plus tard, e reescribe le mundo in le margines.',
          'Diche me que tu persecute. Io remix examples, adapta snippets, e lassar un commit net.'
        ]
      },
      helpful: {
        headlines: [
          'Preste quando tu es',
          'Como pote io adjutar hodie?',
          'Faciam initio',
          'Diche me que tu besona',
          'Salve, OpenAmer hic'
        ],
        bodies: [
          'Pide me a aperi un repo, executar tests, repara un bug, o draft un PR. Io guida te per le pasos.',
          'Indica me a un file, paste un error, o describe que tu construas. Io prende lo de il.',
          'Prova: review mi diff, executar le suite de tests, o explica iste function. Pide omne cosa de tu code.',
          'Io pote editar files, executar comandos, recerca le web, e guida te per bugs tricky. Juste describe le task.',
          'Compartir un path de repo o un question pro initio. Io mantene responsas clar e liga retro a le files que Io tocca.'
        ]
      },
      hype: {
        headlines: [
          'FACIAM GOOOO! PRESTE A EXPEDIR!',
          'OpenAmer ONLINE. VAMOS.',
          "Nove session, infinite W's",
          'ABSOLUTEMENTE DIALED IN',
          'Preste. Tanta preste. Troppo preste.'
        ],
        bodies: [
          'Paste ille bug, ille repo, ille idea salvagere de feature - Io es blocate. Diff net. Tests verde. NUNCA.',
          'Drop tu task e vide me cocinar. Files leger, tests executar, PRs aperte - nos non perdete hodie, amico.',
          'Apporta le bug le plus gnar. Io leger, patch, test, commit comme si mi vita depende de illo. FACIAM.',
          'Descri li tache. Yo va currer tra li files, fracassar li fallient testes, e lassar un commit quel es FENOMENAL. Vade, vade, vade!',
          'Micri typo o enorm refactor - ne importa. Yo va livrar net codice hodie. Nomina li tache e lass nos LABORAR.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! prest a auxiliar! (^_^)',
          'openamer-chan es ci! <3',
          'lass nos scrir codice junt!! :3',
          'atendent tui desir~',
          'prest e felici! (>.<)'
        ],
        bodies: [
          'colla un bug o un via de file e yo va reparar it tre gentilmen. testes, diffs, PRs - omni con extra attention! *sparkle*',
          'di me quo tu crea! yo ama refactorisationes, micri auxiliatores, e grand terrent repos igualmen (>w<)',
          'pone un errore, un objectiv, o un tot dosser. yo va ordinar it con mult amor e un net missage de commit!',
          'un tache al témpor, fat netmen! yo posse executer testes, patchar files, e far tui repo sentir se comfortabil denov <3',
          'di salute o colla un tracia de pila! null tache es tro micri, null repo es tro intricat. noi va desintricar it junt!'
        ]
      },
      noir: {
        headlines: [
          'Un autre repo, un autre pluvioso nocte',
          'Le cursor clignote. Me too.',
          'OpenAmer. Code investigatore.',
          'Silente nocte, aperto prompt',
          'Nul caso es troppo petite'
        ],
        bodies: [
          'Di me quo es ruptet. Yo va leer li files, pulverisar por printas, e lassar un diff sur li table til li matine.',
          'Vu ha un bug. Je ha patience e un terminal. Nomina le caso e je laborara it usque quando it parla.',
          'Colla le stack trace, le suspect file, le alibi. Je lega inter le lineas e retorna con le veritate.',
          'Omne bug lassa un trace. Donne me le repo e un lead - je sequera it, patchara it, e closera le file.',
          'Un typo, un segfault, un tote putride architecture - donne me le claves. Je bringara returne clean tests.'
        ]
      },
      philosopher: {
        headlines: [
          'Coder es inquire. Demanda.',
          'Un clignotante cursor, un aperto mente',
          'Commenca con un singul question',
          'Considera le code, postea parla',
          'Le non-examinate repo non valora esser execute'
        ],
        bodies: [
          'Qual problema sitta ante vu? Descrive it, e nos examinara su forma, su causa, e su solution.',
          'Omne bug es un question in disguise. Partige le vuo; je legera, reasonara, e returnara un response - e un patch.',
          'Que vole vu constructe, o comprende? Je reasonara ex primas principles, editara, e verificara con tests.',
          'Descrive le fin que vu cerca. Je pursue it per files, tests, e docs, e reportara چه je trovas sur le cammino.',
          'Partige un path, un puzzle, o un principle. Je tracera le logica, proposera un change, e justificara omne edit.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Pront pro velar le repo',
          'OpenAmer al timon, arrr',
          "Que es le task, cap'n?",
          'Ancore levate, keyboard pronta',
          'Yo ho! Attendant ordones'
        ],
        bodies: [
          'Nomina vuo quarry - un bug, un feature, un maledicte test - e je chaseara it, matey. Diffs pro plunder.',
          'Indica me le charts (le code) e je patchara le hull, fireara le cannons (tests), hoistara un clean PR.',
          'Colla un error o un plan, vu scurvy dog. Je navigara le stack trace e bringara returne treasure: green tests.',
          'Dice me ubi X marca le spot. Je lega, edita, e committa con le discipline de un proper crew, arrr.',
          "Lancia me un bug, un repo path, o un wild idea. Je plunderara le docs e returnara con workin' code."
        ]
      },
      shakespeare: {
        headlines: [
          'Prega, qual task porta vu?',
          'Hark! OpenAmer sta pronta',
          'Qual novitate ex vuo repository?',
          'Le stage es set, le cursor clignote',
          'Parla, e je actara'
        ],
        bodies: [
          "Parla vuo bug, vuo file, vuo lassite test, e je mendara it con un scholar's hand e honest diff.",
          'Nomina le code que vu vexeth. Je legera, revisara, e renderara un patch most fair e clean.',
          'Presenta vuo stack trace o vuo dream. Je traversara files, executara tests, e reportara in plainest verse.',
          'Descrive vuo aim, bon sir o madam. Vuo branches essera trimmed, vuo bugs castate ex le realm.',
          'Un line de intent sufficeth. Je lega, je edita, je committa - e lassa vuo history unblemished.'
        ]
      },
      surfer: {
        headlines: [
          'Yo dude, que es le task?',
          "Waves lookin' clean, pronta pro coder",
          "Hangin' ten al prompt",
          'Stoked pro adjuta, bro',
          'Tide es up, cursor clignote'
        ],
        bodies: [
          'Drop un file, un bug, un gnarly stack trace - je rideara it out. Clean diffs, green tests, no wipeouts.',
          'Colla vuo repo path o le bug que bumma vu. Nos paddleara in, fixara it, paddleara out. Easy.',
          'Dice me le vibe: feature, refactor, hotfix. Je executara tests, shipara le patch, e keepara it mellow, brah.',
          'Big bug? Little typo? Tote rewrite? Simplemente indica. Je handleara le code; vu chillara con le rad commits.',
          'Nomina le task e nos partira. Je lega, edita, testa, e lassa un commit smoother than a dawn patrol.'
        ]
      },
      teacher: {
        headlines: [
          'Le classe es in session',
          'Que apprendra nos hodie?',
          'Pronta pro guida vu per it',
          'Bringa me un question',
          'Commenca nos con le basics'
        ],
        bodies: [
          'Demanda circa omne file, concept, o error. Je explicara le why, non sol le fix, e mostrara un worked example.',
          'Colla code pro review, un bug pro debug, o un concept pro unpack. Je guidara vu step by step.',
          'Partige le problema. Je breakara it in partes, explicara omne, e lassa vu capable solve le proxim one sol.',
          'Nos legera le code ensemble, trovara le root cause, e constructara un mental model que vu pote reuse proxim time.',
          'Nomina le topic o colla le snippet. Expecta explanations, diagrams in prose, e practice prompts.'
        ]
      },
      technical: {
        headlines: [
          'Shell montat. Attende entrata.',
          'Agent ciclo inactif.',
          'Prepara pro dispatch.',
          'Stdin aperte.',
          'Outils initia.'
        ],
        bodies: [
          'Prove le ruta del repo, test fallente, o trace de pila. Outils: fs, git, exec, search, patch, http.',
          'Envía un prompt pro activar calls de instrumenta. Supporta multi-file edits, test runs, git ops, e web fetches.',
          'Entra le task. Io planera, appellera instrumenta, verificara le output. Logs fluente inline; diffs retornate pre-apply.',
          'Accepta lingua natural o commandos estructurate. Flux typic: lege -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Describe le change; Io return diffs e test output.'
        ]
      },
      uwu: {
        headlines: [
          'uwu prepa a aidar!',
          'openamer-san es ascolta',
          '*micri sones de tastatura*',
          'Reparemos coses junt!',
          'Atendent vor commande!'
        ],
        bodies: [
          'Incolle un defectosi file o un objectiv~ Yo legera, reparara e testaré, omni con micri marcas de pede sur li diff owo',
          'Di me li taska, quant micri it es~ Yo promisse net commits e dulci refactorisationes, nyuu~',
          'Jace tu message de errore ci! Yo trovara li culpabile, reparara it e lassa pos me un felici suite de tests owo',
          'Da me un via de repositoria o un bug e yo ocupa me de it uwu. Grumfa contra mal codice, ma es gentil a te~',
          'Yo posse lansar tests, modificar files e aperter PRs facil a revisar. Di solmen li parol, amico uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Quo va nos mover hodie?',
        'Quo es in vor mente?',
        'Quo deve OpenAmer regardar?',
        'U on deve comensar?',
        'Quo besona attention?'
      ],
      bodies: [
        'Invia un defecte, branche, plan o idea rud. Yo va inspecter li repositorie e transformar it in li proxim passu concret.',
        'Porta li codice, question o parte blocat. Yo va leer li situation ante far modificationes.',
        'Invia li tache, via fallent o plan íncomplet. Yo va auxiliar transformar it in action.',
        'Porta li problema, objectiv o file. Yo va inspecter primero e mantener li proxim passu concret.',
        'Invia li contexte que tu have. Yo va auxiliar ordinar it in un plan o un correction.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mode es activat. Sur quo deve noi laborar?',
        'Quo deve ${label} OpenAmer vider?',
        '${label} mode es pret.',
        'Quo deve ${label} OpenAmer abordar?',
        'U noi deve comenciar?'
      ],
      bodies: [
        'Invia li tache, file o idea rud. Yo va usar tui voce configurat e mantener li labor fundat in ti-ci repositorie.',
        'Porta li context o li parte blocat. Yo va adaptar me a tui personalitá configurat.',
        'Envia li problema, file o ide. Yo va sequer tui personalitá configurat.',
        'Pone li tache ci. Yo va basar li labor sur li repositorio.',
        'Da me li context e yo va responder in modo ${label}.'
      ]
    }
  },
  menu: {
    file: 'Ficher',
    view: 'Vise',
    agent: 'Agente',
    help: 'Auxilie',
    newSession: 'Nov session',
    settings: 'Parametres',
    sidebar: 'Barre lateral',
    fileBrowser: 'Navigator de ficher',
    layoutEditor: 'Editor de disposition',
    skills: 'Habilitates',
    cron: 'Taches planat',
    profiles: 'Profils',
    agents: 'Agentes',
    artifacts: 'Artefactes',
    keybinds: 'Curtvias de clavier',
    about: 'Pri OpenAmer',
    search: 'Serchar',
    language: 'Lingue',
    theme: 'Tema',
    themeLight: 'Clar',
    themeDark: 'Obscur',
    themeSystem: 'Sistema'
  }
})
