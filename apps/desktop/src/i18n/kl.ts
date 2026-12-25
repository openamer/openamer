import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// kl — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const kl = defineLocale({
  common: {
    apply: 'Atoruk',
    back: 'Utimut',
    save: 'Toqqoruk',
    saving: 'Toqqortarneq…',
    cancel: 'Atorunnaarsuk',
    change: 'Allanngoruk',
    choose: 'Peersuk',
    clear: 'Manngeruk',
    close: 'Matooruk',
    collapse: 'Nassuiaruk',
    confirm: 'Aalajangersaruk',
    connect: 'Attaveqaruk',
    connecting: 'Attaveqarneq…',
    continue: 'Ingerlaaruk',
    copied: 'Assersuutigineqarpoq',
    copy: 'Assersuuk',
    copyFailed: 'Assersuutigineqanngitsoq',
    delete: 'Pequkkuk',
    docs: 'Nalunaarsuutit',
    done: 'Naammassivoq',
    error: 'Kukkuneq',
    expand: 'Nallersoruk',
    failed: 'Ajortoq',
    formatJson: 'JSON-imik ilusilersoruk',
    free: 'Akigitsoq',
    loading: 'Uppernarsarneq…',
    notSet: 'Aalajangersimassaanngilaq',
    refresh: 'Nutarteruk',
    remove: 'Piiaruk',
    replace: 'Allanngortit',
    retry: 'Misisaruk',
    run: 'Ingerlaruk',
    send: 'Nassiuguk',
    set: 'Aalajangersaruk',
    skip: 'Missaaruk',
    update: 'Nutaanngortit',
    on: 'Qullersimasoq',
    off: 'Qullersimanngitsoq',
    tryHint: term => `“${term}” misiliguk`
  },
  fileMenu: {
    revealFileManager: 'Ammuk mappi imaqartoq',
    revealInSidebar: 'Takusaruk fiilit qalipaanni',
    copyPath: 'Aqqut kopiiriuk',
    copyRelativePath: 'Aqqut attuumassuteqartoq kopiiriuk',
    rename: 'Atserteruk…',
    delete: 'Piiaruk',
    renameTitle: 'Atserteruk',
    renameLabel: 'Ateq nutaaq',
    deleteBody: 'Una Trash-mut nuunneqassaaq — tassaanit utertippisinnaavat.',
    pathCopied: 'Aqqut kopiirieqqinneqarpoq',
    revealFinder: 'Finder-imi ersarissaruk',
    revealExplorer: 'File Explorer-imi ersarissaruk',
    deleteTitle: name => `${name} peeruk?`
  },
  boot: {
    ready: 'OpenAmer Desktop piareersimavoq',
    steps: {
      connectingGateway: 'Live desktop gateway-mut attaveqarpoq',
      loadingSettings: 'OpenAmer nalunaarsuutai ilanngupput',
      loadingSessions: 'Sessionit kingullit ilanngupput',
      startingDesktopConnection: 'Desktop attaveqarneq aallartippoq',
      startingOpenAmerDesktop: 'OpenAmer Desktop aallartippoq…'
    },
    errors: {
      backgroundExited: 'OpenAmer suliaq tunuaniittoq anivoq.',
      backgroundExitedDuringStartup: 'OpenAmer suliaq tunuaniittoq aallartinermi anivoq.',
      backendStopped: 'Backend unitsivoq',
      desktopBootFailed: 'Desktop aallartinneq eqqornertoq',
      gatewayConnectionLost: 'Gateway-mut attaveqarneq nunguppoq',
      gatewaySignInRequired: 'Gateway-mut iserneq pisariaqarpoq',
      ipcBridgeUnavailable: 'Desktop IPC bridge atuarsinnaanngilaq.'
    },
    failure: {
      title: 'OpenAmer aallartinngilaq',
      description:
        'Gateway tunuliaqutaasoq aallartinngilaq. Matuma ataani iluarsaanermut tumaasimanit ataasiarlutit misiligit. Uani oqaloqatigiissutitit nalunaarsuutillu peerneqanngillat.',
      remoteTitle: 'Remote gateway-mut iserneq pisariaqarpoq',
      remoteDescription:
        'Remote gateway-mut iserfigisatit nunguppoq. Attaveqalernissinnut aamma iserneqartariaqarpoq. Uani oqaloqatigiissutitit nalunaarsuutillu peerneqanngillat.',
      retry: 'Misiligit',
      repairInstall: 'Installimik iluarsaaneq',
      useLocalGateway: 'Local gateway atoruk',
      gatewaySettings: 'Gateway nalunaarsuutit',
      back: 'Uteqqigit',
      openLogs: 'Logit ammukkit',
      repairHint:
        'Iluarsaaneq installerip aallartinnera qaangerniassaaq; qarasaqqami nutaami minutsit amerlanngitsut atorsinnaasut.',
      signOutAndSignIn: 'Aniguk & iseruk',
      remoteFailureHint:
        'Gateway URL aamma iserneq Gateway nalunaarsuutini takuguk, imaluunniit Local gateway-mut nuuguk.',
      hideRecentLogs: 'Logit kingullersat toqqoruk',
      showRecentLogs: 'Logit kingullersat takutikkit',
      signedInTitle: 'Iserneqarpoq',
      signedInMessage: 'Remote gateway-mut attaveqalerniassaaq…',
      signInIncompleteTitle: 'Iserneqarneq naammassimngitsoq',
      signInIncompleteMessage: 'Iserneqarnermut ammuk matusimavoq uppernarsaaneq naammassimngitsoq',
      signInFailed: 'Iserneqarneq iluatsimngitsoq',
      signInToRemoteGateway: 'Iserneqarit ungasitsumut portamut',
      identityProvider: 'kinneruppernarsaasiviit',
      remoteSignInHint: signInLabel =>
        `Ungasissumi nittartakkanut alakkarterutip sessionianit toqqortamit anillappoq, taavalu ${signInLabel} ammarpaa. Tunuliaqutaq ilanngunneqartoq atorniarlugu najukkami isaaffik atoruk.`,
      signInWithProvider: provider => `${provider} atorlugu iserit`
    },
    desktopBootFailedWithMessage: message => `Nerriviusaap aallartinnissaa iluatsinngilaq: ${message}`
  },
  notifications: {
    region: 'Nalunaarutit',
    hide: 'Toqquk',
    show: 'Takuk',
    clearAll: 'Tamarmik piiakkit',
    dismiss: 'Nalunaarut piiak',
    details: 'Paasissutissat',
    copyDetail: 'Kopeeri paasissutissaq',
    copyDetailFailed: 'Nalunaarutip paasissutissaa kopeerineqarsinnaanngitsoq',
    backendOutOfDateTitle: 'Tunulia nutaasimngitsoq',
    backendOutOfDateMessage:
      'OpenAmer-im tunulia kompiuterimut sananeqartumit utoqqaaneruvoq, naammaginartumik suliniarsinnaanngitsoq. Eqqortillugit nutaarsiassaguk.',
    installMethodUnsupportedTitle: 'Ilaanngortitsinermut periaaseq atorneqarsinnaanngitsoq',
    updateOpenAmer: 'OpenAmer nutaarsiassaguk',
    updateReadyTitle: 'Nutaarsiassaaner piareersimasoq',
    seeWhatsNew: 'Nutaasunik takuk',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT-mut ELEVENLABS_API_KEY atorneqartariaqarpoq.',
      elevenLabsRejectedKey: 'ElevenLabs API-kuukimik akuerisinngilaq (401).',
      gatewayAuthFailed: 'Gateway-p isersaarnera ajortorsimavoq — API_SERVER_KEY takukkit.',
      methodNotAllowed:
        'Desktop-p backend-a piumasaq taanna akuerisinngilaq (405 Periuseq akuerineqanngilaq). OpenAmer Desktop aallarteqqillugu misiliuk.',
      microphonePermission: 'Mikrofonimut akuersissut akuerineqanngilaq.',
      openaiRejectedApiKey: 'OpenAI API-kuukimik akuerisinngilaq.',
      openaiTtsNeedsKey: 'OpenAI TTS-mut VOICE_TOOLS_OPENAI_KEY imaluunniit OPENAI_API_KEY pisariaqarpoq.',
      openaiRejectedApiKeyWithStatus: status =>
        `OpenAI-p API-mut matuersaat itigartippaa (${status} matuersaat_atuutinngitsoq).`
    },
    voice: {
      configureSpeechToText: 'Oqaluttuat tekstimut nipimik atuiffigisinnaasumik nalunaarsuuk.',
      couldNotStartSession: 'Nipimik ataatsimoorneq aallarteqqinngilaq.',
      microphoneAccessDenied: 'Mikrofonimut iserneq akuerineqanngilaq.',
      microphoneConstraintsUnsupported: 'Mikrofonip killilersuutai apparatip una atorsinnaanngilai.',
      microphoneFailed: 'Mikrofon ajortorsimavoq.',
      microphoneInUse: 'Mikrofon app allamik atorneqarsimavoq.',
      microphonePermissionDenied: 'Mikrofonimut akuersissut akuerineqanngilaq.',
      microphoneStartFailed: 'Mikrofonimik nipiliuneq aallarteqqinngilaq.',
      microphoneUnsupported: 'Runtime una mikrofonimik nipiliuneq atorsinnaanngilaq.',
      noMicrophone: 'Mikrofon nassaarineqanngilaq.',
      noSpeechDetected: 'Oqaluttuut nassaarineqanngilaq.',
      playbackFailed: 'Nipimik atuineq ajortorsimavoq.',
      recordingFailed: 'Nipimik nipiliuneq ajortorsimavoq.',
      transcriptionFailed: 'Nipimik allanneq ajortorsimavoq.',
      transcriptionUnavailable: 'Nipit allanneqarsinnaanngillat',
      tryRecordingAgain: 'Nipit allannerneqaqqigit',
      unavailable: 'Nipit atorsinnaanngillat'
    },
    native: {
      approvalTitle: 'Akuersissut pisariaqarpoq',
      approveAction: 'Akueruk',
      rejectAction: 'Nakkaruk',
      inputTitle: 'Ilassut pisariaqarpoq',
      inputBody: 'OpenAmer akissutit utaqqivaa.',
      turnDoneTitle: 'OpenAmer naammassivoq',
      turnDoneBody: 'Akissut piareersimasoq.',
      turnErrorTitle: 'Oqaluttuaq nassuerutinngilaq',
      backgroundDoneTitle: 'Tungaanut suliaq naammassivoq',
      backgroundFailedTitle: 'Tungaanut suliaq nassuerutinngilaq',
      creditsTitle: 'Krediti'
    },
    more: count => `${count} suli allat ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} allannguut${count === 1 ? '' : 's'} nutaaq pissarsiarineqarsinnaavoq.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer kreditit amigaapput',
    fallbackMessage: 'Kontrit kreditit amigaapput. Kreditinik ilassuk ingerlaqqissinnaassaguit.',
    openBilling: 'Akiliorneq amuk',
    addCredits: 'Kreditinik ilassuk',
    dismiss: 'Matuk',
    titleProvider: provider => `Kredittit nungupput — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Sapinnguaq toqquk',
    showSidebar: 'Sivik takutiguk',
    search: 'Ujarleruk',
    searchTitle: 'Ujarleruk sessionit, takusat aamma iliuutsit',
    swapSidebarSides: 'Sivik sivikki allanngortiguk',
    swapSidebarSidesTitle: 'Sessionit fiilit takutaanik allanngortiguk',
    hideRightSidebar: 'Nuisuk talerneq sivik',
    showRightSidebar: 'Takutiguk talerneq sivik',
    muteHaptics: 'Haptics nippiliuk',
    unmuteHaptics: 'Haptics nipilersiguk',
    openSettings: 'Ammuk inissisimaffik',
    openStarmap: 'Ammuk eqqaassutit graf',
    openKeybinds: 'Tastaturip sivitsorsuutai',
    layoutEditor: 'Inissisimaffik aaqqissuussivik',
    layoutEditorTitle: 'Inissisimaffik aaqqissuussivik — ⌘-click inissisimaffik nurtaaqqaaruk',
    minimize: 'Mikisiliuk',
    maximize: 'Angisiliuk',
    closeWindow: 'Matuuk'
  },
  keybinds: {
    set: 'Toqqaaneq',
    categories: {
      composer: 'Allaaserisaliisoq',
      profiles: 'Profilit',
      session: 'Sessioon',
      navigation: 'Naviigarniq',
      view: 'Isiginnittaaseq'
    },
    actions: {
      'keybinds.openPanel': 'Tastaturip aqqutissai ammukkit',
      'nav.commandPalette': 'Komandopalett ammukkit',
      'nav.commandCenter': 'Komandosenter ammukkit',
      'nav.settings': 'Inissiissutit ammukkit',
      'nav.profiles': 'Profilit ammukkit',
      'nav.skills': 'Piginnaassutsit ammukkit',
      'nav.messaging': 'Allaaserisat ammukkit',
      'nav.artifacts': 'Artefaktit ammukkit',
      'nav.cron': 'Suliat piffissaliussat ammukkit',
      'nav.agents': 'Agentit ammukkit',
      'session.new': 'Sessioon nutaaq',
      'session.newTab': 'Sessioon nutaaq qupperneq',
      'session.newWindow': 'Iggaq nutaaq',
      'session.next': 'Sessioon tullia',
      'session.prev': 'Sessioni kingulleq',
      'session.slot.1': 'Nuuttuk sessionimut kingullermut 1-mut',
      'session.slot.2': 'Nuuttuk sessionimut kingullermut 2-mut',
      'session.slot.3': 'Nuuttuk sessionimut kingullermut 3-mut',
      'session.slot.4': 'Nuuttuk sessionimut kingullermut 4-mut',
      'session.slot.5': 'Nuuttuk sessionimut kingullermut 5-mut',
      'session.slot.6': 'Nuuttuk sessionimut kingullermut 6-mut',
      'session.slot.7': 'Nuuttuk sessionimut kingullermut 7-mut',
      'session.slot.8': 'Nuuttuk sessionimut kingullermut 8-mut',
      'session.slot.9': 'Nuuttuk sessionimut kingullermut 9-mut',
      'session.focusSearch': 'Sessioninik ujarlerit',
      'session.togglePin': 'Sesioni massakkut pin-iliuk / pin-iliunngikkit',
      'workspace.newWorktree': 'Worktree nutaaq',
      'composer.focus': 'Composer-imut qiviarit',
      'composer.modelPicker': 'Model-imik toqqaasivik ammaruk',
      'composer.voice': 'Nipimik oqaluttuarnermik aallartit / unitsit',
      'view.toggleSidebar': 'Sessionit sidebar-imik toggeliuk',
      'view.toggleRightSidebar': 'Fiili-browser-imik toggeliuk',
      'view.toggleReview': 'Misissuinermut pane-mik toggeliuk',
      'view.showFiles': 'Fiili-browser takutikkit',
      'view.showTerminal': 'Terminali allartoruk',
      'view.newTerminal': 'Terminali nutaaq',
      'view.nextTerminal': 'Terminali tulleq',
      'view.prevTerminal': 'Terminali kingulleq',
      'view.closeTerminal': 'Terminali matueruk',
      'view.terminalSelection': 'Terminalip toqqaaffia allaffimmut nassiuguk',
      'view.closeTab': 'Tabi matueruk',
      'view.reopenTab': 'Tabi matuneqtoq ammaruk',
      'view.flipPanes': 'Sanabariup saniat allartoruk',
      'appearance.toggleMode': 'Qaqqaq / qernertoq allartoruk',
      'profile.default': 'Profil nalinginnaasumut allartoruk',
      'profile.switch.1': 'Profil 1-mut allartoruk',
      'profile.switch.2': 'Profil 2-mut allartoruk',
      'profile.switch.3': 'Profil 3-mut allartoruk',
      'profile.switch.4': 'Profil 4-mut allartoruk',
      'profile.switch.5': 'Profil 5-mut allartoruk',
      'profile.switch.6': 'Profil 6-mut allartoruk',
      'profile.switch.7': 'Profil 7-mut allartoruk',
      'profile.switch.8': 'Profil 8-mut allartoruk',
      'profile.switch.9': 'Profil 9-mut allartoruk',
      'profile.switch.10': 'Profil 10-mut nuuguk',
      'profile.switch.11': 'Profil 11-mut nuuguk',
      'profile.switch.12': 'Profil 12-mut nuuguk',
      'profile.switch.13': 'Profil 13-mut nuuguk',
      'profile.switch.14': 'Profil 14-mut nuuguk',
      'profile.switch.15': 'Profil 15-mut nuuguk',
      'profile.switch.16': 'Profil 16-mut nuuguk',
      'profile.switch.17': 'Profil 17-mut nuuguk',
      'profile.switch.18': 'Profil 18-mut nuuguk',
      'profile.next': 'Profil tullia',
      'profile.prev': 'Profil kingulleq',
      'profile.toggleAll': 'Profilit tamarmik takussutissiat nuuguk',
      'profile.create': 'Profil pilersiguk',
      'composer.send': 'Nalunaarut nassiuguk',
      'composer.newline': 'Norsaq nutaaq isertiguk',
      'composer.steer': 'Suliaq ingerlasoq aqutiguk',
      'composer.queue': 'Nalunaarut qimmiussuk',
      'composer.sendQueued': 'Tumi qimmiussaq tullia nassiuguk',
      'composer.mention': 'Filit, mappit, URL-it takutikkit',
      'composer.slash': 'Slash-kommandopalett',
      'composer.help': 'Najoqqutassiaq',
      'composer.history': 'Popover / oqaluttuat',
      'composer.cancel': 'Popover matua · ingerlatsineq unitsikkit'
    },
    title: 'Tastaturip sivitsorsuutai',
    search: 'Ujarleruk sivitsorsuutit…',
    rebind: 'Nutaamik toqqorsiguk',
    reset: 'Nalinginnaasumik nurtaaqqaaruk',
    resetAll: 'Tamarmik nurtaaqqaaruk',
    pressKey: 'Tastaturip qaarnera toqquk…',
    subtitle: open =>
      `Naqittagaq sukkasuumik iserfissaq allanngortinniarlugu tooruk · ${open} atorlugu una paneli ammaqqissinnaavat.`,
    conflictWith: label => `Aamma “${label}”-mut attavilerneqarpoq`
  },
  language: {
    label: 'Oqaatsit',
    description: 'Qarasaap atortuutaa oqaatsit toqqakkit.',
    saving: 'Oqaatsit toqqorneqarput…',
    saveError: 'Oqaatsit nutarterneq ajorsimavoq',
    switchTo: 'Oqaatsit allamut nuutikkit',
    searchPlaceholder: 'Oqaatsit ujaruk…',
    noResults: 'Oqaatsit nassaarineqanngillat'
  },
  settings: {
    closeSettings: 'Inissiissutit matua',
    exportConfig: 'Config anneruk',
    importConfig: 'Config ilanngutikkit',
    resetToDefaults: 'Nalinginnaasumik aallartippit',
    resetConfirm: 'Inissiissutit tamaasa OpenAmer nalinginnaasumut aallartippit?',
    exportFailed: 'Annerneq ajorsimavoq',
    resetFailed: 'Aallartitsineq ajorsimavoq',
    nav: {
      providers: 'Pilersuisut',
      providerAccounts: 'Kontit',
      providerApiKeys: 'API matuersaatit',
      providerCustomEndpoints: 'Endpointit naleqqussat',
      gateway: 'Isertarfik',
      apiKeys: 'Sulassuutit & kiisit',
      keybinds: 'Tastaturip sivitsorsuutai',
      keysTools: 'Sulassuutit',
      keysSettings: 'Inissiissutit',
      archivedChats: 'Oqaluussisat toqqorsimassat',
      about: 'Pillugu',
      billing: 'Akiilernissaq',
      notifications: 'Nalunaarutit',
      plugins: 'Ilassutit',
      mcp: 'MCP',
      groups: {
        chat: 'Oqallitsiit & akornat',
        connect: 'Pilasinneq & nøkler',
        behavior: 'Maliik',
        surface: 'Interfeys',
        system: 'Sistem'
      },
      appearanceViews: {
        display: 'Atassuteq',
        language: 'Oqaatsi',
        pet: 'Katergeq',
        theme: 'Skin'
      },
      modelViews: {
        main: 'Aallammi model',
        fallback: 'Nakkersut modelit',
        auxiliary: 'Piffat modelit',
        subagents: 'Umiatsut agentit',
        moa: 'Agentit koallisoq'
      }
    },
    plugins: {
      title: 'Desktopimut ilassutit',
      blurb:
        'UI ilassutit una app-imut ilaallutit — build-imut ilaallutit, imaluunniit desktop-plugins mappimut ilaallutit (OpenAmer-ip allanneqartai ilaallugit). Atorunnaarsinniarneq ilassummik toqqaannartumik nungusarpoq aamma restartit kingorna atuuttarpoq.',
      openFolder: 'Ilassutit mappi ammaruk',
      rescan: 'Ataqqimillu misissoruk',
      reveal: 'Fiilit aqunneqartarfimmi erseruk',
      enable: 'Atoruk',
      disable: 'Atorunnaarsuk',
      failed: 'nangimavoq',
      empty: 'Desktoppimi plugin-it suli ilanngunneqarsimanngillat.',
      kinds: {
        bundled: 'Ilanngunneqarsimasoq',
        disk: 'Diskimi',
        runtime: 'Atuiffik'
      },
      count: n => `${n} ikkussaavoq`,
      manage: 'Agent-plugin-it peqquneqartut'
    },
    notifications: {
      title: 'Nalunaarsuutit',
      intro:
        'Nunagisat desktoppimi nalunaarsuutit, appimi toastinit immikkoortut. Taakkua naqikkut inissisimapput — computerip ataatsip nammineq inissiissutai pigisarpat.',
      enableAll: 'Nalunaarsuutit atulersiguk',
      enableAllDesc: 'Pingaarneq atuartartoq. Una atorunnaarsiguk, nalunaarsuutit ataaniittut tamarmi nipiluugit.',
      focusedHint: 'Naammassisimanerup nalunaarsuutai OpenAmer backgroundimiippat kisimik nipaapput.',
      kinds: {
        approval: {
          label: 'Akuersissut pisariaqarpoq.',
          description: 'Kommando akuersissallugu imaluunniit akerlersissallugu utaqqivoq.'
        },
        input: {
          label: 'Immikkuussissut pisariaqarpoq.',
          description: 'OpenAmer aperivoq imaluunniit isissutissamik secret-imilluunniit pisariaqarpoq.'
        },
        turnDone: {
          label: 'Kiisissut piareersimasoq.',
          description: 'Turn naammassivoq OpenAmer backgroundimiissimagat.'
        },
        turnError: {
          label: 'Turn ajorpoq.',
          description: 'Turn errorimik naammassivoq.'
        },
        backgroundDone: {
          label: 'Background-imi suliaq naammassivoq.',
          description: 'Terminal-imi kommando background-imi naammassivoq.'
        },
        credits: {
          label: 'Credit nalunaarsuutit.',
          description: 'Krediti atuinissamut permissioq unitsinneqarpoq imaluunniit utoqqaassineqarpoq.'
        }
      },
      test: 'Test-nalunaarut nassiuk',
      testTitle: 'OpenAmer',
      testBody: 'Nalunaarutit atuupput.',
      testSent:
        'Test nassiunneqarpoq. Nalunaarutit takunngippata, OS-ip nalunaarutinik permissioqatit aamma Focus/Do Not Disturb ujarniakkit.',
      testUnsupported: 'Una systemi nalunaarutinik nativinik atuissinngilaq.',
      completionSoundTitle: 'Naammassineq nipi',
      completionSoundDesc: 'Agentip turni naammassigaangami nilliaqataavoq. Preset toqquk aamma maani siuliarlugu.',
      completionSoundPreview: 'Siuliaruk'
    },
    sections: {
      model: 'Modeli',
      chat: 'Oqaloqatigiinneq',
      appearance: 'Isikkoq',
      workspace: 'Suliffik',
      safety: 'Isumannaarneq',
      memory: 'Eqqaamasarsuaq & Konteksti',
      voice: 'Nip',
      advanced: 'Killilersorneq'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop pillugu',
      config: 'Innaatitaasut ujaruk...',
      gateway: 'Aqquttarfik attaveqarneq...',
      keys: 'API-nalunaarsuutit ujarneq...',
      mcp: 'MCP serverit ujarneq...',
      sessions: 'Sessioonit toqqorsimasut ujarneq...'
    },
    modeOptions: {
      light: {
        label: 'Qaamasoq',
        description: 'Desktop-imut qaamasut'
      },
      dark: {
        label: 'Taartoq',
        description: 'Qaamaneqanngitsumik sanaartorfiq'
      },
      system: {
        label: 'Systemi',
        description: 'OS isikkivik malillugu'
      }
    },
    appearance: {
      title: 'Isikkivik',
      intro:
        'Tamakku desktop-imi kisimi isikkiviusut toqqagassat. Modi qaamassusaa aaqqissuussaa; isikkoq qalipaatit palettia aamma oqaluttuutip qaavai isikkoqartikkai.',
      colorMode: 'Qalipaatit Modi',
      colorModeDesc: 'Modi fasttoq toqqaruk imaluunniit OpenAmer system-it toqqagassaanik malillugu.',
      toolViewTitle: 'Atortuutit qaaqqusineri takutinneqarneri',
      toolViewDesc: 'Suliniut atortuutit payload-it takutinngilai; Tekniskip input/output tamarmik takutittai.',
      uiScaleTitle: 'UI angissusaa',
      translucencyTitle: 'Iggaakkap qaamasusaa',
      translucencyDesc: 'Desktop-it iggaakkap tamarmik atorlugu takukkit. macOS aamma Windows kisimi.',
      backdropTitle: 'Oqaluttuutip tunua',
      backdropDesc: 'Oqaluttuutip tunuani statuamik assiliaq qaamasunngitsoq.',
      embedsTitle: 'Inlinemi embeddit',
      embedsDesc:
        'Rich previewsit allanit nittartakkanit (YouTube, X, …) aallarneqartarput. Aperiguk: akuersissutigissaguit tikillugu placeholder-imik takutittarpoq; Nanginneq: nammineq aallartittarpoq; Qamissaq: linkit nalimmassaanngitsut qimappai.',
      embedsAsk: 'Aperiguk',
      embedsAlways: 'Nanginneq',
      embedsOff: 'Qamissaq',
      product: 'Pilersaat',
      productDesc: 'Inunnut atorsinnaasumik tool-ip suliaa summarinik mikisunik.',
      technical: 'Teknisk',
      technicalDesc: 'Tool-ip args/results raw-it detalillu low-level-it ilanngutikkit.',
      themeTitle: 'Tema',
      themeDesc: 'Desktop palettit kisimik. Mode toqqaasimasut qulaani atorneqarput.',
      installTitle: 'VS Code-mit install-iguk',
      installDesc:
        'Marketplace extension-id paste-riguk (ass. dracula-theme.theme-dracula) color theme-ta desktop palettimut nuussinnaaniassammat.',
      installButton: 'Install-iguk',
      installing: 'Install-igallarpoq…',
      installError: 'Tema taanna install-igineqarsinnaanngilaq.',
      removeTheme: 'Tema piikkuk',
      importedBadge: 'Import-igaq',
      pet: {
        title: 'Uumasoq',
        intro:
          'Petdex-mascota animerisoq pissarsiaruk, app-ip qaavani misissoq, OpenAmer-ip suliaanut reagerertartoq — suliat ingerlaneranni sivoq, iluatsilluni nuannarisaaq, ajortoqartilluni qiasuk.',
        restartHint:
          'Pet-it nukartinneqartariaqarput — app-ip ingerlareqataa pissuseq manna ilaannearani aallarteqqaaq. OpenAmer-ik unitsiguk ammalu ammarliuk, kingorna tamaannga utiqqikkit.',
        on: 'Ammuk',
        off: 'Qamuk',
        scaleTitle: 'Angissuseq',
        scaleDesc: 'Mascota qaavaniippat angissusaa allanngortiguk. Sumi tamani sanngaalluni atuuppoq.',
        roamTitle: 'Angalaarneq',
        roamDesc: 'Pet-ip window-ip iluani imminut angalaarli, suliasaarnini.',
        chooseTitle: 'Pet toqqaruk',
        chooseDesc: 'Toqqakkit ilersarneqarsimassaaq (pisariaqartillugu) aammalu atuutilissaaq.',
        searchPlaceholder: 'Pet-nik ujarneq…',
        unreachable:
          'Petdex-gallerimut iserfigisalerneq ajorpoq. Attaveqarneq misissuk, aammalu qupperneq manna ammarliuk.',
        installedTag: 'ilersarneqarsimasoq',
        generatedTag: 'Pilersimasoq',
        deleteBody: 'Una pet nungulluinnarpaa — ilersarneqartinneqarsinnaanngitsoq.',
        deleteConfirm: 'Nunguteruk',
        renameTitle: 'Pet-ip aqqa allanngortiguk',
        renamePlaceholder: 'Pet-ip aqqa allaguk',
        renameSave: 'Toqqoruk',
        noneAvailable: 'Massakkut pet ammuttariaqanngilaq.',
        turnOnFailed: 'Qimmiaraq qallertissinneqanngilaq.',
        turnOffFailed: 'Qimmiaraq qamittissinneqanngilaq.',
        noMatch: query => `"${query}"-mut naapertuuttunik uumasuuteqanngilaq.`,
        countCapped: (cap, total) =>
          `${cap} ${total}-mi takugineqartut — taipitseqatigut qimusiaqartut nalluunneqasut.`,
        count: n => `${n} uumasuut${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} peeruk`,
        delete: name => `Peeruk ${name}`,
        deleteTitle: name => `Peeruk ${name}?`,
        rename: name => `Atsitseqqiguk ${name}`,
        exportPet: name => `Anniguk ${name}`,
        adoptFailed: slug => `${slug} atulersinneqarsinnaanngilaq`,
        uninstallFailed: slug => `${slug} peerneqarsinnaanngilaq`,
        renameFailed: slug => `${slug} atserneqarsinnaanngilaq`,
        exportFailed: slug => `${slug} anninneqarsinnaanngilaq`
      },
      uiScaleDesc: (percent: number) =>
        `Appimi tamarmi allakkat aqutsissutillu angissusaat allanngortittarpai. Cmd/Ctrl peqatigalugu +, - aamma 0 atorneqarsinnaapput. Maanna: ${percent}%.`,
      embedsReset: (count: number) =>
        `${count} akuerisat ${count === 1 ? 'service' : 'services'} aallaqqaataannut utertikkit`,
      themeProfileNote: profile =>
        `Atuisutut ilusermut ${profile}-mut toqqorneqarpoq — atuisutut ilutsit tamarmik immikkut isikkoqarput.`,
      installPlaceholder: 'saqqummersitsisoq.ilassut',
      installed: name => `“${name}” ikkussaavoq.`,
      themeDescriptions: {
        cyberpunk: 'Neon grønt kiisimi — matrix terminali',
        ember: 'Varm krymson kiilu — forge-vibes',
        midnight: 'Teqkit blue-violet kiisimi allak uangaatigiit',
        mono: 'Nallak grayscale — minimal kiisimi focus',
        openamer: 'Glass neutrals kiisimi OpenAmer blue uangaatigiit',
        'openamer-2026': 'Sivisut qiviasut, tulluunneqatigut aqutsivik, pill composer — 2026-mi standart',
        slate: 'Siku-qiviasut — developer-miut theme'
      },
      themeSearchPlaceholder: 'Themetit imaluunniit VS Code Marketplace-mi search...',
      themeMarketplaceTag: 'VS Code Marketplace-mit'
    },
    about: {
      versionUnavailable: 'Versioni atorunnaarsinnaanngilaq.',
      updates: 'Nutaarsiassat',
      checkNow: 'Maanna misissuk',
      checking: 'Misissuivoq…',
      seeWhatsNew: 'Nutaat takuk',
      updateNow: 'Maanna nutaarsioruk',
      releaseNotes: 'Nutaarsiassat allakkat',
      onLatest: 'Versionimik nutaajumik atuivutit.',
      installing: 'Nutaarsiassat maanna ilanngunneqarput.',
      cantUpdate: 'Build manna appimiit imminut nutaarsiassiorunnaanngilaq.',
      cantReach: 'Nutaarsiassanik serverimut iserunnaanngilagut.',
      tapCheck: 'Nutaarsiassanik misissuiniarlutit "Maanna misissuk" tokkuk.',
      justNowSuffix: '· maanna',
      automaticUpdates: 'Nutaarsiassat nammineq',
      automaticUpdatesDesc:
        'OpenAmer nutaarsiassanik nammineq tunuliaqutaani misissuivoq, aamma nutaarsiassat piareerpat ilisimatippaatit.',
      never: 'qanittuinnakkut',
      justNow: 'maanna',
      heading: 'OpenAmer qarasaasiami',
      version: value => `Saqqummersitaq ${value}`,
      updateReady: count =>
        `Nutarterut nutaaq piareerpoq (${count} allannguut${count === 1 ? '' : 's'} ilanngunneqarput).`,
      lastChecked: age => `Kingullermik misissorneqarpoq ${age}`,
      branchCommit: (branch, commit) => `Avalequt ${branch} · Allannguutinik toqqortineq ${commit}`,
      minAgo: count => `Minutsit ${count} matuma siorna`,
      hoursAgo: count => `Tiimit ${count} matuma siorna`,
      daysAgo: count => `Ullut ${count} matuma siorna`
    },
    config: {
      none: 'Pissaqanngilaq',
      noneParen: '(pissaqanngilaq)',
      builtinOnly: 'Nammineq atuuttut kisiat',
      notSet: 'Aalajangersimanngilaq',
      commaSeparated: 'kommamatigut immikkoortinneqartut naliliit',
      loading: 'OpenAmer nalunaarsuutai ilaaliartik...',
      emptyTitle: 'Nalunaarsuissagaqanngilaq',
      emptyDesc: 'Immikkoortoq una nalunaarsuutini allanngortissinnaasunik pigilaq.',
      failedLoad: 'Nalunaarsuutit ilaaliinngillat',
      autosaveFailed: 'Nammineq toqqortarneq nangat',
      imported: 'Nalunaarsuutit importerneqarput',
      invalidJson: 'JSON nalunaarsuutit atorneqarsinnaanngitsut',
      keepAwakeTitle: 'Qarasaasiaq neriuppatillugu',
      keepAwakeDesc:
        'Una maskiina sivisuumik sinilluarsinnaanngilaq, unukkut ingerlanerit ingerlareersinnassaappata. Takussutissiaq nillernarsinnaavoq.'
    },
    credentials: {
      pasteKey: 'Norsaq katitikkuk',
      optional: 'Piumasaqanngilaq',
      enterValueFirst: 'Siullermik naliliisoq allaguk.',
      couldNotSave: 'Paasissutissat toqqorneqarsinnaanngillat.',
      remove: 'Peesiguk',
      getKey: 'Norsaq pissarsiaruk',
      saving: 'Toqquineq',
      pasteLabelKey: label => `${label}-p matuersaataa ikkuguk`
    },
    envActions: {
      credentialActions: 'Nalunaarsuutinik iliuuseqarneq',
      manageInKeys: 'API Keys-imi aqunneqarput',
      docs: 'Dokumentit',
      hideValue: 'Naliginnittoq toqquk',
      revealValue: 'Naliginnittoq takuk',
      replace: 'Allanngortit',
      set: 'Atur',
      clear: 'Piiaruk',
      actionsFor: label => `${label}-mut iliuutsit`
    },
    gateway: {
      loading: 'Gateway nalunaarsuutit ilanngupput...',
      unavailableTitle: 'Gateway nalunaarsuutit atorneqarsinnaanngillat',
      unavailableDesc: 'Desktop IPC bridge-ip gateway nalunaarsuutit takutinngillat.',
      title: 'Gateway-imik attaveqarneq',
      envOverride: 'env allanngortittaa',
      intro:
        'OpenAmer Desktop-ip nammineq local gateway-ertaa aallartittarpaa. Remote gateway atoruk, una app-ip OpenAmer backend allamit machine-imi imaluunniit trusted proxy-p tunuani ingerlanneqartartoq aqunneqarsinnaanngippat. Profilimmi ataani toqqaagit, nammineq remote host-imik tunniussinnaasumik.',
      appliesTo: 'Atuuppoq',
      allProfiles: 'Profiit tamarmik',
      defaultConnection: 'Attaveqarneq nalinginnaasoq profiit tamarmik nammineq allanngortittaqanngitsumut.',
      envOverrideTitle: 'Environment variables-ip una desktop session aqunneqarpaa.',
      envOverrideDesc:
        'OPENAMER_DESKTOP_REMOTE_URL aamma OPENAMER_DESKTOP_REMOTE_TOKEN unset-ikkit, ataani toqqorneqartoq atorniaruk.',
      modeTitle: 'Attaveqarnermut periuseq',
      localTitle: 'Nammineq isertarfik',
      localDesc:
        'localhost-imi OpenAmer-p nammineq backend-a aallartiguk. Taanna normuusoq aamma internetikkut attaveqanngitsumik atuuppoq.',
      inheritTitle: 'Isertarfik normuusoq atoruk',
      inheritDesc: 'Profilimut tamatumunga allannguutaa peeruk aamma attaveqarnermik normuusumik atoruk.',
      remoteTitle: 'Allamut isertarfik',
      remoteDesc: 'Desktop shell tamanna OpenAmer-p backend-imut allamut attaveqiguk.',
      remoteAuthHint:
        'Isertarfiit hosted-imik atuittut OAuth-imik imaluunniit atorneqartup aqqimik isertaatimillu atuupput; nammineq hosted-it session token-imik atuusinnaapput.',
      cloudDesc:
        'OpenAmer Cloud-imut ataatsimik iseruk aamma kontomut agentit ilaanni toqqaagit — URL-imik ikkussisassaqanngilaq.',
      cloudSignIn: 'OpenAmer Cloud-imut iseruk',
      cloudSignedIn: 'OpenAmer Cloud-imut isersimavutit',
      cloudNeedsSignIn: 'OpenAmer Cloud-imut iseruk kontomut agentit nassaarniarlugit.',
      cloudSignedInDesc: 'Isersimavutit. Agentit ataani toqqaagit; session nammineq nutarterneqarpoq.',
      cloudAgentsTitle: 'Agentit illit',
      cloudOrgPickerTitle: 'Organisationi toqqaagit',
      cloudOrgSelect: 'Toqqaagit',
      cloudOrgChange: 'Org allanngoruk',
      cloudLoadingAgents: 'Agentit illit iloqarput…',
      cloudNoAgents: {
        before: 'Konto manna atorlugu sulisartut nassaarineqarsimanngillat. Ataatsimik pilersitsiuk',
        linkText: 'OpenAmer portalimi',
        after: ', kiisami nutaarsiassaaq.'
      },
      cloudRefresh: 'Nutaarsiassaaq',
      cloudConnect: 'Attaveeriuk',
      cloudConnecting: 'Attaveeriartorneq…',
      cloudDiscoverFailed: 'OpenAmer Cloud sulisartutit ilaanniartinneqarsimanngillat',
      cloudConnectFailed: 'Sulisartumut taassumut attaveeriartinneqarsimanngilaq',
      cloudSignInFailed: 'OpenAmer Cloud-mut iserneq iluatsinngilaq',
      cloudSignedOutTitle: 'OpenAmer Cloud-imit anisimavoq',
      cloudSignedOutMessage: 'OpenAmer Cloud-mut atuinneq piiarsimavoq.',
      cloudConnectedTitle: 'Attaveerisimavoq',
      cloudConnectedPill: 'Attaveerisimavoq',
      cloudAgentProvisioning: 'Pilersaarneqarpoq…',
      remoteUrlTitle: 'URL issuuttoq',
      remoteUrlDesc:
        'URL tunngaviusoq dashboard-ip issuuttoq backend-ianut. Path-prefixit atorneqarsinnaapput, assersuutimik /openamer.',
      probing: 'Gateway manna qanoq uppernarsaasinnaanersoq misissorneqarpoq…',
      probeError:
        'Gateway manna eqqaasinnaanngilagut. URL misissuuk — uppernarsaanermik periaatsip takussutissaaq akissinnaassaguni.',
      signedIn: 'Iserisimavoq',
      signIn: 'Iserit',
      signOut: 'Anerluit',
      authTitle: 'Uppernarsaaneq',
      authSignedInPassword:
        'Gateway-mi atornerartup aqqa isissuullu atorneqarput. Iserfigisimavutit; sessioni nammineq nutarterneqartarpoq.',
      authSignedInOauth: 'Gateway-mi OAuth atorneqarpoq. Iserfigisimavutit; sessioni nammineq nutarterneqartarpoq.',
      authNeedsPassword:
        'Gateway-mi atornerartup aqqa isissuullu atorneqarput. Iserfigiuk desktop app-mut akuersissutissamik.',
      tokenDesc:
        'Dashboard session tokeni REST aamma WebSocket-imut atorneqartoq. Tokeni toqqorneqarsimasoq unitsinnginnissamut killiliffiguk.',
      savedToken: 'toqqorneqarsimasoq',
      pasteSessionToken: 'Session token kattaguk',
      testRemote: 'Remote misilissuk',
      saveForRestart: 'Toqqoruk aallartinnginnissamut',
      saveAndReconnect: 'Toqqoruk aammalu aammik attaveqaruk',
      diagnostics: 'Misissuiffik',
      diagnosticsDesc: 'desktop.log takutikkit file manager-ikkut — gateway aallartinngippat iluaqutaassaaq.',
      openLogs: 'Log-it ammukkit',
      incompleteTitle: 'Remote gateway naammangilaq',
      incompleteSignIn: 'Remote URL allaguk aammalu iserfigiuk remote-mut nuuttinnginnavit.',
      incompleteToken: 'Remote URL allaguk aammalu session token allaguk remote-mut nuuttinnginnavit.',
      incompleteSignInTest: 'Remote URL allaguk aammalu iserfigiuk misilissinnginnavit.',
      incompleteTokenTest: 'Remote URL allaguk aammalu session token allaguk misilissinnginnavit.',
      enterUrlFirst: 'URL issittumiittoq siullermik allaguk.',
      restartingTitle: 'Gateway-mut attaveqarneq aallartinneqarpoq.',
      savedTitle: 'Gateway-p nalilersuutai toqqorneqarsimapput.',
      restartingMessage:
        'OpenAmer Desktop toqqorneqarsimasunik nalilersuussutinik atuilluni attaveqarpoq — shell ammasimavoq.',
      savedMessage: 'Aallartikkummi tulliuttumi toqqorneqarsimavoq.',
      reachableTitle: 'Gateway issittumiittoq attaveqarfigineqarsinnaavoq.',
      signedOutTitle: 'Anisimavoq.',
      signedOutMessage: 'Gateway issittumiittoq-p session-anga peersinneqarpoq.',
      failedLoad: 'Gateway-p nalilersuutai atuarsinnaanngillat.',
      signInFailed: 'Iserneqarneq iluarsimanngitsoq.',
      signOutFailed: 'Anneqarneq iluarsimanngitsoq.',
      testFailed: 'Gateway issittumiittoq-mik misileraaneq iluarsimanngitsoq.',
      applyFailed: 'Gateway-p nalilersuutai atuutsinneqarsinnaanngillat.',
      saveFailed: 'Gateway-p nalilersuutai toqqorneqarsinnaanngillat.',
      sshTitle: 'SSH-ikkut attaveqaruk.',
      sshDesc:
        'OpenAmer issittumiittumi SSH-ikkut aallartinneqarpoq uannga app-imut tunnel-ineqarluni — nammineq aallartissanngilat imaluunniit takutissanngilat. Host-imut SSH-ikkut iserfigineqarsinnaaneq key-ikkut atuuttoq pisariaqarpoq.',
      sshTrustHint:
        'Host key siullerpaaq takutinneqartoq qularnanngitsumik naammassineqarpoq pinneqarlunilu; kingusinnerusukkut allannguinerit naammassineqarnissaanngillat.',
      sshHostDesc: 'user@host, imaluunniit Host alias ~/.ssh/config-miitsoq.',
      sshHostPick: 'Host toqqaruk…',
      sshHostPickDesc: '~/.ssh/config-imit Host alias, imaluunniit Nammineq allaguk.',
      sshHostCustom: 'Nammineq (allaguk)…',
      sshUserTitle: 'Atuisoq',
      sshUserDesc: 'Manngertoq = ~/.ssh/config imaluunniit maannakkut atuisoq.',
      sshUserPlaceholder: '~/.ssh/config-imit',
      sshPortDesc: 'Manngertoq = 22 imaluunniit ~/.ssh/config-imi port.',
      sshKeyTitle: 'Identity fili',
      sshKeyDesc: 'Nammineq nukip aqqutaa. Manngertoq = ssh-agent imaluunniit ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer aqqutaa (kissaatillugu)',
      sshOpenAmerPathDesc: 'Aqqutaa tamakkiisoq remote openamer binary-mut. Manngertoq = automatiskimik nalilerneq.',
      sshOpenAmerPathPlaceholder: 'Automatiskimik nalilerneq',
      sshTestConnection: 'SSH misilissuk',
      sshConnect: 'Attaveqaruk',
      sshButtonsHint: 'Toqqoruk aallartinnerup tungaanut atuuppoq. Attaveqaruk massakkut atassuteqarpoq.',
      sshIncompleteHost: 'SSH-hostimik allaguk attaveqarnissaq sioqqullugu.',
      sshErrUnreachable: 'SSH-ikkut Host tanna attaveqanngitsoq. Host, Port, netværk-illu misissuk.',
      sshErrAuth:
        'SSH-p nalunaarsorneq iluarsimanngitsoq. Nukik ssh-agent-imut ilaaguk (ssh-add) imaluunniit IdentityFile ~/.ssh/config-imi toqqortaruk — OpenAmer ssh akissuteqarnaveersaarluni ingerlarpoq.',
      sshErrHostKey:
        'Hostip nukia ALLANNGORPOQ kingullermik attaveqarnerit tikillugu. Nalunaaruk tamanna ilimaniartoq, kiisami ssh-keygen -R <host> ingerlaruk aammalu atassuteqqikkit.',
      sshErrNotInstalled:
        'OpenAmer remote hostimi installerneqanngilaq. Tassani installeruk (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) imaluunniit OpenAmer path-ia allaguk.',
      sshErrPlatform:
        'Remote platformi atorsinnaanngilaq. OpenAmer Desktop SSH mode Linux, macOS, aamma Windows remote hostit atorsinnaavai.',
      sshErrTimeout:
        'SSH connection piffissaqarneq nungusimavoq. Host attorsinnaannginneqarsinnaavoq imaluunniit sinilluarsimasoq.',
      sshErrUpdateRequired: 'OpenAmer remote hostimi nutarteruk Desktop SSH-imit attaviginnagu.',
      sshErrUnknown: 'SSH connection eqqunneqarsimavoq.',
      profileConnection: profile =>
        `Attavik taamaallaat atorneqassaaq “${profile}” ilisarnaatitut atuutsillugu. Immikkut inissinnera peerumallugu Isaariamik nalinginnaasumik atuigit toqqaruk.`,
      cloudTitle: 'OpenAmer Nuiaq',
      cloudSignInTitle: 'OpenAmer Nuiaq',
      cloudOrgRole: role => `Inissisimaffik: ${role}`,
      cloudConnectedTo: name => `${name}-mut atassuserneqarpoq.`,
      cloudStatusLabel: status => `Killiffik: ${status}`,
      signInWith: provider => `${provider} atorlugu iserit`,
      authNeedsOauth: provider =>
        `Ikaarsaartarfik una OAuth-imik atuivoq. Nerriviup qarasaasiaani appi una akueriniarlugu ${provider} atorlugu iserit.`,
      tokenTitle: 'Atuinerup ilisarnaataa',
      existingToken: value => `Ilisarnaat pioreersoq ${value}`,
      connectedTo: (baseUrl, version) => `${baseUrl}${version ? ` · OpenAmer ${version}` : ''}-mut attavilerneqarpoq`,
      sshHostTitle: 'Qarasaasiaq',
      sshHostPickTitle: 'Qarasaasiaq',
      sshPortTitle: 'Iserfik',
      sshReachable: (host, platform) => `Attavigineqarsinnaavoq: ${host} (${platform}) — OpenAmer nassaarineqarpoq`
    },
    keys: {
      loading: 'API keys aamma isissutissat iloqqussarneqarput...',
      failedLoad: 'API keys iloqqussarneqanngillat',
      empty: 'Kategoriimi matumani nalunaarsorneqanngilaq.'
    },
    mcp: {
      loading: 'MCP serverit iloqqussarneqarput...',
      failedLoad: 'MCP config iloqqussarneqanngilaq',
      nameRequiredTitle: 'Ateq pisariaqarpoq',
      nameRequiredMessage: 'MCP server manna config key-imik tunniuk.',
      objectRequired: 'Server config JSON object-imik imaqassaaq',
      invalidJson: 'MCP JSON atorsinnaanngilaq',
      saveFailed: 'Toqqorsineq eqqunneqarsimavoq',
      removeFailed: 'Peeqqaaneq eqqunneqarsimavoq',
      gatewayUnavailableTitle: 'Gateway atorsinnaanngilaq',
      gatewayUnavailableMessage: 'Gateway attavigikkit MCP reload-eriarnagu.',
      reloadedTitle: 'MCP tools reload-erneqarput',
      reloadedMessage: 'Tool schema nutaat turns nutaamut atuupput.',
      reloadFailed: 'MCP aqqutissiarneq ajortoq',
      savedTitle: 'MCP server toqqorneqarsimasoq',
      newServer: 'Server nutaaq',
      reload: 'MCP aqqutissiaruk',
      reloading: 'Aqqutissiarneq ingerlanneqarpoq...',
      emptyTitle: 'MCP serverit nassaassaqanngillat',
      emptyDesc: 'Stdio imaluunniit HTTP server ilannguk, MCP tools takutikkumallugit.',
      disabled: 'atorneqanngilaq',
      editServer: 'Server aaqqissuk',
      name: 'Ateq',
      remove: 'Piiuk',
      saveServer: 'Server toqqoruk',
      test: 'Attaveqatigiinneq misiluk',
      testing: 'Misilillugu...',
      testFailed: 'Attaveqatigiinneq ajortoq',
      tabServers: 'Serverit',
      tabCatalog: 'Katalogi',
      catalogLoading: 'MCP katalogi aaqqissuussaaq...',
      catalogLoadFailed: 'MCP katalogi aaqqissunneq ajortoq',
      catalogEmpty: 'Katalogimi nalunaarsuutit peqanngillat.',
      catalogInstalled: 'Ilersimasoq',
      catalogEnabled: 'Atorsinnaasoq',
      catalogNeedsInstall: 'Sanaqqissaartariaqarpoq',
      catalogInstall: 'Ilersaruk',
      catalogInstalling: 'Ilersarneqarpoq...',
      catalogEnvRequired: 'Ilersarniarlutit pisariaqartinneqartunik nalunaarsuutinik ilanngutikkit.',
      statusConnecting: 'Attaveqarpoq…',
      statusNeedsAuth: 'Nalunaarsorneqartariaqarpoq',
      statusError: 'Kukkuneq',
      statusOff: 'Atorsinnaanngilaq',
      allServers: 'Serverit tamarmik',
      authenticatedTitle: 'Nalunaarsorneqarsimasoq',
      waitingForBrowser: 'Browserimik utaqqippoq…',
      authenticate: 'Nalunaarsorneqarit',
      unsavedConnect: 'Toqqorneqanngilaq — mcp.json toqqoruk attaveqarniarlutit.',
      noOutput: 'Anngerrunneqanngilaq suli.',
      savedMessage: name => `${name} atuutilissaaq MCP-p nutartereqqinnerata kingorna.`,
      serverJson: 'Serverip JSON-ia',
      testOk: count => `Attavilerneqarpoq — atortut ${count}${count === 1 ? '' : 's'} atorneqarsinnaapput`,
      enableServer: name => `${name} atuutilersiguk`,
      disableServer: name => `${name} atuukkunnaarsiguk`,
      serverEnabled: name => `${name} atuutilersinneqarpoq — ingerlatsinernut nutaanut atuuppoq.`,
      serverDisabled: name => `${name} atuukkunnaarsinneqarpoq — ingerlatsinernut nutaanut atuuppoq.`,
      toggleFailed: name => `${name} allanngortinneqarsinnaanngilaq`,
      catalogInstallStarted: name =>
        `${name} ikkussuunneqarpoq... naammassippat ingerlatsinernut nutaanut atuutissaaq.`,
      catalogInstallFailed: name => `${name} ikkussuunneqarsinnaanngilaq`,
      catalogEnvPrompt: name => `${name} isissutissanik pisariaqartitsivoq`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} atuutilersinneqarpoq`,
      authenticatedMessage: (server, count) => `${server}: sakkussat ${count}`,
      enableTool: tool => `${tool} atuutilersiguk`,
      disableTool: tool => `${tool} atuukkunnaarsiguk`
    },
    model: {
      loading: 'Modelip nalunaarsuutai ilaapput...',
      appliesDesc:
        'Nutaamut sessionimut atuuppoq. Composerimi modelip toqqaataasinnaa atoruk chatip atuuttup allanngortinneqarniarlugu.',
      provider: 'Tunissisoq',
      model: 'Modeli',
      applying: 'Atuutilersarneq...',
      defaultsLabel: 'Nalinginnaasat',
      reasoning: 'Isumaliuteqarneq',
      reasoningOff: 'Atorunnaarpoq',
      defaultsFailed: 'Modelip nalinginnaasai toqqortinnissaanni ajortoq',
      auxiliaryTitle: 'Ikiorti modelit',
      resetAllToMain: 'Tamarmik modeli pingaartumut nuersissiuk',
      auxiliaryDesc:
        'Ikiorti suliassat nalinginnaasumik modeli pingaartumik suliarineqartarput. Suliassamut immikkut modelimik toqqaagit, allanngortissinnaallugu.',
      setToMain: 'Modeli pingaartumut toqqaagit',
      change: 'Allanngortit',
      autoUseMain: 'automatik · modeli pingaartoq atoruk',
      providerDefault: '(tuniniaqataasup nalinginnaasaa)',
      fallbackAdd: 'Uterfigisartumik ilanngussigit',
      fallbackEmpty:
        'Uterfigisartut modelit nassaassaqanngillat — modeli nalinginnaasoq atorneqartarpoq, ajornartorsiornissaanngippat.',
      notInCatalog:
        'Tuniniaqataasup model-listanit ilaannaanngilaq — sianeqarnikkut taarsiivissiamut uternissinnaaneqaqpoq.',
      tasks: {
        vision: {
          label: 'Takunninnaaneq',
          hint: 'Assimik misissuineq'
        },
        web_extract: {
          label: 'Web-imiit peeqqineq',
          hint: 'Quppernimik naatsumik nassuiaaneq'
        },
        compression: {
          label: 'Minnerulersitsineq',
          hint: 'Umerisap minnerulersitsineq'
        },
        skills_hub: {
          label: 'Pissaaneqartarfik',
          hint: 'Pissaaneqarnermik qinera'
        },
        approval: {
          label: 'Akuersineq',
          hint: 'Silatusumik namminersorluni akuersineq'
        },
        mcp: {
          hint: 'MCP atortuut aqqutaanera',
          label: 'MCP'
        },
        title_generation: {
          label: 'Taaguut pilersitsineq',
          hint: 'Sessioonit taagui'
        },
        curator: {
          label: 'Kurateeri',
          hint: 'Pissaaneqarnermik atuinermut naliliineq'
        }
      },
      moaDesc:
        'Presets atakkut named-it Mixture of Agents provider-mi modelitut puttaqut. Aggregator-ip aqutsivik - tool loop-imi qasutitut aqutsivoq, akittutut qasutit provider-aat akuttut',
      staleAux: (count, names, provider) =>
        `${count} auxiliary task${count === 1 ? '' : 's'} (${names}) ${provider}-mi imaluunniit aqutsivoq, modelit main-it mannamik`,
      otherProviders: 'allat providerit',
      setDefault: 'Default-it',
      addPreset: 'Preset immi',
      addReference: 'Reference model immi',
      aggregator: 'Katersuisoq'
    },
    providers: {
      connectAccount: 'Kontomik attaveeriineq',
      haveApiKey: 'API-imik puussaqarpi?',
      intro:
        'Atuisuutissamik iserit — API-imik puussaq nuussinnaanngilaq. OpenAmer internet-qarasap iseriartornissaanik ilinnut suliaqarpoq, uuma app-imi.',
      connected: 'Attaveerneqarpoq',
      collapse: 'Minnerulersiguk',
      connectAnother: 'Allamik tunisamik attaveeriineq',
      otherProviders: 'Allat tunisartut',
      disconnect: 'Attaveeriunnaaruk',
      disconnectInTerminal: 'Atassuteqarneq unitsiguk (terminalimi peeruussisumik kommandomik ingerlateqqippaa)',
      removedTitle: 'Konto peerneqarpoq',
      noProviderKeys: 'Provider API-klitsit nassaassaqanngillat.',
      searchKeys: 'Providerit ujaruk…',
      noKeysMatch: 'Providerit ujarnerpit naleqqussaanngillat.',
      localEndpoint: {
        title: 'Nunami / namminersortakkamik endpoint',
        description:
          'OpenAmer OpenAI-mut naleqquttumut endpointimut tamanut tikkuuk (Zyphra, vLLM, llama.cpp, Ollama, il.il.).'
      },
      loading: 'Providerit ilikkartinneqarput...',
      removeConfirm: provider => `${provider} peerneqassava?`,
      removeExternalGeneric: provider => `${provider} nammineq CLI-mit aqunneqarpoq — tassani peeruk.`,
      removeKeyManaged: provider =>
        `${provider} API-mut matuersaat atorlugu inissitaavoq. API-mut matuersaatinit peeruk.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider}-mut attaveqarneq kipineqassava? Tamanna naalakkiivimmi "${command}"-mik ingerlatsissaaq kinaassutsimut uppernarsaat peerumallugu.`,
      removeTerminalRunning: provider => `${provider}-mut attaveqarneq kipiniarlugu naalakkiivimmi ingerlatsisoqarpoq…`,
      removedMessage: provider => `${provider} peerneqarpoq.`,
      failedRemove: provider => `${provider} peerneqarsinnaasimanngilaq`
    },
    sessions: {
      loading: 'Sessionit archiverneqarsimasut ilikkartinneqarput…',
      archivedTitle: 'Sessionit archiverneqarsimasut',
      archivedIntro:
        'Chatit archiverneqarsimasut sidebarimit nuunneqarput, kisianni nassuiaatit tamarmik pigisippaat. Sidebarimi chatimik Ctrl/⌘-click archiveruk.',
      emptyArchivedTitle: 'Archiverneqarsimasoqanngilaq',
      emptyArchivedDesc: 'Chatimik archiveruk uani nuunneqarniassammat.',
      unarchive: 'Archiverneq unitsiguk',
      deletePermanently: 'Peeruk nungujartuussillugu',
      restored: 'Uterteqqinneqarpoq',
      autoArchiveTitle: 'Auto-archiveruk chatit utoqqaat',
      autoArchiveDesc:
        'Chatit atorunnaarsimasut nammineq archiverneqarput. Chatit pinneqarsimasut archiverneqarputeqqanngillat, aamma suna peerneqanngilaq — chatit archiverneqarsimasut uunga nuunneqarput.',
      autoArchiveDaysLabel: 'Archiveruk kingorna',
      autoArchiveDaysUnit: 'ullut atorunnaarneq',
      autoArchiveFailed: 'Auto-arkivimik nutaarsiineq ajorpoq',
      defaultDirTitle: 'Suliniut-mappi nalinginnaasoq',
      defaultDirDesc:
        'Sessionit nutaat mappimi tassani aallartipput, allamik toqqaannartinnagu. Angerlarfimmi mappit atorniarlugu unissaguk.',
      defaultDirUpdated:
        'Suliniut-mappi nalinginnaasoq nutarsiivoq — chat nutaaq aallartikkuk (Ctrl/⌘+N) atuutileqqullugu',
      change: 'Allanngortit',
      choose: 'Toqqarit',
      clear: 'Pungit',
      notSet: 'Atorsimanngilaq',
      failedLoad: 'Sessionit arkiverneqarsimasut atorneq ajorput',
      unarchiveFailed: 'Arkivimeerneq ajorpoq',
      deleteFailed: 'Peeqqaaneq ajorpoq',
      updateDirFailed: 'Nalinginnaasumik mappimik nutaarsiineq ajorpoq',
      clearDirFailed: 'Nalinginnaasumik mappimik pungineq ajorpoq',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}" ataavartumik peerneqassava? Tamanna utertinneqarsinnaanngilaq.`,
      defaultsTo: label => `Allamik toqqaasoqanngippat ${label} atorneqassaaq.`
    },
    toolsets: {
      loadingConfig: 'Konfiguratsioni atuarneqarpoq',
      savedTitle: 'Kredentiali toqqorneqarpoq',
      removedTitle: 'Kredentiali peerneqarpoq',
      set: 'Atorsimavoq',
      notSet: 'Atorsimanngilaq',
      selectedTitle: 'Tunissisoq toqqarneqarpoq',
      failedLoad: 'Sulissat-konfiguratsioni atuarneq ajorpoq',
      webCapabilityUnset: 'nalilersorneqanngilaq',
      webUseForSearch: 'Ujarartitsinermut atoruk',
      webUseForExtract: 'Qaavartitsinermut atoruk',
      webUsedForSearch: 'Ujarartitsinermi backend',
      webUsedForExtract: 'Qaavartitsinermi backend',
      loadingModels: 'Model-katalogi atuarneqarpoq...',
      modelSectionTitle: 'Modeli',
      modelInUse: 'Atorneqarpoq',
      modelDefault: 'Nalinginnaasoq',
      modelInactiveHint: 'Modeli allanngortinniarukkit, backend una siullermik toqqoruk.',
      modelSelectedTitle: 'Modeli toqqorneqarpoq',
      terminalBackend: {
        sectionTitle: 'Suliarinninnermi backend',
        loading: 'Suliarinninnermi backend-it misissorneqarput…',
        failedLoad: 'Terminal-backend-it atuarneqarsinnaanngillat',
        ready: 'Piareersimasoq',
        needsSetup: 'Nalilersorneqartariaqarpoq',
        unavailable: 'Atorsinnaanngilaq',
        inUse: 'Atorneqarpoq',
        selectedTitle: 'Backend toqqorneqarpoq',
        needsSetupHint:
          'Backend una maanna toqqorsinnaavat — setup naammassillugu tikillugu kommando-t atuutissaanngillat.',
        selectedMessage: backend =>
          `Peqqussuteqarfimmi peqqussutit maanna ${backend} aqqutigalugu ingerlanneqartarput. Sulinernut nutaanut atuuppoq.`,
        failedSelect: backend => `${backend} toqqarnissaa iluatsinngilaq`
      },
      noProviderOptions:
        'Una suliffiutit tunisaasartunik qanoq iliuuseqarfiqanngilaq — atornerulersiguk, maannakkut aaqqissuussaanerit atorlugit suliarpoq.',
      noProviders: 'Tunisaasartut suliffiutinut maanna atoruminaanngillat.',
      ready: 'Aaqqissimasoq',
      needsSignIn: 'Iserfiginnissaq pisariaqarpoq',
      needsSetup: 'Aaqqissuussaanissaq pisariaqarpoq',
      openamerIncluded:
        'OpenAmer abonnementimik ilaasorneqarpoq — atornerulersillugu OpenAmer Portal-imut iserfiginnissaaq.',
      openamerAuthNeededTitle: 'OpenAmer Portal-imut iserfiginnissaaq',
      openamerAuthSignIn: 'Iserfiginnissaaq',
      openamerAuthDoneTitle: 'OpenAmer Portal attaveqarpoq',
      openamerAuthDoneMessage: 'Abonnementit kingumut tunisartut maanna atornerupput.',
      openamerAuthFailed: 'OpenAmer Portal-imut iserfiginnissaq naammassineqanngilaq',
      noApiKeyRequired: 'API nammineq pisariaqanngilaq.',
      postSetupInstalledHint: 'Installimasoq. Aaqqissuussineq kingulliit aaqqissuussigit, ajortorsimasoqarpat kisimi.',
      postSetupRun: 'Aaqqissuussineq aaqqissuussigit',
      postSetupRerun: 'Aaqqissuussineq kingulliit aaqqissuussigit',
      postSetupInstalled: 'Installimasoq',
      postSetupRunning: 'Installimasarpoq…',
      postSetupStarting: 'Aallartippoq…',
      postSetupCompleteTitle: 'Aaqqissuussineq naammassimasoq',
      postSetupErrorTitle: 'Aaqqissuussineq ajortornik naammassineqarpoq',
      savedMessage: key => `${key} nutarterneqarpoq.`,
      removedMessage: key => `${key} peerneqarpoq.`,
      failedSave: key => `${key} toqqorneqarsinnaanngilaq`,
      failedRemove: key => `${key} peerneqarsinnaanngilaq`,
      failedReveal: key => `${key} saqqummersinneqarsinnaanngilaq`,
      removeConfirm: key => `${key} .env-imit peerneqassava?`,
      selectedMessage: provider => `${provider} maanna atuutilerpoq.`,
      failedSelect: provider => `${provider} toqqarneqarsinnaanngilaq`,
      openamerAuthNeededMessage: provider =>
        `${provider} toqqorneqarpoq, OpenAmer-ip isaariaanut isernissavit tungaanut atuutilissanngilaq.`,
      postSetupHint: step =>
        `Tunuliaqutaasumik sullississut una ataasiarluni ikkussivigineqassaaq (${step}). Qarasaasiami matumani ingerlassaaq — minutsit arlallit ingerlasinnaavoq.`,
      postSetupCompleteMessage: step => `${step} ikkussuunneqarpoq.`,
      postSetupErrorMessage: step => `${step}-ip nalunaarsuiffia takujuk.`,
      postSetupFailed: step => `${step}-ip ikkussuunnera aallartinneqarsinnaanngilaq`,
      webSearchActive: backend => `Ujarlerneq: ${backend}`,
      webExtractActive: backend => `Piiaaneq: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) =>
        `${provider} maanna nittartakkani ${capability} isumagisarpai.`,
      failedSelectCapability: provider => `${provider} inissinnissaa iluatsinngilaq`,
      modelCount: count => `${count} modeli${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} sulinernut nutaanut atuuppoq.`,
      failedSelectModel: model => `${model} toqqarnissaa iluatsinngilaq`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Pilatsit endpointit',
      delete: 'Endpointi qeerneq',
      emptyTitle: 'Pilatsit endpointit puunngit',
      emptyDesc: 'OpenAI-mik iluinnarleq pilatsit endpointi niaqqummi qangi.',
      providerId: 'Tunissuisup ID',
      endpointUrl: 'Naanngisarfik URL',
      defaultModel: 'Nammineq model',
      apiKey: 'API nøkli',
      useForNewChats: 'Oqallitsiit nutaatit atsigut',
      discover: 'Immikkuut timmiit',
      newEndpoint: 'Allaaq endpoint'
    },
    computerUse: {
      checking: 'Computer Use status-piginnartoq…',
      installHint: 'cua-driver backend-amma installi, taassuma allamassukuunniit.',
      screenRecording: 'Kinakut allattuuk',
      driverHealth: 'Driver-ko timmi',
      ready: 'Computer Use ready-lluni. Agent-llu innersutigi app-ka qaamigut, aallatigi.'
    },
    uninstall: {
      dangerZone: 'Pinaatsiit illaliortoq',
      confirm: 'Uninstall-amma akornatigi',
      action: 'OpenAmer uniginnarneq',
      guiTitle: 'Chat GUI-llu kina uniginnarneq',
      guiDesc: 'Desktop app-ka uniginnarneq. OpenAmer agent-llu, config-llu, chats-llu tamarmik nunguttussanillu.',
      guiConsequence: 'desktop Chat GUI (app-ka imaluunniit data-llu)',
      liteTitle: 'GUI + agent uniginnarneq, data-llu nunguttussanik',
      liteDesc:
        'App-ka OpenAmer agent-llu uniginnarneq, config, chats, secrets-llu kina nunguttussanik, kingornan installi.',
      liteConsequence: 'Chat GUI-llu OpenAmer agent-llu (config, chats, secrets-llu nunguttussanillu)',
      fullTitle: 'Tamarmik uniginnarneq',
      fullDesc: 'App-ka, agent-llu, user data tamarmik - config, chats, scheduled jobs, secrets, logs - uniginnarneq.',
      fullConsequence:
        'TAMARMIK - Chat GUI-llu, OpenAmer agent-llu, config-llu, chats-llu, secrets-llu, logs-llu tamarmik'
    },
    billingUi: {
      threshold: 'Killiliit',
      thresholdAria: 'Auto-refill-ko killiliit',
      reloadTo: 'Reload-llu',
      reloadToAria: 'Auto-refill-ko reload-llu kisitsiit',
      turnOffQuestion: 'Auto-refill kiissarneq?',
      turnOff: 'Kiissarneq',
      disable: 'Aalajangi',
      openVerification: 'Verifikatsiunipagina aallasi',
      dismiss: 'Illitigi',
      waiting: 'Verifikatsiunilinkip takkuni…',
      verifyToContinue: 'Verifikatsiuni qaangi qangaadit',
      openPortal: 'Portali aallasi',
      currentPlan: 'Aaju plani',
      scheduled: 'Pipaliartartoq',
      downgrade: 'Nedik aalajangi',
      backToBilling: 'Bilingimipitassut aigginartoq',
      plans: 'Planer',
      noPlans: 'Aaju planer nallak allatigi toqammoortut.',
      tryAgain: 'Uaruk utaq'
    },
    memoryProvider: {
      loadFailed: error => `Memory provider-nerit nallak aallatigut: ${error}`,
      retry: 'Uaruk utaq',
      loading: 'Memory provider-nerit aallatigi...',
      settingsTitle: label => `${label}-nerit`,
      pillSet: label => `${label}-nerit set`,
      pillUnset: label => `${label}-nerit nallak set`,
      fullConfig: 'Aamali config…'
    }
  },
  skills: {
    tabSkills: 'Pikkorissusat',
    tabToolsets: 'Atortut',
    tabHub: 'Hub misissukkit',
    all: 'Tamarmik',
    searchSkills: 'Pikkorissusat ujaruk...',
    searchToolsets: 'Atortut ujaruk...',
    refresh: 'Pikkorissusat nutarterkit',
    refreshing: 'Pikkorissusat nutarterneqarput',
    loading: 'Pisinngortitat ilanngunneqarput...',
    noSkillsTitle: 'Pikkorissusat nassaarineqanngillat',
    noSkillsDesc: 'Ujariarneq annertunerusumik imaluunniit kategoria allamik misilersuk.',
    noToolsetsTitle: 'Atortussat nassaarineqanngillat',
    noToolsetsDesc: 'Ujarneq annertunerusumik misilersuk.',
    noDescription: 'Nassuiaateqanngilaq',
    configured: 'Nalunaarsorneqarsimasoq',
    needsKeys: 'Matuutinik pisariaqartitsivoq',
    visionModelHint:
      'Takusinnaaneq illit model-it tapersersuutaanik nalunaarsuutaanik atuivoq — assilisinnaasumik model tassannga toqqorneqarpoq, mannga provider-imit toqqorneqanngilaq.',
    visionModelLink: 'Takusinnaanermut model Inissini → Modelit-imi toqqarit',
    skillsLoadFailed: 'Pikkorissusat ilanngunneqarsinnaanngillat',
    toolsetsRefreshFailed: 'Suliffiit nutarterneqarsinnaanngillat',
    skillEnabled: 'Piginnaassuseq atorneqarsinnaasoq',
    skillDisabled: 'Piginnaassuseq atorneqarsinnaanngitsoq',
    toolsetEnabled: 'Suliffik atorneqarsinnaasoq',
    toolsetDisabled: 'Suliffik atorneqarsinnaanngitsoq',
    sortMostUsed: 'Atorneqarnerpaat',
    sortMostUsedDesc: '↓ Atorneqarnerpaat',
    sortLeastUsedAsc: '↑ Atorneqarnerunngitsut',
    enableAll: 'Tamarmik atorsinnaaruk',
    disableAll: 'Tamarmik atorunnaaruk',
    disableUnused: 'Atorneqanngitsut atorunnaaruk',
    bulkNoChange: 'Allanngortissagaqanngilaq.',
    provenance: {
      agent: 'Ilinniarneqarsimasoq',
      bundled: 'Ilamgussaq',
      hub: 'Kattuffik'
    },
    changesApplyNewSessions: 'Allannguutit uusimut atuupput.',
    skillUpdated: 'Piginnaassuseq nutarterneqarpoq',
    edit: 'Aaqqissuk',
    archive: 'Allagarsiuk',
    skillArchivedTitle: 'Pissarsiniut toqqorsimasoq',
    skillArchivedMessage: 'openamer curator restore aqqutigalugu utertinneqarsinnaasoq',
    hub: {
      searchPlaceholder: 'Pissarsiniut hub-imi ujarlerit',
      search: 'Ujarlerit',
      searching: 'Ujarlersarpoq...',
      connectingHubs: 'Pissarsiniut hub-inut attaveqartitsisoq...',
      connectedHubs: 'Attaveqarsimasut hub-it:',
      featured: 'Pissarsiniut pingaartut',
      landingHint:
        'Hub-imi ujarlerit, pissarsiniut installersinnaasut tunngaviusumik index-imit, GitHub-imit, inuiaqatigiit pissarsiviinit.',
      noResults: 'Hub-imi pissarsiniut naammattut nassaarineqanngillat.',
      installed: 'Installereqarsimasoq',
      install: 'Installerit',
      installing: 'Installerneqarpoq...',
      uninstall: 'Uninstallerit',
      uninstalling: 'Uninstallerneqarpoq...',
      updateAll: 'Installereqarsimasut nutarterit',
      updating: 'Nutarterneqarpoq...',
      preview: 'Siumut takussutissiaq',
      scan: 'Skannerit',
      scanning: 'Skannerneqarpoq...',
      close: 'Matuuk',
      files: 'Fiilit',
      noReadme: 'Una piginnaassuseq SKILL.md-mik takussutissaanngilaq.',
      trust: {
        builtin: 'Ilersimasoq',
        trusted: 'Akuerineqartoq',
        community: 'Nunaqarfik'
      },
      verdictSafe: 'Eqqissisimaartoq',
      verdictCaution: 'Mianersorneq',
      verdictDangerous: 'Ulorianartoq',
      policyAllow: 'Ilerfissineq akuerineqarpoq',
      policyAsk: 'Ilerfissiiffiaraangavit misissukkit',
      policyBlock: 'Ilerfissineq periaatsimik saperneqarpoq',
      noFindings: 'Sammiviusumik nassaarisanik nassaarneqanngilaq.',
      updateStarted: 'Piginnaassutsit ilerfissimasut nutarterneqarput...',
      actionFailed: 'Piginnaassutsip sunngiffia nangaatissaqanngilaq',
      actionLog: 'Sunngiffiit nalunaarsuut',
      loadFailed: 'Piginnaassutsit hub-i ilerneqanngilaq',
      previewFailed: 'Piginnaassutsip takussutissia nangaatissaqanngilaq',
      scanFailed: 'Sammiviusumik misissuineq nangaatissaqanngilaq',
      searchFailed: 'Hub-imi ujarneq nangaatissaqanngilaq',
      resultCount: (count, ms) => `${count} inerneq${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Piffissaq naavoq: ${sources}`,
      findings: count => `${count} nassaarineqartoq${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} ikkussorneqarpoq...`,
      uninstallStarted: name => `${name} peerneqarpoq...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `Sakkussanik katersat ${enabled}/${total} atulersinneqarput`,
    configureToolset: label => `${label} aaqqissuuguk`,
    toggleToolset: label => `${label} sakkussat ikiguk/qamiguk`,
    appliesToNewSessions: name => `${name} ingerlatsinernut nutaanut atuuppoq.`,
    failedToUpdate: name => `${name} nutarterneqarsinnaanngilaq`,
    sortAlpha: 'A–Z',
    bulkUpdated: count => `Ingerlatsinernut nutaanut ${count} ${count === 1 ? 'item' : 'items'} nutarterneqarpoq.`,
    usageCount: count => `${count}× atorneqartoq`,
    emptyNoneFound: noun => `${noun} nassaarineqanngilaq`,
    emptyNothingMatches: query => `“${query}”-mut naapertuuttunik soqanngilaq.`,
    emptyNoneAvailable: noun => `${noun} suli pissarsiarineqarsinnaanngilaq.`,
    tabPlugins: 'Plugin-it',
    searchPlugins: 'Plugin-it sorsuugut...',
    pluginsCount: n => `${n} pluginit`,
    pluginsEmptyTitle: 'Plugin-it nulleqatut',
    pluginsEmptyDesc: 'Git-repository-mit immiqquutit — agent-plugin-it aqutsisigineqarputillutik aallartut.',
    pluginsNoMatch: 'Sorsuugutit plugin-it nulleqatut',
    pluginsLoadFailed: 'Plugin-it aallartissapput',
    pluginsInstall: 'Ilaaliuk',
    pluginsInstallOk: name => `Plugin "${name}" immiqquut`,
    pluginsInstallFailed: 'Immiqquut aallartinnaiuquut',
    pluginsInstallPlaceholder: 'owner/repo imaluunniit https://github.com/owner/repo',
    pluginsRescan: 'Sorsuugut',
    pluginsRescanFailed: 'Sorsuugut aallartinnaiuquut',
    pluginsStatusDisabled: 'aqutsisigineqanngilaq',
    pluginsStatusEnabled: 'aqutsisigineqaraq',
    pluginsSearchFailed: 'GitHub-mi sorsuugut aallartinnaiuquut',
    pluginsDiscoverAction: query => `GitHub-mi sorsuugut "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repository-it openamer-plugin-imik ilisarnilimmik "${query}"-mut`,
    pluginsDiscoverEmpty: query =>
      `GitHub-mi nulleqatut "${query}" — sorsuugut openamer-plugin topic-it nuarlu sorsuugut GitHub-mi rate limited-ut. Owner/repo immiqquut.`,
    pluginsStatusInactive: 'aqutsisigineqanngilaq',
    pluginsToggleFailed: 'Plugin-it qisuunaaqartut'
  },
  starmap: {
    title: 'Eqqaamasanik graaf',
    close: 'Eqqaamasanik graaf matuk',
    refresh: 'Nutaarsiassaaq',
    memory: 'Eqqaamasat',
    filterAll: 'Tamarmik',
    filterUsed: 'Atorneqarsimasut',
    filterLearned: 'Ilinniarsimasut',
    viewGraph: 'Graaf',
    loadFailed: 'Eqqaamasanik graaf atorsinnaanngilaq',
    loading: 'Uppernarsarneqarpoq…',
    emptyTitle: 'Soorunami ilinniarsimanngilaq',
    emptyDesc: 'OpenAmer suliniutinut piginnaasanik eqqaamasanillu pilersaasarnerani, uani takuneqartarput.',
    share: 'Nunap assia siammaruk',
    shareHint:
      'Kode kopiiruk una siammarniarlugu, imaluunniit ilaanuk uppernarsarniarlugu. Inissisimaffiit kisimik ilaasarpoq, eqqaamasat piginnaasallu allannik ilaasarpallaarpoq.',
    shareTitle: 'Nunap assia ilaanuk / anillugu',
    sharePlaceholder: 'Nunap assiap kode ilaanuk…',
    copy: 'Nunap assiap kode kopiiruk',
    copied: 'Kopiirneqarpoq!',
    importMap: 'Nunap assia ilaanuk',
    importBtn: 'Uppernarsaruk',
    importEmpty: 'Kattiguk kort-kode ilassukkaniuk.',
    importedBadge: 'Kort ilanngutinneqartoq',
    resetToMine: 'Utimuk kortimut',
    subtitle: (nodes, clusters) => `Piginnaasat ${nodes} immikkoortuni ${clusters}`,
    importSuccess: nodes => `Nunap assinga ${nodes} ${nodes === 1 ? 'node' : 'nodes'} imalik aaneqarpoq.`
  },
  agents: {
    close: 'Matuk agentit',
    title: 'Piileruk orpik',
    subtitle: 'Agentit ila ingerlartut suliaat maannakkut turnimut.',
    emptyTitle: 'Agentit ila ingerlartut piungitsut',
    emptyDesc: 'Turn-ip suliaq tunniuppat, agentit ila ingerlarsinnaanerit uunga tillutartarput.',
    running: 'Ingerlartoq',
    failed: 'Ajortoq',
    done: 'Naammattoq',
    streaming: 'Tillutartoq',
    files: 'Fiilit',
    ageNow: 'Maanna',
    moreFiles: count => `+fiilit allat ${count}`,
    delegation: index => `Suliassiineq ${index}`,
    workers: count => `Sulisut ${count}`,
    workersActive: count => `${count} ingerlasut`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} ingerlasut`,
    failedCount: count => `${count} iluatsinngitsut`,
    toolsCount: count => `Sakkut ${count}`,
    filesCount: count => `${count} fiilit`,
    updatedAgo: age => `nutarterneqarpoq ${age}`,
    ageSeconds: seconds => `${seconds} sekundit matuma siorna`,
    ageMinutes: minutes => `${minutes} minutsit matuma siorna`,
    ageHours: hours => `${hours} nalunaaquttap-akunneri matuma siorna`,
    ageDays: days => `${days} ullut matuma siorna`,
    durationSeconds: seconds => `${seconds} sekundit`,
    durationMinutes: (minutes, seconds) => `${minutes} minutsit ${seconds} sekundit`,
    tokens: value => `${value} oqaasertat`
  },
  commandCenter: {
    close: 'Matuk suliniaqqap qaava',
    paletteTitle: 'Suliniaqqap palette',
    back: 'Utimuk',
    searchPlaceholder: 'Ujaruk sessionit, takussutissat suliallu',
    goTo: 'Ingerlaruk',
    goToSession: 'Ingerlaruk sessionimut',
    generatePet: {
      title: 'Uumasumik pilersitsigit',
      placeholder: 'Uumasumik nassuiaagit pilersissaguk…',
      promptHint: 'Nassuiaat allaguk, aamma Enter-tikkuuk isikkut sisamat pilersitsiniarlutit.',
      readyHint: 'Enter-tikkuuk nassuiaannit isikkut sisamat pilersitsiniarlutit.',
      generate: 'Pilersitsigit',
      generating: 'Pilersitsisoq…',
      retry: 'Misilissigit',
      hatch: 'Piareersigit',
      spawning: 'Pilersitsisoq…',
      hatching: 'Uumasuut piareerneqarpoq…',
      hatchingSub: 'Uumassuserneqarpoq…',
      hatched: 'Piareerpoq!',
      hatchComposing: 'Ataqqinnerneqarpoq…',
      hatchSaving: 'Qanittoq…',
      namePlaceholder: 'Uumasuut aqqersiguk',
      staleBackend: 'OpenAmer nutarteruk uumasunik pilersitsiniarlutit.',
      backgroundHint: 'Matuma matuarsinnaavat — OpenAmer nalunaarutigissavaat naammasserpat.',
      slowProviderHint: 'Una arlallit minutsinik sivisussuseqarsinnaavoq.',
      remix: 'Nutaamik sanagu',
      remixConfirmTitle: 'Una isikkoq nutaamik sanaguk?',
      remixConfirmBody:
        'Una aallaqqaataanit atuillugu nutaanik draftinik pilersitsivoq. Minutinik arlalinnik sivisussuseqarsinnaavoq.',
      genericError: 'Pilersineq ajorpoq — misileqqilaarit imaluunniit siunneruut toqqaagit.',
      referenceImageTooLarge: 'Nassuiaat assi annertooq. 16 MB-nit minnerusumik atsigit.',
      referenceImageInvalid:
        'Tamanna nassuiaat assi atuarsinnaanngilaq. PNG, JPG, WebP, imaluunniit GIF misileqqilaarit.',
      adopt: 'Atoruk',
      startOver: 'Aallarteqqilaarit',
      hatchRow: (_state, done, total) => `Sinaakkusiussaq ${done} ${total}-init titartarneqarpoq…`
    },
    branches: 'Ilerfiit',
    commands: 'Nalunaarutit',
    commandCenter: 'Nalunaarutit Qeqqata',
    appearance: 'Isikkoq',
    settings: 'Nalunaarsuutit',
    changeTheme: 'Tema allanngukkit',
    changeColorMode: 'Qalipaat periaatsit allanngukkit…',
    pets: {
      title: 'Uumasut',
      placeholder: 'Uumasunik ujaruk…',
      loading: 'Petdex saqqummersitat ilimiutaaq…',
      error: 'Petdex saqqummersitanut isinngilaq.',
      staleBackend: 'OpenAmer aallartikkit uumasut atorniarlugit — backend pissuseq manna qangaaneruvoq.',
      empty: 'Uumasut naapertuutinngillat.',
      turnOff: 'Qamukkit',
      turnOn: 'Matsikkit',
      installed: 'Ilaqqaarsimasoq',
      generatedTag: 'Pilersimasoq',
      adoptFailed: 'Uumasoq taanna tigusinngilanga.',
      toggleFailed: 'Uumasoq allanngortissinngilanga.',
      noneAvailable: 'Uumasut atorneqarsinnaanngillat — ataani ilaannik toqqaagit ilaaliukkaniarlugit.'
    },
    installTheme: {
      title: 'Tema alliuguk…',
      pageTitle: 'Tema alliuguk',
      placeholder: 'VS Code Marketplace-mi ujaruk...',
      loading: 'Marketplace-mi ujarneq ingerlanneqarpoq...',
      error: 'Marketplace-mik attaveqarsinnaanngilaq.',
      empty: 'Temait tulluartut nassaarneqanngillat.',
      install: 'Alliuguk',
      installing: 'Alliinneqarpoq...',
      installed: 'Alliineqarpoq',
      installs: count => `${count} ikkussinerit`
    },
    settingsFields: 'Inissiissutit immikkoortit',
    mcpServers: 'MCP serverit',
    archivedChats: 'Chatit arkiverneqarsimasut',
    sections: {
      maintenance: 'Piujuartitsineq',
      sessions: 'Sessioonit',
      system: 'Systemi',
      usage: 'Atuineq'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostikki, backup-it, curator, eqqaamassanik paasissutissat',
      sessions: 'Sessionit ujarukit aqutsillugit',
      system: 'Statusi, logit, systemip suliassai',
      usage: 'Tokenit, aki, piginnaasanillu atuineq piffissap ingerlanerani'
    },
    nav: {
      newChat: {
        title: 'Session nutaaq',
        detail: 'Session nutaaq aallartit'
      },
      settings: {
        title: 'Inissitit',
        detail: 'OpenAmer desktop inissisimaa'
      },
      skills: {
        title: 'Piginnaasat',
        detail: 'Piginnaasat, atortut, MCP serverit'
      },
      messaging: {
        title: 'Allatukkiutit',
        detail: 'Telegram, Slack, Discord allanillu inissisimaa'
      },
      artifacts: {
        title: 'Artifaktit',
        detail: 'Sanasimasut takukit'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Sessionit paneeli',
        detail: 'Sessionit ujarukit, pinillugit aqutsillugit'
      },
      system: {
        title: 'Systemip paneeli',
        detail: 'Gateway statusi, logit, aallartikkit/nutarteruk'
      },
      usage: {
        title: 'Atuinernik paneli',
        detail: 'Tokenit, aki, piginnaanerit suliat'
      }
    },
    providerNavigate: 'Ingerlaarit',
    providerSessions: 'Sessionit',
    refresh: 'Nutarterit',
    refreshing: 'Nutarterneq...',
    noResults: 'Inernerit naleqquttut nassaarineqanngillat.',
    pinSession: 'Sessioni pinniguk',
    unpinSession: 'Sessioni pinngitsoortiguk',
    exportSession: 'Sessioni nuussiguk',
    deleteSession: 'Sessioni piiruk',
    noSessions: 'Sessionit suli nassaartoqanngillat.',
    gatewayRunning: 'Allakkat ingerlanneqartarfik ingerlartuq',
    gatewayStopped: 'Allakkat ingerlanneqartarfik unitsimasoq',
    restartGateway: 'Ingerlanneqartarfik aallarteruk',
    gatewayRestartFailed: 'Ingerlanneqartarfik aallarterneq ajorpoq.',
    updateOpenAmer: 'OpenAmer nutarteruk',
    actionRunning: 'ingerlartuq',
    actionDone: 'naammassivoq',
    actionFailed: 'pissarsimanngilaq',
    actionStartedWaiting: 'Iliuuseq aallarteqqammerpoq, statusimut utaqqivoq...',
    loadingStatus: 'Statusi ilisassaanneqarpoq...',
    recentLogs: 'Logit kingulliit',
    noLogs: 'Logit ilisassaanneqarsimanngillat.',
    statSessions: 'Sessioneerit',
    statApiCalls: 'API saaffiginninnerit',
    statTokens: 'Tokenit iserartut/anisartut',
    statCost: 'Akissarsiat naliliisat',
    loadingUsage: 'Atuinneq ilisassaanneqarpoq...',
    retry: 'Misuussigit',
    dailyTokens: 'Ullup tokenit',
    input: 'Iserneq',
    output: 'Anisoq',
    noDailyActivity: 'Ulluup suliniuteqanngilaq.',
    topModels: 'Modulit qulliit',
    noModelUsage: 'Modulit atorneqarsimanngillat.',
    topSkills: 'Piginnaassutsit qulliit',
    noSkillActivity: 'Piginnaassutsit suliniuteqanngillat.',
    logFile: 'Log-fiili',
    logLevel: 'Tasoq',
    maintenance: {
      curatorNeverRan: 'Ingerlanneqanngilaq',
      pause: 'Nangarneq',
      resume: 'Ingerlateqqinneq',
      runNow: 'Massakkut ingerlagit',
      memoryData: 'Eqqaamasat paasissutissat',
      memoryDataDesc: 'Eqqaamasat fiilat nammineq atuuttut atuarnermut tamarmut ilanngunneqartarput',
      builtinMemory: 'nammineq atuuttoq',
      memoryFile: 'Agentip eqqaamasai (MEMORY.md)',
      userFile: 'Atuisup profilii (USER.md)',
      empty: 'imaqanngilaq',
      resetMemory: 'Eqqaamasat nulleqqiguk',
      resetUser: 'Profil nulleqqiguk',
      resetAll: 'Marruk nulleqqiguk',
      resetFailed: 'Eqqaamasat nulleqqinneq iluatsinngilaq',
      running: 'Ingerlanneqarpoq...',
      viewLog: 'Iliuuserit nalunaarsui',
      runOps: 'Diagnostik',
      doctor: 'Doctor aallartiguk',
      doctorDesc: 'Install-imik, config-imik aamma providers-imik peqqissusaa misissukkit',
      securityAudit: 'Illersuutinik misissuineq',
      securityAuditDesc: 'Config aamma piginnaassutsit misissukkit riskilinnik indstillinginik',
      backup: 'Backup pilersiguk',
      backupDesc: 'Zip-iguk konfigurationi, eqqaamasat, piginnaassutsit aamma sessionit',
      debugShare: 'Debug-imik tunniussineq',
      debugShareDesc:
        'Uppload-iguk rapporti redacted + logit, linkit tunniussinnaasut pisit (6h qaangiukkaangat nammineq peerniqassaaq)',
      debugShareRunning: 'Debug-rapporti uppload-erneqarpoq...',
      debugShareLinks: 'Linkit tunniussineq',
      debugShareFailed: 'Debug-imik tunniussineq iluarsimanngilaq',
      copyLink: 'Link kopieriguk',
      linkCopied: 'Link kopierneqarpoq',
      curator: 'Piginnaassutsit aqutsisoq',
      curatorDesc: 'Tungaanilt misissuineq, agent-imit pilersitai piginnaassutsit utoqqaat arkiivigarpai',
      curatorPaused: 'Unitsinneqarpoq',
      curatorActive: 'Ingerlasoq',
      curatorDisabled: 'Atorunnaarsinneqarpoq',
      curatorLastRun: when => `Kingullermik ingerlanneqarpoq ${when}`,
      memoryProvider: name => `Pilersuisoq atuuttoq: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} peerneqassava? Tamanna utertinneqarsinnaanngilaq.`,
      resetDone: files => `${files} peerneqarpoq.`,
      actionStarted: name => `${name} aallartippoq — nalunaarsuiffik malinnaavigineqarpoq...`,
      actionFailed: name => `${name} aallartissinnaanngilaq`
    },
    logSearchPlaceholder: 'Filtrer log-linjer...',
    startInBranch: branch => `${branch}-mi oqaloqatigiinneq nutaaq`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Ingerlatsinerit atuuttut ${count}`,
    days: count => `${count} ull.`,
    actualCost: cost => `piviusoq ${cost}`,
    noUsage: period => `Ulluni kingullerni ${period}-ni atorneqanngilaq.`,
    actions: count => `iliuutsit ${count}`
  },
  messaging: {
    search: 'Nalunaarasuutinik ujarneq...',
    loading: 'Nalunaarasuutit platformit ilalerneqarput...',
    loadFailed: 'Nalunaarasuutit platformit ilalerneqarnissaat iluatsinngilaq',
    states: {
      connected: 'Attaveqarpoq',
      connecting: 'Attaveqatiginniniartoq',
      disabled: 'Atorunnaarsimasoq',
      fatal: 'Kukkuneq',
      gateway_stopped: 'Nalunaarsuutinut isertarfik unitsimasoq',
      not_configured: 'Naliliiffik pisariaqarpoq',
      pending_restart: 'Aallarteqqinnissaq pisariaqarpoq',
      retrying: 'Misisuiniartoq',
      startup_failed: 'Aallartinneq kukkunerpoq'
    },
    unknown: 'Ilisimaneqanngitsoq',
    hintPendingRestart: 'Nalunaarsuutinut isertarfik statusbar-imiit aallarteqqikkit, allannguut una atuutissammat.',
    hintGatewayStopped: 'Nalunaarsuutinut isertarfik statusbar-imiit aallartikkit, attaveqatiginnissammat.',
    credentialsSet: 'Uppernarsaatit aalajangersimapput',
    needsSetup: 'Naliliiffik pisariaqarpoq',
    gatewayStopped: 'Nalunaarsuutinut isertarfik unitsimasoq',
    getCredentials: 'Uppernarsaatit pisariuk',
    openSetupGuide: 'Naliliiffimmut kikkussaat ammuk',
    required: 'Pisariaqarpoq',
    recommended: 'Inassutigineqarpoq',
    noTokenNeeded:
      'Platformi una token pisariaqanngilaq. Naliliiffimmut kikkussaat quleriittoq atoruk, kingorna ataani atorsinnaallugu.',
    enabled: 'Atorneqarsimasoq',
    disabled: 'Atorunnaarsimasoq',
    unsavedChanges: 'Allannguutit toqqorneqanngitsut',
    saving: 'Toqqorsarpoq...',
    saveChanges: 'Allannguutit toqqorlugit',
    saved: 'Toqqorneqarsimasoq',
    replaceValue: 'Massakkut nalagaaq allanngortiguk',
    openDocs: 'Dokumentit ammukkit',
    restartToApply: 'Allannguut manna gateway aallartereernerat kingorna atuutilersarpoq.',
    restartToReconnect: 'Isissutissat nutaat gateway aallartereernerat kingorna atuutilersarput.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Botip tokeni',
        help: 'Bot-imik @BotFather-mit pinngortitsigit, kingorna tokeni qunuguk.',
        placeholder: 'Telegram bot tokeni qunuguk'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Telegram atuisut ID-t akuersissutigineqarsimasut',
        help: 'Inassutigineqarpoq. @userinfobot-mit ID-t kisitsisat komma-mik avinneqarsimasut. Tamanna piunngippat, kikkut tamarmik botinnut DM-imik nassiussinnaapput.'
      },
      TELEGRAM_PROXY: {
        label: 'Proxy-mut URL',
        help: 'Nettini Telegram-imik killilersimasuni kisimi pisariaqarpoq.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Botip tokeni',
        help: 'Discord Developer Portal-mi application-imik pinngortitsigit, bot-imik ilanngukkit, kingorna tokeni qunuguk.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Discord atuisut ID-t akuersissutigineqarsimasut',
        help: 'Inassutigineqarpoq. Discord atuisut ID-t komma-mik avinneqarsimasut.'
      },
      SLACK_APP_TOKEN: {
        help: 'Atoruk app-niveau-mi tokeni Socket Mode-mut pisariaqartinneqartoq.',
        placeholder: 'Slack app-tokeni ikkuguk',
        label: 'Slack app-im tokeni'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Slack atuisut ID-it akuersissutigineqartut',
        help: 'Inassutigineqartoq. Slack user-ID-it komma-mik avissimasut.'
      },
      MATTERMOST_URL: {
        label: 'Serverip URL-a',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot-tokeni'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Atuisut ID-it akuersissutigineqartut',
        help: 'Inassutigineqartoq. Mattermost user-ID-it komma-mik avissimasut.'
      },
      MATRIX_HOMESERVER: {
        label: 'Homeserverip URL-a',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Iserfissaq-tokeni'
      },
      MATRIX_USER_ID: {
        label: 'Bot-atuisup ID-a',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Matrix atuisut ID-it akuersissutigineqartut',
        help: 'Inassutigineqartoq. Atuisut ID-it komma-mik avissimasut @user:server-imi format-imi.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal-bridgep URL-a',
        placeholder: 'http://127.0.0.1:8080',
        help: 'signal-cli REST-bridgep URL-a atuutilersartoq.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefonnummer',
        help: 'Signal-cli bridge-ikkut nalunaarsukkat nummari.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Kiisamip ilusaa',
        help: 'siulleq, tamarmik, imaluunniit qivittoq.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Discord atuisut tamarmik akuerineqarput',
        help: 'Pilersaanermi kisimi. Taamaappat, tamarmik bot-imut DM-iliisinnaapput akuersissutit allattorsimaffimmiit ilmanngitsumik.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Angerlarsimaffik kanalip ID-a',
        help: 'Kanal bot-ip allakkat nammineerluni nassiussartai (cron anngaasia, eqqaassutit).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Angerlarsimaffik kanalip atsia',
        help: 'Angerlarsimaffik kanalimut ateq takutinneqartoq loginit statinillu nalunaarsuutini.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'iMessage atuisut tamarmik akuerineqarput',
        help: 'Taamaappat, BlueBubbles akuerissutit allattorsimaffiat atorunnaarsinneqarpoq.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Mattermost atuisut tamarmik akuerineqarput'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Angerlarsimaffik kanali'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'QQ atuisut tamarmik akuerineqarput'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ angerlarsimaffik kanali',
        help: 'Kanal imaluunniit gruppi nalinginnaasoq cron nassiussinermut.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ angerlarsimaffik kanalip atsia'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack bot-im tokeni',
        help: 'Slack app-ikka qinngorneqarnerata kingorna, bot-im tokeni OAuth & Permissions-miit atukkit.',
        placeholder: 'Slack bot-im tokeni ikkutiguk'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Signal atuisut akuerineqarsimasut',
        help: 'Anbefalelsesværdig. Signal-ip ilisarnaatit komma-mik avillugit.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp bridge atorsaavak',
        help: 'Toggle-mit nedenfor-imik nammineq allassimavoq. Atorunnaarsiguk kisianni nalussukkaangavit pisariaqartinneqarnera.'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'WhatsApp atuisut akuerineqarsimasut',
        help: "Anbefalelsesværdig. Telefonnummerit imaluunniit WhatsApp-ID'er komma-mik avillugit."
      },
      WHATSAPP_MODE: {
        label: 'Ikaartarfiup periaasia'
      }
    },
    advanced: count => `Annertunerusut (${count})`,
    clearField: key => `${key} piiguk`,
    enableAria: name => `${name} atuutilersiguk`,
    disableAria: name => `${name} atuukkunnaarsiguk`,
    platformEnabled: name => `${name} atuutilerpoq`,
    platformDisabled: name => `${name} atuukkunnaarpoq`,
    setupSaved: name => `${name}-p inissititernera toqqorneqarpoq`,
    keyCleared: key => `${key} peerneqarpoq`,
    setupUpdated: name => `${name}-p inissititernera nutarterneqarpoq.`,
    failedUpdate: name => `${name}-p nutarternissaa iluatsinngilaq`,
    failedSave: name => `${name}-p toqqornissaa iluatsinngilaq`,
    failedClear: key => `${key}-p peernissaa iluatsinngilaq`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Webhooks ujaruk...',
    loading: 'Webhooks iluarsaapput...',
    loadFailed: 'Webhooks iluarsaatinngillat',
    hint: 'Subscription allannguutit hot-reload-imik pisarput receiver atuuttoq qaangiuppat. Subscription atorunnaarsimasut incoming event-it akiorneqarput.',
    empty: 'Webhook subscription-it suli kanngussaqanngillat.',
    disabledTitle: 'Webhook receiver atorunnaarsimavoq',
    disabledBody:
      'Webhooks namminneq gateway platform-mik atuupput. HTTP event-it tikiuttut akueriniarlugit uani atorsaavigit; chat channel-it pisariaqarput subscription Telegram, Discord, Slack imaluunniit allamut channel-imut nassiuppat.',
    enable: 'Webhooks atorsaavak',
    enabling: 'Atorsaavak...',
    enableRow: 'Atorsaavak',
    disableRow: 'Atorunnaarsiguk',
    delete: 'Piiaruk',
    deleting: 'Peersinneqarpoq...',
    deleted: 'Webhook peersinneqarpoq',
    deleteTitle: 'Webhook peersiguk',
    deleteDescPrefix: 'Una naggatigisumik peersissaaq',
    deleteDescSuffix: '. Una utoqqaassissinnaanngilaq.',
    newSubscription: 'Nalunaarsuut nutaaq',
    restarting: 'Gateway aqqusaartoq...',
    restartNeeded:
      'Webhooks atorunneqarsimapput, kisianni gateway aqqusarneqartariaqarpoq, receiver online-ngorniassammat.',
    restartGateway: 'Gateway aqqusaruk',
    restartingGateway: 'Aqqusaartoq...',
    enabledRestarting: 'Webhooks atorunneqarsimapput; gateway aqqusaartoq...',
    all: '(tamarmik)',
    deliverOnly: 'nassiutiguk kisimi',
    createdTitle: 'Nalunaarsuut pilersinneqarpoq',
    createdSecretHint: 'Secret ilassiguk maanna — ataasiarluni takutinneqarpoq.',
    secretOnce: 'Secret (ataasiarluni takutinneqartoq)',
    done: 'Naammattoq',
    fieldName: 'Ateq',
    fieldNamePlaceholder: 'ass. github-push',
    fieldDescription: 'Nassuiaat',
    fieldDescriptionPlaceholder: 'Una webhook-ip suna suliarai (piumasagaluartumik)',
    fieldEvents: 'Pisut',
    fieldEventsPlaceholder: 'kommamik immikkoortillugit, tamaasa piumaguit manngertinnavigit',
    fieldSkills: 'Piginnaassutsit',
    fieldSkillsPlaceholder: 'piginnaassutsit aqqinik kommamik immikkoortillugit (piumasagaluartumik)',
    fieldDeliver: 'Tunniussisarfik',
    fieldDeliverOnly: 'Payload-imik kisimik tunniussigit',
    fieldPrompt: 'Prompti',
    fieldPromptPlaceholder: 'Webhook-ip suliaqarnerani agent-imut nassuiaat (piumasagaluartumik)',
    nameRequired: 'Ateq pisariaqarpoq',
    create: 'Pilersiguk',
    creating: 'Pilersigaalluni...',
    created: 'Pilersimasoq',
    copy: 'Kopii',
    deliverOptions: {
      log: 'Logi',
      github_comment: 'GitHub oqaaseqaat',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-maili'
    },
    subscriptions: (count: number) => `Pisartakkat (${count})`,
    enabled: (name: string) => `Atulersitaq: "${name}"`,
    disabled: (name: string) => `Atorunnaarsitaq: "${name}"`,
    deleteFailed: (name: string) => `"${name}" peerneqarsinnaanngilaq`,
    toggleFailed: (name: string) => `"${name}" nutarterneqarsinnaanngilaq`,
    restartFailed: (detail: string) => `Iserfiup aallarteqqinnissaa iluatsinngilaq${detail}`,
    webhookUrl: 'Nittartakkap kalerrisaarutaata URL-ia',
    createFailed: (detail: string) => `Pilersitsineq iluatsinngilaq: ${detail}`
  },
  profiles: {
    close: 'Profilat matukkit',
    nameHint:
      'Allakkat naqinnertut, kisitsit, hyphenit aamma underscoret. Aallartissaaq allakkap imaluunniit kisitsip.',
    title: 'Profilat',
    search: 'Profilat ujaruk...',
    loading: 'Profilat ilaaliartut...',
    newProfile: 'Profil nutaaq',
    allProfiles: 'Profilat tamarmik',
    showAllProfiles: 'Profilat tamarmik takukkit',
    manageProfiles: 'Profilat aqunneq…',
    color: 'Qalipaat…',
    autoColor: 'Nammineq',
    noProfiles: 'Profilat suli peqanngillat.',
    selectPrompt: 'Profil toqqakkit paasissutissai takugit.',
    refresh: 'Profilat nutarterkik',
    refreshing: 'Profilat nutarterneqarput',
    default: 'nalinginnaasoq',
    defaultBadge: 'Nalinginnaasoq',
    rename: 'Atilissiuk',
    renameMenu: 'Taaguutaa allanngortiguk…',
    editSoul: 'SOUL.md aaqqiguk…',
    copySetup: 'Nalunaarsuut assiguk',
    copying: 'Assigaaq...',
    modelLabel: 'Modeli',
    skillsLabel: 'Piginnaasat',
    notSet: 'Toqqarneqanngilaq',
    soulDesc: 'Systemimut oqariartuutit aamma personamut oqariartuutit profilit manna iluani ilanngussimasut.',
    soulOptional: 'Piumasaqanngitsoq',
    soulPlaceholderCloned: 'Klonerneqarsimasoq',
    soulPlaceholderEmpty: 'Immeq',
    unsavedChanges: 'Allannguutit toqqorneqanngitsut',
    loadingSoul: 'SOUL.md ilaaliartoq...',
    emptySoul: 'SOUL.md immeq — persona allaaserlugu aallarniuk...',
    saving: 'Toqqortaaq...',
    saveSoul: 'SOUL.md toqqoruk',
    deleteTitle: 'Profil peerniarpat?',
    deleteDescPrefix: 'Una peerniassaaq',
    deleteDescMid: 'aammalu taassuma',
    deleteDescSuffix: 'katalogia peerniassaaq. Taanna eqqornissaqanngilaq.',
    deleting: 'Peerneqarpoq...',
    createDesc: 'Profilit nammineq OpenAmer avatangiisit: konfigurationi, piginnaasat, SOUL.md immikkut.',
    nameLabel: 'Ateq',
    cloneFrom: 'Aajuguk ...-mit',
    cloneFromNone: 'Nakkarneqanngitsoq (manngertoq)',
    cloneFromDesc: 'Konfigurationi, piginnaasat, SOUL.md toqqakkanit profilit aallaaviusunit aajugai.',
    cloneFromDefault: 'Aajuguk nalinginnaasumit',
    cloneFromDefaultDesc: 'Konfigurationi, piginnaasat, SOUL.md profilivit nalinginnaasumit aajugai.',
    nameRequired: 'Ateq pineqarpoq.',
    creating: 'Pilersaarneq...',
    createAction: 'Profil pilersiguk',
    renameTitle: 'Profil taaguutissiuk',
    renameDescPrefix: 'Taaguutissiineq profiup mappiani wrapper-skriptit nutarterai',
    renameDescSuffix: '.',
    newNameLabel: 'Ateq nutaaq',
    renaming: 'Taaguutissiineq...',
    created: 'Profil pilersinneqarpoq',
    renamed: 'Profil taaguutissinneqarpoq',
    deleted: 'Profil peerneqarpoq',
    setupCopied: 'Setup-kommando aajugaqarpoq',
    soulSaved: 'SOUL.md toqqorneqarsimavoq',
    failedLoad: 'Profilit atuarsinnaanngillat',
    failedDelete: 'Profilik piiaasinnaanngilaq',
    failedCopy: 'Setup-kommando nuupisinnaanngilaq',
    failedLoadSoul: 'SOUL.md atuarsinnaanngilaq',
    failedSaveSoul: 'SOUL.md toqqorsinnaanngilaq',
    failedCreate: 'Profilik pilersitsisinnaanngilaq',
    failedRename: 'Profilik taaguutisinnaanngilaq',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `${name}-mut nuugit`,
    actionsFor: name => `${name}-mut iliuutsit`,
    colorFor: name => `${name}-p qalipaataa`,
    setColor: color => `Qalipaat ${color} toqqaruk`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'Avatangiisit',
    soulPlaceholder: mode => `Profilimut uunga aaqqissuussamut ilitsersuut / kinaassuseq.
${mode}-p nalinginnaasumik inissitaa atorumallugu imaqartinnagu qimallugu.`,
    invalidName: hint => `Ateq atuussinnaanngilaq. ${hint}`
  },
  cron: {
    close: 'Cron matugit',
    title: 'Suliat nalilersorneqarsimasut',
    search: 'Cron-sulianik ujarlerit...',
    loading: 'Cron-suliat atuartinneqarput...',
    states: {
      enabled: 'atorneqarsimavoq',
      scheduled: 'nalilersorneqarsimavoq',
      running: 'ingerlarsimavoq',
      paused: 'unitsitsimavoq',
      disabled: 'atorneqanngilaq',
      error: 'ajortoq',
      completed: 'naammassineqarsimavoq'
    },
    deliveryLabels: {
      local: 'Desktop una',
      email: 'E-mail',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Ullut tamaasa',
      weekdays: 'Ataasinngornermit tallimanngornermut',
      weekly: 'Sapaatip akunnera tamaasa',
      monthly: 'Qaammatit tamaasa',
      hourly: 'Nalunaaquttap akunneri tamaasa',
      'every-15-minutes': 'Minutit 15-it tamaasa',
      custom: 'Nammineq'
    },
    scheduleHints: {
      daily: 'Ullut tamaasa 9:00',
      weekdays: 'Ataasinngornermit tallimanngornermut 9:00',
      weekly: 'Ataasinngorneq tamaasa 9:00',
      monthly: 'Qaammatit tamaasa ulluisa siulleq 9:00',
      hourly: 'Nalunaaquttap akunneri tamaasa aallartinnerini',
      'every-15-minutes': 'Minutit 15-it tamaasa',
      custom: 'Cron-mik allanneq imaluunniit inuit oqaasii'
    },
    days: {
      '0': 'Sapaat',
      '1': 'Ataasinngorneq',
      '2': 'Marlunngorneq',
      '3': 'Pingasunngorneq',
      '4': 'Sisamanngorneq',
      '5': 'Tallimanngorneq',
      '6': 'Arfininngorneq',
      '7': 'Sapaat'
    },
    topOfHour: 'Nal. 00:00-mi',
    newCron: 'Cron nutaaq',
    emptyDescNew:
      'Prompt-imik cron-expression-imut ingerlanneqassasoq nalilersuk. OpenAmer-ip ingerlanneqassaaq aamma inernik toqqakkatit sumiittussaanut tunniussaaq.',
    emptyDescSearch: 'Ujarnermik annertunerusumik misilersuk.',
    emptyTitleNew: 'Suli nalilerneqarsimasoqanngilaq',
    emptyTitleSearch: 'Nassaarineqanngilaq',
    last: 'Kingulleq:',
    next: 'Tulliuttoq:',
    noRuns: 'Suli ingerlanneqanngilaq',
    manage: 'Aqutsineq',
    showRuns: 'Ingerlanneqarsimasut takukkit',
    hideRuns: 'Ingerlanneqarsimasut nuugukkit',
    runHistory: 'Ingerlanneqarnermik oqaluttuat',
    actionsTitle: 'Cron-suliap ingerlatsineri',
    resume: 'Cron aallartikkit',
    pause: 'Cron unissakkit',
    resumeTitle: 'Aallartikkit',
    pauseTitle: 'Unissakkit',
    triggerNow: 'Massakkut pisillit',
    edit: 'Cron allanngortit',
    deleteTitle: 'Cron suliaq piiarit?',
    deleteDescPrefix: 'Una piiarsassaaq',
    deleteDescSuffix: 'nangippallaarluni. Massakkut unitsissaaq.',
    deleting: 'Piiarneqarpoq...',
    resumed: 'Cron aallartinneqarpoq',
    paused: 'Cron unissinneqarpoq',
    triggered: 'Cron pisillissinneqarpoq',
    deleted: 'Cron piiarneqarpoq',
    created: 'Cron pilersinneqarpoq',
    updated: 'Cron allanngortinneqarpoq',
    failedLoad: 'Cron suliat ilaaliineq ajortorsimavoq',
    failedUpdate: 'Cron suliaq allanngortinneq ajortorsimavoq',
    failedTrigger: 'Cron suliaq pisillissinneq ajortorsimavoq',
    failedDelete: 'Cron suliaq piiarneq ajortorsimavoq',
    scheduleRequired: 'Pilersaarut piumasaqaatariaqarpoq.',
    scriptOnlyEditHint: 'Skriptinik kisimik suliaq (AI-p nassuiaataanngilaq). Suliap id:',
    saveChanges: 'Allannguutit toqqoruk',
    createAction: 'cron pilersoruk',
    tabs: {
      jobs: 'Suliat',
      blueprints: 'Pilersaarutit'
    },
    blueprints: {
      tab: 'Pilersaarutit',
      startFrom: 'Aallartiffik',
      custom: 'Nammineq',
      subtitle: 'Automatikit piareersimasut',
      dialogDesc: 'Nassuiaatit ileriuk, aammalu pilersaruk.',
      scheduleIt: 'Pilersaruk',
      scheduling: 'Pilersarneqarpoq...',
      scheduled: 'Pilersaarut pilersarneqarpoq',
      loading: 'Pilersaarutit piareersarneqarput...',
      failedLoad: 'Pilersaarutit piareersarneqarsinnaanngillat',
      emptyTitle: 'Pilersaarutit atorsinnaasut nassaartoqanngillat',
      emptyDesc: 'Automatikit pilersaarutit atorsinnaasut backendimi matumani nassaartoqanngillat.'
    },
    failedSave: 'Cron-suliaq toqqortinneqarsinnaanngilaq',
    editTitle: 'Cron-suliaq allanngortiguk',
    createTitle: 'Cron-suliaq nutaaq',
    editDesc:
      'Pilersaarut, apersuut imaluunniit nassiussivik nutarteruk. Allannguutit tulliuttoq ingerlanneqarnerani atuupput.',
    createDesc:
      "Apersuut namminersorlugu ingerlanneqassasoq pilersaaruk. Cron-mik allakkat imaluunniit '15 minutit tamassa' assingusumik oqaaseq atuk.",
    nameLabel: 'Ati',
    namePlaceholder: 'Ullaakkut nalunaarut',
    promptLabel: 'Apersuut',
    promptPlaceholder:
      'Slack-kkut oqariartuutit atuarneqanngitsut naatsumik nassuiaatigikkit, e-mailikkullu tallimat qulaat nassiugit...',
    frequencyLabel: 'Pisoqarneq',
    deliverLabel: 'Nassiussivik',
    deliverNeedsHomeChannel: 'Angerlarfimmik kanal aallaqqaammut toqqaruk',
    modelLabel: 'Modeli',
    modelDefault: 'Nalinginnaasoq (nunarsuarmi modeli)',
    customScheduleLabel: 'Pilersaarut nammineq',
    customPlaceholder: '0 9 * * * imaluunniit ullut tallimat 9-ikkut',
    customHint:
      "Cron-mik allakkat, imaluunniit oqaatsit assingusut: 'nalunaaquttap tamassa', 'ullut tallimat 9-ikkut'.",
    optional: 'Piumasaqanngilaq',
    promptRequired: 'Apersuut piumasaqaat.',
    promptScheduleRequired: 'Apersuut pilersaarullu piumasaqaat.',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `ulloq ${value}`,
    everyDayAt: time => `Ullut tamaasa nal. ${time}`,
    weekdaysAt: time => `Ulluni suliffiusuni nal. ${time}`,
    everyDayOfWeekAt: (day, time) => `${day} tamaasa nal. ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Qaammatit tamaasa ulloq ${dayOfMonth} nal. ${time}`,
    everyHourAt: minute => `Nal. akunneri tamaasa :${minute}`,
    actionsFor: title => `${title}-mut iliuutsit`
  },
  artifacts: {
    search: 'Artefaktit ujarlugit...',
    refresh: 'Artefaktit nutarteruk',
    refreshing: 'Artefaktit nutarterneqarput',
    indexing: 'Sessioonip kingulliup artefaktai indekserneqarput',
    tabAll: 'Tamarmik',
    tabImages: 'Assit',
    tabFiles: 'Fiilit',
    tabLinks: 'Linkit',
    noArtifactsTitle: 'Artefaktit nassaarneqanngillat',
    noArtifactsDesc:
      'Assit pilersinneqartut aamma fiilit anngerniartinneqartut uvani takuneqassapput sessioonit pilersinneranni.',
    failedLoad: 'Artefaktit ilaaliinneq eqquunneqanngilaq',
    openFailed: 'Amatinneq eqquunneqanngilaq',
    itemsImage: 'assit',
    itemsLink: 'linkit',
    itemsFile: 'fiilit',
    itemsGeneric: 'pissarsiat',
    zero: '0',
    colTitleLink: 'Linkip taaguutaa',
    colTitleFile: 'Ateq',
    colTitleDefault: 'Taaguut / Ateq',
    colLocationLink: 'URL',
    colLocationFile: 'Aqqut',
    colLocationDefault: 'Sumiiffik',
    colSession: 'Sessioon',
    kindImage: 'Assi',
    kindFile: 'Fiili',
    kindLink: 'Linki',
    chat: 'Oqaloqatigiineq',
    copyUrl: 'URL kopiigeruk',
    copyPath: 'Sumiiffik kopiigeruk',
    rangeOf: (start, end, total) => `${start}-${end} ${total}-nit`,
    goToPage: (itemLabel, page) => `${itemLabel}-mi quppernermut ${page}-mut nuugit`
  },
  sidebar: {
    nav: {
      'new-session': 'Sessioon nutaaq',
      skills: 'Piginnaasat',
      messaging: 'Nalunaarsuineq',
      artifacts: 'Sanaartugaat'
    },
    searchAria: 'Sessioonit ujaruk',
    searchPlaceholder: 'Sessioonit ujaruk…',
    clearSearch: 'Ujarneq peerniaruk',
    results: 'Inernerit',
    pinned: 'Karsinneqarsimasut',
    sessions: 'Sessioonit',
    cronJobs: 'Cron suliniutit',
    groupAriaGrouped: 'Sessioonit nalunaarsuut ataatsimut takutikkit',
    groupAriaUngrouped: 'Sessioonit sulisarfiit malillugit immiussuineq',
    showProjects: 'Suliniutit takutikkit',
    showSessions: 'Sessioonit takutikkit',
    groupTitleGrouped: 'Sessioonit immiussunngikkit',
    groupTitleUngrouped: 'Sulisarfiit malillugit immiussuineq',
    allPinned: 'Mannami tamarmik pinneqarsimapput. Oqallut pinngoruk kingullerni takutissaguk.',
    shiftClickHint: 'Oqallut Shift-klikkit pinniarlugu',
    noWorkspace: 'Sulisarfik qanngilaq',
    noProject: 'Suliniut qanngilaq',
    projectEmpty: 'Sessioonit suli qanngillat',
    noSessions: 'Sessioonit suli qanngillat',
    projects: {
      sectionLabel: 'Suliniutit',
      newButton: 'Suliniut nutaaq',
      createTitle: 'Suliniut nutaaq',
      createDesc: 'Sulisarfik taaguuk, mappit ataaseq imaluunniit amerlanerit ilanngullugit.',
      renameTitle: 'Suliniut taagoruk',
      addFolderTitle: 'Mappi ilannguk',
      namePlaceholder: 'ass. Skunkworks',
      foldersLabel: 'Mappit',
      ideaLabel: 'Isuma',
      ideaPlaceholder: 'Una suliniut suna pillugu? (IDEA.md-mut toqqorneqarpoq)',
      ideaGenerate: 'Isumassarsiaq pilersiguk',
      ideaGenerating: 'Pilersaasarpoq…',
      ideaShuffle: 'Templatit mingutsitsikkit',
      noFolders: 'Mappit ilanngunneqarsimanngillat.',
      addFolder: 'Mappi ilannguk',
      primaryBadge: 'tunngaviusoq',
      removeFolder: 'Peeruk',
      create: 'Pilersiguk',
      menu: 'Suliniummut ingerlatsinerit',
      menuRename: 'Aqqa allanngortiguk',
      menuAppearance: 'Isikkoq',
      noColor: 'Qalipaatteqanngilaq',
      menuAddFolder: 'Mappi ilannguk',
      menuSetActive: 'Aktiiviusoq aalajangiguk',
      menuDelete: 'Piiarit',
      reveal: 'Mappimi takutikkit',
      copyPath: 'Aqqut kopeeriguk',
      removeFromSidebar: 'Sivimmiit takussanngitseq',
      createFailed: 'Suliniummik pilersinneqarsinnaanngilaq',
      staleBackend:
        'OpenAmer backend nutarteruk suliniutinik sanalerniarlugu — backend-it tamanna desktop-app-iminit utoqqaaneruvoq (Innstillinger → Nutarterineq → Backend).',
      deleteConfirm:
        'Tamanna OpenAmer-imit suliniut toqqorsimasoq piiarpaa. Fiilit, git-repo-t, worktree-t allanngortinneqanngillat.',
      startWork: 'Worktree nutaaq',
      newWorktreeTitle: 'Worktree nutaaq',
      newWorktreeDesc: 'Branch taassuma worktree-mut taaguuk.',
      branchPlaceholder: 'soorlu my-feature',
      baseBranchPlaceholder: 'Branch-inik ujarlerit…',
      baseBranchNone: 'Branch-it nassaarneqanngillat',
      startWorkFailed: 'Worktree-mik sananngisaanngilaq',
      convertBranch: 'Branch-imik allanngortit…',
      convertBranchTitle: 'Branch-imik allanngortit',
      convertBranchDesc:
        'Branch-it checked-out ammullugit, imaluunniit worktree-mik branch-imut atuisinnaasumut sanalugit.',
      convertBranchPlaceholder: 'Branch-inik ujarlerit…',
      convertBranchInstead: 'Branch-imik pioreersumik allanngortit',
      branchOpenExisting: 'ammuk',
      branchSwitchHome: 'home-mut allanngortit',
      branchCreateWorktree: 'worktree nutaaq',
      branchesLoading: 'Branch-it ilaaliarneqarput…',
      noBranches: 'Branch-it nassaarneqanngillat',
      removeWorktree: 'Worktree piiaruk',
      removeWorktreeFailed: 'Worktree-removerneq naammassineqanngilaq (allannguutit commit-erneqanngitsut?)',
      removeWorktreeConfirm:
        'Git-imiit peeqqiguk (worktree-mappi nungutippaa; sioraq qimappoq), imaluunniit sidebar-imiit lane toqqortillugu worktree diskimi qimallugu.',
      removeWorktreeDirty:
        'Worktree tamanna allannguuteqarpoq commit-erneqanngitsumik. Force-removerlugu (allannguutit taakku peerneqassapput), imaluunniit lane toqqortillugu diskimi qimallugu.',
      forceRemove: 'Force-removerlugu',
      back: 'Suliniutit tamarmik',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `${label} ammaruk`,
      reorder: label => `${label} tulleriiaaqqiguk`,
      toggle: label => `${label}-mi ingerlatsinerit takukkit/toqqukkit`
    },
    loading: 'Ilannguppoq…',
    loadMore: 'Allat ilanngussigit',
    row: {
      pin: 'Nittartiguk',
      unpin: 'Nittartigunngit',
      copyId: 'ID kopiiguk',
      export: 'Nassiutiguk',
      branchFrom: 'Sioraq',
      rename: 'Aqqinik allanngortit',
      archive: 'Toqqortit',
      newWindow: 'Ikkillugu nutaaq',
      hideTabBar: 'Tabbar toqqortigaaq',
      openInNewTab: 'Tabb nutaami ammuk',
      openInSplit: 'Split-imi ammuk',
      copyIdFailed: 'Session ID kopiineqanngilaq',
      sessionActions: 'Session suliat',
      sessionRunning: 'Sessioon ingerlasoq',
      needsInput: 'Illit isumassarsiat pisariaqarput',
      waitingForAnswer: 'Illit akissutinik utaqqineq',
      finishedUnread: 'Naammassivoq — atuarsimanngitsoq',
      backgroundRunning: 'Tunuliaqutaaq suliaq ingerlasoq',
      renamed: 'Ateq allanngortoq',
      renameFailed: 'Ateq allanngortinneqanngitsoq',
      renameTitle: 'Sessioonip ateq allanngortiguk',
      renameDesc: 'Oqaloqatigiinneq manna taaguut eqqarsaatigisassamik taaguutiguk. Qanngitsumik unitsiguk.',
      untitledPlaceholder: 'Sessioon ateqanngitsoq',
      ageNow: 'maanna',
      ageDay: 'ull.',
      ageHour: 'nal.',
      ageMin: 'min.',
      actionsFor: title => `${title} pillugu iliuutsit`,
      handoffOrigin: platform => `${platform}-mit ingerlateqqitaq`,
      ownedByProfile: profile => `Atuisup ilisarnaataa: ${profile}`,
      untitledChat: id => `Oqaloqatigiinneq ${id}`
    },
    dateDivider: {
      today: 'Ullumi siusinnerusukkut',
      yesterday: 'Ippassaq',
      thisWeek: 'Sapaatip akunnerani siusinnerusukkut',
      lastWeek: 'Sapaatip akunnera kingulleq',
      thisMonth: 'Qaanmatimi siusinnerusukkut'
    },
    noMatch: query => `Ingerlatsinerit “${query}”-mut naapertuutinngillat.`,
    newSessionIn: label => `${label}-mi ingerlatsineq nutaaq`,
    showMoreIn: (count, label) => `${count} amerlanerusut ${label}-mi nuisartikkit`,
    loadCount: step => `${step} amerlanerit aakkit`
  },
  composer: {
    message: 'Nalunaarut',
    placeholderStarting: 'OpenAmer aallartillugu...',
    placeholderReconnecting: 'OpenAmer-imut attaveqaqqissalluni…',
    placeholderFollowUp: 'Tulliuttoq nassiuguk',
    startVoice: 'Nipimik oqaloqatigiinneq aallartiguk',
    queueMessage: 'Allakkat tikkui',
    steer: 'Maannakkut ingerlanneq aqunneq',
    stop: 'Unit',
    send: 'Nassiuguk',
    speaking: 'Oqaluttoq',
    transcribing: 'Allattartoq',
    thinking: 'Isumaliutoq',
    muted: 'Nippeqqissaarsimavoq',
    listening: 'Nalussartuoq',
    muteMic: 'Nipiliivik matuguk',
    unmuteMic: 'Nipiliivik ammuguk',
    stopListening: 'Nalussarneq unitiguk, nassiuguk',
    stopShort: 'Unit',
    endConversation: 'Nipimik oqaloqatigiinneq naammassiguk',
    endShort: 'Naammassiguk',
    stopDictation: 'Allattarneq unitiguk',
    transcribingDictation: 'Oqariartuut allanneqarpoq',
    voiceDictation: 'Nipilimmik oqariartuut',
    speakReplies: 'Kingulliit nipilimmik atuarneq',
    stopSpeakingReplies: 'Kingulliit nipilimmik atuarneq unitsiguk',
    lookupLoading: 'Nassaariniarpoq…',
    lookupNoMatches: 'Nassaartoqanngilaq.',
    lookupTry: 'Apperuk',
    lookupOr: 'imaluunniit',
    commonCommands: 'Nalunaarutit naliginartut',
    hotkeys: 'Tastatur ikorfartuutai',
    helpFooter: 'Panel tamaat ammartarpoq · backspace-mik matuneqarpoq',
    commandDescs: {
      '/help': 'Nalunaarutit + tastatur ikorfartuutit tamaasa',
      '/clear': 'Sessioon nutaaq aallartiguk',
      '/resume': 'Sessioon siulleq ingerlattiguk',
      '/details': 'Allanneq ilusaa aqunneq',
      '/copy': 'Toqqaasoq kopiiguk imaluunniit ikorfartuuttup kingullik nalunaarutaa',
      '/quit': 'OpenAmer-imit aniguk'
    },
    hotkeyDescs: {
      'composer.mention': 'Filer, mapper, URLit, git atorneqartut',
      'composer.slash': 'Slash-nalunaarutit palette',
      'composer.help': 'Una ikorfartuut sukkattoq (delete-mik matuneqarpoq)',
      'composer.sendNewline': 'nassiuguk · Shift+Enter nutaamut linjemut',
      'composer.sendQueued': 'sassarneq tulluuttumiittoq tulliuttoq nassiuguk',
      'keybinds.openPanel': 'tastaturip aqqutissai tamarmik',
      'composer.cancel': 'popover matuk · ingerlatsineq unissiguk',
      'composer.history': 'popover / oqaluttuarisaaneq qiterlugu'
    },
    attachUrlTitle: 'URL ilannguk',
    attachUrlDesc: '`OpenAmer` qupperneq tigusissaaq aamma sassarnermut uunga context-tut ilanngussaaq.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'URL tamakkerlugu ilannguk, ass.',
    attach: 'Ilannguk',
    attachmentOnly: 'Ilanngussaq kisimik sassarneq',
    emptyTurn: 'Sassarneq imaqanngitsoq',
    editingInComposer: 'Allagaqarfimmi allaaner',
    editingQueuedInComposer: 'Allagaqarfimmi sassarneq tulluuttumiittoq allaaner',
    queueEdit: 'Allaak',
    queueSendNext: 'Tulliuttoq',
    queueSend: 'Nassiuguk',
    queueDelete: 'Piiak',
    queueResume: 'Ingerlaguk',
    queueResumeTip: 'Stop-ip unissimavaa — sassarneq tulluuttumiittut nassiunissaat ingerlaguk',
    queueStuckTitle: 'Tulattarfimmi nalunaarsuk nassiunneqanngitsoq',
    queueStuckBody: 'Tulattarfimmi nalunaarsuk nassiussinnginnerusarpoq. Suli tulattarfimmiissaaq — nassiutigilaakkit.',
    previewUnavailable: 'Takussutissiaq atuarsinnaanngilaq',
    dictating: 'Oqaluttuartuarneq',
    preparingAudio: 'Nipit saqqummersissallugit',
    speakingResponse: 'Akissut oqaluttuarneqarpoq',
    readingAloud: 'Nipittumik atuarneq',
    themeSuggestions: 'Qarasuup ilusaanut siunnersuutit',
    noMatchingThemes: 'Ilusat naleqquttut nassaarineqanngillat.',
    themeTryPre: 'Misisigit',
    themeTryPost: '.',
    attachLabel: 'Ilanngutiguk',
    files: 'Filit…',
    folder: 'Mappi…',
    images: 'Assit…',
    pasteImage: 'Assi klistiriguk',
    promptSnippets: 'Oqariartuutit ilaannai…',
    tipPre: 'Siunnersuut: allaguk',
    tipPost: 'filit tulliuttumik atorlugit.',
    snippetsTitle: 'Apersuutit immikkoortuut',
    snippetsDesc: 'Allanneqarfimmut apersuut aallartissuut toqqaagit.',
    dropFiles: 'Fiilit nassarukkit ilanngussukkit',
    dropSession: 'Nassaruk oqallinneq manna linkertorlugu',
    snippets: {
      codeReview: {
        label: 'Koodi misissuineq',
        description:
          'Allannguineq massakkut misissoruk kingusinnerusumut ajornartorsiutinik, edge-case-t qaangerneqarsimasut, aamma testit amigaataasut.',
        text: 'Una misissoruk ajornartorsiutinik, kingusinnerusumut ajornartorsiutinik, aamma testinik amigaataanik.'
      },
      implementationPlan: {
        label: 'Suliarinissamut pilaan',
        description: 'Koodimut attaartinnavianngit qanoq iliuuseqarnissamik takutikkit, diff focus-ertoqassammat.',
        text: 'Koodi allanngortinnavianngit suliarinissamut pilaan mikisoq pilassuk.'
      },
      explainThis: {
        label: 'Una nassuiaruk',
        description:
          'Koodi toqqarneqartoq qanoq sulereqarnersoq nassuiaruk, aamma fiilit pingaarutillit linkertorukkit.',
        text: 'Una qanoq sulereqarnersoq nassuiaruk, aamma fiilit pingaarutillit takutikkit.'
      }
    },
    wakingProfile: profile => `${profile} itersarlugu…`,
    newSessionPlaceholders: [
      'Suna sanassavarput?',
      'OpenAmer suliassiguk',
      'Suna eqqarsaatigaajuk?',
      'Pisariaqartitat nassuiaruk',
      'Suna suliarissavarput?',
      'Sunilluunniit aperigit',
      'Anguniagaq aallaavigalugu aallartigit'
    ],
    followUpPlaceholders: [
      'Malitseqartitsissut nassiuguk',
      'Paasissutissanik ilassuteqarit',
      'Qinnuteqaat erseqqissaruk',
      'Tullia sunaava?',
      'Ingerlatiinnaruk',
      'Suli ingerlateqqiguk',
      'Aaqqiguk imaluunniit ingerlaqqigit'
    ],
    queued: count => `${count} Tulleriiaaniippoq`,
    queuedPaused: count => `${count} Tulleriiaaniippoq — unitsikkallarpoq`,
    attachments: count => `${count} ilanngussaq${count === 1 ? '' : 's'}`,
    previewLabel: label => `Takussutissiaq ${label}`,
    couldNotPreview: label => `${label} takunneqarsinnaanngilaq`,
    removeAttachment: label => `Fjeruk ${label}`,
    url: 'URL…',
    promptLab: {
      title: 'Prompt-kaallortoq',
      description: 'Sooruj, temaq malik takornagu, imaluunniit nammineq prompt-ijat nallitigut.',
      searchPlaceholder: 'Prompt-it sooruj',
      saved: 'Nallita prompt-it',
      savedEmpty: 'Taamaannami nallita prompt-it aamma tassa',
      topicsTitle: 'Temat',
      showLess: 'Aqqiinnerit aallatigut',
      showMore: 'Wajjettenni aallatigut',
      filterAll: 'Tamarmik',
      filterCore: 'OpenAmer',
      filterOwn: 'Nammineq',
      empty: 'Prompt-ijat takornatigut',
      emptyHint: 'Allat temaq aallatigut imaluunniit sooruj eritigut.',
      newPrompt: 'Prompt nutaaq',
      newPromptTitle: 'Niqinneq',
      newPromptBody: 'Prompt-ijut teksti [placeholders]-inik',
      savePrompt: 'Prompt nallitigut',
      cancelPrompt: 'Atsiinnarigut',
      bookmark: 'Prompt-ijut bookmark-igut',
      unsavePrompt: 'Bookmark-igut aigigut',
      removePrompt: 'Prompt qaartigut',
      suggestedByCore: 'OpenAmer-imit innersuggeqta',
      createdByYou: 'Nammineq pilatigut',
      insertHint: 'on prompt-ijut composer-ijut ilaliutigut',
      topics: {
        analyze: 'Analisigut',
        ask: 'Ask',
        assist: 'Assist',
        followUp: 'Follow-up',
        code: 'Code',
        create: 'Create',
        edit: 'Edit',
        learn: 'Learn',
        optimize: 'Optimize',
        personalize: 'Personalize',
        prepare: 'Prepare',
        troubleshoot: 'Troubleshoot'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Compare AI-assisted analysis with manual analysis for [purpose]: strengths, blind spots, and which method wins for which case.',
          title: 'Compare AI with manual analysis'
        },
        'compare-options': {
          body: 'List pros and cons of [Option A] and [Option B] for [project] against the same criteria, then recommend one with the reason.',
          title: 'Weigh options A and B'
        },
        'compare-history': {
          body: 'Compare how [projects or approaches] performed over [time range] and extract the lessons that still apply.',
          title: 'Compare past performance'
        },
        'summarize-differences': {
          body: 'Summarize the key differences between [tool 1] and [tool 2] for [use case] in a table: capability, cost, effort, risk.',
          title: 'Summarize tool differences'
        },
        'root-cause': {
          body: 'Analyze [symptom] and separate root cause from side effect. For each hypothesis name the check that would falsify it.',
          title: 'Separate cause from symptom'
        },
        'measure-claim': {
          body: 'My claim is [claim]. Define the exact measurement that would prove or disprove it, then run it and report the number.',
          title: 'Turn a claim into a measurement'
        },
        'clarify-scope': {
          body: 'Before you implement [task], ask me the five questions whose answers would most change the design.',
          title: 'Clarify before building'
        },
        'challenge-assumptions': {
          body: "List alle aamassat, mattaani plaani [area] pillugu taasisarpoq. Kina markker, soqqiit tamarmik ila'pput, aamassat kina aamassat.",
          title: 'Qanittut aamassat saqqummik saqqutigikkat'
        },
        'whats-missing': {
          body: 'Manna piumasaa, [goal] pialat nungatussa? Takussut, testit, dokumentatsioni kina kinaallitsinermi piumasaat nallunakka.',
          title: 'Manna piumasaa'
        },
        'decision-record': {
          body: 'Allatujugut decisioni takussut [decision] pillugu: konteksti, siunnersuisut, vali, kingornat, allattuqut.',
          title: 'Allatujugut decisioni takussut'
        },
        'second-opinion': {
          body: 'Skeptisk reviewer-utut [plan or code] pillugu takusar. Sumi nalluusut sumigutsoq, aamma qangiqsiut qangaqsaq?',
          title: 'Nallunakka oqaaseq'
        },
        'plan-my-day': {
          body: 'Suliissut arbejd projukti kina kingornat sorterlutik, una taamaattut pingasut, mat uanga una ulluusima pialasugut, sallunni.',
          title: 'Planer min ulluaq'
        },
        'summarize-thread': {
          body: 'Oqaaseq takusar: decisionit, suliissut, sooq una. 150 orsii ataani.',
          title: 'Oqaaseq takusar'
        },
        'draft-reply': {
          body: 'Allattuqut [message] pillugu min oqaasit: nangneq, takussut, filler puuluun. Nallunakka taamaattut, mat uanga ilissi.',
          title: 'Allattuqut'
        },
        checklist: {
          body: 'Ilaliusugut [goal] sorteret checklistimut, takussinermi kullat kullami, taamaattun takussut puuluun pialat markkerlunneq.',
          title: 'Ilaliusugut kina checklistimut'
        },
        'meeting-notes': {
          body: 'Ilaliusugut takussat actionitut, pigaliussaq kina kingmanneruaq, sooq suliissut.',
          title: 'Takussat actionitut'
        },
        'resume-work': {
          body: "Projukti present state takusar, qangaqerlugu sumi stoppai, mat ila'pput, aamma kingmanneruaq.",
          title: 'Sumi stoppai kingmanneruaq'
        },
        'find-open-todos': {
          body: 'Projukti sujuk TODO, FIXME kina halvdel code paths, sooq riski sorterlutik.',
          title: 'Suliissut nallunakka'
        },
        'recap-session': {
          body: 'Naammasit [topic] pillugu takusar: mat diskimi allattuqut, mat kalluunniit, mat proof taamaattun.',
          title: 'Naammasit takusar'
        },
        'catch-up-changes': {
          body: 'Repo kina mat [date or commit] mat allattuqut, performatsoq refaktorit formatering kinaallitsinermi.',
          title: 'Nangussap allanguinat'
        },
        'restore-context': {
          body: 'Nangaqqiit nassiissusaa [task]-mi repo-nerit aamma allattumi: sooq uanga, sooq testiginneq, aamma sumi nangussalluni.',
          title: 'Nangaqqiit nassiissusaa'
        },
        'code-review': {
          body: 'Naligai allannguineq regressiunit, iggut allatigiissat aamma testiginneqat. Nassiussat nassiutaiqat sooq annertut, filimi aamma line-mi.',
          title: 'Kode review'
        },
        'implementation-plan': {
          body: 'Allattukut implementation plan-imik aamma kode-nerit aallajangiinnartoq: filit, allanguinarneri ordine, risit, aamma sooq skrid-imik verifiginneq.',
          title: 'Implementation plan'
        },
        'explain-this': {
          body: 'Explainer sooq uanga, aamma nangaqsiut filit: entry point, data flow, aamma sooq ilisimasaq.',
          title: 'Explainer kode'
        },
        'write-tests': {
          body: 'Allattukut testiginneqat allannguineq-nerit missing, aamma ilaat testi sooq ajornartoq fix-neruput. Runnerit aamma output-nerit nassiutigik.',
          title: 'Allattukut missing testiginneqat'
        },
        'find-bug': {
          body: 'Nangiit sooq [symptom] happens. Hypotesis-imik ataani at a time, sooq proof- or kill-imik measurement-imik, aamma code-nerit allannguinissut aamma taamaattut.',
          title: 'Nangiit bug'
        },
        'tighten-diff': {
          body: 'Allannguineq-nerit diff-imik minnerpaaq sooq problem-nerit solves. Nassiutigik sooq ilangiinnartoq aamma sooq.',
          title: 'Diff minnerpaaq'
        },
        'scaffold-feature': {
          body: 'Scaffold [feature] end to end: data model, entry point, testiginneqat aamma dokumentit. Nioqteq filit tamarmik.',
          title: 'Scaffold feature'
        },
        'write-readme': {
          body: 'Allattukut README project-nerut: sooq uanga, sooq run-it, sooq verifiginneq uanga, aamma limitit.',
          title: 'Allattukut README'
        },
        'api-endpoint': {
          body: 'Endpoint-imik add [resource]-mi: route, validering, error case-it aamma testi case-imik. Erualait follow.',
          title: 'Endpoint add'
        },
        'ui-component': {
          body: '[component] build existing primitives-imik: loading, empty, error aamma full states, aamma keyboard access.',
          title: 'UI component build'
        },
        'sample-data': {
          body: 'Sample data realistic [entity]-mi: 20 row-it sooq edge case-it UI-nerit ajornartoq.',
          title: 'Sample data generate'
        },
        'rename-across': {
          body: 'Aammaatigut [old name] [new name]-mut tamatuma qullissatut atorlugit, pitsiginnittut, ataqqutitut imaluunniit config-itut. Allanersoq listia aapputit.',
          title: 'Aammaatigut codebase-imi'
        },
        'extract-function': {
          body: 'Extract [block] function-imik ateqartumik pitsiginnittumik. Atorluarneq aammaatigut imaluunniit atoraatigut, ateqarfik qanoq piummat oqilugu.',
          title: 'Extract function'
        },
        'migrate-api': {
          body: 'Migrate [call site] [new API]-mut. Allanneqatigiit tamatuma listia aapputit pitsiginnittumik.',
          title: 'Migrate nutaaq API-mut'
        },
        'update-deps': {
          body: 'Update [dependency] nutaamik version-imut, checks-it atorluarit, allanneqatigiit tamatuma diff-imik aapputit.',
          title: 'Update dependencies'
        },
        'format-pass': {
          body: 'Formatter [path]-mi commit-imik atorsillugu, allanneqatigiit nutaat liorluarneqarutikku. Diff-it formatting-imik takulettissutit.',
          title: 'Formatter-only pass'
        },
        'tour-codebase': {
          body: 'Codebase-imi aapputit: 5 file-it tamatuma qullissatut atorlugit, order-imik, oqutit aapputit.',
          title: 'Tour the codebase'
        },
        'teach-concept': {
          body: 'Aliisut [concept] ilinniartut [related thing]-mik atorsillugu, example-imik imaluunniit trap-imik.',
          title: 'Teach me the concept'
        },
        'trace-dataflow': {
          body: 'Trace [value] system-imi atorlugit, qullissatut atorlugit. File-it function-it aapputit.',
          title: 'Trace the data flow'
        },
        'quiz-me': {
          body: 'Quiz [topic]-mik 5 spurgutik, allanneqatigiit tamatuma oqilugu.',
          title: 'Quiz me'
        },
        'reading-list': {
          body: 'Reading list [topic]-mik: primary sources-it, qanoq atorlugit aapputit.',
          title: 'Curate a reading list'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] 3 costs-it numbers-imik aapputit. Allanneqatigiit tamatuma measurement-imik.',
          title: 'Profile the hot path'
        },
        'reduce-tokens': {
          body: 'Token cost [prompt or request]-mi 50%-mut allanneqatigiit. Before imaluunniit after-it aapputit.',
          title: 'Reduce token cost'
        },
        'cache-plan': {
          body: 'Design cache [call]-mut: key, invalidation, staleness risk imaluunniit test-it aapputit.',
          title: 'Add a cache'
        },
        'query-tuning': {
          body: 'Make [query] faster and show the plan before and after. If the plan does not change, say so and stop.',
          title: 'Tune the query'
        },
        'bundle-size': {
          body: 'Explain what made [bundle] grow by [size] and remove it without changing behaviour. Prove the size difference.',
          title: 'Shrink the bundle'
        },
        'set-tone': {
          body: 'From now on answer in [tone, e.g. blunt and short]. Keep code and commits in English.',
          title: 'Set the tone'
        },
        'set-format': {
          body: 'Answer with the result first, then at most three supporting lines. No preamble, no summary at the end.',
          title: 'Set the answer format'
        },
        'define-boundaries': {
          body: 'Remember these rules for this project: always [do this], never [do that]. Apply them without asking again.',
          title: 'Define do and do not'
        },
        'remember-context': {
          body: 'Store this as durable context: [fact]. Use it in future sessions without asking.',
          title: 'Remember this context'
        },
        'explain-my-style': {
          body: 'Read my last messages and describe my working style in five points, then tell me what you should change to fit it.',
          title: 'Read my style'
        },
        'release-checklist': {
          body: 'Write the release checklist for [version]: what is verified, what ships, what is announced, and the rollback trigger.',
          title: 'Release checklist'
        },
        'migration-plan': {
          body: 'Write the migration plan for [change]: order of steps, what runs twice safely, and how to verify each stage.',
          title: 'Migration plan'
        },
        'test-plan': {
          body: 'Write the test plan for [feature]: the cases that matter, one test each, and which one you would write first.',
          title: 'Test plan'
        },
        'risk-register': {
          body: 'List the risks of [plan] with likelihood, impact and the cheapest early signal for each.',
          title: 'Risk register'
        },
        'rollback-plan': {
          body: 'Write the rollback plan for [change]: exact steps back, what data must be preserved, and how to prove the rollback worked.',
          title: 'Rollback plan'
        },
        'debug-repro': {
          body: 'Build the smallest reproduction of [bug] and show it failing. No fix before the repro is reliable.',
          title: 'Build a reproduction'
        },
        'read-stacktrace': {
          body: 'Read this stack trace, name the first frame that belongs to us, and say what state the code was in at that point.',
          title: 'Read the stack trace'
        },
        'flaky-test': {
          body: 'Find out why [test] is flaky: is it timing, shared state or the environment? Report the evidence, then fix the cause.',
          title: 'Tame a flaky test'
        },
        'env-diff': {
          body: 'Compare the environment where [thing] works with the one where it fails: versions, paths, env vars, permissions.',
          title: 'Compare environments'
        },
        'recover-state': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Recover a broken state'
        }
      }
    }
  },
  statusStack: {
    coding: {
      clean: 'Salittuq',
      review: 'Naliliineq',
      close: 'Matussineq',
      openChanges: 'Allannguutit ammartinneq',
      openFile: 'Fili ammartinneq',
      stage: 'Isertitsineq',
      unstage: 'Isertitsivimmit peerneq',
      stageAll: 'Tamarmik isertitsineq',
      viewAsTree: 'Orpikkut takuineq',
      viewAsList: 'Listitut takuineq',
      revert: 'Uteritsineq',
      revertAll: 'Tamarmik uteritsineq',
      revertConfirm: 'Fili manna allannguutit nungutikkit, commit-imut utersillugu? Uterneqarsinnaanngilaq.',
      revertAllConfirm: 'Allannguutit tamarmik nungutikkit, filit commit-imut utersillugit? Uterneqarsinnaanngilaq.',
      staged: 'Isertitsivimmut ilaasoq',
      noChanges: 'Allannguutissaqanngilaq',
      notRepo: 'git repository-nngilaq',
      noDiff: 'Diff-imik takutissinnaanngilaq',
      scopeUncommitted: 'Commit-inngitsoq',
      scopeBranch: 'Ilerqik',
      title: 'Suliarneqartoq orpik',
      noBranch: 'Branchi amigaateqanngilaq',
      detached: 'Anerneqarsimasoq',
      scopeLastTurn: 'Kingullermik',
      commitAndPush: 'Commit aamma Push',
      commitPlaceholder: 'Nassuiaat (⌘↵ commit-issaguk)',
      generateCommitMessage: 'Commit nassuiaat pilersiuk',
      stopGenerating: 'Pilersaaneq unitsikkit',
      createPr: 'PR pilersiuk',
      openPr: 'PR ammuk',
      ghMissing: 'GitHub CLI (gh) ilersuuk aamma PR-nik ammukkuni iseruk',
      agentShip: 'OpenAmer aperiuk PR ammukkaa',
      agentShipPrompt:
        'Maannakkut allannguutit misissuukkit, conventional-commit nassuiaammik najoqqutassamik commit-ikkit, branch-ip push-ikkit, pull request ammukkit.',
      newBranch: 'Branch nutaaq',
      worktrees: 'Suliffiit',
      changed: count => `${count} allanngortinneqartut`,
      ahead: count => `${count} siuaqqasut`,
      behind: count => `${count} kinguaqqasut`,
      commit: 'Allannguutit toqqoruk',
      branchOffFrom: base => `Branch nutaaq ${base}-mit`,
      switchTo: branch => `Aallartut ${branch}-mut`,
      switchFailed: branch => `${branch}-mut aallarnneqarsinnaanngilaq`
    },
    agents: 'Agentit',
    running: 'Sulereerpoq',
    stop: 'Sorsuk',
    dismiss: 'Neriuissuk',
    background: count => `${count} Tunuliaqutaa`,
    subagents: count => `${count} Ikiorti ataaniittoq${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Suliassut ${done}/${total}`,
    exit: code => `Aallartippoq ${code}`
  },
  updates: {
    stages: {
      idle: 'Piareersarpoq…',
      prepare: 'Piareersarpoq…',
      fetch: 'Aakkaartarpoq…',
      pull: 'Qanittuarpoq…',
      pydeps: 'Naammassereerpoq…',
      update: 'OpenAmer nutarterneqarpoq…',
      rebuild: 'Desktop app pilersiqqippoq…',
      restart: 'OpenAmer aallartinneqarpoq…',
      done: 'Nutaarsiassarneq naammassivoq',
      manual: 'Terminalikkut nutaarsiassarneq',
      guiSkew: 'Desktop-programmi nutaarsiassarneq',
      error: 'Nutaarsiassarneq unitsinneqarpoq'
    },
    checking: 'Nutaarsiassanik qinngassaarneq…',
    checkFailedTitle: 'Nutaarsiassanik qinngassaarsinnaanngilaq',
    tryAgain: 'Misasiarit',
    notAvailableTitle: 'Nutaarsiassarneq pissarsinnaanngilaq',
    unsupportedMessage: 'OpenAmer-ip version una app-ip iluani nutaarsiassarneqarsinnaanngilaq.',
    connectionRetry: 'Attaveqarnerit takujuk, aammillu misiliigit.',
    latestBody: 'Version nutaajusoq atorpat.',
    latestBodyBackend: 'Tunuliaq version nutaajusoq atorpaa.',
    allSetTitle: 'Naammassivoq',
    availableTitle: 'Nutaarsiassarneq nutaaq pissarsinnaavoq',
    availableBody: 'OpenAmer-ip version nutaaq ilersuinissamut piareerpoq.',
    availableTitleBackend: 'Tunuliap nutaarsiassarneq pissarsinnaavoq',
    availableBodyBackend: 'OpenAmer tunuliap attaveqarfimmi version nutaajusoq ilersuinissamut piareerpoq.',
    availableBodyNoChangelog: 'Version nutaajusoq piareerpoq. Ilersuinermi taamaattumik nalunaarutit amigaatapput.',
    updateNow: 'Nutaarsiassarneq massakkut',
    maybeLater: 'Immaqa kingusinnerusukkut',
    manualTitle: 'Nutaaliuk terminalikkut',
    manualBody:
      'OpenAmer kommandolinjemiit installerisimavutit, taamaattumik nutarterneq tamatumi ingerlanneqassaaq. Una terminalimut ikkuguk:',
    manualPickedUp: 'OpenAmer nutaamik versionimik tigusassaaq tullermik aallartippatit.',
    guiSkewTitle: 'Desktop-app nutarteruk',
    guiSkewBody:
      'Backend nutarterneqarpoq, kisianni desktop-app pakke una allanngortinneqanngilaq. OpenAmer desktop-app nutarteruk imaluunniit installiruk (AppImage / .deb / .rpm) tulluarsarniarlugu.',
    copy: 'Kopi',
    copied: 'Kopierneqarpoq',
    done: 'Naammassivoq',
    applyingBody:
      'OpenAmer nutarterisoq immineersumi vindue-mi ingerlanneqassaaq, naammassiguni OpenAmer aallartissaaq. OpenAmer nutarterneqarnerani namminerput aallartikkuminaagit.',
    applyingBodyBackend:
      'Remote-backend nutarterneq atuutilersarpaa, kingorna aallartissaaq. OpenAmer automatiskimik ataavissaaq uternermini.',
    applyingClose: 'Vindue una matussaaq nutarterneq ingerlanneqarnerani, kingorna OpenAmer namminerisamik matussaaq.',
    errorTitle: 'Nutarterneq naammassisinngilaq',
    errorBody: 'Aliasussanngilaq — nassartinneqanngilaq. Massakkut misileqqaarlutit.',
    notNow: 'Massakkut naagga',
    applyStatus: {
      preparing: 'Backend nutarterneqarpoq…',
      pulling: 'Backend nutarterneqarpoq…',
      restarting: 'Backend aallartippoq nutarterneq atuutilersarniarlugu…',
      notAvailable: 'Backend tamatumut nutarterneq atuarsinnaanngilaq.',
      failed: 'Backend nutarterneq naammassisinngilaq.',
      noReturn:
        'Backend online-mut uternngitsoq. Uppdatering naammassineqarsimanngitsoq immaqa — backend host takukkit.'
    },
    appErrors: {
      updateLocked:
        'Uppdatering nangernarpoq: OpenAmer ammuk allannguaq immaqa terminal openamer aallarteqqasoq instal aquppaa. Matukkik misileeqqigit.',
      updateFailed:
        'Uppdatering naammassineqarsimanngitsoq. Ajoqutaqanngilaq — nassarneqanngilaq. Maanna misileeqqisinnaavutit.'
    },
    moreChanges: count => `+ ${count} allannguut${count === 1 ? '' : 's'} allat ilanngunneqarput.`
  },
  install: {
    stageStates: {
      pending: 'Utarneqarpoq',
      running: 'Installerneqarpoq',
      succeeded: 'Naammassineqarpoq',
      skipped: 'Nuersarneqarpoq',
      failed: 'Pilaarpoq'
    },
    oneTimeTitle: 'OpenAmer ataatsimik installerneqartariaqarpoq',
    installCommand: 'Install-kommando',
    copyCommand: 'Kommando kopiiuk',
    viewDocs: 'Install-dokumentit takukkit',
    installTo: 'Uunga installerneqassaaq',
    retryAfterRun: 'Aallartissimavakku -- misileeqqigit',
    setupChoiceTitle: 'OpenAmer Desktop pilersikkiuk',
    setupChoiceDesc:
      'App-una OpenAmer gateway-mut aallarteqqartumut attaveqikkit, immaqa OpenAmer uani qarasaasiami installeruk.',
    connectExistingTitle: 'OpenAmer pioreersumut attaveqigit',
    connectExistingShort: 'Pioreersumik attaveqigit',
    connectExistingDesc:
      'Remote backend atoruk session token-imik immaqa browser sign-in-imik. Local install aallartinngitsoq.',
    installLocalTitle: 'OpenAmer uani qarasaasiami installeruk',
    installLocalDesc: 'Aakkit OpenAmer, pilersitsi Python-mik avatangiisimik, atornarlu backend uuma computerimi.',
    localStartUnavailable:
      'Sumiiffimmi installerneq aallartinneqarsinnaanngilaq. OpenAmer Desktop aallartikkit, kingullermik misilillutit.',
    remoteSetupTitle: 'Attaveqaruk OpenAmer pioreersumut',
    remoteSetupDesc:
      'Gateway URL-it allaguk. OpenAmer Desktop nalunaarsoriassaaq tokeni pisariaqarnera imaluunniit browserimi iseriartornermik.',
    remoteUrlTitle: 'Gateway URL-a',
    remoteUrlDesc: 'Atoruk OpenAmer gateway-p base URL-a, https:// ilanngullugu remote-imi.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Gateway-p authentication-a nalunaarsorineqarpoq...',
    probeError: 'OpenAmer gateway tamanna attaveqarneqarsinnaanngilaq.',
    identityProvider: 'identity provider-it',
    authTitle: 'Nalunaarsuineq',
    authSignedIn: 'Browserimi iseriartorneq naammassivoq.',
    connected: 'Attaveqarpoq',
    signIn: 'Iseriartorit',
    enterUrlFirst: 'Gateway URL allaguk siullermik.',
    signInIncomplete: 'Iseriartornermut window matuneqarpoq authentication naammassinnatik.',
    tokenDesc: 'Session token remote gateway-p .env file-aanit kattit.',
    pasteSessionToken: 'Session token kattit',
    incompleteSignInTest: 'Iseriartorit una OAuth-gated gateway misilillugu sioqqullugu.',
    incompleteTokenTest: 'Sessioonip tokeni isaaguk, una gateway misilissinngikkuit.',
    testConnection: 'Attaveqaqatigiinneq misiligit',
    applyRemote: 'Atoruk aamma attaveqaqatigiinneq nutaaq',
    backToSetup: 'Utimut',
    failedTitle: 'Installationi naammassineqanngilaq',
    settingUpTitle: 'OpenAmer Agent piiliornera',
    finishingTitle: 'Naammassilluni',
    failedDesc:
      'Installip ingerlanerani ilaanni naammassineqanngilaq. Windows-imi, taama pisarpoq OpenAmer CLI imaluunniit desktop atuikkamik. OpenAmer atuivut toqqoruk, aamma misiligit. Paasissutissat ataani imaluunniit desktop log-imi nassuiaatit tamaasa takukkit.',
    activeDesc:
      'Una ataatsimik piiliorneq. OpenAmer installerip dependencies-it aamma maskiina-it nalilersorai. Kingusinnerusukkut ingerlanneqarnerani una step skip-imarneqassaaq.',
    fetchingManifest: 'Installerip manifesti tiguneqarpoq...',
    error: 'Kukkuneq',
    hideOutput: 'Installerip outputi toqqoruk',
    showOutput: 'Installerip outputi takukkit',
    noOutput: 'Suli outputi anngunngilaq.',
    cancelling: 'Atorunnaarsissinneq...',
    cancelInstall: 'Installationi atorunnaarsiguk',
    transcriptSaved: 'Nassuiaatit tamaasa toqqorneqarput:',
    copiedOutput: 'Kopiqarpoq!',
    copyOutput: 'Outputi kopiguk',
    reloadRetry: 'Nutarteruk aamma misiligit',
    unsupportedDesc: platform =>
      `Automated first-launch install ${platform}-mi takunneqarsinnaanngilaq. Terminal-imik immiqquutit aallartitsigut, taasinnaq app-in aallartitsigut. Allat aallartitsineqarfik ukiunngilaq.`,
    authNeedsOauth: provider => `Sign in ${provider}-mut gateway-imik atuisoqarpasut.`,
    signInWith: provider => `Sign in ${provider}-mut`,
    tokenTitle: 'Atuinermi ilisarnaat',
    testSucceeded: (baseUrl, version) => `Connected ${baseUrl}-mut${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} alloriarnernit ${total}-nit naammassineqarput`,
    currentStage: stage => ` -- ullumikkut: ${stage}`,
    lines: count => `${count} titarneq${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'OpenAmer Agent-imik aallartitsissinneq',
    headerDesc:
      'Modelimik tunisisoq attaveeriuk oqaloqatiginnissaq aallartittarlugu. Toqqagassat amerlanersaat klik ataaseq atorput.',
    preparingInstall:
      'OpenAmer installerineq naammassilerpaa. Aallartinnginnerani nalinginnaasumik minut ataatsip iluani naammassivoq.',
    starting: 'OpenAmer aallartilerpaa…',
    lookingUpProviders: 'Tunisisat nassaarsiorlugit...',
    collapse: 'Ammukkit',
    otherProviders: 'Tunisisat allat',
    haveApiKey: 'API-imik kiinnik qarpunga',
    chooseLater: 'Tunisisoq kingusinnerusukkut toqqassavara',
    recommended: 'Pitsaasumik toqqaasoq',
    connected: 'Attaveqarpoq',
    featuredPitch: 'Ilaasortaaneq ataaseq, 300+ modelit qaffasissut — OpenAmer aallartittarlugu pitsaasumik toqqaasoq',
    fireworksPitch: 'Model API toqqaanoq — Fireworks-imi modelit qaffasissut',
    openRouterPitch: 'Kiik ataaseq, modelit hundredit — nalinginnaasumik atuineq',
    apiKeyOptions: {
      fireworks: {
        short: 'Model API toqqaanoq',
        description: 'Fireworks AI-imiittut modelit toqqaannartumik atorneqarsinnaapput.'
      },
      openrouter: {
        short: 'Kiik ataaseq, modelit amerlanersaat',
        description:
          'Kiik ataatsip tunuani modelit hundredit tunisivoq. Installeraanut nutaanut nalinginnaasumik pitsaasoq.'
      },
      openai: {
        short: 'GPT-klassi modelit',
        description: 'OpenAI modelit toqqaannartumik atorneqarsinnaapput.'
      },
      gemini: {
        short: 'Gemini-p modelii',
        description: 'Google Gemini models-mut takuunneq aalluarsimanngitsoq.'
      },
      xai: {
        short: 'Grok-ip modelii',
        description: 'xAI Grok models-mut takuunneq aalluarsimanngitsoq.'
      },
      local: {
        short: 'nammineq ingerlanneqartoq',
        description:
          'OpenAmer-imik local-imi imaluunniit self-hosted OpenAI-compatible endpoint-mut (vLLM, llama.cpp, Ollama, etc) aallartitsigut.'
      }
    },
    backToSignIn: 'Sign in-mut utugut',
    getKey: 'Key-imik maneqqut',
    replaceCurrent: 'Vaalue-imik allanngut',
    pasteApiKey: 'API key-imik paste-it',
    localApiKeyPlaceholder: 'API key (optional — endpoint-it maneqqut pisanngilaq)',
    couldNotSave: 'Credential-imik save-inneqarsinnaanngilaq.',
    connecting: 'Kittuneqarpoq',
    update: 'Nutarteruk',
    flowSubtitles: {
      pkce: 'Browser-imik sign in-mut aallartitsigut, taasinnaq uani suliassut aallartitsigut',
      device_code: 'Browser-imi verification page-imik aallartitsigut — OpenAmer automatically connect-it',
      external: 'Terminal-imi sign in-it, taasinnaq chat-mut utugut'
    },
    startingSignIn: provider => `Starting sign-in ${provider}-mut...`,
    verifyingCode: provider => `Verifying your code ${provider}-mut...`,
    connectedProvider: provider => `${provider} attaveqarpoq`,
    connectedPicking: provider =>
      `${provider} attaveqarpoq. Ilusiliussaq nalinginnaasumik atorneqartussaq toqqarneqarpoq...`,
    signInFailed: 'Sign-in failed. Atutit.',
    pickDifferentProvider: 'Provider allat piliut',
    signInWith: provider => `Sign in ${provider}-mut`,
    openedBrowser: provider => `${provider} browser-imi aallartitsigut.`,
    authorizeThere: 'OpenAmer-imik authorize-it.',
    copyAuthCode: 'Authorization code-imik copy-it taasinnaq uani paste-it.',
    pasteAuthCode: 'Kaffisivoq autorisip koodi',
    reopenAuthPage: 'Avarparpoq autorisip page',
    autoBrowser: provider =>
      `${provider} browser-imi aallartitsigut. OpenAmer-imik authorize-it taasinnaq automatically connect-it — copy-it imaluunniit paste-it pisanngilaq.`,
    reopenSignInPage: 'Avarparpoq paasissusiorfik page',
    waitingAuthorize: 'Utaqqippoq autorisippoq...',
    externalPending: provider =>
      `${provider} nammineq CLI-ni aqqutigalugu isertarpoq. Naalakkiut una naalakkiutinut igalaami ingerlatiguk, uterlutillu "Iserpunga" toqqaruk:`,
    signedIn: 'Sign in-eqarsimivunga',
    deviceCodeOpened: provider => `${provider} browser-imi aallartitsigut. Code-imik uani taipitseqatigut:`,
    reopenVerification: 'Avarparpoq verification page',
    copy: 'Kopeeruk',
    defaultModel: 'Standard model',
    freeTier: 'Gratis tier',
    pro: 'Ilisimasaqarluartunut',
    free: 'Gratis',
    price: (input, output) => `${input} isertut / ${output} anisut Mtok-imut`,
    change: 'Allanngortiguk',
    startChatting: 'Kingornerpoq',
    docs: provider => `${provider} pillugu ilitsersuutit`
  },
  rightSidebar: {
    emptyTitle: 'Qanittoq',
    emptyBody: 'Mappi una qanittoq.',
    treeErrorTitle: 'Napaartup kukkuneq',
    treeErrorBody: 'Fiilit napaartoq mappi una nuisinniarlugu kukkuneqarpoq.',
    tryAgain: 'Misileqqilaarit',
    loadingTree: 'Fiilit napaartoq ilersorneqarpoq',
    loadingFiles: 'Fiilit ilersorneqarput',
    terminalHide: 'Terminali illorsiguk',
    terminalsAria: 'Terminalit',
    terminalNew: 'Terminali nutaaq',
    terminalCloseOthers: 'Allat matugit',
    terminalCloseAll: 'Tamarmik matugit',
    addToChat: 'Oqallinnermut ilanngutiguk',
    aria: 'Tallimat sidebar',
    panelsAria: 'Tallimat sidebar paneler',
    files: 'Filer system',
    terminal: 'Peqqussutinik allaffik',
    noFolderSelected: 'Folder napparsimik',
    changeCwdTitle: 'Working directory nuukki',
    remotePickerTitle: 'Remote folder piliut',
    remotePickerDescription: 'Backend-imi folderit isiginnissaaq.',
    remotePickerSelect: 'Folder piliut',
    folderTip: cwd => `${cwd} — mappi allanngortinniarlugu tooruk`,
    openFolder: 'Folder aaqquk',
    refreshTree: 'Uppdater tree',
    collapseAll: 'Folderit okilluk',
    previewUnavailable: 'Preview napparsimik',
    couldNotPreview: path => `Preview ${path} isiginnissaaq`,
    noProjectTitle: 'Project napparsimik',
    noProjectBody: 'Project piliut file-it isiginnissaaq.',
    noProjectOpen: 'Project napparsimik',
    noDiffs: 'Diff-it napparsimik',
    unreadableTitle: 'Lutunngilaq',
    unreadableBody: error => `Folder ${error} lutunngilaq.`
  },
  preview: {
    tab: 'Takussutissiaq',
    closeOthers: 'Allat matugit',
    closeToRight: 'Talerpimut ittut matugit',
    closeAll: 'Tamarmik matugit',
    closePane: 'Takussutissiap ammirsaq matuguk',
    loading: 'Takussutissiaq ilersorneqarpoq',
    unavailable: 'Takussutissiaq atorunnaarsimavoq',
    web: {
      tryAgain: 'Miskileqqigit',
      restarting: 'OpenAmer aallartippoq kingorna...',
      askRestart: 'Aperiuk OpenAmer serveri aallartikkit',
      restartingTitle: 'Takussutissiap serveri aallartippoq',
      restartingMessage: 'OpenAmer sulivoq takusinnaanngitsumik. Takussutissiap console-a malinnaaguk ingerlaneranik.',
      restartFailed: 'Serveri aallartinngitsoq',
      hideConsole: 'Takussutissiap console-a nuuguk',
      showConsole: 'Takussutissiap console-a takuguk',
      hideDevTools: 'Takussutissiap DevTools nuuguk',
      openDevTools: 'Takussutissiap DevTools ammuk',
      unknownError: 'Kukkuneq nalunngitsoq',
      restartedTitle: 'Takussutissiap serveri aallartippoq kingorna',
      reloadingNow: 'Takussutissiaq uteqqinneqarpoq maanna.',
      restartFailedTitle: 'Takussutissiap aallartinngitsoq',
      restartFailedMessage: 'OpenAmer serveri aallartinngitsoq.',
      stillWorking:
        'OpenAmer suli sulivoq, kisianni aallartinngitsoq nalunaarsornngitsoq. Serverip command-a qaavanut ingerlaqqissaaq.',
      workspaceReloading: 'Suliffik allanngorpoq, takussutissiaq uteqqinneqarpoq.',
      moduleMimeDescription:
        'Modul-skriptit MIME-type kukkunartumik tunineqarput. Tamanna pisarpoq static file serveri Vite/React app tunisisarpoq project dev serverimik.',
      unreachableDescription: 'Takussutissiap qupperneq isaaffigineqanngitsoq.',
      fallbackTitle: 'Takussutissiaq',
      appFailedToBoot: 'Misiliutitut sullississut aallartissinnaanngilaq',
      serverNotFound: 'Sullissivik nassaarineqanngilaq',
      failedToLoad: 'Siumoortumik takusassaq aaneqarsinnaanngilaq',
      lookingRestart: taskId =>
        `OpenAmer aallartiteqqitassamik siumoortumik takusassap sullissisuanik ujarlerpoq (${taskId})`,
      startRestartFailed: message => `Sullissisup aallarteqqinnissaa aallartinneqarsinnaanngilaq: ${message}`,
      finishedRestarting: message =>
        `OpenAmer siumoortumik takusassap sullissisuanik aallartitsereerpoq${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Sullissisup aallarteqqinnissaa iluatsinngilaq: ${message}`,
      fileChanged: url => `Fiili allanngorpoq, siumoortumik takusassaq aaqqinneqarpoq: ${url}`,
      filesChanged: (count, url) => `Fiilini allannguutit ${count}, siumoortumik takusassaq aaqqinneqarpoq: ${url}`,
      watchFailed: message => `Siumoortumik takusassap fiilia nakkutigineqarsinnaanngilaq: ${message}`,
      loadFailedConsole: (code, message) => `Aaneq iluatsinngilaq${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `${url} ammaruk`
    },
    closeTab: label => `${label} matuuk`,
    opening: 'Ammaanneqarpoq...',
    hide: 'Toqqoruk',
    openPreview: 'Takussutissiaq ammaruk',
    openInBrowser: 'Internetsimut iserfimmi ammaruk',
    linkHint: '⌘/Ctrl toorlugu tooruk takussutissiap igalaava takuniarlugu',
    sourceLineTitle:
      'Tooruk toqqarniarlugu · nikisitsissut toorlugu tooruk toqqakkat amerlisinniarlugit · allaffissamut uniaruk',
    source: 'AALLAAVIK',
    renderedPreview: 'TAKUSSUTISSIAQ',
    diff: 'ASSIGIINNGISSUTIT',
    unknownSize: 'angissuseq ilisimaneqanngilaq',
    binaryTitle: 'Fiili una binæriusorinarpoq',
    binaryBody: label => `${label} siumut takunerani allatat atuarneqarsinnaanngitsut takutinneqarsinnaapput.`,
    largeTitle: 'Fiili una angivoq',
    largeBody: (label, size) => `${label} ${size}-uvoq. OpenAmer-ip taamaallaat 512 KB siulliit takutissavai.`,
    previewAnyway: 'Taamaakkaluartoq siumut takujuk',
    truncated: '512 KB siulliit takutinneqarlutik.',
    noInlineTitle: 'Toqqaannartumik siumut takussutissaqanngilaq',
    noInlineBody: mimeType => `${mimeType || 'This file type'} suli paasissutissatut ilanngunneqarsinnaavoq.`,
    edit: 'Aaqqissoruk',
    editing: 'Aaqqissorneqarpoq',
    unsavedChanges: 'Allannguutit toqqorneqanngitsut',
    saveFailed: message => `Toqqorneqarsinnaanngilaq: ${message}`,
    diskChangedTitle: 'Fiili toqqorsivimmi allanngortinneqarpoq',
    diskChangedBody:
      'Fiili una ammarakkuli allanngortinneqarpoq. Illit allanngortitannik taarserusuppiuk, imaluunniit allannguutitit igillugit nutaamik ammarusuppiuk?',
    overwrite: 'Taarsiuk',
    discardReload: 'Igit & nutaamik ammaruk',
    console: {
      deselect: 'Allassimasup toqqarneqarnera peeruk',
      select: 'Allassimasoq toqqaruk',
      copyFailed: 'Peqqussutinut allaffiup anillatsitai assilineqarsinnaanngillat',
      copyEntry: 'Allassimasoq una assiliuk',
      sendEntry: 'Allassimasoq una oqaloqatigiinnermut nassiuguk',
      messages: count => `${count} peqqussutinut allaffimmi nalunaarutit`,
      resize: 'Siumut takussutissiap peqqussutinut allaffiata angissusaa allanngortiguk',
      title: 'Siumut takussutissiap peqqussutinut allaffia',
      selected: count => `${count} toqqarneqartut`,
      sendToChat: 'Oqaloqatigiinnermut nassiuguk',
      copySelected: 'Toqqarneqartut nuutsivimmut nuukkit',
      copyAll: 'Tamaasa nuutsivimmut nuukkit',
      copy: 'Nuuguk',
      clear: 'Imai piiakkit',
      empty: 'Peqqussuteqarfimmi suli nalunaaruteqanngilaq.',
      promptHeader: 'Misiliutip peqqussuteqarfia:',
      sentTitle: 'Oqaloqatigiinnermut nassiunneqarpoq',
      sentMessage: count =>
        `${count} allattuiffimmi ilannguss${count === 1 ? 'y' : 'ies'} allaffissamut ilanngunneqarput`
    }
  },
  zones: {
    showHeader: 'Qulaaner takutiguk',
    hideHeader: 'Qulaaner toqqoruk',
    minimize: 'Minimeriuk',
    restore: 'Uterteruk',
    closeRunningTitle: 'Suliaqartuq tab matusissaguk?',
    closeRunningBody:
      'Oqaloqatigiinneq manna suli suliaqarpoq (imaluunniit ilitsinnik utaqqisarpoq). Tab matusikkuit toqqortarpoq — ingerlanneq suli ingerlanneqarpoq, saniaatigut ammarnersinnaalluni.',
    closeRunningConfirm: 'Tab matusigit',
    closeOthers: 'Allat matusigit',
    closeToRight: 'Talerneq matusigit',
    closeAll: 'Tamarmik matusigit',
    newSessionTab: 'Ingerlanneq nutaaq tab',
    dirUp: 'qulaani',
    dirDown: 'ataani',
    dirLeft: 'savalimmi',
    dirRight: 'talerneq',
    pluginDisabledBody: 'Inissiissutit → Ilassutit-mi atortillugu, paneli uterteruk.',
    editTitle: 'Inissisimanerit',
    editHint:
      'Inissisimaneq toqqaruk, imaluunniit panelit immikkoortut akornanni nuuttorukkit. Immikkoortummi talerneq tooruk avissiguk.',
    reset: 'Uterteruk',
    templates: 'Nalilersuutit',
    split: dir => `${dir} aviguk`,
    move: dir => `${dir} nuuguk`,
    pluginDisabled: pluginId => `Ilassut "${pluginId}" atorunnaarsinneqarpoq`,
    missingPane: paneId => `Immikkoortoq amigaataasoq: ${paneId}`,
    custom: 'Nammineq naleqqussagaq',
    newGridLayout: 'Aaqqissuussaq nutaaq immikkoortulersugaq',
    saveCurrentAs: 'Maannakkut aaqqissuussineq ilisserutitut toqqoruk',
    nameLayoutPlaceholder: 'Aaqqissuussaq una atseruk…',
    deletePreset: name => `${name} piiaruk`,
    zoneEditorTitle: 'Immikkoortunik aaqqissuisoq',
    editorHintPre: 'Avinniarlugu tooruk · ',
    editorHintPost:
      ' titarneq mumittarpaa · immikkoortut kattunniarlugit taakkua qaavisigut uniaruk · angissuseq allanngortinniarlugu ataatsimoorussamik sinaat uniaruk',
    templateColumns: 'Napparissumik tulleriiaat',
    templateRows: 'Sanimortumik tulleriiaat',
    templateGrid: 'Titarnerit',
    templatePriority: 'Salliutitsineq',
    zoneTag: index => `immikkoortoq ${index}`,
    mergeZones: count => `Immikkoortut ${count} kattutikkit`,
    customZoneName: count => `Nammineq ilusiligaq ${count}-nik immikkoortulik`,
    layoutNamePlaceholder: fallback => `Aaqqissuussap aqqa (${fallback})`,
    saveApply: 'Toqqoruk atuutilersillugulu',
    notExpressible:
      'aaqqissuussaq una imminnut parnaaqqavoq (kaavitittagaq) — suli avinnernik iluleriinnik oqaatigineqarsinnaanngilaq',
    zoneCount: count => `immikkoortut ${count}`
  },
  assistant: {
    clarify: {
      lateAnswerTip: 'Una kiisami kingusinnerusumik nassuiaatitut allaguk',
      lateAnswerHint: 'Una apeqqut utaqqilerneqanngilaq. Kingusinnerusumik nassuiaatitut allaguk, toqqaasoq toqqaagit.',
      notReady: 'Paasissutissiisartumik qinnuteqaat suli piareerneqanngilaq',
      gatewayDisconnected: 'OpenAmer gateway attaveqanngilaq',
      sendFailed: 'Paasissutissiisartumik akissut nassiunneqarsinnaanngilaq',
      loadingQuestion: 'Apeqqut ilaaliartinneqarpoq…',
      other: 'Allat (akissutit allaguk)',
      placeholder: 'Akissutit allaguk…',
      skip: 'Naluartikkit',
      skipped: 'Naluartinneqarpoq',
      continueLabel: 'Ingerlaarit',
      lateAnswer: (question, choice) => `Re: "${question}" — akili: ${choice}`
    },
    tool: {
      code: 'Kode',
      copyCode: 'Kode kopieruk',
      renderingImage: 'Assimik assiliineq',
      copyOutput: 'Aninga kopieruk',
      copyCommand: 'Pajuttaat kopieruk',
      copyContent: 'Imai kopieruk',
      copyUrl: 'URL kopieruk',
      copyResults: 'Paasisat kopieruk',
      copyQuery: 'Apeqqut kopieruk',
      copyFile: 'Fiili kopieruk',
      copyPath: 'Aqqut kopieruk',
      outputAlt: 'Sammisap aninga',
      rawResponse: 'Kiisami allanngortinngitsoq',
      copyActivity: 'Suliaq kopieruk',
      recoveredOne: 'Tulliaq 1 ingerlanngitsoq kingorna uterneqarpoq',
      failedOne: '1 tulliaq ingerlanngitsoq',
      statusRunning: 'Ingerlaarpoq',
      statusError: 'Kukkuneq',
      statusRecovered: 'Uterteqqinneqarsimasoq',
      statusDone: 'Naammassivoq',
      actions: {
        read: 'Atuarsimasoq',
        reading: 'Atuarneq',
        opened: 'Ammasimasoq',
        opening: 'Ammassineq',
        failedToOpen: 'Ammassineq pisinnaveerpoq',
        searched: 'Qinngorsimasoq',
        searching: 'Qinngorneq',
        ran: 'Ingerlarsimasoq',
        running: 'Ingerlanneq',
        ranCode: 'Kode ingerlarsimasoq',
        runningCode: 'Skriptinneq'
      },
      prefixes: {
        browser: 'Nettimik atuisuut',
        web: 'Nett'
      },
      titles: {
        browser_click: {
          done: 'Quppernermi element tilluarsimasoq',
          pending: 'Quppernermi element tilluarsineq',
          pendingAction: 'Tilluarsineq'
        },
        browser_fill: {
          done: 'Formulariumi immikkoortoq ilersimasoq',
          pending: 'Formulariumi immikkoortoq ilersineq',
          pendingAction: 'Ilimineq'
        },
        browser_navigate: {
          done: 'Qupperneq ammarsimasoq',
          pending: 'Qupperneq ammarneqartoq',
          pendingAction: 'Ammarnersoq'
        },
        browser_snapshot: {
          done: 'Quppernip assiliaa tiguneqarsimasoq',
          pending: 'Quppernip assiliaa tiguneqartoq',
          pendingAction: 'Tiguneqartoq'
        },
        browser_take_screenshot: {
          done: 'Skærmip assiliaa tiguneqarsimasoq',
          pending: 'Skærmip assiliaa tiguneqartoq',
          pendingAction: 'Tiguneqartoq'
        },
        browser_type: {
          done: 'Quppernermi allanneqarsimasoq',
          pending: 'Quppernermi allanneqartoq',
          pendingAction: 'Allanneqartoq'
        },
        clarify: {
          done: 'Apereq aperineqarsimasoq',
          pending: 'Apereq aperineqartoq',
          pendingAction: 'Aperineqartoq'
        },
        cronjob: {
          done: 'Cron-suliaq',
          pending: 'Cron-suliaq pilersaarneqartoq',
          pendingAction: 'Pilersaarneqartoq'
        },
        edit_file: {
          done: 'Fiili allanngortinneqarsimasoq',
          pending: 'Fiilimik allanngortitsineq',
          pendingAction: 'Allanngortitsineq'
        },
        execute_code: {
          done: 'Kode ingerlaarsimasoq',
          pending: 'Skriptimik suliarineq',
          pendingAction: 'Skriptimik suliarineq'
        },
        image_generate: {
          done: 'Assi pilersinneqarsimasoq',
          pending: 'Assimik pilersitsineq',
          pendingAction: 'Pilersitsineq'
        },
        list_files: {
          done: 'Fiilit nalunaarsorneqarsimasut',
          pending: 'Fiilinik nalunaarsuineq',
          pendingAction: 'Nalunaarsuineq'
        },
        patch: {
          done: 'Fiili patcheqarsimasoq',
          pending: 'Fiilimik patcheqarneq',
          pendingAction: 'Patcheqarneq'
        },
        read_file: {
          done: 'Fiili atuarneqarsimasoq',
          pending: 'Fiilimik atuineq',
          pendingAction: 'Atuineq'
        },
        search_files: {
          done: 'Fiilit qinngorneqarsimasut',
          pending: 'Fiilinik qinngorneq',
          pendingAction: 'Qinngorneq'
        },
        session_search_recall: {
          done: 'Session-mi piffissaq',
          pending: 'Session-mi piffissaq',
          pendingAction: 'Piffissaq'
        },
        terminal: {
          done: 'Command qalisut',
          pending: 'Command qalisut',
          pendingAction: 'Qalisut'
        },
        todo: {
          done: 'Todo-t allanngut',
          pending: 'Todo-t allanngut',
          pendingAction: 'Allanngut'
        },
        vision_analyze: {
          done: 'Image analyze',
          pending: 'Image analyze',
          pendingAction: 'Analyze'
        },
        web_extract: {
          done: 'Webpage atuarlugit',
          pending: 'Webpage atuarlugit',
          pendingAction: 'Atuarlugit'
        },
        web_search: {
          done: 'Web search',
          pending: 'Web search',
          pendingAction: 'Search'
        },
        write_file: {
          done: 'File allanngut',
          pending: 'File allanngut',
          pendingAction: 'Allanngut'
        }
      },
      recoveredMany: count => `Ateqarfik ${count} qalisutitut`,
      failedMany: count => `Alloriarnerit ${count} iluatsinngillat`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `${prefix.toLowerCase()} ${action.toLowerCase()} ingerlatinneqarpoq`,
        runningTool: action => `${action.toLowerCase()} ingerlatinneqarpoq`
      }
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway attaveqanngilaq',
      sendFailed: 'Akuersinermut akissut nassiunneqarsinnaanngilaq',
      run: 'Ingerlaaruk',
      command: 'Nalunaarut',
      moreOptions: 'Akuersinermut toqqagassat amerlanerusut',
      allowSession: 'Sessioq manna akuerisaa',
      alwaysAllowMenu: 'Nangaaq akuerisaa…',
      jumpToApproval: 'Akuersineq pisariaqarpoq',
      reject: 'Akuerinngitsiuk',
      alwaysTitle: 'Nangaaq nalunaarut manna akuerisaa?',
      alwaysAllow: 'Nangaaq akuerisaa',
      alwaysDescription: pattern =>
        `Una "${pattern}" immiqutitut ~/.openamer/config.yaml-mi immiqutitut. OpenAmer allaqqissutitut qalisutitut.`
    },
    thread: {
      loadingSession: 'Atuineq aallerneqarpoq',
      showEarlier: 'Nalunaarutit siusinnerusukkut takukkit',
      loadingResponse: 'OpenAmer akissummik aallerpoq',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Eqqarsarneq',
      today: time => `Ullumikkut, ${time}`,
      yesterday: time => `Ippassaq, ${time}`,
      copy: 'Assilii',
      refresh: 'Nutarteri',
      moreActions: 'Iliuutit allat',
      branchNewChat: 'Oqaloqatigiinnermi nutaami immikkoortiguk',
      dismissError: 'Kukkunerup nalunaarutaa peeruk',
      readAloudFailed: 'Atuffassineq iluatsinngilaq',
      preparingAudio: 'Nipimik piareersaavoq...',
      stopReading: 'Atuffassineq unitsiguk',
      readAloud: 'Atuffassiguk',
      editMessage: 'Allaqqissutigut allanngut',
      expandMessage: 'Allaqqissut qulleqqut',
      scrollToBottom: 'Qasutit qimusut',
      stop: 'Unitsiguk',
      restorePrevious: 'Ateqarfik upernaqutitut',
      restoreCheckpoint: 'Ateqarfik',
      restoreFromHere: 'Ateqarfik — qalisutitut',
      restoreTitle: 'Ateqarfikkuutit?',
      restoreBody: 'Tamamut qimusut allaqqissutit qimusut qimusut, allaqqissutit qalisutitut.',
      restoreConfirm: 'Ateqarfik & qalisut',
      restoreNext: 'Ateqarfik qimusut',
      goForward: 'Siornaqut',
      sendEdited: 'Allanngut allaqqissut send',
      attachingFile: 'Sullissut...'
    }
  },
  desktop: {
    yoloToggleFailed: 'YOLO-mik allanngortitsisinnaanngilaq',
    unknownProfile: 'Profil nalunngilaaq',
    setProfileFailed: 'Profil-imik nalikkeerineq ajugaanngilaq',
    sttDisabled: 'Oqaatsit allattortarneq nalikkeerisani atorneqanngilaq.',
    stopFailed: 'Unitsinneq ajugaanngilaq',
    regenerateFailed: 'Nutarterneq ajugaanngilaq',
    editFailed: 'Allanngortinneq ajugaanngilaq',
    resumeFailed: 'Ingerlatsineq ajugaanngilaq',
    resumeStrandedTitle: 'Sessioni una atorsinnaanngilaq',
    resumeStrandedBody:
      'Session-imut attaveqarneq ajugaanngilaq, nammineq misileqqinneq unitsinneqarpoq. Isertarfik ingerlanneqarnera takujuk, taava misileqqigit.',
    resumeRetry: 'Misileqqigit',
    nothingToBranch: 'Branch-erniarneqanngilaq',
    branchNeedsChat: 'Chat aallartikkuk imaluunniit ingerlatsikkuk, branch-erniaruit.',
    sessionBusy: 'Sessioni qasusoq',
    branchStopCurrent: 'Chat una branch-erniaruit, turni maannak unitsikkuk.',
    branchNoText: 'Nalluarsa manna allataqanngilaq, branch-erniarneqarsinnaanngilaq.',
    branchFailed: 'Branch-ernneq ajugaanngilaq',
    deleteFailed: 'Piiarneq ajugaanngilaq',
    archived: 'Arkiverneqarsimavoq',
    archiveFailed: 'Arkiverneq ajugaanngilaq',
    audioReadFailed: 'Audio atuarlugit naallu',
    sessionUnavailable: 'Ingerlatsineq pissarsiarineqarsinnaanngilaq',
    createSessionFailed: 'Session nutaaq naallu',
    promptFailed: 'Inassut iluatsinngilaq',
    providerCredentialRequired: 'Provider credential pidut.',
    emptySlashCommand: 'Sivingasumik titarnermik peqqussut imaqanngilaq',
    desktopCommands: 'Qarasaasiami peqqussutit',
    skillCommandsAvailable: count => `Piginnaasanut peqqussutit ${count} atorneqarsinnaapput.`,
    warningLine: message => `mianersoqqussut: ${message}`,
    yoloArmed: 'YOLO oqaloqatigiinnermi matumani atuutsinneqarpoq',
    yoloOff: 'YOLO atorunnaarsinneqarpoq',
    yoloSystem: active => `Sulinerup matuma nalaani YOLO ${active ? 'on' : 'off'}`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Atuinermut iluseq: ${current}. Atuinermut ilusiliami allami oqaloqatigiinneq aallartinniarlugu /profile <name> imaluunniit "Sulineq nutaaq"-mi toqqagassaq atoruk.`,
    noProfileNamed: (target, available) =>
      `"${target}"-mik atilimmik atuinermut ilusiliaqanngilaq. Atorneqarsinnaasut: ${available}`,
    newChatsProfile: name => `Oqaloqatigiinnerni nutaani atuinermut iluseq ${name} atorneqassaaq.`,
    branchTitle: n => `Missingiut: Avalequt #${n}`,
    cwdChangeFailed: 'Suliffigisap toqqorsivianik allanngortitsineq iluatsinngilaq',
    cwdStagedTitle: 'Suliffigisap toqqorsivia piareersarneqarpoq',
    cwdStagedMessage:
      'Sulinerup matuma ingerlanerani cwd-mut allannguutit atuutilersinniarlugit qarasaasiami tunuliaqutaasumik ingerlatsissut aallarteqqiguk.',
    modelSwitchFailed: 'Ilusiliamik taarsiineq iluatsinngilaq',
    sessionExported: 'Sulineq anninneqarpoq',
    sessionExportFailed: 'Sulineq anninneqarsinnaanngilaq',
    imageSaved: 'Assi toqqorneqarpoq',
    downloadStarted: 'Aaneq aallartippoq',
    restartToUseSaveImage: 'Assimik toqqorsineq atorsinnaajumallugu OpenAmer nerriviusamiittoq aallarteqqiguk.',
    restartToSaveImages: 'Assinik toqqorsisinnaajumallutit OpenAmer nerriviusamiittoq aallarteqqiguk',
    imageDownloadFailed: 'Assimik aaneq iluatsinngilaq',
    openImage: 'Assi ammaruk',
    downloadImage: 'Assi aajuk',
    savingImage: 'Assi toqqorneqalerpoq',
    imagePreviewFailed: 'Assimik siumut takitsineq iluatsinngilaq',
    imageAttach: 'Assimik ilanngussineq',
    imageWriteFailed: 'Assimik toqqorsivimmut allanneq iluatsinngilaq.',
    imageAttachFailed: 'Assimik ilanngussineq iluatsinngilaq',
    attachImages: 'Assinik ilanngussigit',
    clipboard: 'Nuutsigallarfik',
    noClipboardImage: 'Nuutsigallarfimmi assinik nassaartoqanngilaq',
    clipboardPasteFailed: 'Nuutsigallarfimmit ikkussineq iluatsinngilaq',
    dropFiles: 'Fiilit maanga ilikkit',
    handoff: {
      pickPlatform: 'Inissiffissaq toqqaruk',
      success: platform => `${platform}-mut ingerlateqqinneqarpoq. Qaqugukkulluunniit maani nangiguk.`,
      systemNote: platform => `↻ ${platform}-mut ingerlateqqinneqarpoq — qaqugukkulluunniit maani nangiguk.`,
      failed: error => `Ingerlatitseqqinneq iluatsinngilaq: ${error}`,
      timedOut: 'Isaaffimmik utaqqineq sivisunaalerpoq. `openamer gateway` ingerlava?'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Programmi atorlugu takutitsineq atuuppoq — ungasissumi skærmi nassaarineqarpoq (${reason}). Ikittaartumik takutitsinnginniassammat GPU atorlugu sukkanerulersitsineq atorunnaarsinneqarpoq.`
  },
  modelPicker: {
    title: 'Kattusivoq model',
    current: 'manna:',
    unknown: '(manna naluppoq)',
    search: 'Filter providers aamma models...',
    noModels: 'Models kattusimavoq.',
    addProvider: 'Provider tallimanik',
    loadFailed: 'Models loadippoq nammineq',
    noAuthenticatedProviders: 'Authenticated providers kattusimavoq.',
    pro: 'Qaffasissoq',
    proNeedsSubscription: 'Pro-modelit OpenAmer-subscriptioni akittut pisapput.',
    free: 'Atuarsaaq',
    freeTier: 'Atuarsaaq-katakut',
    priceTitle: 'Input / Output akia million token-it',
    wasPrice: 'aap'
  },
  modelVisibility: {
    title: 'Modelit',
    search: 'Modelit sorsuuk',
    noAuthenticatedProviders: 'Providerit autentificerneqannginnut.',
    addProvider: 'Provider immiakkut…'
  },
  shell: {
    windowControls: 'Window-mik styring',
    paneControls: 'Pane-mik styring',
    appControls: 'App-mik styring',
    modelMenu: {
      search: 'Modelit sorsuuk',
      noModels: 'Modelit nulleqatigut',
      editModels: 'Modelit rettuuk…',
      refreshModels: 'Modelit refresh',
      fast: 'Sumiiffik'
    },
    modelOptions: {
      noOptions: 'Modelimut options nulleqatigut',
      options: 'Toqqagassat',
      thinking: 'Sipputut',
      fast: 'Sumiiffik',
      effort: 'Ilungersorneq',
      minimal: 'Annikinnerpaaq',
      low: 'Qalluunnguaq',
      medium: 'Kattutut',
      high: 'Kattutut',
      xhigh: 'Kattutut',
      max: 'Qutsinnerpaaq',
      ultra: 'Qutsinnerpaajusoq',
      updateFailed: 'Model option update failut',
      fastFailed: 'Fast mode update failut'
    },
    gatewayMenu: {
      gateway: 'Attaveqarnermut isaariaq',
      connected: 'Allagarsivoq',
      connecting: 'Allagarsiorpoq',
      offline: 'Atassuteqanngilaq',
      inferenceReady: 'Inferens neriugaa',
      inferenceNotReady: 'Inferens neriungilaq',
      checkingInference: 'Inferens tikippugut',
      disconnected: 'Allagarsinngilaq',
      openSystem: 'System panel åaqqut',
      connection: label => `Allagarsiorneq: ${label}`,
      recentActivity: 'Paami pivallugu',
      viewAllLogs: 'Logs tamatigut →',
      messagingPlatforms: 'Uqaqqut platformit'
    },
    approvalMode: {
      title: 'Nalunaarneq tusaasut',
      ariaLabel: mode => `Nalunaarneq tusaasut: ${mode}`,
      manual: 'Assaannarmik',
      manualDescription: 'Spørg før actions approval-mik pisapput',
      smart: 'Silatooq',
      smartDescription: 'Automatikup pivaneq tikippaa kusuguk niuvertunut',
      off: 'Siornngilaq',
      offDescription: 'Sinnattuk nalunaarneq kusugunngilaq'
    },
    statusbar: {
      unknown: 'nalunaarutigaluaq',
      restart: 'ullutik sinni',
      update: 'ullutik',
      updateInProgress: 'Ullutik piniarpoq',
      commitsBehind: (count, branch) =>
        `${count} allannguutinik toqqortanik${count === 1 ? '' : 's'} kinguaqqavoq ${branch}`,
      desktopVersion: version => `OpenAmer Qarasaasiami saqqummersitaq ${version}`,
      backendVersion: version => `Tunuliaqutap saqqummersitaa ${version}`,
      clientLabel: version => `klient v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Fjarstýret: ${host}`,
      connectionCloud: host => `Nuiaq: ${host}`,
      connectionCloudTooltip: host => `Allagarsivoq OpenAmer Cloud-mik ${host}-mut · klikki isumagivisi`,
      connectionSshTooltip: host => `Allagarsivoq SSH-mik ${host}-mut · klikki isumagivisi`,
      connectionRemoteTooltip: host => `Allagarsivoq remote backend ${host}-mut · klikki isumagivisi`,
      backendLabel: version => `tunuliaqutaa saqqummersitaq ${version}`,
      commit: sha => `allannguutit toqqortat ${sha}`,
      branch: branch => `immikkoortoq ${branch}`,
      closeCommandCenter: 'Command Center kapi',
      openCommandCenter: 'Command Center avaa',
      showTerminal: 'Terminal qaqortoq',
      hideTerminal: 'Pisinnaatit okilluk',
      gateway: 'Isaariaq',
      gatewayReady: 'paratus',
      gatewayNeedsSetup: 'aappaluttut',
      gatewayChecking: 'isiginnissaaq',
      gatewayConnecting: 'alaaputut',
      gatewayOffline: 'alaaputut',
      gatewayRestarting: 'nuugissaaq…',
      gatewayTitle: 'OpenAmer inferens gateway status',
      agents: 'Sullissisut',
      closeAgents: 'Agentit okilluk',
      openAgents: 'Agentit aaqquk',
      subagents: count => `${count} sullissisoq ikiorti${count === 1 ? '' : 's'}`,
      failed: count => `${count} iluatsinngitsut`,
      running: count => `${count} ingerlasut`,
      cron: 'Piffissaliineq',
      openCron: 'Cron jobs aaqquk',
      webhooks: 'Nittartakkap kalerrisaarutai',
      openWebhooks: 'Webhooks aaqquk',
      starmap: 'Atuagkat qanuq',
      openStarmap: 'Memory graph aaqquk',
      turnRunning: 'Sulissut',
      currentTurnElapsed: 'Nammineq tammaq',
      contextUsage: 'Context-ip atorneraa',
      contextUsagePanel: {
        categories: {
          conversation: 'Oqaloqatigiinneq',
          mcp: 'MCP',
          memory: 'Eqqaamasat',
          rules: 'Regler',
          skills: 'Piginnaasat',
          subagent_definitions: 'Subagent-it',
          system_prompt: 'Aaqqissuussap ilitsersuutaa',
          tool_definitions: 'Tool-it'
        },
        empty: 'Context-imi immiqquutit napparsimik',
        loading: 'Innissaq breakdown…',
        percentFull: percent => `${percent}%-imik ulikkaartoq`,
        title: 'Context-ip Atorneraa',
        tokenSummary: (used, max) => `${used} / ${max} tokenit`
      },
      openContextUsage: 'Context-ip atorneraa isiginnissaaq',
      session: 'Suliffik',
      runtimeSessionElapsed: 'Runtime session tammaq',
      yoloOn: 'YOLO aqutsivigut — farligut okilluk. Okillugu. Shift+click aqutsivigut.',
      yoloOff: 'YOLO okilluk — farligut okilluk. Shift+click aqutsivigut.',
      modelNone: 'napparsimik',
      noModel: 'model napparsimik',
      switchModel: 'Model nuukki',
      openModelPicker: 'Model isiginnissaaq',
      modelPinned: 'ukumiutit; nutaat chat-it Settings-ip default-ia atorlugit',
      modelTitle: (provider, model) => `Modeli · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer-ip isaaffia attaveqanngilaq',
    sudoSendFailed: 'Sudo password send naallu',
    secretSendFailed: 'Secret send naallu',
    sudoTitle: 'Aqutsisup isissutissaa',
    sudoDesc: 'OpenAmer sudo password pidut. Local agent-mut send',
    sudoPlaceholder: 'Aqutsisutut isissutissaq',
    secretTitle: 'Secret pidut',
    secretDesc: 'OpenAmer credential pidut.',
    secretPlaceholder: 'Nalinga isertugaq'
  },
  errors: {
    genericFailure: 'Arlaannik ajortoqarpoq',
    boundaryTitle: 'Atuisup attaveqarfiani arlaannik ajortoqarpoq',
    boundaryDesc:
      'Takussutissami naatsorsuutiginngisamik kukkusoqarpoq. Oqaloqatigiinnerit aaqqissuussineritillu ajoqusersimanngillat.',
    reloadWindow: 'Igalaasaq nutarteruk',
    openLogs: 'Nalunaarsuutit ammakkit'
  },
  ui: {
    search: {
      clear: 'Ujaasineq piiaruk'
    },
    pagination: {
      label: 'Quppernut agguataarineq',
      previous: 'Siulia',
      previousAria: 'Qupp. siulianut ingerlagit',
      next: 'Tulleq',
      nextAria: 'Qupp. tullianut ingerlagit'
    },
    sidebar: {
      title: 'Sinaani allattorsimaffik',
      description: 'Oqarasuaammi angallattakkami sinaani allattorsimaffik takutippaa.',
      toggle: 'Sinaani allattorsimaffik takutiguk/toqqoruk'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent parnaaq',
          'Aleqaatut pilersuugut?',
          'Aallartigut',
          'Workspace-it, prompt-it aallartigut',
          'Parnaaq'
        ],
        bodies: [
          'Apussuugut, error-it immiqquut, imaluunniit repo-mik aallartigut. Code-it naaleqarsinnaavara, tool-it aqutsisigineqarsinnaavara, ship-igut.',
          'Task-it oqaatigut. Tool-it piumatut pilersuugut, plan-it oqaatigut, risky steps-it aallartigut.',
          'File path, traceback, imaluunniit idea-mik immiqquut. Sorsuugut, next steps-it oqaatigut, reversible-ut.',
          'Repo-mik sorsuugut, file-it edit-igut, test-it run-igut, PR-it open-igut. Goal-it oqaatigut, mechanical parts-it aqutsisigineqarsinnaavara.',
          'Task, apussuugut, imaluunniit snippet-mik immiqquut. Session-it naaleqarsinnaavara, sources-it oqaatigut, qisuunaaqartut apussuugut.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ aleqaatut hacking-igut?',
          '*stretches* code-it aallartigut, nya',
          'mrrp! session nutaaq aallartigut',
          'saputitupik, kapiititupik',
          'nyaaa~ OpenAmer qulaqqutitsivoq'
        ],
        bodies: [
          'file immiqquut, bug-mik sorsuugut, imaluunniit repo-mik immiqquut. failing tests-it pounce-igut, clean diffs-it, nyan~',
          'task-it oqaatigut. patch, test, purr over your PR. careful - unused imports-it nip-igut!',
          'goal-it oqaatigut, codebase-mi sorsuugut. reads, edits, runs - all with a twitchy tail.',
          'error imaluunniit plan-mik immiqquut. debug-igut hunt-it: quietly, thoroughly, with the occasional zoomie.',
          'oqaatigut, file-it naaleqarsinnaavara, test-it run-igut, curl up in your branch with a tidy commit.'
        ]
      },
      concise: {
        headlines: ['Parnaaq.', 'Input-it utaqqut', 'Aallartigut.', 'Ulloqutitsoq', 'Kinaatitut'],
        bodies: [
          'Task-it oqaatigut. Aallartigut.',
          'Code, errors, imaluunniit goal-it immiqquut. Short answers, fast edits.',
          'Apussuugut. File-it naaleqarsinnaavara, test-it run-igut, ship patches. No filler.',
          'One line is enough. Expand-igut matters-ut.',
          'Command, apussuugut, imaluunniit file path. Rest-it aqutsisigineqarsinnaavara.'
        ]
      },
      creative: {
        headlines: [
          'Blank repo, waiting cursor',
          'Sullissiaq nutaaq, compiler-ip qaliuunera',
          'Pilersuugut',
          'Fajil nutaaq, perilequtit nutaat',
          'Muse-ip qulaqqutitsivaa'
        ],
        bodies: [
          'Aleqaatut pilersuugut? Idea, half-broken function, imaluunniit dream-mik immiqquut. Sketch-igut.',
          'Spark-mik immiqquut - feature, refactor, wild prototype - code-mik turn-igut run-igut.',
          "Thing-it oqaatigut doesn't exist yet. Tests, files, APIs working draft-mik pull-igut.",
          'Intent-it immiqquut, not a spec. Prototype fast, refine later, rewrite the world in the margins.',
          'Aleqaatut chasing-igut. Remix examples, adapt snippets, tidy commit-mik immiqquut.'
        ]
      },
      helpful: {
        headlines: [
          'Parnaaq',
          'Aaputitut qanoq ikiusinnaavara?',
          'Aaputitut qalisigut',
          'Perilequtitilutik',
          'Aluu, OpenAmer uani'
        ],
        bodies: [
          'Repo-mik qulaqqutitsineq, test-it qalisigut, bug-it aaqqissut, imaluunniit PR-mik qalisigut. Pisussutitut qulaqqutitsisigut.',
          'Fajil-mik qulaqqutitsigut, error-mik qalisigut, imaluunniit immiqarpalutik. Uani qulaqqutitsisigut.',
          'Prøv: diff-it aaqqissut, test-it qalisigut, imaluunniit function-imik qalisigut. Code-it pillugu qalisigut.',
          'Fajil-it aaqqissinnaavara, command-it qalisigut, web-imi qulaqqutitsigut, bug-it aaqqissut. Perilequtitilutik.',
          'Repo-mik qulaqqutitsigut imaluunniit qalisigut. Qalisigutit qasutitut fajil-it pillugu.'
        ]
      },
      hype: {
        headlines: [
          'Aaputitut! Qulaqqutitsigut!',
          'OpenAmer ONLINE. LFG.',
          'Session nutaaq, W-it qulaqqutitsigut',
          'SULISSOQ QULAQQUTITSOQ',
          'Paratus. Atuqqatut paratus. Too paratus.'
        ],
        bodies: [
          'Bug-it, repo-it, imaluunniit perilequtit nutaat - UANI QULAQQUTITSOQ. Diff-it qasutitut. Test-it qulaqqutitsigut. ALIQQUTITUT.',
          'Perilequtitilutik, uani qulaqqutitsisigut. Fajil-it, test-it, PR-it - ullutinnut qulaqqutitsigut, cumiutit.',
          'Bug-it qulaqqutitsigut. Læsutit, aaqqissut, test-it, commit-it. AAPUTITUT.',
          'Perilequtitilutik. Fajil-it, test-it, commit-it. Go go go.',
          'Typo-mik imaluunniit refactor-mik - qulaqqutitsigut. Code-it qasutitut. Perilequtitilutik.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! Aammalaarpugut! (^_^).',
          'openamer-chan uani! <3',
          'code-it qulaqqutitsigut!! :3',
          'immik qalisigut~',
          'Aammalaarpugut aamma ilinnartus! (>.<)'
        ],
        bodies: [
          'bug-imik imaluunniit fajil-mik qalisigut, aaqqissavara. tests, diffs, PRs - qulaqqutitsigut! *sparkle*',
          'qanoq perilequtitit? refactors, tiny helpers, big scary repos (>w<)',
          'error-mik, goal-mik, imaluunniit folder-mik qalisigut. Aaqqissavara commit-imik qasumik!',
          'Oqaatitut, aaqqissut! test-it, fajil-it, repo-it <3',
          'hi-mik qalisigut imaluunniit stack trace-mik! Perilequtit qulaqqutitsigut, aaqqissavugut!'
        ]
      },
      noir: {
        headlines: [
          'Repo nutaaq, ulluup qiaqutitsoq',
          'Cursor-ip qulaqqutitsivaa. Uanilu.',
          'OpenAmer. Code-imi qulaqqutitsisoq.',
          'Ulluup qasumik, prompt-ip qulaqqutitsivaa',
          'Perilequtit qulaqqutitsigut'
        ],
        bodies: [
          'Qanoq bug-it? Fajil-it, diff-it aaqqissavara.',
          'Bug-it. Terminal-ip. Perilequtitilutik, qulaqqutitsisigut.',
          'Stack trace-it, fajil-it, alibi-it. Qulaqqutitsigut, qalisigut.',
          'Bug-it qulaqqutitsigut. Repo-mik qalisigut - aaqqissavara, commit-it.',
          'Typo, segfault, architecture - qulaqqutitsigut. Test-it qasutitut.'
        ]
      },
      philosopher: {
        headlines: [
          'Code-it qulaqqutitsigut. Qalisigut.',
          'Cursor-ip qulaqqutitsivaa, isummat qulaqqutitsivaa',
          'Oqaatitut qalisigut',
          'Code-it isumagut, qalisigut',
          'Repo-mik isumagut'
        ],
        bodies: [
          'Qanoq perilequtitit? Perilequtitilutik, aaqqissavugut.',
          'Bug-it qalisigut. Læsutit, isumagut, aaqqissavara.',
          'Qanoq perilequtitit? Isumagut, edit-it, test-it.',
          'Perilequtitilutik. Fajil-it, test-it, docs-it, qulaqqutitsigut.',
          'Path-imik, puzzle-mik, imaluunniit principle-mik qalisigut. Logic-it, edit-it, aaqqissavara.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Repo-mik qulaqqutitsigut',
          'OpenAmer helm-imi, arrr',
          "Qanoq perilequtitit, cap'n?",
          'Tusaq takussinnaat',
          'Tusaq takussinnaat'
        ],
        bodies: [
          'Aaputit - bug, feature imaluunniit test - uanga taanna ingerlaqqusaq. Diffs piniarnaq.',
          'Code-mik ukkiortitsigut, uanga hull-imik patch-igsaq, test-it aqquissaq, PR-it qaqqutitsisaq.',
          'Error-mik imaluunniit plan-imik paste-it. Stack trace-mik ingerlaqqusaq, treasure-nik: green tests-inik immiissaq.',
          'X-mi aallartutit. Læsutigut, edit-igut, commit-igut crew-imik pileritsineqartumik, arrr.',
          "Bug-imik, repo path-imik imaluunniit idea-mik utsigut. Docs-init piniasaq, workin' code-imik immiissaq."
        ]
      },
      shakespeare: {
        headlines: [
          'Qanoq, qanoq atuarneqartuunniit?',
          'Hark! OpenAmer qaqqutilluarpoq',
          'Repository-mut qanoq nutaat?',
          'Stage-it qaqqutilluarpoq, cursor-it qaqqutilluarpoq',
          'Oqaatigut, uanga ingerlaqqusaq'
        ],
        bodies: [
          'Bug-it, file-it, test-it oqaatigut, uanga scholar-imik pileritsineqartumik diff-imik mending-igsaq.',
          'Code-mik oqaatigut. Læsutigut, revise-igut, patch-imik fair-imik clean-imik immiissaq.',
          'Sivut stack trace-ineq, dream-ineq. Qullineq faylirner, test-ineq runner, report-ineq plainest verse-ineq.',
          'Ammartoq aim-ineq, angut-ineq, nunarsuarmi. Branch-ineq trim-ineq, bug-ineq realm-ineq.',
          'Intent-ineq line-ineq sufficeth. Qullineq, edit-ineq, commit-ineq - history-ineq unblemished-ineq.'
        ]
      },
      surfer: {
        headlines: [
          'Yo dude, task-ineq?',
          'Waves-ineq clean-ineq, code-ineq ready-ineq.',
          "Hangin' ten-ineq prompt-ineq.",
          'Stoked-ineq help-ineq, bro.',
          'Tide-ineq up-ineq, cursor-ineq blinking-ineq.'
        ],
        bodies: [
          'Drop-ineq file-ineq, bug-ineq, gnarly stack trace-ineq - ride-ineq out-ineq. Clean diffs-ineq, green tests-ineq, no wipeouts-ineq.',
          "Paste-ineq repo path-ineq, bug-ineq bumming-ineq you-ineq out-ineq. We'll paddle in-ineq, fix-ineq, paddle out-ineq. Easy-ineq.",
          "Tell-ineq me-ineq vibe-ineq: feature-ineq, refactor-ineq, hotfix-ineq. I'll run-ineq tests-ineq, ship-ineq patch-ineq, keep-ineq mellow-ineq, brah.",
          'Big bug-ineq? Little typo-ineq? Whole rewrite-ineq? Just point-ineq. I handle-ineq code-ineq; you chill-ineq with-ineq rad commits-ineq.',
          'Aammartoq taskit, ataqaq. Qanoq, edit, test, commit-ineq aammartoq, aammartoq aammartoq.'
        ]
      },
      teacher: {
        headlines: [
          'Class-ineq session-ineq',
          'Qanoq aammartoq aammartoq?',
          'Aammartoq aammartoq',
          'Aammartoq aammartoq',
          'Aammartoq aammartoq'
        ],
        bodies: [
          'Aammartoq aammartoq',
          'Aammartoq aammartoq',
          'Aammartoq aammartoq',
          'Aammartoq aammartoq',
          'Aammartoq aammartoq'
        ]
      },
      technical: {
        headlines: [
          'Shell-ineq mounted. Awaiting input.',
          'Agent silaqqaaq neriugaaq',
          'Paratus dispatch-imik',
          'Stdin åbaner',
          'Isiriniit inuulluni'
        ],
        bodies: [
          'Repo-mik, test-imik imaluunniit stack trace-mik utaqqissat. Tools: fs, git, exec, search, patch, http.',
          'Prompt-imik sendillugu tool-it atorluqissagaluarut. Multi-file edits, test runs, git ops, imaluunniit web fetches atorluqissaaat.',
          'Task-imik utaqqissat. Plan-igaluarut, tool-it atorluqissaluarut, output-it verify-igaluarut. Logs stream inline; diffs returned pre-apply.',
          'Natural language imaluunniit structured commands atorluqissaaat. Flow-it: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Change-imik ilisittillugu; diffs imaluunniit test output-it utaqqissaluarut.'
        ]
      },
      uwu: {
        headlines: [
          'uwu inuulluni tikippara!',
          'openamer-san tusarpoq',
          '*mikitsisoq keyboard oqarpoq*',
          'Naammassisilluta katilluta!',
          'Nalunaarutit kissaatigaakka!'
        ],
        bodies: [
          'Ikkutiguk fiili ajortulik imaluunniit anguniagaq — atuassavakku, naammassisissavakku, misilissavakku, tumillu mikisut diff-imut.',
          'Suliaq nalunaaruk, mikigaluarluunniit! Commits issortaatit aamma refactors nukittunngitsut nangissavakka.',
          'Kukkusuutit ikkutiguk! Ajortisoq nassaassavakku, naammassisissavakku, aamma testit nuannarisaqartunik tunissavakka.',
          'Repomik sumiiffik imaluunniit ajortulik tunisigaanga — isumassarsissavakku. Grr ajortulimut, illi nuannarisaqartumik ilimma!',
          'Testit misilissinnaavakka, fiilit allanngortissinnaavakka, PR-it ammassinnaavakka. Nalunaaruk, ikinngut!'
        ]
      }
    },
    fallback: {
      headlines: [
        'Suna nuunniarparput ullumi?',
        'Suna isumaqarpit?',
        'Suna OpenAmer takuniassavaa?',
        'Sumi aallartissinnaarput?',
        'Suna mianersuutissavaa?'
      ],
      bodies: [
        'Tusaavik ajuvoq, nallunik, aammassuseq, allakku misissutit. Takusara repo naammineq pisittut.',
        'Aallaa koodi, apatsit, allakku sappineq. Takusara allagarsiorneq kingornermik.',
        'Tusaavik nallunik, angutsimavoq nallunik, allakku aammassuseq. Ikiorfigara pisittut.',
        'Aallaa ajugaaq, sivumuut, allakku file. Takusara kingornerlutik naammineq qanoq pisittut.',
        'Tusaavik ilisimassatit. Ikiorfigara aammassusermik allakku pisittumik.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mode onniuvoq. Suulutik pisissavut?',
        'Suna ${label} OpenAmer takussaaq?',
        '${label} mode neriuvoq.',
        'Suna ${label} OpenAmer pisissaaq?',
        'Nami kingornerparput?'
      ],
      bodies: [
        'Tusaavik nallunik, file, allakku misissutit. Pisinnaguutinik oqaluutinik pisissara repo-mik.',
        'Aallaa ilisimassat allakku sappineq. Orsivoq pisinnaguutinik inunnik.',
        'Siunneq pitsa, skajja, imaluunniit allat. Naammasaaralleq ulluksajangerpunga.',
        'Aamma tikigut uuni. Aamaalluni tapiliuut suliorarneq kodeqarfikmi.',
        'Taassuma uanek aalajangi, taamaattutik ${label} inunnguksalluni aalajanngua.'
      ]
    }
  },
  menu: {
    file: 'Fiili',
    view: 'Takussaanngitsoq',
    agent: 'Sulersortartoq',
    help: 'Ikiuut',
    newSession: 'Nutaamik atuineq',
    settings: 'Naleqqussuinerit',
    sidebar: 'Saqqaaq',
    fileBrowser: 'Fiilinik nassaarut',
    layoutEditor: 'Inissisimaffiup allaanerit',
    skills: 'Pikkorissat',
    cron: 'Piffissaliussat suliat',
    profiles: 'Profiilit',
    agents: 'Agentit',
    artifacts: 'Sanaartukkat',
    keybinds: 'Tastaturip aqqutissat',
    about: 'OpenAmer pillugu',
    search: 'Ujarneq',
    language: 'Oqaatsit',
    theme: 'Ilersuut',
    themeLight: 'Qumartoq',
    themeDark: 'Taartoq',
    themeSystem: 'Systemi'
  }
})
