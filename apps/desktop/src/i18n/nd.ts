import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// nd — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const nd = defineLocale({
  commandCenter: {
    branches: 'Amagatsha',
    commands: 'Imiyalo',
    commandCenter: 'Isikhungo Semiyalo',
    appearance: 'Ukubonakala',
    settings: 'Izilungiselelo',
    changeTheme: 'Shintsha ithimu',
    changeColorMode: 'Shintsha imodi yombala…',
    pets: {
      title: 'Izilwane ezifuywayo',
      placeholder: 'Sesha izilwane ezifuywayo…',
      loading: 'Kulayisha igalari ye-petdex…',
      error: 'Akukwazanga ukufinyelela igalari ye-petdex.',
      staleBackend:
        'Qala kabusha i-OpenAmer ukuze usebenzise izilwane ezifuywayo — ingxenye engemuva yandulela lesi sici.',
      empty: 'Azikho izilwane ezifuywayo ezihambelanayo.',
      turnOff: 'Cima',
      turnOn: 'Vula',
      installed: 'Kufakiwe',
      generatedTag: 'Kukhiqiziwe',
      adoptFailed: 'Akukwazanga ukwamukela leso silwane.',
      toggleFailed: 'Akukwazanga ukushintsha isimo sesilwane.',
      noneAvailable: 'Azikho izilwane ezifuywayo ezikhona — khetha esinye ngezansi ukuze ufake.'
    },
    generatePet: {
      title: 'Khiqiza isilwane esifuywayo',
      placeholder: 'Chaza isilwane esifuywayo ozosikhiqiza…',
      promptHint: 'Bhala incazelo, bese ucindezela u-Enter ukuze udwebe ukubukeka okune.',
      readyHint: 'Cindezela u-Enter ukuze udwebe ukubukeka okune encazelweni yakho.',
      generate: 'Khiqiza',
      generating: 'Kuyakhiqiza…',
      retry: 'Zama futhi',
      hatch: 'Qandela',
      spawning: 'Kuyazalisa…',
      hatching: 'Kuqandela isilwane sakho…',
      hatchingSub: 'Kuyasiphilisa…',
      hatched: 'Siqandelile!',
      hatchComposing: 'Kuyahlanganiswa…',
      hatchSaving: 'Sekuseduze…',
      namePlaceholder: 'Qamba isilwane sakho',
      staleBackend: 'Buyekeza i-OpenAmer ukuze ikhiqize izilwane ezifuywayo.',
      backgroundHint: 'Ungavala lokhu — i-OpenAmer izokwazisa uma sekuqediwe.',
      slowProviderHint: 'Lokhu kungathatha imizuzu eminingi',
      remix: 'Xuba kabusha',
      remixConfirmTitle: 'Xuba kabusha lokhu kubukeka?',
      remixConfirmBody:
        'Lokhu kukhiqiza isethi entsha yamadrafti kusetshenziswa lokhu njengesiqalo. Kungathatha imizuzu eminingi.',
      genericError: 'Ukukhiqiza kwehlulekile — zama futhi noma khetha isiphakamiso.',
      referenceImageTooLarge: 'Isithombe sereferensi sikhulu kakhulu. Sebenzisa esingaphansi kwe-16 MB.',
      referenceImageInvalid: 'Asikwazanga ukufunda leso sithombe sereferensi. Zama i-PNG, JPG, WebP, noma GIF.',
      adopt: 'Yamukela',
      startOver: 'Qala kabusha',
      hatchRow: (_state, done, total) => `Kudwetshwa isigaba ${done} kokungu-${total}…`
    },
    sectionEntries: {
      usage: {
        title: 'Iphaneli yokusetshenziswa',
        detail: 'Amathokheni, izindleko, nomsebenzi wamakhono'
      },
      sessions: {
        title: 'Iphaneli yamaseshini',
        detail: 'Sesha, gxilisa, futhi ulawule amaseshini'
      },
      system: {
        title: 'Iphaneli yesistimu',
        detail: 'Isimo se-Gateway, amalogi, qala kabusha/vuselela'
      }
    },
    providerNavigate: 'Zulazula',
    providerSessions: 'Izeshini',
    refresh: 'Vuselela',
    refreshing: 'Iyavuselela...',
    noResults: 'Akukho miphumela ehambelanayo etholakeleyo.',
    pinSession: 'Phina iseshini',
    unpinSession: 'Susa iseshini ekupinweni',
    exportSession: 'Khipha iseshini',
    deleteSession: 'Susa iseshini',
    noSessions: 'Akukho zeshini okwamanje.',
    gatewayRunning: 'Isango lokuthumela imiyalezo liyasebenza',
    gatewayStopped: 'Isango lokuthumela imiyalezo limisiwe',
    restartGateway: 'Qalisa kabusha isango',
    gatewayRestartFailed: 'Ukuqalisa kabusha isango kuhlulekile.',
    updateOpenAmer: 'Buyekeza OpenAmer',
    actionRunning: 'Iyasebenza',
    actionDone: 'Kuqediwe',
    actionFailed: 'Kuhlulekile',
    actionStartedWaiting: 'Isenzo siqaliwe, silindele isimo...',
    loadingStatus: 'Ilayisha isimo...',
    recentLogs: 'Amalogi akamuva',
    noLogs: 'Akukho malogi alayishiwe okwamanje.',
    statSessions: 'Izeshini',
    statApiCalls: 'Izingcingo ze-API',
    statTokens: 'Amathokheni angenayo/aphumayo',
    statCost: 'Isilinganiso sezindleko',
    loadingUsage: 'Ilayisha ukusetshenziswa...',
    retry: 'Zama futhi',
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
    installTheme: {
      title: 'Faka itimu…',
      pageTitle: 'Faka itimu',
      placeholder: 'Sesha ku-VS Code Marketplace...',
      loading: 'Kuseshwa ku-Marketplace...',
      error: 'Asikwazanga ukufinyelela ku-Marketplace.',
      empty: 'Awekho amatheme ahambelanayo.',
      install: 'Faka',
      installing: 'Kuyafakwa...',
      installed: 'Kufakiwe',
      installs: count => `${count} ukufakwa`
    },
    settingsFields: 'Izinkambu zezilungiselelo',
    mcpServers: 'Amaseva e-MCP',
    archivedChats: 'Izingxoxo ezigciniwe',
    sections: {
      maintenance: 'Ukunakekela',
      sessions: 'Amaseshini',
      system: 'Isistimu',
      usage: 'Ukusetshenziswa'
    },
    sectionDescriptions: {
      maintenance: 'Idiyagnostiki, izipele, umgcini, nedatha yenkumbulo',
      sessions: 'Sesha futhi ulawule amaseshini',
      system: 'Isimo, amalogi, nezenzo zesistimu',
      usage: 'Amathokheni, izindleko, nomsebenzi wamakhono ngokuhamba kwesikhathi'
    },
    nav: {
      newChat: {
        title: 'Iseshini entsha',
        detail: 'Qala iseshini entsha'
      },
      settings: {
        title: 'Izilungiselelo',
        detail: 'Hlela i-OpenAmer desktop'
      },
      skills: {
        title: 'Amakhono',
        detail: 'Amakhono, amathuluzi, namaseva e-MCP'
      },
      messaging: {
        title: 'Imiyalezo',
        detail: 'Hlela i-Telegram, Slack, Discord, nokunye'
      },
      artifacts: {
        title: 'Ama-artifact',
        detail: 'Phequlula imiphumela ekhiqiziwe'
      }
    },
    close: 'Vala isikhungo semiyalo',
    paletteTitle: 'Iphalethi yemiyalo',
    back: 'Emuva',
    searchPlaceholder: 'Sesha iiseshini, izibuko nezenzo',
    goTo: 'Iya ku',
    goToSession: 'Iya kuseshini',
    startInBranch: branch => `Ingxoxo entsha ku-${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Iiseshini ezisebenzayo ${count}`,
    days: count => `${count}usuku`,
    actualCost: cost => `kwangempela ${cost}`,
    noUsage: period => `Akukho kusetshenziswa ezinsukwini ezingu-${period} ezidlule.`,
    actions: count => `${count} izenzo`,
    logSearchPlaceholder: 'Hlunga imigqa yelogi...',
    maintenance: {
      runOps: 'Ukuxilonga',
      doctor: 'Qalisa i-doctor',
      doctorDesc: 'Hlola impilo yokufakwa, ikhonfigi nabahlinzeki',
      securityAudit: 'Ukucwaninga kwezokuphepha',
      securityAuditDesc: 'Skena ikhonfigi namakhono ukuze uthole izilungiselelo eziyingozi',
      backup: 'Dala isipele',
      backupDesc: 'Finya ikhonfigi, izinkumbulo, amakhono nezeshini zibe i-zip',
      debugShare: 'Yabelana ngokulungisa',
      debugShareDesc:
        'Layisha umbiko ohlinzekiwe kanye namalogi, uthole izixhumanisi zokwabelana (kuzicima ngokuzenzakalela ngemva kwamahora angu-6)',
      debugShareRunning: 'Kulayishwa umbiko wokulungisa...',
      debugShareLinks: 'Izixhumanisi zokwabelana',
      debugShareFailed: 'Ukuthumela umbiko wokulungisa kwehlulekile',
      copyLink: 'Kopisha isixhumanisi',
      linkCopied: 'Isixhumanisi sikopishiwe',
      curator: 'Umqaphi wamakhono',
      curatorDesc: 'Ukubuyekeza kwangemuva okugcina amakhono endala adalwe yi-agent',
      curatorPaused: 'Kumisiwe',
      curatorActive: 'Kuyasebenza',
      curatorDisabled: 'Kukhubaziwe',
      curatorLastRun: when => `Ukugijima kokugcina ${when}`,
      curatorNeverRan: 'Akukaze kugijime',
      pause: 'Misa',
      resume: 'Qhubeka',
      runNow: 'Gijimisa manje',
      memoryData: 'Idatha yenkumbulo',
      memoryDataDesc: 'Amafayela enkumbulo angaphakathi afakwa kuyo yonke iseshini',
      memoryProvider: name => `Umhlinzeki osebenzayo: ${name}`,
      builtinMemory: 'kwangaphakathi',
      memoryFile: 'Inkumbulo ye-agent (MEMORY.md)',
      userFile: 'Iphrofayili yomsebenzisi (USER.md)',
      bytes: size => size,
      empty: 'akukho lutho',
      resetMemory: 'Setha inkumbulo kabusha',
      resetUser: 'Setha iphrofayili kabusha',
      resetAll: 'Setha kokubili kabusha',
      resetConfirm: target => `Cima ${target}? Lokhu akukwazi ukuhlehliswa.`,
      resetDone: files => `Kucinywe ${files}.`,
      resetFailed: 'Ukusetha inkumbulo kabusha kwehlulekile',
      actionStarted: name => `${name} iqalile — kulandelwa ilogi...`,
      actionFailed: name => `${name} yehlulekile ukuqalisa`,
      running: 'Kuyagijima...',
      viewLog: 'Ilogi yezenzo'
    }
  },
  updates: {
    applyStatus: {
      noReturn: 'I-backend ayibuyelanga ku-inthanethi. Ukubuyekeza kungenzeka akuphelanga — hlola ihost ye-backend.',
      preparing: 'Kubuyekezwa i-backend…',
      pulling: 'I-backend iyabuyekezwa…',
      restarting: 'I-backend iyaqalisa kabusha ukulayisha ibuyekezo…',
      notAvailable: 'Ukubuyekeza akutholakali kule backend.',
      failed: 'Ukubuyekeza i-backend kwehlulekile.'
    },
    appErrors: {
      updateLocked:
        'Ukubuyekeza kumisiwe: elinye iwindi le-OpenAmer noma itheminali egijima i-openamer ibambe lokhu kufakwa. Yivala bese uzama futhi.',
      updateFailed: 'Ukubuyekeza akuphelanga. Ungakhathazeki — akukho okulahlekile. Ungazama futhi manje.'
    },
    stages: {
      idle: 'Kuyalungiselelwa…',
      prepare: 'Kuyalungiselelwa…',
      fetch: 'Kuyalandwa…',
      pull: 'Kuseduze…',
      pydeps: 'Kuyaqedwa…',
      update: 'Kubuyekezwa i-OpenAmer…',
      rebuild: 'Kwakhiwa kabusha i-app ye-desktop…',
      restart: 'Kuqaliswa kabusha i-OpenAmer…',
      done: 'Ukubuyekeza kuphelile',
      manual: 'Buyekeza kutheminali yakho',
      guiSkew: 'Buyekeza i-app ye-desktop',
      error: 'Ukubuyekeza kumisiwe'
    },
    checking: 'Kuseshwa izibuyekezo…',
    checkFailedTitle: 'Akukwazanga ukuhlola izibuyekezo',
    tryAgain: 'Zama futhi',
    notAvailableTitle: 'Ukubuyekeza akutholakali',
    unsupportedMessage: 'Le nguqulo ye-OpenAmer ayikwazi ukuzibuyekeza ngaphakathi kwe-app.',
    connectionRetry: 'Hlola uxhumano lwakho bese uzama futhi.',
    latestBody: 'Usebenzisa inguqulo yakamuva.',
    latestBodyBackend: 'I-backend isebenzisa inguqulo yakamuva.',
    allSetTitle: 'Usulungile',
    availableTitle: 'Kukhona ibuyekezo elitsha',
    availableBody: 'Inguqulo entsha ye-OpenAmer ilungele ukufakwa.',
    availableTitleBackend: 'Kukhona ibuyekezo le-backend',
    availableBodyBackend: 'Inguqulo entsha ye-backend ye-OpenAmer exhunyiwe ilungele ukufakwa.',
    availableBodyNoChangelog: 'Inguqulo entsha ilungile. Amanothi okukhishwa awatholakali kulolu hlobo lokufakwa.',
    updateNow: 'Buyekeza manje',
    maybeLater: 'Mhlawumbe kamuva',
    moreChanges: count => `+ kufakiwe ${count} ushintsho${count === 1 ? '' : 's'} olunye.`,
    manualTitle: 'Buyekeza kutheminali yakho',
    manualBody:
      'Ufake i-OpenAmer ngomugqa wemiyalo, ngakho ukubuyekeza kugijima lapho futhi. Namathisela lokhu kutheminali yakho:',
    manualPickedUp: 'I-OpenAmer izothatha inguqulo entsha uma uyivula ngokulandelayo.',
    guiSkewTitle: 'Buyekeza i-app ye-desktop',
    guiSkewBody:
      'I-backend ibuyekezwe, kodwa le phakheji ye-app ye-desktop ayishintshwanga. Buyekeza noma faka futhi i-app ye-desktop ye-OpenAmer (i-AppImage / .deb / .rpm yakho) ukuze ihambisane.',
    copy: 'Kopisha',
    copied: 'Kukopishiwe',
    done: 'Kuqediwe',
    applyingBody:
      'Isibuyekezi se-OpenAmer sithatha indawo kuwindi laso futhi sivule i-OpenAmer ngokuzenzakalela uma siqedile. Ngicela ungayivuli wena i-OpenAmer ngesikhathi ibuyekezwa.',
    applyingBodyBackend:
      'I-backend ekude isebenzisa ibuyekezo futhi izoqalisa kabusha. I-OpenAmer ixhuma futhi ngokuzenzakalela uma ibuyile.',
    applyingClose: 'Leli windi lizovalwa ngesikhathi ukubuyekeza kugijima, bese i-OpenAmer ivuleka yona ngokwayo.',
    errorTitle: 'Ukubuyekeza akuphelelanga',
    errorBody: 'Ungakhathazeki — akukho okulahlekile. Ungazama futhi manje.',
    notNow: 'Hhayi manje'
  },
  install: {
    stageStates: {
      pending: 'Kulindile',
      running: 'Kuyafakwa',
      succeeded: 'Kuqediwe',
      skipped: 'Kweqiwe',
      failed: 'Kuhlulekile'
    },
    oneTimeTitle: 'OpenAmer idinga ukufakwa kanye',
    installCommand: 'Umyalo wokufaka',
    copyCommand: 'Kopisha umyalo',
    viewDocs: 'Bona imibhalo yokufaka',
    installTo: 'Kuzofakwa ku',
    retryAfterRun: 'Ngiwusebenzisile -- zama futhi',
    setupChoiceTitle: 'Hlela i-OpenAmer Desktop',
    setupChoiceDesc:
      'Xhumanisa le app ne-gateway ye-OpenAmer osuvele uyisebenzisa, noma fakela i-OpenAmer kule khompyutha.',
    connectExistingTitle: 'Xhumana ne-OpenAmer ekhona',
    connectExistingShort: 'Xhumanisa ekhona',
    connectExistingDesc:
      'Sebenzisa i-backend ekude nge-token yeseshini noma ngokungena ngebrowser. Akukho kufakwa kwendawo okuzoqala.',
    installLocalTitle: 'Fakela i-OpenAmer endaweni',
    installLocalDesc: 'Landa i-OpenAmer, dala indawo yayo ye-Python, bese ugijimisa i-backend kule khompyutha.',
    localStartUnavailable: 'Ukufakwa kwendawo akukwazanga ukuqala. Qala kabusha i-OpenAmer Desktop bese uzama futhi.',
    remoteSetupTitle: 'Xhumana ne-OpenAmer ekhona',
    remoteSetupDesc:
      'Faka i-URL ye-gateway yakho. I-OpenAmer Desktop izobona ukuthi idinga i-token noma ukungena ngebrowser.',
    remoteUrlTitle: 'URL ye-gateway',
    remoteUrlDesc: 'Sebenzisa i-base URL ye-gateway ye-OpenAmer, kufaka https:// uma ikude.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Kutholwa ukufakazela ubuqiniso be-gateway...',
    probeError: 'Akukwazekanga ukufinyelela kulelo gateway ye-OpenAmer.',
    identityProvider: 'umhlinzeki wakho wobuwena',
    authTitle: 'Ukufakazela ubuqiniso',
    authSignedIn: 'Ukungena ngebrowser kuqediwe.',
    connected: 'Kuxhunyiwe',
    signIn: 'Ngena',
    enterUrlFirst: 'Faka i-URL ye-gateway kuqala.',
    signInIncomplete: 'Iwindi lokungena lavalwa ngaphambi kokuphela kokufakazela ubuqiniso.',
    tokenTitle: 'I-token yeseshini',
    tokenDesc: 'Namathisela i-token yeseshini evela kufayela le-.env le-gateway ekude.',
    pasteSessionToken: 'Namathisela i-token yeseshini',
    incompleteSignInTest: 'Ngena ngaphambi kokuhlola le gateway evinjelwe i-OAuth.',
    unsupportedDesc: platform =>
      `Ukufakwa okuzenzakalelayo kokuqala akukatholakali ku-${platform}. Vula i-Terminal bese usebenzisa umyalo ongezansi, bese uvula le app futhi. Ukuvulwa okulandelayo kuzodlula lesi sinyathelo.`,
    authNeedsOauth: provider => `Ngena nge-${provider} ngaphambi kokuhlola le gateway.`,
    signInWith: provider => `Ngena nge-${provider}`,
    incompleteTokenTest: 'Faka ithokheni yeseshini ngaphambi kokuhlola le gateway.',
    testConnection: 'Hlola uxhumano',
    testSucceeded: (baseUrl, version) => `Kuxhunyiwe ku-${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Sebenzisa bese uxhuma futhi',
    backToSetup: 'Emuva',
    failedTitle: 'Ukufakwa kwehlulekile',
    settingUpTitle: 'Kulungiselelwa i-OpenAmer Agent',
    finishingTitle: 'Kuyaqedwa',
    failedDesc:
      'Esinye sezinyathelo zokufaka sehlulekile. Ku-Windows, lokhu kungenzeka uma enye i-CLI noma i-desktop ye-OpenAmer igijima. Misa zonke izinguqulo ze-OpenAmer ezigijimayo, bese uzama futhi. Hlola imininingwane ngezansi noma ilogi ye-desktop ukuze uthole umbhalo ogcwele.',
    activeDesc:
      'Lokhu ukulungiselelwa kwesikhathi esisodwa. Isifaki se-OpenAmer silanda izincikithi futhi silungiselela umshini wakho. Ukuvulwa okulandelayo kuzodlula lesi sinyathelo.',
    progress: (completed, total) => `Izingxenye ezingu-${completed} kokungu-${total} seziqediwe`,
    currentStage: stage => ` -- manje: ${stage}`,
    fetchingManifest: 'Kulandwa uhlu lwesifaki...',
    error: 'Iphutha',
    hideOutput: 'Fihla okukhishwe yisifaki',
    showOutput: 'Khombisa okukhishwe yisifaki',
    lines: count => `${count} umugqa${count === 1 ? '' : 's'}`,
    noOutput: 'Akukho okukhishiwe okwamanje.',
    cancelling: 'Kukhanselwa...',
    cancelInstall: 'Khansela ukufakwa',
    transcriptSaved: 'Umbhalo ogcwele ugcinwe ku-',
    copiedOutput: 'Kukopishiwe!',
    copyOutput: 'Kopisha okukhishiwe',
    reloadRetry: 'Layisha futhi bese uzama futhi'
  },
  modelPicker: {
    loadFailed: 'Akukwazekanga ukulayisha amamodeli',
    noAuthenticatedProviders: 'Akukho abaphakeli abaqinisekisiwe.',
    proNeedsSubscription: 'Amamodeli e-Pro adinga ukubhalisa okukhokhelwayo kwe-OpenAmer.',
    free: 'Mahhala',
    freeTier: 'Izinga lamahhala',
    priceTitle: 'Intengo yokufaka / yokuphuma ngesigidi samathokheni',
    wasPrice: 'kwakungu',
    title: 'Shintsha imodeli',
    current: 'okwamanje:',
    unknown: '(akwaziwa)',
    search: 'Hlunga abahlinzeki nezimodeli...',
    noModels: 'Azikho izimodeli ezitholakele.',
    addProvider: 'Engeza umhlinzeki',
    pro: 'Okuphambili'
  },
  modelVisibility: {
    title: 'Amamodeli',
    search: 'Sesha amamodeli',
    noAuthenticatedProviders: 'Akukho abaphakeli abaqinisekisiwe.',
    addProvider: 'Engeza umphakeli…'
  },
  shell: {
    windowControls: 'Izilawuli zewindi',
    paneControls: 'Izilawuli zepeni',
    appControls: 'Izilawuli zohlelo',
    modelMenu: {
      search: 'Sesha amamodeli',
      noModels: 'Akukho amamodeli atholakeleyo',
      editModels: 'Hlela amamodeli…',
      refreshModels: 'Vuselela amamodeli',
      fast: 'Okusheshayo'
    },
    modelOptions: {
      noOptions: 'Akukho izinketho zale modeli',
      options: 'Izinketho',
      thinking: 'Ukucabanga',
      fast: 'Okusheshayo',
      effort: 'Umzamo',
      minimal: 'Okuncane',
      low: 'Phansi',
      medium: 'Phakathi',
      high: 'Phezulu',
      xhigh: 'Phezulu kakhulu',
      max: 'Okuphezulu',
      ultra: 'Okwedlulele',
      updateFailed: 'Ukubuyekeza inketho yemodeli kwehlulekile',
      fastFailed: 'Ukubuyekeza imodi esheshayo kwehlulekile'
    },
    gatewayMenu: {
      gateway: 'Isango',
      connected: 'Kuxhunyiwe',
      connecting: 'Kuyaxhumana',
      offline: 'Akuxhunyiwe',
      inferenceReady: 'Ukucabanga kulungile',
      inferenceNotReady: 'Ukucabanga akukalungeli',
      checkingInference: 'Kuhlolwa ukucabanga',
      disconnected: 'Kunqanyuliwe',
      openSystem: 'Vula iphaneli yesistimu',
      connection: label => `Uxhumano: ${label}`,
      recentActivity: 'Umsebenzi wakamuva',
      viewAllLogs: 'Bona wonke amalogi →',
      messagingPlatforms: 'Izinkundla zemilayezo'
    },
    approvalMode: {
      title: 'Imodi yemvume',
      ariaLabel: mode => `Imodi yemvume: ${mode}`,
      manual: 'Ngesandla',
      manualDescription: 'Buza ngaphambi kwezenzo ezidinga imvume',
      smart: 'Kuhlakaniphile',
      smartDescription: 'Hlola izenzo ngokuzenzakalela bese ubuza uma kudingeka',
      off: 'Cimiwe',
      offDescription: 'Gijima ngaphandle kwezicelo zemvume'
    },
    statusbar: {
      unknown: 'akukaziwa',
      restart: 'qalisa kabusha',
      update: 'buyekeza',
      updateInProgress: 'Ukubuyekeza kusaqhubeka',
      commitsBehind: (count, branch) => `${count} i-commit${count === 1 ? '' : 's'} emuva kwe-${branch}`,
      desktopVersion: version => `OpenAmer Idesekithopu v${version}`,
      backendVersion: version => `I-backend v${version}`,
      clientLabel: version => `iklayenti v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Okukude: ${host}`,
      connectionCloud: host => `I-Cloud: ${host}`,
      connectionCloudTooltip: host => `Kuxhunyiwe ku-OpenAmer Cloud ku-${host} · chofoza ukuphatha`,
      connectionSshTooltip: host => `Kuxhunyiwe nge-SSH ku-${host} · chofoza ukuphatha`,
      connectionRemoteTooltip: host => `Kuxhunyiwe ku-backend ekude ${host} · chofoza ukuphatha`,
      backendLabel: version => `i-backend v${version}`,
      commit: sha => `i-commit ${sha}`,
      branch: branch => `igatsha ${branch}`,
      closeCommandCenter: 'Vala Isikhungo Semiyalo',
      openCommandCenter: 'Vula Isikhungo Semiyalo',
      showTerminal: 'Khombisa itheminali',
      hideTerminal: 'Fihla itheminali',
      gateway: 'I-gateway',
      gatewayReady: 'kulungile',
      gatewayNeedsSetup: 'kudinga ukulungiselelwa',
      gatewayChecking: 'kuyahlolwa',
      gatewayConnecting: 'kuyaxhuma',
      gatewayOffline: 'akuxhunyiwe',
      gatewayRestarting: 'kuyaqalisa kabusha…',
      gatewayTitle: 'Isimo se-gateway yokucabanga ye-OpenAmer',
      agents: 'Ama-agent',
      closeAgents: 'Vala ama-agent',
      openAgents: 'Vula ama-agent',
      subagents: count => `${count} i-subagent${count === 1 ? '' : 's'}`,
      failed: count => `${count} ehlulekile`,
      running: count => `${count} kuyagijima`,
      cron: 'Isheduli',
      openCron: 'Vula imisebenzi ye-cron',
      webhooks: 'Ama-webhook',
      openWebhooks: 'Vula ama-webhook',
      starmap: 'Igrafu Yenkumbulo',
      openStarmap: 'Vula igrafu yenkumbulo',
      turnRunning: 'Kuyagijima',
      currentTurnElapsed: 'Isikhathi esedlule somjikelezo wamanje',
      contextUsage: 'Ukusetshenziswa komongo',
      contextUsagePanel: {
        categories: {
          conversation: 'Ingxoxo',
          mcp: 'MCP',
          memory: 'Inkumbulo',
          rules: 'Imithetho',
          skills: 'Amakhono',
          subagent_definitions: 'Izincazelo zama-subagent',
          system_prompt: 'I-prompt yesistimu',
          tool_definitions: 'Izincazelo zamathuluzi'
        },
        empty: 'Akukho datha yomongo okwamanje',
        loading: 'Kulayishwa ukuhlukaniswa…',
        percentFull: percent => `${percent}% Kugcwele`,
        title: 'Ukusetshenziswa Komongo',
        tokenSummary: (used, max) => `${used} / ${max} Amathokheni`
      },
      openContextUsage: 'Vula ukuhlukaniswa kokusetshenziswa komongo',
      session: 'Iseshini',
      runtimeSessionElapsed: 'Isikhathi esedlule seseshini yokusebenza',
      yoloOn:
        'I-YOLO ivuliwe — kuvunywa ngokuzenzakalela imiyalo eyingozi. Chofoza ukuze uyicime. I-Shift+click iyiguqula kumhlaba wonke.',
      yoloOff:
        'I-YOLO icimiwe — chofoza ukuze uvume ngokuzenzakalela imiyalo eyingozi. I-Shift+click iyiguqula kumhlaba wonke.',
      modelNone: 'akukho',
      noModel: 'akukho modeli',
      switchModel: 'Shintsha imodeli',
      openModelPicker: 'Vula isikhethi semodeli',
      modelPinned: 'kuphiniwe nguwe; izingxoxo ezintsha zisebenzisa lokhu esikhundleni sokumisiwe kweZilungiselelo',
      modelTitle: (provider, model) => `Imodeli · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  onboarding: {
    apiKeyOptions: {
      gemini: {
        short: 'Izimodeli ze-Gemini',
        description: 'Ukufinyelela ngqo kuzimodeli ze-Google Gemini.'
      },
      xai: {
        short: 'Izimodeli ze-Grok',
        description: 'Ukufinyelela ngqo kuzimodeli ze-xAI Grok.'
      },
      local: {
        short: 'okuphethwe nguwe',
        description:
          'Khomba i-OpenAmer ku-endpoint yendawo noma ephethwe nguwe ehambisana ne-OpenAI (vLLM, llama.cpp, Ollama, njll).'
      },
      fireworks: {
        short: 'i-API yemodeli eqondile',
        description: 'Ukufinyelela okuqondile kumamodeli aphethwe yi-Fireworks AI.'
      },
      openrouter: {
        short: 'ukhiye okukodwa, amamodeli amaningi',
        description: 'Iphethe amakhulu amamodeli ngokhiye oyedwa. Kukuhle kokumisiwe kokufakwa okusha.'
      },
      openai: {
        short: 'Amamodeli ezinga le-GPT',
        description: 'Ukufinyelela okuqondile kumamodeli e-OpenAI.'
      }
    },
    backToSignIn: 'Buyela ekungeneni',
    getKey: 'Thola ukhiye',
    replaceCurrent: 'Shintsha inani lamanje',
    pasteApiKey: 'Namathisela ukhiye we-API',
    localApiKeyPlaceholder: 'Ukhiye we-API (okuzikhethela — kuphela uma i-endpoint yakho iwudinga)',
    couldNotSave: 'Akukwazekanga ukugcina imininingwane yokungena.',
    connecting: 'Iyaxhumana',
    update: 'Buyekeza',
    flowSubtitles: {
      pkce: 'Ivula isiphequluli sakho ukuze ungene, bese iqhubeka lapha',
      device_code: 'Ivula ikhasi lokuqinisekisa esipheqululini sakho — i-OpenAmer ixhumana ngokwayo',
      external: 'Ngena kanye kutheminali yakho, bese ubuya engxoxweni'
    },
    signInFailed: 'Ukungena kwehlulekile. Zama futhi.',
    pickDifferentProvider: 'Khetha umhlinzeki ohlukile',
    authorizeThere: 'Gunyaza i-OpenAmer lapho.',
    copyAuthCode: 'Kopa ikhodi yokugunyaza bese uyinamathisela ngezansi.',
    pasteAuthCode: 'Namathisela ikhodi yokugunyaza',
    reopenAuthPage: 'Vula futhi ikhasi lokugunyaza',
    reopenSignInPage: 'Vula futhi ikhasi lokungena',
    waitingAuthorize: 'Silindele ukuthi ugunyaze...',
    signedIn: 'Sengingenile',
    reopenVerification: 'Vula futhi ikhasi lokuqinisekisa',
    copy: 'Kopa',
    defaultModel: 'Imodeli ezenzakalelayo',
    freeTier: 'Izinga lamahhala',
    free: 'Mahhala',
    change: 'Shintsha',
    startChatting: 'Qala',
    headerTitle: 'Ake sikulungiselele i-OpenAmer Agent',
    headerDesc: 'Xhuma umhlinzeki wemodeli ukuze uqale ukuxoxa. Izinketho eziningi zithatha ukuchofoza kanye.',
    preparingInstall: 'I-OpenAmer iyaqeda ukufaka. Lokhu ngokuvamile kuthatha ngaphansi komzuzu ekuqaleni.',
    starting: 'Kuqaliswa i-OpenAmer…',
    lookingUpProviders: 'Kuseshwa abahlinzeki...',
    collapse: 'Goqa',
    otherProviders: 'Abanye abahlinzeki',
    haveApiKey: 'Nginokhiye we-API',
    chooseLater: 'Ngizokhetha umhlinzeki kamuva',
    recommended: 'Kunconywa',
    connected: 'Kuxhunyiwe',
    featuredPitch:
      'Ukubhalisela okukodwa, amamodeli aphambili angaphezu kuka-300 — indlela enconywayo yokusebenzisa i-OpenAmer',
    fireworksPitch: 'I-API yemodeli eqondile — amamodeli aphambili aphethwe yi-Fireworks',
    openRouterPitch: 'Ukhiye okukodwa, amakhulu amamodeli — okumisiwe okuqinile',
    startingSignIn: provider => `Kuqaliswa ukungena kwe-${provider}...`,
    verifyingCode: provider => `Kuqinisekiswa ikhodi yakho ne-${provider}...`,
    connectedProvider: provider => `${provider} ixhunyiwe`,
    connectedPicking: provider => `${provider} ixhunyiwe. Kukhethwa imodeli ekumisiwe...`,
    signInWith: provider => `Ngena nge-${provider}`,
    openedBrowser: provider => `Sivule i-${provider} esipheqululini sakho.`,
    autoBrowser: provider =>
      `Sivule i-${provider} esipheqululini sakho. Gunyaza i-OpenAmer lapho bese uxhumeka ngokuzenzakalela — akukho okufanele ukukopishe noma unamathisele.`,
    externalPending: provider =>
      `${provider} ingena nge-CLI yayo. Sebenzisa lo myalo kutheminali, bese ubuya ukhethe "Sengingenile":`,
    deviceCodeOpened: provider => `Sivule i-${provider} esipheqululini sakho. Faka le khodi lapho:`,
    pro: 'Okuphambili',
    price: (input, output) => `${input} in / ${output} out nge-Mtok`,
    docs: provider => `imibhalo ye-${provider}`
  },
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
    collapse: 'Goqa',
    confirm: 'Qinisekisa',
    connect: 'Xhuma',
    connecting: 'Kuyaxhuma',
    continue: 'Qhubeka',
    copied: 'Kukopishiwe',
    copy: 'Kopisha',
    copyFailed: 'Ukukopisha kwehlulekile',
    delete: 'Cima',
    docs: 'Imibhalo',
    done: 'Kuqediwe',
    error: 'Iphutha',
    expand: 'Nweba',
    failed: 'Kwehlulekile',
    formatJson: 'Hlela i-JSON',
    free: 'Mahhala',
    loading: 'Kuyalayisha…',
    notSet: 'Akukabekwa',
    refresh: 'Vuselela',
    remove: 'Susa',
    replace: 'Faka esikhundleni',
    retry: 'Zama futhi',
    run: 'Qalisa',
    send: 'Thumela',
    set: 'Beka',
    skip: 'Dlula',
    update: 'Buyekeza',
    tryHint: term => `Zama “${term}”`,
    on: 'Ivuliwe',
    off: 'Icimiwe'
  },
  fileMenu: {
    revealFinder: 'Veza ku-Finder',
    revealExplorer: 'Veza ku-File Explorer',
    revealFileManager: 'Vula ifolda equkethe',
    revealInSidebar: 'Veza kuhlu lwamafayela',
    copyPath: 'Kopisha indlela',
    copyRelativePath: 'Kopisha indlela ehambelanayo',
    rename: 'Qamba kabusha…',
    delete: 'Cima',
    renameTitle: 'Qamba kabusha',
    renameLabel: 'Ibizo elitsha',
    deleteTitle: name => `Cima ${name}?`,
    deleteBody: 'Kuzothuthelwa kudoti — ungakubuyisela khona.',
    pathCopied: 'Indlela ikopishiwe'
  },
  boot: {
    ready: 'I-OpenAmer Desktop isilungile',
    desktopBootFailedWithMessage: message => `Ukuvula i-Desktop kwehlulekile: ${message}`,
    steps: {
      connectingGateway: 'Kuxhunyaniswa i-gateway ye-desktop ebukhoma',
      loadingSettings: 'Kulayishwa izilungiselelo ze-OpenAmer',
      loadingSessions: 'Kulayishwa iiseshini zakamuva',
      startingDesktopConnection: 'Kuqaliswa uxhumano lwe-desktop',
      startingOpenAmerDesktop: 'Kuqaliswa i-OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Inqubo yasemuva ye-OpenAmer iphumile.',
      backgroundExitedDuringStartup: 'Inqubo yasemuva ye-OpenAmer iphumile ngesikhathi sokuqalisa.',
      backendStopped: 'I-backend imile',
      desktopBootFailed: 'Ukuvula i-Desktop kwehlulekile',
      gatewayConnectionLost: 'Uxhumano ne-gateway lulahlekile',
      gatewaySignInRequired: 'Kudingeka ukungena kwi-gateway',
      ipcBridgeUnavailable: 'Ibhuloho le-IPC le-desktop alitholakali.'
    },
    failure: {
      title: 'I-OpenAmer ayikwazanga ukuqalisa',
      description:
        'I-gateway yasemuva ayizange ivuke. Zama esinye sezinyathelo zokulungisa ngezansi. Akukho la okucima izingxoxo noma izilungiselelo zakho.',
      remoteTitle: 'Kudingeka ukungena kwi-gateway ekude',
      remoteDescription:
        'Iseshini yakho ye-gateway ekude isiphelile. Ngena futhi ukuze uxhume kabusha. Akukho la okucima izingxoxo noma izilungiselelo zakho.',
      retry: 'Zama futhi',
      repairInstall: 'Lungisa ukufakwa',
      useLocalGateway: 'Sebenzisa i-gateway yasekhaya',
      gatewaySettings: 'Izilungiselelo ze-gateway',
      back: 'Emuva',
      openLogs: 'Vula amalogi',
      repairHint: 'Ukulungisa kuphinda kusebenzise isifaki futhi kungathatha imizuzu embalwa kumshini omutsha.',
      remoteSignInHint: signInLabel =>
        `Kuphuma kuseshini egciniwe yesiphequluli esikude, bese kuvula ${signInLabel}. Sebenzisa i-gateway yasekhaya ukuze ushintshele ku-backend ehambisana nayo.`,
      signOutAndSignIn: 'Phuma & ngena',
      remoteFailureHint:
        'Hlola i-URL ye-gateway nokungena ngaphansi kwezilungiselelo ze-Gateway, noma shintshela kwi-gateway yasekhaya.',
      hideRecentLogs: 'Fihla amalogi akamuva',
      showRecentLogs: 'Khombisa amalogi akamuva',
      signedInTitle: 'Ungenile',
      signedInMessage: 'Kuxhunyaniswa kabusha ne-gateway ekude…',
      signInIncompleteTitle: 'Ukungena akukapheleli',
      signInIncompleteMessage: 'Iwindi lokungena lavalwa ngaphambi kokuba ukuqinisekisa kuphele.',
      signInFailed: 'Ukungena kwehlulekile',
      signInToRemoteGateway: 'Ngena kwi-gateway ekude',
      signInWithProvider: provider => `Ngena nge-${provider}`,
      identityProvider: 'umhlinzeki wakho wobuqiniso'
    }
  },
  notifications: {
    region: 'Izaziso',
    hide: 'Fihla',
    show: 'Khombisa',
    more: count => `${count} ezinye ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Sula konke',
    dismiss: 'Lahla isaziso',
    details: 'Imininingwane',
    copyDetail: 'Kopisha imininingwane',
    copyDetailFailed: 'Akukwazanga ukukopisha imininingwane yesaziso',
    backendOutOfDateTitle: 'I-backend isiphelelwe yisikhathi',
    backendOutOfDateMessage:
      'I-backend yakho ye-OpenAmer indala kunele build ye-desktop futhi ingase ingasebenzi kahle. Buyekeza ukuze zihambisane.',
    installMethodUnsupportedTitle: 'Indlela yokufaka engasekelwe',
    updateOpenAmer: 'Buyekeza i-OpenAmer',
    updateReadyTitle: 'Ukubuyekeza kulungile',
    updateReadyMessage: count => `${count} ushintsho olutsha${count === 1 ? '' : 's'} lukhona.`,
    seeWhatsNew: 'Bona okusha',
    errors: {
      elevenLabsNeedsKey: 'I-ElevenLabs STT idinga i-ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'I-ElevenLabs yanqaba ukhiye we-API (401).',
      gatewayAuthFailed: 'Ukuqinisekisa kwe-gateway kwehlulekile — hlola i-API_SERVER_KEY yakho.',
      methodNotAllowed:
        'I-backend ye-desktop yanqaba leso sicelo (405 Method Not Allowed). Zama ukuqalisa kabusha i-OpenAmer Desktop.',
      microphonePermission: 'Imvume yemakrofoni yanqatshwa.',
      openaiRejectedApiKey: 'I-OpenAI yanqaba ukhiye we-API.',
      openaiRejectedApiKeyWithStatus: status => `I-OpenAI yanqaba ukhiye we-API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'I-OpenAI TTS idinga i-VOICE_TOOLS_OPENAI_KEY noma i-OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Lungiselela ukuguqula izwi libe ngumbhalo ukuze usebenzise imodi yezwi.',
      couldNotStartSession: 'Akukwazanga ukuqalisa iseshini yezwi',
      microphoneAccessDenied: 'Ukufinyelela kwemakrofoni kunqatshiwe.',
      microphoneConstraintsUnsupported: 'Imikhawulo yemakrofoni ayisekelwe yilesi sisetshenziswa.',
      microphoneFailed: 'Imakrofoni yehlulekile',
      microphoneInUse: 'Imakrofoni isivele isetshenziswa olunye uhlelo.',
      microphonePermissionDenied: 'Imvume yemakrofoni yanqatshwa.',
      microphoneStartFailed: 'Akukwazanga ukuqalisa ukurekhoda ngemakrofoni.',
      microphoneUnsupported: 'Lesi sikhathi sokusebenza asisekeli ukurekhoda ngemakrofoni.',
      noMicrophone: 'Ayikho imakrofoni etholakele.',
      noSpeechDetected: 'Akukho nkulumo etholakele',
      playbackFailed: 'Ukudlala kwezwi kwehlulekile',
      recordingFailed: 'Ukurekhoda kwezwi kwehlulekile',
      transcriptionFailed: 'Ukuguqulwa kwezwi kube ngumbhalo kwehlulekile',
      transcriptionUnavailable: 'Ukuguqulwa kwezwi kube ngumbhalo akukatholakali okwamanje.',
      tryRecordingAgain: 'Zama ukurekhoda futhi.',
      unavailable: 'Izwi alitholakali'
    },
    native: {
      approvalTitle: 'Kudingeka imvume',
      approveAction: 'Vuma',
      rejectAction: 'Nqaba',
      inputTitle: 'Kudingeka okokufaka',
      inputBody: 'I-OpenAmer ilinde impendulo yakho.',
      turnDoneTitle: 'I-OpenAmer iqedile',
      turnDoneBody: 'Impendulo isilungile.',
      turnErrorTitle: 'Umjikelezo wehlulekile',
      backgroundDoneTitle: 'Umsebenzi wasemuva uqedile',
      backgroundFailedTitle: 'Umsebenzi wasemuva wehlulekile',
      creditsTitle: 'Amakhredithi'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Ukudweba ngesofthiwe kuyasebenza — kutholakele isibonisi esikude (${reason}). Ukusheshiswa kwe-GPU kucinyiwe ukuze kuvinjelwe ukugqamuka.`
  },
  billingBlock: {
    titleOpenamer: 'Amakhredithi e-OpenAmer aphelile',
    titleProvider: provider => `Amakhredithi aphelile — ${provider}`,
    fallbackMessage: 'I-akhawunti yakho ayinamakhredithi. Engeza amakhredithi ukuze uqhubeke.',
    openBilling: 'Vula ukukhokha',
    addCredits: 'Engeza amakhredithi',
    dismiss: 'Lahla'
  },
  titlebar: {
    hideSidebar: 'Fihla uhlangothi',
    showSidebar: 'Khombisa uhlangothi',
    search: 'Sesha',
    searchTitle: 'Sesha iiseshini, izibuko nezenzo',
    swapSidebarSides: 'Shintsha izinhlangothi zohlangothi',
    swapSidebarSidesTitle: 'Shintsha izinhlangothi zama-iseshini nesiphequluli samafayela',
    hideRightSidebar: 'Fihla uhlangothi lwesokudla',
    showRightSidebar: 'Khombisa uhlangothi lwesokudla',
    muteHaptics: 'Cima imizwa yokuthinta',
    unmuteHaptics: 'Vula imizwa yokuthinta',
    openSettings: 'Vula izilungiselelo',
    openStarmap: 'Vula igrafu yenkumbulo',
    openKeybinds: 'Izinqamuleli zekhibhodi',
    layoutEditor: 'Umhleli wesakhiwo',
    layoutEditorTitle: 'Umhleli wesakhiwo — ukuchofoza nge-⌘ kusetha isakhiwo kabusha',
    minimize: 'Nciphisa',
    maximize: 'Khulisa',
    closeWindow: 'Vala'
  },
  keybinds: {
    title: 'Izinqamuleli zekhibhodi',
    subtitle: open => `Chofoza isinqamuleli ukuze usibophe kabusha · ${open} ivula leli phaneli futhi.`,
    search: 'Sesha izinqamuleli…',
    rebind: 'Bopha kabusha',
    reset: 'Setha kabusha kokumisiwe',
    resetAll: 'Setha konke kabusha',
    pressKey: 'Cindezela ukhiye…',
    set: 'kusethiwe',
    conflictWith: label => `Kuboshelwe futhi ku-“${label}”`,
    categories: {
      composer: 'Umqambi',
      profiles: 'Amaphrofayili',
      session: 'Iseshini',
      navigation: 'Ukuzulazula',
      view: 'Umbono'
    },
    actions: {
      'keybinds.openPanel': 'Vula izinqamuleli zekhibhodi',
      'nav.commandPalette': 'Vula iphalethi yemiyalo',
      'nav.commandCenter': 'Vula isikhungo semiyalo',
      'nav.settings': 'Vula izilungiselelo',
      'nav.profiles': 'Vula amaphrofayili',
      'nav.skills': 'Vula amakhono',
      'nav.messaging': 'Vula imilayezo',
      'nav.artifacts': 'Vula ama-artifact',
      'nav.cron': 'Vula imisebenzi ehleliwe',
      'nav.agents': 'Vula ama-agent',
      'session.new': 'Iseshini entsha',
      'session.newTab': 'Ithebhu entsha yeseshini',
      'session.newWindow': 'Iwindi elitsha',
      'session.next': 'Iseshini elandelayo',
      'session.prev': 'Iseshini edlule',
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
      'session.togglePin': 'Phina / phina kabusha iseshini yamanje',
      'workspace.newWorktree': 'I-worktree entsha',
      'composer.focus': 'Gxila kumqambi',
      'composer.modelPicker': 'Vula isikhethi semodeli',
      'composer.voice': 'Qalisa / misa ingxoxo yezwi',
      'view.toggleSidebar': 'Guqula uhlangothi lwama-iseshini',
      'view.toggleRightSidebar': 'Guqula isiphequluli samafayela',
      'view.toggleReview': 'Guqula iphaneli yokubuyekeza',
      'view.showFiles': 'Khombisa isiphequluli samafayela',
      'view.showTerminal': 'Guqula itheminali',
      'view.newTerminal': 'Itheminali entsha',
      'view.nextTerminal': 'Itheminali elandelayo',
      'view.prevTerminal': 'Itheminali edlule',
      'view.closeTerminal': 'Vala itheminali',
      'view.terminalSelection': 'Thumela okukhethiwe kutheminali kumqambi',
      'view.closeTab': 'Vala ithebhu',
      'view.reopenTab': 'Vula ithebhu evaliwe futhi',
      'view.flipPanes': 'Shintsha izinhlangothi zohlangothi',
      'appearance.toggleMode': 'Guqula okukhanyayo / okumnyama',
      'profile.default': 'Tshintshela kuphrofayili ekumisiwe',
      'profile.switch.1': 'Tshintshela kuphrofayili 1',
      'profile.switch.2': 'Tshintshela kuphrofayili 2',
      'profile.switch.3': 'Tshintshela kuphrofayili 3',
      'profile.switch.4': 'Tshintshela kuphrofayili 4',
      'profile.switch.5': 'Tshintshela kuphrofayili 5',
      'profile.switch.6': 'Tshintshela kuphrofayili 6',
      'profile.switch.7': 'Tshintshela kuphrofayili 7',
      'profile.switch.8': 'Tshintshela kuphrofayili 8',
      'profile.switch.9': 'Tshintshela kuphrofayili 9',
      'profile.switch.10': 'Tshintshela kuphrofayili 10',
      'profile.switch.11': 'Tshintshela kuphrofayili 11',
      'profile.switch.12': 'Tshintshela kuphrofayili 12',
      'profile.switch.13': 'Tshintshela kuphrofayili 13',
      'profile.switch.14': 'Tshintshela kuphrofayili 14',
      'profile.switch.15': 'Tshintshela kuphrofayili 15',
      'profile.switch.16': 'Tshintshela kuphrofayili 16',
      'profile.switch.17': 'Tshintshela kuphrofayili 17',
      'profile.switch.18': 'Tshintshela kuphrofayili 18',
      'profile.next': 'Kuphrofayili elandelayo',
      'profile.prev': 'Kuphrofayili edlule',
      'profile.toggleAll': 'Guqula umbono wamaphrofayili onke',
      'profile.create': 'Dala iphrofayili',
      'composer.send': 'Thumela umlayezo',
      'composer.newline': 'Faka umugqa omutsha',
      'composer.steer': 'Qondisa umjikelezo ogijimayo',
      'composer.queue': 'Beka umlayezo emgqeni',
      'composer.sendQueued': 'Thumela umjikelezo olandelayo osemgqeni',
      'composer.mention': 'Bhekisela kumafayela, amafolda, ama-URL',
      'composer.slash': 'Iphalethi yemiyalo ye-slash',
      'composer.help': 'Usizo olusheshayo',
      'composer.history': 'Shintshanisa i-popover / umlando',
      'composer.cancel': 'Vala i-popover · khansela ukugijima'
    }
  },
  language: {
    label: 'Ulimi',
    description: 'Khetha ulimi lwesikhombisi se-desktop.',
    saving: 'Kugcinwa ulimi…',
    saveError: 'Ukubuyekeza ulimi kwehlulekile',
    switchTo: 'Shintsha ulimi',
    searchPlaceholder: 'Sesha izilimi…',
    noResults: 'Azikho izilimi ezitholakele'
  },
  settings: {
    closeSettings: 'Vala izilungiselelo',
    exportConfig: 'Khiphela ngaphandle ikhonfigi',
    importConfig: 'Ngenisa ikhonfigi',
    resetToDefaults: 'Setha kabusha kokumisiwe',
    resetConfirm: 'Setha kabusha zonke izilungiselelo kwezokumisiwe ze-OpenAmer?',
    exportFailed: 'Ukukhiphela ngaphandle kwehlulekile',
    resetFailed: 'Ukusetha kabusha kwehlulekile',
    nav: {
      providers: 'Abahlinzeki',
      providerAccounts: 'Ama-akhawunti',
      providerApiKeys: 'Okhiye be-API',
      providerCustomEndpoints: 'Ama-endpoint wokwezifiso',
      gateway: 'I-gateway',
      apiKeys: 'Amathuluzi & Okhiye',
      keybinds: 'Izinqamuleli Zekhibhodi',
      keysTools: 'Amathuluzi',
      keysSettings: 'Izilungiselelo',
      mcp: 'MCP',
      archivedChats: 'Izingxoxo ezigciniwe',
      about: 'Mayelana',
      billing: 'Ukukhokha',
      notifications: 'Izaziso',
      plugins: 'Ama-plugin',
      groups: {
        chat: 'Ukuxoxa neempendulo',
        connect: 'Ukufinyelela nezikhiye',
        behavior: 'Ukuziphatha',
        surface: 'Isixhumanisi',
        system: 'Isistimu'
      },
      appearanceViews: {
        display: 'Isibonisi',
        language: 'Ulimi',
        pet: 'Umngane',
        theme: 'Itimu'
      },
      modelViews: {
        main: 'Imodeli eyinhloko',
        fallback: 'Iimodeli zokubuyela',
        auxiliary: 'Iimodeli ezisizayo',
        subagents: 'Abenzeli abangaphansi',
        moa: 'Umxube wabenzeli'
      }
    },
    plugins: {
      title: 'Ama-plugin e-desktop',
      blurb:
        'Izandiso ze-UI ezilayishwe kule app — ezihambisana ne-build, noma ezifakwe kufolda ye-desktop-plugins (kuhlanganise nalezo ezibhalwa i-OpenAmer). Ukukhubaza kulayisha i-plugin ngokuphila futhi kuyahlala ngisho ngemva kokuqalisa kabusha.',
      count: n => `${n} kufakiwe`,
      openFolder: 'Vula ifolda yama-plugin',
      rescan: 'Skena futhi',
      reveal: 'Veza kubulawuli bamafayela',
      enable: 'Nika amandla',
      disable: 'Khubaza',
      failed: 'ehlulekile',
      empty: 'Akukho ma-plugin e-desktop afakiwe okwamanje.',
      kinds: {
        bundled: 'kuhambisana',
        disk: 'kudiski',
        runtime: 'ngesikhathi sokusebenza'
      },
      manage: 'Lawula ama-plugin e-agent'
    },
    notifications: {
      title: 'Izaziso',
      intro:
        'Izaziso ze-desktop zomdabu, ezihlukile kuma-toast angaphakathi kwe-app. Lezi zingezasendaweni yesetshenziswa — ikhompyutha ngayinye igcina izilungiselelo zayo.',
      enableAll: 'Nika amandla izaziso',
      enableAllDesc: 'Isiguquli esikhulu. Cima lokhu ukuze uthulise zonke izaziso ngezansi.',
      focusedHint: 'Izaziso zokuqeda zivela kuphela uma i-OpenAmer isemuva.',
      kinds: {
        approval: {
          label: 'Kudingeka imvume',
          description: 'Umyalo ulindele ukuba uwuvume noma uwunqabe.'
        },
        input: {
          label: 'Kudingeka okokufaka',
          description: 'I-OpenAmer ibuza umbuzo noma idinga iphasiwedi noma imfihlo.'
        },
        turnDone: {
          label: 'Impendulo ilungile',
          description: 'Umjikelezo uphelile ngesikhathi i-OpenAmer isemuva.'
        },
        turnError: {
          label: 'Umjikelezo wehlulekile',
          description: 'Umjikelezo uphele ngephutha.'
        },
        backgroundDone: {
          label: 'Umsebenzi wasemuva uqedile',
          description: 'Umyalo wetheminali owasekwa emuva uqedile.'
        },
        credits: {
          label: 'Izaziso zamakhredithi',
          description: 'Ukufinyelela kumakhredithi kumisiwe noma kubuyiselwe.'
        }
      },
      test: 'Thumela isaziso sokuhlola',
      testTitle: 'OpenAmer',
      testBody: 'Izaziso ziyasebenza.',
      testSent:
        'Ukuhlola kuthunyelwe. Uma kungaveli lutho, hlola izimvume zezaziso ze-OS kanye ne-Focus/Do Not Disturb.',
      testUnsupported: 'Lesi simiso asisekeli izaziso zomdabu.',
      completionSoundTitle: 'Umsindo wokuqeda',
      completionSoundDesc: 'Kudlalwa uma umjikelezo we-agent uqeda. Khetha okusethiwe bese ukubona kuqala lapha.',
      completionSoundPreview: 'Bona kuqala'
    },
    sections: {
      model: 'Imodeli',
      chat: 'Ingxoxo',
      appearance: 'Ukubonakala',
      workspace: 'Indawo yokusebenza',
      safety: 'Ukuphepha',
      memory: 'Inkumbulo & Umongo',
      voice: 'Izwi',
      advanced: 'Okuthuthukile'
    },
    searchPlaceholder: {
      about: 'Mayelana ne-OpenAmer Desktop',
      config: 'Sesha izilungiselelo...',
      gateway: 'Uxhumano lwe-gateway...',
      keys: 'Sesha okhiye be-API...',
      mcp: 'Sesha amaseva e-MCP...',
      sessions: 'Sesha iiseshini ezigciniwe...'
    },
    modeOptions: {
      light: {
        label: 'Okukhanyayo',
        description: 'Izindawo ze-desktop ezikhanyayo'
      },
      dark: {
        label: 'Okumnyama',
        description: 'Indawo yokusebenza engakhanyisi kakhulu'
      },
      system: {
        label: 'Isistimu',
        description: 'Landela ukubonakala kwe-OS'
      }
    },
    appearance: {
      title: 'Ukubonakala',
      intro:
        'Lezi izintandokazi zokubonisa ze-desktop kuphela. Imodi ilawula ukukhanya; itimu ilawula iphalethi yombala wokugqamisa nokuhlelwa kwendawo yengxoxo.',
      colorMode: 'Imodi Yombala',
      colorModeDesc: 'Khetha imodi eqinile noma vumela i-OpenAmer ilandele isethingi yesistimu yakho.',
      toolViewTitle: 'Ukuboniswa Kwamathuluzi',
      toolViewDesc:
        'I-Product ifihla imithwalo eluhlaza yamathuluzi; i-Technical ibonisa okokufaka nokuphuma okugcwele.',
      uiScaleTitle: 'Isikali se-UI',
      uiScaleDesc: (percent: number) =>
        `Kulinganisa umbhalo nezilawuli kuyo yonke i-app. I-Cmd/Ctrl ne-+, - kanye no-0 nayo iyasebenza. Okwamanje: ${percent}%.`,
      translucencyTitle: 'Ukubonakala Kwewindi',
      translucencyDesc: 'Bona idesktop yakho kulo lonke iwindi. Ku-macOS ne-Windows kuphela.',
      backdropTitle: 'Isemuva Sengxoxo',
      backdropDesc: 'Isithombe esifiphele ngemuva kwengxoxo.',
      embedsTitle: 'Okufakwe Ngaphakathi',
      embedsDesc:
        'Izibonelo ezinothile zilayishwa kusayithi zezinye izinkampani (YouTube, X, …). I-Ask ibonisa indawo ebambekayo uze uvume ngayinye; i-Always izilayisha ngokuzenzakalela; i-Off igcina izixhumanisi ezingenalutho.',
      embedsAsk: 'Buza',
      embedsAlways: 'Njalo',
      embedsOff: 'Cimiwe',
      embedsReset: (count: number) => `Setha kabusha ${count} ${count === 1 ? 'service' : 'services'} evunyelwe`,
      product: 'Umkhiqizo',
      productDesc: 'Umsebenzi wamathuluzi olungele abantu ngezifinyezo ezimfushane.',
      technical: 'Okwetekhniki',
      technicalDesc: 'Faka ama-arg nemiphumela eluhlaza yamathuluzi nemininingwane ephansi.',
      themeTitle: 'Ithimu',
      themeDesc: 'Amaphalethi e-desktop kuphela. Imodi ekhethiwe isetshenziswa phezu kwawo.',
      themeProfileNote: profile => `Kugcinelwe iphrofayili ye-${profile} — iphrofayili ngayinye igcina ithimu yayo.`,
      installTitle: 'Faka kusuka ku-VS Code',
      installDesc:
        'Namathisela i-id yesandiso se-Marketplace (isb. dracula-theme.theme-dracula) ukuze uguqule ithimu yayo yombala ibe iphalethi ye-desktop.',
      installPlaceholder: 'umshicileli.isandiso',
      installButton: 'Faka',
      installing: 'Kuyafakwa…',
      installError: 'Akukwazanga ukufaka leyo thimu.',
      installed: name => `Kufakiwe “${name}”.`,
      removeTheme: 'Susa ithimu',
      importedBadge: 'Kungenisiwe',
      pet: {
        title: 'Isilwane esifuywayo',
        intro:
          'Yamukela isilwane se-petdex esihambayo esintanta phezu kwe-app futhi esabela kulokho i-OpenAmer ekwenzayo — sigijima ngesikhathi amathuluzi esebenza, sijabula lapho kuphumelela, sicosola lapho kunamaphutha.',
        restartHint:
          'Izilwane zidinga ukuqalisa kabusha okusheshayo — i-app egijimayo yaqala ngaphambi kokuba lesi sici sengezwe. Phuma bese uvula i-OpenAmer futhi, bese ubuya lapha.',
        on: 'Vuliwe',
        off: 'Cimiwe',
        scaleTitle: 'Usayizi',
        scaleDesc: 'Shintsha usayizi wesilwane esintantayo. Kusebenza kuyo yonke indawo ngokushesha.',
        roamTitle: 'Zulazula',
        roamDesc: 'Vumela isilwane sizulazule iwindi ngokwaso ngesikhathi singenzi lutho.',
        chooseTitle: 'Khetha isilwane',
        chooseDesc: 'Ukukhetha esinye kuyasifaka (uma kudingeka) futhi kusenze sisebenze.',
        searchPlaceholder: 'Sesha izilwane…',
        unreachable: 'Akukwazanga ukufinyelela igalari ye-petdex. Hlola uxhumano lwakho bese uvula leli khasi futhi.',
        noMatch: query => `Azikho izilwane ezihambelana no-"${query}".`,
        installedTag: 'kufakiwe',
        generatedTag: 'Kukhiqiziwe',
        countCapped: (cap, total) => `Kuboniswa ${cap} kokungu-${total} — bhala ukuze unciphise.`,
        count: n => `${n} isilwane${n === 1 ? '' : 's'}.`,
        uninstall: name => `Khipha ${name}`,
        delete: name => `Cima ${name}`,
        deleteTitle: name => `Cima ${name}?`,
        deleteBody: 'Lokhu kucima isilwane unomphela — asikwazi ukufakwa futhi.',
        deleteConfirm: 'Cima',
        rename: name => `Qamba kabusha ${name}`,
        renameTitle: 'Qamba isilwane kabusha',
        renamePlaceholder: 'Biza isilwane sakho',
        renameSave: 'Gcina',
        exportPet: name => `Khiphela ngaphandle ${name}`,
        adoptFailed: slug => `Akukwazanga ukwamukela ${slug}`,
        uninstallFailed: slug => `Akukwazanga ukukhipha ${slug}`,
        renameFailed: slug => `Akukwazanga ukuqamba kabusha ${slug}`,
        exportFailed: slug => `Akukwazanga ukukhiphela ngaphandle ${slug}`,
        noneAvailable: 'Azikho izilwane ezikhona zokuvula okwamanje.',
        turnOnFailed: 'Akukwazanga ukuvula isilwane.',
        turnOffFailed: 'Akukwazanga ukucima isilwane.'
      },
      themeDescriptions: {
        cyberpunk: 'Luhlaza lwe-neon phezu komnyama — itheminali ye-matrix',
        ember: 'I-crimson efudumele nebhronzi — umoya we-forge',
        midnight: 'I-blue-violet ejulile enemibala epholile',
        mono: 'I-grayscale ehlanzekile — elula futhi egxile',
        openamer: 'Ama-neutral e-glass anemibala eluhlaza okwesibhakabhaka yakwa-OpenAmer',
        'openamer-2026':
          'Imibala empunga engakhethi, izenzo eziseduze nokumnyama, i-composer yepilisi — umgangatho ka-2026',
        slate: 'Luhlaza olupholile olufana ne-slate — itimu yomthuthukisi egxile',
        'openamer-2027': 'Ibhola elihle eliphezulu elinye isigaba esibhekisayo esibomvu — isikayiso se-2027'
      },
      themeSearchPlaceholder: 'Sesha amathimu akho noma i-VS Code Marketplace…',
      themeMarketplaceTag: 'Kusuka ku-VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Deskithophu',
      version: value => `Inguqulo ${value}`,
      versionUnavailable: 'Inguqulo ayitholakali',
      updates: 'Izibuyekezo',
      checkNow: 'Hlola manje',
      checking: 'Kuyahlolwa…',
      seeWhatsNew: 'Bona okusha',
      updateNow: 'Buyekeza manje',
      releaseNotes: 'Amanothi okukhishwa',
      onLatest: 'Usenguqulweni yakamuva.',
      installing: 'Kufakwa ibuyekezo okwamanje.',
      cantUpdate: 'Le build ayikwazi ukuzibuyekeza ngaphakathi kwe-app.',
      cantReach: 'Asikwazanga ukufinyelela iseva yezibuyekezo.',
      tapCheck: 'Cindezela "Hlola manje" ukuze useshe izibuyekezo.',
      updateReady: count => `Ibuyekezo elitsha lilungile (kufakiwe ${count} ushintsho${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Kuhlolwe okokugcina ${age}`,
      justNowSuffix: ' · manje nje',
      automaticUpdates: 'Izibuyekezo ezizenzakalelayo',
      automaticUpdatesDesc:
        'I-OpenAmer ihlola izibuyekezo ngokuzenzakalela ngemuva futhi ikwazisa uma elinye lilungile.',
      branchCommit: (branch, commit) => `Igatsha ${branch} · I-commit ${commit}`,
      never: 'neze',
      justNow: 'manje nje',
      minAgo: count => `imizuzu engu-${count} edlule`,
      hoursAgo: count => `amahora angu-${count} edlule`,
      daysAgo: count => `izinsuku ezingu-${count} ezidlule`
    },
    config: {
      none: 'Akukho',
      noneParen: '(akukho)',
      builtinOnly: 'Kwangaphakathi kuphela',
      notSet: 'Akukabekwa',
      commaSeparated: 'amanani ahlukaniswe ngokhefana',
      loading: 'Kulayishwa ikhonfigi ye-OpenAmer...',
      emptyTitle: 'Akukho okulungiselelayo',
      emptyDesc: 'Lesi sigaba asinazo izilungiselelo ezishintshekayo.',
      failedLoad: 'Izilungiselelo zehlulekile ukulayisha',
      autosaveFailed: 'Ukugcina okuzenzakalelayo kwehlulekile',
      imported: 'Ikhonfigi ingenisiwe',
      invalidJson: 'I-JSON yekhonfigi engavumelekile',
      keepAwakeTitle: 'Gcina ikhompyutha ivukile',
      keepAwakeDesc:
        'Vimbela lo mshini ukuba ulale ukuze ukugijima okude noma kwasebusuku kuqhubeke. Isibonisi sisengafipha.'
    },
    credentials: {
      pasteKey: 'Namathisela ukhiye',
      pasteLabelKey: label => `Namathisela ukhiye we-${label}`,
      optional: 'Okuzithandela',
      enterValueFirst: 'Faka inani kuqala.',
      couldNotSave: 'Akukwazanga ukugcina isiqinisekiso.',
      remove: 'Susa',
      getKey: 'Thola ukhiye',
      saving: 'Kuyagcinwa'
    },
    envActions: {
      actionsFor: label => `Izenzo ze-${label}`,
      credentialActions: 'Izenzo zesiqinisekiso',
      manageInKeys: 'Phatha kokhiye be-API',
      docs: 'Imibhalo',
      hideValue: 'Fihla inani',
      revealValue: 'Veza inani',
      replace: 'Faka esikhundleni',
      set: 'Beka',
      clear: 'Sula'
    },
    gateway: {
      loading: 'Kulayishwa izilungiselelo ze-gateway...',
      unavailableTitle: 'Izilungiselelo ze-gateway azitholakali',
      unavailableDesc: 'Ibhuloho le-IPC le-desktop alivezi izilungiselelo ze-gateway.',
      title: 'Uxhumano Lwe-gateway',
      envOverride: 'ukushintshwa kwe-env',
      intro:
        'I-OpenAmer Desktop iqalisa i-gateway yayo yasekhaya ngokumisiwe. Sebenzisa i-gateway ekude uma ufuna le app ilawule i-backend ye-OpenAmer esivele igijima komunye umshini noma ngemva kwe-proxy ethembekile. Khetha iphrofayili ngezansi ukuze uyinike isihloko sayo esikude.',
      appliesTo: 'Kusebenza ku',
      allProfiles: 'Wonke amaphrofayili',
      defaultConnection: 'Uxhumano olukumisiwe kuyo yonke iphrofayili engenakho ukushintshwa kwayo.',
      profileConnection: profile =>
        `Uxhumano olusetshenziswa kuphela uma “${profile}” iyiphrofayili esebenzayo. Khetha Sebenzisa i-gateway ekumisiwe ukuze ususe ukushintshwa kwayo.`,
      envOverrideTitle: 'Iziguquki zemvelo zilawula le seshini ye-desktop.',
      envOverrideDesc:
        'Susa i-OPENAMER_DESKTOP_REMOTE_URL ne-OPENAMER_DESKTOP_REMOTE_TOKEN ukuze usebenzise isethingi egciniwe ngezansi.',
      modeTitle: 'Imodi yoxhumano',
      localTitle: 'I-gateway yasekhaya',
      localDesc:
        'Qalisa i-backend ye-OpenAmer eyimfihlo ku-localhost. Lokhu kukokumisiwe futhi kusebenza ngaphandle kwe-inthanethi.',
      inheritTitle: 'Sebenzisa i-gateway ekumisiwe',
      inheritDesc: 'Susa ukushintshwa kwale phrofayili bese usebenzisa uxhumano olukumisiwe.',
      remoteTitle: 'I-gateway ekude',
      remoteDesc: 'Xhumanisa le shell ye-desktop ne-backend ye-OpenAmer ekude.',
      remoteAuthHint:
        'Ama-gateway asingathiwe asebenzisa i-OAuth noma igama lomsebenzisi nephasiwedi; lawo azihosha ngawo angasebenzisa ithokheni yeseshini.',
      cloudTitle: 'OpenAmer Ifu',
      cloudDesc:
        'Ngena kanye ku-OpenAmer Cloud bese ukhetha kuma-agent akwi-akhawunti yakho — akukho URL okufanele uyilumathise.',
      cloudSignInTitle: 'OpenAmer Ifu',
      cloudSignIn: 'Ngena ku-OpenAmer Cloud',
      cloudSignedIn: 'Ungenile ku-OpenAmer Cloud',
      cloudNeedsSignIn: 'Ngena ku-OpenAmer Cloud ukuze uthole ama-agent akwi-akhawunti yakho.',
      cloudSignedInDesc: 'Ungenile. Khetha i-agent ngezansi; iseshini iyavuseleleka ngokuzenzakalela.',
      cloudAgentsTitle: 'Ama-agent akho',
      cloudOrgPickerTitle: 'Khetha inhlangano',
      cloudOrgSelect: 'Khetha',
      cloudOrgChange: 'Shintsha inhlangano',
      cloudOrgRole: role => `Iqhaza: ${role}`,
      cloudLoadingAgents: 'Kulayishwa ama-agent akho…',
      cloudNoAgents: {
        before: 'Awekho ama-agent atholakele kule akhawunti. Dala elinye ku- ',
        linkText: 'ipothali ye-OpenAmer',
        after: ', bese uvuselela.'
      },
      cloudRefresh: 'Vuselela',
      cloudConnect: 'Xhuma',
      cloudConnecting: 'Kuyaxhuma…',
      cloudDiscoverFailed: 'Akukwazanga ukulayisha ama-agent e-OpenAmer Cloud akho',
      cloudConnectFailed: 'Akukwazanga ukuxhuma kuleyo agent',
      cloudSignInFailed: 'Ukungena ku-OpenAmer Cloud kwehlulekile',
      cloudSignedOutTitle: 'Uphumile ku-OpenAmer Cloud',
      cloudSignedOutMessage: 'Kusulwe iseshini ye-OpenAmer Cloud.',
      cloudConnectedTitle: 'Kuxhunyiwe',
      cloudConnectedPill: 'Kuxhunyiwe',
      cloudConnectedTo: name => `Kuxhunyiwe ku-${name}.`,
      cloudAgentProvisioning: 'Kuyalungiselelwa…',
      cloudStatusLabel: status => `Isimo: ${status}`,
      remoteUrlTitle: 'I-URL ekude',
      remoteUrlDesc:
        'I-URL eyisisekelo ye-backend yedashibhodi ekude. Izandulela zendlela ziyasekelwa, isibonelo /openamer.',
      probing: 'Kuhlolwa ukuthi le gateway iqinisekisa kanjani…',
      probeError: 'Akukakwazeki ukufinyelela le gateway. Hlola i-URL — indlela yokuqinisekisa izovela uma isiphendula.',
      signedIn: 'Ungenile',
      signIn: 'Ngena',
      signOut: 'Phuma',
      signInWith: provider => `Ngena nge-${provider}`,
      authTitle: 'Ukuqinisekisa',
      authSignedInPassword:
        'Le gateway isebenzisa igama lomsebenzisi nephasiwedi. Ungenile; iseshini iyavuseleleka ngokuzenzakalela.',
      authSignedInOauth: 'Le gateway isebenzisa i-OAuth. Ungenile; iseshini iyavuseleleka ngokuzenzakalela.',
      authNeedsPassword:
        'Le gateway isebenzisa igama lomsebenzisi nephasiwedi. Ngena ukuze ugunyaze le app ye-desktop.',
      authNeedsOauth: provider =>
        `Le gateway isebenzisa i-OAuth. Ngena nge-${provider} ukuze ugunyaze le app ye-desktop.`,
      tokenTitle: 'Ithokheni yeseshini',
      tokenDesc:
        'Ithokheni yeseshini yedashibhodi esetshenziswa ukufinyelela kwe-REST ne-WebSocket. Yeka ingenalutho ukuze ugcine ithokheni egciniwe.',
      existingToken: value => `Ithokheni ekhona ${value}`,
      savedToken: 'kugciniwe',
      pasteSessionToken: 'Namathisela ithokheni yeseshini',
      testRemote: 'Hlola okukude',
      saveForRestart: 'Gcinela ukuqalisa okulandelayo',
      saveAndReconnect: 'Gcina bese uxhuma futhi',
      diagnostics: 'Ukuxilonga',
      diagnosticsDesc: 'Veza i-desktop.log kubulawuli bamafayela — kuyasiza uma i-gateway yehluleka ukuqalisa.',
      openLogs: 'Vula amalogi',
      incompleteTitle: 'I-gateway ekude ayiphelele',
      incompleteSignIn: 'Faka i-URL ekude bese ungena ngaphambi kokushintshela kokukude.',
      incompleteToken: 'Faka i-URL ekude nethokheni yeseshini ngaphambi kokushintshela kokukude.',
      incompleteSignInTest: 'Faka i-URL ekude bese ungena ngaphambi kokuhlola.',
      incompleteTokenTest: 'Faka i-URL ekude nethokheni yeseshini ngaphambi kokuhlola.',
      enterUrlFirst: 'Faka i-URL ekude kuqala.',
      restartingTitle: 'Uxhumano lwe-gateway luyaqalisa kabusha',
      savedTitle: 'Izilungiselelo ze-gateway zigciniwe',
      restartingMessage:
        'I-OpenAmer Desktop izoxhuma futhi isebenzisa izilungiselelo ezigciniwe — i-shell ihlala ivuliwe.',
      savedMessage: 'Kugcinelwe ukuqalisa okulandelayo.',
      connectedTo: (baseUrl, version) => `Kuxhunyiwe ku-${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'I-gateway ekude iyafinyeleleka',
      signedOutTitle: 'Uphumile',
      signedOutMessage: 'Kusulwe iseshini ye-gateway ekude.',
      failedLoad: 'Izilungiselelo ze-gateway zehlulekile ukulayisha',
      signInFailed: 'Ukungena kwehlulekile',
      signOutFailed: 'Ukuphuma kwehlulekile',
      testFailed: 'Ukuhlola kwe-gateway ekude kwehlulekile',
      applyFailed: 'Akukwazanga ukusebenzisa izilungiselelo ze-gateway',
      saveFailed: 'Akukwazanga ukugcina izilungiselelo ze-gateway',
      sshTitle: 'Xhuma nge-SSH',
      sshDesc:
        'I-OpenAmer iqaliswa kude nge-SSH bese idluliselwa kule app — akukho okufanele ukuqalisa noma ukuveza wena. Kudinga ukufinyelela kwe-SSH ngokhiye okusebenzayo kumsingathi.',
      sshTrustHint:
        'Ukhiye womsingathi wokuqala owethulwayo uyethenjwa futhi uboshelwa; izinguquko zakamuva ziyahluleka zivale.',
      sshHostTitle: 'Umsingathi',
      sshHostDesc: 'user@host, noma isibizo sika-Host esisuka ku-~/.ssh/config.',
      sshHostPick: 'Khetha umsingathi…',
      sshHostPickTitle: 'Umsingathi',
      sshHostPickDesc: 'Isibizo sika-Host esisuka ku-~/.ssh/config, noma Okwezifiso ukuze ubhale esinye.',
      sshHostCustom: 'Okwezifiso (faka ngesandla)…',
      sshUserTitle: 'Umsebenzisi',
      sshUserDesc: 'Kungenalutho = ~/.ssh/config noma umsebenzisi wakho wamanje.',
      sshUserPlaceholder: 'kusuka ku-~/.ssh/config',
      sshPortTitle: 'Iphothi',
      sshPortDesc: 'Kungenalutho = 22 noma iphothi ye-~/.ssh/config.',
      sshKeyTitle: 'Ifayela lobuqiniso',
      sshKeyDesc: 'Indlela yokhiye oyimfihlo. Kungenalutho = ssh-agent noma ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Indlela ye-OpenAmer (okuzithandela)',
      sshOpenAmerPathDesc: 'Indlela egcwele ye-binary ye-openamer ekude. Kungenalutho = kutholakala ngokuzenzakalela.',
      sshOpenAmerPathPlaceholder: 'kutholakala ngokuzenzakalela',
      sshTestConnection: 'Hlola i-SSH',
      sshConnect: 'Xhuma',
      sshButtonsHint: 'Gcina kusebenza ekuqaliseni okulandelayo. Xhuma ixhuma futhi manje.',
      sshReachable: (host, platform) => `Iyafinyeleleka: ${host} (${platform}) — i-OpenAmer itholakele`,
      sshIncompleteHost: 'Faka umsingathi we-SSH ngaphambi kokuxhuma.',
      sshErrUnreachable:
        'Akukwazanga ukufinyelela lowo msingathi nge-SSH. Hlola umsingathi, iphothi, nenethiwekhi yakho.',
      sshErrAuth:
        'Ukuqinisekisa kwe-SSH kwehlulekile. Layisha ukhiye wakho ku-ssh-agent (ssh-add) noma beka i-IdentityFile ku-~/.ssh/config — i-OpenAmer isebenzisa i-ssh ngaphandle kokuxhumana.',
      sshErrHostKey:
        'Ukhiye womsingathi USHINTSHILE kusukela uxhumana okokugcina. Qinisekisa ukuthi lokhu kulindelekile, bese usebenzisa i-ssh-keygen -R <host> futhi uxhume.',
      sshErrNotInstalled:
        'I-OpenAmer ayifakiwe kumsingathi okude. Yifake lapho (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) noma beka indlela ye-OpenAmer.',
      sshErrPlatform:
        'Ipulatifomu ekude engasekelwe. Imodi ye-SSH ye-OpenAmer Desktop isekela amasingathi e-Linux, macOS, ne-Windows.',
      sshErrTimeout: 'Uxhumano lwe-SSH luphelelwe yisikhathi. Umsingathi kungenzeka angafinyeleleki noma ulele.',
      sshErrUpdateRequired: 'Buyekeza i-OpenAmer kumsingathi okude ngaphambi kokuxhuma nge-Desktop SSH.',
      sshErrUnknown: 'Uxhumano lwe-SSH lwehlulekile.'
    },
    keys: {
      loading: 'Kulayishwa okhiye be-API neziqinisekiso...',
      failedLoad: 'Okhiye be-API behlulekile ukulayisha',
      empty: 'Akukho okulungiselelwe kulesi sigaba okwamanje.'
    },
    mcp: {
      loading: 'Kulayishwa amaseva e-MCP...',
      failedLoad: 'Ikhonfigi ye-MCP yehlulekile ukulayisha',
      nameRequiredTitle: 'Kudingeka ibizo',
      nameRequiredMessage: 'Nika le seva ye-MCP ukhiye wekhonfigi.',
      objectRequired: 'Ikhonfigi yeseva kumele ibe i-object ye-JSON',
      invalidJson: 'I-JSON ye-MCP engavumelekile',
      saveFailed: 'Ukugcina kwehlulekile',
      removeFailed: 'Ukususa kwehlulekile',
      gatewayUnavailableTitle: 'I-gateway ayitholakali',
      gatewayUnavailableMessage: 'Xhuma i-gateway futhi ngaphambi kokulayisha i-MCP kabusha.',
      reloadedTitle: 'Amathuluzi e-MCP alayishwe kabusha',
      reloadedMessage: 'Ama-schema amasha amathuluzi asebenza emijikelezweni emitsha.',
      reloadFailed: 'Ukulayisha kabusha i-MCP kwehlulekile',
      savedTitle: 'Iseva ye-MCP igciniwe',
      savedMessage: name => `${name} isebenza ngemva kokulayishwa kabusha kwe-MCP.`,
      newServer: 'Iseva entsha',
      reload: 'Layisha i-MCP kabusha',
      reloading: 'Kulayishwa kabusha...',
      emptyTitle: 'Awekho amaseva e-MCP',
      emptyDesc: 'Engeza iseva ye-stdio noma ye-HTTP ukuze uveze amathuluzi e-MCP.',
      disabled: 'kukhubaziwe',
      editServer: 'Hlela iseva',
      name: 'Ibizo',
      serverJson: 'I-JSON yeseva',
      remove: 'Susa',
      saveServer: 'Gcina iseva',
      test: 'Hlola uxhumano',
      testing: 'Kuyahlolwa...',
      testOk: count => `Kuxhunyiwe — kutholakala ${count} ithuluzi${count === 1 ? '' : 's'}`,
      testFailed: 'Uxhumano lwehlulekile',
      enableServer: name => `Nika amandla i-${name}`,
      disableServer: name => `Khubaza i-${name}`,
      serverEnabled: name => `${name} inikwe amandla — kusebenza kwiiseshini ezintsha.`,
      serverDisabled: name => `${name} ikhubaziwe — kusebenza kwiiseshini ezintsha.`,
      toggleFailed: name => `Kwehlulekile ukuguqula i-${name}`,
      tabServers: 'Amaseva',
      tabCatalog: 'Ikhathalogi',
      catalogLoading: 'Kulayishwa ikhathalogi ye-MCP...',
      catalogLoadFailed: 'Ikhathalogi ye-MCP yehlulekile ukulayisha',
      catalogEmpty: 'Awekho amanothi ekhathalogi akhona.',
      catalogInstalled: 'Kufakiwe',
      catalogEnabled: 'Kunikwe amandla',
      catalogNeedsInstall: 'Kudinga ukwakhiwa',
      catalogInstall: 'Faka',
      catalogInstalling: 'Kuyafakwa...',
      catalogInstallStarted: name => `Kuyafakwa ${name}... kusebenza kwiiseshini ezintsha uma kuqediwe.`,
      catalogInstallFailed: name => `Kwehlulekile ukufaka ${name}`,
      catalogEnvPrompt: name => `${name} idinga iziqinisekiso`,
      catalogEnvRequired: 'Gcwalisa amanani adingekayo ngaphambi kokufaka.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} kunikwe amandla`,
      statusConnecting: 'Kuyaxhuma…',
      statusNeedsAuth: 'Kudinga ukuqinisekisa',
      statusError: 'Iphutha',
      statusOff: 'Cimiwe',
      allServers: 'Wonke amaseva',
      authenticatedTitle: 'Kuqinisekisiwe',
      authenticatedMessage: (server, count) => `${server}: ${count} amathuluzi`,
      waitingForBrowser: 'Kulindwe isiphequluli…',
      authenticate: 'Qinisekisa',
      unsavedConnect: 'Akugcinwanga — gcina i-mcp.json ukuze uxhume.',
      enableTool: tool => `Nika amandla i-${tool}`,
      disableTool: tool => `Khubaza i-${tool}`,
      noOutput: 'Akukho okukhishiwe okwamanje.'
    },
    model: {
      loading: 'Kulayishwa ikhonfigi yemodeli...',
      appliesDesc:
        'Kusebenza kwiiseshini ezintsha. Sebenzisa isikhethi semodeli kumqambi ukuze ushintshe ingxoxo esebenzayo ngokushesha.',
      provider: 'Umhlinzeki',
      model: 'Imodeli',
      applying: 'Kuyasebenza...',
      defaultsLabel: 'Okumisiwe',
      reasoning: 'Ukucabanga',
      reasoningOff: 'Cimiwe',
      defaultsFailed: 'Kwehlulekile ukugcina okumisiwe kwemodeli',
      auxiliaryTitle: 'Amamodeli asizayo',
      resetAllToMain: 'Setha konke kumodeli eyinhloko',
      auxiliaryDesc:
        'Imisebenzi esizayo igijima kumodeli eyinhloko ngokumisiwe. Beka imodeli ekhethekile kunoma yimuphi umsebenzi ukuze uyishintshe.',
      setToMain: 'Beka kweyinhloko',
      change: 'Shintsha',
      autoUseMain: 'auto · sebenzisa imodeli eyinhloko',
      providerDefault: '(okumisiwe komhlinzeki)',
      fallbackAdd: 'Engeza i-fallback',
      fallbackEmpty: 'Awukho umamodeli we-fallback — kusetshenziswa imodeli ekumisiwe ngaphandle uma yehluleka.',
      notInCatalog: 'akukho kuhlu lwamamodeli alo mhlinzeki — izingcingo zingase zibuyele kweyisipele.',
      tasks: {
        vision: {
          label: 'Umbono',
          hint: 'Ukuhlaziya izithombe'
        },
        web_extract: {
          label: 'Ukukhipha kuwebhu',
          hint: 'Ukufingqa ikhasi'
        },
        compression: {
          label: 'Ukufinyeza',
          hint: 'Ukuhlangana komongo'
        },
        skills_hub: {
          label: 'Isikhungo samakhono',
          hint: 'Ukusesha amakhono'
        },
        approval: {
          label: 'Imvume',
          hint: 'Ukuvuma okuzenzakalelayo okuhlakaniphile'
        },
        mcp: {
          label: 'MCP',
          hint: 'Ukuqondisa amathuluzi e-MCP'
        },
        title_generation: {
          label: 'Ukwenza isihloko',
          hint: 'Izihloko zama-iseshini'
        },
        curator: {
          label: 'Umqaphi',
          hint: 'Ukubuyekeza ukusetshenziswa kwamakhono'
        }
      },
      moaDesc:
        'Lungiselela ama-preset anamagama abonakala njengamamodeli ngaphansi komhlinzeki we-Mixture of Agents. I-aggregator iyimodeli esebenzayo - isebenza zonke izinyathelo zomjikelezo wethuluzi futhi iningi lezindleko zokusebenza likhokhiswa kumhlinzeki wayo.',
      staleAux: (count, names, provider) =>
        `${count} umsebenzi osizayo${count === 1 ? '' : 's'} (${names}) usasebenza ku-${provider}, hhayi imodeli yakho eyinhloko.`,
      otherProviders: 'abanye abahlinzeki',
      setDefault: 'Setha okumisiwe',
      addPreset: 'Engeza i-preset',
      addReference: 'Engeza imodeli yereferensi',
      aggregator: 'Umhlanganisi'
    },
    providers: {
      connectAccount: 'Xhuma i-akhawunti',
      haveApiKey: 'Unokhiye we-API esikhundleni salokho?',
      intro:
        'Ngena ngokubhalisela — akukho khiye we-API okufanele uwukopishe. I-OpenAmer iqhuba ukungena kwesiphequluli yakho, lapha ngaphakathi kwe-app.',
      connected: 'Kuxhunyiwe',
      collapse: 'Goqa',
      connectAnother: 'Xhuma omunye umhlinzeki',
      otherProviders: 'Abanye abahlinzeki',
      disconnect: 'Nqamula',
      disconnectInTerminal: 'Nqamula (kusebenzisa umyalo wokususa kutheminali)',
      removeConfirm: provider => `Susa ${provider}?`,
      removeExternalGeneric: provider => `${provider} ilawulwa i-CLI yayo — yisuse lapho.`,
      removeKeyManaged: provider => `${provider} ilungiselelwe ngokhiye we-API. Yisuse kokhiye be-API.`,
      removeTerminalConfirm: (provider, command) =>
        `Nqamula ${provider}? Lokhu kusebenzisa "${command}" kutheminali ukususa isiqinisekiso.`,
      removeTerminalRunning: provider => `Kuqaliswa ukunqamula kwe-${provider} kutheminali…`,
      removedTitle: 'I-akhawunti isusiwe',
      removedMessage: provider => `${provider} isusiwe.`,
      failedRemove: provider => `Akukwazanga ukususa ${provider}`,
      noProviderKeys: 'Awekho okhiye be-API babahlinzeki abakhona.',
      searchKeys: 'Sesha abahlinzeki…',
      noKeysMatch: 'Akukho bahlinzeki abahambelana nokusesha kwakho.',
      localEndpoint: {
        title: 'I-endpoint yasekhaya / yokwezifiso',
        description:
          'Qondisa i-OpenAmer kunoma iyiphi i-endpoint ehambisana ne-OpenAI (Zyphra, vLLM, llama.cpp, Ollama, njll).'
      },
      loading: 'Kulayishwa abahlinzeki...'
    },
    sessions: {
      loading: 'Kulayishwa iiseshini ezigciniwe…',
      archivedTitle: 'Iiseshini ezigciniwe',
      archivedIntro:
        'Izingxoxo ezigciniwe zifihliwe kuhlangothi kodwa zigcina yonke imilayezo yazo. Chofoza nge-Ctrl/⌘ engxoxweni kuhlangothi ukuze uyigcine.',
      emptyArchivedTitle: 'Akukho okugciniwe',
      emptyArchivedDesc: 'Gcina ingxoxo ukuze uyifihle lapha.',
      unarchive: 'Khipha ekugcinweni',
      deletePermanently: 'Cima unomphela',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Kubuyiselwe',
      deleteConfirm: title => `Cima "${title}" unomphela? Lokhu akukwazi ukuhlehliswa.`,
      autoArchiveTitle: 'Gcina ngokuzenzakalela izingxoxo ezindala',
      autoArchiveDesc:
        'Gcina ngokuzenzakalela izingxoxo ongazange uzithinte isikhathi eside. Izingxoxo eziphiniwe aziGcinwa, futhi akukho okucinywayo — izingxoxo ezigciniwe zithuthela lapha kuphela.',
      autoArchiveDaysLabel: 'Gcina ngemva kwe',
      autoArchiveDaysUnit: 'izinsuku zokungenzi lutho',
      autoArchiveFailed: 'Akukwazanga ukubuyekeza ukugcina okuzenzakalelayo',
      defaultDirTitle: 'Ifolda yephrojekthi ekumisiwe',
      defaultDirDesc:
        'Iiseshini ezintsha ziqala kule folda ngaphandle uma ukhetha enye. Yeka ingakabekwa ukuze usebenzise ifolda yakho yasekhaya.',
      defaultDirUpdated: 'Ifolda yephrojekthi ekumisiwe ibuyekezwe — qala ingxoxo entsha (Ctrl/⌘+N) ukuze isebenze',
      defaultsTo: label => `Kumiselwe ku-${label}.`,
      change: 'Shintsha',
      choose: 'Khetha',
      clear: 'Sula',
      notSet: 'Akukabekwa',
      failedLoad: 'Akukwazanga ukulayisha iiseshini ezigciniwe',
      unarchiveFailed: 'Ukukhipha ekugcinweni kwehlulekile',
      deleteFailed: 'Ukucima kwehlulekile',
      updateDirFailed: 'Akukwazanga ukubuyekeza ifolda ekumisiwe',
      clearDirFailed: 'Akukwazanga ukusula ifolda ekumisiwe'
    },
    toolsets: {
      loadingConfig: 'Kulayishwa ikhonfigi',
      savedTitle: 'Isiqinisekiso sigciniwe',
      savedMessage: key => `${key} ibuyekezwe.`,
      removedTitle: 'Isiqinisekiso sisusiwe',
      removedMessage: key => `${key} isusiwe.`,
      failedSave: key => `Kwehlulekile ukugcina ${key}`,
      failedRemove: key => `Kwehlulekile ukususa ${key}`,
      failedReveal: key => `Kwehlulekile ukuveza ${key}`,
      removeConfirm: key => `Susa ${key} ku-.env?`,
      set: 'Beka',
      notSet: 'Akukabekwa',
      selectedTitle: 'Umhlinzeki ukhethiwe',
      selectedMessage: provider => `${provider} isisebenza manje.`,
      failedSelect: provider => `Kwehlulekile ukukhetha ${provider}`,
      failedLoad: 'Ikhonfigi yamathuluzi yehlulekile ukulayisha',
      noProviderOptions:
        'Leli sethi yamathuluzi alinazo izinketho zomhlinzeki — linike amandla bese lisebenza ngokulungiselelwa kwakho kwamanje.',
      noProviders: 'Akukho bahlinzeki abatholakalayo kuleli sethi yamathuluzi okwamanje.',
      ready: 'Kulungile',
      needsSignIn: 'Kudinga ukungena',
      needsSetup: 'Kudinga ukulungiselelwa',
      openamerIncluded: 'Kufakiwe ngokubhalisela i-OpenAmer — ngena ku-OpenAmer Portal ukuze kusebenze.',
      openamerAuthNeededTitle: 'Ngena ku-OpenAmer Portal',
      openamerAuthNeededMessage: provider => `${provider} igciniwe kodwa ngeke isebenze uze ungena ku-OpenAmer Portal.`,
      openamerAuthSignIn: 'Ngena',
      openamerAuthDoneTitle: 'I-OpenAmer Portal ixhunyiwe',
      openamerAuthDoneMessage: 'Ama-backend okubhalisela kwakho asebenza manje.',
      openamerAuthFailed: 'Ukungena ku-OpenAmer Portal akukapheleli',
      noApiKeyRequired: 'Akukho khiye we-API odingekayo.',
      postSetupHint: step =>
        `Le backend idinga ukufakwa kanye (${step}). Kugijima kulo mshini — kungathatha imizuzu embalwa.`,
      postSetupInstalledHint: 'Kufakiwe. Phinda usebenzise ukulungiselelwa kuphela uma kukhona okungasebenzi.',
      postSetupRun: 'Qalisa ukulungiselelwa',
      postSetupRerun: 'Phinda uqalise ukulungiselelwa',
      postSetupInstalled: 'Kufakiwe',
      postSetupRunning: 'Kuyafakwa…',
      postSetupStarting: 'Kuyaqalisa…',
      postSetupCompleteTitle: 'Ukulungiselelwa kuphelile',
      postSetupCompleteMessage: step => `${step} kufakiwe.`,
      postSetupErrorTitle: 'Ukulungiselelwa kuphele namaphutha',
      postSetupErrorMessage: step => `Hlola ilogi ye-${step}.`,
      postSetupFailed: step => `Kwehlulekile ukuqalisa ukulungiselelwa kwe-${step}`,
      webSearchActive: backend => `Ukusesha: ${backend}`,
      webExtractActive: backend => `Ukukhipha: ${backend}`,
      webCapabilityUnset: 'akukabekwa',
      webUseForSearch: 'Sebenzisa kokusesha',
      webUseForExtract: 'Sebenzisa kokukhipha',
      webUsedForSearch: 'I-backend yokusesha',
      webUsedForExtract: 'I-backend yokukhipha',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} isisingatha i-${capability} yewebhu manje.`,
      failedSelectCapability: provider => `Kwehlulekile ukubeka ${provider}`,
      loadingModels: 'Kulayishwa ikhathalogi yamamodeli...',
      modelSectionTitle: 'Imodeli',
      modelCount: count => `${count} imodeli${count === 1 ? '' : 's'}`,
      modelInUse: 'Kuyasetshenziswa',
      modelDefault: 'kumisiwe',
      modelInactiveHint: 'Khetha le backend kuqala ukuze ushintshe imodeli yayo.',
      modelSelectedTitle: 'Imodeli ikhethiwe',
      modelSelectedMessage: model => `${model} isebenza kwiiseshini ezintsha.`,
      failedSelectModel: model => `Kwehlulekile ukukhetha ${model}`,
      terminalBackend: {
        sectionTitle: 'I-backend yokugijimisa',
        loading: 'Kuhlolwa ama-backend okugijimisa…',
        failedLoad: 'Akukwazanga ukulayisha ama-backend wetheminali',
        ready: 'Kulungile',
        needsSetup: 'Kudinga ukulungiselelwa',
        unavailable: 'Akutholakali',
        inUse: 'Kuyasetshenziswa',
        selectedTitle: 'I-backend ikhethiwe',
        selectedMessage: backend => `Imiyalo yetheminali isigijima nge-${backend}. Kusebenza kwiiseshini ezintsha.`,
        failedSelect: backend => `Kwehlulekile ukukhetha ${backend}`,
        needsSetupHint: 'Ungakhetha le backend manje — imiyalo izohluleka uze ukulungiselelwa kuphele.'
      }
    },
    customEndpoints: {
      title: 'Amaphoyinti wokuxhumana wezifiso',
      delete: 'Susa iphoyinti lokuxhumana',
      emptyTitle: 'Akukho maphoyinti wokuxhumana wezifiso',
      emptyDesc: 'Engeza iphoyinti lokuxhumana elihambisana ne-OpenAI ngezansi.',
      providerId: 'ID yomhlinzeki',
      endpointUrl: 'URL yephoyinti lokuxhumana',
      defaultModel: 'Imodeli ezenzakalelayo',
      apiKey: 'Isikhiye se-API',
      useForNewChats: 'Sebenzisela iingxoxo ezintsha',
      discover: 'Thola imilayezo',
      newEndpoint: 'I-endpoint entsha'
    },
    computerUse: {
      checking: 'Uhlola isimo se-Computer Use…',
      installHint: 'Faka i-cua-driver backend engezansi ukuze usebenzise le khompyutha.',
      screenRecording: 'Ukurekhoda iscreen',
      driverHealth: 'Impilo ye-driver',
      ready: 'I-Computer Use ilungile. Cela i-agent ukuthi ikhathe i-app futhi ichofe ngezibuthakathaka.'
    },
    uninstall: {
      dangerZone: 'Indazi engozi',
      confirm: 'Qinisa ukukhipa',
      action: 'Khipa i-OpenAmer',
      guiTitle: 'Khipa i-Chat GUI kuphela',
      guiDesc: 'Susa le desktop app. I-OpenAmer agent, i-config yakho, nezingoxoxo zihlala zonke.',
      guiConsequence: 'i-desktop Chat GUI (le app nedatha yayo)',
      liteTitle: 'Khipa i-GUI ne-agent, gcina idatha yami',
      liteDesc:
        'Susa i-app ne-OpenAmer agent, kodwa gcina i-config, izingoxoxo, namasekhithi ukuze uphinde ukufake esikweni.',
      liteConsequence: 'i-Chat GUI ne-OpenAmer agent (i-config, izingoxoxo, namasekhithi zihlalile)',
      fullTitle: 'Khipa konke',
      fullDesc:
        'Susa i-app, i-agent, nedatha yonke yomsebenzisi - i-config, izingoxoxo, imisebenzi ebekelwe, amasekhithi, amalogi.',
      fullConsequence: 'KONKE - i-Chat GUI, i-OpenAmer agent, neconfig yakho yonke, izingoxoxo, amasekhithi, namalogi'
    },
    billingUi: {
      threshold: 'Umkhawulo',
      thresholdAria: 'Umkhawulo wokuziphuzela ngokuzenzekelayo',
      reloadTo: 'Phinda ufake ukuze ube',
      reloadToAria: 'Inani lokuziphuzela ngokuzenzekelayo',
      turnOffQuestion: 'Vala ukuziphuzela ngokuzenzekelayo?',
      turnOff: 'Vala',
      disable: 'Khubaza',
      openVerification: 'Vula ikhasi lokuqinisekisa',
      dismiss: 'Vala',
      waiting: 'Kulindwe isixhumanisi sokuqinisekisa…',
      verifyToContinue: 'Qinisekisa ukuze uqhubeke',
      openPortal: 'Vula iphothali',
      currentPlan: 'Uhlelo lwamanje',
      scheduled: 'Kuhleliwe',
      downgrade: 'Yehlisa izinga',
      backToBilling: 'Buyela ekukhokheni',
      plans: 'Amahlelo',
      noPlans: 'Awekho amahlelo atholakalayo okushintshela kuwo njengamanje.',
      tryAgain: 'Zama futhi'
    },
    memoryProvider: {
      loadFailed: error => `Izilungiselelo zomhlinzeki wememori zehlulekile ukulayisha: ${error}`,
      retry: 'Phinda uzame',
      loading: 'Kulayishwa izilungiselelo zomhlinzeki wememori...',
      settingsTitle: label => `Izilungiselelo ze-${label}`,
      pillSet: label => `${label} kusetiwe`,
      pillUnset: label => `${label} akusetiwe`,
      fullConfig: 'Isimo esipheleleyo…'
    }
  },
  skills: {
    tabSkills: 'Amakhono',
    tabToolsets: 'Amathuluzi',
    tabMcp: 'MCP',
    tabHub: 'Phequlula i-Hub',
    all: 'Konke',
    searchSkills: 'Sesha amakhono...',
    searchToolsets: 'Sesha amathuluzi...',
    refresh: 'Vuselela amakhono',
    refreshing: 'Kuvuselelwa amakhono',
    loading: 'Kulayishwa amakhono...',
    noSkillsTitle: 'Awukho amakhono atholakele',
    noSkillsDesc: 'Zama ukusesha okubanzi noma isigaba esihlukile.',
    noToolsetsTitle: 'Awekho amasethi amathuluzi atholakele',
    noToolsetsDesc: 'Zama umbuzo wokusesha obanzi.',
    noDescription: 'Akukho ncazelo.',
    configured: 'Kulungiselelwe',
    needsKeys: 'Kudinga okhiye',
    visionModelHint:
      'Umbono usebenzisa ukulungiselelwa kwakho kwemodeli esizayo — imodeli ekwazi izithombe ikhethwa lapho, hhayi kumhlinzeki ngamunye lapha.',
    visionModelLink: 'Khetha imodeli yombono kuzilungiselelo → Amamodeli',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} amasethi amathuluzi anikwe amandla`,
    configureToolset: label => `Lungiselela ${label}`,
    toggleToolset: label => `Guqula isethi yamathuluzi ye-${label}`,
    skillsLoadFailed: 'Amakhono ehlulekile ukulayisha',
    toolsetsRefreshFailed: 'Amasethi amathuluzi ehlulekile ukuvuselela',
    skillEnabled: 'Ikhono linikwe amandla',
    skillDisabled: 'Ikhono likhubaziwe',
    toolsetEnabled: 'Isethi yamathuluzi inikwe amandla',
    toolsetDisabled: 'Isethi yamathuluzi ikhubaziwe',
    appliesToNewSessions: name => `${name} isebenza kwiiseshini ezintsha.`,
    failedToUpdate: name => `Kwehlulekile ukubuyekeza ${name}`,
    sortMostUsed: 'Okusetshenziswa kakhulu',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Okusetshenziswa kakhulu',
    sortLeastUsedAsc: '↑ Okusetshenziswa kancane',
    enableAll: 'Nika konke amandla',
    disableAll: 'Khubaza konke',
    disableUnused: 'Khubaza okungasetshenziswa',
    bulkUpdated: count => `Kubuyekezwe ${count} ${count === 1 ? 'item' : 'items'} kwiiseshini ezintsha.`,
    bulkNoChange: 'Akukho okufanele kushintshwe.',
    usageCount: count => `kusetshenziswe ${count}×`,
    provenance: {
      agent: 'Kufundiwe',
      bundled: 'Kwangaphakathi',
      hub: 'I-Hub'
    },
    emptyNoneFound: noun => `Awekho ${noun} atholakele`,
    emptyNothingMatches: query => `Akukho okuhambelana no-“${query}”.`,
    emptyNoneAvailable: noun => `Awekho ${noun} akhona okwamanje.`,
    changesApplyNewSessions: 'Izinguquko zisebenza kwiiseshini ezintsha.',
    skillUpdated: 'Ikhono libuyekezwe',
    edit: 'Hlela',
    archive: 'Gcina',
    skillArchivedTitle: 'Ikhono ligciniwe',
    skillArchivedMessage: 'Kungabuyiswa nge-openamer curator restore.',
    hub: {
      searchPlaceholder: 'Sesha isikhungo samakhono',
      search: 'Sesha',
      searching: 'Kuyasesha...',
      connectingHubs: 'Kuxhunyaniswa nezikhungo zamakhono...',
      connectedHubs: 'Izikhungo ezixhunyiwe:',
      featured: 'Amakhono akhethiwe',
      landingHint:
        'Sesha isikhungo ukuze uphequlule amakhono afakwayo avela kunkomba esemthethweni, ku-GitHub, nemithombo yomphakathi.',
      noResults: 'Awukho amakhono ahambelanayo atholakele esikhungweni.',
      resultCount: (count, ms) => `${count} umphumela${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Kuphelelwe yisikhathi: ${sources}`,
      installed: 'Kufakiwe',
      install: 'Faka',
      installing: 'Kuyafakwa...',
      uninstall: 'Khipha',
      uninstalling: 'Kuyakhiphwa...',
      updateAll: 'Buyekeza okufakiwe',
      updating: 'Kuyabuyekezwa...',
      preview: 'Bona kuqala',
      scan: 'Skena',
      scanning: 'Kuyaskena...',
      close: 'Vala',
      files: 'Amafayela',
      noReadme: 'Leli khono alinayo incazelo ye-SKILL.md.',
      trust: {
        builtin: 'kwangaphakathi',
        trusted: 'kuthembekile',
        community: 'umphakathi'
      },
      verdictSafe: 'Kuphephile',
      verdictCaution: 'Qaphela',
      verdictDangerous: 'Kuyingozi',
      policyAllow: 'Ukufaka kuvunyelwe',
      policyAsk: 'Buyekeza ngaphambi kokufaka',
      policyBlock: 'Ukufaka kuvinjelwe umthetho',
      findings: count => `${count} okutholakele${count === 1 ? '' : 's'}`,
      noFindings: 'Akukho okutholakele kwezokuphepha.',
      installStarted: name => `Kuyafakwa ${name}...`,
      uninstallStarted: name => `Kuyakhiphwa ${name}...`,
      updateStarted: 'Kubuyekezwa amakhono afakiwe...',
      actionFailed: 'Isenzo sekhono sehlulekile',
      actionLog: 'Ilogi yezenzo',
      loadFailed: 'Isikhungo samakhono sehlulekile ukulayisha',
      previewFailed: 'Ukubona kuqala kwekhono kwehlulekile',
      scanFailed: 'Ukuskena kwezokuphepha kwehlulekile',
      searchFailed: 'Ukusesha esikhungweni kwehlulekile'
    },
    tabPlugins: 'Ama-plugin',
    searchPlugins: 'Dinga ama-plugin...',
    pluginsCount: n => `${n} amaplugini`,
    pluginsEmptyTitle: 'Alikho i-plugin elitholiwe',
    pluginsEmptyDesc:
      'Faka elilodwa kusuka ku-Git repository ngenhla — ama-plugin e-agent ahlala engasebenzi kuze kube yilapho evunyelwe.',
    pluginsNoMatch: 'Alikho i-plugin elifana lalolu ludingo',
    pluginsLoadFailed: 'Kungekukhoni ukulanda ama-plugin',
    pluginsInstall: 'Faka',
    pluginsInstallOk: name => `I-plugin "${name}" ifakiwe`,
    pluginsInstallFailed: 'Ukufaka kwephuthe',
    pluginsInstallPlaceholder: 'umnikazi/repo kumbe https://github.com/umnikazi/repo',
    pluginsRescan: 'Phinda udinge',
    pluginsRescanFailed: 'Kuphindwa ukudinga kwephuthe',
    pluginsStatusDisabled: 'alivunyelwe',
    pluginsStatusEnabled: 'kuvunyelwe',
    pluginsSearchFailed: 'Ukudinga ku-GitHub kwephuthe',
    pluginsDiscoverAction: query => `Dinga ku-GitHub i-"${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} izinqamuleli ezibhalwe nge openamer-plugin nge "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Alutho ku-GitHub nge-"${query}" — ukudinga kuthola kuphela ama-repository anesihloko esithi openamer-plugin, njalo ukudinga ku-GitHub okungavumelelwanga kulimitiwe. Faka umnikazi/repo oqondile ngenhla.`,
    pluginsStatusInactive: 'alisebenzi',
    pluginsToggleFailed: 'Kungekukhoni ukushintsha isimo se-plugin'
  },
  starmap: {
    title: 'Igrafu Yenkumbulo',
    subtitle: (nodes, clusters) => `amakhono angu-${nodes} kumikhakha engu-${clusters}`,
    close: 'Vala igrafu yenkumbulo',
    refresh: 'Vuselela',
    memory: 'Inkumbulo',
    filterAll: 'Konke',
    filterUsed: 'Kusetshenzisiwe',
    filterLearned: 'Kufundiwe',
    viewGraph: 'Igrafu',
    loadFailed: 'Akukwazanga ukulayisha igrafu yenkumbulo',
    loading: 'Kuyalayisha…',
    emptyTitle: 'Akukho okufundiwe okwamanje',
    emptyDesc: 'Njengoba i-OpenAmer yakha amakhono nezinkumbulo zomsebenzi wakho, ziyavela lapha.',
    share: 'Yabelana ngemephu',
    shareHint:
      'Kopisha ikhodi ukuze wabelane ngale mephu, noma namathisela eyodwa ukuze uyilayishe. Ifaka ukuhlelwa kuphela, hhayi inkumbulo noma umbhalo wamakhono wakho.',
    shareTitle: 'Ngenisa / khiphela ngaphandle imephu',
    sharePlaceholder: 'Namathisela ikhodi yemephu…',
    copy: 'Kopisha ikhodi yemephu',
    copied: 'Kukopishiwe!',
    importMap: 'Ngenisa imephu',
    importBtn: 'Layisha',
    importEmpty: 'Namathisela ikhodi yemephu ukuze uyilayishe.',
    importSuccess: nodes => `Kulayishwe imephu enama-${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'imephu engenisiwe',
    resetToMine: 'Buyela emephini yami'
  },
  agents: {
    close: 'Vala ama-agent',
    title: 'Isihlahla sokuqalisa ama-agent',
    subtitle: 'Umsebenzi obukhoma wama-subagent womjikelezo wamanje.',
    emptyTitle: 'Awekho ama-subagent abukhoma',
    emptyDesc: 'Uma umjikelezo uthumela umsebenzi, ama-agent angaphansi akusakaza inqubekela phambili yawo lapha.',
    running: 'Kuyagijima',
    failed: 'Kwehlulekile',
    done: 'Kuqediwe',
    streaming: 'Kuyasakaza',
    files: 'Amafayela',
    moreFiles: count => `+${count} amanye amafayela`,
    delegation: index => `Ukuthunyelwa ${index}`,
    workers: count => `${count} abasebenzi`,
    workersActive: count => `${count} abasebenzayo`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} asebenzayo`,
    failedCount: count => `${count} ehlulekile`,
    toolsCount: count => `${count} amathuluzi`,
    filesCount: count => `${count} amafayela`,
    updatedAgo: age => `kubuyekezwe ${age}`,
    ageNow: 'manje',
    ageSeconds: seconds => `${seconds}s edlule`,
    ageMinutes: minutes => `${minutes}m edlule`,
    ageHours: hours => `${hours}h edlule`,
    ageDays: days => `${days}d edlule`,
    durationSeconds: seconds => `${seconds} amasekhondi`,
    durationMinutes: (minutes, seconds) => `${minutes} imizuzu ${seconds} amasekhondi`,
    tokens: value => `${value} amathokheni`
  },
  messaging: {
    search: 'Sesha imilayezo...',
    loading: 'Kulayishwa izinkundla zemilayezo...',
    loadFailed: 'Izinkundla zemilayezo zehlulekile ukulayisha',
    states: {
      connected: 'Kuxhunyiwe',
      connecting: 'Kuyaxhuma',
      disabled: 'Kukhubaziwe',
      fatal: 'Iphutha',
      gateway_stopped: 'I-gateway yemilayezo imile',
      not_configured: 'Kudinga ukulungiselelwa',
      pending_restart: 'Kudinga ukuqalisa kabusha',
      retrying: 'Kuyazanywa futhi',
      startup_failed: 'Ukuqalisa kwehlulekile'
    },
    unknown: 'Akukaziwa',
    hintPendingRestart: 'Qalisa kabusha i-gateway kubha yesimo ukuze lolu shintsho lusebenze.',
    hintGatewayStopped: 'Qalisa i-gateway kubha yesimo ukuze uxhume.',
    credentialsSet: 'Iziqinisekiso zibekiwe',
    needsSetup: 'Kudinga ukulungiselelwa',
    gatewayStopped: 'I-gateway yemilayezo imile',
    getCredentials: 'Thola iziqinisekiso zakho',
    openSetupGuide: 'Vula umhlahlandlela wokulungiselelwa',
    required: 'Kudingekayo',
    recommended: 'Kunconywa',
    advanced: count => `Okuthuthukile (${count})`,
    noTokenNeeded:
      'Le nkundla ayidingi ithokheni lapha. Sebenzisa umhlahlandlela wokulungiselelwa ngenhla, bese uyinika amandla ngezansi.',
    enabled: 'Kunikwe amandla',
    disabled: 'Kukhubaziwe',
    unsavedChanges: 'Izinguquko ezingakagcinwa',
    saving: 'Kuyagcinwa...',
    saveChanges: 'Gcina izinguquko',
    saved: 'Kugciniwe',
    replaceValue: 'Faka esikhundleni senani lamanje',
    openDocs: 'Vula imibhalo',
    clearField: key => `Sula ${key}`,
    enableAria: name => `Nika amandla i-${name}`,
    disableAria: name => `Khubaza i-${name}`,
    platformEnabled: name => `${name} inikwe amandla`,
    platformDisabled: name => `${name} ikhubaziwe`,
    restartToApply: 'Lolu shintsho lusebenza ngemva kokuqalisa kabusha i-gateway.',
    setupSaved: name => `Ukulungiselelwa kwe-${name} kugciniwe`,
    restartToReconnect: 'Iziqinisekiso ezintsha zisebenza ngemva kokuqalisa kabusha i-gateway.',
    keyCleared: key => `${key} isuliwe`,
    setupUpdated: name => `Ukulungiselelwa kwe-${name} kubuyekezwe.`,
    failedUpdate: name => `Kwehlulekile ukubuyekeza ${name}`,
    failedSave: name => `Kwehlulekile ukugcina ${name}`,
    failedClear: key => `Kwehlulekile ukusula ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Ithokheni ye-bot',
        help: 'Dala i-bot nge-@BotFather, bese unamathisela ithokheni ekunika yona.',
        placeholder: 'Namathisela ithokheni ye-bot ye-Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Ama-ID abasebenzisi be-Telegram avunyelwe',
        help: 'Kunconywa. Ama-ID ezinombolo ahlukaniswe ngokhefana avela ku-@userinfobot. Ngaphandle kwalokhu, noma ubani angathumela i-DM ku-bot yakho.'
      },
      TELEGRAM_PROXY: {
        label: 'I-URL ye-proxy',
        help: 'Kudingeka kuphela kumanethiwekhi lapho i-Telegram ivinjelwe khona.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Ithokheni ye-bot',
        help: 'Dala i-applikheshini ku-Discord Developer Portal, engeza i-bot, bese unamathisela ithokheni yayo.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Ama-ID abasebenzisi be-Discord avunyelwe',
        help: 'Kunconywa. Ama-ID abasebenzisi be-Discord ahlukaniswe ngokhefana.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Isitayela sokuphendula',
        help: 'first, all, noma off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Vumela bonke abasebenzisi be-Discord',
        help: 'Kwentuthuko kuphela. Uma kuyi-true, noma ubani angathumela i-DM ku-bot ngaphandle kohlu lwabavunyelwe.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'I-ID yetshaneli yasekhaya',
        help: 'Itshaneli lapho i-bot ithumela khona imilayezo eqalayo (okukhishwa kwe-cron, izikhumbuzo).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Ibizo letshaneli yasekhaya',
        help: 'Ibizo eliboniswayo letshaneli yasekhaya kumalogi nakwokukhishwa kwesimo.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Vumela bonke abasebenzisi be-iMessage',
        help: 'Uma kuyi-true, dlula uhlu lwabavunyelwe lwe-BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Vumela bonke abasebenzisi be-Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Itshaneli yasekhaya'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Vumela bonke abasebenzisi be-QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Itshaneli yasekhaya ye-QQ',
        help: 'Itshaneli noma iqembu elikumisiwe lokulethwa kwe-cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Ibizo letshaneli yasekhaya ye-QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Ithokheni ye-bot ye-Slack',
        help: 'Sebenzisa ithokheni ye-bot evela ku-OAuth & Permissions ngemva kokufaka i-app yakho ye-Slack.',
        placeholder: 'Namathisela ithokheni ye-bot ye-Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Ithokheni ye-app ye-Slack',
        help: 'Sebenzisa ithokheni yelel app edingekayo ku-Socket Mode.',
        placeholder: 'Namathisela ithokheni ye-app ye-Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Ama-ID abasebenzisi be-Slack avunyelwe',
        help: 'Kunconywa. Ama-ID abasebenzisi be-Slack ahlukaniswe ngokhefana.'
      },
      MATTERMOST_URL: {
        label: 'I-URL yeseva',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Ithokheni ye-bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Ama-ID abasebenzisi avunyelwe',
        help: 'Kunconywa. Ama-ID abasebenzisi be-Mattermost ahlukaniswe ngokhefana.'
      },
      MATRIX_HOMESERVER: {
        label: 'I-URL yeseva yasekhaya',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Ithokheni yokufinyelela'
      },
      MATRIX_USER_ID: {
        label: 'I-ID yomsebenzisi we-bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Ama-ID abasebenzisi be-Matrix avunyelwe',
        help: 'Kunconywa. Ama-ID abasebenzisi ahlukaniswe ngokhefana ngefomethi ethi @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'I-URL yebhuloho le-Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'I-URL yebhuloho le-REST le-signal-cli eligijimayo.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Inombolo yocingo',
        help: 'Inombolo ebhaliswe nebhuloho lakho le-signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Abasebenzisi be-Signal abavunyelwe',
        help: 'Kunconywa. Izihlonzi ze-Signal ezihlukaniswe ngokhefana.'
      },
      WHATSAPP_ENABLED: {
        label: 'Nika amandla ibhuloho le-WhatsApp',
        help: 'Kubekwa ngokuzenzakalela yisiguquli esingezansi. Yeka ngaphandle uma wazi ukuthi uyakudinga.'
      },
      WHATSAPP_MODE: {
        label: 'Imodi yebhuloho'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Abasebenzisi be-WhatsApp abavunyelwe',
        help: 'Kunconywa. Izinombolo zocingo noma ama-ID e-WhatsApp ahlukaniswe ngokhefana.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Sesha ama-webhook...',
    loading: 'Kulayishwa ama-webhook...',
    loadFailed: 'Ama-webhook ehlulekile ukulayisha',
    subscriptions: (count: number) => `Okubhaliselwe (${count})`,
    hint: 'Izinguquko zokubhalisela zilayishwa kabusha ngokushesha uma umamukeli egijima. Okubhaliselwe okukhubaziwe kunqaba izehlakalo ezingenayo.',
    empty: 'Akukho okubhaliselwe kwe-webhook okwamanje.',
    disabledTitle: 'Umamukeli we-webhook ukhubaziwe',
    disabledBody:
      'Ama-webhook ayinkundla yawo ye-gateway. Yinika amandla lapha ukuze yamukele izehlakalo ze-HTTP ezingenayo; iziteshi zengxoxo zidingeka kuphela uma okubhaliselwe kulethwa ku-Telegram, Discord, Slack, noma kwesinye isiteshi.',
    enable: 'Nika amandla ama-webhook',
    enabling: 'Kunikezwa amandla...',
    enabled: (name: string) => `Kunikwe amandla: "${name}"`,
    disabled: (name: string) => `Kukhubaziwe: "${name}"`,
    enableRow: 'Nika amandla',
    disableRow: 'Khubaza',
    delete: 'Cima',
    deleting: 'Kuyacinywa...',
    deleted: 'I-webhook icinyiwe',
    deleteTitle: 'Cima i-webhook',
    deleteDescPrefix: 'Lokhu kuzosusa unomphela ',
    deleteDescSuffix: '. Lokhu akukwazi ukuhlehliswa.',
    deleteFailed: (name: string) => `Kwehlulekile ukucima "${name}"`,
    toggleFailed: (name: string) => `Kwehlulekile ukubuyekeza "${name}"`,
    newSubscription: 'Okubhaliselwe okusha',
    restarting: 'I-gateway iyaqalisa kabusha...',
    restartNeeded:
      'Ama-webhook anikwe amandla, kodwa i-gateway isadinga ukuqalisa kabusha ngaphambi kokuba umamukeli aqale.',
    restartGateway: 'Qalisa i-gateway kabusha',
    restartingGateway: 'Kuyaqalisa kabusha...',
    restartFailed: (detail: string) => `Ukuqalisa kabusha i-gateway kwehlulekile${detail}`,
    enabledRestarting: 'Ama-webhook anikwe amandla; i-gateway iyaqalisa kabusha...',
    all: '(konke)',
    deliverOnly: 'letha kuphela',
    createdTitle: 'Okubhaliselwe kudaliwe',
    createdSecretHint: 'Kopisha imfihlo manje — iboniswa kanye kuphela.',
    webhookUrl: 'I-URL ye-webhook',
    secretOnce: 'Imfihlo (iboniswa kanye)',
    done: 'Kuqediwe',
    fieldName: 'Ibizo',
    fieldNamePlaceholder: 'isb. github-push',
    fieldDescription: 'Incazelo',
    fieldDescriptionPlaceholder: 'Okwenziwa yile webhook (okuzithandela)',
    fieldEvents: 'Izehlakalo',
    fieldEventsPlaceholder: 'kuhlukaniswe ngokhefana, yeka kungenalutho kukho konke',
    fieldSkills: 'Amakhono',
    fieldSkillsPlaceholder: 'amabizo amakhono ahlukaniswe ngokhefana (okuzithandela)',
    fieldDeliver: 'Letha ku',
    fieldDeliverOnly: 'Letha umthwalo kuphela',
    fieldPrompt: 'I-prompt',
    fieldPromptPlaceholder: 'Imiyalelo ye-agent uma le webhook icitshwa (okuzithandela)',
    nameRequired: 'Kudingeka ibizo',
    create: 'Dala',
    creating: 'Kuyadalwa...',
    created: 'Kudaliwe',
    createFailed: (detail: string) => `Kwehlulekile ukudala: ${detail}`,
    copy: 'Kopisha',
    deliverOptions: {
      log: 'Ilogi',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'I-imeyili',
      github_comment: 'Ukuphawula ku-GitHub'
    }
  },
  profiles: {
    close: 'Vala amaphrofayili',
    nameHint: 'Izinhlamvu ezincane, izinombolo, ama-hyphen, nama-underscore. Kumele iqale ngohlamvu noma ngenombolo.',
    title: 'Amaphrofayili',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Sesha amaphrofayili...',
    loading: 'Kulayishwa amaphrofayili...',
    newProfile: 'Iphrofayili entsha',
    allProfiles: 'Wonke amaphrofayili',
    showAllProfiles: 'Khombisa wonke amaphrofayili',
    switchToProfile: name => `Tshintshela ku-${name}`,
    manageProfiles: 'Phatha amaphrofayili…',
    actionsFor: name => `Izenzo ze-${name}`,
    color: 'Umbala…',
    colorFor: name => `Umbala we-${name}`,
    setColor: color => `Beka umbala ${color}`,
    autoColor: 'Okuzenzakalelayo',
    noProfiles: 'Awekho amaphrofayili okwamanje.',
    selectPrompt: 'Khetha iphrofayili ukuze ubone imininingwane yayo.',
    refresh: 'Vuselela amaphrofayili',
    refreshing: 'Kuvuselelwa amaphrofayili',
    default: 'kumisiwe',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'imvelo',
    defaultBadge: 'Okumisiwe',
    rename: 'Qamba kabusha',
    renameMenu: 'Qamba kabusha…',
    editSoul: 'Hlela i-SOUL.md…',
    copySetup: 'Kopisha ukulungiselelwa',
    copying: 'Kuyakopishwa...',
    modelLabel: 'Imodeli',
    skillsLabel: 'Amakhono',
    notSet: 'Akukabekwa',
    soulDesc: 'I-prompt yesistimu nemiyalelo yobuntu efakwe kule phrofayili.',
    soulOptional: 'okuzithandela',
    soulPlaceholder: mode => `I-prompt yesistimu / ubuntu bale phrofayili.
Yeka kungenalutho ukuze ugcine okumisiwe kwe-${mode}.`,
    soulPlaceholderCloned: 'kukotshiwe',
    soulPlaceholderEmpty: 'akukho lutho',
    unsavedChanges: 'Izinguquko ezingakagcinwa',
    loadingSoul: 'Kulayishwa i-SOUL.md...',
    emptySoul: 'I-SOUL.md ingenalutho — qala ukubhala ubuntu...',
    saving: 'Kuyagcinwa...',
    saveSoul: 'Gcina i-SOUL.md',
    deleteTitle: 'Cima iphrofayili?',
    deleteDescPrefix: 'Lokhu kuzocima ',
    deleteDescMid: ' futhi kususe ',
    deleteDescSuffix: ' ifolda yayo. Lokhu akukwazi ukuhlehliswa.',
    deleting: 'Kuyacinywa...',
    createDesc: 'Amaphrofayili ayizindawo ezizimele ze-OpenAmer: ikhonfigi, amakhono, ne-SOUL.md ezihlukile.',
    nameLabel: 'Ibizo',
    cloneFrom: 'Kopisha kusuka ku-',
    cloneFromNone: 'Akukho (okungenalutho)',
    cloneFromDesc: 'Kukopisha ikhonfigi, amakhono, ne-SOUL.md kusuka kuphrofayili yomthombo ekhethiwe.',
    cloneFromDefault: 'Kopisha kusuka kokumisiwe',
    cloneFromDefaultDesc: 'Kopisha ikhonfigi, amakhono, ne-SOUL.md kuphrofayili yakho ekumisiwe.',
    invalidName: hint => `Ibizo elingavumelekile. ${hint}`,
    nameRequired: 'Ibizo liyadingeka.',
    creating: 'Kuyadalwa...',
    createAction: 'Dala iphrofayili',
    renameTitle: 'Qamba iphrofayili kabusha',
    renameDescPrefix: 'Ukuqamba kabusha kubuyekeza ifolda yephrofayili nanoma yimiphi imibhalo yokugoqa ku- ',
    renameDescSuffix: '.',
    newNameLabel: 'Ibizo elitsha',
    renaming: 'Kuqanjwa kabusha...',
    created: 'Iphrofayili idaliwe',
    renamed: 'Iphrofayili iqanjwe kabusha',
    deleted: 'Iphrofayili icinyiwe',
    setupCopied: 'Umyalo wokulungiselelwa ukopishiwe',
    soulSaved: 'I-SOUL.md igciniwe',
    failedLoad: 'Kwehlulekile ukulayisha amaphrofayili',
    failedDelete: 'Kwehlulekile ukucima iphrofayili',
    failedCopy: 'Kwehlulekile ukukopisha umyalo wokulungiselelwa',
    failedLoadSoul: 'Kwehlulekile ukulayisha i-SOUL.md',
    failedSaveSoul: 'Kwehlulekile ukugcina i-SOUL.md',
    failedCreate: 'Kwehlulekile ukudala iphrofayili',
    failedRename: 'Kwehlulekile ukuqamba iphrofayili kabusha'
  },
  cron: {
    close: 'Vala i-cron',
    title: 'Imisebenzi ehleliwe',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Sesha imisebenzi ye-cron...',
    loading: 'Kulayishwa imisebenzi ye-cron...',
    states: {
      enabled: 'inikwe amandla',
      scheduled: 'ihleliwe',
      running: 'iyagijima',
      paused: 'imisiwe',
      disabled: 'ikhubaziwe',
      error: 'iphutha',
      completed: 'iqediwe'
    },
    deliveryLabels: {
      local: 'Le desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'I-imeyili'
    },
    scheduleLabels: {
      daily: 'Nsuku zonke',
      weekdays: 'Izinsuku zomsebenzi',
      weekly: 'Masonto onke',
      monthly: 'Nyanga zonke',
      hourly: 'Ihora ngelihora',
      'every-15-minutes': 'Njalo ngemizuzu engu-15',
      custom: 'Okwezifiso'
    },
    scheduleHints: {
      daily: 'Nsuku zonke ngo-9:00 AM',
      weekdays: 'UMvulo kuze kube nguLesihlanu ngo-9:00 AM',
      weekly: 'Njalo ngoMvulo ngo-9:00 AM',
      monthly: 'Usuku lokuqala lwenyanga ngayinye ngo-9:00 AM',
      hourly: 'Ekuqaleni kwehora ngayinye',
      'every-15-minutes': 'Njalo ngemizuzu engu-15',
      custom: 'Isintaksi ye-cron noma ulimi lwendabuko'
    },
    days: {
      '0': 'ISonto',
      '1': 'UMvulo',
      '2': 'ULesibili',
      '3': 'ULesithathu',
      '4': 'ULesine',
      '5': 'ULesihlanu',
      '6': 'UMgqibelo',
      '7': 'ISonto'
    },
    dayFallback: value => `usuku ${value}`,
    everyDayAt: time => `Nsuku zonke ngo-${time}`,
    weekdaysAt: time => `Izinsuku zomsebenzi ngo-${time}`,
    everyDayOfWeekAt: (day, time) => `Njalo ngo-${day} ngo-${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Nyanga zonke ngosuku ${dayOfMonth} ngo-${time}`,
    topOfHour: 'Ekuqaleni kwehora ngayinye',
    everyHourAt: minute => `Ihora ngelihora ngo-:${minute}`,
    newCron: 'I-cron entsha',
    emptyDescNew:
      'Hlela i-prompt ukuba igijime ngesintaksi ye-cron. I-OpenAmer izoyigijimisa futhi ilethe imiphumela endaweni oyikhethayo.',
    emptyDescSearch: 'Zama umbuzo wokusesha obanzi.',
    emptyTitleNew: 'Ayikho imisebenzi ehleliwe okwamanje',
    emptyTitleSearch: 'Akukho okuhambelanayo',
    last: 'Okokugcina:',
    next: 'Okulandelayo:',
    noRuns: 'Akukho kugijima okwamanje',
    manage: 'Phatha',
    showRuns: 'Khombisa ukugijima',
    hideRuns: 'Fihla ukugijima',
    runHistory: 'Umlando wokugijima',
    actionsFor: title => `Izenzo ze-${title}`,
    actionsTitle: 'Izenzo zomsebenzi we-cron',
    resume: 'Qhubeka ne-cron',
    pause: 'Misa i-cron',
    resumeTitle: 'Qhubeka',
    pauseTitle: 'Misa',
    triggerNow: 'Citsha manje',
    edit: 'Hlela i-cron',
    deleteTitle: 'Cima umsebenzi we-cron?',
    deleteDescPrefix: 'Lokhu kuzosusa ',
    deleteDescSuffix: ' unomphela. Kuzoyeka ukucitsha ngokushesha.',
    deleting: 'Kuyacinywa...',
    resumed: 'I-cron iqhubekile',
    paused: 'I-cron imisiwe',
    triggered: 'I-cron icitshiwe',
    deleted: 'I-cron icinyiwe',
    created: 'I-cron idaliwe',
    updated: 'I-cron ibuyekezwe',
    failedLoad: 'Kwehlulekile ukulayisha imisebenzi ye-cron',
    failedUpdate: 'Kwehlulekile ukubuyekeza umsebenzi we-cron',
    failedTrigger: 'Kwehlulekile ukucitsha umsebenzi we-cron',
    failedDelete: 'Kwehlulekile ukucima umsebenzi we-cron',
    failedSave: 'Kwehlulekile ukugcina umsebenzi we-cron',
    editTitle: 'Hlela umsebenzi we-cron',
    createTitle: 'Umsebenzi omutsha we-cron',
    editDesc: 'Buyekeza ishejuli, i-prompt, noma indawo yokuletha. Izinguquko zisebenza ekugijimeni okulandelayo.',
    createDesc:
      'Hlela i-prompt ukuba igijime ngokuzenzakalela. Sebenzisa isintaksi ye-cron noma ibinzana lwendabuko elifana no-"njalo ngemizuzu engu-15".',
    nameLabel: 'Ibizo',
    namePlaceholder: 'Isifinyezo sasekuseni',
    promptLabel: 'I-prompt',
    promptPlaceholder:
      'Fingqa izingxoxo zami ze-Slack ezingakafundwa bese ungithumelela ezi-5 eziphezulu nge-imeyili...',
    frequencyLabel: 'Imvamisa',
    deliverLabel: 'Letha ku',
    deliverNeedsHomeChannel: 'beka itshaneli yasekhaya kuqala',
    modelLabel: 'Imodeli',
    modelDefault: 'Okumisiwe (imodeli yomhlaba wonke)',
    customScheduleLabel: 'Ishejuli yokwezifiso',
    customPlaceholder: '0 9 * * * noma izinsuku zomsebenzi ngo-9am',
    customHint: 'Isisho se-cron, noma amabinzana afana no-"ihora ngelihora" noma "izinsuku zomsebenzi ngo-9am".',
    optional: 'Okuzithandela',
    promptRequired: 'I-prompt iyadingeka.',
    promptScheduleRequired: 'I-prompt neshejuli kuyadingeka.',
    scheduleRequired: 'Ishejuli iyadingeka.',
    scriptOnlyEditHint: 'Umsebenzi weskripthi kuphela (akukho prompt ye-AI). I-id yomsebenzi:',
    saveChanges: 'Gcina izinguquko',
    createAction: 'Dala i-cron',
    tabs: {
      jobs: 'Imisebenzi',
      blueprints: 'Amabhulephrinti'
    },
    blueprints: {
      tab: 'Amabhulephrinti',
      startFrom: 'Qala kusuka ku-',
      custom: 'Okwezifiso',
      subtitle: 'Ama-automation alungisiwe',
      dialogDesc: 'Gcwalisa imininingwane bese uyihlela.',
      scheduleIt: 'Yihlele',
      scheduling: 'Kuyahlelwa...',
      scheduled: 'Ibhulephrinti ihleliwe',
      loading: 'Kulayishwa amabhulephrinti...',
      failedLoad: 'Kwehlulekile ukulayisha amabhulephrinti',
      emptyTitle: 'Awekho amabhulephrinti akhona',
      emptyDesc: 'Awekho amabhulephrinti e-automation akhona kule backend.'
    },
    runOk: 'Kulungile',
    runFailed: 'Kuhlulekile'
  },
  artifacts: {
    search: 'Sesha ama-artifact...',
    refresh: 'Vuselela ama-artifact',
    refreshing: 'Kuvuselelwa ama-artifact',
    indexing: 'Kwenziwa inkomba yama-artifact eseshini akamuva',
    tabAll: 'Konke',
    tabImages: 'Izithombe',
    tabFiles: 'Amafayela',
    tabLinks: 'Izixhumanisi',
    noArtifactsTitle: 'Awekho ama-artifact atholakele',
    noArtifactsDesc: 'Izithombe ezikhiqiziwe nokukhishwa kwamafayela kuzovela lapha njengoba iiseshini zikukhiqiza.',
    failedLoad: 'Ama-artifact ehlulekile ukulayisha',
    openFailed: 'Ukuvula kwehlulekile',
    itemsImage: 'izithombe',
    itemsLink: 'izixhumanisi',
    itemsFile: 'amafayela',
    itemsGeneric: 'izinto',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} kokungu-${total}`,
    goToPage: (itemLabel, page) => `Iya kwikhasi le-${itemLabel} elingu-${page}`,
    colTitleLink: 'Isihloko sesixhumanisi',
    colTitleFile: 'Ibizo',
    colTitleDefault: 'Isihloko / ibizo',
    colLocationLink: 'URL',
    colLocationFile: 'Indlela',
    colLocationDefault: 'Indawo',
    colSession: 'Iseshini',
    kindImage: 'isithombe',
    kindFile: 'ifayela',
    kindLink: 'isixhumanisi',
    chat: 'Ingxoxo',
    copyUrl: 'Kopisha i-URL',
    copyPath: 'Kopisha indlela'
  },
  sidebar: {
    nav: {
      'new-session': 'Iseshini entsha',
      skills: 'Amakhono',
      messaging: 'Imilayezo',
      artifacts: 'Ama-artifact'
    },
    searchAria: 'Sesha iiseshini',
    searchPlaceholder: 'Sesha iiseshini…',
    clearSearch: 'Sula ukusesha',
    noMatch: query => `Azikho iiseshini ezihambelana no-“${query}”.`,
    results: 'Imiphumela',
    pinned: 'Kuphiniwe',
    sessions: 'Iiseshini',
    cronJobs: 'Imisebenzi ye-cron',
    groupAriaGrouped: 'Khombisa iiseshini njengohlu olulodwa',
    groupAriaUngrouped: 'Hlanganisa iiseshini ngendawo yokusebenza',
    showProjects: 'Khombisa amaphrojekthi',
    showSessions: 'Khombisa iiseshini',
    groupTitleGrouped: 'Hlukanisa iiseshini',
    groupTitleUngrouped: 'Hlanganisa ngendawo yokusebenza',
    allPinned: 'Konke lapha kuphiniwe. Khipha ingxoxo ekupiniweni ukuze iboniswe kwezakamuva.',
    shiftClickHint: 'Chofoza nge-Shift engxoxweni ukuze uyiphine',
    noWorkspace: 'Ayikho indawo yokusebenza',
    noProject: 'Akukho phrojekthi',
    projectEmpty: 'Azikho iiseshini okwamanje',
    noSessions: 'Azikho iiseshini okwamanje',
    projects: {
      sectionLabel: 'Amaphrojekthi',
      newButton: 'Iphrojekthi entsha',
      createTitle: 'Iphrojekthi entsha',
      createDesc: 'Biza indawo yokusebenza bese wengeza ifolda eyodwa noma ngaphezulu.',
      renameTitle: 'Qamba iphrojekthi kabusha',
      addFolderTitle: 'Engeza ifolda',
      namePlaceholder: 'isb. Skunkworks',
      foldersLabel: 'Amafolda',
      ideaLabel: 'Umbono',
      ideaPlaceholder: 'Le phrojekthi ikhuluma ngani? (kugcinwa ku-IDEA.md)',
      ideaGenerate: 'Khiqiza umbono',
      ideaGenerating: 'Kuyakhiqiza…',
      ideaShuffle: 'Shintshanisa amathempulethi',
      noFolders: 'Awekho amafolda engeziwe okwamanje.',
      addFolder: 'Engeza ifolda',
      primaryBadge: 'eyinhloko',
      removeFolder: 'Susa',
      create: 'Dala',
      menu: 'Izenzo zephrojekthi',
      menuRename: 'Qamba kabusha',
      menuAppearance: 'Ukubonakala',
      noColor: 'Akukho mbala',
      menuAddFolder: 'Engeza ifolda',
      menuSetActive: 'Beka esebenzayo',
      menuDelete: 'Cima',
      reveal: 'Veza efoldeni',
      copyPath: 'Kopisha indlela',
      removeFromSidebar: 'Fihla kuhlangothi',
      createFailed: 'Akukwazanga ukudala iphrojekthi',
      staleBackend:
        'Buyekeza i-backend ye-OpenAmer ukuze udale amaphrojekthi — i-backend yakho indala kunele app ye-desktop (Izilungiselelo → Izibuyekezo → Backend).',
      deleteConfirm:
        'Lokhu kususa iphrojekthi egciniwe ku-OpenAmer. Amafayela, ama-repo e-git, nama-worktree akuthintwa.',
      startWork: 'I-worktree entsha',
      newWorktreeTitle: 'I-worktree entsha',
      newWorktreeDesc: 'Biza igatsha lale worktree.',
      branchPlaceholder: 'isb. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Sesha amagatsha…',
      baseBranchNone: 'Awukho amagatsha atholakele',
      startWorkFailed: 'Akukwazanga ukudala i-worktree',
      convertBranch: 'Guqula igatsha…',
      convertBranchTitle: 'Guqula igatsha',
      convertBranchDesc: 'Vula amagatsha asetshenzisiwe, noma dala i-worktree yegatsha elikhululekile.',
      convertBranchPlaceholder: 'Sesha amagatsha…',
      convertBranchInstead: 'Guqula igatsha elikhona',
      branchOpenExisting: 'kuvuliwe',
      branchSwitchHome: 'tshintshela ekhaya',
      branchCreateWorktree: 'i-worktree entsha',
      branchesLoading: 'Kulayishwa amagatsha…',
      noBranches: 'Awukho amagatsha atholakele',
      removeWorktree: 'Susa i-worktree',
      removeWorktreeFailed: 'Akukwazanga ukususa i-worktree (izinguquko ezingaka-commit?)',
      removeWorktreeConfirm:
        'Yisuse ku-git (kucima ifolda ye-worktree; igatsha lihlala), noma fihla umugqa kuhlangothi bese uyeka i-worktree kudiski.',
      removeWorktreeDirty:
        'Le worktree inezinguquko ezingaka-commit. Yisuse ngenkani (kulahla lezo zinguquko), noma fihla umugqa bese uyigcina kudiski.',
      forceRemove: 'Susa ngenkani',
      enter: label => `Vula ${label}`,
      reorder: label => `Hlela kabusha ${label}`,
      toggle: label => `Guqula iiseshini ze-${label}`,
      back: 'Wonke amaphrojekthi'
    },
    newSessionIn: label => `Iseshini entsha ku-${label}`,
    showMoreIn: (count, label) => `Khombisa ezinye ${count} ku-${label}`,
    loading: 'Kuyalayisha…',
    loadMore: 'Layisha okunye',
    loadCount: step => `Layisha ezinye ${step}`,
    row: {
      pin: 'Phina',
      unpin: 'Khipha ekupiniweni',
      copyId: 'Kopisha i-ID',
      export: 'Khiphela ngaphandle',
      branchFrom: 'Igatsha',
      rename: 'Qamba kabusha',
      archive: 'Gcina',
      newWindow: 'Iwindi elitsha',
      hideTabBar: 'Fihla ibha yamathebhu',
      openInNewTab: 'Vula kuthebhu entsha',
      openInSplit: 'Vula ngokuhlukanisa',
      copyIdFailed: 'Akukwazanga ukukopisha i-ID yeseshini',
      actionsFor: title => `Izenzo ze-${title}`,
      sessionActions: 'Izenzo zeseshini',
      sessionRunning: 'Iseshini iyagijima',
      needsInput: 'Kudinga okokufaka kwakho',
      waitingForAnswer: 'Kulindwe impendulo yakho',
      finishedUnread: 'Kuqedile — akukafundwa',
      backgroundRunning: 'Umsebenzi wasemuva uyagijima',
      handoffOrigin: platform => `Kudluliselwe kusuka ku-${platform}`,
      ownedByProfile: profile => `Iphrofayili: ${profile}`,
      renamed: 'Kuqanjwe kabusha',
      renameFailed: 'Ukuqamba kabusha kwehlulekile',
      renameTitle: 'Qamba iseshini kabusha',
      renameDesc: 'Nika le ngxoxo isihloko esikhumbulekayo. Yeka kungenalutho ukuze usule.',
      untitledPlaceholder: 'Iseshini engenasihloko',
      untitledChat: id => `Ingxoxo ${id}`,
      ageNow: 'manje',
      ageDay: 'usuku',
      ageHour: 'ihora',
      ageMin: 'मी'
    },
    dateDivider: {
      today: 'Namuhla ekuqaleni',
      yesterday: 'Izolo',
      thisWeek: 'Kuleli viki ekuqaleni',
      lastWeek: 'Iviki eledlule',
      thisMonth: 'Kule nyanga ekuqaleni'
    }
  },
  composer: {
    message: 'Umlayezo',
    wakingProfile: profile => `Kuvuswa i-${profile}…`,
    placeholderStarting: 'Kuqaliswa i-OpenAmer...',
    placeholderReconnecting: 'Kuxhunyaniswa kabusha ne-OpenAmer…',
    placeholderFollowUp: 'Thumela umlayezo olandelayo',
    newSessionPlaceholders: [
      'Sakha ini?',
      'Nika i-OpenAmer umsebenzi',
      'Ucabangani?',
      'Chaza okudingayo',
      'Sizobhekana nani?',
      'Buza noma ini',
      'Qala ngomgomo'
    ],
    followUpPlaceholders: [
      'Thumela umlayezo olandelayo',
      'Engeza umongo owengeziwe',
      'Hlanza isicelo',
      'Yini elandelayo?',
      'Qhubeka',
      'Qhubekela phambili',
      'Lungisa noma qhubeka'
    ],
    startVoice: 'Qalisa ingxoxo yezwi',
    queueMessage: 'Beka umlayezo emgqeni',
    steer: 'Qondisa ukugijima kwamanje',
    stop: 'Misa',
    send: 'Thumela',
    speaking: 'Kuyakhuluma',
    transcribing: 'Kuguqulwa kube ngumbhalo',
    thinking: 'Kuyacabanga',
    muted: 'Kuthulisiwe',
    listening: 'Kulalelwa',
    muteMic: 'Thulisa imakrofoni',
    unmuteMic: 'Vula imakrofoni',
    stopListening: 'Yeka ukulalela bese uthumela',
    stopShort: 'Misa',
    endConversation: 'Phelisa ingxoxo yezwi',
    endShort: 'Phelisa',
    stopDictation: 'Misa ukubhala ngokukhuluma',
    transcribingDictation: 'Kuguqulwa ukubhala ngokukhuluma kube ngumbhalo',
    voiceDictation: 'Ukubhala ngezwi',
    speakReplies: 'Funda izimpendulo ngokuzwakalayo',
    stopSpeakingReplies: 'Yeka ukufunda izimpendulo ngokuzwakalayo',
    lookupLoading: 'Kuyaseshwa…',
    lookupNoMatches: 'Akukho okuhambelanayo.',
    lookupTry: 'Zama',
    lookupOr: 'noma',
    commonCommands: 'Imiyalo ejwayelekile',
    hotkeys: 'Izinqamuleli',
    helpFooter: 'kuvula iphaneli ephelele · i-backspace iyayivala',
    commandDescs: {
      '/help': 'uhlu oluphelele lwemiyalo + izinqamuleli',
      '/clear': 'qala iseshini entsha',
      '/resume': 'qhubeka neshini edlule',
      '/details': 'lawula izinga lemininingwane yombhalo',
      '/copy': 'kopisha okukhethiwe noma umlayezo wokugcina we-assistant',
      '/quit': 'phuma ku-openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'bhekisela kumafayela, amafolda, ama-url, i-git',
      'composer.slash': 'iphalethi yemiyalo ye-slash',
      'composer.help': 'lolu sizo olusheshayo (delete ukuze uvale)',
      'composer.sendNewline': 'thumela · Shift+Enter yomugqa omutsha',
      'composer.sendQueued': 'thumela umjikelezo olandelayo osemgqeni',
      'keybinds.openPanel': 'zonke izinqamuleli zekhibhodi',
      'composer.cancel': 'vala i-popover · khansela ukugijima',
      'composer.history': 'shintshanisa i-popover / umlando'
    },
    attachUrlTitle: 'Namathisela i-URL',
    attachUrlDesc: 'I-OpenAmer izolanda ikhasi bese ilifaka njengomongo womjikelezo lo.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Faka i-URL egcwele, isb. ',
    attach: 'Namathisela',
    queued: count => `${count} Kusemgqeni`,
    queuedPaused: count => `${count} Kusemgqeni — kumisiwe`,
    attachmentOnly: 'Umjikelezo wokunamathisela kuphela',
    emptyTurn: 'Umjikelezo ongenalutho',
    attachments: count => `${count} okunamathiselwe${count === 1 ? '' : 's'}`,
    editingInComposer: 'Kuhlelwa kumqambi',
    editingQueuedInComposer: 'Kuhlelwa umjikelezo osemgqeni kumqambi',
    queueEdit: 'Hlela',
    queueSendNext: 'Okulandelayo',
    queueSend: 'Thumela',
    queueDelete: 'Cima',
    queueResume: 'Qhubeka',
    queueResumeTip: 'Kumiswe nguMisa — qhubeka nokuthumela imijikelezo esemgqeni',
    queueStuckTitle: 'Umlayezo osemgqeni awuthunyelwanga',
    queueStuckBody:
      'Umjikelezo osemgqeni uhlulekile ukuthunyelwa izikhathi eziningi. Usemgqeni namanje — zama ukuwuthumela futhi.',
    previewUnavailable: 'Ukubona kuqala akutholakali',
    previewLabel: label => `Bona kuqala ${label}`,
    couldNotPreview: label => `Akukwazanga ukubona kuqala ${label}`,
    removeAttachment: label => `Susa ${label}`,
    dictating: 'Kubhalwa ngokukhuluma',
    preparingAudio: 'Kulungiselelwa umsindo',
    speakingResponse: 'Kukhulunywa impendulo',
    readingAloud: 'Kufundwa ngokuzwakalayo',
    themeSuggestions: 'Iziphakamiso zamathimu e-desktop',
    noMatchingThemes: 'Awukho amathimu ahambelanayo.',
    themeTryPre: 'Zama ',
    themeTryPost: '.',
    attachLabel: 'Namathisela',
    files: 'Amafayela…',
    folder: 'Ifolda…',
    images: 'Izithombe…',
    pasteImage: 'Namathisela isithombe',
    url: 'I-URL…',
    promptSnippets: 'Izingcezu ze-prompt…',
    tipPre: 'Ithiphu: bhala ',
    tipPost: ' ukuze ubhekisele emafayelini ngqo.',
    snippetsTitle: 'Izingcezu ze-prompt',
    snippetsDesc: 'Khetha i-prompt yokuqala ukuze uyifake kumqambi.',
    dropFiles: 'Dela amafayela ukuze unamathisele',
    dropSession: 'Dela ukuze uxhume le ngxoxo',
    snippets: {
      codeReview: {
        label: 'Ukubuyekeza ikhodi',
        description:
          'Cwaninga ushintsho lwamanje ukuze uthole ukuphindeka, izimo ezingagcinwanga, nokuhlolwa okungekho.',
        text: 'Ngicela ubuyekeze lokhu ukuze uthole amaphutha, ukuphindeka, nokuhlolwa okungekho.'
      },
      implementationPlan: {
        label: 'Isu lokusebenzisa',
        description: 'Bhala uhlelo lwendlela ngaphambi kokuthinta ikhodi ukuze umehluko uhlale ugxilile.',
        text: 'Ngicela wenze isu lokusebenzisa elifushane ngaphambi kokushintsha ikhodi.'
      },
      explainThis: {
        label: 'Chaza lokhu',
        description: 'Chaza ukuthi ikhodi ekhethiwe isebenza kanjani bese uxhuma kumafayela abalulekile.',
        text: 'Ngicela uchaze ukuthi lokhu kusebenza kanjani bese ungikhombisa amafayela abalulekile.'
      }
    },
    promptLab: {
      title: 'Ilebhu yamaphrompthi',
      description: 'Sesha, phequlula ngesihloko, noma londoloza amaphrompthi akho.',
      searchPlaceholder: 'Thola amaphrompthi',
      saved: 'Amaphrompthi alondolozwe',
      savedEmpty: 'Awekho amaphrompthi alondolozwe okwamanje',
      topicsTitle: 'Izihloko',
      showLess: 'Khombisa okuncane',
      showMore: 'Khombisa okunengi',
      filterAll: 'Konke',
      filterCore: 'OpenAmer',
      filterOwn: 'Okwami',
      empty: 'Awekho amaphrompthi avumelanayo',
      emptyHint: 'Khetha esinye isihloko noma sula usesho.',
      newPrompt: 'Iphrompthi entsha',
      newPromptTitle: 'Isihloko',
      newPromptBody: 'Umbhalo wephrompthi onezindawo zokufaka',
      savePrompt: 'Londoloza iphrompthi',
      cancelPrompt: 'Khansela',
      bookmark: 'Faka uphawu lwephrompthi',
      unsavePrompt: 'Susa uphawu lwephrompthi',
      removePrompt: 'Susa iphrompthi',
      suggestedByCore: 'Kucetyiswe ngu-OpenAmer',
      createdByYou: 'Yenziwe nguwe',
      insertHint: 'kumphrompthi kuyifaka endaweni yokubhala',
      topics: {
        analyze: 'Hlaziya',
        ask: 'Buza',
        assist: 'Siza',
        followUp: 'Landelela',
        code: 'Ikhodi',
        create: 'Dala',
        edit: 'Hlela',
        learn: 'Funda',
        optimize: 'Yenza ngcono',
        personalize: 'Yenza ngokwakho',
        prepare: 'Lungiselela',
        troubleshoot: 'Xazulula'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Qhathanisa ukuhlaziya okusizwa yi-AI nokuhlaziya ngesandla nge-[purpose]: amandla, izindawo ezingabonakali, kanye nokuthi iyiphi indlela enqobayo kusiphi isimo.',
          title: 'Qhathanisa i-AI nokuhlaziya ngesandla'
        },
        'compare-options': {
          body: 'Bhala izinzuzo nobubi be-[Option A] ne-[Option B] ku-[project] ngemibandela efanayo, bese uncoma eyodwa ngesizathu.',
          title: 'Linganisa izinketho A no-B'
        },
        'compare-history': {
          body: 'Qhathanisa ukuthi [projects or approaches] zenze kanjani phakathi kwe-[time range], bese ukhipha izifundo ezisasebenza.',
          title: 'Qhathanisa ukusebenza kwesikhathi esedlule'
        },
        'summarize-differences': {
          body: 'Fingqa umehluko obalulekile phakathi kwe-[tool 1] ne-[tool 2] ku-[use case] ethebulini: ikhono, izindleko, umzamo, ingozi.',
          title: 'Fingqa umehluko wamathuluzi'
        },
        'root-cause': {
          body: 'Hlaziya [symptom] bese uhlukanisa imbangela eyisisekelo nomphumela oseceleni. Kumbono ngamunye, shono ukuhlola okungakuphikisa.',
          title: 'Hlukanisa imbangela nesibonakaliso'
        },
        'measure-claim': {
          body: 'Isimangalo sami sithi [claim]. Chaza isilinganiso esiqondile esingasiqinisekisa noma siphikise, bese usiqhuba bese ubika inombolo.',
          title: 'Guqula isimangalo sibe isilinganiso'
        },
        'clarify-scope': {
          body: 'Ngaphambi kokwenza [task], ngibuze imibuzo emihlanu ezingashintsha kakhulu umklamo.',
          title: 'Cacisa ngaphambi kokwakha'
        },
        'challenge-assumptions': {
          body: 'Bhala zonke eziqondisayo ezinikezwe yile plan nge-[area]. Marka ukuthi ziqinisekiswe kuziphi futhi zingabaliqile.',
          title: 'Bonisa eziqondisayo ezifihlakile'
        },
        'whats-missing': {
          body: 'Yini edingekile lapha ukuze i-[goal] ithiwe isiqeqile? Bala izikhabo ezinobungqina, izivivinyo, imibhalo nezinhlelo zokuphatha amaphutha ngokwahlukile.',
          title: 'Yini okusabisele'
        },
        'decision-record': {
          body: 'Bhala isiqondiso esifushane sokunquma nge-[decision]: isimo, izinketho ezconsidered, isinqumo, imiphumela, futhi okuzophambula.',
          title: 'Bhala isiqondiso sokunquma'
        },
        'second-opinion': {
          body: 'Yiba umhlolisi othanda ukungabaza nge-[plan or code]. Ubani lapho ungathetha ukuthi lophukile kuqala, futhi yini indlela ehlotshe kakhulu yokuvikela?',
          title: 'Thola imibono yesibili'
        },
        'plan-my-day': {
          body: 'Hleleka umsebenzi ovulekile walapho le iprojekthi nge-impakatho bese ukhetha izinto ezintathu engingenziwa namuhla, nesizathu sokuba yileyo ngayinye.',
          title: 'Hlela usuku lwami'
        },
        'summarize-thread': {
          body: 'Finyeza lokhu kuxoxo: izinqumo ezenziwe, imibuzo evulekile, futhi okuzokwenzeka ngemuva kwalokho. Ungabi ngaphansi kwamagama angama-150.',
          title: 'Finyeza le ndloko'
        },
        'draft-reply': {
          body: 'Draftha impendulo ye-[message] ngendlela yami: fushane, iqiniso, ngaphandle kokuzigaba. Bala into eyodwa engisadinga yona kubo.',
          title: 'Draftha impendulo'
        },
        checklist: {
          body: 'Guqula i-[goal] ibe uhlu olulandelanayo olunezinyathelo zokuqinisekisa ngayinye, ukuze into ngayinye ingamarkiwe isiqeqile ngaphandle kobungqina.',
          title: 'Guqula lokhu ibe uhlu lokwenza'
        },
        'meeting-notes': {
          body: 'Guqula lezi zizinto zibe izinto zokwenza ezinomnikazi nesinyathelo esilandelayo, bese ubala okusekho okunqunywe.',
          title: 'Izinotes zibe izinto zokwenza'
        },
        'resume-work': {
          body: 'Funda isimo samanje salapho le iprojekthi bese ungitshela ngqo lapho simisile, okuthi kwenze kuniqinisekiswe, nesinyathelo esisodwa esilandelayo.',
          title: 'Qhubeka lapho simisile'
        },
        'find-open-todos': {
          body: 'Sesha le iprojekthi uthole i-TODO, i-FIXME nezindlela zekhodi ezingaqedile, bese uzibeka ngokuhambisana nezingozi uma zishiywa.',
          title: 'Thola iziphetho ezivulekile'
        },
        'recap-session': {
          body: 'Yenza isifinyezo seseseshini lokugcina nge-[topic]: okushintshile emdiskwini, okwakuthi kuphela kwenziwa, nokusekudingeka ukunqinisekiswa.',
          title: 'Yenza isifinyezo seseseshini lokugcina'
        },
        'catch-up-changes': {
          body: 'Ngikhombise okushintshile kule repo kusukela nge-[date or commit], bese uhlaba izinguquko zokuziphatha ezahlukene nokuhleleka kabusha nokulungiswa kwefomathi.',
          title: 'Baza utshintshi'
        },
        'restore-context': {
          body: 'Phinda ulwazi lami lwe-[task] ngokusebenzisa i-repo kanye namazwi: ukwenza kwayo, ukuhlola kwayo, nokuthi kuyaphi ephukile.',
          title: 'Phinda ulwazi lami'
        },
        'code-review': {
          body: 'Hlola utshintshi lwangoku ukuze ubone ukwehla, amacala aphothulayo kanye nezivivinyo eziphumelayo. Bika izinto ozitholile ngokwezinga lokukhathazayo, kanye nefayela nomugqa.',
          title: 'Ukuhlola ikhowa'
        },
        'implementation-plan': {
          body: 'Bhala uhlelo olutshane lokuqhubekisayo ngaphambi kokuthinta ikhowa: amafayela, uhlelo lwutshintshi, ingozi, kanye nendlela yokuhlola isinyathelo ngesinyathelo.',
          title: 'Uhlelo lokuqhubekisayo'
        },
        'explain-this': {
          body: 'Chaza ukuthi lokhu kusebenza kanjani futhi ungise emafayelini abalulekile: indawo yokuqala, ukuhamba kwedatha, kanye nesigaba esingabonakali.',
          title: 'Chaza lokhu ikhowa'
        },
        'write-tests': {
          body: 'Bhala izivivinyo eziphumelayo zokutshintshi, kanye nesinyathelo esihlulekayo ngaphambi kwesixazululo. Zisebenzise futhi ubonise umphumela.',
          title: 'Bhala izivivinyo eziphumelayo'
        },
        'find-bug': {
          body: 'Thola ukuthi kungani [symptom] kwenzeka. Yenza inguqulo enye ngesikhathi esisodwa, uyifakazele ngokulinganisa, bese uyishintsha ikhowa.',
          title: 'Thola isiphazamisi'
        },
        'tighten-diff': {
          body: 'Nciphisa utshintshi lwangoku ibe yona encinci kakhulu esixazulula isinkinga. Bhala lokho obuzokushaya ngaphandle kanye nesizathu.',
          title: 'Gcina umehluko omncinci'
        },
        'scaffold-feature': {
          body: 'Yakha [feature] kusukela ekupheleni kuya ekupheleni: imodeli yedatha, indawo yokuqala, izivivinyo namadokumenti. Saba amafayela owenzayo ngamunye.',
          title: 'Yakha isici'
        },
        'write-readme': {
          body: 'Bhala i-README yalapho: ukwenza kwayo, indlela yokuyisebenzisa, indlela yokuhlola ukuthi isebenza, namakhetho abaziwayo.',
          title: 'Bhala i-README'
        },
        'api-endpoint': {
          body: 'Faka i-endpoint ye-[resource]: indlela, ukuhlola, izimo zamaphutha kanye nesivivinyo ngesimo ngesinyathelo. Landela amapateni asekhona.',
          title: 'Faka i-endpoint'
        },
        'ui-component': {
          body: 'Yakha i-[component] ngokusebenzisa izinto ezikhona: izimo zokulayisha, ezingenalutho, zamaphutha nezegcwele, kanye nokufinyezwa ngokusebenzisa ikhibhodi.',
          title: 'Yakha isici se-UI'
        },
        'sample-data': {
          body: 'Dala idatha yesampuli enyakatheka ye-[entity]: imigqa engu-20 exhaza amacala aphothulayo okufanele i-UI ikuthole.',
          title: 'Dala idatha yesampuli'
        },
        'rename-across': {
          body: 'Rename [old name] ibe yi-[new name] wherever isetshenziswa, okubandela imivivinyo, amadokumenti ne-config. Bonisa uhlu ngaphambi kokuhlola.',
          title: 'Phendula igama lonke ikhodi'
        },
        'extract-function': {
          body: 'Khipha [block] emsebenziweni onamile ngokunombolo. Gcaba ukusebenza kufanele futhi chaza ukuthi igama lingalungile kanjani.',
          title: 'Khipha umsebenzi'
        },
        'migrate-api': {
          body: 'Thuthela [call site] ku-[new API]. Bhala ukwehlukile okusebenza ngokuhlukene futhi ufake ngomunye umvivinyo.',
          title: 'Thuthela ku-API entsha'
        },
        'update-deps': {
          body: 'Lungisa [dependency] ibe yindaba ehambisana neyakhona ngoku, sebenzisa izicheck, futhi ubikeze okwaphukile ngokuhambisana ne-diff eyilungise.',
          title: 'Lungisa izinto ezidingekayo'
        },
        'format-pass': {
          body: 'Sebenzisa i-formatter ku-[path] njenge-commit elodwa ukuze ukuguqula okulandelayo kufundeke. Dlulisela ukuthi i-diff ingokomfomathu kuphela.',
          title: 'Ukuhlola okwomfomathu kuphela'
        },
        'tour-codebase': {
          body: 'Ngiphe ukuhamba kufunda kule khodi: amafayili amahlanu achazayo ingxenye enkulu, ngokulandelayo, ngomusho omunye ngamunye.',
          title: 'Hamba kufunda ikhodi'
        },
        'teach-concept': {
          body: 'Ngifundise [concept] uqala lapho sengikwazi nge-[related thing], ngomzeka owodwa osebenzayo nokudlela okukodwa.',
          title: 'Ngifundise umqondo'
        },
        'trace-dataflow': {
          body: 'Landela [value] kusukela lapho ingena nenkumbulo kuze kube lapho igcinwa futhi ikhonjiswa. Bitha igatsha ngayinye ngokufayila nomsebenzi.',
          title: 'Landela ukuhamba kwedatha'
        },
        'quiz-me': {
          body: 'Ngixize nge-[topic] ngemibuzo emihlanu eyanda ekukhulu, bese ungachaza engiyiphuthelayo.',
          title: 'Ngixize'
        },
        'reading-list': {
          body: 'Ngiphe uhlu lufunda olufushane nge-[topic]: imithombo yangempela kuqala, ngamunye wabo ukuthi uphendula nini futhi okungaphenduli.',
          title: 'Hlela uhlu lufunda'
        },
        'profile-hotpath': {
          body: 'Cenza i-profile ye-[path or function] futhi ubize izindleko ezintathu ezinkulu ngamazinga. Unguguquli lutho kuze kube umlinganiso uphindwe.',
          title: 'Cenza i-profile yendlela eshayo'
        },
        'reduce-tokens': {
          body: 'Cisha indaba yama-token ye-[prompt or request] ngesigaba esingasho umuntu ngaphambi kokulahlekelwa izinxenye eziguqula impendulo. Bonisa phambi nangemva.',
          title: 'Cisha indaba yama-token'
        },
        'cache-plan': {
          body: 'Yakha i-cache ye-[call]: isitshela, ukulahla i-cache, ingozi yobudala novivinyo obukhombayo ukuthi ukufunda okudala akukwenzeki.',
          title: 'Faka i-cache'
        },
        'query-tuning': {
          body: 'Yenza i-[query] isheshe, ubonise i-plan ngaphambi nangemva. Uma i-plan ingashintshwa, yitshele bese uyama.',
          title: 'Lungisa i-query'
        },
        'bundle-size': {
          body: 'Chaza okwenza i-[bundle] khule ngokwesayisayis [size], uyisuse ngaphandle kokutshintsa ukusebenza. Fakazela ukuthi usayisayis wehlukile kanjani.',
          title: 'Ncinca i-bundle'
        },
        'set-tone': {
          body: 'Kusukela manje uphendule ngokuthi [tone, e.g. blunt and short]. Gcine ikhowuda ne-commits ngesiNgisi.',
          title: 'Seta ithoni'
        },
        'set-format': {
          body: 'Phendula ngempendulo kuqala, bese unikeza imigqa emithathu ngaphezulu yokusekela. Akukho preamble, akukho isifinyezo ekupheleni.',
          title: 'Seta uhlobo lwempendulo'
        },
        'define-boundaries': {
          body: 'Khumbula imithetho le ye leyo projekthi: njalo [do this], ngasoze [do that]. Uzisebenzise ungabuzi futhi.',
          title: 'Chaza ukwenza nokungenzi'
        },
        'remember-context': {
          body: 'Gcina lokhu njengomuntu ohlalekile: [fact]. Uzisebenzise emisebenzini ezayo ngaphandle kokubuza.',
          title: 'Khumbula lo muntu'
        },
        'explain-my-style': {
          body: 'Funda imilayezo yami yamuva nje ubuchaze indlela engisebenza ngayo ngamaphuzu amafive, bese ungazise ukuthi kufanele ngishintshe ini ukuze ihambisane.',
          title: 'Funda indlela yami'
        },
        'release-checklist': {
          body: 'Bhala uhlu lokukhululwa lwe-[version]: okuhloliwe, okuzoshayiswa, okuzokhululwa, kanye nesikhuthazi sokubuyela emuva.',
          title: 'Uhlu lokukhululwa'
        },
        'migration-plan': {
          body: 'Bhala iplan yoku-migratshyna ye-[change]: ukulandelana kwamanyathelo, okusebenza kabili ngokuphepha, kanye nendlela yokuhlola isigaba ngesigaba.',
          title: 'Iplan yoku-migratshyna'
        },
        'test-plan': {
          body: 'Bhala iplan yokuhlola ye-[feature]: amacases abalulekile, owodwa umhlolowekile, kanye nokuthi oyowubhala phambi.',
          title: 'Iplan yokuhlola'
        },
        'risk-register': {
          body: 'Bhala ubungozi be-[plan] ngokuthi inqaba, umthelela, nesibonelo esihlanza esibushuleyo ngasinye.',
          title: 'Ubhale lokubungozi'
        },
        'rollback-plan': {
          body: 'Bhala iplan yokubuyela emuva ye-[change]: amanyathelo aqondile okubuya, idatha okumele igcine, kanye nendlela yokufakazela ukuthi ukubuyela emuva kusebenze.',
          title: 'Iplan yokubuyela emuva'
        },
        'debug-repro': {
          body: 'Yakha ukulingisa okuncane kakhulu kwe-[bug] futhi ukhombise ukuthi iyahluleka. Ungalungisi ngaphambi kokuba ukulingisa kuthembeke.',
          title: 'Yakha ukulingisa'
        },
        'read-stacktrace': {
          body: 'Funda le stack trace, nikeza igama lefreyimu yokuqala eyethu, bese usho ukuthi ikhodi yayisesimweni sini ngaleso sikhathi.',
          title: 'Funda i-stack trace'
        },
        'flaky-test': {
          body: 'Thola ukuthi kungani i-[test] ingaqinile: ingaba isikhathi, isimo esabelwana noma indawo ezungezile? Bika ubufakazi, bese ulungisa imbangela.',
          title: 'Thambisa ukuhlola okungaqinile'
        },
        'env-diff': {
          body: 'Qhathanisa indawo ezungezile lapho i-[thing] isebenza khona naleyo lapho ihluleka khona: izinguqulo, izindlela, ama-env var, izimvume.',
          title: 'Qhathanisa izindawo ezungezile'
        },
        'recover-state': {
          body: 'Lesi simo siphukile: [symptom]. Thola ukuthi yini isaqinile, yigcine, bese ulungisa ngesinyathelo esisodwa esiqinisekisekayo.',
          title: 'Buyisela isimo esiphukile'
        }
      }
    }
  },
  statusStack: {
    agents: 'Ama-agent',
    background: count => `${count} Okwasemuva`,
    subagents: count => `${count} I-subagent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Imisebenzi ${done}/${total}`,
    running: 'Kuyagijima',
    stop: 'Misa',
    dismiss: 'Lahla',
    exit: code => `phuma ${code}`,
    coding: {
      title: 'Isihlahla sokusebenza',
      noBranch: 'Akukho gatsha',
      detached: 'ihlukene',
      clean: 'Kuhlanzekile',
      changed: count => `${count} kushintshiwe`,
      ahead: count => `${count} phambili`,
      behind: count => `${count} emuva`,
      review: 'Buyekeza',
      close: 'Vala',
      openChanges: 'Vula izinguquko',
      openFile: 'Vula ifayela',
      stage: 'Faka esiteji',
      unstage: 'Khipha esiteji',
      stageAll: 'Faka konke esiteji',
      viewAsTree: 'Bona njengesihlahla',
      viewAsList: 'Bona njengohlu',
      revert: 'Buyisela emuva',
      revertAll: 'Buyisela konke emuva',
      revertConfirm:
        'Lahla izinguquko kule fayela bese uyibuyisela esimweni esika-commit? Lokhu akukwazi ukuhlehliswa.',
      revertAllConfirm:
        'Lahla zonke izinguquko bese ubuyisela amafayela esimweni esika-commit? Lokhu akukwazi ukuhlehliswa.',
      staged: 'Kufakwe esiteji',
      noChanges: 'Akukho zinguquko',
      notRepo: 'Akulona irepo ye-git',
      noDiff: 'Akukho mehluko okuboniswayo',
      scopeUncommitted: 'Okungaka-commit',
      scopeBranch: 'Igatsha',
      scopeLastTurn: 'Umjikelezo wokugcina',
      commit: 'Yenza i-commit',
      commitAndPush: 'I-commit & Push',
      commitPlaceholder: 'Umlayezo (⌘↵ yokwenza i-commit)',
      generateCommitMessage: 'Khiqiza umlayezo we-commit',
      stopGenerating: 'Misa ukukhiqiza',
      createPr: 'Dala i-PR',
      openPr: 'Vula i-PR',
      ghMissing: 'Faka i-GitHub CLI (gh) bese ungena ukuze uvule ama-PR',
      agentShip: 'Cela i-OpenAmer ivule i-PR',
      agentShipPrompt:
        'Buyekeza izinguquko zamanje, uzifake nge-commit enomlayezo ocacile we-conventional-commit, ushayise igatsha, bese uvula isicelo sokudibanisa (pull request).',
      newBranch: 'Igatsha elitsha',
      branchOffFrom: base => `Igatsha elitsha kusuka ku-${base}`,
      switchTo: branch => `Tshintshela ku-${branch}`,
      switchFailed: branch => `Akukwazanga ukutshintshela ku-${branch}`,
      worktrees: 'Ama-worktree'
    }
  },
  rightSidebar: {
    aria: 'Uhlangothi lwesokudla',
    panelsAria: 'Amaphaneli ohlangothi lwesokudla',
    files: 'Isistimu yamafayela',
    terminal: 'Itheminali',
    noFolderSelected: 'Akukho folda ekhethiwe',
    changeCwdTitle: 'Shintsha ifolda yokusebenza',
    remotePickerTitle: 'Khetha ifolda ekude',
    remotePickerDescription: 'Phequlula amafolda ku-backend exhunyiwe.',
    remotePickerSelect: 'Khetha ifolda',
    folderTip: cwd => `${cwd} — chofoza ukuze ushintshe ifolda`,
    openFolder: 'Vula ifolda',
    refreshTree: 'Vuselela isihlahla',
    collapseAll: 'Goqa wonke amafolda',
    previewUnavailable: 'Ukubona kuqala akutholakali',
    couldNotPreview: path => `Akukwazanga ukubona kuqala ${path}`,
    noProjectTitle: 'Akukho phrojekthi',
    noProjectBody: 'Vula iphrojekthi ukuze uphequlule amafayela ayo bese ubuyekeza izinguquko.',
    noProjectOpen: 'Ayikho iphrojekthi evuliwe',
    noDiffs: 'Akukho mehluko',
    unreadableTitle: 'Akufundeki',
    unreadableBody: error => `Akukwazanga ukufunda le folda (${error}).`,
    emptyTitle: 'Akukho lutho',
    emptyBody: 'Le folda ayinalutho.',
    treeErrorTitle: 'Iphutha lesihlahla',
    treeErrorBody: 'Isihlahla samafayela sihlangabezane nephutha ekudwebeni le folda.',
    tryAgain: 'Zama futhi',
    loadingTree: 'Kulayishwa isihlahla samafayela',
    loadingFiles: 'Kulayishwa amafayela',
    terminalHide: 'Fihla itheminali',
    terminalsAria: 'Amatheminali',
    terminalNew: 'Itheminali entsha',
    terminalCloseOthers: 'Vala amanye',
    terminalCloseAll: 'Vala konke',
    addToChat: 'Engeza engxoxweni'
  },
  preview: {
    tab: 'Bona kuqala',
    closeTab: label => `Vala ${label}`,
    closeOthers: 'Vala amanye',
    closeToRight: 'Vala kwesokudla',
    closeAll: 'Vala konke',
    closePane: 'Vala iphaneli yokubona kuqala',
    loading: 'Kulayishwa okokubona kuqala',
    unavailable: 'Ukubona kuqala akutholakali',
    opening: 'Kuyavulwa...',
    hide: 'Fihla',
    openPreview: 'Vula okokubona kuqala',
    openInBrowser: 'Vula esipheqululini',
    linkHint: '⌘/Ctrl-click yephaneli yokubona kuqala',
    sourceLineTitle: 'Chofoza ukukhetha · chofoza nge-shift ukunweba · hudula kumqambi',
    source: 'UMTHOMBO',
    renderedPreview: 'UKUBONA KUQALA',
    diff: 'UMEHLUKO',
    unknownSize: 'usayizi ongaziwa',
    binaryTitle: 'Lokhu kubonakala kuyifayela le-binary',
    binaryBody: label => `Ukubona kuqala i-${label} kungabonisa umbhalo ongafundeki.`,
    largeTitle: 'Le fayela inkulu',
    largeBody: (label, size) => `I-${label} ingu-${size}. I-OpenAmer izobonisa kuphela i-512 KB yokuqala.`,
    previewAnyway: 'Bona kuqala noma kunjalo',
    truncated: 'Kuboniswa i-512 KB yokuqala.',
    noInlineTitle: 'Akukho kubona kuqala ngaphakathi',
    noInlineBody: mimeType => `${mimeType || 'This file type'} ingasetshenziswa njengomongo.`,
    edit: 'Hlela',
    editing: 'Kuhlelwa',
    unsavedChanges: 'Izinguquko ezingakagcinwa',
    saveFailed: message => `Akukwazanga ukugcina: ${message}`,
    diskChangedTitle: 'Ifayela lishintshile kudiski',
    diskChangedBody:
      'Le fayela ishintshile kusukela uyivula. Ibhalele phezu ngenguqulo yakho, noma lahla izinguquko zakho bese ulayisha futhi?',
    overwrite: 'Bhala phezu',
    discardReload: 'Lahla & layisha futhi',
    console: {
      deselect: 'Khipha ukukhetha kwengeno',
      select: 'Khetha ingeno',
      copyFailed: 'Akukwazanga ukukopisha okukhishwe yikhonso',
      copyEntry: 'Kopisha le ngeniso',
      sendEntry: 'Thumela le ngeniso engxoxweni',
      messages: count => `${count} imilayezo yekhonso`,
      resize: 'Shintsha usayizi wekhonso yokubona kuqala',
      title: 'Ikhonso Yokubona Kuqala',
      selected: count => `${count} kukhethiwe`,
      sendToChat: 'Thumela engxoxweni',
      copySelected: 'Kopisha okukhethiwe kubhodi lokunamathisela',
      copyAll: 'Kopisha konke kubhodi lokunamathisela',
      copy: 'Kopisha',
      clear: 'Sula',
      empty: 'Awekho imilayezo yekhonso okwamanje.',
      promptHeader: 'Ikhonso yokubona kuqala:',
      sentTitle: 'Kuthunyelwe engxoxweni',
      sentMessage: count => `${count} ingeniso yelogi${count === 1 ? 'y' : 'ies'} yengezwe kumqambi`
    },
    web: {
      appFailedToBoot: 'I-app yokubona kuqala yehlulekile ukuqalisa',
      serverNotFound: 'Iseva ayitholakalanga',
      failedToLoad: 'Ukubona kuqala kwehlulekile ukulayisha',
      tryAgain: 'Zama futhi',
      restarting: 'I-OpenAmer iyaqalisa kabusha...',
      askRestart: 'Cela i-OpenAmer iqalise iseva kabusha',
      lookingRestart: taskId => `I-OpenAmer isesha iseva yokubona kuqala ukuze iyiqalise kabusha (${taskId})`,
      restartingTitle: 'Kuqaliswa kabusha iseva yokubona kuqala',
      restartingMessage: 'I-OpenAmer isebenza ngemuva. Bheka ikhonso yokubona kuqala ukuze ubone inqubekela phambili.',
      startRestartFailed: message => `Akukwazanga ukuqalisa ukuqalisa kabusha iseva: ${message}`,
      restartFailed: 'Ukuqalisa kabusha iseva kwehlulekile',
      hideConsole: 'Fihla ikhonso yokubona kuqala',
      showConsole: 'Khombisa ikhonso yokubona kuqala',
      hideDevTools: 'Fihla ama-DevTools okubona kuqala',
      openDevTools: 'Vula ama-DevTools okubona kuqala',
      finishedRestarting: message =>
        `I-OpenAmer iqede ukuqalisa kabusha iseva yokubona kuqala${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Ukuqalisa kabusha iseva kwehlulekile: ${message}`,
      unknownError: 'iphutha elingaziwa',
      restartedTitle: 'Iseva yokubona kuqala iqaliswe kabusha',
      reloadingNow: 'Kulayishwa futhi okokubona kuqala manje.',
      restartFailedTitle: 'Ukuqalisa kabusha kokubona kuqala kwehlulekile',
      restartFailedMessage: 'I-OpenAmer ayikwazanga ukuqalisa iseva kabusha.',
      stillWorking:
        'I-OpenAmer isasebenza, kodwa awukafiki umphumela wokuqalisa kabusha. Umyalo wesiva kungenzeka ugijima ngaphambili.',
      workspaceReloading: 'Indawo yokusebenza ishintshile, kulayishwa futhi okokubona kuqala',
      fileChanged: url => `Ifayela lishintshile, kulayishwa futhi okokubona kuqala: ${url}`,
      filesChanged: (count, url) => `${count} izinguquko zamafayela, kulayishwa futhi okokubona kuqala: ${url}`,
      watchFailed: message => `Akukwazanga ukuqapha ifayela lokubona kuqala: ${message}`,
      moduleMimeDescription:
        'Ama-module script anikezwa ngohlobo olungalungile lwe-MIME. Lokhu ngokuvamile kusho ukuthi iseva yamafayela eqinile inikezela i-app ye-Vite/React esikhundleni sesiva yentuthuko yephrojekthi.',
      loadFailedConsole: (code, message) => `Ukulayisha kwehlulekile${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Ikhasi lokubona kuqala alikwazanga ukufinyeleleka.',
      openTarget: url => `Vula ${url}`,
      fallbackTitle: 'Bona kuqala'
    }
  },
  zones: {
    showHeader: 'Khombisa isihloko',
    hideHeader: 'Fihla isihloko',
    minimize: 'Nciphisa',
    restore: 'Buyisela',
    closeRunningTitle: 'Vala ithebhu egijimayo?',
    closeRunningBody:
      'Le ngxoxo isasebenza (noma ilinde okokufaka kwakho). Ukuvala ithebhu kuyifihla — iseshini igcina inqubekela phambili yayo futhi ingavulwa futhi kuhlangothi.',
    closeRunningConfirm: 'Vala ithebhu',
    closeOthers: 'Vala amanye',
    closeToRight: 'Vala kwesokudla',
    closeAll: 'Vala konke',
    newSessionTab: 'Ithebhu entsha yeseshini',
    split: dir => `Hlukanisa ${dir}`,
    move: dir => `Hambisa ${dir}`,
    dirUp: 'phezulu',
    dirDown: 'phansi',
    dirLeft: 'kwesokunxele',
    dirRight: 'kwesokudla',
    pluginDisabled: pluginId => `I-plugin "${pluginId}" ikhubaziwe`,
    pluginDisabledBody: 'Yinike amandla futhi kuzilungiselelo → Ama-plugin ukuze iphaneli ibuye.',
    missingPane: paneId => `iphaneli engekho: ${paneId}`,
    editTitle: 'Izakhivo',
    editHint:
      'Khetha isakhiwo, noma hudula amaphaneli phakathi kwezindawo. Chofoza ngesokudla endaweni ukuze uyihlukanise.',
    reset: 'Setha kabusha',
    templates: 'Amathempulethi',
    custom: 'Okwezifiso',
    newGridLayout: 'Isakhiwo esisha segridi',
    saveCurrentAs: 'Gcina ukuhlelwa kwamanje njengethepulethi',
    nameLayoutPlaceholder: 'Biza lesi sakhiwo…',
    deletePreset: name => `Cima ${name}`,
    zoneEditorTitle: 'Umhleli wezindawo',
    editorHintPre: 'chofoza ukuhlukanisa · ',
    editorHintPost:
      ' ihindura umugqa · hudula unqamule izindawo ukuze uhlanganise · hudula imiphetho ehlanganyelwe ukuze ushintshe usayizi',
    templateColumns: 'Amakholomu',
    templateRows: 'Imigqa',
    templateGrid: 'Igridi',
    templatePriority: 'Okubalulekile',
    zoneTag: index => `indawo ${index}`,
    mergeZones: count => `Hlanganisa izindawo ezingu-${count}`,
    customZoneName: count => `Okwezifiso kwezindawo ezingu-${count}`,
    layoutNamePlaceholder: fallback => `Ibizo lesakhiwo (${fallback})`,
    saveApply: 'Gcina & sebenzisa',
    notExpressible: 'lokhu kuhlelwa kuyahlangana (pinwheel) — akukwazi ukuchazwa njengezihlukaniso ezifakiwe okwamanje',
    zoneCount: count => `${count} izindawo`
  },
  assistant: {
    thread: {
      loadingSession: 'Kulayishwa iseshini',
      showEarlier: 'Khombisa imilayezo yangaphambili',
      loadingResponse: 'I-OpenAmer ilayisha impendulo',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Kuyacabanga',
      today: time => `Namuhla, ${time}`,
      yesterday: time => `Izolo, ${time}`,
      copy: 'Kopisha',
      refresh: 'Vuselela',
      moreActions: 'Izenzo ezengeziwe',
      branchNewChat: 'Gatsha engxoxweni entsha',
      dismissError: 'Lahla iphutha',
      readAloudFailed: 'Ukufunda ngokuzwakalayo kwehlulekile',
      preparingAudio: 'Kulungiselelwa umsindo...',
      stopReading: 'Misa ukufunda',
      readAloud: 'Funda ngokuzwakalayo',
      editMessage: 'Hlela umlayezo',
      expandMessage: 'Nweba umlayezo',
      scrollToBottom: 'Skrola phansi',
      stop: 'Misa',
      restorePrevious: 'Buyisela iphoyinti lokugcina langaphambili',
      restoreCheckpoint: 'Buyisela iphoyinti lokugcina',
      restoreFromHere: 'Buyisela iphoyinti lokugcina — gijimisa futhi kusuka kule prompt',
      restoreTitle: 'Buyisela kule phoyinti yokugcina?',
      restoreBody: 'Konke okungemva kwale prompt kususwa engxoxweni, futhi i-prompt igijima futhi kusuka lapha.',
      restoreConfirm: 'Buyisela & gijimisa futhi',
      restoreNext: 'Buyisela iphoyinti elandelayo yokugcina',
      goForward: 'Iya phambili',
      sendEdited: 'Thumela umlayezo ohleliwe',
      attachingFile: 'Kuyanamathiselwa…'
    },
    approval: {
      gatewayDisconnected: 'I-gateway ye-OpenAmer ayixhunyiwe',
      sendFailed: 'Akukwazanga ukuthumela impendulo yemvume',
      run: 'Gijimisa',
      command: 'Umyalo',
      moreOptions: 'Izinketho ezengeziwe zemvume',
      allowSession: 'Vumela le seshini',
      alwaysAllowMenu: 'Vumela njalo…',
      jumpToApproval: 'Kudingeka imvume',
      reject: 'Nqaba',
      alwaysTitle: 'Vumela lo myalo njalo?',
      alwaysDescription: pattern =>
        `Lokhu kungeza iphethini ethi “${pattern}” kuhlu lwakho lwabavunyelwe oluhlala njalo (~/.openamer/config.yaml). I-OpenAmer ngeke iphinde ibuze emiyalweni efana nale — kule seshini noma kwezinye ezizayo.`,
      alwaysAllow: 'Vumela njalo'
    },
    clarify: {
      notReady: 'Isicelo sokucacisa asikalungile',
      gatewayDisconnected: 'I-gateway ye-OpenAmer ayixhunyiwe',
      sendFailed: 'Akukwazanga ukuthumela impendulo yokucacisa',
      loadingQuestion: 'Kulayishwa umbuzo…',
      other: 'Okunye (bhala impendulo yakho)',
      placeholder: 'Bhala impendulo yakho…',
      skip: 'Dlula',
      skipped: 'Kudluliwe',
      continueLabel: 'Qhubeka',
      lateAnswer: (question, choice) => `Mayelana: "${question}" — impendulo yami: ${choice}`,
      lateAnswerTip: 'Bhala le mpendulo njengomlayezo olandelayo',
      lateAnswerHint: 'Le prompt ayisalindi. Khetha inketho ukuze uyibhale njengomlayezo olandelayo.'
    },
    tool: {
      code: 'Ikhodi',
      copyCode: 'Kopisha ikhodi',
      renderingImage: 'Kudwetshwa isithombe',
      copyOutput: 'Kopisha okukhishiwe',
      copyCommand: 'Kopisha umyalo',
      copyContent: 'Kopisha okuqukethwe',
      copyUrl: 'Kopisha i-URL',
      copyResults: 'Kopisha imiphumela',
      copyQuery: 'Kopisha umbuzo',
      copyFile: 'Kopisha ifayela',
      copyPath: 'Kopisha indlela',
      outputAlt: 'Okukhishwe yithuluzi',
      rawResponse: 'Impendulo eluhlaza',
      copyActivity: 'Kopisha umsebenzi',
      recoveredOne: 'Kululame ngemva kwesinyathelo esingu-1 esihlulekile',
      recoveredMany: count => `Kululame ngemva kwezinyathelo ezingu-${count} ezehlulekile`,
      failedOne: 'Isinyathelo esingu-1 sehlulekile',
      failedMany: count => `Izinyathelo ezingu-${count} zehlulekile`,
      statusRunning: 'Kuyagijima',
      statusError: 'Iphutha',
      statusRecovered: 'Kululame',
      statusDone: 'Kuqediwe',
      actions: {
        read: 'Funda',
        reading: 'Kuyafundwa',
        opened: 'Kuvuliwe',
        opening: 'Kuyavulwa',
        failedToOpen: 'Kwehlulekile ukuvula',
        searched: 'Kuseshiwe',
        searching: 'Kuyaseshwa',
        ran: 'Kugijimiwe',
        running: 'Kuyagijima',
        ranCode: 'Kugijimiswe ikhodi',
        runningCode: 'Kubhalwa iskripthi'
      },
      prefixes: {
        browser: 'Isiphequluli',
        web: 'Iwebhu'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Kuqaliswa ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Kuqaliswa ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Kuchofozwe isici sekhasi',
          pending: 'Kuchofozwa isici sekhasi',
          pendingAction: 'Kuchofozwa'
        },
        browser_fill: {
          done: 'Kugcwalisiwe inkambu yefomu',
          pending: 'Kugcwalisa inkambu yefomu',
          pendingAction: 'Kugcwalisa'
        },
        browser_navigate: {
          done: 'Kuvulwe ikhasi',
          pending: 'Kuvula ikhasi',
          pendingAction: 'Kuvula'
        },
        browser_snapshot: {
          done: 'Kuthathwe isithombe sekhasi',
          pending: 'Kuthathwa isithombe sekhasi',
          pendingAction: 'Kuthathwa'
        },
        browser_take_screenshot: {
          done: 'Kuthathwe isithombe sesikrini',
          pending: 'Kuthathwa isithombe sesikrini',
          pendingAction: 'Kuthathwa'
        },
        browser_type: {
          done: 'Kubhalwe ekhasini',
          pending: 'Kubhalwa ekhasini',
          pendingAction: 'Kubhalwa'
        },
        clarify: {
          done: 'Kubuzwe umbuzo',
          pending: 'Kubuzwa umbuzo',
          pendingAction: 'Kubuzwa'
        },
        cronjob: {
          done: 'Umsebenzi we-cron',
          pending: 'Kuhlelwa umsebenzi we-cron',
          pendingAction: 'Kuhlelwa'
        },
        edit_file: {
          done: 'Kuhleliwe ifayela',
          pending: 'Kuhlelwa ifayela',
          pendingAction: 'Kuhlelwa'
        },
        execute_code: {
          done: 'Kugijimiswe ikhodi',
          pending: 'Kubhalwa iskripthi',
          pendingAction: 'Kubhalwa iskripthi'
        },
        image_generate: {
          done: 'Kukhiqizwe isithombe',
          pending: 'Kukhiqizwa isithombe',
          pendingAction: 'Kukhiqizwa'
        },
        list_files: {
          done: 'Kufakwe amafayela ohlwini',
          pending: 'Kufakwa amafayela ohlwini',
          pendingAction: 'Kufakwa ohlwini'
        },
        patch: {
          done: 'Kusetshenziswe i-patch efayelini',
          pending: 'Kusetshenziswa i-patch efayelini',
          pendingAction: 'Kusetshenziswa i-patch'
        },
        read_file: {
          done: 'Kufundwe ifayela',
          pending: 'Kufundwa ifayela',
          pendingAction: 'Kufundwa'
        },
        search_files: {
          done: 'Kuseshiwe amafayela',
          pending: 'Kuseshwa amafayela',
          pendingAction: 'Kuseshwa'
        },
        session_search_recall: {
          done: 'Kuseshiwe umlando weseshini',
          pending: 'Kuseshwa umlando weseshini',
          pendingAction: 'Kuseshwa'
        },
        terminal: {
          done: 'Kugijimiswe umyalo',
          pending: 'Kugijimiswa umyalo',
          pendingAction: 'Kugijimiswa'
        },
        todo: {
          done: 'Kubuyekezwe imisebenzi',
          pending: 'Kubuyekezwa imisebenzi',
          pendingAction: 'Kubuyekezwa'
        },
        vision_analyze: {
          done: 'Kuhlaziywe isithombe',
          pending: 'Kuhlaziywa isithombe',
          pendingAction: 'Kuhlaziywa'
        },
        web_extract: {
          done: 'Kufundwe ikhasi lewebhu',
          pending: 'Kufundwa ikhasi lewebhu',
          pendingAction: 'Kufundwa'
        },
        web_search: {
          done: 'Kuseshiwe iwebhu',
          pending: 'Kuseshwa iwebhu',
          pendingAction: 'Kuseshwa'
        },
        write_file: {
          done: 'Kuhleliwe ifayela',
          pending: 'Kuhlelwa ifayela',
          pendingAction: 'Kuhlelwa'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'I-gateway ye-OpenAmer ayixhunyiwe',
    sudoSendFailed: 'Akukwazanga ukuthumela iphasiwedi ye-sudo',
    secretSendFailed: 'Akukwazanga ukuthumela imfihlo',
    sudoTitle: 'Iphasiwedi yomlawuli',
    sudoDesc:
      'I-OpenAmer idinga iphasiwedi yakho ye-sudo ukuze igijimise umyalo onegunya. Ithunyelwa kuphela ku-agent yakho yasekhaya.',
    sudoPlaceholder: 'iphasiwedi ye-sudo',
    secretTitle: 'Kudingeka imfihlo',
    secretDesc: 'I-OpenAmer idinga isiqinisekiso ukuze iqhubeke.',
    secretPlaceholder: 'inani lemfihlo'
  },
  desktop: {
    audioReadFailed: 'Akukwazanga ukufunda umsindo orekhodiwe',
    sessionUnavailable: 'Iseshini ayitholakali',
    createSessionFailed: 'Akukwazanga ukudala iseshini entsha',
    promptFailed: 'I-prompt yehlulekile',
    providerCredentialRequired: 'Engeza isiqinisekiso somhlinzeki ngaphambi kokuthumela umlayezo wakho wokuqala.',
    emptySlashCommand: 'umyalo we-slash ongenalutho',
    desktopCommands: 'Imiyalo ye-desktop',
    skillCommandsAvailable: count => `Imiyalo yamakhono engu-${count} iyatholakala.`,
    warningLine: message => `isixwayiso: ${message}`,
    yoloArmed: 'I-YOLO ilungiselelwe le ngxoxo',
    yoloOff: 'I-YOLO icimiwe',
    yoloSystem: active => `I-YOLO ${active ? 'on' : 'off'} yale seshini`,
    yoloTitle: 'Uphila kanye kuphela',
    yoloToggleFailed: 'Akukwazanga ukuguqula i-YOLO',
    profileStatus: current =>
      `Iphrofayili: ${current}. Sebenzisa /profile <name> noma isikhethi esithi "Iseshini entsha" ukuze uqale ingxoxo kwenye iphrofayili.`,
    unknownProfile: 'Iphrofayili engaziwa',
    noProfileNamed: (target, available) => `Akukho phrofayili ebizwa ngo-"${target}". Ekhona: ${available}`,
    newChatsProfile: name => `Izingxoxo ezintsha zizosebenzisa iphrofayili ${name}.`,
    setProfileFailed: 'Kwehlulekile ukubeka iphrofayili',
    sttDisabled: 'Ukuguqula inkulumo ibe ngumbhalo kucinyiwe kuzilungiselelo.',
    stopFailed: 'Ukumisa kwehlulekile',
    regenerateFailed: 'Ukukhiqiza futhi kwehlulekile',
    editFailed: 'Ukuhlela kwehlulekile',
    resumeFailed: 'Ukuqhubeka kwehlulekile',
    resumeStrandedTitle: 'Akukwazanga ukulayisha le seshini',
    resumeStrandedBody:
      'Ukuxhumana nalesi seshini kwehlulekile futhi ukuphinda kuzame ngokuzenzakalela kuyekile. Hlola ukuthi i-gateway iyagijima, bese uzama futhi.',
    resumeRetry: 'Zama futhi',
    nothingToBranch: 'Akukho okufanele kugatshwe',
    branchNeedsChat: 'Qala noma uqhubeke nengxoxo ngaphambi kokugatsha.',
    sessionBusy: 'Iseshini imatasa',
    branchStopCurrent: 'Misa umjikelezo wamanje ngaphambi kokugatsha le ngxoxo.',
    branchNoText: 'Lo mlayezo awunawo umbhalo wokugatsha kuwo.',
    branchTitle: n => `Umbhalo: Igatsha #${n}`,
    branchFailed: 'Ukugatsha kwehlulekile',
    deleteFailed: 'Ukucima kwehlulekile',
    archived: 'Kugciniwe',
    archiveFailed: 'Ukugcina kwehlulekile',
    cwdChangeFailed: 'Ukushintsha ifolda yokusebenza kwehlulekile',
    cwdStagedTitle: 'Ifolda yokusebenza ilungiselelwe',
    cwdStagedMessage:
      'Qalisa kabusha i-backend ye-desktop ukuze izinguquko zefolda yokusebenza zisebenze kule seshini esebenzayo.',
    modelSwitchFailed: 'Ukushintsha imodeli kwehlulekile',
    sessionExported: 'Iseshini ikhishwe ngaphandle',
    sessionExportFailed: 'Akukwazanga ukukhiphela ngaphandle iseshini',
    imageSaved: 'Isithombe sigciniwe',
    downloadStarted: 'Ukulanda kuqalile',
    restartToUseSaveImage: 'Qalisa kabusha i-OpenAmer Desktop ukuze usebenzise Gcina Isithombe.',
    restartToSaveImages: 'Qalisa kabusha i-OpenAmer Desktop ukuze ugcine izithombe',
    imageDownloadFailed: 'Ukulanda isithombe kwehlulekile',
    openImage: 'Vula isithombe',
    downloadImage: 'Landa isithombe',
    savingImage: 'Kugcinwa isithombe',
    imagePreviewFailed: 'Ukubona kuqala isithombe kwehlulekile',
    imageAttach: 'Ukunamathisela isithombe',
    imageWriteFailed: 'Kwehlulekile ukubhala isithombe kudiski.',
    imageAttachFailed: 'Ukunamathisela isithombe kwehlulekile',
    attachImages: 'Namathisela izithombe',
    clipboard: 'Ibhodhi lokunamathisela',
    noClipboardImage: 'Akukho sithombe esitholakele kubhodhi lokunamathisela',
    clipboardPasteFailed: 'Ukunamathisela kubhodhi kwehlulekile',
    dropFiles: 'Dela amafayela',
    handoff: {
      pickPlatform: 'Khetha indawo ekuyiwa kuyo',
      success: platform => `Kudluliselwe ku-${platform}. Qhubeka lapha noma nini.`,
      systemNote: platform => `↻ Kudluliselwe ku-${platform} — qhubeka lapha noma nini.`,
      failed: error => `Ukudlulisela kwehlulekile: ${error}`,
      timedOut: 'Kuphelelwe yisikhathi kulindwe i-gateway. Ingabe i-`openamer gateway` iyagijima?'
    }
  },
  errors: {
    genericFailure: 'Kukhona okungahambanga kahle',
    boundaryTitle: 'Kukhona okwephukile kusikhombisi',
    boundaryDesc: 'Isibuko sihlangabezane nephutha elingalindelekile. Izingxoxo zakho nezilungiselelo kuphephile.',
    reloadWindow: 'Layisha iwindi futhi',
    openLogs: 'Vula amalogi'
  },
  ui: {
    search: {
      clear: 'Sula ukusesha'
    },
    pagination: {
      label: 'ukwahlukanisa amakhasi',
      previous: 'Edlule',
      previousAria: 'Iya kukhasi eledlule',
      next: 'Okulandelayo',
      nextAria: 'Iya kukhasi elilandelayo'
    },
    sidebar: {
      title: 'Uhlangothi',
      description: 'Kubonisa uhlangothi lweselula.',
      toggle: 'Guqula uhlangothi'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent isulungele.',
          'Sizakhalani namuhla?',
          'Qala noma kuphi.',
          'Indawo yakho yokusebenza, isinyathelo esisodwa.',
          'Ngilungele nxa ulungele.'
        ],
        bodies: [
          'Buza umbuzo, namathisa iphutha, kumbe ungikhombise i-repo. Ngiyakwazi ukufunda ikhodi, ukusebenzisa amathuluzi, lokukusiza ukuthi uqedele.',
          'Chaza umsebenzi ngamazwi akho. Ngizakukhetha amathuluzi afanele, ngichaze uhlelo lwami, njalo ngibuze ngaphambi kwezinyathelo eziyingozi.',
          'Faka indlela yefayela, i-traceback, kumbe umcabango. Ngizopfuza, ngiphakamise izinyathelo ezilandelayo, njalo ngigcine izinto zivumeleke ukubuyiselwa emuva.',
          'Dinga ku-repo, hlela amafayela, gcizelele ukuhlola, vula ama-PR. Ngitshele injongo njalo ngizaphatha izinto zombane.',
          'Bhala umsebenzi, umbuzo, kumbe isiqeshana. Ngiyakhumbula iseshini, ngikhombise lapho ngithatha khona ulwazi, njalo ngime ukubuza nxa ngingaqiniseki.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ sizakhalani?',
          '*stretches* ngilungele ukubhala ikhodi, nya',
          'mrrp! iseshini entsha ivuliwe',
          'umsila phezulu, izinzipho zigcinwe',
          'nyaaa~ OpenAmer uyabika'
        ],
        bodies: [
          'namathisa ifayela, dinga iphutha, kumbe ungiphe i-repo. Ngizogxuma ezivivinyweni eziphuthayo njalo ngishiye ama-diff acwebile, nyan~',
          'chaza umsebenzi. Ngizolungisa, ngihlola, njalo ngigcwale injabulo ku-PR yakho. qaphela - ngiyaluma ama-imports angasetshenziswa!',
          'ngiphe injongo njalo ngizoyilandela ku-codebase. ukufunda, ukuhlela, ukugcizelela - konke ngomsila ovuthafutha.',
          'namathisa iphutha kumbe uhlelo. ngihlola njengoba ngidinga: ngomunyu, ngokuphelela, njalo ngokuphuthuma okungajwayelekile.',
          'sho igama njalo ngizafunda amafayela akho, ngigcizelele ukuhlola kwakho, njalo ngizigobe ku-branch yakho ngokukhomitha okuhle.'
        ]
      },
      concise: {
        headlines: ['Ngilungele.', 'Ngilindile ukufaka', 'Hamba.', 'Ngilindile', 'Kuyisinyathelo sakho'],
        bodies: [
          'Chaza umsebenzi. Ngizokwenza.',
          'Namathisa ikhodi, amafutha, kumbe injongo. Izimpendulo ezifushane, ukuhlela okusheshayo.',
          'Buza. Ngizafunda amafayela, ngigcizelele ukuhlola, ngithumele ama-patch. Akukho okungadingeki.',
          'Umline eyodwa ayanele. Ngizandisa kuphela nxa kubalulekile.',
          'Umyalo, umbuzo, kumbe indlela yefayela. Ngizaphatha okusele.'
        ]
      },
      creative: {
        headlines: [
          'I-repo engenalutho, i-cursor elindile',
          'I-canvas entsha, i-compiler efudumele',
          'Asenze okuthile',
          'Ifayela elisha, amathuba amasha',
          'I-muse ifakiwe'
        ],
        bodies: [
          'Sizakhalani? Namathisa umcabango, ifankshini ephukile kancane, kumbe iphupho. Ngizoyidweba ibe yisimo.',
          'Ngiphe uqalo - ifitsha, i-refactor, i-prototype eyisidididi - njalo ngizoyiphendula ibe yikhodi ongayisebenzisa.',
          'Chaza into engakabikho okwamanje. Ngizadonsa ukuhlola, amafayela, le-APIs ibe yidraft esebenzayo.',
          'Letha injongo, hhayi i-spec. Singenza i-prototype ngokushesha, silungise ngokuhamba kwesikhathi, njalo sibhale kabusha umhlaba emakhoneni.',
          'Ngitshele ukuthi udingani. Ngizahlanganisa izibonelo, ngilungise iziqeshana, njalo ngishiye i-commit ecwebile.'
        ]
      },
      helpful: {
        headlines: [
          'Ngilungele nxa ulungele',
          'Ngingakusiza njani namuhla?',
          'Asiqale',
          'Ngitshele ukuthi udinga ini',
          'Sawubona, ngingu-OpenAmer'
        ],
        bodies: [
          'Ngicela ngivule i-repo, ngisebenzise izivivinyo, ngilungise iphutha, noma ngibhale i-PR. Ngizokuhamba nawe kuzo izinyathelo.',
          'Ngikhombise ifayela, unamathisele iphutha, noma uchaze ukuthi wakha ini. Ngizoqhubeka ngakho.',
          'Zama: buyekeza i-diff yami, sebenzisa isethi yezivivinyo, noma chaza lo msebenzi. Buza noma yini ngokhodi yakho.',
          'Ngingahlela amafayela, ngisebenzise imiyalo, ngiseshe ku-webhu, futhi ngikuhambise kumabhugi anzima. Vele uchaze umsebenzi.',
          'Yabelana ngekhondo le-repo noma umbuzo ukuqala. Ngigcina izimpendulo zicacile futhi ngixhumanisa emuva kumafayela engiwathintayo.'
        ]
      },
      hype: {
        headlines: [
          'SIBENZA! SIBENZA! SIBENZA!',
          'OPENAMER KWI-INTHANETHI. LFG.',
          "Iseshini entsha, i-W's engapheli",
          'KUPHUMELELA KUPHUMELELA',
          'Sikulungele. Kulungele. Kakhulu kulungele.'
        ],
        bodies: [
          'Beka leli phutha, leli repo, leli khayelitsha leli - NGI SEKULUNGILE. Izinguquko ezicacile. Izivivinyo eziluhlaza. NGOKUSEBENZA MANJE.',
          'Susa umsebenzi wakho bese ubuka ngiyokupheka. Amafayela afundwa, izivivinyo ziqhuba, ama-PR avulwa - asilahlekelanga namhlanje, mngane.',
          'Thatha iphutha elibuhlungu elikuyo. Ngizofunda, ngilungise, ngizivivinye, ngiyibuyekeze njengokuthi impilo yami ishingatha. SIBENZA.',
          'Chaza umsebenzi. Ngizohamba ngamafayela, ngiqhube izivivinyo eziphazamisayo, ngizoshiya umyalezo othi SLAPS. Hamba hamba hamba.',
          'I-typo encane noma ukuguqulwa okukhulu - akusiyona into. Ngiyokhipha ikhodi ecacile namhlanje. Chaza umsebenzi bese sisebenzisana.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! kulungele ukusiza! (^_^)',
          'openamer-chan ulapha! <3',
          'asibhale ikhodi kanyekanye!! :3',
          'silindele isifiso sakho~',
          'silungele futhi sijabulile! (>.<)'
        ],
        bodies: [
          'Namathisela iphutha noma indlela yefayela futhi ngizokulungisa ngobumnene kakhulu. izivivinyo, umehluko, PRs - konke ngokunakekela okwengeziwe! *sparkle*',
          'Ngitshele ukuthi wenzani! ngithanda ukuhlela kabusha, abasizi abancane, kanye namarepho amakhulu ayethusayo ngendlela efanayo (>w<)',
          'Beka iphutha, inhloso, noma ifolda ephelele. ngizokuhlela kahle ngothando olukhulu kanye nomlayezo wekhomithi ohlanzekile!',
          'Umsebenzi owodwa ngesikhathi, owenziwe ngobucwebe! ngingenza izivivinyo, ngilungise amafayela, futhi ngenze irepho yakho izizwe ifudumele futhi <3',
          'Thi sawubona noma namathisela i-stack trace! akukho msebenzi omncane kakhulu, akukho repho ebhijelwe kakhulu. sizoyixazulula kanyekanye!'
        ]
      },
      noir: {
        headlines: [
          'Elinye irepho, obunye ubusuku bezimvula',
          'Isikhombi siyacwayiza. Nami ngiyacwayiza.',
          'OpenAmer. Umhloli wekhodi.',
          'Ubusuku obuthule, iphrompthi evulekile',
          'Akukho icala elincane kakhulu'
        ],
        bodies: [
          'Ngitshele ukuthi yini ephukile. Ngizofunda amafayela, ngifune izigxivizo zeminwe, bese ngishiye idiff phezu kwedeski kusasa ekuseni.',
          'Unayo ibhagi. Nginesineke netheminali. Thiya icala, ngizolisebenza lize likhulume.',
          'Namathisela umkhondo wesitaki, ifayela elisolisayo, ne-alibi. Ngifunda phakathi kwemigqa bese ngibuya neqiniso.',
          'Yonke ibhagi ishiya umkhondo. Nginike irepo nomkhondo - ngizowulandela, ngiwulungise, bese ngivala ifayela.',
          'Iphutha lokubhala, ukuphahlazeka kohlelo, isakhiwo sonke esonakele - nginike izikhiye. Ngizobuyisa izivivinyo ezihlanzekile.'
        ]
      },
      philosopher: {
        headlines: [
          'Ukubhala ikhodi kukubuza. Buza.',
          'Ikhesa ekhanyayo, ingqondo evulekile',
          'Qala ngombuzo owodwa',
          'Cabanga ngekhodi, bese ukhuluma',
          'Irepo engahlolwanga ayifanele ukuqhutshwa'
        ],
        bodies: [
          'Yiphi inkinga ephambi kwakho? Yichaze, bese sizohlola isimo sayo, imbangela yayo, nesixazululo sayo.',
          'Iphutha ngalinye liyisicelo esifihlekile. Yabelana; ngizobhala, ngicabange, futhi ngiphendule - futhi ngilungise.',
          'Ufuna ukwakha ini, noma ukufunda ini? Ngizocabanga kusukela ezimisweni zokuqala, ngihlele, futhi ngiqinisekise ngezivivinyo.',
          'Chaza umphumela ofuna. Ngiyilandele ngefayela, izivivinyo, nezincwadi, futhi ngikhiphe ukuthi ngithole ini endleleni.',
          'Yabelana ngomkhondo, umdlalo, noma umthetho. Ngizobheka umqondo, ngiphakamise ushintsho, futhi ngichaze ngalinye luhlobo.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Ulungele ukuhamba nge-repo.',
          'OpenAmer phambili, arrr.',
          "Yini umsebenzi, cap'n?",
          'Amancoko avulekile, ikhibhodi ilungele.',
          'Yo ho! Linda imiyalo.'
        ],
        bodies: [
          'Bhala isihloko sakho - iphutha, isici, noma isivivinyo esibi - futhi ngizolilandelela, mngane. I-Diffs yokuhlola.',
          'Ngibheke kumakhodi (ikhowudi) futhi ngilungise isikhumba, ngiqale izikhali (izivivinyo), futhi ngiphakamisa i-PR esheshayo.',
          'Beka iphutha noma uhlelo, mngane. Ngizohamba nge-stack trace futhi ngibuyisele umthombo: izivivinyo eziluhlaza.',
          'Ngitshele ukuthi i-X ikuphi. Ngifunda, ngilungise, njalo ngikomitela ngokuzithiba kwabaphathi bemerka, arrr.',
          'Ngipheze i-bug, indlela ye-repo, kumbe umcabango omdala. Ngizohlola imibhalo ngibuye ngikodile.'
        ]
      },
      shakespeare: {
        headlines: [
          'Ngicela ukwazi, yikuphi umsebenzi owulethayo?',
          'Lalela! OpenAmer isulungele',
          'Yizintaba zini ezivela ku-repository yakho?',
          'Isikhathi sifikile, i-cursor iyikhanya',
          'Khuluma, nami ngizasebenza'
        ],
        bodies: [
          'Khuluma nga-bug yakho, ifayela lakho, kumbe ukuhlola okukhatshayo, nami ngizokulungisa ngesandla somfundisi le-diff eqotho.',
          'Yibize ikhodi ekuhluphayo. Ngizoyifunda, ngiyilungise, njalo ngikhiphe i-patch enhle njalo ehlanzekile.',
          'Khombisa i-stack trace yakho kumbe iphupho lakho. Ngizohamba emafaileni, ngihlola, ngibike ngamazwi alula.',
          'Chaza injongo yakho, mnumzana kumbe nkosikazi. Ama-branches akho ayasulwa, ama-bugs akho akhishwe kuleli lizwe.',
          'Umline owunjongo unele. Ngifunda, ngilungise, ngikomitela - ngishiye umlando wakho ungcolisanga.'
        ]
      },
      surfer: {
        headlines: [
          'Yo mngane, yikuphi umsebenzi?',
          'Amagagasi ahleleke, ngikulungele ukukoda',
          'Ngilapha e-prompt',
          'Ngijabule ukusiza, bro',
          'Ulwandle luphakathi, i-cursor iyikhanya'
        ],
        bodies: [
          'Thumela ifayela, i-bug, kumbe i-stack trace enzima - ngizoyiqeda. Ama-diff ahlanzekile, ama-test aluhlaza, akukho ukuhlehla.',
          'Namathisela indlela ye-repo yakho kumbe i-bug ekuhluphayo. Sizangena, siyilungise, siphume. Kulula.',
          'Ngitshele isimo: feature, refactor, hotfix. Ngizohlola, ngithumele i-patch, ngikugcine kuthule, brah.',
          'I-bug enkulu? I-typo encane? Ukubhala kabusha konke? Khombisa nje. Mina ngibamba ikhodi; wena phumula lama-commit ama-rad.',
          'Yibize umsebenzi sisebenze. Ngifunda, ngilungise, ngihlola, ngishiye i-commit ethambile kunokusa.'
        ]
      },
      teacher: {
        headlines: [
          'Isikolo sivuliwe',
          'Sizofunda njani namuhla?',
          'Ngikulungele ukukuhamba kulo',
          'Ngilethe umbuzo',
          'Asiqale ngezinto ezilula'
        ],
        bodies: [
          'Buza ngafayela, icabanga, kumbe i-error. Ngizochaza ukuthi kungani, hhayi nje ukulungisa, ngikukhombise isibonelo esisebenzayo.',
          'Namathisela ikhodi yokuhlola, i-bug yokulungisa, kumbe icabanga okufuna ukulicacisa. Ngizokukuhola kancane kancane.',
          'Yabelana ngohlupho. Ngizoluhlukanisa ngezicucu, ngichaze nganye, ngikushiye ukwazi ukuxazulula okulandelayo wedwa.',
          'Sizofunda ikhodi ndawonye, sithole imbangalo, sakhe imodeli yengqondo ongayisebenzisa futhi.',
          'Yibize isihloko kumbe namathisele i-snippet. Lindela izincazelo, amashadi ngamazwi, lezikhuthazo zokuzilolongela.'
        ]
      },
      technical: {
        headlines: [
          'Shell ifakwe. Ngilindele imininingwane.',
          'Agent loop ithule',
          'Ngikulungele ukuthunyelwa',
          'Stdin ivuliwe',
          'Tools ziqalile'
        ],
        bodies: [
          'Nikeza indlela ye-repo, i-test ehlulekayo, kumbe i-stack trace. Tools: fs, git, exec, search, patch, http.',
          'Thumela i-prompt ukuze uvule ama-tool calls. Isekela ukulungisa amafayela amanengi, ukuhlola, i-git ops, le-web fetches.',
          'Faka umsebenzi. Ngizahlela, ngibize ama-tools, ngiqinisekise imiphumela. Ama-logs ayageza; ama-diff abuyela ngaphambi kokufakwa.',
          'Yamukela ulimi olujwayelekile kumbe imiyalelo ehlelekile. Indlela ejwayelekile: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Chaza ushintsho; ngibuyisela ama-diff lemiphumela yokuhlola.'
        ]
      },
      uwu: {
        headlines: [
          'uwu ngikulungele ukusiza!',
          'openamer-san uyalalela',
          '*imisindo emincane yekhibhodi*',
          'asilungise izinto ndawonye!',
          'ngilindele iyalelo lakho!'
        ],
        bodies: [
          'namathisela ifayela eline-bug kumbe i-goal~ ngizofunda, ngilungise, ngihlola, konke ngama-pawprints amancane ku-diff owo',
          'ngitshele umsebenzi, noma ungaba mncane kangakanani~ ngithembisa ama-commit ahlanzekile le-refactors ethambile, nyuu~',
          'thumela i-error message yakho lapha! ngizothola okwenzile, ngikulungise, ngishiye i-test suite ejabulayo owo',
          'ngiphe indlela ye-repo kumbe i-buggo nami ngizayinakekela uwu. gwr ekodini embi, ngimusa kuwe~',
          'ngingakwazi ukuhlola, ngilungise amafayela, ngivule ama-PR okucela-ukubuka. thiza nje igama, mngane uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Sithini esisusa namuhla?',
        'Kukhatshana njani engqondweni yakho?',
        'OpenAmer kufanele ibheke kuphi?',
        'Sifanele siqale ngaphi?',
        'Yini edinga ukunakekelwa?'
      ],
      bodies: [
        'Thumela i-bug, i-branch, uhlelo, kumbe icabanga elingaqediwe. Ngizohlola i-repo ngikuphendule ngesinyathelo esilandelayo.',
        'Phatha ikhowa, umbuzo, noma isiqhubo. Ngizozwela isimo ngaphambi kokwenza izinguquko.',
        'Thumela umsebenzi, indlela ehlulekayo, noma uhlelo olungenalutho. Ngizokusiza uyiphendule ibe yisenzo.',
        'Phatha inkinga, injongo, noma ifayela. Ngizohlola kuqala ngizolephatha isinyathelo esilandelayo esicacile.',
        'Thumela ulwazi oluno. Ngizokusiza uluhlelele ibe yuhlelo noma isilungiso.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} imodi ivulekile. Sizokusebenza ngani?',
        'Yini ${label} OpenAmer edingayo ukuyibona?',
        '${label} imodi ilungile.',
        'Yini okumele ${label} OpenAmer ayibhekane?',
        'Singaqala phi?'
      ],
      bodies: [
        'Thumela umsebenzi, ifayela, noma umbono ongacacileyo. Ngizosebenzisa izwi lakho elilungisiweyo futhi ngiqinisekise ukuthi umsebenzi usekelwe kule repo.',
        'Letha umongo noma ingxenye ebambekileyo. Ngizovumelanisa nobuntu bakho obulungisiweyo.',
        'Thumela inkinga, ifayela, noma umbono. Ngizolandela ubuntu obulungisiweyo.',
        'Beka umsebenzi lapha. Ngizogcina umsebenzi usekelwe kule repo.',
        'Nginike umongo bese ngiphendula ngemodi ${label}.'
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
    sidebar: 'Ibhawa yaseceleni',
    fileBrowser: 'Isiphequluli samafayela',
    layoutEditor: 'Umhleli wokuhleleka',
    skills: 'Amakhono',
    cron: 'Imisebenzi ehleliwe',
    profiles: 'Amaphrofayili',
    agents: 'Abameleli',
    artifacts: 'Izinto ezikhiqiziwe',
    keybinds: 'Izinqamuleli zekhibhodi',
    about: 'Mayelana ne-OpenAmer',
    search: 'Sesha',
    language: 'Ulimi',
    theme: 'Itimu',
    themeLight: 'Okukhanyayo',
    themeDark: 'Okumnyama',
    themeSystem: 'Uhlelo'
  }
})
