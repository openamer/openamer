import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// rm — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const rm = defineLocale({
  common: {
    apply: 'Applitgar',
    back: 'Enavos',
    save: 'Memorisar',
    saving: 'Vegn memorisà…',
    cancel: 'Annullar',
    change: 'Midar',
    choose: 'Tscherner',
    clear: 'Stizzar',
    close: 'Serrar',
    collapse: 'Reducir',
    confirm: 'Confermar',
    connect: 'Connectar',
    connecting: 'Vegn connectà…',
    continue: 'Cuntinuar',
    copied: 'Copià',
    copy: 'Copiar',
    copyFailed: "Copiar n'è betg reussì",
    delete: 'Stizzar',
    docs: 'Documentaziun',
    done: 'Finì',
    error: 'Errur',
    expand: 'Extender',
    failed: 'Fallì',
    formatJson: 'Formatar JSON',
    free: 'Liber',
    loading: 'Chargia…',
    notSet: 'Betg definì',
    refresh: 'Actualisar',
    remove: 'Allontanar',
    replace: 'Substituir',
    retry: 'Pruvar puspè',
    run: 'Executar',
    send: 'Trametter',
    set: 'Definir',
    skip: 'Sursiglir',
    update: 'Actualisar',
    on: 'Activ',
    off: 'Inactiv',
    tryHint: term => `Provà “${term}”`
  },
  fileMenu: {
    revealFinder: 'Mussar en Finder',
    revealExplorer: 'Mussar en File Explorer',
    revealFileManager: "Avrir l'ordinatur cuntegnent",
    revealInSidebar: "Mussar en l'arbre da datotecas",
    copyPath: 'Copiar il percurs',
    copyRelativePath: 'Copiar il percurs relativ',
    rename: 'Renomnar…',
    delete: 'Stizzar',
    renameTitle: 'Renomnar',
    renameLabel: 'Nov num',
    deleteBody: 'El vegn spustà en la reschatta — ti pos il restituir da là.',
    pathCopied: 'Percurs copià',
    deleteTitle: name => `Eliminar ${name}?`
  },
  boot: {
    errors: {
      gatewayConnectionLost: 'Connexion al gateway persa',
      gatewaySignInRequired: "S'annunziar al gateway è necessari",
      ipcBridgeUnavailable: "La punta IPC dal desktop n'è betg disponibla.",
      backgroundExited: 'Il process da fund da OpenAmer è terminà.',
      backgroundExitedDuringStartup: "Il process da fund da OpenAmer è terminà durant l'aviada.",
      backendStopped: 'Backend fermà',
      desktopBootFailed: "L'aviada dal desktop ha fallì"
    },
    failure: {
      title: "OpenAmer n'ha betg pudì s'avviar",
      description:
        "Il gateway en il fund n'è betg s'avvià. Prova in dals pass da recuperaziun sutvart. Nagut qua na stizza tes chats u tes parameters.",
      remoteTitle: "S'annunziar al gateway remot è necessari",
      remoteDescription:
        "Tia sessione dal gateway remot è scadida. S'annunzia danovamain per reconnectar. Nagut qua na stizza tes chats u tes parameters.",
      retry: 'Empruvar danovamain',
      repairInstall: "Reparar l'installaziun",
      useLocalGateway: 'Utilisar il gateway local',
      gatewaySettings: 'Parameters dal gateway',
      back: 'Enavos',
      openLogs: 'Avrir ils logs',
      repairHint: "La reparaziun executescha puspè l'installatur e po durar in pèr minutas sin in computer nov.",
      signOutAndSignIn: "Sortir & s'annunziar",
      remoteFailureHint:
        "Controlla l'URL dal gateway e l'annunzia sut Parameters dal gateway, u midar al gateway local.",
      hideRecentLogs: 'Zuppentar ils logs recents',
      showRecentLogs: 'Mussar ils logs recents',
      signedInTitle: 'Annunzià',
      signedInMessage: 'Reconnectar al gateway remot…',
      signInIncompleteTitle: 'Annunzia betg cumpletta',
      signInIncompleteMessage: "La fanestra d'annunzia è vegnida serrada avant che l'autentificaziun füss finida.",
      signInFailed: 'Annunzia fallida',
      signInToRemoteGateway: "S'annunziar tar il gateway remot",
      identityProvider: "Voss purschider d'identitad",
      remoteSignInHint: signInLabel =>
        `S'estaca da la session dal browser remot salvada, po opens ${signInLabel}. Usà il gateway local per cambiar cun il backend integrà.`,
      signInWithProvider: provider => `S'inscriver cun ${provider}`
    },
    ready: 'OpenAmer Desktop è pront',
    steps: {
      connectingGateway: 'Connexiun al gateway live dal desktop',
      loadingSettings: 'Chargiar las preferenzas da OpenAmer',
      loadingSessions: 'Chargiar las sesiuns recentas',
      startingDesktopConnection: 'Aviar la connexiun dal desktop',
      startingOpenAmerDesktop: 'Aviar OpenAmer Desktop…'
    },
    desktopBootFailedWithMessage: message => `Boot dal desktop echegi: ${message}`
  },
  notifications: {
    region: 'Notificaziuns',
    hide: 'Zuppar',
    show: 'Mussar',
    clearAll: 'Stizzar tut',
    dismiss: 'Sbittar la notificaziun',
    details: 'Detagls',
    copyDetail: 'Copiar il detagl',
    copyDetailFailed: 'Betg pussibel da copiar il detagl da la notificaziun',
    backendOutOfDateTitle: 'Backend betg actual',
    backendOutOfDateMessage:
      'Voss backend OpenAmer è pli vegl che questa versiun desktop e pudess betg funcziunar correctamain. Actualisar per als aliniar.',
    installMethodUnsupportedTitle: "Metoda d'installaziun betg sustegnida",
    updateOpenAmer: 'Actualisar OpenAmer',
    updateReadyTitle: 'Actualisaziun pronta',
    seeWhatsNew: 'Vesa las novitads',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT dovra ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'La ElevenLabs ha resg a la API key (401).',
      gatewayAuthFailed: 'La autenticaziun da la gateway ha fallida — controlla il tûc API_SERVER_KEY.',
      methodNotAllowed:
        'Il backend da la desktop ha resg a quella request (405 Method Not Allowed). Prova a reaviar OpenAmer Desktop.',
      microphonePermission: 'La permissiun da la microfon è stada negà.',
      openaiRejectedApiKey: 'OpenAI ha resg a la API key.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI ha refutà la clav a API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS serve da VOICE_TOOLS_OPENAI_KEY u OPENAI_API_KEY.'
    },
    more: count => `${count} ulteriurs ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} nova midada${count === 1 ? '' : 's'} disponibla.`,
    voice: {
      configureSpeechToText: 'Configura il speech-to-text a utilisar il voice mode.',
      couldNotStartSession: 'Nun se po avia il session da voice.',
      microphoneAccessDenied: 'Access da la microfon negà.',
      microphoneConstraintsUnsupported: 'I constraints da la microfon no son suportads da quell device.',
      microphoneFailed: 'La microfon ha fallida.',
      microphoneInUse: 'La microfon è già in utilis da ina app.',
      microphonePermissionDenied: 'La permissiun da la microfon è stada negà.',
      microphoneStartFailed: 'Nun se po avia il registrason da la microfon.',
      microphoneUnsupported: 'Quel runtime no sustegna il registrason da la microfon.',
      noMicrophone: "Noss microfon n'era stada chasa.",
      noSpeechDetected: "Noss parla n'era stada detecttada.",
      playbackFailed: 'Il riproduzzun da la voice ha fallida.',
      recordingFailed: 'Il registrason da la voice ha fallida.',
      transcriptionFailed: 'La transcription da la voice ha fallida.',
      transcriptionUnavailable: 'La transcripziun vocal è nagin disponibla.',
      tryRecordingAgain: 'Tenta de registrer eifne.',
      unavailable: 'Vocal nu es disponibla.'
    },
    native: {
      approvalTitle: 'Aprova è nì.',
      approveAction: 'Aprova.',
      rejectAction: 'Refusa.',
      inputTitle: "Input n'è nì.",
      inputBody: 'OpenAmer è in attesa da la tua responsa.',
      turnDoneTitle: 'OpenAmer ha finì.',
      turnDoneBody: 'La responsa è pronta.',
      turnErrorTitle: 'La turn è fallida.',
      backgroundDoneTitle: 'La taschada da far ha finì.',
      backgroundFailedTitle: 'La taschada da far è fallida.',
      creditsTitle: 'Crèdits.'
    }
  },
  titlebar: {
    showSidebar: 'Mussar la barra laterala',
    search: 'Tschertgar',
    searchTitle: 'Tschertgar sesiuns, vistas ed acziuns',
    swapSidebarSides: 'Midar las varts da la barra laterala',
    swapSidebarSidesTitle: 'Midar las varts da las sesiuns e dal navigatur da datotecas',
    hideRightSidebar: 'Zuppar la barra laterala dretga',
    showRightSidebar: 'Mussar la barra laterala dretga',
    muteHaptics: 'Deactivar il feedback haptic',
    unmuteHaptics: 'Activar il feedback haptic',
    openSettings: 'Avrir ils parameters',
    openStarmap: 'Avrir il grafic da la memoria',
    openKeybinds: 'Scursanidas da tastatura',
    layoutEditor: 'Editur da layout',
    layoutEditorTitle: 'Editur da layout — ⌘-clic resetta il layout',
    hideSidebar: 'Nascondi la sidebar.',
    minimize: 'Minimar',
    maximize: 'Maximar',
    closeWindow: 'Serrar'
  },
  keybinds: {
    title: 'Scursanidas da tastatura',
    search: 'Tschertgar scursanidas…',
    rebind: 'Redefinir',
    reset: 'Resettar a la valur predeterminada',
    resetAll: 'Resettar tut',
    pressKey: 'Premer in tast…',
    actions: {
      'session.prev': 'Sesiun precedenta',
      'session.slot.1': 'Midar a la sesiun recenta 1',
      'session.slot.2': 'Midar a la sesiun recenta 2',
      'session.slot.3': 'Midar a la sesiun recenta 3',
      'session.slot.4': 'Midar a la sesiun recenta 4',
      'session.slot.5': 'Midar a la sesiun recenta 5',
      'session.slot.6': 'Midar a la sesiun recenta 6',
      'session.slot.7': 'Midar a la sesiun recenta 7',
      'session.slot.8': 'Midar a la sesiun recenta 8',
      'session.slot.9': 'Midar a la sesiun recenta 9',
      'session.focusSearch': 'Tschertgar sesiuns',
      'session.togglePin': 'Fixar / schliar la sesiun actuala',
      'workspace.newWorktree': 'Nov worktree',
      'composer.focus': 'Focar il componer',
      'composer.modelPicker': 'Avrir il selector da models',
      'composer.voice': 'Cumenzar / fermar conversaziun vocala',
      'view.toggleSidebar': 'Alternar la barra laterala da sesiuns',
      'view.toggleRightSidebar': 'Alternar il navigatur da datotecas',
      'view.toggleReview': 'Alternar il panell da revisiun',
      'view.showFiles': 'Mussar il navigatur da datotecas',
      'composer.help': 'Agid spert',
      'composer.history': 'Alternar popover / istorgia',
      'composer.cancel': 'Serrar popover · annullar execuziun',
      'keybinds.openPanel': 'Apre busadra da tastiera',
      'nav.commandPalette': 'Apre palette da comant',
      'nav.commandCenter': 'Apre centre da comant',
      'nav.settings': 'Apre settagi',
      'nav.profiles': 'Apre profilas',
      'nav.skills': 'Apre capacitads',
      'nav.messaging': 'Apre messag',
      'nav.artifacts': 'Apre artifakt',
      'nav.cron': 'Apre missiuns programads',
      'nav.agents': 'Apre agjents',
      'session.new': 'Nova sessiun',
      'session.newTab': 'Nova tab da sessiun',
      'session.newWindow': 'Nova fenestra',
      'session.next': 'Prossima sessiun',
      'view.showTerminal': 'Mutar terminal',
      'view.newTerminal': 'Nova terminal',
      'view.nextTerminal': 'Proxama terminal',
      'view.prevTerminal': 'Precedenta terminal',
      'view.closeTerminal': 'Clauder terminal',
      'view.terminalSelection': 'Mandar selecziun a composer',
      'view.closeTab': 'Clauder tab',
      'view.reopenTab': 'Tornar aver a tab fcloseer',
      'view.flipPanes': 'Scambiar bar lateral partis',
      'appearance.toggleMode': 'Mutar liet / scura',
      'profile.default': 'Commutar a profil predef',
      'profile.switch.1': 'Commutar a profil 1',
      'profile.switch.2': 'Commutar a profil 2',
      'profile.switch.3': 'Commutar a profil 3',
      'profile.switch.4': 'Commutar a profil 4',
      'profile.switch.5': 'Commutar a profil 5',
      'profile.switch.6': 'Commutar a profil 6',
      'profile.switch.7': 'Commutar a profil 7',
      'profile.switch.8': 'Commutar a profil 8',
      'profile.switch.9': 'Commutar a profil 9',
      'profile.switch.10': 'Cambie a il profil 10',
      'profile.switch.11': 'Cambie a il profil 11',
      'profile.switch.12': 'Cambie a il profil 12',
      'profile.switch.13': 'Cambie a il profil 13',
      'profile.switch.14': 'Cambie a il profil 14',
      'profile.switch.15': 'Cambie a il profil 15',
      'profile.switch.16': 'Cambie a il profil 16',
      'profile.switch.17': 'Cambie a il profil 17',
      'profile.switch.18': 'Cambie a il profil 18',
      'profile.next': 'Prossim profil',
      'profile.prev': 'Previ profil',
      'profile.toggleAll': 'Commuta vista da tuttis ils profils',
      'profile.create': 'Crea profil',
      'composer.send': 'Mande mesagge',
      'composer.newline': 'Inseris linna',
      'composer.steer': 'Guida il turn in corsa',
      'composer.queue': 'Met en file mesagge',
      'composer.sendQueued': 'Mande il turn en file prossim',
      'composer.mention': 'Refer files, cartells, URLs',
      'composer.slash': 'Paletta da comandi /'
    },
    subtitle: open => `Clicca n'atallà per rebindà · ${open} riapra quest panel.`,
    set: 'settag',
    conflictWith: label => `Era bindà a “${label}”`,
    categories: {
      composer: 'Compositur',
      profiles: 'Profilas',
      session: 'Sessiun',
      navigation: 'Navigacion',
      view: 'Vista'
    }
  },
  language: {
    label: 'Lingua',
    description: "Tscherna la lingua per l'interfatscha dal desktop.",
    saving: 'Salvament da la lingua…',
    saveError: 'Actualisaziun da la lingua fallida',
    switchTo: 'Midar la lingua',
    searchPlaceholder: 'Tschertgar linguas…',
    noResults: 'Naginas linguas chattadas'
  },
  settings: {
    closeSettings: 'Serrar las configuraziuns',
    exportConfig: 'Exportar configuraziun',
    importConfig: 'Importar configuraziun',
    resetToDefaults: 'Restabilir las valurs predefinidas',
    resetConfirm: 'Restabilir tuttas las configuraziuns sin las valurs predefinidas da OpenAmer?',
    exportFailed: 'Exportaziun fallida',
    resetFailed: 'Restabiliment fallì',
    nav: {
      providers: 'Furniturs',
      providerAccounts: 'Contos',
      providerApiKeys: 'Clavs API',
      providerCustomEndpoints: 'Endpointz particulars',
      gateway: 'Portal',
      apiKeys: 'Utensils e clavs',
      keybinds: 'Scurs da tastiera',
      keysTools: 'Utensils',
      keysSettings: 'Setturas',
      mcp: 'MCP',
      archivedChats: 'Chats archivà',
      about: 'Sur',
      billing: 'Facturaz',
      notifications: 'Notificazions',
      plugins: 'Extensiuns',
      groups: {
        chat: 'Chat e respostas',
        connect: 'Access e clavs',
        behavior: 'Comportament',
        surface: 'Interfatscha',
        system: 'Sistem'
      },
      appearanceViews: {
        display: 'Visualisaziun',
        language: 'Linguatg',
        pet: 'Cumpagn',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Model principal',
        fallback: 'Models da reserva',
        auxiliary: 'Models auxiliars',
        subagents: 'Sutagents',
        moa: 'Cumbinaziun da agents'
      }
    },
    notifications: {
      kinds: {
        credits: {
          description: "L'access al credit è en pausa u restabilì.",
          label: 'Alarma da credit'
        },
        approval: {
          label: 'Approvaziun necessaria',
          description: "In comant dà in che tu d'approva o resgna."
        },
        input: {
          label: 'Input necessari',
          description: 'OpenAmer ha questiona o bis ena passewalda o secret.'
        },
        turnDone: {
          label: 'Responsa pronta',
          description: 'In gir finì in mentre OpenAmer era in background.'
        },
        turnError: {
          label: 'Il gir fallì',
          description: 'Il gir finì cun in errur.'
        },
        backgroundDone: {
          label: 'Tascha da background finì',
          description: 'In comant da terminal è finì.'
        }
      },
      test: 'Trametter notificaziun da test',
      testTitle: 'OpenAmer',
      testBody: 'Las notificaziuns funcziunan.',
      testSent:
        'Test tramess. Sche nagut cumpara, controlla las permissiuns da notificaziun da tiu sistem operativ e Focus/Betg desturbar.',
      testUnsupported: 'Quest sistem na sustegna betg notificaziuns natiras.',
      completionSoundTitle: 'Sun da cumplettaziun',
      completionSoundDesc: "Vegn sunà cur ch'in turn d'agent finescha. Tscherna in preset e previsualisescha el qua.",
      completionSoundPreview: 'Previsualisar',
      title: 'Notificazions',
      intro:
        'Notificazions nativa, separabun da notisas in-app. Istu è da dispositiv - ogni computator paga eus settaggs.',
      enableAll: 'Abiltgna notificazions',
      enableAllDesc: 'Interruttura principala. Es in inun silenzi per ogni notificazion qua sota.',
      focusedHint: 'Alarma da cumpliment. Saima in mentre OpenAmer è in background.'
    },
    sections: {
      appearance: 'Apparizenza',
      workspace: 'Spazi da lavur',
      safety: 'Segirezza',
      memory: 'Memoria & Context',
      voice: 'Vusch',
      advanced: 'Avanzà',
      model: 'Modèl',
      chat: 'Chatt'
    },
    searchPlaceholder: {
      about: 'Davart OpenAmer Desktop',
      config: 'Tschertgar configuraziuns...',
      gateway: 'Connexiun al gateway...',
      keys: "Tschera clavs d'API...",
      mcp: 'Tschera servurs MCP...',
      sessions: 'Tschera sessions archivà...'
    },
    config: {
      none: 'Nagin',
      noneParen: '(nagin)',
      builtinOnly: 'Sulet integrà',
      notSet: 'Betg definì',
      commaSeparated: 'Valurs separadas cun comma',
      loading: 'Chargiar la configuraziun da OpenAmer...',
      emptyTitle: 'Nagut da configurar',
      emptyDesc: "Questa secziun n'ha naginas configuraziuns adattablas.",
      failedLoad: "Chargiar las preferenzas n'è betg reussì",
      autosaveFailed: "Autosalvar n'è betg reussì",
      imported: 'Configuraziun importada',
      invalidJson: 'JSON da configuraziun nunvalid',
      keepAwakeTitle: 'Teignair il computer svegli',
      keepAwakeDesc:
        'Impedescha che questa maschina dorma, per che execuziuns lungas u da notg cuntinueschian. Il display po anc vegnir sminuì.'
    },
    credentials: {
      pasteKey: 'Inserir la clav',
      optional: 'Opzional',
      enterValueFirst: "Inserescha l'emprim ina valur.",
      couldNotSave: 'Impussibel da salvar la credenziala.',
      remove: 'Allontanar',
      getKey: 'Obtegnair ina clav',
      saving: 'Salvament',
      pasteLabelKey: label => `Incollar la clav ${label}`
    },
    envActions: {
      credentialActions: 'Acziuns da credenzials',
      manageInKeys: 'Administrar en Clavs API',
      docs: 'Documentaziun',
      hideValue: 'Zuppar la valur',
      revealValue: 'Revelar la valur',
      replace: 'Remplazzar',
      set: 'Definir',
      clear: 'Stizzar',
      actionsFor: label => `Actions per ${label}`
    },
    gateway: {
      loading: 'Chargiar configuraziuns da gateway...',
      unavailableTitle: 'Configuraziuns da gateway betg disponiblas',
      unavailableDesc: "La punt IPC dal desktop n'expona betg las configuraziuns da gateway.",
      title: 'Connexiun da gateway',
      envOverride: "Surscrittura da l'ambient",
      intro:
        "OpenAmer Desktop starta per standard sia atgna gateway locala. Duvra ina gateway remota sche ti vuls che questa app controllescha in backend OpenAmer gia en execuziun sin in'autra maschina u davos in proxy da confidenza. Tscherna in profil sut per dar ad el in host remot propri.",
      appliesTo: 'Vala per',
      allProfiles: 'Tut ils profils',
      defaultConnection: "Connexiun standarda per mintga profil che n'ha betg ina surscrittura propria.",
      envOverrideTitle: "Las variablas d'ambient controllan questa sesiun dal desktop.",
      envOverrideDesc:
        'Betg definir OPENAMER_DESKTOP_REMOTE_URL e OPENAMER_DESKTOP_REMOTE_TOKEN per duvrar la configuraziun salvada sut.',
      cloudNoAgents: {
        before: 'Nagins agents chattads sin quest cont. Crea in en il',
        linkText: 'Portal OpenAmer',
        after: ', lura actualisescha.'
      },
      cloudRefresh: 'Actualisar',
      cloudConnect: 'Colliar',
      cloudConnecting: 'Colliand…',
      cloudDiscoverFailed: 'Impussibel da chargiar tes agents OpenAmer Cloud',
      cloudConnectFailed: 'Impussibel da colliar cun quel agent',
      cloudSignInFailed: "S'annunziar a OpenAmer Cloud n'è betg reussì",
      cloudSignedOutTitle: 'Sortì da OpenAmer Cloud',
      cloudSignedOutMessage: 'La sessione da OpenAmer Cloud è vegnida stizzada.',
      cloudConnectedTitle: 'Collià',
      cloudConnectedPill: 'Collià',
      cloudAgentProvisioning: 'Preparond…',
      remoteUrlTitle: 'URL remot',
      remoteUrlDesc:
        'URL da basa per il backend dal panneau da survista remot. Prefiss da percurs èn sustegnids, per exempel /openamer.',
      probing: "Controllond co quest gateway s'autentifitgescha…",
      probeError:
        "Impussibel da cuntanscher quest gateway anc. Controllescha l'URL — il mètod d'autentificaziun cumpararà cura ch'el respunda.",
      signedIn: "S'annunzià",
      signIn: "S'annunziar",
      enterUrlFirst: "Endatescha l'emprim in URL remot.",
      restartingTitle: 'La connexiun cun la gateway vegn reavviada',
      savedTitle: 'Configuraziuns da la gateway salvadas',
      restartingMessage:
        'OpenAmer Desktop vegn a sa colliar danovamain cun las configuraziuns salvadas — la shell resta averta.',
      savedMessage: 'Salvà per il proxim restart.',
      reachableTitle: 'Gateway remota accessibla',
      signedOutTitle: 'Sortì',
      signedOutMessage: 'Sessione da la gateway remota stizzada.',
      failedLoad: "Chargiar las configuraziuns da la gateway n'è betg reussì.",
      signInFailed: "S'annunziar n'è betg reussì.",
      signOutFailed: "Sortir n'è betg reussì.",
      testFailed: "Test da la gateway remota n'è betg reussì.",
      applyFailed: 'Impussibel da applitgar las configuraziuns da la gateway.',
      saveFailed: 'Impussibel da salvar las configuraziuns da la gateway.',
      sshTitle: 'Colliar via SSH',
      sshDesc:
        'OpenAmer vegn avvià sin il remot sur SSH e tunelà a questa app — nagut da avviar u da expuner sez. Basegna access SSH cun clav funcziunant al host.',
      sshTrustHint: "L'emprima clav da host preschentada è fidada e fixada; midadas pli tard vegnan refusadas.",
      sshHostDesc: 'user@host, u in alias da Host ord ~/.ssh/config.',
      sshHostPick: 'Tscherna in host…',
      sshHostPickDesc: 'In alias da host da ~/.ssh/config, u Persunal per inserir in.',
      sshHostCustom: 'Persunal (inserir a maun)…',
      sshUserTitle: 'Utilisader',
      sshUserDesc: 'Vid = ~/.ssh/config u voss utilisader actual.',
      sshUserPlaceholder: 'da ~/.ssh/config',
      sshPortDesc: 'Vid = 22 u il port da ~/.ssh/config.',
      sshKeyTitle: "Datoteca d'identitad",
      sshKeyDesc: 'Percurs da la clav privata. Vid = ssh-agent u ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Percurs da OpenAmer (opziunal)',
      sshOpenAmerPathDesc: 'Percurs cumplet al binari openamer remot. Vid = auto-detectar.',
      sshOpenAmerPathPlaceholder: 'auto-detectar',
      sshTestConnection: 'Testar SSH',
      sshConnect: 'Connectar',
      sshButtonsHint: 'Salvar vala per la proxima aviada. Connectar reconnectescha ussa.',
      sshIncompleteHost: 'Inserir in host SSH avant connectar.',
      sshErrUnreachable: 'Impussibel da cuntanscher quel host via SSH. Controllar il host, il port e vossa rait.',
      sshErrAuth:
        'Autentificaziun SSH fallida. Chargar vossa clav en il ssh-agent (ssh-add) u definir in IdentityFile en ~/.ssh/config — OpenAmer executescha ssh betg interactivamain.',
      sshErrHostKey:
        'La clav dal host è MIDADA dapi vossa ultima connexiun. Verifitgar che quai saja spetgà, lura executar ssh-keygen -R <host> e reconnectar.',
      profileConnection: profile =>
        `Connessiun usàt solma quand “${profile}” è il profil activ. Scelga 'Usar gateway default' per remover l'override.`,
      modeTitle: 'Modalità da connessun',
      localTitle: 'Local portal',
      localDesc: 'Initzializza in back-end privà su localhost. Stu è il default e funczi in offline.',
      inheritTitle: 'Daba il pont default',
      inheritDesc: 'Elimina il suprima daûr deû proifili e daba la connection default.',
      remoteTitle: 'Pont remota',
      remoteDesc: 'Collega shell daûra a in back-end OpenAmer remota.',
      remoteAuthHint:
        'I ponts ospitads üsa OAuth u in username e in password; quai self-hosted puder ausa in token da session.',
      cloudTitle: 'OpenAmer en il nivel',
      cloudDesc: 'Entra in once a OpenAmer Cloud e sarbain tranter dals agents e tua account — nus URL da incolla.',
      cloudSignInTitle: 'OpenAmer en il nivel',
      cloudSignIn: 'Entra a OpenAmer Cloud',
      cloudSignedIn: 'Sey in a OpenAmer Cloud',
      cloudNeedsSignIn: 'Entra a OpenAmer Cloud a scouver dals agents e tua account.',
      cloudSignedInDesc: 'Ti es in. Sarbain in agent in bassa; la session a refàtziona automaticamain.',
      cloudAgentsTitle: 'I vostri agents',
      cloudOrgPickerTitle: 'Sarbain in organisaziun',
      cloudOrgSelect: 'Selescha',
      cloudOrgChange: "Tschangia l'org",
      cloudOrgRole: role => `Rol: ${role}`,
      cloudLoadingAgents: 'Cariga dals agents tua…',
      cloudConnectedTo: name => `Conness a ${name}.`,
      cloudStatusLabel: status => `Stadi: ${status}`,
      signOut: 'Esci',
      signInWith: provider => `S'inscriver cun ${provider}`,
      authTitle: 'Autfur',
      authSignedInPassword:
        "Questa gate utilis in numrer e in paf. È tschier in sessiun; la sessiun s'aggiorna automaticamain.",
      authSignedInOauth: "Questa gate utilis OAuth. È tschier in sessiun; la sessiun s'aggiorna automaticamain.",
      authNeedsPassword: "Questa gate utilis in numrer e in paf. Tschiera s'inc a autorisar questa app da desktop.",
      authNeedsOauth: provider =>
        `Quest gateway usa OAuth. S'inscriver cun ${provider} per autorisar quest app desktop.`,
      tokenTitle: 'Token da sessiun',
      tokenDesc:
        'Il token da sessiun dal panel utilis parcher REST e WebSocket. Lassa vaga por mantener il token salv.',
      existingToken: value => `Token existent ${value}`,
      savedToken: 'Salvà',
      pasteSessionToken: 'Mpezza il token da sessiun',
      testRemote: 'Tenta remota',
      saveForRestart: 'Salva per a rena proxima',
      saveAndReconnect: 'Salva e reconnecta',
      diagnostics: 'Diagnostic',
      diagnosticsDesc: 'Abre `desktop.log` in il tschero file — utile quand il gate falla a partir.',
      openLogs: 'Aperi ils registri',
      incompleteTitle: 'Gate remota incompleta',
      incompleteSignIn: 'Inserisci in URL remota e intr a avant da tgun a remota.',
      incompleteToken: 'Inserisci in URL remota e il token da sessiun avant da tgun a remota.',
      incompleteSignInTest: 'Inserisci in URL remota e intr a avant da tenter.',
      incompleteTokenTest: 'Inserisci in URL remota e il token da sessiun avant da tenter.',
      connectedTo: (baseUrl, version) => `Conness a ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshHostTitle: 'Ospit',
      sshHostPickTitle: 'Auv',
      sshPortTitle: 'Pòrt',
      sshReachable: (host, platform) => `Raggiungibel: ${host} (${platform}) — OpenAmer trovat`,
      sshErrNotInstalled:
        'OpenAmer n è stada installa s a la uaurda auv. Installa il lì (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) oppure pònta a la paghe da OpenAmer.',
      sshErrPlatform:
        'Platforma da uaurda n è sustegida. La modalità SSH da OpenAmer Desktop sustegida Linux, macOS e Windows.',
      sshErrTimeout: 'La connessiun SSH è espirada. Il auv po è intrerupta o dormida.',
      sshErrUpdateRequired: 'Actualiza OpenAmer s la uaurda auv prima da connectar cun Desktop SSH.',
      sshErrUnknown: 'La connessiun SSH è fallida.'
    },
    model: {
      applying: 'Applitgond...',
      defaultsLabel: 'Predefiniziuns',
      reasoning: 'Raschunament',
      reasoningOff: 'Deactivà',
      defaultsFailed: 'Betg reussì da salvar las predefiniziuns dal model',
      auxiliaryTitle: 'Models auxiliars',
      resetAllToMain: 'Resettar tuts al model principal',
      auxiliaryDesc:
        'Las incumbensas da gidant vegnan executadas sin il model principal per predefiniziun. Assignescha in model dedicà a mintga incumbensa per surscriver.',
      setToMain: 'Definir sco principal',
      change: 'Mudar',
      autoUseMain: 'auto · utilisar il model principal',
      providerDefault: '(predefiniziun dal purschider)',
      fallbackAdd: 'Agiuntar alternativa',
      fallbackEmpty: 'Nagin models alternativs — il model predefinì vegn duvrà fin che el falla.',
      notInCatalog: "n'è betg en la glista da models da quest purschider — las clomadas pon recurrer ad in backup.",
      tasks: {
        vision: {
          label: 'Visiun',
          hint: 'Analisa da maletgs'
        },
        web_extract: {
          label: 'Extract da web',
          hint: 'Resumaziun da pagina'
        },
        compression: {
          label: 'Compressiun',
          hint: 'Compactaziun dal context'
        },
        skills_hub: {
          label: 'Hub da las abilitads',
          hint: "Tschertga d'abilitads"
        },
        approval: {
          label: 'Approvaziun',
          hint: 'Autoapprovaziun intelligenta'
        },
        mcp: {
          hint: 'Rutaziun dals utensils MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Generaziun da titels',
          hint: 'Titels da sesiuns'
        },
        curator: {
          label: 'Curatur',
          hint: "Revisiun da l'utilisaziun d'abilitads"
        }
      },
      loading: 'Zargar da configuraziun da model...',
      appliesDesc:
        'Si applica a novais sessuras. Utilitza il pick da models en il composer por hot-swapon il chat activ.',
      provider: 'Furnidor',
      model: 'Modell',
      moaDesc:
        "Configura presets numnads che apparessan sco models sut il provider Mixture of Agents. L'agregador è il model activ — el executa ogni pass dal loop d'utensils e la maior part da la costra da l'execution vegnia facturada a si provider.",
      staleAux: (count, names, provider) =>
        `${count} task auxiliar${count === 1 ? '' : 's'} (${names}) girass ancore sus ${provider}, betg sin tias model principal.`,
      otherProviders: 'autri providers',
      setDefault: 'Definir sco standard',
      addPreset: 'Agiuntar preset',
      addReference: 'Agiuntar model da referenza',
      aggregator: 'Agregador'
    },
    providers: {
      disconnectInTerminal: 'Desconnectar (executescha il cumond da stizzar en il terminal)',
      removedTitle: 'Conto stizzà',
      noProviderKeys: 'Naginas clavs API da furniturs disponiblas.',
      searchKeys: 'Tschertgar furniturs…',
      noKeysMatch: 'Nagins furniturs correspundan a tia tschertga.',
      localEndpoint: {
        title: 'Endpoint local / persunalisà',
        description:
          'Fai che OpenAmer puncta sin in endpoint cumpatibel cun OpenAI (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Chargiar furniturs...',
      connectAccount: 'Conectar in cont',
      haveApiKey: 'Has ina clav API invece?',
      intro:
        "S'annunziar cun in abonament — nagina clav API da copiar. OpenAmer exequescha l'annunzia dal navigatur per tai, directamain qua en l'app.",
      connected: 'Conectà',
      collapse: 'Reducir',
      connectAnother: 'Conectar in auter purschider',
      otherProviders: 'Auters purschiders',
      disconnect: 'Disconectar',
      removeConfirm: provider => `Remover ${provider}?`,
      removeExternalGeneric: provider => `${provider} vegn administrà cun sia atgna CLI — allontanescha el là.`,
      removeKeyManaged: provider => `${provider} è configurà cun ina clav API. Allontanescha el sut Clavs API.`,
      removeTerminalConfirm: (provider, command) =>
        `Sconness ${provider}? Quest executa "${command}" in il terminal per limpiar la credenzial.`,
      removeTerminalRunning: provider => `Executaziun da ${provider} disconnect in il terminal…`,
      removedMessage: provider => `${provider} è vegnì allontanà.`,
      failedRemove: provider => `N'ha pas pudì remover ${provider}`
    },
    sessions: {
      loading: 'Chargiar sesiuns archivadas…',
      archivedTitle: 'Sesiuns archivadas',
      archivedIntro:
        "Ils chats archivads èn zuppads en la barra laterala, ma tegnan tut lur messagis. Ctrl/⌘-clicca sin in chat en la barra laterala per l'archivar.",
      emptyArchivedTitle: 'Nagut archivà',
      emptyArchivedDesc: 'Archiva in chat per il zuppar qua.',
      unarchive: 'Dearchivar',
      deletePermanently: 'Stizzar definitivamain',
      restored: 'Restaurà',
      autoArchiveTitle: 'Autoarchivar chats inactivs',
      autoArchiveDesc:
        "Archivar automaticamain chats che ti n'has betg tutgà da tschert temp. Chats fixads vegnan mai archivads, e nagut vegn stizzà — chats archivads vegnan simplamain spustads qua.",
      autoArchiveDaysLabel: 'Archivar suenter',
      autoArchiveDaysUnit: "dis d'inactivitad",
      autoArchiveFailed: "Betg pussaivel dad actualisar l'autoarchiv",
      defaultDirTitle: 'Ordinatur da project standard',
      defaultDirDesc:
        'Novas sesiuns cumenzan en quest ordinatur, nun che ti tschernias in auter. Lascha el betg definì per utilisar tes ordinatur da chasa.',
      defaultDirUpdated:
        'Ordinatur da project standard actualisà — cumenza in nov chat (Ctrl/⌘+N) per che quai entria en vigur',
      change: 'Mida',
      choose: 'Tscherna',
      clear: 'Stizza',
      notSet: 'Betg definì',
      failedLoad: 'Betg pussaivel da chargiar sesiuns archivadas',
      unarchiveFailed: "Dearchivar n'è betg reussì",
      deleteFailed: "Stizzar n'è betg reussì",
      updateDirFailed: "Betg pussaivel dad actualisar l'ordinatur standard",
      clearDirFailed: "Betg pussaivel da stizzar l'ordinatur standard",
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Eliminar permanentament "${title}"? Quest n'è pas reversibel.`,
      defaultsTo: label => `Default a ${label}.`
    },
    toolsets: {
      loadingConfig: 'Chargiar la configuraziun',
      savedTitle: 'Credenzial memorisà',
      removedTitle: 'Credenzial allontanà',
      set: 'Definì',
      notSet: 'Betg definì',
      selectedTitle: 'Furnitur tschernì',
      failedLoad: "Chargiar la configuraziun dals utensils n'è betg reussì",
      noProviderOptions:
        "Quest set da utensils n'ha naginas opziuns da provider — activescha el e funcziunescha cun tia configuraziun actuala.",
      noProviders: 'Nagins providers èn disponibels per quest set da utensils ussa.',
      ready: 'Pront',
      needsSignIn: "Basegna s'annunziar",
      needsSetup: 'Basegna configuraziun',
      openamerIncluded: "Inclus cun in abunament OpenAmer — s'annunziar en il OpenAmer Portal per activar.",
      openamerAuthNeededTitle: "S'annunziar en il OpenAmer Portal",
      openamerAuthSignIn: "S'annunziar",
      openamerAuthDoneTitle: 'OpenAmer Portal connectà',
      openamerAuthDoneMessage: "Tes backends d'abunament èn ussa activs.",
      openamerAuthFailed: "L'annunzia en il OpenAmer Portal n'è betg cumpletta",
      noApiKeyRequired: 'Nagina clav API necessaria.',
      postSetupInstalledHint: "Installà. Puspè exequir la configuraziun mo sch'insatgi è rutt.",
      postSetupRun: 'Exequir la configuraziun',
      postSetupRerun: 'Puspè exequir la configuraziun',
      postSetupInstalled: 'Installà',
      postSetupRunning: 'Installond…',
      postSetupStarting: 'Lantschond…',
      postSetupCompleteTitle: 'Configuraziun cumpletta',
      postSetupErrorTitle: 'Configuraziun terminada cun errurs',
      webCapabilityUnset: 'betg endrizzà',
      webUseForSearch: 'Duvrar per tschertgar',
      webUseForExtract: 'Duvrar per extractar',
      webUsedForSearch: 'Backend da tschertga',
      webUsedForExtract: "Backend d'extractar",
      loadingModels: 'Chargiar il catalog da models...',
      modelInUse: 'En diever',
      modelDefault: 'predefinì',
      modelInactiveHint: 'Tscherner quest backend emprem per midar ses model.',
      modelSelectedTitle: 'Model tschernì',
      terminalBackend: {
        sectionTitle: "Backend d'execuziun",
        loading: "Controllar ils backends d'execuziun…",
        failedLoad: 'Impussibel da chargiar ils backends da terminal',
        ready: 'Pront',
        needsSetup: 'Dovra configuraziun',
        unavailable: 'Betg disponibel',
        inUse: 'En diever',
        selectedTitle: 'Backend tschernì',
        needsSetupHint:
          'Ti pos tscherner quest backend ussa — ils cumonds vegnan a fallir fin che la configuraziun è cumpletta.',
        selectedMessage: backend =>
          `Cumands da terminal vegnan ussa executiads via ${backend}. Valet per novas sessiuns.`,
        failedSelect: backend => `La selecziun da ${backend} ei fallida`
      },
      savedMessage: key => `${key} actualisà.`,
      removedMessage: key => `${key} allontanà.`,
      failedSave: key => `Echegi per salvar ${key}`,
      failedRemove: key => `Echegi per remover ${key}`,
      failedReveal: key => `Echegi per revelar ${key}`,
      removeConfirm: key => `Remover ${key} da .env?`,
      selectedMessage: provider => `${provider} è ussa activ.`,
      failedSelect: provider => `Echegi per selectar ${provider}`,
      openamerAuthNeededMessage: provider =>
        `${provider} è memorisà, ma vegn activà pir suenter che ti t'annunzias al portal dad OpenAmer.`,
      postSetupHint: step =>
        `Quest backend ha bisogn d'una installaziun unica (${step}). Executa sin questa machina — po durar dits minutes.`,
      postSetupCompleteMessage: step => `${step} installà.`,
      postSetupErrorMessage: step => `Checkà il log ${step}.`,
      postSetupFailed: step => `L'installaziun da ${step} ei fallida`,
      webSearchActive: backend => `Tschertgar: ${backend}`,
      webExtractActive: backend => `Extraher: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} gestiunescha ussa ${capability} dal web.`,
      failedSelectCapability: provider => `L'impostaziun da ${provider} ei fallida`,
      modelSectionTitle: 'Modell',
      modelCount: count => `${count} model${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} vala per novas sessiuns.`,
      failedSelectModel: model => `La selecziun da ${model} ei fallida`
    },
    plugins: {
      title: 'Plugins da desktop',
      blurb:
        'UI extensions loadas in illa app — bundelgadas cun il build, u tapas in il dossier desktop-plugins (includents que OpenAmer scrive). Disabilitar el plugin el cariga in direct e survive a rencos.',
      count: n => `${n} installadas`,
      openFolder: 'Aper il dossier dals plugins',
      rescan: 'Refescha',
      reveal: 'Muntà in il file manager',
      enable: 'Activar',
      disable: 'Disactivar',
      failed: 'Errur',
      empty: 'Nus anc no èn installa dals plugins da desktop.',
      kinds: {
        bundled: 'bundl',
        disk: 'sur il disc',
        runtime: "Temp d'execuziun"
      },
      manage: "Gidar plugins d'agent"
    },
    modeOptions: {
      light: {
        label: 'Licht',
        description: 'Superfizas brillanta da la desktop'
      },
      dark: {
        label: 'Tusch',
        description: 'Labori con bassa lumënsa'
      },
      system: {
        label: 'Sistema',
        description: 'Segli la apparitura dal sistema'
      }
    },
    appearance: {
      title: 'Apparitura',
      intro:
        'Istu è preferenzas dad a visualisarzi sulla sola desktop. Il modus controlla e brillanzza; il tema controlla il accento e il stil da la chat.',
      colorMode: 'Modus da colore',
      colorModeDesc: 'Scevla in modus fixo o glischa OpenAmer a tei settaggi dal sistema.',
      toolViewTitle: 'Visualisar da la clam da la tool',
      toolViewDesc: 'Il prodotto mä i datas grez da la tool; il tecnich mä il input e output integral.',
      uiScaleTitle: 'Scal da UI',
      uiScaleDesc: (percent: number) =>
        `Scalà il text e i controls per tut l'app. Cmd/Ctrl cun +, - e 0 funcziuna era. Actual: ${percent}%.`,
      translucencyTitle: 'Transparenza da la fenestra',
      translucencyDesc: 'Vear il tèr via il tut il fenestra. Sin da macOS e Windows.',
      backdropTitle: 'Sfondo da la chat',
      backdropDesc: 'Il imagine da la statua debil disturn da la conversaziun.',
      embedsTitle: 'Embutgns in linea',
      embedsDesc:
        'Previews rias puntan da dals sites (YouTube, X, …). Tschier mpe in placeholder fin che permetteis tschegg; Sempre puspunta automaticam; Scun tenchi links einfurns.',
      embedsAsk: 'Aschi',
      embedsAlways: 'Sempe',
      embedsOff: 'Scun',
      embedsReset: (count: number) => `Reinizialisar ${count} permess ${count === 1 ? 'service' : 'services'}`,
      product: 'Prodotto',
      productDesc: 'Attività umana amicala cun resumids curt.',
      technical: 'Tecnich',
      technicalDesc: 'Includi args e resultats e detagls fet.',
      themeTitle: 'Tema',
      themeDesc: 'Paletas de desktop sin cuntun. Il modus seleccionà è applicà sin in haut.',
      themeProfileNote: profile => `Salvà per il profil ${profile} — tut profil ten il propi tema.`,
      installTitle: 'Installa da VS Code',
      installDesc:
        'Incolla in id d’extension da Marketplace (e.g. dracula-theme.theme-dracula) per convertì il tema da colurs in ina paleta da desktop.',
      installPlaceholder: 'editur.extensiun',
      installButton: 'Installa',
      installing: 'Installa in cors…',
      installError: 'Nessin installà quell tema.',
      installed: name => `Installà “${name}”.`,
      removeTheme: 'Elimina il tema',
      importedBadge: 'Importà',
      pet: {
        title: 'Mascott',
        intro:
          'Adotta ina mascott petdex animada che flotta dals apps e reagì a ciò che OpenAmer fa — corrend in mentre i vagi exequì, festeggia sin a success, e trist in sin a errors.',
        restartHint:
          "I pets hanno bisogn da restart - l'applicaziun in eseguir ha principià prima che quest' funtzione èse adda. Esc e torna a piggar `OpenAmer`, e po torna qua.",
        on: 'In',
        off: 'Es',
        scaleTitle: 'Gronda',
        scaleDesc: "Adegua il mascotte flottant. Valida in tutt'is posti in modo immediat.",
        roamTitle: 'Vagà',
        roamDesc: 'Lassa il pet vagà qua fin al finestra durant el è in sperl.',
        chooseTitle: 'Scevla in pet',
        chooseDesc: 'Scevla in pet; la installa (se serve) e la fa activ.',
        searchPlaceholder: 'Tschercha pets...',
        unreachable: 'Ness è pot i petdex gallery. Controlla e connection e torna piggar questa pagina.',
        noMatch: query => `Nus pets corresponds a "${query}".`,
        installedTag: 'installa',
        generatedTag: 'Genera',
        countCapped: (cap, total) => `Mostra ${cap} da ${total} — scriva per restringer.`,
        count: n => `${n} animal da chasa${n === 1 ? '' : 's'}.`,
        uninstall: name => `Desinstallar ${name}`,
        delete: name => `Eliminar ${name}`,
        deleteTitle: name => `Eliminar ${name}?`,
        deleteBody: 'Questa deleta definitivament il pet - el po no po piggar.',
        deleteConfirm: 'Deleta',
        rename: name => `Rinominar ${name}`,
        renameTitle: 'Renomina il pet',
        renamePlaceholder: 'Metti in nome tia pet',
        renameSave: 'Salva',
        exportPet: name => `Exportar ${name}`,
        adoptFailed: slug => `N'ha pas pudì adoptar ${slug}`,
        uninstallFailed: slug => `N'ha pas pudì desinstallar ${slug}`,
        renameFailed: slug => `N'ha pas pudì rinominar ${slug}`,
        exportFailed: slug => `N'ha pas pudì exportar ${slug}`,
        noneAvailable: 'Nus pets disponibils a activar in quest moment.',
        turnOnFailed: 'Ness è po pot activ il pet.',
        turnOffFailed: 'Nus non poteu saul il pet.'
      },
      themeDescriptions: {
        cyberpunk: 'Verd neon sin nair — terminal matrix',
        ember: 'Cotschen chaud e bronz — atmosfera da fargia',
        midnight: 'Blau-violet profund cun accents frestgs',
        mono: 'Grischun cliar — minimal e focusà',
        openamer: 'Neutrals da vitrè cun accents blau OpenAmer',
        'openamer-2026': 'Grischus neutrals, acziuns quasi nègras, composer a pilula — lo standard 2026',
        slate: 'Blau ardesia fresch — tema da svilupadur focusà',
        'openamer-2027': 'Chanvas da palpieri a strats, stgir sco obsidian, in signal blau — il standard dal 2027'
      },
      themeSearchPlaceholder: 'Chercha tias temas u la VS Code Marketplace…',
      themeMarketplaceTag: 'Dalla VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer per il computer',
      version: value => `Versiun ${value}`,
      versionUnavailable: 'Versiun indisponibel',
      updates: 'Actualisazions',
      checkNow: 'Controlla ora',
      checking: 'Controlla…',
      seeWhatsNew: 'Vede il che è nov',
      updateNow: 'Actualisa ora',
      releaseNotes: 'Notas da la releva',
      onLatest: 'Ti estnìs a la versiun pi noa.',
      installing: 'In actualisazun est installa actualmain.',
      cantUpdate: "Questa build na po potea actualisa selsa d'in intern.",
      cantReach: 'Noss non è potev par raggiun il server actualisazun.',
      tapCheck: 'Tocca "Controlla ora" per cuntrolla actualisazuns.',
      updateReady: count => `Ina nova actualisaziun è pronta (${count} midada${count === 1 ? '' : 's'} inclusa).`,
      lastChecked: age => `Ultim check ${age}`,
      justNowSuffix: '· adess',
      automaticUpdates: 'Actualisazons automatics',
      automaticUpdatesDesc:
        'OpenAmer controlla actualisazuns automatic main in automatic background e il accepta chust in via poteu esser pret.',
      branchCommit: (branch, commit) => `Rom ${branch} · Registraziun ${commit}`,
      never: 'mai',
      justNow: 'adess',
      minAgo: count => `avant ${count} minutas`,
      hoursAgo: count => `avant ${count} uras`,
      daysAgo: count => `avant ${count} dis`
    },
    keys: {
      loading: 'Caricament da chiavi API e credentials...',
      failedLoad: 'I chiavi API han èscam pò caricà.',
      empty: 'Ancora nag è configurà in questa categoria.'
    },
    mcp: {
      loading: 'Caricament da servers MCP...',
      failedLoad: 'La configurazun da MCP è fallida da caricament.',
      nameRequiredTitle: 'Nom è obligatoriu',
      nameRequiredMessage: 'Dag a questa server MCP in ingegna da configurazun.',
      objectRequired: 'La configurazun da server deve esser in object JSON',
      invalidJson: 'JSON MCP n è valid',
      saveFailed: 'La salda è fallida',
      removeFailed: 'La elimina è fallida',
      gatewayUnavailableTitle: 'La gateway è indisponibila',
      gatewayUnavailableMessage: 'Reavvia la gateway prima da ricargar MCP.',
      reloadedTitle: 'MCP ils recargau',
      reloadedMessage: 'Ils novs modèls valids a aplica a nuvs torns.',
      reloadFailed: 'MCP recarga fallida',
      savedTitle: 'MCP serv salvau',
      savedMessage: name => `${name} vala suenter avair rechargià MCP.`,
      newServer: 'Nov serv',
      reload: 'Recarga MCP',
      reloading: 'Recargia...',
      emptyTitle: 'Nu MCP servs',
      emptyDesc: 'Adda in stdio u HTTP serv pro exponi MCP ils.',
      disabled: 'disactivau',
      editServer: 'Modifica serv',
      name: 'Nom',
      serverJson: 'Serv JSON',
      remove: 'Elimina',
      saveServer: 'Salva serv',
      test: 'Tenta connexiun',
      testing: 'Testa...',
      testOk: count => `Conness — ${count} tool${count === 1 ? '' : 's'} disponibils`,
      testFailed: 'Conexiun fallida',
      enableServer: name => `Activar ${name}`,
      disableServer: name => `Desactivar ${name}`,
      serverEnabled: name => `${name} activà — vala per novas sesidas.`,
      serverDisabled: name => `${name} deactivà — vala per novas sessiuns.`,
      toggleFailed: name => `Echegi per togglar ${name}`,
      tabServers: 'Servs',
      tabCatalog: 'Catala',
      catalogLoading: 'Zargar da catalogg da MCP...',
      catalogLoadFailed: 'Zargar da catalogg da MCP fallit',
      catalogEmpty: 'In agen nunzias a disponibel.',
      catalogInstalled: 'Installau',
      catalogEnabled: 'Attiv',
      catalogNeedsInstall: 'Nunz d a collaia',
      catalogInstall: 'Installa',
      catalogInstalling: 'Installa...',
      catalogInstallStarted: name => `Installaziun da ${name}... s'aplica a las novas sessions quand è fin.`,
      catalogInstallFailed: name => `Echegi per installar ${name}`,
      catalogEnvPrompt: name => `${name} dovra datas d'access`,
      catalogEnvRequired: 'Pauscha i valori obligatorics avant installà.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} activà`,
      statusConnecting: 'Zargar in connessiun…',
      statusNeedsAuth: 'Nunz d autentificaziun',
      statusError: 'Errur',
      statusOff: 'Sua',
      allServers: 'Tut ils servers',
      authenticatedTitle: 'Autentificau',
      authenticatedMessage: (server, count) => `${server}: ${count} utensils`,
      waitingForBrowser: 'A zargar pue navigetor…',
      authenticate: 'Autentifica',
      unsavedConnect: 'Non salvau — salva mcp.json e connectar.',
      enableTool: tool => `Activar ${tool}`,
      disableTool: tool => `Desactivar ${tool}`,
      noOutput: 'Anc in output.'
    },
    customEndpoints: {
      title: 'Endpoints persunals',
      delete: "Stizzar l'endpoint",
      emptyTitle: 'Nagins endpoints persunals',
      emptyDesc: 'Agiunta sut in endpoint cumpatibel cun OpenAI.',
      providerId: 'ID dal furnitur',
      endpointUrl: "URL da l'endpoint",
      defaultModel: 'Model predefinì',
      apiKey: 'Clav API',
      useForNewChats: 'Duvrar per chats novs',
      discover: 'Scuvrir models',
      newEndpoint: 'Nov endpoint'
    },
    computerUse: {
      checking: "Controlla il status da l'Utilisaziun dal computer…",
      installHint: 'Installa il backend cua-driver sutvart per pilotar questa maschina.',
      screenRecording: "Registraziun da l'ecran",
      driverHealth: 'Stadi dal driver',
      ready: "L'Utilisaziun dal computer è pronta. Dumonda a l'agent da capturar in'app e da clicar enturn."
    },
    uninstall: {
      dangerZone: 'Zona da privel',
      confirm: 'Confermar la deinstallaziun',
      action: 'Deinstallar OpenAmer',
      guiTitle: 'Deinstallar mo la GUI da chat',
      guiDesc: "Allontanar questa app da desktop. L'agent OpenAmer, tia configuraziun e tes chats restan tut.",
      guiConsequence: 'la GUI da chat da desktop (questa app e ses datas)',
      liteTitle: 'Deinstallar GUI + agent, mantegnair mes datas',
      liteDesc:
        "Allontanar l'app e l'agent OpenAmer, ma mantegnair configuraziun, chats e secrets per ina reinstalaziun futura.",
      liteConsequence: "la GUI da chat e l'agent OpenAmer (configuraziun, chats e secrets vegnan mantegnids)",
      fullTitle: 'Deinstallar tut',
      fullDesc:
        "Allontanar l'app, l'agent e tut las datas d'utilisader - configuraziun, chats, incumbensas planisadas, secrets, protocols.",
      fullConsequence:
        "TUT - la GUI da chat, l'agent OpenAmer e tuta tia configuraziun, tes chats, tes secrets e tes protocols"
    },
    billingUi: {
      threshold: 'Limm',
      thresholdAria: 'Limm da rechargia automatica',
      reloadTo: 'Rechargiar fin a',
      reloadToAria: 'Quantitad da rechargia automatica',
      turnOffQuestion: "Deactivar l'auto-remplenament?",
      turnOff: 'Deactivar',
      disable: 'Deactivar',
      openVerification: 'Avrir la pagina da verificaziun',
      dismiss: 'Serrar',
      waiting: 'Spetgar sin il link da verificaziun…',
      verifyToContinue: 'Verifitgar per cuntinuar',
      openPortal: 'Avrir il portal',
      currentPlan: 'Plan actual',
      scheduled: 'Planisà',
      downgrade: 'Reducir il plan',
      backToBilling: 'Enavos a la facturaziun',
      plans: 'Plans',
      noPlans: "Actualmain n'è nagin plan disponibel per midar.",
      tryAgain: 'Empruvar danovamain'
    },
    memoryProvider: {
      loadFailed: error => `Impussibel da chargiar las configuraziuns dal furnitur da memoria: ${error}`,
      retry: 'Empruvar danovamain',
      loading: 'Chargiar las configuraziuns dal furnitur da memoria...',
      settingsTitle: label => `Configuraziuns da ${label}`,
      pillSet: label => `${label} endrizzà`,
      pillUnset: label => `${label} betg endrizzà`,
      fullConfig: 'Configuraziun cumpletta…'
    }
  },
  skills: {
    tabSkills: 'Abilitads',
    tabToolsets: 'Utensils',
    tabHub: 'Navigar en il Hub',
    all: 'Tut',
    searchSkills: 'Tschertgar abilitads...',
    searchToolsets: 'Tschertgar utensils...',
    refresh: 'Actualisar abilitads',
    refreshing: 'Actualisar abilitads',
    loading: 'Chargiar capacitads...',
    noSkillsTitle: 'Naginas abilitads chattadas',
    noSkillsDesc: 'Prova ina tschertga pli vasta u ina autra categoria.',
    noToolsetsTitle: "Nagins sets d'utensils chattads",
    noToolsetsDesc: 'Prova ina tschertga pli vasta.',
    noDescription: 'Nagina descripziun.',
    configured: 'Configurà',
    needsKeys: 'Basegna clavs',
    visionModelHint:
      'La visiun utilisescha tia configuraziun dal model auxiliar — il model che po tractar maletgs vegn tschernì là, betg qua per furnitur.',
    visionModelLink: 'Tscherna il model da visiun en Parameters → Models',
    skillsLoadFailed: 'Impussibel da chargiar las abilitads',
    toolsetsRefreshFailed: "Actualisaziun dals sets d'instruments betg reussida",
    skillEnabled: 'Abilitad activada',
    skillDisabled: 'Abilitad deactivada',
    toolsetEnabled: "Set d'instruments activà",
    toolsetDisabled: "Set d'instruments deactivà",
    sortMostUsed: 'Il pli duvrà',
    sortMostUsedDesc: '↓ Il pli duvrà',
    sortLeastUsedAsc: '↑ Il main duvrà',
    enableAll: 'Activar tut',
    disableAll: 'Deactivar tut',
    disableUnused: 'Deactivar ils nunutilisads',
    bulkNoChange: 'Nagut da midadar.',
    provenance: {
      agent: 'Emprendì',
      bundled: 'Integrà',
      hub: 'Center'
    },
    changesApplyNewSessions: 'Las midadas valan per novas sesiuns.',
    skillUpdated: 'Abilitad actualisada',
    edit: 'Modifitgar',
    archive: 'Archivar',
    skillArchivedTitle: 'Abilitad archivada',
    skillArchivedMessage: 'Restaurabel via openamer curator restore.',
    hub: {
      searchPlaceholder: 'Tschertgar il hub da abilitads',
      search: 'Tschertgar',
      searching: 'Tschertgar...',
      connectingHubs: 'Conectar cun ils hubs da abilitads...',
      connectedHubs: 'Hubs connectads:',
      featured: 'Abilitads destacadas',
      landingHint:
        "Tschertgar en il hub per navigar abilitads installablas da l'index uffizial, GitHub e funtanas da la communitad.",
      noResults: 'Naginas abilitads correspundentas chattadas en il hub.',
      installed: 'Installadas',
      install: 'Installar',
      installing: 'Installar...',
      uninstall: 'Deinstallar',
      uninstalling: 'Deinstallar...',
      updateAll: 'Actualisar installadas',
      updating: 'Actualisar...',
      preview: 'Prevista',
      scan: 'Scannar',
      scanning: 'Scannar...',
      close: 'Serrar',
      files: 'Datotecas',
      noReadme: "Questa abilitad n'ha nagina previsualisaziun da SKILL.md.",
      trust: {
        builtin: 'integrat',
        trusted: 'fidaivel',
        community: 'cumunitad'
      },
      verdictSafe: 'Segir',
      verdictCaution: 'Attenziun',
      verdictDangerous: 'Privelus',
      policyAllow: 'Installaziun permessa',
      policyAsk: 'Controllar avant installar',
      policyBlock: 'Installaziun bloccada da la directiva',
      noFindings: 'Nagins resultats da segirezza.',
      updateStarted: 'Actualisaziun da las abilitads installadas...',
      actionFailed: "Acziun da l'abilitad fallida",
      actionLog: "Protocol d'aczuns",
      loadFailed: 'Chargiar il hub da las abilitads fallì',
      previewFailed: "Previsualisaziun da l'abilitad fallida",
      scanFailed: 'Scansaziun da segirezza fallida',
      searchFailed: 'Tschertga en il hub fallida',
      resultCount: (count, ms) => `${count} resultat${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tempus es esgotà: ${sources}`,
      findings: count => `${count} constataziun${count === 1 ? '' : 's'}`,
      installStarted: name => `S'installa ${name}...`,
      uninstallStarted: name => `S'elimina ${name}...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} sets d'utensils activads`,
    configureToolset: label => `Configurar ${label}`,
    toggleToolset: label => `Activer/desactiver l'instrumentari ${label}`,
    appliesToNewSessions: name => `${name} vala per novas sessiuns.`,
    failedToUpdate: name => `L'actualisaziun da ${name} ei fallida`,
    sortAlpha: 'A–Z',
    bulkUpdated: count => `Actualisà ${count} ${count === 1 ? 'item' : 'items'} per novas sessiuns.`,
    usageCount: count => `utilisà ${count}×`,
    emptyNoneFound: noun => `Nisun ${noun} trovat`,
    emptyNothingMatches: query => `Nient corresponds a “${query}”.`,
    emptyNoneAvailable: noun => `Nisun ${noun} disponibel per l'instanti.`,
    tabPlugins: 'Moduls',
    searchPlugins: 'Tschertgar plugins...',
    pluginsCount: n => `${n} moduls`,
    pluginsEmptyTitle: 'Nul plugin truvà',
    pluginsEmptyDesc: "Installa un da nuut d'in repository Git — plugins d'agent restan inerts fin s'els èn activàs.",
    pluginsNoMatch: 'Nul plugin corresponds a questa tschertga',
    pluginsLoadFailed: "N'è possibly plugins a carregar",
    pluginsInstall: 'Installer',
    pluginsInstallOk: name => `Plugin "${name}" installà`,
    pluginsInstallFailed: 'Installaziun fallida',
    pluginsInstallPlaceholder: 'proprietari/repo u https://github.com/proprietari/repo',
    pluginsRescan: 'Retschercar',
    pluginsRescanFailed: 'Rescan fallid',
    pluginsStatusDisabled: 'desactivà',
    pluginsStatusEnabled: 'activà',
    pluginsSearchFailed: 'Tschertga GitHub fallida',
    pluginsDiscoverAction: query => `Tschertgar "${query}" sin GitHub`,
    pluginsDiscoverResults: (n, query) => `${n} repositoris etiquetads cun openamer-plugin per "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Nüt sin GitHub per "${query}" — la tschertga truva somente repositories cun il topic openamer-plugin, e la tschertga sin GitHub senza autenticaziun è limità. Installa in proprietari/repo exact sut.`,
    pluginsStatusInactive: 'inactiv',
    pluginsToggleFailed: "N'è possibly cambiar l'etat dal plugin"
  },
  starmap: {
    title: 'Grafica da memoria',
    close: 'Serrar la grafica da memoria',
    refresh: 'Actualisar',
    memory: 'Memoria',
    filterAll: 'Tut',
    filterUsed: 'Duvrà',
    filterLearned: 'Emprendì',
    viewGraph: 'Grafica',
    loadFailed: 'Impussibel da chargiar la grafica da memoria',
    loading: 'Chargiar…',
    emptyTitle: 'Anc betg emprendì',
    emptyDesc: 'Uschespert che OpenAmer construescha abilitads e memorias per tia lavur, ellas cumparan qua.',
    share: 'Cundivider la carta',
    shareHint:
      'Copiar il code per cundivider questa carta, u encurir in per chargiar. El cuntegna mo la disposiziun, betg tes text da memoria u da abilitads.',
    shareTitle: 'Importar / exportar la carta',
    sharePlaceholder: 'Encurir in code da carta…',
    copy: 'Copiar il code da carta',
    copied: 'Copià!',
    importMap: 'Importar ina carta',
    importBtn: 'Chargiar',
    importEmpty: 'Engiar in code da carta per la chargiar.',
    importedBadge: 'carta importada',
    resetToMine: 'Enavos a mia carta',
    subtitle: (nodes, clusters) => `${nodes} abilitads en ${clusters} categorias`,
    importSuccess: nodes => `Chargià ina charta cun ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Serrar ils agents',
    title: "Generar l'arbre",
    subtitle: 'Activitat da subagents en direct per il turn actual.',
    emptyTitle: 'Nagins subagents en direct',
    emptyDesc: 'Cura che in turn delega lavur, ils agents uffants transmetten lur progress qua.',
    running: 'En execuziun',
    failed: 'Fallì',
    done: 'Finì',
    streaming: 'Transmetter',
    files: 'Datotecas',
    ageNow: 'ussa',
    moreFiles: count => `+${count} pli files`,
    delegation: index => `Delegaziun ${index}`,
    workers: count => `${count} lavurers`,
    workersActive: count => `${count} activs`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} activs`,
    failedCount: count => `${count} fallids`,
    toolsCount: count => `${count} utensils`,
    filesCount: count => `${count} datotecas`,
    updatedAgo: age => `actualisà ${age}`,
    ageSeconds: seconds => `avant ${seconds} s`,
    ageMinutes: minutes => `avant ${minutes} min`,
    ageHours: hours => `avant ${hours} h`,
    ageDays: days => `avant ${days} dis`,
    durationSeconds: seconds => `${seconds}s`,
    durationMinutes: (minutes, seconds) => `${minutes}min ${seconds}s`,
    tokens: value => `${value} tokens`
  },
  commandCenter: {
    close: 'Serrar il center da commondas',
    paletteTitle: 'Paletta da commondas',
    back: 'Enavos',
    searchPlaceholder: 'Tschertgar sesiuns, vistas e acziuns',
    goTo: 'Ir a',
    goToSession: 'Ir a la sesiun',
    branches: 'Brancas',
    commands: 'Cumonds',
    commandCenter: 'Center da cumonds',
    appearance: 'Apparientscha',
    settings: 'Configuraziuns',
    changeTheme: 'Midar tema',
    changeColorMode: 'Midar il mod da colur…',
    pets: {
      title: 'Animals',
      placeholder: 'Tschertgar animals…',
      loading: 'Chargiar la galaria petdex…',
      error: 'Impussibel cuntanscher la galaria petdex.',
      staleBackend: 'Restartar OpenAmer per utilisar animals — il backend è anteriur a questa funcziun.',
      empty: 'Nagins animals correspundents.',
      turnOff: 'Deactivar',
      turnOn: 'Activar',
      installed: 'Installà',
      generatedTag: 'Generà',
      adoptFailed: 'Impussibel adottar quel animal.',
      toggleFailed: "Impussibel midar il stadi da l'animal.",
      noneAvailable: 'Nagins animals disponibels — tscherna in sut per installar.'
    },
    generatePet: {
      title: 'Generar in animal domestic',
      placeholder: 'Descriva in animal domestic per generar…',
      promptHint: 'Scriva ina descripziun, lura smatga Enter per crear quatter variants.',
      readyHint: 'Smatga Enter per crear quatter variants da tia descripziun.',
      generate: 'Generar',
      generating: 'Generar…',
      retry: 'Empruva puspè',
      hatch: 'Covlar',
      spawning: 'Cumpara…',
      hatching: 'Tes animal domestic covla…',
      hatchingSub: 'Il renda viv…',
      hatched: 'El è covlà!',
      hatchComposing: 'Il cumpona…',
      hatchSaving: 'Quasi là…',
      namePlaceholder: 'Numna tes animal domestic',
      staleBackend: 'Actualisescha OpenAmer per generar animals domestics.',
      backgroundHint: 'Ti pos serrar quai — OpenAmer ta avisarà cura che quai è finì.',
      slowProviderHint: 'Quai po durar pliras minutas.',
      remix: 'Remixar',
      remixConfirmTitle: 'Remixar quest aspect?',
      remixConfirmBody:
        'Quai generescha ina nova seria da sbozs cun quest qua sco punct da partenza. Quai po durar plirs minuts.',
      genericError: 'Generaziun fallida — emprova puspè u tscherna ina proposta.',
      referenceImageTooLarge: 'Il maletg da referenza è memia grond. Utilisescha in sut 16 MB.',
      referenceImageInvalid: 'Impussibel da leger quel maletg da referenza. Emprova cun PNG, JPG, WebP u GIF.',
      adopt: 'Adoptar',
      startOver: 'Cumenzar da nov',
      hatchRow: (_state, done, total) => `S'esbozza l'impresiun ${done} da ${total}…`
    },
    installTheme: {
      title: 'Installar il tema…',
      pageTitle: 'Installar il tema',
      placeholder: 'Tschertgar en il VS Code Marketplace...',
      loading: 'Tschertgar en il Marketplace...',
      error: 'Impussibel da cuntanscher il Marketplace.',
      empty: 'Nagins temas correspundents.',
      install: 'Installar',
      installing: 'Installar...',
      installed: 'Installà',
      installs: count => `${count} installaziuns`
    },
    settingsFields: 'Camps da configuraziun',
    mcpServers: 'Servers MCP',
    archivedChats: 'Chats archivads',
    sections: {
      maintenance: 'Mantegniment',
      sessions: 'Sessiuns',
      system: 'Sistem',
      usage: 'Utilisaziun'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostica, copias da segirezza, curatur e datas da memoria',
      sessions: 'Tschertar ed administrar sesiuns',
      system: 'Status, registrazions ed acziuns dal sistem',
      usage: "Token, custs ed activitad d'abilitads sur il temp"
    },
    nav: {
      newChat: {
        title: 'Nova sesiun',
        detail: 'Cumenzar ina nova sesiun'
      },
      settings: {
        title: 'Configuraziuns',
        detail: 'Configurar OpenAmer desktop'
      },
      skills: {
        title: 'Capacitads',
        detail: 'Abilitads, utensils e servers MCP'
      },
      messaging: {
        title: 'Messadiaria',
        detail: 'Configurar Telegram, Slack, Discord ed auter'
      },
      artifacts: {
        title: 'Artefacts',
        detail: 'Navigar ils resultats generads'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel da sesiuns',
        detail: 'Tschertar, fixar ed administrar sesiuns'
      },
      system: {
        title: 'Panel dal sistem',
        detail: 'Status dal gateway, registrazions, reaviar/actualisar'
      },
      usage: {
        title: "Panèl d'utilisaziun",
        detail: 'Activitat da tokens, custs e abilitads'
      }
    },
    providerNavigate: 'Navigar',
    providerSessions: 'Sessiuns',
    refresh: 'Actualisar',
    refreshing: 'Actualisond...',
    noResults: 'Nagins resultats correspundents.',
    pinSession: 'Fixar sessiun',
    unpinSession: 'Sfixar sessiun',
    exportSession: 'Exportar sessiun',
    deleteSession: 'Stizzar sessiun',
    noSessions: 'Anc naginas sessiuns.',
    gatewayRunning: 'Passarella da messadis activa',
    gatewayStopped: 'Passarella da messadis fermada',
    restartGateway: 'Reaviar la passarella',
    gatewayRestartFailed: 'Restart da la passarella fallì.',
    updateOpenAmer: 'Actualisar OpenAmer',
    actionRunning: 'activ',
    actionDone: 'finì',
    actionFailed: 'fallì',
    actionStartedWaiting: 'Acziun cumenzada, spetga sin il status...',
    loadingStatus: 'Chargia il status...',
    recentLogs: 'Logs recents',
    noLogs: 'Anc nagins logs chargiads.',
    statSessions: 'Sessuns',
    statApiCalls: 'Cloms API',
    statTokens: 'Tokens entrada/sortida',
    statCost: 'Cust stimà',
    loadingUsage: "Chargia l'utilisaziun...",
    retry: 'Emprova puspè',
    dailyTokens: 'Tokens dal di',
    input: 'entrada',
    output: 'sortida',
    noDailyActivity: 'Nagina activitad dal di.',
    topModels: 'Models principals',
    noModelUsage: 'Anc nagina utilisaziun da models.',
    topSkills: 'Competenzas principalas',
    noSkillActivity: 'Anc nagina activitad da competenzas.',
    logFile: 'Datoteca da logs',
    logLevel: 'Nivel',
    logSearchPlaceholder: 'Filtrar lingias da log...',
    maintenance: {
      runOps: 'Diagnostica',
      doctor: 'Executar doctor',
      doctorDesc: "Controllar sanadad d'installaziun, configuraziun e purschiders",
      securityAudit: 'Audit da segirezza',
      securityAuditDesc: 'Scrutar configuraziun ed abilitads per regladas riscusas',
      backup: 'Crear backup',
      backupDesc: 'Zippar configuraziun, memorias, abilitads e sesiuns',
      debugShare: 'Partir debug',
      debugShareDesc: 'Carregar si in rapport redigì + logs, obtegnair links da partir (stizza automatica en 6h)',
      debugShareRunning: 'Carregar si rapport da debug...',
      debugShareLinks: 'Links da partir',
      debugShareFailed: 'Partir debug fallì',
      copyLink: 'Copiar il link',
      linkCopied: 'Link copià',
      curator: "Curator d'abilitads",
      curatorDesc: 'Revisiun en il fund che archiva abilitads veglias creadas da agents',
      curatorPaused: 'Pausà',
      curatorActive: 'Activ',
      curatorDisabled: 'Deactivà',
      curatorNeverRan: 'Betg anc executà',
      pause: 'Pausa',
      resume: 'Cuntinuar',
      runNow: 'Executar ussa',
      memoryData: 'Datas da memoria',
      memoryDataDesc: 'Datotecas da memoria integradas injectadas en mintga sesiun',
      builtinMemory: 'integrada',
      memoryFile: "Memoria da l'agent (MEMORY.md)",
      userFile: "Profil d'utilisader (USER.md)",
      empty: 'vid',
      resetMemory: 'Reinizialisar memoria',
      resetUser: 'Reinizialisar il profil',
      resetAll: 'Reinizialisar tuts dus',
      resetFailed: 'Reinizialisaziun da la memoria fallida',
      running: 'En execuziun...',
      viewLog: "Protocol d'actions",
      curatorLastRun: when => `Ultima execuziun ${when}`,
      memoryProvider: name => `Provider activ: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Eliminar ${target}? Quai po na be a reversar.`,
      resetDone: files => `Ha eliminà ${files}.`,
      actionStarted: name => `${name} è vegnì avià — suandar il protocol...`,
      actionFailed: name => `${name} n'ha betg pudì vegnir avià`
    },
    startInBranch: branch => `Nova conversaziun en ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sessiuns activas ${count}`,
    days: count => `${count} dis`,
    actualCost: cost => `effectiv ${cost}`,
    noUsage: period => `Nisuna utilisaziun durant ils ultims ${period} dies.`,
    actions: count => `${count} acziuns`
  },
  messaging: {
    search: 'Tschertar messadis...',
    loading: 'Chargiar las plattafurmas da messadis...',
    loadFailed: 'Impussibel da chargiar las plattafurmas da messadis',
    states: {
      connected: 'Connectà',
      connecting: 'Connexion',
      disabled: 'Deactivà',
      fatal: 'Errur',
      gateway_stopped: 'Gateway da messadis arrestà',
      not_configured: 'Basegna configuraziun',
      pending_restart: 'Restart necessari',
      retrying: 'Puspè ina prova',
      startup_failed: 'Start fallì'
    },
    unknown: 'Nun enconuschent',
    hintPendingRestart: 'Restartar il gateway da la trav da status per applitgar questa midada.',
    hintGatewayStopped: 'Startar il gateway da la trav da status per connectar.',
    credentialsSet: 'Credenzials definids',
    needsSetup: 'Basegna configuraziun',
    gatewayStopped: 'Gateway da messadis arrestà',
    getCredentials: 'Obtegnar vos credenzials',
    openSetupGuide: 'Avrir la guida da configuraziun',
    required: 'Necessari',
    recommended: 'Recumandà',
    noTokenNeeded:
      'Questa plattafurma na basegna betg in token qua. Utilisar la guida da configuraziun survart, alura activar ella sutvart.',
    enabled: 'Activà',
    disabled: 'Deactivà',
    unsavedChanges: 'Midaments betg salvads',
    saving: 'Salvond...',
    saveChanges: 'Salvar midaments',
    saved: 'Salvà',
    replaceValue: 'Substituir la valur actuala',
    openDocs: 'Avrir documentaziun',
    restartToApply: 'Questa midada vegn activa suenter in restart dal gateway.',
    restartToReconnect: 'Novas credenzialas vegnan activas suenter in restart dal gateway.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token dal bot',
        help: 'Crea in bot cun @BotFather, lura encolla il token che el ta dat.',
        placeholder: 'Encollar il token dal bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: "IDs d'utilisader Telegram admess",
        help: 'Recumandà. IDs numerics separads cun commas da @userinfobot. Senza quai, mintgin po scriver a tes bot en DM.'
      },
      TELEGRAM_PROXY: {
        label: 'URL dal proxy',
        help: 'Dovrà mo en raits nua che Telegram è bloccà.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token dal bot',
        help: 'Crea ina applicaziun en il Discord Developer Portal, agiunta in bot, lura encolla ses token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: "IDs d'utilisader Discord admess",
        help: "Recumandà. IDs d'utilisader Discord separads cun commas."
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Stil da resposta',
        help: "l'emprim, tut u deactivà."
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Permetter a tuts ils utilisaders da Discord',
        help: "Mo svilup. Sche ver, mintgin po trametter in messadi direct al bot senza ina glista d'admissiun."
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID dal chanal principal',
        help: 'Chanal nua che il bot trametta messadis proactics (output da cron, regurdanzas).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Num dal chanal principal',
        help: "Num visualisà per il chanal principal en ils logs e l'output da status."
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Permetter a tuts ils utilisaders da iMessage',
        help: "Sche ver, sursiglir la glista d'admissiun da BlueBubbles."
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Permetter a tuts ils utilisaders da Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Chanal principal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Permetter a tuts ils utilisaders da QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Chanal principal da QQ',
        help: 'Chanal u grupp predefinì per la consegna da cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Num dal chanal principal da QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token dal bot da Slack',
        help: 'Duvra il token dal bot da OAuth & Permissions suenter avair installà tia app da Slack.',
        placeholder: 'Encolla il token dal bot da Slack'
      },
      SLACK_APP_TOKEN: {
        label: "Token da l'app da Slack",
        help: "Duvrar il token a nivel d'app necessari per il Socket Mode.",
        placeholder: "Encolar il token da l'app Slack"
      },
      SLACK_ALLOWED_USERS: {
        label: "IDs d'utilisaders Slack permess",
        help: "Recumandà. IDs d'utilisaders Slack separads cun commas."
      },
      MATTERMOST_URL: {
        label: 'URL dal server',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token dal bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: "IDs d'utilisaders permess",
        help: "Recumandà. IDs d'utilisaders Mattermost separads cun commas."
      },
      MATRIX_HOMESERVER: {
        label: 'URL dal server principal',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: "Token d'access"
      },
      MATRIX_USER_ID: {
        label: "ID da l'utilisader dal bot",
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: "IDs d'utilisaders Matrix permess",
        help: "Recumandà. IDs d'utilisaders separads cun commas en il format @user:server."
      },
      SIGNAL_HTTP_URL: {
        label: 'URL da la punt Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: "URL d'ina punt REST signal-cli che funcziuna."
      },
      SIGNAL_ACCOUNT: {
        label: 'Numer da telefon',
        help: 'Il nummer registrà cun tia punt signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Utilisaders Signal permess',
        help: 'Recumandà. Identificaturs Signal separads cun virgulas.'
      },
      WHATSAPP_ENABLED: {
        label: 'Activar la punt WhatsApp',
        help: 'Fixà automaticamain dal commutader sut. Betg midar senza che ti sas che ti al dovras.'
      },
      WHATSAPP_MODE: {
        label: 'Modus da punt'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Utilisaders WhatsApp permess',
        help: 'Recumandà. Numers da telefon u IDs WhatsApp separads cun virgulas.'
      }
    },
    advanced: count => `Avanzà (${count})`,
    clearField: key => `Vidar ${key}`,
    enableAria: name => `Activer ${name}`,
    disableAria: name => `Desactiver ${name}`,
    platformEnabled: name => `${name} activà`,
    platformDisabled: name => `${name} deactivà`,
    setupSaved: name => `Configuraziun da ${name} memorisada`,
    keyCleared: key => `${key} stizzà`,
    setupUpdated: name => `La configuraziun da ${name} è vegnida actualisada.`,
    failedUpdate: name => `L'actualisaziun da ${name} ei fallida`,
    failedSave: name => `La salvaziun da ${name} ei fallida`,
    failedClear: key => `L'eliminaziun da ${key} ei fallida`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Tschertgar webhooks...',
    loading: 'Chargiar webhooks...',
    loadFailed: 'Chargiar webhooks fallì',
    hint: "Midaments d'abunament vegnan chargiads danovamain immediatamain uschespert che il recepter curra. Abunaments deactivads refusan eveniments entrants.",
    empty: 'Anc nagins abunaments da webhooks.',
    disabledTitle: 'Recepter da webhook deactivà',
    disabledBody:
      'Webhooks èn ina atgna plattafurma da gateway. Activar els qua per acceptar eveniments HTTP entrants; chanals da chat èn necessaris mo sche in abunament consegna a Telegram, Discord, Slack u in auter chanal.',
    enable: 'Activar webhooks',
    enabling: 'Activar...',
    enableRow: 'Activar',
    disableRow: 'Deactivar',
    delete: 'Stizzar',
    deleting: 'Stizzar...',
    deleted: 'Webhook stizzà',
    deleteTitle: 'Stizzar webhook',
    deleteDescPrefix: 'Quai vegn a stizzar definitivamain',
    deleteDescSuffix: '. Quai na po betg vegnir annullà.',
    newSubscription: 'Nova subscripziun',
    restarting: 'Gateway vegn restartà...',
    restartNeeded:
      'Webhooks èn activads, ma il gateway sto anc vegnir restartà avant che il receptur po vegnir online.',
    restartGateway: 'Restartar il gateway',
    restartingGateway: 'Restartar...',
    enabledRestarting: 'Webhooks activads; gateway vegn restartà...',
    all: '(tut)',
    deliverOnly: 'mo consegnar',
    createdTitle: 'Subscripziun creada',
    createdSecretHint: 'Copia il secret ussa — el vegn mussà mo ina giada.',
    webhookUrl: 'URL dal webhook',
    secretOnce: 'Secret (mussà ina giada)',
    done: 'Finì',
    fieldName: 'Num',
    fieldNamePlaceholder: 'p.ex. github-push',
    fieldDescription: 'Descripziun',
    fieldDescriptionPlaceholder: 'Tge fa quest webhook (opziunal)',
    fieldEvents: 'Eveniments',
    fieldEventsPlaceholder: 'separads cun comma, laschar vid per tuts',
    fieldSkills: 'Abilitads',
    fieldSkillsPlaceholder: "nums d'abilitads separads cun comma (opziunal)",
    fieldDeliver: 'Consegnar a',
    fieldDeliverOnly: 'Consegnar be il payload',
    fieldPrompt: 'Pregunt',
    fieldPromptPlaceholder: "Instrucziuns per l'agent cura quest webhook s'activescha (opziunal)",
    nameRequired: 'Num necessari',
    create: 'Crear',
    creating: 'Creant...',
    created: 'Creà',
    copy: 'Copiar',
    deliverOptions: {
      log: 'Protocol',
      email: 'E-mail',
      github_comment: 'Commentari da GitHub',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    subscriptions: (count: number) => `Abunaments (${count})`,
    enabled: (name: string) => `Activà: "${name}"`,
    disabled: (name: string) => `Deactivà: "${name}"`,
    deleteFailed: (name: string) => `L'eliminaziun da "${name}" ei fallida`,
    toggleFailed: (name: string) => `L'actualisaziun da "${name}" ei fallida`,
    restartFailed: (detail: string) => `Il restart dal gateway ei fallid${detail}`,
    createFailed: (detail: string) => `La creaziun ei fallida: ${detail}`
  },
  profiles: {
    close: 'Serrar profils',
    nameHint: 'Letras minusculas, cifras, guions e suttalineas. Sto cumenzar cun ina letra u ina cifra.',
    title: 'Profils',
    search: 'Tschertar profils...',
    loading: 'Chargiar profils...',
    newProfile: 'Nov profil',
    allProfiles: 'Tuts ils profils',
    showAllProfiles: 'Mussar tuts ils profils',
    manageProfiles: 'Administrar profils…',
    color: 'Colur…',
    autoColor: 'Automatic',
    noProfiles: 'Anc nagins profils.',
    selectPrompt: 'Tscherna in profil per vesair ses detagls.',
    refresh: 'Actualisar profils',
    refreshing: 'Actualisaziun da profils',
    default: 'predefinì',
    defaultBadge: 'Predefinì',
    rename: 'Renumnar',
    renameMenu: 'Renumnar…',
    editSoul: 'Modifitgar SOUL.md…',
    copySetup: 'Copiar configuraziun',
    copying: 'Copiant...',
    skillsLabel: 'Abilitads',
    notSet: 'Betg definì',
    soulDesc: 'Il prompt dal sistem e las instrucziuns da persona integradas en quest profil.',
    soulOptional: 'opziunal',
    soulPlaceholderCloned: 'clonà',
    soulPlaceholderEmpty: 'vid',
    unsavedChanges: 'Midadas betg memorisadas',
    loadingSoul: 'Chargiant SOUL.md...',
    emptySoul: 'SOUL.md vid — cumenza a scriver la persona...',
    saving: 'Memorisant...',
    saveSoul: 'Memorisar SOUL.md',
    deleteTitle: 'Stizzar il profil?',
    deleteDescPrefix: 'Quai stizzarà',
    deleteDescMid: 'e remover ses',
    deleteDescSuffix: "ordinatur. Quai n'è betg reversibel.",
    deleting: 'Stizzond...',
    createDesc: 'Ils profils èn ambients OpenAmer independents: configuraziun, abilitads e SOUL.md separads.',
    nameLabel: 'Num',
    cloneFrom: 'Clonar da',
    cloneFromNone: 'Nagin (vid)',
    cloneFromDesc: 'Copia configuraziun, abilitads e SOUL.md dal profil da funtauna tschernì.',
    cloneFromDefault: 'Clonar dal standard',
    cloneFromDefaultDesc: 'Copia configuraziun, abilitads e SOUL.md da tes profil standard.',
    nameRequired: 'Il num è necessari.',
    creating: 'Creond...',
    createAction: 'Crear profil',
    renameTitle: 'Renumnar profil',
    renameDescPrefix: "Renumnar actualisescha l'ordinatur dal profil e eventuals scripts wrapper en",
    renameDescSuffix: '.',
    newNameLabel: 'Num nov',
    renaming: 'Renumnond...',
    created: 'Profil creà',
    renamed: 'Profil renumnà',
    deleted: 'Profil stizzà',
    setupCopied: 'Cumond da configuraziun copià',
    soulSaved: 'SOUL.md salvà',
    failedLoad: 'Betg reussì da chargiar ils profils',
    failedDelete: 'Betg reussì da stizzar il profil',
    failedCopy: "Betg reussì da copiar il cumond d'installaziun",
    failedLoadSoul: 'Betg reussì da chargiar SOUL.md',
    failedSaveSoul: 'Betg reussì da salvar SOUL.md',
    failedCreate: 'Betg reussì da crear il profil',
    failedRename: 'Betg reussì da renumnar il profil',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Cambiar a ${name}`,
    actionsFor: name => `Acziuns per ${name}`,
    colorFor: name => `Colur per ${name}`,
    setColor: color => `Impostar colur ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'ambient',
    modelLabel: 'Modell',
    soulPlaceholder: mode => `Il prompt dal sistem / persona per quest profil.
Lassa vid l'espazi per gardar il default da ${mode}.`,
    invalidName: hint => `Num invalid. ${hint}`
  },
  cron: {
    close: 'Serrar cron',
    title: 'Incumbensas planisadas',
    search: 'Tschertgar incumbensas cron...',
    loading: 'Chargiar incumbensas cron...',
    states: {
      enabled: 'activada',
      scheduled: 'planisada',
      running: 'en execuziun',
      paused: 'pausada',
      disabled: 'deactivada',
      error: 'errur',
      completed: 'cumplettada'
    },
    deliveryLabels: {
      local: 'Quest desktop',
      email: 'E-mail',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Mintga di',
      weekdays: 'Dis da lavur',
      weekly: 'Mintga emna',
      monthly: 'Mintga mais',
      hourly: 'Mintga ura',
      'every-15-minutes': 'Mintga 15 minutas',
      custom: 'Persunalisà'
    },
    scheduleHints: {
      daily: 'Mintga di a las 9:00 da la damaun',
      weekdays: 'Da glindesdi fin venderdi a las 9:00 da la damaun',
      weekly: 'Mintga glindesdi a las 9:00 da la damaun',
      monthly: 'Il prim di da mintga mais a las 9:00 da la damaun',
      hourly: "A l'inizi da mintga ura",
      'every-15-minutes': 'Mintga 15 minutas',
      custom: 'Sintassa Cron u linguatg natiral'
    },
    days: {
      '0': 'Dumengia',
      '1': 'Glindesdi',
      '2': 'Mardi',
      '3': 'Mesemna',
      '4': 'Gievgia',
      '5': 'Venderdi',
      '6': 'Sonda',
      '7': 'Dumengia'
    },
    topOfHour: "A l'entschatta da mintga ura",
    newCron: 'Nov cron',
    emptyDescNew:
      "Planisar in prompt per l'executar tenor in'expressiun cron. OpenAmer al executa e consegna ils resultats a la destinaziun che ti tschernas.",
    emptyDescSearch: 'Prova ina tschertga pli vasta.',
    emptyTitleNew: 'Anc naginas incumbensas planisadas',
    emptyTitleSearch: 'Nagins resultats',
    last: 'Ultim:',
    next: 'Proxim:',
    noRuns: 'Anc naginas execuziuns',
    manage: 'Administrar',
    showRuns: 'Mussar execuziuns',
    hideRuns: 'Zuppar execuziuns',
    runHistory: 'Istorgia da las execuziuns',
    actionsTitle: "Acziuns da l'incumbensa cron",
    resume: 'Reactivar cron',
    pause: 'Pausar cron',
    resumeTitle: 'Reactivar',
    pauseTitle: 'Pausar',
    triggerNow: 'Executar ussa',
    edit: 'Modifitgar cron',
    deleteTitle: "Stizzar l'incumbensa cron?",
    deleteDescPrefix: 'Quai vegn a stizzar',
    deleteDescSuffix: "permanentamain. Ella vegn a cessar immediatamain da s'executar.",
    deleting: 'Stizzar...',
    resumed: 'Cron reactivà',
    paused: 'Cron en pausa',
    triggered: 'Cron executà',
    deleted: 'Cron stizzà',
    created: 'Cron creà',
    updated: 'Cron actualisà',
    failedLoad: 'Betg reussì a chargiar las incumbensas cron',
    failedUpdate: "Betg reussì a modifitgar l'incumbensa cron",
    failedTrigger: "Betg reussì a executar l'incumbensa cron",
    failedDelete: "Betg reussì a stizzar l'incumbensa cron",
    failedSave: "Betg reussì a salvar l'incumbensa cron",
    editTitle: "Modifitgar l'incumbensa cron",
    createTitle: 'Nova incumbensa cron',
    editDesc: 'Actualisar il plan, il prompt u la destinaziun da consegna. Las midadas valan per la proxima execuziun.',
    createDesc:
      "Planisar in prompt per l'execuziun automatica. Duvrar la sintaxa cron u ina frasa naturala sco «omni 15 minutas».",
    nameLabel: 'Num',
    namePlaceholder: 'Briefing matutin',
    promptPlaceholder: 'Resumar mes fils da Slack betg legids e trametter a mai per e-mail ils 5 megliers...',
    frequencyLabel: 'Frequenza',
    deliverLabel: 'Consegnar a',
    deliverNeedsHomeChannel: "definir l'emprim in canal da basa",
    modelDefault: 'Predefinì (model global)',
    customScheduleLabel: 'Plan persunal',
    customPlaceholder: '0 9 * * * u ils dis da lavur a las 9',
    customHint: 'Expressiun cron, u frasas sco «omni hora» u «ils dis da lavur a las 9».',
    optional: 'Facultativ',
    promptRequired: 'Il prompt è necessari.',
    promptScheduleRequired: 'Il prompt e il plan èn necessaris.',
    scheduleRequired: 'La planisaziun è necessaria.',
    scriptOnlyEditHint: "Incumbensa mo cun script (senza prompt AI). ID d'incumbensa:",
    saveChanges: 'Salvar ils midaments',
    createAction: 'Crear cron',
    tabs: {
      jobs: 'Incumbensas',
      blueprints: 'Schizzas'
    },
    blueprints: {
      tab: 'Schizzas',
      startFrom: 'Cumenzar da',
      custom: 'Persunalisà',
      subtitle: 'Automatisaziuns prontas',
      dialogDesc: 'Cumplir ils detagls e planisar quai.',
      scheduleIt: 'Planisar quai',
      scheduling: 'Planisaziun...',
      scheduled: 'Schizza planisada',
      loading: 'Chargiar schizzas...',
      failedLoad: 'Betg reussì da chargiar schizzas',
      emptyTitle: 'Naginas schizzas disponiblas',
      emptyDesc: "Naginas schizzas d'automatisaziun èn disponiblas sin quest backend."
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `di ${value}`,
    everyDayAt: time => `Tgi di a ${time}`,
    weekdaysAt: time => `Dies da sculpting a ${time}`,
    everyDayOfWeekAt: (day, time) => `Tgi ${day} a ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mensual il di ${dayOfMonth} a ${time}`,
    everyHourAt: minute => `Tgi ora a :${minute}`,
    actionsFor: title => `Acziuns per ${title}`,
    promptLabel: 'Instruccio',
    modelLabel: 'Modell',
    runOk: 'Dacord',
    runFailed: 'Betg reussì'
  },
  artifacts: {
    search: 'Tschertgar artifacts...',
    refresh: 'Actualisar artifacts',
    refreshing: 'Actualisar ils artefacts',
    indexing: 'Indexar artefacts da sesiuns recentas',
    tabAll: 'Tut',
    tabImages: 'Imagines',
    tabFiles: 'Datotecas',
    tabLinks: 'Colliaments',
    noArtifactsTitle: 'Nagins artefacts chattads',
    noArtifactsDesc: 'Imagines generadas e resultats da datotecas cumparan qua cur che las sesiuns ils produzan.',
    failedLoad: 'Chargiar ils artefacts è fallì',
    openFailed: 'Avrir è fallì',
    itemsImage: 'imagines',
    itemsLink: 'colliaments',
    itemsFile: 'datotecas',
    itemsGeneric: 'elements',
    zero: '0',
    colTitleLink: 'Titel dal colliament',
    colTitleFile: 'Num',
    colTitleDefault: 'Titel / num',
    colLocationLink: 'URL',
    colLocationFile: 'Percurs',
    colLocationDefault: 'Lieu',
    colSession: 'Sessiun',
    kindImage: 'maletg',
    kindFile: 'datoteca',
    kindLink: 'liom',
    chat: 'Discussiun',
    copyUrl: 'Copiar URL',
    copyPath: 'Copiar percurs',
    rangeOf: (start, end, total) => `${start}-${end} da ${total}`,
    goToPage: (itemLabel, page) => `Ir a ${itemLabel} pajina ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Nova sessiun',
      skills: 'Capacitads',
      messaging: 'Messadis',
      artifacts: 'Artefacts'
    },
    searchAria: 'Tschertar sessiuns',
    searchPlaceholder: 'Tschertar sessiuns…',
    clearSearch: 'Stizzar la tschertga',
    results: 'Resultats',
    pinned: 'Fixads',
    sessions: 'Sessiuns',
    cronJobs: 'Lavurs cron',
    groupAriaGrouped: 'Mussar sessiuns sco ina singula lista',
    projects: {
      ideaPlaceholder: 'Da tge sa tracta quest project? (salvà en IDEA.md)',
      ideaGenerate: 'Generar idea',
      ideaGenerating: 'En generar…',
      ideaShuffle: 'Mesdar ils models',
      noFolders: 'Anc naginas ordinaturs agiuntadas.',
      addFolder: 'Agiuntar ordinatur',
      primaryBadge: 'primar',
      removeFolder: 'Allontanar',
      create: 'Crear',
      menu: 'Acziuns dal project',
      menuRename: 'Renumnar',
      menuAppearance: 'Aspect',
      noColor: 'Nagina colur',
      menuAddFolder: 'Agiuntar ordinatur',
      menuSetActive: 'Activar',
      menuDelete: 'Stizzar',
      reveal: "Mussar en l'ordinatur",
      copyPath: 'Copiar il percurs',
      removeFromSidebar: 'Zuppar da la trav laterala',
      createFailed: 'Impussibel da crear il project',
      sectionLabel: 'Ils projects',
      newButton: 'Nov project',
      createTitle: 'Nov project',
      createDesc: 'Dai in num ad in spazi da lavur e agiuntescha in u plirs ordinaturs.',
      renameTitle: 'Renumnar il project',
      addFolderTitle: 'Agiuntar ordinatur',
      namePlaceholder: 'p.ex. Skunkworks',
      foldersLabel: 'Ordinaturs',
      ideaLabel: "L'idea",
      staleBackend:
        'Actualisar il backend da OpenAmer per crear projects — tes backend è pli vegl che questa app da desktop (Parameters → Actualisaziuns → Backend).',
      deleteConfirm:
        'Quest allontanescha il project memorisà da OpenAmer. Las datotecas, ils repos git e ils worktrees restan betg midads.',
      startWork: 'Nov worktree',
      newWorktreeTitle: 'Nov worktree',
      newWorktreeDesc: 'Numna la branch per quest worktree.',
      branchPlaceholder: 'p.ex. my-feature',
      baseBranchPlaceholder: 'Tschertar branches…',
      baseBranchNone: 'Naginas branches chattadas',
      startWorkFailed: 'Impussibel da crear il worktree',
      convertBranch: 'Convertir ina branch…',
      convertBranchTitle: 'Convertir ina branch',
      convertBranchDesc: 'Avrir branches checkoutadas, u crear in worktree per ina branch libra.',
      convertBranchPlaceholder: 'Tschertar branches…',
      convertBranchInstead: 'Convertir ina branch existenta',
      branchOpenExisting: 'avrir',
      branchSwitchHome: 'midar a home',
      branchCreateWorktree: 'nov worktree',
      branchesLoading: 'Chargiar branches…',
      noBranches: 'Naginas branches chattadas',
      removeWorktree: 'Allontanar il worktree',
      removeWorktreeFailed: 'Impussibel da allontanar il worktree (midadas betg salvadas?)',
      removeWorktreeConfirm:
        'Allontanar dal git (stizza la directura dal worktree; il rom resta), u simplamain zuppar la via da la sidebar e laschar il worktree sin il disc.',
      removeWorktreeDirty:
        'Quest worktree ha midadas betg salvadas. Allontanar cun forza (stizza quellas midadas), u simplamain zuppar la via e laschar il worktree sin il disc.',
      forceRemove: 'Allontanar cun forza',
      back: 'Tuts ils progets',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Aprir ${label}`,
      reorder: label => `Riorganisar ${label}`,
      toggle: label => `Activer/desactiver sessiuns ${label}`
    },
    groupAriaUngrouped: 'Gruppar las sesiuns per spazi da lavur',
    showProjects: 'Mussar ils projects',
    showSessions: 'Mussar las sesiuns',
    groupTitleGrouped: 'Sgruppar las sesiuns',
    groupTitleUngrouped: 'Gruppar per spazi da lavur',
    allPinned: 'Tut qua è fixà. Sfixar in chat per al mussar en ils recents.',
    shiftClickHint: 'Shift-cliccar in chat per al fixar',
    noWorkspace: 'Nagin spazi da lavur',
    noProject: 'Nagin project',
    projectEmpty: 'Anc naginas sesiuns',
    noSessions: 'Anc naginas sesiuns',
    loading: 'Chargiant…',
    loadMore: 'Chargiar dapli',
    row: {
      pin: 'Fixar',
      unpin: 'Sfixar',
      copyId: 'Copiar ID',
      export: 'Exportar',
      branchFrom: 'Rom',
      rename: 'Renumnar',
      archive: 'Archivar',
      newWindow: 'Nova fanestra',
      hideTabBar: 'Zuppar la barra da tabs',
      openInNewTab: 'Avrir en in nov tab',
      openInSplit: 'Avrir en vista spartida',
      copyIdFailed: "Impussibel da copiar l'ID da la sesiun",
      sessionActions: 'Acziuns da la sesiun',
      sessionRunning: 'Sesiun activa',
      needsInput: 'Basegna tia endataziun',
      waitingForAnswer: 'Spetga tia resposta',
      finishedUnread: 'Finì — betg legì',
      backgroundRunning: 'Incumbensa da fund activa',
      renamed: 'Renumnà',
      renameFailed: 'Renumnar fallì',
      renameTitle: 'Renumnar la sesiun',
      renameDesc: 'Dai a quest chat in titel memorabel. Lascha vid per stizzar.',
      untitledPlaceholder: 'Sesiun senza titel',
      ageNow: 'ussa',
      actionsFor: title => `Acziuns per ${title}`,
      handoffOrigin: platform => `Surdà da ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      untitledChat: id => `Conversaziun ${id}`,
      ageDay: 'di',
      ageHour: 'u',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Oz pli baud',
      yesterday: 'Ier',
      thisWeek: 'Questa emna pli baud',
      lastWeek: "L'emna passada",
      thisMonth: 'Quest mais pli baud'
    },
    noMatch: query => `Nisuna sessiun corresponds a “${query}”.`,
    newSessionIn: label => `Nova sessiun en ${label}`,
    showMoreIn: (count, label) => `Mussar anc ${count} en ${label}`,
    loadCount: step => `Chargiar anc ${step}`
  },
  composer: {
    message: 'Messadi',
    placeholderStarting: 'Cumenzar OpenAmer...',
    placeholderReconnecting: 'Reconnectar cun OpenAmer…',
    placeholderFollowUp: 'Trametter in suandament',
    startVoice: 'Cumenzar conversaziun vocala',
    queueMessage: 'Messadi en la cua',
    steer: "Diriger l'execuziun actuala",
    stop: 'Fermar',
    send: 'Trametter',
    speaking: 'Discurrind',
    transcribing: 'Transcrivind',
    thinking: 'Pensond',
    muted: 'Mut',
    listening: 'Tadlind',
    muteMic: 'Mut il microfon',
    unmuteMic: 'Activar il microfon',
    stopListening: 'Fermar da tadlar e trametter',
    stopShort: 'Fermar',
    endConversation: 'Terminar conversaziun vocala',
    endShort: 'Terminar',
    stopDictation: 'Fermar la dictaziun',
    transcribingDictation: 'Transcriver il dictat',
    voiceDictation: 'Dictat vocal',
    speakReplies: 'Leger las respostas en voz auta',
    stopSpeakingReplies: 'Stoppar da leger las respostas en voz auta',
    lookupLoading: 'Tschertgar…',
    lookupNoMatches: 'Naginas correspundenzas.',
    lookupTry: 'Prova',
    lookupOr: 'u',
    commonCommands: 'Cumonds frequents',
    hotkeys: 'Cumbinaziuns da tastas',
    helpFooter: 'avra il panel cumplet · backspace serra',
    commandDescs: {
      '/help': 'glista cumpletta da cumonds + cumbinaziuns da tastas',
      '/clear': 'cumenzar ina nova sessun',
      '/resume': 'cuntinuar ina sessun precedenta',
      '/details': 'reglar il nivel da detagl da la transcripziun',
      '/copy': "copiar la selecziun u l'ultim messadi da l'assistent",
      '/quit': 'sortir da OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'referenziar datotecas, ordinaturs, URLs, git',
      'composer.slash': 'paletta da cumonds cun slash',
      'composer.help': 'questa agid svelta (delete per serrar)',
      'composer.sendNewline': 'Trametter · Shift+Enter per ina nova lingia',
      'composer.sendQueued': 'Trametter il proxim turn en cua',
      'keybinds.openPanel': 'Tut las scursanidas da tastatura',
      'composer.cancel': "Serrar il popover · annullar l'execuziun",
      'composer.history': "Alternar il popover / l'istorgia"
    },
    attachUrlTitle: 'Agiuntar in URL',
    attachUrlDesc: "OpenAmer vegn a cargar la pagina e l'includer sco context per quest turn.",
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: "Includer l'URL cumplet, p.ex.",
    attach: 'Agiuntar',
    attachmentOnly: 'Turn mo cun agiunta',
    emptyTurn: 'Turn vid',
    editingInComposer: 'Modifitgar en il composer',
    editingQueuedInComposer: 'Modifitgar il turn en cua en il composer',
    queueEdit: 'Modifitgar',
    queueSendNext: 'Proxim',
    queueSend: 'Trametter',
    queueDelete: 'Stizzar',
    queueResume: 'Cuntinuar',
    queueResumeTip: 'Pausà da Stop — cuntinuar a trametter ils turns en cua',
    queueStuckTitle: 'Messadi en cua betg tramess',
    queueStuckBody:
      "In pass en cua n'è betg reussì da vegnir tramess pliras giadas. El è anc en la cua — prova da al trametter danovamain.",
    previewUnavailable: 'Previsualisaziun betg disponibla',
    dictating: 'Dictar',
    preparingAudio: 'Preparar audio',
    speakingResponse: 'Resposta vocala',
    readingAloud: 'Leger dad aut',
    themeSuggestions: 'Propostas da tema per il pult da lavur',
    noMatchingThemes: 'Naginas temas correspundentas.',
    themeTryPre: 'Prova',
    themeTryPost: '.',
    attachLabel: 'Agiuntar',
    files: 'Datotecas…',
    folder: 'Ordinatur…',
    images: 'Maletgs…',
    pasteImage: 'Encollar in maletg',
    promptSnippets: 'Fragments da prompt…',
    tipPre: 'Cussegl: scriva',
    tipPost: 'per referenziar datotecas en linea.',
    snippetsTitle: 'Fragments da prompts',
    snippetsDesc: 'Tscherna in prompt da partenza per il metter en il composer.',
    dropFiles: 'Lascha crudar datotecas per agiuntar',
    dropSession: 'Lascha crudar per colliar questa chat',
    snippets: {
      codeReview: {
        label: 'Revisiun dal code',
        description: 'Controlla la modificaziun actuala per regressiuns, cas limits omis e tests che mancan.',
        text: 'Controlla per plaschair quest quant a bugs, regressiuns e tests che mancan.'
      },
      implementationPlan: {
        label: "Plan d'implementaziun",
        description: "Schizza in'approcc avant da tocar il code, per che il diff resti focalisà.",
        text: "Fa per plaschair in plan d'implementaziun concis avant da midar il code."
      },
      explainThis: {
        label: 'Explitga quest',
        description: 'Passa tras co il code tschernì funcziunescha e collia als files cla.',
        text: 'Explitga per plaschair co quai funcziunescha e mussa mai ils files cla.'
      }
    },
    wakingProfile: profile => `Svegliar ${profile}…`,
    newSessionPlaceholders: [
      'Tge construin nus?',
      'Dà ad OpenAmer ina incumbensa',
      'Tge has ti en il chau?',
      'Descriva tge che ti dovras',
      'Tge duain nus prender per mauns?',
      'Dumonda tge che ti vuls',
      'Cumenza cun ina finamira'
    ],
    followUpPlaceholders: [
      'Trametta ina dumonda supplementara',
      'Agiunta dapli context',
      'Precisescha la dumonda',
      'Tge vegn ussa?',
      'Cuntinuescha',
      'Va anc in pass vinavant',
      'Adattar u cuntinuar'
    ],
    queued: count => `${count} En spetga`,
    queuedPaused: count => `${count} En spetga — en pausa`,
    attachments: count => `${count} agiunta${count === 1 ? '' : 's'}`,
    previewLabel: label => `Previsualisar ${label}`,
    couldNotPreview: label => `Impussibel da previsualisar ${label}`,
    removeAttachment: label => `Allontanar ${label}`,
    url: 'URL…',
    promptLab: {
      title: 'Laboratori da prompts',
      description: 'Tschertga, navighescha tenor temas u salva tes agens prompts.',
      searchPlaceholder: 'Tschertgar prompts',
      saved: 'Prompts salvads',
      savedEmpty: 'Anc nagins prompts salvads',
      topicsTitle: 'Temas',
      showLess: 'Mussar main',
      showMore: 'Mussar dapli',
      filterAll: 'Tut',
      filterCore: 'OpenAmer',
      filterOwn: 'Mes',
      empty: 'Nagins prompts correspundents',
      emptyHint: 'Tscherna in auter tema u svida la tschertga.',
      newPrompt: 'Nov prompt',
      newPromptTitle: 'Titel',
      newPromptBody: 'Text dal prompt cun [plazzas da remplazzar]',
      savePrompt: 'Salvar il prompt',
      cancelPrompt: 'Annullar',
      bookmark: 'Marcar il prompt',
      unsavePrompt: 'Allontanar la marcaziun',
      removePrompt: 'Stizzar il prompt',
      suggestedByCore: 'Proponì da OpenAmer',
      createdByYou: 'Creà da tai',
      insertHint: "sin in prompt l'inserescha en il champ da scriver",
      topics: {
        analyze: 'Analisar',
        ask: 'Dumandar',
        assist: 'Gidar',
        followUp: 'Suandant',
        code: 'Programmar',
        create: 'Crear',
        edit: 'Modifitgar',
        learn: 'Emparar',
        optimize: 'Optimar',
        personalize: 'Persunaliser',
        prepare: 'Preparar',
        troubleshoot: 'Diagnosticar'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "Cumparar l'analisa assistida dad AI cun l'analisa manuala per [purpose]: forzas, puncts orvs e tge metod che gudogna en tge cas.",
          title: "Cumparar AI cun l'analisa manuala"
        },
        'compare-options': {
          body: 'Elencar avantatgs e disavantatgs da [Option A] e [Option B] per [project] tenor ils medems criteris, e suenter recumandar in cun la motivaziun.',
          title: 'Ponderar las opziuns A e B'
        },
        'compare-history': {
          body: 'Cumparar ils resultats da [projects or approaches] durant [time range] ed extrair las leziuns che valan anc.',
          title: 'Cumparar las prestaziuns passadas'
        },
        'summarize-differences': {
          body: 'Resumar las differenzas centralas tranter [tool 1] e [tool 2] per [use case] en ina tabla: capacitad, custs, sforz, ristg.',
          title: 'Resumar differenzas tranter utensils'
        },
        'root-cause': {
          body: "Analisar [symptom] e separar la causa radischala da l'effect collateral. Per mintga ipotesa, numnar la prova che la pudess refutar.",
          title: 'Separar causa da simptom'
        },
        'measure-claim': {
          body: "Mes asserziun è [claim]. Definir la mesira exacta che la pudess cumprovar u refutar, lura l'executar e rappurtar il numer.",
          title: "Transformar in'asserziun en ina mesira"
        },
        'clarify-scope': {
          body: 'Avant che ti realiseschas [task], dumonda a mai las tschintg dumondas las qualas respostas midassan il pli fitg il design.',
          title: 'Clarir avant construir'
        },
        'challenge-assumptions': {
          body: 'Listà tut las supposiziun da quest plan davart [area]. Marcà quels verifit e quels supposiziun.',
          title: 'Exponer supposiziun naschidas'
        },
        'whats-missing': {
          body: "Che manca per dir che [goal] è cumplett? Nominà lacunas en evidenza, tests, docs e gestiun d'error separat.",
          title: 'Che manca anc'
        },
        'decision-record': {
          body: "Scriver in registr d'decisiun curt per [decision]: context, opziuns consideradas, decisiun, consequenza, e che reverterait.",
          title: "Scriver in registr d'decisiun"
        },
        'second-opinion': {
          body: "Actar sco in revisur sceptic da [plan or code]. Unda t'betteress che s'romp per la prima, e che è la guardia pli barca per quela?",
          title: 'Prender in segund avis'
        },
        'plan-my-day': {
          body: 'Ordinar il lavur apert en quest proget per impatt e tscherner ils tres che jau duai far coeu, cun la ragiun per tut.',
          title: 'Planar il me di'
        },
        'summarize-thread': {
          body: 'Resumir questa conversaziun: decisiuns fatas, dumondas apertas, e che succed la segonda. Tenir sot 150 paraulas.',
          title: 'Resumir questa thread'
        },
        'draft-reply': {
          body: 'Redir in risposta a [message] en ma voes: curt, factual, senza plaz. Nominà la singla roba che jau mussa anc da lur.',
          title: 'Redir in risposta'
        },
        checklist: {
          body: 'Trasformar [goal] en ina lista de verificaziun ordnada cun in pass de verificaziun per element, per che nagi po vegnir marcat realisà sens evidenza.',
          title: 'Trasformar quai en ina lista de verificaziun'
        },
        'meeting-notes': {
          body: "Trasformar quellas notas en items d'action cun proprietar e pass seguent, e pu listà che anc resta indecisi.",
          title: 'Notas en actions'
        },
        'resume-work': {
          body: "Legger il stat actual dal proget e dir exactamain nua s'has stau, che è verificà, e il pass seguent univoc.",
          title: "Reprendre nua s'has stau"
        },
        'find-open-todos': {
          body: 'Cercar en quest proget per TODO, FIXME e percurs de cod che èn mitg-finit, e pu classar per risch se las lascha.',
          title: 'Trovà finas apertas'
        },
        'recap-session': {
          body: "Recapitulaziun da l'ultima session su [topic]: che è cambià su disc, che è solu affirmen, e che anc mussa prova.",
          title: "Recapitulaziun da l'ultima session"
        },
        'catch-up-changes': {
          body: 'Mostra mi che è cambià en quest repo sin [date or commit] e separa cambiaments da comportament da refactors e formataziun.',
          title: 'Agiornar las midas'
        },
        'restore-context': {
          body: 'Regenerar il moin context per [task] a partir dal repo e da las notas: che cosa el fa, co vegn testà e onde el sbaglia di sol.',
          title: 'Restaurar il moin context'
        },
        'code-review': {
          body: 'Revisar la mida actuala per regressions, cas limite perduts e tests mancants. Raportar las constaziuns ordonadas per gravità, cun il file e la linea.',
          title: 'Revisiun dal code'
        },
        'implementation-plan': {
          body: "Scriver in plan d'implementaziun curt avant da toccar il code: files, ordine da las midas, ristschs e co vegn verifcada cada pass.",
          title: "Plan d'implementaziun"
        },
        'explain-this': {
          body: "Explagar co funziona quest e indicar mi ils files-clé: punct d'entrada, flux da datas e la part nun evidenta.",
          title: 'Explagar quest code'
        },
        'write-tests': {
          body: "Scriver ils tests che questa mida manca, incl. in test che faila avant la correzziun. Runar ils e mussar l'output.",
          title: 'Scriver ils tests mancants'
        },
        'find-bug': {
          body: 'Discuvrir per che [symptom] succede. Formular ina ipotesi per volta, provarla o refutarla cun ina mesiraziun, e bepè alura midar il code.',
          title: 'Discuvrir il bug'
        },
        'tighten-diff': {
          body: 'Reducir questa mida al diff minimal che solve il problem. Listar che cosa vegnias lontà e per che.',
          title: 'Tenir il diff pitschn'
        },
        'scaffold-feature': {
          body: "Scaffolding [feature] da fin a fin: model da datas, punct d'entrada, tests e documentaziun. Nomenar ils files che vegn creats.",
          title: "Scaffolding d'una funziun"
        },
        'write-readme': {
          body: "Scriver in README per quest project: che cosa el fa, co l'executar, co verificiar che el funziona e ils limits conosciuts.",
          title: 'Scriver il README'
        },
        'api-endpoint': {
          body: "Agiuntar in endpoint per [resource]: route, validaziun, cas d'errore e in test per cas. Seguir ils patterns existents.",
          title: 'Agiuntar in endpoint'
        },
        'ui-component': {
          body: 'Construir [component] cun las primitivas existents: stadis da loading, void, error e plen, plus access da tastiera.',
          title: "Construir in component d'UI"
        },
        'sample-data': {
          body: "Generar datas d'exempel realistics per [entity]: 20 righe che exponan ils cas limite che l'UI sto surviver.",
          title: "Generar datas d'exempel"
        },
        'rename-across': {
          body: "Renombrar [old name] en [new name] là che vegn è usà, inclusiv tests, docs e configuraziun. Mustra la lista avant d'editar.",
          title: 'Renombrar en tut il code base'
        },
        'extract-function': {
          body: 'Estrai [block] en ina funziun nominada cun in test. Mantenì il comportament identic e di che il num è giust.',
          title: 'Estrai ina funziun'
        },
        'migrate-api': {
          body: 'Migriar [call site] a [new API]. Listna tut las differenzas da comportament e cuvertta cada una cun in test.',
          title: 'Migriar a la nova API'
        },
        'update-deps': {
          body: "Actualisar [dependency] a la versiun compatibla la più nova, runna ils checks e raporta che cosa è sbreakà cun il diff che l'ha fixà.",
          title: 'Actualisar las dependenzas'
        },
        'format-pass': {
          body: 'Runna il formatter sin [path] separà sco commit, uschè la proxima veramaina modifichiàna saja legibla. Provva che il diff è be da furmaziun.',
          title: 'Passagem da furmaziun mo'
        },
        'tour-codebase': {
          body: "Fà mi in tour da lectura da quest code base: ils cinq files che l'explicitan il pli, en l'order giust, cun ina frasa cada.",
          title: 'Tour dal code base'
        },
        'teach-concept': {
          body: 'Ensinja mi [concept] a partî da ce che gia sai da [related thing], cun in exempel resolut e ina trappa.',
          title: 'Ensinja mi il concept'
        },
        'trace-dataflow': {
          body: 'Ség [value] da là che vegn en il sistem fin là che vegn memorizà e representà. Nomna ogni pass per file e funziun.',
          title: 'Ség il flux da datas'
        },
        'quiz-me': {
          body: 'Interroga mi sus [topic] cun cinq dumandas che deven difficultà, e poi expliqua las che fail.',
          title: 'Interroga mi'
        },
        'reading-list': {
          body: 'Fà mi ina curta lista da lectura sus [topic]: las fontes primaras avant, per cadauna che cosa respunda e che cosa na respunda.',
          title: 'Prepara ina lista da lectura'
        },
        'profile-hotpath': {
          body: 'Profila [path or function] e nomna ils trei costs principals cun zifferas. Na modifiques nagut fin che la mesiraziun vegn repetida.',
          title: 'Profila il hot path'
        },
        'reduce-tokens': {
          body: "Reduce il cost da tokens da [prompt or request] a la mità senza perder las parts che modifiquan la risposta. Mustra l'avant e l'après.",
          title: 'Reduce il cost da tokens'
        },
        'cache-plan': {
          body: "Desegna la cache per [call]: la clau, l'invalidaziun, il risch d'obsolescenza e il test che prova che na pudeva gnir mai ina lectura veglia.",
          title: 'Agiuntar ina cache'
        },
        'query-tuning': {
          body: 'Fascer [query] pli veloce e mussar il plan avant e suenter. Sche il plan na muda, di che e stop.',
          title: 'Ajustar la query'
        },
        'bundle-size': {
          body: 'Explagar che cosa ha fatg [bundle] crèer da [size] e removair el senza cambiar il comportament. Provà la differenza da grondezza.',
          title: 'Empitschnar il bundle'
        },
        'set-tone': {
          body: 'Da ora enavant respund en [tone, p. ex. direct e curt]. Mantener code e commits en englisc.',
          title: 'Fixar il ton'
        },
        'set-format': {
          body: 'Respondar cun il resultat avant, almainz tres lines da sustegn. Nagin preambel, nagin resumen a la fin.',
          title: 'Fixar il format da la resposta'
        },
        'define-boundaries': {
          body: 'Recordar questas reglas per quest project: semper [fai quest], mai [fai quella]. Applicalas senza damondar danovamain.',
          title: 'Definir che far e che na far'
        },
        'remember-context': {
          body: 'Guardar quest sco context durabil: [fact]. Utilisar el en sessions futures senza damondar.',
          title: 'Recordar quest context'
        },
        'explain-my-style': {
          body: 'Leger mes ultimas messadis e descriver il mi stil da lavur en cinq puncts, alura mi di che tu duvessas mudar per adattar al mi stil.',
          title: 'Leger il mi stil'
        },
        'release-checklist': {
          body: 'Scriver la checklist da release per [version]: che è verificà, che part, che è annunzià e la declench da rollback.',
          title: 'Checklist da release'
        },
        'migration-plan': {
          body: "Scriver il plan da migraziun per [change]: l'order da las etappas, che gira duas vitas senza problems e co verifies cada stadi.",
          title: 'Plan da migraziun'
        },
        'test-plan': {
          body: 'Scriver il plan da test per [feature]: ils cases che importan, in test per cas, e qual tu scrivessis avant.',
          title: 'Plan da test'
        },
        'risk-register': {
          body: 'Enumerar ils risks da [plan] cun probabilitad, impact e il signal da pli economic e tarì per cada risk.',
          title: 'Register da risks'
        },
        'rollback-plan': {
          body: 'Scriver il plan da rollback per [change]: las etappas exactas da retour, che data duvess esser preservà e co proves che il rollback funczionava.',
          title: 'Plan da rollback'
        },
        'debug-repro': {
          body: 'Construescha la pli pitschna reproducziun da [bug] e mussa che ella falla. Nagina reparaziun avant che la reproducziun saja fidaivla.',
          title: 'Construescha ina reproducziun'
        },
        'read-stacktrace': {
          body: "Leia questa tracza da stack, numna l'emprim frame che appartegna a nus e di en tge stadi ch'il code era en quel mument.",
          title: 'Leia la tracza da stack'
        },
        'flaky-test': {
          body: "Scuvra pertge che [test] è instabil: èsi il timing, in stadi cundivis u l'ambient? Raporta las provas, lura repara la causa.",
          title: 'Stabilisescha in test instabil'
        },
        'env-diff': {
          body: "Cumpareglia l'ambient nua che [thing] funcziuna cun quel nua che [thing] falla: versiuns, percurs, variablas d'ambient, permissiuns.",
          title: 'Cumpareglia ils ambients'
        },
        'recover-state': {
          body: 'Quest stadi è rut: [symptom]. Determinescha tge che è anc intact, fa in backup, lura repara cun in pass verificabel a la giada.',
          title: 'Recuperescha in stadi rut'
        }
      }
    }
  },
  statusStack: {
    running: 'En execuziun',
    stop: 'Stoppa',
    dismiss: 'Serrar',
    coding: {
      title: 'Arbre da lavur',
      noBranch: 'Nagina branch',
      detached: 'destatgà',
      clean: 'Nettar',
      review: 'Revisar',
      close: 'Serrar',
      openChanges: 'Avrir midadas',
      openFile: 'Avrir datoteca',
      stage: 'Preparar',
      unstage: 'Annullar preparaziun',
      stageAll: 'Preparar tut',
      viewAsTree: 'Visualisar sco arbor',
      viewAsList: 'Visualisar sco glista',
      revert: 'Revertir',
      revertAll: 'Revertir tut',
      revertConfirm:
        'Annullar las midadas da questa datoteca e restabilir la al stadi cummissiunà? Quai na po betg vegnir annullà.',
      revertAllConfirm:
        'Annullar tut las midadas e restabilir las datotecas al stadi cummissiunà? Quai na po betg vegnir annullà.',
      staged: 'Preparà',
      noChanges: 'Naginas midadas',
      notRepo: 'Betg in repositori git',
      noDiff: 'Nagina differenza da mussar',
      scopeUncommitted: 'Betg cummissiunà',
      scopeBranch: 'Roma',
      scopeLastTurn: 'Ultim turn',
      commit: 'Conferir',
      commitAndPush: 'Conferir & Pushar',
      commitPlaceholder: 'Messadi (⌘↵ per conferir)',
      generateCommitMessage: 'Generar messadi da conferir',
      stopGenerating: 'Interrumper la generaziun',
      createPr: 'Crear PR',
      openPr: 'Avrir PR',
      ghMissing: "Installar la GitHub CLI (gh) e s'annunziar per avrir PRs",
      agentShip: "Dumandar a OpenAmer d'avrir in PR",
      agentShipPrompt:
        'Controllar las midadas actualas, las conferir cun in messadi da conferir convenziunal cler, pushar la ram e avrir in pull request.',
      newBranch: 'Nova ram',
      worktrees: 'Arburs da lavur',
      changed: count => `${count} modifitgà`,
      ahead: count => `${count} ordavant`,
      behind: count => `${count} enavos`,
      branchOffFrom: base => `Nov rom a partir da ${base}`,
      switchTo: branch => `Midar a ${branch}`,
      switchFailed: branch => `Impussibel da midar a ${branch}`
    },
    agents: 'Agients',
    background: count => `${count} Davosfuns`,
    subagents: count => `${count} Sutagent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Incumbensas ${done}/${total}`,
    exit: code => `sortida ${code}`
  },
  updates: {
    stages: {
      idle: 'Sa prepara…',
      prepare: 'Sa prepara…',
      fetch: 'Telechargiar…',
      pull: 'Quasi là…',
      pydeps: 'Terminar…',
      update: 'Actualisar OpenAmer…',
      rebuild: "Reconstruir l'app da desktop…",
      restart: 'OpenAmer vegn restartà…',
      done: 'Actualisaziun cumpletta',
      manual: 'Actualisar da tes terminal',
      guiSkew: "Actualisar l'app da desktop",
      error: 'Actualisaziun en pausa'
    },
    checking: "En tschertga d'actualisaziuns…",
    checkFailedTitle: 'Impussibel da controllar actualisaziuns',
    tryAgain: 'Empruvar puspè',
    notAvailableTitle: 'Actualisaziun betg disponibla',
    unsupportedMessage: "Questa versiun da OpenAmer na po betg s'actualisar da l'intern da l'app.",
    connectionRetry: 'Controlla tia connexiun e prova puspè.',
    latestBody: 'Ti utiliseschas la versiun la pli nova.',
    latestBodyBackend: 'Il servizi dad davos utilisescha la versiun la pli nova.',
    allSetTitle: 'Tut es pront',
    availableTitle: 'Nova actualisaziun disponibla',
    availableBody: 'Ina nova versiun da OpenAmer è pronta per installar.',
    availableTitleBackend: 'Actualisaziun dal servizi dad davos disponibla',
    availableBodyBackend: 'Ina versiun pli nova dal servizi dad davos OpenAmer connectà è pronta per installar.',
    availableBodyNoChangelog:
      "Ina versiun pli nova è pronta. Las notas da publicaziun n'èn betg disponiblas per quest tip d'installaziun.",
    updateNow: 'Actualisar ussa',
    maybeLater: 'Forsa pli tard',
    manualTitle: 'Actualisar dal terminal',
    manualBody:
      'Ti has installà OpenAmer dalla lingia da cumand, uschia er las actualisaziuns vegnan executadas là. Incollescha quai en tes terminal:',
    manualPickedUp: "OpenAmer vegn a surprender la nova versiun la proxima giada che ti l'arvas.",
    guiSkewTitle: "Actualisar l'app da desktop",
    guiSkewBody:
      "Il backend è vegnì actualisà, ma quest pachet da l'app da desktop n'è betg vegnì midà. Actualisescha u reinstallescha l'app da desktop OpenAmer (tes AppImage / .deb / .rpm) per che quai correspunda.",
    copy: 'Copiar',
    copied: 'Copià',
    done: 'Finì',
    applyingBody:
      "L'actualisader da OpenAmer surpiglia in sia atgna fanestra e reavra OpenAmer automaticamain cura ch'el è finì. Per plaschair, n'averas betg OpenAmer da tez durant che l'actualisaziun è en cursin.",
    applyingBodyBackend:
      "Il backend remot applitgescha l'actualisaziun e vegnirà a restartar. OpenAmer sa reconnectescha automaticamain cura ch'el è puspè disponibel.",
    applyingClose: "Questa fanestra vegn serrada durant che l'actualisaziun curra, alura OpenAmer reavra da sasez.",
    errorTitle: "L'actualisaziun n'è betg finida",
    errorBody: "Nagina tema — nagut n'è vegnì perdì. Ti pos puspè empruvar ussa.",
    notNow: 'Betg ussa',
    applyStatus: {
      preparing: 'Actualisaziun dal backend…',
      pulling: 'Il backend vegn actualisà…',
      restarting: "Il backend restartescha per chargiar l'actualisaziun…",
      notAvailable: 'Actualisaziun betg disponibla per quest backend.',
      failed: "L'actualisaziun dal backend è fallida.",
      noReturn:
        "Il backend n'è betg puspè vegnì en linea. L'actualisaziun è eventualmain betg cumplettada — controllescha l'host dal backend."
    },
    appErrors: {
      updateLocked:
        "Actualisaziun interrutta: in'autra fanestra d'OpenAmer u in terminal che executescha openamer blocca questa installaziun. Serra e reprova.",
      updateFailed:
        "L'actualisaziun n'è betg cumplettada. Nagin problem — nagut n'è vegnì a perder. Ti pos ussa reprovar."
    },
    moreChanges: count => `+ ${count} ulteriura modificaziun${count === 1 ? '' : 's'} inclusa.`
  },
  install: {
    stageStates: {
      pending: 'Pendent',
      running: "S'installa",
      succeeded: 'Finì',
      skipped: 'Sursiglà',
      failed: 'Falli'
    },
    oneTimeTitle: "OpenAmer dovra in'installaziun d'ina giada",
    installCommand: "Cumond d'installaziun",
    copyCommand: 'Copiar il cumond',
    viewDocs: "Veir docs d'installaziun",
    installTo: 'Vegn installà en',
    retryAfterRun: "Jau l'hai executà -- reprova",
    setupChoiceTitle: 'Configurar OpenAmer Desktop',
    setupChoiceDesc:
      'Connectar questa app ad in gateway OpenAmer che ti exequeschas gia, u installar OpenAmer localmain sin quest computer.',
    connectExistingTitle: 'Connectar ad OpenAmer existent',
    connectExistingShort: 'Connectar existent',
    connectExistingDesc:
      "Duvrar in backend remot cun in token da sessun u cun l'annunzia en il navigatur. Nagin'installaziun locala vegn cumenzada.",
    installLocalTitle: 'Installar OpenAmer localmain',
    installLocalDesc: 'Telechargiar OpenAmer, crear ses ambient Python ed aviar il backend sin quest computer.',
    localStartUnavailable:
      "L'installaziun locala n'ha betg pudì aviar. Restartar OpenAmer Desktop e pruvar danovamain.",
    remoteSetupTitle: 'Conectar ad OpenAmer existent',
    remoteSetupDesc:
      "Endatar l'URL da voss gateway. OpenAmer Desktop vegn a recognoscher sche in token u ina annunzia en il navigatur è necessari.",
    remoteUrlTitle: 'URL dal gateway',
    remoteUrlDesc: "Duvrar l'URL da basa dal gateway OpenAmer, inclus https:// sche remot.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: "Detectar l'autenticaziun dal gateway...",
    probeError: 'Impussibel da cuntanscher quel gateway OpenAmer.',
    identityProvider: "voss provider d'identitad",
    authTitle: 'Autenticaziun',
    authSignedIn: 'Annunzia en il navigatur cumplettada.',
    connected: 'Conectà',
    signIn: "S'annunziar",
    enterUrlFirst: "Endatar d'emprim in URL dal gateway.",
    signInIncomplete: "La fanestra d'annunzia è serrada avant che l'autenticaziun füss cumplettada.",
    tokenTitle: 'Token da sesiun',
    tokenDesc: 'Encollar il token da sesiun dal file .env dal gateway remot.',
    pasteSessionToken: 'Encollar il token da sesiun',
    incompleteSignInTest: "S'annunziar avant da testar quest gateway protegì da OAuth.",
    incompleteTokenTest: 'Endatar in token da sesida avant da testar questa passarella.',
    testConnection: 'Testar la connexiun',
    applyRemote: 'Applitgar e reconnectar',
    backToSetup: 'Enavos',
    failedTitle: 'Installaziun fallida',
    settingUpTitle: 'Preparar OpenAmer Agent',
    finishingTitle: 'Finir',
    failedDesc:
      "In dals pass d'installaziun è fallì. Sin Windows, quai po capitar sche in'autra instanza da OpenAmer CLI u desktop è en execuziun. Aturar tutas las instanzas OpenAmer en execuziun, e lura reempruvar. Controllar ils detagls sutvart u il log dal desktop per il protocol cumplet.",
    activeDesc:
      "Quai è ina configuraziun da ina giada. L'installatur da OpenAmer telechargia dependenzas e configura vossa maschina. Ils aviements successivs sautan quest pass.",
    fetchingManifest: "Telechargiar il manifest da l'installatur...",
    error: 'Errur',
    hideOutput: "Zuppar l'output da l'installatur",
    showOutput: "Mussar l'output da l'installatur",
    noOutput: 'Anc nagin output.',
    cancelling: 'Annullar...',
    cancelInstall: "Annullar l'installaziun",
    transcriptSaved: 'Protocol cumplet memorisà en',
    copiedOutput: 'Copià!',
    copyOutput: "Copiar l'output",
    reloadRetry: 'Recargar e reempruvar',
    unsupportedDesc: platform =>
      `L'installaziun automatica a l'emprim aviar n'è anc betg disponibla sin ${platform}. Avri il terminal ed exequì il cumond sutvart, lura reavié questa app. Ils proxims aviaments vegnan a sursiglir quest pass.`,
    authNeedsOauth: provider => `S'annunziar cun ${provider} avant che testar questa porta d'access.`,
    signInWith: provider => `S'annunziar cun ${provider}`,
    testSucceeded: (baseUrl, version) => `Collià cun ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} da ${total} pass cumplettads`,
    currentStage: stage => ` -- ussa: ${stage}`,
    lines: count => `${count} lingia${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Lain nus configurar OpenAmer Agent per tai',
    headerDesc:
      'Connescha in purschider da models per cumenzar a discurrer. La pli part da las opziuns dovra mo in clic.',
    preparingInstall: "OpenAmer cumpletta l'installaziun. Quai dovra normalmain mainz d'ina minuta al prim start.",
    starting: 'OpenAmer vegn startà…',
    lookingUpProviders: 'Tschert purschiders...',
    collapse: 'Reducir',
    otherProviders: 'Auters purschiders',
    haveApiKey: 'Jau hai ina clav API',
    chooseLater: 'Jau vegn a tscherner in purschider pli tard.',
    recommended: 'Recumandà',
    connected: 'Conness',
    featuredPitch: 'In abunament, 300+ models da punta — la via recumandada per exequir OpenAmer',
    fireworksPitch: 'API da models direct — models da punta ostads da Fireworks',
    openRouterPitch: 'Ina clav, tschientaners da models — in standard solid',
    apiKeyOptions: {
      fireworks: {
        short: 'API da models direct',
        description: 'Access direct a models ostads da Fireworks AI.'
      },
      openrouter: {
        short: 'ina clav, blers models',
        description: 'Osta tschientaners da models davos ina suletta clav. Bun default per novas installaziuns.'
      },
      openai: {
        short: 'Models da class GPT',
        description: 'Access direct a models da OpenAI.'
      },
      gemini: {
        short: 'Models Gemini',
        description: 'Access direct als models da Google Gemini.'
      },
      xai: {
        short: 'Models Grok',
        description: 'Access direct als models da xAI Grok.'
      },
      local: {
        short: 'auto-ospità',
        description:
          'Orienta OpenAmer vers in endpoint local u auto-ospità cumpatibel cun OpenAI (vLLM, llama.cpp, Ollama, etc).'
      }
    },
    backToSignIn: "Enavos a l'annunzia",
    getKey: 'Obtener ina clavi',
    replaceCurrent: 'Substituir la valur actuala',
    pasteApiKey: 'Inserir la clavi API',
    localApiKeyPlaceholder: 'Clavi API (opziunal — mo sche tes endpoint la pretenda)',
    couldNotSave: 'Impussibel da salvar la credenziala.',
    connecting: 'As connecta',
    update: 'Actualisar',
    flowSubtitles: {
      pkce: "Avra tes navigatur per s'annunziar, alura cuntinuescha qua",
      device_code: 'Avra ina pagina da verificaziun en tes navigatur — OpenAmer as connecta automaticamain',
      external: 'Annunzia ta ina giada en tes terminal, alura turna al chat'
    },
    signInFailed: "L'annunzia n'è betg reussida. Prova puspè.",
    pickDifferentProvider: 'Tscherna in auter purschider',
    authorizeThere: 'Autorisescha OpenAmer là.',
    copyAuthCode: "Copiar il code d'autorisaziun e l'encolar sutvart.",
    pasteAuthCode: "Encolar il code d'autorisaziun",
    reopenAuthPage: "Reavrir la pagina d'autorisaziun",
    reopenSignInPage: "Reavrir la pagina d'annunzia",
    waitingAuthorize: 'Spetg che Vus autorisais...',
    signedIn: "Jau sun s'annunzià",
    reopenVerification: 'Reavrir la pagina da verificaziun',
    copy: 'Copiar',
    defaultModel: 'Model standard',
    freeTier: 'Nivel gratuit',
    free: 'Gratuit',
    change: 'Midar',
    startChatting: 'Cumenzar',
    startingSignIn: provider => `L'annunzia per ${provider} vegn iniziada...`,
    verifyingCode: provider => `Tes code vegn verifitgà cun ${provider}...`,
    connectedProvider: provider => `${provider} collià`,
    connectedPicking: provider => `${provider} collià. In model da standard vegn tschernì...`,
    signInWith: provider => `S'annunziar cun ${provider}`,
    openedBrowser: provider => `Nus avain avert ${provider} en tes navigatur.`,
    autoBrowser: provider =>
      `Nus avain avert ${provider} en tes navigatur. Autorisescha OpenAmer là e ti vegns collià automaticamain — nagut da copiar u encollar.`,
    externalPending: provider =>
      `${provider} s'annunzia sur ses agen CLI. Exequescha quest cumond en in terminal, lura returna e tscherna "Jau sun m'annunzià":`,
    deviceCodeOpened: provider => `Nus avain avert ${provider} en tes navigatur. Endatescha là quest code:`,
    pro: 'Professiunal',
    price: (input, output) => `${input} entrada / ${output} sortida per Mtok`,
    docs: provider => `Documentaziun da ${provider}`
  },
  modelPicker: {
    title: 'Midar model',
    current: 'actual:',
    unknown: '(nunconuschì)',
    search: 'Filtrar purschiders e models...',
    noModels: 'Nagin models chattads.',
    addProvider: 'Agiuntar purschider',
    loadFailed: 'Betg pudì chargiar ils models',
    noAuthenticatedProviders: 'Nagins purschiders autentifitgads.',
    proNeedsSubscription: 'Ils models Pro dovran in abunament OpenAmer pajà.',
    free: 'Gratuit',
    freeTier: 'Stgalim gratuit',
    priceTitle: "Pretsch d'endata / da sortida per milliun tokens",
    wasPrice: 'era',
    pro: 'Professiunal'
  },
  modelVisibility: {
    search: 'Tschertgar models',
    noAuthenticatedProviders: 'Nagins purschiders autentifitgads.',
    addProvider: 'Agiuntar purschider…',
    title: 'Modells'
  },
  shell: {
    windowControls: 'Controllas da fanestra',
    paneControls: 'Controllas da panell',
    appControls: "Controllas da l'app",
    modelMenu: {
      search: 'Tschertgar models',
      noModels: 'Nagins models chattads',
      editModels: 'Modifitgar models…',
      refreshModels: 'Actualisar models',
      fast: 'Svelt'
    },
    modelOptions: {
      noOptions: 'Naginas opziuns per quest model',
      options: 'Opziuns',
      thinking: 'Pensar',
      fast: 'Spert',
      effort: 'Sforz',
      low: 'Bass',
      medium: 'Medi',
      high: 'Aut',
      xhigh: 'Extra aut',
      updateFailed: "Actualisaziun da l'opziun dal model fallida",
      fastFailed: 'Actualisaziun dal mod spert fallida',
      minimal: 'Minim',
      max: 'Massim',
      ultra: 'Ultim'
    },
    gatewayMenu: {
      gateway: 'Passarella',
      connected: 'Collià',
      connecting: 'Collia...',
      offline: 'Betg collià',
      inferenceReady: 'Inferenza pronta',
      inferenceNotReady: 'Inferenza betg pronta',
      checkingInference: "Controllar l'inferenza",
      disconnected: 'Betg connectà',
      openSystem: 'Avrir il panel dal sistem',
      recentActivity: 'Activitads recentas',
      viewAllLogs: 'Mussar tut ils logs →',
      messagingPlatforms: 'Plattafurmas da messadis',
      connection: label => `Colliaziun: ${label}`
    },
    approvalMode: {
      title: "Modus d'approvaziun",
      manual: 'A maun',
      manualDescription: 'Dumandar avant acziuns che dovran approvaziun',
      smart: 'Intelligent',
      smartDescription: 'Evaluar automaticamain acziuns e dumandar cura che dovra',
      off: 'Deactivà',
      offDescription: "Executar senza invitats d'approvaziun",
      ariaLabel: mode => `Modus d'approvaziun: ${mode}`
    },
    statusbar: {
      unknown: 'nunenconuschent',
      restart: 'restartar',
      update: 'Actualisar',
      updateInProgress: 'Actualisaziun en curs',
      closeCommandCenter: 'Serrar il Center da cumonds',
      openCommandCenter: 'Avrir il Center da cumonds',
      showTerminal: 'Mussar il terminal',
      hideTerminal: 'Zuppar il terminal',
      gateway: 'Purtgata',
      gatewayReady: 'pront',
      gatewayNeedsSetup: 'basegna configuraziun',
      gatewayChecking: 'controlla',
      gatewayConnecting: "s'connecta",
      gatewayOffline: 'fora da la rait',
      gatewayRestarting: 'restarta…',
      gatewayTitle: "Status da la purtgata d'inferenza OpenAmer",
      closeAgents: 'Serrar ils agents',
      openAgents: 'Avrir ils agents',
      openCron: 'Avrir las incaricas cron',
      openWebhooks: 'Avrir ils webhooks',
      starmap: 'Graf da memoria',
      openStarmap: 'Avrir il graf da memoria',
      turnRunning: 'En execuziun',
      currentTurnElapsed: 'Temp passà dal turn actual',
      contextUsage: 'Utilisaziun dal context',
      contextUsagePanel: {
        categories: {
          conversation: 'Conversaziun',
          memory: 'Memoria',
          rules: 'Reglas',
          skills: 'Abilitads',
          subagent_definitions: 'Definiziuns da subagents',
          system_prompt: 'Prompt dal sistem',
          tool_definitions: "Definiziuns d'instruments",
          mcp: 'MCP'
        },
        empty: 'Anc naginas datas dal context',
        loading: 'Chargiar la repartiziun…',
        title: 'Utilisaziun dal context',
        percentFull: percent => `${percent}% occupà`,
        tokenSummary: (used, max) => `${used} / ${max} unitads da text`
      },
      openContextUsage: "Avrir la repartiziun da l'utilisaziun dal context",
      session: 'Sessiun',
      runtimeSessionElapsed: 'Temps passà da la sessiun runtime',
      modelNone: 'nagut',
      noModel: 'nagin model',
      switchModel: 'Midar model',
      openModelPicker: 'Avrir la tscherna da model',
      modelPinned: 'Fixà da tai; novas conversaziuns dovran quai enstagl dal standard da las preferenzas',
      commitsBehind: (count, branch) => `${count} confermaziun${count === 1 ? '' : 's'} davos ${branch}`,
      desktopVersion: version => `OpenAmer per il desktop, versiun ${version}`,
      backendVersion: version => `Sistem davos, versiun ${version}`,
      clientLabel: version => `Client, versiun ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Remot: ${host}`,
      connectionCloud: host => `Nivel: ${host}`,
      connectionCloudTooltip: host => `Connectà OpenAmer Cloud a ${host} · clicca per gidir`,
      connectionSshTooltip: host => `Connectà via SSH a ${host} · clicca per gidir`,
      connectionRemoteTooltip: host => `Connectà al backend remot ${host} · clicca per gidir`,
      backendLabel: version => `sistem davos, versiun ${version}`,
      commit: sha => `registraziun ${sha}`,
      branch: branch => `rom ${branch}`,
      agents: 'Agients',
      subagents: count => `${count} sutagent${count === 1 ? '' : 's'}`,
      failed: count => `${count} betg reussì`,
      running: count => `${count} en execuziun`,
      cron: 'Planisader',
      webhooks: 'Retwebhooks',
      yoloOn:
        'YOLO on — automatic aprovarin dals comandi periglos. Clicca per deactivar. Shift+click commuta il global.',
      yoloOff: 'YOLO des — clicca a automaticaprobà i comandi pericols. Shift+click muta il globala.',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Barra laterala dretga',
    panelsAria: 'Panels da la barra laterala dretga',
    files: 'Sistem da datotecas',
    noFolderSelected: 'Nagina ordinatura tschernida',
    changeCwdTitle: "Midar l'ordinatura da lavur",
    remotePickerTitle: 'Tscherner ordinatura remota',
    remotePickerDescription: 'Navigar tras ordinaturas sin il backend connectà.',
    remotePickerSelect: 'Tscherner ordinatura',
    openFolder: 'Avrir ordinatura',
    refreshTree: "Actualisar l'arbul",
    collapseAll: 'Serrar tut las ordinaturas',
    previewUnavailable: 'Previsualisaziun betg disponibla',
    noProjectTitle: 'Nagin project',
    noProjectBody: 'Avrir in project per navigar tras ses datotecas e controllar las midadas.',
    noProjectOpen: 'Nagin project avert',
    noDiffs: 'Naginas differenzas',
    unreadableTitle: 'Betg legibel',
    emptyTitle: 'Vid',
    emptyBody: 'Quest ordinatur è vid.',
    treeErrorTitle: "Errur da l'arbur",
    treeErrorBody: "L'arbur da datotecas ha gì in errur cun renderisar quest ordinatur.",
    tryAgain: 'Prova puspè',
    loadingTree: "Chargiar l'arbur da datotecas",
    loadingFiles: 'Chargiar datotecas',
    terminalHide: 'Zuppar il terminal',
    terminalNew: 'Nov terminal',
    terminalCloseOthers: 'Serrar ils auters',
    terminalCloseAll: 'Serrar tuts',
    addToChat: 'Agiuntar al chat',
    terminal: 'Term',
    folderTip: cwd => `${cwd} — clicca per midar ordinatur`,
    couldNotPreview: path => `N'ha pas pudì previewar ${path}`,
    unreadableBody: error => `N'ha pas pudì ligier questa cartella (${error}).`,
    terminalsAria: 'Termas'
  },
  preview: {
    tab: 'Prevista',
    closeOthers: 'Serrar ils auters',
    closeToRight: 'Serrar a dretga',
    closeAll: 'Serrar tuts',
    closePane: 'Serrar il panell da prevista',
    loading: 'Chargiar la prevista',
    unavailable: 'Prevista betg disponibla',
    opening: 'Avrind...',
    hide: 'Zuppar',
    openPreview: "Avrir l'anteprim",
    openInBrowser: 'Avrir en il navigatur',
    linkHint: "⌘/Ctrl-click per la panela d'anteprim",
    sourceLineTitle: 'Clic per tscherner · shift-click per extender · trair en il compositor',
    source: 'FUNTAUNA',
    renderedPreview: 'ANTEPRIM',
    unknownSize: 'grondezza nunenconuschenta',
    binaryTitle: 'Quai sembla ina datoteca binara',
    largeTitle: 'Questa datoteca è gronda',
    previewAnyway: 'Anteprimar tuttina',
    truncated: 'Mussà ils emprims 512 KB.',
    noInlineTitle: 'Nagin anteprim en linea',
    edit: 'Modifitgar',
    editing: 'Modifitgond',
    unsavedChanges: 'Midaments betg salvads',
    diskChangedTitle: 'Datoteca midada sin il disc',
    diskChangedBody:
      "Questa datoteca è midada dapi che ti l'has avrida. Surscriver quella cun tia versiun, u scartar tes modificaziuns e cargiar danovamain?",
    overwrite: 'Surscriver',
    discardReload: 'Sbittar & rechargiar',
    console: {
      deselect: 'Deselecziunar endataziun',
      select: 'Selecziunar endataziun',
      copyFailed: "Impussibel da copiar l'output da la consola",
      copyEntry: 'Copiar questa endataziun',
      sendEntry: 'Trametter questa endataziun al chat',
      resize: 'Midar grondezza da la consola da prevista',
      title: 'Consola da prevista',
      sendToChat: 'Trametter al chat',
      copySelected: 'Copiar la selecziun en la giazetta',
      copyAll: 'Copiar tut en la giazetta',
      copy: 'Copiar',
      clear: 'Stizzar',
      empty: 'Anc nagins messagis da la consola.',
      promptHeader: 'Consola da prevista:',
      sentTitle: 'Tramess al chat',
      messages: count => `${count} messadis da la consola`,
      selected: count => `${count} tschernì`,
      sentMessage: count =>
        `${count} endataziun${count === 1 ? 'y' : 'ies'} dal protocol agiuntadas al champ da redacziun`
    },
    web: {
      appFailedToBoot: "L'app da prevista n'ha betg pudì aviar",
      serverNotFound: 'Server betg chattà',
      failedToLoad: 'Impussibel da chargiar la prevista',
      tryAgain: 'Pruva puspè',
      restarting: 'OpenAmer vegn reavvià...',
      askRestart: 'Dumonda a OpenAmer da reavviar il server',
      restartingTitle: 'Reavviament dal server da prevista',
      restartingMessage: 'OpenAmer lavura en il fund. Guarda la consola da prevista per il progress.',
      restartFailed: 'Reavviament dal server fallì',
      hideConsole: 'Zuppar la consola da prevista',
      showConsole: 'Mussar la consola da prevista',
      hideDevTools: 'Zuppar ils DevTools da prevista',
      openDevTools: 'Avrir ils DevTools da prevista',
      unknownError: 'errur nunenconuschenta',
      restartedTitle: 'Server da prevista reavvià',
      reloadingNow: 'La prevista vegn chargiada da nov ussa.',
      restartFailedTitle: 'Reavviament da la prevista fallì',
      restartFailedMessage: "OpenAmer n'ha betg pudì reavviar il server.",
      stillWorking:
        "OpenAmer lavura anc, ma nagin resultat da reavviament n'è anc arrivà. Il cumond dal server pudess esser en il plan avant.",
      workspaceReloading: 'Il spazi da lavur è midà, la prevista vegn chargiada da nov',
      moduleMimeDescription:
        'Scripts da modul vegnan servids cun il tip MIME sbaglià. Quai signifitga normalmain che in server da datotecas staticas serva ina app Vite/React enstagl dal server da svilup dal project.',
      unreachableDescription: "La pagina da prevista n'è betg cuntanschibla.",
      fallbackTitle: 'Prevista',
      lookingRestart: taskId => `OpenAmer tscherca un server da preview per restartar (${taskId})`,
      startRestartFailed: message => `N'ha pas pudì startar il restart dal server: ${message}`,
      finishedRestarting: message =>
        `OpenAmer ha finishì il restart dal server da preview${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Il restart dal server ha fallì: ${message}`,
      fileChanged: url => `File changì, reloada preview: ${url}`,
      filesChanged: (count, url) => `${count} midadas da datotecas, rechargiar la previsualisaziun: ${url}`,
      watchFailed: message => `N'ha pas pudì watchar il file da preview: ${message}`,
      loadFailedConsole: (code, message) => `Load ha fallì${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Aper ${url}`
    },
    closeTab: label => `Clud ${label}`,
    diff: 'Diff',
    binaryBody: label => `Previewar ${label} pudì mostrar text ne l'è pas ligier.`,
    largeBody: (label, size) => `${label} è ${size}. OpenAmer mussa mo ils emprims 512 KB.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} po tuttina vegnir agiuntà sco context.`,
    saveFailed: message => `N'ha pas pudì salvar: ${message}`
  },
  zones: {
    showHeader: 'Mussar il chapitel',
    hideHeader: 'Zuppar il chapitel',
    minimize: 'Minimisar',
    restore: 'Restaurar',
    closeRunningTitle: 'Serrar la tab activa?',
    closeRunningBody:
      'Questa chat lavura anc (u spetta sin tia endataziun). Serrar la tab la zuppa — la seschan mantegna ses progress e po vegnir averta danovamain da la traversa laterala.',
    closeRunningConfirm: 'Serrar la tab',
    closeOthers: 'Serrar las autras',
    closeToRight: 'Serrar las a dretga',
    closeAll: 'Serrar tut',
    newSessionTab: 'Nova tab da seschan',
    dirUp: 'si',
    dirDown: 'giu',
    dirLeft: 'sanestra',
    dirRight: 'dretga',
    pluginDisabledBody: 'Reactivar el en Parameters → Plugins per far vegnir il panell enavos.',
    editTitle: 'Disposiziuns',
    editHint:
      'Tscherna ina disposiziun, u trai panells tranter las zonas. Clicca cun il buttun dretg sin ina zona per sparter.',
    reset: 'Redefinir',
    templates: 'Models',
    custom: 'Persunalisà',
    newGridLayout: 'Nova disposiziun da rait',
    saveCurrentAs: 'Salvar la disposiziun actuala sco model',
    nameLayoutPlaceholder: 'Nummar questa disposiziun…',
    zoneEditorTitle: 'Editur da zonas',
    editorHintPre: 'clic per divider ·',
    editorHintPost: 'volva la lingia · trair sur las zonas per unir · trair ils urs communs per midar la grondezza',
    templateColumns: 'Colonnas',
    templateRows: 'Retgas',
    templateGrid: 'Rait',
    templatePriority: 'Prioritad',
    saveApply: 'Salvar & applitgar',
    notExpressible: "questa disposiziun s'engrena (roda da vent) — betg anc exprimibel sco divisiuns imbricadas",
    split: dir => `Dividir ${dir}`,
    move: dir => `Spostar ${dir}`,
    pluginDisabled: pluginId => `Plugin "${pluginId}" disactivà`,
    missingPane: paneId => `pane mancan: ${paneId}`,
    deletePreset: name => `Schiantar ${name}`,
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Fuschar ${count} zunas`,
    customZoneName: count => `Zuna ${count} persunalisada`,
    layoutNamePlaceholder: fallback => `Num dal layout (${fallback})`,
    zoneCount: count => `${count} zonas`
  },
  assistant: {
    thread: {
      loadingSession: 'Chargiar la sesiun',
      showEarlier: 'Mussar messadis pli bauds',
      loadingResponse: 'OpenAmer chargia ina resposta',
      thinking: 'Pensond',
      copy: 'Copiar',
      refresh: 'Actualisar',
      moreActions: 'Dapli acziuns',
      branchNewChat: 'Ramifitgar en in nov chat',
      dismissError: "Serrar l'error",
      readAloudFailed: "Legir dad aut n'è betg reussì",
      preparingAudio: "Preparar l'audio...",
      stopReading: 'Stoppar la lectura',
      readAloud: 'Legir dad aut',
      editMessage: 'Modifitgar il messadi',
      expandMessage: 'Extender il messadi',
      scrollToBottom: 'Rolar a la fin',
      stop: 'Stoppar',
      restorePrevious: 'Restaurar il checkpoint precedent',
      restoreCheckpoint: 'Restaurar il checkpoint',
      restoreFromHere: 'Restaurar il checkpoint — exequir danovamain da quest prompt',
      restoreTitle: 'Restaurar a quest checkpoint?',
      restoreBody:
        "Tut il ch'è suenter quest prompt vegn allontanà da la conversaziun, e il prompt vegn exequì danovamain da qua.",
      restoreConfirm: 'Restaurar & exequir danovamain',
      restoreNext: 'Restaurar il proxim checkpoint',
      goForward: 'Ir inavant',
      sendEdited: 'Trametter il messadi modifitgà',
      attachingFile: 'Agiuntar…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Oz, ${time}`,
      yesterday: time => `Ier, ${time}`
    },
    approval: {
      gatewayDisconnected: "La porta d'access da OpenAmer n'è betg connectada",
      sendFailed: "Impussibel da trametter la resposta d'approvaziun",
      run: 'Exequir',
      command: 'Cumond',
      moreOptions: "Dapli opziuns d'approvaziun",
      allowSession: 'Permetter questa sesiun',
      alwaysAllowMenu: 'Permetter adina…',
      jumpToApproval: 'Approvaziun necessaria',
      reject: 'Refusar',
      alwaysTitle: 'Permetter adina quest cumond?',
      alwaysAllow: 'Permetter adina',
      alwaysDescription: pattern =>
        `Quess adds il pattern “${pattern}” a tia allowlist permanent (~/.openamer/config.yaml). OpenAmer na'dmanda plü per commands sco quess — en questa session u en quellas future.`
    },
    clarify: {
      notReady: "La dumonda da clarificaziun n'è anc betg pronta",
      gatewayDisconnected: "La porta d'access da OpenAmer n'è betg connectada",
      sendFailed: 'Impussibel da trametter la resposta da clarificaziun',
      loadingQuestion: 'Chargiar la dumonda…',
      other: 'Auter (scriva tia resposta)',
      placeholder: 'Scriva tia resposta…',
      skip: 'Sursiglir',
      skipped: 'Sursiglì',
      continueLabel: 'Cuntinuar',
      lateAnswerTip: 'Redigia questa resposta sco messadi suandant',
      lateAnswerHint: "Quest prompt n'è betg pli en spetga. Tscherna in'opziun per il rediger sco messadi suandant.",
      lateAnswer: (question, choice) => `Re: "${question}" — mia risposta: ${choice}`
    },
    tool: {
      copyCode: 'Copiar il code',
      renderingImage: 'Renderisar il maletg',
      copyOutput: 'Copiar la sortida',
      copyCommand: 'Copiar il cumond',
      copyContent: 'Copiar il cuntegn',
      copyUrl: "Copiar l'URL",
      copyResults: 'Copiar ils resultats',
      copyQuery: 'Copiar la dumonda',
      copyFile: 'Copiar la datoteca',
      copyPath: 'Copiar il percurs',
      outputAlt: "Sortida da l'instrument",
      rawResponse: 'Resposta cruda',
      copyActivity: "Copiar l'activitad",
      recoveredOne: 'Recuperà suenter 1 pass fallì',
      failedOne: '1 pass fallì',
      statusRunning: 'En execuziun',
      statusError: 'Sbagl',
      statusRecovered: 'Recuperà',
      statusDone: 'Finì',
      actions: {
        read: 'Legì',
        reading: 'Legind',
        opened: 'Avert',
        opening: 'Avrind',
        failedToOpen: "Betg reussì d'avrir",
        searched: 'Tschertgà',
        searching: 'Tschertgond',
        ran: 'Executà',
        running: 'Executond',
        ranCode: 'Executà code',
        runningCode: 'Programmaziun da scripts'
      },
      prefixes: {
        browser: 'Navigatur',
        web: 'Rait'
      },
      titles: {
        browser_click: {
          done: 'Element da pagina cliccà',
          pending: 'Cliccar element da pagina',
          pendingAction: 'Cliccar'
        },
        browser_fill: {
          done: 'Champ da formular empì',
          pending: 'Emplenir champ da formular',
          pendingAction: 'Emplenir'
        },
        browser_navigate: {
          done: 'Pagina averta',
          pending: 'Avrir la pagina',
          pendingAction: 'Avrir'
        },
        browser_snapshot: {
          done: 'Screenshot da la pagina registrà',
          pending: 'Registrar il screenshot da la pagina',
          pendingAction: 'Registrar'
        },
        browser_take_screenshot: {
          done: 'Screenshot registrà',
          pending: 'Registrar il screenshot',
          pendingAction: 'Registrar'
        },
        browser_type: {
          done: 'Tipà sin la pagina',
          pending: 'Tipar sin la pagina',
          pendingAction: 'Tipar'
        },
        clarify: {
          done: 'Fatg ina dumonda',
          pending: 'Far ina dumonda',
          pendingAction: 'Dumandar'
        },
        cronjob: {
          done: 'Incumbensa cron',
          pending: 'Planisar ina incumbensa cron',
          pendingAction: 'Planisar'
        },
        edit_file: {
          done: 'Datoteca modifitgada',
          pending: 'Modifitgar datoteca',
          pendingAction: 'Modifitgar'
        },
        execute_code: {
          done: 'Code executà',
          pending: 'Programmaziun da scripts',
          pendingAction: 'Programmaziun da scripts'
        },
        image_generate: {
          done: 'Maletg generà',
          pending: 'Generar maletg',
          pendingAction: 'Generar'
        },
        list_files: {
          done: 'Datotecas enumeradas',
          pending: 'Enumerar datotecas',
          pendingAction: 'Enumerar'
        },
        patch: {
          done: 'Datoteca patchada',
          pending: 'Patchar datoteca',
          pendingAction: 'Patchar'
        },
        read_file: {
          done: 'Datoteca legida',
          pending: 'Legir datoteca',
          pendingAction: 'Legir'
        },
        search_files: {
          done: 'Datotecas tschertadas',
          pending: 'Tschertgar datotecas',
          pendingAction: 'Tschertgar'
        },
        session_search_recall: {
          done: "Tschertgà l'istorgia da sesiun",
          pending: "Tschertgar l'istorgia da sesiun",
          pendingAction: 'Tschertgar'
        },
        terminal: {
          done: 'Executà cumond',
          pending: 'Executar cumond',
          pendingAction: 'Executar'
        },
        todo: {
          done: 'Actualisà incumbensas',
          pending: 'Actualisar incumbensas',
          pendingAction: 'Actualisar'
        },
        vision_analyze: {
          done: 'Analisà maletg',
          pending: 'Analisar maletg',
          pendingAction: 'Analisar'
        },
        web_extract: {
          done: 'Legì pagina web',
          pending: 'Legir pagina web',
          pendingAction: 'Legir'
        },
        web_search: {
          done: 'Tschertgà web',
          pending: 'Tschertgar web',
          pendingAction: 'Tschertgar'
        },
        write_file: {
          done: 'Modifitgà datoteca',
          pending: 'Modifitgar datoteca',
          pendingAction: 'Modifitgar'
        }
      },
      code: 'Còd',
      recoveredMany: count => `Recuperà dopo ${count} steps fallids`,
      failedMany: count => `${count} pass n'èn betg reussids`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `En execuziun ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `En execuziun ${action.toLowerCase()}`
      }
    }
  },
  prompts: {
    gatewayDisconnected: "La porta dad OpenAmer n'è betg connectada",
    sudoSendFailed: 'Betg pussibel trametter il pled-clav sudo',
    secretSendFailed: 'Betg pussibel trametter il secret',
    sudoTitle: "Pled-clav d'administrator",
    sudoDesc:
      'OpenAmer dovra voss pled-clav sudo per executar in cumond privilegià. El vegn tramess mo a voss agent local.',
    sudoPlaceholder: 'pled-clav sudo',
    secretTitle: 'Secret necessari',
    secretDesc: 'OpenAmer dovra ina credenziala per cuntinuar.',
    secretPlaceholder: 'valur dal secret'
  },
  desktop: {
    audioReadFailed: "Betg pussibel legier l'audio registrà",
    sessionUnavailable: 'Sessiun betg disponibla',
    createSessionFailed: 'Betg pussibel crear ina nova sessiun',
    promptFailed: 'Prompt fallì',
    providerCredentialRequired: 'Agiuntai ina credenziala dal purschider avant da trametter voss emprim mess.',
    emptySlashCommand: 'cumond slash vid',
    desktopCommands: 'Cumonds da desktop',
    yoloArmed: 'YOLO armà per questa chat',
    yoloOff: 'YOLO deactivà',
    yoloToggleFailed: 'Impussibel da midar YOLO',
    unknownProfile: 'Profil nunenconuschent',
    setProfileFailed: 'Betg reussì da definir il profil',
    sttDisabled: 'La conversiun da tschantschar en text è deactivada en las configuraziuns.',
    stopFailed: 'Betg reussì da fermar',
    regenerateFailed: 'Betg reussì da regenerar',
    editFailed: 'Betg reussì da modificar',
    resumeFailed: 'Betg reussì da cuntinuar',
    resumeStrandedTitle: 'Impussibel da charger questa sesiun',
    resumeStrandedBody:
      'La connexiun a questa sesiun è fallida e las repeticions automaticas han desistì. Controllai che il gateway funcziuneschia e provai danovamain.',
    resumeRetry: 'Empruvar danovamain',
    nothingToBranch: 'Nagut da ramificar',
    branchNeedsChat: 'Cumenzar u cuntinuar in chat avant da ramificar.',
    sessionBusy: 'Sesiun occupada',
    branchStopCurrent: 'Fermar il turn actual avant da ramificar questa chat.',
    branchNoText: "Quest messadi n'ha nagut text da ramificar.",
    branchFailed: 'Betg reussì da ramificar',
    deleteFailed: 'Betg reussì da stizzar',
    archived: 'Archivà',
    archiveFailed: 'Betg reussì da archivar',
    cwdChangeFailed: "Midada da l'ordinatur da lavur n'è betg reussida",
    cwdStagedTitle: 'Ordinatur da lavur preparà',
    cwdStagedMessage: 'Reaviar il backend dal desktop per applitgar las midadas da cwd a questa sessione activa.',
    modelSwitchFailed: "Midada dal model n'è betg reussida",
    sessionExported: 'Sessione exportada',
    sessionExportFailed: "Impussibel d'exportar la sessione",
    imageSaved: 'Maletg salvà',
    downloadStarted: 'Telechargiada cumenzada',
    restartToUseSaveImage: 'Reaviar OpenAmer Desktop per utilisar Salvar maletg.',
    restartToSaveImages: 'Reaviar OpenAmer Desktop per salvar maletgs',
    imageDownloadFailed: "Telechargiada dal maletg n'è betg reussida",
    openImage: 'Avrir maletg',
    downloadImage: 'Telechargiar maletg',
    savingImage: 'Salvar maletg',
    imagePreviewFailed: "Prevista dal maletg n'è betg reussida",
    imageAttach: 'Agraffar maletg',
    imageWriteFailed: "Scriver il maletg sin il disc n'è betg reussì.",
    imageAttachFailed: "Agraffar il maletg n'è betg reussì",
    attachImages: 'Agraffar maletgs',
    clipboard: 'Memoria intermedia',
    noClipboardImage: 'Nagin maletg chattà en la clipboard.',
    clipboardPasteFailed: "L'empustar da la clipboard è fallì.",
    dropFiles: 'Deponer datotecas',
    handoff: {
      pickPlatform: 'Tscherner ina destinaziun',
      timedOut: "Il temp d'attesa per il gateway è scadì. È `openamer gateway` en execuziun?",
      success: platform => `Passà a ${platform}. Resume qua a qualchera ora.`,
      systemNote: platform => `↻ Passà a ${platform} — resume qua a qualchera ora.`,
      failed: error => `Handoff ha fallì: ${error}`
    },
    skillCommandsAvailable: count => `${count} cumonds d'abilitad disponibels.`,
    warningLine: message => `avertiment: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} per questa sesiun`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Profil: ${current}. Usa /profile <num> u il picker "New session" per startar un chat en un auter profil.`,
    noProfileNamed: (target, available) => `Nu profil nummì "${target}". Disponibils: ${available}`,
    newChatsProfile: name => `Novas chats usaran il profil ${name}.`,
    branchTitle: n => `Brun: Branch #${n}`
  },
  errors: {
    genericFailure: "Insatge n'è betg reussì",
    boundaryTitle: "Insatge è rutt en l'interfatscha",
    boundaryDesc: 'La vista ha chattà ina errur nunspetgada. Tes chats e tes parametris èn segirs.',
    reloadWindow: 'Rechargiar la fanestra',
    openLogs: 'Avrir ils logs'
  },
  ui: {
    search: {
      clear: 'Stizzar la tschertga'
    },
    pagination: {
      label: 'paginaziun',
      previous: 'Prec',
      previousAria: 'Ir a la pagina precedenta',
      next: 'Proxim',
      nextAria: 'Ir a la pagina proxima'
    },
    sidebar: {
      title: 'Barra laterala',
      description: 'Mussa la barra laterala mobila.',
      toggle: 'Alternar la barra laterala'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Rendering software activ — display remot detectà (${reason}). L'acceleraziun GPU è desactivà per evità il flickering.`
  },
  billingBlock: {
    titleOpenamer: 'Es in fin da Crèdits OpenAmer.',
    titleProvider: provider => `Plu nus credits — ${provider}`,
    fallbackMessage: 'Il tue conto è es in fin da crèdits. Adna crèdits per continuer.',
    openBilling: 'Apera billing.',
    addCredits: 'Adda crèdits.',
    dismiss: 'Scarta.'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent è pront.',
          'Tge construischnes nus oz?',
          'Cumenzia ovunque.',
          'Tuo workspace, a ina prompt distanza.',
          "Pront quon l'ès tu."
        ],
        bodies: [
          "Fai ina dumanda, incolla in errur, u inditga mi in repo. Jau poni leger cod, lantschar tools, e t'aider a publicar.",
          'Descriva la task cun tos propres words. Jau scelg strollers tools, esplica miun plan, e dumanda prim a passs riscos.',
          "Metti in path d'in file, in traceback, u ina idea grossa. Jau investigas, suggesta passs proxims, e mantegn tüt reversibel.",
          "Tschertga in repo, edita files, lantscha tests, apre PRs. Digut mi l'objectiv e jau m'occupa da las parts mecanicas.",
          "Scriva ina task, dumanda, u snippet. Jau remembers la session, cita mias fonts, e stopa per dumandar quon jau n'est suren."
        ]
      },
      catgirl: {
        headlines: [
          'nya~ tge hackaschnes nus?',
          '*stretches* pront per codar, nya',
          'mrrp! nova session aperta',
          'cauda in alt, unghias sguatadas',
          'nyaaa~ OpenAmer raporta'
        ],
        bodies: [
          'incolla in file, tucca in bug, u tschaventa mi in repo. Jau pounza sin tests fallids e lassa diffs pulits, nyan~',
          "descriva la task. jau patcha, testa, e purra sur tua PR. attenziun - jau morda imports n'utilisads!",
          "da mi in objectiv e jau tschertga l'per in codebase. legers, editas, lantschas - tut cun ina cauda agitada.",
          "incolla in errur u in plan. jau debugga sco jau tschertga: silenzius, thorough, cun l'occasional zoomie.",
          "digut la word e jau legra tos files, lantscha tos tests, e m'acurla in tua branch cun in commit pulit."
        ]
      },
      concise: {
        headlines: ['Pront.', 'Sperant input', 'Va.', 'Sperant', 'Tua turn'],
        bodies: [
          'Descriva la task. Jau fassel.',
          'Incolla cod, errurs, u in objectiv. Respostas curtas, editas rapidas.',
          'Dumanda. Jau legra files, lantscha tests, publica patches. Sen filler.',
          "Ina linea basta. Jau expanda somente quon's important.",
          "Command, dumanda, u path d'in file. Jau m'occupa dal rest."
        ]
      },
      creative: {
        headlines: [
          'In repo vid, in cursor sperant',
          'Canvas fresch, compiler chalent',
          'Fagim qualcosa',
          'Nov file, novas possibilitads',
          'La musa è patchada'
        ],
        bodies: [
          "Tge vulin nus construir? Incolla ina idea, ina function miedia-brutada, u in son. Jau l'esbozza in forma.",
          "Da mi ina scintilla - ina feature, in refactor, in prototype selvatsch - e jau t'uora l'en cod che tu pois lantschar.",
          "Descriva la cosa che n'existva ancillary. Jau tschertga tests, files, e APIs in in draft funcziunant.",
          'Porta ina intentiun, betg ina spec. Nus pon prototypar rapid, refinar plun, e riscriver il mund in las margins.',
          'Digut mi tge tu tschertgas. Jau remixa examples, adapta snippets, e lassa in commit pulit.'
        ]
      },
      helpful: {
        headlines: [
          "Pront quon l'ès tu",
          "Co possein jau aider auncunc d'uai?",
          'Cumenzem',
          "Diga m'uai tge tu ves",
          'Salut, OpenAmer qua'
        ],
        bodies: [
          "Demanda m'uai d'uaprir in repo, currer tests, corregir in bug, u draftar in PR. Jau t'accompagno per i pass.",
          "Indica m'uai in fichier, incolla in errur, u descriva tge tu construischa. Jau s'occupa da l'uai.",
          'Prova: reviewa mi diff, curra la suite da tests, u esplica questa function. Demanda qualquiera cosa davart tiu code.',
          "Jau po editdar fichiers, currer commands, cherchar sin la web, u t'aider cun bugs difficuls. Descriva simplamain la task.",
          'Partischa in path da repo u ina dumanda per cumenzar. Jau ten la resposta clara u linka vers i fichiers che jau tuca.'
        ]
      },
      hype: {
        headlines: [
          'ANDEMOOO! PRONT PER SHIPPAR!',
          'OPENAMER EN LINGIA. GIÒ!',
          "Nova session, infinite W's",
          'ABSULUTAMENZ FOCUSSÀ',
          'Pront. Tanta pront. Tropp pront.'
        ],
        bodies: [
          'Incolla quel bug, quel repo, quella idea selvagscha da feature - JAU SUN LOCKED IN. Diffs cleans. Tests verts. RIGHT NOW.',
          'Lassa tia task u guarda jau cuinar. Fichiers legids, tests currs, PRs uapris - nus NUA perdun oz, amig.',
          "Porta il bug pli gnarliest che tu has. Jau legia, patcha, testa, committa sco si mia vita dependess da l'uai. ANDEM.",
          'Descriva la task. Jau blitza per i fichiers, crusha tests che fallan, u lassa in commit che SLAPS. Va va va.',
          "In typo piccol u in refactor enorm - n'importa. Jau shippa code clean oz. Numina la task u lassa nus TRAVAGLIAR."
        ]
      },
      kawaii: {
        headlines: [
          'salut! pronta per aider! (^_^)',
          'openamer-chan è qua! <3',
          'codem ensemble!! :3',
          'attenda tiu desider~',
          'pronta u feliza! (>.<)'
        ],
        bodies: [
          "incolla in bug u in path da fichier u jau corregia l'uai super gentilment. tests, diffs, PRs - tut cun extra cura! *sparkle*",
          "diga m'uai tge tu fas! jau amura refactors, piccols helpers, u grands repos scary (>w<)",
          'lassa ina errur, in buttatg, u ina folder entira. jau tidy-la cun tants amurs u in commit message clean!',
          "ina task a la volta, feta neatly! jau po currer tests, patchar fichiers, u far che tiu repo s'entga cozy nova <3",
          "di salut u incolla in stack trace! nìna task è tro piccola, nìin repo tro tangled. nus untangla l'uai ensemble!"
        ]
      },
      noir: {
        headlines: [
          'In auter repo, ina autra natt pluvia',
          'Il cursor clampa. Jau era.',
          'OpenAmer. Investigatur da code.',
          'Natt silenziosa, prompt uaprit',
          'Nìin cas è tro piccol'
        ],
        bodies: [
          "Diga m'uai tge è brisà. Jau legia i fichiers, cherca prints, u lassa in diff sin la mesa d'uai matina.",
          'Tu has in bug. Jau hai patienza u in terminal. Numina il cas u jau travalglia fin che el parla.',
          "Incolla il stack trace, il fichier suspect, l'alibi. Jau legia tra i riglas u turna cun la veritad.",
          "Ogni bug lassa ina traza. Da m'uai il repo u in lead - jau seguiva l'uai, patcha l'uai, u cluda il fichier.",
          "In typo, in segfault, ina architctura entira pudrida - da m'uai las clavis. Jau porta tests cleans."
        ]
      },
      philosopher: {
        headlines: [
          'Codar è interrogar. Demanda.',
          'In cursor che clampa, ina mente uaprita',
          'Cumenza cun ina singula dumanda',
          'Considera il code, po parla',
          "Il repo ne examina n'est pas worth running"
        ],
        bodies: [
          "Quel problema sitta davant a ti? Descriva l'uai, u nus examinas la forma, la causa, u la soluziun.",
          'Ogni bug è ina dumanda travestida. Partischa la tia; jau legia, ragiona, u returna ina resposta - u in patch.',
          'Tge ves tu construir, u comprender? Jau ragiona da first principles, edita, u verifica cun tests.',
          "Descriva la fin che tu chercas. Jau pursue l'uai per i fichiers, tests, u docs, u rapporta tge jau ha trovat sin la via.",
          'Partischa in path, in puzzle, u in princip. Jau trace la logica, propona in changia, u giustifica ogni edit.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Pront per velar il repo',
          'OpenAmer al timun, arrr',
          "Tge be la task, cap'n?",
          'Ancors uapris, keyboard pronta',
          'Yo ho! Attenda ordins'
        ],
        bodies: [
          "Numina tiu quarry - in bug, ina feature, in test maldit - u jau chase l'uai, matey. Diffs per plunder.",
          "Indica m'uai i charts (il code) u jau patcha la hull, fire i cannons (tests), hoist in clean PR.",
          'Incolla ina errur u in plan, tu scurvy dog. Jau naviga il stack trace u porta treasure: tests verts.',
          "Diga m'uai nua X marks the spot. Jau legia, edita, u committa cun la disciplina d'una crew propera, arrr.",
          "Tira m'uai in bug, in path da repo, u ina idea selvagscha. Jau plunder i docs u returna cun code che funziuna."
        ]
      },
      shakespeare: {
        headlines: [
          'Prega, quala task portash tu?',
          'Taidla! OpenAmer stat pront.',
          'Tge novas da tes repository?',
          'La scena è pronta, il cursor palpitescha.',
          'Parla, ed jau agirà.'
        ],
        bodies: [
          'Di tes bug, tes datoteca, tes test stanclà, ed jau il repar cun ina man da scienzià e in diff onest.',
          'Numna il code che ta fastida. Jau leg, revisitesch e furnesch in patch fitg bel e net.',
          'Preschenta tes stack trace u tes sogn. Jau traversesch datotecas, exequesch tests e rapportesch en vers il pli cler.',
          'Descriva tes intent, char signur u char signura. Tes rams vegnan tagliads, tes bugs stizzads dal reginavel.',
          "Ina lingia d'intenziun basta. Jau leg, jau editesch, jau commitesch – e lasch tia istorgia senza maclas."
        ]
      },
      surfer: {
        headlines: [
          "Tge è l'incumbensa, car?",
          'Las undas èn netas, pront per programmar',
          'Stun al prompt',
          'Jau sun bugen da gidar, car',
          "L'undada è arrivada, il cursor palpegia"
        ],
        bodies: [
          'Lai qua in file, in bug, in stack trace spinus – jau il manegesch. Differenzas netas, tests verds, naginas crudadas.',
          'Engia tia via dal repo u il bug che ta dà fastidi. Nus entrain, il reparain e sortin. Facil.',
          'Di a mi il sentiment: funcziun, refactor, hotfix. Jau exequesch tests, spedesch la patch e rest calm, car.',
          'Grond bug? In pitschen typo? Ina reescrittura entira? Inditga be. Jau manegesch il code; ti ta relaxas cun ils commits fantastics.',
          "Numna l'incumbensa e nus partin. Jau leg, editesch, testesch e lasch in commit pli lind che ina patrulla da l'alva."
        ]
      },
      teacher: {
        headlines: [
          'La lecziun cumenza',
          'Tge emprendain nus oz?',
          'Pront da ta guidar tras quai',
          'Porta a mai ina dumonda',
          'Cumenzain cun las basas'
        ],
        bodies: [
          'Dumonda davart mintga datoteca, concept u error. Jau explitg il pertge, betg mo la schliaziun, e muss in exempel concret.',
          'Encolla code da revisar, in error da debugar u in concept da sclarir. Jau ta guid pas per pas.',
          'Cundivida il problem. Jau il divid en parts, explitg mintgina e ta lascha abel da schliar il proxim sulet.',
          'Nus legin il code ensemen, chattin la causa principala e construin in model mental che ti pos reutilisar la proxima giada.',
          'Numna il tema u encolla il fragment. Spetga explicaziuns, diagrammas en prosa e stimuls per exercitar.'
        ]
      },
      technical: {
        headlines: [
          'Consola muntada. Spetga endataziun.',
          "Circuit d'agent inactiv",
          "Pront per l'expediziun",
          'Stdin avrir',
          'Utensils avain activà'
        ],
        bodies: [
          'Entra il percurs dal repo, test fallì, u traccia da stack. Utensils: fs, git, exec, search, patch, http.',
          'Manda in prompt per activà ils utensils. Supporta modifichs multi-file, execuziun da tests, operaziuns git, e fetch web.',
          'Entra la tache. I planifit, invochi utensils, verifici il resultà. I logs vegn in streaming; diffs vegn returnà avant applicaziun.',
          'Accetta linguage natural u comands strutturads. Flux tipic: leger -> plan -> patch -> test -> rapport.',
          'filesystem, terminal, git, browser, search. Descriva la modifich; jau return diffs e output da test.'
        ]
      },
      uwu: {
        headlines: [
          'uwu pront per ajudar!',
          'openamer-san è in ascolta',
          '*sonus da tastiera minchia*',
          'nummarainem las resch',
          'attendond il to comanda!'
        ],
        bodies: [
          'Encollescha ina datoteca cun errurs u in intent~ jau leg, curregesch e testesch, tut cun pitschnas emprentas da poutas sin il diff owo',
          "Dai a mai l'incumbensa, nun importa quant pitschna~ jau promett commits nets e refacturings gentils, nyuu~",
          'Metta tia messadi da sbagl qua! Jau chatt il culpant, al curregesch e lasch ina suite da tests contenta davos mai owo',
          'Dai a mai in percurs da repo u in bug e jau ma pleg dad el uwu. Mira cun malegiadad sin code nausch, gentil cun tai~',
          'Jau poss exequir tests, modifitgar datotecas e aver PRs da guardar. Di be in pled, ami uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Tge movain nus oz?',
        'Tge ta dat da pensar?',
        'Tge duess OpenAmer guardar?',
        'Nua duessan nus cumenzar?',
        'Tge basegna attenziun?'
      ],
      bodies: [
        "Trametta in bug, ina branch, in plan u in'idea approximativa. Jau inspectesch il repo e il transfurmesch en il proxim pass concret.",
        'Porta il code, la dumonda u la part bloccada. Jau leg la situaziun avant da far midadas.',
        "Trametta l'incumbensa, il percurs fallì u in plan betg finì. Jau ta gid a trasformar quel en acciun.",
        "Porta il problem, l'objectiv u la datoteca. Jau examinel emprim e tegn il proxim pass concret.",
        'Trametta il context che ti has. Jau ta gid a structurar el en in plan u en ina soluziun.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} modus è activ. Sin tge duessans nus lavurar?',
        'Tge sto ${label} OpenAmer vesair?',
        '${label} modus è pront.',
        'Tge duess ${label} OpenAmer tractar?',
        'Nua duessans nus cumenzar?'
      ],
      bodies: [
        "Trametta l'incumbensa, la datoteca u in'idea approximativa. Jau dovrel tia vusch configurada e tegn la lavur liada a quest repo.",
        "Porta il context u la part blocada. Jau m'adaptesch a tia personalitad configurada.",
        "Trametta il problem, la datoteca u l'idea. Jau suond la personalitad che ti has configurà.",
        "Depona l'incumbensa qua. Jau tegn la lavur liada al repo.",
        'Dai a mai il context e jau respunderai en il mod ${label}.'
      ]
    }
  },
  menu: {
    file: 'Datoteca',
    view: 'Vista',
    agent: 'Agent',
    help: 'Agid',
    newSession: 'Nova sessione',
    settings: 'Parameters',
    sidebar: 'Bara laterala',
    fileBrowser: 'Navigatur da datotecas',
    layoutEditor: 'Editur da layout',
    skills: 'Capacitads',
    cron: 'Incumbensas planisadas',
    profiles: 'Profils',
    agents: 'Agents',
    artifacts: 'Artefacts',
    keybinds: 'Scurtadas da tastatura',
    about: 'Davart OpenAmer',
    search: 'Tschertgar',
    language: 'Lingua',
    theme: 'Tema',
    themeLight: 'Cler',
    themeDark: 'Stgir',
    themeSystem: 'Sistem'
  }
})
