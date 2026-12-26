import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// kr — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const kr = defineLocale({
  settings: {
    providers: {
      disconnectInTerminal: "Bude (yana gudu umarnin bayan da a na'ura)",
      removedTitle: 'Akaunt an bude',
      noProviderKeys: 'Babu key na API na mai ba.',
      searchKeys: 'Nemi mai…',
      noKeysMatch: 'Babun mai da ya bi nemaninka.',
      localEndpoint: {
        title: "Gari / endpoint na al'ada",
        description:
          'Sanya OpenAmer a kan wani endpoint da ya dace da OpenAI (Zyphra, vLLM, llama.cpp, Ollama, da sauransu).'
      },
      loading: 'Ana dauke mai...',
      connectAccount: 'Account birni',
      haveApiKey: 'API key kuma yin?',
      intro: 'Subscription-ge birni yin — API key copy yinwa yi. OpenAmer browser birni-ge ka yin, app-ge na.',
      connected: 'Birni',
      collapse: 'Dumbura',
      connectAnother: 'Provider birni',
      otherProviders: 'Providers kuma',
      disconnect: 'Kura',
      removeConfirm: provider => `${provider}eul( reul) jegeohalkkayo?`,
      removeExternalGeneric: provider => `${provider}eun(neun) jache CLIeseo gwallidoemnida. Geugoseseo jegeohaseyo.`,
      removeKeyManaged: provider => `${provider}eun(neun) API kiro seoljeongdoeeotseumnida. API kieseo jegeohaseyo.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} yeongyeoreul haejehalkkayo? Teomineoreseo "${command}"eul(reul) silhaenghae injeong jeongboreul jiumnida.`,
      removeTerminalRunning: provider => `Teomineoreseo ${provider} yeongyeol haeje silhaeng jung…`,
      removedMessage: provider => `${provider} jegeo wallyo.`,
      failedRemove: provider => `${provider}eul(reul) jegeohal su eopseumnida.`
    },
    sessions: {
      loading: 'Ana dauke zamani an tara…',
      archivedTitle: 'Zamani an tara',
      emptyArchivedTitle: 'Babun da aka tara',
      emptyArchivedDesc: 'Tara chat don ɓoye shi a nan.',
      unarchive: 'Soke dariya',
      deletePermanently: 'Soke dawwaqi',
      restored: 'An koma da shi',
      autoArchiveTitle: 'Tara tsoayay chats da kowane',
      autoArchiveDesc:
        'Ka tara chats da ba ka taɓa da shi na dogon lokaci. Chat da aka manne ba a tara ba, kuma babu abin da ake delete — chat an tara kawai yana cewa nan.',
      autoArchiveDaysLabel: 'Tara bayan',
      autoArchiveDaysUnit: 'days na jimawa ba a yi amfani',
      autoArchiveFailed: 'Ba a iya sabunta tara tsoayay chats ba',
      defaultDirTitle: 'Directory na aikin gari',
      defaultDirDesc:
        'Zamani sabo yana farawa a wannan folda sai idan ka zaɓi wata. Ka bar shi babu kowane don amfani da directory na gida.',
      change: 'Canza',
      choose: 'Zaɓi',
      clear: 'Tanta',
      notSet: 'Ba a saita ba',
      failedLoad: 'Ba a iya lade zamani an tara ba',
      unarchiveFailed: 'Soke dariya ya gaza',
      deleteFailed: 'Delete ya gaza',
      updateDirFailed: 'Ba a iya sabunta directory na gari ba',
      clearDirFailed: 'Ba a iya tanta directory na gari ba',
      archivedIntro:
        'Chat an tara ba a gani ba a gefen ba, amma duk sauyayin suke. Ctrl/⌘-click a kan chat a gefen ba don tara shi.',
      defaultDirUpdated: 'Directory na aikin gari an sabunta — fara sabo chat (Ctrl/⌘+N) don ya fita',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}"eul(reul) yeongguh i sakjehalkkayo? I jag eobeun doedollil su eopseumnida.`,
      defaultsTo: label => `Gibon-gapseun ${label}imnida.`
    },
    toolsets: {
      loadingConfig: 'Ana lade saiti',
      savedTitle: 'Tabbaci an adana',
      removedTitle: 'Tabbaci an bude',
      set: 'Sanya',
      notSet: 'Ba a saita ba',
      selectedTitle: 'An zaɓi mai',
      failedLoad: 'Ba a iya lade saitin kayan aiki ba',
      terminalBackend: {
        needsSetupHint: 'Awo backend adə kənan səlaməgin — amrwa fəltəna har setup kələgin.',
        sectionTitle: 'Yini kura',
        loading: 'Yini kura kura…',
        failedLoad: 'Bara kura kura kura.',
        ready: 'Bura',
        needsSetup: 'Kàrà yàwà',
        unavailable: 'Bàlàwù',
        inUse: 'À kàrà',
        selectedTitle: 'Bàkèndò yàwà',
        selectedMessage: backend =>
          `Teomineol myeongnyeong silhaeng bangsik: ${backend}. Sae sesyeone jeogyongdoemnida.`,
        failedSelect: backend => `${backend} seontaek silpae`
      },
      savedMessage: key => `${key} eopdeiteu doem.`,
      removedMessage: key => `${key} sakje doem.`,
      failedSave: key => `${key} jeojang silpae`,
      failedRemove: key => `${key} sakje silpae`,
      failedReveal: key => `${key} wichi yeolgi silpae`,
      removeConfirm: key => `.enveseo ${key}eul sakjehalkkayo?`,
      selectedMessage: provider => `${provider} hwalseonghwa doem.`,
      failedSelect: provider => `${provider} seontaek silpae`,
      noProviderOptions: 'Kàlam ùmà mahala mongu kàlà — bàrè kù, yìyà na gàna kàrà.',
      noProviders: 'Mongu mahala kàlà na kàlam ùmà gàna.',
      ready: 'Yìyà',
      needsSignIn: 'Kòyì kàlà',
      needsSetup: 'Kàrà kàlà',
      openamerIncluded: 'Kallà na OpenAmer kàlàmà — kòyì zuwa OpenAmer Babbar à yìyà.',
      openamerAuthNeededTitle: 'Kòyì zuwa OpenAmer Babbar',
      openamerAuthNeededMessage: provider =>
        `${provider} jeojang doem. OpenAmer Portal-e rogeuinhaeya hwalseonghwadoemnida.`,
      openamerAuthSignIn: 'Kòyì',
      openamerAuthDoneTitle: 'OpenAmer Babbar tárà',
      openamerAuthDoneMessage: 'Kàlàmà ùmà gàna yìyà.',
      openamerAuthFailed: 'OpenAmer Babbar kòyì bà kàlà.',
      noApiKeyRequired: 'API mùtù mahala kàlà.',
      postSetupHint: step =>
        `I baegendeuraneun han beonui seolchiga piryohamnida (${step}). I keompyuteoeseo silhaengdoemyeo, myeot bun geollil su itseumnida.`,
      postSetupInstalledHint: 'Kàrà kàlà. Kàrà tárà kura kù bàlà kùrù.',
      postSetupRun: 'Tárà kàrà',
      postSetupRerun: 'Kàrà tárà kàrà',
      postSetupInstalled: 'Yiwa',
      postSetupRunning: 'Yimta…',
      postSetupStarting: 'Tumbu…',
      postSetupCompleteTitle: 'Kura yiwa',
      postSetupCompleteMessage: step => `${step} seolchi doem.`,
      postSetupErrorTitle: 'Kura yiwa, wuni yiwa',
      postSetupErrorMessage: step => `${step} rogeureul hwaginhaseyo.`,
      postSetupFailed: step => `${step} seolchi silpae`,
      webSearchActive: backend => `Geomsaek: ${backend}`,
      webExtractActive: backend => `Chuchul: ${backend}`,
      webCapabilityUnset: 'Bara',
      webUseForSearch: 'Kuma da kure',
      webUseForExtract: 'Kuma da kura',
      webUsedForSearch: 'Kure kura',
      webUsedForExtract: 'Kura kura',
      webCapabilitySelectedMessage: (provider, capability) => `${provider}: ije wep ${capability} cheori.`,
      failedSelectCapability: provider => `${provider} seoljeong silpae`,
      loadingModels: 'Kura modelu kure...',
      modelSectionTitle: 'Modelu',
      modelCount: count => `${count} misal${count === 1 ? '' : 's'}`,
      modelInUse: 'Kuma',
      modelDefault: 'Kura',
      modelInactiveHint: 'Kura kura na a kura kura, kura modelu na.',
      modelSelectedTitle: 'Modelu kura',
      modelSelectedMessage: model => `${model}: sae sesyeone jeogyongdoemnida.`,
      failedSelectModel: model => `${model} seontaek silpae`
    },
    closeSettings: 'Rufe saɗa',
    exportConfig: 'Fasarmaji daɗa',
    importConfig: 'Ƙaɗi daɗa',
    resetToDefaults: 'Komawa daɗa tsohon',
    resetConfirm: 'Komawa duk saɗa zuwa tsohon OpenAmer?',
    exportFailed: 'Fasarmaji ya gaza',
    resetFailed: 'Komawa ya gaza',
    nav: {
      providers: 'Mai bayanawa',
      providerAccounts: 'Konto',
      providerApiKeys: 'Maɗuɗa API',
      providerCustomEndpoints: "Ɗaɗa al'aɗa",
      gateway: 'Kofa',
      apiKeys: 'Maɗuɗa & maɗuɗa',
      keybinds: 'Gudawa tilo',
      keysTools: 'Maɗuɗa',
      keysSettings: 'Saɗa',
      archivedChats: 'Hade tAri',
      about: 'Tali',
      billing: 'Biyan kuɗi',
      notifications: 'Sanar kowane',
      plugins: 'Maɗuɗa',
      mcp: 'MCP',
      groups: {
        chat: 'Sawal & jawabwa',
        connect: 'Shiga & kələciwa',
        behavior: 'Hali',
        surface: 'Gənyi',
        system: 'Tsari'
      },
      appearanceViews: {
        display: 'Nəmbu',
        language: 'Təlam',
        pet: 'Dəgə',
        theme: 'Sura'
      },
      modelViews: {
        main: 'Model babba',
        fallback: 'Modelwa na ajiya',
        auxiliary: 'Modelwa na taimako',
        subagents: 'Kənanan wakilai',
        moa: 'Cakudu na wakilai'
      }
    },
    plugins: {
      title: 'Maɗuɗa tebe',
      blurb:
        'Ƙar Extensions shigar wannan app — tare da build, ko a ƙawo su zuwa babban maɗuɗa tebe (including ones OpenAmer writes). Ɗaɗawa yana saɓo unload plugin kuma yana tsaye bayan restart.',
      openFolder: 'Kai babban maɗuɗa',
      rescan: 'Sake duba',
      reveal: 'Nuna a cikin mai sar kai',
      enable: 'Kunnawa',
      disable: 'Ɗaɗawa',
      failed: 'ya gaza',
      count: n => `${n} seolchi wallyo`,
      empty: 'Desktop plugins yi kan ba.',
      kinds: {
        bundled: 'yide',
        disk: 'disk na',
        runtime: 'waktin aiki'
      },
      manage: 'Saiting agent plugins'
    },
    gateway: {
      signIn: 'Shiga',
      signOut: 'Futu',
      authTitle: 'Tabbatarwa',
      authSignedInPassword: 'Gateway a yi amfani da sunna mai amfani da sirri. An shiga; zaman na sabunta kai tsaye.',
      authSignedInOauth: 'Gateway a yi amfani da OAuth. An shiga; zaman na sabunta kai tsaye.',
      authNeedsPassword: 'Gateway a yi amfani da sunna mai amfani da sirri. Shiga don ba da izini ga OpenAmer Desktop.',
      tokenTitle: 'Token zaman',
      tokenDesc:
        'Token zaman dashboard da ake amfani da shi don shiga REST da WebSocket. Bar fanko don a riƙe token da aka sebe.',
      savedToken: 'An sebe',
      pasteSessionToken: 'Manna token zaman',
      testRemote: 'Gwada remote',
      saveForRestart: 'Sebu don sake farawa ta gaba',
      saveAndReconnect: 'Sebu kuma sake haɗi',
      diagnostics: 'Bincike',
      diagnosticsDesc: 'Nuna `desktop.log` a manajan fayil ɗinka — yana da amfani idan gateway ya kasa farawa.',
      openLogs: 'Buɗe log',
      incompleteTitle: 'Remote gateway bai cika ba',
      incompleteSignIn: 'Shigar da remote URL kuma shiga kafin canzawa zuwa remote.',
      incompleteToken: 'Shigar da remote URL da token zaman kafin canzawa zuwa remote.',
      incompleteSignInTest: 'Shigar da remote URL kuma shiga kafin gwadawa.',
      incompleteTokenTest: 'Shigar da remote URL da token zaman kafin gwadawa.',
      enterUrlFirst: 'Shigar da remote URL da farko.',
      restartingTitle: 'Haɗin gateway yana sake farawa',
      savedTitle: 'An sebe saitunan gateway',
      restartingMessage: 'OpenAmer Desktop zai sake haɗi da saitunan da aka sebe — shell zai kasance a buɗe.',
      savedMessage: 'An sebe don sake farawa ta gaba.',
      reachableTitle: 'Ana iya isa remote gateway',
      signedOutTitle: 'An fita',
      signedOutMessage: 'An share zaman remote gateway.',
      failedLoad: 'Saitunan gateway sun kasa lodawa',
      signInFailed: 'Shiga ya kasa',
      signOutFailed: 'Futu ya kasa',
      testFailed: 'Gwajin remote gateway ya kasa',
      applyFailed: 'Ba a iya amfani da saitunan gateway ba',
      saveFailed: 'Ba a iya sebe saitunan gateway ba',
      sshTitle: 'Haɗa ta SSH',
      sshDesc:
        'Ana ƙaddamar da OpenAmer a remote ta SSH kuma ana tunnel zuwa wannan app — babu abin da za ka fara ko fallasa kanka. Yana buƙatar shiga SSH da maɓalli mai aiki zuwa host.',
      sshTrustHint:
        'An amince da kuma pin maɓallin host na farko da aka gabatar; canje-canje na gaba suna kasa a rufe.',
      sshHostTitle: 'Mai masauki',
      sshHostDesc: 'user@host, ko laƙabin Host daga ~/.ssh/config.',
      envOverrideDesc: 'Kǝltǝ OPENAMER_DESKTOP_REMOTE_URL nǝ OPENAMER_DESKTOP_REMOTE_TOKEN amurtǝ tanzim sǝwoye kǝla.',
      modeTitle: 'Ittisal hanya',
      localTitle: 'Mahalli bawaba',
      localDesc: 'Cǝktǝ sirri OpenAmer khalfi localhost ro. Nda asali ndǝ, ba intanet sa.',
      inheritTitle: 'Amurtǝ asali bawaba',
      inheritDesc: 'Kǝltǝ badal profil ndǝre, amurtǝ asali ittisal.',
      remoteTitle: "Ba'id bawaba",
      remoteDesc: "Dǝptǝ tebur kwal ndǝ ba'id OpenAmer khalfi ro.",
      remoteAuthHint: 'Mustadif bawaba amurtǝ OAuth walla ism shiga da sirri; mustadif nafsihi amurtǝ alamar jalsa.',
      cloudDesc: 'Dukhul OpenAmer Cloud fǝl, ikhtiyar wakilai hisab wu ro — URL kǝlǝ.',
      cloudSignIn: 'Dukhul OpenAmer Cloud',
      cloudSignedIn: 'Dukhul OpenAmer Cloud',
      cloudNeedsSignIn: 'Dukhul OpenAmer Cloud nǝ kashf wakilai hisab wu ro.',
      cloudSignedInDesc: 'Wu dukhul. Ikhtiyar wakil kǝla; jalsa tajdid kai.',
      cloudAgentsTitle: 'Wakilai wu',
      cloudOrgPickerTitle: 'Ikhtiyar munazzama',
      cloudOrgSelect: 'Ikhtiyar',
      cloudOrgChange: 'Taghyir munazzama',
      cloudLoadingAgents: 'Tahmil wakilai wu…',
      cloudNoAgents: {
        before: 'Ba wakilai hisab ndǝ ro. Insha fǝl',
        linkText: 'OpenAmer bawaba',
        after: ', nǝ tajdid.'
      },
      cloudRefresh: 'Tajdid',
      cloudConnect: 'Ittisal',
      cloudConnecting: 'Yattasil…',
      cloudDiscoverFailed: 'Lam yumkin tahmil wakilai OpenAmer Cloud wu',
      cloudConnectFailed: 'Lam yumkin ittisal wakil ndǝ ro',
      cloudSignInFailed: 'Dukhul OpenAmer Cloud fashal',
      cloudSignedOutTitle: 'Khuruj OpenAmer Cloud',
      cloudSignedOutMessage: 'Tanzif jalsa OpenAmer Cloud.',
      cloudConnectedTitle: 'Muttasil',
      cloudConnectedPill: 'Muttasil',
      cloudAgentProvisioning: 'Tajhiz…',
      remoteUrlTitle: "Ba'id URL",
      remoteUrlDesc: "Asas URL ba'id lawha khalfi. Badail masar mad'um, misal /openamer.",
      probing: 'Fahs hanyar tahqiq bawaba ndǝ…',
      probeError: 'Ba wusul bawaba ndǝ ro. Fahs URL — tariqat tahqiq zuhur siro sa.',
      signedIn: 'Dukhul',
      loading: "Gateway kurna shari'a yi...",
      unavailableTitle: "Gateway kurna shari'a man a yi",
      unavailableDesc: "Desktop IPC bridge kurna shari'a man a yi.",
      title: 'Gateway kurna',
      envOverride: 'env kura',
      intro:
        'OpenAmer Desktop kurna kurna local gateway yi kurna default. Remote gateway yi wa a yi app kurna zuwa kurna OpenAmer backend kurna zuwa machine kurna oda kurna trusted proxy kurna. Kura profile kurna kurna zuwa yi kurna kurna remote host.',
      appliesTo: 'A yi zuwa',
      allProfiles: 'Profile kurna',
      defaultConnection: 'Kurna kurna profile kurna man a kura env kurna kurna.',
      profileConnection: profile =>
        `Haɗin da ake amfani da shi kawai idan “${profile}” shine profilin na aiki. Zaɓi Amfani da gefen asali don cire wata.`,
      envOverrideTitle: "Kurna shari'a desktop session kurna yi.",
      cloudTitle: 'OpenAmer Kallo',
      cloudSignInTitle: 'OpenAmer Kallo',
      cloudOrgRole: role => `Mataba: ${role}`,
      cloudConnectedTo: name => `An haɗa da ${name}.`,
      cloudStatusLabel: status => `Sangtae: ${status}`,
      signInWith: provider => `Saba na ${provider}`,
      authNeedsOauth: provider =>
        `Wannan gefen yana amfani da OAuth. Shiga da ${provider} don ba wannan bangaren tebur izini.`,
      existingToken: value => `Tokin da yake ${value}`,
      connectedTo: (baseUrl, version) => `An haɗa da ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshHostPick: 'Host a wuni…',
      sshHostPickTitle: 'Kure',
      sshHostPickDesc: 'Host alias a ~/.ssh/config, ko Custom a yin wannan.',
      sshHostCustom: 'Custom (a yin a hankali)…',
      sshUserTitle: 'Muntu',
      sshUserDesc: 'Kura = ~/.ssh/config ko muntu yau ka.',
      sshUserPlaceholder: 'a ~/.ssh/config',
      sshPortTitle: 'Babbar',
      sshPortDesc: 'Kura = 22 ko port a ~/.ssh/config.',
      sshKeyTitle: 'Kotu identity',
      sshKeyDesc: 'Path key private. Kura = ssh-agent ko ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Path OpenAmer (a yawan)',
      sshOpenAmerPathDesc: 'Path birni openamer binary a birni. Kura = a gaisuwa.',
      sshOpenAmerPathPlaceholder: 'a gaisuwa',
      sshTestConnection: 'Kare SSH',
      sshConnect: 'Tsare',
      sshButtonsHint: 'Kare yin a yau. Tsare a tsare yau.',
      sshReachable: (host, platform) => `A iya isa: ${host} (${platform}) — an samu OpenAmer`,
      sshIncompleteHost: 'A yin host SSH a yawan tsare.',
      sshErrUnreachable: 'Ba a yi tsare zuwa host wannan a SSH. Kare host, port, kuma network ka.',
      sshErrAuth:
        'Halshi SSH ba a yi. Yi key ka a ssh-agent (ssh-add) ko yi IdentityFile a ~/.ssh/config — OpenAmer a yi ssh ba a yi interactively.',
      sshErrHostKey: 'Host key bàrrá kàlàwà. Ínà háwkà kàlàwà, kàlà tàr ssh-keygen -R <host> kàlàwà kàlàwà.',
      sshErrNotInstalled:
        'OpenAmer kàlàwà mání kàlàwà. Kàlàwà ínà (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) bàrrá kàlàwà OpenAmer bàrrá.',
      sshErrPlatform: 'Kàlàwà mání kàlàwà. OpenAmer Desktop SSH kàlàwà Linux, macOS, kàlàwà Windows kàlàwà.',
      sshErrTimeout: 'SSH kàlàwà kàlàwà. Host kàlàwà mání kàlàwà kàlàwà kàlàwà.',
      sshErrUpdateRequired: 'OpenAmer bàrrá kàlàwà kàlàwà kàlàwà kàlàwà Desktop SSH.',
      sshErrUnknown: 'SSH kàlàwà kàlàwà.'
    },
    mcp: {
      reloadedMessage: 'Sabo kayan aiki tsari su yi aiki a sabo fara.',
      reloadFailed: 'MCP sabta ba nasara',
      savedTitle: 'An ajiye MCP server',
      newServer: 'Sabo server',
      reload: 'Sabta MCP',
      reloading: 'Sabtana...',
      emptyTitle: 'MCP server ba',
      emptyDesc: 'Ɗeb stdio walla HTTP server ka bayyana kayan aikin MCP.',
      disabled: 'Kashe',
      editServer: 'Gyara server',
      name: 'Səm',
      remove: 'Cire',
      saveServer: 'Ajiye server',
      test: 'Gwada haɗi',
      testing: 'Gwadana...',
      testFailed: 'Haɗi ba nasara',
      tabServers: 'Serverwa',
      tabCatalog: 'Katalog',
      catalogLoading: 'Lodana katalog MCP...',
      catalogLoadFailed: 'Katalog MCP ba lodin nasara',
      catalogEmpty: 'Babu katalog shigarwa.',
      catalogInstalled: 'An shigar',
      catalogEnabled: 'Kunna',
      catalogNeedsInstall: 'Bukatar gini',
      catalogInstall: 'Shigar',
      catalogInstalling: 'Shigana...',
      catalogEnvRequired: 'Cika darajojin da ake bukata kafin shigar.',
      statusConnecting: 'Haɗana…',
      statusNeedsAuth: 'Bukatar tabbaci',
      statusError: 'Kuskure',
      statusOff: 'Kashe',
      allServers: 'Serverwa duka',
      authenticatedTitle: 'An tabbatar',
      waitingForBrowser: 'Ana jiran browser…',
      authenticate: 'Tabbatar',
      unsavedConnect: 'Ba ajiye — ajiye mcp.json ka haɗi',
      noOutput: 'Babu fitowa tukuna.',
      loading: 'MCP kàlàwà kàlàwà kàlàwà...',
      failedLoad: 'MCP kàlàwà kàlàwà kàlàwà kàlàwà',
      nameRequiredTitle: 'Kàlà kàlàwà',
      nameRequiredMessage: 'Ínà MCP kàlà kàlàwà kàlàwà kàlàm.',
      objectRequired: 'Kàlà kàlàwà kàlàwà JSON kàlàwà kàlàwà.',
      invalidJson: 'Mání kàlàwà MCP JSON',
      saveFailed: 'Kàlàwà kàlàwà',
      removeFailed: 'Kàlàwà kàlàwà',
      gatewayUnavailableTitle: 'Kàlà mání kàlàwà',
      gatewayUnavailableMessage: 'Kàlàwà kàlà kàlàwà kàlàwà MCP.',
      reloadedTitle: 'MCP kàlàmà kàlàwà',
      savedMessage: name => `${name}: MCP dasi rodeu hu jeogyongdoem.`,
      serverJson: 'Serba JSON',
      testOk: count => `Yeongyeoldoem — ${count}gae dogu${count === 1 ? '' : 's'} sayong ganeung`,
      enableServer: name => `Sait ${name}`,
      disableServer: name => `Futa ${name}`,
      serverEnabled: name => `${name} hwalseonghwadoem — sae sesyeone jeogyongdoem.`,
      serverDisabled: name => `${name} bihwalseonghwadoem — sae sesyeone jeogyongdoem.`,
      toggleFailed: name => `An kasa canza ${name}`,
      catalogInstallStarted: name => `Anka shigar da ${name}... zai aiki a sabon zaure idan an gama.`,
      catalogInstallFailed: name => `An kasa shigar da ${name}`,
      catalogEnvPrompt: name => `${name}: injeung jeongbo pilyo`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} hwalseonghwadoem`,
      authenticatedMessage: (server, count) => `${server}: dogu ${count}gae`,
      enableTool: tool => `${tool} hwalseonghwa`,
      disableTool: tool => `${tool} bihwalseonghwa`
    },
    model: {
      loading: 'Ana lodin tsarin model...',
      appliesDesc: 'Yana aiki a sabo zama. Yi amfani da model picker a composer ka musanya chat mai aiki.',
      provider: 'Mai amba',
      model: 'Kiyar',
      applying: 'Yaɗa...',
      defaultsLabel: 'Kiyar',
      reasoning: 'Halkar',
      reasoningOff: 'Bura',
      defaultsFailed: 'Kiyar model kiyar yi yaɗa',
      auxiliaryTitle: 'Kiyar naɗa',
      resetAllToMain: 'Kiyar kuma dukkuɗu zuwa main',
      auxiliaryDesc: 'Karya naɗa yi kan main kiyar kiyar. Kiyar kiyar naɗa zuwa karya kuma yi.',
      setToMain: 'Kiyar zuwa main',
      change: 'Kiyar',
      autoUseMain: 'auto · yi main kiyar',
      providerDefault: '(mai amba kiyar)',
      fallbackAdd: 'Yi falla',
      fallbackEmpty: 'Ala kiyar falla — main kiyar kiyar yi kuma yaɗa.',
      notInCatalog: 'Ala kan mai amba kiyar list — karya yi fallback zuwa backup.',
      tasks: {
        vision: {
          label: 'Rani',
          hint: 'Littafi halkar'
        },
        web_extract: {
          label: 'Web kura',
          hint: 'Page kura'
        },
        compression: {
          label: 'Dumbura',
          hint: 'Context dumbura'
        },
        skills_hub: {
          label: 'Skills birni',
          hint: 'Skill tulum'
        },
        approval: {
          label: 'Rave',
          hint: 'Smart auto-rave'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP tool wayu'
        },
        title_generation: {
          label: 'Title yinwa',
          hint: 'Session shemma'
        },
        curator: {
          label: 'Kura',
          hint: 'Skill-usage kura'
        }
      },
      moaDesc:
        'Zaɗaɗaɗa presets da suna daɗɗawa ne a karkashin Mixture of Agents provider. Aggregator shi ne model da ke aiki — yana gudu duk matakin tool loop, kuma mafi yawa na kudin run an same shi ga providerinsa.',
      staleAux: (count, names, provider) =>
        `${count} ɗeɗe gɔɗɓe${count === 1 ? '' : 's'} (${names}) kullin Ɲe ɗin ${provider}, ba ndu kar Ɲaɗe.`,
      otherProviders: 'wasu providers',
      setDefault: 'Za fata',
      addPreset: 'Zana preset',
      addReference: 'Zana reference model',
      aggregator: 'Tajidda'
    },
    appearance: {
      pet: {
        title: 'Nyi',
        intro:
          'Nyi petdex tǝlin kǝntǝgǝn fǝlǝn, OpenAmer ta amalna manzǝna — kǝlǝmǝn gǝna tǝlin, kǝndǝn gǝna farǝtin, bǝlǝn gǝna bǝlin.',
        restartHint: 'Nyi shi kǝlǝtin kǝra — kǝntǝgǝ tǝlin sǝrǝ dǝ falǝn. OpenAmer furǝtin kǝlǝtin, adǝn kǝnza wali.',
        on: 'Kǝlǝ',
        off: 'Furu',
        scaleTitle: 'Gǝrǝ',
        scaleDesc: 'Mascot fǝlǝn gǝrǝn fal. Kǝnza wali instant.',
        roamTitle: 'Wande',
        roamDesc: 'Nyi shi window wande kǝnza wali.',
        chooseTitle: 'Nyi fal',
        chooseDesc: 'Falǝn shi tatǝ (bǝrǝn) kǝlǝtin.',
        searchPlaceholder: 'Nyi cǝktǝ…',
        unreachable: 'petdex fǝtǝ shǝn. Hǝrǝmǝ cǝktǝ, takarda dǝ kǝlǝtin.',
        installedTag: 'Tatǝn',
        generatedTag: 'Waktǝn',
        deleteBody: 'Nyi dǝ furǝtin har abadan — kǝlǝtin kǝnza.',
        deleteConfirm: 'Furǝ',
        renameTitle: 'Nyi sun fal',
        renamePlaceholder: 'Nyi mǝ sun',
        renameSave: 'Aptǝ',
        noneAvailable: 'Nyi kǝlǝtin shǝn sǝsǝ.',
        turnOnFailed: 'Nyi kǝlǝtin shǝn.',
        turnOffFailed: 'Nyi furǝtin shǝn.',
        noMatch: query => `Pets ma ga «${query}» ma dila.`,
        countCapped: (cap, total) => `Yanda ${cap} na ${total} — type to narrow it down.`,
        count: n => `Banryeodongmul ${n}mari${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} kǝlastǝ`,
        delete: name => `${name} sǝmtǝ`,
        deleteTitle: name => `${name} sǝmtǝ?`,
        rename: name => `Saiting-sunu ${name}`,
        exportPet: name => `${name} naebonaegi`,
        adoptFailed: slug => `A-na-futa adopt ${slug}`,
        uninstallFailed: slug => `A-na-futa uninstall ${slug}`,
        renameFailed: slug => `A-na-futa rename ${slug}`,
        exportFailed: slug => `A-na-futa export ${slug}`
      },
      title: 'Yawun',
      intro:
        'Awu desktop birni display preferences no. Mode kure-ge kura; theme accent palette and chat surface styling-ge kura.',
      colorMode: 'Rangi Mode',
      colorModeDesc: 'Mode fixed-ge yiwa, ba OpenAmer system setting-ge kura.',
      toolViewTitle: 'Tool call-ge yawa',
      toolViewDesc: 'Product raw tool payloads-ge kuna; Technical input/output full-ge yawa.',
      uiScaleTitle: 'UI dingi',
      uiScaleDesc: (percent: number) =>
        `Saiting-fari text na controls. Cmd/Ctrl with +, - and 0 also works. Current: ${percent}%.`,
      translucencyTitle: 'Window kurekure',
      translucencyDesc: 'Window birni-ge desktop-ge yawa. macOS and Windows birni.',
      backdropTitle: 'Chat kure',
      backdropDesc: 'Conversation birni-ge statue image kurekure no.',
      embedsTitle: 'Kallamɗin karkashin',
      embedsDesc:
        'Kallamɗin karkashin kallamɗi (YouTube, X, …). Bulama kallamɗi kallamɗi; Kallamɗi kallamɗi; Man kallamɗi.',
      embedsAsk: 'Bulama',
      embedsAlways: 'Kallamɗi',
      embedsOff: 'Man',
      embedsReset: (count: number) => `Heoyongdoen ${count} chogihwa ${count === 1 ? 'service' : 'services'}`,
      product: 'Kallamɗi',
      productDesc: 'Kallamɗin karkashin kallamɗi kallamɗi.',
      technical: 'Kallamɗi',
      technicalDesc: 'Kallamɗin karkashin kallamɗi kallamɗi.',
      themeTitle: 'Kallamɗi',
      themeDesc: 'Kallamɗin karkashin kallamɗi kallamɗi.',
      themeProfileNote: profile => `A-na-sait na ${profile} profile — profile kwayen a-na-sait kala-ni.`,
      installTitle: 'Kallamɗe VS Code',
      installDesc: 'Kallamɗe Marketplace (`dracula-theme.theme-dracula`) kallamɗi kallamɗi.',
      installPlaceholder: 'gesija.hwakjang',
      installButton: 'Kallamɗe',
      installing: 'Kallamɗe…',
      installError: 'Kallamɗe kallamɗi kallamɗi.',
      installed: name => `A-na-sait “${name}”.`,
      removeTheme: 'Kallamɗe kallamɗi',
      importedBadge: 'Kallamɗi',
      themeDescriptions: {
        cyberpunk: 'Kusurwar kore a kan baki — terminal matrix',
        ember: 'Kwarai mai launin ja da zinariya — yanayin gini',
        midnight: 'Baki mai launin shuɗi mai zurfi tare da kyawawan launuka',
        mono: 'Tsakanin launuka masu tsabta — minimal da mai maida hankali',
        openamer: 'Kayan gilashi masu tsaka-tsaki tare da launin shuɗi na OpenAmer',
        'openamer-2026': 'Kulali grey, akɗin black, pill composer — 2026 nkura',
        slate: 'Maji slate blue — theme mai maida hankali na developer',
        'openamer-2027': 'Kanuri da abubuwa da aka gaba, obsidian dark, one blue signal — 2027 standard'
      },
      themeSearchPlaceholder: 'Tabe themes nɗa ko VS Code Marketplace…',
      themeMarketplaceTag: 'Daga VS Code Marketplace'
    },
    about: {
      heading: 'OpenAmer Kǝntǝgǝ',
      versionUnavailable: 'Sǝrǝ shǝn',
      updates: 'Sabtǝ',
      checkNow: 'Sǝsǝ cǝktǝ',
      checking: 'Cǝktǝn…',
      seeWhatsNew: 'Waktǝn sǝrǝ',
      updateNow: 'Sǝsǝ sabtǝ',
      releaseNotes: 'Sabtǝ bayan',
      onLatest: 'A sǝrǝn waktǝn.',
      installing: 'Sabtǝ tatǝn sǝsǝ.',
      cantUpdate: 'Kǝntǝgǝ dǝ kǝntǝgǝ kǝntǝgǝn sabtǝtin shǝn.',
      cantReach: 'Sabtǝ kompyuta shǝn.',
      tapCheck: '"Sǝsǝ cǝktǝ" kǝlǝ sabtǝ cǝktǝ.',
      justNowSuffix: '· sǝsǝ',
      automaticUpdates: 'Sabtǝ kǝnza',
      automaticUpdatesDesc: 'OpenAmer sabtǝ cǝktǝn kǝnza kǝntǝgǝn, sabtǝn falǝnǝn shi yikǝna.',
      never: 'Abada',
      version: value => `Beojeon ${value}`,
      updateReady: count =>
        `Sae eopdeiteu junbi wanryo (byeongyeong sahan ${count}gae${count === 1 ? '' : 's'} poham).`,
      lastChecked: age => `Mafi karshe an duba ${age}`,
      branchCommit: (branch, commit) => `Kasa ${branch} · Halitta ${commit}`,
      justNow: 'Kallamɗi',
      minAgo: count => `${count}bun jeon`,
      hoursAgo: count => `${count}sigan jeon`,
      daysAgo: count => `${count}il jeon`
    },
    notifications: {
      title: 'Kurkum',
      intro: 'Desktop notifications, in-app toasts kan. Device-local — computer kure settings na yi.',
      enableAll: 'Kurkum yi',
      enableAllDesc: 'Master switch. This off yi, notification kure below silence yi.',
      focusedHint: 'Completion alerts only fire while OpenAmer background na.',
      kinds: {
        approval: {
          label: 'Approval kan',
          description: 'Command waiting for you approve or reject it.'
        },
        input: {
          label: 'Input kan',
          description: 'OpenAmer question asked or password or secret kan.'
        },
        turnDone: {
          label: 'Response yi',
          description: 'Turn finished while OpenAmer background na.'
        },
        turnError: {
          label: 'Turn ba yi',
          description: 'Turn error na yi.'
        },
        backgroundDone: {
          label: 'Background task yi.',
          description: 'Backgrounded terminal command yi.'
        },
        credits: {
          label: 'Alartun kudi',
          description: 'Kudi yiwa taji ma kura.'
        }
      },
      test: 'Test wuni yi.',
      testTitle: 'OpenAmer',
      testBody: 'Wunin sun yi.',
      testSent: 'Test yi. Kuma shi kan ka, system wuni alartun kallon yi ma kuma/kan ka.',
      testUnsupported: 'System kan wunin asli yiwa ka.',
      completionSoundTitle: 'Wuni kura.',
      completionSoundDesc: 'Mutum yiwa kura, wuni yi. Kallon yi ma a kan ahi.',
      completionSoundPreview: 'Kan'
    },
    sections: {
      model: 'mutum',
      chat: 'Kotala',
      appearance: 'Zagay',
      workspace: 'Kasa',
      safety: 'Kurku',
      memory: 'Nukun & Babagari',
      voice: 'Wuni',
      advanced: 'Bulugari'
    },
    searchPlaceholder: {
      about: 'Babagari OpenAmer Desktop',
      config: 'Diri kallon...',
      gateway: 'Babbagari tsawwa...',
      keys: 'API keys-ge yawa...',
      mcp: 'MCP servers-ge yawa...',
      sessions: 'archived sessions-ge yawa...'
    },
    modeOptions: {
      light: {
        label: 'Kure',
        description: 'Desktop surfaces kurekure'
      },
      dark: {
        label: 'Gulum',
        description: 'Workspace gulum'
      },
      system: {
        label: 'Siseutem',
        description: 'OS appearance-ge kura'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    config: {
      none: 'Man',
      noneParen: '(kura)',
      builtinOnly: 'Yàwúná kúrrùmà',
      notSet: 'Bà bàlà',
      commaSeparated: 'Kàmàrìyà kàmà',
      loading: 'OpenAmer àlààmà yàwù...',
      emptyTitle: 'Kura àlààmà bà',
      emptyDesc: 'Yàwùnà àlààmà bà kúrrùmà.',
      failedLoad: 'Àlààmà yàwù bà.',
      autosaveFailed: 'Àlààmà bàlà bà.',
      imported: 'Àlààmà bàlà.',
      invalidJson: 'Àlààmà JSON bà.',
      keepAwakeTitle: 'Kùmà bàlà kúrrùmà.',
      keepAwakeDesc: 'Kùmà bàlà kúrrùmà làwù bàlà yàwù. Sàkà bàlà kúrrùmà.'
    },
    credentials: {
      pasteKey: 'Kùrùmà bàlà.',
      pasteLabelKey: label => `Sake ${label} alluran`,
      optional: 'Kúrrùmà.',
      enterValueFirst: 'Làmà bàlà kúrrùmà.',
      couldNotSave: 'Àlààmà bàlà bà.',
      remove: 'Kúrrùmà.',
      getKey: 'Kùrùmà bàlà.',
      saving: 'Bàlà.'
    },
    envActions: {
      actionsFor: label => `Awo don ${label}`,
      credentialActions: "Shari'a kwalam",
      manageInKeys: 'API Keys à kurna',
      docs: "Shari'a",
      hideValue: 'Kura kurna',
      revealValue: 'Fura kurna',
      replace: 'Kura',
      set: 'Yi',
      clear: 'Fura'
    },
    keys: {
      loading: 'API kàlàmà kàlàwà kàlàwà kàlàwà...',
      failedLoad: 'API kàlàmà kàlàwà kàlàwà kàlàwà',
      empty: 'Mání kàlàwà kàlàwà kàlàwà kàlàwà kàlàwà.'
    },
    customEndpoints: {
      title: 'Endpointwa na kanka',
      delete: 'Səbe endpoint',
      emptyTitle: 'Babu endpointwa na kanka',
      emptyDesc: 'Ƙara endpoint da ya dace da OpenAI a ƙasa.',
      providerId: 'ID na mai bayarwa',
      endpointUrl: 'URL na endpoint',
      defaultModel: 'Model na asali',
      apiKey: 'API kələci',
      useForNewChats: 'Yi amfani da shi ga sabbin sawalwa',
      discover: 'Nga mada',
      newEndpoint: 'Kanda jiddu'
    },
    computerUse: {
      checking: 'A njiye Computer Use…',
      installHint: 'Saka cua-driver backend a njiye kanda machine ndu.',
      screenRecording: 'Nga screen',
      driverHealth: 'Lafiya driver',
      ready: 'Computer Use ya kanda. Ngan kanda agent kanda app kanda click.'
    },
    uninstall: {
      dangerZone: 'Kanda kura',
      confirm: 'Kanda uninstall',
      action: 'OpenAmer cire',
      guiTitle: 'Uninstall Chat GUI kanda',
      guiDesc: 'Saka desktop app ndu. OpenAmer agent, config, kanda chats ya kanda.',
      guiConsequence: 'desktop Chat GUI (app ndu kanda data)',
      liteTitle: 'Uninstall GUI + agent, kanda data',
      liteDesc: 'Saka app kanda OpenAmer agent, ama kanda config, chats, kanda secrets.',
      liteConsequence: 'Chat GUI kanda OpenAmer agent (config, chats, kanda secrets ya kanda)',
      fullTitle: 'Uninstall kanda',
      fullDesc: 'Saka app, agent, kanda data user - config, chats, jobs, secrets, logs.',
      fullConsequence: 'KANDA - Chat GUI, OpenAmer agent, kanda config, chats, secrets, kanda logs'
    },
    billingUi: {
      threshold: 'Kanda',
      thresholdAria: 'Auto-refill kanda',
      reloadTo: 'Sake loda ga',
      reloadToAria: 'Adadi otomatik sake cika sake loda ga',
      turnOffQuestion: 'Saka auto-refill?',
      turnOff: 'Saka',
      disable: 'Kafara',
      openVerification: 'Bude shafin tantance',
      dismiss: 'Keta',
      waiting: 'Ana jiran hanyar tantance…',
      verifyToContinue: 'Tantance don ci gaba',
      openPortal: 'Bude portal',
      currentPlan: 'Shirin yanzu',
      scheduled: 'An tsara',
      downgrade: 'Rage',
      backToBilling: 'Komawa zuwa biyan kuɗi',
      plans: 'Shirin',
      noPlans: 'Babu shirin da za a iya canzawa a yanzu.',
      tryAgain: 'Gwada sake'
    },
    memoryProvider: {
      loadFailed: error => `Saitunan mai ba da memory ba su iya lodawa: ${error}`,
      retry: 'Sake gwadawa',
      loading: 'Ana lodin saitunan mai ba da memory...',
      settingsTitle: label => `${label} saituna`,
      pillSet: label => `${label} an saita`,
      pillUnset: label => `${label} ba a saita ba`,
      fullConfig: 'Cikakken saituna…'
    }
  },
  updates: {
    applyStatus: {
      noReturn: 'OpenAmer backend kəra fənzəmə—backend host ləƙət dəɗə.',
      preparing: 'Backend update-a…',
      pulling: 'Backend sogodir ye…',
      restarting: 'Ye sogodir nimondo backend yeroy…',
      notAvailable: 'Ngawo backend ga ye sogodir ye.',
      failed: 'Backend sogodir ye ba ngawo.'
    },
    appErrors: {
      updateLocked: 'Ɲɗa durɗi: OpenAmer windi wala openamer terminal ɗi, install ɗi ləƙət. Ɖəɗa fənzəmə roɗi.',
      updateFailed: 'Ɲɗa kəməsə. Kəɗə mbaɗə—wəndi bə zəɗə. Ndikwa ka kənəri ɗina.'
    },
    stages: {
      idle: 'A gərəmtə…',
      prepare: 'A gərəmtə…',
      fetch: 'A sauktə…',
      pull: 'Kəsə…',
      pydeps: 'A kəltə…',
      update: 'A sabuntə OpenAmer…',
      rebuild: 'A gərzə kompyuta awo…',
      restart: 'A səbəntə OpenAmer…',
      done: 'Sabuntǝ kǝndǝ',
      manual: 'Sabuntǝ dǝ tǝrminal nìm',
      guiSkew: 'Sabuntǝ app tebur',
      error: 'Sabuntǝ tsayǝ'
    },
    checking: 'Sabuntǝ cǝrtǝna…',
    checkFailedTitle: 'Ba a iya duba sabuntǝ ba',
    tryAgain: 'Gwadǝ kǝre',
    notAvailableTitle: 'Sabuntǝ ba a samu ba',
    unsupportedMessage: 'OpenAmer siga adǝ ba ta iya sabunta kǝntǝ dǝ cikin app ba.',
    connectionRetry: 'Duba haɗin nìm, kǝre gwadǝ.',
    latestBody: 'Nì dǝ siga sabuwa.',
    latestBodyBackend: 'Bangaren baya dǝ siga sabuwa.',
    allSetTitle: 'Kuna a shirye',
    availableTitle: 'Sabon sabuntawa akwai',
    availableBody: 'Sabon sigar OpenAmer yana shirye don shigarwa.',
    availableTitleBackend: 'Sabon sabuntawa na baya akwai',
    availableBodyBackend: 'Sigar da ta fi na baya na OpenAmer da aka haɗa yana shirye don shigarwa.',
    availableBodyNoChangelog: "Sigar da ta fi tana shirye. Bayanan sakin layi ba su samuwa don wannan nau'in shigarwa.",
    updateNow: 'Sabunta yanzu',
    maybeLater: 'Babu yanzu',
    moreChanges: count => `+ ${count} canji da yawa${count === 1 ? '' : 's'} an haɗa.`,
    manualTitle: 'Sabunta daga terminal ɗinka',
    manualBody:
      'Kun shigar da OpenAmer daga layin umarni, sabuntawa suna gudana a nan ma. Kwafi wannan zuwa terminal ɗinka:',
    manualPickedUp: 'OpenAmer zai ɗauki sabon sigar gabaɗaya lokacin da ka kaddamar da shi.',
    guiSkewTitle: 'Desktop app-a update-a',
    guiSkewBody:
      'Backend-a update-a, amma desktop app package-a kǝrǝnyi. OpenAmer desktop app (AppImage / .deb / .rpm) update-a walla reinstall-a, adǝ match-a.',
    copy: 'Kopi',
    copied: 'Kopitǝ',
    done: 'Kǝrǝ',
    applyingBody:
      'OpenAmer updater-a kǝla window-a cidǝ, kǝrǝgǝ OpenAmer automatic-a reopen-a. Updating-a kǝnǝn awo OpenAmer reopen-a.',
    applyingBodyBackend: 'Remote backend-a update-a cidǝ, kǝla restart-a. OpenAmer automatic-a reconnect-a kǝrǝgǝ.',
    applyingClose: 'Window-a update-a kǝnǝn close-a, kǝla OpenAmer awo reopen-a.',
    errorTitle: 'Update-a kǝrǝnyi',
    errorBody: 'Bǝla damdam — kǝla bǝlin lost. Kǝnǝn try again-a.',
    notNow: 'Kǝnǝn bǝlin'
  },
  install: {
    stageStates: {
      pending: 'Ɲɗa',
      running: 'Ɲɗa',
      succeeded: 'Kəmə',
      skipped: 'Ɖəɗa',
      failed: 'Kəsə'
    },
    oneTimeTitle: 'OpenAmer ka install kərəɗə ɗin',
    viewDocs: 'Install docs ləƙət',
    installTo: 'Install zaɗi',
    retryAfterRun: 'Ma ka kəri—ɗina ɗina',
    setupChoiceTitle: 'OpenAmer Desktop ləƙət',
    setupChoiceDesc: 'Di app ləƙət OpenAmer gateway ma ka gəra wala, OpenAmer local install ma computer ɗi.',
    connectExistingTitle: 'Existing OpenAmer ləƙət',
    connectExistingShort: 'Existing ləƙət',
    connectExistingDesc: 'Remote backend session token wala browser sign-in kəɗi. Local install bəɗi fələ.',
    installLocalTitle: 'OpenAmer local install',
    installLocalDesc: 'OpenAmer download, Python environment ɣinɗi, backend local computer ɗi run.',
    localStartUnavailable: 'Local installation fələsə. OpenAmer Desktop restart ma ɗina.',
    remoteSetupTitle: 'Existing OpenAmer ləƙət',
    remoteSetupDesc: 'Gateway URL ɣinɗi. OpenAmer Desktop ləƙət token wala browser sign-in kaɗi nəɗə kərəɗə.',
    remoteUrlDesc: 'OpenAmer gateway base URL kəɗi, remote bə ndi https:// dəɗə.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Gateway authentication ləƙət...',
    probeError: 'OpenAmer gateway ɗin ləƙət fələsə.',
    identityProvider: 'identity provider ma',
    authSignedIn: 'Browser sign-in kəmə.',
    connected: 'Ləƙət',
    enterUrlFirst: 'Gateway URL ɣinɗi ndə fələ.',
    signInIncomplete: 'Sign-in windi authentication kəməsə ndə Ɖəɗa.',
    tokenDesc: 'Session token remote gateway .env file ɗi paste.',
    pasteSessionToken: 'Session token paste',
    incompleteSignInTest: 'OAuth-gated gateway test nə kərəɗə ndə sign-in.',
    unsupportedDesc: platform =>
      `Daranze shiw doro zindaro nder ${platform} ga ma ye. Terminal fende, ga ye command lawu faro, ta app gade fende. Zindarji nder ne faro, shima ga la ye.`,
    installCommand: 'Shiw command',
    copyCommand: 'Command koɗi',
    remoteUrlTitle: 'URL Gateway',
    authTitle: 'Yalti',
    authNeedsOauth: provider => `Gateway cawandiro faro, ${provider} nder yalti.`,
    signIn: 'Yalti',
    signInWith: provider => `Sabu ${provider}`,
    tokenTitle: 'Token session',
    incompleteTokenTest: 'Sabu token session kani kaye kani kaye gateway nini.',
    testConnection: 'Gidat connection',
    testSucceeded: (baseUrl, version) => `Kani kaye ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Sabu kaye reconnect',
    backToSetup: 'Kaye',
    failedTitle: 'Installation kani kaye',
    settingUpTitle: 'Sabu OpenAmer Agent',
    finishingTitle: 'Kani kaye',
    failedDesc:
      'Kani kaye installation. A kani kaye Windows, a kani kaye OpenAmer CLI ko desktop instance kani kaye. Stop OpenAmer instances, kaye retry. Gidat details ko desktop log.',
    activeDesc:
      'Sabu kani kaye. OpenAmer installer kani kaye dependencies kaye configuring machine. Subsequent launches kani kaye step nini.',
    progress: (completed, total) => `${completed} daga cikin ${total} matakai sun kammala`,
    currentStage: stage => ` -- yanzu: ${stage}`,
    fetchingManifest: 'Koya manifest na sakewa...',
    error: 'Kuskure',
    hideOutput: 'Huta output na sakewa',
    showOutput: 'Nuna output na sakewa',
    lines: count => `${count} layi${count === 1 ? '' : 's'}`,
    noOutput: 'Ba a samu output ba yanzu.',
    cancelling: 'Soke...',
    cancelInstall: 'Soke sakewa',
    transcriptSaved: 'Transcript kammale an ajiye zuwa',
    copiedOutput: 'An rubuta!',
    copyOutput: 'Rubuta output',
    reloadRetry: 'Sake load kuma sake gwada'
  },
  artifacts: {
    refreshing: 'Sarrafa kayan',
    indexing: 'Lissafin kayan na karshe na zaman',
    tabAll: 'Duka',
    tabImages: 'Hotuna',
    tabFiles: 'Fayiloli',
    tabLinks: 'Hanyoyi',
    noArtifactsTitle: 'Babu kayan da aka samu',
    noArtifactsDesc: 'Hotuna da fitar fayil za su bayyana nan',
    failedLoad: 'Kayan ba su iya lodawa ba',
    openFailed: 'Bude bai yiwu ba',
    itemsImage: 'hotuna',
    itemsLink: 'hanyoyi',
    itemsFile: 'fayiloli',
    itemsGeneric: 'abubuwa',
    zero: '0',
    colTitleLink: 'Taken hanyar',
    colTitleFile: 'Suna',
    colTitleDefault: 'Taken / suna',
    colLocationLink: 'URL',
    colLocationFile: 'Hanya',
    colLocationDefault: 'Wuri',
    colSession: 'Zaman',
    kindImage: 'hoto',
    kindFile: 'fayil',
    kindLink: 'hanya',
    chat: 'Tattaunawa',
    copyUrl: 'Kwafi URL',
    copyPath: 'Kwafi hanya',
    search: 'Nemo artifacts...',
    refresh: 'Sabo artifacts',
    rangeOf: (start, end, total) => `${start}-${end} na ${total}`,
    goToPage: (itemLabel, page) => `Zo zuwa ${itemLabel} shafi ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Zaman sabo',
      skills: 'Kwarewa',
      messaging: 'Sadarwa',
      artifacts: 'Kayan'
    },
    searchAria: 'Bincika zaman',
    searchPlaceholder: 'Bincika zaman…',
    clearSearch: 'Share bincike',
    results: 'Sakamako',
    pinned: "Da'ira",
    sessions: 'Zaman',
    cronJobs: 'Ayyuka na cron',
    groupAriaGrouped: 'Nuna zaman a matsayin jerin guda',
    groupAriaUngrouped: 'Muntuna daraja ta minti',
    showProjects: 'Nuni mum',
    showSessions: 'Nuni daraja',
    groupTitleGrouped: 'Bunna daraja',
    groupTitleUngrouped: 'Muntuna ta minti',
    allPinned: 'Duk abin da ya samu a nan an banye. Kaɓoye binye chat don nuni a cikin sabo.',
    shiftClickHint: 'Shift-danna chat don banya',
    noWorkspace: 'Kasa minti',
    noProject: 'Kasa mum',
    projectEmpty: 'Kasa daraja',
    noSessions: 'Kasa daraja',
    projects: {
      sectionLabel: 'Mum',
      newButton: 'Ƙirna mum nə',
      createTitle: 'Ƙirna mum nə',
      createDesc: 'Sana suna minti ka zuro karfe nəƙaƙa.',
      renameTitle: 'Sana mum',
      addFolderTitle: 'Zuro karfe',
      namePlaceholder: 'Misali: Skunkworks',
      foldersLabel: 'Karfe',
      ideaLabel: 'Hankali',
      ideaPlaceholder: 'Mungəne wuna mum yi? (an ajiye zuwa IDEA.md)',
      ideaGenerate: 'ƙirna hankali',
      ideaGenerating: 'Ƙana ƙirna…',
      ideaShuffle: 'Ƙunnaƙaƙa',
      noFolders: 'Kasa karfe a zuro.',
      addFolder: 'Zuro karfe',
      primaryBadge: 'Ɗa farko',
      removeFolder: 'Ɓoɓa',
      create: 'ƙirna',
      menu: 'Ayyuka mum',
      menuRename: 'Sana',
      menuAppearance: 'Ɗuɓe',
      noColor: 'Kasa Ɗuni',
      menuAddFolder: 'Zuro karfe',
      menuSetActive: 'ƙirna mai aiki',
      menuDelete: 'Ɓoɓa',
      reveal: 'Nuni a cikin karfe',
      copyPath: 'Ƙaƙeƙeci harka',
      removeFromSidebar: 'ɓoye daga gef',
      createFailed: 'Ƙa nə ƙirna mum',
      staleBackend:
        'Sabunta OpenAmer backend don halitta ayyuka — backend ɗinka tsohuwa kuma da wannan desktop app (Settings → Updates → Backend).',
      deleteConfirm:
        'Wannan yana cire ayyukan da ake kiyaye daga OpenAmer. Files, git repos, da worktrees suna cikin damuwa.',
      startWork: 'Worktree jidun',
      newWorktreeTitle: 'Worktree jidun',
      newWorktreeDesc: 'Suna branch don wannan worktree.',
      branchPlaceholder: 'misali: my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Nemo branches…',
      baseBranchNone: 'Ba a samu branches ba',
      startWorkFailed: 'Ba a iya halitta worktree ba',
      convertBranch: 'Canja branch…',
      convertBranchTitle: 'Canja branch',
      convertBranchDesc: 'Fita branches da aka checkout, ko halitta worktree don branch huru.',
      convertBranchPlaceholder: 'Nemo branches…',
      convertBranchInstead: 'Canja branch da yanzu',
      branchOpenExisting: 'fita',
      branchSwitchHome: 'canja gida',
      branchCreateWorktree: 'worktree sabuwa',
      branchesLoading: 'An karanta branches…',
      noBranches: 'Ba a samu branches ba',
      removeWorktree: 'Cire worktree',
      removeWorktreeFailed: 'Ba a iya cire worktree (canje-canje da ba a koma ba?)',
      removeWorktreeConfirm:
        'Cire shi daga git (yi nasara worktree directory; branch zai rage), ko kuma kasa lane daga sidebar kuma bara worktree a disk.',
      removeWorktreeDirty:
        'Gidan Aiki na wannan yana da canje-canje da ba a ajiye ba. Ka tilasta cire shi (yana cire canje-canjen), ko kawai ɓoye layin kuma ka bar shi a kan diski.',
      forceRemove: 'Tilasta cire',
      enter: label => `Bude ${label}`,
      reorder: label => `Sake tsara ${label}`,
      toggle: label => `Canza ${label} zamanai`,
      back: 'Dukkan ayyuka'
    },
    row: {
      hideTabBar: 'Tab kǝla nzǝmtǝ',
      openInNewTab: 'Tab kǝra ro ciltǝ',
      openInSplit: 'Split ro ciltǝ',
      copyIdFailed: 'Session ID kǝlaktǝnyi',
      sessionActions: 'Session aiki',
      sessionRunning: 'Session gǝnǝmtǝ',
      needsInput: 'Nǝm amal kǝlǝ',
      waitingForAnswer: 'Nǝm jawab kǝntǝ',
      finishedUnread: 'Kǝla — karantanyin',
      backgroundRunning: 'Kurugu aiki gǝnǝmtǝ',
      renamed: 'Sǝrutǝ',
      renameFailed: 'Sǝru kǝlǝnyi',
      renameTitle: 'Session sǝru',
      renameDesc: 'Wuro dǝ sǝru kǝlǝktǝ no. Fǝlǝ kǝntǝ kǝlaktǝ.',
      untitledPlaceholder: 'Session sǝruyin',
      ageNow: 'kǝrǝgǝ',
      ageDay: 'w',
      ageHour: 's',
      pin: 'Daptǝ',
      unpin: 'Daptǝ fǝlǝtǝ',
      copyId: 'ID kwafa',
      export: 'Fǝrǝtǝ',
      branchFrom: 'Reshe',
      rename: 'Sun fǝlǝtǝ',
      archive: 'Arkib',
      newWindow: 'Taga kǝsǝ',
      actionsFor: title => `Aiki nǝ ${title}`,
      handoffOrigin: platform => `Kǝltǝ dǝ ${platform}`,
      ownedByProfile: profile => `Bayanin: ${profile}`,
      untitledChat: id => `Tattaunawa ${id}`,
      ageMin: 'sako'
    },
    dateDivider: {
      today: 'Wul dǝ kǝrǝgǝ',
      yesterday: 'Wulji',
      thisWeek: 'Loku dǝ kǝrǝgǝ',
      lastWeek: 'Loku kǝla',
      thisMonth: 'Kǝnu dǝ kǝrǝgǝ'
    },
    noMatch: query => `Ba a session da ya dace da “${query}” ba.`,
    newSessionIn: label => `Sabon zama a cikin ${label}`,
    showMoreIn: (count, label) => `Nuna ${count} ƙari a cikin ${label}`,
    loading: 'Ana lodawa…',
    loadMore: 'Loda sǝmǝn',
    loadCount: step => `Loda ${step} sǝmǝn`
  },
  boot: {
    failure: {
      signInIncompleteTitle: 'Tabbatuwa ba ta kammala',
      signInIncompleteMessage: 'Dwall ya ruɗe kafin tabbatuwa ta kammala.',
      signInFailed: 'Tabbatuwa bai yi nasara',
      signInToRemoteGateway: 'Dwall zuwa ƙofar nasauri',
      identityProvider: 'mai tabbatuwa naƙamashin ka',
      title: 'OpenAmer yi fara.',
      description: 'Kura geetewa a yi fara. Yide aduɗun auna a kura. Akan a yi buru kalaam ma auna.',
      remoteTitle: 'Kura geetewa yin zama yarda.',
      remoteDescription: 'Kura geetewa auna ka yi taji. Yin zama yide a zama zama. Akan a yi buru kalaam ma auna.',
      retry: 'Yide',
      repairInstall: 'Fixi fara',
      useLocalGateway: 'Yi ashe geetewa',
      gatewaySettings: 'Geetewa auna',
      back: 'Kura',
      openLogs: 'Fari auna',
      repairHint: 'Fixi yi yide yi fara auna ma yi wadu wata a auna kura.',
      remoteSignInHint: signInLabel =>
        `A-na-futa na seshun remote browser, saba ${signInLabel}. Use local gateway to switch to the bundled backend instead.`,
      signOutAndSignIn: 'Yi kura & yin zama',
      remoteFailureHint: 'Kaɗe geetewa URL ma yin zama a Geetewa auna, ma yide a ashe geetewa.',
      hideRecentLogs: 'Fito kura auna',
      showRecentLogs: 'Fari kura auna',
      signedInTitle: 'Yin zama',
      signedInMessage: 'Zama zama a kura geetewa…',
      signInWithProvider: provider => `Saba na ${provider}`
    },
    ready: 'OpenAmer Desktop yi',
    desktopBootFailedWithMessage: message => `Desktop boot fadi: ${message}`,
    steps: {
      connectingGateway: 'Desktop gateway kan yi',
      loadingSettings: 'OpenAmer kura yi',
      loadingSessions: 'Kura kura yi',
      startingDesktopConnection: 'Desktop kan yi',
      startingOpenAmerDesktop: 'OpenAmer Desktop yi…'
    },
    errors: {
      backgroundExited: 'OpenAmer kura kura yi.',
      backgroundExitedDuringStartup: 'OpenAmer kura kura yi, kura yi.',
      backendStopped: 'Kura yi.',
      desktopBootFailed: 'Desktop kura yi.',
      gatewayConnectionLost: 'Geetewa kuluma a taji',
      gatewaySignInRequired: 'Geetewa yin zama yarda',
      ipcBridgeUnavailable: 'Auna IPC kuluma bama.'
    }
  },
  notifications: {
    region: 'Sanarwa',
    hide: 'Ƙeve',
    show: 'Nuna',
    clearAll: 'Duka kaɗe',
    dismiss: 'Soke sanarwa',
    details: 'Ƙarin bayanai',
    copyDetail: 'Kwafi bayanan',
    copyDetailFailed: 'Ba a iya kwafin bayanin sanarwa',
    backendOutOfDateTitle: 'Bayan ƙarshara yana buƙatar sabuntawa',
    backendOutOfDateMessage:
      'Bayan `OpenAmer` na ƙarshe ya fi wannan kayan aikin ƙasa da gaba, kuma ba za iya yi aiki daidai ba. Sabunta su tare.',
    installMethodUnsupportedTitle: 'Hanya mai gafara ba a goyi bayan',
    updateOpenAmer: 'Sabunta `OpenAmer`',
    updateReadyTitle: 'Sabunta ta jimara',
    seeWhatsNew: 'Duba abin da ke sabo',
    errors: {
      elevenLabsNeedsKey: '`ElevenLabs` STT yana buƙatar `ELEVENLABS_API_KEY`.',
      elevenLabsRejectedKey: '`ElevenLabs` ya yi ƙi ga maɗin API (401).',
      gatewayAuthFailed: 'Tabbatuwar ƙofa bai yi nasara — duba `API_SERVER_KEY`.',
      methodNotAllowed:
        'Bayarka na `OpenAmer` Desktop ya yi ƙi ga buƙarin (405 Ba a barin hanya). Ka gwada sake farawa `OpenAmer` Desktop.',
      microphonePermission: 'An yi hatsi da izinin makfo.',
      openaiRejectedApiKey: '`OpenAI` ya yi ƙi ga maɗin API.',
      openaiTtsNeedsKey: '`OpenAI` TTS yana buƙatar `VOICE_TOOLS_OPENAI_KEY` ko `OPENAI_API_KEY`.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI a-na-futa API key (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Sanya tantanin zubi zuwa magana don amfani da muryar.',
      couldNotStartSession: 'Ba a iya fara zaman muryar',
      microphoneAccessDenied: 'An sume izinin makfo.',
      microphoneConstraintsUnsupported: 'Wannan kayan aiki bai goyi bayan takkaitan makfo ba.',
      microphoneFailed: 'Makfo ya gaza',
      microphoneInUse: 'Wani app na dabara yana amfani da makfo.',
      microphonePermissionDenied: 'An yi hatsi da izinin makfo.',
      microphoneStartFailed: 'Ba a iya fara rikodin makfo.',
      microphoneUnsupported: 'Wannan lokacin aiki bai goyi bayan rikodin makfo ba.',
      noMicrophone: 'A same babban makfo ba.',
      noSpeechDetected: 'A same murya ba',
      playbackFailed: 'Sakon muryar ya gaza',
      recordingFailed: 'Rikodin muryar ya gaza',
      transcriptionFailed: 'Rubuwar muryar ya gaza',
      transcriptionUnavailable: 'Sauti transcription cida bawo.',
      tryRecordingAgain: 'Rikodin sǝlǝ jaribi.',
      unavailable: 'Sauti bawo'
    },
    native: {
      approvalTitle: 'Yarda aŋga',
      approveAction: 'Yarda',
      rejectAction: 'Kin',
      inputTitle: 'Input aŋga',
      inputBody: 'OpenAmer ni amsa cida.',
      turnDoneTitle: 'OpenAmer kǝla',
      turnDoneBody: 'Amsa ready',
      turnErrorTitle: 'Turn fail',
      backgroundDoneTitle: 'Background task kǝla',
      backgroundFailedTitle: 'Background task fail',
      creditsTitle: 'Credit'
    },
    more: count => `${count}gae deo ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `sae byeongyeong ${count}gae${count === 1 ? '' : 's'} sayong ganeung.`
  },
  keybinds: {
    actions: {
      'composer.help': 'Nɣari naɗa',
      'composer.history': 'Kanna buɗe / tarihi',
      'composer.cancel': 'Rufe buɗe · sanye aiki',
      'keybinds.openPanel': 'Bata keyboard shortcuts',
      'nav.commandPalette': 'Bata command palette',
      'nav.commandCenter': 'Bata command center',
      'nav.settings': 'Bata settings',
      'nav.profiles': 'Bata profiles',
      'nav.skills': 'Bata skills',
      'nav.messaging': 'Bata messaging',
      'nav.artifacts': 'Bata artifacts',
      'nav.cron': 'Bata scheduled jobs',
      'nav.agents': 'Bata agents',
      'session.new': 'Seshon gaskiya',
      'session.newTab': 'Seshon gaskiya tab',
      'session.newWindow': 'Wuni kura',
      'session.next': 'Kallon kura',
      'session.prev': 'Kallon kongu',
      'session.slot.1': 'Tuma kallon kura 1',
      'session.slot.2': 'Tuma kallon kura 2',
      'session.slot.3': 'Tuma kallon kura 3',
      'session.slot.4': 'Tuma kallon kura 4',
      'session.slot.5': 'Tuma kallon kura 5',
      'session.slot.6': 'Tuma kallon kura 6',
      'session.slot.7': 'Tuma kallon kura 7',
      'session.slot.8': 'Tuma kallon kura 8',
      'session.slot.9': 'Tuma kallon kura 9',
      'session.focusSearch': 'Hudi kallon',
      'session.togglePin': 'Kallon yau tira / sasu tira',
      'workspace.newWorktree': 'Kallo kura',
      'composer.focus': 'Gum rubutu',
      'composer.modelPicker': 'Mudi hudi bata',
      'composer.voice': 'Nom kirki bata / sasu',
      'view.toggleSidebar': 'Kallon birgel tuma',
      'view.toggleRightSidebar': 'Rubutu hudi tuma',
      'view.toggleReview': 'Review taban bata',
      'view.showFiles': 'File browser kallo',
      'view.showTerminal': 'Terminal bata',
      'view.newTerminal': 'Terminal gudu',
      'view.nextTerminal': 'Terminal kura',
      'view.prevTerminal': 'Terminal kongu',
      'view.closeTerminal': 'Terminal yi',
      'view.terminalSelection': 'Terminal selection composer ge',
      'view.closeTab': 'Tab yi',
      'view.reopenTab': 'Tab tura yi',
      'view.flipPanes': 'Sidebar taban bata',
      'appearance.toggleMode': 'Lum / kura bata',
      'profile.default': 'Profile default ge',
      'profile.switch.1': 'Profile 1 ge',
      'profile.switch.2': 'Profile 2 ge',
      'profile.switch.3': 'Profile 3 ge',
      'profile.switch.4': 'Profile 4 ge',
      'profile.switch.5': 'Profile 5 ge',
      'profile.switch.6': 'Profile 6 ge',
      'profile.switch.7': 'Profile 7 ge',
      'profile.switch.8': 'Profile 8-ge yi',
      'profile.switch.9': 'Profile 9-ge yi',
      'profile.switch.10': 'Profile 10-ge yi',
      'profile.switch.11': 'Profile 11-ge yi',
      'profile.switch.12': 'Profile 12-ge yi',
      'profile.switch.13': 'Profile 13-ge yi',
      'profile.switch.14': 'Profile 14-ge yi',
      'profile.switch.15': 'Profile 15-ge yi',
      'profile.switch.16': 'Profile 16-ge yi',
      'profile.switch.17': 'Profile 17-ge yi',
      'profile.switch.18': 'Profile 18-ge yi',
      'profile.next': 'Profile kura',
      'profile.prev': 'Profile kura-guddu',
      'profile.toggleAll': 'All-profiles view kura',
      'profile.create': 'Profile biram',
      'composer.send': 'Message wudi',
      'composer.newline': 'Newline biram',
      'composer.steer': 'Running turn kura',
      'composer.queue': 'Message kura',
      'composer.sendQueued': 'Next queued turn wudi',
      'composer.mention': 'Kurkum kure, kure, URLs',
      'composer.slash': 'Kumurum command palette'
    },
    title: 'Keyboard shortcut',
    search: 'Shortcut cǝktǝ…',
    reset: 'Default reset',
    resetAll: 'Kǝla reset',
    pressKey: 'Key tǝm…',
    subtitle: open => `Kli shortcut to rebind it · ${open} a-na-yanda panel-ni.`,
    rebind: 'Yi again',
    set: 'Dagga',
    conflictWith: label => `A-na-sait na “${label}”`,
    categories: {
      composer: 'Komposar',
      profiles: 'Profails',
      session: 'Seshon',
      navigation: 'Navigeson',
      view: 'Miri'
    }
  },
  language: {
    label: 'Ɗaɗa',
    description: 'Zaɗi Ɗaɗa shigar shafi.',
    saving: 'Ana bunkuwa Ɗaɗa…',
    saveError: 'Sabunta Ɗaɗa bai yi nasara',
    switchTo: 'Bedde Ɗaɗa',
    searchPlaceholder: 'Tafawa Ɗaɗa…',
    noResults: 'Babban Ɗaɗa ba a same'
  },
  skills: {
    tabSkills: 'Ǝgairin',
    tabToolsets: 'Ǝrɓi',
    tabHub: 'Ǝsɛm Hub',
    all: 'Dɒr',
    searchSkills: 'Ǝsɛm Ǝgairin...',
    searchToolsets: 'Ǝsɛm Ǝrɓi...',
    refresh: 'Ǝɗaɗa Ǝgairin',
    refreshing: 'A Ǝɗaɗa Ǝgairin',
    loading: 'A loading capabilities...',
    noSkillsTitle: 'Ǝgairin baa daɗa',
    noSkillsDesc: 'Ɲɛn Ǝsɛm cágɗa wala ruwa wata.',
    noToolsetsTitle: 'Ǝrɓi tar baa daɗa',
    noToolsetsDesc: 'Ɲɛn Ǝsɛm cágɗa.',
    noDescription: 'Ǝɗaɗa waini.',
    configured: 'A tun',
    needsKeys: 'Waini key',
    visionModelHint: 'Gindi aɗa ɓɗaɗa mɔdɛl fashinɗa — gindi na kunde mɔdɛl a zaɗa a ɓe, baa kɔn provider kɔnɓe nɗi.',
    visionModelLink: 'Zaɗa mɔdɛl gindi a Settings → Models',
    skillsLoadFailed: 'Ǝgairin baa cín',
    toolsetsRefreshFailed: 'Ǝrɓi tar baa Ǝɗaɗa',
    skillEnabled: 'Ǝgairin a kɔn',
    skillDisabled: 'Ǝgairin a jɛ',
    toolsetEnabled: 'Ǝrɓi tar a kɔn',
    toolsetDisabled: 'Ǝrɓi tar a jɛ',
    sortMostUsed: 'A ku yugua',
    sortMostUsedDesc: '↓ A ku yugua',
    sortLeastUsedAsc: '↑ A waa yugua',
    enableAll: 'Dɒr kɔn',
    disableAll: 'Dɒr jɛ',
    disableUnused: 'Jɛ baa ku yugua',
    bulkNoChange: 'Waini daɗa baa za.',
    provenance: {
      agent: 'A Ɲɛn',
      bundled: 'A Ɲa tɔ',
      hub: 'Hàbù'
    },
    changesApplyNewSessions: 'Ɗauɓai ta zama dɔɗa.',
    skillUpdated: 'Ǝgairin a update',
    edit: 'Ɗau',
    archive: 'Aɗaɗa',
    hub: {
      loadFailed: 'Kəmgə hub tuwalbe kəsa',
      previewFailed: 'Kəmgə nəmbə kəsa',
      scanFailed: 'Bənnə skan kəsa',
      searchFailed: 'Hub cəgəbe kəsa',
      searchPlaceholder: 'Hunar hub lan cəktə',
      search: 'Cəktə',
      searching: 'Cəktənyi...',
      connectingHubs: 'Hunar hubwa lan səbəktənyi...',
      connectedHubs: 'Hub səbəktəna:',
      featured: 'Hunar soƙna',
      landingHint: 'Hub lan cəktə ka hunar instalɗa official index, GitHub, community source lan nəmkə.',
      noResults: 'Hunar da cəktəgə hub lan bawo.',
      installed: 'Instalɗa',
      install: 'Instal',
      installing: 'Instalnyi...',
      uninstall: 'Instal kəsə',
      uninstalling: 'Instal kəsənyi...',
      updateAll: 'Instalɗa update',
      updating: 'Updatenyi...',
      preview: 'Nəzər',
      scanning: 'Scannyi...',
      close: 'Kəptə',
      files: 'Faylwa',
      noReadme: 'Hunar adə SKILL.md preview bawo.',
      trust: {
        trusted: 'amantəna',
        community: "jamā'a",
        builtin: 'À gàr'
      },
      verdictSafe: 'Lafiya',
      verdictCaution: 'Hələ',
      verdictDangerous: 'Hatsari',
      policyAllow: 'Instal yəlləna',
      policyAsk: 'Instal kəla review',
      policyBlock: 'Policy ye instal kəptəna',
      noFindings: 'Security cəktəgə bawo.',
      updateStarted: 'Instalɗa hunarwa updatenyi...',
      actionFailed: 'Hunar amr fəltəna',
      actionLog: 'Amr log',
      resultCount: (count, ms) => `${count} gyeolgwa${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Sigan chogwa: ${sources}`,
      scan: 'Sànkà',
      findings: count => `${count}ge balgyeon${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} seolchi jung...`,
      uninstallStarted: name => `${name} jegeo jung...`
    },
    skillArchivedTitle: 'Hunar aɗəna',
    skillArchivedMessage: 'Awo openamer curator restore ye restorəgin.',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `Dogu moeum ${enabled}/${total}gae hwalseonghwa`,
    configureToolset: label => `${label} seoljeong`,
    toggleToolset: label => `${label} dogu moeum kyeogi/kkeugi`,
    appliesToNewSessions: name => `${name}: sae sesyeonbuteo jeogyongdoemnida.`,
    failedToUpdate: name => `${name} eopdeiteu silpae`,
    sortAlpha: 'Ga–Ha',
    bulkUpdated: count => `Sae sesyeonyong ${count} ${count === 1 ? 'item' : 'items'} eopdeiteu wanryo.`,
    usageCount: count => `${count}hoe sayong`,
    emptyNoneFound: noun => `${noun} eopseum`,
    emptyNothingMatches: query => `“${query}”wa ilchihaneun hangmogi eopseumnida.`,
    emptyNoneAvailable: noun => `Ajik sayong ganeunghan ${noun} eopseum.`,
    tabPlugins: 'Plaginai',
    searchPlugins: 'Nemo plaginai...',
    pluginsCount: n => `${n} coktǝbe`,
    pluginsEmptyTitle: 'Ba a samu plaginai ba',
    pluginsEmptyDesc:
      'Shigar da wani daga repository na Git a kan haka — plaginai na agent za su zama dukkani har sa an su shirya.',
    pluginsNoMatch: 'Ba wani plugin ya dace da wannan nemo ba',
    pluginsLoadFailed: 'Ba a iya lodar plaginai ba',
    pluginsInstall: 'Instal',
    pluginsInstallOk: name => `An shigar da plugin "${name}"`,
    pluginsInstallFailed: 'Shigarwa ya kasa',
    pluginsInstallPlaceholder: 'maigida/repo ko https://github.com/maigida/repo',
    pluginsRescan: 'Sake duba',
    pluginsRescanFailed: 'Sake dubawa ta kasa',
    pluginsStatusDisabled: 'an kiyaye',
    pluginsStatusEnabled: 'an shirya',
    pluginsSearchFailed: 'Neman GitHub ya kasa',
    pluginsDiscoverAction: query => `Nemo a GitHub saboda "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} koy tag openamer-plugin na "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Ba wani abu ba a GitHub saboda "${query}" — nemo kawai yana samun repositories da ke da nau'in openamer-plugin, kuma nemo na GitHub ba da asali ba yana da kiyastan kwata. Shigar da maigida/repo da ya dace a kan haka.`,
    pluginsStatusInactive: 'bai aiki ba',
    pluginsToggleFailed: 'Ba a iya canza yanayin plugin ba'
  },
  messaging: {
    fieldCopy: {
      SIGNAL_ACCOUNT: {
        help: 'Lamba da aka register da signal-cli bridge.',
        label: 'Lambar waya'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Signal maraji da za a bar',
        help: 'Za a ba da shawara. Signal identifiers da za a separated da koma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Kholoma WhatsApp bridge',
        help: 'Za a seta shi da kansa ta toggle kasan kai. Ka bar shi sai ka san kana buƙatar sa.'
      },
      WHATSAPP_MODE: {
        label: 'Yanayin bridge'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'WhatsApp maraji da za a bar',
        help: 'Za a ba da shawara. Lamba waya ko WhatsApp IDs da za a separated da koma.'
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot tokàn',
        help: 'Kàshé bot @BotFather, kàshé token.',
        placeholder: 'Kàshé Telegram bot token'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Telegram user IDs',
        help: 'Kàshé. IDs @userinfobot. Kàshé-nà.'
      },
      TELEGRAM_PROXY: {
        label: 'URL na Proxy',
        help: 'Kàshé-nà Telegram.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bot tokàn',
        help: 'Kàshé Discord Developer Portal, kàshé bot, kàshé token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Discord user IDs',
        help: 'Kàshé. Discord user IDs.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: "Nau'in amsa",
        help: 'na farko, duka, ko off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Kàshé Discord users',
        help: 'Kàshé-nà. Kàshé-nà.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID-n channel gida',
        help: 'Channel bot kàshé messages.'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Sunan channel gida',
        help: 'Kàshé home channel.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Kàshé iMessage users',
        help: 'Kàshé BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Kàshé Mattermost users'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Channel gida'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Kàshé QQ users'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ channel gida',
        help: 'Channel cron delivery.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Sunan QQ channel gida'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack bot tokàn',
        help: 'Kàshé Slack app OAuth & Permissions.',
        placeholder: 'Kàshé Slack bot token'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack app tokàn',
        help: 'Kàshé Socket Mode.',
        placeholder: 'Kàshé Slack app token'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Slack user IDs',
        help: 'Kàshé. Slack user IDs.'
      },
      MATTERMOST_URL: {
        label: 'URL na sabar',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot tokàn'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'User IDs',
        help: 'Ana shawarci. Id na masu amfani na Mattermost da aka rarraba da koma.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL na gida sabar',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token na samun dama'
      },
      MATRIX_USER_ID: {
        label: 'Id na bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Id na masu amfani na Matrix da aka yarda',
        help: 'Ana shawarci. Id na masu amfani da aka rarraba da koma a cikin tsarin @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL na Signal bridge',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL na gada signal-cli REST da ke gudana.'
      }
    },
    search: 'Nemo magana...',
    loading: 'Ana lodar jerin magana...',
    loadFailed: 'Jeren magana ba su lodar ba',
    states: {
      connected: 'An haɗa',
      connecting: 'Ana haɗa',
      disabled: 'Kǝlanzǝna',
      fatal: 'Kuskure',
      gateway_stopped: 'Gefen magana ya wuce',
      not_configured: 'Bukatar shirya',
      pending_restart: 'Bukatar sake fara',
      retrying: 'Ana sake gwadawa',
      startup_failed: 'Farawa ta kasa'
    },
    unknown: 'Ba a sani ba',
    hintPendingRestart: 'Sake fara gefen daga status bar don biya wannan canje.',
    hintGatewayStopped: 'Fara gefen daga status bar don haɗa.',
    credentialsSet: 'An shirya takardun shiga',
    needsSetup: 'Yé kàshé',
    gatewayStopped: 'Gatway wuné kàshé',
    getCredentials: 'Yé kàshé-nà',
    openSetupGuide: 'Yé kàshé-nà',
    required: 'Yé kàshé',
    recommended: 'Yé kàshé',
    advanced: count => `Kàshé-nà (${count})`,
    noTokenNeeded: 'Platform nì kàshé-nà. Yé kàshé-nà, kàshé-nà.',
    enabled: 'Enable-a',
    disabled: 'Disable-a',
    unsavedChanges: 'Kàshé-nà',
    saving: 'Kàshé-nà...',
    saveChanges: 'Kàshé-nà',
    saved: 'Kàshé-nà',
    replaceValue: 'Kàshé-nà',
    openDocs: 'Yé kàshé-nà',
    clearField: key => `Kàshé ${key}`,
    enableAria: name => `Kàshé ${name}`,
    disableAria: name => `Kàshé ${name}`,
    platformEnabled: name => `${name} fawta`,
    platformDisabled: name => `${name} dangata`,
    restartToApply: 'Kàshé-nà',
    setupSaved: name => `${name} saita ruɗum`,
    restartToReconnect: 'Kàshé-nà',
    keyCleared: key => `${key} safaa`,
    setupUpdated: name => `${name} setup ɗa sabo.`,
    failedUpdate: name => `Kàshé ${name}`,
    failedSave: name => `Kàshé ${name}`,
    failedClear: key => `Kàshé ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Ɗabo webhooks...',
    loading: 'Dawalo webhooks...',
    loadFailed: 'Webhooks ya gafu loading',
    hint: 'Subscription canza yana hot-reload daidai da receiver ya fashi. Subscription da aka kama ba sa karɓi abin da ke zuwa.',
    empty: 'Bai tsaya da webhook subscription ba.',
    disabledTitle: 'Webhook receiver aka kama',
    disabledBody:
      'Webhooks gina muhimman gateway platform ne. Kholoma su anan don karɓi abokin HTTP da ke zuwa; kanal tashin hulɗe kawai ana buƙatar su idan subscription ya deliver zuwa Telegram, Discord, Slack ko wata kanal.',
    enable: 'Kholoma webhooks',
    enabling: 'Ana kholoma...',
    enableRow: 'Kholoma',
    disableRow: 'Kama',
    delete: 'Ɗabe',
    deleting: 'Ana ɗabe...',
    deleted: 'Webhook an ɗabe',
    deleteTitle: 'Ɗabe webhook',
    deleteDescPrefix: 'Za a ɗabe gaba ɗaya',
    deleteDescSuffix: '. Za a iya mayar da shi ba.',
    newSubscription: 'Sabuwar subscription',
    restarting: 'Gateway na sake farawa...',
    restartNeeded: 'An kholoma webhooks, amma gateway kana buƙatar sake farawa kafin receiver ya iya fito online.',
    restartGateway: 'Sake farawa gateway',
    restartingGateway: 'Ana sake farawa...',
    enabledRestarting: 'An kholoma webhooks; gateway na sake farawa...',
    all: '(duka)',
    deliverOnly: 'kawai ya deliver',
    createdTitle: 'Anƙirƙiri subscription',
    createdSecretHint: 'Kwafi secret yanzu — gani shi ne kawai.',
    secretOnce: 'Secret (za a nuna sauɗa)',
    done: 'Kammala',
    fieldName: 'Suna',
    fieldNamePlaceholder: 'misali `github-push`',
    subscriptions: (count: number) => `Rijista (${count})`,
    enabled: (name: string) => `Cidǝna: "${name}"`,
    disabled: (name: string) => `Gǝltǝna: "${name}"`,
    deleteFailed: (name: string) => `Ba a iya goge "${name}" ba`,
    toggleFailed: (name: string) => `Ba a iya sabunta "${name}" ba`,
    restartFailed: (detail: string) => `Ba a iya sake kunna Gateway ba${detail}`,
    webhookUrl: 'URL na webhook',
    fieldDescription: 'Bayani',
    fieldDescriptionPlaceholder: 'Menene wannan webhook yake yi (zaɓi)',
    fieldEvents: 'Ayyuka',
    fieldEventsPlaceholder: 'da koma, barshi a fili don duka',
    fieldSkills: 'Goni',
    fieldSkillsPlaceholder: 'sunaye na ƙwarewa da koma (zaɓi)',
    fieldDeliver: 'Isar da zuwa',
    fieldDeliverOnly: 'Isar da nauyin kawai',
    fieldPrompt: 'Umarni',
    fieldPromptPlaceholder: 'Umarnin ga agent lokacin da wannan webhook ya faru (zaɓi)',
    nameRequired: 'Ana buƙatar suna',
    create: 'Ƙirƙiri',
    creating: 'Ana ƙirƙira...',
    created: 'An ƙirƙira',
    createFailed: (detail: string) => `Ba a iya ƙirƙira: ${detail}`,
    copy: 'Kwafa',
    deliverOptions: {
      log: 'Rikodi',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imel',
      github_comment: 'Sharhi na GitHub'
    }
  },
  composer: {
    transcribingDictation: 'Rubutamun saƙa',
    voiceDictation: 'Rubutamun da murya',
    speakReplies: 'Karanta amsa da murya',
    stopSpeakingReplies: 'Daina karanta amsa da murya',
    lookupLoading: 'Neman…',
    lookupNoMatches: 'Babu wani daidai.',
    lookupTry: 'Gwasa',
    lookupOr: 'ko',
    commonCommands: 'Umarnin da aka fi amfani',
    hotkeys: 'Maƙanin keyboard',
    helpFooter: 'buɗe babban panel · backspace ya rufe',
    commandDescs: {
      '/help': 'c完整 dukan umarni da maƙanin keyboard',
      '/clear': 'fara sabin zaman',
      '/resume': 'koma da zaman da aka yi',
      '/details': 'sarrafa matakin bayanai',
      '/copy': 'kopyo abin da aka zaɓi ko sashi na ƙarshe na mai ba da amsa',
      '/quit': 'fita daga OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'files, folders, urls, git',
      'composer.slash': 'palette na slash command',
      'composer.help': 'wannan taɗaƙin bayanai (delete ya rufe)',
      'composer.sendNewline': 'aika · Shift+Enter don sabin layi',
      'composer.sendQueued': 'aika wanda ke jiran bayan',
      'keybinds.openPanel': 'dukan gafaran keyboard',
      'composer.cancel': 'rufe popover · sanya run ya tsaya',
      'composer.history': 'zaƙo popover / tarihi'
    },
    attachUrlTitle: 'Haɗa URL',
    attachUrlDesc: 'OpenAmer zai ɗauke shafi ya kuma ya shi amma shafi a cikin bayanan wannan zance.',
    urlPlaceholder: '`https://example.com/post`',
    urlHintPre: 'URL kǝllǝge kǝlǝ, misali ',
    attach: 'Haɗa',
    attachmentOnly: 'Zance kawai na haɗawa',
    emptyTurn: 'Zance babu komai',
    editingInComposer: 'Ana gyara a cikin composer',
    editingQueuedInComposer: 'Ana gyara wanda ke jiran a cikin composer',
    queueEdit: 'Gyara',
    queueSendNext: 'Na gaba',
    queueSend: 'Aika',
    queueResume: 'Koma',
    queueResumeTip: 'An tsaya da Stop — komo da aika zancen da ke jiran',
    message: 'Sandǝ',
    placeholderStarting: 'OpenAmer ciltǝgǝ...',
    placeholderReconnecting: 'OpenAmer ro kǝltǝgǝ…',
    placeholderFollowUp: 'Follow-up rum',
    startVoice: 'Voice wuro ciltǝ',
    queueMessage: 'Sandǝ gǝla',
    steer: 'Run dǝ steertǝ',
    stop: 'Sǝmtǝ',
    send: 'Rum',
    speaking: 'Wurogǝ',
    transcribing: 'Rubutǝgǝ',
    thinking: 'Tǝmǝgǝ',
    muted: 'Sǝmtǝ',
    listening: 'Kǝntǝgǝ',
    muteMic: 'Mikrofon sǝmtǝ',
    unmuteMic: 'Mikrofon ciltǝ',
    wakingProfile: profile => `Tashi ${profile}…`,
    newSessionPlaceholders: [
      'Mene ne muke gina?',
      'Bada OpenAmer aiki',
      'Me ke cikin zuciyarka?',
      'Bayanin abin da kake bukata',
      'Me ya kamata mu magance?',
      'Tambayi komai',
      'Fara da burin'
    ],
    followUpPlaceholders: [
      'Aika ci gaba',
      'Labar dəga tsa',
      'Ro gyara',
      'Mənəm səro?',
      'Ciɗa',
      'Awo səro tu',
      'Gyara wala ciɗa'
    ],
    stopListening: 'Nəmɗe basə ka sələm',
    stopShort: 'Basə',
    endConversation: 'Səwu ndəro kare',
    endShort: 'Kare',
    stopDictation: 'Rubutu basə',
    queued: count => `${count} Jəro`,
    queuedPaused: count => `${count} Saara — durjin`,
    attachments: count => `${count} haɗam${count === 1 ? '' : 's'}`,
    queueDelete: 'Tila',
    queueStuckTitle: 'Saara ndiyandiya kəlama ma',
    queueStuckBody: 'Saara kəɲa durjin kəlama kəlama diyama. Saara ra saara-ya — tilandi kəlama ndiyandiya.',
    previewUnavailable: 'Nəmudəjə ndaya ma',
    previewLabel: label => `Nəmudəjə ${label}`,
    couldNotPreview: label => `${label} nəmudəjə kəlama ma`,
    removeAttachment: label => `${label} tila`,
    dictating: 'Kəlama diyama',
    preparingAudio: 'Sauti kəlama gəmbe',
    speakingResponse: 'Ndiyandiya kəlama kəlama',
    readingAloud: 'Karuwa kani',
    themeSuggestions: 'Koyon njiye njiye desktop',
    noMatchingThemes: 'Ndai koyon njiye.',
    themeTryPre: 'Yanda ',
    themeTryPost: '.',
    attachLabel: 'Sura',
    files: 'Fayiluni…',
    folder: 'Fodola…',
    images: 'Surauni…',
    pasteImage: 'Sura kani',
    url: 'URL…',
    promptSnippets: 'Koyon prompt…',
    tipPre: 'Koyon: kura ',
    tipPost: ' don kani fayiluni.',
    snippetsTitle: 'Koyon prompt',
    snippetsDesc: 'Kura prompt kani don kani composer.',
    dropFiles: 'Kura fayiluni don kani',
    dropSession: 'Kura don kani link chat',
    snippets: {
      codeReview: {
        label: 'Karuwa code',
        description: 'Karuwa kani change kani don regressions, edge cases, kani tests.',
        text: 'Karuwa kani don bugs, regressions, kani tests.'
      },
      implementationPlan: {
        label: 'Plan implementation',
        description: 'Kura plan kani don kani code don diff kani stay focused.',
        text: 'Kura concise implementation plan kani don kani change code.'
      },
      explainThis: {
        label: 'Karuwa kani',
        description: 'Karuwa kani code kani work kani link kani fayiluni.',
        text: 'Karuwa kani work kani kura kani fayiluni.'
      }
    },
    promptLab: {
      title: 'Kusudɤnɤm lab',
      description: 'Ɲura, bɤri bɤrɤ mbaso wallo, nɤy own kusudɤnɤm sava.',
      searchPlaceholder: 'Kusudɤnɤm Ɲura',
      saved: 'Kusudɤnɤm sava',
      savedEmpty: 'Kusudɤnɤm sava tsɤnɤma',
      topicsTitle: 'Mbaso',
      showLess: 'Kamɤ ɤnɤ',
      showMore: 'Duɤ ɤnɤ',
      filterAll: 'Doo',
      filterCore: 'OpenAmer',
      filterOwn: 'Nɤy',
      empty: 'Kusudɤnɤm tsɤnɤ ɤnɤ',
      emptyHint: 'Mbaso bɤrɤ ɨri nɤy, nɤy Ɲura ɣɤ.',
      newPrompt: 'Kusudɤnɤm Ənɤ',
      newPromptTitle: 'Ɓɤnɤ',
      newPromptBody: 'Kusudɤnɤm kalakɤ [placeholders] walo',
      savePrompt: 'Kusudɤnɤm sava',
      cancelPrompt: 'Wɤsɤ',
      bookmark: 'Kusudɤnɤm bookmark ɨnɤ',
      unsavePrompt: 'Bookmark ɣɤ',
      removePrompt: 'Kusudɤnɤm ɣɤ',
      suggestedByCore: 'OpenAmer wallɤ ɨnɤ',
      createdByYou: 'Nɤy ɨnɤ',
      insertHint: 'Kusudɤnɤm ɨnɤ, ɤnɤ composer wallo ɨri.',
      topics: {
        analyze: 'Ɲura ɨɣɤ',
        ask: 'Unyu',
        assist: 'Madaki',
        followUp: 'Unyu-u-kunda',
        code: 'Kod',
        create: 'Yanda',
        edit: 'Yandawa',
        learn: 'Koyao',
        optimize: 'Yandao-kunda',
        personalize: 'Yandao-kunda-na-kunda',
        prepare: 'Yandao-kunda-na-kunda',
        troubleshoot: 'Yandao-kunda-na-kunda'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Yandao AI-assisted analysis kunda manual analysis for [purpose]: strengths, blind spots, and which method wins for which case.',
          title: 'Yandao AI kunda manual analysis'
        },
        'compare-options': {
          body: "Jiyu fa'idai da mummuna na [Option A] da [Option B] na [project] a cikin irin ka'idodin, sannan bada shawara daya tare da dalili.",
          title: 'Yandao options A and B'
        },
        'compare-history': {
          body: 'Kwatanta yadda [projects or approaches] suka yi a cikin [time range] kuma fitar da darussan da har yanzu ke aiki.',
          title: 'Yandao past performance'
        },
        'summarize-differences': {
          body: 'Taƙaita bambance-bambancen [tool 1] da [tool 2] don [use case] a tebur: ikon, kuɗi, ƙoƙari, haɗari.',
          title: 'Taƙaita bambance-bambancen kayan aiki'
        },
        'root-cause': {
          body: 'Bincika [symptom] kuma raba tushen matsala daga tasirin gefe. Don kowanne shakku, ambaci gwajin da zai karya shi.',
          title: 'Yandao cause kunda symptom'
        },
        'measure-claim': {
          body: "Ƙididdigar ta [claim]. Ɗefine ma'auni da zai tabbatar ko ya musanta, sannan gudanar da shi da bayar da lamba.",
          title: "Canza ƙididdigar zuwa ma'auni"
        },
        'clarify-scope': {
          body: 'Kafin aiwatar da [task], tambaye ni tambayoyi biyar da amsoshinsu za su fi canza zane.',
          title: 'Bayyana kafin gini'
        },
        'challenge-assumptions': {
          body: 'Kure kwayen kwayen nani plan nni kure [area]. Kure nani kwayen nani kure kwayen, nani kwayen nani kwayen.',
          title: 'Kure kwayen nani kure'
        },
        'whats-missing': {
          body: 'Nani kure nani [goal] kure? Kure nani kwayen nani kwayen, tests, docs, nani error handling kure.',
          title: 'Nani kure nani kure'
        },
        'decision-record': {
          body: 'Kure decision record kure [decision]: context, options, choice, consequences, nani nani kure reverse.',
          title: 'Kure decision record'
        },
        'second-opinion': {
          body: 'Kure skeptical reviewer nani [plan or code]. Nani kure kure break, nani kure guard nani kure?',
          title: 'Kure second opinion'
        },
        'plan-my-day': {
          body: 'Kure open work nani project nni kure impact, nani kure three things nani kure today, nani reason.',
          title: 'Plan day nni'
        },
        'summarize-thread': {
          body: 'Summarize conversation nni: decisions, open questions, nani nani kure next. Kure under 150 words.',
          title: 'Summarize thread nni'
        },
        'draft-reply': {
          body: 'Draft reply nani [message] nani voice nni: short, factual, no filler. Kure one thing nani kure from them.',
          title: 'Draft reply'
        },
        checklist: {
          body: 'Kure [goal] nani ordered checklist nani verification step per item, nani nothing kure done without evidence.',
          title: 'Kure checklist'
        },
        'meeting-notes': {
          body: 'Kure notes nni action items nani owner nani next step, nani kure nani undecided.',
          title: 'Lura zuwa ayyuka'
        },
        'resume-work': {
          body: 'Read current state nani project nni nani kure where we stopped, nani kure verified, nani single next step.',
          title: 'Ci gaba daga inda muka tsaya'
        },
        'find-open-todos': {
          body: 'Search project nni for TODO, FIXME nani half-finished code paths, nani rank them by risk.',
          title: 'Nemo ƙarewar buɗe'
        },
        'recap-session': {
          body: 'Recap last session nani [topic]: nani kure changed on disk, nani kure claimed, nani nani kure proof.',
          title: 'Recap last session'
        },
        'catch-up-changes': {
          body: 'Show me nani kure changed nani repo nni since [date or commit] nani separate behaviour changes from refactors nani formatting.',
          title: 'Samu canje-canje'
        },
        'restore-context': {
          body: 'Sake gina yanayin nawa don [task] daga repo da bayanai: abin da yake yi, yadda ake gwada shi, da inda yakan fadi.',
          title: 'Mayar da yanayin nawa'
        },
        'code-review': {
          body: 'Bincika canjin yanzu don koma baya, yanayi marasa, da gwaje-gwaje da suka bace. Bayyana sakamako da tsanani, tare da fayil da layi.',
          title: 'Binciken lamba'
        },
        'implementation-plan': {
          body: 'Rubuta shirin aiwatarwa mai gajeren lokaci kafin ka yi aiki da lamba: fayiloli, tsari, haɗari, da tabbatar da kowane mataki.',
          title: 'Shirin aiwatarwa'
        },
        'explain-this': {
          body: 'Bayanin yadda yake aiki da nuna mahimman fayiloli: maki, gudun bayanai, da ɓangaren da ba a fahimta ba.',
          title: 'Bayanin wannan lamba'
        },
        'write-tests': {
          body: 'Rubuta gwaje-gwaje da canjin ya bace, ciki har da daya da ya kasa kafin gyara. Gudanar da su da nuna sakamako.',
          title: 'Rubuta gwaje-gwaje da suka bace'
        },
        'find-bug': {
          body: 'Nemo dalilin [symptom] ya faru. Gina hasashe, tabbatar ko kashe ta da auna, sai ka canza lamba.',
          title: 'Nemo kuskure'
        },
        'tighten-diff': {
          body: 'Rage canjin zuwa mafi karancin bambanci da ke warware matsala. Jerin abin da za ka bar da dalili.',
          title: 'Riƙe bambanci ƙanana'
        },
        'scaffold-feature': {
          body: 'Gina [feature] daga farko zuwa ƙarshe: samfurin bayanai, maki, gwaje-gwaje da takardu. Saka sunan kowane fayil da ka ƙirƙira.',
          title: 'Gina fasali'
        },
        'write-readme': {
          body: 'Rubuta README don wannan aikin: abin da yake yi, yadda ake gudanar da shi, yadda ake tabbatar da aiki, da iyakokin da aka sani.',
          title: 'Rubuta README'
        },
        'api-endpoint': {
          body: 'Ƙara hanyar shiga don [resource]: hanya, tantancewa, yanayi na kuskure da gwaji kowane yanayi. Bi tsarin da ke akwai.',
          title: 'Ƙara hanyar shiga'
        },
        'ui-component': {
          body: 'Gina [component] da kayan aiki na yanzu: yanayi na lodawa, babu, kuskure da cikakke, da damar keyboard.',
          title: 'Gina wani bangare na UI'
        },
        'sample-data': {
          body: 'Haɗa bayanai na gaske don [entity]: layi 20 da ke nuna yanayi marasa da UI dole ta tsira.',
          title: 'Haɗa bayanai'
        },
        'rename-across': {
          body: "Canja [old name] zuwa [new name] a ko'ina inda ake amfani da shi, ciki har da gwaje-gwaje, takardu da saituna. Nuna jerin kafin gyara.",
          title: 'Canja a dukkanin lambar'
        },
        'extract-function': {
          body: 'Fitar da [block] zuwa aikin da aka ba da suna tare da gwaji. Ci gaba da halayen daidai kuma bayyana dalilin sunan.',
          title: 'Fitar da aiki'
        },
        'migrate-api': {
          body: 'Matsar da [call site] zuwa [new API]. Jera bambanci na halayya kuma rufe kowannensu da gwaji.',
          title: 'Matsar zuwa sabon API'
        },
        'update-deps': {
          body: 'Sabunta [dependency] zuwa sabon sigar da ta dace, gudanar da gwaje-gwaje, kuma bayar da abin da ya lalace tare da bambanci da ya gyara.',
          title: 'Sabunta dogaro'
        },
        'format-pass': {
          body: 'Gudanar da mai tsara a [path] a matsayin canji daban don canji na gaba ya zama mai karantawa. Nuna cewa bambanci ne kawai na tsara.',
          title: 'Gudanar da mai tsara kawai'
        },
        'tour-codebase': {
          body: 'Bada mini zagaye na karanta wannan lambar: fayilolin biyar da suka fi bayyana, a tsari daidai, tare da jimla guda ɗaya kowanne.',
          title: 'Gudun kod baz'
        },
        'teach-concept': {
          body: 'Koyar da ni [concept] daga abin da na sani game da [related thing], tare da misali da fashi',
          title: "Koyar da ni ma'ana"
        },
        'trace-dataflow': {
          body: 'Bin [value] daga shiga tsari zuwa ajiye da fitar. Saka kowanne mataki ta fayil da aiki',
          title: 'Bin tura bayanai'
        },
        'quiz-me': {
          body: 'Tambayi ni game da [topic] da tambayoyi biyar masu tsanani, sannan fadi waɗanda ban gane ba',
          title: 'Tambayi ni'
        },
        'reading-list': {
          body: 'Bada jerin karatu mai gajeren kan [topic]: asalin tushe farko, abin da yake amsa da abin da ba ya amsa',
          title: 'Kirkiri jerin karatu'
        },
        'profile-hotpath': {
          body: 'Bincika [path or function] da saka uku na sama da lambobi. Ba canza komai har sai an maimaita auna',
          title: 'Bincika hanyar zafi'
        },
        'reduce-tokens': {
          body: 'Raba kudin token na [prompt or request] da rabi ba tare da rasa bangarorin da ke canza amsa ba. Nuna kafin da bayan',
          title: 'Rage kudin token'
        },
        'cache-plan': {
          body: 'Zayyana cache na [call]: maɓalli, karya, hadari, da gwaji da ke tabbatar da ba zai faru ba',
          title: 'Kure cache'
        },
        'query-tuning': {
          body: 'Yat [query] kure, kure plan nji nji. Idon plan kure kure, kure nji kure.',
          title: 'Yat query'
        },
        'bundle-size': {
          body: 'Kure nji [bundle] kure [size] nji, kure nji kure. Kure size nji.',
          title: 'Kure bundle'
        },
        'set-tone': {
          body: 'Kure nji [tone, e.g. blunt and short]. Kure code nji commits English.',
          title: 'Kure tone'
        },
        'set-format': {
          body: 'Kure result nji, kure nji three lines. No preamble, no summary.',
          title: 'Kure answer format'
        },
        'define-boundaries': {
          body: 'Kure rules project: always [do this], never [do that]. Kure nji.',
          title: 'Kure do nji do not'
        },
        'remember-context': {
          body: 'Kure context: [fact]. Kure nji future sessions.',
          title: 'Kure context'
        },
        'explain-my-style': {
          body: 'Kure messages nji describe working style five points, kure nji change.',
          title: 'Kure style'
        },
        'release-checklist': {
          body: 'Kure release checklist [version]: verified, ships, announced, rollback trigger.',
          title: 'Jerin binciken sakin'
        },
        'migration-plan': {
          body: 'Kure migration plan [change]: steps, runs twice, verify stage.',
          title: 'Shirin canji'
        },
        'test-plan': {
          body: 'Kure test plan [feature]: cases, one test, first write.',
          title: 'Shirin gwaji'
        },
        'risk-register': {
          body: 'Kure risks [plan] likelihood, impact, early signal.',
          title: 'Rajistar hadari'
        },
        'rollback-plan': {
          body: 'Kure rollback plan [change]: steps back, data preserved, prove rollback.',
          title: 'Shirin dawowa'
        },
        'debug-repro': {
          body: 'Yidun kanyen nji nji [bug] kani kanda kani, kanda kani kanda. Adu kanda kanda kanda kanda.',
          title: 'Yidun kanyen nji'
        },
        'read-stacktrace': {
          body: 'Yidun stack trace nji, kanda kanda kanda, kanda kanda kanda.',
          title: 'Yidun stack trace nji'
        },
        'flaky-test': {
          body: 'Yidun kanda [test] kani: kanda kanda kanda? Yidun kanda, kanda kanda.',
          title: 'Yidun kanda test'
        },
        'env-diff': {
          body: 'Yidun kanda [thing] kani kanda kanda: versions, paths, env vars, permissions.',
          title: 'Yidun kanda environments'
        },
        'recover-state': {
          body: 'Kanda nji: [symptom]. Yidun kanda, kanda, kanda kanda.',
          title: 'Yidun kanda state'
        }
      }
    }
  },
  shell: {
    gatewayMenu: {
      gateway: 'Baɓoŋ',
      connected: 'Ta naɗa',
      connecting: 'Naɗa…',
      offline: 'Ba intanet ba',
      inferenceReady: 'An sani ya shirya',
      inferenceNotReady: 'Ba a shirya ba',
      checkingInference: 'Duba sani…',
      disconnected: 'Ba naɗa ba',
      openSystem: 'Buɗe tsarin panel',
      recentActivity: 'Aiki da aka yi kwanan nan',
      viewAllLogs: 'Duba duk rajista →',
      messagingPlatforms: 'Manzawa dandalin',
      connection: label => `Haɗi: ${label}`
    },
    approvalMode: {
      title: 'Yanayin tabbaci',
      manual: 'Hannu',
      manualDescription: 'Tambaya kafin aiki da yake buƙatar tabbaci',
      smart: 'Ƙarfi',
      smartDescription: 'Ƙararfi aiki da tambaya idan an buƙata',
      off: 'Aƙe',
      offDescription: 'Gudawa tare da babu faɗaɗin tabbaci',
      ariaLabel: mode => `Yanayin yarda: ${mode}`
    },
    statusbar: {
      unknown: 'Ba san ba',
      restart: 'sake fara',
      update: 'sake sabunta',
      updateInProgress: 'Sabuntawa tana',
      closeCommandCenter: 'Rufe Cibiyar Sarƙawa',
      openCommandCenter: 'Buɗe Cibiyar Sarƙawa',
      showTerminal: 'Nuna mishi',
      hideTerminal: 'Ɗe mishi',
      gateway: 'Baɓoŋ',
      gatewayReady: 'shirya',
      gatewayNeedsSetup: 'buƙatar tsarawa',
      gatewayChecking: 'duba…',
      gatewayConnecting: 'naɗa…',
      gatewayOffline: 'ba intanet ba',
      gatewayRestarting: 'sake fara…',
      gatewayTitle: '`OpenAmer` sanin yanayin Baɓoŋ',
      agents: 'Masu aiki',
      closeAgents: 'Rufe masu aiki',
      openAgents: 'Buɗe masu aiki',
      openCron: 'Buɗe aiki na Cron',
      webhooks: 'Webhukə',
      openWebhooks: 'ƴini webhukə',
      starmap: 'Ɓənɗa ase',
      openStarmap: 'ƴini Ɓənɗa ase',
      turnRunning: 'Ɖiɓe',
      currentTurnElapsed: 'Wasti yiɓe turn',
      contextUsage: 'Ɓənɗa ɗikwa',
      contextUsagePanel: {
        categories: {
          conversation: 'Wǎ ɓənɗa',
          memory: 'Ɓənɗa',
          rules: 'Ɓərɗa',
          skills: 'Ɖaɓe',
          subagent_definitions: 'Ɓərɗa subagent',
          system_prompt: 'Ɓənɗa prompt',
          tool_definitions: 'Ɓərɗa kwan',
          mcp: 'MCP'
        },
        empty: 'Fɗa Ɓənɗa',
        loading: 'Ɖiɓe Ɓərɗa…',
        title: 'Ɓənɗa ɗikwa',
        percentFull: percent => `${percent}% cikǝ`,
        tokenSummary: (used, max) => `${used} / ${max} Tokǝn`
      },
      openContextUsage: 'ƴini Ɓənɗa ɗikwa',
      session: 'Kən',
      runtimeSessionElapsed: 'Wasti yiɓe kən',
      yoloOn: 'YOLO ON — kwan ɗaɗa kənɗe ndiɓe bɔɓi. Click ka ɓuɓa. Shift+click ka ɓuɓa yiɓe.',
      yoloOff: 'YOLO OFF — click ka kwan ɗaɗa kənɗe ndiɓe bɔɓi. Shift+click ka ɓuɓa yiɓe.',
      modelNone: 'fɗa',
      noModel: 'fɗa model',
      switchModel: 'Aɗa model',
      openModelPicker: 'ƴini model',
      modelPinned: 'Kaɗa nəm; wǎ ɓənɗa mɓini kənɗe nne Settings default',
      commitsBehind: (count, branch) => `${count} aikata${count === 1 ? '' : 's'} baya ${branch}`,
      desktopVersion: version => `OpenAmer Tebur v${version}`,
      backendVersion: version => `Baya v${version}`,
      clientLabel: version => `Client v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Bula: ${host}`,
      connectionCloud: host => `Kaw: ${host}`,
      connectionCloudTooltip: host => `OpenAmer Kaw-da ${host}-ga haɗi · kulumgo don sarrafa`,
      connectionSshTooltip: host => `SSH-ro ${host}-ga haɗi · kulumgo don sarrafa`,
      connectionRemoteTooltip: host => `Remote backend ${host}-ga haɗi · kulumgo don sarrafa`,
      backendLabel: version => `Backend v${version}`,
      commit: sha => `Commit ${sha}`,
      branch: branch => `Branch ${branch}`,
      subagents: count => `${count} wakil${count === 1 ? '' : 's'}`,
      failed: count => `${count} kasa`,
      running: count => `${count} tǝlǝn`,
      cron: 'Lokaci',
      modelTitle: (provider, model) => `Misali · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    modelOptions: {
      high: 'Dǝga',
      xhigh: 'Dǝga kura',
      max: 'Kǝla',
      ultra: 'Dǝga kura kǝla',
      updateFailed: 'Model option sǝbǝntǝ bawo',
      fastFailed: 'Mode hǝra sǝbǝntǝ bawo',
      noOptions: 'Model adǝbe option ba',
      options: 'Zaɓiye',
      thinking: 'Tunani',
      fast: 'Maza',
      effort: 'Kokari',
      minimal: 'Karami',
      low: 'Kasa',
      medium: 'Matsakaici'
    },
    windowControls: 'Winda kontrolwa',
    paneControls: 'Pane kontrolwa',
    appControls: 'App kontrolwa',
    modelMenu: {
      search: 'Modelwa cǝkǝ',
      noModels: 'Modelwa tǝmǝndi ba',
      editModels: 'Modelwa gyara…',
      refreshModels: 'Modelwa sabuntǝ',
      fast: 'Hǝr'
    }
  },
  rightSidebar: {
    files: 'Fayil system',
    noFolderSelected: 'Fɗa kura zəri',
    changeCwdTitle: 'Aɗa working directory',
    remotePickerTitle: 'Zəri remote kura',
    remotePickerDescription: 'ƴini kura backend ɗina.',
    remotePickerSelect: 'Zəri kura',
    openFolder: 'ƴini kura',
    refreshTree: 'Səɗaɓe tree',
    collapseAll: 'Ɓuɓa kura fɗa',
    aria: 'Sidebar kanǝgǝ',
    panelsAria: 'Sidebar kanǝgǝ panelza',
    previewUnavailable: 'Nzǝma bawo',
    noProjectTitle: 'Project bawo',
    noProjectBody: 'Sǝmganǝ project fayilza nzǝmtǝ, sǝbǝntǝza review.',
    noProjectOpen: 'Project sǝmganǝ bawo',
    noDiffs: 'Diff bawo',
    unreadableTitle: 'Karǝntǝ bawo',
    emptyTitle: 'Bawo',
    emptyBody: 'Folder adǝ bawo.',
    treeErrorTitle: 'Tree asǝ',
    treeErrorBody: 'Fayil tree asǝ folder adǝ nzǝmtǝ.',
    tryAgain: 'Jarǝbtǝ kǝlǝ',
    loadingTree: 'Fayil tree aŋga',
    loadingFiles: 'Fayilza aŋga',
    terminalHide: 'Terminal nǝmǝ',
    terminalsAria: 'Terminalza',
    terminalNew: 'Terminal yeyi',
    terminalCloseOthers: 'Kǝlǝktǝ kǝlǝ',
    terminalCloseAll: 'Kǝlǝktǝ kǝla',
    addToChat: 'Sǝmtǝ chat ro',
    terminal: 'Kǝla',
    folderTip: cwd => `${cwd} — dǝba ngǝn sǝmta fayil`,
    couldNotPreview: path => `Ba ru ${path}`,
    unreadableBody: error => `Ba karanta fayil adǝ (${error}).`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer credit bawo',
    fallbackMessage: 'Ni account credit bawo. Credit sǝwa ka cida.',
    openBilling: 'Billing budu',
    addCredits: 'Credit sǝwa',
    dismiss: 'Kǝla',
    titleProvider: provider => `Kreditin a-na-futa — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Sidebar tǝm',
    showSidebar: 'Sidebar nǝm',
    search: 'Cǝktǝ',
    searchTitle: 'Session, view, amma action cǝktǝ',
    swapSidebarSides: 'Sidebar side swap',
    swapSidebarSidesTitle: 'Session amma file browser side swap',
    hideRightSidebar: 'Right sidebar tǝm',
    showRightSidebar: 'Right sidebar nǝm',
    muteHaptics: 'Haptics mute',
    unmuteHaptics: 'Haptics unmute',
    openSettings: 'Settings budu',
    openStarmap: 'Memory graph budu',
    openKeybinds: 'Keyboard shortcut',
    layoutEditorTitle: 'Layout editor — ⌘-click layout reset',
    layoutEditor: 'Layout karshe',
    minimize: 'Yini',
    maximize: 'Fari',
    closeWindow: 'Futa'
  },
  starmap: {
    title: 'Hankali zəllə',
    close: 'Hankali zəllə təgə',
    refresh: 'Səwande',
    memory: 'Hankali',
    filterAll: 'Ro',
    filterUsed: 'Amal nzə',
    filterLearned: 'Səbə',
    viewGraph: 'Zəllə',
    loadFailed: 'Hankali zəllə tuwalbe kələbe',
    loading: 'Tuwalnen…',
    emptyTitle: 'Səbəbe gadə',
    emptyDesc: 'OpenAmer kəmgəwa nda hankaliwa amma awoye shi, adawo nəmkəna.',
    share: 'Hərə zəgə',
    shareHint: 'Kod kəŋtə hərə zəgəbe, walla dəktə tuwalbe. Aga layout ro, hankali walla kəmgə katəba abɛ.',
    shareTitle: 'Hərə kəntə / kəsə',
    sharePlaceholder: 'Hərə kod dəktə…',
    copy: 'Hərə kod kəŋtə',
    copied: 'Kəŋtəna!',
    importMap: 'Hərə kəntə',
    importBtn: 'Tuwal',
    importEmpty: 'Hərə kod dəktə tuwalbe.',
    importedBadge: 'hərə kəntəna',
    resetToMine: 'Səkin hərənyi',
    subtitle: (nodes, clusters) => `${nodes} kwarewa a cikin ${clusters} rukuni`,
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'}i inneun jidoreul bulleowatseumnida.`
  },
  agents: {
    close: 'Wakilwa təgə',
    title: 'Iti pəktə',
    subtitle: 'Kura wakil jili amal kəni zəman.',
    emptyTitle: 'Kura wakil jili abɛ',
    emptyDesc: 'Zəman amal nzəbe wakilwa yikəna, kura wakilwa nda progress aŋa nəmkəna.',
    running: 'Tətəna',
    failed: 'Kəsa',
    done: 'Kəntə',
    streaming: 'Təkkəna',
    files: 'Fayilwa',
    ageNow: 'kəni',
    moreFiles: count => `+${count}gaeui chuga pail`,
    delegation: index => `Wiim ${index}`,
    workers: count => `Jageopja ${count}myeong`,
    workersActive: count => `${count}gae hwalseong`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count}gae hwalseong`,
    failedCount: count => `${count} silpae`,
    toolsCount: count => `dogu ${count}gae`,
    filesCount: count => `pail ${count}gae`,
    updatedAgo: age => `${age} eopdeiteudoem`,
    ageSeconds: seconds => `${seconds}cho jeon`,
    ageMinutes: minutes => `${minutes}bun jeon`,
    ageHours: hours => `${hours}sigan jeon`,
    ageDays: days => `${days}il jeon`,
    durationSeconds: seconds => `${seconds}cho`,
    durationMinutes: (minutes, seconds) => `${minutes}bun ${seconds}cho`,
    tokens: value => `${value} tokeun`
  },
  commandCenter: {
    close: 'Ummal cəŋ təgə',
    paletteTitle: 'Ummal fələttə',
    back: 'Kəla',
    searchPlaceholder: 'Cəktə səssiyon, ganawe, aikoki',
    goTo: 'Naa kuru',
    goToSession: 'Naa kuru səssiyon',
    branches: 'Kərawe',
    commands: 'Umuru',
    commandCenter: 'Gadə Umuru',
    appearance: 'Kamanni',
    settings: 'Saiti',
    changeTheme: 'Tema sərtə',
    changeColorMode: 'Launi hali sərtə…',
    pets: {
      title: 'Dabbawa',
      placeholder: 'Cəktə dabbawa…',
      loading: 'Loda petdex gidan hoto…',
      error: 'Petdex gidan hoto ba tə isənyi.',
      staleBackend: 'OpenAmer səkəntə kuru amal dabbawa — ɓangare na baya si təwənyi sifa adə.',
      empty: 'Dabbawa manə jaɓa awo.',
      turnOff: 'Kas',
      turnOn: 'Huɗa',
      installed: 'Shiga',
      generatedTag: 'Kirkira',
      adoptFailed: 'Dabba adə ba za a iya ɗauka ba.',
      toggleFailed: 'Dabba ba za a iya juya ba.',
      noneAvailable: 'Dabbawa awo — səlla tilo kəla kuru shiga.'
    },
    generatePet: {
      title: 'Kirkira dabba',
      placeholder: 'Bayyana dabba don kirkira…',
      promptHint: 'Rubuta bayani, sannan danna Enter don zana kamanni dəgə.',
      readyHint: 'Danna Enter don zana kamanni dəgə daga bayaninka.',
      generate: 'Kirkira',
      generating: 'Ana kirkira…',
      retry: 'Sake gwadawa',
      hatch: 'Ƙyanƙyasa',
      spawning: 'Ana haihuwa…',
      hatching: 'Ana ƙyanƙyasar dabbar ka…',
      hatchingSub: 'Ana rayar da ita…',
      hatched: 'Ya ƙyanƙyasa!',
      hatchComposing: 'Ana haɗa shi…',
      hatchSaving: 'Kusan ƙarewa…',
      namePlaceholder: 'Sa wa dabbar ka suna',
      staleBackend: 'OpenAmer sabunta don kirkira dabbawa.',
      hatchRow: (_state, done, total) => `Rubuta frame ${done} daga ${total}…`,
      backgroundHint: 'Kà wùnà wùnà — OpenAmer kà wùnà kàrà kà wùnà.',
      slowProviderHint: 'À wùnà kàrà kà wùnà.',
      remix: 'Rìmìx',
      remixConfirmTitle: 'Rìmìx wùnà kàrà?',
      remixConfirmBody: 'À wùnà kàrà kà wùnà kàrà kà wùnà. À wùnà kàrà kà wùnà.',
      genericError: 'Wùnà kàrà — kà wùnà kàrà kà wùnà kà wùnà.',
      referenceImageTooLarge: 'Kàrà kà wùnà kàrà kà wùnà. Kà wùnà kàrà kà wùnà 16 MB.',
      referenceImageInvalid: 'Kà wùnà kàrà kà wùnà kàrà kà wùnà. Kà wùnà kàrà kà wùnà PNG, JPG, WebP, kà GIF.',
      adopt: 'À wùnà',
      startOver: 'Kà wùnà kàrà'
    },
    startInBranch: branch => `${branch}eseo sae daehwa`,
    installTheme: {
      title: 'Kà wùnà kàrà…',
      pageTitle: 'Kà wùnà kàrà',
      placeholder: 'Kà wùnà kàrà VS Code Marketplace...',
      loading: 'Maketpeulleiseu geomsaek jung...',
      error: 'Maketpeulleiseue yeongyeolhal su eopseumnida.',
      empty: 'Ilchihaneun temaga eopseumnida.',
      install: 'Seolchi',
      installing: 'Seolchi jung...',
      installed: 'Seolchi wanryo',
      installs: count => `${count}hoe seolchi`
    },
    settingsFields: 'Seoljeong hangmok',
    mcpServers: 'MCP seobeo',
    archivedChats: 'Bogwandoen chaeting',
    sections: {
      maintenance: 'Yujibosu',
      sessions: 'Sesyeon',
      system: 'Siseutem',
      usage: 'Sayongnyang'
    },
    sectionDescriptions: {
      maintenance: 'Jindan, baekeop, kyureiteo, memori deiteo',
      sessions: 'Sesyeon geomsaek mit gwalli',
      system: 'Sangtae, rogeu, siseutem jak-eop',
      usage: 'Siganbyeol tokeun, biyong, seukil hwaldong'
    },
    nav: {
      newChat: {
        title: 'Sae sesyeon',
        detail: 'Sae sesyeon sijak'
      },
      settings: {
        title: 'Seoljeong',
        detail: 'OpenAmer dèsktòp-ɗe kàrná'
      },
      skills: {
        title: 'kàlàmàwù',
        detail: 'Màlàmàwù, àlàmàwù, ànà MCP sàbàrùwù'
      },
      messaging: {
        title: 'tàlàkàwù',
        detail: 'bàlà Telegram, Slack, Discord, ànà kùlùmà'
      },
      artifacts: {
        title: 'àbàbàràwù',
        detail: 'kàlà kàlàmà àbàbàràwù'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'àlàlàwù pànèlù',
        detail: 'kàlàmà, tùbù, ànà kàlà àlàlàwù'
      },
      system: {
        title: 'sìstìmù pànèlù',
        detail: 'gèètèwè àbàbàr, lògùwù, kàlà kàlà/kàlà kàlà'
      },
      usage: {
        title: 'kàlà pànèlù',
        detail: 'tòkènù, kàlà, ànà màlàmà kàlà'
      }
    },
    providerNavigate: 'kàlà',
    providerSessions: 'àlàlàwù',
    refresh: 'kàlà kàlà',
    refreshing: 'kàlà kàlà...',
    noResults: 'Mā àbàbàràwù kàlàmàwù kàlà.',
    pinSession: 'tùbù àlàlà',
    unpinSession: 'tùbù mā àlàlà',
    exportSession: 'Sesyeon naebonaegi',
    deleteSession: 'Sesyeon sakje',
    noSessions: 'Ajik sesyeoni eopseumnida.',
    gatewayRunning: 'Mesijing geiteuwei silhaeng jung',
    gatewayStopped: 'Mesijing geiteuwei jungjidoem',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Hwalseong sesyeon ${count}`,
    restartGateway: 'Geiteuwei dasi sijak',
    gatewayRestartFailed: 'Geiteuwei dasi sijak silpae.',
    updateOpenAmer: 'OpenAmer eopdeiteu',
    actionRunning: 'silhaeng jung',
    actionDone: 'wanryo',
    actionFailed: 'silpae',
    actionStartedWaiting: 'Jageop sijakdoem, sangtae daegi jung...',
    loadingStatus: 'Sangtae bulleooneun jung...',
    recentLogs: 'Choegeun rogeu',
    noLogs: 'Ajik bullaeon rogeuga eopseumnida.',
    days: count => `${count}il`,
    statSessions: 'Sesyeon',
    statApiCalls: 'API hochul',
    statTokens: 'Tokeun imnyeok/chullyeok',
    statCost: 'Yesang biyong',
    actualCost: cost => `Silje ${cost}`,
    loadingUsage: 'Sayongnyang bullaeoneun jung...',
    noUsage: period => `Choegun ${period}il dongan sayong naeyeogi eopseumnida.`,
    retry: 'Dasi sido',
    dailyTokens: 'Ilbyeol tokeun',
    input: 'Imnyeok',
    output: 'Chullyeok',
    noDailyActivity: 'Ilil hwaldong eopseum.',
    topModels: 'Sangwi model',
    noModelUsage: 'Ajik model sayong naeyeok eopseum.',
    topSkills: 'Sangwi seukil',
    noSkillActivity: 'Ajik seukil hwaldong eopseum.',
    actions: count => `${count}gae dongjak`,
    logFile: 'Rogeu pail',
    logLevel: 'Sujun',
    logSearchPlaceholder: 'Rogeu jul pilteoring...',
    maintenance: {
      runOps: 'Jindan',
      doctor: 'Jindan silhaeng',
      doctorDesc: 'Seolchi, seoljeong, gonggeupja sangtae jeomgeom',
      securityAudit: 'Boan geomsa',
      securityAuditDesc: 'Seoljeonggwa seukireseo wiheom seoljeong geomsa',
      backup: 'Baekeop mandeulgi',
      backupDesc: 'Seoljeong, gieok, seukil, sesyeon apchuk',
      debugShare: 'Dibeogeu gongyu',
      debugShareDesc:
        'Mingam jeongboreul jegeohan bogoseowa rogeureul eopodeuhago gongyu lingkeu batgi (6sigan hu jadong sakje)',
      debugShareRunning: 'Dibeogeu bogoseo eopodeu jung...',
      debugShareLinks: 'Gongyu lingkeu',
      debugShareFailed: 'Dibeogeu gongyu silpae',
      copyLink: 'Lingkeu boksa',
      linkCopied: 'Lingkeu boksa doem',
      curator: 'Seukil gwallija',
      curatorDesc: 'Eijeonteuga saengseonghan oraedoen seukireul bokwanhaneun baekgeuraundeu geomto',
      curatorPaused: 'Ilsi jungji doem',
      curatorActive: 'Hwalseong',
      curatorDisabled: 'Bihwalseong',
      curatorLastRun: when => `Majimak silhaeng ${when}`,
      curatorNeverRan: 'Silhaenghan jeok eopseum',
      pause: 'Ilsi jungji',
      resume: 'Dasi sijak',
      runNow: 'Jigeum silhaeng',
      memoryData: 'Memori deiteo',
      memoryDataDesc: 'Fayilolin kumburi na cikin da ake shigar da su kowace zaure',
      memoryProvider: name => `Mai ba da kayan aiki na yanzu: ${name}`,
      builtinMemory: 'na cikin',
      memoryFile: 'Kumburin agent (MEMORY.md)',
      userFile: 'Profilin mai amfani (USER.md)',
      bytes: size => size,
      empty: 'kali',
      resetMemory: 'Sake gudanar da kumburi',
      resetUser: 'Sake gudanar da profil',
      resetAll: 'Sake gudanar da biyu',
      resetConfirm: target => `Cire ${target}? Ba a iya sake gyara ba.`,
      resetDone: files => `An cire ${files}.`,
      resetFailed: 'Sake gudanar da kumburi ya kasa',
      actionStarted: name => `${name} Sǝmminna — lafzǝ tartǝn...`,
      actionFailed: name => `${name} Sǝmminǝm kǝlasǝ`,
      running: 'Ana aiki...',
      viewLog: 'Bayanan aiki'
    }
  },
  profiles: {
    refreshing: 'Profailwa refresh aŋgǝn',
    default: 'asali',
    env: 'muhit',
    defaultBadge: 'Asali',
    rename: 'Su cǝktǝ',
    renameMenu: 'Su cǝktǝ…',
    editSoul: 'SOUL.md cǝktǝ…',
    copySetup: 'Saitǝm copy',
    copying: 'Copy aŋgǝn...',
    modelLabel: 'Misal',
    skillsLabel: 'Goniwa',
    notSet: 'Set-a bawo',
    soulDesc: 'System shawarta da persona shawarta aŋga profail aŋgǝbe kǝntǝgǝbe.',
    soulOptional: 'Ba tilas',
    soulPlaceholderCloned: 'clone-a',
    soulPlaceholderEmpty: 'kalkal',
    unsavedChanges: 'Cǝktǝwa ba save',
    loadingSoul: 'SOUL.md load aŋgǝn...',
    emptySoul: 'SOUL.md kalkal — persona ruwotǝ...',
    saving: 'Save aŋgǝn...',
    saveSoul: 'SOUL.md save',
    deleteTitle: 'Profail fal?',
    deleteDescPrefix: 'Adǝ falna',
    deleteDescMid: 'da falna aŋgǝbe',
    deleteDescSuffix: 'folda. Adǝ ba yiktǝ.',
    deleting: 'Fal aŋgǝn...',
    createDesc: 'Profailwa OpenAmer muhitwa ba sǝdǝ: config, goniwa da SOUL.md ba sǝdǝ.',
    nameLabel: 'Su',
    cloneFrom: 'Clone kǝn',
    cloneFromNone: "Ba'a (kalkal)",
    cloneFromDesc: 'Config, goniwa da SOUL.md kǝn asili profail aŋga select-a-a copy.',
    cloneFromDefault: 'Clone kǝn asali',
    cloneFromDefaultDesc: 'Config, goniwa da SOUL.md kǝn profail asali cǝbe copy.',
    nameRequired: 'Su tilas.',
    creating: 'Sǝlǝm aŋgǝn...',
    createAction: 'Profail sǝlǝm',
    renameTitle: 'Profail su cǝktǝ',
    renameDescPrefix: 'Su cǝktǝn profail folda da wrapper scriptwa aŋga',
    renameDescSuffix: '.',
    newNameLabel: 'Su bǝlin',
    close: 'Rufe bayanai',
    nameHint: 'Haruffa ƙanana, lambobi, layi, da layin karkace. Dole ne ya fara da harafi ko lamba.',
    title: 'Profayil',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Bincika bayanai...',
    loading: 'Ana loda bayanai...',
    newProfile: 'Sabon bayanai',
    allProfiles: 'Dukkan bayanai',
    showAllProfiles: 'Nuna duk bayanai',
    switchToProfile: name => `Canja zuwa ${name}`,
    manageProfiles: 'Gudanar da bayanai…',
    actionsFor: name => `Ayyuka don ${name}`,
    color: 'Launi…',
    colorFor: name => `Launi don ${name}`,
    setColor: color => `Saita launi ${color}`,
    autoColor: 'Otomatik',
    noProfiles: 'Babu bayanai tukuna.',
    selectPrompt: 'Zaɓi bayanai don ganin cikakkun bayanai.',
    refresh: 'Sabunta bayanai',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Tambayar tsarin / mutum na wannan bayanai.
Barshi a fili don adana ${mode} na asali.`,
    invalidName: hint => `Suna mara inganci. ${hint}`,
    renaming: 'Ana canza suna...',
    created: 'An ƙirƙira bayanai',
    renamed: 'An canza suna bayanai',
    deleted: 'An goge bayanai',
    setupCopied: 'An kwafi umarnin saitin',
    soulSaved: 'SOUL.md an adana',
    failedLoad: 'Ba a iya loda bayanai',
    failedDelete: 'Ba a iya goge bayanai',
    failedCopy: 'Ba a iya kwafi umarnin saitin',
    failedLoadSoul: 'Ba a iya loda SOUL.md',
    failedSaveSoul: 'Ba a iya adana SOUL.md',
    failedCreate: 'Ba a iya ƙirƙira bayanai',
    failedRename: 'Ba a iya canza suna bayanai'
  },
  preview: {
    tab: 'Nzǝma',
    closeOthers: 'Kǝlǝktǝ kǝlǝ',
    closeToRight: 'Kǝlǝktǝ kanǝgǝ',
    closeAll: 'Kǝlǝktǝ kǝla',
    closePane: 'Kǝlǝktǝ nzǝma pane',
    loading: 'Nzǝma aŋga',
    unavailable: 'Nzǝma bawo',
    opening: 'Sǝmganǝ...',
    hide: 'Nǝmǝ',
    openPreview: 'Sǝmganǝ nzǝma',
    openInBrowser: 'Browser cǝn kaltǝ',
    sourceLineTitle: 'Tǝm sǝlǝ-n · shift-click extend-n · drag composer-n',
    source: 'ASLU',
    renderedPreview: 'PRIWIYU',
    diff: 'BAMBATǝ',
    unknownSize: 'Size nənə́',
    binaryTitle: 'Adǝ binary file gade',
    largeTitle: 'File adǝ kura',
    previewAnyway: 'Priwiyu kǝla',
    truncated: '512 KB fǝrǝ yikkǝn.',
    noInlineTitle: 'Inline priwiyu awo',
    edit: 'Gyarǝ',
    editing: 'Gyarǝn',
    unsavedChanges: 'Changes savǝ awo',
    diskChangedTitle: 'File disk cǝn gǝrǝ',
    diskChangedBody: 'File adǝ nǝm kaltǝn cǝn gǝrǝ. Version nǝm cǝn overwrite, walla edits nǝm discard kǝlɛ reload?',
    discardReload: 'Sǝwǝ & reload',
    console: {
      deselect: 'Entry sǝlǝ-n tǝm',
      select: 'Entry sǝlǝ',
      copyFailed: 'Console output kópi awo',
      copyEntry: 'Entry adǝ kópi',
      sendEntry: 'Entry adǝ chat-n sǝndǝ',
      resize: 'Priwiyu console size gǝrǝ',
      title: 'Priwiyu Console',
      sendToChat: 'Chat-n sǝndǝ',
      copySelected: 'Sǝlǝnǝn clipboard-n kópi',
      copyAll: 'Kǝllǝ clipboard-n kópi',
      copy: 'Kópi',
      clear: 'Sǝwǝ',
      empty: 'Console messages awo har yǝ.',
      promptHeader: 'Priwiyu console:',
      sentTitle: 'Chat-n sǝndǝn',
      messages: count => `${count} konsol labar`,
      selected: count => `${count} suɓa-a`,
      sentMessage: count => `${count} log entri ${count === 1 ? 'y' : 'ies'} composer-ǝn nyiǝna`
    },
    web: {
      appFailedToBoot: 'Priwiyu app boot nyi',
      serverNotFound: 'Server awo',
      failedToLoad: 'Priwiyu load nyi',
      tryAgain: 'Əmǝn kǝla',
      restarting: 'OpenAmer restartǝn...',
      askRestart: 'OpenAmer-n server restartǝ-n tsǝ',
      lookingRestart: taskId => `OpenAmer nji koro server nji koro (${taskId})`,
      restartingTitle: 'Soro server nji koro',
      restartingMessage: 'OpenAmer nji koro koro. Nji koro console nji koro.',
      startRestartFailed: message => `Kani koro server nji koro: ${message}`,
      restartFailed: 'Server nji koro kani koro',
      hideConsole: 'Futu preview console',
      showConsole: 'Nji preview console',
      hideDevTools: 'Futu preview DevTools',
      openDevTools: 'Nji preview DevTools',
      finishedRestarting: message => `OpenAmer nji koro server nji koro${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Server nji koro kani koro: ${message}`,
      unknownError: 'koro kani koro',
      restartedTitle: 'Preview server nji koro',
      reloadingNow: 'Nji preview koro.',
      restartFailedTitle: 'Preview nji koro kani koro',
      restartFailedMessage: 'OpenAmer kani koro server nji koro.',
      stillWorking: 'OpenAmer nji koro, ama koro kani koro. Server command nji koro.',
      workspaceReloading: 'Workspace nji koro, nji preview',
      fileChanged: url => `File nji koro, nji preview: ${url}`,
      filesChanged: (count, url) => `${count} file canza, reload preview: ${url}`,
      watchFailed: message => `Kani koro preview file: ${message}`,
      moduleMimeDescription:
        'Module scripts nji koro MIME type kani koro. Koro static file server nji Vite/React app koro project dev server.',
      loadFailedConsole: (code, message) => `Load kani koro${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Preview page kani koro.',
      openTarget: url => `Nji ${url}`,
      fallbackTitle: 'Nzǝm'
    },
    linkHint: '⌘/Ctrl-click preview pane-n',
    closeTab: label => `Kǝlǝ ${label}`,
    binaryBody: label => `Koyon ${label} nji nji kani koro kani koro.`,
    largeBody: (label, size) => `${label} ${size}. OpenAmer 512 KB-gəla lawanji feyawro.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} ko context-ro attachro beji.`,
    saveFailed: message => `Kani koro: ${message}`,
    overwrite: 'Soro'
  },
  assistant: {
    approval: {
      command: 'Umurni',
      moreOptions: 'Zaɓi yarda kamasu',
      allowSession: 'Yarda session yi',
      alwaysAllowMenu: 'Yarda kǝrmǝ…',
      jumpToApproval: 'Yarda kanji',
      reject: 'Ƙi',
      alwaysTitle: 'Yarda umurni yi kǝrmǝ?',
      alwaysAllow: 'Yarda kǝrmǝ',
      gatewayDisconnected: 'OpenAmer gateway ba a haɗa ba',
      sendFailed: 'Ba a iya aika amsa amincewa',
      run: 'Gudana',
      alwaysDescription: pattern =>
        `Wannan yana ƙara tsarin “${pattern}” zuwa jerin izini na dindindin (~/.openamer/config.yaml). OpenAmer ba zai sake tambaya ba game da umarni irin wannan — a wannan zaman ko wani na gaba.`
    },
    clarify: {
      notReady: 'Bukata bayani ba shiri ba har yanzu',
      gatewayDisconnected: 'OpenAmer gateway ba a haɗa ba',
      sendFailed: 'Ba a iya aika amsar bayani ba',
      loadingQuestion: 'Ana lodawa tambaya…',
      other: 'Wani (rubuta amsa nǝm)',
      placeholder: 'Rubuta amsa nǝm…',
      skip: 'Tsallake',
      skipped: 'An tsallake',
      continueLabel: 'Ci gaba',
      lateAnswerTip: 'Rubuta wannan amsa a matsayin saƙon biyo',
      lateAnswerHint: 'Wannan tambaya ba ta jira ba kuma. Zaɓi ɗaya don rubuta ta a matsayin saƙon biyo.',
      lateAnswer: (question, choice) => `Re: "${question}" — amsar ta: ${choice}`
    },
    tool: {
      code: 'Koodi',
      copyCode: 'Kwafi koodi',
      renderingImage: 'Ana nuna hoto',
      copyOutput: 'Kwafi fitarwa',
      copyCommand: 'Kwafi umurni',
      copyContent: 'Kwafi abun ciki',
      copyUrl: 'Kwafi URL',
      copyResults: 'Kwafi sakamako',
      copyQuery: 'Kwafi tambaya',
      copyFile: 'Kwafi fayil',
      copyPath: 'Kwafi hanya',
      outputAlt: 'Fitar da kayan aiki',
      rawResponse: 'Amsa danye',
      copyActivity: 'Kwafi aiki',
      recoveredOne: 'An dawo bayan mataki 1 da ya kasa',
      failedOne: 'Mataki 1 ya kasa',
      statusRunning: 'Ana gudana',
      statusError: 'Kuskure',
      statusRecovered: 'An dawo',
      statusDone: 'An gama',
      actions: {
        read: 'Karanta',
        reading: 'Karanta',
        opened: 'Buda',
        opening: 'Buda',
        failedToOpen: 'Buda kasa',
        searched: 'Cəkə',
        searching: 'Cəkə',
        ran: 'Gəla',
        running: 'Gəla',
        ranCode: 'Kod gəla',
        runningCode: 'Skripting'
      },
      recoveredMany: count => `An dawo bayan matakan “${count}” da suka kasa`,
      failedMany: count => `Matakan “${count}” sun kasa`,
      prefixes: {
        browser: 'Burauza',
        web: 'Intanet'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Yikǝna ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Yikǝna ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Takarda abu dǝbǝ',
          pending: 'Takarda abu dǝbǝn',
          pendingAction: 'Dǝbǝn'
        },
        browser_fill: {
          done: 'Fom fil cǝwǝ',
          pending: 'Fom fil cǝwǝn',
          pendingAction: 'Cǝwǝn'
        },
        browser_navigate: {
          done: 'Shafi faltǝna',
          pending: 'Shafi faltǝ',
          pendingAction: 'Faltǝ'
        },
        browser_snapshot: {
          done: 'Shafi hoto sǝdǝna',
          pending: 'Shafi hoto sǝdǝ',
          pendingAction: 'Sǝdǝ'
        },
        browser_take_screenshot: {
          done: 'Allo hoto sǝdǝna',
          pending: 'Allo hoto sǝdǝ',
          pendingAction: 'Sǝdǝ'
        },
        browser_type: {
          done: 'Shafi kǝn rubutǝna',
          pending: 'Shafi kǝn rubutǝ',
          pendingAction: 'Rubutǝ'
        },
        clarify: {
          done: 'Savar tǝna',
          pending: 'Savar tǝnǝ',
          pendingAction: 'Tǝnǝ'
        },
        cronjob: {
          done: 'Cron aiki',
          pending: 'Cron aiki tsarawa',
          pendingAction: 'Tsarawa'
        },
        edit_file: {
          done: 'Fayil gyara',
          pending: 'Fayil gyarawa',
          pendingAction: 'Gyarawa'
        },
        execute_code: {
          done: 'Kod aŋga',
          pending: 'Rubutun kod',
          pendingAction: 'Rubutun kod'
        },
        image_generate: {
          done: 'Foto səwəna',
          pending: 'Foto səwəbe',
          pendingAction: 'Səwəbe'
        },
        list_files: {
          done: 'Fayilwa jəlina',
          pending: 'Fayilwa jəlibe',
          pendingAction: 'Jəlibe'
        },
        patch: {
          done: 'Fayil gyarana',
          pending: 'Fayil gyarabe',
          pendingAction: 'Gyarabe'
        },
        read_file: {
          done: 'Fayil karanta',
          pending: 'Fayil karantabe',
          pendingAction: 'Karantabe'
        },
        search_files: {
          done: 'Fayilwa cəwəna',
          pending: 'Fayilwa cəwəgə',
          pendingAction: 'Cəwəgə'
        },
        session_search_recall: {
          done: 'Seshon tarihi cəwəna',
          pending: 'Seshon tarihi cəwəgə',
          pendingAction: 'Cəwəgə'
        },
        terminal: {
          done: 'Komand ganəna',
          pending: 'Komand ganəgə',
          pendingAction: 'Ganəgə'
        },
        todo: {
          done: 'Aikiwa sabtəna',
          pending: 'Aikiwa sabtəgə',
          pendingAction: 'Sabtəgə'
        },
        vision_analyze: {
          done: 'Tǝlǝm foto',
          pending: 'Tǝlǝmgǝ foto',
          pendingAction: 'Tǝlǝmgǝ'
        },
        web_extract: {
          done: 'Karǝ web shafi',
          pending: 'Karǝgǝ web shafi',
          pendingAction: 'Karǝgǝ'
        },
        web_search: {
          done: 'Cǝrǝ web',
          pending: 'Cǝrǝgǝ web',
          pendingAction: 'Cǝrǝgǝ'
        },
        write_file: {
          done: 'Gyara fayil',
          pending: 'Gyaragǝ fayil',
          pendingAction: 'Gyaragǝ'
        }
      }
    },
    thread: {
      loadingSession: 'Sesyon yaro',
      showEarlier: 'Mesajiye cimmadiye kallar',
      loadingResponse: 'OpenAmer zaɓa ce yanayi',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Tunuma',
      today: time => `Ngyiti, ${time}`,
      yesterday: time => `Kalla, ${time}`,
      copy: 'Kopiyu',
      refresh: 'Tazinta',
      moreActions: 'Ayyuka kallu',
      branchNewChat: 'Chat kuro kura',
      dismissError: 'Falla sa kamsa',
      readAloudFailed: "Kalla al'ada ba raƙa",
      preparingAudio: 'Sawta shiliya...',
      stopReading: 'Karaŋgə səbə',
      readAloud: 'Karaŋgə kəlaŋ',
      editMessage: 'Labar sandəma',
      expandMessage: 'Labar faidə',
      scrollToBottom: 'Gərzə tsəri',
      stop: 'Səbə',
      restorePrevious: 'Checkpoint kura yiktə',
      restoreCheckpoint: 'Checkpoint yiktə',
      restoreFromHere: 'Checkpoint yiktə — prompt adəntə təla kura',
      restoreTitle: 'Checkpoint adəntə yiktə?',
      restoreBody: 'Kəlanzə prompt adə səkkən səwara ro təwə, prompt kura təla adəntə.',
      restoreConfirm: 'Sake dawo & sake gudu',
      restoreNext: 'Sake dawo mataki na gaba',
      goForward: 'Tafiya gaba',
      sendEdited: 'Aika saƙon da aka gyara',
      attachingFile: 'Ana haɗawa…'
    }
  },
  common: {
    apply: 'Yi',
    back: 'Kura',
    save: 'Kura',
    saving: 'Kura…',
    cancel: 'Futo',
    change: 'Kura',
    choose: 'Yi',
    clear: 'Futo',
    close: 'Futo',
    collapse: 'Futo',
    confirm: 'Yi',
    connect: 'Yi',
    connecting: 'Yi…',
    continue: 'Yi',
    copied: 'Yi',
    copy: 'Yi',
    copyFailed: 'Yi futo',
    delete: 'Futo',
    docs: 'Littattafi',
    done: 'Yi',
    error: 'Oryu',
    expand: '확장',
    failed: '실패',
    formatJson: 'JSON tsarɓe',
    free: '무료',
    loading: 'A-na-yanda…',
    notSet: 'A-na-sait',
    refresh: 'Yanda-jidun',
    remove: '제거',
    replace: '교체',
    retry: 'Yanda-jidun',
    run: 'Silhaeng',
    send: '전송',
    set: 'Seoljeong',
    skip: 'Saba',
    update: 'Eopdeiteu',
    tryHint: term => `“${term}” jarabta`,
    on: '켜짐',
    off: '꺼짐'
  },
  fileMenu: {
    revealFinder: 'Yanda na Finder',
    revealExplorer: 'Yanda na File Explorer',
    revealFileManager: 'Kurna yi',
    revealInSidebar: 'Kurna kan yi',
    copyPath: 'Michi yi',
    copyRelativePath: 'Michi kura yi',
    rename: 'Shemar yi…',
    delete: 'Futa',
    renameTitle: 'Shemar yi',
    renameLabel: 'Shemar kura',
    deleteTitle: name => `${name} sǝmtǝ?`,
    deleteBody: 'Kuma kura yi, ana yi kuma.',
    pathCopied: 'Michi yi'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Software rendering yana aiki — an gano remote display (${reason}). GPU acceleration an kashe don hana flickering.`
  },
  cron: {
    close: 'Cron kɨɗɨ',
    title: 'Aji kura kura',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Cron aji kura kura tɨbɨ...',
    loading: 'Cron aji kura kura karɨ...',
    states: {
      enabled: 'sɨɓɨ',
      scheduled: 'kura kura',
      running: 'ciyo',
      paused: 'kɨɗɨ',
      disabled: 'sɨɓɨ kura',
      error: 'kuskus',
      completed: 'malama'
    },
    deliveryLabels: {
      local: 'Wuni kwomputar',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imel'
    },
    scheduleLabels: {
      daily: 'Kullum kulla',
      weekdays: "Litinin zuwa Jumma'a",
      weekly: 'Makarna kulla',
      monthly: 'Wura kulla',
      hourly: 'Saa kulla',
      'every-15-minutes': 'Dakika 15 kulla',
      custom: "Al'ada"
    },
    scheduleHints: {
      daily: 'Kullum kulla saa 9:00 subahi',
      weekdays: "Litinin zuwa Jumma'a saa 9:00 subahi",
      weekly: 'Kullum Litinin saa 9:00 subahi',
      monthly: 'Wura kulla kɗamna kɗamna saa 9:00 subahi',
      hourly: 'Saa kulla kɗamna',
      'every-15-minutes': 'Dakika 15 kulla',
      custom: 'Cron hanyar rubutu ko harshen zamani'
    },
    days: {
      '0': 'Lahadi',
      '1': 'Litinin',
      '2': 'Talata',
      '3': 'Laraba',
      '4': 'Alhamis',
      '5': "Jumma'a",
      '6': 'Asabar',
      '7': 'Lahadi'
    },
    dayFallback: value => `kullum ${value}`,
    everyDayAt: time => `Kullum kulla saa ${time}`,
    weekdaysAt: time => `Litinin zuwa Jumma'a saa ${time}`,
    everyDayOfWeekAt: (day, time) => `Kullum ${day} saa ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Wura kulla kullum ${dayOfMonth} saa ${time}`,
    topOfHour: 'Saa kulla kɗamna',
    everyHourAt: minute => `Saa kulla :${minute}`,
    newCron: 'Cron sabuwa',
    emptyDescNew:
      'Kura kura wannan aji a cikin hanyar Cron. OpenAmer zai ciya shi kuma zai sake waɗannan sakamako zuwa wurin da kake so.',
    emptyDescSearch: 'Gwada tɨbɨ mai girma.',
    emptyTitleNew: 'Ba aji kura kura ba haka',
    emptyTitleSearch: 'Ba da yadda',
    last: 'Baya:',
    next: 'Gaba:',
    noRuns: 'Ba ciwo ba haka',
    manage: 'Sarrafa',
    showRuns: 'Nuna ciwo',
    hideRuns: 'Fita ciwo',
    runHistory: 'Tarihin ciwo',
    actionsFor: title => `Ayyuka ga ${title}`,
    actionsTitle: 'Cron aji ayyuka',
    resume: 'Sake Cron',
    pause: 'Kɨɗɨ Cron',
    resumeTitle: 'Sake',
    pauseTitle: 'Tsayǝ',
    triggerNow: 'Fara yanzu',
    edit: 'Gyara Cron',
    deleteTitle: 'Share Cron aji?',
    deleteDescPrefix: 'Adǝ nǝmǝna ',
    deleteDescSuffix: ' kamar. Zai daina fitarwa nan take.',
    deleting: 'Shara...',
    resumed: 'Cron ta dawo',
    paused: 'Cron ta dakata',
    triggered: 'Cron ta farawa',
    deleted: 'Cron an shara',
    created: 'Cron an kirkiro',
    updated: 'Cron an sabunta',
    failedLoad: 'Ba a iya shigo da ayyukan cron',
    failedUpdate: 'Ba a iya sabunta aikin cron',
    failedTrigger: 'Ba a iya farawa aikin cron',
    failedDelete: 'Ba a iya shara aikin cron',
    failedSave: 'Kanyi kure njiya cron job',
    editTitle: 'Yanda cron job',
    createTitle: 'Cron job jidun',
    editDesc: 'Yanda wakat, prompt, ko wuri njiya. Yandawun njiya njiya wakat njiya.',
    createDesc: 'Sanda wakat prompt njiya njiya. To cron syntax ko kalami njiya kani "kure 15 minutes".',
    nameLabel: 'Suna',
    namePlaceholder: 'Kure njiya',
    promptLabel: 'Umro',
    promptPlaceholder: 'Raba ni Slack threads da ba a karanta ba da kuma email ni matakan 5...',
    frequencyLabel: 'Wakat',
    deliverLabel: 'Njiya to',
    deliverNeedsHomeChannel: 'saita channel gida na farko',
    modelLabel: 'Misal',
    modelDefault: 'Default (modelin duniya)',
    customScheduleLabel: 'Wakat yandun',
    customPlaceholder: '0 9 * * * ko kure wakat 9am',
    customHint: 'Cron expression, ko kalami njiya kani "kure hour" ko "weekdays at 9am".',
    optional: 'Kanyi kure',
    promptRequired: 'Prompt kure.',
    promptScheduleRequired: 'Prompt ko wakat kure.',
    scheduleRequired: 'Wakat kure.',
    scriptOnlyEditHint: 'Jobin script kawai (ba AI dalili ba). Job id:',
    saveChanges: 'Kure yandawun',
    createAction: 'Halitta cron',
    tabs: {
      jobs: 'Tǝmǝgǝ',
      blueprints: 'Rubutun gida'
    },
    blueprints: {
      tab: 'Rubutun gida',
      startFrom: 'Fara daga',
      custom: 'Na kanka',
      subtitle: 'Automations kure',
      dialogDesc: 'Cika bayanai da kuma jada shi.',
      scheduleIt: 'Jada shi',
      scheduling: 'An jada...',
      scheduled: 'Blueprint an jada',
      loading: 'An karanta blueprints...',
      failedLoad: 'Kuskuren karanta blueprints',
      emptyTitle: 'Ba a blueprints ba',
      emptyDesc: 'Ba a automation blueprints ba a wannan backend.'
    }
  },
  statusStack: {
    agents: 'Ajintay',
    background: count => `${count} Fonde`,
    subagents: count => `${count} Subajinta${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Ayyukan ${done}/${total}`,
    running: 'Ana gudanarwa',
    stop: 'Dàdà',
    dismiss: 'Kura',
    exit: code => `fita ${code}`,
    coding: {
      title: 'Iten gida aiki',
      noBranch: 'Ndai branch',
      detached: 'ya nufi',
      clean: 'Tsafta',
      changed: count => `${count} jintǝ`,
      ahead: count => `${count} kǝla`,
      behind: count => `${count} kǝrmǝ`,
      review: 'Duba',
      close: 'Kura',
      openChanges: 'Fito Canje-canje',
      openFile: 'Fito Fayil',
      stage: 'Saji',
      unstage: 'Sake saji',
      stageAll: 'Saji duka',
      viewAsTree: 'Duba kamar itace',
      viewAsList: 'Duba kamar jerin',
      revert: 'Dawo',
      revertAll: 'Dawo duka',
      revertConfirm: 'Kura change kani fayil kani restore kani committed state? Ndai kura kani undo.',
      revertAllConfirm: 'Kura every change kani restore fayiluni kani committed state? Ndai kura kani undo.',
      staged: 'An saji',
      noChanges: 'Ndai changes',
      notRepo: 'Ndai git repository',
      noDiff: 'Ndai diff kani show',
      scopeUncommitted: 'Ba a yi komitwa ba',
      scopeBranch: 'Kaya',
      scopeLastTurn: 'Karshen ture',
      commit: 'Ajiye',
      commitAndPush: 'Komit & Sanya',
      commitPlaceholder: 'Raya (⌘↵ don komit)',
      generateCommitMessage: 'Samar da raya na komit',
      stopGenerating: 'Kiyaye samarwa',
      createPr: 'Samar da PR',
      openPr: 'Fito PR',
      ghMissing: 'Install GitHub CLI (gh) kani sign in kani open PRs',
      agentShip: 'Nemi OpenAmer ya bude PR',
      agentShipPrompt:
        'Bincika canje-canje, ajiye su da sako mai tsabta na conventional-commit, tura rassa, da bude pull request.',
      newBranch: 'Sabon rassa',
      branchOffFrom: base => `Sabu reshe ${base} ro`,
      switchTo: branch => `Canza ${branch} ro`,
      switchFailed: branch => `Ba canza ${branch} ro ba`,
      worktrees: 'Awo kəlaw'
    }
  },
  onboarding: {
    headerTitle: 'Sabu OpenAmer Agent',
    headerDesc: 'Connect model provider kaye start chatting. Most options kani kaye click.',
    preparingInstall: 'OpenAmer kani kaye install. A kani kaye under a minute on first run.',
    starting: 'Fara OpenAmer…',
    lookingUpProviders: 'Bincike providers...',
    collapse: 'Rufe',
    otherProviders: 'Providers masu',
    haveApiKey: 'Ina da API key',
    chooseLater: 'Zan zaɓi provider bayan',
    recommended: "Masu sha'awa",
    connected: 'An haɗa',
    featuredPitch: "Subscription daya, models 300+ frontier — hanyar masu sha'awa don ci OpenAmer",
    fireworksPitch: 'API na samfur kai tsaye — samfuran gaba da aka yi hosting na Fireworks',
    openRouterPitch: 'Key daya, models dari — default mai tsawon',
    apiKeyOptions: {
      fireworks: {
        short: 'API na samfur kai tsaye',
        description: 'Samuwa gabaɗaya zuwa models da Fireworks AI ke ajiye.'
      },
      openrouter: {
        short: 'key daya, models yawa',
        description: 'Yana da models dari cikin key daya. Default mai kyau don sabon sakewa.'
      },
      openai: {
        short: 'Samfura na GPT',
        description: 'Samuwa gabaɗaya zuwa OpenAI models.'
      },
      gemini: {
        short: 'Gemini modellube',
        description: 'Samuwa gabaɗaya zuwa Google Gemini models.'
      },
      xai: {
        short: 'Grok modellube',
        description: 'Samuwa gabaɗaya zuwa xAI Grok models.'
      },
      local: {
        short: 'Nda-ndolbeŋ',
        description:
          'Nuna OpenAmer zuwa local ko self-hosted OpenAI-compatible endpoint (vLLM, llama.cpp, Ollama, etc).'
      }
    },
    backToSignIn: 'Koma zuwa shiga',
    getKey: 'Samu key',
    replaceCurrent: 'Bade value na yanzu',
    pasteApiKey: 'Fasa API key',
    localApiKeyPlaceholder: 'API key (zaɓi — kawai idan endpoint ɗinka yana buƙatar)',
    couldNotSave: 'Ba a iya ajiye credential ba.',
    connecting: 'Ana haɗa',
    update: 'Sabunt',
    flowSubtitles: {
      pkce: 'Yana fita browser ɗinka don shiga, sai yi rayuwa nan',
      device_code: 'Yana fita shafin tabbatar a browser ɗinka — OpenAmer yana haɗa automatik',
      external: 'Shiga sau daya a terminal ɗinka, sai zo koma don yi magana'
    },
    startingSignIn: provider => `Fara shiga don ${provider}...`,
    verifyingCode: provider => `Tabbatar da lambar ka tare da ${provider}...`,
    connectedProvider: provider => `${provider} haɗi`,
    connectedPicking: provider => `${provider} haɗi. Zaɓen samfurin tsoho...`,
    signInFailed: 'Shiga bai yi nasara ba. Gwada sake.',
    pickDifferentProvider: 'Zaɓi wani mai ba da sabis',
    signInWith: provider => `Shiga tare da ${provider}`,
    openedBrowser: provider => `Na bude ${provider} a burauzar ka.`,
    authorizeThere: 'Yarda OpenAmer a nan.',
    copyAuthCode: 'Kwafi lambar izini kuma shafa ta a ƙasa.',
    pasteAuthCode: 'Shafa lambar izini.',
    reopenAuthPage: 'Bude shafin izini da sake.',
    autoBrowser: provider =>
      `Na bude ${provider} a burauzar ka. Yarda OpenAmer a nan kuma za a haɗa da kai ta atomatik — babu kwafi ko shafa.`,
    reopenSignInPage: 'Bude shafin shiga da sake.',
    waitingAuthorize: 'Na jiran ka yarda...',
    externalPending: provider =>
      `${provider} yana shiga ta CLI ɗinsa. Gudanar da wannan umurni a cikin terminal, sannan dawo ka zabi "Na shiga":`,
    signedIn: 'Na shiga.',
    deviceCodeOpened: provider => `Na bude ${provider} a burauzar ka. Shigar da wannan lambar a nan:`,
    reopenVerification: 'Bude shafin tantancewa da sake.',
    copy: 'Kopiya',
    defaultModel: 'Model asali',
    freeTier: 'Daraja kyauta',
    pro: 'Ƙwararre',
    free: 'Kyauta',
    price: (input, output) => `${input} ciki / ${output} waje kǝla Mtok`,
    change: 'Sauya',
    startChatting: 'Kǝntǝ',
    docs: provider => `${provider} takardu`
  },
  modelPicker: {
    title: 'Sauya model',
    current: 'yanzi:',
    unknown: '(kǝnǝn)',
    search: 'Filtar providar da modal...',
    noModels: 'Ba a samu modal ba.',
    addProvider: 'Sa providar',
    loadFailed: 'Ba a iya loda modal ba.',
    noAuthenticatedProviders: 'Ba providar da aka tabbatar ba.',
    pro: 'Gwani',
    proNeedsSubscription: 'Modal gwani na bukatar biyan kuɗin rijistar OpenAmer.',
    free: 'Babu kuɗi',
    freeTier: 'Matakin babu kuɗi',
    priceTitle: 'Kiman shiga / fita kowane miliyan token',
    wasPrice: 'nə'
  },
  modelVisibility: {
    title: 'Modal',
    search: 'Modelwa cǝkǝ',
    noAuthenticatedProviders: 'Provider tabbatarɗe ba.',
    addProvider: 'Provider cǝw…'
  },
  zones: {
    showHeader: 'Nji header',
    hideHeader: 'Futu header',
    minimize: 'Koro',
    restore: 'Soro',
    closeRunningTitle: 'Futu tab?',
    closeRunningBody: 'Chat nji koro (ama nji koro). Futu tab nji futu — session nji koro ama nji koro sidebar.',
    closeRunningConfirm: 'Futu tab',
    closeOthers: 'Futu koro',
    closeToRight: 'Futu koro nji koro',
    closeAll: 'Futu koro',
    newSessionTab: "Sabon tab na ra'ayi",
    split: dir => `Raba ${dir}`,
    move: dir => `Saita ${dir}`,
    dirUp: 'yoro',
    dirDown: 'koro',
    dirLeft: 'koro',
    dirRight: 'koro',
    pluginDisabled: pluginId => `Plugin "${pluginId}" futu`,
    pluginDisabledBody: 'Soro nji Settings → Plugins nji koro.',
    missingPane: paneId => `pane ba a samu ba: ${paneId}`,
    editTitle: 'Hanyoyin saitawa',
    editHint: 'Nji layout, ama drag panes. Right-click nji split.',
    reset: 'Kǝrǝ',
    templates: 'Matakai',
    custom: 'Alada',
    newGridLayout: 'Sabon saitin grid',
    saveCurrentAs: 'Ajiye saitin yanzu kamar mataki',
    nameLayoutPlaceholder: 'Kira wannan saita da suna…',
    deletePreset: name => `Share ${name}`,
    zoneEditorTitle: 'Masaɓin zone',
    editorHintPre: 'click nji split · ',
    editorHintPost: ' flips the line · drag across zones nji merge · drag shared edges nji resize',
    templateColumns: 'Shigoggo',
    templateRows: 'Saffuna',
    templateGrid: 'Girdi',
    templatePriority: 'Piriworiti',
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Kǝla zona ${count}`,
    customZoneName: count => `Zona ${count} na cǝrkǝ`,
    layoutNamePlaceholder: fallback => `Sun tsar (${fallback})`,
    saveApply: 'Sawal & tǝmǝ',
    notExpressible: 'Tsar adǝ kǝla kǝla (pinwheel) — ba awo splits na kǝla kǝla cǝ',
    zoneCount: count => `zona ${count}`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway hadǝna ba',
    sudoSendFailed: 'Sudo password sǝmginǝm ba',
    secretSendFailed: 'Sirri sǝmginǝm ba',
    sudoTitle: 'Administretur kuluwa',
    sudoDesc: 'OpenAmer ngǝwo sudo password-nǝm amrǝ kura bǝgǝna. Local agent-nǝm ro kǝlǝ sǝmgǝna.',
    sudoPlaceholder: 'sudo kuluwa',
    secretTitle: 'Sirri ngǝwona',
    secretDesc: 'OpenAmer ngǝwo credential, kǝntǝgǝna.',
    secretPlaceholder: 'sirri value'
  },
  desktop: {
    audioReadFailed: 'Audio dǝptǝna taǝm ba',
    sessionUnavailable: 'Session sǝdin ba',
    createSessionFailed: 'Session yau sǝmǝm ba',
    promptFailed: 'Masa kuskura',
    providerCredentialRequired: 'Yawwa mai baa kredensiyal kafin aisa risa ga kowace.',
    emptySlashCommand: 'Bula slash amsa',
    desktopCommands: 'Desktop amsawan',
    skillCommandsAvailable: count => `${count} skill masa kalta.`,
    warningLine: message => `Lahira: ${message}`,
    yoloArmed: 'YOLO yaa zama don wannan hira',
    yoloOff: 'YOLO baya',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} don wannan session`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Ba a iya toggle YOLO ba',
    profileStatus: current =>
      `Profile: ${current}. Yadda /profile <suna> ko "New session" picker don fara hira a wani profile.`,
    unknownProfile: 'Profile da ba a sani ba',
    noProfileNamed: (target, available) => `Ba profile da suna "${target}" ba. Akwai: ${available}`,
    newChatsProfile: name => `Sabuwa hirazawa za su yi amfani da profile ${name}.`,
    setProfileFailed: 'Yin profile ya kuskura',
    sttDisabled: 'Harshe zuwa rubutu an sanya shi baya a cikin settings.',
    stopFailed: 'Tsaya ya kuskura',
    regenerateFailed: 'Sabuntawa ya kuskura',
    editFailed: 'Gyara ya kuskura',
    resumeFailed: 'Daukewa ya kuskura',
    resumeStrandedTitle: 'Ba a iya sa wannan session ba',
    resumeStrandedBody:
      'Haɗin zuwa wannan session ya kuskura kuma sake gwadawa ta hoto ta barshi. Gwada ko gateway yana aiki, sai sake gwadawa.',
    resumeRetry: 'Sake gwadawa',
    nothingToBranch: 'Ba abinda za a branch ba',
    branchNeedsChat: 'Fara ko dauke hira kafin branching.',
    sessionBusy: 'Session yana aiki',
    branchStopCurrent: 'Tsaya wannan lokacin yanzu kafin branching wannan hira.',
    branchNoText: 'Wannan risa ba ta da rubutu inda za a branch.',
    branchTitle: n => `Zane: Rarraba #${n}`,
    branchFailed: 'Branch ya kuskura',
    deleteFailed: 'Share ya kuskura',
    archived: 'An ajiye',
    archiveFailed: 'Ajiye ya kuskura',
    cwdChangeFailed: 'Yin directory na aiki ya kuskura',
    cwdStagedTitle: 'Directory na aiki an shirya shi',
    cwdStagedMessage: 'Sake fara desktop backend don yi amfani da cwd canje-canje a wannan session na aiki.',
    modelSwitchFailed: 'Yin model ya kuskura',
    sessionExported: 'An fita da session',
    sessionExportFailed: 'Ba a iya fita da session ba',
    imageSaved: 'Hotuna an ajiye',
    downloadStarted: 'Download ya fara',
    restartToUseSaveImage: 'Sake fara OpenAmer Desktop don yi amfani da Save Image.',
    restartToSaveImages: 'Sake fara OpenAmer Desktop don ajiye hotuna',
    imageDownloadFailed: 'Hotuna download ya kuskura',
    openImage: 'Fito hotuna',
    downloadImage: 'Download hotuna',
    savingImage: 'Ana ajiye hotuna',
    imagePreviewFailed: 'Hotuna preview ya kuskura',
    imageAttach: 'Hotuna haɗa',
    imageWriteFailed: 'Ya kuskura rubuta hotuna zuwa disk.',
    imageAttachFailed: 'Hotuna haɗa ya kuskura',
    attachImages: 'Haɗa hotuna',
    clipboard: 'Allo',
    noClipboardImage: 'Ba a samu hotuna a clipboard ba',
    clipboardPasteFailed: 'Clipboard paste ya kuskura',
    dropFiles: 'Dauka fayiloli',
    handoff: {
      pickPlatform: 'Zaɓi wani wuri',
      success: platform => `An bari wa ${platform}. Dauke a nan kowa lokaci.`,
      systemNote: platform => `↻ An bari wa ${platform} — dauke a nan kowa lokaci.`,
      failed: error => `Handoff kure: ${error}`,
      timedOut: 'Waktu kure ngeru gateway. `openamer gateway` u ngeru?'
    }
  },
  errors: {
    genericFailure: 'Wuni kure',
    boundaryTitle: 'Wuni kure a interface',
    boundaryDesc: 'View kure wuni. Chat-u u settings-u u ngeru.',
    reloadWindow: 'Yatun window',
    openLogs: 'Yatun logs'
  },
  ui: {
    search: {
      clear: 'Yatun search'
    },
    pagination: {
      label: 'Shafiwa',
      previous: 'Kǝra',
      previousAria: 'Lǝ kǝra shafin ro',
      next: 'Kǝla',
      nextAria: 'Lǝ kǝla shafin ro'
    },
    sidebar: {
      title: 'Dǝbǝr bar',
      description: 'Mobayil dǝbǝr bar sǝgin',
      toggle: 'Dǝbǝr bar kǝskǝs'
    }
  },
  menu: {
    file: 'Fayil',
    view: 'Yanda',
    agent: 'Wakil',
    help: 'Matan',
    newSession: 'Seshun jidun',
    settings: 'Saiting',
    sidebar: 'Sayan-fayil',
    fileBrowser: 'Yanda-fayil',
    layoutEditor: 'Saiting-yanda',
    skills: 'Gwanin',
    cron: 'Aiki-shat',
    profiles: 'Profail',
    agents: 'Jami',
    artifacts: 'Kayan',
    keybinds: 'Saiting-kibodu',
    about: 'Game OpenAmer',
    search: 'Bincike',
    language: 'Yare',
    theme: 'Kala',
    themeLight: 'Kala-fari',
    themeDark: 'Kala-yini',
    themeSystem: 'Tsari'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent u ngeru.',
          'Nga ngeru ngeru ngeru?',
          'Start ngeru.',
          'Workspace-u, prompt-u ngeru.',
          'Aji kaɗi.'
        ],
        bodies: [
          'Yi tambaya, kwafa kuskure, ko nuna mini aajiya. Zan karanta lamba, gudanar da kayan aiki, in taimaka ka.',
          'Bayyana aikin da kalamanka. Zan zaɓi kayan da suka dace, in bayyana shirin, in duba kafin matakai masu haɗari.',
          "Saka hanyar fayil, kuskure, ko ra'ayi mai sauƙi. Zan bincika, in ba da matakai na gaba, in kiyaye komai da za a dawo da shi.",
          'Bincika ajiya, gyara fayil, gudanar da gwaje-gwaje, buɗe PRs. Ka gaya mani burin ka in kula da bangarorin injiniya.',
          'Rubuta aiki, tambaya, ko snippet. Na tuna zaman, in ambaci tushen, in dakatar da tambaya idan ban tabbata.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ me muke hacking?',
          '*stretches* aji kaɗi, nya',
          'mrrp! sabon zaman buɗe',
          'taɓa sama, ƙwaryan rufe',
          'nyaaa~ openamer rahoto'
        ],
        bodies: [
          'kwafa fayil, danna kuskure, ko ba da ajiya. zan tsallake gwaje-gwaje masu kuskure in bar daidaitattun bambance-bambance, nyan~',
          'Aikiya tára bayaná. Ngá patch, gwada, kúrɗa PR-ro ganá. Lalle — import-jiya amána ngá dínji!',
          'Ngá amá gá, ngá codebase-ro gánjím. Karawo, zíro, kúrɗo — kuyá ngá kótá tára áná.',
          'Error kúro áná plán. Debug ngá lawo háyá: súu, ábá, lawo zoomie báyá.',
          'Sáwá áji, ngá áfila karawo, test-jiya kúrɗo, branch-uwo láwá commit-ro kúrɗo.'
        ]
      },
      concise: {
        headlines: ['Ngá amáro.', 'Input-ro kura', 'Kúrɗo.', 'Táráro', 'Ngá ám'],
        bodies: [
          'Aikiya tára bayaná. Ngá kúrɗo.',
          'Code, error-jiya, áná gá kúro. Kura ám, zíro ábá.',
          'Ám. Áfila karawo, test-jiya kúrɗo, patch-jiya báká. Ám fúruro.',
          'Layi tilo a kǝnǝn. Nza fǝtǝ nga kǝrwuwa.',
          'Umuru, tambaya, ko layin fayil. Nza kǝla kuru.'
        ]
      },
      creative: {
        headlines: [
          'Repo fǝlǝ, cursor a tǝladǝ.',
          'Canvas sabo, compiler a wulo.',
          'Aga kǝla adǝ.',
          'Fayil sabo, dama sabo.',
          'Muse a shiga.'
        ],
        bodies: [
          'Miye aga nzǝ? Idea, function fǝlǝ, ko kǝndǝ a paste. Nza a tsara.',
          'Spark a nza - feature, refactor, prototype - nza a code nga nda run.',
          'Kǝla ma a bawo a fǝtǝ. Nza tests, files, APIs a draft.',
          'Intent a nza, spec ba. Aga prototype fast, refine later, world rewrite in margins.',
          'Miye nda chase a nza? Nza examples remix, snippets adapt, commit tidy a leave.'
        ]
      },
      helpful: {
        headlines: [
          'Koy a yi',
          'Ko honi nayi yau?',
          'Bari mu fara',
          'Ka faɗi abin da kake buƙata',
          'Sannu, OpenAmer nan'
        ],
        bodies: [
          'Ka tambaye ni ka buɗe repo, gudanar da gwaje-gwaje, gyara kuskure, ko shirya PR. Zan nuna maka matakan.',
          'Ka nuna mini fayil, liƙa kuskure, ko bayyana abin da kake gina. Zan ɗauki daga nan.',
          'Gwada: duba bambanci na, gudanar da gwaje-gwaje, ko bayyana wannan aikin. Tambayi komai game da lambar ka.',
          'Zan iya gyara fayiloli, gudanar da umarni, bincika yanar gizo, da nuna maka yadda ake magance matsaloli masu wuya. Ka bayyana aikin.',
          'Raba hanyar repo ko tambaya don farawa. Ina kiyaye amsoshi a fili kuma ina haɗa da fayilolin da nake aiki.'
        ]
      },
      hype: {
        headlines: [
          'BARI MU FARA! KOY A TURA!',
          'OPENAMER NETǝN. LFG.',
          "Yew session, ba W's",
          'Kamar a dila',
          'Kamar. Kamar. Kamar.'
        ],
        bodies: [
          'Paste bug, repo, wild feature idea - Mi a dila. Diff na tsari. Gwada kore. Yanzu.',
          'Drop task, duba cook. Files na karanta, gwada na gudana, PRs na bude - Ba mu rasa yau, aboki.',
          'Bring bug mafi tsanani. Na karanta, gyara, gwada, commit kamar rayuwata tana dogara da shi. Mu tafi.',
          'Bayanin task. Na duba files, karya gwada da ba su yi nasara, kuma bari commit da SLAPS. Go go go.',
          'Typo mai karami ko refactor mai girma - ba ya da muhimmanci. Ina tura code mai tsari yau. Saka task kuma mu yi aiki.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! a shirye don taimako! (^_^ )',
          'openamer-chan na nan! <3',
          'Mu rubuta tare!! :3',
          'Ana jiran bukatarka~',
          'Hazna nda ham kəla! (>.<)'
        ],
        bodies: [
          'Bug ko file path ngal bura, to a lam gaawro-ro tirtɘn. Test, diff, PR — kuljiro kəla goro! *sarka*',
          'Ngal kəlan manjiro ga? Refactor, helpers kəla-ndə, ham repos kəla kalama-ro fanjɘ! (>w<)',
          'Error, gaal, ko folder kul ngal bura. To kəla nda tirtɘn, commit message kəla bura!',
          'Task kuru kuru, kəla tirtɘn! Test run, files patch, ham repo-ro kəla goro ngala <3',
          'Hi bura ko stack trace ngal bura! Task kalama kəla, repo kalama tangle. Duru lə untangle ɗi!'
        ]
      },
      noir: {
        headlines: [
          'Repo kəla, kəla kəla falɘ',
          'Cursor-ro blinks. To dɘɓe.',
          'OpenAmer. Koodi shinaiyaro.',
          'Kəla dɘɓe, prompt bura',
          'Case kalama kəla'
        ],
        bodies: [
          'Ngal manjiro ganjiro ga? To files-jiro karɘ, prints-ro dust, ham diff desk-ro kaləɘ kəla.',
          'Koro koro nji. Ni nji kasham nji terminal. Sani koro nji, nji kasham koro nji koro.',
          'Paste stack trace, file koro, alibi. Nji kasham koro nji koro nji koro.',
          'Koro koro koro. Sani repo nji koro - nji kasham koro, patch koro, nji koro.',
          'Typo, segfault, architecture koro - sani keys. Nji kasham tests koro.'
        ]
      },
      philosopher: {
        headlines: [
          'Code koro koro. Sani.',
          'Cursor koro, mind koro',
          'Sani koro question',
          'Consider code, sani koro',
          'Repo koro koro koro'
        ],
        bodies: [
          'Koro koro nji? Sani koro, nji kasham koro, cause koro, nji solution koro.',
          'Koro koro question koro. Sani koro; nji kasham, reason, nji answer koro - nji patch koro.',
          'Koro nji build, nji understand? Nji reason koro, edit, nji verify tests koro.',
          'A kəlaŋoŋo ngayi. A files, tests, dɔkɔmɛntes dɔroŋo ta ngayi, ka aŋa warji sakko ngayi dɔroŋo gaŋa.',
          'Path, puzzle, ko principle dɔroŋo. A logic dɔroŋo trace, change dɔroŋo propose, ka edit kala dɔroŋo justify.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Repo dɔroŋo sailing kəlaŋo ngayi',
          'OpenAmer helm dɔroŋo, arrr',
          "Task beji? Cap'n?",
          'Anchors aweigh, keyboard kəlaŋo ngayi',
          'Yo ho! Orders kəlaŋo ngayi'
        ],
        bodies: [
          'Quarry dɔroŋo maa - bug, feature, ko cursed test - ka aŋa chase down, matey. Diffs plunder dɔroŋo.',
          'Charts (code) dɔroŋo point ngayi ka aŋa hull patch, cannons (tests) fire, clean PR hoist.',
          'Error ko plan paste ngayi, ye scurvy dog. A stack trace navigate ka treasure: green tests dɔroŋo ngayi.',
          'X spot dɔroŋo maa ngayi. A read, edit, ka commit proper crew discipline dɔroŋo, arrr.',
          "Bug, repo path, ko wild idea throw ngayi. A docs plunder ka workin' code dɔroŋo ngayi."
        ]
      },
      shakespeare: {
        headlines: [
          'Barka, wane aiki kake kawo?',
          'Saurara! OpenAmer yana shirye',
          'Wane labari daga wurin ajiya?',
          'Yanayi an shirya, alamar goge tana haske',
          'Faɗa, zan yi aiki'
        ],
        bodies: [
          'Faɗa kurakuran ka, fayil ɗinka, gwajin ka mai gajiya, zan gyara shi da hannu mai ilimi da gaskiya.',
          'Saka lambar da ke damunka. Zan karanta, gyara, kuma in samar da gyara mai kyau da tsabta.',
          'Bayar da jerin kuskure ko mafarki. Zan bi fayiloli, gudanar da gwaje-gwaje, kuma in bada rahoto cikin sauƙi.',
          'Bayyana burinka, mai girma ko mace. Zuciyoyin ka za su ajiye, kurakuran ka za su fita.',
          'Layin niyyar ya isa. Na karanta, na gyara, na ajiye - kuma in bar tarihin ka mara lahani.'
        ]
      },
      surfer: {
        headlines: [
          'Hey, wane aiki?',
          'Jirgin ruwa yana da tsabta, shirye don rubutu',
          'A kure nji a prompt',
          'Nji nji nji nji nji',
          'Kursor u kure'
        ],
        bodies: [
          'Kure file, bug, stack trace - nji nji. Diffs nji, tests nji, no wipeouts.',
          'Kure repo path ko bug. Nji nji, fix, nji nji. Easy.',
          'Kure vibe: feature, refactor, hotfix. Nji nji tests, ship patch, nji nji mellow, brah.',
          'Big bug? Little typo? Whole rewrite? Kure. Nji nji code; nji nji rad commits.',
          'Kure task nji nji. Nji nji read, edit, test, commit smoother than dawn patrol.'
        ]
      },
      teacher: {
        headlines: [
          'Class u kure',
          'Nji nji learn today?',
          'Ready nji nji',
          'Kure nji question',
          'Awa gajiyawe adɨndi'
        ],
        bodies: [
          'Takura fayil, fahimta, wala kuskure kɨlan. Nɨmbe sababuwa fassara, gyaran gɨdɨna, misali nɨmbe kɨlan.',
          'Kodu takura, a duba, kuruwa gyara, wala fahimta a fassara. Nɨmbe gɨdɨna gɨdɨna kɨlan.',
          'Matsalawa kɨlan. Nɨmbe a kɨla kɨla kɨlan, kɨla fassara, a gɨdɨna kam kɨlan wa kɨlawa gɨrɨn.',
          'Kodu nɨmbe kɨlan a karanta, asal sababuwa kɨlan, kuruwa fahimtar tunani gɨrɨn kɨlan nɨmbe gɨdɨna.',
          "Maudu'in kɨlan, wala gajeren koda takura. Fassara, zane a kalmomi, kuruwa tambayoyin atisaye."
        ]
      },
      technical: {
        headlines: [
          'Shell sa gɨdɨna. Shigarwa a jira.',
          'Zagayen wakili shiru',
          'Shirye don aikawa',
          'Stdin budde',
          'Kayan aiki sa gɨdɨna'
        ],
        bodies: [
          'Hanyar repo, gwajin da ya fadi, ko stack trace kɨlan. Kayan aiki: fs, git, exec, search, patch, http.',
          'Yatun prompt kani tool calls. Multi-file edits, test runs, git ops, kani web fetches.',
          'Yatun task. Ngai nani plan, call tools, verify output. Logs stream inline; diffs returned pre-apply.',
          'Natural language ko structured commands. Flow: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Describe change; ngai nani return diffs kani test output.'
        ]
      },
      uwu: {
        headlines: [
          'uwu shiri!',
          'openamer-san sauraro',
          '*sauti ƙaramar maballin*',
          'mu gyara abubuwa tare!',
          'umarni jira!'
        ],
        bodies: [
          'fayil mai kwaro ko buri manna~ Nya karanta, gyara, gwada; duk da ƙananan sawun ƙafa bambance-bambance akan owo',
          'aiki faɗa mini, ko ƙarami sosai~ Nya alkawari commit tsabta da gyara laushi, nyuu~',
          'Sako kuskure ka a nan! Zan nemo sanadin, in gyara, in bar jerin gwaji mai dadi a baya.',
          'Ba ni hanyar wurin ajiya ko kuskure, zan kula da shi. Tsauri ga lambar da ba ta kyau, tausayi gare ka~',
          'Zan iya gudanar gwaji, gyara fayiloli, da bude PR don a duba. Kawai ka ce kalma, aboki.'
        ]
      }
    },
    fallback: {
      headlines: [
        'Nani nani nani nani today?',
        'Nani nani nani?',
        'Nani OpenAmer nani look at?',
        'Nani nani start?',
        'Nani nani attention?'
      ],
      bodies: [
        'Yatun bug, branch, plan, or rough idea. Ngai nani inspect repo kani turn it into next concrete step.',
        'Yatun code, question, or stuck part. Ngai nani read room before making changes.',
        'Yatun task, failing path, or half-formed plan. Ngai nani help turn it into action.',
        'Yatun problem, goal, or file. Ngai nani inspect first kani keep next step concrete.',
        'Yatun context. Ngai nani help sort it into plan or fix.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mada yana aiki. Menene mu yi?',
        'Nani ${label} OpenAmer nani see?',
        '${label} mada shirye.',
        'Nani ${label} OpenAmer nani tackle?',
        'Nani nani begin?'
      ],
      bodies: [
        'Yatun task, file, or rough idea. Ngai nani use configured voice kani keep work grounded in this repo.',
        'Yatun context or stuck part. Ngai nani adapt to configured personality.',
        "Yatun problem, file, or idea. Ngai nani follow personality you've configured.",
        'Yatun task here. Ngai nani keep work grounded in repo.',
        'Yatun context kani ngai nani answer in ${label} mode.'
      ]
    }
  }
})
