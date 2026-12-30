import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// zu — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const zu = defineLocale({
  fileMenu: {
    revealFileManager: 'Vula ifolderi eququmiline',
    revealInSidebar: 'In Dateibaum anzeigen',
    copyPath: 'Khophela indlela',
    copyRelativePath: 'Khophela indlela ehlobene',
    rename: 'Qambiza igama…',
    delete: 'Susa',
    renameTitle: 'Qambiza igama',
    renameLabel: 'Igama elisha',
    deleteBody: 'Izo ku-Kalahla — ungayibuyisa lapho.',
    pathCopied: 'Indlela ikhethiwe',
    revealFinder: 'Khombisa ku-Finder',
    revealExplorer: 'Khombisa ku-File Explorer',
    deleteTitle: name => `${name} löschen?`
  },
  boot: {
    ready: 'I-OpenAmer Desktop isilungile',
    steps: {
      connectingGateway: 'Ixhumana ne-gateway yedesktop ephelele',
      loadingSettings: 'Kulungiselwa izilungiselelo ze-OpenAmer',
      loadingSessions: 'Kulungiselwa izifinyezi zakus近 phakathi',
      startingDesktopConnection: 'Qala uxhumano lwedesktop',
      startingOpenAmerDesktop: 'I-OpenAmer Desktop iqala…'
    },
    errors: {
      backgroundExited: 'Isenzo sokumngasomva se-OpenAmer siphelile.',
      backgroundExitedDuringStartup: 'Isenzo sokumngasomva se-OpenAmer siphelile ngenkathi iqala.',
      backendStopped: 'Ise-backend imile',
      desktopBootFailed: 'Ukusebenza kwedesktop kulehluleka',
      gatewayConnectionLost: 'Ukuxhumana ne-gateway kulahlekelwe',
      gatewaySignInRequired: 'Ukubhaliswa ne-gateway kudingeka',
      ipcBridgeUnavailable: 'Isixhumi se-IPC sidedesktop asikho.'
    },
    failure: {
      title: 'I-OpenAmer ayinakwazi ukuqala',
      description:
        'I-gateway yangemva akayivelanga. Zama esinyatheni sokulungisa esingenalapha. Akukho lapho okususa izingxoxo zakho noma izilungiselelo zakho.',
      remoteTitle: 'Ukubhaliswa ne-gateway ekude kudingeka',
      remoteDescription:
        'Isifinyezi sakho se-gateway ekude siqile ngaphesheya. Phinda ungene uxhumane. Akukho lapho okususa izingxoxo zakho noma izlungiselelo zakho.',
      retry: 'Phinda uzame',
      repairInstall: 'Lungisa ukufakwa',
      useLocalGateway: 'Sebenzisa i-gateway yasekhaya',
      gatewaySettings: 'Izilungiselelo ze-gateway',
      back: 'Emva',
      openLogs: 'Vula amarekhodi',
      repairHint: 'Ukulungisa kuphinda ufakekisi futhi kungathatha imizuzu emishaningiyo emishinini entsha.',
      signOutAndSignIn: 'Phuma uphinde ungene',
      remoteFailureHint:
        'Hlola i-URL ye-gateway nokubhaliswa ngaphansi kwezilungiselelo ze-gateway, noma shintshela e-gateway yasekhaya.',
      hideRecentLogs: 'Fihla amarekhodi asemashibishane',
      showRecentLogs: 'Bonisa amarekhodi asemashibishane',
      signedInTitle: 'Ugeniwe',
      signedInMessage: 'Unxhumana ne-gateway ekude…',
      signInIncompleteTitle: 'Ukubhalisile akuphelele',
      signInIncompleteMessage: 'Iwindlo lokungena livalwa ngaphambi kokuba ukuqiniswa kwegediwe.',
      signInFailed: 'Ukubhalisile akuphumelile',
      signInToRemoteGateway: 'Ngena ku-gateway ekude',
      identityProvider: 'umncedisi wethu wokuhlola ubusuku',
      remoteSignInHint: signInLabel =>
        `Meldet sich aus der gespeicherten Remote-Browser-Sitzung ab und öffnet dann ${signInLabel}. Verwenden Sie das lokale Gateway, um stattdessen zum integrierten Backend zu wechseln.`,
      signInWithProvider: provider => `Anmelden mit ${provider}`
    },
    desktopBootFailedWithMessage: message => `Desktop-Bootvorgang fehlgeschlagen: ${message}`
  },
  common: {
    apply: 'Sebenzisa',
    back: 'Emva',
    save: 'Londa',
    saving: 'Iyalonda…',
    cancel: 'Khansela',
    change: 'Shintsha',
    choose: 'Khetha',
    clear: 'Sula',
    close: 'Vala',
    collapse: 'Cindezela',
    confirm: 'Qinisekisa',
    connect: 'Xhumana',
    connecting: 'Ixhumanayo',
    continue: 'Qhubeka',
    copied: 'Ikopishelwe',
    copy: 'Kopisha',
    copyFailed: 'Ukukopisha kuhlulekile',
    delete: 'Susa',
    docs: 'Izindoc',
    done: 'Kube yile',
    error: 'Iphutha',
    expand: 'Phakamisa',
    failed: 'Kuhlulekile',
    formatJson: 'Formatu i-JSON',
    free: 'Mahhala',
    loading: 'Iyaloda…',
    notSet: 'Akasetiwe',
    refresh: 'Phinda uhlelele',
    remove: 'Susa',
    replace: 'Faka esikhundini',
    retry: 'Zama futhi',
    run: 'Qaba',
    send: 'Thumela',
    set: 'Seta',
    skip: 'Yeqa',
    update: 'Lubalule',
    on: 'Ivulekile',
    off: 'Ivaliwe',
    tryHint: term => `Versuche “${term}”`
  },
  notifications: {
    region: 'Izaziso',
    hide: 'Fihla',
    show: 'Bonisa',
    clearAll: 'Sula konke',
    dismiss: 'Vala isaziso',
    details: 'Imininingwane',
    copyDetail: 'Kopisha imininingwane',
    copyDetailFailed: 'Akwazile ukukopisha imininingwane yesaziso',
    backendOutOfDateTitle: 'I-back-end idala',
    backendOutOfDateMessage:
      'I-back-end yakho ka-OpenAmer idala kune-desktop build yakho futhi ingasebenzi kahle. Yibuyekeze ukuze zifane.',
    installMethodUnsupportedTitle: 'Indlela yokufaka engasekelwe',
    updateOpenAmer: 'B update OpenAmer',
    updateReadyTitle: 'Isibuyekezo silungile',
    seeWhatsNew: 'Bona okushisha',
    errors: {
      elevenLabsNeedsKey: 'I-ElevenLabs STT idinga i-ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'I-ElevenLabs yiphakamise i-API key (401).',
      gatewayAuthFailed: 'Ukugqinisa kwe-gateway akuphumelile — hlola i-API_SERVER_KEY yakho.',
      methodNotAllowed:
        'I-back-end ye-desktop yiphakamise leso sicelo (405 Method Not Allowed). Zama ukuqala kabusha i-OpenAmer Desktop.',
      microphonePermission: 'Imvume yemikrofoni yenqatshwa.',
      openaiRejectedApiKey: 'I-OpenAI yiphakamise i-API key.',
      openaiTtsNeedsKey: 'I-OpenAI TTS idinga i-VOICE_TOOLS_OPENAI_KEY noma i-OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI hat den API-Schlüssel abgelehnt (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Lungisa ukuqondisa izwi ukuze usebenzise imodi yezwi.',
      couldNotStartSession: 'Akwazile ukuqala iseshini yezwi',
      microphoneAccessDenied: 'Ufinyezo lwemikrofoni lunqatshwa.',
      microphoneConstraintsUnsupported: 'Le device iyayalela imisebenzi yemikrofoni.',
      microphoneFailed: 'Imikrofoni yehlulekile',
      microphoneInUse: 'Imikrofoni isisetshenziswe yolunye uhlelo.',
      microphonePermissionDenied: 'Imvume yemikrofoni yenqatshwa.',
      microphoneStartFailed: 'Akwazile ukuqala ukurekoda emikrofoni.',
      microphoneUnsupported: 'Le runtime ayisebenzi nokurekoda emikrofoni.',
      noMicrophone: 'Akukho mikrofoni etholakale.',
      noSpeechDetected: 'Akukho izwi etholakale',
      playbackFailed: 'Ukudlalwa kwezwi akuphumelile',
      recordingFailed: 'Ukurekoda kwezwi akuphumelile',
      transcriptionFailed: 'Ukutranskribisha kwezwi akuphumelile',
      transcriptionUnavailable: 'Akukho ukuqweketha komsizi oluhlezi manje.',
      tryRecordingAgain: 'Zama ukuqopha futhi.',
      unavailable: 'Umsizi alukho'
    },
    native: {
      approvalTitle: 'Kudingeka ukwamukela',
      approveAction: 'Yamukela',
      rejectAction: 'Khana',
      inputTitle: 'Kudingeka ukufaka',
      inputBody: 'I-OpenAmer ilinde impendulo yakho.',
      turnDoneTitle: 'I-OpenAmer iqhedile',
      turnDoneBody: 'Impendulo ilungile.',
      turnErrorTitle: 'Ijekile yehlulekile',
      backgroundDoneTitle: 'Umsebenzi ophelele emva kwenkaba',
      backgroundFailedTitle: 'Umsebenzi wehlulekile emva kwenkaba',
      creditsTitle: 'Amaphutha'
    },
    more: count => `${count} okwengeziwe ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `Ushintsho olusha olungu-${count}${count === 1 ? '' : 's'} luyatholakala.`
  },
  keybinds: {
    set: 'Hlela',
    categories: {
      composer: 'Isikhethi',
      profiles: 'Iiprofayili',
      session: 'Isikhathi',
      navigation: 'Ukuzulela',
      view: 'Ukubona'
    },
    actions: {
      'keybinds.openPanel': 'Vula izishathiselo ezikhombiswayo',
      'nav.commandPalette': 'Vula ipalthethi yomyalelo',
      'nav.commandCenter': 'Vula isikhungu somyalelo',
      'nav.settings': 'Vula izilungiselelo',
      'nav.profiles': 'Vula iiprofayili',
      'nav.skills': 'Vula amakhono',
      'nav.messaging': 'Vula umlayezo',
      'nav.artifacts': 'Vula izinto ezenziwe',
      'nav.cron': 'Vula imisebenzi ehlelelwe',
      'nav.agents': 'Vula izinqaba',
      'session.new': 'Isikhathi esisha',
      'session.newTab': 'Ithebhu lesikhathi esisha',
      'session.newWindow': 'Iwindow entsha',
      'session.next': 'Isikhathi esilandelayo',
      'session.prev': 'Isikhathi esedlule',
      'session.slot.1': 'Shintshela kwisikhathi esesandile 1',
      'session.slot.2': 'Shintshela kwisikhathi esesandile 2',
      'session.slot.3': 'Shintshela kwisikhathi esesandile 3',
      'session.slot.4': 'Shintshela kwisikhathi esesandile 4',
      'session.slot.5': 'Shintshela kwisikhathi esesandile 5',
      'session.slot.6': 'Shintshela kwisikhathi esesandile 6',
      'session.slot.7': 'Shintshela kwisikhathi esesandile 7',
      'session.slot.8': 'Shintshela kwisikhathi esesandile 8',
      'session.slot.9': 'Shintshela kwisikhathi esesandile 9',
      'session.focusSearch': 'Hlola izikhathi',
      'session.togglePin': 'Bamba / khulula isikhathi samanje',
      'workspace.newWorktree': 'Isihlahla somsebenzi esisha',
      'composer.focus': 'Misa isikhethi kuqhubekayo',
      'composer.modelPicker': 'Vula ukhethi lwemodeli',
      'composer.voice': 'Qala / yimisa ingxoxo yezwi',
      'view.toggleSidebar': 'Vula / vala isidebhasi yezikhathi',
      'view.toggleRightSidebar': 'Vula / vala isihlahli sefayela',
      'view.toggleReview': 'Vula / vala iphane lokuphindulela',
      'view.showFiles': 'Bonisa isihlahli sefayela',
      'view.showTerminal': 'Cisha/bonisa isiphathi',
      'view.newTerminal': 'Isiphathi esisha',
      'view.nextTerminal': 'Isiphathi esilandelayo',
      'view.prevTerminal': 'Isiphathi esedlule',
      'view.closeTerminal': 'Vala isiphathi',
      'view.terminalSelection': 'Thumela ukhethi lwesiphathi kumhleli',
      'view.closeTab': 'Vala ithebhu',
      'view.reopenTab': 'Phinda uvule ithebhu levaliwe',
      'view.flipPanes': 'Tshintsha izinhlangothi zez-sidebar',
      'appearance.toggleMode': 'Cisha/bonisa khanyisa/umnyama',
      'profile.next': 'Iphrofayela elandelayo',
      'profile.prev': 'Iphrofayela eyedlule',
      'profile.toggleAll': 'Cisha/bonisa ubuso bamaphrofayela onke',
      'profile.create': 'Dala iphrofayela',
      'composer.send': 'Thumela umessage',
      'composer.newline': 'Faka ikhefu elisha',
      'composer.steer': 'Phatha isinyathelo esisebenza',
      'composer.queue': 'Beka umessage kulayini',
      'composer.sendQueued': 'Thumela isinyathelo esilandelayo esikulelayini',
      'composer.mention': 'Bhekisa amafayela, amafolda, ama-URL',
      'composer.slash': 'I-palette yomyalo we-slash',
      'composer.help': 'Usizo olushesho',
      'composer.history': 'Cisha ipopover / umlando',
      'composer.cancel': 'Vala ipopover · khansela ukusebenza',
      'profile.default': 'Tshintsha ku iprofayile evamile',
      'profile.switch.1': 'Tshintsha ku iprofayile 1',
      'profile.switch.2': 'Tshintsha ku iprofayile 2',
      'profile.switch.3': 'Tshintsha ku iprofayile 3',
      'profile.switch.4': 'Tshintsha ku iprofayile 4',
      'profile.switch.5': 'Tshintsha ku iprofayile 5',
      'profile.switch.6': 'Tshintsha ku iprofayile 6',
      'profile.switch.7': 'Tshintsha ku iprofayile 7',
      'profile.switch.8': 'Tshintsha ku iprofayile 8',
      'profile.switch.9': 'Tshintsha ku iprofayile 9',
      'profile.switch.10': 'Tshintsha ku iprofayile 10',
      'profile.switch.11': 'Tshintsha ku iprofayile 11',
      'profile.switch.12': 'Tshintsha ku iprofayile 12',
      'profile.switch.13': 'Tshintsha ku iprofayile 13',
      'profile.switch.14': 'Tshintsha ku iprofayile 14',
      'profile.switch.15': 'Tshintsha ku iprofayile 15',
      'profile.switch.16': 'Tshintsha ku iprofayile 16',
      'profile.switch.17': 'Tshintsha ku iprofayile 17',
      'profile.switch.18': 'Tshintsha ku iprofayile 18'
    },
    title: 'Izinqikiso zesikhundla',
    search: 'Sesha izinqikiso zesikhundla…',
    rebind: 'Bopha ukhiye',
    reset: 'Seta kabusha ekhonto okumgangatho',
    resetAll: 'Seta kabusha konke',
    pressKey: 'Cindza ukhiye…',
    subtitle: open =>
      `Klicken Sie auf eine Tastenkombination, um sie neu zu belegen · ${open} öffnet dieses Panel erneut.`,
    conflictWith: label => `Auch belegt mit “${label}”`
  },
  billingBlock: {
    titleOpenamer: 'Amaphutha e-OpenAmer aqhedile',
    fallbackMessage: 'Ikhono lakho liphelele amaphutha. Faka amaphutha ukuqhubeka.',
    openBilling: 'Vula i-inkanyezi yokukhetha',
    addCredits: 'Faka amaphutha',
    dismiss: 'Khetsa',
    titleProvider: provider => `Kein Guthaben mehr — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Fihla i-sidebar',
    showSidebar: 'Bonisa i-sidebar',
    search: 'Sesha',
    searchTitle: 'Sesha izifinyezi, izibukani nezenzo',
    swapSidebarSides: 'Shintsha i-sidebar ohlangothini',
    swapSidebarSidesTitle: 'Shintsha izifinyezi nesibosheli sezifayela ohlangothini',
    hideRightSidebar: 'Fihla i-sidebar yangakwesibili',
    showRightSidebar: 'Bonisa i-sidebar yangakwesibili',
    muteHaptics: 'Cisha ukudlulwa okuzwakalayo',
    unmuteHaptics: 'Vumela ukudlulwa okuzwakalayo',
    openSettings: 'Vula izilungiselelo',
    openStarmap: 'Vula isithombe sememori',
    openKeybinds: 'Izinqikiso zesikhundla',
    layoutEditor: 'Umhleli wokuhleleka',
    layoutEditorTitle: 'Umhleli wokuhleleka — ⌘-ukuchofo kabusha kulungisa kabusha ukuhleleka',
    minimize: 'Nciphisa',
    maximize: 'Khulisa',
    closeWindow: 'Vala'
  },
  language: {
    label: 'Ulwimi',
    description: 'Khetha ulwimi lwesixhumi esikhundleni.',
    saving: 'Kugcinwa ulwimi…',
    saveError: 'Ukubhalwa ulwimi akuphumelanga',
    switchTo: 'Shintsha ulwimi',
    searchPlaceholder: 'Cabela ulwimi…',
    noResults: 'Alukho ulwimi olutholakale'
  },
  settings: {
    closeSettings: 'Vala izilungiselelo',
    exportConfig: 'Nithumele izilungiselelo',
    importConfig: 'Ngenisa izilungiselelo',
    resetToDefaults: 'Setha kabusha eziphathelayo',
    resetConfirm: 'Setha kabusha zonke izilungiselelo eziphathelayo ze-OpenAmer?',
    exportFailed: 'Ukuthumela akuphumelanga',
    resetFailed: 'Ukusetha kabusha akuphumelanga',
    nav: {
      providers: 'Abanikezi',
      providerAccounts: 'Ama-akhawunti',
      providerApiKeys: 'Izinkundla ze-API',
      providerCustomEndpoints: 'Amakhithi end-point ekhethayo',
      gateway: 'Isango',
      apiKeys: 'Izinto nezinkundla',
      keybinds: 'Izinqaba zekhiboard',
      keysTools: 'Izinto',
      keysSettings: 'Izilungiselelo',
      archivedChats: 'Izinkulumo ezivaliwe',
      about: 'Mayelana',
      billing: 'Intaka',
      notifications: 'Izaziso',
      plugins: 'Izakhi ezengeziwe',
      mcp: 'MCP',
      groups: {
        chat: 'Ingxoxo nezimpendulo',
        connect: 'Ukufinyelela nezihluthulelo',
        behavior: 'Ukuziphatha',
        surface: 'Isixhumanisi',
        system: 'Uhlelo'
      },
      appearanceViews: {
        display: 'Isibonisi',
        language: 'Ulimi',
        pet: 'Umngane',
        theme: 'Itimu'
      },
      modelViews: {
        main: 'Imodeli eyinhloko',
        fallback: 'Amamodeli okusekela',
        auxiliary: 'Amamodeli asizayo',
        subagents: 'Amasubagent',
        moa: 'Ingxube yama-Agent'
      }
    },
    plugins: {
      title: 'Izakhi zedesktop',
      blurb:
        'Izakhi ze-UI ezilayishiwe kulo uhlelo — ziza nekhono noma zifakwa kufolder ye-desktop-plugins (kanye nale ezibhala yi-OpenAmer). Ukukhubaza kuzihambisa ngokushesha futhi kusebenza ngemuva kokuqala kabusha.',
      openFolder: 'Vula ifolder yezakhi',
      rescan: 'Hlola futhi',
      reveal: 'Bonisa kumanejemeni yefayela',
      enable: 'Vumela',
      disable: 'Khubaza',
      failed: 'akuphumelanga',
      empty: 'Awange kulwazi izengezi zedesktop ezisakiwe.',
      kinds: {
        bundled: 'Ezihlanganyene',
        disk: 'Esidiski',
        runtime: 'Isikhathi sokusebenza'
      },
      count: n => `${n} kufakiwe`,
      manage: 'Phatha ama-plugin e-agent'
    },
    searchPlaceholder: {
      keys: 'Bhusa izikhiye ze-API...',
      mcp: 'Bhusa iziphathi ze-MCP...',
      sessions: 'Bhusa izifinyezo ezisengeniwe...',
      about: 'Mayelana ne-OpenAmer Desktop',
      config: 'Sesha izilungiselelo...',
      gateway: 'Ukuxhumana kwe-gateway...'
    },
    modeOptions: {
      light: {
        label: 'Khanyayo',
        description: 'Izindawo zedesktopopha ezikhanyayo'
      },
      dark: {
        label: 'Okumnyama',
        description: 'Indawo yokusebenza enomatsheke ombala'
      },
      system: {
        label: 'Isistemu',
        description: 'Landela ukubukwa kwesistemu'
      }
    },
    appearance: {
      title: 'Ukubukwa',
      intro:
        'Lezi zizilungiselelo zedesktopopha kuphela. Imodi ilawula ukukhanyisa; itheme ilawula amagama emibala kanye nezitayela zomphezulu wezingoxoxo.',
      colorMode: 'Imodi yemibala',
      colorModeDesc: 'Khetha imodi ebudemisiwe noma uze OpenAmer alandele isilungiselelo sakho sesistemu.',
      toolViewTitle: 'Ukubonakaliswa kwemisebenzi yesitho',
      toolViewDesc:
        'Umkhiqizo ufihla okuqukethwe kwemitho; ubuchwephi ubonisa okuqukethwe okuphelele kokungenisa/okuphuma.',
      uiScaleTitle: 'Ukuhlo kanikezwe kwe-UI',
      translucencyTitle: 'Ukufinyezwa kwe-window',
      translucencyDesc: 'Bona idesktopopha yakho ngokusebenzisa wonke iwindow. macOS ne-Windows kuphela.',
      backdropTitle: 'Ingemu yengoxoxo',
      backdropDesc: 'Umthombe wesitutha odimile ngemuva kwezingoxoxo.',
      embedsTitle: 'Izembedi ez-inline',
      embedsDesc:
        'Izifinyezo ezinobunyingi zilayishwa kusites ezithathu (YouTube, X, …). Buza kubonisa isikhundla kuze uyavumele ngayinye; Ngaso sonke kuzilayisha ngokuzenzekelayo; Kuvaliwe kugcina izixhumi ezijulile.',
      embedsAsk: 'Buza',
      embedsAlways: 'Ngaso sonke',
      embedsOff: 'Kuvaliwe',
      product: 'Umkhiqizo',
      productDesc: 'Umsebenzi wezitho omulandelayo nokufinyezwa okufushane.',
      technical: 'Ubuchwephi',
      technicalDesc: 'Kubandakanye amagama aseqabeni ezingobo/iziphumo ezitho neziqondiso eziphansi.',
      themeTitle: 'Itheme',
      themeDesc: 'Amanemibala adesktopopha kuphela. Imodi ekhethiwe uyisethela phezu kwawo.',
      installTitle: 'Faka esuka ku-VS Code',
      installDesc:
        'Namathisela i-id yextension ye-Marketplace (isibonelo `dracula-theme.theme-dracula`) ukuze uyiphendule itheme yayo ibe yamanemibala adesktopopha.',
      installButton: 'Faka',
      installing: 'Faka…',
      installError: 'Okungakwazi ukufaka itheme esho.',
      removeTheme: 'Susa itheme',
      importedBadge: 'Ise-importiwe',
      pet: {
        title: 'Izilwane',
        intro:
          'Adopt i-mascot ye-petdex ephendlayo ophakathi kwe-app futhi esebenzisana nesenzo i-OpenAmer — isebenzisa ngesikhathi izinsiza zisebenza, idumisa nempumelelo, futhi icwaba nokusukela.',
        restartHint:
          'Izimpethu zidinga ukuqala kabusha ngokushesha — i-app esebenzayo iqale ngaphambi kokuthi le nkangi yengezwe. Phuma u-Vule kabusha i-OpenAmer, bese ubuya lapha.',
        on: 'Kuvunyewe',
        off: 'Kuyedwa',
        scaleTitle: 'Usayik',
        scaleDesc: 'Lungisa usayik wemascot ophendlayo. Utholakala kuso sonke ngokushesha.',
        roamTitle: 'Zazela',
        roamDesc: 'Vumela impethu izindwendzele windla ngaphandle kokwenzwa.',
        chooseTitle: 'Khetha impethu',
        chooseDesc: 'Ukukhetha okuningi kuyakufaka (uma kudingekile) futhi kwenze lusebenze.',
        searchPlaceholder: 'Sesha izimpethu…',
        unreachable: 'Asikwazi ukufinyezela i-gallery yezimpethu. Hlola ukuxhumana kwakho bese uvula kabusha lekhasi.',
        installedTag: 'sekufakiwe',
        generatedTag: 'Kwakhiwa',
        deleteBody: 'Lokhu kulahla impethu ngokupermanenti — nakoqiniso akwazi ukufakwa kabusha.',
        deleteConfirm: 'Susa',
        renameTitle: 'Shamba igama lempethu',
        renamePlaceholder: 'Chamba igama lempethu yakho',
        renameSave: 'Gcina',
        noneAvailable: 'Azikho izimpethu ezikhona zokuvunyewa manje.',
        turnOnFailed: 'Asikwazi kuvunyeza impethu.',
        turnOffFailed: 'Asikwazi ukuyidwa impethu.',
        noMatch: query => `Keine Haustiere entsprechen "${query}".`,
        countCapped: (cap, total) => `Zeige ${cap} von ${total} — zum Filtern tippen.`,
        count: n => `${n} isilwane esifuywayo${n === 1 ? '' : 's'}.`,
        uninstall: name => `Deinstalliere ${name}`,
        delete: name => `Lösche ${name}`,
        deleteTitle: name => `${name} löschen?`,
        rename: name => `Benenne ${name} um`,
        exportPet: name => `Thumela ngaphandle ${name}`,
        adoptFailed: slug => `Konnte ${slug} nicht übernehmen`,
        uninstallFailed: slug => `Konnte ${slug} nicht deinstallieren`,
        renameFailed: slug => `Konnte ${slug} nicht umbenennen`,
        exportFailed: slug => `Konnte ${slug} nicht exportieren`
      },
      uiScaleDesc: (percent: number) =>
        `Skaliert Text und Steuerelemente in der gesamten App. Cmd/Ctrl mit +, - und 0 funktioniert ebenfalls. Aktuell: ${percent}%.`,
      embedsReset: (count: number) => `Setha kabusha ${count} okuvunyelwe ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Gespeichert für das ${profile}-Profil — jedes Profil behält sein eigenes Theme.`,
      installPlaceholder: 'umshicileli.isandiso',
      installed: name => `“${name}” installiert.`,
      themeDescriptions: {
        cyberpunk: 'Luhlaza okuneon phezu kokumnyama — itheminali ye-matrix',
        ember: 'Bomvu ojulile nethusi — umoya wensimbi',
        midnight: 'Luhlaza okwesibhakabhaka onsundu ojulile nemibala epholile',
        mono: 'Impunga ehlanzekile — elula futhi egxilile',
        openamer: 'Izingilazi ezingathathi hlangothi nemibala eluhlaza okwesibhakabhaka ye-OpenAmer',
        'openamer-2026':
          'Areyi ezithile ngokwezinyathelo, izenzo ezimnyama kakhulu, umhleli weziphuthu — isilinganiso sika-2026',
        slate: 'Iblue elihlaza elimfushane — ithema yomphakathi ohlonipheka',
        'openamer-2027':
          'I-canvas yephepha elinezingqimba, umnyama we-obsidian, isignali eyodwa eluhlaza okwesibhakabhaka — izinga lika-2027'
      },
      themeSearchPlaceholder: 'Sesha izithema zakho noma i-VS Code Marketplace…',
      themeMarketplaceTag: 'Kusuka ku-VS Code Marketplace'
    },
    notifications: {
      title: 'Izaziso',
      intro:
        'Izaziso zedesktop ezendabuko, ezahlukene nezaziso zangaphakathi. Zisodwa kwedivayisi—ikhompyutha ngayinye igcine izilungiselelo zakho.',
      enableAll: 'Vumela izaziso',
      enableAllDesc: 'Isibuko esikhulu. Lukhulule ukuze uzinyeze zonke izaziso ezansi.',
      focusedHint: 'Izaziso zokugedwa ziqala kuphela ngenkathi u-OpenAmer usemva kwesikhashana.',
      kinds: {
        approval: {
          label: 'Kudingeka ukwamukela',
          description: 'Umyalelo ulandelelwe wukwamukelwa noma ukwenqaba.'
        },
        input: {
          label: 'Kudingeka okuzenzakele',
          description: 'U-OpenAmer ubuze umbuzo noma udinga iphasiphodi noma imfihlo.'
        },
        turnDone: {
          label: 'Impendulo ilungile',
          description: 'Isinyathelo siqedile ngenkathi u-OpenAmer usemva kwesikhashana.'
        },
        turnError: {
          label: 'Isinyathelo siyehlulekile',
          description: 'Isinyathelo siqheke ngephutha.'
        },
        backgroundDone: {
          label: 'Umsebenzi wangemva ubuyigedile',
          description: 'Umyalelo we-terminal oqhubekayo ngemuva ubuyigedile.'
        },
        credits: {
          label: 'Izaziso zamakhredithi',
          description: 'Ukufinyeza amakhredithi kumisiwe noma kuvuselwe.'
        }
      },
      test: 'Thumela isaziso sokuhlola',
      testTitle: 'OpenAmer',
      testBody: 'Izaziso zisebenza.',
      testSent:
        'Utest thumelwe. Uma kungekho lutho lubonakale, hlola imvume yezaziso ye-OS kanye ne-Focus/Do Not Disturb.',
      testUnsupported: 'Uhlelo lokusebenza alukho lwenkela yezaziso ezendabuko.',
      completionSoundTitle: 'Isiqaliso sokugedwa',
      completionSoundDesc:
        'Kusaqala uma isinyathelo somhlengeli singaqedile. Khetha isethulo esilungile bese uyibuka lapha.',
      completionSoundPreview: 'Buka'
    },
    sections: {
      model: 'I-modeli',
      chat: 'Ingxoxo',
      appearance: 'Ukubukeka',
      workspace: 'Indawo yokusebenza',
      safety: 'Inqaba',
      memory: 'Imithandazo & Umz.we',
      voice: 'Izwi',
      advanced: 'Okwengeziwe'
    },
    gateway: {
      modeTitle: 'Indlela yokuxhumana',
      localTitle: 'Isango lokwasekhaya',
      localDesc:
        'Qala i-backend yeprive ye-OpenAmer ku-localhost. Lokhu kudingekile futhi isebenza ngaphandle kwe-inthanethi.',
      inheritTitle: 'Sebenzisa isango esilandelekile',
      inheritDesc: 'Susa ukusebenza kwalokhu kuphrofayili futhi sebenzisa uxhumano olulandelekile.',
      remoteTitle: 'Isango elisude',
      remoteDesc: 'Xhumana le-desktop shell ne-backend ye-OpenAmer esude.',
      remoteAuthHint:
        'Izixango ezihosted zisebenzisa i-OAuth noma igama lomsebenzisi nephasiphedi; ezizibekele zingasebenzisa i-token yoseshini.',
      cloudDesc:
        'Ngena ngokukodwa ku-OpenAmer Cloud bese ukhetha phakathi kwama-agent onawe akhona — akukho URL okumele upaste.',
      cloudSignIn: 'Ngena ku-OpenAmer Cloud',
      cloudSignedIn: 'Ungene ku-OpenAmer Cloud',
      cloudNeedsSignIn: 'Ngena ku-OpenAmer Cloud ukuze wathole ama-agent onawe akhona.',
      cloudSignedInDesc: 'Ungena ngempumelelo. Khetha i-agent engaphansi; iseshini izozibusha ngokuzenzekelayo.',
      cloudAgentsTitle: 'Ama-agent akho',
      cloudOrgPickerTitle: 'Khetha umbutu',
      cloudOrgSelect: 'Khetha',
      cloudOrgChange: 'Shintsha umbutu',
      cloudLoadingAgents: 'Ilayisha ama-agent akho…',
      cloudNoAgents: {
        before: 'Ama-agent awatholakal ku-akawunti yakho. Dala omunye ku-',
        linkText: 'i-portal ye-OpenAmer',
        after: ', bese u Refresh.'
      },
      cloudConnect: 'Xhumana',
      cloudConnecting: 'Iyaxhumana…',
      cloudDiscoverFailed: 'Awukwazi ukulayisha ama-agent akho e-OpenAmer Cloud',
      cloudConnectFailed: 'Awukwazi uxhumano nalo agent',
      cloudSignInFailed: 'Ukungena ku-OpenAmer Cloud kuhlulekile',
      cloudSignedOutTitle: 'Uphumile ku-OpenAmer Cloud',
      cloudSignedOutMessage: 'Iseshini ye-OpenAmer Cloud isicinyeziwe.',
      cloudConnectedTitle: 'Kuxhunyiwe',
      cloudConnectedPill: 'Kuxhunyiwe',
      cloudAgentProvisioning: 'Kulungiselwa…',
      remoteUrlTitle: 'URL esude',
      remoteUrlDesc: 'URL eyisisekelo ye-backend yedashboard esude. Izizathu zephath ziyasekwa, isibonelo /openamer.',
      probing: 'Kuhlola indlela lesi sango siqinisa ukuthi ngubani…',
      probeError: 'Abasekakale ukusithinta lesi sango. Hlola i-URL — indlela yokuqinisa izobonakale uma isiphendule.',
      signedIn: 'Ungene ngempumelelo',
      signIn: 'Ngena',
      loading: 'Ilayisha izilungiselelo zesiteshi...',
      unavailableTitle: 'Izilungiselelo zesiteshi azikho',
      unavailableDesc: 'Isixhumishi se-IPC sidedesktop asivezisi izilungiselelo zesiteshi.',
      title: 'Ukuxhumana nesiteshi',
      envOverride: 'Ukunyeka kwe-env',
      intro:
        'Idesktop ye-OpenAmer iqala isiteshi sakhe somshini ngokuzenzivelela. Sebenzisa isiteshi esikude uma ufuna ule uhlelo ilawule i-backend ye-OpenAmer esivele isebenzela emashineni ezingesinye noma ngemuva kweproksi othembekile. Khetha iphrofayela engezansi ukuze isinikeze umphathi waso esikude.',
      appliesTo: 'Kusebenza ku-',
      allProfiles: 'Zonke iziphrofayela',
      defaultConnection: 'Ukuxhumana okuzenzekelayo kweziphrofayela zonke ezingenawo eyakho.',
      envOverrideTitle: 'Iziguquko zemvelo zilawula lesi seshini sidedesktop.',
      envOverrideDesc:
        'Susa ukubeka `OPENAMER_DESKTOP_REMOTE_URL` kanye `OPENAMER_DESKTOP_REMOTE_TOKEN` ukuze usebenzise isilungiselelo esisavediwe ngezansi.',
      cloudRefresh: 'Cacisa',
      signOut: 'Phuma',
      authTitle: 'Ukuvumelana',
      authSignedInPassword:
        'Lo i-gateway usebenzisa igama lomsebenzisi nesisigalo. Ufake isesi; iseshana sicacisa ngokwemvelo.',
      authSignedInOauth: 'Lo i-gateway usebenzisa OAuth. Ufake isesi; iseshana sicacisa ngokwemvelo.',
      authNeedsPassword:
        'Lo i-gateway usebenzisa igama lomsebenzisi nesisigalo. Kuqalisa ukuze uvumelane nalolu dwa lasemazwini.',
      tokenTitle: 'I-token yosheshana',
      tokenDesc:
        'I-token yosheshana yeshathisi elisetshenziswa ukufinyelela kuREST neWebSocket. Rime ukhele ukugcina i-token okhishwe.',
      savedToken: 'okhishwe',
      pasteSessionToken: 'Ngodla i-token yosheshana',
      testRemote: 'Testela okuzuzwa',
      saveForRestart: 'Gcina ukuze kuzulungele ukuyiswa kwakagaini',
      saveAndReconnect: 'Gcina futhi uqhubeke',
      diagnostics: 'Izinzuzo',
      diagnosticsDesc: 'Bonisa desktop.log enkathini yakho yefayilo — kuyasetsha uma i-gateway ayivakala ukuqala.',
      openLogs: 'Vula amalogi',
      incompleteTitle: 'I-gateway yangaphandle ayihlanganisiwe',
      sshIncompleteHost: 'Faka umthombo we-SSH ukuze uqhubeka.',
      sshErrUnreachable: 'Ayikwazanga ukufinyelela lowo umthombo nge-SSH. Bheka umthombo, port, nethikhi yakho.',
      sshErrAuth:
        'Isistimu sokuthola ukungena i-SSH seyiphula. Loda ubhidhi buka into nge-ssh-agent (ssh-add) noma sebenzisa i-IdentityFile ku ~/.ssh/config — OpenAmer runela ssh ngaphandle kokuvulekile.',
      sshErrHostKey:
        'Ubulo lomthombo lishintshile ngaleso sikhathi owakamuva ukuxhumana. Qinisekisa ukuthi lokhu kuyilindelekile, bese ufake ssh-keygen -R <host> uxhuma.',
      sshErrNotInstalled:
        'OpenAmer ayikho ukungena kumthombo wento. Tshela lapho (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) noma sebenzisa i-OpenAmer path.',
      sshErrPlatform:
        'Inda yezwe yeto ayasekelwa. OpenAmer Desktop SSH mode isekela Linux, macOS, neWindows emakhasimende omude.',
      sshErrTimeout: 'Ukuxhumana kweSSH kwephulwa. Mhlawumbe umthombo awakafinyeleli noma unolala.',
      sshErrUpdateRequired: 'Shintsha OpenAmer kumthombo wento ngaphambi kokuxhumana neDesktop SSH.',
      sshErrUnknown: 'Ukuxhumana kweSSH kwephuleka.',
      profileConnection: profile =>
        `Verbindung wird nur verwendet, wenn “${profile}” das aktive Profil ist. Wählen Sie 'Standard-Gateway verwenden', um die Überschreibung zu entfernen.`,
      cloudTitle: 'Ifu le-OpenAmer',
      cloudSignInTitle: 'Ifu le-OpenAmer',
      cloudOrgRole: role => `Rolle: ${role}`,
      cloudConnectedTo: name => `Verbunden mit ${name}.`,
      cloudStatusLabel: status => `Isimo: ${status}`,
      signInWith: provider => `Anmelden mit ${provider}`,
      authNeedsOauth: provider =>
        `Dieses Gateway verwendet OAuth. Melden Sie sich mit ${provider} an, um diese Desktop-App zu autorisieren.`,
      existingToken: value => `Vorhandener Token ${value}`,
      incompleteSignIn: 'Geben Sie eine Remote-URL ein und melden Sie sich an, bevor Sie zu Remote wechseln.',
      incompleteToken: 'Geben Sie eine Remote-URL und einen Sitzungs-Token ein, bevor Sie zu Remote wechseln.',
      incompleteSignInTest: 'Geben Sie eine Remote-URL ein und melden Sie sich an, bevor Sie testen.',
      incompleteTokenTest: 'Geben Sie eine Remote-URL und einen Sitzungs-Token ein, bevor Sie testen.',
      enterUrlFirst: 'Geben Sie zuerst eine Remote-URL ein.',
      restartingTitle: 'Gateway-Verbindung wird neu gestartet',
      savedTitle: 'Gateway-Einstellungen gespeichert',
      restartingMessage:
        'OpenAmer Desktop wird eine Verbindung mit den gespeicherten Einstellungen wiederherstellen — die Shell bleibt offen.',
      savedMessage: 'Für den nächsten Neustart gespeichert.',
      connectedTo: (baseUrl, version) => `Verbunden mit ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Remote-Gateway erreichbar',
      signedOutTitle: 'Abgemeldet',
      signedOutMessage: 'Remote-Gateway-Sitzung gelöscht.',
      failedLoad: 'Gateway-Einstellungen konnten nicht geladen werden',
      signInFailed: 'Anmeldung fehlgeschlagen',
      signOutFailed: 'Abmeldung fehlgeschlagen',
      testFailed: 'Remote-Gateway-Test fehlgeschlagen',
      applyFailed: 'Gateway-Einstellungen konnten nicht angewendet werden',
      saveFailed: 'Gateway-Einstellungen konnten nicht gespeichert werden',
      sshTitle: 'Über SSH verbinden',
      sshDesc:
        'OpenAmer wird remote über SSH gestartet und an diese App getunnelt — Sie müssen nichts selbst starten oder freigeben. Erfordert funktionierenden schlüsselbasierten SSH-Zugriff auf den Host.',
      sshTrustHint:
        'Der erste präsentierte Host-Schlüssel wird vertraut gestellt und angeheftet; spätere Änderungen führen zum Abbruch.',
      sshHostTitle: 'Umsingathi',
      sshHostDesc: 'user@host oder ein Host-Alias aus ~/.ssh/config.',
      sshHostPick: 'Host auswählen…',
      sshHostPickTitle: 'Umsingathi',
      sshHostPickDesc: "I-alias ye-Host ivela ku-~/.ssh/config, noma 'Custom' ukuze ubhale eyakho.",
      sshHostCustom: 'Custom (faka ngesandla)…',
      sshUserTitle: 'Umsebenzisi',
      sshUserDesc: 'Blank = ~/.ssh/config noma umsebenzisi wakho wamanje.',
      sshUserPlaceholder: 'ku-~/.ssh/config',
      sshPortTitle: 'Imbobo',
      sshPortDesc: 'Blank = 22 noma i-port ye-~/.ssh/config.',
      sshKeyTitle: 'Ifayela lokuzibona',
      sshKeyDesc: 'Indlela ye-Private key. Blank = ssh-agent noma ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Indlela ye-OpenAmer (optional)',
      sshOpenAmerPathDesc: 'Indlela ephelele ye-remote openamer binary. Blank = auto-detect.',
      sshOpenAmerPathPlaceholder: 'zithole ngokuzenzakalela',
      sshTestConnection: 'Hlola i-SSH',
      sshConnect: 'Xhumana',
      sshButtonsHint: 'Uku-Save kusebenza ekulandelayo. Connect kuxhumana manje.',
      sshReachable: (host, platform) => `Kufinyeleleka: ${host} (${platform}) — i-OpenAmer itholwe`
    },
    about: {
      heading: 'OpenAmer ye-Desktop',
      versionUnavailable: 'Inguqulo ayitholakalanga',
      updates: 'Izibuyekezi',
      checkNow: 'Hlola manje',
      checking: 'Kuhlola…',
      seeWhatsNew: 'Bona okusha',
      updateNow: 'Bozisa manje',
      releaseNotes: 'Amanotesi ekhisho',
      onLatest: 'Useversioni yakho yezokugcina.',
      installing: 'Isibuyekezi siyabafakwa manje.',
      cantUpdate: 'Le nguqulo ayikwazi ukuzibuyekeza ngaphakathi kwe-app.',
      cantReach: 'Asikwazi ukufinyezela iserver yokubuyekezi.',
      tapCheck: 'Cofa "Hlola manje" ukuze ubheke izibuyekezi.',
      justNowSuffix: '· ngoku nje',
      automaticUpdates: 'Izibuyekezi zokuzenzela',
      automaticUpdatesDesc:
        'I-OpenAmer iyabheka izibuyekezi ngokuzenzela emva kwalokho futhi ikuthexe uma isibuyekezi silungile.',
      never: 'Ngasoze',
      justNow: 'ngoku nje',
      version: value => `Inguqulo ${value}`,
      updateReady: count =>
        `Isibuyekezo esisha sesilungile (kufakwe izinguquko ezingu-${count}${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Zuletzt geprüft ${age}`,
      branchCommit: (branch, commit) => `Igatsha ${branch} · Ukufaka izinguquko ${commit}`,
      minAgo: count => `Emizuzwini ${count} edlule`,
      hoursAgo: count => `Emahoreni ${count} edlule`,
      daysAgo: count => `Ezinsukwini ${count} ezedlule`
    },
    config: {
      none: 'Akukho',
      noneParen: '(Akukho)',
      builtinOnly: 'Ngokwakhiwe kuphela',
      notSet: 'Akusetiwe',
      commaSeparated: 'Amanani ahlukaniswe ngokhoma',
      loading: 'Ilayisha isilungiselelo se-OpenAmer...',
      emptyTitle: 'Akukho okumele kulungiswe',
      emptyDesc: 'Lesi sigaba asina luthingo olungasetshenziswa.',
      failedLoad: 'Ukulayisha izilungiselelo bekuphumela',
      autosaveFailed: 'Ukusindisa ngokuzenzivela bekuphumela',
      imported: 'Isilungiselelo simportiwe',
      invalidJson: 'JSON yesilungiselelo engalungile',
      keepAwakeTitle: 'Bamba ikhompyutha isivule',
      keepAwakeDesc:
        'Vimbela ikhompyutha ekungeni ukuze imisebenzi ende noma ebusuku iqhubekele. Isikrini singabhubala.'
    },
    credentials: {
      pasteKey: 'Namathisela ukhiye',
      optional: 'Okhethiwe',
      enterValueFirst: 'Faka inani kuqala.',
      couldNotSave: 'Akwazanga ukusindisa isiqondiso.',
      remove: 'Susa',
      getKey: 'Thola ukhiye',
      saving: 'Kusindiswa',
      pasteLabelKey: label => `Füge ${label}-Schlüssel ein`
    },
    envActions: {
      credentialActions: 'Izenyathelo zesiqondiso',
      manageInKeys: 'Phatha ku-API Keys',
      docs: 'Amadokumenti',
      hideValue: 'Fihla inani',
      revealValue: 'Bonisa inani',
      replace: 'Faka eshintsha',
      set: 'Seta',
      clear: 'Sula',
      actionsFor: label => `Aktionen für ${label}`
    },
    providers: {
      disconnectInTerminal: 'Khala (kusebenzisa umthetho wokukhipha ku-terminal)',
      removedTitle: 'I-akha lisusiwe',
      noProviderKeys: 'Awukho izitshenziso ze-API zabezinikezi.',
      searchKeys: 'Sesha izabezinikezi…',
      noKeysMatch: 'Akukho ezabezinikezi ezifana nesesho lakho.',
      localEndpoint: {
        title: 'Isiphetho sangenda / esikhethekile',
        description: 'Xhinisa i-OpenAmer ephethweni esisebenzana ne-OpenAI (Zyphra, vLLM, llama.cpp, Ollama, njengoko).'
      },
      loading: 'Ilayisha izabezinikezi...',
      connectAccount: 'Xhuma i-akhawunti',
      haveApiKey: 'Unokhiye we-API esikhundleni salokho?',
      intro:
        'Ngena ngemvume ngokubhalisa — awudingi ukukopisha ukhiye we-API. I-OpenAmer ikungenisela ngemvume ngesiphequluli, khona lapha kuhlelo lokusebenza.',
      connected: 'Kuxhunyiwe',
      collapse: 'Goqa',
      connectAnother: 'Xhuma omunye umhlinzeki',
      otherProviders: 'Abanye abahlinzeki',
      disconnect: 'Nqamula',
      removeConfirm: provider => `Susa i-${provider}?`,
      removeExternalGeneric: provider => `I-${provider} ilawulwa yi-CLI yayo — yisuse lapho.`,
      removeKeyManaged: provider => `I-${provider} ilungiselelwe ngokhiye we-API. Yisuse kokuthi Okhiye be-API.`,
      removeTerminalConfirm: (provider, command) =>
        `Nqamula i-${provider}? Lokhu kusebenzisa i-"${command}" kutheminali ukuze kusule imininingwane yokungena.`,
      removeTerminalRunning: provider => `Kunqanyulwa i-${provider} kutheminali…`,
      removedMessage: provider => `I-${provider} isusiwe.`,
      failedRemove: provider => `Ayikwazanga ukususa i-${provider}`
    },
    sessions: {
      loading: 'Ilayisha izinkondlo eziphakelwe ku-arkivu…',
      archivedTitle: 'Izinkondlo eziphakelwe ku-arkivu',
      archivedIntro:
        'Izinkulumo eziphakelwe ku-arkivu zifihliwe esikweni eseceleni kodwa zigcineke zonke imilayezo yazo. Cindezela inkulumo eseceleni nge-Ctrl/⌘-click ukuze iphakelwe ku-arkivu.',
      emptyArchivedTitle: 'Akukho eziphakelwe ku-arkivu',
      emptyArchivedDesc: 'Phakela inkulumo ku-arkivu ukuze ifihle lapha.',
      unarchive: 'Khiphi ku-arkivu',
      deletePermanently: 'Sisa unomhlonyo',
      restored: 'Kubuyiswa',
      autoArchiveTitle: 'Phakela ngokuzenzekelayo izinkulumo ezindala ku-arkivu',
      autoArchiveDesc:
        'Phakela ngokuzenzekelayo izinkulumo ongazinyanga ku-arkivu. Izinkulumo ezibotshelwe awuzisetshenziswa ku-arkivu, futhi akususi nalutho — izinkulumo eziphakelwe ku-arkivu zidluliswa lapha kuphela.',
      autoArchiveDaysLabel: 'Phakela ku-arkivu emva kwe-',
      autoArchiveDaysUnit: 'izinsuku zokungasebenzi',
      autoArchiveFailed: 'Akuphe kuvuselelwa ukuphaka ku-arkivu ngokuzenzekelayo.',
      defaultDirTitle: 'Ifolder yephrojekthi ezibekwe kuqala',
      defaultDirDesc:
        'Izinkondlo ezintsha ziqala kule folda ngaphandle uma ukhethe enye. Yishi ushintshe ukuze usebense ifolder yakho yasekhaya.',
      defaultDirUpdated:
        'Ifolder yephrojekthi ezibekwe kuqala ibuyekeziwe — qala inkulumo entsha (Ctrl/⌘+N) ukuze isebenze',
      change: 'Shintsha',
      choose: 'Khetha',
      clear: 'Sula',
      notSet: 'Akusetiwe',
      failedLoad: 'Akwazanga ukulayisha izinkondlo eziphakelwe ku-arkivu',
      unarchiveFailed: 'Akuphe kukhipha ku-arkivu',
      deleteFailed: 'Akuphe kokususa',
      updateDirFailed: 'Akwazanga ukubuyekeza ifolder ezibekwe kuqala',
      clearDirFailed: 'Akwazanga kusula ifolder ezibekwe kuqala',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Susa unomphela "${title}"? Lokhu akukwazi ukukuhoxisa.`,
      defaultsTo: label => `Kuzosetshelwa ku ${label}.`
    },
    toolsets: {
      loadingConfig: 'Ilayisha isiqondiso',
      savedTitle: 'Ithokoziso lingagcinwe',
      removedTitle: 'Ithokoziso lisusiwe',
      set: 'Beka',
      notSet: 'Akusetiwe',
      selectedTitle: 'Ubezinikezi okhethiwe',
      failedLoad: 'Akwazanga ukulayisha isiqondiso sesitho',
      savedMessage: key => `I-${key} ibuyekeziwe.`,
      removedMessage: key => `I-${key} isusiwe.`,
      failedSave: key => `Kwehlulekile ukugcina u ${key}`,
      failedRemove: key => `Kwehlulekile ukususa u ${key}`,
      failedReveal: key => `Kwehlulekile ukudalula u ${key}`,
      removeConfirm: key => `Susa u ${key} ku .env?`,
      selectedMessage: provider => `${provider} isiyasebenza.`,
      failedSelect: provider => `Kwehlulekile ukukhetha u ${provider}`,
      noProviderOptions:
        'Leli qedwa alina izinketho zomhlinzeki — likuphinde uvule ukuze lisebenze nokusetshenziswa kwakho kwamanje.',
      noProviders: 'Azikho izinhlinzeki ezitholakala kuleli qedwa njengamanje.',
      ready: 'Ilungile',
      needsSignIn: 'Kudingeka ukungena',
      needsSetup: 'Kudingeka ukusetshenziswa',
      openamerIncluded: 'Kuhambisana nosuku lokubhalisa lwe OpenAmer — ngena ku OpenAmer Portal ukuze ukusebenze.',
      openamerAuthNeededTitle: 'Ngena ku OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} ilondoloziwe kodwa ngeke isebenze uze ungene ngemvume Kungosi ye-OpenAmer.`,
      openamerAuthSignIn: 'Ngena',
      openamerAuthDoneTitle: 'OpenAmer Portal uxhumekile',
      openamerAuthDoneMessage: 'Izinhlelo zakho zokubhalisa manje seziyasebenza.',
      openamerAuthFailed: 'Ukungena ku OpenAmer Portal akuphelelanga',
      noApiKeyRequired: 'Aludingeki ukhiye we-API.',
      postSetupHint: step =>
        `Le backend idinga ukufakwa kanye kuphela (${step}). Isebenza kule mshini — kungathatha imizuzu embalwa.`,
      postSetupInstalledHint: 'Kufakiwe. Phinda usethelele kuphela Uma kukhona okonakele.',
      postSetupRun: 'Setha',
      postSetupRerun: 'Phinda usethelele',
      postSetupInstalled: 'Kufakiwe',
      postSetupRunning: 'Kufakwa…',
      postSetupStarting: 'Kuqala…',
      postSetupCompleteTitle: 'Ukusetha kuphumelele',
      postSetupCompleteMessage: step => `${step} ifakiwe.`,
      postSetupErrorTitle: 'Ukusetha kuphelile kodwa kukhona amaphutha',
      postSetupErrorMessage: step => `Hlola i-log ka ${step}.`,
      postSetupFailed: step => `Kwehlulekile ukuqala ukusetha u ${step}`,
      webSearchActive: backend => `Sesha: ${backend}`,
      webExtractActive: backend => `Khipha: ${backend}`,
      webCapabilityUnset: 'akusetshenziswanga',
      webUseForSearch: 'Sebenzisa ku-Search',
      webUseForExtract: 'Sebenzisa ku-Extract',
      webUsedForSearch: 'Backend ye-Search',
      webUsedForExtract: 'Backend ye-Extract',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} manje isingatha iwebhu ${capability}.`,
      failedSelectCapability: provider => `Kwehlulekile ukusetha u ${provider}`,
      loadingModels: 'Kulayidwa ikhathalogi yemodeli...',
      modelSectionTitle: 'Imodeli',
      modelCount: count => `${count} imodeli${count === 1 ? '' : 's'}`,
      modelInUse: 'Kusetshenziswa',
      modelDefault: 'okujwayelekile',
      modelInactiveHint: 'Khetha le backend kuqala ukuze ushintshe imodeli yayo.',
      modelSelectedTitle: 'Imodeli ikhethiwe',
      modelSelectedMessage: model => `${model} isebenza ezikhathini ezintsha zokusebenzisa.`,
      failedSelectModel: model => `Kwehlulekile ukukhetha u ${model}`,
      terminalBackend: {
        sectionTitle: 'Backend yokusebenza',
        loading: 'Kuhlolwa ama-backend okusebenza…',
        failedLoad: 'Kukwazekile ukulayida ama-backend e-terminal',
        ready: 'Ilungile',
        needsSetup: 'Kudingeka ukusetshenziswa',
        unavailable: 'Alitholakali',
        inUse: 'Kusetshenziswa',
        selectedTitle: 'Backend ikhethiwe',
        selectedMessage: backend => `Imiyalelo ye-terminal manje isebenza nge ${backend}. Kusetshenziswa ezisheshayo.`,
        failedSelect: backend => `Kwehlulekile ukukhetha u ${backend}`,
        needsSetupHint: 'Ungakhetha le backend manje — imiyalelo izohluleka kuze kube yilapho ukusetha kuphumelele.'
      }
    },
    keys: {
      loading: 'Kulayisha i-API keys namakhokheli...',
      failedLoad: 'I-API keys zikwazanga ukuklayiswa.',
      empty: 'Akukho okwakhiwe kule kateji ngesikhathi esedlule.'
    },
    mcp: {
      loading: 'Kulayisha i-MCP servers...',
      failedLoad: 'Ukulayisha isixhumanisi se-MCP kwezaphutha.',
      nameRequiredTitle: 'Kudingeka igama.',
      nameRequiredMessage: 'Nika lo mserveri we-MCP config key.',
      objectRequired: 'Isixhumanisi saseveli kumele sibe iJSON object.',
      invalidJson: 'I-MCP JSON isingamukelekile.',
      saveFailed: 'Ukusetha kwephulile.',
      removeFailed: 'Ukususa kwephulile.',
      gatewayUnavailableTitle: 'I-gateway ayinakho ukusebenza.',
      gatewayUnavailableMessage: 'Xhuma kabusha i-gateway ngaphambi kokulayisha kabusha i-MCP.',
      reloadedTitle: 'I-MCP tools yalayishishwa kabusha.',
      reloadedMessage: 'Imischema yatsha isetshenziselwa emiphini entsha.',
      reloadFailed: 'Ukulayisha kabusha i-MCP kwezaphutha.',
      savedTitle: 'I-MCP server yasebethiswe.',
      newServer: 'Iserveri entsha.',
      reload: 'Layisha kabusha i-MCP.',
      reloading: 'Kulayisha kabusha...',
      emptyTitle: 'Akukho i-MCP servers.',
      emptyDesc: 'engeza i-stdio noma i-HTTP server ukuze ikhulunywe i-MCP tools.',
      disabled: 'Isiphethwe.',
      editServer: 'Hhlela umsuka.',
      name: 'Igama.',
      serverJson: 'Iserveri JSON',
      remove: 'Susa.',
      saveServer: 'Gcina umsuka.',
      test: 'Testa ukuxhumana.',
      testing: 'Kuyahlola...',
      testFailed: 'Ukuxhumana kwezaphutha.',
      savedMessage: name => `${name} kusebenza ngemva kokulayisha kabusha i-MCP.`,
      testOk: count => `Kuxhunyiwe — amathuluzi angu-${count}${count === 1 ? '' : 's'} ayatholakala`,
      enableServer: name => `Vumela ${name}`,
      disableServer: name => `Vala ${name}`,
      serverEnabled: name => `${name} kuvunyelwe — kusebenza kumaseshini amasha.`,
      serverDisabled: name => `${name} kukhutshaziwe — kusebenza kumaseshini amasha.`,
      toggleFailed: name => `Kuhlulekile ukuvula/kuvala ${name}`,
      tabServers: 'Ama-Server',
      tabCatalog: 'I-Catalog',
      catalogLoading: 'Kulayidwa i-MCP catalog...',
      catalogLoadFailed: 'I-MCP catalog ihlulekile ukulayidwa',
      catalogEmpty: 'Ayikho imininingwane ye-catalog etholakalayo.',
      catalogInstalled: 'Kufakiwe',
      catalogEnabled: 'Kuvunyelwe',
      catalogNeedsInstall: 'Kudinga ukwakhiwa',
      catalogInstall: 'Faka',
      catalogInstalling: 'Kufakwa...',
      catalogInstallStarted: name => `Kufakwa ${name}... kuzosebenza ezisheshini ezintsha lapho kuqedwe.`,
      catalogInstallFailed: name => `Kuhlulekile ukufaka ${name}`,
      catalogEnvPrompt: name => `I-${name} idinga imininingwane yokungena`,
      catalogEnvRequired: 'Gcwalisa izinto ezidingekayo ngaphambi kokufaka.',
      capabilitySummary: (tools, prompts, resources) =>
        `I-${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ivuliwe`,
      statusConnecting: 'Kuxhumana…',
      statusNeedsAuth: 'Kudinga ukuqinisekisa',
      statusError: 'Iphutha',
      statusOff: 'Kucishe',
      allServers: 'Onke ama-server',
      authenticatedTitle: 'Kuqinisekiswe',
      authenticatedMessage: (server, count) => `${server}: amathuluzi angu-${count}`,
      waitingForBrowser: 'Kulindwe i-browser…',
      authenticate: 'Qinisekisa',
      unsavedConnect: 'Akukagcinwa — gcina i-mcp.json ukuze uxhumane.',
      enableTool: tool => `Vumela ${tool}`,
      disableTool: tool => `Vala ${tool}`,
      noOutput: 'Ayikho imiphumela okwamanje.'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    model: {
      loading: 'Kulayidwa ukuhleleka kwe-model...',
      appliesDesc:
        'Kusebenza ezisheshini ezintsha. Sebenzisa i-model picker ku-composer ukuze ushintshe i-chat esebenzayo.',
      provider: 'Umhlinzeki',
      model: 'Imodeli',
      applying: 'Kusetshenziswa...',
      defaultsLabel: 'Izinto ezijwayelekile',
      reasoning: 'Ukucabanga',
      reasoningOff: 'Kucishe',
      defaultsFailed: 'Kuhlulekile ukugcina izinto ezijwayelekile ze-model',
      auxiliaryTitle: 'Ama-model ancedisayo',
      resetAllToMain: 'Buyisela konke ku-main',
      auxiliaryDesc:
        'Imisebenzi esizayo isebenza ku-main model ngokujwayelekile. Nikeza i-model ekhethekile kunoma yimuphi umsebenzi ukuze ushintshe lokhu.',
      setToMain: 'Setha ku-main',
      change: 'Shintsha',
      autoUseMain: 'auto · sebenzisa i-main model',
      providerDefault: '(i-default yomhlinzeki)',
      fallbackAdd: 'Faka i-fallback',
      fallbackEmpty: 'Ayikho ama-fallback models — i-model eyijwayelekile isetshenziswa ngaphandle kokuba ihluleke.',
      notInCatalog: 'ayikho ohlwini lwe-model lalo mhlinzeki — izingcingo zingase zisebenzise i-backup.',
      tasks: {
        vision: {
          label: 'Ukubona',
          hint: 'Ukuhlaziya isithombe'
        },
        web_extract: {
          label: 'Ukukhipha ku-web',
          hint: 'Ukufingqa ikhasi'
        },
        compression: {
          label: 'Ukucindezela',
          hint: 'Ukunciphisa umongo'
        },
        skills_hub: {
          label: 'Isikhungo samakhono',
          hint: 'Ukusesha amakhono'
        },
        approval: {
          label: 'Ukugunyaza',
          hint: 'Ukugunyaza okuzenzakalelayo okuhlakaniphile'
        },
        mcp: {
          label: 'MCP',
          hint: 'Ukuqondisa amathuluzi e-MCP'
        },
        title_generation: {
          label: 'Ukwakha izihloko',
          hint: 'Izihloko zezikhathi'
        },
        curator: {
          label: 'Umnakekeli',
          hint: 'Ukubuyekeza ukusetshenziswa kwamakhono'
        }
      },
      moaDesc:
        'Lungiseliza izilungiselelo ezibizwa ngamagama ezivela njengemimodeli ngaphansi kwomprovider we-Mixture of Agents. I-aggregator yimodeli esebenzayo - isebenzisa isinyathelo ngayinye somjikelezo wamathooli futhi iningi lenindleko yokusebenza ilapha kunikezwa yomprovider wayo.',
      staleAux: (count, names, provider) =>
        `${count} umsebenzi osekelezayo${count === 1 ? '' : 's'} (${names}) usebenzela ku-${provider}, hhayi emimodelini yakho ephambili.`,
      otherProviders: 'abanye abaprovider',
      setDefault: 'Seta njengokwesiphumene',
      addPreset: 'Faka isilungiselelo',
      addReference: 'Faka imodeli yekusethenziswa',
      aggregator: 'I-aggregator'
    },
    customEndpoints: {
      title: 'Ama-endpoint ezifiso',
      delete: 'Susa i-endpoint',
      emptyTitle: 'Awekho ama-endpoint ezifiso',
      emptyDesc: 'Engeza i-endpoint ehambisana ne-OpenAI ngezansi.',
      providerId: 'I-ID yomhlinzeki',
      endpointUrl: 'I-URL ye-endpoint',
      defaultModel: 'Imodeli ezenzakalelayo',
      apiKey: 'Ukhiye we-API',
      useForNewChats: 'Yisebenzise ezingxoxweni ezintsha',
      discover: 'Thola amamodeli',
      newEndpoint: 'Iphoyinti lokuxhumana elisha'
    },
    computerUse: {
      checking: 'Kuhlolwa isimo sokusetshenziswa kwekhompyutha…',
      installHint: 'Faka i-cua-driver backend engezansi ukuze uqhube lo mshini.',
      screenRecording: 'Ukurekhoda isikrini',
      driverHealth: 'Impilo yedrayiveri',
      ready:
        'Ukusetshenziswa kwekhompyutha kulungile. Cela i-ejenti ukuthi ithwebule uhlelo lokusebenza futhi ichofoze nxazonke.'
    },
    uninstall: {
      dangerZone: 'Indawo eyingozi',
      confirm: 'Qinisekisa ukususa',
      action: 'Susa i-OpenAmer',
      guiTitle: 'Susa i-Chat GUI kuphela',
      guiDesc: 'Susa lolu hlelo lwedeskithophu. I-ejenti ye-OpenAmer, ikhonsfigi yakho, nezingxoxo kuzosala.',
      guiConsequence: 'i-Chat GUI yedeskithophu (lolu hlelo nedatha yalo)',
      liteTitle: 'Susa i-GUI + i-ejenti, gcina idatha yami',
      liteDesc:
        'Susa uhlelo ne-ejenti ye-OpenAmer, kodwa gcina ikhonsfigi, izingxoxo, nezimfihlo ukuze uphinde ufakele esikhathini esizayo.',
      liteConsequence: 'i-Chat GUI ne-ejenti ye-OpenAmer (ikhonsfigi, izingxoxo, nezimfihlo kugcinwa)',
      fullTitle: 'Susa konke',
      fullDesc:
        'Susa uhlelo, i-ejenti, nayo yonke idatha yomsebenzisi - ikhonsfigi, izingxoxo, imisebenzi ehleliwe, izimfihlo, namalogi.',
      fullConsequence:
        'KONKE - i-Chat GUI, i-ejenti ye-OpenAmer, nayo yonke ikhonsfigi yakho, izingxoxo, izimfihlo, namalogi'
    },
    billingUi: {
      threshold: 'Umkhawulo',
      thresholdAria: 'Umkhawulo wokugcwalisa okuzenzakalelayo',
      reloadTo: 'Phinda ulayishe ku',
      reloadToAria: 'Inani lokulayisha kabusha kokugcwalisa okuzenzakalelayo',
      turnOffQuestion: 'Vala ukugcwalisa okuzenzakalelayo?',
      turnOff: 'Vala',
      disable: 'Khubaza',
      openVerification: 'Vula ikhasi lokuqinisekisa',
      dismiss: 'Xosha',
      waiting: 'Kulindwe isixhumanisi sokuqinisekisa…',
      verifyToContinue: 'Qinisekisa ukuze uqhubeke',
      openPortal: 'Vula iphothali',
      currentPlan: 'Uhlelo lwamanje',
      scheduled: 'Kuhleliwe',
      downgrade: 'Yehlisa uhlelo',
      backToBilling: 'Buyela ekukhokheni',
      plans: 'Izinhlelo',
      noPlans: 'Azikho izinhlelo zokushintshela kuzo okwamanje.',
      tryAgain: 'Zama futhi'
    },
    memoryProvider: {
      loadFailed: error => `Izilungiselelo zomhlinzeki wememori zehlulekile ukulayisha: ${error}`,
      retry: 'Phinda uzame',
      loading: 'Kulayishwa izilungiselelo zomhlinzeki wememori...',
      settingsTitle: label => `Izilungiselelo ze-${label}`,
      pillSet: label => `${label} kusetiwe`,
      pillUnset: label => `${label} akusethiwe`,
      fullConfig: 'Ukulungiselelwa okugcwele…'
    }
  },
  skills: {
    tabSkills: 'Amakhono',
    tabToolsets: 'Amathuluzi',
    tabHub: 'Dlula Isikhungo',
    all: 'Konke',
    searchSkills: 'Bheka amakhono...',
    searchToolsets: 'Bheka amathuluzi...',
    refresh: 'Buyabusha amakhono',
    refreshing: 'Ubuyabusha amakhono',
    loading: 'Ilayisha amakhono...',
    noSkillsTitle: 'Akukho amakhono ezatholakalayo',
    noSkillsDesc: 'Zama ukuseshe okubanzi noma uhlobo olhlukile.',
    noToolsetsTitle: 'Akukho izinto zokusebenza ezitholakalayo',
    noToolsetsDesc: 'Zama umbuzo ophansi kakhulu.',
    noDescription: 'Akukho Incazelo.',
    configured: 'Selulungiselwe',
    needsKeys: 'Kudingeka izikhiye',
    visionModelHint:
      'Ukubona kusebenzisa ulungiselelo lwemodeli yomsizi — imodeli elingakwazi ukubona izithombe ikhethwa lapho, hhayi ngokomnye umphathi waba.',
    visionModelLink: 'Khetha imodeli yokubona kuIzilungiselelo → Amamodeli',
    skillsLoadFailed: 'Amakhono ayilayishwe',
    toolsetsRefreshFailed: 'Izinto zokusebenza azibuyekeziwe',
    skillEnabled: 'Isikhono siqhutshiwe',
    skillDisabled: 'Isikhono sivaliwe',
    toolsetEnabled: 'Izinto zokusebenza ziqhutshiwe',
    toolsetDisabled: 'Izinto zokusebenza zivaliwe',
    sortMostUsed: 'Asetshenziswa kakhulu',
    sortMostUsedDesc: '↓ Asetshenziswa kakhulu',
    sortLeastUsedAsc: '↑ Asetshenziswa kancane',
    enableAll: 'Vula konke',
    disableAll: 'Vala konke',
    disableUnused: 'Vala ezingasetshenzisiwe',
    bulkNoChange: 'Akukho okushintsha.',
    provenance: {
      agent: 'Ifundisiwe',
      bundled: 'Zakhelekile',
      hub: 'Isikhungo'
    },
    changesApplyNewSessions: 'Izinguqulo zisebenza kumasigaba amatsha.',
    skillUpdated: 'Isikhono sibuyekeziwe',
    edit: 'Hlela',
    archive: 'Arhiva',
    hub: {
      uninstalling: 'Kususa...',
      updateAll: 'Shintsha okusetshenziswa',
      updating: 'Kushintsha...',
      preview: 'Yokuzibonela',
      scan: 'Skan',
      scanning: 'Kuskanisa...',
      close: 'Vala',
      files: 'Imif',
      noReadme: 'Lo yaselungisi alukho SKILL.md yokuzibonela.',
      trust: {
        builtin: 'Okungaphakathi',
        trusted: 'Okuthembekile',
        community: 'Umphakathi'
      },
      verdictSafe: 'Isafe',
      verdictCaution: 'Qaphela',
      verdictDangerous: 'Engenakuphepha',
      policyAllow: 'Installashelwe',
      policyAsk: 'Buyekeza ngaphambi yokwamukela',
      policyBlock: 'Installashelwe yipholisi',
      noFindings: 'Akukho zitholakala zokuphepha.',
      updateStarted: 'Kushintsha izayelana ezisetshenziswe...',
      actionFailed: 'Isenzo seyayelana siphulekile',
      actionLog: 'Ilog neo-asebenzi',
      loadFailed: 'Isayeni ikhubhe siphulekile ukulodwa',
      previewFailed: 'Isiphezu seyayelana siphulekile',
      scanFailed: 'Iskanizo sezokuphepha siphulekile',
      searchFailed: 'Isayeni esivakalayo siphulekile',
      searchPlaceholder: 'Sesha ihabhu yamakhono',
      search: 'Sesha',
      searching: 'Iyasesha...',
      connectingHubs: 'Ixhuma kumahabhu amakhono...',
      connectedHubs: 'Amahabhu axhunyiwe:',
      featured: 'Amakhono agqanyisiwe',
      landingHint:
        'Sesha ihabhu ukuze uphequlule amakhono ongawafaka avela ohlwini olusemthethweni, ku-GitHub nasemithonjeni yomphakathi.',
      noResults: 'Awekho amakhono afanayo atholakele kuhabhu.',
      resultCount: (count, ms) => `${count} imiphumela${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Isikhathi siphelile: ${sources}`,
      installed: 'Kufakiwe',
      install: 'Faka',
      installing: 'Iyafaka...',
      uninstall: 'Khipha',
      findings: count => `${count} okutholakele${count === 1 ? '' : 's'}`,
      installStarted: name => `Ifaka i-${name}...`,
      uninstallStarted: name => `Ikhipha i-${name}...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `Amasethi amathuluzi angu-${enabled}/${total} avuliwe`,
    configureToolset: label => `Lungisa u ${label}`,
    toggleToolset: label => `Shintsha i-toolset ka ${label}`,
    appliesToNewSessions: name => `${name} isebenza ezikhathini ezintsha.`,
    failedToUpdate: name => `Kwehlulekile ukubuyekeza u ${name}`,
    sortAlpha: '–',
    bulkUpdated: count => `Kubuyekezwe ${count} ${count === 1 ? 'item' : 'items'} kumaseshini amasha.`,
    usageCount: count => `kusetshenziswe ${count}×`,
    emptyNoneFound: noun => `Akukho ${noun} etholakala`,
    emptyNothingMatches: query => `Akukho okufanayo no “${query}”.`,
    emptyNoneAvailable: noun => `Akukho ${noun} etholakala okwamanje.`,
    skillArchivedTitle: 'Ikhono lifakwe kungobo yomlando',
    skillArchivedMessage: 'Lingabuyiselwa ngomyalo othi openamer curator restore.',
    tabPlugins: 'Ama-plugin',
    searchPlugins: 'Funa ama-plugin...',
    pluginsCount: n => `${n} izithasiselo`,
    pluginsEmptyTitle: 'Awatholakali ama-plugin',
    pluginsEmptyDesc:
      'Faka elilodwa kusuka ku-Git repository ngenhla — ama-plugin e-agent ahlala engasebenzi size kuvezwe.',
    pluginsNoMatch: 'Alikho i-plugin ehambisana nalokhu kufunwa',
    pluginsLoadFailed: 'Kukwazekile ukuloda ama-plugin',
    pluginsInstall: 'Faka',
    pluginsInstallOk: name => `I-plugin "${name}" ifakiwe`,
    pluginsInstallFailed: 'Ukufaka kwephuthe',
    pluginsInstallPlaceholder: 'umnikazi/repo noma https://github.com/umnikazi/repo',
    pluginsRescan: 'Phinda uhlole',
    pluginsRescanFailed: 'Kuphuthelwe ukuphinda uhlole',
    pluginsStatusDisabled: 'idisayizwe',
    pluginsStatusEnabled: 'ivunyelwe',
    pluginsSearchFailed: 'Ukufuna ku-GitHub kwephuthe',
    pluginsDiscoverAction: query => `Funa "${query}" ku-GitHub`,
    pluginsDiscoverResults: (n, query) => `${n} amarepositori anethegi ye-openamer-plugin okwe "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Alukho lutho ku-GitHub mayelana ne "${query}" — ukufuna kuthola kuphela ama-repository anesihloko esithi openamer-plugin, futhi ukufuna ku-GitHub okungavumeleki kunomkhawulo. Faka umnikazi/repo onembile ngenhla.`,
    pluginsStatusInactive: 'ayisebenzi',
    pluginsToggleFailed: 'Kukwazekile ukushintsha isimo se-plugin'
  },
  sidebar: {
    groupAriaUngrouped: 'Hlonta izifonywa ngezigaba zokusebenza',
    showProjects: 'Bonisa iziprojekthi',
    showSessions: 'Bonisa izifonywa',
    groupTitleGrouped: 'Khipha izifonywa kuqembu',
    groupTitleUngrouped: 'Hlonta ngezigaba zokusebenza',
    allPinned: 'Konke okhona lapha kukotshiwe. Ukhomphe ukhathumela ukuze kubonakale kokufinyeziwe.',
    shiftClickHint: 'Chofoza nokushift ukhathumela ukuze kukotshiwe',
    noWorkspace: 'Akukho indawo yokusebenza',
    noProject: 'Akukho iprojekthi',
    projectEmpty: 'Alikho izifonywa yetu',
    noSessions: 'Alikho izifonywa yetu',
    projects: {
      sectionLabel: 'Iziprojekthi',
      newButton: 'Iprojekthi entsha',
      createTitle: 'Iprojekthi entsha',
      createDesc: 'Yiba igama lendawo yokusebenza bese wengeza ifayela elinye noma ngaphezulu.',
      renameTitle: 'Qamba iprojekthi futhi',
      addFolderTitle: 'Ngiza ifayela',
      namePlaceholder: 'isb. Skunkworks',
      foldersLabel: 'Izifayela',
      ideaLabel: 'Umqondo',
      ideaPlaceholder: 'Ubani le projekthi ngabe? (is saved to IDEA.md)',
      ideaGenerate: 'Dala umqondo',
      ideaGenerating: 'Iyakha…',
      ideaShuffle: 'Hleleka izihaka',
      noFolders: 'Akukho ifayela eyengeziwe yetu.',
      addFolder: 'Ngiza ifayela',
      primaryBadge: 'kephemini',
      removeFolder: 'Susa',
      create: 'Dala',
      menu: 'Izinyathelo zeprojekthi',
      menuRename: 'Qamba futhi',
      menuAppearance: 'Ukubukeka',
      noColor: 'Akukho umbala',
      menuAddFolder: 'Ngiza ifayela',
      menuSetActive: 'Seta isisebeni',
      menuDelete: 'Susa',
      reveal: 'Bonisa efayelini',
      copyPath: 'Kopisha indlela',
      removeFromSidebar: 'Hlaba kuse-sidebar',
      createFailed: 'Okwephumele ukudala iprojekthi',
      staleBackend:
        'Shintsha i-backend kaOpenAmer ukuze abhale izinhlelo — iphrothi yakho iphutha kakhulu kun ohlawulwayo lenkampani yesekhaya (Settings → Updates → Backend).',
      deleteConfirm:
        'Lokhu ususa uhlelo olwalashiwiswa kuOpenAmer. Iifile, i-git repos, ne-worktrees azizothatha zingathinteki.',
      startWork: 'Worktree entsha',
      newWorktreeTitle: 'Worktree entsha',
      newWorktreeDesc: 'Biza ibane ngalolu hlobo womhlaba omusha.',
      branchPlaceholder: 'Isibonelo. my-feature',
      baseBranchPlaceholder: 'Cebisa ibane…',
      baseBranchNone: 'Ayikho mabane okutholakala',
      startWorkFailed: 'Ayikwazanga ukudala umhlaba omusha',
      convertBranch: 'Tshintsha ibane…',
      convertBranchTitle: 'Tshintsha ibane',
      convertBranchDesc: 'Buka imabane eqashishwe, okokwenza umhlaba omusha wenzelwe ibane elinethonya.',
      convertBranchPlaceholder: 'Cebisa ibane…',
      convertBranchInstead: 'Tshintsha ibane elikhona',
      branchOpenExisting: 'Kuvula',
      branchSwitchHome: 'Shintsha ekhaya',
      branchCreateWorktree: 'Umsebenzi omusha',
      branchesLoading: 'Kulakha izinduli…',
      noBranches: 'Akukho mazinduli afikile',
      removeWorktree: 'Susa umsebenzi',
      removeWorktreeFailed: 'Akukwazile ukususa umsebenzi (inguquko engaxhaphiwe?)',
      removeWorktreeConfirm:
        'Susa eli eGit (ususa iindawo yomsebenzi; ibanga selizodwa), okanye ushide elayina kusiteji futhi ulinde umsebenzi eDiskini.',
      removeWorktreeDirty:
        'Lo msebenzi unguquko engaxhaphiwe. Yima ukususa ilo (ayishiya leyo inguquko), okanye ushide elayina futhi ulinde kulo diskini.',
      forceRemove: 'Yima ususa',
      back: 'Izinhlelo zonke',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Vula ${label}`,
      reorder: label => `Hlela kabusha ${label}`,
      toggle: label => `Shintsha izikhathi ze ${label}`
    },
    nav: {
      'new-session': 'Iseshi entsha',
      skills: 'Amandla',
      messaging: 'Ukuxoxisana',
      artifacts: 'Izimpahla'
    },
    searchAria: 'Cebisa izeshi',
    searchPlaceholder: 'Cebisa izeshi…',
    clearSearch: 'Cacisa ukucebisa',
    results: 'Imiphumela',
    pinned: 'Nweba',
    sessions: 'Izeshi',
    cronJobs: 'Imisebenzi ye-Cron',
    groupAriaGrouped: 'Bonisa izeshi njengoluhlu olulodwa',
    loading: 'Kulakha…',
    loadMore: 'Loda enye',
    row: {
      pin: 'Qopha',
      unpin: 'Akhawule',
      copyId: 'Kopisha ID',
      export: 'Rakhipha',
      branchFrom: 'Ibhanga',
      rename: 'Shintsha igama',
      archive: 'Khipha',
      newWindow: 'Iwindo entsha',
      hideTabBar: 'Fihla ibara letab',
      openInNewTab: 'Kuvula enye letab',
      openInSplit: 'Kuvula ngesahluko',
      copyIdFailed: 'Akukwazile ukokopya ID seshi',
      sessionActions: 'Imisebenzi yeseshi',
      sessionRunning: 'Isesi sigalakala',
      needsInput: 'Sidinga ukungena kwakho',
      waitingForAnswer: 'Kulinda impendulo yakho',
      finishedUnread: 'Phelile — engifundayo',
      backgroundRunning: 'Umsebenzi obala sigalakala',
      renamed: 'Yashintshile igama',
      renameFailed: 'Yahona ukushintsha igama',
      renameTitle: 'Shintsha igama leseshi',
      renameDesc: 'Nika lesi khata igama elikhumbuleke. Ake ungagcini ukugcina.',
      untitledPlaceholder: 'Isesi esingenagama',
      ageNow: 'manje',
      actionsFor: title => `Izenzo ze ${title}`,
      handoffOrigin: platform => `Idluliselwe ngu ${platform}`,
      ownedByProfile: profile => `Iphrofayela: ${profile}`,
      untitledChat: id => `Xoxa ${id}`,
      ageDay: 'izinsuku',
      ageHour: 'amahora',
      ageMin: 'imizuzu'
    },
    dateDivider: {
      today: 'Ngaphambilini',
      yesterday: 'Lanatshona',
      thisWeek: 'Ngaphambilini',
      lastWeek: 'Isivivinyo esedlule',
      thisMonth: 'Ngaphambilini'
    },
    noMatch: query => `Azikho izikhathi ezihambisana no “${query}”.`,
    newSessionIn: label => `Isikhathi esisha ku ${label}`,
    showMoreIn: (count, label) => `Khombisa okunye ${count} ku ${label}`,
    loadCount: step => `Landa okunye ${step}`
  },
  cron: {
    failedSave: 'Kush failed ukonga umsebenzi we-cron',
    editTitle: 'Hlola umsebenzi we-cron',
    createTitle: 'Umsebenzi we-cron omusha',
    editDesc: 'Lungisa isikhathi, isicelo noma indawo yokwenza. Izinguquko zisebenza ngesikhathi esilandelayo.',
    createDesc:
      'Hlela isicelo esizokwenzwa ngokuzenzekelayo. Sebenzisa i-cron syntax noma isisho esifana ne-„every 15 minutes“.',
    nameLabel: 'Igama',
    namePlaceholder: 'Izingcubo zasekuseni',
    promptLabel: 'Isicelo',
    promptPlaceholder: 'Finyeza izixhumi zami ezifundwayo ze-Slack futhi ungithumele i-imeyili ephezulu ezintathu...',
    frequencyLabel: 'Ukuv_freq',
    deliverLabel: 'Yethula ku',
    deliverNeedsHomeChannel: 'seta ishanela yehome kuqala',
    modelLabel: 'I-Model',
    modelDefault: 'Okujwayelekile (i-Model yomhlaba wonke)',
    customScheduleLabel: 'Isikhathi esichanekile',
    customPlaceholder: '0 9 * * * noma ngezinsuku zokusebenza ngo-9am',
    customHint: 'I-Cron expression, noma izisho ezifana ne-„every hour“ noma „weekdays at 9am“.',
    optional: 'Kuphakela',
    promptRequired: 'Isicelo siyadingeka.',
    promptScheduleRequired: 'Isicelo nesikhathi ziyadingeka.',
    scheduleRequired: 'Isikhathi siyadingeka.',
    scriptOnlyEditHint: 'Umsebenzi weskripthi kuphela (akukho umyalezo we-AI). I-ID yomsebenzi:',
    saveChanges: 'Gcina izinguquko',
    createAction: 'Dala i-cron',
    tabs: {
      jobs: 'Imisebenzi',
      blueprints: 'I-Blueprints'
    },
    blueprints: {
      tab: 'I-Blueprints',
      startFrom: 'Qala kusuka',
      custom: 'Eyakhe ngokwezidingo',
      subtitle: 'Izenzokelelo ezilungiselwe',
      dialogDesc: 'Faka imininingwane bese uhlele.',
      scheduleIt: 'Hlela isikhathi',
      scheduling: 'Iyahlela...',
      scheduled: 'I-Blueprint ihlelwe isikhathi',
      loading: 'I-Blueprints iyadaywa...',
      failedLoad: 'Kush failed ukutshelela i-Blueprints',
      emptyTitle: 'Akwana i-Blueprints',
      emptyDesc: 'Akwana i-Blueprints zokenzokelelo kule backend.'
    },
    close: 'Vala cron',
    title: 'Imisebenzi yeshedywe',
    search: 'Cinga imisebenzi yeshedywe...',
    loading: 'Kulaywa imisebenzi yeshedywe...',
    states: {
      enabled: 'esebenzile',
      scheduled: 'sheshedywe',
      running: 'iphinyayo',
      paused: 'kuqashwa',
      disabled: 'ngokuthotshaniswa',
      error: 'inamanga',
      completed: 'kacile'
    },
    noRuns: 'Akukho ukwenza okwaphele',
    manage: 'Lawula',
    showRuns: 'Bonisa imizekelo yokwenza',
    hideRuns: 'Fihla imizekelo yokwenza',
    runHistory: 'Isizinda sezinkwala zokwenza',
    actionsTitle: 'Izenzo ze-cron',
    resume: 'Qhubeka ne-cron',
    pause: 'Ncisha ne-cron',
    resumeTitle: 'Qhubeka',
    pauseTitle: 'Ncisha',
    triggerNow: 'Vusa manje',
    edit: 'Hlela ne-cron',
    deleteTitle: 'Fusa umsebenzi we-cron?',
    deleteDescPrefix: 'Oku kuzoyisa',
    deleteDescSuffix: 'permanently. Isebe lizokugwema ukwenza ngokushesha.',
    deleting: 'Kususa...',
    resumed: 'I-cron liqhubekile',
    paused: 'I-cron licisha',
    triggered: 'I-cron ivezile',
    deleted: 'I-cron icishwe',
    created: 'I-cron yakhiwe',
    updated: 'I-cron uphelewe',
    failedLoad: 'Ayikwazanga ukukela imisebenzi ye-cron',
    failedUpdate: 'Ayikwazanga ukushintsha umsebenzi we-cron',
    failedTrigger: 'Ayikwazanga ukuvusa umsebenzi we-cron',
    failedDelete: 'Ayikwazanga ukufusa umsebenzi we-cron',
    deliveryLabels: {
      local: 'Lona yile ndonga',
      email: 'Imeyile',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Rendusini',
      weekdays: 'Izivakashi',
      weekly: 'Isimana',
      monthly: 'Inyanga',
      hourly: 'Umkhathi',
      'every-15-minutes': 'Ngemizuzwane emi-15',
      custom: 'Okukhethwe'
    },
    scheduleHints: {
      daily: 'Ngosuku ngo-9:00 AM',
      weekdays: 'uLwesibini no... at 9:00 AM',
      weekly: 'uLwesibini ngo-9:00 AM',
      monthly: 'Inyanga yokuqala ngo-9:00 AM',
      hourly: 'Kumkhakheni womkhathi',
      'every-15-minutes': 'Ngemizuzwane emi-15',
      custom: 'Isakhiwe se-Cron noma ulimi olula'
    },
    days: {
      '0': 'uMvulo',
      '1': 'uLwesibini',
      '2': 'uLwesithathu',
      '3': 'uMgqibelo',
      '4': 'uLupini',
      '5': 'uMgqibelo',
      '6': 'uMgqibelo',
      '7': 'uMvulo'
    },
    topOfHour: 'Kumkhakheni womkhathi',
    newCron: 'Entu yesikhoro',
    emptyDescNew:
      'Hlela isikhuthazo ukusakaza ngesakhiwo se-Cron. `OpenAmer` izosakaza futhi izinikele imiphumela kumgomo oyikhethile.',
    emptyDescSearch: 'Zama imibuzo ebhangele.',
    emptyTitleNew: 'Akukho misebenzi yeshedywe okhona.',
    emptyTitleSearch: 'Akukho okufanayo.',
    last: 'Okokugcina:',
    next: 'Okuzayo:',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `usuku ${value}`,
    everyDayAt: time => `Zonke izinsuku ngo ${time}`,
    weekdaysAt: time => `Ngezinsuku zokusebenza ngo ${time}`,
    everyDayOfWeekAt: (day, time) => `Njalo ${day} ngo ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Njalo ngenyanga ngosuku ${dayOfMonth} ngo ${time}`,
    everyHourAt: minute => `Njalo ngehora ngo :${minute}`,
    actionsFor: title => `Izenzo ze ${title}`,
    runOk: 'Kulungile',
    runFailed: 'Kwehlulekile'
  },
  artifacts: {
    search: 'Cwaninga izinto...',
    refresh: 'Buyekeza izinto',
    zero: '0',
    colTitleLink: 'Igama lesiXhumanisi',
    colTitleFile: 'Igama',
    colTitleDefault: 'Isihloko / Igama',
    colLocationLink: 'URL',
    colLocationFile: 'Indlela',
    colLocationDefault: 'Indawo',
    colSession: 'Iseshi',
    kindImage: 'Isithombe',
    kindFile: 'Ifayile',
    kindLink: 'Isixhumanisi',
    chat: 'Ingxoxo',
    copyUrl: 'Kopiya URL',
    copyPath: 'Kopiya indlela',
    refreshing: 'Kubusha imininingwane',
    indexing: 'Kubeka amanani ezindaweni ezintsha zeseshini',
    tabAll: 'Yonke',
    tabImages: 'Izithombe',
    tabFiles: 'Imifayezo',
    tabLinks: 'Iilinki',
    noArtifactsTitle: 'Akukho imininingwane eyakutholakala',
    noArtifactsDesc: 'Imifanekiso ehlanganisiwe nemiphumela yefayezo izobonakala lapha njengeseshini ezenza izinto.',
    failedLoad: 'Imininingwane ayikwazanga ukukela',
    openFailed: 'Ukufinyelela kwakunyezekile',
    itemsImage: 'izithombe',
    itemsLink: 'iilinki',
    itemsFile: 'imifayezo',
    itemsGeneric: 'izinto',
    rangeOf: (start, end, total) => `${start}-${end} kokungu-${total}`,
    goToPage: (itemLabel, page) => `Ya ku ${itemLabel} ikhasi ${page}`
  },
  composer: {
    transcribingDictation: 'Kuthayela ukulamulo',
    voiceDictation: 'Isiteshiso somculo',
    speakReplies: 'Funda izimpendulo zokukhuluma',
    stopSpeakingReplies: 'Yeka ukufunda izimpendulo zokukhuluma',
    lookupLoading: 'Kuhlola…',
    lookupNoMatches: 'Akukho okufanayo.',
    lookupTry: 'Zama',
    lookupOr: 'noma',
    commonCommands: 'Imiyalo evamile',
    hotkeys: 'Izinqindi zokufinyeza',
    helpFooter: 'uyavula iphaneli ephelele · uycindisa nge-backspace',
    commandDescs: {
      '/help': 'uhlu oluyisethozwini lwemiyalo neziqindi zokufinyeza',
      '/clear': 'qala iseshini elisha',
      '/resume': 'qhubeka iseshini esedlule',
      '/details': 'lawula inqondo yezingoko zokusebenza',
      '/copy': 'kopisha ukukhethi noma impendulo yakugcina yomncedisi',
      '/quit': 'phuma ku-OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'izinyathelo zokusebenzisa amafayela, amafolda, ama-URL, i-git',
      'composer.slash': 'iphaneli yemiyalo ye-slash',
      'composer.help': 'leli nsiza lokusebenzisa ngokushesha (siza ukususa)',
      'composer.sendNewline': 'thumela · Shift+Enter ukuze ube nomgqa',
      'composer.sendQueued': 'thumela isinyathelo esilandelayo esilindile',
      'keybinds.openPanel': 'zonke izinqindi zokufinyeza ezikhundleni',
      'composer.cancel': 'vala ipopover · khansela ukusebenza',
      'composer.history': 'phendula ipopover / umlando'
    },
    attachUrlTitle: 'Faka i-URL',
    attachUrlDesc: 'I-OpenAmer izotaka ikhasi bese iyifaka njengemveliso yalesi sinyathelo.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Faka i-URL ephelele, isibonelo',
    attach: 'Faka',
    attachmentOnly: 'Isinyathelo esinezinyathelo zokuxhunikwa kuphela',
    emptyTurn: 'Isinyathelo esingenalutho',
    editingInComposer: 'Kuhlelelwa ku-composer',
    editingQueuedInComposer: 'Kuhlelelwa isinyathelo esilindile ku-composer',
    queueEdit: 'Hlela',
    queueSendNext: 'Okulandelayo',
    queueSend: 'Thumela',
    queueDelete: 'Susa',
    queueResume: 'Qhubeka',
    queueResumeTip: 'Kumiswe nge-Stop — qhubeka ukuthumela izinyathelo ezilindile',
    message: 'Imiyalezo',
    placeholderStarting: 'Iqala ukusebenzisa OpenAmer...',
    placeholderReconnecting: 'Uhlanganyela ku OpenAmer…',
    placeholderFollowUp: 'Thumela incazelo yesibuyela',
    startVoice: 'Qala ingxoxo yezwi',
    queueMessage: 'Dibanisa imiyalezo',
    steer: 'Yhuma isenzo esikhona',
    stop: 'Qeda',
    send: 'Thumela',
    speaking: 'Ukukhuluma',
    transcribing: 'Ukuchaza',
    thinking: 'Ukucabanga',
    muted: 'Isongelwe',
    listening: 'Ukulalela',
    muteMic: 'Sondele imikhrofoni',
    unmuteMic: 'Qhubeka imikhrofoni',
    stopListening: 'Qeda ukulalela bese uthumela',
    stopShort: 'Qeda',
    endConversation: 'Qeda ingxoxo yezwi',
    endShort: 'Qeda',
    stopDictation: 'Qeda ukugcizelela',
    queueStuckTitle: 'Imiyalezo ecwile ayethunyelwanga',
    queueStuckBody:
      'Isigaba esewile sasayithola ukuthumela. Sakhona esekelwe yiqinisekiso — zama ukuthumela kwasekufile.',
    previewUnavailable: 'Isibonelo asikho',
    dictating: 'Ukugcizelela',
    preparingAudio: 'Ukulungiselela umsindo',
    speakingResponse: 'Ukukhuluma impendulo',
    readingAloud: 'Ukufunda ngamazwi',
    themeSuggestions: 'Izifiso zethimu lesikrini',
    noMatchingThemes: 'Akukho izifiso ezifanayo.',
    themeTryPre: 'Zama',
    themeTryPost: '.',
    attachLabel: 'Manyanisa',
    files: 'Imifulethi…',
    folder: 'I-Ordner…',
    images: 'Imifanekiso…',
    pasteImage: 'Nqopha imfanekiso',
    promptSnippets: 'Izinkulumo…',
    tipPre: 'Iseluleko: ubhale \\n',
    tipPost: 'ukusebenzisa amaphepha ngaphakathi.',
    snippetsTitle: 'Izinkulumo…',
    snippetsDesc: 'Khetha isicelo sokuqala ukuyishiyela kumgqugquzeli.',
    dropFiles: 'Shiyela amaphepha ukuyifaka.',
    dropSession: 'Shiyela ukuveza lo chat.',
    snippets: {
      codeReview: {
        label: 'Ukubuyekeza umthetho',
        description: 'Qinisekisa isenzo esisemvelweni esalesi, izigaba ezingezinhle, kanye nemilayeli ekhonjiswayo.',
        text: 'Ngicela ubuyekeze lesi ukuze uthole amabhubesi, ukuguquguquka, kanye nemilayeli ekhonjiswayo.'
      },
      implementationPlan: {
        label: 'Uhlelo lwezimpande',
        description: 'Bhala uhlelo lobuciko ngaphambi kokushintsha umthetho ukuze i-diff ibe ikhulile.',
        text: 'Ngicela wenze uhlelo oluncane lwezimpande ngaphambi kokushintsha umthetho.'
      },
      explainThis: {
        label: 'Chaza lesi',
        description: 'Gcina indlela umthetho okukhethwe asetshe ngayo futhi unyathelo kwiifayili ezibalulekile.',
        text: 'Ngicela chazele indlela lesi isebenza futhi ngimkhombe kwiifayili ezibalulekile.'
      }
    },
    wakingProfile: profile => `Kuphaphama ${profile}…`,
    newSessionPlaceholders: [
      'Sakha ini?',
      'Nikeza OpenAmer umsebenzi',
      'Yini esemqondweni wakho?',
      'Chaza okudingayo',
      'Sizobhekana nani?',
      'Buza noma yini',
      'Qala ngomgomo'
    ],
    followUpPlaceholders: [
      'Thumela isilandelelo',
      'Yengeza imininingwane',
      'Lungisa isicelo',
      'Yini elandelayo?',
      'Qhubeka nokuhamba',
      'Kuqhubekisele phambili',
      'Lungisa noma uqhubeke'
    ],
    queued: count => `${count} Kufakwe kulayini`,
    queuedPaused: count => `${count} Kufakwe kulayini — kumisiwe okwesikhashana`,
    attachments: count => `${count} okunamathiselwe${count === 1 ? '' : 's'}`,
    previewLabel: label => `Buka kuqala ${label}`,
    couldNotPreview: label => `Ayikwazanga ukubuka kuqala ${label}`,
    removeAttachment: label => `Susa ${label}`,
    url: 'URL…',
    promptLab: {
      title: 'Ithabo lezibizo',
      description: 'Sesha, bheka ngokwesihloko, noma gcina izibizo zakho.',
      searchPlaceholder: 'Thola izibizo',
      saved: 'Izibizo ezigciniswe',
      savedEmpty: 'Akukho izibizo ezigciniswe okwamanje',
      topicsTitle: 'Izihloko',
      showLess: 'Bonisa kancane',
      showMore: 'Bonisa okwengeziwe',
      filterAll: 'Zonke',
      filterCore: 'OpenAmer',
      filterOwn: 'Ezami',
      empty: 'Akukho isibizo esithelayo',
      emptyHint: 'Khetha esinye isihloko noma uhlazye usesho.',
      newPrompt: 'Isibizo esisha',
      newPromptTitle: 'Ikheli',
      newPromptBody: 'Umbhalo wesiбizo ongahamba [izikhundla]',
      savePrompt: 'Gcina isibizo',
      cancelPrompt: 'Khansela',
      bookmark: 'Beka isibizo uphawu lokubuka',
      unsavePrompt: 'Susa uphawu lokubuka',
      removePrompt: 'Susa isibizo',
      suggestedByCore: 'Kuhloshuwe ngu-OpenAmer',
      createdByYou: 'Kudalwe nguwe',
      insertHint: 'ukuchofa isibizo kukufaka esichibini lokubhala',
      topics: {
        analyze: 'Hlahlaza',
        ask: 'Buza',
        assist: 'Siza',
        followUp: 'Landelela',
        code: 'Khodi',
        create: 'Yakha',
        edit: 'Hlela',
        learn: 'Funda',
        optimize: 'Yenza ngcono',
        personalize: 'Yenza ngokwezifiso',
        prepare: 'Lungisa',
        troubleshoot: 'Susa izinkinga'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Qhathanisa ukuhlaziywa kwe-AI nokuhlaziywa ngesandla nge-[purpose]: amandla, izindawo ezingenamkhawulo, nomsebenzi ophumelela kangcono.',
          title: 'Qhathanisa i-AI nokuhlaziywa ngesandla'
        },
        'compare-options': {
          body: 'Bhala izinzuzo nezinkinga ze-[Option A] ne-[Option B] ku-[project] ngokufanayo, bese ucebisa eyodwa kanye nesizathu.',
          title: 'Bheka izinketho A noB'
        },
        'compare-history': {
          body: 'Qhathanisa ukuthi [projects or approaches] zisebenze kanjani ngaphezu kwe-[time range] bese uthola izifundo ezisasebenza.',
          title: 'Qhathanisa ukusebenza kwangaphambilini'
        },
        'summarize-differences': {
          body: 'Bhala umehluko omkhulu phakathi kwe-[tool 1] ne-[tool 2] ku-[use case] etafuleni: amandla, intengo, umzamo, ubungozi.',
          title: 'Bhala umehluko wamathuluzi'
        },
        'root-cause': {
          body: 'Hlaziya i-[symptom] bese uhlukanisa isizathu esiyinhloko nesiphumela esiphambili. Ngamunye wemibono, chaza ukuhlola okungayinqanda.',
          title: 'Hlukanisa isizathu nesiphawu'
        },
        'measure-claim': {
          body: 'Isimangalo sami sithi [claim]. Chaza isilinganiso esiqondile esizokhombisa noma sibe yinqaba, bese siyisebenzisa futhi ubike inombolo.',
          title: 'Guqula isimangalo sibe isilinganiso'
        },
        'clarify-scope': {
          body: 'Ngaphambi kokusebenzisa [task], ngibuza imibuzo emihlanu engaba nomthelela omkhulu ekwakhiweni.',
          title: 'Chaza ngaphambi kokwakha'
        },
        'challenge-assumptions': {
          body: 'Bhala zonke izinto le planu ehlangabezelayo nga-[area]. Marka ukuthi zikuphi ezisetshenzisiwe futhi zikuphi amakhipo.',
          title: 'Khombisa izinto ezifihliwe'
        },
        'whats-missing': {
          body: 'Yini ekhona lapha kuthi [goal] iphothulile? Name izinsikazo ezinkathini, izivivinyo, amadokumenti nokusingatha kweziphazamiso ngokwahlukana.',
          title: 'Yini ekusadinga'
        },
        'decision-record': {
          body: 'Bhala isiqondiso esifushane sokunquma nge-[decision]: isimo, izinketho ezconsidered, ukhetho, imiphumela, nokuthi yini engathiphula.',
          title: 'Bhala isiqondiso sokunquma'
        },
        'second-opinion': {
          body: 'Yiba umhloleli ongathembi nge-[plan or code]. Ubani lapho ungathetha ukuthi lophukile kuqala, futhi yini engaba yisivikelo esisho kakhulu nokho?',
          title: 'Thola ukuncoma olwesibili'
        },
        'plan-my-day': {
          body: 'Hlela umsebenzi ovulekile walapho project ngokwezimpumela, bese ukhetha izinto ezintathu engingenza namuhla, kanye nesizathu sokuba yedwa.',
          title: 'Hlela usuku lwami'
        },
        'summarize-thread': {
          body: 'Finyeza lencingo: izinqumo ezenziwe, imibuzo evulekile, nokuthi kuzokwenzeka nini. Ungaphansi kwamagama angu-150.',
          title: 'Finyeza le ngxoxo'
        },
        'draft-reply': {
          body: 'Drafa impendulo ye-[message] ngendlela yami: fushane, iqiniso, ngaphandle kokugxila. Name into eyisodwa engisadinga kubo.',
          title: 'Drafa impendulo'
        },
        checklist: {
          body: 'Guqula i-[goal] ibe uhlu olulandelayo olunezinyathelo zokuqinisekisa ngokwesinye, ukuze into yonke ingamakazwa njengokuphelile ngaphandle kobungqinazi.',
          title: 'Guqula lokhu ibe uhlu'
        },
        'meeting-notes': {
          body: 'Guqula lezi zimemo zibe izinto ezisebenzayo ezinomphathi nesinyathelo esilandelayo, bese uluhlu lokuthi yini okusengaziqondisile.',
          title: 'Zimemo zibe izinto ezisebenzayo'
        },
        'resume-work': {
          body: 'Funda isimo sangempela salapho project bese ungazisa ukuthi lapho simiswe khona, yini eqinisekisiwe, nesinyathelo esisodwa esilandelayo.',
          title: 'Qhubeka lapho simiswe khona'
        },
        'find-open-todos': {
          body: 'Sesha lapho project nge-TODO, i-FIXME nezindlela zekhodi ezingaphelele, bese uzibeka ngokwezinkinga uma zishiywa.',
          title: 'Thola izinto ezisengakapheli'
        },
        'recap-session': {
          body: 'Bunganisa iseshini lokugcina nge-[topic]: yini eshintshile emlondweni, yini kuphela eyathulwe, nokuthi yini esadinga ukunqinisekiswa.',
          title: 'Bunganisa iseshini lokugcina'
        },
        'catch-up-changes': {
          body: 'Ngikhombise okushintshile kule repo kusukela nge-[date or commit], bese uhlaba izinguquko zokuziphatha ezahlukene nokubhalwa kabusha nokulungiswa kwefomathi.',
          title: 'Beka uphinde izinguquko'
        },
        'restore-context': {
          body: 'Phakamisa ulwazi lwangemva lomsebenzi [task] kusuka kurepositoriyo namazimiso: ukwenza kwayo, ukuhlolwa kwayo, nokuthi ngubani ngokuvamile iphuke.',
          title: 'Beka uphinde ulwazi lwangemva'
        },
        'code-review': {
          body: 'Hlaziyo lwezinguquko zamanje ukuze ubone ukwehla, amaphethweni okukhethile aphuthelweyo kanye nezivivinyo eziphothweyo. Bika izinto owatholakalayo ngokwezinto eziphuthelayo, kanye nefayili nomugqa.',
          title: 'Ukubuka ikhowa'
        },
        'implementation-plan': {
          body: 'Bhala uhlelo oluphinde lwekuqalwa ngaphambi kokuthinta ikhowa: amafayili, uhlelo lwezinguquko, ubungozi, nokuthi ngayiphi indlela isinyathelo ngasinye siqinisekiswa.',
          title: 'Uhlelo lwekuqalwa'
        },
        'explain-this': {
          body: 'Chaza ukuthi lokhu kusebenza kanji futhi ungifise emafayilini abalulekile: indawo yokungena, ukuhamba kwedatha, nenxalenye engabonakali.',
          title: 'Chaza lokhu ikhowa'
        },
        'write-tests': {
          body: 'Bhala izivivinyo ezingekho kule shintsha, kanye nesinye esiphelayo ngaphambi kwesilungiso. Zisebenzise futhi ubonise umphumela.',
          title: 'Bhala izivivinyo eziphothweyo'
        },
        'find-bug': {
          body: 'Thola ukuthi kungani [symptom] kwenzeka. Yenza ukugqila esisodwa ngesikhathi esisodwa, uqinise noma uqabule ngokulinganisa, bese uyashintsha ikhowa.',
          title: 'Thola isiphazamiso'
        },
        'tighten-diff': {
          body: 'Nciphisa lesi shintsha ibe yona encinci eganqa isinkinga. Bhala lokho ozokushiya ngaphandle kanye nesizathu.',
          title: 'Gcina umehluko omncinci'
        },
        'scaffold-feature': {
          body: 'Sakha [feature] kusukela ekuqaleni kuya ekupheleni: imodeli yedatha, indawo yokungena, izivivinyo namadokumenti. Saba amafayili owenza wonke.',
          title: 'Sakha isici'
        },
        'write-readme': {
          body: 'Bhala i-README yaleprojekthi: ukwenza kwayo, indlela yokuyisebenzisa, indlela yokuhlola ukuthi isebenza, namakhethini abaziwayo.',
          title: 'Bhala i-README'
        },
        'api-endpoint': {
          body: 'Faka isiphetho se-[resource]: indlela, ukuhlola, amacases empilazo kanye nesivivinyo ngecasing ngalinye. Landela izindlela ezikhona.',
          title: 'Faka isiphetho'
        },
        'ui-component': {
          body: 'Yakha [component] kusetsenzisa izakhe ezikhona: izimo zokulayisha, ezizekile, zamaphutha nezagcwele, kanye nokufinyezwa ngekhibhodi.',
          title: 'Yakha isakhi se-UI'
        },
        'sample-data': {
          body: 'Yenza idatha yesampuli enyanzelayo ye-[entity]: imigqa engu-20 ebonisa amaphethweni okukhethile okufanele i-UI ibhekane ngawo.',
          title: 'Yenza idatha yesampuli'
        },
        'rename-across': {
          body: 'Shintsha [old name] ube [new name] kuwo wonke amaphuzu asetshenziswa, kuhlanganise neziqu, imibhalo kanye ne-config. Bonisa uhlu ngaphambi kokuhlela.',
          title: 'Shintsha kuwo wonke umthombo'
        },
        'extract-function': {
          body: 'Thola [block] kube umsebenzi ogama elibizwa ngawo kanye ne-test. Gcina ukuziphatha okufanayo futhi uchaze kungani igama lihlala lihlaza.',
          title: 'Thola umsebenzi'
        },
        'migrate-api': {
          body: 'Shintsha [call site] ku-[new API]. Bhala umehluko wonke wokuziphatha bese uyakhipha ngokuqinisekisa nge-test.',
          title: 'Shintsha ku-API entsha'
        },
        'update-deps': {
          body: 'Buyekeza [dependency] ku-version entsha efanelekile, sebenzisa ukuhlola, bese ubika ukuthi yini eyahluleka kanye ne-diff eyayilungisa.',
          title: 'Buyekeza izidingo'
        },
        'format-pass': {
          body: 'Sebenzisa i-formatter ku-[path] njengokuhlela kwahlukile ukuze ushintsho lwesikhathi esizayo lufundeke. Bonisa ukuthi i-diff iyifomethi kuphela.',
          title: 'Ukusebenza kuphela kwe-formatter'
        },
        'tour-codebase': {
          body: 'Nginikeze uhambo lokufunda kwale codebase: amafayela amahlanu achaza kakhulu, ngendlela efanele, ngomusho owodwa ngamunye.',
          title: 'Hamba nge-codebase'
        },
        'teach-concept': {
          body: 'Fundisa [concept] kusukela kulokho engikuzazi mayelana ne-[related thing], nge-udaba olunzima kanye nethuba elilodwa.',
          title: 'Fundisa umqondo'
        },
        'trace-dataflow': {
          body: 'Bheka [value] kusuka lapho ingena khona kuhlelo kuya lapho igcinwa khona futhi igcinwe. Gama yonke inqola ngefayela nomsebenzi.',
          title: 'Bheka ukuhamba kwedatha'
        },
        'quiz-me': {
          body: 'Beka i-quiz ng [topic] ngezimpendulo ezinhlanu ezinzima, bese uchaze ezengiyiphuthelwe.',
          title: 'Beka i-quiz'
        },
        'reading-list': {
          body: 'Nginikeze uhlu lokufunda olufushane ng [topic]: imithombo eyinhloko kuqala, ngalinye ukuthi liyaphendula ini futhi liyaphuthelwa ini.',
          title: 'Hlela uhlu lokufunda'
        },
        'profile-hotpath': {
          body: 'Bheka [path or function] bese ubiza izindleko ezintathu eziphezulu ngenombolo. Ungashintshi lutho kuze kube sekubuyekezweni.',
          title: 'Bheka indlela ephezulu'
        },
        'reduce-tokens': {
          body: 'Sika izindleko ze-token ye-[prompt or request] ngengahla ngaphandle kokulahlekelwa izingxenye eziguqula impendulo. Bonisa ngaphambi nangemva.',
          title: 'Nciphisa izindleko ze-token'
        },
        'cache-plan': {
          body: 'Dizayina i-cache ye-[call]: ikhi, ukungasebenzi, ubungozi bokuguga kanye ne-test echaza ukuthi ukufunda okugugile akukwazi ukwenzeka.',
          title: 'Faka isikhumbuli'
        },
        'query-tuning': {
          body: 'Yenza [query] isheshaye ngokushesha futhi ubonise uhlelo ngaphambi nangemva. Uma uhlelo lungashintshi, kusho futhi uma.',
          title: 'Lungisa umbuzo'
        },
        'bundle-size': {
          body: 'Chaza okwenza [bundle] kukhule ngokwengeza [size] futhi ukhiphe ngaphandle kokutshintsha ukusebenza. Fakaza umehluko wosayizi.',
          title: 'Ncinca i-bundle'
        },
        'set-tone': {
          body: 'Kusukela manje phendula nge-[tone, e.g. blunt and short]. Gcine ikhowodi nezibhalo zokuzibophezela ngesiNgisi.',
          title: 'Seta ithoni'
        },
        'set-format': {
          body: 'Phendula ngempendulo kuqala, bese unikeza imigqa emithathu ngokwedaba. Akukho intshayelo, akukho isifinyezo ekupheleni.',
          title: 'Seta ifomathethi yempendulo'
        },
        'define-boundaries': {
          body: 'Khumbula lezi mithetho yale phrojekthi: njalo [do this], ngaphandle [do that]. Zisebenzise ngaphandle kokubuza futhi.',
          title: 'Chaza okumele okungabi'
        },
        'remember-context': {
          body: 'Gcina lokhu njengolwazi oluqhubekayo: [fact]. Yisebenzise esikhathini esizayo ngaphandle kokubuza.',
          title: 'Khumbula lo mcontext'
        },
        'explain-my-style': {
          body: 'Funda imilayezo yami yamanje futhi chaza indlela engisebenza ngayo ngamaphuzu amafive, bese ungazi ukuthi ngingamutshintsha kanjani ukuze ilungane.',
          title: 'Funda indlela yami'
        },
        'release-checklist': {
          body: 'Bhala uhlu lokuhlola lokukhululwa kwe-[version]: okuhlolwayo, okusithunywayo, okumemezwayo, nesikhuthazi sokubuya emuva.',
          title: 'Uhlu lokuhlola lokukhululwa'
        },
        'migration-plan': {
          body: 'Bhala uhlelo lokufudukela lwe-[change]: ukulandelana kwamanyathelo, okusebenza kabili ngokuphephe, nendlela yokuhlola isigaba ngesigaba.',
          title: 'Uhlelo lokufudukela'
        },
        'test-plan': {
          body: 'Bhala uhlelo lokuhlola lwe-[feature]: amacases abalulekile, uhlolo olulodwa ngalunye, nokuthi yikuphi obungabhala kuqala.',
          title: 'Uhlelo lokuhlola'
        },
        'risk-register': {
          body: 'Lishisa ubungozi be-[plan] ngokwethuba lokwenzeka, umthelela nesigaba esihamba sokuqala esibiza kakhulu sokuthi ngasinye.',
          title: 'Ubhuku lobungozi'
        },
        'rollback-plan': {
          body: 'Bhala uhlelo lokubuya emuva lwe-[change]: amanyathelo oqelelayo abuyisa emuva, idinga okumele ilungiswe, nendlela yokufakaza ukuthi ukubuya emuva kwasebenza.',
          title: 'Uhlelo lokubuya emuva'
        },
        'debug-repro': {
          body: 'Yakha isibonelo esincane sokukhiqiza kabusha [bug] futhi ubonise sisehluleka. Akukho kulungiswa ngaphambi kokuba isibonelo sithembeke.',
          title: 'Yakha isibonelo sokukhiqiza kabusha'
        },
        'read-stacktrace': {
          body: 'Funda lo mkhondo wesitaki, shono ifremu yokuqala engelithu, futhi usho ukuthi ikhodi yayisesimweni sini ngaleso sikhathi.',
          title: 'Funda umkhondo wesitaki'
        },
        'flaky-test': {
          body: 'Thola ukuthi kungani [test] ingathembekile: ingabe isikhathi, isimo esabiwe noma imvelo? Bika ubufakazi, bese ulungisa imbangela.',
          title: 'Lawula ukuhlolwa okungathembekile'
        },
        'env-diff': {
          body: 'Qhathanisa imvelo lapho [thing] isebenza khona naleyo lapho yehluleka khona: izinguqulo, izindlela, iziguquguqukayo zemvelo, izimvume.',
          title: 'Qhathanisa izimvelo'
        },
        'recover-state': {
          body: 'Lesi simo siphukile: [symptom]. Thola ukuthi yini isaqinile, yenza ikhophi yayo yokugcina, bese ulungisa ngesinyathelo esisodwa esiqinisekisekayo ngesikhathi.',
          title: 'Buyisela isimo esiphukile'
        }
      }
    }
  },
  modelPicker: {
    loadFailed: 'Akwazi uku-loada imizeko',
    noAuthenticatedProviders: 'Abahlinzi abagondiwe.',
    proNeedsSubscription: 'Imizeko ye-Pro idinga ukubhalisa kakhulu OpenAmer.',
    free: 'Mahhala',
    freeTier: 'Izinga lemahhala',
    priceTitle: 'Inani lemali loku-input/output ngamagama ayiwunidi wonke',
    wasPrice: 'wayeba',
    title: 'Shintsha imodeli',
    current: 'Yamanje:',
    unknown: '(ayaziwa)',
    search: 'Hlobisa izikhungo namamodeli...',
    noModels: 'Akukho modeli okutholakala.',
    addProvider: 'Thuza isikhungo',
    pro: 'I-Pro'
  },
  modelVisibility: {
    title: 'Imizeko',
    search: 'Sesha imizeko',
    noAuthenticatedProviders: 'Abahlinzi abagondiwe.',
    addProvider: 'Yezisa ummnikezi…'
  },
  shell: {
    windowControls: 'Izilawuli zefasitela',
    paneControls: 'Izilawuli zephaneli',
    appControls: 'Izilawuli zohlaka',
    modelMenu: {
      search: 'Sesha imizeko',
      noModels: 'Akukho imizeko eyatholakalayo',
      editModels: 'Hlela imizeko…',
      refreshModels: 'Buyisela imizeko',
      fast: 'Khawuleza'
    },
    modelOptions: {
      noOptions: 'Akukho zinketho zemodeli ethile',
      options: 'Izinketho',
      thinking: 'Yicinga',
      fast: 'Khawuleza',
      effort: 'Amandla',
      minimal: 'Okuncane',
      low: 'Phansi',
      medium: 'Maphakathi',
      high: 'Kakhulu',
      xhigh: 'Okwedwa kakhulu',
      max: 'Okwedwa',
      ultra: 'Phezu kakhulu',
      updateFailed: 'Ukubuthwa kwenketho yemodeli kulehlulekile',
      fastFailed: 'Ukubuthwa kwemodi esheshayo kulehlulekile'
    },
    gatewayMenu: {
      gateway: 'Isango',
      connected: 'Ixhunyiwe',
      connecting: 'Ixhunyana',
      offline: 'Ngaphandle kwe-inthanethi',
      inferenceReady: 'Isiqondiso silungile',
      inferenceNotReady: 'Isiqondiso asilungile',
      checkingInference: 'Nokuhlolwa',
      disconnected: 'Ayaxhumene',
      openSystem: 'Vula ipaneli lesesimanje',
      recentActivity: 'Izingenzo zasendulo',
      viewAllLogs: 'Bona zonke izinhlelo →',
      messagingPlatforms: 'Izinhlelo zokuxhumana',
      connection: label => `Uxhumano: ${label}`
    },
    approvalMode: {
      title: 'Imizwa yokwamukela',
      manual: 'Ngokwenza ngesandla',
      manualDescription: 'Buza ngaphambi kokwenza izenzo eziyimfuneko yokwamukela',
      smart: 'Ihlakaniphile',
      smartDescription: 'Hlola izenzo ngokwayo bese buza uma kubalulekile',
      off: 'Isiphetho',
      offDescription: 'Hlala ngaphandle kokubuza imvume',
      ariaLabel: mode => `Imodi yokugunyaza: ${mode}`
    },
    statusbar: {
      unknown: 'Ayaziwa',
      restart: 'Qala kabusha',
      update: 'Shintsha',
      updateInProgress: 'Ukushintsha kuyahola',
      closeCommandCenter: 'Vala iNkundla Yezikhala',
      openCommandCenter: 'Vula iNkundla Yezikhala',
      showTerminal: 'Bonisa i-terminal',
      hideTerminal: 'Fihla i-terminal',
      gateway: 'Iphoyinti',
      gatewayReady: 'Ilungile',
      gatewayNeedsSetup: 'Idinga ukusetha',
      gatewayChecking: 'Ukuhlolwa',
      gatewayConnecting: 'Ukuxhuma',
      gatewayOffline: 'Akunakwenzeka',
      gatewayRestarting: 'Kuphagaina…',
      gatewayTitle: 'OpenAmer isimo sephoyinti sokuthola imininingwane',
      agents: 'Izilwane',
      closeAgents: 'Vala izilwane',
      openAgents: 'Vula izilwane',
      openCron: 'Vula imisebenzi ye-Cron',
      webhooks: 'Izixhumanisi Zeweb',
      openWebhooks: 'Vula izixhumanisi zeweb',
      starmap: 'Iqhudelwano le-Inkumbulo',
      openStarmap: 'Vula iqhudelwano le-inkumbulo',
      turnRunning: 'Iyahamba',
      currentTurnElapsed: 'Isikhathi sangempela sihlele',
      contextUsage: 'Ukusetshenziswa kwencazelo',
      contextUsagePanel: {
        categories: {
          conversation: 'Ingxoxo',
          memory: 'Inkumbulo',
          rules: 'Imithetho',
          skills: 'Izinhlobo',
          subagent_definitions: 'Izimfuno Zegebengu Ezincane',
          system_prompt: 'Isikhalo seNkampani',
          tool_definitions: 'Izimfuno Zezinsiza',
          mcp: 'MCP'
        },
        empty: 'Akukho datha lencazelo yokwazileyo',
        loading: 'Ukulodwa kuyavela…',
        title: 'Ukusetshenziswa kwencazelo',
        percentFull: percent => `Kugcwele ngo-${percent}%`,
        tokenSummary: (used, max) => `Amathokheni angu-${used} / ${max}`
      },
      openContextUsage: 'Vula ukusetshenziswa kwencazelo',
      session: 'Isikhathi',
      runtimeSessionElapsed: 'Isikhathi sokusebenza sephele',
      yoloOn:
        'YOLO on — ukuthumela ngesiqu iziphathimandla eziyinonya. Qalela ukuyeka. Shift+click iyitshisa ngokweni.',
      yoloOff: 'YOLO off — qalela ukuthumela ngesiqu iziphathimandla eziyinonya. Shift+click iyitshisa ngokweni.',
      modelNone: 'Ayikho',
      noModel: 'Ayikho imodeli',
      switchModel: 'Shintsha imodeli',
      openModelPicker: 'Vula umkhandlu wemodeli',
      modelPinned: 'Ipinned wena; izingxoxo ezintsha zisebenzisa lokhu kunekhasini yeminye.',
      commitsBehind: (count, branch) =>
        `Isalele emuva ngokugcinwa kwezinguquko okungu-${count}${count === 1 ? '' : 's'} ku-${branch}`,
      desktopVersion: version => `OpenAmer Yedeskithophu inguqulo ${version}`,
      backendVersion: version => `Isistimu engemuva inguqulo ${version}`,
      clientLabel: version => `Iklayenti inguqulo ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Okukude: ${host}`,
      connectionCloud: host => `Ifu: ${host}`,
      connectionCloudTooltip: host => `Ixhunywe ku-OpenAmer Yefu ku-${host} · chofoza ukuze uphathe`,
      connectionSshTooltip: host => `Ixhunywe nge-SSH ku-${host} · chofoza ukuze uphathe`,
      connectionRemoteTooltip: host => `Ixhunywe kusistimu engemuva ekude ${host} · chofoza ukuze uphathe`,
      backendLabel: version => `Isistimu engemuva inguqulo ${version}`,
      commit: sha => `ukuzibophezela ${sha}`,
      branch: branch => `igatsha ${branch}`,
      subagents: count => `${count} umenzeli ongaphansi${count === 1 ? '' : 's'}`,
      failed: count => `${count} yehlulekile`,
      running: count => `${count} iyasebenza`,
      cron: 'Isihleli semisebenzi',
      modelTitle: (provider, model) => `Imodeli · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  starmap: {
    shareTitle: 'Ukunakathwa / ukudlulisa umgwaqo',
    sharePlaceholder: 'Ngodlulisa inomboli yomgwaqo…',
    copy: 'Kopisha inomboli yomgwaqo',
    copied: 'Kopishile!',
    importMap: 'Thumela umgwaqo',
    importBtn: 'Loda',
    importEmpty: 'Ngodlulisa inomboli yomgwaqo uku loda yona.',
    importedBadge: 'umgwaqo odalelwe',
    resetToMine: 'Buyela emgwaqweni wami',
    title: 'Iphrofayili Elolawulwa',
    close: 'Vala iraphojo yomthwalo',
    refresh: 'Kusha',
    memory: 'Umthwalo',
    filterAll: 'Konke',
    filterUsed: 'Isetshenziswe',
    filterLearned: 'Akaze',
    viewGraph: 'Iraphojo',
    loadFailed: 'Akukwazi ukulodwa iraphojo yomthwalo',
    loading: 'Kulodwa...',
    emptyTitle: 'Akukho okakaze yize',
    emptyDesc: 'Njengoba iOpenAmer iakha izayelana namqondo wakho umsebenzi, bayavela lapha.',
    share: 'Wabelana nomhlaba',
    shareHint:
      'Kopiya ikhowe uku wabelana nomhlaba, okokwenza naye ukulodwa. Iphakethe umhlaba kuphela, hhayi umthwalo wakho noma isiqephu seyayelana.',
    subtitle: (nodes, clusters) => `Amakhono angu-${nodes} ezigabeni ezingu-${clusters}`,
    importSuccess: nodes => `Kulayishwe imephu ene-${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Vala izinsiza',
    title: 'Mthenga wokuqala',
    subtitle: 'Izenzo zezigebengu zokulawula isigaba samanje.',
    emptyTitle: 'Akukho zigebengu zokulawula',
    emptyDesc: 'Lapho isigaba sidala umsebenzi, izigebengu zizodlulisa izimpumelelo zazo lapha.',
    running: 'Iyasebenza',
    failed: 'Yahluleka',
    done: 'Yenzeke',
    streaming: 'Iyadlulisa',
    files: 'Imifayezo',
    ageNow: 'manje',
    moreFiles: count => `+${count} amanye amafayela`,
    delegation: index => `Ukudluliselwa komsebenzi ${index}`,
    workers: count => `Izisebenzi ezingu-${count}`,
    workersActive: count => `Ezingu-${count} ezisebenzayo`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} kuyasebenza`,
    failedCount: count => `${count} kuhlulekile`,
    toolsCount: count => `Amathuluzi angu-${count}`,
    filesCount: count => `Amafayela angu-${count}`,
    updatedAgo: age => `ivuselelwe ${age}`,
    ageSeconds: seconds => `Emizuzwaneni engu-${seconds} edlule`,
    ageMinutes: minutes => `Emizuzwini engu-${minutes} edlule`,
    ageHours: hours => `Emahoreni angu-${hours} edlule`,
    ageDays: days => `Ezinsukwini ezingu-${days} ezedlule`,
    durationSeconds: seconds => `Imizuzwana engu-${seconds}`,
    durationMinutes: (minutes, seconds) => `Imizuzu engu-${minutes} nemizuzwana engu-${seconds}`,
    tokens: value => `Amathokheni angu-${value}`
  },
  commandCenter: {
    close: 'Vala isikhungo sehlelo',
    paletteTitle: 'Isethulo sehlelo',
    back: 'Buyela',
    searchPlaceholder: 'Cinga izigcawu, izibuka, nezenzo',
    goTo: 'Iye',
    goToSession: 'Iye esigcawini',
    branches: 'Izigaba',
    commands: 'Imiyalelo',
    commandCenter: 'Isikhungo sehlelo',
    appearance: 'Isithunzi',
    settings: 'Izimo',
    changeTheme: 'Shintsha isithunzi',
    changeColorMode: 'Shintsha imizwa…',
    pets: {
      title: 'Izilwane',
      placeholder: 'Cinga izilwane…',
      loading: 'Kuleka i-petdex gallery…',
      error: 'Ayikwazi ukufinyelela i-petdex gallery.',
      staleBackend: 'Buyekeza uOpenAmer ukuze use izilwane — i-backend isandisiwe lesi nhlangano.',
      empty: 'Akukho izilwane ezingamfunayo.',
      turnOff: 'Misa',
      turnOn: 'Vula',
      installed: 'Isungulwe',
      generatedTag: 'Kudalwe',
      adoptFailed: 'Ayikwazi ukukhetheka lelithwane.',
      toggleFailed: 'Ayikwazi ukushintsha lelithwane.',
      noneAvailable: 'Akukho izilwane — khetha elilodwa emuva.'
    },
    generatePet: {
      title: 'Dala ilwane',
      placeholder: 'Chaza ilwane ukuze udale…',
      promptHint: 'Bhala ichazwa, uphinde uche Enter ukuqalisa imibono emi-4.',
      readyHint: 'Che Enter ukuqalisa imibono emi-4 kusukela kwechazwa lakho.',
      generate: 'Dala',
      generating: 'Kudalwa…',
      retry: 'Susa',
      hatch: 'Kuvuna',
      spawning: 'Kuvakala…',
      hatching: 'Kuvunela ilwane yakho…',
      hatchingSub: 'Kumisa ukuphila kwalo…',
      hatched: 'Kuvunile!',
      hatchComposing: 'Kuletha ukuthambela…',
      hatchSaving: 'Ngiyakhona…',
      namePlaceholder: 'Bhala igama lelithwane lakho',
      staleBackend: 'Buyekeza i-OpenAmer ukuze udale izilwane.',
      backgroundHint: 'Unako ukutshisa loko — i-OpenAmer izokutshela xa isiphetho.',
      slowProviderHint: 'Lokho kungaba nezizolo eziningi',
      remix: 'Bhala kabusha',
      remixConfirmTitle: 'Uyabhala kabusha lo mbukiso?',
      remixConfirmBody: 'Lokhu kudala imibono entsha usebenzisa lelo njengomgwaqo wokuqala. Kungaba nezizolo eziningi.',
      genericError: 'Ukudalwa kwephutha — uzame kabusha noma khetha isikhombisa.',
      referenceImageTooLarge: 'Imithombe yobhekisela iyinkulu kakhulu. Lisebenzise enye ngaphansi kwe-16 MB.',
      referenceImageInvalid: 'Ayikwazi ukufunda lemithombe yobhekisela. Zama PNG, JPG, WebP, noma GIF.',
      adopt: 'Adopta',
      startOver: 'Qala kabusha',
      hatchRow: (_state, done, total) => `Kudweba ifreyimu ${done} kwe ${total}…`
    },
    installTheme: {
      title: 'Lungiselela thema…',
      pageTitle: 'Lungiselela thema',
      placeholder: 'Hlola i-VS Code Marketplace...',
      loading: 'Kukahlola i-Marketplace...',
      error: 'Ayikwazi ukufinyelela i-Marketplace.',
      empty: 'Akukho themas ezifanayo.',
      install: 'Lungiselela',
      installing: 'Kulungiswa...',
      installed: 'Isebenzile',
      installs: count => `Ukufakwa okungu-${count}`
    },
    settingsFields: 'Izilokishini zezigaba',
    mcpServers: 'Iziseva zase-MCP',
    archivedChats: 'Izingxoxo ezashiywe',
    sections: {
      maintenance: 'Ukulungiswa',
      sessions: 'Izikhathi',
      system: 'Ingxenye',
      usage: 'Ukusetshenziswa'
    },
    sectionDescriptions: {
      maintenance: 'Izinzuzo, izikhopho, i-curator, no data yokukhumbula',
      sessions: 'Casha nokulawula izikhathi',
      system: 'Isimo, izirupafu, neizenzo zesimanje',
      usage: 'Tokeni, inzuzo, neimikhuba ngesikhathi'
    },
    nav: {
      newChat: {
        title: 'Isikhathi esisha',
        detail: 'Qala isikhathi esisha'
      },
      settings: {
        title: 'Izilokishini',
        detail: 'Qondisa i-OpenAmer desktop'
      },
      skills: {
        title: 'Izimfanelo',
        detail: 'Amakhuba, izinsimbi, ne-MCP'
      },
      messaging: {
        title: 'Ukuxhumana',
        detail: 'Sethupha i-Telegram, i-Slack, i-Discord, nakwezinye'
      },
      artifacts: {
        title: 'Izimpawu',
        detail: 'Buka izimpawu zekuqalwa'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Ipelelo lesikhathi',
        detail: 'Casha, phinisa, nokulawula izikhathi'
      },
      system: {
        title: 'Ipelelo lesimanje',
        detail: 'Isimo se-Gateway, izirupafu, qala kabusha / buyekeza'
      },
      usage: {
        title: 'Ipelelo lesetshenziswa',
        detail: 'Tokeni, inzuzo, neimikhuba'
      }
    },
    providerNavigate: 'Hambisa',
    providerSessions: 'Izikhathi',
    refresh: 'Buyekeza',
    refreshing: 'Kuyabhukuda...',
    noResults: 'Akukho miphumela emifanele ena kutholakala.',
    pinSession: 'Phinisa isikhathi',
    unpinSession: 'Khawula isikhathi',
    exportSession: 'Ukuhambisa isikhathi',
    deleteSession: 'Fusa isikhathi',
    noSessions: 'Akukho izikhathi okokuqala.',
    gatewayRunning: 'Isixhumanisi sengxoxo sasebenza',
    gatewayStopped: 'Isixhumanisi sengxoxo sisakazwa',
    maintenance: {
      linkCopied: 'Ikhala liphathwe',
      curator: 'Umxhaso Wokhetho',
      curatorDesc: 'Ukubuyekeza emuva okhishwa izinhlelo zasezilandweni ezindala',
      curatorPaused: 'Kuqashwa',
      curatorActive: 'Isebenza',
      curatorDisabled: 'Ayikwazi',
      curatorNeverRan: 'Ayazange isebenze',
      pause: 'Qashisa',
      resume: 'Buyela',
      runNow: 'Sebenzisa manje',
      memoryData: 'Idatha yamakumbulo',
      memoryDataDesc: 'Iifil zamakumbulo ezungelwe ngasinye iseshini',
      builtinMemory: 'Ezulwini',
      memoryFile: 'Inkumbulo yedhola (MEMORY.md)',
      userFile: 'Iphrofayili yomuntu (USER.md)',
      empty: 'Lutho',
      resetMemory: 'Bhala kabusha inkumbulo',
      resetUser: 'Bhala kabusha iphrofayili',
      resetAll: 'Bhala kabusha konke',
      resetFailed: 'Ukubhala kabusha inkumbulo kwephulele',
      running: 'Isebenzisa...',
      viewLog: 'Ilog yezenzo',
      runOps: 'Izilolojwa',
      doctor: 'Qedwa umdokotela',
      doctorDesc: 'Yenza ukuhlolwa kwesithembiso, kumbikeji, nezikweletu',
      securityAudit: 'Ukuhlolwa kwesechesha',
      securityAuditDesc: 'Hamba i-kumbikeji nezikhilisi zokubheka izimo ezingezona ezisemthethweni',
      backup: 'Dala ukuphepha',
      backupDesc: 'Yiza i-kumbikeji, imizwa, izikhilisi, nezigcawu',
      debugShare: 'Ukuthekeleza ukubhekwa',
      debugShareDesc:
        'Uploada umbiko ovulewe neyemiloge, thola izilinkhi ekhanyiswayo (okhumbuliwa ngokwayo ngasekunene 6h)',
      debugShareRunning: 'Kulayithwa umbiko wokuhlolwa...',
      debugShareLinks: 'Izilinkhi zokuthekeleza',
      debugShareFailed: 'Ukuthekeleza ukubhekwa kuwephuzile',
      copyLink: 'Kopisha ilinkhi',
      curatorLastRun: when => `Sekugibele okugcina ${when}`,
      memoryProvider: name => `Umhlinzeki osebenzayo: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Sisuze ${target}? Lokhu akukwazi ukubuyiswa.`,
      resetDone: files => `Kusuliwe ${files}.`,
      actionStarted: name => `I-${name} iqalile — kulandelwa ilogi...`,
      actionFailed: name => `I-${name} yehlulekile ukuqala`
    },
    restartGateway: 'Shiyela i-Gateway',
    gatewayRestartFailed: 'Yahakwaswa ukuqashwa i-Gateway.',
    updateOpenAmer: 'Buyisela i-OpenAmer',
    actionRunning: 'kufanayo',
    actionDone: 'sekile',
    actionFailed: 'yahlulekile',
    actionStartedWaiting: 'Isenzo sethulile, sigxila ukulinda isimo...',
    loadingStatus: 'Kulayithwa isimo...',
    recentLogs: 'Imiloge emisha',
    noLogs: 'Akukho miloge okulayithwe okwagwagena.',
    statSessions: 'Izigcawu',
    statApiCalls: 'Izicelo ze-API',
    statTokens: 'Izitokhe z-ukungena/ukukhokha',
    statCost: 'Isiphumo esinganani',
    loadingUsage: 'Kulayithwa ukusetshenziswa...',
    retry: 'Zama futhi',
    dailyTokens: 'Izitokhe zomini',
    input: 'ukungena',
    output: 'ukukhokha',
    noDailyActivity: 'Akukho isenzo samini.',
    topModels: 'I-modeli ezikulu',
    noModelUsage: 'Akukho isetshenziswa samodeli okwagwagena.',
    topSkills: 'Izikhilisi ezikulu',
    noSkillActivity: 'Akukho isenzo sezikhilisi okwagwagena.',
    logFile: 'Ifulelo elimemori',
    logLevel: 'Ingalomu',
    logSearchPlaceholder: 'Hlavha imigqa yemiloge...',
    startInBranch: branch => `Inkhulumisano entsha ku ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Izikhathi ezisebenzayo ${count}`,
    days: count => `Izinsuku ezingu-${count}`,
    actualCost: cost => `eqondile ${cost}`,
    noUsage: period => `Alukho ukusetshenziswa kwezinsuku ${period} zokugcina.`,
    actions: count => `Izenzo ezingu-${count}`
  },
  messaging: {
    search: 'Cinga imiyalezo...',
    loading: 'Kulodwa imiphoyinti yemiyalezo...',
    loadFailed: 'Imiphoyinti yemiyalezo ayilodwanga',
    states: {
      connected: 'Ixhumene',
      connecting: 'Kuxhumanisa',
      disabled: 'Ayikwazi',
      fatal: 'Iphutha',
      gateway_stopped: 'Ikhungo lemiyalezo isanda',
      not_configured: 'Idinga ukusetha',
      pending_restart: 'Kubalulekile ukubuya',
      retrying: 'Ukuphindisela',
      startup_failed: 'Ukuqalwa kwephulekile'
    },
    unknown: 'Ayaziwa',
    hintPendingRestart: 'Bhala kabusha ikhungo esekuphimbeni lokushaya ukusetshenziswa lesi siphithiphithi.',
    hintGatewayStopped: 'Qala ikhungo esekuphimbeni lokushaya ukuxhumanisa.',
    credentialsSet: 'Izinsimbi zokungena zethulile',
    needsSetup: 'Idinga ukusetha',
    gatewayStopped: 'Ikhungo lemiyalezo isanda',
    getCredentials: 'Thola imininingwane yakho',
    openSetupGuide: 'Vula uhlelo lokusetha',
    required: 'Kuyadingeka',
    recommended: 'Kunokuhle',
    noTokenNeeded: 'Lo platform ayidingi token lapha. Sebenzisa uhlelo lokusetha okhona phezulu, bese uvulele lapha.',
    enabled: 'Ivelekile',
    disabled: 'Ayivumelani',
    unsavedChanges: 'Izinguquko ezingaqasithi',
    saving: 'Ugcina...',
    saveChanges: 'Gcina izinguquko',
    saved: 'Igcinwe',
    replaceValue: 'Ithelele leyo',
    openDocs: 'Vula imibhalo',
    restartToApply: 'Lolu dhezu selivela ngemva kokuvula umgudu.',
    restartToReconnect: 'Imininingwane entsha selivela ngemva kokuvula umgudu.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token yomsuka',
        help: 'Dala umsuka use @BotFather, bese upaste ilayisi elinikeziwe.',
        placeholder: 'Uphele token yomsuka weTelegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Imidlalo eyamvumelana yeTelegram',
        help: 'Kunokuhle. Imidlalo yezinhlamvu ehlukene ngokwe-comma ezivela ku@userinfobot. Ngaphandle kwalokho, yiqoqo lo mqondishwa onke angakwazi ukumsakela umsuka wakho.'
      },
      TELEGRAM_PROXY: {
        label: 'URL yeProxy',
        help: 'Kuphela imininingwane lapho Telegram iciswe.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token yomsuka',
        help: 'Dala uhlobo lomsebenzi kuDiscord Developer Portal, wedela umsuka, bese upaste ilayisi labo.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Imidlalo eyamvumelana yeDiscord',
        help: 'Kunokuhle. Imidlalo yezinhlamvu yeDiscord ehlukene ngokwe-comma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Indlela yokuphendula',
        help: 'Okokuqala, konke, okuphazamiseka.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Vumela zonke iDiscord abasebenzisi',
        help: 'Kwezinhlelweni kuphela. Uma kuyasebenza, yiqoqo onke angakwazi ukumsakela umsuka wakho.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID yomkhakha wokuqala',
        help: 'Ingxenye lapho umsuka usatshela imiyalezo ephambili (impawu yecron, imingcumbi).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Igama lomkhakha wokuqala',
        help: 'Igama elibonisiwe lomkhakha wokuqala emilogini nempawu yesimo.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Vumela zonke iMessage abasebenzisi',
        help: 'Uma kuyasebenza, diphazamise uhlelo lokuvumela iBlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Vumela zonke iMattermost abasebenzisi'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Ingxenye yasekhaya'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Vumela zonke iQQ abasebenzisi'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Ingxenye yasekhaya yeQQ',
        help: 'Isigaba noma i-group esekelwe ukudlulisa kwe-cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Igama lekhomu yaseQQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Ufake we-Slack we-bot',
        help: 'Sebenzisa ufake we-bot usuka eOAuth & Permissions ngemva kokwamkela i-Slack app.',
        placeholder: 'Bamba ufake we-Slack we-bot'
      },
      SLACK_APP_TOKEN: {
        label: 'Ufake we-Slack we-app',
        help: 'Sebenzisa ufake we-app elidingiwe ukuze use i-Socket Mode.',
        placeholder: 'Bamba ufake we-Slack we-app'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Amakhomba omayelana nomsebenzisi we-Slack egewabhikithiwe',
        help: 'Inyomiso. Amakhomba omayelana nomsebenzisi we-Slack emayelana nemikhawulo.'
      },
      MATTERMOST_URL: {
        label: 'Isibhedlela sangayini',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Ufake we-bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Amakhomba omayelana nomsebenzisi egewabhikithiwe',
        help: 'Inyomiso. Amakhomba omayelana nomsebenzisi weMattermost emayelana nemikhawulo.'
      },
      MATRIX_HOMESERVER: {
        label: 'Isibhedlela sangakamisa sangayini',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Ufake lokuqashwa'
      },
      MATRIX_USER_ID: {
        label: 'Amakhomba omayelana nomsebenzisi we-bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Amakhomba omayelana nomsebenzisi we-Matrix egewabhikithiwe',
        help: 'Inyomiso. Amakhomba omayelana nomsebenzisi emayelana ne-@user:server'
      },
      SIGNAL_HTTP_URL: {
        label: 'Isibhedlela sangakhamisa sangayini',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Isiyibhedlela sangakhamisa esisebenzayo sangakhamisa REST'
      },
      SIGNAL_ACCOUNT: {
        label: 'Inombolo yephoyinti',
        help: 'Inombolo ayewakhiwe ngebhedlela yesignal-cli yakho'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Amakhomba omayelana nomsebenzisi we-Signal egewabhikithiwe',
        help: 'Inyomiso. Izimpawu ze-Signal emayelana nemikhawulo.'
      },
      WHATSAPP_ENABLED: {
        label: 'Ngiphume iphakethe weWhatsApp',
        help: 'Lungiselela ngokombonakalo womhlahlandlela wesibili. Musa ukugcina ngaphandle uma unalo lokho ufuna.'
      },
      WHATSAPP_MODE: {
        label: 'Imodi yephakethe'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Amakhomba omayelana nomsebenzisi weWhatsApp egewabhikithiwe',
        help: 'Inyomiso. Imidakhomba yephoyinti noma izimpawu zeWhatsApp emayelana nemikhawulo.'
      }
    },
    advanced: count => `Okuthuthukile (${count})`,
    clearField: key => `Sula ${key}`,
    enableAria: name => `Vula ${name}`,
    disableAria: name => `Vala ${name}`,
    platformEnabled: name => `${name} inikwe amandla`,
    platformDisabled: name => `${name} ikhutshaziwe`,
    setupSaved: name => `Ukusethwa kwe-${name} kulondoloziwe`,
    keyCleared: key => `${key} isuliwe`,
    setupUpdated: name => `Ukusethwa kwe-${name} kubuyekeziwe.`,
    failedUpdate: name => `Kuhlulekile ukuvuselela ${name}`,
    failedSave: name => `Kuhlulekile ukugcina ${name}`,
    failedClear: key => `Kuhlulekile ukusula ${key}`,
    platformIntro: {}
  },
  webhooks: {
    disabledBody:
      'I-webhooks ziyuhlelo owodwa lokuxhumana. Vavula lapha ukuze uzibike imilayezo ye-HTML encwadini; izikhonkwane zasekhaya zidingwa kuphela uma isawoti idluliselwa ku-Telegram, Discord, Slack, okanye omunye indlela.',
    enable: 'Vula i-webhooks',
    enabling: 'Kuvulwa...',
    enableRow: 'Vula',
    disableRow: 'Misa',
    delete: 'Fula',
    deleting: 'Kufulwa...',
    deleted: 'I-webhook ishuywe',
    deleteTitle: 'Fula i-webhook',
    deleteDescPrefix: 'Oku uzomkhohlwa ngokuphelele',
    deleteDescSuffix: '. Oku akubuyiselwa.',
    newSubscription: 'Isawoti entsha',
    restarting: 'Indlela yokuxhumana iyabuyisa...',
    restartNeeded: 'I-webhooks zivulekile, kodwa indlela yokuxhumana isafuna ukuphela ukuze umsulwa angaphakathi.',
    restartGateway: 'Buyisela indlela yokuxhumana',
    restartingGateway: 'Indlela yokuxhumana iyabuyisa...',
    enabledRestarting: 'I-webhooks zivulekile; indlela yokuxhumana iyabuyisa...',
    all: '(konke)',
    deliverOnly: 'Yithumela kuphela',
    createdTitle: 'Isawoti yadala',
    createdSecretHint: 'Kopia igama elivikelekile manje — sikhulunywa kuphela ngempela.',
    webhookUrl: 'I-URL ye-webhook',
    secretOnce: 'Imfihlo (sikhulunywa kuphela)',
    done: 'Qedile',
    fieldName: 'Igama',
    fieldNamePlaceholder: 'Isibonelo github-push',
    fieldDescription: 'Chaza',
    fieldDescriptionPlaceholder: 'Yintini le-webhook isebenza kanjani (ephawulayo)',
    fieldEvents: 'Imicimbi',
    fieldEventsPlaceholder: 'Hlukaniswayo, bambezele elinye ukuze ubonke',
    fieldSkills: 'Amakhono',
    fieldSkillsPlaceholder: 'Izinhlobo zokusebenza zhlukaniswayo (ephawulayo)',
    fieldDeliver: 'Yithumela ku',
    fieldDeliverOnly: 'Yithumela isicwangciso kuphela',
    fieldPrompt: 'Isikhalo',
    fieldPromptPlaceholder: 'Imiyalelo yenkundla lapho le-webhook isebenzeka (ephawulayo)',
    nameRequired: 'Igama lidingekayo',
    create: 'Dala',
    creating: 'Kudala...',
    created: 'Kavulwe',
    copy: 'Kopiya',
    deliverOptions: {
      log: 'Ilog',
      email: 'Iimeeli',
      github_comment: 'Igcomenti yeGitHub',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    search: 'Funa iziphakethe ze-web...',
    loading: 'Kulethwa iziphakethe ze-web...',
    loadFailed: 'Iziphakethe ze-web zekwentekile ukulaywa.',
    hint: 'Usuzathu lwe-subscription hot-reload ngemva kokuthi umsulwa ukhale usemsebenzini. Izinhlelo eziyikhiyiwe ziphika izenzakalo ezifika.',
    empty: 'Akukho izinhlelo zokulandisa ze-web okwakusewona.',
    disabledTitle: 'Umsulwa we-web wawushiywe',
    subscriptions: (count: number) => `Izinkundla zokubhalisa (${count})`,
    enabled: (name: string) => `Kuvuliwe: "${name}"`,
    disabled: (name: string) => `Kuvaliwe: "${name}"`,
    deleteFailed: (name: string) => `Kuhlulekile ukusula "${name}"`,
    toggleFailed: (name: string) => `Kuhlulekile ukuvuselela "${name}"`,
    restartFailed: (detail: string) => `Ukuqala kabusha kwe-Gateway kuhlulekile${detail}`,
    createFailed: (detail: string) => `Kuhlulekile ukudala: ${detail}`
  },
  profiles: {
    close: 'Vala izitayile',
    nameHint: 'Izinhlamvu zobala, amadigita, izinhlanzi, kanye nezibalo. Kumele iqale nezinhlhamvu noma idigita.',
    title: 'Izitayile',
    search: 'Sesha izitayile...',
    loading: 'Kulekisa izitayile...',
    newProfile: 'Isayini entsha',
    allProfiles: 'Zonke izitayile',
    showAllProfiles: 'Bonisa zonke izitayile',
    manageProfiles: 'Lawula izitayile…',
    color: 'Umbala…',
    autoColor: 'Okwenza ngokwayo',
    noProfiles: 'Akukho izitayile okokuqala.',
    selectPrompt: 'Khetha isayini ukuze ubone imininingwane yakhe.',
    refresh: 'Kusha izitayile',
    refreshing: 'Kushwa izitayile',
    default: 'Okwenziwa ngqo',
    defaultBadge: 'Okwenziwa ngqo',
    rename: 'Yashintsha',
    renameMenu: 'Yashintsha…',
    editSoul: 'Hlela SOUL.md…',
    copySetup: 'Kopiya isethulo',
    copying: 'Kopiya...',
    modelLabel: 'I-model',
    skillsLabel: 'Amakhono',
    notSet: 'Ayikho',
    soulDesc: 'Isikhulumi senkulumo kanye nemiyalelo ye persona ebakhiwe kulesi sayini.',
    soulOptional: 'Okungawuzuzwa',
    soulPlaceholderCloned: 'Ikhokhele',
    soulPlaceholderEmpty: 'Luphu',
    unsavedChanges: 'Izinguquko ezingakabikho',
    loadingSoul: 'Kulekisa SOUL.md...',
    emptySoul: 'SOUL.md aluphu — qala ukukhiqiza persona...',
    saving: 'Ukugcina...',
    saveSoul: 'Gcina SOUL.md',
    deleteTitle: 'Cima iprofayile?',
    deleteDescPrefix: 'Kuzocima lokhu',
    deleteDescMid: 'futhi akhohlise yona',
    deleteDescSuffix: 'iyalo. Lokhu akukwazi ukubuyiselwa.',
    deleting: 'Ukucima...',
    createDesc: 'Iprofayile zimele OpenAmer izimo: konfighesheni okuhlukile, amakhono, kanye noSOUL.md.',
    nameLabel: 'Igama',
    cloneFrom: 'Kopiywa kusukela',
    cloneFromNone: 'Cha (okhona)',
    cloneFromDesc: 'Ikhopi konfighesheni, amakhono, kanye noSOUL.md kusukela kweprofayile okhethwe.',
    cloneFromDefault: 'Kopiywa kusukela kwumongo wendla',
    cloneFromDefaultDesc: 'Kopiy konfighesheni, amakhono, kanye noSOUL.md kusukela kumongo wakho wendla.',
    nameRequired: 'Igama liyidingwa.',
    creating: 'Kudala...',
    createAction: 'Dala iprofayile',
    renameTitle: 'Shintsha iprofayile',
    renameDescPrefix: 'Shintshwa kushintsha indawo yeprofayile kanye nezinhlelo zokwesekwa ezikho',
    renameDescSuffix: '.',
    newNameLabel: 'Igama elisha',
    renaming: 'Kushintshwa...',
    created: 'Iprofayile yadala',
    renamed: 'Iprofayile shintshwe',
    deleted: 'Iprofayile icimwe',
    setupCopied: 'Isixhumanisi sakuncishwa',
    soulSaved: 'SOUL.md usengakugcinwanga',
    failedLoad: 'Ukwehluleka ukulayela izprofayile',
    failedDelete: 'Ukwehluleka ukucima iprofayile',
    failedCopy: 'Ukwehluleka ukuncishwa isixhumanisi sezinsiza',
    failedLoadSoul: 'Ukwehluleka ukulayela SOUL.md',
    failedSaveSoul: 'Ukwehluleka ukugcina SOUL.md',
    failedCreate: 'Ukwehluleka ukudala iprofayile',
    failedRename: 'Ukwehluleka ukushintsha iprofayile',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Shintshela ku ${name}`,
    actionsFor: name => `Izenzo ze ${name}`,
    colorFor: name => `Umbala we ${name}`,
    setColor: color => `Beka umbala ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'imvelo',
    soulPlaceholder: mode => `Isigaba somyalezo / ubuntu lwale phrofayili.
Shiya isikhala ukuze ugcine i- ${mode} eyisisekelo.`,
    invalidName: hint => `Igama alilungile. ${hint}`
  },
  statusStack: {
    coding: {
      staged: 'Isigcawu',
      noChanges: 'Akukho ukushintshashintsha',
      notRepo: 'Ayisiyo uhlobo lwebakamu',
      noDiff: 'Akukho diff okukhoza',
      scopeUncommitted: 'Ayifakiwe',
      scopeBranch: 'Ibhodi',
      scopeLastTurn: 'Isigaba sakamuva',
      commit: 'Ayifakwe',
      commitAndPush: 'Ayifakwe & Ayihambisa',
      commitPlaceholder: 'Imiyalezo (⌘↵ ukufakwa)',
      generateCommitMessage: 'Dala imiyalezo yokufakwa',
      stopGenerating: 'Xosha ukudala',
      createPr: 'Dala i-PR',
      openPr: 'Vula i-PR',
      ghMissing: 'Installela GitHub CLI (gh) futhi uyisina ukuVula i-PRs',
      agentShip: 'Buza OpenAmer ukuthi uphele i-PR',
      agentShipPrompt:
        'Buyekeza izinguquko ezisemgxinini, iyifake ngemiyalezo yokufakwa eqondile, iyikhulise ibhodi, futhi uphele umyalezo wokuVula.',
      newBranch: 'Ibhodi entsha',
      worktrees: 'Amagumbi okusebenza',
      title: 'Umkhuba wokusebenza',
      noBranch: 'Akukho icala',
      detached: 'Engahlanganisi',
      clean: 'Khetheka',
      review: 'Ukubuyekeza',
      close: 'Vala',
      openChanges: 'Sopeni izinguquko',
      openFile: 'Sopeni ilefayili',
      stage: 'Bhala',
      unstage: 'Khulula',
      stageAll: 'Bhala konke',
      viewAsTree: 'Buka ngomunxa',
      viewAsList: 'Buka ngohlu',
      revert: 'Buyekeza',
      revertAll: 'Buyekeza konke',
      revertConfirm:
        'Yishiya izinguquko kule lele ilefayili futhi limbuyekele esimisweni sokubhalwe? Lokhu akusakwenzeka.',
      revertAllConfirm:
        'Yishiya zonke izinguquko futhi limbuyekele amaphepha esimisweni sokubhalwe? Lokhu akusakwenzeka.',
      changed: count => `${count} kushintshiwe`,
      ahead: count => `${count} phambili`,
      behind: count => `${count} emuva`,
      branchOffFrom: base => `Igatsha elisha elisuka ku-${base}`,
      switchTo: branch => `Shintshela ku-${branch}`,
      switchFailed: branch => `Ayikwazanga ukushintshela ku-${branch}`
    },
    agents: 'Izuzuthi',
    running: 'Isebenza',
    stop: 'Misa',
    dismiss: 'Phuma',
    background: count => `${count} Ingemuva`,
    subagents: count => `${count} I-ejenti engaphansi${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Imisebenzi ${done}/${total}`,
    exit: code => `phuma ${code}`
  },
  updates: {
    stages: {
      idle: 'Kuyakho ukulungiselela…',
      prepare: 'Kuyakho ukulungiselela…',
      fetch: 'Kuyathunyelwa…',
      pull: 'Ngi khona nje…',
      pydeps: 'Kuyaphela…',
      update: 'Kuyakhambisa OpenAmer…',
      rebuild: 'Kuyakheka kabusha iDesktop app…',
      restart: 'Kuyakhumbula OpenAmer…',
      done: 'Kuyaphela ukukhambisa',
      manual: 'Kuyakhambisa kwiTerminal yakho',
      guiSkew: 'Kukhambisa iDesktop app',
      error: 'Kuyahlala phansi ukukhambisa'
    },
    checking: 'Kuyakhunjulwa ukukhambisa…',
    checkFailedTitle: 'Ayikwazanga ukukhomba ukukhambisa',
    tryAgain: 'Zama futhi',
    notAvailableTitle: 'Ukukhambisa akukho okutholakala',
    unsupportedMessage: 'Le yingqophi yaseOpenAmer ayikwazi ukukhambisa yona kusukela kuleso siqu.',
    connectionRetry: 'Qaphela ukuxhumana wakho futhi uzame futhi.',
    latestBody: 'Usebenzisa uhlelo olutsha kakhulu.',
    latestBodyBackend: 'Ibackend isebenza uhlelo olutsha kakhulu.',
    allSetTitle: 'Usebenza ngokuphelele',
    availableTitle: 'Ingxenye entsha isekelwe',
    availableBody: 'Ingxenye entsha yesiOpenAmer isekelwe ukusetha',
    availableTitleBackend: 'Ingxenye entsha yesisibopho isekelwe',
    availableBodyBackend: 'Ingxenye entsha yesiOpenAmer isibopho esixhumanisi isekelwe ukusetha',
    availableBodyNoChangelog: 'Ingxenye entsha isekelwe. Imemo yoku-release ayikho yilesi sebenziso.',
    updateNow: 'Shintsha manje',
    maybeLater: 'Mhlawumbe kamuva',
    manualTitle: 'Shintsha usemagameni',
    manualBody: 'Wasithe ukusetha OpenAmer usemagameni, ngakho washintsha kuso nako. Uphelela lapha emagameni yakho:',
    manualPickedUp: 'OpenAmer izokwazi ukuthola ingxenye entsha xa usitshale.',
    guiSkewTitle: 'Shintsha i-app yesedesktop',
    guiSkewBody:
      'Isibopho sasheshwa, kodwa le pakethi yesedesktop ayishintshiwe. Shintsha noma chishele OpenAmer desktop app (your AppImage / .deb / .rpm) ukuze kufaneleke.',
    copy: 'Kopia',
    copied: 'Kopishwe',
    done: 'Kuphelile',
    applyingBody:
      'OpenAmer yashintsha izophuma eminye imfeni yaso futhi iyaziphinda OpenAmer ngokukhawuleza xa isiphele. Ngicela ungaziphinda OpenAmer wena ngesikhathi usushintsha.',
    applyingBodyBackend:
      'Isibopho esiphambili sasayela lesi shintsho futhi sisheshye. OpenAmer izobuyisela ukuxhumana ngokukhawuleza xa isibuyile.',
    applyingClose: 'Lolu wigcawu luzokafeka lapho usushintsha, de OpenAmer iyaziphinda yedwa.',
    errorTitle: 'Ishintsho ayiphelele',
    errorBody: 'Akhona okungahoya — akukho okulahlekelwe. Ungakwazi ukuzama futhi manje.',
    notNow: 'Cha manje',
    applyStatus: {
      preparing: 'Usushintsha isibopho…',
      pulling: 'Isibopho usushintshayo…',
      restarting: 'Isibopho lisheshya ukusakaza lesi shintsho…',
      notAvailable: 'Ishintsho alukho lesi sibopho.',
      failed: 'Ishintsho lesi sibopho siphithile.',
      noReturn: 'Isibopho akabuyanga emandleni. Ishintsho mhlawumbe ayiphelele — jonga umgudu wesibopho.'
    },
    appErrors: {
      updateLocked:
        'Ishintsho yahlukile: enye OpenAmer noma umsoco okhuluma OpenAmer ukubamba lesi sebenziso. Vala futhi uzame futhi.',
      updateFailed: 'Ishintsho ayiphelele. Akhona okungahoya — akukho okulahlekelwe. Ungakwazi ukuzama futhi manje.'
    },
    moreChanges: count => `+ Kufakwe nezinye izinguquko ezingu-${count}${count === 1 ? '' : 's'}.`
  },
  install: {
    stageStates: {
      pending: 'Elisele',
      running: 'Usuyena',
      succeeded: 'Kuphelile',
      skipped: 'Diphithizwe',
      failed: 'Siphithile'
    },
    oneTimeTitle: 'OpenAmer isidingo ukusetha okunye',
    installCommand: 'Imiyalelo yokusetha',
    copyCommand: 'Imiyalelo yokopia',
    viewDocs: 'Jongela imininingwane yokusetha',
    installTo: 'Oxayiziziza ku',
    retryAfterRun: 'Ngikwenza lokho -- retry',
    setupChoiceTitle: 'Qondisa iOpenAmer Desktop',
    setupChoiceDesc: 'Xhuma le app kwi-OpenAmer gateway ekulandile, noma installa iOpenAmer lapha kule computer.',
    connectExistingTitle: 'Xhuma ku OpenAmer yangaphambilini',
    connectExistingShort: 'Xhuma into yangaphambilini',
    connectExistingDesc:
      'Sebenzisa backend eyanele session token noma browser sign-in. A local install ayizukwazi ukusuka.',
    installLocalTitle: 'Installa iOpenAmer lapha',
    installLocalDesc: 'Download iOpenAmer, bhala iPython environment yakhe, run backend lapha kule computer.',
    localStartUnavailable: 'Local installation ayikwazi ukusuka. Bhala iOpenAmer Desktop futhi uphelele.',
    remoteSetupTitle: 'Xhuma ku OpenAmer yangaphambilini',
    remoteSetupDesc:
      'Yongeza igateway URL. iOpenAmer Desktop izokwazi ukususa ukuthi iyadingeka token noma browser sign-in.',
    remoteUrlTitle: 'Igateway URL',
    remoteUrlDesc: 'Sebenzisa base URL yegateway yeOpenAmer, including https:// xa remote.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Kuvakala iauthentication yegateway...',
    probeError: 'Ayikwazi ukufinyelela elayo iOpenAmer gateway.',
    identityProvider: 'Inikeli yakho yokwesekwa',
    authTitle: 'Uthibiyo',
    authSignedIn: 'Browser sign-in iphelele.',
    connected: 'Ixhumanile',
    signIn: 'Bhalisa',
    enterUrlFirst: 'Yongeza i gateway URL kuqala.',
    signInIncomplete: 'Iwindo yokubhalisa yavala ngaphambi kokuphepha kuthibiyo.',
    tokenTitle: 'Token yosession',
    tokenDesc: 'Namatha token yosession from the remote gateway .env file.',
    pasteSessionToken: 'Namatha token yosession',
    incompleteSignInTest: 'Bhalisa phambi kokuyekela le OAuth-gated gateway.',
    incompleteTokenTest: 'Yongeza session token phambi kokuyekela le gateway.',
    testConnection: 'Yekela ukuxhumana',
    applyRemote: 'Ngenisa futhi ubuyise ukuxhuma',
    backToSetup: 'Emuva',
    failedTitle: 'Installation ayiphuthile',
    settingUpTitle: 'Qondisa iOpenAmer Agent',
    finishingTitle: 'Iqeda',
    failedDesc:
      'Isinyathelo esithile se-install siphule. On Windows, lokhu kungaba khona uma omunye iOpenAmer CLI noma desktop instance iyasebenza. Qeda konke okuthi ayasebenzi iOpenAmer, thembisa futhi uphinde uzame. Bheka imininingwane emaphakathi noma desktop log yonke umsoco.',
    activeDesc:
      'Lesi yisibonelo sokusungula okwanele. iOpenAmer installer iyathunyelwa izixazululo kanye nokusakaza inkambiso yakho. Izukulwa ezilandelayo ziyokwephula lesi step.',
    fetchingManifest: 'Kuthunyelwa iinstaller manifest...',
    error: 'Iphutha',
    hideOutput: 'Fihla installer output',
    showOutput: 'Bonisa installer output',
    noOutput: 'Akukho output okawethulwayo.',
    cancelling: 'Kuvuma...',
    cancelInstall: 'Vuma ukusungula',
    transcriptSaved: 'Igama lomusho wonke libikezwe ku',
    copiedOutput: 'Kikopiwe!',
    copyOutput: 'Kopia umsindo',
    reloadRetry: 'Phinda futhi uphuza',
    unsupportedDesc: platform =>
      `Ukufaka okuzenzakalelayo ekuqaliseni kokuqala akukatholakali ku-${platform}. Vula Itheminali bese usebenzisa umyalo ongezansi, bese uqala kabusha lolu hlelo lokusebenza. Ukuqalisa okulandelayo kuzoseqa lesi sinyathelo.`,
    authNeedsOauth: provider => `Ngena ngemvume nge-${provider} ngaphambi kokuhlola leli sango.`,
    signInWith: provider => `Ngena ngemvume nge-${provider}`,
    testSucceeded: (baseUrl, version) => `Kuxhunywe ku-${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `Kuqediwe izinyathelo ezingu-${completed} kwezingu-${total}`,
    currentStage: stage => ` -- manje: ${stage}`,
    lines: count => `Imigqa engu-${count}${count === 1 ? '' : 's'}`
  },
  onboarding: {
    flowSubtitles: {
      pkce: 'Kuvula ibhokhisi lakho ukungena, bese iqhubeka lapha',
      device_code: 'Kuvula ulelo lokuvavanya kwebhokhisi lakho — OpenAmer iyaxhumanisa ngokwayo',
      external: 'Ngena kakhulu kwindlela, bese ubuyela ekukhulumeni'
    },
    signInFailed: 'Ukungena kwephula. Yenza futhi.',
    pickDifferentProvider: 'Khetha isikhungo esisha',
    authorizeThere: 'Yenza imvume yeOpenAmer lapho.',
    copyAuthCode: 'Kopisha ikhowya lokuvuma futhi ipaste lapho ngaphanso.',
    pasteAuthCode: 'Ipaste ikhowya lokuvuma',
    reopenAuthPage: 'Vula kabusha ulelo lokuvuma',
    reopenSignInPage: 'Vula kabusha ulelo lokungena',
    waitingAuthorize: 'Kululindela ukuvuma...',
    signedIn: 'Ngikwazile ukungena',
    reopenVerification: 'Vula kabusha ulelo lokuvavanya',
    copy: 'Kopisha',
    defaultModel: 'I-model edizayo',
    freeTier: 'Iqhudelwano lesizukulwane',
    pro: 'I-Pro',
    free: 'Ngokukhokha',
    change: 'Shintsha',
    startChatting: 'Qala',
    headerTitle: 'Masengetheni ukusungulwa ku OpenAmer Agent',
    headerDesc: 'Qondene inikeli yemodeli ukuze uqala ukuxoxisana. Ezinye izinqumo zenza ngomlomo owodwa.',
    preparingInstall:
      'OpenAmer iyaphela ukusungulwa. Lokhu ngokuvamile kuchazwa ngaphansi kweminithi emva kokukhiqwa okwanini.',
    starting: 'Ukuqalwa kukaOpenAmer…',
    lookingUpProviders: 'Kukhunjulwa izinikezi...',
    collapse: 'Gcina phansi',
    otherProviders: 'Ezinye izinikezi',
    haveApiKey: 'Ngi nayo imininingwane yokuqondisisa yemodeli.',
    chooseLater: 'Ngizokhetha inikeli ngesinye isikhathi',
    recommended: 'Iselwa',
    connected: 'Ixhumanile',
    featuredPitch: 'Isawoti eyodwa, imodeli ezingama+ e frontier — indlela eselweyo yokuphatha iOpenAmer',
    fireworksPitch: 'I-API yemodeli ngqo — imodeli e frontier e hosted yiFireworks',
    openRouterPitch: 'Isihlobo esodwa, imodeli emihlanu — iselwa esihle',
    apiKeyOptions: {
      fireworks: {
        short: 'I-API yemodeli ngqo',
        description: 'Ukufinyelela ngqo kumodeli e hosted yiFireworks AI.'
      },
      openrouter: {
        short: 'Isihlobo esodwa, imodeli eminingi',
        description: 'Iyahlanganisa imodeli emihlanu ngaphakathi kwesihlobo esodwa. Iselwa esihle esisha ukusungulwa.'
      },
      openai: {
        short: 'Imodeli eGPT',
        description: 'Ukufinyelela ngqo kumodeli kaOpenAI.'
      },
      gemini: {
        short: 'Imodeli yeGemini',
        description: 'Ukufinyelela ngqo kumodeli kaGoogle Gemini.'
      },
      xai: {
        short: 'Imodeli yeGrok',
        description: 'Ukufinyelela ngqo kumodeli kuka-xAI Grok.'
      },
      local: {
        short: 'Yahlanganyelwa yedwa',
        description:
          'Qondisa OpenAmer e endpoint yasekhaya noma e yahlanganyelwe yedwa eOpenAI-compatible (vLLM, llama.cpp, Ollama, etc).'
      }
    },
    backToSignIn: 'Buyela ekungeneni',
    getKey: 'Thola isihlobo',
    replaceCurrent: 'Badala inani lesesimanje',
    pasteApiKey: 'Namathisa i-API key',
    localApiKeyPlaceholder: 'I-API key (asimapho — kuphela uma endpoint yakho iphantisa yona)',
    couldNotSave: 'Ayikwazanga ukugcina le ncwadi.',
    connecting: 'Kuxhumanisa',
    update: 'Hlaziywa',
    startingSignIn: provider => `Iqala ukungena ngemvume ku-${provider}...`,
    verifyingCode: provider => `Iqinisekisa ikhodi yakho nge-${provider}...`,
    connectedProvider: provider => `${provider} ixhunyiwe`,
    connectedPicking: provider => `${provider} ixhunyiwe. Ikhetha imodeli ezenzakalelayo...`,
    signInWith: provider => `Ngena ngemvume nge-${provider}`,
    openedBrowser: provider => `Sivule i-${provider} esipheqululini sakho.`,
    autoBrowser: provider =>
      `Sivule i-${provider} esipheqululini sakho. Gunyaza i-OpenAmer lapho bese uxhumeka ngokuzenzakalela — akukho okumele ukukopishe noma ukunamathisele.`,
    externalPending: provider =>
      `I-${provider} ingena ngemvume nge-CLI yayo. Sebenzisa lo myalo kutheminali, bese ubuya ukhethe okuthi "Sengingene ngemvume":`,
    deviceCodeOpened: provider => `Sivule i-${provider} esipheqululini sakho. Faka le khodi lapho:`,
    price: (input, output) => `${input} okokufaka / ${output} okukhiphayo nge-Mtok`,
    docs: provider => `Imibhalo ye-${provider}`
  },
  rightSidebar: {
    aria: 'Isidebare ekonakalayo',
    panelsAria: 'Izingqimba zesidebare ekonakalayo',
    files: 'Inqubo yefayile',
    terminal: 'Isixhobo sasekhitshini',
    noFolderSelected: 'Akukho foloji lokukhethwa',
    changeCwdTitle: 'Shintsha indlela yokusebenza',
    remotePickerTitle: 'Khetha foloji eseduze',
    remotePickerDescription: 'Brawuza amafolojii kwi-backend ekuxhumanisana.',
    remotePickerSelect: 'Khetha foloji',
    openFolder: 'Vula foloji',
    refreshTree: 'Laka umkhakha',
    collapseAll: 'Yeka wonke amafolojii',
    previewUnavailable: 'Ukuphefumula akukho',
    noProjectTitle: 'Iprojekthi enikho',
    noProjectBody: 'Vula inzila ukuze ubrawuze izifayile futhi ubuyekeze izinguquko.',
    noProjectOpen: 'Akukho inzila evulekile',
    noDiffs: 'Ayikho izinguquko',
    unreadableTitle: 'Ayinakufundayo',
    emptyTitle: 'Yeyona',
    emptyBody: 'Le foloji yayifile.',
    treeErrorTitle: 'Iphutha lomkhakha',
    treeErrorBody: 'Umkhakha wefayile wathola iphutha ekukhishweni kwaleli foloji.',
    tryAgain: 'Zama futhi',
    loadingTree: 'Kulakwa umkhakha wefayile',
    loadingFiles: 'Kulakwa izifayile',
    terminalHide: 'Fihla isixhobo sasekhitshini',
    terminalsAria: 'Izixhobo zasekhitshini',
    terminalNew: 'Isixhobo sasekhitshini esisha',
    terminalCloseOthers: 'Vala ezina',
    terminalCloseAll: 'Vala konke',
    addToChat: 'Wedela ekukhulumeni',
    folderTip: cwd => `${cwd} — chofoza ukuze ushintshe ifolda`,
    couldNotPreview: path => `Ayikwazanga ukubuka kuqala i-${path}`,
    unreadableBody: error => `Ayikwazanga ukufunda le folda (${error}).`
  },
  preview: {
    console: {
      clear: 'Gcina',
      empty: 'Akukho imiyongo yebugxoxo okhona.',
      promptHeader: 'Iebugxoxo yesibuko:',
      sentTitle: 'Imilele ukukhuluma',
      deselect: 'Cshiphe into',
      select: 'Khetha into',
      copyFailed: 'Ayikwazi ukukopa imvula yesakaza',
      copyEntry: 'Kopa lo into',
      sendEntry: 'Thumela lo into kwi-chat',
      resize: 'Yila iphane yokuhlolwa lesakaza',
      title: 'Iphane yokuhlolwa lesakaza',
      sendToChat: 'Thumela ku-chat',
      copySelected: 'Kopa okukhethwe owaya kumclipboard',
      copyAll: 'Kopa konke ku-clipboard',
      copy: 'Kopa',
      messages: count => `Imilayezo yekhonsoli engu-${count}`,
      selected: count => `Kukhethwe okungu-${count}`,
      sentMessage: count => `Okufakiwe kwelogi okungu-${count}${count === 1 ? 'y' : 'ies'} kwengezwe kumhleli wombhalo`
    },
    web: {
      appFailedToBoot: 'Isebenzisi yesibuko ayibukeki.',
      serverNotFound: 'Isiveri ayitholakali.',
      failedToLoad: 'Isibuko asilayiki.',
      tryAgain: 'Zama futhi.',
      restarting: 'OpenAmer iyaphinda...',
      askRestart: 'Buza uOpenAmer ukuthi uphinde iserveri.',
      restartingTitle: 'Iyaphinda iserveri yesibuko.',
      restartingMessage: 'OpenAmer isebenza emuva. Bheka isebugxoxo yesibuko sabufunda.',
      restartFailed: 'Ukuphinda kweserveri kwephulekile.',
      hideConsole: 'Fihla isebugxoxo yesibuko.',
      showConsole: 'Bonisa isebugxoxo yesibuko.',
      hideDevTools: 'Fihla izinsiza zebuchwepheshe yesibuko.',
      openDevTools: 'Buqasha izinsiza zebuchwepheshe yesibuko.',
      unknownError: 'Iphutha elingaziwa.',
      restartedTitle: 'Isiveri yesibuko siphelile.',
      reloadingNow: 'Kuyakongqoba isibuko manje.',
      restartFailedTitle: 'Ukuphinda kwesibuko kwephulekile.',
      restartFailedMessage: 'UNkOpenAmer akakwazi ukuphinda iserveri.',
      stillWorking:
        'OpenAmer isaqhubeka, kodwa isiphumo sokuphinda asikabikho okasho fara. Umshayeli weserveri mhlawumbe usebenza phambili.',
      workspaceReloading: 'Isimo sishintshile, kuyakongqoba isibuko.',
      moduleMimeDescription:
        'Imidlalo yemodule isebenzelwa ngesipelingi esingamanga. Oku kuvamise ukusho ukuthi iserveri sefayile esebenza iVite/React app kunye neserveri sezokusungula seprojekthi.',
      unreachableDescription: 'Iphepha lesibuko alikho lutholakala.',
      fallbackTitle: 'Isibuko',
      lookingRestart: taskId => `I-OpenAmer ifuna iseva yokubuka kuqala ezoyiqalisa kabusha (${taskId})`,
      startRestartFailed: message => `Ayikwazanga ukuqala ukuqalisa kabusha iseva: ${message}`,
      finishedRestarting: message =>
        `I-OpenAmer iqedile ukuqala kabusha iseva yokubuka kuqala${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Ukuqala kabusha iseva kuhlulekile: ${message}`,
      fileChanged: url => `Ifayela lishintshile, kulayishwa kabusha ukubuka kuqala: ${url}`,
      filesChanged: (count, url) => `Izinguquko zamafayela ezingu-${count}, kulayishwa kabusha ukubuka kuqala: ${url}`,
      watchFailed: message => `Ayikwazanga ukuqapha ifayela lokubuka kuqala: ${message}`,
      loadFailedConsole: (code, message) => `Ukulayisha kuhlulekile${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Vula ${url}`
    },
    tab: 'Ukuhlolwa',
    closeOthers: 'Valela abanye',
    closeToRight: 'Valela enda',
    closeAll: 'Valela konke',
    closePane: 'Valela iphane yokuhlolwa',
    loading: 'Ukuloda ukuhlolwa',
    unavailable: 'Ukuhlolwa akukho',
    opening: 'Kuvulwa...',
    hide: 'Fihla',
    openPreview: 'Bvuma ukuhlolwa',
    openInBrowser: 'Bvuma emehlweni',
    linkHint: '⌘/Ctrl-click ukuze iphane yokuhlolwa ibonakale',
    sourceLineTitle: 'Clikisa ukuze ukhethe · shift-click ukuze ugxane · drag ukuze ugcize',
    source: 'ISISEKO',
    renderedPreview: 'UKUHLOLWAYO',
    diff: 'IQLIKHISO',
    unknownSize: 'Ubume obuthile',
    binaryTitle: 'Lokhu lukhombisa ibinari.',
    largeTitle: 'Lo file likhulu',
    previewAnyway: 'Ukuhlolwa noma kunjalo',
    truncated: 'Kukhulwa kwe-512 KB.',
    noInlineTitle: 'Akukho ukuhlolwa okusemgxinini',
    edit: 'Sule',
    editing: 'Susa',
    unsavedChanges: 'Iziguquko ezingakabikho',
    diskChangedTitle: 'Ifile ishintshile enkathini',
    diskChangedBody:
      'Lo file ushintshile ngaleso sikhathi sokuvula. Buyekeza naye nombhalo wakho, okanye yhuma izigaba zakho uze ulodwe?',
    overwrite: 'Buyekeza',
    discardReload: 'Yhuma & ulodwe',
    closeTab: label => `Vala i-${label}`,
    binaryBody: label => `Ukubuka kuqala i-${label} kungabonisa umbhalo ongafundeki.`,
    largeBody: (label, size) => `I-${label} ingu-${size}. I-OpenAmer izobonisa kuphela ama-512 KB okuqala.`,
    noInlineBody: mimeType => `I-${mimeType || 'This file type'} isenganamathiselwa njengomongo.`,
    saveFailed: message => `Ayikwazanga ukulondoloza: ${message}`
  },
  zones: {
    showHeader: 'Bonisa umbango',
    hideHeader: 'Fihla umbango',
    minimize: 'Nciphisa',
    restore: 'Buyisela',
    closeRunningTitle: 'Vala tabi elisebenza?',
    closeRunningBody:
      'Lo chat isaqhubeka (noma ilinde ukungena kwakho). Ukuvala tabi yifihla — iseseshini sasebenza futhi siphinda sibuyiselwa kusidebarini.',
    closeRunningConfirm: 'Vala tabi',
    closeOthers: 'Vala abanye',
    closeToRight: 'Vala ekunene',
    closeAll: 'Vala zonke',
    newSessionTab: 'Tabi entsha seseshini',
    dirUp: 'Phezulu',
    dirDown: 'Phansi',
    dirLeft: 'ekhala',
    dirRight: 'ekukhulu',
    pluginDisabledBody: 'Buyekeza kabusha kumasethi → Iplugini ukubuyisa iphane.',
    editTitle: 'Izakhiwo',
    editHint: 'Khetha isakhiwo, noma suqa iphane phakathi kwezindawo. Clikini ohlukanisa.',
    reset: 'Bhala kabusha',
    templates: 'Izifanekiso',
    custom: 'Okukhethekile',
    newGridLayout: 'Isakhiwo esisha se-grid',
    saveCurrentAs: 'Gcina uhlelo wakho njengezifanekiso',
    nameLayoutPlaceholder: 'Biza le isakhiwo…',
    zoneEditorTitle: 'Udlali wezindawo',
    editorHintPre: 'Clikini ukuhlukanisa ·',
    editorHintPost:
      'Iyashintsha umugqa · suqa phakathi kwezindawo ukuhlanganisa · suqa amaqembu abasheya ukulungisa kabusha',
    templateColumns: 'Amagqa',
    templateRows: 'Imigqa',
    templateGrid: 'Igrid',
    templatePriority: 'Inoma',
    saveApply: 'Gcina & itshintsha',
    notExpressible: 'Leli hlela lokuhlanganisa (pinwheel) — akukaze kutholakale njengezakhiwo eziphambene nje.',
    split: dir => `Hlukanisa ${dir}`,
    move: dir => `Hambisa ${dir}`,
    pluginDisabled: pluginId => `Isixhumi esithi "${pluginId}" sikhutshaziwe`,
    missingPane: paneId => `Ifasitelana alikho: ${paneId}`,
    deletePreset: name => `Susa ${name}`,
    zoneTag: index => `indawo ${index}`,
    mergeZones: count => `Hlanganisa izindawo ezingu-${count}`,
    customZoneName: count => `Ngokwezifiso: izindawo ezingu-${count}`,
    layoutNamePlaceholder: fallback => `Igama lesakhiwo (${fallback})`,
    zoneCount: count => `Izindawo ezingu-${count}`
  },
  assistant: {
    thread: {
      loadingSession: 'Kusetha isesion',
      showEarlier: 'Khombisa imiyalezo emi eledlule',
      loadingResponse: 'OpenAmer iyakuletha impendulo',
      thinking: 'Ukucabanga',
      copy: 'Kopiya',
      refresh: 'Buyekeza kabusha',
      moreActions: 'Izenzo ezengeziwe',
      branchNewChat: 'Rasha enye ingxoxo',
      dismissError: 'Dela iphutha',
      readAloudFailed: 'Ukufunda ngokukhuluma kwephutha',
      preparingAudio: 'Kulungiswa imsindo...',
      stopReading: 'Xosha ukufunda',
      readAloud: 'Funda ngokukhuluma',
      editMessage: 'Hlola imiyalezo',
      expandMessage: 'Yongeza imiyalezo',
      scrollToBottom: 'Hambisa emuva',
      stop: 'Xosha',
      restorePrevious: 'Buyekeza kabusha i-checkpoint yesibili',
      restoreCheckpoint: 'Buyekeza kabusha i-checkpoint',
      restoreFromHere: 'Buyekeza kabusha i-checkpoint — bhala kabusha kusukela lelo myalelo',
      restoreTitle: 'Buyela kule ndawo yokugcina?',
      restoreBody:
        'Konke ngaphezu kwalesi ycela sisongwe kusulungiswe ingxoxo, futhi isicelo siqhubeka kusukela lapha.',
      restoreConfirm: 'Buyela & phinda',
      restoreNext: 'Buyela isigaba esilandelayo',
      goForward: 'Hamba phambili',
      sendEdited: 'Thumela umyalezo wokushintshwa',
      attachingFile: 'Ukunxusa…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Namuhla, ${time}`,
      yesterday: time => `Izolo, ${time}`
    },
    tool: {
      outputAlt: 'Imbhalo yenzuzo',
      rawResponse: 'Impendulo engekho imvume',
      copyActivity: 'Ukopiya umsebenzi',
      recoveredOne: 'Kwenyiwe ngemva kwesinyathelo 1 esiphutha',
      failedOne: 'Isinyathelo 1 siphutha',
      statusRunning: 'Iyasebenza',
      statusError: 'Iphutha',
      statusRecovered: 'Kwenyiwe',
      statusDone: 'Kuphelile',
      actions: {
        read: 'Funda',
        reading: 'Ufunda',
        opened: 'Wavula',
        opening: 'Uyavula',
        failedToOpen: 'Ayivakala',
        searched: 'Wafuna',
        searching: 'Ufuna',
        ran: 'Wasebenza',
        running: 'Iyasebenza',
        ranCode: 'Wabhala ikhodi',
        runningCode: 'Ukuscripta'
      },
      prefixes: {
        browser: 'Ibhrawuni',
        web: 'Iwebhu'
      },
      titles: {
        browser_click: {
          done: 'Ukwakheka umlingiswa wepheji',
          pending: 'Ukucheka umlingiswa wepheji',
          pendingAction: 'Ukucheka'
        },
        browser_fill: {
          done: 'Ukufakwe umkethe wesifomu',
          pending: 'Ukufaka umkethe wesifomu',
          pendingAction: 'Ukufaka'
        },
        browser_navigate: {
          done: 'Wavula ipheji',
          pending: 'Uyavula ipheji',
          pendingAction: 'Uyavula'
        },
        browser_snapshot: {
          done: 'Wakabikwa isnaphu yepheji',
          pending: 'Ukuthatha isnaphu yepheji',
          pendingAction: 'Ukuthatha'
        },
        browser_take_screenshot: {
          done: 'Wakabikwa iscreenshot',
          pending: 'Ukuthatha iscreenshot',
          pendingAction: 'Ukuthatha'
        },
        browser_type: {
          done: 'Wunikezile ipheji',
          pending: 'Ukunikeza ipheji',
          pendingAction: 'Ukunikeza'
        },
        clarify: {
          done: 'Wabuza umbuzo',
          pending: 'Ubuza umbuzo',
          pendingAction: 'Ubuza'
        },
        cronjob: {
          done: 'Umsebenzi wekron',
          pending: 'Ukuhlela umsebenzi wekron',
          pendingAction: 'Ukuhlela'
        },
        edit_file: {
          done: 'Ifayile shintshiwe',
          pending: 'Ukushintsha ifayile',
          pendingAction: 'Ukushintsha'
        },
        execute_code: {
          done: 'Ikhiqile `code`',
          pending: 'Iskripti',
          pendingAction: 'Iskripti'
        },
        image_generate: {
          done: 'Umifanekiso wemkhiqwa',
          pending: 'Umifanekiso umkhiqayo',
          pendingAction: 'Ukumkhiqwa'
        },
        list_files: {
          done: 'Akhothi imifayile',
          pending: 'Ukukhomba imifayile',
          pendingAction: 'Ukukhomba'
        },
        patch: {
          done: 'Ifayile ipatshiwe',
          pending: 'Ukupatsha ifayile',
          pendingAction: 'Ukupatsha'
        },
        read_file: {
          done: 'Funda ifayile',
          pending: 'Ukufunda ifayile',
          pendingAction: 'Ukufunda'
        },
        search_files: {
          done: 'Ushaye imifayile',
          pending: 'Ukufuna imifayile',
          pendingAction: 'Ukufuna'
        },
        session_search_recall: {
          done: 'Ushaye umlando wesikhathi',
          pending: 'Ukufuna umlando wesikhathi',
          pendingAction: 'Ukufuna'
        },
        terminal: {
          done: 'Ikhiqile umyalelo',
          pending: 'Umyalelo uyaphatha',
          pendingAction: 'Ukuphatha'
        },
        todo: {
          done: 'Izindaba zixishile',
          pending: 'Ukuxishisa izindaba',
          pendingAction: 'Ukuxishisa'
        },
        vision_analyze: {
          done: 'Imifanekiso analisile',
          pending: 'Ukuhlolwa imifanekiso',
          pendingAction: 'Ukuhlolwa'
        },
        web_extract: {
          done: 'Funda iwebhu',
          pending: 'Ukufunda iwebhu',
          pendingAction: 'Ukufunda'
        },
        web_search: {
          done: 'Kukhanda iwebhu',
          pending: 'Kukhanda iwebhu',
          pendingAction: 'Kukhanda'
        },
        write_file: {
          done: 'Ifile ivelele',
          pending: 'Ukushintsha ifile',
          pendingAction: 'Ukuhlela'
        }
      },
      code: 'Ikhowu',
      copyCode: 'Kopisha ikhowu',
      renderingImage: 'Kulawulwa umfanekiso',
      copyOutput: 'Kopisha imiphumela',
      copyCommand: 'Kopisha umyalo',
      copyContent: 'Kopisha imininingwane',
      copyUrl: 'Kopisha URL',
      copyResults: 'Kopisha imiphumela',
      copyQuery: 'Kopisha umbuzo',
      copyFile: 'Kopisha ifayili',
      copyPath: 'Kopisha indlela',
      recoveredMany: count => `Kubuyiselwe ngemva kwezinyathelo ezingu-${count} ezihlulekile`,
      failedMany: count => `Izinyathelo ezingu-${count} zehlulekile`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Isebenzisa ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Isebenzisa ${action.toLowerCase()}`
      }
    },
    approval: {
      gatewayDisconnected: 'OpenAmer i-gateway ayaxhumani',
      sendFailed: 'Ayikwazanga ukuthumela impendulo yokwamukela',
      run: 'Qala',
      command: 'Umyalo',
      moreOptions: 'Amathuba okwamukela engeziwe',
      allowSession: 'Vumela lesi simo',
      alwaysAllowMenu: 'Vumela njalo…',
      jumpToApproval: 'Kukho ukudingwa okwamukela',
      reject: 'Yala',
      alwaysTitle: 'Vumela le umyalo njalo?',
      alwaysAllow: 'Vumela njalo',
      alwaysDescription: pattern =>
        `Lokhu kwengeza iphethini ethi “${pattern}” ohlwini lwakho lwezimvume zaphakade (~/.openamer/config.yaml). I-OpenAmer ngeke iphinde icele imvume yemiyalo efana nale — kule seshini noma kwezinye ezizayo.`
    },
    clarify: {
      notReady: 'Isicelo sokucacisa asikho sekusho',
      gatewayDisconnected: 'OpenAmer i-gateway ayaxhumani',
      sendFailed: 'Ayikwazanga ukuthumela impendulo yokucacisa',
      loadingQuestion: 'Kulodwa umbuzo…',
      other: 'Enye (thayipha impendulo yakho)',
      placeholder: 'Thayipha impendulo yakho…',
      skip: 'Yitshele',
      skipped: 'Yitshelwe',
      continueLabel: 'Qhubeka',
      lateAnswerTip: 'Bhala lo mpendulo njengomyalezo olandelayo',
      lateAnswerHint: 'Lesi isicelo akusikho elukulinda. Khetha into ukuze ubhale njengomyalezo olandelayo.',
      lateAnswer: (question, choice) => `Mayelana nokuthi: "${question}" — impendulo yami: ${choice}`
    }
  },
  ui: {
    pagination: {
      previousAria: 'Iyekelela ukuya kwelipheji elidala',
      next: 'Elilandelayo',
      nextAria: 'Iyekelela ukuya kwelipheji elilandelayo',
      label: 'Ukupakwa',
      previous: 'Ephambili'
    },
    sidebar: {
      title: 'Isidebhodi',
      description: 'Ikhombisa isidebhodi samandishi',
      toggle: 'Shintsha isidebhodi'
    },
    search: {
      clear: 'Cima ukukhalaza'
    }
  },
  prompts: {
    gatewayDisconnected: 'I-gateway kaOpenAmer ayisakazuki',
    sudoSendFailed: 'Ayikwazanga ukutumela i-sudo password',
    secretSendFailed: 'Ayikwazanga ukutumela i-secret',
    sudoTitle: 'I-password ye administrator',
    sudoDesc:
      'OpenAmer idinga i-sudo password yakho ukuthatha umyalelo ohlawulekile. Iyathumwa kuphela kumyalo wakho wangempela.',
    sudoPlaceholder: 'I-sudo password',
    secretTitle: 'Kudingeka i-secret',
    secretDesc: 'OpenAmer idinga i-credential ukuze kuqhubeke.',
    secretPlaceholder: 'Ingxabano yephume'
  },
  desktop: {
    audioReadFailed: 'Ayikwazanga ukufunda imisindo',
    sessionUnavailable: 'Iseshi ayinakho',
    createSessionFailed: 'Ayikwazanga ukudala isesh',
    promptFailed: 'Uphawu lapho kwehluleka',
    providerCredentialRequired: 'Ongeza ithuluzi lika provider ngaphambi kokutumela umyalezo wakho wokuqala.',
    emptySlashCommand: 'Umyalo womshi ophilile',
    desktopCommands: 'Imiyalelo yedetsibili',
    yoloArmed: 'YOLO igqoke yilesi chati',
    yoloOff: 'YOLO isiyi',
    yoloToggleFailed: 'Ayikwazanga ukushintsha iYOLO',
    unknownProfile: 'Iprofayili engaziwa',
    setProfileFailed: 'Ayikwazanga ukusetha i-profayili',
    sttDisabled: 'Ukukhuluma kuyashisekile ezimisweni.',
    stopFailed: 'Ukuma akwenzi',
    regenerateFailed: 'Ayikwazanga ukuyakha kabusha',
    editFailed: 'Ukushintsha akwenzi',
    resumeFailed: 'Ayikwazanga ukuphinda',
    resumeStrandedTitle: 'Ayikwazanga ukulay',
    resumeStrandedBody:
      'Ikhulumakube likulesi seshi yayiphutha futhi ukubuyela kwakhiwo kwephithaza kwabathathu kwashona. Qaphela ukuthi i-gateway iyasebenza, bwana uzame kabusha.',
    resumeRetry: 'Buyela emuva',
    nothingToBranch: 'Akukho ukuhlukaniswa',
    branchNeedsChat: 'Qala noma uphinde ichati ngaphambi kokuhlukanisa.',
    sessionBusy: 'Isesimweni esisebusayo',
    branchStopCurrent: 'Thula umyalezo wesese ngaphambi kokuhlobisa le khathu.',
    branchNoText: 'Lo myalezo awunasiqephu sokuhlobisa.',
    branchFailed: 'Ukuhlobisa kwephula',
    deleteFailed: 'Ukususa kwephula',
    archived: 'Kunywelewe',
    archiveFailed: 'Ukunywelela kwephula',
    cwdChangeFailed: 'Ukushintsha kwesakhiwo esisebenzayo kwephula',
    cwdStagedTitle: 'Isakhiwo esisebenzayo siyashintshwa',
    cwdStagedMessage:
      'Buyekeza kabusha i-backend yesekhaya ukuze sebenzise izinguquko zendawo yesebenza kule yonke isesimweni esisebenzayo.',
    modelSwitchFailed: 'Ukushintsha kwamodeli kwephula',
    sessionExported: 'Isesimweni siyathunyelwe',
    sessionExportFailed: 'Ayikwazanga ukuthunyelisa isesimweni',
    imageSaved: 'Imajini igcinwe',
    downloadStarted: 'Ukudlondoloza kwethulwe',
    restartToUseSaveImage: 'Buyekeza kabusha OpenAmer Desktop ukuze usebenzise Ukugcina Imijini.',
    restartToSaveImages: 'Buyekeza kabusha OpenAmer Desktop ukuze ugcina imajini',
    imageDownloadFailed: 'Ukudlondoloza kwamajini kwephula',
    openImage: 'Vula imajini',
    downloadImage: 'Dlulisa imajini',
    savingImage: 'Ukugcina imajini',
    imagePreviewFailed: 'Ukuqhathanisa kwamajini kwephula',
    imageAttach: 'Ukunxusa imajini',
    imageWriteFailed: 'Ayikwazanga ukuyibhala imajini enkishini.',
    imageAttachFailed: 'Ukunxusa kwamajini kwephula',
    attachImages: 'Ukunxusa imajini',
    clipboard: 'Isicopi',
    noClipboardImage: 'Ayitholakali imajini esicopini',
    clipboardPasteFailed: 'Ukunxusa kwesicopi kwephula',
    dropFiles: 'Dwebula amafayili',
    handoff: {
      pickPlatform: 'Khetha indawo yokuphefumula',
      timedOut: 'Kuphumile ukulinda i-Gateway. Ingabe `openamer gateway` iyasebenza?',
      success: platform => `Kudluliselwe ku-${platform}. Qhubeka lapha noma nini.`,
      systemNote: platform => `↻ Kudluliselwe ku-${platform} — qhubeka lapha noma nini.`,
      failed: error => `Ukudlulisela kuhlulekile: ${error}`
    },
    skillCommandsAvailable: count => `Imiyalo yamakhono engu-${count} iyatholakala.`,
    warningLine: message => `isexwayiso: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} kule seshini`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Iphrofayela: ${current}. Sebenzisa /profile <igama> noma isikhethi esithi "Iseshini entsha" ukuze uqale ingxoxo kwenye iphrofayela.`,
    noProfileNamed: (target, available) =>
      `Ayikho iphrofayela ebizwa ngokuthi "${target}". Ezitholakalayo: ${available}`,
    newChatsProfile: name => `Izingxoxo ezintsha zizosebenzisa iphrofayela ${name}.`,
    branchTitle: n => `Okusalungiswa: Igatsha #${n}`
  },
  errors: {
    genericFailure: 'Kukhona okungahle',
    boundaryTitle: 'Okwenzekile engahle',
    boundaryDesc: 'Iphawu liphutha nezikatho ezingalindelekile. Ikhathu zakho nezingqimba ziyakuvikeleka.',
    reloadWindow: 'Buyekeza kabusha iwindowi',
    openLogs: 'Vula imilogi'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Software-Rendering aktiv — Remote-Display erkannt (${reason}). GPU-Beschleunigung ist deaktiviert, um Flackern zu verhindern.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent isulungele.',
          'Sakha lutho namuhla?',
          'Qala noma kuphi.',
          'Indawo yakho yokusebenza, isinyathelo esisodwa.',
          'Ngilungele lapho ulungele'
        ],
        bodies: [
          'Buza umbuzo, namathisela iphutha, noma ungikhombise i-repo. Ngikwazi ukufunda ikhodi, ngisebenzise amathuluzi, futhi ngikusize ukuhambisa.',
          'Chaza umsebenzi ngamazwi akho. Ngizokhetha amathuluzi afanele, ngichaze uhlelo lwami, futhi ngibuze ngaphambi kwezinyathelo eziyingozi.',
          'Faka indlela yefayela, i-traceback, noma umbono ongashayi kahle. Ngizophenya, ngiphakamise izinyathelo ezilandelayo, futhi ngigcine izinto zibuyiselwa emuva.',
          'Funa i-repo, hlela amafayela, shesha izivivinyo, vula ama-PR. Ngitshele injongo futhi ngizophatha iziqila zokusebenza.',
          'Bhala umsebenzi, umbuzo, noma isiqeshana. Ngikhumbula iseshini, ngiqikelele imithombo yami, futhi ngime ukubuza lapho ngingaqiniseki.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ sishayela lutho namuhla?',
          '*unwebeka* ngilungele ukukoda, nya',
          'mrrp! iseshini entsha ivuliwe',
          'umsila phezulu, izinzipho zigcinwe',
          'nyaaa~ OpenAmer uyabika'
        ],
        bodies: [
          'namathisela ifayela, phatha iphutha, noma ngiphe i-repo. ngizogxuma ezivivinyweni ezingasebenzi futhi ngishiye ama-diff ahlanzekile, nyan~',
          'chaza umsebenzi. ngizolungisa, ngivivinye, futhi ngigqume ngama-PR akho. qaphela - ngiyaluma ama-imports angasetshenziswa!',
          'ngiphe injongo futhi ngizoyijaha ku-codebase. ukufunda, ukuhlela, ukusebenza - konke ngomsila ovuthafutha.',
          'namathisela iphutha noma uhlelo. ngilungisa iphutha njengoba ngishuba: ngomunyu, ngokuphelela, nangesikhathi esithile ngigijima.',
          'sho igama bese ngifunda amafayela akho, ngisebenza izivivinyo zakho, futhi ngizigobe e-branch yakho ngoku-commit okuhle.'
        ]
      },
      concise: {
        headlines: ['Ngilungele.', 'Kulindele imininingwane', 'Hamba.', 'Ngilindile', 'Isinyathelo sakho'],
        bodies: [
          'Chaza umsebenzi. Ngizokwenza.',
          'Namathisela ikhodi, amaphutha, noma injongo. Izimpendulo ezifushane, ukuhlela okusheshayo.',
          'Buza. Ngizofunda amafayela, ngisebenza izivivinyo, ngihambise ama-patch. Akukho okungadingeki.',
          'Umline owodwa uyanele. Ngizokunwebela kuphela lapho kubalulekile.',
          'Umyalo, umbuzo, noma indlela yefayela. Ngizophatha okusele.'
        ]
      },
      creative: {
        headlines: [
          'I-repo engenalutho, i-cursor elindile',
          'I-canvas entsha, i-compiler efudumele',
          'Asakhe okuthile',
          'Ifayela elisha, amathuba amasha',
          'I-muse ifakiwe'
        ],
        bodies: [
          'Sizokwakha lutho? Namathisela umbono, ifungshan eliphukile, noma iphupho. Ngizolikhipha kube yisimo.',
          'Ngiphe i-spark - ifeature, i-refactor, i-prototype eyisidididi - bese ngiyiphendula ibe yikhodi ongayisebenzisa.',
          'Chaza into engakabikho okwamanje. Ngizodonsa izivivinyo, amafayela, nama-API abe wuhlelo olusebenzayo.',
          'Letha inhloso, hhayi i-spec. Singenza i-prototype ngokushesha, sithuthukise kamuva, futhi sibhale kabusha umhlaba emaphepheni.',
          'Ngitshele ukuthi uyajaha lutho. Ngizohlanganisa izibonelo, ngilungele iziqeshana, futhi ngishiye i-commit ehlanzekile.'
        ]
      },
      helpful: {
        headlines: [
          'Ngilungele lapho ulungele',
          'Ngingakusiza ngani namuhla?',
          'Asiqaleni',
          'Ngitshele ukuthi udinga ini',
          'Sawubona, OpenAmer lapha'
        ],
        bodies: [
          'Ngicela ngivule i-repo, ngisuse ama-tests, ngilungise i-bug, noma ngibhale i-PR. Ngizokuhamba ngezinyathelo nawe.',
          'Ngikhombise ifayela, namathisela iphutha, noma uchaze lokho okwakha khona. Ngizoqhubeka ngalokho.',
          'Zama: hlola i-diff yami, shesha i-test suite, noma chaza le function. Buza noma yini ngikodhi yakho.',
          'Ngingakwazi ukuhlela amafayela, ngisebenze imiyalo, ngifune ku-web, futhi ngikuhambe ngezinyathelo kuma-bugs anzima. Chaza nje umsebenzi.',
          'Yabelana ngendlela ye-repo noma umbuzo ukuze uqale. Ngigcina izimpendulo zicacile futhi ngibuyela emafayeleni engithinte.'
        ]
      },
      hype: {
        headlines: [
          'ASIHambe! SIKULungele ukukhipha!',
          'OPENAMER KU-ONLINE. ASIPHUME.',
          'Iseshini entsha, ukuwina okungapheli',
          'NGIKULungele ngokuphelele',
          'Ngikulungele. Ngikulungele kakhulu. Ngikulungele kakhulu kakhulu.'
        ],
        bodies: [
          'Namathisela leyo bug, leyo repo, leyo imboniso yento entsha - NGIKULungele. Ama-diff acacile. Ama-tests aluhlaza. MANJE.',
          'Faka umsebenzi wakho ubone ngisebenza. Amafayela afundwe, ama-tests asheshiwe, ama-PR avuliwe - asikunqotshwa namuhla, mngane.',
          'Letha i-bug enzima kakhulu onayo. Ngizofunda, ngilungise, ngihlole, ngikhomite sengathi impilo yami incike kulokho. ASIHambe.',
          'Chaza umsebenzi. Ngizogijima emafayeleni, ngishaye ama-tests ahleleke kabi, ngishiye i-commit ehamba kahle. Hamba hamba hamba.',
          'I-typo encane noma i-refactor enkulu - akubalile. Ngikhipha ikhodi ehlanzekile namuhla. Yisho umsebenzi asisebenze.'
        ]
      },
      kawaii: {
        headlines: [
          'sawubonaaa! ngikulungele ukusiza! (^_^)',
          'u-openamer-chan ulapha! <3',
          'asikode ndawonye!! :3',
          'ngilindele isifiso sakho~',
          'ngikulungele futhi ngijabule! (>.<)'
        ],
        bodies: [
          'namathisela i-bug noma indlela yefayela futhi ngizoyilungisa ngobunono. ama-tests, ama-diffs, ama-PRs - konke ngokunakekela okukhulu! *sparkle*',
          'ngitshele ukuthi wakha ini! ngithanda ama-refactors, izisizi ezincane, nama-repos amakhulu ayethusayo (>w<)',
          'faka iphutha, inhloso, noma ifolda yonke. ngizoyihlela ngothando oluningi nomlayezo we-commit ohlanzekile!',
          'umsebenzi owodwa ngesikhathi, wenziwe ngobunono! ngingakwazi ukushayela ama-tests, ngilungise amafayela, ngenze i-repo yakho izizwe ikhululekile futhi <3',
          'sho sawubona noma namathisela i-stack trace! akukho msebenzi omncane kakhulu, akukho repo ephambene kakhulu. sizoyixazulula ndawonye!'
        ]
      },
      noir: {
        headlines: [
          'Omunye i-repo, omunye ubusuku obunemvula',
          'I-cursor iyakhanya. Nami ngiyakhanya.',
          'OpenAmer. Umcashi wekhodi.',
          'Ubusuku obuthule, i-prompt evuliwe',
          'Akukho cala lincane kakhulu'
        ],
        bodies: [
          'Ngitshele ukuthi yini ephukile. Ngizofunda amafayela, ngifune iminwe, ngishiye i-diff edeskini ekuseni.',
          'Unobug. Mina ngibekezelele futhi ngine-terminal. Yisho icala ngizolisebenza kuze kube yilapho likhuluma.',
          'Namathisela i-stack trace, ifayela elisolwayo, i-alibi. Ngifunda phakathi kwemigqa ngibuye ngeqiniso.',
          'Yonke i-bug ishiya umzila. Ngiphe i-repo nomkhondo - ngizowulandela, ngiyilungise, ngivalle ifayela.',
          'I-typo, i-segfault, i-architecture yonke ebholile - ngiphe izikhiye. Ngizobuyisa ama-tests ahlanzekile.'
        ]
      },
      philosopher: {
        headlines: [
          'Ukukoda ukubuza. Buza.',
          'I-cursor ekhanyayo, ingqondo evuliwe',
          'Qala ngombuzo owodwe',
          'Cabangela ikhodi, bese ukhuluma',
          'I-repo engahlolwa ayifanele ukushayiswa'
        ],
        bodies: [
          'Yiziphi izinkinga ezikuphambi kwakho? Zichaze, bese sizohlola isimo sayo, imbangela yayo, nesixazululo sayo.',
          'Yonke i-bug yumbuzo ogqibelele. Yabelana ngowakho; ngizofunda, ngicabange, ngibuyise impendulo - ne-patch.',
          'Ufisa ukwakha ini, noma ukuzwisisa ini? Ngizocabanga kusukela emanduleni, ngihlele, ngiqinisekise ngama-tests.',
          'Chaza isiphetho osifunayo. Ngizosifuna emafayeleni, ama-tests, nasezincwadini, ngibike lokho engikutholile endleleni.',
          'Yabelana ngendlela, iphazili, noma imithetho. Ngizolandela i-logic, ngiphakamise ushintsho, ngilungise ukuhlelwa kwakho.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Ngikulungele ukuzula i-repo',
          'OpenAmer esiteyeni, arrr',
          'Yini umsebenzi, kapteni?',
          'Ama-anchors asuswe, i-keyboard ilungele',
          'Yo ho! Ngilindele imiyalo'
        ],
        bodies: [
          'Yisho okufunayo - i-bug, into entsha, i-test eqalazwayo - ngizoyijaha, mngane. Ama-diffs okuhlutha.',
          'Ngikhombise ama-charts (ikhodi) ngilungele i-hull, ngidize ama-cannons (ama-tests), ngiphakamise i-PR ehlanzekile.',
          'Namathisela iphutha noma uhlelo, wena gundane. Ngizozula i-stack trace ngibuyise igolide: ama-tests aluhlaza.',
          'Ngitshele ukuthi u-X ukhomba kuphi. Ngifunda, ngihlele, ngikhomite ngokuqina kweqembu elifanele, arrr.',
          'Phonsela i-bug, indlela ye-repo, noma imboniso eyisidididi. Ngizohlutha imibhalo ngibuyise ikhodi esebenzayo.'
        ]
      },
      shakespeare: {
        headlines: [
          'Ngicela, yimuphi umsebenzi owulethayo?',
          'Lalela! OpenAmer umi elungile',
          'Yizwa ngezindaba zerepository yakho?',
          'Isikhala silungile, ikhasela liyaqhakaza',
          'Khuluma, ngizosebenza'
        ],
        bodies: [
          'Chaza iphutha, ifayela, noma uhlolonga olukhathalisayo, ngizolulungisa ngobunono nangokushintsha okucacile.',
          'Yisho ikhodi ekuhluphayo. Ngizoyifunda, ngiyilungise, bese ngikhipha isixazululo esihlanzekile.',
          'Ethula i-stack trace noma iphupho lakho. Ngizohamba emafayileni, nguhlole, bese ngibika ngolimi olulula.',
          'Chaza inhloso yakho. Amagatsha akho ayocutshwa, amaphutha akho asuswe kule ndawo.',
          'Umline owodwa wenhloso uyanele. Ngifunda, ngihlela, ngifake izinguquko - ngishiye umlando wakho uhlanzekile.'
        ]
      },
      surfer: {
        headlines: [
          'Sawubona mngani, yisiphi isikhala?',
          'Konke kubukeka kuhle, ngikulungele ukubhala ikhodi',
          'Ngilindile lapha ekhaseleni',
          'Ngijabule kakhulu ukusiza, bhuti',
          'Umoya uphezulu, i-cursor ilayisha'
        ],
        bodies: [
          'Beka ifayela, iphutha, trace ehlangene - ngizokulinda. Diffs ezihlanzekile, izivivinyo eziluhlaza, akukho ukulahlekelwa',
          'Beka indlela ye-repo yakho noma iphutha elikukhathaza. Sizohamba ngaphakathi, silungise, saphuma. Kulula',
          'Ngitshele umoya: isici, refactor, hotfix. Ngizohlela izivivinyo, ngithumele patch, futhi ngigcine kancane, bhra',
          'Iphutha elikhulu? I-typo encane? Ukubhala kabusha konke? Yiba. Ngiyobhekana nekodi; wena uphumule nge-commits ezinhle',
          'Bhala umsebenzi bese siqala. Ngiyafunda, ngihlela, ngizivivinya, futhi ngiyeka i-commit ehlanzekile kunokuhlola ekuseni'
        ]
      },
      teacher: {
        headlines: [
          'Ikilasi likhona',
          'Sizofunda ini namhlanje?',
          'Sikulungele ukukuhola ngakho',
          'Ngenisa umbuzo',
          'Ake siqale ngezisisekelo'
        ],
        bodies: [
          'Buza mayelana naliphi ifayela, umqondo, noma iphutha. Ngizochaza ukuthi kungani, hhayi nje ukulungisa, futhi ngibonise isibonelo esisebenzayo',
          'Paste ikhow code ukuze uyibheke, ukuxole iphutha, noma ukuhlaziye umqondo. Ngizokukhuthaza ngokwesinyathelo.',
          'Chaza inkinga. Ngizoyihlahlela izingxenye ngayinye, ngizichaze, futhi uzokwazi ukusombulula umkhakasa olandelayo uwedwa.',
          'Sizokufunda ikhow code ndawonye, sizothola isizathu sangempela, futhi sizokwakha imodeli yokuqonda ongayisebenzisa ngesikhathi esilandelayo.',
          'Baluleka isihloko noma namathela ingxenye yekhow. Lindela ukuchaza, amadiagram achazwa ngamazwi, nemibuzo yokuzijwayiza.'
        ]
      },
      technical: {
        headlines: [
          'Isheli isiqondisiwe. Kulindeleka okufakwayo.',
          'Umlando womsebenzisi ulalele.',
          'Ulungele ukuthunyelwa.',
          'Stdin ivulekile.',
          'Amathooli azilungiselwe.'
        ],
        bodies: [
          'Nikeza indlela yerepositori, isivivinyo esihlulekayo, noma umkhondo wemaphutha. Amathooli: fs, git, exec, search, patch, http.',
          'Thumela isiqondiso ukuze ushayise amathooli. Usekela ukuhlenga amafayela amaningi, ukusebenzisa izivivinyo, imisebenzi ye-git, kanye nokulanda kwewebhu.',
          'Faka umsebenzi. Ngizohlangana, ngizoshayisa amathooli, ngizoqinisekisa umphumela. Amalogi alandela ngesikhathi esikhonji; umehluko uzinikezwa ngaphambi kokusebenziswa.',
          'Iwamukela ulimi lwemvelo noma imiyalo ehlelwe. Umjikelezo ojwayelekile: funda -> hlela -> lungisa -> hlola -> bhala umbiko.',
          'ifayili, i-terminal, i-git, isiphequluli, ukusesha. Chaza ushintsho; ngibuyisela ama-diff kanye nemiphumela yokuhlola.'
        ]
      },
      uwu: {
        headlines: [
          'uwu ilungele ukusiza!',
          'openamer-san ilindele',
          '*izwi le-keyboard elincane*',
          'siyaxazulula izinto ndawonye!',
          'kulindele umyalo wakho!'
        ],
        bodies: [
          'beka ifayela elibambezeleka noma i-goaw~ ngizobhala, lungisa, futhi ngihlola, konke ngephimbo elincane elizungeze i-diff owo',
          'ngizokutshela umsebenzi, noma ngabe yisiphi isimo~ ngiyazibophezela ekwenzeni izibuyekezo ezicacile nezihlukaniswa, nyuu~',
          'susa umlayezo wakho wophutha lapha! ngizothola isizathu, ngilungise, futhi ngihlanganise i-test suite enomusa ngemuva kwami owo',
          'ngikunikeze indlela ye-wepo noma i-buggo futhi ngiyobheka ngiyilondoloze uwu. gwema ikhodi embi, sithokozise kuwe~',
          'ngiyakwazi ukwenza izivivinyo, ukuhlela amafayela, futhi ngivule ama-PRs e-pwease-wook. nje usho umyalo, mngane uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Sishintsha ini namuhla?',
        'Ucabangani?',
        'OpenAmer kufanele ibheke ini?',
        'Siqale kuphi?',
        'Yini edinga ukunakwa?'
      ],
      bodies: [
        'Thumela iphutha, igatsha, uhlelo, noma umbono ongacacile. Ngizohlola irepo bese ngikwenza kube isinyathelo esilandelayo esiqondile.',
        'Letha ikhodi, umbuzo, noma ingxenye ebambekile. Ngizohlola isimo ngaphambi kokwenza izinguquko.',
        'Thumela umsebenzi, indlela ehlulekayo, noma uhlelo olungaphelele. Ngizosiza ukukwenza kube isenzo.',
        'Letha inkinga, umgomo, noma ifayela. Ngizohlola kuqala bese ngigcina isinyathelo esilandelayo siqondile.',
        'Thumela umongo onawo. Ngizosiza ukuwuhlela ube uhlelo noma isixazululo.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} imodi ivuliwe. Sisebenze ini?',
        'Yini ${label} OpenAmer okudinga ukuyibona?',
        'Imodi ye-${label} ilungile.',
        'Yini okufanele i-${label} OpenAmer ibhekane nayo?',
        'Siqale kuphi?'
      ],
      bodies: [
        'Thumela umsebenzi, ifayela, noma umbono ongacacile. Ngizosebenzisa izwi lakho elilungisiwe futhi ngigcine umsebenzi usekelwe kule repo.',
        'Letha umongo noma ingxenye ebambekile. Ngizojwayelana nobuntu bakho obulungisiwe.',
        'Thumela inkinga, ifayela, noma umbono. Ngizolandela ubuntu obulungise.',
        'Beka umsebenzi lapha. Ngizogcina umsebenzi usekelwe kurepo.',
        'Nginike umongo futhi ngizophendula ngemodi ye-${label}.'
      ]
    }
  },
  menu: {
    file: 'Ifayela',
    view: 'Buka',
    agent: 'I-ejenti',
    help: 'Usizo',
    newSession: 'Iseshini entsha',
    settings: 'Izilungiselelo',
    sidebar: 'Ibha eseceleni',
    fileBrowser: 'Isiphequluli samafayela',
    layoutEditor: 'Umhleli wesakhiwo',
    skills: 'Amakhono',
    cron: 'Imisebenzi ehleliwe',
    profiles: 'Amaphrofayili',
    agents: 'Ama-ejenti',
    artifacts: 'Izinto ezikhiqiziwe',
    keybinds: 'Izifinyezo zekhibhodi',
    about: 'Mayelana ne-OpenAmer',
    search: 'Sesha',
    language: 'Ulimi',
    theme: 'Itimu',
    themeLight: 'Okukhanyayo',
    themeDark: 'Okumnyama',
    themeSystem: 'Uhlelo'
  }
})
