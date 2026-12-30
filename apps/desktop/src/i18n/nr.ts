import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// nr — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const nr = defineLocale({
  common: {
    apply: 'Sebenzisa',
    back: 'Emuva',
    save: 'Gcina',
    saving: 'Kuyagcinwa…',
    cancel: 'Khansela',
    change: 'Shintsha',
    choose: 'Khetha',
    clear: 'Sula',
    close: 'Vala',
    collapse: 'Finyeza',
    confirm: 'Qinisekisa',
    connect: 'Xhumanisa',
    connecting: 'Kuyaxhumanisa',
    continue: 'Qhubeka',
    copied: 'Kukotshiwe',
    copy: 'Kotsha',
    copyFailed: 'Ukukotsha kuhlulekile',
    delete: 'Cima',
    docs: 'Amadokhumenti',
    done: 'Kuqediwe',
    error: 'Iphutha',
    expand: 'Nweba',
    failed: 'Kuhlulekile',
    formatJson: 'Fomatha i-JSON',
    free: 'Mahhala',
    loading: 'Iyalayisha…',
    notSet: 'Akukasethwa',
    refresh: 'Vuselela',
    remove: 'Susa',
    replace: 'Faka esikhundleni',
    retry: 'Zama futhi',
    run: 'Gijima',
    send: 'Thumela',
    set: 'Setha',
    skip: 'Tshelela',
    update: 'Hlaziya',
    on: 'Vuliwe',
    off: 'Valiwe',
    tryHint: term => `Prøv “${term}”`
  },
  fileMenu: {
    revealFinder: 'Veza ku-Finder',
    revealExplorer: 'Veza ku-File Explorer',
    revealFileManager: 'Vula ifolda equkethe',
    revealInSidebar: 'Veza kusihlahla samafayela',
    copyPath: 'Kopa indlela',
    copyRelativePath: 'Kopa indlela ehambelanako',
    rename: 'Qamba kabusha…',
    delete: 'Susa',
    renameTitle: 'Qamba kabusha',
    renameLabel: 'Ibizo elitsha',
    deleteBody: 'Izothuthelwa endaweni yokulahla — ungayibuyisela lapho.',
    pathCopied: 'Indlela ikotshiwe',
    deleteTitle: name => `Slett ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop ilungile',
    steps: {
      connectingGateway: 'Kuxhumanisa isango ledesktop ebukhoma',
      loadingSettings: 'Kulayisha izilungiselelo ze-OpenAmer',
      loadingSessions: 'Kulayisha amaseshini akamuva',
      startingDesktopConnection: 'Kuqala uxhumano lwedesktop',
      startingOpenAmerDesktop: 'Kuqala OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Inqubo yangemuva ye-OpenAmer iphumile.',
      backgroundExitedDuringStartup: 'Inqubo yangemuva ye-OpenAmer iphumile ngesikhathi sokuqala.',
      backendStopped: 'I-backend imile',
      desktopBootFailed: 'Ukuqala kwedesktop kwehlulekile.',
      gatewayConnectionLost: 'Ukuxhumana nesango kulahlekile',
      gatewaySignInRequired: 'Kudingeka ukungena esangweni',
      ipcBridgeUnavailable: 'Ibhuloho le-IPC ledeskithophu alitholakali.'
    },
    failure: {
      title: 'U-OpenAmer akakwazanga ukuqala',
      description:
        'Isango elingemuva alivukanga. Zama elinye lamanyathelo okubuyisela ngezansi. Akukho lapha okususa izingxoxo zakho noma izilungiselelo.',
      remoteTitle: 'Kudingeka ukungena esangweni elikude',
      remoteDescription:
        'Iseshini yakho yesango elikude iphelile. Ngena futhi ukuze uxhume kabusha. Akukho lapha okususa izingxoxo zakho noma izilungiselelo.',
      retry: 'Zama futhi',
      repairInstall: 'Lungisa ukufakwa',
      useLocalGateway: 'Sebenzisa isango lendawo',
      gatewaySettings: 'Izilungiselelo zesango',
      back: 'Emuva',
      openLogs: 'Vula amalogi',
      repairHint: 'Ukulungisa kuphinda kusebenzise isifaki futhi kungathatha imizuzu embalwa kumshini omutsha.',
      signOutAndSignIn: 'Phuma bese ungena',
      remoteFailureHint:
        'Hlola i-URL yesango nokungena ngaphansi kwezilungiselelo zesango, noma shintsha uye esangweni lendawo.',
      hideRecentLogs: 'Fihla amalogi akamuva',
      showRecentLogs: 'Khombisa amalogi akamuva',
      signedInTitle: 'Ungene',
      signedInMessage: 'Ixhuma kabusha esangweni elikude…',
      signInIncompleteTitle: 'Ukungena akukapheleli',
      signInIncompleteMessage: 'Ifasitela lokungena livaliwe ngaphambi kokuthi ukuqinisekisa kugcine.',
      signInFailed: 'Ukungena kuhlulakele',
      signInToRemoteGateway: 'Ngena ku-gateway ekude',
      identityProvider: 'umhlinzeki wakho wobunjalo',
      remoteSignInHint: signInLabel =>
        `Logger ut av den lagrede eksterne nettlesersesjonen, og åpner deretter ${signInLabel}. Bruk lokal gateway for å bytte til den innebygde backend i stedet.`,
      signInWithProvider: provider => `Logg inn med ${provider}`
    },
    desktopBootFailedWithMessage: message => `Oppstart av skrivebord mislyktes: ${message}`
  },
  notifications: {
    region: 'Izaziso',
    hide: 'Fihla',
    show: 'Khombisa',
    clearAll: 'Sula koke',
    dismiss: 'Susa isaziso',
    details: 'Imininingwane',
    copyDetail: 'Kopa imininingwane',
    copyDetailFailed: 'Akukwazekanga ukukopa imininingwane yesaziso',
    backendOutOfDateTitle: 'I-backend iphelelwe yisikhathi',
    backendOutOfDateMessage:
      'I-backend yakho ye-OpenAmer indala kunalokhu kwakhiwe kwe-desktop, futhi kungenzeka ingasebenzi kahle. Yibuyekeze ukuze zihambisane.',
    installMethodUnsupportedTitle: 'Indlela yokufaka engasekelwe',
    updateOpenAmer: 'Buyekeza i-OpenAmer',
    updateReadyTitle: 'Ukubuyekeza kukulungele',
    seeWhatsNew: 'Bona okutjha',
    errors: {
      elevenLabsNeedsKey: 'I-ElevenLabs STT idinga ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'I-ElevenLabs yale i-API key (401).',
      gatewayAuthFailed: 'Ukuqinisekisa kwe-Gateway kuhlulekile — hlola i-API_SERVER_KEY yakho.',
      methodNotAllowed:
        'I-backend yedesktop yale isicelo leso (405 Method Not Allowed). Zama ukuqalisa kabusha i-OpenAmer Desktop.',
      microphonePermission: 'Imvume yemakrofoni yenqatshiwe.',
      openaiRejectedApiKey: 'I-OpenAI yale i-API key.',
      openaiTtsNeedsKey: 'I-OpenAI TTS idinga i-VOICE_TOOLS_OPENAI_KEY namkha i-OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI avviste API-nøkkelen (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Hlela i-speech-to-text ukuthi isebenzise imodi yezwi.',
      couldNotStartSession: 'Akukwazekanga ukuqala iseshini yezwi.',
      microphoneAccessDenied: 'Ukufinyelela emakrofonini kunqatshiwe.',
      microphoneConstraintsUnsupported: 'Imikhawulo yemakrofoni ayisekelwa yile divayisi.',
      microphoneFailed: 'Imakrofoni ihlulekile.',
      microphoneInUse: 'Imakrofoni isetshenziswa kakade yi-app enye.',
      microphonePermissionDenied: 'Imvume yemakrofoni yenqatshiwe.',
      microphoneStartFailed: 'Akukwazekanga ukuqala ukurekhoda ngemakrofoni.',
      microphoneUnsupported: 'Le runtime ayisekeli ukurekhoda ngemakrofoni.',
      noMicrophone: 'Akutholakalanga imakrofoni.',
      noSpeechDetected: 'Akutholakalanga ukukhuluma.',
      playbackFailed: 'Ukudlala izwi kuhlulekile.',
      recordingFailed: 'Ukurekhoda izwi kuhlulekile.',
      transcriptionFailed: 'Ukuguqulwa kwezwi kube umbhalo kuhlulekile.',
      transcriptionUnavailable: 'Ukutlolwa kwelizwi akukatholakali.',
      tryRecordingAgain: 'Zama ukurekhoda godu.',
      unavailable: 'Ilizwi alitholakali.'
    },
    native: {
      approvalTitle: 'Kudingeka imvume.',
      approveAction: 'Vuma.',
      rejectAction: 'Ala.',
      inputTitle: 'Kudingeka okokufaka.',
      inputBody: 'OpenAmer ilindele impendulo yakho.',
      turnDoneTitle: 'OpenAmer iqedile.',
      turnDoneBody: 'Impendulo isilungile.',
      turnErrorTitle: 'Umjikelo uhlulekile.',
      backgroundDoneTitle: 'Umsebenzi wangemuva uqedile.',
      backgroundFailedTitle: 'Umsebenzi wangemuva uhlulekile.',
      creditsTitle: 'Amakhredithi.'
    },
    more: count => `${count} okhunye ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} itjhuguluko elitjha${count === 1 ? '' : 's'} liyatholakala.`
  },
  billingBlock: {
    titleOpenamer: 'Amakhredithi e-OpenAmer aphelile.',
    fallbackMessage: 'I-akhawunti yakho iphelelwe amakhredithi. Faka amakhredithi ukuze uqhubeke.',
    openBilling: 'Vula ibhili.',
    addCredits: 'Faka amakhredithi.',
    dismiss: 'Vala.',
    titleProvider: provider => `Ingen kreditter igjen — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Fihla ibha yohlangothi.',
    showSidebar: 'Vis sidelinje',
    search: 'Funa',
    searchTitle: 'Søk etter økter, visninger og handlinger',
    swapSidebarSides: 'Bytt sidelinje-sider',
    swapSidebarSidesTitle: 'Bytt sidene for økter og filbehandler',
    hideRightSidebar: 'Skjul høyre sidelinje',
    showRightSidebar: 'Vis høyre sidelinje',
    muteHaptics: 'Demp haptikk',
    unmuteHaptics: 'Slå på haptikk',
    openSettings: 'Åpne innstillinger',
    openStarmap: 'Åpne minnegraf',
    openKeybinds: 'Tastatursnarveier',
    layoutEditor: 'Oppsettredigerer',
    layoutEditorTitle: 'Oppsettredigerer — ⌘-klikk tilbakestiller oppsettet',
    minimize: 'Nciphisa',
    maximize: 'Andisa',
    closeWindow: 'Vala'
  },
  keybinds: {
    actions: {
      'session.prev': 'Iseshini edlulileyo',
      'session.slot.1': 'Tshintshela kuseshini yakamuva 1',
      'session.slot.2': 'Tshintshela kuseshini yakamuva 2',
      'session.slot.3': 'Tshintshela kuseshini yakamuva 3',
      'session.slot.4': 'Tshintshela kuseshini yakamuva 4',
      'session.slot.5': 'Tshintshela kuseshini yakamuva 5',
      'session.slot.6': 'Tshintshela kuseshini yakamuva 6',
      'session.slot.7': 'Tshintshela kuseshini yakamuva 7',
      'session.slot.8': 'Tshintshela kuseshini yakamuva 8',
      'session.slot.9': 'Tshintshela kuseshini yakamuva 9',
      'session.focusSearch': 'Sesha iiseshini',
      'session.togglePin': 'Phina / khulula iseshini yamanje',
      'workspace.newWorktree': 'I-worktree entsha',
      'composer.focus': 'Gxila kumqambi',
      'composer.modelPicker': 'Vula isikhethi semodeli',
      'composer.voice': 'Qala / yeka ingxoxo yezwi',
      'view.toggleSidebar': 'Guqula ibha yeeseshini eseceleni',
      'view.toggleRightSidebar': 'Guqula isiphequluli samafayela',
      'view.toggleReview': 'Guqula ipane yokubuyekeza',
      'view.showFiles': 'Khombisa isiphequluli samafayela',
      'view.showTerminal': 'Tjhentjha itheminali',
      'view.newTerminal': 'Ithemineli entsha',
      'view.nextTerminal': 'Ithemineli elilandelako',
      'view.prevTerminal': 'Ithemineli eledlulileko',
      'view.closeTerminal': 'Vala itheminali',
      'view.terminalSelection': 'Thumela okukhethiweko kutheminali kumqambi',
      'view.closeTab': 'Vala ithebhu',
      'view.reopenTab': 'Vula futhi ithebhu evaliweko',
      'view.flipPanes': 'Tjhentjha amacala ebar yeseceleni',
      'appearance.toggleMode': 'Tjhentjha ukukhanya / ubumnyama',
      'profile.default': 'Tjhentjhela kuprofayili ejayelekileko',
      'profile.switch.1': 'Tjhentjhela kuprofayili 1',
      'profile.switch.2': 'Tjhentjhela kuprofayili 2',
      'profile.switch.3': 'Tjhentjhela kuprofayili 3',
      'profile.switch.4': 'Tjhentjhela kuprofayili 4',
      'profile.switch.5': 'Tjhentjhela kuprofayili 5',
      'profile.switch.6': 'Tjhentjhela kuprofayili 6',
      'profile.switch.7': 'Tjhentjhela kuprofayili 7',
      'profile.switch.8': 'Tjhentjhela kuprofayili 8',
      'profile.switch.9': 'Tjhentjhela kuprofayili 9',
      'composer.help': 'Usizo olusheshako',
      'composer.history': 'Ukujikela iphopover / umlando',
      'composer.cancel': 'Vala iphopover · rhoxisa ukusebenza',
      'keybinds.openPanel': 'Åpne tastatursnarveier',
      'nav.commandPalette': 'Åpne kommandopanel',
      'nav.commandCenter': 'Åpne kommandocenter',
      'nav.settings': 'Åpne innstillinger',
      'nav.profiles': 'Åpne profiler',
      'nav.skills': 'Åpne ferdigheter',
      'nav.messaging': 'Åpne meldinger',
      'nav.artifacts': 'Åpne artefakter',
      'nav.cron': 'Åpne planlagte jobber',
      'nav.agents': 'Åpne agenter',
      'session.new': 'Ny økt',
      'session.newTab': 'Ny øktfane',
      'session.newWindow': 'Nytt vindu',
      'session.next': 'Neste økt',
      'profile.switch.10': 'Bytt til profil 10',
      'profile.switch.11': 'Bytt til profil 11',
      'profile.switch.12': 'Bytt til profil 12',
      'profile.switch.13': 'Bytt til profil 13',
      'profile.switch.14': 'Bytt til profil 14',
      'profile.switch.15': 'Bytt til profil 15',
      'profile.switch.16': 'Bytt til profil 16',
      'profile.switch.17': 'Bytt til profil 17',
      'profile.switch.18': 'Bytt til profil 18',
      'profile.next': 'Neste profil',
      'profile.prev': 'Forrige profil',
      'profile.toggleAll': 'Veksle visning av alle profiler',
      'profile.create': 'Opprett profil',
      'composer.send': 'Send melding',
      'composer.newline': 'Faka umuda omutjha',
      'composer.steer': 'Nqophisa ithuba eliragako',
      'composer.queue': 'Faka umlayezo erhelweni',
      'composer.sendQueued': 'Thumela ithuba elilandelako eliserhelweni',
      'composer.mention': 'Khomba amafayela, amafolda, URLs',
      'composer.slash': 'Irhelo lemiyalo ethoma ngo-/'
    },
    title: 'Tastatursnarveier',
    subtitle: open => `Klikk på en snarvei for å binde den på nytt · ${open} åpner dette panelet på nytt.`,
    search: 'Søk etter snarveier…',
    rebind: 'Binde på nytt',
    reset: 'Tilbakestill til standard',
    resetAll: 'Tilbakestill alt',
    pressKey: 'Trykk på en tast…',
    set: 'sett',
    conflictWith: label => `Også bundet til “${label}”`,
    categories: {
      composer: 'Skriver',
      profiles: 'Amaphrofayili',
      session: 'Isetjhini',
      navigation: 'Ukuzulazula',
      view: 'Vis'
    }
  },
  language: {
    label: 'Ulimi',
    description: 'Khetha ulimi lwe-interface yedesktop.',
    saving: 'Kugcinwa ulimi…',
    saveError: 'Ukubuyekeza ulimi kuhlulekile',
    switchTo: 'Tjhentjha ulimi',
    searchPlaceholder: 'Sesha iilimi…',
    noResults: 'Akukho iilimi ezitholakeleko'
  },
  settings: {
    closeSettings: 'Vala iisetingi',
    exportConfig: 'Khupha ikhonfigi',
    importConfig: 'Ngenisa ikhonfigi',
    resetToDefaults: 'Buyisela kokuqala',
    resetConfirm: 'Buyisela zonke iisetingi kumadefault we-OpenAmer?',
    exportFailed: 'Ukukhupha kuhlulekile',
    resetFailed: 'Ukubuyisela kuhlulekile',
    nav: {
      providers: 'Abahlinzeki',
      providerAccounts: 'Ama-akhawunti',
      providerApiKeys: 'Iingcinyane ze-API',
      providerCustomEndpoints: 'Amaphoyinti wokuphela wokwezifiso',
      gateway: 'Isango',
      apiKeys: 'Amathuluzi nezikhi',
      keybinds: 'Izifinyezo zekhibhodi',
      keysTools: 'Amathuluzi',
      keysSettings: 'Amasetingi',
      archivedChats: 'Iingxoxo ezigciniwe',
      about: 'Mayelana',
      billing: 'Ukubhila',
      notifications: 'Izaziso',
      plugins: 'Amaplagi',
      mcp: 'MCP',
      groups: {
        chat: 'Incoko neempendulo',
        connect: 'Ukufikelela neekhiye',
        behavior: 'Ukuziphatha',
        surface: 'Isihlanganisi',
        system: 'Ihlelo'
      },
      appearanceViews: {
        display: 'Ukubonisa',
        language: 'Ulimi',
        pet: 'Umngane',
        theme: 'Itimu'
      },
      modelViews: {
        main: 'Imodeli eyinhloko',
        fallback: 'Iimodeli zokuphindisela',
        auxiliary: 'Iimodeli ezisizako',
        subagents: 'Ama-agent angaphansi',
        moa: 'Umxube wama-Agent'
      }
    },
    plugins: {
      title: 'Amaplagi wedeskithophu',
      blurb:
        'Izandiso ze-UI ezilayishwe kule app — zihlanganiswe ne-build, noma zifakwe kufolda ye-desktop-plugins (kufaka naleyo i-OpenAmer eyibhalayo). Ukukhubaza kukhipha i-plugin bukhoma futhi kuhlala ngemva kokuqalisa kabusha.',
      openFolder: 'Vula ifolda yamaplagi',
      rescan: 'Skena futhi',
      reveal: 'Veza kumphathi wefayela',
      enable: 'Vula',
      disable: 'Khubaza',
      failed: 'kuhlulekile',
      empty: 'Awekho ama-plugini wedesktopu afakiweko.',
      kinds: {
        bundled: 'kuhlangene',
        disk: 'kudiski',
        runtime: 'isikhathi sokusebenza'
      },
      count: n => `${n} ifakiwe`,
      manage: 'Lawula ama-plugin e-agent'
    },
    notifications: {
      title: 'Izaziso',
      intro:
        'Izaziso zedesktopu zomdabu, zihlukene nama-toast angaphakathi kohlelo. Lezi zingezasekhaleni — ikhompyutha ngayinye igcina amasethingi ayo.',
      enableAll: 'Vula izaziso',
      enableAllDesc: 'Isiwichi esikhulu. Cima lesi ukuthulisa zonke izaziso ezingezansi.',
      focusedHint: 'Izexwayiso zokuqeda zikhala kuphela ngesikhathi i-OpenAmer isengemuva.',
      kinds: {
        approval: {
          label: 'Kudingeka imvume',
          description: 'Umyalo ulindele ukuthi uwuvume noma uwenqabe.'
        },
        input: {
          label: 'Kudingeka okokufaka',
          description: 'I-OpenAmer ibuze umbuzo noma idinga iphasiwedi noma imfihlo.'
        },
        turnDone: {
          label: 'Impendulo isilungile',
          description: 'Umjikelezo uqedile ngesikhathi i-OpenAmer isengemuva.'
        },
        turnError: {
          label: 'Umjikelezo uhlulekile',
          description: 'Umjikelezo uphele ngephutha.'
        },
        backgroundDone: {
          label: 'Umsebenzi wangemuva uqedile',
          description: 'Umyalo wetheminali osemva uqedile.'
        },
        credits: {
          label: 'Izexwayiso zekhredithi',
          description: 'Ukufikelela kwekhredithi kumisiwe noma kubuyiselwe.'
        }
      },
      test: 'Thumela isaziso sokuhlola',
      testTitle: 'OpenAmer',
      testBody: 'Izaziso ziyasebenza.',
      testSent:
        'Kuthunyelwe ukuhlola. Uma kungabonakali lutho, hlola izimvume zezaziso ze-OS yakho kanye nokuthi Ukugxila/Ukungaphazanyiswa.',
      testUnsupported: 'Lesi simiso asisekeli izaziso zomdabu.',
      completionSoundTitle: 'Umsindo wokuqeda',
      completionSoundDesc: 'Kudlalwa lapho ithuba le-ejenti liphela. Khetha okusetwe bese uqala ukukubona lapha.',
      completionSoundPreview: 'Buka kuqala'
    },
    sections: {
      model: 'Imodeli',
      chat: 'Ingxoxo',
      appearance: 'Ukubukeka',
      workspace: 'Indawo yokusebenza',
      safety: 'Ukuphepha',
      memory: 'Imemori nomongo',
      voice: 'Izwi',
      advanced: 'Okuthuthukile'
    },
    searchPlaceholder: {
      about: 'Mayelana ne-OpenAmer Desktop',
      config: 'Sesha izilungiselelo...',
      gateway: 'Ukuxhumana kwesango...',
      keys: 'Phendla okhiye be-API...',
      mcp: 'Phendla amaseva e-MCP...',
      sessions: 'Phendla amasession agciniwe...'
    },
    appearance: {
      embedsTitle: 'Ama-Embed angaphakathi',
      embedsDesc:
        'Iziboniso ezinothileko zilayishwa kumasayithi wabanye (YouTube, X, …). Buza kukhombisa indawo yokubamba kuze kube uvumela ngakunye; Njalo kuzilayisha ngokuzenzakalela; Cimile kugcina izixhumanisi ezilula.',
      embedsAsk: 'Buza',
      embedsAlways: 'Njalo',
      embedsOff: 'Cimile',
      product: 'Umkhiqizo',
      productDesc: 'Umsebenzi wethuluzi osebenziseka kalula nemifinyezo emifitjhani.',
      technical: 'Kobuchwepheshe',
      technicalDesc: 'Faka ama-arg nemiphumela yethuluzi eluhlaza kanye nemininingwane yeleveli ephasi.',
      themeTitle: 'Ithemu',
      themeDesc: 'Amaphalehti wedesktop kuphela. Imodi ekhethiweko isetjenziswa phezulu.',
      installTitle: 'Faka kusuka ku-VS Code',
      installDesc:
        'Namathisela i-ID yesandiso se-Marketplace (isb. dracula-theme.theme-dracula) ukuguqula ithemu yemibala yayo ibe yiphalehti yedesktop.',
      installButton: 'Faka',
      installing: 'Kuyafakwa…',
      installError: 'Akukwazekanga ukufaka leyo themu.',
      removeTheme: 'Susa ithemu',
      importedBadge: 'Kungenisiwe',
      pet: {
        title: 'Isilwane',
        intro:
          'Yamukela i-mascot ye-petdex ephilayo entanta phezu kohlelo futhi esabela kulokho OpenAmer ekwenzayo — igijima ngesikhathi amathuluzi asebenza, ijabula lapho kuphumelela, futhi icaphuka lapho kunamaphutha.',
        restartHint:
          'Izilwane zidinga ukuqalisa kabusha ngokushesha — uhlelo olusebenzayo luqale ngaphambi kokuthi lesi sici sengezwe. Phuma bese uvula OpenAmer futhi, bese ubuya lapha.',
        on: 'Vula',
        off: 'Cima',
        scaleTitle: 'Usayizi',
        scaleDesc: 'Shintsha usayizi we-mascot entantayo. Kusebenza kuyo yonke indawo ngokushesha.',
        roamTitle: 'Zulazula',
        roamDesc: 'Vumela isilwane ukuba sizulazule efasiteleni ngokwaso ngesikhathi singasebenzi.',
        chooseTitle: 'Khetha isilwane',
        chooseDesc: 'Ukukhetha kuyasifaka (uma kudingekile) futhi kuyasenza sisebenze.',
        searchPlaceholder: 'Sesha izilwane…',
        unreachable: 'Akukwazekanga ukufinyelela igalari ye-petdex. Hlola uxhumano lwakho bese uvula leli khasi futhi.',
        installedTag: 'kufakiwe',
        generatedTag: 'Kukhiqiziwe',
        deleteBody: 'Lokhu kususa isilwane unaphakade — asikwazi ukufakwa futhi.',
        deleteConfirm: 'Susa',
        renameTitle: 'Qamba kabusha isilwane',
        renamePlaceholder: 'Qamba isilwane sakho',
        renameSave: 'Gcina',
        noneAvailable: 'Azikho izilwane ezikhona ukuthi zivulwe manje.',
        turnOnFailed: 'Akukwazekanga ukuvula isifuyiwa.',
        turnOffFailed: 'Akukwazekanga ukucima isifuyiwa.',
        noMatch: query => `Azikho iimfuywa ezikhambelana ne-"${query}".`,
        countCapped: (cap, total) => `Kuvezwa ${cap} kwezingu-${total} — tlola ukunciphisa irhelo.`,
        count: n => `${n} isifuywa${n === 1 ? '' : 's'}.`,
        uninstall: name => `Susa i-${name}`,
        delete: name => `Susa ${name}`,
        deleteTitle: name => `Susa ${name}?`,
        rename: name => `Thiya ${name} kabutjha`,
        exportPet: name => `Khuphela ${name} ngaphandle`,
        adoptFailed: slug => `Akukghonakalanga ukwamukela ${slug}`,
        uninstallFailed: slug => `Akukghonakalanga ukukhupha ${slug}`,
        renameFailed: slug => `Akukghonakalanga ukuthiya ${slug} kabutjha`,
        exportFailed: slug => `Akukghonakalanga ukukhuphela ${slug} ngaphandle`
      },
      title: 'Ukubukeka',
      intro:
        'Lokhu kuyizintando zokubonisa zedesktop kuphela. Imodi ilawula ukukhanya; itheme ilawula iphalethi yombala wokugqamisa nesitayela sendawo yengxoxo.',
      colorMode: 'Imodi Yombala',
      colorModeDesc: 'Khetha imodi eqinileko noma yekela i-OpenAmer ilandele isettingi yesistimu yakho.',
      toolViewTitle: 'Ukubonisa Ukubizwa Kwethuluzi',
      toolViewDesc:
        'Umkhiqizo ufihla imithwalo yethuluzi eluhlaza; Okobuchwepheshe kubonisa okokufaka/okuphumako okuphelele.',
      uiScaleTitle: 'Isikali se-UI',
      translucencyTitle: 'Ukukhanyela Kwewindi',
      translucencyDesc: 'Bona idesktop yakho kulo lonke iwindi. Ku-macOS ne-Windows kuphela.',
      backdropTitle: 'Isendlalelo Sengxoxo',
      backdropDesc: 'Umfanekiso ofiphele wesithombe ngemuva kwengxoxo.',
      uiScaleDesc: (percent: number) =>
        `Ilungisa ubukhulu bombhalo neenlawuli kiyo yoke i-app. I-Cmd/Ctrl eno-+, - no-0 nayo iyasebenza. Kwanje: ${percent}%.`,
      embedsReset: (count: number) => `Setha kabutjha ${count} evunyelweko ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Ilondolozelwe iphrofayili ${profile} — iphrofayili ngayinye igcina itimu yayo.`,
      installPlaceholder: 'umtjhicileli.isandiso',
      installed: name => `Kufakwe i-“${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Iluvu ye-neon emhlabeni — i-terminal ye-matrix',
        ember: 'I-crimson efudumele ne-bronze — imizwa ye-forge',
        midnight: 'I-blue-violet ejulule nezinto ezibanda',
        mono: 'I-grayscale ehlanzekile — minimal futhi igxile',
        openamer: 'Akwotshwa okumaphutha ngamaphuzu aluhlaza we-OpenAmer',
        'openamer-2026': 'Iya-grey ezindleni, izenzo ezisedu kufinye, umhleli wepill — isilinganiso sika-2026',
        slate: 'I-blue eluhlaza okweslathe — ithema yomhleli ohloniphayo',
        'openamer-2027':
          'Iphepha elinezingqimba lendawo yokudweba, ubumnyama obufana ne-obsidian, isignali eyodwa eluhlaza okwesibhakabhaka — izinga lika-2027'
      },
      themeSearchPlaceholder: 'Sesha ithema yakho noma i-VS Code Marketplace…',
      themeMarketplaceTag: 'Kusuka e-VS Code Marketplace'
    },
    modeOptions: {
      light: {
        label: 'Okukhanyayo',
        description: 'Iindawo zedesktop ezikhanyayo'
      },
      dark: {
        label: 'Okumnyama',
        description: 'Indawo yokusebenza engakhanyi kakhulu'
      },
      system: {
        label: 'Isistimu',
        description: 'Landela ukubukeka kwe-OS'
      }
    },
    about: {
      heading: 'I-Deskithophu ye-OpenAmer',
      versionUnavailable: 'Inguqulo ayitholakali',
      updates: 'Izibuyekezo',
      checkNow: 'Hlola manje',
      checking: 'Kuyahlolwa…',
      seeWhatsNew: 'Bona okutsha',
      updateNow: 'Buyekeza manje',
      releaseNotes: 'Amanothi wokukhululwa',
      onLatest: 'Usenguqulweni yakamuva.',
      installing: 'Isibuyekezo siyafakwa manje.',
      cantUpdate: 'Le build ayikwazi ukuzibuyekeza ngaphakathi kohlelo.',
      cantReach: 'Asikwazanga ukufinyelela kuseva yezibuyekezo.',
      tapCheck: 'Thepha "Hlola manje" ukuze uhlole izibuyekezo.',
      justNowSuffix: '· manje nje',
      automaticUpdates: 'Izibuyekezo ezizenzakalelayo',
      automaticUpdatesDesc:
        'I-OpenAmer ihlola izibuyekezo ngokuzenzakalelayo ngemuva futhi ikwazise lapho esinye sesilungile.',
      never: 'ngeze',
      justNow: 'manje nje',
      version: value => `Inguqulo ${value}`,
      updateReady: count =>
        `Isibuyekezo esitjha sesilungile (sifaka amatjhuguluko angu-${count}${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Kugcine kuhlolwe ${age}`,
      branchCommit: (branch, commit) => `Igatja ${branch} · Isibopho ${commit}`,
      minAgo: count => `Emizuzwini e-${count} edlulileko`,
      hoursAgo: count => `Ema-irini a-${count} adlulileko`,
      daysAgo: count => `Emalangeni a-${count} adlulileko`
    },
    config: {
      none: 'Akukho',
      noneParen: '(akukho)',
      builtinOnly: 'Okwakhiwe ngaphakathi kuphela',
      notSet: 'Akusethwanga',
      commaSeparated: 'amanani ahlukaniswe ngekhefana',
      loading: 'Kulayisha isetho se-OpenAmer...',
      emptyTitle: 'Akukho okumiselwayo',
      emptyDesc: 'Lesi sigaba asinazo izetho ezilungisekayo.',
      failedLoad: 'Izetho zehlulekile ukulayisha',
      autosaveFailed: 'Ukugcina okuzenzakalelayo kuhlulekile',
      imported: 'Isetho singenisiwe',
      invalidJson: 'I-JSON yesetho ayilungile',
      keepAwakeTitle: 'Gcina ikhompyutha ivukile',
      keepAwakeDesc:
        'Vimbela lo mshini ukulala isikhathi eside ukuze imisebenzi yasebusuku iqhubeke. Isibonisi singasafiphalisa.'
    },
    credentials: {
      pasteKey: 'Namathisela ukhiye',
      optional: 'Akusibopho',
      enterValueFirst: 'Faka inani kuqala.',
      couldNotSave: 'Akukwazekanga ukugcina imininingwane yokungena.',
      remove: 'Susa',
      getKey: 'Thola ukhiye',
      saving: 'Kuyagcinwa',
      pasteLabelKey: label => `Namathisela isihluthulelo se-${label}`
    },
    envActions: {
      credentialActions: 'Izenzo zekhredenshali',
      manageInKeys: 'Phatha kumakhiye we-API',
      docs: 'Imibhalo',
      hideValue: 'Fihla inani',
      revealValue: 'Veza inani',
      replace: 'Faka esikhundleni',
      set: 'Beka',
      clear: 'Sula',
      actionsFor: label => `Izenzo ze-${label}`
    },
    gateway: {
      loading: 'Kulayishwa izilungiselelo zesango...',
      unavailableTitle: 'Izilungiselelo zesango azitholakali',
      unavailableDesc: 'Ibhuloho le-IPC ledeskithophu alivezi izilungiselelo zesango.',
      title: 'Ukuxhumana kwesango',
      envOverride: 'ukweqa kwe-env',
      intro:
        'I-OpenAmer Desktop iqala isango layo lendawo ngokujwayelekile. Sebenzisa isango elikude nxa ufuna le-app ilawule i-backend ye-OpenAmer esivele isebenza komunye umtshini namkha ngemva kwe-proxy ethembekileyo. Khetha iphrofayili ngezantsi ukuze uyinike i-hosti yayo ekude.',
      appliesTo: 'Kusebenza ku',
      allProfiles: 'Wonke amaphrofayili',
      defaultConnection: 'Ukuxhumana okuzenzakalelayo kuwo wonke amaphrofayili angenakho ukweqa kwawo.',
      envOverrideTitle: 'Izinto eziguquguqukayo zendawo zilawula le seshini yedeskithophu.',
      envOverrideDesc:
        'Susa i-OPENAMER_DESKTOP_REMOTE_URL kanye ne-OPENAMER_DESKTOP_REMOTE_TOKEN ukuze usebenzise isilungiselelo esigciniwe ngezantsi.',
      modeTitle: 'Imodi yokuxhumana',
      localTitle: 'Isango lendawo',
      localDesc:
        'Qala i-backend ye-OpenAmer yangasese ku-localhost. Lokhu kuyijwayelekile futhi kusebenza ngaphandle kwe-inthanethi.',
      inheritTitle: 'Sebenzisa isango elijwayelekile',
      inheritDesc: 'Susa ukweqa kwaleli phrofayili futhi usebenzise ukuxhumana okujwayelekile.',
      remoteTitle: 'Isango elikude',
      remoteDesc: 'Xhuma le shell yedesktop ku-backend ye-OpenAmer ekude.',
      remoteAuthHint:
        'Amasango aphethwe asebenzisa i-OAuth noma igama lomsebenzisi nephasiwedi; lawo aziphethe ngokwawo angase asebenzise ithokheni yesesheni.',
      cloudDesc:
        'Ngena kanye ku-OpenAmer Cloud bese ukhetha kuma-agent akwi-akhawunti yakho — akukho URL okufanele uyinamathisele.',
      cloudSignIn: 'Ngena ku-OpenAmer Cloud',
      cloudSignedIn: 'Ungene ku-OpenAmer Cloud',
      cloudNeedsSignIn: 'Ngena ku-OpenAmer Cloud ukuze uthole ama-agent akwi-akhawunti yakho.',
      cloudSignedInDesc: 'Ungene. Khetha i-agent ngezansi; isesheni izibuyekeza ngokuzenzakalelayo.',
      cloudAgentsTitle: 'Ama-agent akho',
      cloudOrgPickerTitle: 'Khetha inhlangano',
      cloudOrgSelect: 'Khetha',
      cloudOrgChange: 'Shintsha inhlangano',
      cloudLoadingAgents: 'Kulayishwa ama-agent akho…',
      cloudNoAgents: {
        before: 'Akukho ma-agent atholakele kule akhawunti. Dala eyodwa ku-',
        linkText: 'Iphothali ye-OpenAmer',
        after: ', bese uyavuselela.'
      },
      cloudRefresh: 'Vuselela',
      cloudConnect: 'Xhuma',
      cloudConnecting: 'Kuyaxhumeka…',
      cloudDiscoverFailed: 'Akukwazekanga ukulayisha ama-agent akho e-OpenAmer Cloud',
      cloudConnectFailed: 'Akukwazekanga ukuxhuma kuleyo agent',
      cloudSignInFailed: 'Ukungena kwe-OpenAmer Cloud akuphumelelanga',
      cloudSignedOutTitle: 'Uphumile ku-OpenAmer Cloud',
      cloudSignedOutMessage: 'Iseshini ye-OpenAmer Cloud icishiwe.',
      cloudConnectedTitle: 'Kuxhunyiwe',
      cloudConnectedPill: 'Kuxhunyiwe',
      cloudAgentProvisioning: 'Kuyalungiselelwa…',
      remoteUrlTitle: 'I-URL ekude',
      remoteUrlDesc:
        'I-URL yesisekelo yengemuva yedashbhodi ekude. Ama-prefix endlela ayasekelwa, isibonelo /openamer.',
      probing: 'Kuhlolwa ukuthi le sango liqinisekisa kanjani…',
      probeError:
        'Akukwazekanga ukufinyelela kule sango okwamanje. Hlola i-URL — indlela yokuqinisekisa izobonakala uma isiphendulile.',
      signedIn: 'Ungene',
      signIn: 'Ngena',
      signOut: 'Phuma',
      authTitle: 'Ukuqinisekisa ubunikazi',
      authSignedInPassword:
        'Leli sango lisebenzisa igama lomsebenzisi nephasiwedi. Ungenele; iseshini iyazivuselela ngokuzenzakalela.',
      authSignedInOauth: 'Leli sango lisebenzisa i-OAuth. Ungenele; iseshini iyazivuselela ngokuzenzakalela.',
      authNeedsPassword: 'Leli sango lisebenzisa igama lomsebenzisi nephasiwedi. Ngena ukugunyaza le app yedesktop.',
      tokenTitle: 'Ithokheni yeseshini',
      tokenDesc:
        'Ithokheni yeseshini yedashibhodi esetshenziselwa ukufinyelela kwe-REST ne-WebSocket. Shiya kungenalutho ukugcina ithokheni egciniwe.',
      savedToken: 'Kugciniwe',
      pasteSessionToken: 'Namathisela ithokheni yeseshini',
      testRemote: 'Hlola okukude',
      saveForRestart: 'Gcina ukuqalisa kabusha okulandelayo',
      saveAndReconnect: 'Gcina bese uxhumanisa kabusha',
      diagnostics: 'Ukuxilonga',
      diagnosticsDesc: 'Veza `desktop.log` kumphathi wakho wamafayela — kuyasiza uma isango lihluleka ukuqala.',
      openLogs: 'Vula amalogi',
      incompleteTitle: 'Isango lokude aliphelele',
      incompleteSignIn: 'Faka i-URL yokude bese ungena ngaphambi kokushintshela kokukude.',
      incompleteToken: 'Faka i-URL yokude nethokheni yeseshini ngaphambi kokushintshela kokukude.',
      incompleteSignInTest: 'Faka i-URL yokude bese ungena ngaphambi kokuhlola.',
      incompleteTokenTest: 'Faka i-URL yokude nethokheni yeseshini ngaphambi kokuhlola.',
      sshErrNotInstalled:
        'OpenAmer ayifakwanga kukhosti ekude. Yifake lapho (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) noma setha indlela ye-OpenAmer.',
      sshErrPlatform:
        'Ipulatifomu ekude ayisekelwa. Imodo ye-SSH ye-OpenAmer Desktop isekela amakhosti ekude e-Linux, macOS, ne-Windows.',
      sshErrTimeout: 'Ukuxhumana kwe-SSH kuphelelwe yisikhathi. Ikhosti kungenzeka ayifinyeleleki noma ilele.',
      sshErrUpdateRequired: 'Buyekeza OpenAmer kukhosti ekude ngaphambi kokuxhuma nge-Desktop SSH.',
      sshErrUnknown: 'Ukuxhumana kwe-SSH kwehlulekile.',
      sshHostPickTitle: 'I-Host',
      sshHostPickDesc: 'I-aliyasi ye-Host evela ku-~/.ssh/config, noma Okwezifiso ukuze uyibhale.',
      sshHostCustom: 'Okwezifiso (faka ngesandla)…',
      sshUserTitle: 'Umsebenzisi',
      sshUserDesc: 'Akukho okubhaliwe = ~/.ssh/config noma umsebenzisi wakho wamanje.',
      sshUserPlaceholder: 'evela ku-~/.ssh/config',
      sshPortTitle: 'Iphothi',
      sshPortDesc: 'Akukho okubhaliwe = 22 noma iphothi ye-~/.ssh/config.',
      sshKeyTitle: 'Ifayela lokuzazisa',
      sshKeyDesc: 'Indlela yokhiye oyimfihlo. Akukho okubhaliwe = ssh-agent noma ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Indlela ye-OpenAmer (ngokuzikhethela)',
      sshOpenAmerPathDesc:
        'Indlela ephelele eya ku-openamer binary ekude. Akukho okubhaliwe = ukuthola ngokuzenzakalela.',
      sshOpenAmerPathPlaceholder: 'Ukuthola ngokuzenzakalela',
      sshTestConnection: 'Hlola i-SSH',
      sshConnect: 'Xhuma',
      sshButtonsHint: 'Ukugcina kusebenza ekusungulweni okulandelayo. Ukuxhuma kuxhuma manje.',
      sshIncompleteHost: 'Faka i-Host ye-SSH ngaphambi kokuxhuma.',
      sshErrUnreachable: 'Akukwazekanga ukufinyelela kuleyo Host nge-SSH. Hlola i-Host, iphothi, nenethiwekhi yakho.',
      sshErrAuth:
        'Ukuqinisekisa i-SSH kuhlulekile. Layisha ukhiye wakho ku-ssh-agent (ssh-add) noma setha i-IdentityFile ku-~/.ssh/config — i-OpenAmer isebenzisa i-ssh ngaphandle kokuhlanganyela.',
      sshErrHostKey:
        'Ukhiye we-Host UTSHINTSHILE kusukela wagcina ukuxhuma. Qinisekisa ukuthi lokhu kulindelekile, bese usebenzisa i-ssh-keygen -R <host> bese uxhuma futhi.',
      enterUrlFirst: 'Faka i-URL yekude kuqala.',
      restartingTitle: 'Ukuxhumana kwe-Gateway kuqalisa kabusha',
      savedTitle: 'Izilungiselelo ze-Gateway zigciniwe',
      restartingMessage:
        'I-OpenAmer Desktop izoxhumana kabusha ngezilungiselelo ezigciniwe — i-shell ihlala ivulekile.',
      savedMessage: 'Kugcinelwe ukuqalisa okulandelako.',
      reachableTitle: 'I-Gateway yekude iyafinyeleleka',
      signedOutTitle: 'Uphumile',
      signedOutMessage: 'Kusulwe iseshini ye-Gateway yekude.',
      failedLoad: 'Izilungiselelo ze-Gateway zehlulekile ukulayisha',
      signInFailed: 'Ukungena kuhlulekile',
      signOutFailed: 'Ukuphuma kuhlulekile',
      testFailed: 'Ukuhlola i-Gateway yekude kuhlulekile',
      applyFailed: 'Izilungiselelo ze-Gateway azikwazanga ukusetshenziswa',
      saveFailed: 'Izilungiselelo ze-Gateway azikwazanga ukugcinwa',
      sshTitle: 'Xhumana nge-SSH',
      sshDesc:
        'I-OpenAmer iqaliswa kude nge-SSH bese idluliselwa ngomhubhe kule-app — akukho okufanele ukuqalisa noma ukuziveza. Kudinga ukufinyelela kwe-SSH okusebenzako okusekelwe kukhiye ku-host.',
      sshTrustHint:
        'Ikhiye ye-host yokuqala evezwayo iyathenjwa futhi igxilisiwe; izinguquko zamva ziyahluleka zivaliwe.',
      sshHostTitle: 'I-Host',
      sshHostDesc: 'user@host, noma i-aliyasi ye-Host evela ku-~/.ssh/config.',
      sshHostPick: 'Khetha i-host…',
      profileConnection: profile =>
        `Ukuxhumana kusetjenziswa kwaphela lokha “${profile}” kuyiphrofayili esebenzako. Khetha Sebenzisa isango elizenzakalelako ukususa isethingi yayo ekhethekileko.`,
      cloudTitle: 'Ilifu le-OpenAmer',
      cloudSignInTitle: 'Ilifu le-OpenAmer',
      cloudOrgRole: role => `Indima: ${role}`,
      cloudConnectedTo: name => `Uxhumeke ku-${name}.`,
      cloudStatusLabel: status => `Ubujamo: ${status}`,
      signInWith: provider => `Ngena nge-${provider}`,
      authNeedsOauth: provider =>
        `Isangwesi sisebenzisa i-OAuth. Ngena nge-${provider} ukugunyaza ihlelo lekhomphyutheli.`,
      existingToken: value => `Ithokheni ekhona ${value}`,
      connectedTo: (baseUrl, version) => `Kuxhunyaniswe ku-${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Iyafinyeleleka: ${host} (${platform}) — i-OpenAmer itholakele`
    },
    keys: {
      loading: 'Kulayisha okhiye be-API nezifakazelo...',
      failedLoad: 'Ukulayisha okhiye be-API kwehlulekile',
      empty: 'Akukho okuhleliwe kule sigaba okwamanje.'
    },
    mcp: {
      loading: 'Kulayisha amaseva e-MCP...',
      failedLoad: 'Ukulayisha ikhonfigi ye-MCP kwehlulekile',
      nameRequiredTitle: 'Kudingeka igama',
      nameRequiredMessage: 'Nika le seva ye-MCP ukhiye wekhonfigi.',
      objectRequired: 'Ikhonfigi yeserva kumele ibe yinto ye-JSON',
      invalidJson: 'I-JSON ye-MCP ayivumelekile',
      saveFailed: 'Ukugcina kwehlulekile',
      removeFailed: 'Ukususa kwehlulekile',
      gatewayUnavailableTitle: 'Igateway ayitholakali',
      gatewayUnavailableMessage: 'Xhuma futhi igateway ngaphambi kokulayisha kabusha i-MCP.',
      reloadedTitle: 'Amathuluzi e-MCP alayishwe kabusha',
      reloadedMessage: 'Amaskimu amathuluzi amasha asebenza emijikelezweni emitsha.',
      reloadFailed: 'Ukulayisha kabusha i-MCP kuhlulekile',
      savedTitle: 'Iseva ye-MCP igciniwe',
      newServer: 'Iseva entsha',
      reload: 'Layisha kabusha i-MCP',
      reloading: 'Iyalayisha kabusha...',
      emptyTitle: 'Awekho amaseva e-MCP',
      emptyDesc: 'Engeza iseva ye-stdio noma ye-HTTP ukuze uveze amathuluzi e-MCP.',
      disabled: 'kukhutshaziwe',
      editServer: 'Hlela iseva',
      name: 'Igama',
      serverJson: 'I-JSON yeseva',
      remove: 'Susa',
      saveServer: 'Gcina iseva',
      test: 'Hlola ukuxhumana',
      testing: 'Kuyahlolwa...',
      testFailed: 'Ukuxhumana kuhlulekile',
      tabServers: 'Amaseva',
      tabCatalog: 'Ikhathalogi',
      catalogLoading: 'Kulayishwa ikhathalogi ye-MCP...',
      catalogLoadFailed: 'Ikhathalogi ye-MCP yehlulekile ukulayisha',
      catalogEmpty: 'Akukho amangeno ekhathalogi atholakalayo.',
      catalogInstalled: 'Kufakiwe',
      catalogEnabled: 'Kunikwe amandla',
      catalogNeedsInstall: 'Kudinga ukwakhiwa',
      catalogInstall: 'Faka',
      catalogInstalling: 'Kuyafakwa...',
      catalogEnvRequired: 'Gcwalisa amanani adingekayo ngaphambi kokufaka.',
      statusConnecting: 'Kuyaxhumana…',
      statusNeedsAuth: 'Kudinga ukuqinisekiswa',
      statusError: 'Iphutha',
      statusOff: 'Kucimile',
      allServers: 'Wonke amaseva',
      authenticatedTitle: 'Kuqinisekisiwe',
      waitingForBrowser: 'Kulindwe isiphequluli…',
      authenticate: 'Qinisekisa',
      unsavedConnect: 'Akugcinwanga — gcina `mcp.json` ukuze uxhume.',
      noOutput: 'Akukho okukhiphayo okwamanje.',
      savedMessage: name => `${name} kusebenza ngemva kokulayitjha kabutjha i-MCP.`,
      testOk: count => `Kuxhunyanisiwe — ${count} ithulusi${count === 1 ? '' : 's'} liyatholakala`,
      enableServer: name => `Vumela ${name}`,
      disableServer: name => `Khubaza ${name}`,
      serverEnabled: name => `${name} ivunyelwe — kusebenza kumaseshini amatjha.`,
      serverDisabled: name => `${name} ikhutshaziwe — kusebenza kumaseshini amatjha.`,
      toggleFailed: name => `Kubhalelwe ukutjhugulula ${name}`,
      catalogInstallStarted: name => `Kufakwa ${name}... kusebenza kumaseshini amatjha nasele kuqediwe.`,
      catalogInstallFailed: name => `Kubhalelwe ukufaka i-${name}`,
      catalogEnvPrompt: name => `I-${name} idinga imininingwana yokungena`,
      capabilitySummary: (tools, prompts, resources) =>
        `I-${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ivuliwe`,
      authenticatedMessage: (server, count) => `${server}: amathulusi ayi-${count}`,
      enableTool: tool => `Vula i-${tool}`,
      disableTool: tool => `Vala i-${tool}`
    },
    model: {
      loading: 'Kulayisha ukuhlelwa kwemodeli...',
      appliesDesc:
        'Kusebenza kumaseshini amasha. Sebenzisa isikhethi semodeli kumqambi ukuze ushintshe ngokushesha ingxoxo esebenzayo.',
      provider: 'Umhlinzeki',
      model: 'Imodeli',
      applying: 'Kuyafakwa...',
      defaultsLabel: 'Okujayelekile',
      reasoning: 'Ukucabanga',
      reasoningOff: 'Cima',
      defaultsFailed: 'Kwehlulekile ukugcina okujayelekile kwemodeli',
      auxiliaryTitle: 'Amamodeli asizako',
      resetAllToMain: 'Buyisela koke kumodeli ekhulu',
      auxiliaryDesc:
        'Imisebenzi yokusiza isebenza kumodeli ekhulu ngokujayelekile. Yabela imodeli ekhethekile kumsebenzi munye ukweqa lokhu.',
      setToMain: 'Beka kumodeli ekhulu',
      change: 'Tjhugulula',
      autoUseMain: 'ngokuzenzakalela · sebenzisa imodeli ekhulu',
      providerDefault: '(okujayelekile komnikezeli)',
      fallbackAdd: 'Faka okubuyela',
      fallbackEmpty: 'Akukho amamodeli wokubuyela — kusetjenziswa imodeli ejayelekile ngaphandle uma yehluleka.',
      notInCatalog: 'Ayikho kuluhlu lwamamodeli lomnikeli lo — iimemo zingabuyela kusipela.',
      tasks: {
        vision: {
          label: 'Umbono',
          hint: 'Ukuhlaziywa kwesithombe'
        },
        web_extract: {
          label: 'Ukukhipha kuwebhu',
          hint: 'Ukufingqwa kwekhasi'
        },
        compression: {
          label: 'Ukufinyeza',
          hint: 'Ukufinyeza umxholo'
        },
        skills_hub: {
          label: 'Isikhungo samakhono',
          hint: 'Ukusesha amakhono'
        },
        approval: {
          label: 'Ukuvunywa',
          hint: 'Ukuvunywa okuzenzakalelayo okuhlakaniphile'
        },
        mcp: {
          hint: 'Ukuhambisa amathuluzi e-MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Ukukhiqiza isihloko',
          hint: 'Izihloko zesesheni'
        },
        curator: {
          label: 'Umgcini',
          hint: 'Ukubuyekezwa kokusetshenziswa kwamakhono'
        }
      },
      moaDesc:
        'Lungisa izilungisel ezibizwe ngamagama ezivela njengamemodeli ngaphansi kwemva ye-Mixture of Agents. I-aggregator yimodeli esebenzayo — iyaseza yonke isinyathelo somjikelezo wamathooli futhi iningi lindleko lokusebenza libilliwelwa kumva wayo.',
      staleAux: (count, names, provider) =>
        `Umsebenzi oncedile we-${count} ${count === 1 ? '' : 's'} (${names}) usabhalela ku-${provider}, hhayi emodelini yakho ephambili.`,
      otherProviders: 'amanye emva',
      setDefault: 'Seta okuziphendule',
      addPreset: 'Faka isilungisel',
      addReference: 'Faka imodeli yereferensi',
      aggregator: 'I-aggregator'
    },
    sessions: {
      autoArchiveFailed: 'Akukhonakalanga ukubuyekeza i-auto-archive',
      defaultDirTitle: 'Idirektri yeprojekthi ejwayelekile',
      defaultDirDesc:
        'Iiseshini ezintsha ziqala kule folda ngaphandle uma ukhetha enye. Yeka kungasetwa ukuze usebenzise idirektri yakho yekhaya.',
      defaultDirUpdated:
        'Idirektri yeprojekthi ejwayelekile ibuyekezwe — qala ingxoxo entsha (Ctrl/⌘+N) ukuze isebenze',
      change: 'Tjhentjha',
      choose: 'Khetha',
      clear: 'Sula',
      notSet: 'Akukasetwa',
      failedLoad: 'Akukhonakalanga ukulayisha iiseshini ezigciniwe',
      unarchiveFailed: 'Ukukhipha ku-archive kuhlulekile',
      deleteFailed: 'Ukucima kuhlulekile',
      updateDirFailed: 'Akukhonakalanga ukubuyekeza idirektri ejwayelekile',
      clearDirFailed: 'Akukhonakalanga ukusula idirektri ejwayelekile',
      loading: 'Kulayitjhwa amaseshini abulungiweko…',
      archivedTitle: 'Amaseshini abulungiweko',
      archivedIntro:
        'Iingcoco ezibulungiweko zifihliwe ebheni yangeqadi kodwana zigcina yoke imilayezo yazo. Bamba u-Ctrl/⌘ bese uchofoza ingcoco ebheni yangeqadi bona uyibulunge.',
      emptyArchivedTitle: 'Akukho okubulungiweko',
      emptyArchivedDesc: 'Bulunga ingcoco bona uyifihle lapha.',
      unarchive: 'Buyisela',
      deletePermanently: 'Susa unomphela',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Kubuyiselwe',
      deleteConfirm: title => `Ususe unomphela i-"${title}"? Lokhu angekhe kubuyiselwe emuva.`,
      autoArchiveTitle: 'Bulunga ngokuzenzakalelako iingcoco ezingasasetjenziswako',
      autoArchiveDesc:
        'Bulunga ngokuzenzakalelako iingcoco ongakazisebenzisi isikhathi esithileko. Iingcoco eziphiniweko azibulungwa, begodu akukho okususwako — iingcoco ezibulungiweko zithuthelwa lapha kwaphela.',
      autoArchiveDaysLabel: 'Bulunga ngemva',
      autoArchiveDaysUnit: 'kwamalanga wokungasetjenziswa',
      defaultsTo: label => `Ngokuzenzakalelako ngu-${label}.`
    },
    toolsets: {
      loadingConfig: 'Kulayishwa ukumiswa',
      savedTitle: 'Ikhredenshali igciniwe',
      removedTitle: 'Ikhredenshali isusiwe',
      set: 'Setwa',
      notSet: 'Akukasetwa',
      selectedTitle: 'Umhlinzeki ukhethiwe',
      failedLoad: 'Ukulayisha ukumiswa kwethuluzi kuhlulekile',
      webCapabilityUnset: 'akukasetiwe',
      webUseForSearch: 'Sebenzisa ukusesha',
      webUseForExtract: 'Sebenzisa ukukhipha',
      webUsedForSearch: 'I-backend yokusesha',
      webUsedForExtract: 'I-backend yokukhipha',
      loadingModels: 'Kulayishwa ikhathalogi yamamodeli...',
      modelSectionTitle: 'Imodeli',
      modelInUse: 'Iyasetshenziswa',
      modelDefault: 'okujwayelekile',
      modelInactiveHint: 'Khetha le backend kuqala ukutshintsha imodeli yayo.',
      modelSelectedTitle: 'Imodeli ikhethiwe',
      terminalBackend: {
        sectionTitle: 'I-backend yokusebenza',
        loading: 'Kuhlolwa ama-backend okusebenza…',
        failedLoad: 'Akukwazekanga ukulayisha ama-backend wetheminali',
        ready: 'Kulungile',
        needsSetup: 'Idinga ukusethwa',
        unavailable: 'Akutholakali',
        inUse: 'Iyasetshenziswa',
        selectedTitle: 'I-backend ikhethiwe',
        needsSetupHint: 'Ungakhetha le backend manje — imiyalo izohluleka kuze kuqedwe ukusethwa.',
        selectedMessage: backend => `Imiyalo yetheminali nje isebenza nge-${backend}. Isebenza kumaseshini amatjha.`,
        failedSelect: backend => `Akukghonakalanga ukukhetha ${backend}`
      },
      savedMessage: key => `${key} ibuyekeziwe.`,
      removedMessage: key => `${key} isusiwe.`,
      failedSave: key => `Kubhalelwe ukubulunga ${key}`,
      failedRemove: key => `Kubhalelwe ukususa ${key}`,
      failedReveal: key => `Kubhalelwe ukuveza ${key}`,
      removeConfirm: key => `Susa ${key} ku-.env?`,
      selectedMessage: provider => `${provider} seyiyasebenza.`,
      failedSelect: provider => `Kubhalelwe ukukhetha ${provider}`,
      noProviderOptions:
        'Isethi yamathuluzi le ayinakho ongakukhetha ngomnikeli — ivule begodu izokusebenza ngezilungiselelo zakho zanje.',
      noProviders: 'Abekho abanikeli abatholakalako besethi yamathuluzi le kwanjesi.',
      ready: 'Ilungile',
      needsSignIn: 'Kutlhoga ukungena ngemvumo',
      needsSetup: 'Kutlhoga ukusethwa',
      openamerIncluded: 'Kufakiwe emtlolisweni we-OpenAmer — ngena ePhothalini ye-OpenAmer ukuze kusebenze.',
      openamerAuthNeededTitle: 'Ngena ePhothalini ye-OpenAmer',
      openamerAuthNeededMessage: provider =>
        `${provider} ibulungiwe kodwana angeze isebenze bewungene ePhothalini ye-OpenAmer.`,
      openamerAuthSignIn: 'Ngena ngemvumo',
      openamerAuthDoneTitle: 'IPhothali ye-OpenAmer ixhunyiwe',
      openamerAuthDoneMessage: 'Iinhlelo zangemuva zomtloliso wakho seziyasebenza.',
      openamerAuthFailed: 'Ukungena ePhothalini ye-OpenAmer akukapheleli',
      noApiKeyRequired: 'Akutlhogeki ikhiye ye-API.',
      postSetupHint: step =>
        `Ihlelo langemureli litlhoga ukufakwa kanye (${step}). Lisebenza kumtjhining lo — kungathatha imizuzu embalwa.`,
      postSetupInstalledHint: 'Kufakiwe. Setha godu kwaphela nangabe kukhona okungasebenzi.',
      postSetupRun: 'Yenza ukusetha',
      postSetupRerun: 'Yenza ukusetha godu',
      postSetupInstalled: 'Ifakiwe',
      postSetupRunning: 'Iyafakwa…',
      postSetupStarting: 'Iyaqala…',
      postSetupCompleteTitle: 'Ukusetha kuphelile',
      postSetupCompleteMessage: step => `${step} ifakiwe.`,
      postSetupErrorTitle: 'Ukusetha kuphele kuneemphoso',
      postSetupErrorMessage: step => `Hlola ilogi ye-${step}.`,
      postSetupFailed: step => `Akukghonakalanga ukwenza ukusetha kwe-${step}`,
      webSearchActive: backend => `Funa: ${backend}`,
      webExtractActive: backend => `Khupha: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} nje iphatha iwebhu ${capability}.`,
      failedSelectCapability: provider => `Akukghonakalanga ukusetha ${provider}`,
      modelCount: count => `${count} imodeli${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} isebenza kumaseshini amatjha.`,
      failedSelectModel: model => `Akukghonakalanga ukukhetha ${model}`
    },
    providers: {
      connectAccount: 'Xhumanisa i-akhawunti',
      haveApiKey: 'Unalo ikhi le-API esikhundleni?',
      intro:
        'Ngena ngesibhaliso — akukho ikhi le-API yokukopa. I-OpenAmer ikwenzela ukungena ngesiphequluli, lapha ngqo kuhlelo.',
      connected: 'Kuxhunyiwe',
      collapse: 'Finyeza',
      connectAnother: 'Xhumanisa omunye umhlinzeki',
      otherProviders: 'Abanye abahlinzeki',
      disconnect: 'Nqamula',
      disconnectInTerminal: 'Nqamula (isebenzisa umlayo wokususa kutheminali)',
      removeConfirm: provider => `Susa i-${provider}?`,
      removeExternalGeneric: provider => `I-${provider} ilawulwa yi-CLI yayo — yisuse lapho.`,
      removeKeyManaged: provider => `I-${provider} ihlelwe ngekhiye ye-API. Yisuse ngaphasi kweeNkhiye ze-API.`,
      removeTerminalConfirm: (provider, command) =>
        `Nqamula i-${provider}? Lokhu kusebenzisa i-"${command}" kutheminali ukusula imininingwana yokungena.`,
      removeTerminalRunning: provider => `Kwenziwa ukunqamula kwe-${provider} esikhumulweni…`,
      removedTitle: 'I-akhawunti isusiwe',
      removedMessage: provider => `${provider} isusiwe.`,
      failedRemove: provider => `Akukghonakalanga ukususa ${provider}`,
      noProviderKeys: 'Azikho iinotlolo ze-API zabanikeli ezitholakalako.',
      searchKeys: 'Rhubhulula abanikeli…',
      noKeysMatch: 'Abekho abanikeli abakhambisana nerhubhululo lakho.',
      localEndpoint: {
        title: 'Indawo yokugcina yalapha / eyenziwe ngokwezifiso',
        description:
          'Qophisa i-OpenAmer kunanyana ngiyiphi indawo yokugcina ekhambisana ne-OpenAI (Zyphra, vLLM, llama.cpp, Ollama, njll.).'
      },
      loading: 'Kulayitjhwa abanikeli...'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Ama-endpoint akhethekileko',
      delete: 'Susa i-endpoint',
      emptyTitle: 'Akukho ma-endpoint akhethekileko',
      emptyDesc: 'Faka i-endpoint ehambisana ne-OpenAI ngaphasi.',
      providerId: 'I-ID yomhlinzeki',
      endpointUrl: 'I-URL ye-endpoint',
      defaultModel: 'Imodeli yokuqala',
      apiKey: 'Ikhiye ye-API',
      useForNewChats: 'Sebenzisa kwiincoko ezitjha',
      discover: 'Tola imodyuli',
      newEndpoint: 'I-endpoint entsha'
    },
    computerUse: {
      checking: 'Kuhlola isimo se-Computer Use…',
      installHint: 'Faka i-cua-driver backend engezansi ukuze usebenzise le khompyutha.',
      screenRecording: 'Ukurekhoda iscreen',
      driverHealth: 'Impilo ye-driver',
      ready: 'I-Computer Use ilungile. Cela i-agent ukuthi ikophe uhlelo lokusebenza futhi ichofe izinto.'
    },
    uninstall: {
      dangerZone: 'Indawo yingozi',
      confirm: 'Qinisekisa ukukhipa',
      action: 'Khipha i-OpenAmer',
      guiTitle: 'Khipha i-Chat GUI kuphela',
      guiDesc: 'Susa lohlelo lwekhekhompyutha. I-OpenAmer agent, i-config yakho, nezingoxoxo zihlala zonke.',
      guiConsequence: 'i-Chat GUI yekhekhompyutha (lohlelo nedatha yakho)',
      liteTitle: 'Khipha i-GUI ne-agent, gcina idatha yami',
      liteDesc:
        'Susa uhlelo ne-OpenAmer agent, kodwa gcina i-config, izingoxoxo, namasekhithi ukuze uphinde ukufake esikweni esizayo.',
      liteConsequence: 'i-Chat GUI ne-OpenAmer agent (i-config, izingoxoxo, namasekhithi zihlala)',
      fullTitle: 'Khipha konke',
      fullDesc:
        'Susa uhlelo, i-agent, nedatha yonke yomsebenzisi - i-config, izingoxoxo, imisebenzi ebekelelwe, amasekhithi, amalogi.',
      fullConsequence: 'KONKE - i-Chat GUI, i-OpenAmer agent, ne-config yakho yonke, izingoxoxo, amasekhithi, namalogi'
    },
    billingUi: {
      threshold: 'Umfuneko',
      thresholdAria: 'Umfuneko wokuziphatha ngokuzenzela',
      reloadTo: 'Phinda ulayishe kuze kufike ku-',
      reloadToAria: 'Inani lokuziphatha ngokuzenzela lokuphindulela',
      turnOffQuestion: 'Vala ukuziphatha ngokuzenzela?',
      turnOff: 'Vala',
      disable: 'Khubaza',
      openVerification: 'Vula iKhasi lokuhlola',
      dismiss: 'Vala',
      waiting: 'Lilinde isixhumana sokuhlola…',
      verifyToContinue: 'Hlola ukuqhubeka',
      openPortal: 'Vula iSango',
      currentPlan: 'Uhlaka lwamanje',
      scheduled: 'Kuhleleleke',
      downgrade: 'Yehlisa',
      backToBilling: 'Buyela ekubhalweni kwemali',
      plans: 'Iuhlaka',
      noPlans: 'Akukho uhlaka olungaba lutholakala ukushintshwa nje manje.',
      tryAgain: 'Zama futhi'
    },
    memoryProvider: {
      loadFailed: error => `Izilungiselelo zomhlinzeki wememori zehlulekile ukulayisha: ${error}`,
      retry: 'Phinda',
      loading: 'Kufakela izilungiselelo zememori yeprovayida...',
      settingsTitle: label => `Izithombe zesi ${label}`,
      pillSet: label => `${label} sikhethiwe`,
      pillUnset: label => `${label} akasikhethiwe`,
      fullConfig: 'I-config ephelele…'
    }
  },
  skills: {
    tabSkills: 'Amakhono',
    tabToolsets: 'Amathuluzi',
    tabHub: 'Phenyaphanya iHub',
    all: 'Koke',
    searchSkills: 'Sesha amakhono...',
    searchToolsets: 'Sesha amathuluzi...',
    refresh: 'Vuselela amakhono',
    refreshing: 'Kuvuselela amakhono',
    loading: 'Kulayisha amandla...',
    noSkillsTitle: 'Akukho amakhono atholakele',
    noSkillsDesc: 'Zama usesho olubanzi noma isigaba esihlukile.',
    noToolsetsTitle: 'Akukho amasethi wamathuluzi atholakele',
    noToolsetsDesc: 'Zama umbuzo usesho obanzi.',
    noDescription: 'Akukho ncazelo.',
    configured: 'Kulungisiwe',
    needsKeys: 'Kudinga okhiye',
    visionModelHint:
      'Umbono usebenzisa ukulungiswa kwemodeli yakho esizayo — imodeli ekwazi imifanekiso ikhethwa lapho, hhayi ngomhlinzeki ngamunye lapha.',
    visionModelLink: 'Khetha imodeli yombono kuzilungiselelo → Amamodeli',
    skillsLoadFailed: 'Amakhono ahlulekile ukulayisha',
    toolsetsRefreshFailed: 'Amasethi wamathuluzi ahlulekile ukuvuselelwa',
    skillEnabled: 'Ikhono livuliwe',
    skillDisabled: 'Ikhono livaliwe',
    toolsetEnabled: 'Isethi yamathuluzi ivuliwe',
    toolsetDisabled: 'Isethi yamathuluzi ivaliwe',
    sortMostUsed: 'Kusetjenziswa kakhulu',
    sortMostUsedDesc: '↓ Kusetjenziswa kakhulu',
    sortLeastUsedAsc: '↑ Kusetjenziswa kancane',
    enableAll: 'Vula konke',
    disableAll: 'Vala konke',
    disableUnused: 'Vala okungasetjenziswa',
    bulkNoChange: 'Akukho okufanele kutjhentjhiwe.',
    provenance: {
      agent: 'Kufundiwe',
      bundled: 'Okwakhelwe ngaphakathi',
      hub: 'Isikhungo'
    },
    changesApplyNewSessions: 'Izinguquko ziyasebenza kumaseshini amasha.',
    skillUpdated: 'Ikhono libuyekezwe',
    edit: 'Hlela',
    archive: 'Gcina',
    hub: {
      close: 'Vala',
      files: 'Amafayili',
      noReadme: 'Leli khono alinakho ukuboniswa kwe-SKILL.md.',
      trust: {
        builtin: 'Okwakhelwe ngaphakathi',
        trusted: 'Kuthembekile',
        community: 'Umphakathi'
      },
      verdictSafe: 'Kuphephile',
      verdictCaution: 'Qaphela',
      verdictDangerous: 'Kuyingozi',
      policyAllow: 'Ukufaka kuvunyelwe',
      policyAsk: 'Buyekeza ngaphambi kokufaka',
      policyBlock: 'Ukufaka kuvinjelwe ngumthetho',
      noFindings: 'Akukho okutholakele kwezokuphepha.',
      updateStarted: 'Kubuyekezwa amakhono afakiwe...',
      actionFailed: 'Isenzo sekhono sehlulekile',
      actionLog: 'Irekhodi yezenzo',
      loadFailed: 'Ihabhu lamakhono lehlulekile ukulayisha',
      previewFailed: 'Ukuboniswa kwekhono kuhlulekile',
      scanFailed: 'Ukuhlola ukuphepha kuhlulekile',
      searchFailed: 'Ukucinga kwehabhu kuhlulekile',
      searchPlaceholder: 'Funa esikhungweni samakghono',
      search: 'Funa',
      searching: 'Kuyafunwa...',
      connectingHubs: 'Kuxhunywa eendaweni zamakghono...',
      connectedHubs: 'Iindawo ezixhunyiweko:',
      featured: 'Amakghono akhethiweko',
      landingHint:
        'Sesha endaweni yamakghono ukuze uphequlule amakghono angafakwa avela erhlelweni elisemthethweni, ku-GitHub nemithonjeni yomphakathi.',
      noResults: 'Awekho amakghono afanako atholakeleko endaweni yamakghono.',
      resultCount: (count, ms) => `${count} umphumela${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Isikhathi siphelile: ${sources}`,
      installed: 'Kufakiwe',
      install: 'Faka',
      installing: 'Kuyafakwa...',
      uninstall: 'Susa',
      uninstalling: 'Kuyasuswa...',
      updateAll: 'Isibuyekezo sifakiwe',
      updating: 'Kuyabuyekezwa...',
      preview: 'Bona ngaphambili',
      scan: 'Hlola',
      scanning: 'Kuyahlolwa...',
      findings: count => `${count} okutholakele${count === 1 ? '' : 's'}`,
      installStarted: name => `Kufakwa ${name}...`,
      uninstallStarted: name => `Kukhutjhwa ${name}...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `Amasethi wamathulusi ayi-${enabled}/${total} avuliwe`,
    configureToolset: label => `Lungiselela ${label}`,
    toggleToolset: label => `Vula/vala isethi yamathulusi ${label}`,
    appliesToNewSessions: name => `${name} isebenza kumaseshini amatjha.`,
    failedToUpdate: name => `Kubhalelwe ukubuyekeza i-${name}`,
    sortAlpha: 'A–Z',
    bulkUpdated: count => `Kubuyekezwe i-${count} ${count === 1 ? 'item' : 'items'} kwamaseshini amatjha.`,
    usageCount: count => `isetjenziswe ${count}×`,
    emptyNoneFound: noun => `Akukatholakali ${noun}`,
    emptyNothingMatches: query => `Akukho okufana ne-“${query}”.`,
    emptyNoneAvailable: noun => `Akukabi ne-${noun} etholakalako.`,
    skillArchivedTitle: 'Ikghono libulungiwe',
    skillArchivedMessage: 'Lingabuyiselwa nge-openamer curator restore.',
    tabPlugins: 'Ama-plugin',
    searchPlugins: 'Sesha ama-plugin...',
    pluginsCount: n => `${n} izandiso`,
    pluginsEmptyTitle: 'Akukho plugin etholakele',
    pluginsEmptyDesc:
      'Faka eyodwa kusuka ku-Git repository ngenhla — ama-plugin e-agent ahlala engasebenzi size anikezwe amandla.',
    pluginsNoMatch: 'Akukho plugin ehambelana nale sesha',
    pluginsLoadFailed: 'Kukwazekile ukulanda ama-plugin',
    pluginsInstall: 'Faka',
    pluginsInstallOk: name => `I-Plugin "${name}" ifakiwe`,
    pluginsInstallFailed: 'Ukufaka kwephuthe',
    pluginsInstallPlaceholder: 'umnikazi/repo noma https://github.com/umnikazi/repo',
    pluginsRescan: 'Phetha ukusesha',
    pluginsRescanFailed: 'Ukuphetha ukusesha kwephuthe',
    pluginsStatusDisabled: 'kukhishwe',
    pluginsStatusEnabled: 'kunikezwe amandla',
    pluginsSearchFailed: 'Ukusesha i-GitHub kwephuthe',
    pluginsDiscoverAction: query => `Sesha ku-GitHub nge "${query}"`,
    pluginsDiscoverResults: (n, query) => `amarepogitari angu-${n} afakwe ithegi ye-openamer-plugin ka-"${query}"`,
    pluginsDiscoverEmpty: query =>
      `Akukho lutho ku-GitHub nge "${query}" — ukusesha kuthola kuphela ama-repository anesihloko se-openamer-plugin, kanti ukusesha i-GitHub okungaqinisekiswanga kunomkhawulo. Faka umnikazi/repo oqondile ngenhla.`,
    pluginsStatusInactive: 'akusebenzi',
    pluginsToggleFailed: 'Kukwazekile ukushintsha isimo se-plugin'
  },
  commandCenter: {
    sectionEntries: {
      usage: {
        title: 'Iphaneli yokusebenzisa',
        detail: 'Ithokheni, iindleko, nomsebenzi wekhono'
      },
      sessions: {
        title: 'Iphandeli yasemiseshini',
        detail: 'Sesha, namathisela, uphathele amaseshini'
      },
      system: {
        title: 'Iphandeli yesistimu',
        detail: 'Isimo se-gateway, ama-logs, ukuqala kabusha/ukuvuselela'
      }
    },
    providerNavigate: 'Zulazula',
    providerSessions: 'Amaseshini',
    refresh: 'Vuselela',
    refreshing: 'Kuyavuselelwa...',
    noResults: 'Akukho miphumela ehambelanayo etholakele.',
    pinSession: 'Phina iseshini',
    unpinSession: 'Phula iseshini',
    exportSession: 'Khipha iseshini',
    deleteSession: 'Susa iseshini',
    noSessions: 'Akukho amaseshini okwamanje.',
    gatewayRunning: 'Isango lokuthumela imiyalezo liyasebenza',
    gatewayStopped: 'Isango lokuthumela imiyalezo limisiwe',
    restartGateway: 'Qala kabusha isango',
    gatewayRestartFailed: 'Ukuqala kabusha isango kuhlulekile.',
    updateOpenAmer: 'Buyekeza OpenAmer',
    actionRunning: 'kuyasebenza',
    actionDone: 'kuqediwe',
    actionFailed: 'kuhlulekile',
    actionStartedWaiting: 'Umsebenzi uqalile, kulindwe isimo...',
    loadingStatus: 'Kulayishwa isimo...',
    recentLogs: 'Amalogi akamuva',
    noLogs: 'Akukho malogi alayishiweyo okwamanje.',
    statSessions: 'Amaseshini',
    statApiCalls: 'Izingcingo ze-API',
    statTokens: 'Amathokheni angenayo/aphumayo',
    statCost: 'Izindleko ezilinganisiwe',
    loadingUsage: 'Kulayishwa ukusetshenziswa...',
    retry: 'Phinda uzame',
    dailyTokens: 'Amathokheni ansuku zonke',
    input: 'Okokufaka',
    output: 'Okokuphuma',
    noDailyActivity: 'Akukho msebenzi wansuku zonke.',
    topModels: 'Amamodeli aphezulu',
    noModelUsage: 'Akukho ukusetshenziswa kwamamodeli okwamanje.',
    topSkills: 'Amakhono aphezulu',
    noSkillActivity: 'Akukho msebenzi wamakhono okwamanje.',
    logFile: 'Ifayela lelogi',
    logLevel: 'Izinga',
    maintenance: {
      curatorNeverRan: 'Akukaze kuqaliswe',
      pause: 'Misa',
      resume: 'Qhubeka',
      runNow: 'Qalisa nje',
      memoryData: 'Idatha yememori',
      memoryDataDesc: 'Amafayela ememori angaphakathi afakwa kuyo yonke iseshini',
      builtinMemory: 'okungaphakathi',
      memoryFile: 'Imemori ye-ejenti (MEMORY.md)',
      userFile: 'Iphrofayili yomsebenzisi (USER.md)',
      empty: 'kungenalutho',
      resetMemory: 'Setha kabusha imemori',
      resetUser: 'Setha kabusha iphrofayili',
      resetAll: 'Setha kabusha kokubili',
      resetFailed: 'Ukusetha kabusha imemori kuhlulekile',
      running: 'Kuyasebenza...',
      viewLog: 'Ilogi yezenzo',
      runOps: 'Ukuhlola',
      doctor: 'Sethu i-doctor',
      doctorDesc: 'Hlola impilo yokufakwa, izilungiselelo, nabahlinzeki',
      securityAudit: 'Ukuhlola ukuvikeleka',
      securityAuditDesc: 'Skena izilungiselelo nama-skills ezilungiselelweni eziyingozi',
      backup: 'Dala i-backup',
      backupDesc: 'Zip-ha izilungiselelo, inkumbulo, ama-skills, namaseshini',
      debugShare: 'Ukuxhumana kwe-debug',
      debugShareDesc:
        'Upload-ha i-report ecishwe imininingwane + ama-logs, uthole ama-links okwabelana ngawo (azisukela ngemva kwamahora ama-6)',
      debugShareRunning: 'Kuthunyelwa i-debug report...',
      debugShareLinks: 'Ama-links okwabelana',
      debugShareFailed: 'Ukuxhumana kwe-debug kuhleleke',
      copyLink: 'Kopisha i-link',
      linkCopied: 'I-link ikopishiwe',
      curator: 'Ucurator we-skill',
      curatorDesc: 'Ukubuyekezwa kwengemuva okugcina ama-skills adalwe yi-agent asevele',
      curatorPaused: 'Kumiwe',
      curatorActive: 'Kusebenza',
      curatorDisabled: 'Kuvinjiwe',
      curatorLastRun: when => `Okugcina kuqala ${when}`,
      memoryProvider: name => `Umhlinzeki osebenzayo: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Susa ${target}? Lokhu akukwazi ukubuyiswa.`,
      resetDone: files => `Kususiwe ${files}.`,
      actionStarted: name => `${name} kuqalile — kulandelwa ilogi...`,
      actionFailed: name => `${name} kwehlulekile ukuqala`
    },
    close: 'Vala isikhungo semiyalelo',
    paletteTitle: 'I-palette yemiyalelo',
    back: 'Buyela emuva',
    searchPlaceholder: 'Sesha izikhathi, imibono, nezenzo',
    goTo: 'Ya ku',
    goToSession: 'Ya esikhathini',
    branches: 'Amagatsha',
    commands: 'Imiyalo',
    startInBranch: branch => `Ingxoxo entsha ku ${branch}`,
    commandCenter: 'Isikhungo Semiyalelo',
    appearance: 'Ukubukeka',
    settings: 'Izilungiselelo',
    changeTheme: 'Shintsha indlela yokubukeka',
    changeColorMode: 'Shintsha imodeli yemibala…',
    pets: {
      title: 'Izilwane',
      placeholder: 'Funa izilwane…',
      loading: 'Kulayidwa igalari ye-petdex…',
      error: 'Kukwazekile ukufika egalarini ye-petdex.',
      staleBackend: 'Qala kabusha i-OpenAmer ukuze usebenzise izilwane — i-backend idala kunalo le sici.',
      empty: 'Azikho izilwane ezihambelanayo.',
      turnOff: 'Cima',
      turnOn: 'Khanyisa',
      installed: 'Kufakiwe',
      generatedTag: 'Kwenziwe',
      adoptFailed: 'Kukwazekile ukuyigena leyo silwane.',
      toggleFailed: 'Kukwazekile ukushintsha isimo sesilwane.',
      noneAvailable: 'Azikho izilwane ezikhona — khetha eyodwa ngezansi ukuze ufake.'
    },
    generatePet: {
      title: 'Yenza isilwane',
      placeholder: 'Chaza isilwane okufanele kwenziwe…',
      promptHint: 'Bhala incazelo, bese ucindize Enter ukuze wenze imibono emine yokubukeka.',
      readyHint: 'Cindezela Enter ukuze wenze imibono emine yokubukeka kusuka encazelweni yakho.',
      generate: 'Yenza',
      generating: 'Kwenziwa…',
      retry: 'Zama futhi',
      hatch: 'Phuma',
      spawning: 'Kudalwa…',
      hatching: 'Isilwane sakho siyaphuma…',
      hatchingSub: 'Siyisipha impilo…',
      hatched: 'Siphumile!',
      hatchRow: (_state, done, total) => `Kudwebalwa ifreyimu ${done} kwe- ${total}…`,
      hatchComposing: 'Kuhlanganiswa…',
      hatchSaving: 'Sekusele kancane…',
      namePlaceholder: 'Nikela isilwane sakho igama',
      staleBackend: 'Update i-OpenAmer ukuze wenze izilwane.',
      backgroundHint: 'Ungakuvala lokhu — i-OpenAmer izokwazisa lapho sekuphelile.',
      slowProviderHint: 'Lokhu kungathatha imizuzu embalwa',
      remix: 'Hlanganisa kabusha',
      remixConfirmTitle: 'Hlanganisa kabusha lokhu kubukeka?',
      remixConfirmBody: 'Lokhu kudala iqizana entsha yemibono isebenzisa lena njengoqalo. Kungathatha imizuzu embalwa.',
      genericError: 'Ukwenziwa kwezilwane kuhlelele — zama futhi noma ukhethe isiphakamiso.',
      referenceImageTooLarge: 'Isithombe sokureferensi sikhulu kakhulu. Sebenzisa esingaphansi kwe-16 MB.',
      referenceImageInvalid: 'Kungekho ukufundwa kwesithombe sekurefurensi. Zama i-PNG, JPG, WebP, noma i-GIF.',
      adopt: 'Yamukela',
      startOver: 'Qala kabusha'
    },
    installTheme: {
      title: 'Faka ithemba…',
      pageTitle: 'Faka ithemba',
      placeholder: 'Sesha e-VS Code Marketplace...',
      loading: 'Kuseshwe e-Marketplace...',
      error: 'Kungekho ukufinyeleleka kwe-Marketplace.',
      empty: 'Alikho ithemba elihambelanayo.',
      install: 'Faka',
      installing: 'Kufakwa...',
      installed: 'Kufakiwe',
      installs: count => `${count} ukufakwa`
    },
    settingsFields: 'Izinkundla zezilungiselelo',
    mcpServers: 'Ama-MCP servers',
    archivedChats: 'Izingxoxo ezigcinwe',
    sections: {
      maintenance: 'Isondlo',
      sessions: 'Amaseshini',
      system: 'Isistimu',
      usage: 'Ukusetshenziswa'
    },
    sectionDescriptions: {
      maintenance: 'Izinto zokuhlola, ukugcinwa kwedatha, umcurator, nedatha yenkumbulo',
      sessions: 'Sesha uphathele amaseshini',
      system: 'Isimo, ama-logs, nezenzo zesistimu',
      usage: 'I-Token, izindleko, nomsebenzi we-skill ngokuhamba kwesikhathi'
    },
    nav: {
      newChat: {
        title: 'Iseshini entsha',
        detail: 'Qala iseshini entsha'
      },
      settings: {
        title: 'Izilungiselelo',
        detail: 'Lungisa i-OpenAmer desktop'
      },
      skills: {
        title: 'Amakhono',
        detail: 'Ama-skills, amathuluzi, nama-MCP servers'
      },
      messaging: {
        title: 'Ukuthumelelanisa imiyalezo',
        detail: 'Lungisa i-Telegram, Slack, Discord, nezinye'
      },
      artifacts: {
        title: 'Izinto ezikhiqiziwe',
        detail: 'Bheka imiphumela ekhiqizwe'
      }
    },
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Amaseshini asebenza ${count}`,
    days: count => `${count} izinsuku`,
    actualCost: cost => `okwenene ${cost}`,
    noUsage: period => `Akukho kusetshenziswa kwezinsuku ${period} zokugcina.`,
    actions: count => `${count} izenzo`,
    logSearchPlaceholder: 'Hlunga imigqa yama-log...'
  },
  messaging: {
    search: 'Sesha ukuthumela imilayezo...',
    loading: 'Kulayisha izinkundla zokuthumela imilayezo...',
    loadFailed: 'Izinkundla zokuthumela imilayezo zihlulekile ukulayisha',
    states: {
      connected: 'Kuxhunyiwe',
      connecting: 'Kuxhumana',
      disabled: 'Kuvaliwe',
      fatal: 'Iphutha',
      gateway_stopped: 'I-messaging gateway imise',
      not_configured: 'Kudinga ukulungiswa',
      pending_restart: 'Kumele kuqale kabusha',
      retrying: 'Kuzama futhi',
      startup_failed: 'Ukuqala kwehlulekile'
    },
    fieldCopy: {
      DISCORD_REPLY_TO_MODE: {
        label: 'Isitayela sokuphendula',
        help: 'okokuqala, konke, noma kuvaliwe.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Vumela bonke abasebenzisi be-Discord',
        help: 'Ukuthuthukisa kuphela. Nxa kuliqiniso, noma ubani angathumela i-DM ku-bot ngaphandle kohlu lwabavunyelwe.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'I-ID yesiteshi sasekhaya',
        help: 'Isiteshi lapho i-bot ithumela khona imilayezo eqalayo (umphumela we-cron, izikhumbuzo).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Igama lesiteshi sasekhaya',
        help: 'Igama lokubonisa lesiteshi sasekhaya kumalogi nakumphumela wesimo.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Vumela bonke abasebenzisi be-iMessage',
        help: 'Nxa kuliqiniso, weqa uhlu lwabavunyelwe lwe-BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Vumela bonke abasebenzisi be-Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Isiteshi sasekhaya'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Vumela bonke abasebenzisi be-QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Isiteshi sasekhaya se-QQ',
        help: 'Isiteshi noma iqembu elijwayelekile lokuletha i-cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Igama lesiteshi sasekhaya se-QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Ithokheni ye-bot ye-Slack',
        help: 'Sebenzisa ithokheni ye-bot evela ku-OAuth & Permissions ngemva kokufaka uhlelo lwakho lwe-Slack.',
        placeholder: 'Namathisela ithokheni ye-bot ye-Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Ithokheni ye-app ye-Slack',
        help: 'Sebenzisa itokheni yeleveli le-app edingekayo ye-Socket Mode.',
        placeholder: 'Namathisela itokheni ye-app ye-Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Ama-ID wabasebenzisi be-Slack avunyelwe',
        help: 'Kunconywa. Ama-ID wabasebenzisi be-Slack ahlukaniswe ngamakoma.'
      },
      MATTERMOST_URL: {
        label: 'I-URL yesiphakeli',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Itokheni yebhothi'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Ama-ID wabasebenzisi avunyelwe',
        help: 'Kunconywa. Ama-ID wabasebenzisi be-Mattermost ahlukaniswe ngamakoma.'
      },
      MATRIX_HOMESERVER: {
        label: 'I-URL ye-homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Itokheni yokufinyelela'
      },
      MATRIX_USER_ID: {
        label: 'I-ID yomsebenzisi webhothi',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Ama-ID wabasebenzisi be-Matrix avunyelwe',
        help: 'Kunconywa. Ama-ID wabasebenzisi ahlukaniswe ngamakoma ngefomethi ethi @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'I-URL yebhuloho ye-Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'I-URL yebhuloho le-REST le-signal-cli elisebenzayo.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Inombolo yefoni',
        help: 'Inombolo ebhaliswe ne-signal-cli bridge yakho.'
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'I-Bot token',
        help: 'Dala i-bot nge-@BotFather, bese unamathisela i-token eyinika yona.',
        placeholder: 'Namathisela i-Telegram bot token'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Ama-ID abasebenzisi be-Telegram avumelekile',
        help: 'Kuphenywa. Ama-ID anombolo ahlukaniswe ngokhomma kusuka ku-@userinfobot. Ngaphandle kwalokhu, noma ubani angathumela i-DM e-bot yakho.'
      },
      TELEGRAM_PROXY: {
        label: 'I-Proxy URL',
        help: 'Kudingeka kuphela kuma-network lapho i-Telegram ivimbiwe.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'I-Bot token',
        help: 'Dala i-application ku-Discord Developer Portal, ufake i-bot, bese unamathisela i-token yayo.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Ama-ID abasebenzisi be-Discord avumelekile',
        help: 'Kuphenywa. Ama-ID abasebenzisi be-Discord ahlukaniswe ngokhomma.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Abasebenzisi be-Signal avumelekile',
        help: 'Kuphenywa. Izibonisi ze-Signal ahlukaniswe ngokhomma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Vula i-WhatsApp bridge',
        help: 'Isethiwe ngokuzenzakalela ngeswitshi esezansi. Iyishiye njengoba injalo ngaphandle kokuba wazi ukuthi uyidinga.'
      },
      WHATSAPP_MODE: {
        label: 'I-Bridge mode'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Abasebenzisi be-WhatsApp avumelekile',
        help: 'Kuphenywa. Izinombolo zocingo noma ama-WhatsApp ID ahlukaniswe ngokhomma.'
      }
    },
    unknown: 'Akaziwa',
    hintPendingRestart: 'Qala kabusha i-gateway kusiba sesimo ukuze usebenze lokhu kushintsha.',
    hintGatewayStopped: 'Qala i-gateway kusiba sesimo ukuze uxhumane.',
    credentialsSet: 'Imininingwane isethiwe',
    needsSetup: 'Kumele isethiwe',
    gatewayStopped: 'I-messaging gateway imise',
    getCredentials: 'Thola imininingwane yakho',
    openSetupGuide: 'Vula umhlahlandlela we-setup',
    required: 'Kudingeka',
    recommended: 'Kuphenywa',
    advanced: count => `Okuthuthukile (${count})`,
    noTokenNeeded:
      'Le platform ayidingi i-token lapha. Sebenzisa umhlahlandlela we-setup ongenhla, bese uyivula ngezansi.',
    enabled: 'Kuvuliwe',
    disabled: 'Kucishiwe',
    unsavedChanges: 'Ushintsho olungakagcinwa',
    saving: 'Kugcinwa...',
    saveChanges: 'Gcina ushintsho',
    saved: 'Kugcinwe',
    replaceValue: 'Thatha indawo yenani lamanje',
    openDocs: 'Vula imibhalo',
    clearField: key => `Sula ${key}`,
    enableAria: name => `Vula ${name}`,
    disableAria: name => `Vala ${name}`,
    platformEnabled: name => `${name} kuvumelwe`,
    platformDisabled: name => `${name} kukhubaziwe`,
    restartToApply: 'Lokhu kushintsha kusebenza emva kokuqala kabusha kwe-gateway.',
    setupSaved: name => `${name} ulungiselelo lusetjhejwe`,
    restartToReconnect: 'Imininingwane emisha isebenza emva kokuqala kabusha kwe-gateway.',
    keyCleared: key => `${key} ekhasiswe`,
    setupUpdated: name => `Ulungiselelo lwe-${name} lubuyekeziwe.`,
    failedUpdate: name => `Kwehlulekile ukutshintsha ${name}`,
    failedSave: name => `Kwehlulekile ukugcina ${name}`,
    failedClear: key => `Kwehlulekile ukusula ${key}`,
    platformIntro: {}
  },
  profiles: {
    deleting: 'Kususwa...',
    createDesc: 'Amaphrofayili ayizindawo ezizimele ze-OpenAmer: ikhonfigi ehlukile, amakhono, kanye ne-SOUL.md.',
    nameLabel: 'Ibizo',
    cloneFrom: 'Kopisha kusuka',
    cloneFromNone: 'Akukho (okungenalutho)',
    cloneFromDesc: 'Ikopisha ikhonfigi, amakhono, ne-SOUL.md kusuka kuphrofayili yomthombo ekhethiwe.',
    cloneFromDefault: 'Kopisha kusuka kuphrofayili yokuqala',
    cloneFromDefaultDesc: 'Kopisha ikhonfigi, amakhono, ne-SOUL.md kusuka kuphrofayili yakho yokuqala.',
    nameRequired: 'Ibizo liyadingeka.',
    creating: 'Kuyadala...',
    createAction: 'Dala iphrofayili',
    renameTitle: 'Qamba kabusha iphrofayili',
    renameDescPrefix: 'Ukuqamba kabusha kubuyekeza idirekhithri yephrofayili nanoma yimaphi amaskripthi e-wrapper ku-',
    renameDescSuffix: '.',
    newNameLabel: 'Ibizo elitsha',
    renaming: 'Kuqanjwa kabusha...',
    created: 'Iphrofayili idaliwe',
    renamed: 'Iphrofayili iqanjwe kabusha',
    deleted: 'Iphrofayili isusiwe',
    setupCopied: 'Ikhomandi yokusetha ikopishiwe',
    close: 'Vala amaphrofayili',
    nameHint: 'Imibhalo emincane, izinombolo, ama-hyphen, nama-underscore. Kufanele iqale ngomsebenzi noma inombolo.',
    title: 'Iprofayela',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Sesha amaphrofayili...',
    loading: 'Kulayishwa amaphrofayili...',
    newProfile: 'Umprofayili omusha',
    allProfiles: 'Wonke amaphrofayili',
    showAllProfiles: 'Bonisa wonke amaphrofayili',
    switchToProfile: name => `Shintsha ku-${name}`,
    manageProfiles: 'Phatha amaphrofayili…',
    actionsFor: name => `Izinyathelo ze-${name}`,
    color: 'Umbala…',
    colorFor: name => `Umbala we-${name}`,
    setColor: color => `Setha umbala we-${color}`,
    autoColor: 'Okuzenzakalelako',
    noProfiles: 'Akukho amaphrofayili okwamanje.',
    selectPrompt: 'Khetha umprofayili ukuze ubuke imininingwane yawo.',
    refresh: 'Buyekeza amaphrofayili',
    refreshing: 'Buyekeza amaphrofayili...',
    default: 'okuyisisekelo',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'imvelo',
    defaultBadge: 'Okuzimanele',
    rename: 'Shintsha igama',
    renameMenu: 'Shintsha igama…',
    editSoul: 'Hlela i-SOUL.md…',
    copySetup: 'Kopisha ukusetha',
    copying: 'Kukopishwa...',
    modelLabel: 'Imodeli',
    skillsLabel: 'Amakhono',
    notSet: 'Ayisethwe',
    soulDesc: 'Iphrompt yesistimu kanye nemiyalelo yomuntu obekwe kulo profayili.',
    soulOptional: 'okungakhethwa',
    soulPlaceholder: mode => `Iphrompt yesistimu / umuntu walesi profayili.
Shiya ingxenye engenalutho ukuze ugcine okwesikhashana ${mode}.`,
    soulPlaceholderCloned: 'kukhonjisiwe',
    soulPlaceholderEmpty: 'kungenalutho',
    unsavedChanges: 'Izinguquko ezingagcinwanga',
    loadingSoul: 'Kulayishwa i-SOUL.md...',
    emptySoul: 'I-SOUL.md engenalutho — qala ukubhala umbono...',
    saving: 'Kugcinwa...',
    saveSoul: 'Gcina i-SOUL.md',
    deleteTitle: 'Susa umprofayili?',
    deleteDescPrefix: 'Lokhu kuzokhipha ',
    deleteDescMid: ' futhi kususe i-',
    deleteDescSuffix: ' umnyango. Lokhu akukwazi ukubuyiselwa.',
    invalidName: hint => `Igama elingavumelekile. ${hint}`,
    soulSaved: 'I-SOUL.md igcinwe',
    failedLoad: 'Kuhlulekile ukulayisha amaphrofayili',
    failedDelete: 'Kuhlulekile ukususa umprofayili',
    failedCopy: 'Kuhlulekile ukukopisha umyalo wokusetha',
    failedLoadSoul: 'Kuhlulekile ukulayisha i-SOUL.md',
    failedSaveSoul: 'Kuhlulekile ukugcina i-SOUL.md',
    failedCreate: 'Kuhlulekile ukudala umprofayili',
    failedRename: 'Kuhlulekile ukushintsha igama lomprofayili'
  },
  cron: {
    days: {
      '0': 'uSonto',
      '1': 'uMvulo',
      '2': 'uLwesibili',
      '3': 'uLwesithathu',
      '4': 'uLwesine',
      '5': 'uLwesihlanu',
      '6': 'uMgqibelo',
      '7': 'iSonto'
    },
    topOfHour: 'Ekuqaleni kwehora ngalinye',
    newCron: 'I-cron entsha',
    emptyDescNew:
      'Hlela iprompt ukuthi igijime nge-cron expression. I-OpenAmer izoyigijimisa bese iletha imiphumela endaweni oyikhethile.',
    emptyDescSearch: 'Zama umbuzo wokusesha obanzi.',
    emptyTitleNew: 'Akukho imisebenzi ehleliwe okwamanje',
    emptyTitleSearch: 'Akukho okuhambelanako',
    last: 'Kokugcina:',
    next: 'Okulandelako:',
    noRuns: 'Akukho ukugijima okwamanje',
    manage: 'Phatha',
    showRuns: 'Khombisa ukugijima',
    hideRuns: 'Fihla ukugijima',
    runHistory: 'Umlando wokugijima',
    actionsTitle: 'Izenzo zomsebenzi we-cron',
    deliveryLabels: {
      email: 'I-imeyili',
      local: 'Le desikithophu',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Ngezinsuku zoke',
      weekdays: 'Ngezinsuku zeveke',
      weekly: 'Ngeveke',
      monthly: 'Ngenyanga',
      hourly: 'Ngehora',
      'every-15-minutes': 'Njalo ngemizuzu engu-15',
      custom: 'Ngokwezifiso'
    },
    scheduleHints: {
      daily: 'Ngezinsuku zoke ngo-9:00 ekuseni',
      weekdays: 'Kusukela ngoMvulo kuya ngoLwesihlanu ngo-9:00 ekuseni',
      weekly: 'Njalo ngoMvulo ngo-9:00 ekuseni',
      monthly: 'Ilanga lokuqala lenyanga ngayinye ngo-9:00 ekuseni',
      hourly: 'Ekuqaleni kwehora ngalinye',
      'every-15-minutes': 'Njalo ngemizuzu engu-15',
      custom: 'I-sintaksi ye-Cron noma ulimi lwemvelo'
    },
    failedSave: 'Kwehlulekile ukugcina umsebenzi we-cron',
    editTitle: 'Hlela umsebenzi we-cron',
    createTitle: 'Umsebenzi we-cron omutsha',
    editDesc: 'Buyekeza ishejuli, umlayezo, noma indawo yokuletha. Izinguquko zisebenza ekugijimeni okulandelako.',
    createDesc:
      'Hlela umlayezo ukuthi usebenze ngokuzenzakalela. Sebenzisa isintaksi ye-cron noma ibinzana elivamile elifana nokuthi "njalo ngemizuzu engu-15".',
    nameLabel: 'Igama',
    namePlaceholder: 'Isifingqo sasekuseni',
    promptLabel: 'Umlayezo',
    promptPlaceholder: 'Fingqa imicu yami ye-Slack engakafundwa bese ungithumela nge-imeyili ezi-5 eziphezulu...',
    frequencyLabel: 'Imvamisa',
    deliverLabel: 'Letha ku',
    deliverNeedsHomeChannel: 'Beka itshaneli yasekhaya kuqala',
    modelLabel: 'Imodeli',
    modelDefault: 'Okujwayelekile (imodeli yomhlaba wonke)',
    customScheduleLabel: 'Ishejuli yesiko',
    customPlaceholder: '0 9 * * * noma ngezinsuku zokusebenza ngo-9 ekuseni',
    customHint:
      'Isisho se-cron, noma amabinzana afana nokuthi "njalo ngehora" noma "ngezinsuku zokusebenza ngo-9 ekuseni".',
    optional: 'Okuzikhethele',
    promptRequired: 'Umlayezo uyadingeka.',
    promptScheduleRequired: 'Umlayezo neshejuli kuyadingeka.',
    scheduleRequired: 'Ishejuli iyadingeka.',
    scriptOnlyEditHint: 'Umsebenzi weskripthi kuphela (akukho isicelo se-AI). I-ID yomsebenzi:',
    saveChanges: 'Gcina izinguquko',
    createAction: 'Dala i-cron',
    tabs: {
      jobs: 'Imisebenzi',
      blueprints: 'Amapulani'
    },
    blueprints: {
      tab: 'Amapulani',
      startFrom: 'Qala kusuka ku-',
      custom: 'Ngokwezifiso',
      subtitle: 'Ama-automation aselungile',
      dialogDesc: 'Gcwalisa imininingwane bese uyihlela.',
      scheduleIt: 'Yihlele',
      scheduling: 'Kuhlelwa...',
      scheduled: 'Ipulani lihleliwe',
      loading: 'Kulayishwa amapulani...',
      failedLoad: 'Kwehlulekile ukulayisha amapulani',
      emptyTitle: 'Akukho mapulani akhona',
      emptyDesc: 'Akukho mapulani e-automation akhona kule backend.'
    },
    close: 'Vala cron',
    title: 'Imisebenzi eyenzelwe',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Sesha imisebenzi ye-cron...',
    loading: 'Kulayishwa imisebenzi ye-cron...',
    states: {
      enabled: 'ivuliwe',
      scheduled: 'Kuhleliwe',
      running: 'Kuyasebenza',
      paused: 'Kumisiwe',
      disabled: 'Kucishiwe',
      error: 'Iphutha',
      completed: 'Kuqediwe'
    },
    dayFallback: value => `Usuku ${value}`,
    everyDayAt: time => `Nsuku zonke ngo-${time}`,
    weekdaysAt: time => `Ngeensuku zeveke ngo-${time}`,
    everyDayOfWeekAt: (day, time) => `Njalo ${day} ngo-${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Ngenyanga ngosuku ${dayOfMonth} ngo-${time}`,
    everyHourAt: minute => `Ihora ngalinye ngo-:${minute}`,
    actionsFor: title => `Izenzo ze-${title}`,
    resume: 'Qhubeka ne-cron',
    pause: 'Misa i-cron',
    resumeTitle: 'Qhubeka',
    pauseTitle: 'Misa',
    triggerNow: 'Vusa manje',
    edit: 'Hlela i-cron',
    deleteTitle: 'Susa umsebenzi we-cron?',
    deleteDescPrefix: 'Lokhu kuzosusa ',
    deleteDescSuffix: ' unomphela. Kuzoyeka ukusebenza ngokushesha.',
    deleting: 'Kuyasusa...',
    resumed: 'I-cron iqalisiwe futhi',
    paused: 'I-cron imisiwe',
    triggered: 'I-cron iqalisiwe',
    deleted: 'I-cron isusiwe',
    created: 'I-cron idaliwe',
    updated: 'I-cron ibuyekezwe',
    failedLoad: 'Kwehlulekile ukulayisha imisebenzi ye-cron',
    failedUpdate: 'Kwehlulekile ukubuyekeza umsebenzi we-cron',
    failedTrigger: 'Kwehlulekile ukuqalisa umsebenzi we-cron',
    failedDelete: 'Kwehlulekile ukususa umsebenzi we-cron',
    runOk: 'Kulungile',
    runFailed: 'Kwehlulekile'
  },
  artifacts: {
    search: 'Sesha ama-artifact...',
    refresh: 'Vuselela ama-artifact',
    refreshing: 'Ukuhlaziya imikhiqizo',
    indexing: 'Ukufaka isalathisi emikhiqizweni yaseshini yamuva',
    tabAll: 'Konke',
    tabImages: 'Izithombe',
    tabFiles: 'Amafayili',
    tabLinks: 'Izixhumanisi',
    noArtifactsTitle: 'Akukho mikhiqizo etholakeleyo',
    noArtifactsDesc: 'Izithombe ezikhiqiziwe kanye nemiphumela yamafayili zizovela lapha njengoba amaseshini akhiqiza.',
    failedLoad: 'Imikhiqizo yehlulekile ukulayisha',
    openFailed: 'Ukuvula kwehlulekile',
    itemsImage: 'izithombe',
    itemsLink: 'izixhumanisi',
    itemsFile: 'amafayili',
    itemsGeneric: 'izinto',
    zero: '0',
    colTitleLink: 'Isihloko sesixhumanisi',
    colTitleFile: 'Igama',
    colTitleDefault: 'Isihloko / igama',
    colLocationLink: 'URL',
    colLocationFile: 'Indlela',
    rangeOf: (start, end, total) => `${start}-${end} kwe-${total}`,
    goToPage: (itemLabel, page) => `Yiya ekhasini ${itemLabel} ${page}`,
    colLocationDefault: 'Indawo',
    colSession: 'Iseshini',
    kindImage: 'isithombe',
    kindFile: 'ifayela',
    kindLink: 'isixhumanisi',
    chat: 'Ingxoxo',
    copyUrl: 'Kopa i-URL',
    copyPath: 'Kopa indlela'
  },
  sidebar: {
    row: {
      sessionRunning: 'Iseshini iyasebenza',
      needsInput: 'Idinga okokufaka kwakho',
      waitingForAnswer: 'Ilindele impendulo yakho',
      finishedUnread: 'Kuqediwe — akukafundwa',
      backgroundRunning: 'Umsebenzi wangemuva uyasebenza',
      renamed: 'Kuqanjwe kabusha',
      renameFailed: 'Ukuqamba kabusha kwehlulekile',
      renameTitle: 'Qamba kabusha iseshini',
      renameDesc: 'Nika le ngxoxo isihloko esikhumbulekayo. Shiya kungenalutho ukuze usule.',
      untitledPlaceholder: 'Iseshini engenasihloko',
      ageNow: 'manje',
      pin: 'Namisa',
      unpin: 'Susa ukunamisa',
      copyId: 'Kopisha i-ID',
      export: 'Khipha',
      branchFrom: 'Igatsha',
      rename: 'Yenza igama elisha',
      archive: 'Gcina',
      newWindow: 'Ifasitela entsha',
      hideTabBar: 'Fihla ibha yama-tab',
      openInNewTab: 'Vula ku-tab entsha',
      openInSplit: 'Vula ngokwahlukanisa',
      copyIdFailed: 'Akukwazanga ukukopisha i-ID yeseshini',
      actionsFor: title => `Izenzo ze ${title}`,
      sessionActions: 'Izenzo zeseshini',
      handoffOrigin: platform => `Idluliselwe ngu ${platform}`,
      ownedByProfile: profile => `Iphrofayela: ${profile}`,
      untitledChat: id => `Xoxa ${id}`,
      ageDay: 'usuku',
      ageHour: 'ihora',
      ageMin: 'umzuzu'
    },
    dateDivider: {
      today: 'Ekuqaleni kwanamhlanje',
      yesterday: 'Izolo',
      thisWeek: 'Ekuqaleni kwaleli viki',
      lastWeek: 'Iviki eledlule',
      thisMonth: 'Ekuqaleni kwale nyanga'
    },
    nav: {
      'new-session': 'Iseshini entsha',
      skills: 'Amakhono',
      messaging: 'Ukuthumela imilayezo',
      artifacts: 'Izinto ezikhiqiziwe'
    },
    searchAria: 'Funa amaseshini',
    searchPlaceholder: 'Funa amaseshini…',
    clearSearch: 'Susa ukufuna',
    noMatch: query => `Akukho amaseshini ahambelana no“${query}”.`,
    results: 'Imiphumela',
    pinned: 'Kuboshiwe',
    sessions: 'Amaseshini',
    cronJobs: 'Imisebenzi yeCron',
    groupAriaGrouped: 'Khombisa amaseshini njengoluhlu olulodwa',
    groupAriaUngrouped: 'Hlanganisa amaseshini ngendawo yokusebenza',
    showProjects: 'Khombisa amaphrojekthi',
    showSessions: 'Khombisa amaseshini',
    groupTitleGrouped: 'Hlukanisa amaseshini',
    groupTitleUngrouped: 'Hlanganisa ngendawo yokusebenza',
    allPinned: 'Konke lapha kuboshiwe. Khulula ingxoxo ukuze ibonakale ezisanda.',
    shiftClickHint: 'Chofoza ingxoxo nge-Shift ukuyibopha',
    noWorkspace: 'Akukho ndawo yokusebenza',
    noProject: 'Akukho iphrojekthi',
    projectEmpty: 'Akukho amaseshini okwamanje',
    noSessions: 'Akukho amaseshini okwamanje',
    projects: {
      sectionLabel: 'Amaphrojekthi',
      newButton: 'Iphrojekthi entsha',
      createTitle: 'Iphrojekthi entsha',
      createDesc: 'Qamba indawo yokusebenza bese wengeza ifolda eyodwa noma ngaphezulu.',
      renameTitle: 'Qamba kabusha iphrojekthi',
      addFolderTitle: 'Engeza ifolda',
      namePlaceholder: 'isb. Skunkworks',
      foldersLabel: 'Amafolda',
      ideaLabel: 'Umbono',
      ideaPlaceholder: 'Lo msebenzi umayelana nani? (kugcinwa ku-IDEA.md)',
      ideaGenerate: 'Dala umqondo',
      ideaGenerating: 'Kuyadala…',
      ideaShuffle: 'Hlanganisa amathempulethi',
      noFolders: 'Awekho amafolda angeziwe okwamanje.',
      addFolder: 'Engeza ifolda',
      primaryBadge: 'okuyisisekelo',
      removeFolder: 'Susa',
      create: 'Dala',
      menu: 'Izenzo zephrojekthi',
      menuRename: 'Qamba kabusha',
      menuAppearance: 'Ukubukeka',
      noColor: 'Akukho mbala',
      menuAddFolder: 'Engeza ifolda',
      menuSetActive: 'Setha kusebenzayo',
      menuDelete: 'Susa',
      reveal: 'Veza efoldeni',
      copyPath: 'Kopa indlela',
      removeFromSidebar: 'Fihla kupaneli yaseceleni',
      createFailed: 'Akukwazanga ukudala iphrojekthi',
      staleBackend:
        'Hlaziya ingxenye yangemuva ye-OpenAmer ukuze udale amaphrojekthi — ingxenye yangemuva yakho indala kunale apphi yedesktop (Izilungiselelo → Izibuyekezo → Ingxenye yangemuva).',
      deleteConfirm:
        'Lokhu kususa iphrojekthi egciniwe ku-OpenAmer. Amafayela, amarepo e-git, nezindawo zokusebenza azithinteki.',
      startWork: 'Indawo yokusebenza entsha',
      newWorktreeTitle: 'Indawo yokusebenza entsha',
      newWorktreeDesc: 'Qamba igatsha lalesi sihlahla somsebenzi.',
      branchPlaceholder: 'isb. i-feature yami',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Phenya amagatsha…',
      baseBranchNone: 'Akukho magatsha atholakeleyo',
      startWorkFailed: 'Akukwazekanga ukudala isihlahla somsebenzi',
      convertBranch: 'Guqula igatsha…',
      convertBranchTitle: 'Guqula igatsha',
      convertBranchDesc: 'Vula amagatsha akhishiwe, noma dala isihlahla somsebenzi segatsha elikhululekile.',
      convertBranchPlaceholder: 'Phenya amagatsha…',
      convertBranchInstead: 'Guqula igatsha elikhona',
      branchOpenExisting: 'vula',
      branchSwitchHome: 'tshintshela ekhaya',
      branchCreateWorktree: 'Isihlahla somsebenzi esitsha',
      branchesLoading: 'Kulayishwa amagatsha…',
      noBranches: 'Akukho magatsha atholakele',
      removeWorktree: 'Susa isihlahla somsebenzi',
      removeWorktreeFailed: 'Akukwazekanga ukususa isihlahla somsebenzi (iinguquko ezingakagcinwa?)',
      removeWorktreeConfirm:
        'Susa lesi ku-git (kucima ifolda yesihlahla somsebenzi; igatsha lihlala), noma vele fihla umugqa kusidebar bese ushiya isihlahla somsebenzi kudiski.',
      removeWorktreeDirty:
        'Lesi sihlahla somsebenzi sineenguquko ezingakagcinwa. Susa lesi ngenkani (kulahleka lezo nguquko), noma vele fihla umugqa bese usigcina kudiski.',
      forceRemove: 'Susa ngenkani',
      enter: label => `Vula ${label}`,
      reorder: label => `Hlela kabusha ${label}`,
      toggle: label => `Shintsha ${label} iiseshini`,
      back: 'Wonke amaphrojekthi'
    },
    newSessionIn: label => `Iseshini entsha ku ${label}`,
    showMoreIn: (count, label) => `Bonisa ${count} okwengeziwe ku ${label}`,
    loading: 'Kulayidwa…',
    loadMore: 'Layida okwengeziwe',
    loadCount: step => `Layida ${step} okwengeziwe`
  },
  composer: {
    message: 'Umlayezo',
    queueStuckTitle: 'Umlayezo olindile awuthunyelwanga',
    queueStuckBody: 'Ithuba elilindile belilokhu lihluleka ukuthunyelwa. Lisemgqeni — zama ukulithumela futhi.',
    previewUnavailable: 'Ukubuka kuqala akutholakali',
    dictating: 'Ukubhala ngomlomo',
    preparingAudio: 'Kulungiselelwa umsindo',
    speakingResponse: 'Kukhulunywa impendulo',
    readingAloud: 'Kufundwa ngokuzwakalayo',
    themeSuggestions: 'Iziphakamiso zetimu yedesktop',
    noMatchingThemes: 'Akukho zetimu ezihambelanayo.',
    themeTryPre: 'Zama',
    themeTryPost: '.',
    attachLabel: 'Namathisela',
    files: 'Amafayela…',
    folder: 'Ifolda…',
    images: 'Izithombe…',
    pasteImage: 'Namathisela isithombe',
    promptSnippets: 'Izingcezwana zeprompt…',
    tipPre: 'Icebiso: thayipha',
    tipPost: 'ukubhekisela kumafayela ngaphakathi.',
    hotkeyDescs: {
      'composer.sendNewline': 'Thumela · Shift+Enter ukwenza umuda omutjha',
      'composer.sendQueued': 'Thumela umjikelezo olandelako olindile',
      'keybinds.openPanel': 'Zonke izifinyezo zekhibhodi',
      'composer.cancel': 'Vala i-popover · khansela ukusebenza',
      'composer.history': 'Jikisa i-popover / umlando',
      'composer.mention': 'Khombisa amafayela, amafolda, ama-URL, git',
      'composer.slash': 'Iphalethi yemiyalo ye-slash',
      'composer.help': 'Lo msizo osheshako (delete ukuyivala)'
    },
    attachUrlTitle: 'Namathisela i-URL',
    attachUrlDesc: 'OpenAmer izolanda ikhasi bese ilifaka njengomongo walo mjikelezo.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Faka i-URL ephelele, isb.',
    attach: 'Namathisela',
    attachmentOnly: 'Umjikelezo wesinamathiselo kuphela',
    emptyTurn: 'Umjikelezo ongenalutho',
    editingInComposer: 'Ukuhlela kumqambi',
    editingQueuedInComposer: 'Ukuhlela umjikelezo olindile kumqambi',
    queueEdit: 'Hlela',
    queueSendNext: 'Okulandelako',
    queueSend: 'Thumela',
    queueDelete: 'Susa',
    queueResume: 'Qhubeka',
    queueResumeTip: 'Kumiswe nguStop — qhubeka nokuthumela imijikelezo elindile',
    transcribingDictation: 'Ukutlola okukhulunyiwako',
    voiceDictation: 'Ukutlola ngomlomo',
    speakReplies: 'Funda iimpendulo ngezwi',
    stopSpeakingReplies: 'Yeka ukufunda iimpendulo ngezwi',
    lookupLoading: 'Ikhangela…',
    lookupNoMatches: 'Akukho okuhambelanako.',
    lookupTry: 'Zama',
    lookupOr: 'namkha',
    commonCommands: 'Imiyalo evamileko',
    hotkeys: 'Amakhiye wokushesha',
    helpFooter: 'ivula iphaneli epheleleko · i-backspace iyayivala',
    commandDescs: {
      '/help': 'Uhlu olupheleleko lwemiyalo + amakhiye wokushesha',
      '/clear': 'Qala iseshini entsha',
      '/resume': 'Qhubeka neseshini yangaphambilini',
      '/details': 'Lawula izinga lemininingwana yombhalo wengxoxo',
      '/copy': 'Kopisha okukhethiweko namkha umlayezo wokugcina womsizi',
      '/quit': 'Phuma ku-openamer'
    },
    snippetsTitle: 'Amaqephu ezikhuthazo',
    snippetsDesc: 'Khetha isikhuthazo sokuqala ukuze usifake kumhleli.',
    dropFiles: 'Dedela amafayela ukunamathisela.',
    dropSession: 'Dedela ukuxhumanisa le ngxoxo.',
    snippets: {
      codeReview: {
        label: 'Ukuhlolwa kwekhodi',
        description: 'Hlola ushintsho lwamanje ngokubuyela emuva, amacala alahliwe, kanye nokuhlolwa okungekho.',
        text: 'Sicela uhlole lokhu ngamaphutha, ukubuyela emuva, kanye nokuhlolwa okungekho.'
      },
      implementationPlan: {
        label: 'Icebo lokusebenza',
        description: 'Veza indlela ngaphambi kokuthinta ikhodi ukuze umehluko ugxile.',
        text: 'Sicela wenze icebo lokusebenza elifushane ngaphambi kokushintsha ikhodi.'
      },
      explainThis: {
        label: 'Chaza lokhu',
        description: 'Chaza ukuthi ikhodi ekhethiwe isebenza kanjani futhi uxhumanise namafayela abalulekile.',
        text: 'Sicela uchaze ukuthi lokhu kusebenza kanjani futhi ungikhombise amafayela abalulekile.'
      }
    },
    wakingProfile: profile => `Kuvuswa ${profile}…`,
    placeholderStarting: 'Kuqaliswa i-OpenAmer...',
    placeholderReconnecting: 'Kuxhumulwa kabusha ne-OpenAmer…',
    placeholderFollowUp: 'Thumela okulandelayo',
    newSessionPlaceholders: [
      'Sakha njani?',
      'Nika i-OpenAmer umsebenzi',
      'Kukho kutshini engqondweni yakho?',
      'Chaza lokho okudingayo',
      'Sizobhekana njani nalokhu?',
      'Buza noma yini',
      'Qala ngomgomo'
    ],
    followUpPlaceholders: [
      'Thumela okulandelayo',
      'Yengeza imininingwane',
      'Lungisa isicelo',
      'Yini elandelayo?',
      'Qhubeka',
      'Yiphushe kakhulu',
      'Lungisa noma uqhubeke'
    ],
    startVoice: 'Qala ingxoxo yezwi',
    queueMessage: 'Faka umlayezo emugqeni',
    steer: 'Lawula ukusebenza kwamanje',
    stop: 'Misa',
    send: 'Thumela',
    speaking: 'Kukhulunywa',
    transcribing: 'Kubhaliwa',
    thinking: 'Kucabangwa',
    muted: 'Kuthulisiwe',
    listening: 'Kulalelwa',
    muteMic: 'Thulisa imayikrofonu',
    unmuteMic: 'Susa ukuthulisa imayikrofonu',
    stopListening: 'Yeka ukulalela uthumele',
    stopShort: 'Yeka',
    endConversation: 'Qeda ingxoxo yezwi',
    endShort: 'Qeda',
    stopDictation: 'Yeka ukubhala',
    queued: count => `${count} Kulindile`,
    queuedPaused: count => `${count} Kulindile — Kumisiwe`,
    attachments: count => `${count} Isihlomelo${count === 1 ? '' : 's'}`,
    previewLabel: label => `Ukubuka ${label}`,
    couldNotPreview: label => `Akukwazanga ukubuka ${label}`,
    removeAttachment: label => `Susa ${label}`,
    url: 'URL…',
    promptLab: {
      title: 'Ilabhu yamaprompthi',
      description: 'Rhumbula, phenyaphenya ngesihloko, noma bulunga amaprompthi akho.',
      searchPlaceholder: 'Thola amaprompthi',
      saved: 'Amaprompthi abulungiweko',
      savedEmpty: 'Awekho amaprompthi abulungiweko okwamanje',
      topicsTitle: 'Iihloko',
      showLess: 'Khombisa okuncane',
      showMore: 'Khombisa okunengi',
      filterAll: 'Koke',
      filterCore: 'OpenAmer',
      filterOwn: 'Amami',
      empty: 'Akukho prompthi ehambelanako',
      emptyHint: 'Khetha esinye isihloko noma sula ukurhumbula.',
      newPrompt: 'Iprompthi entsha',
      newPromptTitle: 'Isihloko',
      newPromptBody: 'Umbhalo weprompthi ngama-[iindawo zokufaka]',
      savePrompt: 'Bulunga iprompthi',
      cancelPrompt: 'Rhoxisa',
      bookmark: 'Beka ibhukhimaka eprompthini',
      unsavePrompt: 'Susa ibhukhimaka',
      removePrompt: 'Susa iprompthi',
      suggestedByCore: 'Iphakanyiswe ngu-OpenAmer',
      createdByYou: 'Yenziwe nguwe',
      insertHint: 'kuprompthi kuyifaka kumhleli',
      topics: {
        analyze: 'Hlaziya',
        ask: 'Buzisa',
        assist: 'Siza',
        followUp: 'Bheka phambili',
        code: 'Khodi',
        create: 'Yakha',
        edit: 'Hlela',
        learn: 'Funda',
        optimize: 'Phucula',
        personalize: 'Yenza ngokwezifiso',
        prepare: 'Lungisa',
        troubleshoot: 'Susa izinkinga'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Qhathanisa ukuhlaziywa kwe-AI nokuhlaziywa ngesandla nge [purpose]: amandla, izindawo ezingenamkhawulo, nomsebenzi ophumelela kangcono',
          title: 'Qhathanisa i-AI nokuhlaziywa ngesandla'
        },
        'compare-options': {
          body: 'Bhala izinzuzo nezinkinga ze [Option A] ne [Option B] ku [project] bese ucebisa eyodwa nesizathu',
          title: 'Bheka izinketho A ne B'
        },
        'compare-history': {
          body: 'Qhathanisa ukusebenza kwe [projects or approaches] ngaphezu kwenkathi [time range] bese uthola izifundo ezisasebenza',
          title: 'Qhathanisa ukusebenza kwangaphambilini'
        },
        'summarize-differences': {
          body: 'Bhala umehluko omkhulu phakathi kwe [tool 1] ne [tool 2] ku [use case] etafuleni: amandla, intengo, umzamo, ingozi',
          title: 'Bhala umehluko wamathuluzi'
        },
        'root-cause': {
          body: 'Hlaziya [symptom] bese uhlukanisa isizathu esiyinhloko nesiphawu. Ngamunye wemibono, chaza ukuhlola okungayinqanda',
          title: 'Hlukanisa isizathu nesiphawu'
        },
        'measure-claim': {
          body: 'Isimangalo sami siyi [claim]. Chaza isilinganiso esiqondile esizokhombisa noma sibe yinqaba, bese siyisebenzisa bese ubika inombolo',
          title: 'Guqula isimangalo sibe isilinganiso'
        },
        'clarify-scope': {
          body: 'Ngaphambi kokusebenzisa [task], ngibuza imibuzo emihlanu engaba nomthelela omkhulu ekwakheni',
          title: 'Chaza ngaphambi kokwakha'
        },
        'challenge-assumptions': {
          body: 'Daba isinyathelo esithile esilandelayo ngomhlaka [area]. Marka ukuthi zikuphi eziseqondisiweyo nezingagu-gu-gu.',
          title: 'Bonisa amathuba abafihlakile'
        },
        'whats-missing': {
          body: 'Yini edingekile ukuthi [goal] iphothulile? Daba izinto eziphambene ngokomnye: ubufakazi, izivivinyo, amadokumenti nokusingatha kwamaphutha.',
          title: 'Yini okusabekele'
        },
        'decision-record': {
          body: 'Bhala isinyathelo esincane sokunquma nge-[decision]: isimo, izinketho ezconsidered, isinqumo, imiphumela, nokuthi yini engaba yiphinde phambili.',
          title: 'Bhala isinyathelo sokunquma'
        },
        'second-opinion': {
          body: 'Yiba umuntu onesaba ngomhlaka [plan or code]. Uhlobozi phi ukuthi uyaphuka, futhi yini isengaba yindlela ehloniphayo kakhulu?',
          title: 'Thola umbono wesibili'
        },
        'plan-my-day': {
          body: 'Hleleka umsebenzi ovelulekile wale phrojekthi ngokwezimpathela zokusebenza, uyeze izinto ezintathu engingenza namuhla, kanye nangakhela ngayinye.',
          title: 'Hlela usuku lwami'
        },
        'summarize-thread': {
          body: 'Finyeza lencwiso: izinqumo ezenziwe, imibuzo evulekile, nokuthi kuzokwenziwani ngokuzayo. Ungashayeli amagama angaphezu kwamagama angu-150.',
          title: 'Finyeza lokhu kuxoxo'
        },
        'draft-reply': {
          body: 'Daba impendulo ku-[message] ngendlela yami: mfushane, iqiniso, ngaphandle kokuziphatha. Daba into eyodwa engisadinga kubo.',
          title: 'Daba impendulo'
        },
        checklist: {
          body: 'Guqula [goal] ibe yohlu olulandelanayo olunezinyathelo zokuqinisekisa zinto ngayinye, ukuze kungekho okungamakelelwa njengokuphelile ngaphandle kwebufakazi.',
          title: 'Guqula lokhu ibe yohlu'
        },
        'meeting-notes': {
          body: 'Guqula lezi zinto zibe izinto ezisebenza ezinezinikazi zomuntu ngamunye nesinyathelo esilandelayo, bese udaba okusabekele okunqunywe.',
          title: 'Iziqondiso zibe izinto ezisebenza'
        },
        'resume-work': {
          body: 'Funda isimo samanje sale phrojekthi ungazise ukuthi sihleli kuphi ngqo, kuthi yini eqinisekisiwe, nesinyathelo esisodwa esilandelayo.',
          title: 'Qhubeka lapho sihleli'
        },
        'find-open-todos': {
          body: 'Sesha le phrojekthi ukuze uthole TODO, FIXME namakhodi aneqhela, bese uhleleka ngokwezingozi uma zisalele.',
          title: 'Thola izinto ezisabekele'
        },
        'recap-session': {
          body: 'Phetha iseshini esedlule nge-[topic]: yini eshintshiswe emlonyeni, yini kuphela eyathethwa, nokuthi yini esadinga ukufakazela.',
          title: 'Phetha iseshini esedlule'
        },
        'catch-up-changes': {
          body: 'Ngikhombise okushintshile ku-repo kusukela [date or commit], uhlukanise izinguqulo zokuziphatha nezokubhala kabusha nokulungiswa kwefomathi.',
          title: 'Bona ukuthi kushintshwe'
        },
        'restore-context': {
          body: 'Phakha umlayezo wami we-[task] kusuka erepo namazwemiso: ukuthi kwenzekani, kuhlolwa kanjani, nokuthi kushintshwa kuphi ngokuvamile.',
          title: 'Bana umlayezo wami'
        },
        'code-review': {
          body: 'Hlola ukushintshwa kwamanje ukuze ubone ukuthi kushintshwe ngemva, amacases aphothweyo asekelwayo, kanye nezivivinyo eziphothweyo. Bika izinto ozitholile ngokwezingaba zobukhali, usebenzisa ifayela nomugqa.',
          title: 'Ukuhlola ikhowodo'
        },
        'implementation-plan': {
          body: 'Bhala uhlelo olufushane lwe-ukusebenza ngaphambi kokuthinta ikhowodo: amafayela, uhlelo lwenguquko, ubungozi, kanye nendlela yokuhlola ingaba yegaba ngalinye.',
          title: 'Uhlelo lwe-ukusebenza'
        },
        'explain-this': {
          body: 'Chaza ukuthi lokhu kusebenza kanjani futhi ungipheze amafayela abalulekile: inda yokungena, ukuhamba kwedatha, kanye nesigaba esingabonakali.',
          title: 'Chaza le ikhowodo'
        },
        'write-tests': {
          body: 'Bhala izivivinyo eziphothweyo ngalesi shintsho, kanye nesinye esihlulekayo ngaphambi kwesixaziso. Zisebenzise futhi ubonise umphumela.',
          title: 'Bhala izivivinyo eziphothweyo'
        },
        'find-bug': {
          body: 'Thola ukuthi kungani [symptom] kwenzeka. Yenza inguquko eyodwa ngesikhathi esisodwa, uyifakazele noma uyiphule ngokulinganisa, bese uyishintsha ikhowodo.',
          title: 'Thola iphutha'
        },
        'tighten-diff': {
          body: 'Nciphisa lesi shintsho sibe yisikhindi esincane esisombulula isinkinga. Bhala lokho obuzokhipha ngaphandle kanye nesizathu.',
          title: 'Gcina isikhindi sincane'
        },
        'scaffold-feature': {
          body: 'Sakha [feature] kusukela ekuqaleni kuya ekugcineni: imodeli yedatha, inda yokungena, izivivinyo namadokumenti. Libiza ifayela ngayinye oyenzayo.',
          title: 'Sakha isici'
        },
        'write-readme': {
          body: 'Bhala i-README yalesi projekthi: ukuthi kwenzekani, inda yokusebenzisa, inda yokuhlola ukuthi isebenza, namakhetho abaziwayo.',
          title: 'Bhala i-README'
        },
        'api-endpoint': {
          body: 'Faka i-endpoint ye-[resource]: indlela, ukuhlola, amacases empempe kanye nesivivinyo ngesinye isinye. Landela amaphutha akhona.',
          title: 'Faka i-endpoint'
        },
        'ui-component': {
          body: 'Yakha [component] usebenzisa izinto ezikhona: izimo zokulayisha, ezingenalutho, ezinephutha nezegcwele, kanye nokufinyeza ngekhibhodi.',
          title: 'Yakha isakhi se-UI'
        },
        'sample-data': {
          body: 'Yenza idatha yesampuli eneziqondiso ye-[entity]: imigqa engu-20 ebonisa amacases aphothweyo okufanele i-UI ibhekane nabo.',
          title: 'Yenza idatha yesampuli'
        },
        'rename-across': {
          body: 'Gubutsha [old name] kube [new name] yonke indawo lapho kusetshenziswa khona, kuhlanganise nokuhlola, imibhalo nokungena. Bonisa uhlu ngaphambi kokulungisa.',
          title: 'Gubutsha kulo lonke ikhodi'
        },
        'extract-function': {
          body: 'Khipha [block] ube ngumsebenzi obhalwe igama lakhe nokuhlola. Gcina indlela osebenza ngayo ifane futhi uchaze ukuthi kungani leli gama lilungile.',
          title: 'Khipha umsebenzi'
        },
        'migrate-api': {
          body: 'Yisusa [call site] uye ku [new API]. Bhala yonke umehluko wendlela osebenza ngayo futhi ufake ukuhlola kuyo yonke.',
          title: 'Yisusa uye ku API entsha'
        },
        'update-deps': {
          body: 'Vuselela [dependency] ibe ngu version entsha ehambelanayo, shenza ukuhlola, ubike okonakele kanye ne-diff eyilungisile.',
          title: 'Vuselela izinto ezidingekayo'
        },
        'format-pass': {
          body: 'Shenza ifomatha ku [path] njenge-commit eyodwa ukuze ushintsho olulandelayo lufundeke. Faka ubufakazi bokuthi i-diff imayelana nefomatha kuphela.',
          title: 'Ukuhamba kwefomatha kuphela'
        },
        'tour-codebase': {
          body: 'Ngiphe uhambo lokufunda lolu khodi: amafayela amahlanu achaza kakhulu, ngendlela efanele, ngomusho owodwa ngalinye.',
          title: 'Hamba ekhodini'
        },
        'teach-concept': {
          body: 'Ngifundise nga [concept] uqale ngalokhu sengikwaziyo nga [related thing], nesibonelo esisodwa kanye nesilambezelo sokuphepha.',
          title: 'Ngifundise ngalo mbono'
        },
        'trace-dataflow': {
          body: 'Landela [value] kusukela lapho ingena khona ohlelweni kuya lapho igcinwa khona futhi ibonakale. Nikeza igama lalo lonke uhambo ngafayela nomsebenzi.',
          title: 'Landela ukuhamba kwedatha'
        },
        'quiz-me': {
          body: 'Ngibuze nga [topic] ngemibuzo emihlanu eba lukhuni, bese uchaza leyo engiyiphelelwe.',
          title: 'Ngibuze'
        },
        'reading-list': {
          body: 'Ngiphe uhlu olufushane lokufunda nga [topic]: imithombo eyinhloko kuqala, ngenye nganye ukuthi iphendula ini nokuthi ayiphenduli ini.',
          title: 'Hlela uhlu lokufunda'
        },
        'profile-hotpath': {
          body: 'Hlola [path or function] ubike izinto ezintathu ezibiza kakhulu ngezibalo. Ungashintshi lutho kuze kube yilapho ukulinganisa kuphindwe.',
          title: 'Hlola indlela esheshayo'
        },
        'reduce-tokens': {
          body: 'Nciphisa ibizwana le-token le [prompt or request] ngehafu ngaphandle kokulahla izinto ezishintsha impendulo. Bonisa okwakade nokutsha.',
          title: 'Nciphisa ibizwana le-token'
        },
        'cache-plan': {
          body: 'Klanya i-cache ye [call]: ikhi, ukususa, ubungozi bokudala nokuhlola okufakazela ukuthi ukufunda okudala ngeke kwenzeke.',
          title: 'Faka i-cache'
        },
        'query-tuning': {
          body: 'Yenza [query] isiphumuthi futhi ubonise iqhinga ngaphambi nangaphandle. Uma iqhinga lingashintshwa, yisho futhi uyime.',
          title: 'Hlunga iqhinga'
        },
        'bundle-size': {
          body: 'Chaza ukuthi yini ebengenza [bundle] khula ngokwesilingana no-[size] uyisuse ngaphandle kokushintsha ukusebenza. Fakaza ukuthi ubungakani bokwezi.',
          title: 'Ncinza i-bundle'
        },
        'set-tone': {
          body: 'Kusukela manje phendula nge-[tone, e.g. blunt and short]. Gcina ikhowuda nezibhalo zokuzibophezela ngesiNgisi.',
          title: 'Beka ithoni'
        },
        'set-format': {
          body: 'Phendula ngempendulo kuqala, bese unikeza imigqa emithathu ngaphezulu. Akukho preamble, akukho isifinyezo ekupheleni.',
          title: 'Beka ifomathi yempendulo'
        },
        'define-boundaries': {
          body: 'Khumbula imithetho yale phrojekthi: ngaso sonke [do this], ngaso sonke ungalokothi [do that]. Uzisebenzise ungaphambi.',
          title: 'Chaza okumele ukwenzi nokungafanele ukwenzi'
        },
        'remember-context': {
          body: 'Gcina lokhu njengemvelo ehloniphayo: [fact]. Uzisebenzise ezinkondweni eziphakathi ngaphandle kokubuza.',
          title: 'Khumbula lokhu'
        },
        'explain-my-style': {
          body: 'Funda imilayezo yami yamanje uchaze indlela engisebenza ngayo emaphuzu amahlanu, bese ungixelela ukuthi yini okumele ngishintshe ukuze ihambisane.',
          title: 'Funda isitayela sami'
        },
        'release-checklist': {
          body: 'Bhala uhlu lokwethulwa lwe-[version]: okuhlolwe, okuzoshaywa, okuzokhulumiswa, nesikhuthi sokubuya emuva.',
          title: 'Uhlu lokwethulwa'
        },
        'migration-plan': {
          body: 'Bhala uhlelo lokufudukela lwe-[change]: ukulandelana kwamanyathelo, okusebenza kabili ngokuphepha, nendlela yokuhlola isigaba ngesigaba.',
          title: 'Uhlelo lokufudukela'
        },
        'test-plan': {
          body: 'Bhala uhlelo lokuhlola lwe-[feature]: amacases abalulekile, owodwa umhlolowekile, nokuthi yikuphi obungowubhala kuqala.',
          title: 'Uhlelo lokuhlola'
        },
        'risk-register': {
          body: 'Lisha ubungozi be-[plan] ngokwethuba lokwenzeka, ukubeka, nesibonelo esihlanza esibushayo sokuba ngasinye.',
          title: 'Irejista yobungozi'
        },
        'rollback-plan': {
          body: 'Bhala uhlelo lokubuya emuva lwe-[change]: amanyathelo oqobo abuyela emuva, idatha okumele igcine, nendlela yokufakaza ukuthi ukubuya emuva kusebenze.',
          title: 'Uhlelo lokubuya emuva'
        },
        'debug-repro': {
          body: 'Yakha isikhombiso esincane somusa [bug] futhi ubonise ukuthi siyaphuka. Akukho kulungiso ngaphambi kokuthi isikhombiso sithembeke.',
          title: 'Yakha isikhombiso'
        },
        'read-stacktrace': {
          body: 'Funda le stack trace, ubize isakheli sokuqala esingesona, futhi uthi isimo bekusini ikhodi ngalolo suku.',
          title: 'Funda i-stack trace'
        },
        'flaky-test': {
          body: 'Thola ukuthi kungani [test] ihlale ephazamile: ngu-isikhathi, isimo esabelele noma imvelo? Bika ubungozi, bese ulungisa isimo.',
          title: 'Yethula isivivinyo esiphazamile'
        },
        'env-diff': {
          body: 'Qharisa imvelo lapho [thing] isebenza naleyo lapho iyaphuka: amaversioni, izindlela, iziguquko zemvelo, imvume.',
          title: 'Qharisa imvelo'
        },
        'recover-state': {
          body: 'Le simo siphukile: [symptom]. Thola okusekusebenze, siyigeze ngokuphepha, bese ulungisa ngokwesinye isinyathelo esithembekayo ngesikhathi esisodwa.',
          title: 'Phumula isimo esiphukile'
        }
      }
    }
  },
  statusStack: {
    agents: 'Ama-ejenti',
    running: 'Kuyasebenza',
    stop: 'Misa',
    dismiss: 'Vala',
    coding: {
      title: 'Isihlahla sokusebenza',
      noBranch: 'Akukho igatsha',
      detached: 'Kuhlukanisiwe',
      scopeLastTurn: 'Umjikelo wokugcina',
      commit: 'Gcina',
      commitAndPush: 'Gcina & Thumela',
      commitPlaceholder: 'Umlayezo (⌘↵ ukugcina)',
      generateCommitMessage: 'Khiqiza umlayezo wokugcina',
      stopGenerating: 'Yeka ukukhiqiza',
      createPr: 'Dala i-PR',
      openPr: 'Vula i-PR',
      ghMissing: 'Faka i-GitHub CLI (gh) bese ungena nge-akhawunti ukuze uvule ama-PR',
      agentShip: 'Cela i-OpenAmer ukuthi ivule i-PR',
      agentShipPrompt:
        'Buyekeza izinguquko zamanje, zigcine ngomlayezo ocacile we-conventional-commit, thumela igatsha, bese uvula isicelo sokudonsa.',
      newBranch: 'Igatsha elitsha',
      worktrees: 'Imithi yokusebenza',
      clean: 'Hlanza',
      changed: count => `${count} kufakotofile`,
      ahead: count => `${count} ngaphambili`,
      behind: count => `${count} ngemuva`,
      review: 'Buyekeza',
      close: 'Vala',
      openChanges: 'Vula izinguquko',
      openFile: 'Vula ifayela',
      stage: 'Faka esigabeni',
      unstage: 'Khipha esigabeni',
      stageAll: 'Faka konke esigabeni',
      viewAsTree: 'Bona njengomuthi',
      viewAsList: 'Bona njengoluhlu',
      revert: 'Buyisela',
      revertAll: 'Buyisela koke',
      revertConfirm: 'Lahla izinguquko kule fayela bese uyibuyisela esimweni esigciniwe? Lokhu akukwazi ukubuyiselwa.',
      revertAllConfirm:
        'Lahla zonke izinguquko bese ubuyisela amafayela esimweni esigciniwe? Lokhu akukwazi ukubuyiselwa.',
      staged: 'Kufakwe',
      noChanges: 'Akukho zinguquko',
      notRepo: 'Akuyona irepothi ye-git',
      noDiff: 'Akukho mehluko okuboniswayo',
      scopeUncommitted: 'Akukagcinwa',
      scopeBranch: 'Igatsha',
      branchOffFrom: base => `Igatsha elitsha kusukela ${base}`,
      switchTo: branch => `Tjhentjha ukuya ku${branch}`,
      switchFailed: branch => `Akukwazanga ukutjhentjha ukuya ku${branch}`
    },
    background: count => `${count} Ingemuva`,
    subagents: count => `${count} Umenzeli ongaphansi${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Imisebenzi ${done}/${total}`,
    exit: code => `phuma ${code}`
  },
  updates: {
    stages: {
      idle: 'Kulungiselelwa…',
      prepare: 'Kulungiselelwa…',
      fetch: 'Kulandwa…',
      pull: 'Kuseduze…',
      pydeps: 'Kuyaqedwa…',
      update: 'Kubuyekezwa i-OpenAmer…',
      rebuild: 'Kwakhiwa kabusha i-app yedeskithophu…',
      restart: 'Kuqaliswa godu i-OpenAmer…',
      done: 'Ukubuyekeza kuqediwe',
      manual: 'Buyekeza usebenzisa itheminali yakho',
      guiSkew: 'Buyekeza i-app yedeskithophu',
      error: 'Ukubuyekeza kumisiwe'
    },
    maybeLater: 'Mhlawumbe ngemva',
    manualTitle: 'Buyekeza kusuka kutheminali yakho',
    manualBody:
      'Ufake i-OpenAmer kusuka kumugca womlayo, ngakho ukubuyekeza kwenzeka lapho futhi. Namathisela lokhu kutheminali yakho:',
    manualPickedUp: 'I-OpenAmer izothola inguqulo entsha ngesikhathi uyivula ngokulandelayo.',
    guiSkewTitle: 'Buyekeza i-app yedeskithophu',
    guiSkewBody:
      'I-backend ibuyekezwe, kodwa leli phakethe le-app yedeskithophu alizange lishintshwe. Buyekeza noma faka futhi i-app ye-OpenAmer yedeskithophu (i-AppImage / .deb / .rpm yakho) ukuze ifane.',
    copy: 'Kopa',
    copied: 'Kukopiwe',
    done: 'Qediwe',
    applyingBody:
      'Isibuyekezi se-OpenAmer sisebenza efasiteleni laso futhi sivule i-OpenAmer ngokuzenzakalela uma seqiwe. Sicela ungavuli i-OpenAmer wena ngesikhathi isabuyekeza.',
    applyingBodyBackend:
      'I-backend ekude isebenzisa ukubuyekeza futhi izoqala kabusha. I-OpenAmer ixhuma futhi ngokuzenzakalela uma ibuyile.',
    applyingClose: 'Leli fasitela lizovalwa ngesikhathi ukubuyekeza kuqhubeka, bese i-OpenAmer ivuleka ngokwayo.',
    errorTitle: 'Ukubuyekeza akuphelanga',
    errorBody: 'Ungakhathazeki — akukho okulahlekile. Ungazama futhi manje.',
    notNow: 'Hhayi manje',
    applyStatus: {
      preparing: 'Kubuyekezwa i-backend…',
      pulling: 'I-backend iyabuyekezwa…',
      restarting: 'I-backend iqala kabusha ukuze ilayishe ukubuyekeza…',
      notAvailable: 'Akukho ukubuyekeza kule backend.',
      failed: 'Ukubuyekeza kwe-backend kuhlulekile.',
      noReturn: 'I-backend ayibuyelanga ku-inthanethi. Ukuvuselela kungenzeka akukapheleli — hlola i-host ye-backend.'
    },
    appErrors: {
      updateLocked:
        'Ukuvuselela kumisiwe: iwindi le-OpenAmer noma i-terminal egijima i-openamer ibamba lokhu kufaka. Vala bese uzama godu.',
      updateFailed: 'Ukuvuselela akukapheleli. Ungakhathazeki — akukho okulahlekile. Ungazama godu manje.'
    },
    checking: 'Kukhangelwa izibuyekezo…',
    checkFailedTitle: 'Akukwazanga ukuhlola izibuyekezo',
    tryAgain: 'Zama godu',
    notAvailableTitle: 'Ukubuyekeza akutholakali',
    unsupportedMessage: 'Le nguqulo ye-OpenAmer ayikwazi ukuzibuyekeza ngaphakathi kwe-app.',
    connectionRetry: 'Hlola ukuxhumana kwakho uzame godu.',
    latestBody: 'Usebenzisa inguqulo yakamuva.',
    latestBodyBackend: 'Ingaphambili lisebenzisa inguqulo yakamuva.',
    allSetTitle: 'Konke sekulungile',
    availableTitle: 'Isibuyekezo esitjha siyatholakala',
    availableBody: 'Inguqulo entsha ye-OpenAmer ilungele ukufakwa.',
    availableTitleBackend: 'Isibuyekezo sengaphambili siyatholakala',
    availableBodyBackend: 'Inguqulo entsha ye-OpenAmer engcenyeni ehlangene nayo ilungele ukufakwa.',
    availableBodyNoChangelog: 'Inguqulo entsha isilungile. Amanothi wokukhutjhwa awatholakali ngohlobo lokufakwa lolu.',
    updateNow: 'Buyekeza nje',
    moreChanges: count => `+ ${count} ezinye iinguquko ${count === 1 ? '' : 's'} zifakiwe.`
  },
  install: {
    stageStates: {
      pending: 'Kulindile',
      running: 'Kuyafakwa',
      succeeded: 'Kuqediwe',
      skipped: 'Kweqiwe',
      failed: 'Kwehlulekile'
    },
    oneTimeTitle: 'I-OpenAmer idinga ukufakwa kanye kuphela',
    installCommand: 'Umyalelo wokufaka',
    copyCommand: 'Kopa umyalelo',
    viewDocs: 'Bona imibhalo yokufaka',
    installTo: 'Kuzofakwa ku',
    retryAfterRun: 'Ngiyigijisile -- zama godu',
    setupChoiceTitle: 'Setha i-OpenAmer Desktop',
    setupChoiceDesc:
      'Xhumanisa le-app ne-gateway ye-OpenAmer oyigijimisayo, noma faka i-OpenAmer lapha kule khompyutha.',
    connectExistingTitle: 'Xhumanisa ne-OpenAmer ekhona',
    connectExistingShort: 'Xhumanisa okukhona',
    connectExistingDesc:
      'Sebenzisa i-backend ekude nge-token yeseshini noma ngokungena ngebrowser. Akukho kufakwa kwasekhaya okuzoqala.',
    installLocalTitle: 'Faka i-OpenAmer lapha',
    incompleteTokenTest: 'Faka ithokheni yesesheni ngaphambi kokuhlola le isango.',
    testConnection: 'Hlola uxhumano',
    applyRemote: 'Sebenzisa bese uxhuma futhi',
    backToSetup: 'Emuva',
    failedTitle: 'Ukufakwa kwehlulekile',
    settingUpTitle: 'Kulungiselelwa i-OpenAmer Agent',
    finishingTitle: 'Kuyaqedwa',
    failedDesc:
      'Enye yezinyathelo zokufaka yehlulekile. Ku-Windows, lokhu kungenzeka uma enye i-OpenAmer CLI noma i-desktop instance isebenza. Misa noma yiziphi i-OpenAmer instances ezisebenzayo, bese uzama futhi. Hlola imininingwane ngezansi noma ilogi yedesktop ukuze uthole umbhalo ophelele.',
    activeDesc:
      'Lokhu kuwukulungiselela kanye kuphela. Isifaki se-OpenAmer silanda izinto ezidingekayo futhi silungiselela umshini wakho. Ukuqalisa okulandelayo kuzodlula lesi sinyathelo.',
    fetchingManifest: 'Kulandwa i-manifest yesifaki...',
    error: 'Iphutha',
    hideOutput: 'Fihla umphumela wesifaki',
    showOutput: 'Khombisa umphumela wesifaki',
    noOutput: 'Akukho mphumela okwamanje.',
    cancelling: 'Kuyakhanselwa...',
    cancelInstall: 'Khansela ukufaka',
    transcriptSaved: 'Umbhalo ophelele ugcinwe ku',
    copiedOutput: 'Kukopishiwe!',
    copyOutput: 'Kopisha umphumela',
    reloadRetry: 'Layisha futhi uzame futhi',
    unsupportedDesc: platform =>
      `Ukufakwa okuzenzakalelayo kokuthoma akutholakali ku-${platform} okwamanje. Vula iTheminali bese usebenzisa umlayo ongezasi, ngemva kwalokho uvule kabutjha uhlelo lokusebenza lolu. Ukuvula okulandelako kuzokweqa igadango leli.`,
    installLocalDesc: 'Landa OpenAmer, yakha imvelo ye-Python yayo, bese uqalisa ingxenye engemuva kule khompyutha.',
    localStartUnavailable: 'Ukufakwa kwalapha akukwazanga ukuqalisa. Qalisa kabusha OpenAmer Desktop bese uzama futhi.',
    remoteSetupTitle: 'Xhumanisa ne-OpenAmer ekhona.',
    remoteSetupDesc:
      'Faka i-URL yesango yakho. OpenAmer Desktop izobona ukuthi idinga ithokheni noma ukungena ngesiphequluli.',
    remoteUrlTitle: 'I-URL yesango',
    remoteUrlDesc: 'Sebenzisa i-URL eyisisekelo yesango le-OpenAmer, kuhlanganise ne-https:// uma kusekude.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Kuhlolwa ubuqiniso besango...',
    probeError: 'Akukwazanga ukufinyelela kuleso sango le-OpenAmer.',
    identityProvider: 'umhlinzeki wakho wobuqiniso',
    authTitle: 'Ubuqiniso',
    authNeedsOauth: provider => `Ngena nge-${provider} ngaphambi kokuhlola lesi sango.`,
    authSignedIn: 'Ukungena nge-browser kuqediwe.',
    connected: 'Kuxhunyiwe',
    signIn: 'Ngena',
    signInWith: provider => `Ngena nge-${provider}`,
    enterUrlFirst: 'Faka i-URL ye-gateway kuqala.',
    signInIncomplete: 'Ifasitela lokungena livaliwe ngaphambi kokuqedwa kokuqinisekisa.',
    tokenTitle: 'Ithokheni yeseshini',
    tokenDesc: 'Namathisela ithokheni yeseshini evela kufayela le-.env le-gateway ekude.',
    pasteSessionToken: 'Namathisela ithokheni yeseshini',
    incompleteSignInTest: 'Ngena ngaphambi kokuhlola le-gateway ye-OAuth.',
    testSucceeded: (baseUrl, version) => `Kuxhunyiwe ku-${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} kwezinyathelo ezingu-${total} kuqediwe`,
    currentStage: stage => ` -- manje: ${stage}`,
    lines: count => `umugqa ${count} ${count === 1 ? '' : 's'}`
  },
  onboarding: {
    apiKeyOptions: {
      gemini: {
        short: 'Iimodeli ze-Gemini',
        description: 'Ukufikelela ngqo kwiimodeli ze-Gemini zakwa-Google.'
      },
      xai: {
        short: 'Iimodeli ze-Grok',
        description: 'Ukufikelela ngqo kwiimodeli ze-Grok zakwa-xAI.'
      },
      local: {
        short: 'okuphethwe nguwe',
        description:
          'Qondisa i-OpenAmer kwi-endpoint yasendaweni noma ephethwe nguwe ehambisana ne-OpenAI (vLLM, llama.cpp, Ollama, njll).'
      },
      fireworks: {
        short: 'I-API yemodeli eqondile',
        description: 'Ukufinyelela okuqondile kumamodeli aphethwe yi-Fireworks AI.'
      },
      openrouter: {
        short: 'ukhiye owodwa, amamodeli amaningi',
        description: 'Iphethe amamodeli angamakhulu ngemuva kokhiye owodwa. Okuzenzakalelayo okuhle kokufakwa okusha.'
      },
      openai: {
        short: 'Amamodeli asesigabeni se-GPT',
        description: 'Ukufinyelela okuqondile kumamodeli e-OpenAI.'
      }
    },
    backToSignIn: 'Buyela ekungeneni',
    getKey: 'Thola ikhiye',
    replaceCurrent: 'Shintsha inani lamanje',
    pasteApiKey: 'Namathisela ikhiye ye-API',
    localApiKeyPlaceholder: 'Ikhiye ye-API (ayisibopho — kuphela uma i-endpoint yakho iyidinga)',
    couldNotSave: 'Akukwazekanga ukugcina isifakazelo.',
    connecting: 'Kuyaxhumeka',
    update: 'Buyekeza',
    flowSubtitles: {
      pkce: 'Kuvula isiphequluli sakho ukuze ungene, bese kuqhubeka lapha',
      device_code: 'Kuvula ikhasi lokuqinisekisa esipheqululini sakho — i-OpenAmer ixhumeka ngokuzenzakalela',
      external: 'Ngena kanye kutheminali yakho, bese ubuya engxoxweni'
    },
    signInFailed: 'Ukungena kwehlulekile. Zama futhi.',
    pickDifferentProvider: 'Khetha omunye umhlinzeki',
    authorizeThere: 'Gunyaza i-OpenAmer lapho.',
    headerTitle: 'Asikulungiselele nge-OpenAmer Agent',
    headerDesc: 'Xhumanisa umnikezeli wemodeli ukuze uqale ukuxoxa. Iningi lamakhetho lidinga ukuchofoza kube kanye.',
    preparingInstall: 'I-OpenAmer iyaqeda ukufakwa. Lokhu kuvame ukuthatha ngaphansi komzuzu ekuqaleni.',
    starting: 'I-OpenAmer iyaqala…',
    lookingUpProviders: 'Kubhekwa abanikezeli...',
    collapse: 'Goqa',
    otherProviders: 'Abanye abanikezeli',
    haveApiKey: 'Nginokhiye we-API',
    chooseLater: 'Ngizokhetha umnikezeli kamuva',
    recommended: 'Kunconywa',
    connected: 'Kuxhunyiwe',
    featuredPitch:
      'Ukubhalisa okukodwa, amamodeli angu-300+ asezingeni eliphezulu — indlela enconywayo yokusebenzisa i-OpenAmer',
    fireworksPitch: 'I-API yemodeli eqondile — amamodeli asezingeni eliphezulu aphethwe yi-Fireworks',
    openRouterPitch: 'Ukhiye owodwa, amamodeli angamakhulu — okuzenzakalelayo okuqinile',
    copyAuthCode: 'Khopa ikhodi yokugunyaza bese uyinamathisela ngezansi.',
    pasteAuthCode: 'Namathisela ikhodi yokugunyaza',
    reopenAuthPage: 'Vula futhi ikhasi lokugunyaza',
    reopenSignInPage: 'Vula futhi ikhasi lokungena',
    waitingAuthorize: 'Silindele ukuthi ugunyaze...',
    signedIn: 'Sengingene',
    reopenVerification: 'Vula futhi ikhasi lokuqinisekisa',
    copy: 'Khopa',
    defaultModel: 'Imodeli ezenzakalelayo',
    freeTier: 'Izinga lamahhala',
    free: 'Mahhala',
    change: 'Tshintsha',
    startChatting: 'Qala',
    startingSignIn: provider => `Kuqala ukungena ku-${provider}...`,
    verifyingCode: provider => `Kuqinisekiswa ikhodi yakho ku-${provider}...`,
    connectedProvider: provider => `${provider} uxhumekile`,
    connectedPicking: provider => `${provider} uxhumekile. Kukhethwa imodeli ejwayelekile...`,
    signInWith: provider => `Ngena nge-${provider}`,
    openedBrowser: provider => ` Sivulele ${provider} ebrowuzer yakho.`,
    autoBrowser: provider =>
      `Sivulele ${provider} ebrowuzer yakho. Nikela imvume ku-OpenAmer lapho, uzoxhumeka ngokuzenzakalela — akukho okumele ukukopishe noma ukunamathelise.`,
    externalPending: provider =>
      `${provider} ingena nge-CLI yayo. Sethisa lo mkhiyo kutheminale, bese ubuyela lapha ukhethe "Sengingene":`,
    deviceCodeOpened: provider => `Sivulele ${provider} ebrowuzer yakho. Faka le khodi lapho:`,
    pro: 'I-Pro',
    price: (input, output) => `${input} okufakiwe / ${output} okuphumayo nge-Mtok`,
    docs: provider => `${provider} amadokhumenti`
  },
  modelPicker: {
    title: 'Tshintsha imodeli',
    current: 'okwamanje:',
    unknown: '(akwaziwa)',
    search: 'Hlunga abahlinzeki namamodeli...',
    noModels: 'Awekho amamodeli atholakele.',
    addProvider: 'Engeza umhlinzeki',
    loadFailed: 'Akukwazekanga ukulayisha iimodeli',
    noAuthenticatedProviders: 'Akukho baphakeli abaqinisekisiweko.',
    proNeedsSubscription: 'Iimodeli ze-Pro zidinga ukubhalisa okukhokhelweko kwe-OpenAmer.',
    free: 'Mahhala',
    freeTier: 'Izinga lamahhala',
    priceTitle: 'Intengo yokufaka / yokuphuma ngesigidi samathokheni',
    wasPrice: 'kwakungu',
    pro: 'Ochwepheshe'
  },
  modelVisibility: {
    title: 'Iimodeli',
    search: 'Rhinga iimodeli',
    noAuthenticatedProviders: 'Akukho baphakeli abaqinisekisiweko.',
    addProvider: 'Engeza umphakeli…'
  },
  shell: {
    windowControls: 'Iilawulo zewindi',
    paneControls: 'Iilawulo zepane',
    appControls: 'Iilawulo ze-app',
    modelMenu: {
      search: 'Rhinga iimodeli',
      noModels: 'Akukho iimodeli ezitholakeleko',
      editModels: 'Hlela iimodeli…',
      refreshModels: 'Vuselela iimodeli',
      fast: 'Okusheshako'
    },
    modelOptions: {
      noOptions: 'Akukho iinketho zale modeli',
      options: 'Iinketho',
      thinking: 'Ukucabanga',
      fast: 'Okusheshayo',
      effort: 'Umzamo',
      minimal: 'Okuncane kakhulu',
      low: 'Okuphansi',
      medium: 'Okuphakathi',
      high: 'Okuphezulu',
      xhigh: 'Okuphezulu kakhulu',
      max: 'Okukhulu kakhulu',
      ultra: 'Okwedlula kakhulu',
      updateFailed: 'Ukubuyekeza iinketho zomodeli kuhlulekile',
      fastFailed: 'Ukubuyekeza imodi esheshayo kuhlulekile'
    },
    gatewayMenu: {
      gateway: 'Isango',
      connected: 'Kuxhunyiwe',
      connecting: 'Kuyaxhunyaniswa',
      offline: 'Akuxhunyiwe',
      inferenceReady: 'Ukucabanga kukulungele',
      inferenceNotReady: 'Ukucabanga akukalungele',
      checkingInference: 'Kuhlolwa ukucabanga',
      disconnected: 'Akuxhunywanga',
      openSystem: 'Vula iphaneli yesistimu',
      recentActivity: 'Umsebenzi wakamuva',
      viewAllLogs: 'Bona wonke amalogi →',
      messagingPlatforms: 'Amapulatifomu wemilayezo',
      connection: label => `Ukuxhumana: ${label}`
    },
    approvalMode: {
      title: 'Imodi yokuvuma',
      manual: 'Ngesandla',
      manualDescription: 'Buza ngaphambi kwezenzo ezidinga imvume',
      smart: 'Kuhlakaniphile',
      smartDescription: 'Hlola izenzo ngokuzenzakalela, buza uma kudingekile',
      off: 'Cishiwe',
      offDescription: 'Sebenza ngaphandle kwezicelo zemvume',
      ariaLabel: mode => `Imodi yokuvuma: ${mode}`
    },
    statusbar: {
      unknown: 'akwaziwa',
      restart: 'qala kabusha',
      update: 'buyekeza',
      updateInProgress: 'Ukubuyekeza kuyaqhubeka',
      closeCommandCenter: 'Vala iSikhungo Sokulawula',
      openCommandCenter: 'Vula iSikhungo Sokulawula',
      showTerminal: 'Bonisa itheminali',
      hideTerminal: 'Fihla itheminali',
      gateway: 'Isango',
      gatewayReady: 'Kulungile',
      gatewayNeedsSetup: 'Kudinga ukuhlelwa',
      gatewayChecking: 'Kuhlolwa',
      gatewayConnecting: 'Kuxhunyaniswa',
      gatewayOffline: 'Akuxhunyiwe',
      gatewayRestarting: 'Kuqalisa kabutjha…',
      gatewayTitle: 'Isimo sesango lokucabanga se-OpenAmer',
      agents: 'Ama-ejenti',
      closeAgents: 'Vala ama-ejenti',
      openAgents: 'Vula ama-ejenti',
      openCron: 'Vula imisebenzi ye-Cron',
      webhooks: 'Ama-webhook',
      openWebhooks: 'Vula ama-webhook',
      starmap: 'Igraphu yememori',
      openStarmap: 'Vula igraphu yememori',
      turnRunning: 'Kuyasebenza',
      currentTurnElapsed: 'Isikhathi esidlulile sethuba lamanje',
      contextUsage: 'Ukusetjenziswa komongo',
      contextUsagePanel: {
        categories: {
          conversation: 'Ingxoxo',
          memory: 'Inkumbulo',
          rules: 'Imithetho',
          skills: 'Amakhono',
          subagent_definitions: 'Izincazelo zama-ejenti angaphansi',
          system_prompt: 'Iprompthi yesistimu',
          tool_definitions: 'Izincazelo zamathuluzi',
          mcp: 'MCP'
        },
        empty: 'Akukho datha yomongo okwamanje',
        loading: 'Kulayisha ukuhlukaniswa…',
        title: 'Ukusetjenziswa Komongo',
        percentFull: percent => `${percent}% kugcwele`,
        tokenSummary: (used, max) => `${used} / ${max} Amatokheni`
      },
      openContextUsage: 'Vula ukuhlukaniswa kokusetjenziswa komongo',
      session: 'Iseshini',
      runtimeSessionElapsed: 'Isikhathi seseshini sokusebenza esidlulile',
      yoloOn:
        'I-YOLO ivuliwe — ivuma ngokuzenzakalela imiyalo eyingozi. Chofoza ukuyicima. Shift+click iyiguqula emhlabeni wonke.',
      yoloOff:
        'I-YOLO icimile — chofoza ukuvuma ngokuzenzakalela imiyalo eyingozi. Shift+click iyiguqula emhlabeni wonke.',
      modelNone: 'akukho',
      noModel: 'akukho imodeli',
      switchModel: 'Shintsha imodeli',
      openModelPicker: 'Vula umkhethi wemodeli',
      modelPinned: 'Kubekwe nguwe; iingcoco ezintjha zisebenzisa lokhu esikhundleni sekumisiweko seZilungiselelo',
      commitsBehind: (count, branch) => `${count} i-commit${count === 1 ? '' : 's'} ngemuva kwe-${branch}`,
      desktopVersion: version => `OpenAmer Ideskithophu v${version}`,
      backendVersion: version => `I-backend v${version}`,
      clientLabel: version => `iklayenti v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Okukude: ${host}`,
      connectionCloud: host => `Ifu: ${host}`,
      connectionCloudTooltip: host => `Kuxhumene ne-OpenAmer Cloud ku-${host} · tinya ukuphatha`,
      connectionSshTooltip: host => `Kuxhumene nge-SSH ku-${host} · tinya ukuphatha`,
      connectionRemoteTooltip: host => `Kuxhumene ne-backend eqhelile ${host} · tinya ukuphatha`,
      backendLabel: version => `i-backend inguqulo ${version}`,
      commit: sha => `i-commit ${sha}`,
      branch: branch => `igatsha ${branch}`,
      subagents: count => `${count} i-agent encane${count === 1 ? '' : 's'}`,
      failed: count => `${count} kuhlulekile`,
      running: count => `${count} kuyasebenza`,
      cron: 'i-Cron',
      modelTitle: (provider, model) => `Umhlobo · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Ibhara yaseceleni yesokudla',
    panelsAria: 'Amaphaneli ebhara yaseceleni yesokudla',
    files: 'Ihlelo lamafayela',
    terminal: 'Ithemineli',
    noFolderSelected: 'Akukho folda ekhethiweko',
    changeCwdTitle: 'Tjhentjha ifolda yokusebenza',
    remotePickerTitle: 'Khetha ifolda ekude',
    remotePickerDescription: 'Phenya amafolda ku-backend exhunyiweko.',
    remotePickerSelect: 'Khetha ifolda',
    openFolder: 'Vula ifolda',
    refreshTree: 'Vuselela isihlahla',
    collapseAll: 'Finyeza wonke amafolda',
    previewUnavailable: 'Ukubuka akutholakali',
    noProjectTitle: 'Akukho projekthi',
    noProjectBody: 'Vula iprojekthi ukuze uphenye amafayela wayo futhi uhlole iintjhentjho.',
    noProjectOpen: 'Akukho projekthi evuliweko',
    noDiffs: 'Akukho mehluko',
    unreadableTitle: 'Akufundeki',
    emptyTitle: 'Akukho',
    emptyBody: 'Le folda ayinalutho.',
    treeErrorTitle: 'Iphutha lesihlahla',
    treeErrorBody: 'Isihlahla samafayela sihlangabezane nephutha ekuboniseni le folda.',
    tryAgain: 'Zama futhi',
    loadingTree: 'Kulayishwa isihlahla samafayela',
    loadingFiles: 'Kulayishwa amafayela',
    terminalHide: 'Fihla itheminali',
    terminalsAria: 'Amatheminali',
    terminalNew: 'Itheminali entsha',
    terminalCloseOthers: 'Vala amanye',
    terminalCloseAll: 'Vala koke',
    addToChat: 'Engeza engxoxweni',
    folderTip: cwd => `${cwd} — chofa uku shintsha ifolda`,
    couldNotPreview: path => `Akakwazi ukubuka ${path}`,
    unreadableBody: error => `Akakwazi ukufunda lefolda (${error}).`
  },
  preview: {
    tab: 'Buka kuqala',
    closeOthers: 'Vala amanye',
    closeToRight: 'Vala ngakwesokudla',
    closeAll: 'Vala koke',
    closePane: 'Vala iphaneli yokubuka',
    loading: 'Kulayishwa ukubuka',
    unavailable: 'Ukubuka akutholakali',
    opening: 'Kuvulwa...',
    hide: 'Fihla',
    openPreview: 'Vula umbono',
    openInBrowser: 'Vula kusiphequluli',
    linkHint: '⌘/Ctrl-click ukuze uvule iphaneli yombono',
    sourceLineTitle: 'Chofoza ukukhetha · shift-click ukunweba · hudula endaweni yokubhala',
    source: 'UMTHOMBO',
    renderedPreview: 'UMBONO',
    diff: 'UMEHLUKO',
    unknownSize: 'ubukhulu obungaziwa',
    binaryTitle: 'Lokhu kubonakala kuyifayela le-binary',
    largeTitle: 'Le fayela inkulu',
    previewAnyway: 'Buka noma kunjalo',
    truncated: 'Kuboniswa i-512 KB yokuqala.',
    noInlineTitle: 'Akukho mbono ngaphakathi',
    edit: 'Hlela',
    editing: 'Kuyahlelwa',
    unsavedChanges: 'Izinguquko ezingagcinwanga',
    diskChangedTitle: 'Ifayela lishintshile kudiski',
    diskChangedBody:
      'Le fayela ishintshile kusukela wayivula. Yibhalele phezu ngenguqulo yakho, noma lahla izinguquko zakho bese ulayisha kabusha?',
    overwrite: 'Bhala phezu',
    discardReload: 'Lahla bese ulayisha godu',
    console: {
      deselect: 'Susa ukukhetha ingeno',
      select: 'Khetha ingeno',
      copyFailed: 'Akukghonakalanga ukukopa umphumela wekhonsoli',
      copyEntry: 'Kopa le ingeno',
      sendEntry: 'Thumela le ingeno engxoxweni',
      resize: 'Tshintsha ubukhulu bekhonsoli yokubona',
      title: 'Ikhonsoli yokubona',
      sendToChat: 'Thumela engxoxweni',
      copySelected: 'Kopa okukhethiwe ebhodini yokunamathisela',
      copyAll: 'Kopa konke ebhodini yokunamathisela',
      copy: 'Kopa',
      clear: 'Sula',
      empty: 'Akukho milayezo yekhonsoli okwamanje.',
      promptHeader: 'Ikhonsoli yokubona:',
      sentTitle: 'Kuthunyelwe engxoxweni',
      messages: count => `${count} imilayezo yekhonsoli`,
      selected: count => `${count} kukhethiwe`,
      sentMessage: count => `${count} ingeno${count === 1 ? 'y' : 'ies'} ye-log yengezwe kumqambi`
    },
    web: {
      appFailedToBoot: 'I-app yokubona yehlulekile ukuqala',
      serverNotFound: 'Iseva ayitholakalanga',
      failedToLoad: 'Isibonisi sehlulekile ukulayisha',
      tryAgain: 'Zama godu',
      restarting: 'OpenAmer iqala godu...',
      askRestart: 'Cela i-OpenAmer ukuthi iqale godu iseva',
      restartingTitle: 'Kuqalwa godu iseva yombono wangaphambili',
      restartingMessage:
        'OpenAmer isebenza ngemuva. Bheka ikhonsoli yombono wangaphambili ukuze ubone inqubekela phambili.',
      restartFailed: 'Ukuqalwa godu kweseva kuhlulekile',
      hideConsole: 'Fihla ikhonsoli yombono wangaphambili',
      showConsole: 'Khombisa ikhonsoli yombono wangaphambili',
      hideDevTools: 'Fihla i-DevTools yombono wangaphambili',
      openDevTools: 'Vula i-DevTools yombono wangaphambili',
      unknownError: 'iphutha elingaziwa',
      restartedTitle: 'Iseva yombono wangaphambili iqalwe godu',
      reloadingNow: 'Ilayisha godu umbono wangaphambili manje.',
      restartFailedTitle: 'Ukuqalwa godu kombono wangaphambili kuhlulekile',
      restartFailedMessage: 'OpenAmer ayikwazanga ukuqala godu iseva.',
      stillWorking:
        'OpenAmer usasebenza, kodwa awukafiki umphumela wokuqalwa godu. Umyalo weseva kungenzeka usebenza ngaphambili.',
      workspaceReloading: 'Indawo yokusebenza ishintshile, ilayisha godu umbono wangaphambili',
      moduleMimeDescription:
        'Amaskripthi wamamojula anikezwa ngohlobo olungalungile lwe-MIME. Lokhu ngokuvamile kusho ukuthi iseva yamafayela eqinile inikeza uhlelo lwe-Vite/React esikhundleni seseva yokuthuthukisa yephrojekthi.',
      unreachableDescription: 'Ikhasi lombono wangaphambili alifinyeleleki.',
      fallbackTitle: 'Umbono wangaphambili',
      lookingRestart: taskId => `I-OpenAmer ifuna iseva yokuhlola kuqala ezayiqalisa kabutjha (${taskId})`,
      startRestartFailed: message => `Ayikwazanga ukuqalisa kabutjha iseva: ${message}`,
      finishedRestarting: message =>
        `I-OpenAmer iqede ukuqalisa kabutjha iseva yokuhlola kuqala${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Ukuqalisa kabutjha iseva kubhalekile: ${message}`,
      fileChanged: url => `Ifayela litjhugulukile, kulayishwa kabutjha ukuhlola kuqala: ${url}`,
      filesChanged: (count, url) => `Amatjhuguluko wefayela angu-${count}, kulayishwa kabutjha ukuhlola kuqala: ${url}`,
      watchFailed: message => `Ayikwazanga ukuqaphela ifayela lokuhlola kuqala: ${message}`,
      loadFailedConsole: (code, message) => `Ukulayisha kubhalekile${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Vula ${url}`
    },
    closeTab: label => `Vala ${label}`,
    binaryBody: label => `Ukubuka ${label} kungalisa umbhalo ongafundekayo.`,
    largeBody: (label, size) => `${label} wu-${size}. OpenAmer uzokubonisa i-512 KB yokuqala kuphela.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} usengathiselwa njengengxilazweni.`,
    saveFailed: message => `Akakwazi ukugcina: ${message}`
  },
  zones: {
    showHeader: 'Khombisa isihloko',
    hideHeader: 'Fihla isihloko',
    minimize: 'Nciphisa',
    restore: 'Buyisela',
    closeRunningTitle: 'Vala ithebhu eqhubako?',
    closeRunningBody:
      'Le ngxoxo isasebenza (noma ilindele okokufaka kwakho). Ukuvala ithebhu kuyayifihla — iseshini igcina intuthuko yayo futhi ingavulwa godu kusuka kubha yaseceleni.',
    closeRunningConfirm: 'Vala ithebhu',
    closeOthers: 'Vala ezinye',
    closeToRight: 'Vala ezisekwesokudla',
    closeAll: 'Vala konke',
    newSessionTab: 'Ithebhu yeseshini entsha',
    dirUp: 'phezulu',
    dirDown: 'phansi',
    dirLeft: 'kwesokunxele',
    dirRight: 'kwesokudla',
    pluginDisabledBody: 'Yivule godu ku-Izilungiselelo → Ama-Plugini ukuze iphane ibuye.',
    editTitle: 'Amalayout',
    editHint:
      'Khetha ilayout, noma hudula amaphane phakathi kwezindawo. Cindezela ngakwesokudla endaweni ukuze uyihlukanise.',
    reset: 'Setha kabusha',
    templates: 'Amathempulethi',
    custom: 'Okwezifiso',
    newGridLayout: 'Ukuhlelwa kwegridi okusha',
    saveCurrentAs: 'Gcina ukuhlelwa kwamanje njengethempulethi',
    nameLayoutPlaceholder: 'Qamba lokhu kuhlelwa…',
    zoneEditorTitle: 'Umhleli wendawo',
    editorHintPre: 'Cofa ukuze uhlukanise ·',
    editorHintPost:
      'iphendula umugqa · hudula phakathi kwezindawo ukuze uhlanganise · hudula imiphetho ehlanganyelwe ukuze ushintshe usayizi',
    templateColumns: 'Amakholomu',
    templateRows: 'Imigqa',
    templateGrid: 'Igridi',
    templatePriority: 'Okubalulekile',
    saveApply: 'Gcina futhi usebenzise',
    notExpressible: 'Lokhu kuhlelwa kuyahlangana (isondo) — akukakwazi ukuvezwa njengokuhlukanisa okugxilile okwamanje',
    split: dir => `Hlukanisa ${dir}`,
    move: dir => `Hambisa ${dir}`,
    pluginDisabled: pluginId => `Iphulagi "${pluginId}" icishiwe`,
    missingPane: paneId => `ipane ayikho: ${paneId}`,
    deletePreset: name => `Susa ${name}`,
    zoneTag: index => `izoni ${index}`,
    mergeZones: count => `Hlanganisa ${count} amazoni`,
    customZoneName: count => `Izoni yokwezifiso ${count}`,
    layoutNamePlaceholder: fallback => `Igama lokuhlela (${fallback})`,
    zoneCount: count => `${count} amazoni`
  },
  assistant: {
    thread: {
      loadingSession: 'Iyalayisha iseshini',
      showEarlier: 'Bonisa imilayezo yangaphambilini',
      loadingResponse: 'I-OpenAmer iyalayisha impendulo',
      thinking: 'Iyacabanga',
      copy: 'Kopa',
      refresh: 'Vuselela',
      moreActions: 'Izenzo eziningi',
      branchNewChat: 'Igatsha encocweni entsha',
      dismissError: 'Susa iphutha',
      readAloudFailed: 'Ukufunda ngokuzwakalayo kuhlulekile',
      preparingAudio: 'Kulungiswa umsindo...',
      stopReading: 'Yeka ukufunda',
      readAloud: 'Funda ngokuzwakalayo',
      editMessage: 'Hlela umlayezo',
      expandMessage: 'Nweba umlayezo',
      scrollToBottom: 'Skrola phansi',
      stop: 'Yeka',
      restorePrevious: 'Buyisela iphoyinti eledlule',
      restoreCheckpoint: 'Buyisela iphoyinti',
      restoreFromHere: 'Buyisela iphoyinti — phinda ugijime kusukela kulesi sicelo',
      restoreTitle: 'Buyisela kuleli phoyinti?',
      restoreBody: 'Konke ngemva kwalesi sicelo kuyasuswa encocweni, bese isicelo siphinda sigijima kusukela lapha.',
      restoreConfirm: 'Buyisela & phinda ugijime',
      restoreNext: 'Buyisela iphoyinti elilandelayo',
      goForward: 'Iya phambili',
      sendEdited: 'Thumela umlayezo ohleliwe',
      attachingFile: 'Kunamathisela…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Namhlanje, ${time}`,
      yesterday: time => `Izolo, ${time}`
    },
    approval: {
      gatewayDisconnected: 'Isango le-OpenAmer alikaxhunywanga',
      sendFailed: 'Akukghonakalanga ukuthumela impendulo yemvume',
      run: 'Gijima',
      command: 'Umyalo',
      moreOptions: 'Amanye amakhetho wemvume',
      allowSession: 'Vumela le seshini',
      alwaysAllowMenu: 'Vumela njalo…',
      jumpToApproval: 'Kudingeka imvume',
      reject: 'Ala',
      alwaysTitle: 'Vumela njalo lo myalo?',
      alwaysAllow: 'Vumela njalo',
      alwaysDescription: pattern =>
        `Lokhu kwengeza iphethini ethi “${pattern}” ohlwini lwakho lwemvume oluhlala njalo (~/.openamer/config.yaml). OpenAmer ngeke iphinde ibuze ngemiyalo efana nale — kule seshini noma kunoma iyiphi esizayo.`
    },
    clarify: {
      notReady: 'Isicelo sokucacisa asikakalungi',
      gatewayDisconnected: 'Isango le-OpenAmer alikaxhunywanga',
      sendFailed: 'Akukghonakalanga ukuthumela impendulo yokucacisa',
      loadingQuestion: 'Kulayisha umbuzo…',
      other: 'Okunye (thayipha impendulo yakho)',
      placeholder: 'Thayipha impendulo yakho…',
      skip: 'Yeqa',
      skipped: 'Kweqiwe',
      continueLabel: 'Qhubeka',
      lateAnswerTip: 'Bhala le mpendulo njengomlayezo wokulandela',
      lateAnswerHint: 'Lesi sicelo asisalindi. Khetha ikhetho ukuze usibhale njengomlayezo wokulandela.',
      lateAnswer: (question, choice) => `Re: "${question}" — imphendulo yami: ${choice}`
    },
    tool: {
      code: 'Ikhodi',
      copyCode: 'Kopa ikhodi',
      renderingImage: 'Kuboniswa isithombe',
      copyOutput: 'Kopa umphumela',
      copyCommand: 'Kopa umyalo',
      copyContent: 'Kopa okuqukethwe',
      copyUrl: 'Kopa i-URL',
      copyResults: 'Kopa imiphumela',
      copyQuery: 'Kopa umbuzo',
      copyFile: 'Kopa ifayela',
      copyPath: 'Kopa indlela',
      outputAlt: 'Umphumela wethuluzi',
      rawResponse: 'Impendulo engakalungiswa',
      copyActivity: 'Kopa umsebenzi',
      recoveredOne: 'Kubuyiselwe ngemva kwesinyathelo esisodwa esihlulekile',
      failedOne: 'Isinyathelo esisodwa sihlulekile',
      statusRunning: 'Kuyasebenza',
      statusError: 'Iphutha',
      statusRecovered: 'Kubuyiswe',
      statusDone: 'Kuqediwe',
      actions: {
        read: 'Kufundiwe',
        reading: 'Kuyafundwa',
        opened: 'Kuvuliwe',
        opening: 'Kuyavulwa',
        failedToOpen: 'Kwehlulekile ukuvula',
        searched: 'Kuseshiwe',
        searching: 'Kuyaseshwa',
        ran: 'Kuqalisiwe',
        running: 'Kuyasebenza',
        ranCode: 'Kuqalisiwe ikhodi',
        runningCode: 'Ukubhala iskripthi'
      },
      prefixes: {
        browser: 'Isiphequluli',
        web: 'Iwebhu'
      },
      titles: {
        browser_click: {
          done: 'Kuchofwe into yekhasi',
          pending: 'Kuyachofwa into yekhasi',
          pendingAction: 'Kuyachofwa'
        },
        browser_fill: {
          done: 'Kugcwaliswe inkambu yefomu',
          pending: 'Kugcwaliswa inkambu yefomu',
          pendingAction: 'Ukugcwalisa'
        },
        browser_navigate: {
          done: 'Ikhasi elivuliwe',
          pending: 'Ukuvula ikhasi',
          pendingAction: 'Ukuvula'
        },
        browser_snapshot: {
          done: 'Isithombe sekhasi esithathiwe',
          pending: 'Ukuthatha isithombe sekhasi',
          pendingAction: 'Ukuthatha'
        },
        browser_take_screenshot: {
          done: 'Isithombe sesikrini esithathiwe',
          pending: 'Ukuthatha isithombe sesikrini',
          pendingAction: 'Ukuthatha'
        },
        browser_type: {
          done: 'Kuthayiphiwe ekhasini',
          pending: 'Ukuthayipha ekhasini',
          pendingAction: 'Ukuthayipha'
        },
        clarify: {
          done: 'Kubuzwe umbuzo',
          pending: 'Ukubuza umbuzo',
          pendingAction: 'Ukubuza'
        },
        cronjob: {
          done: 'Umsebenzi we-Cron',
          pending: 'Ukuhlela umsebenzi we-Cron',
          pendingAction: 'Ukuhlela'
        },
        edit_file: {
          done: 'Ifayela elihleliwe',
          pending: 'Ukuhlela ifayela',
          pendingAction: 'Ukuhlela'
        },
        execute_code: {
          done: 'Kugijimiswe ikhodi',
          pending: 'Ukubhala iskripthi',
          pendingAction: 'Ukubhala iskripthi'
        },
        image_generate: {
          done: 'Kukhiqizwe isithombe',
          pending: 'Kukhiqizwa isithombe',
          pendingAction: 'Kukhiqizwa'
        },
        list_files: {
          done: 'Kufakwe uhlu lwamafayela',
          pending: 'Ukufaka uhlu lwamafayela',
          pendingAction: 'Ukufaka uhlu'
        },
        patch: {
          done: 'Kulungiswe ifayela',
          pending: 'Ukulungisa ifayela',
          pendingAction: 'Ukulungisa'
        },
        read_file: {
          done: 'Funda ifayela',
          pending: 'Ukufunda ifayela',
          pendingAction: 'Ukufunda'
        },
        search_files: {
          done: 'Kuseshiwe amafayela',
          pending: 'Ukusesha amafayela',
          pendingAction: 'Ukusesha'
        },
        write_file: {
          pendingAction: 'Ukuhlela',
          done: 'Kuhleliwe ifayela',
          pending: 'Kuhlelwa ifayela'
        },
        session_search_recall: {
          done: 'Kuseshiwe umlando wesesheni',
          pending: 'Kuseshwa umlando wesesheni',
          pendingAction: 'Kuyaseshwa'
        },
        terminal: {
          done: 'Kusetshenzisiwe umyalo',
          pending: 'Kusetshenziswa umyalo',
          pendingAction: 'Kuyasetshenziswa'
        },
        todo: {
          done: 'Imisebenzi ibuyekeziwe',
          pending: 'Kubuyekezwa imisebenzi',
          pendingAction: 'Kuyabuyekezwa'
        },
        vision_analyze: {
          done: 'Kuhlaziyiwe isithombe',
          pending: 'Kuhlaziywa isithombe',
          pendingAction: 'Kuyahlaziywa'
        },
        web_extract: {
          done: 'Kufundiwe ikhasi lewebhu',
          pending: 'Kufundwa ikhasi lewebhu',
          pendingAction: 'Kuyafundwa'
        },
        web_search: {
          done: 'Kuseshiwe iwebhu',
          pending: 'Kuseshwa iwebhu',
          pendingAction: 'Kuyaseshwa'
        }
      },
      recoveredMany: count => `Kuvuselwe emva kwezinyathelo ezi \`${count}\` ezihlulekileyo`,
      failedMany: count => `Amagadango angu-${count} ahlulekile`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Kusebenza ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Kusebenza ${action.toLowerCase()}`
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Isango le-OpenAmer asixhumekile',
    sudoSendFailed: 'Akukwazekanga ukuthumela iphasiwedi ye-sudo',
    secretSendFailed: 'Akukwazekanga ukuthumela imfihlo',
    sudoTitle: 'Iphasiwedi yomlawuli',
    sudoDesc:
      'I-OpenAmer idinga iphasiwedi yakho ye-sudo ukuze isebenzise umyalo ogunyaziwe. Ithunyelwa kuphela ku-agent yakho yasekhaya.',
    sudoPlaceholder: 'iphasiwedi ye-sudo',
    secretTitle: 'Imfihlo iyadingeka',
    secretDesc: 'I-OpenAmer idinga isiqinisekiso ukuze iqhubeke.',
    secretPlaceholder: 'inani lemfihlo'
  },
  desktop: {
    audioReadFailed: 'Akukwazekanga ukufunda umsindo oqoshiwe',
    sessionUnavailable: 'Iseshini ayitholakali',
    createSessionFailed: 'Akukwazekanga ukudala iseshini entsha',
    promptFailed: 'Isicelo sehlulekile',
    providerCredentialRequired: 'Engeza isiqinisekiso somhlinzeki ngaphambi kokuthumela umyalezo wakho wokuqala.',
    emptySlashCommand: 'umyalo we-slash ongenalutho',
    desktopCommands: 'Imiyalo yedeskithophu',
    yoloArmed: 'I-YOLO ilungiselelwe le ngxoxo',
    yoloOff: 'I-YOLO icishiwe',
    cwdChangeFailed: 'Ukutjhentjha ifolda yokusebenza kuhlulikile',
    cwdStagedTitle: 'Ifolda yokusebenza ibekwe',
    cwdStagedMessage: 'Qalisa kutjha i-backend yedesktop ukufaka ukutjhentjha kwe-cwd kule-session esebenzako.',
    modelSwitchFailed: 'Ukutjhentjha imodeli kuhlulikile',
    sessionExported: 'Isession ikhishiwe',
    sessionExportFailed: 'Akukwazanga ukukhipha isession',
    imageSaved: 'Isithombe silondolozwe',
    downloadStarted: 'Ukulanda kuqalile',
    restartToUseSaveImage: 'Qalisa kutjha i-OpenAmer Desktop ukusebenzisa Ukulondoloza Isithombe.',
    restartToSaveImages: 'Qalisa kutjha i-OpenAmer Desktop ukulondoloza amasithombe',
    imageDownloadFailed: 'Ukulanda isithombe kuhlulikile',
    openImage: 'Vula isithombe',
    downloadImage: 'Landa isithombe',
    savingImage: 'Kulondolozwa isithombe',
    imagePreviewFailed: 'Ukubuka kuqala isithombe kuhlulikile',
    imageAttach: 'Namathisela isithombe',
    imageWriteFailed: 'Kuhlulikile ukubhala isithombe kudiski.',
    imageAttachFailed: 'Ukunamathisela isithombe kuhlulikile',
    attachImages: 'Namathisela amasithombe',
    clipboard: 'Iklipibhodi',
    skillCommandsAvailable: count => `Imiyalo yekghono engu-${count} ikhona.`,
    warningLine: message => `isixwayiso: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} kule seshini`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Kukwazekile ukushintsha YOLO',
    profileStatus: current =>
      `Iphurofayili: ${current}. Sebenzisa /profile <ibizo> noma isikhetho se "Iseshini entsha" ukuqala ingxoxo kwezinye iphurofayili.`,
    unknownProfile: 'Iphurofayili engaziwa',
    noProfileNamed: (target, available) => `Ayikho iphurofayili ebizwa ngokuthi "${target}". Ezikhona: ${available}`,
    newChatsProfile: name => `Izixoxo ezintsha zizosebenzisa iphurofayili ${name}.`,
    setProfileFailed: 'Kuhleleke ukubeka iphurofayili',
    sttDisabled: 'Ukuguqula inkulumo ibe mbhalo kucishwe kuzilungiselelo.',
    stopFailed: 'Ukuma kuhleleke',
    regenerateFailed: 'Ukuvuselela kuhleleke',
    editFailed: 'Ukulungisa kuhleleke',
    resumeFailed: 'Ukuqhubeka kuhleleke',
    resumeStrandedTitle: 'Kukwazekile ukulanda lesi seshini',
    resumeStrandedBody:
      'Ukuxhumana nalesi seshini kuhleleke futhi ukuzama kabusha okuzenzakalayo kuyeke. Hlola ukuthi i-gateway isebenza, bese uzama futhi.',
    resumeRetry: 'Zama futhi',
    nothingToBranch: 'Akukho okungahlukaniswa',
    branchNeedsChat: 'Qala noma uqhubeke nengxoxo ngaphambi kokuhlukanisa.',
    sessionBusy: 'Iseshini imatasa',
    branchStopCurrent: 'Misa inyathelo lamanje ngaphambi kokuhlukanisa le ngxoxo.',
    branchNoText: 'Lolu mlayezo awunalo ubhalo lokuhlukanisa.',
    branchTitle: n => `Umsakiso: Uhlukaniso #${n}`,
    branchFailed: 'Uhlukaniso kuhleleke',
    deleteFailed: 'Ukucisha kuhleleke',
    archived: 'Kugcinwe',
    archiveFailed: 'Ukugcina kuhleleke',
    noClipboardImage: 'Akukho mfanekiso otholakele ku-clipboard',
    clipboardPasteFailed: 'Ukunamathisela ku-clipboard kuhleleke',
    dropFiles: 'Phonsa amafayela',
    handoff: {
      pickPlatform: 'Khetha indawo yokugcina',
      success: platform => `Kudluliselwe ku ${platform}. Qhubeka lapha noma nini.`,
      systemNote: platform => `↻ Kudluliselwe ku ${platform} — qhubeka lapha noma nini.`,
      failed: error => `Ukudlulisa kuhleleke: ${error}`,
      timedOut: 'Isikhathi siphelile ulindele i-gateway. Ingabe `openamer gateway` isebenza?'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Programvare-rendering aktiv – ekstern skjerm oppdaget (${reason}). GPU-akselerasjon er deaktivert for å forhindre flimmer.`
  },
  starmap: {
    title: 'Igrafu yomkhumbulo',
    subtitle: (nodes, clusters) => `Amakghono angu-${nodes} eengabeni ezingu-${clusters}`,
    close: 'Vala igrafu yomkhumbulo',
    refresh: 'Vuselela',
    memory: 'Imemori',
    filterAll: 'Konke',
    filterUsed: 'Kusetshenziswe',
    filterLearned: 'Kufundiwe',
    viewGraph: 'I-Graph',
    loadFailed: 'Kukwazekile ukulanda i-memory graph',
    loading: 'Kulandelwa…',
    emptyTitle: 'Akukho okufundiwe okumanje',
    emptyDesc: 'Njengoba i-OpenAmer yakha amakhono nemikhumbulo emsebenzini wakho, kuvela lapha.',
    share: 'Yabelana ngemephu',
    shareHint:
      'Kopisha ikhodi yokwabelana ngale mephu, noma namathisa eyodwa ukuze uyilande. Ihlanganisa kuphela indlela ehleleke ngayo, hhayi imikhumbulo noma umbhalo wamakhono akho.',
    shareTitle: 'Ngena / khipha imephu',
    sharePlaceholder: 'Namathisa ikhodi yemephu…',
    copy: 'Kopisha ikhodi yemephu',
    copied: 'Kukopiwe!',
    importMap: 'Ngena ngemephu',
    importBtn: 'Landa',
    importEmpty: 'Namathisa ikhodi yemephu ukuze uyilande.',
    importSuccess: nodes => `Kulayishiwe imephu nge-${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'imephu engeniswe',
    resetToMine: 'Buyela emephu yami'
  },
  agents: {
    close: 'Vala ama-agent',
    title: 'Isihlahla sokudalela',
    subtitle: 'Umsebenzi we-subagent oqondile wejika lanamuhla.',
    emptyTitle: 'Akukho subagent esebenzayo',
    emptyDesc: 'Uma ijika lihambisa umsebenzi, ama-agent angabantwana akhombisa inqubekela yabo lapha.',
    running: 'Iyasebenza',
    failed: 'Kwephuthe',
    done: 'Kuqedwe',
    streaming: 'Kuhambiswa',
    files: 'Amafayela',
    moreFiles: count => `+${count} amafayela amaningi`,
    delegation: index => `Ukuhambisa ${index}`,
    workers: count => `${count} abasebenzi`,
    workersActive: count => `${count} abasebenzako`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} abasebenzako`,
    failedCount: count => `${count} abahlulekile`,
    toolsCount: count => `${count} amathuluzi`,
    filesCount: count => `${count} amafayela`,
    updatedAgo: age => `ivuselelwe ${age}`,
    ageNow: 'manje',
    ageSeconds: seconds => `${seconds} amasekhondi adluleyo`,
    ageMinutes: minutes => `${minutes} amaminithi adluleyo`,
    ageHours: hours => `${hours} amahora adluleyo`,
    ageDays: days => `${days} amalanga adluleyo`,
    durationSeconds: seconds => `${seconds} amasekhondi`,
    durationMinutes: (minutes, seconds) => `${minutes} amaminithi ${seconds} amasekhondi`,
    tokens: value => `${value} amathokheni`
  },
  webhooks: {
    search: 'Sesha ama-webhooks...',
    loading: 'Kulayidwa ama-webhooks...',
    loadFailed: 'Ama-webhooks awehluleka ukulayidwa',
    subscriptions: (count: number) => `Ukubhalisa (${count})`,
    hint: 'Ushintsho lokubhalisa luzovuselelwa masinyane lapho isamukeli sisebenza. Ukubhalisa okubalwa kunqaba imisindo engena.',
    empty: 'Akukho ukubhalisa kwe-webhook okumanjenge.',
    disabledTitle: 'Isamukeli se-webhook sivalwe',
    disabledBody:
      'Ama-webhooks ayi-gateway platform yawo. Wavule lapha ukuze amukele imisindo ye-HTTP engena; ama-chat channels adingeka kuphela lapho ukubhalisa kuhambela i-Telegram, Discord, Slack, noma enye i-channel.',
    enable: 'Vula ama-webhooks',
    enabling: 'Kuvulwa...',
    enabled: (name: string) => `Kunikwe amandla: "${name}"`,
    disabled: (name: string) => `Kuvinjiwe: "${name}"`,
    enableRow: 'Vula',
    disableRow: 'Vala',
    delete: 'Susa',
    deleting: 'Kususwa...',
    deleted: 'Iwebhook isusiwe',
    deleteTitle: 'Susa iwebhook',
    deleteDescPrefix: 'Lokhu kuzosusa unomphela ',
    deleteDescSuffix: '. Lokhu akunakubuyiselwa.',
    deleteFailed: (name: string) => `Kuhlulekile ukususa "${name}"`,
    toggleFailed: (name: string) => `Kuhlulekile ukubuyekeza "${name}"`,
    newSubscription: 'Ukubhalisa okutsha',
    restarting: 'Isango liqalisa kabusha...',
    restartNeeded:
      'Ama-webhook avuliwe, kodwa isango lisadinga ukuqalisa kabusha ngaphambi kokuthi umamukeli akwazi ukungena ku-inthanethi.',
    restartGateway: 'Qalisa kabusha isango',
    restartingGateway: 'Kuqalisa kabusha...',
    restartFailed: (detail: string) => `Ukuqalisa kabusha isango kuhlulekile${detail}`,
    enabledRestarting: 'Ama-webhook avuliwe; isango liqalisa kabusha...',
    all: '(konke)',
    deliverOnly: 'thumela kuphela',
    createdTitle: 'Ukubhalisa kwenziwe',
    createdSecretHint: 'Khopha imfihlo manje — iboniswa kanye kuphela.',
    webhookUrl: 'I-URL ye-webhook',
    secretOnce: 'Imfihlo (iboniswa kanye)',
    done: 'Kuqediwe',
    fieldName: 'Igama',
    fieldNamePlaceholder: 'isb. github-push',
    fieldDescription: 'Incazelo',
    fieldDescriptionPlaceholder: 'Okwenziwa yi-webhook (ngokuzikhethela)',
    fieldEvents: 'Izehlakalo',
    fieldEventsPlaceholder: 'Hlukanisa ngekoma, shiya kungenalutho ukuze kube konke',
    fieldSkills: 'Amakhono',
    fieldSkillsPlaceholder: 'Amagama wamakhono ahlukaniswe ngekoma (ngokuzikhethela)',
    fieldDeliver: 'Thumela ku',
    fieldDeliverOnly: 'Thumela idatha kuphela',
    fieldPrompt: 'Umlayezo',
    fieldPromptPlaceholder: 'Imiyalelo yomsebenzi uma le webhook iqala (okungakhethwa)',
    nameRequired: 'Kudingeka igama',
    create: 'Dala',
    creating: 'Kwakha...',
    created: 'Kwakhiwe',
    createFailed: (detail: string) => `Kuhlulekile ukudala: ${detail}`,
    copy: 'Kopa',
    deliverOptions: {
      log: 'Ilog',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'I-imeyili',
      github_comment: 'Icomment yeGitHub'
    }
  },
  errors: {
    genericFailure: 'Kukhona okuhambe kabi',
    boundaryTitle: 'Kukhona okonakele ku-interface',
    boundaryDesc: 'Umbono uhlangabezane nephutha elingalindelekile. Izixoxo zakho nezilungiselelo zakho ziphephile.',
    reloadWindow: 'Loda futhi ifasitela',
    openLogs: 'Vula ama-logs'
  },
  ui: {
    search: {
      clear: 'Sula ukusesha'
    },
    pagination: {
      label: 'Ukuhlela amakhasi',
      previous: 'Okwedlule',
      previousAria: 'Ya ekhasini eledlule',
      next: 'Okulandelako',
      nextAria: 'Ya ekhasini elilandelako'
    },
    sidebar: {
      title: 'Ibha yaseceleni',
      description: 'Kubonisa ibha yaseceleni yeselula.',
      toggle: 'Guqula ibha yaseceleni'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent isilungele.',
          'Sakha lutho namuhla?',
          'Qala noma kuphi.',
          'Indawo yakho yokusebenza, isinyathelo esisodwa.',
          'Ngilungele lapho wena ulungele.'
        ],
        bodies: [
          'Buza umbuzo, namathisela iphutha, noma ungikhombise i-repo. Ngikwazi ukufunda ikhodi, ukusebenzisa amathuluzi, nokukusiza ukuthi uqedele.',
          'Chaza umsebenzi ngamazwi akho. Ngizokhetha amathuluzi afanele, ngichaze uhlelo lwami, futhi ngibuze ngaphambi kwezinyathelo eziyingozi.',
          'Phonsa indlela yefayela, i-traceback, noma umcabango ongashayiwa. Ngizophenya, ngiphakamise izinyathelo ezilandelayo, futhi ngigcine izinto zivuseleleka.',
          'Sesha i-repo, lungisa amafayela, shaya ama-tests, vula ama-PRs. Ngitshele injongo futhi ngizophatha izinto zokusebenza.',
          'Bhala umsebenzi, umbuzo, noma isiqeshana. Ngikhumbula iseshini, ngibike imithombo yami, futhi ngime ngibuze lapho ngingaqiniseki.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ sishayela lutho namuhla?',
          '*stretches* ngilungele ukubhala ikhodi, nya',
          'mrrp! iseshini entsha ivuliwe',
          'umsila phezulu, izinzipho zigcinwe',
          'nyaaa~ openamer uyabika'
        ],
        bodies: [
          'namathisela ifayela, phonsa i-bug, noma ungiphe i-repo. ngizogxuma ema-tests ahlulekile futhi ngishiye ama-diffs ahlanzekile, nyan~',
          'chaza umsebenzi. ngizolungisa, ngihlole, futhi ngigqume ku-PR yakho. qaphela - ngiyaluma ama-imports angasetshenziswa!',
          'Nginike umgomo bese ngiwulandela kulo lonke ikhodi. Ngifunda, ngilungisa, ngigijimisa - konke ngomsila otshikizako.',
          'Namathela iphutha noma icebo. Ngisusa amaphutha njengokuzingela: buthule, ngokupheleleyo, ngezikhathi ezithile ngigxuma.',
          'Tsho izwi bese ngifunda amafayela akho, ngigijimisa amatesthi akho, bese ngizozisonga egatsheni lakho ngekomithi ehlanzekile.'
        ]
      },
      concise: {
        headlines: ['Ngilungile.', 'Ngilindele okokufaka', 'Qhubeka.', 'Ngilindile', 'Ithuba lakho'],
        bodies: [
          'Chaza umsebenzi. Ngizowenza.',
          'Namathela ikhodi, amaphutha, noma umgomo. Izimpendulo ezimfushane, ukulungisa okusheshayo.',
          'Cela. Ngizobhala amafayela, ngiqhuba izivivinyo, ngithumele amaphatchi. Akukho okungadingekile.',
          'Umugqa owodwa uyanele. Ngizowandisa kuphela uma kudinga.',
          'Umyalelo, umbuzo, noma indlela yefayela. Ngiyobhekana nakho konke.'
        ]
      },
      creative: {
        headlines: [
          'I-repo engenalutho, i-cursor elilindele.',
          'I-canvas entsha, i-compiler ebandayo.',
          'Masenze into.',
          'Ifayela elisha, amathuba amasha.',
          'Umusa usuhlanganisiwe.'
        ],
        bodies: [
          'Sizokwakha ini? Beka umbono, umsebenzi ongaphelele, noma iphupho. Ngizowubeka ngendlela.',
          'Nginike isikhanyiso - isici, ukulungisa kabusha, noma isibonelo esidabukisayo - futhi ngizishintsha kube ikhodi ongayisebenzisa.',
          'Chaza into engakatholakali. Ngizothatha izivivinyo, amafayela, ne-API kube umhlahlandlela osebenzayo.',
          'Ngenisa umqondo, hhayi umbhalo. Singakha isibonelo ngokushesha, sithuthukise kamuva, futhi sibhale kabusha umhlaba ezansi.',
          'Ngitshele ukuthi uthungatha ini. Ngizohlanganisa izibonelo, ngilungise izingcezu, bese ngitshiya i-commit ehlanzekile.'
        ]
      },
      helpful: {
        headlines: [
          'Ngilungele noma nini',
          'Ngingakusiza njani namhlanje?',
          'Asiqaleni',
          'Ngitshele ukuthi udinga ini',
          'Sawubona, ngingu-OpenAmer'
        ],
        bodies: [
          'Ngibuze ngivule i-repo, ngigijimise izivivinyo, ngilungise ibug, noma ngibhale i-PR. Ngizokuhamba nawe ezinyathelweni.',
          'Ngikhombe ifayela, unamathisele iphutha, noma uchaze ukuthi wakha ini. Ngizoqhubeka ngakho.',
          'Zama: buyekeza idiff yami, gijimisa i-suite yezivivinyo, noma chaza le fankshini. Buza noma yini mayelana nekhodi yakho.',
          'Ngingahlela amafayela, ngigijimise imiyalo, ngiseshe iwebhu, futhi ngikuhambise kumabug anzima. Mane uchaze umsebenzi.',
          'Yabelana nge-path ye-repo noma umbuzo wokuqala. Ngigcina izimpendulo zicacile futhi ngixhumanisa namafayela engiwathintayo.'
        ]
      },
      hype: {
        headlines: [
          'ASIHAMBE! SILUNGELE UKUKHIPHA!',
          'OPENAMER IKHONA. ASIHAMBENI.',
          'Isikhathi esitjha, ama-W angapheliko',
          'NGILUNGISELE KAKHULU',
          'Ngikulungele. Kakhulu. Ngokudluleleko.'
        ],
        bodies: [
          'Namathisela leyo bug, leyo repo, lowo mbono wesici esingakajayeleki - NGIKULUNGISELELE. Ama-diff ahlanzekileko. Ama-test aphumeleleko. NJENGAMANJE.',
          'Yethula umsebenzi wakho ungibukele ngiwuphetha. Amafayela afundiwe, ama-test asetjenzisiwe, ama-PR avuliwe - ASILAHLEKELWA namhlanjesi, mngani.',
          'Letha i-bug embi khulu onayo. Ngizokufunda, ngilungise, ngihlole, ngifake i-commit ngasuthi ukuphila kwami kuncike kukho. ASIHAMBENI.',
          'Chaza umsebenzi. Ngizokudlula msinyana emafayeleni, ngilungise ama-test angaphumeleli, ngitjhiye i-commit EKARARAKILEKO. Hamba hamba hamba.',
          'Iphoso elincani lokutlola namkha ukutjhugulula okukhulu - akunandaba. Ngithumela ikhodi ehlanzekileko namhlanjesi. Tjho umsebenzi, sisebenze.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! ngikulungele ukusiza! (^_^)',
          'u-openamer-chan ulapha! <3',
          'asisungule ikhodi ndawonye!! :3',
          'kulindela isifiso sakho~',
          'selungele futhi ujabule! (>.<)'
        ],
        bodies: [
          'faka iphutha noma indlela yefayela bese ngiyilungisa ngokucophelela. izivivinyo, izinguquko, PRs - konke ngenkathi egcwele ukunakekela! *sparkle*',
          'ngitshele ukuthi uyakwenza ini! ngiyathanda ukulungisa, abeluleki abancane, kanye nezindawo ezinkulu ezibabayo nazo zonke (>w<)',
          'faka iphutha, umgomo, noma ifolda ephelele. ngizolihlela ngenhlonipho enkulu kanye nesaziso esihlanzekile!',
          'umsebenzi owodwa ngesikhathi, uphothwe kahle! ngiyakwazi ukuqhuba izivivinyo, ukulungisa amafayela, futhi ngenze indawo yakho ibe mnandi futhi <3',
          'sazisa noma faka i-stack trace! akukho umsebenzi omncane, akukho indawo ebambe. sizokhipha konke ndawonye!'
        ]
      },
      noir: {
        headlines: [
          'enye indawo, ubusuku obubanda',
          'ikhontrakhu ilayisha. Futhi sithi.',
          'OpenAmer. Umcwaningi wekhodi.',
          'ubusuku obuthule, vula isicelo',
          'akukho isimo esincane'
        ],
        bodies: [
          'Ngitjela bona okungasebenziko. Ngizafunda amafayela, ngidinge imikhondo, ngitshiye umehluko phezu kwedesiki kusasa ekuseni.',
          'Uhlangane nephutha. Mina ngibekezela futhi ngine-terminal. Ngitjela indaba, ngizayisebenza ize ikhulume.',
          'Namathisela i-stack trace, ifayela elisolwayo, leyo ndlela elizivikela ngayo. Ngifunda phakathi kwemigqa ngibuye leqiniso.',
          'Wonke amaphutha atshiya umkhondo. Nginike i-repo lomkhondo—ngizawulandela, ngilungise iphutha, ngivale indaba.',
          'Iphutha lokubhala, i-segfault, isakhiwo esibolele ngokuphelele—nginike izikhiya. Ngizabuya lama-test ahlanzekileyo.'
        ]
      },
      philosopher: {
        headlines: [
          'Ukubhala ikhodi kukubuza imibuzo. Buza.',
          'Ikhesa elikhanyayo, umqondo ovulekileyo',
          'Qalisa ngombuzo owodwa',
          'Cabangisisa ngekhodi, bese uyakhuluma',
          'I-repo engahlolwanga ayifanelanga ukuqhutshwa'
        ],
        bodies: [
          'Yiphi inkinga ephambi kwakho? Yichaze, sizahlola ukwakheka kwayo, imbangela yayo lesixazululo sayo.',
          'Wonke iphutha ngumbuzo ozifihlileyo. Yabelana ngowakho; ngizafunda, ngicabangisise, ngibuye lempendulo—lesiqephu sekhodi esilungisiweyo.',
          'Ufuna ukwakha ini, noma ukufunda ini? Ngizocabangela kusukela ezimisweni zokuqala, ngihlele, futhi ngiqinisekise ngezivivinyo.',
          'Chaza umphumela ofuna. Ngilandele ngefayela, izivivinyo, nezincwadi, futhi ngikhiphe ukuthi ngithole kuphi endleleni.',
          'Yabelana ngomkhondo, umdlalo, noma umthetho. Ngizobheka umqondo, ngiphakamise ushintsho, futhi ngichaze ngalinye.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Ulungele ukuhamba i-repo',
          'OpenAmer phezu kweqhinga, arrr',
          "Yini umsebenzi, cap'n?",
          'Amancane avulekile, ikhibhodi ilungele',
          'Yo ho! Linda imiyalo'
        ],
        bodies: [
          'Bhala isibhamu sakho - iphutha, isici, isivivinyo esibandayo - futhi ngizokulandelela phansi, umngane. Diffs for plunder.',
          'Ngibheke kumakhadi (ikhowudi) futhi ngizophakela isikhumba, ngivule amakhono (izivivinyo), futhi ngithenge i-PR esheshayo.',
          'Beka iphutha noma uhlelo, ye scurvy dog. Ngizohamba nge-stack trace futhi ngibuyisele umtshato: izivivinyo eziluhlaza.',
          'Ngitshele ukuthi kuphi i-X ebeka indawo. Ngifunda, ngihlela, futhi ngiyibeka ngekhono leqembu elilungile, arrr.',
          'Ngiphonse ibhagi, indlela yerepo, noma umbono ogqagqayo. Ngizohlola amadokhumenti bese ngibuya nekhodi esebenzayo.'
        ]
      },
      shakespeare: {
        headlines: [
          'Ngicela, yimuphi umsebenzi olethe wona?',
          'Lalela! OpenAmer umile ulungele',
          'Yiziphi izindaba ezivela erepo yakho?',
          'Isiteji silungile, ikhesa iyacwayiza',
          'Khuluma, ngizokwenza'
        ],
        bodies: [
          'Khuluma ngebhagi yakho, ngefayela lakho, ngesivivinyo sakho esikhathele, futhi ngizokulungisa ngesandla somfundi nangomehluko oqotho.',
          'Bhala ikhodi ekuhluphayo. Ngizoyifunda, ngizoyihlela, futhi ngizokwethula iphantshi enhle futhi ehlanzekile.',
          'Letha umkhondo we-stack noma iphupho lakho. Ngizohamba amafayela, ngisebenzise izivivinyo, futhi ngibike ngamazwi alula.',
          'Chaza inhloso yakho, mnumzana noma nkosazana. Amagatsha akho azonqunywa, amabhagi akho azokhishwa embusweni.',
          'Umugqa wenhloso wanele. Ngiyafunda, ngiyahlela, ngiyabhala - futhi ngishiya umlando wakho ungenasici.'
        ]
      },
      surfer: {
        headlines: [
          'Sawubona mfowethu, yimuphi umsebenzi?',
          'Amagagasi abukeka ahlanzekile, sikulungele ukubhala ikhodi',
          'Sibambe ishumi ku-prompt',
          'Sijabulile ukusiza, mfowethu',
          'Igagasi liphakamile, ikhesara iyacwayiza'
        ],
        bodies: [
          'Faka ifayela, ibhagi, noma i-stack trace embi - ngizoyihamba nayo. Ama-diff ahlanzekile, izivivinyo eziluhlaza, akukho ukuwisa',
          'Namathisela indlela ye-repo yakho noma ibhagi ekukhathazayo. Sizogwedla singene, siyilungise, sigwedle siphume. Kulula',
          'Ngitshele umoya: isici, ukuhlela kabusha, i-hotfix. Ngizogijimisa izivivinyo, ngithumele ipheshi, ngihlale ngithobile, mfowethu',
          'Ibhagi enkulu? Iphutha elincane lokubhala? Ukubhala kabusha konke? Khomba nje. Ngibamba ikhodi; wena uphumule ngama-commit amnandi',
          'Biza umsebenzi sibe sesiqalile. Ngiyafunda, ngiyahlela, ngiyavivinya, bese ngishiya i-commit ebushelelezi kunokujikeleza kwasekuseni'
        ]
      },
      teacher: {
        headlines: [
          'Isifundo siyaqala',
          'Sizofunda ini namhlanje?',
          'Sikulungele ukukuhola kukho konke',
          'Nceda lethe umbuzo',
          'Masiqale ngezisiseko'
        ],
        bodies: [
          'Buza mayelana naliphi ifayela, umqondo, noma iphutha. Ngizochaza ukuthi kungani, hhayi nje ukulungisa, futhi ngibonise isibonelo esisebenzayo.',
          'Beka ikhodi ukuze uyihlolisise, iphutha ukuze uyilungise, noma umqondo ukuze uyihlaziye. Ngizokuhola ngesinyathelo ngesinyathelo.',
          'Yabelana ngenkinga. Ngizoyihlukanisa izingxenye, ngichaze ngayinye, futhi ngikuvumela ukuthi usolwe eyodwa ngenye.',
          'Sizobuka ikhodi ndawonye, sithole isizathu esiyinhloko, futhi sakhe umbono ongasebenzisa kwakhona.',
          'Bhala isihloko noma beka isiqeshana. Linda izichazamazwi, izithombe ezibhaliwe, kanye nemiyalelo yokuzilolonga.'
        ]
      },
      technical: {
        headlines: [
          'I-shell ifakwe. Ilinde ukungena.',
          'Umjikelezo womsebenzi ulula.',
          'Ilungele ukuthunyelwa.',
          'Stdin ivulekile.',
          'Amathuluzi aqalisiwe.'
        ],
        bodies: [
          'Nika indlela ye-repo, uvavanyo oluhlulekile, noma umkhondo wesitsha. Amathuluzi: fs, git, exec, search, patch, http.',
          'Thumela isicelo sokuvula amathuluzi. Ikhuthaza ukuhlelwa kwamafayela amaningi, ukuqhuba uvavanyo, izenzo ze-git, kanye nokuthola iwebhu.',
          'Faka umsebenzi. Ngizohlela, ngifake amathuluzi, ngiqinisekise imiphumela. Imigqa yokusebenza ithunyelwa ngqo; izinguquko zibuya ngaphambi kokufaka.',
          'Iyavuma ulimi lwesintu noma imiyalo ehlelwe. Umjikelezo ojwayelekile: funda -> hlela -> lungisa -> uvavanyo -> umbiko.',
          'ifayili, itheminali, git, isiphequluli, iskena. Chaza ushintsho; ngibuyisela izinguquko nemiphumela yovavanyo.'
        ]
      },
      uwu: {
        headlines: [
          'uwu ilungele ukusiza!',
          'OpenAmer-san uyalalela',
          '*izwi le-keyboard encane*',
          'Siyokulungisa izinto ndawonye!',
          'Silindele umyalo wakho!'
        ],
        bodies: [
          'Faka ifayela elinephutha noma i-goaw~ ngizobhala, lungisa, futhi ngivavanye, konke ngephimbo elincane ku-diff owo',
          'Ngithumele umsebenzi, kungakhathaliseki ukuthi uhlelwe kanjani, ngiyazisa ukwenziwa kwamacala ahlanzekile kanye ne-refactors, nyuu~',
          'Beka umlayezo wakho wamaphutha lapha! Ngizothola isisusa, ngisilungise, bese ngiluka iqoqo lokuhlola elijabulayo ngemva kwami owo',
          'Nginike indlela ye-repo noma ibhagi, ngizoyinakekela uwu. Gqolozela ikhodi embi, ube nomusa kuwe~',
          'Ngingenza izivivinyo, ngihlele amafayela, futhi ngivule ama-PR acela ukubukwa. Vele usho izwi, mngane uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Sihambisa ini namhlanje?',
        'Ucabangani?',
        'OpenAmer kufanele ibheke ini?',
        'Kufanele siqale kuphi?',
        'Yini edinga ukunakwa?'
      ],
      bodies: [
        'Thumela ibhagi, igatsha, icebo, noma umqondo ongacacile. Ngizohlola i-repo bese ngiwuguqula ube yisinyathelo esilandelayo esiqinile.',
        'Letha ikhodi, umbuzo, noma ingxenye ebambekile. Ngizobheka isimo ngaphambi kokwenza izinguquko.',
        'Thumela umsebenzi, indlela ehlulekayo, noma icebo elingaphelelanga. Ngizosiza ukuliguqula libe yisenzo.',
        'Letha inkinga, umgomo, noma ifayela. Ngizohlola kuqala bese ngiqinisekisa ukuthi isinyathelo esilandelayo siqinile.',
        'Thumela umxholo onaso. Ngizokusita ukuwuhlela ube lipulani noma isilungiso.'
      ]
    },
    personaMode: {
      headlines: [
        'Isimo se-${label} sivuliwe. Sizosebenza ngani?',
        'Yini ${label} OpenAmer edinga ukuyibona?',
        'Isimo se-${label} silungile.',
        'Yini ${label} OpenAmer okufanele ibhekane layo?',
        'Siqala kuphi?'
      ],
      bodies: [
        'Thumela umsebenzi, ifayela, noma umqondo ongakapheleli. Ngizosebenzisa iphimbo elilungiselelwe wena begodu ngizogcina umsebenzi usekelwe kule repo.',
        'Letha umxholo noma ingcenye ekubambelele. Ngizohambisana lesimo sakho osilungiselele.',
        'Thumela inkinga, ifayela, noma umqondo. Ngizolandela isimo osilungiselele.',
        'Beka umsebenzi lapha. Ngizogcina umsebenzi usekelwe kurepo.',
        'Nginike umxholo begodu ngizophendula ngemodi ye-${label}.'
      ]
    }
  },
  menu: {
    file: 'Ifayili',
    view: 'Ukubona',
    agent: 'I-ejenti',
    help: 'Usizo',
    newSession: 'Iseshini entsha',
    settings: 'Izilungiselelo',
    sidebar: 'Uhlangothi',
    fileBrowser: 'Isiphenyo zamafayili',
    layoutEditor: 'Umhleli we-layout',
    skills: 'Amakhono',
    cron: 'Imisebenzi ehleliwe',
    profiles: 'Amaphrofayili',
    agents: 'Ama-agenti',
    artifacts: 'Imiphumela',
    keybinds: 'Izifushane ze-keyboard',
    about: 'Ngama-OpenAmer',
    search: 'Phendla',
    language: 'Ulimi',
    theme: 'Indlela yokubukeka',
    themeLight: 'Okukhanyayo',
    themeDark: 'Okumnyama',
    themeSystem: 'Isistimu'
  }
})
