import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// sc — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const sc = defineLocale({
  keybinds: {
    actions: {
      'view.showTerminal': 'Commuta terminal',
      'view.newTerminal': 'Terminal novu',
      'view.nextTerminal': 'Terminal seguente',
      'view.prevTerminal': 'Terminal precedente',
      'view.closeTerminal': 'Serra terminal',
      'view.terminalSelection': 'Mandat sa seletzione de terminal a su compositor',
      'view.closeTab': 'Serra cartela',
      'view.reopenTab': 'Riapri cartela serrada',
      'view.flipPanes': 'Commuta sos latos de sa barra lateral',
      'appearance.toggleMode': 'Commuta clairu/scuru',
      'profile.default': 'Passa a su perfilu predefinidu',
      'profile.switch.1': 'Passa a su perfilu 1',
      'profile.switch.2': 'Passa a su perfilu 2',
      'profile.switch.3': 'Passa a su perfilu 3',
      'profile.switch.4': 'Passa a su perfilu 4',
      'profile.switch.5': 'Passa a su perfilu 5',
      'profile.switch.6': 'Passa a su perfilu 6',
      'profile.switch.7': 'Passa a su perfilu 7',
      'profile.switch.8': 'Passa a su perfilu 8',
      'profile.switch.9': 'Passa a su perfilu 9',
      'profile.switch.10': 'Passa a su perfilu 10',
      'profile.switch.11': 'Passa a su perfilu 11',
      'profile.switch.12': 'Passa a su perfilu 12',
      'profile.switch.13': 'Passa a su perfilu 13',
      'profile.switch.14': 'Passa a su perfilu 14',
      'profile.switch.15': 'Passa a su perfilu 15',
      'profile.switch.16': 'Passa a su perfilu 16',
      'profile.switch.17': 'Passa a su perfilu 17',
      'profile.switch.18': 'Passa a su perfilu 18',
      'profile.next': 'Perfilu seguente',
      'profile.prev': 'Perfilu precedente',
      'profile.toggleAll': 'Commuta sa visu de totus sos perfiles',
      'profile.create': 'Crea perfilu',
      'composer.send': 'Mandat messagiu',
      'composer.newline': 'Inserta interrupezione de linea',
      'composer.steer': 'Dirigi su turnu in cursu',
      'composer.queue': 'Metti messagiu in coda',
      'composer.sendQueued': 'Mandat su prossimu turnu in coda',
      'composer.mention': 'Referì files, cartellas, URLs',
      'composer.slash': 'Paleta de cumandos slash',
      'keybinds.openPanel': 'Ispallare atzocos de tastiera',
      'nav.commandPalette': 'Ispallare paleta de comandos',
      'nav.commandCenter': 'Ispallare centru de comandos',
      'nav.settings': 'Ispallare impostatziones',
      'nav.profiles': 'Ispallare perfis',
      'nav.skills': 'Ispallare abilidades',
      'nav.messaging': 'Ispallare messaggistica',
      'nav.artifacts': 'Ispallare artefatos',
      'nav.cron': 'Ispallare trabaios programmados',
      'nav.agents': 'Ispallare agentes',
      'session.new': 'Nova sessione',
      'session.newTab': 'Nova scheda de sessione',
      'session.newWindow': 'Nova fenestra',
      'session.next': 'Sessione sucessiva',
      'session.prev': 'Sessione anteriore',
      'session.slot.1': 'Cambià a sessione recente 1',
      'session.slot.2': 'Cambià a sessione recente 2',
      'session.slot.3': 'Cambià a sessione recente 3',
      'session.slot.4': 'Cambià a sessione recente 4',
      'session.slot.5': 'Cambià a sessione recente 5',
      'session.slot.6': 'Cambià a sessione recente 6',
      'session.slot.7': 'Cambià a sessione recente 7',
      'session.slot.8': 'Cambià a sa sesione recenti 8',
      'session.slot.9': 'Cambià a sa sesione recenti 9',
      'session.focusSearch': 'Bercare sesiones',
      'session.togglePin': 'Fissare / sfissare sa sesione atuali',
      'workspace.newWorktree': 'Nou arbore de traballu',
      'composer.focus': 'Focare su compositor',
      'composer.modelPicker': 'Aprire su selzionadore de modelos',
      'composer.voice': 'Iniziare / atzerrere sa conversatzione vocale',
      'view.toggleSidebar': 'Alternare sa barra laterale de sesiones',
      'view.toggleRightSidebar': 'Alternare su navegadore de ficheros',
      'view.toggleReview': 'Alternare su panel de revisione',
      'view.showFiles': 'Mustrare su navegadore de ficheros',
      'composer.help': 'Ajuda rapida',
      'composer.history': 'Ciclare finestra emergent / istoria',
      'composer.cancel': "Tancare finestra emergent · cancelare l'esecuzione"
    },
    title: 'Atzocos de tastiera',
    subtitle: open => `Clicka un atzoco pro rebindare · ${open} torrat a ispalla custu paneli.`,
    search: 'Bercare atzocos…',
    rebind: 'Rebindare',
    reset: 'Resetare a defaultu',
    resetAll: 'Resetare totu',
    pressKey: 'Premere una tecla…',
    set: 'impostare',
    conflictWith: label => `Ancu ligadu a “${label}”`,
    categories: {
      composer: 'Compositore',
      profiles: 'Perfis',
      session: 'Sessione',
      navigation: 'Navegatzione',
      view: 'Bista'
    }
  },
  settings: {
    appearance: {
      pet: {
        intro:
          "Adotta un mascote animadu de petdex chi fluttuat subra a s'app e reagis a sas aziones de OpenAmer — curreret mentre sos strumenti s'esecutan, festeggiat quandu succeeds, e si arrabbia in casu d'errore.",
        restartHint:
          "S'animale depet fàre un riavviu rapidu — s'app in esecutione est partita prima de chi custu funziunalidad si fesset addita. Serra OpenAmer, rialrutralu, e torra a issu.",
        on: 'Attivatu',
        off: 'Disactivatu',
        scaleTitle: 'Dimensione',
        scaleDesc: 'Ridimensiona su mascote fluttuante. Si apliche a totu istantaneamente.',
        roamTitle: 'Vagà',
        roamDesc: "Fà cum' custu animal vaguet da peru sa finestra in su soli.",
        chooseTitle: 'Sceghe un animal',
        chooseDesc: 'Sceghene unuInstallat, si dipendet, e activate.',
        searchPlaceholder: 'Busca animales…',
        unreachable:
          "No s'est poghutu reached a sas galerias de petdex. Controlla sa connessione e rialrutra esta pagina.",
        installedTag: 'Installadu',
        generatedTag: 'Generadu',
        deleteBody: "Custu eliminat permanently s'animal — no si podet reinstallare.",
        deleteConfirm: 'Eliminà',
        renameTitle: "Rinomina s'animal",
        renamePlaceholder: "Dae un nomen a s'animal",
        renameSave: 'Salva',
        noneAvailable: 'Non hay@No animals available to turn on right now.',
        turnOnFailed: "No si est podutu activate s'animal.",
        turnOffFailed: "No si est podutu deactivate s'animal.",
        title: 'Animale',
        noMatch: query => `Nessunu animale corraspundet a "${query}".`,
        countCapped: (cap, total) => `Mustrat ${cap} de ${total} — scrivi pro restrengere.`,
        count: n => `${n} animale${n === 1 ? '' : 's'}.`,
        uninstall: name => `Desinstalla ${name}`,
        delete: name => `Elimina ${name}`,
        deleteTitle: name => `Elimina ${name}?`,
        rename: name => `Rennomina ${name}`,
        exportPet: name => `Esporta ${name}`,
        adoptFailed: slug => `No podiat adoptare ${slug}`,
        uninstallFailed: slug => `No podiat desinstalla ${slug}`,
        renameFailed: slug => `No podiat rennomina ${slug}`,
        exportFailed: slug => `No podiat esportare ${slug}`
      },
      title: 'Aspettu',
      intro:
        'Custu sunt preferentzas de bista solu po su desktop. Su modu controllat sa luminosidade; su tema controllat sa paleta de accenti e su stile de sa superfìcie de sa conversatzione.',
      colorMode: 'Modu de Colore',
      colorModeDesc: 'Scegli un modu fixu o lassa OpenAmer seguire sa configuratzione de su to sistema.',
      toolViewTitle: 'Bista de Chiamada de Istrumentu',
      toolViewDesc:
        "Su prodotu ascundet su payload greu de su strumentu; su modu tecnicu mustrat s'input/output completu.",
      uiScaleTitle: 'Scala UI',
      uiScaleDesc: (percent: number) =>
        `Scala su testu e sos controllos in totu s'applicatzione. Cmd/Ctrl cun +, - e 0 funtzionat puru. Attuale: ${percent}%.`,
      translucencyTitle: 'Translucentza de sa Finestra',
      translucencyDesc: 'Bidi to desktop traversu tota sa finestra. Disponibile solu in macOS e Windows.',
      backdropTitle: 'Sfundu de sa Conversatzione',
      backdropDesc: "S'imagine de sa statua debile darrere sa conversatzione.",
      embedsTitle: 'Incorporatziones Inline',
      embedsDesc:
        "Sas previsualizaziones riccas carrant da sitos de terce partes (YouTube, X, …). 'Chere' mustrat un placeholder finas a ke non permetti cadunu; 'Semper' carrat automaticament; 'Desactivadu' mantes sos linkos planos.",
      embedsAsk: 'Chere',
      embedsAlways: 'Semper',
      embedsOff: 'Desactivadu',
      embedsReset: (count: number) => `Resetta ${count} permessos ${count === 1 ? 'service' : 'services'}`,
      product: 'Produtu',
      productDesc: 'Attività de is strumentos umanu-amigabile cun resumos concisos.',
      technical: 'Tècnico',
      technicalDesc: 'Incluit argomentos/resultados crus de is strumentos e detaglios de bassu livellu.',
      themeTitle: 'Tema',
      themeDesc: 'Solu palettas desktop. Su modu selzionatat est aplicadu in supra.',
      themeProfileNote: profile => `Arregistradu pro su profilu ${profile} — ognunu profilu mantein su tema soa.`,
      installTitle: 'Installa dae VS Code',
      installDesc:
        'Incollai un id de estensione de su Marketplace (e.g. dracula-theme.theme-dracula) pro convertire su tema de coloris in una paletta desktop.',
      installPlaceholder: 'editore.estensione',
      installButton: 'Installa',
      installing: 'Instalende…',
      installError: 'No podiat installare issu tema.',
      installed: name => `Installadu “${name}”.`,
      removeTheme: 'Elimina tema',
      importedBadge: 'Importadu',
      themeDescriptions: {
        cyberpunk: 'Birde neon subra nieddu — terminale matrix',
        ember: 'Cremisi càudu e brunzu — atmosfera de fragua',
        midnight: 'Bleu-viola profundu cun accèntos friscos',
        mono: 'Scala de grisos neta — minimale e cuntzentrada',
        openamer: 'Neutros de vetru cun accèntos bleus de OpenAmer',
        'openamer-2026': 'Grigios neutros, aziones near-black, compositor a pillola — su standard de 2026',
        slate: 'Blaù ardesia frescu — tema de developamentu concentradu',
        'openamer-2027':
          "Tela de pabiru a stratus, iscura comente s'obsidiana, unu sinnale biaitu — s'istandard de su 2027"
      },
      themeSearchPlaceholder: 'Cherca in sos temas tuos o in su VS Code Marketplace…',
      themeMarketplaceTag: 'Dai su VS Code Marketplace'
    },
    about: {
      versionUnavailable: 'Versione non disponibile',
      updates: 'Atzializament',
      checkNow: 'Controlla immo',
      checking: 'Si controlla…',
      seeWhatsNew: 'See sas novas',
      updateNow: 'Atzializa immo',
      releaseNotes: 'Notes de publicazione',
      onLatest: 'Uses sa versione più recente.',
      installing: 'Un atzializament si est installandu immo.',
      cantUpdate: "Custu build no si podet atzializare da solu in s'app.",
      cantReach: "No s'est poghutu reached a su server de atzializament.",
      tapCheck: 'Toca "Controlla immo" pro cercare atzializament.',
      justNowSuffix: '· immo',
      automaticUpdates: 'Atzializament automaticu',
      automaticUpdatesDesc:
        "OpenAmer controlla automaticamente sa presenza d'atzializament in secondu piana e ti avisa cando unu est prontu.",
      never: 'mai',
      justNow: 'immo',
      heading: "OpenAmer pro s'iscrivania",
      version: value => `Bertzione ${value}`,
      updateReady: count =>
        `Una nova actualizatzione est pronta (${count} cambiamentu${count === 1 ? '' : 's'} inclusu).`,
      lastChecked: age => `Ultimu controladu ${age}`,
      branchCommit: (branch, commit) => `Ramu ${branch} · Commit ${commit}`,
      minAgo: count => `${count} min fa`,
      hoursAgo: count => `${count} oras fa`,
      daysAgo: count => `${count} dies fa`
    },
    toolsets: {
      noProviderOptions:
        'Custu strumentu non tenet opzioni de furnidore — ativalu e funzionat cun sa configurazione atuale.',
      noProviders: "In custu momentu non c'è nessun furnidore dispunìbile pro custu strumentu.",
      ready: 'Prontu',
      needsSignIn: 'Cessidad de acessu',
      needsSetup: 'Cessidad de configurazione',
      openamerIncluded: 'Inclusu cun unu abbonamentu OpenAmer — intra in u portale OpenAmer pro ativare.',
      openamerAuthNeededTitle: 'Intra in u portale OpenAmer',
      openamerAuthSignIn: 'Intra',
      openamerAuthDoneTitle: 'Portale OpenAmer connettidu',
      openamerAuthDoneMessage: "Is retorches de s'abbonamentu sunt ora ativos.",
      openamerAuthFailed: "L'acessu a u portale OpenAmer no est completadu",
      noApiKeyRequired: "N'este richiestu nessuna clave API.",
      postSetupInstalledHint: 'Installadu. Rialinea sa configurazione solo si custu est ruptu.',
      postSetupRun: 'Fissa sa configurazione',
      postSetupRerun: 'Rialinea sa configurazione',
      postSetupInstalled: 'Installadu',
      postSetupRunning: 'Installande…',
      postSetupStarting: 'Incaminzande…',
      postSetupCompleteTitle: 'Configurazione completada',
      postSetupErrorTitle: 'Configurazione terminada cun errores',
      webCapabilityUnset: 'no configuradu',
      webUseForSearch: 'Pere chircare',
      webUseForExtract: 'Pere estràere',
      webUsedForSearch: 'Retorche de chircà',
      webUsedForExtract: 'Retorche de estrazioni',
      loadingModels: 'Carricamentu de u catàlogu de modelos…',
      modelSectionTitle: 'Modelu',
      modelInUse: 'In usu',
      modelDefault: 'predefinidu',
      modelInactiveHint: 'Seletziona prima custu retorche pro mudare su modelu.',
      modelSelectedTitle: 'Modelu seletzionadu',
      terminalBackend: {
        sectionTitle: 'Retorche de esecuzione',
        loading: 'Verificande retorches de esecuzione…',
        failedLoad: "No s'est pòidu caricare retorches de terminale",
        ready: 'Prontu',
        needsSetup: 'Cessidad de configurazione',
        unavailable: 'Non dispunìbile',
        inUse: 'In usu',
        selectedTitle: 'Retorche seletzionadu',
        needsSetupHint:
          'Podes seletzionare custu retorche oe — is comandos fallaran fintzas a sa configurazione no est completada.',
        selectedMessage: backend =>
          `Is cumandos de su terminale immoe s'esecutant pro mèdiu de ${backend}. Si àplicat a is sessiones noas.`,
        failedSelect: backend => `Impossìbile seletzionare ${backend}`
      },
      loadingConfig: 'Carrigamentu de sa cunfiguratzione',
      savedTitle: 'Credentziale sarvada',
      savedMessage: key => `${key} agiornadu.`,
      removedTitle: 'Credentziale bogada',
      removedMessage: key => `${key} bogadu.`,
      failedSave: key => `Impossìbile sarvare ${key}`,
      failedRemove: key => `Impossìbile bogare ${key}`,
      failedReveal: key => `Impossìbile ammustrare ${key}`,
      removeConfirm: key => `Boga ${key} dae .env?`,
      set: 'Impostadu',
      notSet: 'No impostadu',
      selectedTitle: 'Fornidore seletzionadu',
      selectedMessage: provider => `${provider} est ativu immoe.`,
      failedSelect: provider => `Seletzione de ${provider} faddida`,
      failedLoad: "Carrigamentu de sa cunfiguratzione de s'istrumentu faddidu",
      openamerAuthNeededMessage: provider =>
        `${provider} est sarvadu, ma no s'at a ativare fintzas a cando no intras in su portale de OpenAmer.`,
      postSetupHint: step =>
        `Custu motore at bisòngiu de un'installatzione una borta ebbia (${step}). S'esecutat in custu elaboradore — podet rechèdere unos cantos minutos.`,
      postSetupCompleteMessage: step => `${step} installadu.`,
      postSetupErrorMessage: step => `Controlla su registru de ${step}.`,
      postSetupFailed: step => `Esecutzione de sa cunfiguratzione de ${step} faddida`,
      webSearchActive: backend => `Chirca: ${backend}`,
      webExtractActive: backend => `Estrai: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} immoe si ocupat de su web ${capability}.`,
      failedSelectCapability: provider => `Impossìbile cunfigurare ${provider}`,
      modelCount: count => `${count} modellu${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} si àplicat a is sessiones noas.`,
      failedSelectModel: model => `Impossìbile seletzionare ${model}`
    },
    closeSettings: 'Tancare sas impostatziones',
    exportConfig: 'Esportare configuratzione',
    importConfig: 'Importare configuratzione',
    resetToDefaults: 'Resettare a su default',
    resetConfirm: 'Resettare totas sas impostatziones a sas default de OpenAmer?',
    exportFailed: 'Esportatzione fallida',
    resetFailed: 'Reset fallidu',
    nav: {
      providers: 'Provedores',
      providerAccounts: 'Contos',
      providerApiKeys: 'Chaves API',
      providerCustomEndpoints: 'Puntos de accesso personalizados',
      gateway: 'Portale',
      apiKeys: 'Istumentos & Chaves',
      keybinds: 'Atzocos de tastiera',
      keysTools: 'Istumentos',
      keysSettings: 'Impostatziones',
      mcp: 'MCP',
      archivedChats: 'Charchas archiviadas',
      about: 'Informatziones',
      billing: 'Fatturatzione',
      notifications: 'Notificatziones',
      plugins: 'Modulos',
      groups: {
        chat: 'Tzàrriga e rispostas',
        connect: 'Atzessu e craes',
        behavior: 'Cumportamentu',
        surface: 'Interfàtzia',
        system: 'Sistema'
      },
      appearanceViews: {
        display: 'Visualizatzione',
        language: 'Limba',
        pet: 'Cumpagnu',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Modellu printzipale',
        fallback: 'Modellos de riserva',
        auxiliary: 'Modellos ausiliares',
        subagents: 'Subagentos',
        moa: 'Mistura de agentes'
      }
    },
    plugins: {
      title: 'Modulos desktop',
      blurb:
        'Estensionis UI carradas in custu app — inclas in su build, o lassadas in sa cartella desktop-plugins (inclusas sas de OpenAmer). Desabilitare descarica un plugin in tempus reale e mantenet sa configuratzione dopu su restart.',
      count: n => `${n} installadu`,
      openFolder: 'Ipercartella de modulos',
      rescan: 'Riscaneare',
      reveal: 'Mustrare in su gestore de file',
      enable: 'Abilitare',
      disable: 'Desabilitare',
      failed: 'fallidu',
      empty: 'Nessunu plugin desktop installadu ancora.',
      kinds: {
        bundled: 'inclusu',
        disk: 'in disco',
        runtime: 'in executzione'
      },
      manage: "Gesti plugins de l'agente"
    },
    notifications: {
      title: 'Notificatziones',
      intro:
        'Notificatziones desktop native, separadas da sas in-app. Custas sunt locale a su dispositivu — ogne computadore tene sas proprias impostatziones.',
      enableAll: 'Abilitare notificatziones',
      enableAllDesc: 'Interrutore principale. Desabilitare per silenziare ogne notificatzione sotu.',
      focusedHint: "L'alertas de completamentu si attivano solu mentras OpenAmer est in background.",
      kinds: {
        approval: {
          label: 'Approvatzione necessaria',
          description: 'Un comandu atzetta ca o aprovades o o rezetades.'
        },
        input: {
          label: 'Input necessariu',
          description: 'OpenAmer at dimandadu una pregunta o ncessitat una password o un segredu.'
        },
        turnDone: {
          label: 'Resposta pronta',
          description: 'Un turnu est finidu mentras OpenAmer est in background.'
        },
        turnError: {
          label: 'Turnu fallidu',
          description: 'Un turnu est finidu cun un error.'
        },
        backgroundDone: {
          label: 'Compitu in background completadu',
          description: 'Un comandu terminale in background est completadu.'
        },
        credits: {
          label: 'Alertas de creditu',
          description: "L'accesu al creditu est pausadu o restauradu."
        }
      },
      test: 'Inbiare notificatzione de prova',
      testTitle: 'OpenAmer',
      testBody: 'Las notificatziones funcionant.',
      testSent:
        'Prova inbiada. Si non apparet nudda, controlare permisos de notificatziones de su SO e Focus/Non disturbare.',
      testUnsupported: 'Custu sistema non supportat notificatziones native.',
      completionSoundTitle: 'Sonu de completamentu',
      completionSoundDesc: "Reproduchet cando un turnu d'agente finischet. Scegli un preset e previsualizza-lo aicì.",
      completionSoundPreview: 'Previsualizare'
    },
    sections: {
      model: 'Modelu',
      chat: 'Conversatzione',
      appearance: 'Aspettu',
      workspace: 'Spaziu de lavore',
      safety: 'Segurtade',
      memory: 'Memoria & Contestu',
      voice: 'Boke',
      advanced: 'Avanzadu'
    },
    searchPlaceholder: {
      about: 'Informatziones su OpenAmer Desktop',
      config: 'Cherchare impostatziones...',
      gateway: 'Conexione Gateway...',
      keys: 'Cherchare chaves API...',
      mcp: 'Cherchare servidores MCP...',
      sessions: 'Cherchare sessiones archiviadas...'
    },
    modeOptions: {
      light: {
        label: 'Claru',
        description: 'Superfìcies de scrivania luminosas'
      },
      dark: {
        label: 'Oscuru',
        description: 'Spaziu de lavore a bassu abbagliu'
      },
      system: {
        label: 'Sistema',
        description: "Segui l'aspettu de su SO"
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    config: {
      none: 'Nessunu',
      noneParen: '(nessunu)',
      builtinOnly: 'Solu integradu',
      notSet: 'Non definidu',
      commaSeparated: 'valores separados cun virgola',
      loading: 'Carreghente configuratzione de OpenAmer...',
      emptyTitle: 'Nustu a configurare',
      emptyDesc: 'Chestu sectione non hat settings regolàbiles.',
      failedLoad: 'Errore in carreghentu de settings',
      autosaveFailed: 'Autosalvatzione fallida',
      imported: 'Configuratzione importada',
      invalidJson: 'JSON de configuratzione non validu',
      keepAwakeTitle: 'Manteni computadore svegliu',
      keepAwakeDesc:
        "Impedi a chesta machina de andare in standby pro permitere a l'esecutzione de l'operatziones longas o notturnas. Su display podet comunque oscurarse."
    },
    credentials: {
      pasteKey: 'Chiave de incollamentu',
      pasteLabelKey: label => `Incolla chiave ${label}`,
      optional: '可选',
      enterValueFirst: 'Immetti primu unu valore.',
      couldNotSave: 'Non est possibile salvare sa credenziale.',
      remove: '移除',
      getKey: 'Obteni una chiave',
      saving: 'Salvende'
    },
    envActions: {
      actionsFor: label => `Atziones pro ${label}`,
      credentialActions: 'Atziones de credenziale',
      manageInKeys: 'Gesti in API Keys',
      docs: '文档',
      hideValue: 'Oculta valore',
      revealValue: 'Mostra valore',
      replace: '替换',
      set: 'Imposta',
      clear: '清除'
    },
    gateway: {
      loading: 'Carreghente settings de gateway...',
      unavailableTitle: 'Settings de gateway non disponibiles',
      unavailableDesc: 'Su bridge IPC de desktop non espone sos settings de gateway.',
      title: 'Connessione Gateway',
      envOverride: 'override de env',
      intro:
        'OpenAmer Desktop Printing cumencia su so gateway locale per default. Usa unu gateway remotu candu quiseras ca chesta app controlli unu backend de OpenAmer gia in esecutzione in unu altra machina o detru a unu proxy fidadu. Iscegi unu profile sottu pro dare a issu su so host remotu.',
      appliesTo: "S'aplica a",
      allProfiles: 'Tutos sos profiles',
      defaultConnection: 'Connessione default pro ogni profile ca non hat unu override propiu.',
      profileConnection: profile =>
        `Connessione usada solament candu “${profile}” est su profile atu. Iscegi 'Usa gateway default' pro rimuovere su override.`,
      envOverrideTitle: "Sas variables d'ambiente sunt a controllare chesta sessione de desktop.",
      envOverrideDesc:
        'Rimuove OPENAMER_DESKTOP_REMOTE_URL e OPENAMER_DESKTOP_REMOTE_TOKEN pro usare su setting salvadu sottu.',
      modeTitle: 'Modu de connessione',
      localTitle: 'Gateway locale',
      localDesc: 'Cumencia unu backend privadu de OpenAmer in localhost. Chestu est su default e funtziat offline.',
      inheritTitle: 'Usa gateway default',
      inheritDesc: 'Rimuove su override de chestu profile e usa sa connessione default.',
      remoteTitle: 'Gateway remotu',
      remoteDesc: 'Connetti chestu shell de desktop a unu backend remotu de OpenAmer.',
      remoteAuthHint:
        'I gateway ospitati impiegant OAuth o un nome utente e una password; is gateway auto-ospitati podent impiegare un token de sessione.',
      cloudTitle: 'OpenAmer Nue',
      cloudDesc: 'Iscriviti una volta a OpenAmer Cloud e scegli da is agents de su contu tuo — no URL de incollare.',
      cloudSignInTitle: 'OpenAmer Nue',
      cloudSignIn: 'Sign in to OpenAmer Cloud',
      cloudSignedIn: 'Iscritto a OpenAmer Cloud',
      cloudNeedsSignIn: 'Iscriviti a OpenAmer Cloud pro scoprire is agents de su contu tuo.',
      cloudSignedInDesc: 'Ses iscritto. Scegli un agent in deas; sa sessione si refresca automaticamente.',
      cloudAgentsTitle: 'Is agents tuos',
      cloudOrgPickerTitle: 'Scegli una organizzatzione',
      cloudOrgSelect: '选择',
      cloudOrgChange: 'Cambia organizatzione',
      cloudOrgRole: role => `Role: ${role}`,
      cloudLoadingAgents: 'Càrrigando is agents tuos…',
      cloudNoAgents: {
        before: 'No agents agatados in custu contu. Crea unu in su ',
        linkText: 'OpenAmer portal',
        after: ', a pustis annoa.'
      },
      cloudRefresh: 'Annoa',
      cloudConnect: 'Connete',
      cloudConnecting: 'Connetende…',
      cloudDiscoverFailed: 'Impossìbile carrigare is agentes tuos de sa nùvola OpenAmer',
      cloudConnectFailed: 'Impossìbile si connètere a cussu agente',
      cloudSignInFailed: 'Atzessu a sa nùvula de OpenAmer fallidu',
      cloudSignedOutTitle: 'Disconnètidu dae sa nùvula de OpenAmer',
      cloudSignedOutMessage: 'Sessione de sa nùvula de OpenAmer iscantzellada.',
      cloudConnectedTitle: 'Connètidu',
      cloudConnectedPill: 'Connètidu',
      cloudConnectedTo: name => `Connètidu a ${name}.`,
      cloudAgentProvisioning: 'Preparende…',
      cloudStatusLabel: status => `Istadu: ${status}`,
      remoteUrlTitle: 'URL remotu',
      remoteUrlDesc:
        'URL de base pro su servidore de su pannellu de controllu remotu. Sunt suportados sos prefissos de percursu, pro esèmpiu /openamer.',
      probing: "Verifichende comente custa porta de retza s'autenticat…",
      probeError:
        "Impossìbile cuntatare custa porta de retza pro immoe. Controlla s'URL: su mètodu de autenticatzione at a aparèssere cando rispondet.",
      signedIn: 'Ses intradu',
      signIn: 'Intra',
      signOut: 'Essi',
      signInWith: provider => `Intra cun ${provider}`,
      authTitle: 'Autenticatzione',
      authSignedInPassword:
        'Custu nodu de intrada impreat unu nòmine utente e una crae. Ses intradu; sa sessione si renovat in automàticu.',
      authSignedInOauth: 'Custu nodu de intrada impreat OAuth. Ses intradu; sa sessione si renovat in automàticu.',
      authNeedsPassword:
        'Custu nodu de intrada impreat unu nòmine utente e una crae. Intra pro autorizare custa aplicatzione de iscrivania.',
      authNeedsOauth: provider =>
        `Custu nodu de intrada impreat OAuth. Intra cun ${provider} pro autorizare custa aplicatzione de iscrivania.`,
      tokenTitle: 'Còdighe de sessione',
      tokenDesc:
        "Su còdighe de sessione de su pannellu de controllu impreadu pro s'atzessu REST e WebSocket. Lassa bòidu pro mantènnere su còdighe sarvadu.",
      existingToken: value => `Còdighe esistente ${value}`,
      savedToken: 'sarvadu',
      pasteSessionToken: 'Incolla su getone de sessione',
      testRemote: 'Proa sa connessione remota',
      saveForRestart: 'Sarva pro su pròssimu reinìtziu',
      saveAndReconnect: 'Sarva e torra a connètere',
      diagnostics: 'Diagnòstica',
      diagnosticsDesc:
        'Mustra desktop.log in su gestore de archìvios — ùtile cando sa porta de intrada non si pòdet aviare.',
      openLogs: 'Aberi sos registros',
      incompleteTitle: 'Porta de intrada remota incompleta',
      incompleteSignIn: "Inserta un'URL remota e intra prima de passare a sa connessione remota.",
      incompleteToken: "Inserta un'URL remota e unu getone de sessione prima de passare a sa connessione remota.",
      incompleteSignInTest: "Inserta un'URL remota e intra prima de proare.",
      incompleteTokenTest: 'Inserta un’URL remotu e un getone de sessione prima de fàghere sa proa.',
      enterUrlFirst: 'Inserta prima un’URL remotu.',
      restartingTitle: 'Sa connessione a sa porta de retza est torrende a s’aviu',
      savedTitle: 'Cunfiguratzione de sa porta de retza sarvada',
      restartingMessage:
        'OpenAmer Desktop s’at a torrare a connètere cun sa cunfiguratzione sarvada — s’interfàtzia de cumandos abarrat aberta.',
      savedMessage: 'Sarvadu pro su pròssimu aviamentu.',
      connectedTo: (baseUrl, version) => `Connètidu a ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Porta de retza remota reghessìbile',
      signedOutTitle: 'Sessione serrada',
      signedOutMessage: 'Sessione de sa porta de retza remota iscantzellada.',
      failedLoad: 'Impossìbile carrigare sa cunfiguratzione de sa porta de retza',
      signInFailed: 'Atzessu faddidu',
      signOutFailed: 'Essida fallida',
      testFailed: 'Prova de sa porta de retza remota fallida',
      applyFailed: 'Impossìbile aplicare sa cunfiguratzione de sa porta de retza',
      saveFailed: 'Impossìbile sarvare sa cunfiguratzione de sa porta de retza',
      sshTitle: 'Connete tràmite SSH',
      sshDesc:
        "OpenAmer s'aviat in su serbidore remotu tràmite SSH e si connetet a custa aplicatzione tràmite unu tùnel: non depes aviare nen esponner nudda tue. Si rechedet un'atzessu SSH funtzionante a su serbidore cun autentificatzione a crae.",
      sshTrustHint:
        'Sa prima crae de su serbidore presentada est atzetada e fissada; is càmbios imbenientes blocant sa connessione.',
      sshHostTitle: 'Serbidore',
      sshHostDesc: "utente@serbidore, o un'àlias de serbidore dae ~/.ssh/config.",
      sshHostPick: 'Seletziona unu serbidore…',
      sshHostPickTitle: 'Serbidore',
      sshHostPickDesc: "Un'àlias de serbidore dae ~/.ssh/config, o Personalizadu pro nde iscrìere unu.",
      sshHostCustom: 'Personalizadu (inserta a manu)…',
      sshUserTitle: 'Utente',
      sshUserDesc: "Bòidu = ~/.ssh/config o s'utente atuale.",
      sshUserPlaceholder: 'dae ~/.ssh/config',
      sshPortTitle: 'Portu',
      sshPortDesc: 'Bòidu = 22 o su portu de ~/.ssh/config.',
      sshKeyTitle: 'Documentu de identidade',
      sshKeyDesc: 'Percursu de sa crae privada. Bòidu = ssh-agent o ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Percursu de OpenAmer (optzionale)',
      sshOpenAmerPathDesc: 'Percursu cumpletu a su binàriu remotu de OpenAmer. Bòidu = rilevamentu automàticu.',
      sshOpenAmerPathPlaceholder: 'rilevamentu automàticu',
      sshTestConnection: 'Prova SSH',
      sshConnect: 'Connete',
      sshButtonsHint: "Sarva àplicat is modìficas a s'aviu imbeniente. Connete torrat a connètere immoe.",
      sshReachable: (host, platform) => `Atzessìbile: ${host} (${platform}) — OpenAmer agatadu`,
      sshIncompleteHost: 'Inserta unu servidore SSH prima de connètere.',
      sshErrUnreachable:
        'No at fatu a cuntatare cussu servidore tràmite SSH. Controlla su servidore, sa porta e sa rete tua.',
      sshErrAuth:
        'Autenticatzione SSH fallida. Càrriga sa crae tua in ssh-agent (ssh-add) o cunfigura un IdentityFile in ~/.ssh/config — OpenAmer esecutat ssh in manera no interativa.',
      sshErrHostKey:
        "Sa crae de su servidore est CAMBIADA dae s'ùrtima connessione. Verìfica chi siat unu càmbiu prevìdidu, pustis esecuta ssh-keygen -R <host> e torra a connètere.",
      sshErrNotInstalled:
        'OpenAmer no est installadu in su servidore remotu. Installa·lu in cue (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) o cunfigura su percursu de OpenAmer.',
      sshErrPlatform:
        "Prataforma remota no cumpatìbile. Sa modalidade SSH de OpenAmer pro s'iscrivania suportat servidores remotos Linux, macOS e Windows.",
      sshErrTimeout:
        'Tempus de isetu de sa connessione SSH iscàdidu. Su servidore diat pòdere èssere inatzessìbile o in suspensione.',
      sshErrUpdateRequired: "Agiorna OpenAmer in su servidore remotu prima de connètere cun SSH pro s'iscrivania.",
      sshErrUnknown: 'Connessione SSH fallida.'
    },
    keys: {
      loading: 'Carrighende claves API e credentziales...',
      failedLoad: 'Impossìbile carrigare sas claves API',
      empty: 'Ancora nudda cunfiguradu in custa categoria.'
    },
    mcp: {
      loading: 'Carrighende sos serbidores MCP...',
      failedLoad: 'Impossìbile carrigare sa cunfiguratzione MCP',
      nameRequiredTitle: 'Nòmine rechèdidu',
      nameRequiredMessage: 'Dae una clave de cunfiguratzione a custu serbidore MCP.',
      objectRequired: "Sa cunfiguratzione de su serbidore depet èssere un'ogetu JSON",
      invalidJson: 'JSON MCP non vàlidu',
      saveFailed: 'Salvamentu fallidu',
      removeFailed: 'Eliminatzione fallida',
      gatewayUnavailableTitle: 'Porta de retza non a disponimentu',
      gatewayUnavailableMessage: 'Torra a connètere sa porta de intrada in antis de torràre a carrigare MCP.',
      reloadedTitle: 'Istrumentos MCP torrados a carrigare',
      reloadedMessage: "Sos ischemas nòos de sos istrumentos s'àplicant a sos turnos nòos.",
      reloadFailed: 'Carrigamentu nou de MCP faddidu',
      savedTitle: 'Serbidore MCP sarvadu',
      savedMessage: name => `${name} s'àplicat a pustis de su carrigamentu nou de MCP.`,
      newServer: 'Serbidore nou',
      reload: 'Torra a carrigare MCP',
      reloading: 'Torrende a carrigare...',
      emptyTitle: 'Perunu serbidore MCP',
      emptyDesc: 'Agiunghe unu serbidore stdio o HTTP pro pònnere a disponimentu sos istrumentos MCP.',
      disabled: 'disativadu',
      editServer: 'Modìfica su serbidore',
      name: 'Nòmine',
      serverJson: 'JSON de su serbidore',
      remove: 'Boga',
      saveServer: 'Sarva su serbidore',
      test: 'Proa sa connessione',
      testing: 'Proende...',
      testOk: count => `Connètidu — ${count} aina${count === 1 ? '' : 's'} a disponimentu`,
      testFailed: 'Connessione fallida',
      enableServer: name => `Ativa ${name}`,
      disableServer: name => `Disativa ${name}`,
      serverEnabled: name => `${name} ativadu — si àplicat a is sessiones noas.`,
      serverDisabled: name => `${name} disativadu — s'àplicat a sas sessiones noas.`,
      toggleFailed: name => `Impossìbile ativare o disativare ${name}`,
      tabServers: 'Serbidores',
      tabCatalog: 'Catàlogu',
      catalogLoading: 'Carrigamentu de su catàlogu MCP...',
      catalogLoadFailed: 'Impossìbile carrigare su catàlogu MCP',
      catalogEmpty: 'Nissuna intrada a disponimentu in su catàlogu.',
      catalogInstalled: 'Installadu',
      catalogEnabled: 'Ativadu',
      catalogNeedsInstall: 'Rechedet sa compilatzione',
      catalogInstall: 'Installa',
      catalogInstalling: 'Installende...',
      catalogInstallStarted: name =>
        `Installende ${name}... s'at a aplicare a sas sessiones novas a installatzione acabada.`,
      catalogInstallFailed: name => `Installatzione de ${name} fallida`,
      catalogEnvPrompt: name => `${name} rechedet credentziales`,
      catalogEnvRequired: 'Cumpleta sos valores rechestos prima de installare.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} abilitadu`,
      statusConnecting: 'Connetende…',
      statusNeedsAuth: 'Autenticatzione rechesta',
      statusError: 'Errore',
      statusOff: 'Disativadu',
      allServers: 'Totu sos servidores',
      authenticatedTitle: 'Autenticadu',
      authenticatedMessage: (server, count) => `${server}: ${count} ainas`,
      waitingForBrowser: 'In isetu de su navigadore…',
      authenticate: 'Autèntica',
      unsavedConnect: 'Non sarvadu — sarva mcp.json pro ti connètere.',
      enableTool: tool => `Ativa ${tool}`,
      disableTool: tool => `Disativa ${tool}`,
      noOutput: 'Ancora peruna essida.'
    },
    model: {
      loading: 'Carrighende sa cunfiguratzione de su modellu...',
      appliesDesc:
        "S'àplicat a sas sessiones noas. Imprea su seletore de modellu in su composidore pro cambiare su modellu de sa tzarrada ativa.",
      provider: 'Fornidore',
      model: 'Modellu',
      applying: 'Aplicande...',
      defaultsLabel: 'Valores predefinidos',
      reasoning: 'Arresonamentu',
      reasoningOff: 'Disativadu',
      defaultsFailed: 'Impossìbile sarvare is impostatziones predefinidas de su modellu',
      auxiliaryTitle: 'Modellos ausiliàrios',
      resetAllToMain: 'Torra a impostare totu a su printzipale',
      auxiliaryDesc:
        'Is tarefas de agiudu impread su modellu printzipale in manera predefinida. Assigna unu modellu dedicadu a una tarea pro cambiare custa impostatzione.',
      setToMain: 'Imposta comente printzipale',
      change: 'Càmbia',
      autoUseMain: 'automàticu · imprea su modellu printzipale',
      providerDefault: '(predefinidu de su frunidore)',
      fallbackAdd: 'Agiunghe unu modellu de riserva',
      fallbackEmpty: "Perunu modellu de riserva — s'impre ad su modellu predefinidu, francu si non funtzionat.",
      notInCatalog: 'non est in sa lista de modelos de custu provider — is chiamadas podent tornare a un backup.',
      tasks: {
        vision: {
          label: 'Visione',
          hint: 'Analisi de imagini'
        },
        web_extract: {
          label: 'Estrazione web',
          hint: 'Summariu de pagina'
        },
        compression: {
          label: 'Cumpressione',
          hint: 'Compattamentu de contèxtu'
        },
        skills_hub: {
          label: 'Hub de habilidades',
          hint: 'Cerca de habilidades'
        },
        approval: {
          label: '批准',
          hint: 'Aprovatzione automàtica intelligente'
        },
        mcp: {
          label: 'MCP',
          hint: 'Indiritzamentu de sas ainas MCP'
        },
        title_generation: {
          label: 'Generatzione de tìtulos',
          hint: 'Tìtulos de sas sessiones'
        },
        curator: {
          label: 'Curadore',
          hint: "Revisione de s'impreu de is cumpetèntzias"
        }
      },
      moaDesc:
        "Configura sos presets nominados chi aparint como modelos suta su frutu de Mixture of Agents. L'agregador est su modelo in azione - custòdia cada passu de su loop de strumentu e sa major parte de su costu de esecutionu est fatturata a su frutu.",
      staleAux: (count, names, provider) =>
        `${count} task auxiliar${count === 1 ? '' : 's'} (${names}) at ancore in ${provider}, non in su tuo modelo principale.`,
      otherProviders: 'àutri frutos',
      setDefault: 'Imposta como predefinito',
      addPreset: 'Agiunta preset',
      addReference: 'Agiunta modelo de riferimentu',
      aggregator: 'Agregador'
    },
    providers: {
      connectAccount: 'Connete unu contu',
      haveApiKey: 'Tenes una crae API, imbetzes?',
      intro:
        "Intra cun un'abonamentu — sena craes API de copiare. OpenAmer faghet s'atzessu cun su navigadore pro te, deretu in s'aplicatzione.",
      connected: 'Connetidu',
      collapse: 'Serra',
      connectAnother: "Connete un'àteru frunidore",
      otherProviders: 'Àteros frunidores',
      disconnect: 'Disconnete',
      disconnectInTerminal: 'Disconnete (eseguit su cumandu de bogadura in su terminale)',
      removeConfirm: provider => `Bogare ${provider}?`,
      removeExternalGeneric: provider => `${provider} est gestidu dae sa CLI sua — boga·lu dae in cue.`,
      removeKeyManaged: provider => `${provider} est cunfiguradu cun una crae API. Boga·lu dae sas Craes API.`,
      removeTerminalConfirm: (provider, command) =>
        `Disconnètere ${provider}? Custu eseguit «${command}» in su terminale pro bogare sa credentziale.`,
      removeTerminalRunning: provider => `Disconnessione de ${provider} in esecutzione in su terminale…`,
      removedTitle: 'Contu bogadu',
      removedMessage: provider => `${provider} est istadu bogadu.`,
      failedRemove: provider => `No at fatu a bogare ${provider}`,
      noProviderKeys: 'Peruna crae API de furnidores a disponimentu.',
      searchKeys: 'Chirca furnidores…',
      noKeysMatch: 'Perunu furnidore currispondet a sa chirca tua.',
      localEndpoint: {
        title: 'Puntu finale locale / personalizadu',
        description:
          'Indiritza OpenAmer a cale si siat puntu finale cumpatìbile cun OpenAI (Zyphra, vLLM, llama.cpp, Ollama, etc.).'
      },
      loading: 'Carrigamentu de sos furnidores...'
    },
    sessions: {
      loading: 'Carrighende sas sessiones archiviadas…',
      archivedTitle: 'Sessiones archiviadas',
      archivedIntro:
        'Sas conversatziones archiviadas sunt cuadas dae sa barra laterale, ma mantenent totu sos messàgios issoro. Faghe Ctrl/⌘-clic in una conversatzione in sa barra laterale pro dda archiviare.',
      emptyArchivedTitle: 'Nudda de archiviadu',
      emptyArchivedDesc: 'Archivia una conversatzione pro dda cuare inoghe.',
      unarchive: "Boga dae s'archìviu",
      deletePermanently: 'Cantzella pro semper',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Ripristinadu',
      deleteConfirm: title => `Cantzellare pro semper "${title}"? Custa atzione non si podet annullare.`,
      autoArchiveTitle: 'Archivia in automàticu sas conversatziones inativas',
      autoArchiveDesc:
        'Archivia in automàticu sas conversatziones chi non impreas dae unu pagu de tempus. Sas conversatziones fissadas non si archiviant mai e non si cantzellat nudda: sas conversatziones archiviadas si tramudant inoghe.',
      autoArchiveDaysLabel: 'Archìvia a pustis de',
      autoArchiveDaysUnit: 'dies de inatividade',
      autoArchiveFailed: "Impossìbile agiornare s'archiviatzione automàtica",
      defaultDirTitle: 'Cartella predefinida de su progetu',
      defaultDirDesc:
        "Is sessiones noas cumintzant in custa cartella, francu si nde sèberas un'àtera. Lassa chene impostare pro impreare sa cartella personale.",
      defaultDirUpdated:
        'Cartella predefinida de su progetu agiornada — cumintza una tzarrada noa (Ctrl/⌘+N) pro aplicare sa modìfica',
      defaultsTo: label => `Su valore predefinidu est ${label}.`,
      change: 'Muda',
      choose: 'Sèbera',
      clear: 'Lìmpia',
      notSet: 'No impostadu',
      failedLoad: 'Impossìbile carrigare is sessiones archiviadas',
      unarchiveFailed: "Bogadura dae s'archìviu fallida",
      deleteFailed: 'Eliminatzione fallida',
      updateDirFailed: 'Impossìbile agiornare sa cartella predefinida',
      clearDirFailed: 'Impossìbile isboidare sa cartella predefinida'
    },
    customEndpoints: {
      title: 'Puntos terminales personalizados',
      delete: 'Iscantzella puntu terminale',
      emptyTitle: 'Perunu puntu terminale personalizadu',
      emptyDesc: 'Agiunge suta unu puntu terminale compatibile cun OpenAI.',
      providerId: 'ID de su fornitore',
      endpointUrl: 'URL de su puntu terminale',
      defaultModel: 'Modellu predefinitu',
      apiKey: 'Crae API',
      useForNewChats: 'Imprea pro tzàrrigas noas',
      discover: 'Iscopri modellos',
      newEndpoint: 'Endpoint nou'
    },
    computerUse: {
      checking: "Verifichende s'istadu de Computer Use…",
      installHint: 'Installa su backend cua-driver inoghe sutta pro controllare custa màchina.',
      screenRecording: "Registratzione de s'ischermu",
      driverHealth: 'Istadu de su driver',
      ready: "Computer Use est prontu. Pregunta a s'agent de capturare un'aplicatzione e fàghere clic in giru."
    },
    uninstall: {
      dangerZone: 'Zona de perìculu',
      confirm: 'Cunfirma sa disinstallatzione',
      action: 'Disinstalla OpenAmer',
      guiTitle: 'Disinstalla petzi sa Chat GUI',
      guiDesc:
        "Elimina custa aplicatzione de iscrivania. S'agent OpenAmer, sa cunfiguratzione e is conversatziones tuas abarrant totu.",
      guiConsequence: 'sa Chat GUI de iscrivania (custa aplicatzione e is datos suos)',
      liteTitle: 'Disinstalla GUI + agent, mantene is datos mios',
      liteDesc:
        "Elimina s'aplicatzione e s'agent OpenAmer, ma mantene cunfiguratzione, conversatziones e segretos pro una reinstallatzione futura.",
      liteConsequence: "sa Chat GUI e s'agent OpenAmer (cunfiguratzione, conversatziones e segretos sunt mantentos)",
      fullTitle: 'Disinstalla totu',
      fullDesc:
        "Elimina s'aplicatzione, s'agent e totu is datos de s'utente - cunfiguratzione, conversatziones, traballos programados, segretos, registros.",
      fullConsequence:
        "TOTU - sa Chat GUI, s'agent OpenAmer e totu sa cunfiguratzione, conversatziones, segretos e registros tuos"
    },
    billingUi: {
      threshold: 'Limite',
      thresholdAria: 'Limite de riempimentu automàticu',
      reloadTo: 'Torra a carrigare a',
      reloadToAria: 'Cantidade de torrare a carrigare pro su riempimentu automàticu',
      turnOffQuestion: 'Disativare su riempimentu automàticu?',
      turnOff: 'Disativa',
      disable: 'Disabilita',
      openVerification: 'Abriri pàgina de verìfica',
      dismiss: 'Iscarta',
      waiting: 'Aguardende su ligòngiu de verìfica…',
      verifyToContinue: 'Verìfica pro sighire',
      openPortal: 'Abriri su portale',
      currentPlan: 'Pianu atuale',
      scheduled: 'Programadu',
      downgrade: 'Bassare de livellu',
      backToBilling: 'Torrare a faturazione',
      plans: 'Pianos',
      noPlans: 'Immoe non bi sunt pianos disponìbiles pro cambiare.',
      tryAgain: 'Torra a proare'
    },
    memoryProvider: {
      loadFailed: error => `Sas impostatziones de su frunidore de memòria non sunt carregadas: ${error}`,
      retry: 'Torra a proare',
      loading: 'Carrighende sas impostatziones de su frunidore de memòria...',
      settingsTitle: label => `Impostatziones de ${label}`,
      pillSet: label => `${label} impostadu`,
      pillUnset: label => `${label} non impostadu`,
      fullConfig: 'Cunfiguratzione completa…'
    }
  },
  commandCenter: {
    generatePet: {
      remixConfirmBody: 'Genera un grupu nou de bozzados usando custu como punto de partida. Pòde currere minutes.',
      genericError: 'Fadda de generazione — torra a proare o piglia unu cunestru.',
      referenceImageTooLarge: 'Imàdine de referentia tropu grande. Usa una de menus de 16 MB.',
      referenceImageInvalid: 'No si pò legere sa imàdine de referentia. Proa unu PNG, JPG, WebP o GIF.',
      adopt: 'Adotta',
      startOver: 'Torna a cuminzare',
      title: 'Genera una mascotida',
      placeholder: 'Descrit una mascotida pro generare…',
      promptHint: 'Scrivi una descritzione, poi preme Enter pro redigere cuatro iomadas.',
      readyHint: 'Preme Enter pro redigere cuatro iomadas de sa tua descritzione.',
      generate: 'Genera',
      generating: 'Generamentu…',
      retry: 'Torra a tentare',
      hatch: 'Incuba',
      spawning: 'Apparitzione…',
      hatching: 'Incubazione de sa tua mascotida…',
      hatchingSub: 'Dand-li vida…',
      hatched: 'È incubada!',
      hatchComposing: 'Assemblandu sa…',
      hatchSaving: 'Funt a po…',
      namePlaceholder: 'Dae un nòmene a sa tua mascotida',
      staleBackend: 'Actualiza OpenAmer pro generare mascotidas.',
      backgroundHint: 'Podes closes custa — OpenAmer ti aviserà quandu at fiderat.',
      slowProviderHint: 'Pòet pigliar unos minotos',
      remix: 'Cambia sa iomada',
      remixConfirmTitle: 'Cambias sa custa iomada?',
      hatchRow: (_state, done, total) => `Frame de sketching ${done} de ${total}…`
    },
    installTheme: {
      title: 'Installa su tema…',
      pageTitle: 'Installa su tema',
      placeholder: 'Cherca in su VS Code Marketplace...',
      loading: "Ch'estazi consultando su Marketplace...",
      error: 'No fintrasede a su Marketplace.',
      empty: 'Non hay temas coincidentes.',
      install: 'Installa',
      installing: 'Installande...',
      installed: 'Installadu',
      installs: count => `${count} installatziones`
    },
    settingsFields: 'Campos de configurazione',
    mcpServers: 'Servidors MCP',
    archivedChats: 'Conversatziones archivadas',
    sections: {
      maintenance: 'Mantenimentu',
      sessions: 'Sessionis',
      system: 'Sistema',
      usage: 'Utilizu'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostica, copies di segurtatza, curadore e datos de memoria',
      sessions: 'Cherca e gesti sessionis',
      system: 'Estadu, registus e aziones de sistema',
      usage: 'Attivitade de tokens, costus e cumpetzencias in su cursu de su tempus'
    },
    nav: {
      newChat: {
        title: 'Sessione nouva',
        detail: 'Inizia una sessione nouva'
      },
      settings: {
        title: 'Configurazione',
        detail: "Configura l'aplicazione desktop OpenAmer"
      },
      skills: {
        title: 'Capacidades',
        detail: 'Cumpetzencias, utensilios e servidors MCP'
      },
      messaging: {
        title: 'Messageria',
        detail: 'Configura Telegram, Slack, Discord e àutu'
      },
      artifacts: {
        title: 'Artefacts',
        detail: 'Navega in sos resultantis generadas'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Pannellu de sessionis',
        detail: 'Cherca, affighe e gesti sessionis'
      },
      system: {
        title: 'Pannellu de sistema',
        detail: 'Estadu de su gateway, registus, reinitzializazione e actualizazione'
      },
      usage: {
        title: "Pannellu de s'impreu",
        detail: 'Atividade de token, costu e abilidades'
      }
    },
    branches: 'Rames',
    commands: 'Comandos',
    commandCenter: 'Centru de cumandus',
    appearance: 'Aspetu',
    settings: 'Impostatziones',
    changeTheme: 'Cambia su tema',
    changeColorMode: 'Cambia su modu de culores…',
    pets: {
      title: 'Mascotidas',
      placeholder: 'Cherca mascotidas…',
      loading: 'Carricamentu de sa galleria petdex…',
      error: 'No fiderat possidere acceso a sa galleria petdex.',
      staleBackend: 'Reinitzializa OpenAmer pro usare mascotidas — su backend est più Veidu de esta funzionalidad.',
      empty: 'Non d sunt mascotidas coincidentes.',
      turnOff: 'Disactiva',
      turnOn: 'Activa',
      installed: 'Installadas',
      generatedTag: 'Generadas',
      adoptFailed: 'No si podet adottare custa mascotida.',
      toggleFailed: 'No si podet activare o disactivare sa mascotida.',
      noneAvailable: 'No animales disponibles — scegliu unu in deas pro instalare.'
    },
    goToSession: 'Bae a sa sessione',
    providerNavigate: 'Navega',
    providerSessions: 'Sessiones',
    refresh: 'Agiorna',
    refreshing: 'Agiornende...',
    noResults: 'Nessunu risultadu chi currispondet.',
    pinSession: 'Fissa sessione',
    unpinSession: 'Isfissa sessione',
    exportSession: 'Esporta sessione',
    deleteSession: 'Cantzella sessione',
    noSessions: 'Galu non bi sunt sessiones.',
    gatewayRunning: 'Gateway de messagistica in funtzionamentu',
    gatewayStopped: 'Gateway de messagistica firmadu',
    restartGateway: 'Riavvia gateway',
    gatewayRestartFailed: 'Riavviu de su gateway faddidu.',
    updateOpenAmer: 'Agiorna OpenAmer',
    actionRunning: 'in cursu',
    actionDone: 'fatu',
    actionFailed: 'faddidu',
    actionStartedWaiting: "Atzione aviada, abetende s'istadu...",
    loadingStatus: "Carrighende s'istadu...",
    recentLogs: 'Registros reghentes',
    noLogs: 'Galu non bi sunt registros carrigados.',
    statSessions: 'Sessiones',
    statApiCalls: 'Ciamadas API',
    statTokens: 'Token de intrada/essida',
    statCost: 'Costu stimadu',
    loadingUsage: "Carrighende s'impreu...",
    retry: 'Torra a proare',
    dailyTokens: 'Token diàrios',
    input: 'intrada',
    output: 'essida',
    noDailyActivity: 'Nudda atividade diària.',
    topModels: 'Modellos printzipales',
    noModelUsage: "Galu non b'est impreu de modellos.",
    topSkills: 'Abilidades printzipales',
    noSkillActivity: "Galu non b'est atividade de abilidades.",
    logFile: 'Archivu de registru',
    close: 'Chìrri su centru de comandos',
    paletteTitle: 'Paleta de comandos',
    back: 'Indietu',
    searchPlaceholder: 'Cerca sessiones, vistas, e aziones',
    goTo: 'Va a',
    startInBranch: branch => `Nova conversatzione in ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sessiones attivas ${count}`,
    days: count => `${count} dies`,
    actualCost: cost => `effettivu ${cost}`,
    noUsage: period => `No usu in sos ùrtimos ${period} dies.`,
    actions: count => `${count} atziones`,
    logLevel: 'Livellu',
    logSearchPlaceholder: 'Filtra righe de log...',
    maintenance: {
      runOps: 'Diagnosticos',
      doctor: 'Esegui doctor',
      doctorDesc: "Verifica sa salute de s'installatzione, de sa configuratzione e de sos providers",
      securityAudit: 'Audit de seguretat',
      securityAuditDesc: 'Scanna configuratzione e habilidades pro impostatziones periculos',
      backup: 'Crea backup',
      backupDesc: 'Cumprimi in zip cunfiguratzione, memòrias, abilitades e sessiones',
      debugShare: 'Cumpartzidura de debug',
      debugShareDesc:
        "Càrriga unu rapportu anonimizadu + log, otènghe ligàmenes a cumpartzire (s'iscantzellat automaticamente in 6h)",
      debugShareRunning: 'Càrrighende su rapportu de debug...',
      debugShareLinks: 'Ligàmenes a cumpartzire',
      debugShareFailed: 'Cumpartzidura de debug fallida',
      copyLink: 'Còpia ligàmene',
      linkCopied: 'Ligàmene copiadu',
      curator: 'Curatore de sas abilidades',
      curatorDesc: "Revisione in s'isfundu chi archiviat sas abilidades betzas creadas dae s'agente",
      curatorPaused: 'In pausa',
      curatorActive: 'Ativu',
      curatorDisabled: 'Disabilitadu',
      curatorLastRun: when => `Ùrtima esecutzione ${when}`,
      curatorNeverRan: 'Mai esecutadu',
      pause: 'Pausa',
      resume: 'Torra a sighire',
      runNow: 'Esecuta como',
      memoryData: 'Datos de memòria',
      memoryDataDesc: 'Archivos de memòria integrados inzertados in cada sessione',
      memoryProvider: name => `Furnidore ativu: ${name}`,
      builtinMemory: 'integratu',
      memoryFile: "Memòria de s'agente (MEMORY.md)",
      userFile: "Profilu de s'utente (USER.md)",
      bytes: size => size,
      empty: 'buidu',
      resetMemory: 'Reimposta memòria',
      resetUser: 'Reimposta profilu',
      resetAll: 'Reimposta ambos',
      resetConfirm: target => `Cantzella ${target}? Custu non si podet annullare.`,
      resetDone: files => `Cantzelladu ${files}.`,
      resetFailed: 'Reimpostamentu de sa memòria fallidu',
      actionStarted: name => `${name} comintzadu — seguende su registru...`,
      actionFailed: name => `${name} non est resèssidu a partire`,
      running: 'In cursu...',
      viewLog: "Registru de s'atzione"
    }
  },
  cron: {
    failedSave: 'Fintu a salvare su cron job',
    editTitle: 'Modifica su cron job',
    createTitle: 'Cron job nou',
    editDesc:
      "Actualiza su pianu, su prompt o sa destinatzione de consegna. I chbiosmentos si aplicant a s'urridu esecutzione.",
    createDesc:
      'Pianifica un prompt pro esse esecutadu automaticamente. Usa sa sintassi cron o una frase naturale comente "cada 15 minutos".',
    nameLabel: 'Nome',
    namePlaceholder: 'Informe de sa mattina',
    promptPlaceholder:
      'Fazi unu riassuntu de is meus thread de Slack non letos e imbia mi per email is 5 principals...',
    frequencyLabel: 'Frequenza',
    deliverLabel: 'Consigna a',
    deliverNeedsHomeChannel: 'defini primu unu canale domesticu',
    modelLabel: 'Modelu',
    modelDefault: 'Default (modelu global)',
    customScheduleLabel: 'Pianu personalizadu',
    customPlaceholder: '0 9 * * * o de dies de sa semana a sas 9',
    customHint: 'Espressione cron, o frases comente "cada ora" o "de dies de sa semana a sas 9".',
    optional: 'Otzionalu',
    promptRequired: 'Su prompt est obligatoriu.',
    promptScheduleRequired: 'Su prompt e su pianu sunt obligatorios.',
    scheduleRequired: 'Su pianu est obligatoriu.',
    scriptOnlyEditHint: 'Job de solu script (natzale prompt de IA). ID de su job:',
    saveChanges: 'Salva is chbiosmentos',
    createAction: 'Crea un cron',
    tabs: {
      blueprints: 'Schemi',
      jobs: 'Trabajos'
    },
    blueprints: {
      tab: 'Schemi',
      startFrom: 'Parti de',
      custom: 'Personalizadu',
      subtitle: 'Automatismos prontos',
      dialogDesc: 'Incridi is detalias e pianificalu.',
      scheduleIt: 'Pianificalu',
      scheduling: 'Pianificatzione...',
      scheduled: 'Schema pianificadu',
      loading: 'Carricamentu de is schemi...',
      failedLoad: 'Fintu a caricare is schemi',
      emptyTitle: 'Nissun schema dispunibile',
      emptyDesc: 'Nissun schema de automatismu est dispunibile in custu backend.'
    },
    failedDelete: 'Impossibilu de eliminare su cron job',
    promptLabel: 'Richiesta',
    close: 'Chiudi cron',
    title: 'Traballos programmadus',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Cherca traballos cron...',
    loading: 'Carghentu traballos cron...',
    states: {
      enabled: 'ativadu',
      scheduled: 'programmadu',
      running: 'in cursu',
      paused: 'pausadu',
      disabled: 'disativadu',
      error: 'errore',
      completed: 'completadu'
    },
    deliveryLabels: {
      local: 'Custu desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Posta eletrònica'
    },
    scheduleLabels: {
      daily: 'Giorno',
      weekdays: "Dies de s'impresu",
      weekly: 'Settimanale',
      monthly: 'Mensile',
      hourly: 'Oràriu',
      'every-15-minutes': 'Cada 15 minutus',
      custom: 'Personalizadu'
    },
    scheduleHints: {
      daily: 'Cada dì a as 9:00',
      weekdays: 'De lunis a bèneras a as 9:00',
      weekly: 'Cada lunis a as 9:00',
      monthly: 'Su primu dì de ogni mese a as 9:00',
      hourly: 'A su primu de ogni ora',
      'every-15-minutes': 'Cada 15 minutus',
      custom: 'Sintassi Cron o linguaggiu naturale'
    },
    days: {
      '0': 'Doméniga',
      '1': 'Lunis',
      '2': 'Martes',
      '3': 'Miercoles',
      '4': 'Gioves',
      '5': 'Bèneras',
      '6': 'Sàbadu',
      '7': 'Doméniga'
    },
    dayFallback: value => `dì ${value}`,
    everyDayAt: time => `Cada dì a as ${time}`,
    weekdaysAt: time => `Dies de s'impresu a as ${time}`,
    everyDayOfWeekAt: (day, time) => `Cada ${day} a as ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mensile su dì ${dayOfMonth} a as ${time}`,
    topOfHour: 'A su primu de ogni ora',
    everyHourAt: minute => `Cada ora a as :${minute}`,
    newCron: 'Nou cron',
    emptyDescNew:
      'Programa un prompt pro essere eseguidu cun una espressione cron. OpenAmer lo executet e manda sos resultados a sa destination chi elighes.',
    emptyDescSearch: 'Tenta una cherca più generale.',
    emptyTitleNew: 'Nenun traballu programmadu',
    emptyTitleSearch: 'Nenuna coincidencia',
    last: 'Últimu:',
    next: 'Pròssimu:',
    noRuns: 'Nenuna esecutione',
    manage: 'Gestione',
    showRuns: 'Mostra esecutiones',
    hideRuns: 'Oculta esecutiones',
    runHistory: 'Istòria de esecutiones',
    actionsFor: title => `Atzionias pro ${title}`,
    actionsTitle: 'Atzionias traballu cron',
    resume: 'Riprendi cron',
    pause: 'Pausa cron',
    resumeTitle: 'Riprendi',
    pauseTitle: 'Pàusa',
    triggerNow: 'Executet prora',
    edit: 'Èdita cron',
    deleteTitle: 'Cancellare traballu cron?',
    deleteDescPrefix: 'Custu at a bogare ',
    deleteDescSuffix: " in manera permanente. At a firmare s'esecutzione subitu.",
    deleting: 'Iscantzellende...',
    resumed: 'Cron ripresu',
    paused: 'Cron in pausa',
    triggered: 'Cron ativadu',
    deleted: 'Cron iscantzelladu',
    created: 'Cron creadu',
    updated: 'Cron agiornadu',
    failedLoad: 'Faddina in su carrigamentu de sos traballos cron',
    failedUpdate: "Faddina in s'agiornamentu de su traballu cron",
    failedTrigger: 'Ativamentu de su traballu cron fallidu',
    runOk: 'Bene',
    runFailed: 'Fallidu'
  },
  artifacts: {
    search: 'Cherca artifacts...',
    refresh: 'Actualiza is artifacts',
    refreshing: 'Rinfrescando artefatos',
    indexing: 'Indicando artefatos de sesione recente',
    tabAll: 'Totu',
    tabImages: 'Imàgines',
    tabFiles: 'Archìvi',
    tabLinks: 'Ligami',
    noArtifactsTitle: 'Nis artefatos agatados',
    noArtifactsDesc: 'Imàgines e archìvi generados a apareccherann inoghe comente sesiones a prodùcian.',
    failedLoad: 'Artefatos fiascu de carrigare',
    openFailed: 'Apertura fiascu',
    itemsImage: 'Imàgines',
    itemsLink: 'Ligami',
    itemsFile: 'Archìvi',
    itemsGeneric: 'Elementos',
    zero: '0',
    colTitleLink: 'Titulu de ligami',
    colTitleFile: 'Nùmene',
    colTitleDefault: 'Titulu / Nùmene',
    colLocationLink: 'URL',
    colLocationFile: 'Percorsu',
    colLocationDefault: 'Locatzione',
    colSession: 'Sesione',
    kindImage: 'Imàgine',
    kindFile: 'Archìvi',
    kindLink: 'Ligami',
    chat: 'Bàscia',
    copyUrl: 'Copia URL',
    copyPath: 'Copia percorsu',
    rangeOf: (start, end, total) => `${start}-${end} de ${total}`,
    goToPage: (itemLabel, page) => `Bae a ${itemLabel} pàgina ${page}`
  },
  composer: {
    queueStuckTitle: 'Messagiu in coda inviatu',
    queueStuckBody: 'Unu turnu in coda continuava a fallire. Ancora est in coda — torra a inviare.',
    previewUnavailable: 'Anteprima no disponibile',
    dictating: 'Dettandu',
    preparingAudio: 'Preparandu audio',
    speakingResponse: 'Respondende a vuolla',
    readingAloud: 'Leghendu a vuolla',
    themeSuggestions: 'Sugjerimentus de temas de computer',
    noMatchingThemes: 'Non bi sunt temas currispondentes.',
    themeTryPost: '.',
    attachLabel: 'Annessi',
    files: 'Archivios…',
    folder: 'Cartella…',
    images: 'Immagines…',
    pasteImage: 'Incolla imagine',
    promptSnippets: 'Fragmentus de prompt…',
    tipPre: 'Suggerimentu: type',
    tipPost: 'pro referire archivios in linea.',
    snippetsTitle: 'Fragmentus de prompt',
    snippetsDesc: 'Scoge un prompt iniciale pro inserire in su campu de scrittura.',
    dropFiles: 'Lascia archivios pro annessi',
    dropSession: 'Lascia pro collegare custu chat',
    snippets: {
      codeReview: {
        label: 'Revisione de codice',
        description: 'Controlla su cambiamentu atuale pro regressions, casus limite omissos e testes mancantes.',
        text: 'Revisa custu pro bugs, regressions e testes mancantes.'
      },
      implementationPlan: {
        label: 'Planu de implementazione',
        description: 'Disegna unu appruzzamentu prima de toccare codice, pro mantèere su diff concentradu.',
        text: 'Fatzi un planu de implementazione concisu prima de mudare codice.'
      },
      explainThis: {
        label: 'Explica custu',
        description: 'Explica como funziona su codice seletzionadu eLiga a sos archivios clave.',
        text: 'Explica como funziona custu e indicami sos archivios clave.'
      }
    },
    transcribingDictation: 'Trascritzione de sa dettadu',
    voiceDictation: 'Dettadu vocale',
    speakReplies: 'Legere sas rispostes a sa vUCE',
    stopSpeakingReplies: 'Interrompere de legere sas rispostes a sa vUCE',
    lookupLoading: 'Sicundà…',
    lookupNoMatches: 'Nissuna currispondentzia.',
    lookupTry: 'Proa',
    lookupOr: 'o',
    commonCommands: 'Comandos cumuni',
    hotkeys: 'Atajos de tastu',
    helpFooter: 'atzetza su pannellu intregu · backspace dimissat',
    commandDescs: {
      '/help': 'elencu intregu de comandos e atajos',
      '/clear': 'cumenza una sessione nova',
      '/resume': 'arratza una sessione precedente',
      '/details': 'controla su livellu de detall de sa transcript',
      '/copy': 'copia sa seletzione o sa ùrtima messu de s’assistent',
      '/quit': 'essi de OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'archivi, cartellas, URL e Git de referentzia',
      'composer.slash': 'palat de comandos cun slash',
      'composer.help': 'custu aiutu coordinu (delete pro dimissare)',
      'composer.sendNewline': 'invia · Shift+Enter pro una linia nova',
      'composer.sendQueued': 'invia su prossimu turnu in coda',
      'keybinds.openPanel': 'toți sos atajos de tastu',
      'composer.cancel': 'serra su popover · annulla sa esecutione',
      'composer.history': 'alterna popover / istoricu'
    },
    attachUrlTitle: 'Attacca unu URL',
    attachUrlDesc: 'OpenAmer ateyeret sa pàgina e l’includerà comu contestu pro custu turnu.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Includi su URL intregu, p.e.',
    attach: 'Attacca',
    attachmentOnly: 'Turnu cun solu allegu',
    emptyTurn: 'Turnu vacu',
    editingInComposer: 'A editzare in sa redatzione',
    editingQueuedInComposer: 'A editzare su turnu in coda in sa redatzione',
    queueEdit: 'Ediza',
    queueSendNext: 'Siguente',
    queueSend: 'Invia',
    queueDelete: 'Cancela',
    queueResume: 'Arratza',
    queueResumeTip: 'In pausa cun Stop — arratza a inviare sos turnus in coda',
    message: 'Messàgiu',
    wakingProfile: profile => `Isveghende ${profile}…`,
    placeholderStarting: 'Cumintzende OpenAmer...',
    placeholderReconnecting: 'Torrende a connètere a OpenAmer…',
    placeholderFollowUp: 'Imbia unu messàgiu de sighida',
    newSessionPlaceholders: [
      'Ite semus costruende?',
      'Dai un compitu a OpenAmer',
      'Cosa ti chi si in mente?',
      'Descrìbbi ciò chi ti bisòni',
      'Cosa avissimu a affrontare?',
      'Chiedi totu',
      'Inizia cun un obiettivu'
    ],
    followUpPlaceholders: [
      'Manda un seguitu',
      'Aggiungi prus contèxtu',
      'Raffina su precheda',
      'Cosa seguitu?',
      'Continua',
      'Spingi prus',
      'Ajusta o continua'
    ],
    startVoice: 'Inizia una conversazione vocale',
    queueMessage: 'Metti in fila su messàgiu',
    steer: 'Guida su correnti esecuzione',
    stop: 'Firma',
    send: 'Manda',
    speaking: 'Parlende',
    transcribing: 'Trascrivende',
    thinking: 'Pensende',
    muted: 'Silenziosu',
    listening: 'Ascoltende',
    muteMic: 'Silenzia su micròfonu',
    unmuteMic: 'Attiva su micròfonu',
    stopListening: "Ferma l'ascolto e manda",
    stopShort: 'Firma',
    endConversation: 'Finisci su conversazione vocale',
    endShort: 'Fin',
    stopDictation: 'Ferma su dictu',
    queued: count => `${count} In coa`,
    queuedPaused: count => `${count} In coa — in pausa`,
    attachments: count => `${count} allegadu${count === 1 ? '' : 's'}`,
    previewLabel: label => `Antiprima ${label}`,
    couldNotPreview: label => `Non si podet previsualizare ${label}`,
    removeAttachment: label => `Elimina ${label}`,
    themeTryPre: 'Prova ',
    url: 'URL…',
    promptLab: {
      title: 'Laboratoriu de prompt',
      description: 'Cherca, naviga per topicu, o salva sos tuos prompts.',
      searchPlaceholder: 'Cherca prompts',
      saved: 'Prompts salbados',
      savedEmpty: 'Non hay ancora prompts salbados',
      topicsTitle: 'Topicus',
      showLess: 'Muestra menos',
      showMore: 'Muestra más',
      filterAll: 'Todus',
      filterCore: 'OpenAmer',
      filterOwn: 'Meus',
      empty: 'Nun hay nessun prompt',
      emptyHint: 'Scodiga unu atru topicu o acontza sa ricerca.',
      newPrompt: 'Prompt nou',
      newPromptTitle: 'Títulu',
      newPromptBody: 'Testu de prompt cun [placeholders]',
      savePrompt: 'Salva prompt',
      cancelPrompt: 'Annulla',
      bookmark: 'Agiunge prompt a sos preferidos',
      unsavePrompt: 'Biffa prompt de sos preferidos',
      removePrompt: 'Elìmina prompt',
      suggestedByCore: 'Sugeridu de OpenAmer',
      createdByYou: 'Creadu de te',
      insertHint: 'Unu cliccu in unu prompt lo insert in su compositori',
      topics: {
        analyze: 'Analiza',
        ask: 'Dimanda',
        assist: 'Assiste',
        followUp: 'Seguitu',
        code: 'Còdighe',
        create: 'Crea',
        edit: 'Modifica',
        learn: 'Impara',
        optimize: 'Otimiza',
        personalize: 'Personaliza',
        prepare: 'Prepara',
        troubleshoot: 'Trubbulla'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "Compara s'anàlisi assistida da AI cun s'anàlisi manuale pro [obietivu]: forturas, puntos ciechi e cale mètodu vince in cale casu.",
          title: 'Compara AI cun anàlisi manuale'
        },
        'compare-options': {
          body: 'Faki unu elencu de prò e contras de [Opzione A] e [Opzione B] pro [progettu] cun los mismos critèrios, e appoi cussigia unu cun sa rason.',
          title: "Pesa s'opzioni A e B"
        },
        'compare-history': {
          body: 'Compara comente [progettos o arreldos] ant fint [perìodu] e tira a sa manu sas leziones chi valint ancora.',
          title: 'Compara su rendimentu passadu'
        },
        'summarize-differences': {
          body: "Faki unu resùmenu de sas diferéncias clave entre [utensile 1] e [utensile 2] pro [casu d'uso] in una taula: capatzità, costu, isforzu, rischiu.",
          title: 'Faki unu resùmenu de sas diferéncias de sos utensiles'
        },
        'root-cause': {
          body: "Analiza [sintomu] e separa sa causa originale de s'efectu secundariu. Pro cada ipotesi nomina su cuntrrollu chi la falsificaria.",
          title: 'Separa causa de sintomu'
        },
        'measure-claim': {
          body: 'Mia afirmatzione est [afirmatzione]. Defini sa misuratzione esatta chi la dimostraret o la refutaret, e poe la fati e dimostra su nùmeru.',
          title: 'Converte sa afirmatzione in una misuratzione'
        },
        'clarify-scope': {
          body: 'In antis de implementare [compitu], dimandami sas cinco dimandas cussas rispostas cambiarìant de prus su disegnu.',
          title: 'Clarifica in antis de costruere'
        },
        'challenge-assumptions': {
          body: 'Elencu cada ipotesi de custu planu subra [area]. Marca sas chinas verificadas e sas chinas sunt mere intuitsiones.',
          title: 'Espone sas ipotesi occulte'
        },
        'whats-missing': {
          body: 'Chiddu manca inie pro dè [goal] fatu? Nómena sos lacunos in sa evidénzia, in sos testes, in sa documentatzione e in su trattamentu de sos errores, cadaunu a parte.',
          title: 'Chiddu manca ancora'
        },
        'decision-record': {
          body: "Scrie un registru de decisiones curtu pro [decision]: contestu, opzioniunas cunsideradas, scelta, consequéntzias e chiddu l'converteria.",
          title: 'Scrie un registru de decisiones'
        },
        'second-opinion': {
          body: 'Agi comu unu revisore escépticu de [plan or code]. Inue apustares custu siat a bruttare primu, e custu est su guardu prus baratu contra de iddu?',
          title: 'Obtén una segunda opinión'
        },
        'plan-my-day': {
          body: 'Ordina su traballu ancora apertu de custu progetu pro impattu e piglia sas tres cosas chi depessu fàghere oe, cun sa rason de cada una.',
          title: 'Planifica sa mea dies'
        },
        'summarize-thread': {
          body: 'Resume custu cunversu: decisiones fattas, preguntas abertas e chiddu happenet a pustis. Manteneilu suta de 150 parolas.',
          title: 'Resume custu filu'
        },
        'draft-reply': {
          body: 'Prepara una risposta a [message] in sa mea boche: curta, fattuale, senza pì. Nómena sa cosa una chi manca ancora de issos.',
          title: 'Prepara una risposta'
        },
        checklist: {
          body: 'Converte [goal] in una lista de còmpidos ordinada cun unu passu de verificatzione pro cada elementu, pro chi niente siat marcadu fatu senza evidénzia.',
          title: 'Converte custu in una lista de còmpidos'
        },
        'meeting-notes': {
          body: 'Converte custas notas in còmpidos de azione cun responsabile e passu uguiente, e a pustis elenca chiddu chi est ancora indezisu.',
          title: 'Notas in aziones'
        },
        'resume-work': {
          body: 'Leghe su statu atual de custu progetu e dimmi inie esattamentu inue semus zastados, chiddu est verificadu e su passu uguiente unicu.',
          title: 'Resume inue semus zastados'
        },
        'find-open-todos': {
          body: 'Busca in custu progetu TODO, FIXME e camins de còdigus a mezu fintziados, e a pustis ordina los pro riscu si los lassias in pace.',
          title: 'Trova sos finales aperti'
        },
        'recap-session': {
          body: "Fà unu ricapitulu de s'última sesione subra [topic]: chiddu est cambiadu in discu, chiddu est stàidu solo fattu a parolu e chiddu est ancora da dimostrare.",
          title: "Fà unu ricapitulu de s'última sesione"
        },
        'catch-up-changes': {
          body: 'Dimmi chiddu est cambiadu in custu repositoriu de [date or commit] e separa sos càmbios de cumpurtamentu de sa refactoritzatzione e de sa formattatzione.',
          title: 'Cattare a sos cambiamenti'
        },
        'restore-context': {
          body: 'Rebuildi mi contextu per [task] de sa repo e de sa notari: qué fa, coméntestu e dove si rompe di solito.',
          title: 'Restore mi contextu'
        },
        'code-review': {
          body: 'Revísi sa cambiamenti attuali per regressos, casi caíde e teste mancanti. Reporta os resultas per severitá, con o fiche e a línia.',
          title: 'Revisión de codi'
        },
        'implementation-plan': {
          body: "Scríbi un planu d'implementación curt abans de toccare codi: fiche, orde de cambis, riscos, e com cada pas é verificáu.",
          title: "Planu d'implementación"
        },
        'explain-this': {
          body: "Explica com funziona e indícami os fiche chiave: punto d'entrada, fluxu de datos, e a part non obvia.",
          title: 'Explica codi'
        },
        'write-tests': {
          body: 'Scríbi teste chi mancan a ista cambiamento, incluíndu unu che falla avant de fixare. Eseguili e mostra o outu.',
          title: 'Scríbi teste mancați'
        },
        'find-bug': {
          body: "Trova per qué [sintomma] accade. Forma un'ipotesi a un temps, prova o ammazza cuns medichis, e sópoi poi cambia codi.",
          title: 'Trova a buggía'
        },
        'tighten-diff': {
          body: "Ridu cchiù a diff chistu cambiamento ch'e risolve o problema. Liscia o cosa ti lasceri fora e per qué.",
          title: 'Mantén a diff curt'
        },
        'scaffold-feature': {
          body: "Scafòldi [feature] de fin a fin: modelu de datos, punto d'entrada, teste e documenta. Nomi o fiche chi crei.",
          title: 'Scafòldi una feature'
        },
        'write-readme': {
          body: 'Scríbi un README pro ista progettu: qué fa, coméntestu a runnare, coméntestu a verificare chi funziona, e os lìmits chi sappia.',
          title: 'Scríbi un README'
        },
        'api-endpoint': {
          body: "Addi un endpoint pro [resource]: route, validation, casi d'errore e un test per cada casu. Segui os patróns chi esistén.",
          title: 'Addi un endpoint'
        },
        'ui-component': {
          body: 'Buildi [component] cun ista primitives esistén: states pro loading, empty, error e full, plus accessu de tecladu.',
          title: 'Buildi un componentu UI'
        },
        'sample-data': {
          body: "Genera datos de mostra realisti pro [entity]: 20 file che esponen os casos límite ch'e deve sopravvivere a ista UI.",
          title: 'Genera datos de mostra'
        },
        'rename-across': {
          body: 'Rinomina [old name] in [new name] in cadae tzetu de su usu, includende sos test, sa documentatzione e sa configuratzione. Amostra sa lista antes de modificare.',
          title: 'Rinomina in totu su còdeice'
        },
        'extract-function': {
          body: 'Extrae [block] in una funzione nominada cun unu test. Mantene su comportamentu identicu e dimonstra per chi su nomenu est giustu.',
          title: 'Extrae una funzione'
        },
        'migrate-api': {
          body: 'Migra [call site] a [new API]. Elencu cada diferentzia de comportamentu e coperrit una cun unu test.',
          title: 'Migra a sa nova API'
        },
        'update-deps': {
          body: "Actualiza [dependency] a sa versione compatibile prena più recente, fura sos controllos, e dimonstra sas cosas chi sunt rutadas cun su diff chi l'at fixada.",
          title: 'Actualiza sas dependéntzias'
        },
        'format-pass': {
          body: 'Fura su formatatore in [path] comente unu commit separatu, pro chi su mudatzione vera chi venit siat leghjibile. Dimonstra chi su diff est solo de formatatzione.',
          title: 'Passu solo de formatatzione'
        },
        'tour-codebase': {
          body: 'Fatzmi unu turu de letura de custu còdeice: sos cinque archivos chi isplicant su prus de elu, in su ordine giustu, cun una frase cadaunu.',
          title: 'Fatzi unu turu de su còdeice'
        },
        'teach-concept': {
          body: 'Insegna mi [concept] partende da sas cosa chi so già de [related thing], cun unu esempiu resoltu e una trappula.',
          title: 'Insegna mi su cuncettu'
        },
        'trace-dataflow': {
          body: "Segui [value] da ind'e cussu intrat in su sistema a ind'e cussu est memorizadu e renderizadu. Nòmina cada passu cun su archivo e sa funzione.",
          title: 'Segui su flussu de sos datos'
        },
        'quiz-me': {
          body: 'Fatzmi unu quiz in [topic] cun cinco domandas chi devenint prì difecili, e po cospetta mi sas chi fallu.',
          title: 'Fatzmi unu quiz'
        },
        'reading-list': {
          body: 'Fatzmi una lista de letura curtia in [topic]: primu sas fontes primàrias, e pro cadauna sas cosa chi rispondet e sas chi no.',
          title: 'Prepara una lista de letura'
        },
        'profile-hotpath': {
          body: 'Profila [path or function] e nòmina sos tres custos prì mannos cun nùmerus. No mudare nudda finché sa misuratzione no est repetida.',
          title: 'Profila su passu calente'
        },
        'reduce-tokens': {
          body: 'Ridù su costu de tokens de [prompt or request] a sa metade chene perdere sas partes chi mudant sa risposta. Amostra su prima e su dopu.',
          title: 'Ridù su costu de tokens'
        },
        'cache-plan': {
          body: 'Disena sa cache de [call]: sa chave, sa invalidatzione, su rischiu de vetustumèntu e su test chi dimonstra chi no si pò leghere una dati vetusta.',
          title: 'Agiungi una cache'
        },
        'query-tuning': {
          body: 'Rendi [query] più rapida e mostra su plan prima e dopo. Se su plan non cambiat, dillo e fermati.',
          title: 'Ottimiza sa query'
        },
        'bundle-size': {
          body: 'Spiega cosa ha fatto crèscere [bundle] de [size] e rimuovilo senza cambiare su comportamentu. Dimostra sa differenza de dimensione.',
          title: 'Riduci su bundle'
        },
        'set-tone': {
          body: 'Da custu momentu in poi rispondi in [tone, e.g. blunt and short]. Manteni su còdigu e sos commit in inglese.',
          title: 'Imposta su tonu'
        },
        'set-format': {
          body: 'Rispondi primu cun su resultadu, poi cun custu massimu tres linies de supportu. Semu preambolu, semu riassuntu a sa fine.',
          title: 'Imposta su formatu de sa risposta'
        },
        'define-boundaries': {
          body: 'Rimanere custas regulas pro custu progettu: semper [fai custu], mai [fai custu]. Aplicalas senza domandare a novu.',
          title: 'Defini custu e custu no'
        },
        'remember-context': {
          body: 'Custodia custu comu contestu durabile: [fact]. Usalo in sessiones futuras senza domandare.',
          title: 'Rimanere custu contestu'
        },
        'explain-my-style': {
          body: 'Lìgi sos meus ùltimos messajos e descrivi su meu modu de traballare in cincu puntos, poi dimmi cosa dies cambiare pro adattare.',
          title: 'Lìgi su meu stile'
        },
        'release-checklist': {
          body: 'Scrivi sa checklist de release pro [version]: cosa est verificadu, cosa partit, cosa est annunziadu, e su trigger de rollback.',
          title: 'Checklist de release'
        },
        'migration-plan': {
          body: 'Scrivi su plan de migratzione pro [change]: ordine de sos passos, cosa curret duas burtzes in seguridade, e comente verificare cada etapa.',
          title: 'Plan de migratzione'
        },
        'test-plan': {
          body: 'Scrivi su plan de test pro [feature]: sos casos chi contant, unu test pro cada unu, e quale scriverias primu.',
          title: 'Plan de test'
        },
        'risk-register': {
          body: 'Lista sos riscos de [plan] cun probabilidade, impactu e su segnale primu più economicu pro cada unu.',
          title: 'Registru de riscos'
        },
        'rollback-plan': {
          body: 'Scrivi su plan de rollback pro [change]: passos esattos a retrocedere, cale dato detet essere conservadu, e comente dimostrare chi su rollback ha funzionadu.',
          title: 'Plan de rollback'
        },
        'debug-repro': {
          body: 'Crea sa repra minimma de [bug] e ammustra chi fallat. Nulla correzione in antis de chi sa repra siat fidedda.',
          title: 'Crea sa repra'
        },
        'read-stacktrace': {
          body: 'Lei custu stack trace, nomina su primu frame chi est nostru, e di sas nois in sas nois in custu momentu.',
          title: 'Lei su stack trace'
        },
        'flaky-test': {
          body: "Iscuberchi pro ite [test] est inestable: est tempus, istadu cumpartidu o s'ambiente? Reporta sas evidenzias, poi corregi sa causa.",
          title: 'Domina unu test inestable'
        },
        'env-diff': {
          body: "Compara s'ambiente inue [thing] funzionat cun chellu inue fallat: versions, paths, variables d'ambiente, permessus.",
          title: 'Compara ambientes'
        },
        'recover-state': {
          body: 'Custu istadu est rutzu: [sintoma]. Determinai sas cosas chi sunt ancora intretas, fedi una copia di seguretat, poi repara a passu unu a unu, cadaunu verificabile.',
          title: 'Recupera unu istadu rutzu'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agentes',
    running: 'In esecutione',
    stop: 'Arresta',
    dismiss: 'Iscarta',
    coding: {
      title: 'Arbore de traballu',
      noBranch: 'Nissuna rames',
      detached: 'Detachadu',
      clean: 'Pulisci',
      changed: count => `${count} cambiadu`,
      ahead: count => `${count} in antis`,
      behind: count => `${count} in palas`,
      review: 'Revisione',
      close: 'Chiusura',
      openChanges: 'Aberta cambi',
      openFile: 'Aberta file',
      stage: 'Stadi',
      unstage: 'Desstadi',
      stageAll: 'Stadi totu',
      viewAsTree: 'Vedi comu arbolu',
      viewAsList: 'Vedi comu lista',
      revert: 'Reverti',
      revertAll: 'Reverti totu',
      revertConfirm: 'Scarta cambi a custu file e torna a su statu commitadu? Isto non si podet annullare.',
      revertAllConfirm: 'Scarta totu i cambi e torna a su statu commitadu de is files? Isto non si podet annullare.',
      staged: 'Stadi',
      noChanges: 'Nissunu cambi',
      notRepo: 'Non est un repositoriu git',
      noDiff: 'Nissuna diff a mostrare',
      scopeUncommitted: 'Non commitadu',
      scopeBranch: 'Ramidu',
      scopeLastTurn: 'Ultimu turnu',
      commit: 'Cunfirma',
      commitAndPush: 'Cummit & Push',
      commitPlaceholder: 'Messàgiu (⌘↵ pro commit)',
      generateCommitMessage: 'Genera su messàgiu de commit',
      stopGenerating: 'Ferma su generamentu',
      createPr: 'Crea PR',
      openPr: 'Abera PR',
      ghMissing: 'Installa sa GitHub CLI (gh) e intra pro abèrrere PR',
      agentShip: 'Pedi a OpenAmer de abèrrere PR',
      agentShipPrompt:
        'Ripassa is cambios atuales, faghe commit cun unu messàgiu conventional-commit craru, faghe push de sa branch e abera una pull request.',
      newBranch: 'Branch noa',
      branchOffFrom: base => `Branch noa dae ${base}`,
      switchTo: branch => `Passa a ${branch}`,
      switchFailed: branch => `Non si podet passare a ${branch}`,
      worktrees: 'Arbores de traballu'
    },
    background: count => `${count} Fundu`,
    subagents: count => `${count} Suta-agente${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Compiti ${done}/${total}`,
    exit: code => `esci de ${code}`
  },
  shell: {
    gatewayMenu: {
      checkingInference: "Verificà s'inferenzia",
      disconnected: 'Disconnessu',
      openSystem: 'Aperi su pannellu de su sistema',
      recentActivity: 'Atividità recente',
      viewAllLogs: 'Vide totus sos registos →',
      messagingPlatforms: 'Plattformas de messaggetaria',
      gateway: 'Passadore',
      connected: 'Connessu',
      connecting: 'Connettendo',
      offline: 'Foras de lìnia',
      inferenceReady: 'Inferèntzia pronta',
      inferenceNotReady: 'Inferèntzia non pronta',
      connection: label => `Connessione: ${label}`
    },
    approvalMode: {
      title: 'Modu de approvazione',
      manual: 'Manuale',
      manualDescription: 'Dimanda in antis de sos actes chi pigheint approvazione',
      smart: 'Intelligente',
      smartDescription: "Valuta automaticamente sos actes e dimanda s'essere necessariu",
      offDescription: "Esegui senza messaxes d'approvazione",
      ariaLabel: mode => `Moda de approvatzione: ${mode}`,
      off: 'Ispertu'
    },
    statusbar: {
      unknown: 'Isconnessu',
      restart: 'Ripristi',
      update: 'Actualiza',
      updateInProgress: 'Actualizatzione in cursu',
      closeCommandCenter: 'Serra su Command Center',
      openCommandCenter: 'Aperi su Command Center',
      showTerminal: 'Mustra su terminal',
      hideTerminal: 'Cubertza su terminal',
      gateway: 'Porta',
      gatewayReady: 'Prontu',
      gatewayNeedsSetup: 'Cridet configurazione',
      gatewayChecking: 'Verificà',
      gatewayConnecting: 'Connectà',
      gatewayOffline: 'Fora de linea',
      gatewayRestarting: 'Ripristiz…',
      gatewayTitle: "Statu de su gateway d'inferenzia OpenAmer",
      agents: 'Agentes',
      closeAgents: 'Serra sos agentes',
      openAgents: 'Aperi sos agentes',
      openCron: 'Aperi sos cron',
      webhooks: 'Rius de web',
      openWebhooks: 'Aperi sos rius de web',
      starmap: 'Grafu de sa memòria',
      openStarmap: 'Aperi su grafu de sa memòria',
      turnRunning: 'In esecutzione',
      currentTurnElapsed: 'Tempus trascurrivu de su turnu',
      commitsBehind: (count, branch) => `${count} cunfirma${count === 1 ? '' : 's'} a segus de ${branch}`,
      desktopVersion: version => `OpenAmer Iscrivania v${version}`,
      backendVersion: version => `Parte de segus v${version}`,
      clientLabel: version => `cliente v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Remotu: ${host}`,
      connectionCloud: host => `Nube: ${host}`,
      connectionCloudTooltip: host => `Connessu a OpenAmer Cloud a ${host} · clicca pro manidgare`,
      connectionSshTooltip: host => `Connessu via SSH a ${host} · clicca pro manidgare`,
      connectionRemoteTooltip: host => `Connessu a su backend remotu ${host} · clicca pro manidgare`,
      backendLabel: version => `servidore v${version}`,
      commit: sha => `cunfirma ${sha}`,
      branch: branch => `ramu ${branch}`,
      subagents: count => `${count} suta-agente${count === 1 ? '' : 's'}`,
      failed: count => `${count} fallidu`,
      running: count => `${count} in esecutione`,
      cron: 'Cron',
      contextUsage: 'Usu de su contestu',
      contextUsagePanel: {
        categories: {
          conversation: 'Conversatzione',
          mcp: 'MCP',
          memory: 'Memòria',
          rules: 'Regulas',
          skills: 'Abbilidades',
          subagent_definitions: 'Definiduras de sos subagentes',
          system_prompt: 'Prompt de sistema',
          tool_definitions: 'Definiduras de sos istrumentos'
        },
        empty: 'Galu no bi sunt datos de su contestu',
        loading: 'Carrighende su detallu…',
        percentFull: percent => `${percent}% Pienu`,
        title: 'Impreu de su cuntestu',
        tokenSummary: (used, max) => `${used} / ${max} Tokenes`
      },
      openContextUsage: "Aberi su detallu de s'impreu de su cuntestu",
      session: 'Sessione',
      runtimeSessionElapsed: 'Tempus passadu de sa sessione',
      yoloOn:
        'YOLO ativu — aprovat automaticamente cumandos perigulosos. Clicca pro ddu disativare. Shift+clic ddu cambiat in totu su programma.',
      yoloOff:
        'YOLO disativu — clicca pro aprovare automaticamente cumandos perigulosos. Shift+clic ddu cambiat in totu su programma.',
      modelNone: 'nudda',
      noModel: 'perunu modellu',
      switchModel: 'Cambia modellu',
      openModelPicker: 'Aberi sa lista de sos modellos',
      modelPinned: 'fissadu dae tue; sas tzarras noas impreant custu in logu de su predefinidu de sas Cunfiguratziones',
      modelTitle: (provider, model) => `Modellu · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'Controles de sa finestra',
    paneControls: 'Controles de su pannu',
    appControls: "Controles de l'app",
    modelMenu: {
      search: 'Cherca modellos',
      noModels: 'Nenun modellu trobadu',
      editModels: 'Èdita Modellos…',
      refreshModels: 'Atualiza Modellos',
      fast: 'Ràpidu'
    },
    modelOptions: {
      noOptions: 'Nenuna opzione pro custu modellu',
      options: 'Optziones',
      thinking: 'Pensando',
      fast: 'Ràpidu',
      effort: 'Isforzu',
      minimal: 'Minimu',
      low: 'Bàssu',
      medium: 'Mediu',
      high: 'Altu',
      xhigh: 'Estrèmu Altu',
      max: 'Màssimu',
      ultra: 'Ultra',
      updateFailed: "L'atualizatzione de l'opzione de su modellu est fallida",
      fastFailed: "L'atualizatzione de sa moda ràpida est fallida"
    }
  },
  rightSidebar: {
    emptyTitle: 'Vidu',
    emptyBody: 'Questa cartella est vacu.',
    treeErrorTitle: 'Errore de s’arbore',
    treeErrorBody: 'L’arbore de is file ha inccontratu unu errore durante sa representatzione de custa cartella.',
    tryAgain: 'Torra a tentare',
    loadingTree: 'Carregamentu de s’arbore de is file',
    loadingFiles: 'Carregamentu de is file',
    terminalHide: 'Cointza su terminale',
    terminalsAria: 'Terminali',
    terminalNew: 'Terminale nou',
    terminalCloseOthers: 'Serra-i alterus',
    terminalCloseAll: 'Serra tot',
    addToChat: 'Agiunta a sa chat',
    collapseAll: 'Istràngia totu is cartellas',
    previewUnavailable: 'Antiprima non disponìbile',
    noProjectTitle: 'Perunu progetu',
    noProjectBody: 'Aberi unu progetu pro navigare is archivos suos e revisionare is cambiamentos.',
    noProjectOpen: 'Perunu progetu aberriu',
    noDiffs: 'Perunas diferèntzias',
    unreadableTitle: 'Non legìbile',
    aria: 'Barra laterale destra',
    panelsAria: 'Pannellos de sa barra laterale destra',
    files: 'Sistema de archivios',
    terminal: 'Terminale',
    noFolderSelected: 'Peruna cartella seberada',
    changeCwdTitle: 'Càmbia sa cartella de traballu',
    remotePickerTitle: 'Sèbera cartella remota',
    remotePickerDescription: 'Nàviga in sas cartellas de su servidore connessu.',
    remotePickerSelect: 'Sèbera cartella',
    folderTip: cwd => `${cwd} — clicca pro mudare cartella`,
    openFolder: 'Aperi sa cartella',
    refreshTree: "Agiorna s'arbore",
    couldNotPreview: path => `Impossìdere visualizare ${path}`,
    unreadableBody: error => `Impossìdere legere custa cartella (${error}).`
  },
  preview: {
    tab: 'Antividu',
    closeOthers: 'Serra-i alterus',
    closeToRight: 'Serra a sa destra',
    closeAll: 'Serra tot',
    closePane: 'Serra su pannellu de l’antividu',
    loading: 'Carregamentu de l’antividu',
    unavailable: 'Antividu non disponibile',
    opening: 'Apertura...',
    hide: 'Cointza',
    openPreview: 'Abre l’antividu',
    openInBrowser: 'Abre in su navigadore',
    linkHint: 'Clic cun ⌘/Ctrl pro su pannellu de l’antividu',
    sourceLineTitle: 'Clic pro seletzionare · clic cun Shift pro estendere · traga a s’area de compositzione',
    source: 'FONTES',
    renderedPreview: 'ANTIVIDU',
    diff: 'DIFERENZA',
    unknownSize: 'dimensione disconhechida',
    binaryTitle: 'Issu parret unu file binariu',
    largeTitle: 'Custu file est grandi',
    previewAnyway: 'Shows l’antividu comente si',
    truncated: 'Impidet su primu 512 KB.',
    noInlineTitle: 'Nissun antividu in linea',
    edit: 'Modifica',
    editing: 'In modificatione',
    unsavedChanges: 'Modificationes non sarvadas',
    diskChangedTitle: 'Su file est cangiadu in su discu',
    diskChangedBody:
      'Custu file est cangiadu desde chi l’has apertu. Substituescilu cun sa tua versione, odroppa is tue modificationes e torra a caricare?',
    overwrite: 'Subraiscriere',
    discardReload: 'Iscarta & ricàrriga',
    console: {
      deselect: "Desseleziona s'elementu",
      select: "Selezziona s'elementu",
      copyFailed: "Non si podet copiare s'output de sa consola",
      copyEntry: 'Còpia custu elementu',
      sendEntry: 'Invia custu elementu a su chat',
      resize: "Ridimensiona sa consola de s'antiprima",
      title: "Consola de s'antiprima",
      sendToChat: 'Invia a su chat',
      copySelected: 'Còpia su selezionadu in is appuntos',
      copyAll: 'Còpia totu in is appuntos',
      copy: 'Còpia',
      clear: 'Isbùida',
      empty: 'Ancora perunu messàgiu in sa consola.',
      promptHeader: "Consola de s'antiprima:",
      sentTitle: 'Inviadu a su chat',
      messages: count => `${count} messagios de sa console`,
      selected: count => `${count} sceziunu`,
      sentMessage: count => `${count} entradas de log ${count === 1 ? 'y' : 'ies'} agradias a su compositor`
    },
    web: {
      appFailedToBoot: "S'app de s'antiprima non at pòtidu aviare.",
      serverNotFound: 'Serbidore non agatadu',
      failedToLoad: "S'antiprima non at pòtidu carrigare",
      tryAgain: 'Torra a proare',
      restarting: 'OpenAmer est torrende a aviare...',
      askRestart: 'Pedi a OpenAmer de torrare a aviare su serbidore',
      restartingTitle: "Torrende a aviare su serbidore de s'antiprima",
      restartingMessage:
        "OpenAmer est traballende in segundu pianu. Guarda sa consola de s'antiprima pro su progressu.",
      restartFailed: 'Su torrare a aviare su serbidore est fallidu',
      hideConsole: "Cua sa consola de s'antiprima",
      showConsole: "Mustra sa consola de s'antiprima",
      hideDevTools: "Cua is DevTools de s'antiprima",
      openDevTools: "Aberi is DevTools de s'antiprima",
      unknownError: 'Errore disconnotu',
      restartedTitle: "Serbidore de s'antiprima torradu a aviare",
      reloadingNow: "Torrende a carrigare s'antiprima como.",
      lookingRestart: taskId => `OpenAmer est chirchende unu serbidore de anteprima de torrare a aviare (${taskId})`,
      startRestartFailed: message => `Non si podet aviare sa torrada a aviare de su serbidore: ${message}`,
      finishedRestarting: message =>
        `OpenAmer at acabau de torrare a aviare su serbidore de anteprima${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Sa torrada a aviare de su serbidore est fallida: ${message}`,
      restartFailedTitle: "Sa torrada a aviare de s'anteprima est fallida",
      restartFailedMessage: 'OpenAmer non at pòtidu torrare a aviare su serbidore.',
      stillWorking:
        'OpenAmer est galu traballende, ma non est arribau galu perunu resurtadu de sa torrada a aviare. Su cumandu de su serbidore podet èssere in esecutzione in primu pianu.',
      workspaceReloading: "S'ispàtziu de traballu est cambiau, torrende a carrigare s'anteprima",
      fileChanged: url => `Su documentu est cambiau, torrende a carrigare s'anteprima: ${url}`,
      filesChanged: (count, url) => `${count} modìficas de documentos, torrende a carrigare s'anteprima: ${url}`,
      watchFailed: message => `Non si podet controllare su documentu de anteprima: ${message}`,
      moduleMimeDescription:
        "Is iscrittos de mòdulu benint servidos cun su tipu MIME isballiadu. Custu normalmente cheret nàrrere chi unu serbidore de documentos istàticos est servende un'aplicatzione Vite/React imbetze de su serbidore de isvilupu de su progetu.",
      loadFailedConsole: (code, message) => `Càrriga fallida${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'No si podet arribare a sa pàgina de anteprima.',
      openTarget: url => `Aperi ${url}`,
      fallbackTitle: 'Anteprima'
    },
    closeTab: label => `Serra ${label}`,
    binaryBody: label => `Visualizare ${label} podet mustrare testu illegibile.`,
    largeBody: (label, size) => `${label} est ${size}. OpenAmer ammustretet s'primu 512 KB.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} podet ancora èntrare comu contestu.`,
    saveFailed: message => `Impossìdere salvare: ${message}`
  },
  assistant: {
    tool: {
      titles: {
        session_search_recall: {
          done: 'Cronologia de sesiones chirchadas',
          pending: 'Chirchendu cronologia de sesiones',
          pendingAction: 'Chirchendu'
        },
        terminal: {
          done: 'Comandu esjestidu',
          pending: 'Comandu in execuzzione',
          pendingAction: 'In execuzzione'
        },
        todo: {
          done: 'Furas atualizadas',
          pending: 'Actualizende furas',
          pendingAction: 'Actualizende'
        },
        vision_analyze: {
          done: 'Immagine analizzada',
          pending: 'Analizende immagine',
          pendingAction: 'Analizende'
        },
        web_extract: {
          done: 'Pagu web leghida',
          pending: 'Leghende pagu web',
          pendingAction: 'Leghende'
        },
        web_search: {
          done: 'Web chirchada',
          pending: 'Chirchendu in su web',
          pendingAction: 'Chirchendu'
        },
        write_file: {
          done: 'File modificadu',
          pending: 'Modificande file',
          pendingAction: 'Modificande'
        },
        browser_fill: {
          pendingAction: 'Impletamentu',
          done: 'Campu de furmulario compiladu',
          pending: 'Compilazione de unu campu de furmulario'
        },
        browser_navigate: {
          done: 'Pagina abierta',
          pending: 'Apertura de pagina',
          pendingAction: 'Apertura'
        },
        browser_snapshot: {
          done: 'Snapshot de pagina capturadu',
          pending: 'Capturandu snapshot de pagina',
          pendingAction: 'Capturandu'
        },
        browser_take_screenshot: {
          done: 'Screenshot capturadu',
          pending: 'Capturandu screenshot',
          pendingAction: 'Capturandu'
        },
        browser_type: {
          done: 'Digitadu in pagina',
          pending: 'Digitande in pagina',
          pendingAction: 'Digitandu'
        },
        clarify: {
          done: 'Domandà fintzada',
          pending: 'Fintendu sa domandà',
          pendingAction: 'Fintendu'
        },
        cronjob: {
          done: 'Travagliu cron',
          pending: 'Programandu travagliu cron',
          pendingAction: 'Programandu'
        },
        edit_file: {
          done: 'File editadu',
          pending: 'Editande file',
          pendingAction: 'Editandu'
        },
        execute_code: {
          done: 'Codici esecutadu',
          pending: 'Scriptere',
          pendingAction: 'Scriptere'
        },
        image_generate: {
          done: 'Immagine generadu',
          pending: 'Generande immagine',
          pendingAction: 'Generandu'
        },
        list_files: {
          done: 'File listados',
          pending: 'Listando file',
          pendingAction: 'Listandu'
        },
        patch: {
          done: 'File patchadu',
          pending: 'Patchande file',
          pendingAction: 'Patchandu'
        },
        read_file: {
          done: 'File letidu',
          pending: 'Letende file',
          pendingAction: 'Letende'
        },
        search_files: {
          done: 'File cercados',
          pending: 'Cercando file',
          pendingAction: 'Cercande'
        },
        browser_click: {
          done: 'Elementu de pàgina cliccadu',
          pending: 'Cliccamentu de unu elementu de pàgina',
          pendingAction: 'Cliccamentu'
        }
      },
      code: 'Còdighe',
      copyCode: 'Còpia còdighe',
      renderingImage: "Rendende s'immàgine",
      copyOutput: 'Còpia essida',
      copyCommand: 'Còpia cumandu',
      copyContent: 'Còpia cuntenutu',
      copyUrl: 'Còpia URL',
      copyResults: 'Còpia resurtados',
      copyQuery: 'Còpia chèrida',
      copyFile: 'Còpia archìviu',
      copyPath: 'Còpia percursu',
      outputAlt: 'Essida istrumentu',
      rawResponse: 'Resposta cruda',
      copyActivity: 'Copiare atividità',
      recoveredOne: 'Ripristinatu dopu 1 passu fallidu',
      recoveredMany: count => `Ripristinatu dopu ${count} passus fallidos`,
      failedOne: '1 passu fallidu',
      failedMany: count => `${count} passos fallidos`,
      statusRunning: 'In esecuzione',
      statusError: 'Errore',
      statusRecovered: 'Ripristinatu',
      statusDone: 'Finitu',
      actions: {
        read: 'Letsì',
        reading: 'Leghende',
        opened: 'Apertu',
        opening: 'Abertura',
        failedToOpen: 'Fallit a aprire',
        searched: 'Chercatu',
        searching: 'Chercata',
        ran: 'Executadu',
        running: 'In esecuzione',
        ranCode: 'Codighi executadu',
        runningCode: 'Scrittura de codighi'
      },
      prefixes: {
        browser: 'Navigador',
        web: 'Rete'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `In esecuzione ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `In esecuzione ${action.toLowerCase()}`
      }
    },
    thread: {
      loadingSession: 'Carrighende sa sessione',
      showEarlier: 'Ammustra messàgios de innantis',
      loadingResponse: 'OpenAmer est carrighende una risposta',
      thinking: 'Pensende',
      copy: 'Còpia',
      refresh: 'Annoa',
      moreActions: 'Prus atziones',
      branchNewChat: 'Ramu in tzata noa',
      dismissError: "Iscarta s'errore",
      readAloudFailed: 'Lèghere in boghe faddidu',
      preparingAudio: "Apprestende s'àudiu...",
      stopReading: 'Firma sa leghidura',
      readAloud: 'Lèghe in boghe',
      editMessage: 'Modìfica su messàgiu',
      expandMessage: 'Ismànnia su messàgiu',
      scrollToBottom: 'Iscòrri a su fundu',
      stop: 'Firma',
      restorePrevious: 'Riprìstina su puntu de controllu pretzedente',
      restoreCheckpoint: 'Riprìstina su puntu de controllu',
      restoreFromHere: 'Riprìstina su puntu de controllu — torra a esecutare da custu invitu',
      restoreTitle: 'Riprìstina a custu puntu de controllu?',
      restoreBody:
        "Totu su chi sighit custu invitu est bogadu dae sa conversatzione, e s'invitu torrat a esecutare da inoghe.",
      restoreConfirm: 'Riprìstina & torra a esecutare',
      restoreNext: 'Riprìstina su puntu de controllu imbeniente',
      goForward: 'Bae in antis',
      sendEdited: 'Imbia su messàgiu modificadu',
      attachingFile: 'Allighende...',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Oe, ${time}`,
      yesterday: time => `Eris, ${time}`
    },
    approval: {
      gatewayDisconnected: 'Sa porta de intrada de OpenAmer no est collegada',
      sendFailed: "No s'est pòtidu imbiare sa risposta de aprobatzione",
      run: 'Esecuta',
      command: 'Cumandu',
      moreOptions: 'Prus opsiones de aprobatzione',
      allowSession: 'Permite custa sessione',
      alwaysAllowMenu: 'Permite semper...',
      jumpToApproval: 'Aprobatzione netzessària',
      reject: 'Refuda',
      alwaysTitle: 'Permite semper custu cumandu?',
      alwaysAllow: 'Permite semper',
      alwaysDescription: pattern =>
        `Custu agiunghet su modellu “${pattern}” a sa lista de permessos permanentes (~/.openamer/config.yaml). OpenAmer non at a torrare a preguntare pro cumandos che custu — in custa sessione o in una futura.`
    },
    clarify: {
      notReady: 'Sa rechesta de crarimentu no est galu pronta',
      gatewayDisconnected: 'Sa porta de intrada de OpenAmer no est collegada',
      sendFailed: 'Non si podet imbiare sa risposta de clarimentu',
      loadingQuestion: 'Carghende sa domanda…',
      other: 'Àteru (iscrie sa risposta tua)',
      placeholder: 'Iscrie sa risposta tua…',
      skip: 'Sarta',
      skipped: 'Sartadu',
      continueLabel: 'Sighi',
      lateAnswer: (question, choice) => `In risposta a: "${question}" — sa risposta mia: ${choice}`,
      lateAnswerTip: 'Iscrie custa risposta comente messàgiu de sighida',
      lateAnswerHint:
        "Custa pregunta no est prus isetende. Sèbera un'opzione pro dda iscriere comente messàgiu de sighida."
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway non est connectadu',
    sudoSendFailed: 'No si potet inviare sa password sudo',
    secretSendFailed: 'No si potet inviare su segretu',
    sudoTitle: 'Password de amministratore',
    sudoDesc:
      'OpenAmer pighet sa password sudo tuo pro essecutare unu comandu privilegiau. Inviat sulu a tuu agent local.',
    sudoPlaceholder: 'Password sudo',
    secretTitle: 'Segretu necessariu',
    secretDesc: 'OpenAmer pighet una credenziale pro continuare.',
    secretPlaceholder: 'Valor de su segretu'
  },
  desktop: {
    audioReadFailed: 'No si potet leghere s’audio registratu',
    sessionUnavailable: 'Sessione non disponibile',
    createSessionFailed: 'No si potet creare una sessione nova',
    promptFailed: 'Prompt fallidu',
    providerCredentialRequired: 'Add a credential of a provider before sending your first message.',
    emptySlashCommand: 'Comandu slash vacu',
    desktopCommands: 'Comandos de desktop',
    yoloArmed: 'YOLO prontu pro custu chat',
    yoloOff: 'YOLO disactivadu',
    downloadImage: "Iscàrriga s'immàgine",
    savingImage: "Sarvende s'immàgine",
    imagePreviewFailed: "Anteprima de s'immàgine fallida",
    imageAttach: 'Allegà immàgine',
    imageWriteFailed: "No si podet iscriere s'immàgine in discu.",
    imageAttachFailed: "Allegada de s'immàgine fallida",
    attachImages: 'Allegà immàgines',
    clipboard: 'Appuntos',
    noClipboardImage: 'Nissuna immàgine in sos appuntos',
    clipboardPasteFailed: 'Incollamentu dae sos appuntos fallidu',
    dropFiles: 'Lassa fàiles',
    handoff: {
      pickPlatform: 'Sèbera una destinatzione',
      timedOut: 'Tempus iscadu a isetare su gateway. `openamer gateway` est in cursu?',
      success: platform => `Tramandadu a ${platform}. Torra a sighire inoghe cando boles.`,
      systemNote: platform => `↻ Tramandadu a ${platform} — torra a sighire inoghe cando boles.`,
      failed: error => `Tramandu fallidu: ${error}`
    },
    skillCommandsAvailable: count => `${count} cumandos de abilidade disponìbiles.`,
    warningLine: message => `avvisu: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} pro custa sessione`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: "No si po' alternare YOLO",
    profileStatus: current =>
      `Profilu: ${current}. Impiega /profile <name> o su selettore "Sessione nova" pro cumenzare una chat in unu aliu profilu.`,
    unknownProfile: 'Profilu disconhejutu',
    noProfileNamed: (target, available) => `Nissun profilu nominadu "${target}". Disponibles: ${available}`,
    newChatsProfile: name => `Sa chat nova usarà su profilu ${name}.`,
    setProfileFailed: 'Fallit a impostare su profilu',
    sttDisabled: 'Sa cunversione de parolla in testu est disabilitada in sa configurazione.',
    stopFailed: 'Fallit a firmare',
    regenerateFailed: 'Fallit a rigenerare',
    editFailed: 'Fallit a modificare',
    resumeFailed: 'Fallit a continuare',
    resumeStrandedTitle: "No si po' carricare sa sessione",
    resumeStrandedBody:
      'Sa connessione a sa sessione est fallita e i tentativi automaticos ant cedidu. Verifica chi su gateway est in esecuzione, epo torra a tentare.',
    resumeRetry: 'Torra a tentare',
    nothingToBranch: 'Nudda de ramificare',
    branchNeedsChat: 'Cumenza o continua una chat prima de ramificare sa chat.',
    sessionBusy: 'Sessione ocupada',
    branchStopCurrent: 'Firma su turnu atuale prima de ramificare sa chat.',
    branchNoText: 'Su messagge no tenet testu de sa quale ramificare.',
    branchTitle: n => `Bozza: Ramu #${n}`,
    branchFailed: 'Ramu fallidu',
    deleteFailed: 'Fallit a cancellare',
    archived: 'Archivadu',
    archiveFailed: 'Fallit a archiviare',
    cwdChangeFailed: 'Fallit a cambiare sa cartella de traballu',
    cwdStagedTitle: 'Cartella de traballu preparada',
    cwdStagedMessage:
      'Reinitzia su backend de desktop pro aplicare is cambiamentos de sa cartella de traballu a sa sessione ativa.',
    modelSwitchFailed: 'Fallit a cambiare de modellu',
    sessionExported: 'Sessione esportada',
    sessionExportFailed: 'Non si podet esportare sa sessione',
    imageSaved: 'Imagine sarvada',
    downloadStarted: 'Iscarrigamentu cumintzadu',
    restartToUseSaveImage: 'Reavvia OpenAmer Desktop pro impiegare Sarva imagine.',
    restartToSaveImages: 'Reavvia OpenAmer Desktop pro sarvare sas immàgines',
    imageDownloadFailed: "Iscarrigamentu de s'imagine fallidu",
    openImage: "Aberi s'imagine"
  },
  skills: {
    archive: 'Archìvia',
    skillArchivedTitle: 'Abilidade archiviada',
    skillArchivedMessage: 'Restaurabile cun openamer curator restore.',
    hub: {
      searchPlaceholder: "Chirca in s'hub de abilidades",
      search: 'Chirca',
      searching: 'Chirchende...',
      connectingHubs: 'Connettende a sos hub de abilidades...',
      connectedHubs: 'Hub connettidos:',
      featured: 'Abilidades in evidèntzia',
      landingHint:
        "Chirca in s'hub pro navigare sas abilidades installàbiles dae s'inditu oficiale, GitHub e fontes de comunidade.",
      noResults: "Peruna abilidade corrispondente agatada in s'hub.",
      installed: 'Installadas',
      install: 'Installa',
      installing: 'Installende...',
      uninstall: 'Disinstalla',
      uninstalling: 'Disinstallende...',
      updateAll: 'Agiorna installadas',
      updating: 'Agiornende...',
      preview: 'Anteprima',
      scan: 'Iscansiona',
      scanning: 'Iscansionende...',
      close: 'Serra',
      files: 'Archivos',
      noReadme: "Cust'abilidade non tenet anteprima de SKILL.md.",
      trust: {
        builtin: 'integratu',
        trusted: 'fidu',
        community: 'comunidade'
      },
      verdictSafe: 'Seguru',
      verdictCaution: 'Cautela',
      verdictDangerous: 'Perigulosu',
      policyAllow: 'Installatzione permìtida',
      policyAsk: 'Ripassa antis de installare',
      policyBlock: 'Installatzione blocada dae sa polìtica',
      noFindings: 'Perunu problema de seguridade agatadu.',
      updateStarted: 'Agiornende sas abilidades installadas...',
      actionFailed: "Atzione de s'abilidade fallida",
      actionLog: 'Registru de sas atziones',
      loadFailed: "Carrigamentu de s'hub de abilidades fallidu",
      previewFailed: "Anteprima de s'abilidade fallida",
      scanFailed: 'Iscansionamentu de seguridade fallidu',
      resultCount: (count, ms) => `${count} resurtadu${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tempus iscàdidu: ${sources}`,
      findings: count => `${count} resurtadu${count === 1 ? '' : 's'}`,
      installStarted: name => `Installende ${name}...`,
      uninstallStarted: name => `Disinstallende ${name}...`,
      searchFailed: 'Chirca in su tzentru faddida'
    },
    tabSkills: 'Abilidades',
    tabToolsets: 'Istrumentos',
    tabMcp: 'MCP',
    tabHub: 'Esplora su tzentru',
    all: 'Totu',
    searchSkills: 'Chirca abilidades...',
    searchToolsets: 'Chirca ainas...',
    refresh: 'Atualiza sas abilidades',
    refreshing: 'Atualizende sas abilidades',
    loading: 'Carrighende sas capacidades...',
    noSkillsTitle: 'Peruna abilidade agatada',
    noSkillsDesc: "Pròva una chirca prus ampla o un'àtera categoria.",
    noToolsetsTitle: 'Perunu grupu de ainas agatadu',
    noToolsetsDesc: 'Pròva una chirca prus ampla.',
    noDescription: 'Peruna descritzione.',
    configured: 'Cunfiguradu',
    needsKeys: 'Rechere craes',
    visionModelHint:
      'Sa visione impreat sa cunfiguratzione de su modellu ausiliàriu — su modellu chi pò elaborare imàgines si sèberat in cue, non pro ònnia fornitore inoghe.',
    visionModelLink: 'Sèbera su modellu de visione in Cunfiguratzione → Modellos',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} conjuntos de istrumentos abilitados`,
    configureToolset: label => `Cunfigura ${label}`,
    toggleToolset: label => `Ativa o disativa su con­juntu de istrumentos ${label}`,
    skillsLoadFailed: 'Impossìbile carrigare sas abilidades',
    toolsetsRefreshFailed: 'Impossìbile agiornare sos conjuntos de istrumentos',
    skillEnabled: 'Abilidade abilitada',
    skillDisabled: 'Abilidade disabilitada',
    toolsetEnabled: 'Conjuntu de istrumentos abilitadu',
    toolsetDisabled: 'Grupu de ainas disativadu',
    appliesToNewSessions: name => `${name} s'aplicat a sas sessiones noas.`,
    failedToUpdate: name => `Impossìbile atzornare ${name}`,
    sortMostUsed: 'Prus impreadas',
    sortAlpha: 'Da A a Z',
    sortMostUsedDesc: '↓ Prus impreadas',
    sortLeastUsedAsc: '↑ Prus pagu impreadas',
    enableAll: 'Ativa totu',
    disableAll: 'Disativa totu',
    disableUnused: 'Disativa sas ainas no impreadas',
    bulkUpdated: count => `Atzornadu ${count} ${count === 1 ? 'item' : 'items'} pro sas sessiones noas.`,
    bulkNoChange: 'Nudda de cambiare.',
    usageCount: count => `impreau ${count}×`,
    provenance: {
      agent: 'Imparadu',
      bundled: 'Integradu',
      hub: 'Tzentru'
    },
    emptyNoneFound: noun => `Perunu ${noun} agatadu`,
    emptyNothingMatches: query => `Nudda currispondet a “${query}”.`,
    emptyNoneAvailable: noun => `Ancora perunu ${noun} a disponimentu.`,
    changesApplyNewSessions: "Sas modìficas s'àplicant a sas sessiones noas.",
    skillUpdated: 'Capatzidade atualizada',
    edit: 'Modìfica',
    tabPlugins: 'Estensiones',
    searchPlugins: 'Cerca plugins...',
    pluginsCount: n => `${n} plugin`,
    pluginsEmptyTitle: 'No plugins agatados',
    pluginsEmptyDesc:
      'Installa unu dae un repo Git de sos deas — is plugins de agent restant inertes fintzas chi si abilitados.',
    pluginsNoMatch: 'Nissunu plugin correspundit a custu ricerca',
    pluginsLoadFailed: 'No podet carrigare plugins',
    pluginsInstall: 'Installa',
    pluginsInstallOk: name => `Plugin "${name}" instaladu`,
    pluginsInstallFailed: 'Instalatzione fallida',
    pluginsInstallPlaceholder: 'owner/repo o https://github.com/owner/repo',
    pluginsRescan: 'Rescanna',
    pluginsRescanFailed: 'Rescanna fallida',
    pluginsStatusDisabled: 'disabilitadu',
    pluginsStatusEnabled: 'abilitadu',
    pluginsSearchFailed: 'Cerca in GitHub fallida',
    pluginsDiscoverAction: query => `Cerca in GitHub pro "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} depòsitos etiquetados openamer-plugin pro "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Nissunu in GitHub pro "${query}" — sa ricerca at a agata sultis repositorios chi tenent su topic openamer-plugin, e sa ricerca non autenticada in GitHub est limitada de taxa. Installa un owner/repo precisu deas in su deas inoghe.`,
    pluginsStatusInactive: 'inattivu',
    pluginsToggleFailed: 'No podet cambià su statu de su plugin'
  },
  sidebar: {
    projects: {
      copyPath: 'Còpia su caminu',
      removeFromSidebar: 'Cua dae sa barra laterale',
      createFailed: 'Non si podet creare su progetu',
      staleBackend:
        'Agiorna su backend de OpenAmer pro creare progetos — su backend tuo est prus betzu de custa aplicatzione de desktop (Impostatziones → Agiornamentos → Backend).',
      deleteConfirm:
        'Custu bogat su progetu sarvadu dae OpenAmer. Sos archivos, sos repositorios git e sos worktrees abarant intocados.',
      startWork: 'Worktree nou',
      newWorktreeTitle: 'Worktree nou',
      newWorktreeDesc: 'Nòmina su ramu pro custu worktree.',
      branchPlaceholder: 'es. my-feature',
      baseBranchPlaceholder: 'Chirca ramos…',
      baseBranchNone: 'Perunu ramu agatadu',
      startWorkFailed: 'Non si podet creare su worktree',
      convertBranch: 'Cunverte unu ramu…',
      convertBranchTitle: 'Cunverte unu ramu',
      convertBranchDesc: 'Aberi sos ramos in checkout, o crea unu worktree pro unu ramu lìberu.',
      convertBranchPlaceholder: 'Chirca ramos…',
      convertBranchInstead: 'Cunverte unu ramu esistente',
      branchOpenExisting: 'aberi',
      branchSwitchHome: 'cambia a sa pàgina printzale',
      branchCreateWorktree: 'worktree nou',
      branchesLoading: 'Carrighende sos ramos…',
      noBranches: 'Perunu ramu agatadu',
      removeWorktree: 'Boga su worktree',
      removeWorktreeFailed: 'Non si podet bogare su worktree (modìficas no commitidas?)',
      removeWorktreeConfirm:
        'Boga·lu dae git (cantzellat sa cartella de su worktree; su ramu abarrat), o cua·lu petzi dae sa barra laterale e lassa su worktree in su discu.',
      removeWorktreeDirty:
        'Custu worktree tenet modìficas no commitidas. Boga·lu a fortza (iscarta cussas modìficas), o cua sa carrera e lassa·lu in su discu.',
      forceRemove: 'Boga a fortza',
      back: 'Totu sos progetos',
      sectionLabel: 'Progetos',
      newButton: 'Progetu nou',
      createTitle: 'Progetu nou',
      createDesc: "Dona un nùmene a un'ispàtziu de traballu e annade una o prus cartellas.",
      renameTitle: 'Renomina su progetu',
      addFolderTitle: 'Annanghe cartella',
      namePlaceholder: 'es. Skunkworks',
      foldersLabel: 'Cartellas',
      ideaLabel: 'Idei',
      ideaPlaceholder: 'De chi tratat custu progetu? (sarvadu in IDEA.md)',
      ideaGenerate: 'Gènera idea',
      ideaGenerating: 'Generende…',
      ideaShuffle: 'Mescamenta modellos',
      noFolders: "Galu non b'at cartellas annanghidas.",
      addFolder: 'Annanghe cartella',
      primaryBadge: 'primàriu',
      removeFolder: 'Bogar',
      create: 'Cria',
      menu: 'Atziones de su progetu',
      menuRename: 'Cambia nùmene',
      menuAppearance: 'Aspetu',
      noColor: 'Senza culore',
      menuAddFolder: 'Agiunghe cartella',
      menuSetActive: 'Pone ativu',
      menuDelete: 'Iscantzella',
      reveal: 'Ammustra in sa cartella',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Aberi ${label}`,
      reorder: label => `Torra a ordinare ${label}`,
      toggle: label => `Ativa/disativa ${label} sessiones`
    },
    loading: 'Carrighende…',
    loadMore: 'Carriga àteros',
    row: {
      pin: 'Fissa',
      unpin: 'Isfissa',
      copyId: 'Còpia ID',
      export: 'Esporta',
      branchFrom: 'Ramu',
      rename: 'Renòmina',
      archive: 'Archìvia',
      newWindow: 'Finestra noa',
      hideTabBar: 'Cua sa barra de sas linguetas',
      openInNewTab: 'Aberi in una lingueta noa',
      openInSplit: 'Abrè in partzidura',
      copyIdFailed: "Non si podet copiare s'ID de sa sessione",
      actionsFor: title => `Atziones pro ${title}`,
      sessionActions: 'Atziones de sa sessione',
      sessionRunning: 'Sessione in cursu',
      needsInput: "Tenet bisòngiu de s'input tuo",
      waitingForAnswer: 'A isetare sa risposta tua',
      finishedUnread: 'Finidu — non lèghidu',
      backgroundRunning: 'Tarea in segundu pianu in cursu',
      handoffOrigin: platform => `Passadu dae ${platform}`,
      ownedByProfile: profile => `Profilu: ${profile}`,
      renamed: 'Nòmine cambiadu',
      renameFailed: 'Càmbiu de nòmine faddidu',
      renameTitle: 'Càmbia nòmine de sa sessione',
      renameDesc: "Dona a custa tzarrada unu tìtulu chi si nd'ammentat. Lassa bòidu pro iscantzellare.",
      untitledPlaceholder: 'Sessione chene tìtulu',
      untitledChat: id => `Tzarrada ${id}`,
      ageNow: 'como',
      ageDay: 'd',
      ageHour: 'o',
      ageMin: 'min'
    },
    nav: {
      'new-session': 'Nova sesione',
      skills: 'Capacità',
      messaging: 'Messaggiu',
      artifacts: 'Artefatos'
    },
    searchAria: 'Cerca sesiones',
    searchPlaceholder: 'Cerca sesiones…',
    clearSearch: 'Neteza de cerca',
    results: 'Resultatos',
    pinned: 'Pinnadu',
    noMatch: query => `Nissuna sessione currispondet a “${query}”.`,
    sessions: 'Sessiones',
    cronJobs: 'Traballos cron',
    groupAriaGrouped: 'Mustra sessiones in una lista unica',
    groupAriaUngrouped: 'Raggrupa sessiones pro ispàtziu de traballu',
    showProjects: 'Mustra progetos',
    showSessions: 'Mustra sessiones',
    groupTitleGrouped: 'Disagrupa sas sessiones',
    groupTitleUngrouped: 'Agrupa pro ispàtziu de traballu',
    allPinned: 'Totu inoghe est pinnadu. Dispinna una tzarrada pro la mustrare in sas recentes.',
    shiftClickHint: 'Clic cun Shift subra de una tzarrada pro la pinnare',
    noWorkspace: 'Perunu ispàtziu de traballu',
    noProject: 'Perunu progetu',
    projectEmpty: 'Galu peruna sessione',
    noSessions: 'Galu peruna sessione',
    newSessionIn: label => `Sessione noa in ${label}`,
    showMoreIn: (count, label) => `Ammustra ${count} prus in ${label}`,
    loadCount: step => `Càrriga ${step} prus`,
    dateDivider: {
      today: 'Oe in antis',
      yesterday: 'Eris',
      thisWeek: 'Custa chida in antis',
      lastWeek: 'Chida colada',
      thisMonth: 'Custu mese in antis'
    }
  },
  updates: {
    applyStatus: {
      preparing: 'Agiurnende su backend…',
      pulling: 'Backend in agiurnamentu…',
      restarting: "Su backend si reaviat pro carrigare s'agiurnamentu…",
      notAvailable: 'Agiurnamentu non disponìbile pro custu backend.',
      failed: 'Agiurnamentu de su backend fallidu.',
      noReturn:
        "Su backend no est torradu in lìnia. S'agiurnamentu podet non esser cumpletadu — controlla s'host de su backend."
    },
    appErrors: {
      updateLocked:
        "Agiurnamentu interrùmpidu: un'àtera ventana de OpenAmer o un terminale chi esecutat openamer tenet custa installatzione aberta. Serralu e torra a proare.",
      updateFailed:
        "S'agiurnamentu no est cumpletadu. Non ti preocupes — non s'est pèrdidu nudda. Podes torrare a proare como."
    },
    stages: {
      idle: 'Aprestande…',
      prepare: 'Aprestande…',
      fetch: 'Iscarrighende…',
      pull: 'Casi a puntu…',
      pydeps: 'Acabende…',
      update: 'Agiornende OpenAmer…',
      rebuild: "Torrende a fraigare s'aplicatzione de iscrivania…",
      restart: 'Torrende a aviare OpenAmer…',
      done: 'Agiornamento cumpredu',
      manual: 'Agiorna dae su terminale tuo',
      guiSkew: "Agiorna s'aplicatzione de iscrivania",
      error: 'Agiornamento in pausa'
    },
    checking: 'Chirchende agiornamentos…',
    checkFailedTitle: 'Non si podet controllare is agiornamentos',
    tryAgain: 'Torra a proare',
    notAvailableTitle: 'Agiornamento non disponìbile',
    unsupportedMessage: "Custa versione de OpenAmer non si podet agiornare dae intro de s'aplicatzione.",
    connectionRetry: 'Controlla sa connessione e torra a proare.',
    latestBody: "Ses impreende s'ùrtima versione.",
    latestBodyBackend: "Su servidore de segus est impreende s'ùrtima versione.",
    allSetTitle: 'Totu a postu',
    availableTitle: 'Agiornamento nou disponìbile',
    availableBody: 'Una versione noa de OpenAmer est pronta pro s’installatzione.',
    availableTitleBackend: 'Atziornamentu de su backend a disponimentu',
    availableBodyBackend: 'Una versione prus noa de su backend de OpenAmer connessu est pronta pro s’installatzione.',
    availableBodyNoChangelog:
      'Una versione prus noa est pronta. Sos detàllios de sa versione no sunt a disponimentu pro custu tipu de installatzione.',
    updateNow: 'Atziorna immoe',
    maybeLater: 'Fortzis prus tardu',
    moreChanges: count => `+ ${count} Cambodian mudu${count === 1 ? '' : 's'} includidos.`,
    manualTitle: 'Atziorna dae su terminale',
    manualBody:
      'As installadu OpenAmer dae sa lìnia de cumandu, gasi fintzas sos atziornamentos si faghen inoghe. Incolla custu in su terminale tuo:',
    manualPickedUp: 'OpenAmer at a impreare sa versione noa sa pròssima borta chi l’avres.',
    guiSkewTitle: 'Atziorna s’aplicatzione de iscrivania',
    guiSkewBody:
      'Su backend est istadu atziornadu, ma su pachete de custa aplicatzione de iscrivania no est cambiadu. Atziorna o torra a installare s’aplicatzione de iscrivania OpenAmer (s’AppImage / .deb / .rpm tuo) pro l’adeguare.',
    copy: 'Còpia',
    copied: 'Copiadu',
    done: 'Fatu',
    applyingBody:
      "S'aggiornador de OpenAmer s'ocupat in sa ventana sua e torrat a abèrrere OpenAmer in automaticu cando at acabau. Pro piàghere, non torres a abèrrere OpenAmer tu mentres s'aggiornat.",
    applyingBodyBackend:
      "Su servidore remotu est aplichende s'aggiornamentu e at a torrare a partire. OpenAmer si torrat a collegare in automaticu cando est torradu.",
    applyingClose:
      "Custa ventana at a serrare mentres s'aggiornamentu est in cursu, e poi OpenAmer torrat a abèrrere a sa sola.",
    errorTitle: "S'aggiornamentu non est acabau",
    errorBody: "Non ti preoccupes — no s'est pèrdidu nudda. Podes torrare a proare como.",
    notNow: 'Como no'
  },
  install: {
    stageStates: {
      pending: 'Pendente',
      running: 'Installende',
      succeeded: 'Fatu',
      skipped: 'Sartadu',
      failed: 'Fallidu'
    },
    oneTimeTitle: "OpenAmer tenet bisòngiu de un'installatzione ùnica",
    installCommand: 'Comandu de installatzione',
    copyCommand: 'Còpia comandu',
    viewDocs: 'Bìde documentos de installatzione',
    installTo: "S'at a installare in",
    retryAfterRun: "L'apo esecutadu -- torra a proare",
    setupChoiceTitle: 'Cunfigura OpenAmer Desktop',
    setupChoiceDesc:
      'Connete custa aplicatzione a un gateway OpenAmer chi giai esecutas, o installa OpenAmer in locale in custu computer.',
    connectExistingTitle: 'Connete a OpenAmer esistenti',
    connectExistingShort: 'Connete esistenti',
    connectExistingDesc:
      "Usa un backend remotu cun un token de sessione o cun s'accessu dae su navigadore. Non at a comintzare perunu installu locale.",
    installLocalTitle: 'Installa OpenAmer in locale',
    installLocalDesc: 'Iscàrriga OpenAmer, crea su ambiente Python suo, e esecuta su backend in custu computer.',
    localStartUnavailable:
      "S'installatzione locale no at pòtidu comintzare. Torra a aviare OpenAmer Desktop e torra a proare.",
    remoteSetupTitle: 'Connete a OpenAmer esistenti',
    remoteSetupDesc:
      "Inserta s'URL de su gateway tuo. OpenAmer Desktop at a detetare si tenet bisòngiu de un token o de s'accessu dae su navigadore.",
    remoteUrlTitle: 'URL de su gateway',
    remoteUrlDesc: "Usa s'URL base de su gateway OpenAmer, incluende https:// cando est remotu.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: "Detetende s'autenticatzione de su gateway...",
    probeError: 'No fiat possìbile arribare a cussu gateway OpenAmer.',
    identityProvider: 'su frunidore de identidade tuo',
    authTitle: 'Autenticatzione',
    authSignedIn: 'Accessu dae su navigadore cumpletadu.',
    connected: 'Connetidu',
    signIn: 'Accede',
    enterUrlFirst: "Inserta prima un'URL de gateway.",
    unsupportedDesc: platform =>
      `S'installatzione automatica de sa prima apertura no est ancora disponibile in ${platform}. Aberi Terminale e esecuta su cumandu de suta, poi torra a abèrrere custa aplicatzione. Sas aperturas imbenientes ant a saltare custu passu.`,
    authNeedsOauth: provider => `Intra cun ${provider} innantis de proare custu portale de accessu.`,
    signInWith: provider => `Intra cun ${provider}`,
    signInIncomplete: "Sa ventana de intrada s'est serrada prima de cumpletare s'autenticatzione.",
    tokenTitle: 'Token de sessione',
    tokenDesc: "Incolla su token de sessione dae s'archìviu .env de su passadore remotu.",
    pasteSessionToken: 'Incolla su token de sessione',
    incompleteSignInTest: 'Intra prima de proare custu passadore protèghidu dae OAuth.',
    incompleteTokenTest: 'Inserta un token de sessione prima de proare custu passadore.',
    testConnection: 'Proa sa connessione',
    testSucceeded: (baseUrl, version) => `Connètidu a ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Àplica e riconnète',
    backToSetup: 'Torra',
    failedTitle: 'Installatzione fallida',
    settingUpTitle: 'Cunfigurant OpenAmer Agent',
    finishingTitle: 'Acabende',
    failedDesc:
      "Una de is passadas de installatzione est fallida. In Windows, custu podet acuntèssere si un'àtera istàntzia de OpenAmer CLI o de iscrivania est in cursu. Firma is istàntzias de OpenAmer chi sunt in cursu, e torra a proare. Controlla is detàllios in bassu o su registru de iscrivania pro sa trascrizione completa.",
    activeDesc:
      "Custa est una cunfiguratzione chi si faghet una bia ebbia. S'installadore de OpenAmer est iscarreghende is dipendèntzias e cunfigurade sa màchina tua. Is aberturas imbenientes ant a brincare custa passada.",
    progress: (completed, total) => `${completed} de ${total} passadas cumpletadas`,
    currentStage: stage => ` -- como: ${stage}`,
    fetchingManifest: "Recuperende su manifestu de s'installadore...",
    error: 'Errore',
    hideOutput: "Cua s'èssida de s'installadore",
    showOutput: "Ammustra s'èssida de s'installadore",
    lines: count => `${count} linia${count === 1 ? '' : 's'}`,
    noOutput: 'Nissuna èssida galu.',
    cancelling: 'Anullende...',
    cancelInstall: "Annulla s'installatzione",
    transcriptSaved: 'Trascritzione completa sarvada in',
    copiedOutput: 'Copiadu!',
    copyOutput: "Còpia s'essida",
    reloadRetry: 'Torra a carrigare e torra a proare'
  },
  errors: {
    genericFailure: 'Carchi cosa est andada male',
    boundaryTitle: "Carchi cosa s'est rùmpida in s'interfache",
    boundaryDesc:
      "Sa vista at agatadu un'errore imprevidu. Sas conversatziones e sas impostatziones tuas sunt seguras.",
    reloadWindow: 'Torra a carrigare sa ventana',
    openLogs: 'Abèri sos registros'
  },
  ui: {
    search: {
      clear: 'Isbòida sa chirca'
    },
    pagination: {
      label: 'paginatzione',
      previous: 'Ant.',
      previousAria: 'Bae a sa pàgina anteriore',
      next: 'Sig.',
      nextAria: 'Bae a sa pàgina chi sighit'
    },
    sidebar: {
      title: 'Barra laterale',
      description: 'Amostat sa barra laterale mòbile.',
      toggle: 'Càmbia sa barra laterale'
    }
  },
  common: {
    apply: 'Aplica',
    back: 'Torra',
    save: 'Salva',
    saving: 'In salvamentu…',
    cancel: 'Annulla',
    change: 'Cangia',
    choose: 'Iscolta',
    clear: 'Netta',
    close: 'Serra',
    collapse: 'Colassa',
    confirm: 'Cunferma',
    connect: 'Cunnecta',
    connecting: 'In cunnexione',
    continue: 'Continua',
    copied: 'Copiatu',
    copy: 'Copia',
    copyFailed: 'Copia fallida',
    delete: 'Elimina',
    docs: 'Documèntos',
    done: 'Fatu',
    error: 'Erróre',
    expand: 'Espandere',
    failed: 'Fallidu',
    formatJson: 'Formatare JSON',
    free: 'Gratuitu',
    loading: 'Caricamentu…',
    notSet: 'Non impostadu',
    refresh: 'Ricariare',
    remove: 'Removere',
    replace: 'Sostituire',
    retry: 'Riprovare',
    run: 'Executare',
    send: 'Inviare',
    set: 'Impostare',
    skip: 'Saltare',
    update: 'Aggiornare',
    tryHint: term => `Proba “${term}”`,
    on: 'Acensu',
    off: 'Apagadu'
  },
  fileMenu: {
    revealFinder: 'Mustrare in Finder',
    revealExplorer: 'Mustra in Esploradore de File',
    revealFileManager: 'Iperta sa Cartella Contenente',
    revealInSidebar: 'Mustra in àrbore de file',
    copyPath: 'Copiar su Percorru',
    copyRelativePath: 'Copiar su Percorru Relativu',
    rename: 'Renomare…',
    delete: 'Eliminare',
    renameTitle: 'Renomare',
    renameLabel: 'Nome Nou',
    deleteTitle: name => `Eliminare ${name}?`,
    deleteBody: 'At a esser movidu a su Cestinu — podes restaurare de lì.',
    pathCopied: 'Percorru copiatu'
  },
  boot: {
    ready: 'OpenAmer Desktop est prontu',
    desktopBootFailedWithMessage: message => `Arrancu de Desktop fallidu: ${message}`,
    steps: {
      connectingGateway: 'Connettende gateway desktop live',
      loadingSettings: 'Carregande impostatziones OpenAmer',
      loadingSessions: 'Carregande sessions recentes',
      startingDesktopConnection: 'Iniziande connexione desktop',
      startingOpenAmerDesktop: 'Iniziande OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Prozessu in background de OpenAmer finidu.',
      backgroundExitedDuringStartup: "Su processo in background de OpenAmer s'at finidu durante s'arrancu.",
      backendStopped: 'Backend istampadu',
      desktopBootFailed: "S'arrancu de su Desktop fallidu",
      gatewayConnectionLost: 'Conexione cun sa gateway perdida',
      gatewaySignInRequired: 'Login gateway necessariu',
      ipcBridgeUnavailable: 'Su bridge IPC de su Desktop no est dispònibile.'
    },
    failure: {
      title: "OpenAmer no s'at podidu arrancare",
      description:
        "Sa gateway in background no s'at arrancada. Proa unu de sos passos de recuperu sotzos. Nulla qui cancella sas tus conversatziones o impostatziones.",
      remoteTitle: 'Necessariu su login de sa gateway remota',
      remoteDescription:
        'Sa tùa sessione de gateway remota est espirada. Torra a fare login po torrare a connettere. Nulla qui cancella sas tus conversatziones o impostatziones.',
      retry: 'Riprova',
      repairInstall: 'Ripara instalatzione',
      useLocalGateway: 'Usa sa gateway locale',
      gatewaySettings: 'Impostatziones de sa gateway',
      back: 'Torra',
      openLogs: 'Apri sos logs',
      repairHint: "Sa riparatzione torrat a executa l'instaladore e podet durare unos minutos in una machina nova.",
      remoteSignInHint: signInLabel =>
        `Fait logout de sa sessione de browser remota salvada, po apri ${signInLabel}. Usa sa gateway locale po cambiare al backend integradu invezze.`,
      signOutAndSignIn: 'Iscir & Entrà',
      remoteFailureHint:
        "Controlla l'URL de sa gateway e su login sotzo Impostatziones de sa gateway, o cambiat a sa gateway locale.",
      hideRecentLogs: 'Ammutta log recenti',
      showRecentLogs: 'Mustra log recenti',
      signedInTitle: 'Accessu efectuadu',
      signedInMessage: 'In connessione de nou a sa porta remota…',
      signInIncompleteTitle: 'Accessu incompletu',
      signInIncompleteMessage: "Sa bentana de accessu serrat prima ca l'autenticazione finisset.",
      signInFailed: 'Accessu fallidu',
      signInToRemoteGateway: 'Accede a sa porta remota',
      signInWithProvider: provider => `Accede cun ${provider}`,
      identityProvider: 'su tuiu provedore de identidade'
    }
  },
  notifications: {
    region: 'Notificaciones',
    hide: 'Ammutta',
    show: 'Mustra',
    more: count => `${count} de più ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Neteja totu',
    dismiss: 'Ignora notificacione',
    details: 'Detalles',
    copyDetail: 'Copiat detalhe',
    copyDetailFailed: 'No podiat copiare su detalhe de sa notificacione',
    backendOutOfDateTitle: 'Backend desactualizadu',
    backendOutOfDateMessage:
      'Su backend OpenAmer est più betzu de custu build desktop e podet non funcionare correttamente. Aggiorna po alineare los.',
    installMethodUnsupportedTitle: 'Metodu de installatzione non supportadu',
    updateOpenAmer: 'Aggiorna OpenAmer',
    updateReadyTitle: 'Aggiornamentu prontu',
    updateReadyMessage: count => `${count} nova modifica ${count === 1 ? '' : 's'} dispònibile.`,
    seeWhatsNew: "Bidi c'est nou",
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT nescit ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs at rezzagadu sa chiave API (401).',
      gatewayAuthFailed: 'Autenticatzione gateway fallida — berrida to API_SERVER_KEY.',
      methodNotAllowed:
        'Su backend desktop at rezzagadu custa pitzida (405 Metodu Non Permissu). Proba a ristorare OpenAmer Desktop.',
      microphonePermission: 'Permissu microfonu rezzagadu.',
      openaiRejectedApiKey: 'OpenAI at rezzagadu sa chiave API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI at rezzagadu sa chiave API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS nescit VOICE_TOOLS_OPENAI_KEY o OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Configura speech-to-text po usare su modu boke.',
      couldNotStartSession: 'Non podiat cumenzare sesione boke',
      microphoneAccessDenied: 'Accessu microfonu rezzagadu.',
      microphoneConstraintsUnsupported: 'Restrintziones microfonu non supportadas da custu dispisitivu.',
      microphoneFailed: 'Microfonu fallidu',
      microphoneInUse: 'Microfonu est gia in usu da una otera app.',
      microphonePermissionDenied: 'Permissu de microfonu negadu.',
      microphoneStartFailed: 'No podiat cumenzare sa registrazione de microfonu.',
      microphoneUnsupported: 'Custu runtime no supportat sa registrazione de microfonu.',
      noMicrophone: 'Nessunu microfonu at trobau.',
      noSpeechDetected: 'Nessuna favella detettada',
      playbackFailed: 'Reproduzione de boze fallida',
      recordingFailed: 'Registrazione de boze fallida',
      transcriptionFailed: 'Transcrizzione de boze fallida',
      transcriptionUnavailable: 'Transcrizzione de boze no disonibile ancora.',
      tryRecordingAgain: 'Proba a registrare de nou.',
      unavailable: 'Boze no disonibile'
    },
    native: {
      approvalTitle: 'Approvatzione necessaria',
      approveAction: 'Approvare',
      rejectAction: 'Rifiutare',
      inputTitle: 'Input necessariu',
      inputBody: 'OpenAmer at aspettende sa toa resposta.',
      turnDoneTitle: 'OpenAmer finidu',
      turnDoneBody: 'Sa resposta est pronta.',
      turnErrorTitle: 'Turnu fallidu',
      backgroundDoneTitle: 'Tasca in background finida',
      backgroundFailedTitle: 'Attività in background fallida',
      creditsTitle: 'Creditos'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Rendering software attivu — display remoto detettadu (${reason}). Accelerazione GPU desattivada po evitare su flickering.`
  },
  billingBlock: {
    titleOpenamer: 'Fora de creditos OpenAmer',
    titleProvider: provider => `Fora de creditos — ${provider}`,
    fallbackMessage: 'Su to contu est fora de creditos. Aggiongi creditos po continuare.',
    openBilling: 'Apri fatturazione',
    addCredits: 'Aggiongi creditos',
    dismiss: 'Ignora'
  },
  titlebar: {
    hideSidebar: 'Ammenta barra laterale',
    showSidebar: 'Mustra barra laterale',
    search: 'Cerca',
    searchTitle: 'Cerca sessions, vistas, e aziones',
    swapSidebarSides: 'Inverti latus barra laterale',
    swapSidebarSidesTitle: 'Inverti latus de sessions e file browser',
    hideRightSidebar: 'Ammenta barra laterale destra',
    showRightSidebar: 'Mustra barra laterale destra',
    muteHaptics: 'Silenzia aptica',
    unmuteHaptics: 'Attiva aptica',
    openSettings: 'Apri impostatziones',
    openStarmap: 'Ispalla grafu de memoria',
    openKeybinds: 'Atzocos de tastiera',
    layoutEditor: 'Editor de layout',
    layoutEditorTitle: 'Editor de layout — ⌘-click resetat layout',
    minimize: 'Minimiza',
    maximize: 'Massimiza',
    closeWindow: 'Chiudi'
  },
  language: {
    label: 'Limba',
    description: "Selzionare sa limba pro s'interfàtzia desktop.",
    saving: 'Salvende sa limba…',
    saveError: 'Aggiornamentu de limba fallidu',
    switchTo: 'Cambià limba',
    searchPlaceholder: 'Bercare limbas…',
    noResults: 'Nessuna limba trobada'
  },
  starmap: {
    title: 'Gràficu de sa memòria',
    subtitle: (nodes, clusters) => `${nodes} capatzidades in ${clusters} categorias`,
    close: 'Serra su gràficu de sa memòria',
    refresh: 'Agiorna',
    memory: 'Memòria',
    filterAll: 'Totu',
    filterUsed: 'Impreadu',
    filterLearned: 'Imparadu',
    viewGraph: 'Gràficu',
    loadFailed: 'Impossìbile carrigare su gràficu de sa memòria',
    loading: 'Carrighende…',
    emptyTitle: 'Ancora nudda de imparadu',
    emptyDesc:
      'A manu a manu chi OpenAmer creat cumpetèntzias e ammentos pro su traballu tuo, ant a aparèssere inoghe.',
    share: 'Cumpartzi su mapa',
    shareHint:
      'Còpia su còdighe pro cumpartzire custu mapa, o incòlla·nde unu pro ddu carrigare. Includet isceti sa dispositzione, non su testu de sa memòria o de sas cumpetèntzias tuas.',
    shareTitle: 'Importa / esporta su mapa',
    sharePlaceholder: 'Incòlla unu còdighe de mapa…',
    copy: 'Còpia su còdighe de su mapa',
    copied: 'Copiadu!',
    importMap: 'Importa unu mapa',
    importBtn: 'Càrriga',
    importEmpty: 'Incolla unu còdighe de mapa pro dda carrigare.',
    importSuccess: nodes => `Carrigada una mapa cun ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'mapa importada',
    resetToMine: 'Torra a sa mapa mea'
  },
  agents: {
    close: 'Serra is agentes',
    title: 'Àrbore de generatzione',
    subtitle: 'Atividade in diretu de is subagentes pro su turnu atuale.',
    emptyTitle: 'Perunu subagente ativu',
    emptyDesc: 'Cando unu turnu dèlegat traballu, is agentes fìgios mustrant inoghe su progressu issoro in diretu.',
    running: 'In esecutzione',
    failed: 'Faddidu',
    done: 'Fattu',
    streaming: 'Istreaming',
    files: 'Archìvi',
    moreFiles: count => `+${count} archìvi in prus`,
    delegation: index => `Delegatzione ${index}`,
    workers: count => `${count} traballadores`,
    workersActive: count => `${count} ativos`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} ativos`,
    failedCount: count => `${count} fallidos`,
    toolsCount: count => `${count} istrumentos`,
    filesCount: count => `${count} archìvios`,
    updatedAgo: age => `aggiornadu ${age}`,
    ageNow: 'ora',
    ageSeconds: seconds => `${seconds} segundos faghet`,
    ageMinutes: minutes => `${minutes} minutu a inghìriu`,
    ageHours: hours => `${hours} ora a inghìriu`,
    ageDays: days => `${days} die a inghìriu`,
    durationSeconds: seconds => `${seconds} seg`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} seg`,
    tokens: value => `${value} token`
  },
  messaging: {
    search: 'Chirca in sa messagistica...',
    loading: 'Carrighende sas prataformas de messagistica...',
    loadFailed: 'Sas prataformas de messagistica non sunt resèssidas a si carrigare',
    states: {
      connected: 'Connessu',
      connecting: 'Connessende...',
      disabled: 'Disabilitadu',
      fatal: 'Errore',
      gateway_stopped: 'Passadore de messagistica firmadu',
      not_configured: 'Bisòngiat cunfiguratzione',
      pending_restart: 'Bisòngiat torrare a aviare',
      retrying: 'Torrende a proare',
      startup_failed: 'Aviamentu fallidu'
    },
    unknown: 'Disconnotu',
    hintPendingRestart: 'Torra a aviare su gateway dae sa barra de istadu pro aplicare custa modìfica.',
    hintGatewayStopped: 'Aviia su gateway dae sa barra de istadu pro connètere.',
    credentialsSet: 'Credentziales impostadas',
    needsSetup: 'Cheret cunfigurare',
    gatewayStopped: 'Gateway de messàgios firmadu',
    getCredentials: 'Otene is credentziales tuas',
    openSetupGuide: 'Aberti sa ghia de cunfigurazione',
    required: 'Rechedidu',
    recommended: 'Racumandadu',
    advanced: count => `Avanzadu (${count})`,
    noTokenNeeded:
      'Custa prataforma non tenet bisognu de unu token inoghe. Imprea sa ghia de cunfiguratzione in subra, poi abilitala in sutta.',
    enabled: 'Abilitadu',
    disabled: 'Disabilitadu',
    unsavedChanges: 'Modìficas non sarvadas',
    saving: 'Sarvende...',
    saveChanges: 'Sarva modìficas',
    saved: 'Sarvadu',
    replaceValue: 'Sustitui su valore atuale',
    openDocs: 'Aberti sa documentatzione',
    clearField: key => `Isbòida ${key}`,
    enableAria: name => `Abilita ${name}`,
    disableAria: name => `Disabilita ${name}`,
    platformEnabled: name => `${name} abilitadu`,
    platformDisabled: name => `${name} disabilitadu`,
    restartToApply: 'Custu cambiamentu tenet efetu a pustis de unu riaviu de sa gateway.',
    setupSaved: name => `Cunfiguratzione de ${name} sarvada`,
    restartToReconnect: 'Is credentziales noas tenent efetu a pustis de unu riaviu de sa gateway.',
    keyCleared: key => `${key} iscantzelladu`,
    setupUpdated: name => `Sa cunfiguratzione de ${name} est istada atualizada.`,
    failedUpdate: name => `No est istadu possìbile atualizare ${name}`,
    failedSave: name => `No est istadu possìbile sarvare ${name}`,
    failedClear: key => `No est istadu possìbile iscantzellare ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token de su bot',
        help: 'Crea unu bot cun @BotFather, tando incolla su token chi ti donat.',
        placeholder: 'Incolla su token de su bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'IDs de utente Telegram permìtidos',
        help: 'Cussizadu. IDs numèricos separados da virgulas, da @userinfobot. Chena custu, calesisiat podet iscrier in privadu a su bot tuo.'
      },
      TELEGRAM_PROXY: {
        label: 'URL de proxy',
        help: 'Serbit petzi in sas retes in ue Telegram est blocadu.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token de su bot',
        help: "Crea un'aplicatzione in su Discord Developer Portal, annade unu bot, poi incolla su token suu."
      },
      DISCORD_ALLOWED_USERS: {
        label: 'IDs de utente Discord permìtidos',
        help: 'Cussizadu. IDs de utente Discord separados da virgulas.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Istile de risposta',
        help: 'primu, totu, o disattivadu.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Permite totu is utentes Discord',
        help: 'Sviluppu solu. Si est veru, caleu podet mandare DM a su bot senza una lista de permissu.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID de su canale de casa',
        help: 'Canale inoghe su bot manda messàgios proattivos (output de cron, ricordos).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Nùmene de su canale de casa',
        help: 'Nùmene de visualizatzione pro su canale de casa in is logs e in su output de status.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Permite totu is utentes iMessage',
        help: 'Si est veru, omite sa lista de permissu de BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Permite totu is utentes Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Canale de casa'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Permite totu is utentes QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Canale de casa QQ',
        help: 'Canale o grupu predefinidu pro sa entrega de cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Nùmene de su canale de casa QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token de su bot Slack',
        help: 'Usa su token de su bot dae OAuth & Permissions postu de instalare su app Slack.',
        placeholder: 'Pega su token de su bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token de su app Slack',
        help: 'Usa su token de nivel de app necessàriu pro Socket Mode.',
        placeholder: 'Pega su token de su app Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID de utentes Slack permissu',
        help: 'Recomandadu. ID de utentes Slack separadu cun virgula.'
      },
      MATTERMOST_URL: {
        label: 'URL de su servidore',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token de su bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID de utentes permissu',
        help: 'Recomandadu. ID de utentes Mattermost separadu cun virgula.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL de su homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token de accesu'
      },
      MATRIX_USER_ID: {
        label: 'ID de utente bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID de utentes Matrix permissu',
        help: 'Recomandadu. ID de utentes separadu cun virgula in formatu @utente:servidore.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL de su ponte Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL de un ponte REST signal-cli in corsu.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Nùmeru de telefono',
        help: 'Su nùmeru registradu cun su ponte signal-cli tuo.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Utentes Signal permissu',
        help: 'Recomandadu. Identificadores Signal separadu cun virgula.'
      },
      WHATSAPP_ENABLED: {
        label: 'Abilita su ponte WhatsApp',
        help: 'Imposta automaticamente dae su toggle de suta. Deja inalteradu a menos chi saes chi ti servet.'
      },
      WHATSAPP_MODE: {
        label: 'Modo de ponte'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Utentes WhatsApp permissu',
        help: 'Recomandadu. Nùmeros de telefono o ID de WhatsApp separadu cun virgula.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Cerca webhooks...',
    loading: 'Càrrigande de webhooks...',
    loadFailed: 'Fiascu de carrigamentu de webhooks',
    subscriptions: (count: number) => `Sottoscritziones (${count})`,
    hint: 'Is cambiamentos de sottoscritzione hot-reload una volta chi su receptor est in corsu. Sottoscritziones disattivadas refudant is eventus intrantes.',
    empty: 'Nissuna sottoscritzione de webhook ancora.',
    disabledTitle: 'Receptor de webhook disattivadu',
    disabledBody:
      "Is webhooks sunt su pròpiu portal. Abilita issos chi a qui pro accettare eventus HTTP intrantes; is canales de chat sunt necessàrios solu cando una sottoscritzione entrega a Telegram, Discord, Slack, o un'àteru canale.",
    enable: 'Abilita webhooks',
    enabling: 'Abilitende...',
    enabled: (name: string) => `Ativadu: "${name}"`,
    disabled: (name: string) => `Disativadu: "${name}"`,
    enableRow: 'Abilita',
    disableRow: 'Disattiva',
    delete: 'Elimina',
    deleting: 'Eliminende...',
    deleted: 'Webhook eliminadu',
    deleteTitle: 'Elimina webhook',
    deleteDescPrefix: 'Custu eliminat permanentemente ',
    deleteDescSuffix: '. Custu no si podet annullare.',
    deleteFailed: (name: string) => `Faddidu a iscancellare "${name}"`,
    toggleFailed: (name: string) => `Faddidu a agiornare "${name}"`,
    newSubscription: 'Soscrizione noa',
    restarting: 'Gateway in riavviu...',
    restartNeeded:
      'Is webhooks sunt abilitados, ma su gateway tenet ancora bisonzu de unu riavviu prima chi su recetore potat intrare in lìnia.',
    restartGateway: 'Riavvia gateway',
    restartingGateway: 'Riavviende...',
    restartFailed: (detail: string) => `Faddidu su riaviu de su gateway${detail}`,
    enabledRestarting: 'Webhooks abilitados; gateway in riaviu...',
    all: '(totu)',
    deliverOnly: 'solu inviu',
    createdTitle: 'Soscrizione creada',
    createdSecretHint: 'Copia su segretu como — si mustrat una sola bia.',
    webhookUrl: 'URL de webhook',
    secretOnce: 'Segretu (mustradu una bia)',
    done: 'Fattu',
    fieldName: 'Nùmene',
    fieldNamePlaceholder: 'es. github-push',
    fieldDescription: 'Descrizione',
    fieldDescriptionPlaceholder: 'Ite faghet custu webhook (facoltativu)',
    fieldEvents: 'Eventos',
    fieldEventsPlaceholder: 'separados dae sagas, lassa bòidu pro totu',
    fieldSkills: 'Abilidades',
    fieldSkillsPlaceholder: 'nòmenes de abilidade separados dae sagas (facoltativu)',
    fieldDeliver: 'Cunsigna a',
    fieldDeliverOnly: 'Cunsigna isceti su payload',
    fieldPrompt: 'Inditu',
    fieldPromptPlaceholder: "Istrutziones pro s'agente cando custu webhook s'ativat (facoltativu)",
    nameRequired: 'Nòmene obligatòriu',
    create: 'Crea',
    creating: 'Creende...',
    created: 'Creadu',
    createFailed: (detail: string) => `Fallidu a creare: ${detail}`,
    copy: 'Còpia',
    deliverOptions: {
      log: 'Registru',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Posta eletrònica',
      github_comment: 'Cummentu GitHub'
    }
  },
  profiles: {
    close: 'Serra sos profilos',
    nameHint: 'Letras minùsculas, tzifras, tratos e sotratratos. Depet cumintzare cun una letra o una tzifra.',
    title: 'Profilos',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Chirca profilos...',
    loading: 'Carrighende is profilos...',
    newProfile: 'Profilu nou',
    allProfiles: 'Totu is profilos',
    showAllProfiles: 'Ammustra totu is profilos',
    switchToProfile: name => `Cambia a ${name}`,
    manageProfiles: 'Gesti is profilos…',
    actionsFor: name => `Atziones pro ${name}`,
    color: 'Colore…',
    colorFor: name => `Colore pro ${name}`,
    setColor: color => `Pone colore ${color}`,
    autoColor: 'Autumàticu',
    noProfiles: "Galu non b'at profìllos.",
    selectPrompt: 'Seletziona unu profìllu pro bìdere is detàllios.',
    refresh: 'Agiorna is profìllos',
    refreshing: 'Agiornende is profìllos',
    default: 'predefinidu',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'ambiente',
    defaultBadge: 'Predefinidu',
    rename: 'Càmbia nòmine',
    renameMenu: 'Càmbia nòmine…',
    editSoul: 'Modìfica SOUL.md…',
    copySetup: 'Còpia cunfiguratzione',
    copying: 'Còpiende...',
    modelLabel: 'Modellu',
    skillsLabel: 'Abilidades',
    notSet: 'Non impostadu',
    soulDesc: 'Is istrutziones de prompt de sistema e de persona integradas in custu profilu.',
    soulOptional: 'facultativu',
    soulPlaceholder: mode => `Su prompt de sistema / persona pro custu profilu.
Lassa bòidu pro mantènnere su predefinitu ${mode}.`,
    soulPlaceholderCloned: 'clonadu',
    soulPlaceholderEmpty: 'bòidu',
    unsavedChanges: 'Modìficas non sarvadas',
    loadingSoul: 'Carrighende SOUL.md...',
    emptySoul: 'SOUL.md bòidu — cumincia a iscriere sa personalidade...',
    saving: 'Sarvende...',
    saveSoul: 'Sarva SOUL.md',
    deleteTitle: 'Iscancellare su profiliu?',
    deleteDescPrefix: 'Custu at a iscancellare ',
    deleteDescMid: ' e at a bogare sa sua ',
    deleteDescSuffix: ' diretoria. Custu non si podet annullare.',
    deleting: 'Iscancellende...',
    createDesc: 'Is profilios sunt ambientes OpenAmer indipendentes: cunfiguratzione, abilidades e SOUL.md separados.',
    nameLabel: 'Nùmene',
    cloneFrom: 'Clona dae',
    cloneFromNone: 'Nudda (bòidu)',
    cloneFromDesc: 'Còpiat sa cunfiguratzione, sas abilidades e SOUL.md dae su profilu fonte seberadu.',
    cloneFromDefault: 'Clona dae su predefinitu',
    cloneFromDefaultDesc: 'Còpia sa cunfiguratzione, sas abilidades e SOUL.md dae su profilu tuo predefinitu.',
    invalidName: hint => `Nòmine non vàlidu. ${hint}`,
    nameRequired: 'Su nòmine est obligatòriu.',
    creating: 'Criende...',
    createAction: 'Cria profilu',
    renameTitle: 'Renòmina profilu',
    renameDescPrefix: 'Su renòmine agiornat su direttòriu de su profilu e is script wrapper in ',
    renameDescSuffix: '.',
    newNameLabel: 'Nòmine nou',
    renaming: 'Renòmende...',
    created: 'Profilu creadu',
    renamed: 'Profilu renominadu',
    deleted: 'Profilu cantzelladu',
    setupCopied: 'Cumandu de cunfiguratzione copiadu',
    soulSaved: 'SOUL.md sarvadu',
    failedLoad: 'Faddina in su carrigamentu de sos profilos',
    failedDelete: 'Faddina in sa cantzelladura de su profilu',
    failedCopy: 'Faddina in sa còpia de su cumandu de cunfiguratzione',
    failedLoadSoul: 'Faddina in su carrigamentu de SOUL.md',
    failedSaveSoul: 'Faddina in su sarvamentu de SOUL.md',
    failedCreate: 'Faddina in sa criatzione de su profilu',
    failedRename: 'Faddina in su cambiamentu de nòmine de su profilu'
  },
  onboarding: {
    headerTitle: 'Amus a cunfigurare OpenAmer Agent',
    headerDesc:
      'Connetta unu frunidore de modellos pro cumintzare a tzillerare. Sa majoria de sas opziones cherent unu clic.',
    preparingInstall:
      "OpenAmer est acabbende s'installatzione. Custu de sòlitu pigat mancu de unu minutu in sa prima esecutzione.",
    starting: 'Cumintzende OpenAmer…',
    lookingUpProviders: 'Chirchende frunidores...',
    collapse: 'Istringhe',
    otherProviders: 'Àteros frunidores',
    haveApiKey: 'Tengo una crae API',
    chooseLater: 'Apo a sceberare unu frunidore a pustis',
    recommended: 'Cussigiau',
    connected: 'Cunnessu',
    featuredPitch: 'Una soscrizione, prus de 300 modelos de frotera — sa manera cussigiada de esecutare OpenAmer',
    fireworksPitch: 'API de modellu direta — modelos de frotera allogados in Fireworks',
    openRouterPitch: 'Una crae, chertos de modelos — una base sòlida',
    apiKeyOptions: {
      fireworks: {
        short: 'API de modellu direta',
        description: 'Atzessu diretu a sos modelos allogados dae Fireworks AI.'
      },
      openrouter: {
        short: 'una crae, medas modelos',
        description: 'Allogat chertos de modelos cun una sola crae. Valore predefinidu bonu pro installatziones noas.'
      },
      openai: {
        short: 'Modellos de classe GPT',
        description: 'Atzessu diretto a sos modellos OpenAI.'
      },
      gemini: {
        short: 'Modellos Gemini',
        description: 'Atzessu diretto a sos modellos Google Gemini.'
      },
      xai: {
        short: 'Modellos Grok',
        description: 'Atzessu diretto a sos modellos xAI Grok.'
      },
      local: {
        short: 'auto-ospitadu',
        description:
          'Punta OpenAmer a unu puntu de atzessu locale o auto-ospitadu compatibile cun OpenAI (vLLM, llama.cpp, Ollama, etc.).'
      }
    },
    backToSignIn: "Torra a s'atzessu",
    getKey: 'Otene una crae',
    replaceCurrent: 'Sostitui su valore atuale',
    pasteApiKey: 'Incolla sa crae API',
    localApiKeyPlaceholder: "Chiave API (opzionale — petzi si s'endpoint tuo nde rechedet una)",
    couldNotSave: 'Non faghet a sarvare sa credenziale.',
    connecting: 'Cunnetende',
    update: 'Agiorna',
    flowSubtitles: {
      pkce: 'Abertit su navigadore tuo pro intrare, poi sighit inoghe',
      device_code: 'Abertit una pàgina de verìfica in su navigadore tuo — OpenAmer si cunnetet automaticamente',
      external: 'Intra una bia in su terminale tuo, poi torra a sa conversatzione'
    },
    startingSignIn: provider => `Cumintzende s'intrada pro ${provider}...`,
    verifyingCode: provider => `Verifichende su còdighe tuo cun ${provider}...`,
    connectedProvider: provider => `${provider} cunnetidu`,
    connectedPicking: provider => `${provider} cunnetidu. Ischertende unu modellu predefinidu...`,
    signInFailed: "S'intrada est fallida. Torra a proare.",
    pickDifferentProvider: "Sèbera un'àteru frunidore",
    signInWith: provider => `Intra cun ${provider}`,
    openedBrowser: provider => `Amus apertu ${provider} in su navegadore tuo.`,
    authorizeThere: 'Autoriza OpenAmer in cue.',
    copyAuthCode: 'Còpia su còdighe de autorizatzione e incollalu a basciu.',
    pasteAuthCode: 'Incolla su còdighe de autorizatzione',
    reopenAuthPage: 'Aberi torra sa pàgina de autorizatzione',
    autoBrowser: provider =>
      `Amus apertu ${provider} in su navegadore tuo. Autoriza OpenAmer in cue e t'as a cunnetare in automàticu — non b'at nudda de copiare o incollare.`,
    reopenSignInPage: 'Aberi torra sa pàgina de accessu',
    waitingAuthorize: "Custende chi t'autorizes...",
    externalPending: provider =>
      `${provider} intrat tràmite su CLI suu. Essecuta custu cumandu in unu terminale, torra inoghe e sèbera "So intradu":`,
    signedIn: 'So intradu',
    deviceCodeOpened: provider => `Amos abertu ${provider} in su browser tòu. Inseri custu còdigu là:`,
    reopenVerification: 'Re-apri sa pàgina de verificatzione',
    copy: 'Copiar',
    defaultModel: 'Modellu predefinitu',
    freeTier: 'Livellu gratuitu',
    pro: 'Pro',
    free: 'Gratis',
    price: (input, output) => `${input} intrada / ${output} essida pro Mtok`,
    change: 'Càmbia',
    startChatting: 'Còmincia',
    docs: provider => `${provider} documentos`
  },
  modelPicker: {
    title: 'Cambia modellu',
    current: 'atualle:',
    unknown: '(ignotu)',
    search: 'Filtra provider e modellos...',
    noModels: 'Nenun modellu trobadu.',
    addProvider: 'Agiungi provider',
    loadFailed: 'Non è possibile càrgare sos modellos',
    noAuthenticatedProviders: 'Nenun provider autenticadu.',
    pro: 'Professionale',
    proNeedsSubscription: 'Sos modellos Pro chereunt unu abbonamentu a pagu de OpenAmer.',
    free: 'Gratis',
    freeTier: 'Livellu gratuitu',
    priceTitle: 'Prezu Input / Output pro millione de tokens',
    wasPrice: 'era'
  },
  modelVisibility: {
    title: 'Modelos',
    search: 'Cherca modellos',
    noAuthenticatedProviders: 'Nenun provider autenticadu.',
    addProvider: 'Agiungi provider…'
  },
  zones: {
    showHeader: 'Ammustra intestatzione',
    hideHeader: 'Cua intestatzione',
    minimize: 'Minimiza',
    restore: 'Ripristina',
    closeRunningTitle: "Serrare s'ischeda in esecutzione?",
    closeRunningBody:
      "Custa tzarrada est galu traballende (o isetende s'atzessu tuo). Serrende s'ischeda si cua — sa sessione mantenet su progressu e si podet torrare a abèrrere dae sa barra laterale.",
    closeRunningConfirm: "Serra s'ischeda",
    closeOthers: 'Serra sas àteras ischedas',
    closeToRight: 'Serra a destra',
    closeAll: 'Serra totu',
    newSessionTab: 'Pestana de sessione noa',
    split: dir => `Dividi ${dir}`,
    move: dir => `Moe ${dir}`,
    dirUp: 'susu',
    dirDown: 'giosso',
    dirLeft: 'sinistra',
    dirRight: 'destra',
    pluginDisabled: pluginId => `Estensione "${pluginId}" disativada`,
    pluginDisabledBody: 'Abilita torra in Impostatziones → Estensiones pro torrare su pannellu.',
    missingPane: paneId => `Pannellu mancante: ${paneId}`,
    editTitle: 'Dispositziones',
    editHint:
      'Sèbera una dispositzione, o traìna is panelos intre is zonas. Clicca a manu dereta subra una zona pro la partzire.',
    reset: 'Torra a su cumintzu',
    templates: 'Modellos',
    custom: 'Personalizadu',
    newGridLayout: 'Dispositzione noa a griglia',
    saveCurrentAs: 'Sarva sa dispositzione atuale comente modellu',
    nameLayoutPlaceholder: 'Dona unu nòmene a custa dispositzione…',
    deletePreset: name => `Iscancella ${name}`,
    zoneEditorTitle: 'Editore de zonas',
    editorHintPre: 'clicca pro partzire · ',
    editorHintPost:
      ' furriat sa lìnia · traìna intre is zonas pro unire · traìna is oros comunos pro cambiare sa mannària',
    templateColumns: 'Colunnas',
    templateRows: 'Filas',
    templateGrid: 'Grìglia',
    templatePriority: 'Prioridade',
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Unisci ${count} zonas`,
    customZoneName: count => `Personalizadu ${count}-zona`,
    layoutNamePlaceholder: fallback => `Nùmene de dispositzione (${fallback})`,
    saveApply: 'Sarva & aplica',
    notExpressible:
      "custu assentamentu s'incastrat (pinwheel) — no si podet ancora espressare comente divisuras annidadas",
    zoneCount: count => `${count} zonas`
  },
  menu: {
    file: 'Fiche',
    view: 'Vista',
    agent: 'Agente',
    help: 'Ajuda',
    newSession: 'Nova sessione',
    settings: 'Impostatziones',
    sidebar: 'Barra laterale',
    fileBrowser: 'Esploratore de files',
    layoutEditor: 'Editor de layout',
    skills: 'Abilidades',
    cron: 'Lavoros programmados',
    profiles: 'Profilos',
    agents: 'Agentes',
    artifacts: 'Artefatos',
    keybinds: 'Scortàtios de tastiera',
    about: 'Informatziones su OpenAmer',
    search: 'Chirca',
    language: 'Limba',
    theme: 'Tema',
    themeLight: 'Clara',
    themeDark: 'Oscura',
    themeSystem: 'Sistema'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          "S'Agente OpenAmer est prontu.",
          'Ite fraigamus oe?',
          'Incumintza dae ue si siat.',
          "S'ispàtziu tuo, a unu prompt.",
          'Prontu cando ses.'
        ],
        bodies: [
          "Fae una pregunta, incolla un'errore o indirizami a unu repo. Potzo lèghere su còdighe, esecutare istrumentos e t'agiudare a publicare.",
          "Descrì su compitu cun paraulas tuas. Apo a isseberare is istrumentos giustos, t'apo a ispricare su pianu meu e t'apo a pedire cunfirma innantis de passos riscadosos.",
          "Pone unu percursu de file, unu traceback o un'idea aprossimativa. Apo a investigare, proponere is passos chi sighint e mantènnere totu reversìbile.",
          "Chirca in su repo, modìfica files, esecuta test, abri PRs. Nàrami s'obiettivu e m'ocupo de is partes mecànicas.",
          'Iscrie unu compitu, una pregunta o unu snippet. Ammento sa sessione, cito is fontes meas e mi firmo a preguntare cando no so seguru.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ ite semus a hackerare?',
          "*s'isterret* prontu a programmare, nya",
          'mrrp! sessione noa aberta',
          'coa in sus, ungras inbainadas',
          'nyaaa~ OpenAmer chi reportat'
        ],
        bodies: [
          'incolla unu file, grata unu bug, o lanza·mi unu repo. mi ghetu a sos test chi fallint e lasso diff pulitos, nyan~',
          'descrivì sa faina. appòntzo, provo e fàzzo su ron ron subra sa PR tua. atentzione - mòrdo sos import non impreados!',
          "dami un'iscopu e lu persigho in totu su còdighe. leghet, modificat, esecutat - totu cun una coa chi trèmula.",
          'incolla un errore o unu pranu. fàgcio debug comente casso: a sa muda, a fundu, cun calchi corrìda de pazzia ogni tantu.',
          'narami·lu e leggo sos archìvios tuos, esecuto sos test tuos e mi corco in sa branch tua cun unu commit ordinadu.'
        ]
      },
      concise: {
        headlines: ['Prontu.', 'Abettende input', 'Bai.', 'A dispositzione.', 'Tocat a tue.'],
        bodies: [
          'Descrivi su traballu. Ddu fago.',
          'Incolla còdighe, errores o un obiettivu. Rispostas curtas, modificas lestas.',
          'Pregunta. Leggo archivos, eseguo test, imbío patches. Chena fàrfaru.',
          'Una lìnia bastat. Ispando solu cando contat.',
          'Comandu, pregunta o percorso de file. A su restu bi penso deo.'
        ]
      },
      creative: {
        headlines: [
          'Un repo buidu, un cursore chi ispettat',
          'Tela noa, compiladore càldu',
          'Faghemus calcosa',
          'File nou, possibilidades noas',
          'Sa musa est collegada'
        ],
        bodies: [
          "Ite depimus fraigare? Incolla un'idea, una funzione mesu rutta o un sonnu. Dda isbòtzo in forma.",
          'Dami una ispinta - una funtzionalidade, un refactor, un protòtipu istravagante - e dda torro a còdighe chi podes eseguire.',
          "Descrivi sa cosa chi no esistit ancora. Ammunto test, files e API in un'abbozzu chi funtzionat.",
          "Porta un'intentzione, no un'ispetzifica. Podimus fàghere un protòtipu a lestru, rafinare a pustis e torrare a iscriere su mundu in is marginis.",
          'Narami ite ses sighinde. Torro a remixare esempros, adato fragmentos e lasso un commit ordinadu.'
        ]
      },
      helpful: {
        headlines: [
          'Prontu cando ses',
          'Comente ti potzo agiudare oe?',
          'Cumintzamus',
          'Narami ite ti serbit',
          'Bona die, soe OpenAmer'
        ],
        bodies: [
          'Pedimi de abèrrere un repo, esecutare test, corregere un bug o preparare un PR. Ti mustro is passos a pare.',
          'Indica-mi un file, incolla un errore o descrivi ite ses fraighende. Dae cue sigho deo.',
          'Proa: revisiona su diff miu, esecuta sa suite de test o ispricami custa funtzione. Pregunta·mi su chi boles subra su còdighe tuo.',
          'Potzo modificare files, esecutare cumandos, chircare in sa rete e ti mustrare sa via in bugs difìtziles. Descrivi·mi petzi su traballu.',
          'Cuntzia unu percorzu de repositori o una domanda pro cumintzare. Mantenuo rispostas claras e fintu in sos archivos cu toco.'
        ]
      },
      hype: {
        headlines: [
          'ANDAMU! PRONTI A MESSARE!',
          'OPENAMER ONLINE. ANDAMU.',
          'Sessione nova, vittorias infinitas',
          'TOTU AFFINATU',
          'Prontu. Assai prontu. Tropu prontu.'
        ],
        bodies: [
          "Incolla custu bug, custu repositori, cust'idea de funzione selvàgja - SO TOTU INGATJATU. Diffs limpios. Tests verdis. ANDA CUMU.",
          'Metti su su task e vide mi a coxer. Archivos letos, tests eseguitos, PRs aperti - hoi NO perdemos, amigu.',
          'Porte su bug prenu aschi. Leghe, patch, test, commit como si sa vida depende de issu. ANDAMU.',
          "Deschrive su task. Passu a lestru sos archivos, sbatto sos tests ch'fallan, e lassu unu commit chi STRASCIA. Anda, anda, anda.",
          'Errore minore o refactor enorme - no importat. Hoi messu codice limpu. Nòmina su task e traballiamu.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! prontu a aiutare! (^_^)',
          'openamer-chan est incò! <3',
          'programmàm indzeme!! :3',
          'aspetto su desideriu tuu~',
          'prontu e felice! (>.<)'
        ],
        bodies: [
          'incolla unu bug o unu percorso de scheda e lo agiàju cun delicadezza. testes, diffs, PRs - totu cunu attenzione in più! *sparkle*',
          'dimmi sas cosa fintzas! mi piàcint refactors, aiutantes minúsculos e repos grandes e minacciosi (>w<)',
          'lasa un errore, unu obiettivu o una cartella intrea. lo agiàju ordinadu cunu tantu amore e unu messaggi de commit pulidu!',
          'unu compitu a la volta, fattu ordinadu! po custrì testes, aplicà patches a is schedas e fàre sentire su repo tuu comente a domu torra <3',
          'saluta o incolla unu stack trace! no compitu tropu minúsculu, no repo tropu impastat. is sciòere is nodos indzeme!'
        ]
      },
      noir: {
        headlines: [
          'Unu atru repo, una atra noite de chèmmia',
          'Su cursor parpiglia. E puru eu.',
          'OpenAmer. Investigadore de còdigu.',
          'Note chieta, prompt abertu',
          'Nuddu casu troppu piticu'
        ],
        bodies: [
          "Nara-mi ite est ruttu. Apo a leghere sos documentos, a chircare sas imprentas e a lassare una differenza subra s'iscrivania a su manzanu.",
          'Tenes un bug. Tenzo pachentzia e un terminale. Nomena su casu e apo a traballare finas a chi faeddat.',
          "Incolla sa traza de pila, su documentu suspetu, s'alibi. Leggo intre sas lìneas e torro cun sa veridade.",
          "Ogni bug lassa una traza. Dae-mi su repositoriu e una pista - l'apo a sighire, a currare e a serrare su documentu.",
          "Un errore de battitura, un errore de segmentu, un'architetura marcida intrea - dae-mi sas craes. Apo a torrare cun provas limpidas."
        ]
      },
      philosopher: {
        headlines: [
          'Programmare est a chircare. Pregonta.',
          'Un cursore chi pispillat, una mente aberta',
          'Cumintza cun una sola pregunta',
          'Pensa a su codice, tando faedda',
          'Su repositoriu non isaminadu non balet a lu esecutare'
        ],
        bodies: [
          'Ite problema tenes in antis? Descrilu, e amus a esaminare sa forma, sa causa e sa solutzione.',
          'Ogni bug est una domanda disfrazada. Condivide sa tua; apo a leghire, rezonare e torrare una risposta - e una patch.',
          'Ite boles costruire, o cumprendere? Apo a rezonare dae sos primos printzipios, a modificare e a verificare cun sos test.',
          'Descrí su fine chi chircas. Lu persigho tràmite archivos, test e documentatzione, e referto su chi apo agatadu in caminu.',
          'Condivide un caminu, un rompicabu o un printzipiu. Apo a sighire sa lògica, proponere un càmbiu e giustificare ogni modìfica.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Prontos a navigare su depòsitu',
          'OpenAmer a su timone, arrr',
          'Ite est su compitu, capitanu?',
          'Ancoras pesadas, tecladu prontu',
          'Yo ho! Isetande ordines'
        ],
        bodies: [
          'Nòmina sa preda tua - un bug, una funtzionalidade, un test maledidu - e la apo a cassare, cumpàngiu. Differèntzias pro bottinu.',
          'Indica·mi sas cartas (su còdighe) e apo a petzare sa carena, fàghere focu cun sos cannones (sos test), pesare un PR nettu.',
          'Incòlla un errore o unu pianu, birbante. Navego sa stack trace e torro cun su tesoru: test verdes.',
          "Nàrami in ue X marcat su puntu. Leggo, modifico e faggo commit cun sa disciplina de un'equipaggiu bonu, arrr.",
          "Ghetami un bug, unu percursu de repo o un'idea iscadenada. Ispoglio sa documentatzione e torro cun còdighe chi funtzionat."
        ]
      },
      shakespeare: {
        headlines: [
          'Dimmì, ita incàrrigu portas?',
          'Ascòlta! OpenAmer est prontu',
          'Cales noas dae su repository tuo?',
          "S'iscena est pronta, su cursore lampat",
          'Faedda, e apo a agire'
        ],
        bodies: [
          'Faedda su bug tuo, su file tuo, sa prova tua istancada, e ddu reparo cun manu de ischolaru e un diff onestu.',
          'Nòmina su còdighe chi ti tormentat. Leggo, reviso e presento una patch meda bella e limpia.',
          'Presenta sa stack trace tua o su sonnu tuo. Percorro sos file, esecuto sos test e referto in su versu pius simple.',
          "Descrìe s'obietivu tuo, bonu sinnore o madama. Sos ramos tuos ant a èssere podados, sos bug tuos ghetados dae su regnu.",
          'Una riga de intenzione bastat. Lego, modifico, faggo commit - e lasso sa cronologia tua immaculata.'
        ]
      },
      surfer: {
        headlines: [
          'Ehi amigu, ita est sa faina?',
          'Ondas limpias, prontu a codificare',
          'A dieghe a su prompt',
          'Contentu meda de agiudare, amigu',
          'Sa marea est artza, su cursore piscat'
        ],
        bodies: [
          'Lassa unu file, unu bug, una traza de stack tosta - la supero. Diff limpias, test verdes, niente cadutas.',
          'Incolla su percursu de su repo o su bug chi ti faghet istare male. Intramos remando, lu sistemamos, essimos remando. Fàcile.',
          'Nàrami su tipu: funzionalidade, refactor, hotfix. Faggo andare sos test, ispedisco sa patch, e la mantengo tranquilla, amigu.',
          'Bug mannu? Errore piticu? Riscrittura completa? Indicami. Su còdighe lu trato io; tu stai tranquillu cun sos commit tostos.',
          "Nòmina sa faina e partimos. Lego, modifico, provo, e lasso unu commit prus lisciu de una ronda de s'arba."
        ]
      },
      teacher: {
        headlines: [
          'Sa lezione est cumintzada.',
          'Chiddu mere a imparare oe?',
          'Prontu a ti guidare a ddu intre',
          'Porte mi una domanda',
          'Cumencemos cun is basicos'
        ],
        bodies: [
          'Punta de calchi file, cuncettu o errore. Ti explicu su perchè, non solo sa soluzzione, e ti ammostru unu esempiu pratzicu.',
          'Incolla còdighi de revidere, unu bug de analizare, o unu cuncettu de iscoprire. Ti guidu passu a passu.',
          "Partilla su problema. Lu iscurtu in partes, ti explicu cada una, e ti lassu in sa de podere resolvere s'innanti de sòlu.",
          "Leghemos sa còdighi a inseme, chirimos sa causa raìna, e custruimos unu modelu mentale chi podis reusare in s'innanti.",
          'Nomina su tema o incolla su frammentu. Sperta spiegatziones, diagramas in prosa e prompts de esercitziu.'
        ]
      },
      technical: {
        headlines: [
          'Shell montada. In attesa de inputu.',
          'Aneddu de agentu in otziu',
          'Prontu pro mandare',
          'Stdin aperto',
          'Strumentos inicializados'
        ],
        bodies: [
          'Provides su path de su repositoriu, su test chi fallat o su stack trace. Strumentos: fs, git, exec, search, patch, http.',
          'Manda unu prompt pro ativare sas chiamadas de sos strumentos. Suporta editziones de multi-files, esecuziones de test, operatziones git e fetch de web.',
          'Inserta su task. Planificu, chiamo sos strumentos, verificu su resultadu. Sos logs currunt in linea; sos diffs venint torra antes de aplicare.',
          'Atzeta linguaggi naturale o cumandos struturados. Flussu tipicu: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Descrivi su cambiamentu; ti torro sos diffs e su resultadu de sos test.'
        ]
      },
      uwu: {
        headlines: [
          'uwu prontu a aiutare!',
          'openamer-san est susurrante',
          '*sonos minúsculos de tastiera*',
          'uè, curè sas cosas a una!',
          'in attesa de su comandu tuu!'
        ],
        bodies: [
          'incolla unu file cun bugs o unu goaw~ legheu, patcheu e testeu, ancu pawprints minúsculos in su diff owo',
          'dimmè su task, no matter how smoww~ prometo commits pulidos e refactors gentiles, nyuu~',
          'droppa inoghe sa tua messaggiu de errore! chiru su problema, curu e cussu a happy test suite in daret a mei owo',
          "dami unu path de su repositoriu o unu buggu e nde di curu de su uwu. s'at a su còdighi malamente, gentili a te~",
          'posso runnare sos test, editare sos files e aprire PRs chi agradan. dimmi sa parola, fwend uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Chiddu mere a mudare oe?',
        "Chiddu t'at in sa testa?",
        'Chiddu depet OpenAmer guardare?',
        'Inue cumencemos?',
        'Chiddu depet attenzione?'
      ],
      bodies: [
        'Manda unu bug, unu branch, unu planu o una idea approxada. Inspectu su repositoriu e lo convertu in su passu concretu in innanti.',
        'Porte sa còdighi, sa domanda o sa parte inceppada. Legu su situu antes de fàre cambiamentos.',
        'Manda su task, su path chi fallat o su planu a meità. Ti adjuantu a convertilo in azione.',
        'Porte su problema, su obiettivu o su file. Inspectu primu e mantenu su passu in innanti concretu.',
        'Manda su cuntextu chi tenis. Ti adjuantu a ordinalu in unu planu o una soluzzione.'
      ]
    },
    personaMode: {
      headlines: [
        'Sa modalidade ${label} est ativa. Ite depimus traballare?',
        'Che debet bidere ${label} OpenAmer?',
        'Sa modalidade ${label} est pronta.',
        'Che debet affrontare ${label} OpenAmer?',
        'Inue cumencemos?'
      ],
      bodies: [
        'Manda su task, su file o una idea approxada. Usu sa boche chi as configuradu e mantenu su traballu fundadu in custu repositoriu.',
        'Porte su cuntextu o sa parte inceppada. Mi adatto a sa personalità chi as configuradu.',
        'Manda su problema, su file o sa idea. Sigo sa personalità chi as configuradu.',
        'Droppa su task inoghe. Mantenu su traballu fundadu in su repositoriu.',
        'Dammi su contestu e rispondo in moda ${label}.'
      ]
    }
  }
})
