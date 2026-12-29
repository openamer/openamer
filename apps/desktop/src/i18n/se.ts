import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// se — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const se = defineLocale({
  common: {
    apply: 'Bija',
    back: 'Máhca',
    save: 'Vurke',
    saving: 'Vurkejuvvo…',
    cancel: 'Beassat',
    change: 'Molsso',
    choose: 'Vállje',
    clear: 'Čielga',
    close: 'Gidde',
    collapse: 'Oanehit',
    confirm: 'Nanne',
    connect: 'Čatna',
    connecting: 'Čatná…',
    continue: 'Joatkke',
    copied: 'Kopierejuvvon',
    copy: 'Kopiere',
    copyFailed: 'Kopieren ii lihkostuvvan',
    delete: 'Sihko',
    docs: 'Dokumeanttat',
    done: 'Deal',
    error: 'Meattáhus',
    expand: 'Viiddit',
    failed: 'Ii lihkostuvvan',
    formatJson: 'Formáter JSON',
    free: 'Nuvttá',
    loading: 'Lohkkojuvvo…',
    notSet: 'Ii bijahuvvon',
    refresh: 'Viežžá',
    remove: 'Sihko',
    replace: 'Buhtte',
    retry: 'Geahččal fas',
    run: 'Bija johtui',
    send: 'Sádde',
    set: 'Bija',
    skip: 'Njuike',
    update: 'Ođasmahte',
    on: 'Jođus',
    off: 'Ii jođus',
    tryHint: term => `Geahččal “${term}”`
  },
  fileMenu: {
    revealFinder: 'Čájet Finderis',
    revealExplorer: 'Čájet File Exploreris',
    revealFileManager: 'Raba fielbma mappá',
    revealInSidebar: 'Čájet fiilabálgos',
    copyPath: 'Kopiere bálgá',
    copyRelativePath: 'Kopiere relatiiva bálgá',
    rename: 'Ođđa namma…',
    delete: 'Sihko',
    renameTitle: 'Ođđa namma',
    renameLabel: 'Ođđa namma',
    deleteTitle: name => `Sihko ${name}?`,
    deleteBody: 'Dat sirdojuvvo rohkkái — sáhtát dan fas váldit ruovttoluotta.',
    pathCopied: 'Bálggis kopierejuvvon'
  },
  settings: {
    mcp: {
      newServer: 'Ođđa server',
      emptyTitle: 'Ii MCP-servarat',
      emptyDesc: 'Lasit stdio dahje HTTP-servera vai MCP-neavttit čájehuvvojit.',
      disabled: 'dulvehis',
      name: 'Namma',
      remove: 'Váldde eret',
      saveServer: 'Vurke servera',
      catalogEmpty: 'Ii katalogadieđut oažžumis.',
      catalogInstalled: 'Installerejuvvon',
      catalogEnabled: 'Jođus',
      catalogNeedsInstall: 'Dárbbaša buildejumi',
      catalogInstall: 'Installe',
      catalogEnvRequired: 'Deavdde gáibiduvvon árvvuid ovdal go installere.',
      statusNeedsAuth: 'Dárbbaša duođaštusa',
      statusError: 'Meattáhus',
      statusOff: 'Ii jođus',
      allServers: 'Buot servarat',
      authenticatedTitle: 'Duođaštuvvon',
      waitingForBrowser: 'Vuordá browsera…',
      authenticate: 'Duođašta',
      unsavedConnect: 'Ii vurkejuvvon — vurke mcp.json vai čatnat.',
      noOutput: 'Ii vel olggosboađu.',
      loading: 'Lohkkojuvvo MCP-servarat...',
      failedLoad: 'MCP-konfigurerejupmi ii lohkkon',
      nameRequiredTitle: 'Namma gáldo',
      nameRequiredMessage: 'Bija dán MCP-servarii konfigurerejupme-namma.',
      objectRequired: 'Server-konfigurerejupmi ferte leat JSON-objekta',
      invalidJson: 'Hilggon MCP JSON',
      saveFailed: 'Vurken ii lihkostuvvan',
      removeFailed: 'Eretváldin ii lihkostuvvan',
      gatewayUnavailableTitle: 'Gateway ii oažžumis',
      gatewayUnavailableMessage: 'Čatna gateway ođđasit ovdal go lohkat MCP ođđasit.',
      reloadedTitle: 'MCP-neavttit lohkojuvvon ođđasit',
      reloadedMessage: 'Ođđa neavttiskemat doaimmahit ođđa vuorruin.',
      reloadFailed: 'MCP ođđasitlohkan ii lihkostuvvan',
      savedTitle: 'MCP-server vurkejuvvon',
      savedMessage: name => `${name} doaimma MCP ođđasitlohkama maŋŋá.`,
      reload: 'Lohke MCP ođđasit',
      reloading: 'Lohkejuvvo ođđasit...',
      editServer: 'Heive servera',
      serverJson: 'Server-JSON',
      test: 'Geahččal oktavuođa',
      testing: 'Geahččala...',
      testOk: count => `Čadnojuvvon — ${count} neavtti ${count === 1 ? '' : 's'} oažžumis`,
      testFailed: 'Oktavuohta ii lihkostuvvan',
      enableServer: name => `Bija ${name} johtui`,
      disableServer: name => `Bija ${name} eret johtus`,
      serverEnabled: name => `${name} jođus — doaimma ođđa sessionaiguin.`,
      serverDisabled: name => `${name} ii jođus — doaimma ođđa sessionaiguin.`,
      toggleFailed: name => `Ii sáhttán molssut ${name}`,
      tabServers: 'Servarat',
      tabCatalog: 'Kataloga',
      catalogLoading: 'Lohkkojuvvo MCP-kataloga...',
      catalogLoadFailed: 'MCP-kataloga ii lohkkon',
      catalogInstalling: 'Installerejuvvo...',
      catalogInstallStarted: name => `${name} installerejuvvo... doaimma ođđa sessionaiguin go geargan.`,
      catalogInstallFailed: name => `Ii sáhttán installere ${name}`,
      catalogEnvPrompt: name => `${name} gáibida dieđuid`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} oažžumis`,
      statusConnecting: 'Čatná…',
      authenticatedMessage: (server, count) => `${server}: ${count} neavttit`,
      enableTool: tool => `Bija ${tool} johtui`,
      disableTool: tool => `Bija ${tool} eret johtus`
    },
    model: {
      loading: 'Lohkkojuvvo modeallakonfigurerejupmi...',
      appliesDesc: 'Doaimma ođđa sessionaiguin. Geavat modeallaválljema čállimis vai molssut aktiiva ságastallama.',
      provider: 'Fálaldat',
      model: 'Modealla',
      applying: 'Biddjojuvvo...',
      defaultsLabel: 'Dábálašárvvut',
      reasoning: 'Jurddašeapmi',
      reasoningOff: 'Ii jođus',
      defaultsFailed: 'Ii sáhttán vurket modealladábálašárvuid',
      auxiliaryTitle: 'Lasimodeallat',
      resetAllToMain: 'Máhca buot váldomodeallii',
      auxiliaryDesc:
        'Veahkandoaimmat jođehit váldomodeallas dábálaččat. Bija juohke doibmii iežas modealla vai molssut dan.',
      setToMain: 'Bija váldomodeallan',
      change: 'Molsso',
      autoUseMain: 'auto · geavat váldomodealla',
      providerDefault: '(fálaldaga dábálaš)',
      fallbackAdd: 'Lasit varamodealla',
      fallbackEmpty: 'Ii varamodeallaid — dábálaš modealla geavahuvvo gitta go dat ii lihkostuva.',
      notInCatalog: 'ii leat dán fálaldaga modeallalisttus — jearaldagat sáhttet molssut varamodeallii.',
      tasks: {
        vision: {
          label: 'Vástá',
          hint: 'Gova dárkkisteapmi'
        },
        web_extract: {
          label: 'Neahttalohkan',
          hint: 'Siiddu čoahkkáigeassu'
        },
        compression: {
          label: 'Kompression',
          hint: 'Konteavstta kompressio'
        },
        skills_hub: {
          label: 'Máhttohub',
          hint: 'Máhttoza'
        },
        approval: {
          label: 'Doarvan',
          hint: 'Čeahpes automáhtalaš doarvan'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP-neavtti stivrejupmi'
        },
        title_generation: {
          label: 'Nammanráhkadus',
          hint: 'Sessionnammat'
        },
        curator: {
          label: 'Kurehtor',
          hint: 'Máhtto-geavahusa dárkkisteapmi'
        }
      },
      moaDesc:
        'Konfigurer navnedi forhåndsinnstillinger som vises som modeller under Mixture of Agents-vevreren. Aggregatoren er handlingsmodellen – den kjører hvert trinn i verktøysløyfen, og mesteparten av kjørekostnaden faktureres til vevreren.',
      staleAux: (count, names, provider) =>
        `${count} auxiliary-task${count === 1 ? '' : 's'} (${names}) juoksuttuvvat vázálle ${provider}, eatnan gáspi modelas.`,
      otherProviders: 'bieru providerat',
      setDefault: 'Mearka default',
      addPreset: 'Lisät preset',
      addReference: 'Lisät referansemodel',
      aggregator: 'Aggregátor'
    },
    gateway: {
      sshHostPickTitle: 'Gielda',
      sshHostPickDesc: 'Host-alias ~/.ssh/config, dahje Custom vai čálát ieš.',
      sshHostCustom: 'Custom (čále ieš)…',
      sshUserTitle: 'Geavaheaddji',
      sshUserDesc: 'Guorus = ~/.ssh/config dahje du dalaš geavaheaddji.',
      sshUserPlaceholder: '~/.ssh/config',
      sshPortDesc: 'Guorus = 22 dahje ~/.ssh/config porta.',
      sshKeyTitle: 'Identitehtafiila',
      sshKeyDesc: 'Priváhtačoavdaga bálggis. Guorus = ssh-agent dahje ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer bálggis (válljelaš)',
      sshOpenAmerPathDesc: 'Olles bálggis gáidnálaš openamer-binarii. Guorus = automáhtalaš gávdnama.',
      sshTestConnection: 'Geahččal SSH',
      sshConnect: 'Čatna',
      sshButtonsHint: 'Vurke doaimma boahtte álggahusas. Čatna čatná dál ođđasit.',
      sshIncompleteHost: 'Čále SSH-host ovdal go čatnat.',
      sshErrUnreachable: 'Ii ožžon oktavuođa dan host:in SSH:ain. Dárkkis hosta, porta ja du neahtta.',
      sshErrAuth:
        'SSH-duođaštus ii lihkostuvvan. Bija du čoavdaga ssh-agent:i (ssh-add) dahje bija IdentityFile ~/.ssh/config:ii — OpenAmer jođiha ssh interaktiivvalaččat.',
      sshErrHostKey:
        'Host-čoavdaga lea MOLSSON go maŋimustá čadnet. Dárkkis ahte dát lea sihkkar, ja jođit de ssh-keygen -R <host> ja čatna ođđasit.',
      sshErrNotInstalled:
        'OpenAmer ii leat installerejuvvon gáidnálaš hostii. Installe dan dohko (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) dahje bija OpenAmer bálgá.',
      sshErrPlatform:
        'Gáidnálaš platforma ii dorjojuvvo. OpenAmer Desktop SSH-moda dorjo Linux, macOS ja Windows gáidnálaš hostaid.',
      sshErrTimeout: 'SSH-oktavuohta áiggi nohkai. Host ii baicce leat oažžumis dahje lea oađđimin.',
      sshErrUpdateRequired: 'Ođasmahte OpenAmer gáidnálaš hostas ovdal go čatnat Desktop SSH:ain.',
      sshErrUnknown: 'SSH-oktavuohta ii lihkostuvvan.',
      loading: 'Lohkkojuvvo gateway-heivehusat...',
      unavailableTitle: 'Gateway-heivehusat eai oažžumis',
      unavailableDesc: 'Desktoppa IPC-látna ii čájet gateway-heivehusaid.',
      title: 'Gateway-oktavuohta',
      envOverride: 'env-molssun',
      intro:
        'OpenAmer Desktop álggaha iežas báikkálaš gateway dábálaččat. Geavat gáidnálaš gateway go hálidat ahte dát prográmma stivre juo jođus leahkki OpenAmer-backend eará mašiinnas dahje luohtes proxy duogážis. Vállje vulobealde profiilla vai das šaddá iežas gáidnálaš host.',
      appliesTo: 'Gullá',
      allProfiles: 'Buot profiillat',
      defaultConnection: 'Dábálaš oktavuohta juohke profiilii mas ii leat iežas molssun.',
      envOverrideTitle: 'Environment-variáblat stivrejit dán desktoppa sessiona.',
      envOverrideDesc:
        'Váldde OPENAMER_DESKTOP_REMOTE_URL ja OPENAMER_DESKTOP_REMOTE_TOKEN eret, vai geavahat vurkejuvvon heivehusa vulobealde.',
      profileConnection: profile =>
        `Oktavuohta geavahuvvo dušše go “${profile}” lea aktiiva profiil. Vállje Geavat dábálaš gateway vai váldát eret dan molssuma.`,
      modeTitle: 'Oktavuođamoda',
      localTitle: 'Báikkálaš gateway',
      localDesc: 'Álggat priváhta OpenAmer-backend localhostas. Dát lea dábálaš ja doaimma offline.',
      inheritTitle: 'Geavat dábálaš gateway',
      inheritDesc: 'Váldde dán profiilla molssuma eret ja geavat dábálaš oktavuođa.',
      remoteTitle: 'Gáidnálaš gateway',
      remoteDesc: 'Čatna dán desktoppa láse gáidnálaš OpenAmer-backend:i.',
      remoteAuthHint:
        'Hostejuvvon gatewayat geavahit OAuth dahje geavahanamme ja beassansáni; iešhostejuvvon gatewayat sáhttet geavahit session-tokena.',
      cloudTitle: 'OpenAmer balva',
      cloudDesc: 'Čále sisa oktii OpenAmer Cloud:i ja vállje du kontto agendtain — ii dárbbaš liibmet URL.',
      cloudSignInTitle: 'OpenAmer balva',
      cloudSignIn: 'Čále sisa OpenAmer Cloud:i',
      cloudSignedIn: 'Čálán sisa OpenAmer Cloud:i',
      cloudNeedsSignIn: 'Čále sisa OpenAmer Cloud:i vai gávdnat du kontto agendtaid.',
      cloudSignedInDesc: 'Don leat čálán sisa. Vállje vulobealde agendta; session ođasmahtto automáhtalaččat.',
      cloudAgentsTitle: 'Du agendtat',
      cloudOrgPickerTitle: 'Vállje organisasuvnna',
      cloudOrgSelect: 'Vállje',
      cloudOrgChange: 'Molssut org',
      cloudOrgRole: role => `Rolla: ${role}`,
      cloudLoadingAgents: 'Lohkkojuvvo du agendtat…',
      cloudNoAgents: {
        before: 'Ii agendtaid gávdnon dán konttos. Ráhkat ovtta ',
        linkText: 'OpenAmer-portálas',
        after: ', ja de ođasmahte.'
      },
      cloudRefresh: 'Viežžá',
      cloudConnect: 'Čatna',
      cloudConnecting: 'Čatná…',
      cloudDiscoverFailed: 'Ii sáhttán lohkat du OpenAmer Cloud agendtaid',
      cloudConnectFailed: 'Ii sáhttán čatnat dan agendtii',
      cloudSignInFailed: 'OpenAmer Cloud sisačáliheapmi ii lihkostuvvan',
      cloudSignedOutTitle: 'Čálán olggos OpenAmer Cloud:is',
      cloudSignedOutMessage: 'OpenAmer Cloud session čielgojuvvon.',
      cloudConnectedTitle: 'Čadnojuvvon',
      cloudConnectedPill: 'Čadnojuvvon',
      cloudConnectedTo: name => `Čadnojuvvon: ${name}`,
      cloudAgentProvisioning: 'Ráhkaduvvo…',
      cloudStatusLabel: status => `Statusa: ${status}`,
      remoteUrlTitle: 'Gáidnálaš URL',
      remoteUrlDesc: 'Vuolgga-URL gáidnálaš dashboard-backend:i. Bálgáovddit dorjojuvvojit, omd. /openamer.',
      probing: 'Dárkkista goas dát gateway duođašta…',
      probeError: 'Ii vel ožžon oktavuođa dán gateway:in. Dárkkis URL — duođaštusvuohki ihtá go dat vástida.',
      signedIn: 'Čálán sisa',
      signIn: 'Čále sisa',
      signOut: 'Čále olggos',
      signInWith: provider => `Čále sisa ${provider}ain`,
      authTitle: 'Duođaštus',
      authSignedInPassword:
        'Dát gateway geavaha geavahanamme ja beassansáni. Don leat čálán sisa; session ođasmahtto automáhtalaččat.',
      authSignedInOauth: 'Dát gateway geavaha OAuth. Don leat čálán sisa; session ođasmahtto automáhtalaččat.',
      authNeedsPassword:
        'Dát gateway geavaha geavahanamme ja beassansáni. Čále sisa vai lobistat dán desktoppa prográmma.',
      authNeedsOauth: provider =>
        `Dát gateway geavaha OAuth. Čále sisa ${provider}ain vai lobistat dán desktoppa prográmma.`,
      tokenTitle: 'Session-token',
      tokenDesc:
        'Dashboard-session-token mii geavahuvvo REST ja WebSocket oktavuođas. Guđe guorus, vai vurkejuvvon token bissu.',
      existingToken: value => `Dalaš token ${value}`,
      savedToken: 'vurkejuvvon',
      pasteSessionToken: 'Liibme session-tokena',
      testRemote: 'Geahččal gáidnálaš',
      saveForRestart: 'Vurke boahtte ođđasitálggahussii',
      saveAndReconnect: 'Vurke ja čatna ođđasit',
      diagnostics: 'Diagnostihkka',
      diagnosticsDesc: 'Čájet desktop.log du fiiladoaimmaheaddjis — ávkkálaš go gateway ii álgga.',
      openLogs: 'Raba loggat',
      incompleteTitle: 'Gáidnálaš gateway ii geargan',
      incompleteSignIn: 'Čále gáidnálaš URL ja čále sisa ovdal go molssut gáidnálažžan.',
      incompleteToken: 'Čále gáidnálaš URL ja session-token ovdal go molssut gáidnálažžan.',
      incompleteSignInTest: 'Čále gáidnálaš URL ja čále sisa ovdal go geahččalat.',
      incompleteTokenTest: 'Čále gáidnálaš URL ja session-token ovdal go geahččalat.',
      enterUrlFirst: 'Čále gáidnálaš URL vuos.',
      restartingTitle: 'Gateway-oktavuohta álggahuvvo ođđasit',
      savedTitle: 'Gateway-heivehusat vurkejuvvon',
      restartingMessage: 'OpenAmer Desktop čatná ođđasit vurkejuvvon heivehusaiguin — lássi bissu rabas.',
      savedMessage: 'Vurkejuvvon boahtte ođđasitálggahussii.',
      connectedTo: (baseUrl, version) => `Čadnojuvvon ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Gáidnálaš gateway oažžumis',
      signedOutTitle: 'Čálán olggos',
      signedOutMessage: 'Gáidnálaš gateway session čielgojuvvon.',
      failedLoad: 'Gateway-heivehusat eai lohkkon',
      signInFailed: 'Sisačáliheapmi ii lihkostuvvan',
      signOutFailed: 'Olggosčáliheapmi ii lihkostuvvan',
      testFailed: 'Gáidnálaš gateway geahččal ii lihkostuvvan',
      applyFailed: 'Ii sáhttán bijat gateway-heivehusaid',
      saveFailed: 'Ii sáhttán vurket gateway-heivehusaid',
      sshTitle: 'Čatna SSH:ain',
      sshDesc:
        'OpenAmer álggahuvvo gáidnálaččas SSH:ain ja tunelejuvvo dán prográmmii — ii dárbbaš álggahit dahje čájet mihkkege ieš. Gáibida doaimmalaš čoavdaga-SSH-oktavuođa hostii.',
      sshTrustHint: 'Vuosttaš čájehuvvon host-čoavdaga luohttá ja biddjojuvvo; maŋŋelaš molssumat gieldojuvvojit.',
      sshHostTitle: 'Värd',
      sshHostDesc: 'geavaheaddji@host, dahje Host-alias ~/.ssh/config',
      sshHostPick: 'Vállje hosta…',
      sshPortTitle: 'Porta',
      sshOpenAmerPathPlaceholder: 'automáhtalaš gávdnan',
      sshReachable: (host, platform) => `Oažžumis: ${host} (${platform}) — OpenAmer gávdnon`
    },
    keys: {
      loading: 'Lohkkojuvvo API-čoavdagat ja dieđut...',
      failedLoad: 'API-čoavdagat eai lohkkon',
      empty: 'Dás kategorijas ii leat vel mihkkege heivehuvvon.'
    },
    toolsets: {
      noProviderOptions:
        'Dán neavttekoarttas ii leat fálaldagaválljemit — bija dan johtui ja dat doaimma du dalaš heivehusaiguin.',
      noProviders: 'Ii fálaldagat oažžumis dán neavttekoartta várás dál.',
      ready: 'Gárvvis',
      needsSignIn: 'Dárbbaša sisačáliheami',
      needsSetup: 'Dárbbaša heiveheami',
      openamerIncluded: 'Mielde OpenAmer-subscription:as — čále sisa OpenAmer Portal:i vai aktiveret.',
      openamerAuthNeededTitle: 'Čále sisa OpenAmer Portal:i',
      openamerAuthSignIn: 'Čále sisa',
      openamerAuthDoneTitle: 'OpenAmer Portal čadnojuvvon',
      openamerAuthDoneMessage: 'Du subscription-backendat leat dál aktiivvat.',
      openamerAuthFailed: 'OpenAmer Portal sisačáliheapmi ii geargan',
      noApiKeyRequired: 'Ii API-čoavdaga gáibit.',
      postSetupInstalledHint: 'Installerejuvvon. Jođit heiveheami dušše jus juoga ii doaimma.',
      postSetupRun: 'Jođit heiveheami',
      postSetupRerun: 'Jođit heiveheami ođđasit',
      postSetupInstalled: 'Installerejuvvon',
      postSetupRunning: 'Installerejuvvo…',
      postSetupStarting: 'Álggahuvvo…',
      postSetupCompleteTitle: 'Heiveheapmi geargan',
      postSetupErrorTitle: 'Heiveheapmi geargan meattáhusaiguin',
      webCapabilityUnset: 'ii bijahuvvon',
      webUseForSearch: 'Geavat ozamuššii',
      webUseForExtract: 'Geavat lohkamii',
      webUsedForSearch: 'Ozanbackend',
      webUsedForExtract: 'Lohkanbackend',
      loadingModels: 'Lohkkojuvvo modeallakataloga...',
      modelSectionTitle: 'Modealla',
      modelInUse: 'Geavahusas',
      modelDefault: 'dábálaš',
      modelInactiveHint: 'Vállje dán backend vuos vai molssut dan modealla.',
      modelSelectedTitle: 'Modealla válljejuvvon',
      terminalBackend: {
        sectionTitle: 'Čađahusbackend',
        loading: 'Dárkkistuvvo čađahusbackendat…',
        failedLoad: 'Ii sáhttán lohkat terminal-backendaid',
        ready: 'Gárvvis',
        needsSetup: 'Dárbbaša heiveheami',
        unavailable: 'Ii oažžumis',
        inUse: 'Geavahusas',
        selectedTitle: 'Backend válljejuvvon',
        needsSetupHint: 'Sáhtát válljet dán backend dál — komandat eai doaimma gitta go heiveheapmi lea geargan.',
        selectedMessage: backend => `Terminal-komandat jođihuvvojit dál ${backend} bokte. Doaimma ođđa sessionaiguin.`,
        failedSelect: backend => `Ii sáhttán válljet ${backend}`
      },
      loadingConfig: 'Lohkkojuvvo konfigurerejupmi',
      savedTitle: 'Dieđut vurkejuvvon',
      savedMessage: key => `${key} ođasmahttojuvvon.`,
      removedTitle: 'Dieđut váldojuvvon eret',
      removedMessage: key => `${key} váldojuvvon eret.`,
      failedSave: key => `Ii sáhttán vurket ${key}`,
      failedRemove: key => `Ii sáhttán váldit ${key} eret`,
      failedReveal: key => `Ii sáhttán čájet ${key}`,
      removeConfirm: key => `Váldde ${key} eret .env:is?`,
      set: 'Bija',
      notSet: 'Ii bijahuvvon',
      selectedTitle: 'Fálaldat válljejuvvon',
      selectedMessage: provider => `${provider} lea dál aktiivva.`,
      failedSelect: provider => `Ii sáhttán válljet ${provider}`,
      failedLoad: 'Neavttikonfigurerejupmi ii lohkkon',
      openamerAuthNeededMessage: provider =>
        `${provider} lea vurkejuvvon, muhto ii aktiveru gitta go čálát sisa OpenAmer Portal:i.`,
      postSetupHint: step =>
        `Dát backend gáibida oktii installereami (${step}). Jođiha dán mašiinnas — sáhttá váldit moadde minuhta.`,
      postSetupCompleteMessage: step => `${step} installerejuvvon.`,
      postSetupErrorMessage: step => `Dárkkis ${step}-logga.`,
      postSetupFailed: step => `Ii sáhttán jođihit ${step} heiveheami`,
      webSearchActive: backend => `Oza: ${backend}`,
      webExtractActive: backend => `Lohkan: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} stivre dál web-${capability}.`,
      failedSelectCapability: provider => `Ii sáhttán bijat ${provider}`,
      modelCount: count => `${count} modealla ${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} doaimma ođđa sessionaiguin.`,
      failedSelectModel: model => `Ii sáhttán válljet ${model}`
    },
    config: {
      none: 'Ii oktage',
      noneParen: '(ii oktage)',
      builtinOnly: 'Dušše sisabiddjon',
      notSet: 'Ii bijahuvvon',
      commaSeparated: 'kommaiguin sirrejuvvon árvvut',
      loading: 'Lohkkojuvvo OpenAmer konfigurerejupmi...',
      emptyTitle: 'Ii mihkkege heivehuvvot',
      emptyDesc: 'Dás oasis ii leat heivehanárvvut.',
      failedLoad: 'Heivehusat eai lohkkon',
      autosaveFailed: 'Automáhtalaš vurken ii lihkostuvvan',
      imported: 'Konfigurerejupmi importerejuvvon',
      invalidJson: 'Hilggon konfigurerejupmi JSON',
      keepAwakeTitle: 'Bissu dihtor árkosin',
      keepAwakeDesc:
        'Bisse dán mašiinna oađđimin, vai guhkes dahje ihkku jođus leahkki jođut joatket. Čájeheapmi sáhttá ain sevdnot.'
    },
    credentials: {
      pasteKey: 'Liibme čoavdaga',
      optional: 'Dárbbašmeahttun',
      enterValueFirst: 'Čále árvvu vuos.',
      couldNotSave: 'Ii sáhttán vurket dieđu.',
      remove: 'Váldde eret',
      getKey: 'Oažžu čoavdaga',
      saving: 'Vurkejuvvo',
      pasteLabelKey: label => `Liibme ${label}-čoavdaga`
    },
    envActions: {
      credentialActions: 'Dieđuid doaimmat',
      manageInKeys: 'Heivehusat API-čoavdagiin',
      docs: 'Dokumeanttat',
      hideValue: 'Čiega árvvu',
      revealValue: 'Čájet árvvu',
      replace: 'Buhtte',
      set: 'Bija',
      clear: 'Čielga',
      actionsFor: label => `Doaimmat ${label}:ii`
    },
    closeSettings: 'Gidde heivehusaid',
    exportConfig: 'Eksportere heivehusat',
    importConfig: 'Importere heivehusat',
    resetToDefaults: 'Máhca dábálašárvvuide',
    resetConfirm: 'Máhca buot heivehusaid OpenAmer dábálašárvvuide?',
    exportFailed: 'Eksporteren ii lihkostuvvan',
    resetFailed: 'Máhcan ii lihkostuvvan',
    nav: {
      providers: 'Fálaldagat',
      providerAccounts: 'Kontot',
      providerApiKeys: 'API-čoavdagat',
      providerCustomEndpoints: 'Iešgárvosaš endpointat',
      gateway: 'Gáhtá',
      apiKeys: 'Neavttit & čoavdagat',
      keybinds: 'Boallo-skovit',
      keysTools: 'Neavttit',
      keysSettings: 'Heivehusat',
      mcp: 'MCP',
      archivedChats: 'Arkiiverejuvvon ságastallamat',
      about: 'Birra',
      billing: 'Maksin',
      notifications: 'Muitalusat',
      plugins: 'Pluginat',
      groups: {
        chat: 'Ságastallan & vástádusat',
        connect: 'Beassan & čoavdagat',
        behavior: 'Láhtem',
        surface: 'Liidni',
        system: 'Vuogádat'
      },
      appearanceViews: {
        display: 'Čájeheapmi',
        language: 'Giella',
        pet: 'Guoibmi',
        theme: 'Fáddá'
      },
      modelViews: {
        main: 'Váldomodealla',
        fallback: 'Varamodeallat',
        auxiliary: 'Veahkkemodeallat',
        subagents: 'Vuolleágental',
        moa: 'Ágentaid seagis'
      }
    },
    plugins: {
      title: 'Desktoppa pluginat',
      blurb:
        'UI-lasihanat mat lohkojuvvojit dán prográmmii — mat leat builhas mielde, dahje mat bidjojuvvojit desktop-plugins mappái (mielde luktá mat OpenAmer čállá). Go plugin dulvejuvvo, dat váldojuvvo eret njuolgga, ja dat bissu maŋŋá go prográmma álggahuvvo ođđasit.',
      count: n => `${n} installerejuvvon`,
      openFolder: 'Raba pluginaid mappá',
      rescan: 'Dárkkis ođđasit',
      reveal: 'Čájet fiiladoaimmaheaddjis',
      enable: 'Bija johtui',
      disable: 'Bija eret johtus',
      failed: 'ii lihkostuvvan',
      empty: 'Ii vel desktoppa pluginaid installerejuvvon.',
      kinds: {
        bundled: 'mielde builhas',
        disk: 'diskas',
        runtime: 'körtid'
      },
      manage: 'Váldde agent plugins'
    },
    notifications: {
      title: 'Muitalusat',
      intro:
        'Natiiva desktoppa muitalusat, mat leat earálágan go prográmma siste čájehuvvon dieđut. Dát leat laitespecifihkalaččat — juohke dihtor vurke iežas heivehusaid.',
      enableAll: 'Bija muitalusaid johtui',
      enableAllDesc: 'Váldoboallu. Bija dán eret johtus vai buot muitalusat vulobealde jaskkohuvvojit.',
      focusedHint: 'Gearganmearkkasat boahtet dušše go OpenAmer lea duogážis.',
      kinds: {
        approval: {
          label: 'Lohpi dárbbašuvvo',
          description: 'Komanda vuordá ahte doarvot dahje hilggot dan.'
        },
        input: {
          label: 'Atná du čállima',
          description: 'OpenAmer jearai jearaldaga dahje dárbbaša beassansáni dahje čiegusdieđu.'
        },
        turnDone: {
          label: 'Vástádus gárvvis',
          description: 'Vuorru geargan go OpenAmer lei duogážis.'
        },
        turnError: {
          label: 'Vuorru ii lihkostuvvan',
          description: 'Vuorru nohkai meattáhusain.'
        },
        backgroundDone: {
          label: 'Duogášdoaibma geargan',
          description: 'Duogážii bidjon terminal-komanda geargan.'
        },
        credits: {
          label: 'Kredihtamearkkasat',
          description: 'Kredihtaoktavuohta lea bisánan dahje máhcahuvvon.'
        }
      },
      test: 'Sádde geahččalmuitalusa',
      testTitle: 'OpenAmer',
      testBody: 'Muitalusat doaimmahit.',
      testSent:
        'Geahččalmuitalus sáddejuvvon. Jus mihkkege ii ihte, dárkkis du OS muitaluslobiid ja Focus/Do Not Disturb.',
      testUnsupported: 'Dát systema ii dorjo natiiva muitalusaid.',
      completionSoundTitle: 'Gearganjietna',
      completionSoundDesc: 'Čuojahuvvo go agendavuorru geargan. Vállje preseta ja geahččal dan dás.',
      completionSoundPreview: 'Ovdačájeheapmi'
    },
    sections: {
      model: 'Modealla',
      chat: 'Ságastallan',
      appearance: 'Hápmi',
      workspace: 'Bargosadji',
      safety: 'Sihkkarvuohta',
      memory: 'Muitu & konteaksta',
      voice: 'Jietna',
      advanced: 'Viidásut'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop birra',
      config: 'Oza heivehusaid...',
      gateway: 'Gateway oktavuohta...',
      keys: 'Oza API-čoavdagiid...',
      mcp: 'Oza MCP-servarid...',
      sessions: 'Oza arkiiverejuvvon sessionaid...'
    },
    modeOptions: {
      light: {
        label: 'Čuovga',
        description: 'Čuovggas desktoppa čájeheamit'
      },
      dark: {
        label: 'Seavdnjadas',
        description: 'Váddjásis čuovgga bargosadji'
      },
      system: {
        label: 'Systema',
        description: 'Čuovo OS hámi'
      }
    },
    appearance: {
      title: 'Hápmi',
      intro:
        'Dát leat dušše desktoppa čájeheanhálggut. Moda stivre čuovgga; tema stivre deattuid paletta ja ságastallančájeheami stiilla.',
      colorMode: 'Ivvnemoda',
      colorModeDesc: 'Vállje bissovaš moda dahje atte OpenAmer čuovvu du systema heivehusa.',
      toolViewTitle: 'Neavtegoasáhusaid čájeheapmi',
      toolViewDesc: 'Product čiega neavtti hálbmaid; Technical čájeha olles sisaboađu ja olggosboađu.',
      uiScaleTitle: 'UI-skála',
      uiScaleDesc: (percent: number) =>
        `Skálere teavstta ja čuohkkemiid olles prográmmas. Cmd/Ctrl +, - ja 0 doaimmahit maiddái. Dalaš: ${percent}%.`,
      translucencyTitle: 'Lási čielggasvuohta',
      translucencyDesc: 'Oainnu du desktoppa olles lásis. Dušše macOS ja Windows.',
      backdropTitle: 'Ságastallan duogášgovva',
      backdropDesc: 'Váibasgovva ságastallama duogážis.',
      embedsTitle: 'Inline-embeddit',
      embedsDesc:
        'Ovdačájeheamit lohkojuvvojit njealjádasbeali siiduin (YouTube, X, …). Ask čájeha placeholder gitta go don lobistat juohke ovtta; Always viežžá daid iešalddis; Off vurke liŋkkaid dábálažžan.',
      embedsAsk: 'Jeara',
      embedsAlways: 'Álo',
      embedsOff: 'Ii jođus',
      embedsReset: (count: number) => `Máhca ${count} lohpejuvvon ${count === 1 ? 'service' : 'services'}`,
      product: 'Buvtta',
      productDesc: 'Olbmágeahčastat neavttidoaimma, oanehis čoahkkáigeasuiguin.',
      technical: 'Teknihkalaš',
      technicalDesc: 'Lasit neavtti hálbmaid ja bođusaid ja vuollegis dieđuid.',
      themeTitle: 'Tema',
      themeDesc: 'Dušše desktoppa palettat. Válljejuvvon moda biddjojuvvo dan ala.',
      themeProfileNote: profile => `Vurkejuvvon ${profile}-profiilii — juohke profiil vurke iežas tema.`,
      installTitle: 'Installe VS Code:s',
      installDesc:
        'Biha Marketplace-ekstensuvnna id (omd. dracula-theme.theme-dracula) vai molssut dan ivvnetema desktoppa palettan.',
      installPlaceholder: 'almmuheaddji.viiddideapmi',
      installButton: 'Installe',
      installing: 'Installerejuvvo…',
      installError: 'Ii sáhttán installere dan tema.',
      installed: name => `Installerejuvvon “${name}”.`,
      removeTheme: 'Váldde tema eret',
      importedBadge: 'Importerejuvvon',
      pet: {
        title: 'Maskoti',
        intro:
          'Váldde animerejuvvon petdex-maskoti mii govččá prográmma alde ja vástida das mii OpenAmer dahká — viehka go neavttit doaimmahit, illuda go lihkostuvvá, suhtai go boahtá meattáhus.',
        restartHint:
          'Maskotiid dárbbaša jođánis ođđasitálggahusa — jođus leahkki prográmma álggahuvvui ovdal go dát doaibma lasihuvvui. Olggos OpenAmer ja raba dan ođđasit, de boađe dás fas.',
        on: 'Jođus',
        off: 'Ii jođus',
        scaleTitle: 'Stuorru',
        scaleDesc: 'Rievdat govččava maskoti sturrodaga. Doaimma juohke sajis njuolgga.',
        roamTitle: 'Vánddar',
        roamDesc: 'Atte maskoti vánddarda lásis iešalddis go ii leat doaibmin.',
        chooseTitle: 'Vállje maskoti',
        chooseDesc: 'Go válljet ovtta, dat installerejuvvo (jus dárbbašuvvo) ja biddjojuvvo johtui.',
        searchPlaceholder: 'Oza maskotiid…',
        unreachable: 'Ii sáhttán oažžut oktavuođa petdex-gallerijai. Dárkkis oktavuođa ja raba dán siiddu ođđasit.',
        noMatch: query => `Ii gávdnan maskoti mas lea "${query}".`,
        installedTag: 'installerejuvvon',
        generatedTag: 'Ráhkaduvvon',
        countCapped: (cap, total) => `Čájeha ${cap} / ${total} — čále vai oaččut unnit.`,
        count: n => `${n} maskoti ${n === 1 ? '' : 's'}.`,
        uninstall: name => `Váldde ${name} eret`,
        delete: name => `Sihko ${name}`,
        deleteTitle: name => `Sihko ${name}?`,
        deleteBody: 'Dát sihko maskoti bissovaččat — dan ii sáhte installerejuvvot ođđasit.',
        deleteConfirm: 'Sihko',
        rename: name => `Ođđa namma ${name}`,
        renameTitle: 'Ođđa namma maskotii',
        renamePlaceholder: 'Bija maskotii namma',
        renameSave: 'Vurke',
        exportPet: name => `Eksportere ${name}`,
        adoptFailed: slug => `Ii sáhttán váldit ${slug}`,
        uninstallFailed: slug => `Ii sáhttán váldit ${slug} eret`,
        renameFailed: slug => `Ii sáhttán nammat ${slug} ođđasit`,
        exportFailed: slug => `Ii sáhttán eksporteret ${slug}`,
        noneAvailable: 'Ii maskotiid oažžumis dál.',
        turnOnFailed: 'Ii sáhttán bijat maskoti johtui.',
        turnOffFailed: 'Ii sáhttán bijat maskoti eret johtus.'
      },
      themeDescriptions: {
        cyberpunk: 'Neongráhna čáhadas — matrix terminaali',
        ember: 'Golbbas karmesin ja bronza — smiehttivuođa',
        midnight: 'Dássa bláfiolet ja garppas',
        mono: 'Sebbás gráskála — minimala ja čohki',
        openamer: 'Glássa neutrálaat OpenAmer sinisá detailjit',
        'openamer-2026': 'Neidat gráat, mállo-čáhcám aktioznat, pill-komposéar — vuođđuvuohta 2026',
        slate: 'Jielá slate-blá — fokusieruvvon utvikler-tehma',
        'openamer-2027': 'Ládjogielddu papirusgielddu, obsidian mánnu, eana sinis gievrie — 2027 standard'
      },
      themeSearchPlaceholder: 'Doahttet tehmáid tai VS Code Marketplace-est…',
      themeMarketplaceTag: 'VS Code Marketplace-est'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer čállinbeavdi',
      version: value => `Veršuvdna ${value}`,
      versionUnavailable: 'Veršuvdna ii oažžumis',
      updates: 'Ođasmahttimat',
      checkNow: 'Dárkkis dál',
      checking: 'Dárkkista…',
      seeWhatsNew: 'Geahča mii lea ođđa',
      updateNow: 'Ođasmahte dál',
      releaseNotes: 'Almmuhanmuittimat',
      onLatest: 'Don leat ođđaseamos veršuvnnas.',
      installing: 'Ođasmahttin installerejuvvo dál.',
      cantUpdate: 'Dát builha ii sáhte ođasmahttit iežas prográmma siste.',
      cantReach: 'Mii eat ožžon oktavuođa ođasmahttinservariin.',
      tapCheck: 'Deaddil “Dárkkis dál” vai ozat ođasmahttimiid.',
      updateReady: count => `Ođđa ođasmahttin lea gárvvis (${count} rievdat ${count === 1 ? '' : 's'} mielde).`,
      lastChecked: age => `Maŋimustá dárkkistuvvon ${age}`,
      justNowSuffix: ' · dál dušše',
      automaticUpdates: 'Automáhtalaš ođasmahttimat',
      automaticUpdatesDesc:
        'OpenAmer dárkkista ođasmahttimiid automáhtalaččat duogážis ja muitala go ovtta lea gárvvis.',
      branchCommit: (branch, commit) => `Gren ${branch} · Commit ${commit}`,
      never: 'ii goassege',
      justNow: 'dál dušše',
      minAgo: count => `${count} min dás ovdal`,
      hoursAgo: count => `${count} diimmu dás ovdal`,
      daysAgo: count => `${count} beaivvi dás ovdal`
    },
    providers: {
      connectAccount: 'Čatna konto',
      haveApiKey: 'Lea dus API-čoavdaga sajes?',
      intro:
        'Čále sisa subscription:ain — ii dárbbaš kopieret API-čoavdaga. OpenAmer jođiha browser-sisačáliheami du ovddas, dás prográmmas.',
      connected: 'Čadnojuvvon',
      collapse: 'Oanehit',
      connectAnother: 'Čatna eará fálaldaga',
      otherProviders: 'Eará fálaldagat',
      disconnect: 'Čatna eret',
      disconnectInTerminal: 'Čatna eret (jođiha eretváldinkomanda terminalas)',
      removeConfirm: provider => `Váldde ${provider} eret?`,
      removeExternalGeneric: provider => `${provider} stivrejuvvo iežas CLI:in — váldde dan eret dohko.`,
      removeKeyManaged: provider => `${provider} heivehuvvon API-čoavdagain. Váldde dan eret API-čoavdagiin.`,
      removeTerminalConfirm: (provider, command) =>
        `Čatna ${provider} eret? Dát jođiha "${command}" terminalas vai dieđut čielgojuvvojit.`,
      removeTerminalRunning: provider => `${provider} eretčatnan jođus terminalas…`,
      removedTitle: 'Konto váldojuvvon eret',
      removedMessage: provider => `${provider} váldojuvvon eret.`,
      failedRemove: provider => `Ii sáhttán váldit ${provider} eret`,
      noProviderKeys: 'Ii fálaldaga API-čoavdagat oažžumis.',
      searchKeys: 'Oza fálaldagaid…',
      noKeysMatch: 'Ii fálaldagat vástidit du ohcamuššii.',
      localEndpoint: {
        title: 'Báikkálaš / iešgárvosaš endpoint',
        description: 'Bija OpenAmer guhte beare OpenAI-čadnon endpoint:i (Zyphra, vLLM, llama.cpp, Ollama, jna).'
      },
      loading: 'Lohkkojuvvo fálaldagat...'
    },
    sessions: {
      loading: 'Lohkkojuvvo arkiiverejuvvon sessionat…',
      archivedTitle: 'Arkiiverejuvvon sessionat',
      archivedIntro:
        'Arkiiverejuvvon ságastallamat čiegalbáhtahuvvojit sivdebálgás, muhto daid buot ságat bissu. Ctrl/⌘-klikke ságastallama sivdebálgás vai dat arkiiverejuvvo.',
      emptyArchivedTitle: 'Ii mihkkege arkiiverejuvvon',
      emptyArchivedDesc: 'Arkiivere ságastallama vai dat čiegalbáhtahuvvo dás.',
      unarchive: 'Váldde arkiivvas',
      deletePermanently: 'Sihko bissovaččat',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Máhcahuvvon',
      deleteConfirm: title => `Sihko "${title}" bissovaččat? Dát ii sáhte máhcahuvvot.`,
      autoArchiveTitle: 'Arkiivere boares ságastallamaid automáhtalaččat',
      autoArchiveDesc:
        'Arkiivere automáhtalaččat ságastallamaid maid ii leat guhká doaimmahan. Njuolggaduvvon ságastallamat eai goassege arkiiverejuvvo, ja mihkkege ii sihkkojuvvo — arkiiverejuvvon ságastallamat dušše sirdojuvvojit dás.',
      autoArchiveDaysLabel: 'Arkiivere maŋŋá',
      autoArchiveDaysUnit: 'beaivvi doaimmaheami',
      autoArchiveFailed: 'Ii sáhttán ođasmahttit automáhtalaš arkiiverema',
      defaultDirTitle: 'Dábálaš prošeaktamappá',
      defaultDirDesc:
        'Ođđa sessionat álget dán mappás, jus it vállje eará. Guđe bijahkeahttá, vai du ruovttumappá geavahuvvo.',
      defaultDirUpdated:
        'Dábálaš prošeaktamappá ođasmahttojuvvon — álggat ođđa ságastallama (Ctrl/⌘+N) vai dat doaimma',
      defaultsTo: label => `Dábálaččat ${label}.`,
      change: 'Molsso',
      choose: 'Vállje',
      clear: 'Čielga',
      notSet: 'Ii bijahuvvon',
      failedLoad: 'Ii sáhttán lohkat arkiiverejuvvon sessionaid',
      unarchiveFailed: 'Arkiivvasváldin ii lihkostuvvan',
      deleteFailed: 'Sihkon ii lihkostuvvan',
      updateDirFailed: 'Ii sáhttán ođasmahttit dábálaš mappá',
      clearDirFailed: 'Ii sáhttán čielgat dábálaš mappá'
    },
    customEndpoints: {
      title: 'Iešheivehuvvon geažipisteat',
      delete: 'Sihko geažipiste',
      emptyTitle: 'Eai iešheivehuvvon geažipisteat',
      emptyDesc: 'Lasit OpenAI-ovttadaga geažipiste vuolás.',
      providerId: 'Buvttadeaddji ID',
      endpointUrl: 'Geažipiste-URL',
      defaultModel: 'Standárdmodealla',
      apiKey: 'API-čoavdda',
      useForNewChats: 'Geavat ođđa ságastallamiidda',
      discover: 'Gárvva mállehusat',
      newEndpoint: 'Nieidda endpoint'
    },
    computerUse: {
      checking: 'Tárkke Computer Use-statusa…',
      installHint: 'Asgalle cua-driver backend-a alla ohjastit dán maskiina.',
      screenRecording: 'Skrin-ravduššan',
      driverHealth: 'Driver-tervevuohta',
      ready: 'Computer Use lea valmis. Nástte agentta kuvvatut app-a ja klikkat.'
    },
    uninstall: {
      dangerZone: 'Vaara-sonne',
      confirm: 'Vahččá asgallemasa',
      action: 'Asgallemasa OpenAmer',
      guiTitle: 'Asgallemasa duđi Chat GUI',
      guiDesc: 'Báidne dán desktop-app-a. OpenAmer-agentta, konfigurasuvdna ja chatat várrut.',
      guiConsequence: 'desktop Chat GUI (dán app-a ja datat)',
      liteTitle: 'Asgallemasa GUI + agentta, várrá min datat',
      liteDesc: 'Báidne app-a ja OpenAmer-agentta, muhto várrá konfigurasuvdna, chatat ja salidussat mieldevuohtta.',
      liteConsequence: 'Chat GUI ja OpenAmer-agentta (konfigurasuvdna, chatat ja salidussat várrut)',
      fullTitle: 'Asgallemasa miellei',
      fullDesc:
        'Báidne app-a, agentta ja állem user-datat - konfigurasuvdna, chatat, planatut bargat, salidussat, logat.',
      fullConsequence: 'MIELLEI - Chat GUI, OpenAmer-agentta ja állem konfigurasuvdna, chatat, salidussat ja logat'
    },
    billingUi: {
      threshold: 'Ráji',
      thresholdAria: 'Avtomaattisuh täššuvvun ráji',
      reloadTo: 'Luohtat',
      reloadToAria: 'Avtomaattisuh täššuvvun luohtat-márkan',
      turnOffQuestion: 'Váidne avtomaattisuh täššuvvun?',
      turnOff: 'Váidne',
      disable: 'Disablerit',
      openVerification: 'Avat verifikaššiiidda',
      dismiss: 'Biesse',
      waiting: 'Čáje verifikaššii gáttai…',
      verifyToContinue: 'Verifikaššit ođđo jođit',
      openPortal: 'Avat portaali',
      currentPlan: 'Dálá plána',
      scheduled: 'Čállin',
      downgrade: 'Njukset',
      backToBilling: 'Ruovttu mánašehtti',
      plans: 'Plánat',
      noPlans: 'Eai leat plánat ođđo málccit dál.',
      tryAgain: 'Gielđat ođđo'
    },
    memoryProvider: {
      loadFailed: error => `Muittinaddiidda setinggit eai leat sáššit oahpahit: ${error}`,
      retry: 'Gielđat ođđo',
      loading: 'Sáššit muittinaddiidda setinggit...',
      settingsTitle: label => `${label} setinggit`,
      pillSet: label => `${label} bidjestuvvon`,
      pillUnset: label => `${label} ii bidjestuvvon`,
      fullConfig: 'Buot config…'
    }
  },
  cron: {
    deliveryLabels: {
      email: 'E-pósta',
      local: 'Dát desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Beaivválaččat',
      weekdays: 'Bargobeaivvit',
      weekly: 'Vahkkosaččat',
      monthly: 'Mánnosaččat',
      hourly: 'Diimmu mielde',
      'every-15-minutes': 'Juohke 15 minuhta',
      custom: 'Iešgárvosaš'
    },
    scheduleHints: {
      daily: 'Beaivvi mielde diibmu 9:00',
      weekdays: 'Mánnodagas bearjadahkii diibmu 9:00',
      weekly: 'Juohke mánnodaga diibmu 9:00',
      monthly: 'Juohke mánu vuosttaš beaivi diibmu 9:00',
      hourly: 'Juohke diimmu álggus',
      'every-15-minutes': 'Juohke 15 minuhta',
      custom: 'Cron-syntáksa dahje luonddulaš giella'
    },
    days: {
      '0': 'Sotnabeaivi',
      '1': 'Mánnodat',
      '2': 'Disdat',
      '3': 'Gaskavahkku',
      '4': 'Duorastat',
      '5': 'Bearjadat',
      '6': 'Lávvardat',
      '7': 'Sotnabeaivi'
    },
    topOfHour: 'Juohke diimmu álggus',
    newCron: 'Ođđa cron',
    emptyDescNew:
      'Bija promptta jođihuvvot cron-cealkká mielde. OpenAmer jođiha dan ja sádde bođusaid dan sadjái maid válljet.',
    emptyDescSearch: 'Geahččal viidásut ozamuša.',
    emptyTitleNew: 'Ii vel áiggebijuvvon doaimmaid',
    emptyTitleSearch: 'Ii vástádusaid',
    last: 'Maŋimustá:',
    next: 'Boahtte:',
    noRuns: 'Ii vel jođuid',
    manage: 'Heive',
    showRuns: 'Čájet jođuid',
    hideRuns: 'Čiega jođuid',
    runHistory: 'Jođuid historjá',
    actionsTitle: 'Cron-doaimma doaimmat',
    resume: 'Joatkke cron',
    pause: 'Bisse cron',
    close: 'Gidde cron',
    title: 'Áiggebijuvvon doaimmat',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Oza cron-doaimmaid...',
    loading: 'Lohkkojuvvo cron-doaimmat...',
    states: {
      enabled: 'jođus',
      scheduled: 'áiggebijuvvon',
      running: 'jođus',
      paused: 'bisánan',
      disabled: 'dulvehis',
      error: 'meattáhus',
      completed: 'geargan'
    },
    dayFallback: value => `beaivi ${value}`,
    everyDayAt: time => `Beaivvi mielde diibmu ${time}`,
    weekdaysAt: time => `Bargobeaivviin diibmu ${time}`,
    everyDayOfWeekAt: (day, time) => `Juohke ${day} diibmu ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mánu mielde beaivi ${dayOfMonth} diibmu ${time}`,
    everyHourAt: minute => `Juohke diimmu minuhta :${minute}`,
    actionsFor: title => `Doaimmat ${title}:ii`,
    resumeTitle: 'Joatkke',
    pauseTitle: 'Bisse',
    triggerNow: 'Čuohki dál',
    edit: 'Heive cron',
    deleteTitle: 'Sihko cron-doaimma?',
    deleteDescPrefix: 'Dát váldá eret ',
    deleteDescSuffix: ' bissovaččat. Dat bisána njuolgga.',
    deleting: 'Sihkojuvvo...',
    resumed: 'Cron joatkkán',
    paused: 'Cron bisánan',
    triggered: 'Cron čuhkkojuvvon',
    deleted: 'Cron sihkojuvvon',
    created: 'Cron ráhkaduvvon',
    updated: 'Cron ođasmahttojuvvon',
    failedLoad: 'Cron-doaimmat eai lohkkon',
    failedUpdate: 'Ii sáhttán ođasmahttit cron-doaimma',
    failedTrigger: 'Ii sáhttán čuohkit cron-doaimma',
    failedDelete: 'Ii sáhttán sihkkot cron-doaimma',
    failedSave: 'Ii sáhttán vurket cron-doaimma',
    editTitle: 'Heive cron-doaimma',
    createTitle: 'Ođđa cron-doaimma',
    editDesc: 'Ođasmahte áiggebijuvvima, promptta dahje sáddesadji. Molssumat doaimmahit boahtte jođus.',
    createDesc:
      'Bija promptta jođihuvvot automáhtalaččat. Geavat cron-syntáksa dahje luonddulaš cealkámuša nugo "juohke 15 minuhta".',
    nameLabel: 'Namma',
    namePlaceholder: 'Iđitdieđut',
    promptLabel: 'Promptta',
    promptPlaceholder: 'Čoahkkáigeaske mu lohkkehahtta Slack-ságaid ja sádde munnje 5 deattus...',
    frequencyLabel: 'Dávjodat',
    deliverLabel: 'Sádde',
    deliverNeedsHomeChannel: 'bija vuos ruovttukanála',
    modelLabel: 'Modealla',
    modelDefault: 'Dábálaš (globála modealla)',
    customScheduleLabel: 'Iešgárvosaš áiggebijuvvun',
    customPlaceholder: '0 9 * * * dahje bargobeaivvit 9am',
    customHint: 'Cron-cealka, dahje cealkámušat nugo "juohke diimmu" dahje "bargobeaivvit 9am".',
    optional: 'Válljelaš',
    promptRequired: 'Promptta gáibiduvvo.',
    promptScheduleRequired: 'Promptta ja áiggebijuvvun gáibiduvvojit.',
    scheduleRequired: 'Áiggebijuvvun gáibiduvvo.',
    scriptOnlyEditHint: 'Dušše skovi-doaimma (ii AI-promptta). Doaimma id:',
    saveChanges: 'Vurke molssumiid',
    createAction: 'Ráhkat cron',
    tabs: {
      jobs: 'Doaimmat',
      blueprints: 'Vuodđoplánat'
    },
    blueprints: {
      tab: 'Vuodđoplánat',
      startFrom: 'Álggat das',
      custom: 'Iešgárvosaš',
      subtitle: 'Gárvves automatihtat',
      dialogDesc: 'Deavdde dieđuid ja bija áigái.',
      scheduleIt: 'Bija áigái',
      scheduling: 'Biddjojuvvo áigái...',
      scheduled: 'Blueprint biddjojuvvon áigái',
      loading: 'Lohkkojuvvo blueprintat...',
      failedLoad: 'Blueprintat eai lohkkon',
      emptyTitle: 'Ii blueprinttaid oažžumis',
      emptyDesc: 'Ii automatihtabluprinttaid oažžumis dán backendas.'
    },
    runOk: 'Okea',
    runFailed: 'Ii lihkostuvvan'
  },
  artifacts: {
    kindImage: 'govva',
    kindFile: 'fiila',
    kindLink: 'liŋka',
    chat: 'Ságastallan',
    copyUrl: 'Kopiere URL',
    copyPath: 'Kopiere bálgá',
    search: 'Oza artefáktáid...',
    refresh: 'Viežžá artefáktáid',
    refreshing: 'Viežžá artefáktáid',
    indexing: 'Indeksere ođđaseamos sessionartefáktáid',
    tabAll: 'Buot',
    tabImages: 'Govvat',
    tabFiles: 'Fiillat',
    tabLinks: 'Liŋkkat',
    noArtifactsTitle: 'Ii artefáktáid gávdnon',
    noArtifactsDesc: 'Ráhkaduvvon govvat ja fiilabođusat ihtet dás go sessionat ráhkadit daid.',
    failedLoad: 'Artefáktat eai lohkkon',
    openFailed: 'Raba ii lihkostuvvan',
    itemsImage: 'govvat',
    itemsLink: 'liŋkkat',
    itemsFile: 'fiillat',
    itemsGeneric: 'elemeanttat',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} / ${total}`,
    goToPage: (itemLabel, page) => `Mana ${itemLabel}-siidui ${page}`,
    colTitleLink: 'Liŋkkanamma',
    colTitleFile: 'Namma',
    colTitleDefault: 'Bajilčála / namma',
    colLocationLink: 'URL',
    colLocationFile: 'Bálggis',
    colLocationDefault: 'Sadji',
    colSession: 'Sesšuvdna'
  },
  sidebar: {
    nav: {
      'new-session': 'Ođđa session',
      skills: 'Máhtut',
      messaging: 'Sáddem',
      artifacts: 'Artefáktat'
    },
    searchAria: 'Oza sessionaid',
    searchPlaceholder: 'Oza sessionaid…',
    clearSearch: 'Čielga ozamuša',
    results: 'Bođusat',
    pinned: 'Njuolggaduvvon',
    sessions: 'Sessionat',
    cronJobs: 'Cron-doaimmat',
    groupAriaGrouped: 'Čájet sessionaid ovtta listtun',
    groupAriaUngrouped: 'Joavkkut sessionaid bargosaji mielde',
    showProjects: 'Čájet prošeavttaid',
    showSessions: 'Čájet sessionaid',
    groupTitleGrouped: 'Sierre sessionaid',
    groupTitleUngrouped: 'Joavkkut bargosaji mielde',
    allPinned: 'Buot dás leat njuolggaduvvon. Váldde ságastallama njuolgga eret vai dat ihtá ođđaseamos listtus.',
    shiftClickHint: 'Shift-klikke ságastallama vai dat njuolggaduvvo',
    noWorkspace: 'Ii bargosadji',
    noProject: 'Ii prošeakta',
    projectEmpty: 'Ii vel sessionaid',
    noSessions: 'Ii vel sessionaid',
    projects: {
      sectionLabel: 'Prošeavttat',
      newButton: 'Ođđa prošeakta',
      createTitle: 'Ođđa prošeakta',
      createDesc: 'Nammat bargosaji ja lasit ovtta dahje eanet mappáid.',
      renameTitle: 'Ođđa namma prošeavttai',
      addFolderTitle: 'Lasit mappá',
      namePlaceholder: 'omd. Skunkworks',
      foldersLabel: 'Mappát',
      ideaLabel: 'Ideá',
      ideaPlaceholder: 'Mii dát prošeakta lea? (vurkejuvvo IDEA.md:ii)',
      ideaGenerate: 'Ráhkat idea',
      removeWorktreeDirty:
        'Dán worktreat lea vurkehkeahttaš molssumiid. Váldde dan eret bákčasis (hilggo daid molssumiid), dahje dušše čiega lánja ja guđe dan diskas.',
      forceRemove: 'Váldde eret bákčasis',
      back: 'Buot prošeavttat',
      ideaGenerating: 'Ráhkaduvvo…',
      ideaShuffle: 'Searrat málleráid',
      noFolders: 'Ii vel mappáid lasihuvvon.',
      addFolder: 'Lasit mappá',
      primaryBadge: 'váldomappá',
      removeFolder: 'Váldde eret',
      create: 'Ráhkat',
      menu: 'Prošeaktadoaimmat',
      menuRename: 'Ođđa namma',
      menuAppearance: 'Hápmi',
      noColor: 'Ii ivnne',
      menuAddFolder: 'Lasit mappá',
      menuSetActive: 'Bija aktiivan',
      menuDelete: 'Sihko',
      reveal: 'Čájet mappás',
      copyPath: 'Kopiere bálgá',
      removeFromSidebar: 'Čiega sivdebálgás',
      createFailed: 'Ii sáhttán ráhkadit prošeavtta',
      staleBackend:
        'Ođasmahte OpenAmer-backend vai sáhtát ráhkadit prošeavttaid — du backend lea boarrespii go dát desktoppa prográmma (Heivehusat → Ođasmahttimat → Backend).',
      deleteConfirm:
        'Dát váldá vurkejuvvon prošeavtta eret OpenAmer:is. Fiillat, git-repoat ja worktreat bissut nuinna go leat.',
      startWork: 'Ođđa worktree',
      newWorktreeTitle: 'Ođđa worktree',
      newWorktreeDesc: 'Nammat dán worktreat branča.',
      branchPlaceholder: 'omd. mu-doaibma',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Oza brančaid…',
      baseBranchNone: 'Ii brančaid gávdnon',
      startWorkFailed: 'Ii sáhttán ráhkadit worktrea',
      convertBranch: 'Molssut branča…',
      convertBranchTitle: 'Molssut branča',
      convertBranchDesc: 'Raba čájehuvvon brančaid, dahje ráhkat worktrea friddja brančai.',
      convertBranchPlaceholder: 'Oza brančaid…',
      convertBranchInstead: 'Molssut dálá branča',
      branchOpenExisting: 'raba',
      branchSwitchHome: 'molssut ruoktut',
      branchCreateWorktree: 'ođđa worktree',
      branchesLoading: 'Lohkkojuvvo brančat…',
      noBranches: 'Ii brančaid gávdnon',
      removeWorktree: 'Váldde worktree eret',
      removeWorktreeFailed: 'Ii sáhttán váldit worktree eret (vurkehkeahttaš molssumat?)',
      removeWorktreeConfirm:
        'Váldde dan eret git:is (sihko worktree-mappá; branch bissu), dahje dušše čiega lánja sivdebálgás ja guđe worktree diskas.',
      enter: label => `Raba ${label}`,
      reorder: label => `Sirdde ${label}`,
      toggle: label => `Molssut ${label} sessionaid`
    },
    loading: 'Lohkkojuvvo…',
    loadMore: 'Lohke lasse',
    row: {
      pin: 'Njuolgga',
      unpin: 'Váldde njuolgga eret',
      copyId: 'Kopiere ID',
      export: 'Eksportere',
      branchFrom: 'Vuođa',
      rename: 'Ođđa namma',
      archive: 'Arkiivere',
      newWindow: 'Ođđa lási',
      hideTabBar: 'Čiega lihtobálgá',
      openInNewTab: 'Raba ođđa lihtus',
      openInSplit: 'Raba juohkásan',
      copyIdFailed: 'Ii sáhttán kopieret session-ID',
      sessionActions: 'Sessiondoaimmat',
      sessionRunning: 'Session jođus',
      needsInput: 'Atná du čállima',
      waitingForAnswer: 'Vuordá du vástádusa',
      finishedUnread: 'Geargan — ii lohkkon',
      backgroundRunning: 'Duogášdoaibma jođus',
      renamed: 'Nammatuvvon ođđasit',
      renameFailed: 'Nammat ođđasit ii lihkostuvvan',
      renameTitle: 'Ođđa namma sessionii',
      renameDesc: 'Bija dán ságastallamii muittuhahtti namma. Guđe guorus vai čielgat.',
      untitledPlaceholder: 'Namahkeahttaš session',
      ageNow: 'dál',
      actionsFor: title => `Doaimmat ${title}:ii`,
      handoffOrigin: platform => `Sirdojuvvon ${platform}:is`,
      ownedByProfile: profile => `Profiil: ${profile}`,
      untitledChat: id => `Ságastallan ${id}`,
      ageDay: 'b',
      ageHour: 'd',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Dán beaivvi ovdal',
      yesterday: 'Ikke',
      thisWeek: 'Dán vahku ovdal',
      lastWeek: 'Mannan vahku',
      thisMonth: 'Dán mánu ovdal'
    },
    noMatch: query => `Ii sessionat vástidit “${query}”.`,
    newSessionIn: label => `Ođđa session ${label}:s`,
    showMoreIn: (count, label) => `Čájet ${count} lasse ${label}:s`,
    loadCount: step => `Lohke ${step} lasse`
  },
  composer: {
    message: 'Sádne',
    placeholderStarting: 'OpenAmer álggahuvvo...',
    placeholderReconnecting: 'Čatná OpenAmer:ii ođđasit…',
    wakingProfile: profile => `${profile} herrojuhtá…`,
    placeholderFollowUp: 'Sádde lassejearaldaga',
    newSessionPlaceholders: [
      'Maid mii ráhkadit?',
      'Addá OpenAmer:ii doaimma',
      'Mii lea du miellagis?',
      'Govvát mii dárbbašat',
      'Maid mii váldit ovdan?',
      'Jeara maide beare',
      'Álggat ulbmilain'
    ],
    followUpPlaceholders: [
      'Sádde lassejearaldaga',
      'Lasit eanet konteavstta',
      'Dárkkis jearaldaga',
      'Mii boahtá?',
      'Joatkke',
      'Ovdidit dan',
      'Heive dahje joatkke'
    ],
    startVoice: 'Álggat jienaságastallama',
    queueMessage: 'Bija sáni vuordimii',
    steer: 'Stivre dálá jođu',
    stop: 'Bisse',
    send: 'Sádde',
    speaking: 'Hálada',
    transcribing: 'Transkribere',
    thinking: 'Jurddaša',
    muted: 'Jápmit',
    listening: 'Guldala',
    muteMic: 'Jápmit mikrofona',
    unmuteMic: 'Alddes mikrofona',
    stopListening: 'Bisse guldaleami ja sádde',
    stopShort: 'Bisse',
    endConversation: 'Loahpa jienaságastallama',
    endShort: 'Loahpa',
    stopDictation: 'Bisse diktašuvnna',
    transcribingDictation: 'Diktašuvdna transkriberejuvvo',
    voiceDictation: 'Jienadiktašuvdna',
    speakReplies: 'Lohke vástádusaid jienain',
    stopSpeakingReplies: 'Bisse vástádusaid jienain lohkama',
    lookupLoading: 'Ozaha…',
    lookupNoMatches: 'Ii vástádusaid.',
    lookupTry: 'Geahččal',
    lookupOr: 'dahje',
    commonCommands: 'Dábálaš komandat',
    hotkeys: 'Boalloskovit',
    helpFooter: 'rahpo olles panela · backspace gidde',
    commandDescs: {
      '/help': 'olles komandalistu + boalloskovit',
      '/clear': 'álggat ođđa sessiona',
      '/resume': 'joatkke ovddit sessiona',
      '/details': 'stivre transkriptta dási',
      '/copy': 'kopiere válljema dahje maŋimustá assistenta sáni',
      '/quit': 'olggos openamer:is'
    },
    hotkeyDescs: {
      'composer.mention': 'referere fiillaid, mappáid, url:aid, git',
      'composer.slash': 'slash-kommandopaletta',
      'composer.help': 'dát jođánis veahkki (sihko vai gidde)',
      'composer.sendNewline': 'sádde · Shift+Enter ođđa linnjá várás',
      'composer.sendQueued': 'sádde boahtte vuordimis vuoru',
      'keybinds.openPanel': 'buot boalloskovit',
      'composer.cancel': 'gidde popovera · bisse jođu',
      'composer.history': 'molssut popovera / historjjá'
    },
    attachUrlTitle: 'Čatna URL',
    attachUrlDesc: 'OpenAmer viežžá siiddu ja lasiha dan konteavstan dán vuorrui.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Lasit olles URL, omd. ',
    attach: 'Čatna',
    queued: count => `${count} vuordimis`,
    queuedPaused: count => `${count} vuordimis — bisánan`,
    attachmentOnly: 'Vuorru dušše čatnamiin',
    emptyTurn: 'Guorus vuorru',
    attachments: count => `${count} čatnama ${count === 1 ? '' : 's'}`,
    editingInComposer: 'Heivehuvvo čállimis',
    editingQueuedInComposer: 'Vuordimis vuorru heivehuvvo čállimis',
    queueEdit: 'Heive',
    queueSendNext: 'Boahtte',
    queueSend: 'Sádde',
    queueDelete: 'Sihko',
    queueResume: 'Joatkke',
    queueResumeTip: 'Bisánan Bisse bokte — joatkke vuordimis vuoruid sádden',
    queueStuckTitle: 'Vuordimis sádne ii sáddejuvvon',
    queueStuckBody: 'Vuordimis vuorru ain ii sáddejuvvon. Dat lea ain vuordimis — geahččal sáddedit dan ođđasit.',
    previewUnavailable: 'Ovdačájeheapmi ii oažžumis',
    previewLabel: label => `Ovdačájeheapmi ${label}`,
    couldNotPreview: label => `Ii sáhttán ovdačájehit ${label}`,
    removeAttachment: label => `Váldde ${label} eret`,
    dictating: 'Diktejuvvo',
    preparingAudio: 'Jietna ráhkaduvvo',
    speakingResponse: 'Vástádus háladuvvo',
    readingAloud: 'Jienain lohkejuvvo',
    themeSuggestions: 'Desktoppa temaevttoshusat',
    noMatchingThemes: 'Ii vástideaddji temaid.',
    themeTryPre: 'Geahččal ',
    themeTryPost: '.',
    attachLabel: 'Čatna',
    files: 'Fiillat…',
    folder: 'Mappá…',
    images: 'Govvat…',
    pasteImage: 'Liibme gova',
    url: 'URL…',
    promptSnippets: 'Prompttaoasit…',
    tipPre: 'Veahkki: čále ',
    tipPost: ' vai refereret fiillaid siste.',
    snippetsTitle: 'Prompttaoasit',
    snippetsDesc: 'Vállje álgopromptta vai bijat dan čállimii.',
    dropFiles: 'Guđe fiillaid vai čadnet',
    dropSession: 'Guđe vai čatnat dán ságastallama',
    snippets: {
      codeReview: {
        label: 'Koda dárkkisteapmi',
        description: 'Dárkkis dálá molssuma regressioinaid, hilgojuvvon servodagaid ja váilevaš testtaid várás.',
        text: 'Dárkkis dán buktagiid, regressioinaid ja váilevaš testtaid várás.'
      },
      implementationPlan: {
        label: 'Implementašuvdnaplána',
        description: 'Čilge vuogi ovdal go guoskat kodii, vai diff bissu fokusejuvvon.',
        text: 'Ráhkat oanehis implementašuvdnaplána ovdal go molssut kodii.'
      },
      explainThis: {
        label: 'Čilge dán',
        description: 'Čilge mo válljejuvvon koda doaimma ja čuju deháleamos fiillaide.',
        text: 'Čilge mo dát doaimma ja čuju munnje deháleamos fiillaide.'
      }
    },
    promptLab: {
      title: 'Prompt-laboratoria',
      description: 'Oza, geahča fáttáid mielde dahje vurke iežat prompttaid.',
      searchPlaceholder: 'Gávdna prompttaid',
      saved: 'Vurkejuvvon prompttat',
      savedEmpty: 'Eai leat vurkejuvvon prompttat vel',
      topicsTitle: 'Fáttát',
      showLess: 'Čájet unnit',
      showMore: 'Čájet eanet',
      filterAll: 'Buot',
      filterCore: 'OpenAmer',
      filterOwn: 'Mu',
      empty: 'Ii oktage prompta heive',
      emptyHint: 'Vállje eará fáttá dahje sihkut ohcama.',
      newPrompt: 'Ođđa prompta',
      newPromptTitle: 'Bajilčálus',
      newPromptBody: 'Promptateaksta [plássačujuhusaiguin]',
      savePrompt: 'Vurke promptta',
      cancelPrompt: 'Gaskkal',
      bookmark: 'Merke promptta',
      unsavePrompt: 'Sihko merke',
      removePrompt: 'Sihko promptta',
      suggestedByCore: 'OpenAmer evttohii',
      createdByYou: 'Don leat ráhkadan',
      insertHint: 'promptta deaddilin lasiha dan čállinbáikái',
      topics: {
        analyze: 'Dulkot',
        ask: 'Gaskat',
        assist: 'Avodat',
        followUp: 'Juohtit',
        code: 'Koodit',
        create: 'Ruohtat',
        edit: 'Muokat',
        learn: 'Oahppat',
        optimize: 'Optimisearrut',
        personalize: 'Persoonaliserut',
        prepare: 'Valmistat',
        troubleshoot: 'Viisat viarrat'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Vertta AI-avkkeas analyysi manuála analyysivuođdun [purpose]: vahvuodat, sokeat dálkkut ja káid metoda voahppá káid tillegu.',
          title: 'Vertta AI manuála analyysivuođdun'
        },
        'compare-options': {
          body: 'Listat [Option A] ja [Option B] árvvu ja heabbásevuotat [project]-ii samid kriteharijjen, ja suohkka gáid mas syyvuođdun.',
          title: 'Vertta optioita A ja B'
        },
        'compare-history': {
          body: 'Vertta masa [projects or approaches] leat vuoigŋan [time range] ja nuvvat oahppamušat mii vel geljjet.',
          title: 'Vertta guovččat vuoigŋadusat'
        },
        'summarize-differences': {
          body: 'Summarise [tool 1] ja [tool 2] gaskas olevušat [use case]-ii tabellassa: dálkkut, gáldu, lihkku, risku.',
          title: 'Summarise tool-differenssat'
        },
        'root-cause': {
          body: 'Analyysat [symptom] ja erotta root cause side effect-id ealla. Namma gáid čájelem mii falsifisearuovutlaš hypoteesat.',
          title: 'Erotta syy symptom-id ealla'
        },
        'measure-claim': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Muuta väite mittaukseksi'
        },
        'clarify-scope': {
          body: ' manne don implementat [task], gaskat muo five questions mii muovvat design-id]',
          title: 'Klarifisearut manna don ruohtat'
        },
        'challenge-assumptions': {
          body: 'Listi mii ođđasat dálá planja oiváivuođui [area]. Merka mii lea čuovvun ja mii lea árvstta.',
          title: 'Oiváivuođui árvstta'
        },
        'whats-missing': {
          body: 'Mii uvvan dálá [goal] mielde? Listi mii uvvan dostošuvvun, testin, dokumentášuvvun ja virhehallu.',
          title: 'Mii uvvan'
        },
        'decision-record': {
          body: 'Čárre gaskievutna [decision]: konteksta, options, valitna, seuradukset ja mii muovvat dan čalleduvvan.',
          title: 'Čárre gaskievutna'
        },
        'second-opinion': {
          body: 'Agi skeptiska árvsttá [plan or code]. Dovva mii hárvvoasestu fárru, ja mii lea nuovvun cheapest suojelus?',
          title: 'Nástte oaiváivuođui'
        },
        'plan-my-day': {
          body: 'Sordá dálá prošektas open work impact mielde ja valit kolme goaba mii don artnait dálá, ja mii lea syvva.',
          title: 'Planja beaivvi'
        },
        'summarize-thread': {
          body: 'Summarise dálá konversášuvna: gaskievvutna, open questions ja mii happens next. Vuoie 150 sánnat.',
          title: 'Summarise dálá thread'
        },
        'draft-reply': {
          body: 'Čárre vastaus [message] munen: gaskie, faktat, eará gaskie. Listi mii don nuovvun dálá.',
          title: 'Čárre vastaus'
        },
        checklist: {
          body: 'Muovva [goal] checklistah, mii lea verification step per item, nuovvun mii eai leat done vuođutten.',
          title: 'Muovva checklistah'
        },
        'meeting-notes': {
          body: 'Muovva dálá notes action itemsah, mii lea owner ja next step, ja listi mii eai leat valitna.',
          title: 'Notes action itemsah'
        },
        'resume-work': {
          body: 'Luohtá dálá prošektas ja čállo mii leat stopat, mii lea verified, ja mii lea single next step.',
          title: 'Johka dálá stopat'
        },
        'find-open-todos': {
          body: 'Search dálá prošektas TODO, FIXME ja half-finished code paths, ja ranka risk mielde.',
          title: 'Árre open ends'
        },
        'recap-session': {
          body: 'Recap dálá session [topic]: mii muovvui diskas, mii leat claimat, ja mii uvvan proof.',
          title: 'Recap dálá session'
        },
        'catch-up-changes': {
          body: 'Čállo mii muovvui dálá repo [date or commit] mielde ja separate behaviour changes refactors ja formatting.',
          title: 'Čuovu muovvahat'
        },
        'restore-context': {
          body: 'Hárrekontekstii [task] repo-st ja muistihtus: mii dat lea, mii lea testáduvvon ja masa dat dálkkas rávvut.',
          title: 'Gállo kontekstii'
        },
        'code-review': {
          body: 'Sárre dálássas muovvahat regresiunnoit, gáidnu reahkkas-tillet ja puhttu testat. Rádiho vuigŋŋamušat sevirevvon, fáillu ja rivvi.',
          title: 'Kooda-sárre'
        },
        'implementation-plan': {
          body: 'Čála čoikkát implementašuvna-suhtalaš mielde mielde koodas: fáilut, muovvahat, risku-t ja masa ovttá stepat verifyvvon.',
          title: 'Implementašuvna-suhtalaš'
        },
        'explain-this': {
          body: 'Selit mii dat lea ja oivá mii lea várrut fáilut: entry point, data-flow ja dat mii eatnan ovttas lea.',
          title: 'Selit dán koodas'
        },
        'write-tests': {
          body: 'Čála testat mii puhttut dán muovvahat, inkluudeahk ovttá mii failá mielde fixat. Juolgu dat ja oivá output.',
          title: 'Čála puhttu testat'
        },
        'find-bug': {
          body: 'Áidne masa [symptom] happens. Muohkka ovttá hypoteesa kerras, prove ja kill dat measurement-in, ja dálkkas muovva koodas.',
          title: 'Áidne bugga'
        },
        'tighten-diff': {
          body: 'Ráidnu dán muovvahat málle smallest diff mii solveá problem. List mii don gállo ovttas ja masa.',
          title: 'Kieppa diffa čuovu'
        },
        'scaffold-feature': {
          body: 'Scaffold [feature] end to end: data model, entry point, testat ja docs. Namma ovttá fáillu mii don createat.',
          title: 'Scaffold feature'
        },
        'write-readme': {
          body: 'Čála README dán projektas: mii dat lea, masa run-at, masa verify-at ja mii lea known limits.',
          title: 'Čála README'
        },
        'api-endpoint': {
          body: 'Lisá endpoint [resource]-as: route, validation, error cases ja test ovttá case-as. Čuovu existing patterns.',
          title: 'Lisá endpoint'
        },
        'ui-component': {
          body: 'Ráidnu [component] existing primitives-in: states loading, empty, error ja full, plus keyboard access.',
          title: 'Ráidnu UI-komponent'
        },
        'sample-data': {
          body: 'Generate realistic sample data [entity]-as: 20 rivvi mii exposeat edge cases mii UI must survive.',
          title: 'Ráhkat ovdamearkadáhta'
        },
        'rename-across': {
          body: 'Golla [old name] [new name]-na ovttáidálaš, mieldebiidá testhit, dokumentáshuvnut ja konfigurasuvnut. Näo llista eaippa muohtut.',
          title: 'Golla ovttáidálaš koodibáshuvnas'
        },
        'extract-function': {
          body: 'Hárre [block] nammajuvvon funksuvnana testin mielde. Dene dálkkas mii lea dálkkas ja čáhá mii namma lea čođđas.',
          title: 'Hárre funksuvna'
        },
        'migrate-api': {
          body: 'Siidat [call site] [new API]-na. Listá mielde mii muotku lea muuttun ja testá ovttáidálaš.',
          title: 'Siidat nuoppa API-na'
        },
        'update-deps': {
          body: 'Aktualiseara [dependency] nuoppa kompatibilis versuvnana, juoksut čáhkkehusit ja raporteara mii burtu ja mii korrigivvui.',
          title: 'Aktualiseara rihkuvvášut'
        },
        'format-pass': {
          body: 'Juoksut formatter [path]-na eaippa commit-na dat nuovtá nuoppa muuttut leat luoktavuođas. Čáhá dat dat lea duđi formatter-muuttut.',
          title: 'Duđi formatter-pass'
        },
        'tour-codebase': {
          body: 'Näo maná koodibáshuvna: viidá failá mii selituvvat dálkkas, čođđas ræhkkáduvvon, ovttá sentence-na',
          title: 'Koodibáshuvna-tour'
        },
        'teach-concept': {
          body: 'Oahppamu [concept] dat mii mun ráju dálkkas [related thing]-na, ovttá esimerkkanna ja ovttá varu-vuođas',
          title: 'Oahppamu konseptta'
        },
        'trace-dataflow': {
          body: 'Juvkká [value] dat mii eajea systéman ja dat mii muitalit ja renderit. Namma ovttá hop failá ja funksuvnana',
          title: 'Juvkká dátavuođas'
        },
        'quiz-me': {
          body: 'Kysse mun [topic]-na viidá kyssimus mii leat vaigámmá, ja selituvvat dat mii mun eai vástnán',
          title: 'Kysse mun'
        },
        'reading-list': {
          body: 'An mun lykke llista [topic]-na: primárá lágat vuođđas, ja mii dat vástná ja mii dat eai vástná',
          title: 'Ráđjo llista'
        },
        'profile-hotpath': {
          body: 'Profilá [path or function] ja namma kolme goahppá kostuvna númerain. Muotta nane mii measurement lea repeattu',
          title: 'Profilá hot path'
        },
        'reduce-tokens': {
          body: 'Heaba token-kostuvna [prompt or request]-na puolehka dat mii eai muotta vástnása. Näo eaippa ja nuoppa',
          title: 'Heaba token-kostuvna'
        },
        'cache-plan': {
          body: 'Designá cache [call]-na: key, invalidation, staleness-risku ja test mii čáhá dat stale read eai vuođas',
          title: 'Laste cáhce'
        },
        'query-tuning': {
          body: 'Dálkka [query] ja čáje plána ovdal ja gávdal. Jos plána ii málmu, soját ja gáddagáldit.',
          title: 'Jusda [query]'
        },
        'bundle-size': {
          body: 'Čáje maid [bundle] vázzeddi [size] ja gáddage dan ii málmu behtárvuođa. Čáje erohusa.',
          title: 'Sahpa [bundle]'
        },
        'set-tone': {
          body: 'Dál eahpke válde dát [tone, e.g. blunt and short]. Go ádde koda ja commit-ii English.',
          title: 'Aske ton'
        },
        'set-format': {
          body: 'Válde bođus guovdda, de eana guovtti golbma lanja. Ii ovdage, ii gihtá áhkká.',
          title: 'Aske válde háksa'
        },
        'define-boundaries': {
          body: 'Muitte dát rámat dálš projekta: aina [do this], aina [do that] ii. Adde dát dakká ii gaša eahpke.',
          title: 'Mierce da ja ii do'
        },
        'remember-context': {
          body: 'Buhtte dát kesttán kontekstan: [fact]. Adde dát oahpahuvvon sánádat dakká ii gaša eahpke.',
          title: 'Muitte dát kontekstus'
        },
        'explain-my-style': {
          body: 'Lođe mođi boađažat ja mierce mođe bargostáyla guovtti čuđi, de válde dan, maid don galvvat muđu.',
          title: 'Lođe mođe stáyla'
        },
        'release-checklist': {
          body: 'Čáje release-gáldan [version]: mii lea oččálas, mii lea boahtán, mii lea almmus, ja rollback-trigger.',
          title: 'Release-gáldan'
        },
        'migration-plan': {
          body: 'Čáje migraššunplána [change]: fárta jahkebáđi, mii lea sähttá dušše geasset, ja movt oččádat jahke stáža.',
          title: 'Migraššunplána'
        },
        'test-plan': {
          body: 'Čáje testplána [feature]: ođđat mat lea dehá, okti test jieđat, ja movt don čáješi vuolde.',
          title: 'Testplána'
        },
        'risk-register': {
          body: 'Listje riskat [plan] sohkkudallojgi, ádjádat ja okti oahppalaččat oahpu signála jieđat.',
          title: 'Riskaregister'
        },
        'rollback-plan': {
          body: 'Čáje rollback-plána [change]: tähtit jahkebáđi dušše, mii data lea sähttá gáddagáldit, ja movt oččádat rollback bargá.',
          title: 'Rollback-plána'
        },
        'debug-repro': {
          body: 'Ráhkat unnimus reprodukšuvnna [bug] ja čájehit dan feailamin. Ii čoavddus ovdalgo reprodukšuvdna lea luohtehahtton.',
          title: 'Ráhkat reprodukšuvnna'
        },
        'read-stacktrace': {
          body: 'Loga dán stákkalávža, namut vuosttaš rámma mii gullá midjiide, ja muital mii dilis koda lei dan botta.',
          title: 'Loga stákkalávža'
        },
        'flaky-test': {
          body: 'Gávdna manin [test] lea eahpolaš: lea go sivas áigi, juogaduvvon dilli vai biras? Muital duođaštusat, de divut siva.',
          title: 'Dápma eahpolaš testa'
        },
        'env-diff': {
          body: 'Vearddá birasa gos [thing] doaibmá dan birrasii gos dat feailla: veršuvnnat, bálggit, birasvariáblat, lohkosat.',
          title: 'Vearddá birasiid'
        },
        'recover-state': {
          body: 'Dát dilli lea rikkojun: [symptom]. Gávdna mii lea ain ollis, vurke dan, de divut ovtta duođaštuvvon lávkki hávil.',
          title: 'Rievdat rikkojun dilli'
        }
      }
    }
  },
  install: {
    remoteSetupTitle: 'Čatna dálá OpenAmer:ii',
    remoteSetupDesc:
      'Čále du gateway-URL. OpenAmer Desktop dárkkista ahte dárbbaša go tokena dahje browser-sisačáliheami.',
    remoteUrlTitle: 'Gateway-URL',
    remoteUrlDesc: 'Geavat OpenAmer-gateway vuolgga-URL, mielde https:// go gáidnálaš.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Gateway-duođaštus gávdno...',
    probeError: 'Ii ožžon oktavuođa dan OpenAmer-gateway:in.',
    identityProvider: 'du identitehtaaddisteaddji',
    authTitle: 'Duođaštus',
    authSignedIn: 'Browser-sisačáliheapmi geargan.',
    connected: 'Čadnojuvvon',
    signIn: 'Čále sisa',
    enterUrlFirst: 'Čále gateway-URL vuos.',
    signInIncomplete: 'Sisačálihanlási giddui ovdal go duođaštus geargan.',
    tokenTitle: 'Session-token',
    tokenDesc: 'Liibme session-tokena gáidnálaš gateway .env-fiilas.',
    pasteSessionToken: 'Liibme session-tokena',
    incompleteSignInTest: 'Čále sisa ovdal go geahččalat dán OAuth-gateway.',
    incompleteTokenTest: 'Čále session-token ovdal go geahččalat dán gateway.',
    testConnection: 'Geahččal oktavuođa',
    applyRemote: 'Bija ja čatna ođđasit',
    backToSetup: 'Máhca',
    failedTitle: 'Installeren ii lihkostuvvan',
    settingUpTitle: 'OpenAmer Agent heivehuvvo',
    finishingTitle: 'Loahppojuvvo',
    failedDesc:
      'Okta installenmutti ii lihkostuvvan. Windows:as dát sáhttá dáhpáhuvvat jus eará OpenAmer CLI dahje desktoppa instánsa lea jođus. Bisse buot jođus leahkki OpenAmer-instánssaid, de geahččal ođđasit. Dárkkis dieđuid vulobealde dahje desktoppa loggas olles transkriptta várás.',
    activeDesc:
      'Dát lea oktii heiveheapmi. OpenAmer-installereaddji viežžá depsendensiid ja heive du mašiinna. Boahtte álggahusat njuiket dán muttu.',
    fetchingManifest: 'Viežžojuvvo installeremanifesta...',
    error: 'Meattáhus',
    hideOutput: 'Čiega installerema olggosboađu',
    showOutput: 'Čájet installerema olggosboađu',
    noOutput: 'Ii vel olggosboađu.',
    cancelling: 'Sihkojuvvo...',
    cancelInstall: 'Bisse installereami',
    transcriptSaved: 'Olles transkripta vurkejuvvon',
    copiedOutput: 'Kopierejuvvon!',
    copyOutput: 'Kopiere olggosboađu',
    reloadRetry: 'Lohke ođđasit ja geahččal',
    stageStates: {
      pending: 'Vuordimis',
      running: 'Installerejuvvo',
      succeeded: 'Deal',
      skipped: 'Njuikojuvvon',
      failed: 'Ii lihkostuvvan'
    },
    oneTimeTitle: 'OpenAmer gáibida oktii installereami',
    unsupportedDesc: platform =>
      `Automáhtalaš vuosttašálggahusinstalleren ii leat oažžumis ${platform}:as vel. Raba Terminal ja jođit vulobealde komanda, de álggat dán prográmma ođđasit. Boahtte álggahusat njuiket dán muttu.`,
    installCommand: 'Installerenkomanda',
    copyCommand: 'Kopiere komanda',
    viewDocs: 'Geahča installendokumeanttaid',
    installTo: 'Installerejuvvo',
    retryAfterRun: 'Lea jođihan dan -- geahččal ođđasit',
    setupChoiceTitle: 'Heive OpenAmer Desktop',
    setupChoiceDesc:
      'Čatna dán prográmma OpenAmer-gateway:ii maid juo jođihat, dahje installe OpenAmer báikkálaččat dán dihtorii.',
    connectExistingTitle: 'Čatna dálá OpenAmer:ii',
    connectExistingShort: 'Čatna dálá',
    connectExistingDesc:
      'Geavat gáidnálaš backend session-tokenain dahje browser-sisačálihemiin. Ii báikkálaš installeren álgga.',
    installLocalTitle: 'Installe OpenAmer báikkálaččat',
    installLocalDesc: 'Viežžá OpenAmer, ráhkat dan Python-birrasa ja jođit backend dán dihtoris.',
    localStartUnavailable: 'Báikkálaš installeren ii álggahuvvon. Álggat OpenAmer Desktop ođđasit ja geahččal ođđasit.',
    authNeedsOauth: provider => `Čále sisa ${provider}ain ovdal go geahččalat dán gateway.`,
    signInWith: provider => `Čále sisa ${provider}ain`,
    testSucceeded: (baseUrl, version) => `Čadnojuvvon ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} / ${total} muttu geargan`,
    currentStage: stage => ` -- dál: ${stage}`,
    lines: count => `${count} linnjá ${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Heivet OpenAmer Agent:ain',
    headerDesc: 'Čatna modeallafálaldaga vai sáhtát ságastallat. Eanaš válljemit dárbbašit ovtta klikkema.',
    preparingInstall: 'OpenAmer loahppá installereami. Dát váldá dábálaččat vuollel minuhta vuosttaš jođus.',
    starting: 'OpenAmer álggahuvvo…',
    lookingUpProviders: 'Ozaha fálaldagaid...',
    collapse: 'Oanehit',
    otherProviders: 'Eará fálaldagat',
    haveApiKey: 'Mus lea API-čoavdaga',
    chooseLater: 'Válljen fálaldaga maŋŋel',
    recommended: 'Rekomenderejuvvon',
    connected: 'Čadnojuvvon',
    featuredPitch: 'Okta subscription, 300+ frontier-modealla — rekomenderejuvvon vuohki jođihit OpenAmer',
    fireworksPitch: 'Njuolga modealla-API — Fireworks-hostejuvvon frontier-modeallat',
    openRouterPitch: 'Okta čoavdaga, čuođit modeallat — nanus dábálašárvu',
    apiKeyOptions: {
      fireworks: {
        short: 'njuolga modealla-API',
        description: 'Njuolga oktavuohta Fireworks AI hostejuvvon modeallaide.'
      },
      openrouter: {
        short: 'okta čoavdaga, máŋga modealla',
        description: 'Hostejuvvon čuođit modeallat ovtta čoavdaga duogážis. Buorre dábálašárvu ođđa installerejumiidda.'
      },
      openai: {
        short: 'GPT-klássa modeallat',
        description: 'Njuolga oktavuohta OpenAI-modeallaide.'
      },
      gemini: {
        short: 'Gemini-modeallat',
        description: 'Njuolga oktavuohta Google Gemini-modeallaide.'
      },
      xai: {
        short: 'Grok-modeallat',
        description: 'Njuolga oktavuohta xAI Grok-modeallaide.'
      },
      local: {
        short: 'iešhostejuvvon',
        description:
          'Bija OpenAmer báikkálaš dahje iešhostejuvvon OpenAI-čadnon endpoint:i (vLLM, llama.cpp, Ollama, jna).'
      }
    },
    backToSignIn: 'Máhca sisačáliheapmái',
    getKey: 'Oažžu čoavdaga',
    replaceCurrent: 'Buhtte dalaš árvvu',
    pasteApiKey: 'Liibme API-čoavdaga',
    localApiKeyPlaceholder: 'API-čoavdaga (válljelaš — dušše jus du endpoint gáibida dan)',
    couldNotSave: 'Ii sáhttán vurket dieđu.',
    connecting: 'Čatná',
    update: 'Ođasmahte',
    flowSubtitles: {
      pkce: 'Rahpo du browsera sisačáliheapmái, de joatká dás',
      device_code: 'Rahpo duođaštussiiddu du browseris — OpenAmer čatná automáhtalaččat',
      external: 'Čále sisa oktii du terminalas, de boađe dás fas ságastallat'
    },
    startingSignIn: provider => `${provider} sisačáliheapmi álggahuvvo...`,
    verifyingCode: provider => `Du koda dárkkistuvvo ${provider}ain...`,
    connectedProvider: provider => `${provider} čadnojuvvon`,
    connectedPicking: provider => `${provider} čadnojuvvon. Dábálaš modealla válljejuvvo...`,
    signInFailed: 'Sisačáliheapmi ii lihkostuvvan. Geahččal ođđasit.',
    pickDifferentProvider: 'Vállje eará fálaldaga',
    signInWith: provider => `Čále sisa ${provider}ain`,
    openedBrowser: provider => `Mii rahpet ${provider} du browseris.`,
    authorizeThere: 'Duođaš OpenAmer dohko.',
    copyAuthCode: 'Kopiere duođaštuskoda ja liibme dan vulobealde.',
    pasteAuthCode: 'Liibme duođaštuskoda',
    reopenAuthPage: 'Raba duođaštussiiddu ođđasit',
    autoBrowser: provider =>
      `Mii rahpet ${provider} du browseris. Duođaš OpenAmer dohko ja don čadnojuvvot automáhtalaččat — ii mihkkege kopierejuvvo dahje liibmejuvvo.`,
    reopenSignInPage: 'Raba sisačálihansiiddu ođđasit',
    waitingAuthorize: 'Vuordá du duođaštusa...',
    externalPending: provider =>
      `${provider} čálá sisa iežas CLI bokte. Jođit dán komanda terminalas, de boađe dás fas ja vállje "Mun lean čálán sisa":`,
    signedIn: 'Mun lean čálán sisa',
    deviceCodeOpened: provider => `Mii rahpet ${provider} du browseris. Čále dán koda dohko:`,
    reopenVerification: 'Raba duođaštussiiddu ođđasit',
    copy: 'Kopiere',
    defaultModel: 'Dábálaš modealla',
    freeTier: 'Nuvttá dásse',
    pro: 'Professionála',
    free: 'Nuvttá',
    price: (input, output) => `${input} sisa / ${output} olggos juohke Mtok`,
    change: 'Molsso',
    startChatting: 'Álgge',
    docs: provider => `${provider} dokumeanttat`
  },
  boot: {
    ready: 'OpenAmer Desktop lea gárvvis',
    desktopBootFailedWithMessage: message => `Desktoppa álggahus ii lihkostuvvan: ${message}`,
    steps: {
      connectingGateway: 'Čatná njuolgga desktoppa gateway',
      loadingSettings: 'Lohkkojuvvo OpenAmer heivehusat',
      loadingSessions: 'Lohkkojuvvo ođđaseamos sessionat',
      startingDesktopConnection: 'Álggahuvvo desktoppa oktavuohta',
      startingOpenAmerDesktop: 'Álggahuvvo OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmer duogášproseassa nohkai.',
      backgroundExitedDuringStartup: 'OpenAmer duogášproseassa nohkai álggaheamis.',
      backendStopped: 'Backend bisánii',
      desktopBootFailed: 'Desktoppa álggahus ii lihkostuvvan',
      gatewayConnectionLost: 'Oktavuohta gatewayain láhppui',
      gatewaySignInRequired: 'Gateway sisačáliheapmi gáldo',
      ipcBridgeUnavailable: 'Desktoppa IPC-látna ii leat oažžumis.'
    },
    failure: {
      title: 'OpenAmer ii sáhttán álggahit',
      description:
        'Duogáš gateway ii álgán. Geahččal ovtta dás čuovvovaš čuolmmaid. Makkárge dás ii sihko du ságaid dahje heivehusaid.',
      remoteTitle: 'Gáidnálaš gateway sisačáliheapmi gáldo',
      remoteDescription:
        'Du gáidnálaš gateway-session lea nohkán. Čále sisa ođđasit vai oaččut oktavuođa. Makkárge dás ii sihko du ságaid dahje heivehusaid.',
      retry: 'Geahččal fas',
      repairInstall: 'Divo installema',
      useLocalGateway: 'Geavat báikkálaš gateway',
      gatewaySettings: 'Gateway heivehusat',
      back: 'Máhca',
      openLogs: 'Raba loggat',
      repairHint: 'Dikto jođiha installema ođđasit ja sáhttá váldit moadde minuhta ođđa mašiinna.',
      remoteSignInHint: signInLabel =>
        `Čálihuvvo olggos vurkejuvvon gáidnálaš browser-sessionis, ja de rahpo ${signInLabel}. Geavat báikkálaš gateway dan sajis, vai molssut duogáš backend:i.`,
      signOutAndSignIn: 'Čále olggos & čále sisa',
      remoteFailureHint: 'Dárkkis gateway URL ja sisačáliheami Gateway heivehusain, dahje molssut báikkálaš gateway:i.',
      hideRecentLogs: 'Čiega ođđaseamos loggaid',
      showRecentLogs: 'Čájet ođđaseamos loggaid',
      signedInTitle: 'Sisačálán',
      signedInMessage: 'Čatná gáidnálaš gateway:i…',
      signInIncompleteTitle: 'Sisačáliheapmi ii geargan',
      signInIncompleteMessage: 'Sisačálihanlása giddui ovdal go duođaštus geargan.',
      signInFailed: 'Sisačáliheapmi ii lihkostuvvan',
      signInToRemoteGateway: 'Čále sisa gáidnálaš gateway:i',
      signInWithProvider: provider => `Čále sisa ${provider}ain`,
      identityProvider: 'du identitehtaaddisteaddji'
    }
  },
  notifications: {
    region: 'Muitalusat',
    hide: 'Čiega',
    show: 'Čájet',
    more: count => `Lasse ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Čielga buot',
    dismiss: 'Gidde muitalusa',
    details: 'Dieđut',
    copyDetail: 'Kopiere dieđu',
    copyDetailFailed: 'Ii sáhttán kopieret muitalusa dieđu',
    backendOutOfDateTitle: 'Backend lea boares',
    backendOutOfDateMessage:
      'Du OpenAmer backend lea boarrespii go dát desktoppa builha ja ii baicce doaimma riekta. Ođasmahte vai oktii biddjojuvvojit.',
    installMethodUnsupportedTitle: 'Installeren vuohki ii dorjojuvvo',
    updateOpenAmer: 'Ođasmahte OpenAmer',
    updateReadyTitle: 'Ođasmahttin gárvvis',
    updateReadyMessage: count => `Ođđa rievdamat: ${count} ${count === 1 ? '' : 's'} oažžumis.`,
    seeWhatsNew: 'Geahča mii lea ođđa',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT dárbbaša ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs hilggui API-čoavdaga (401).',
      gatewayAuthFailed: 'Gateway duođaštus ii lihkostuvvan — dárkkis du API_SERVER_KEY.',
      methodNotAllowed:
        'Desktoppa backend hilggui dan jearaldaga (405 Method Not Allowed). Geahččal álggahit OpenAmer Desktop ođđasit.',
      microphonePermission: 'Mikrofona lohpi hilgojuvvui.',
      openaiRejectedApiKey: 'OpenAI hilggui API-čoavdaga.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI hilggui API-čoavdaga (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS dárbbaša VOICE_TOOLS_OPENAI_KEY dahje OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Heive jienadoaimma (speech-to-text) vai sáhtát geavahit jiena.',
      couldNotStartSession: 'Ii sáhttán álggahit jienasession',
      microphoneAccessDenied: 'Mikrofona oktavuohta hilgojuvvui.',
      microphoneConstraintsUnsupported: 'Dát laite ii dorjo mikrofona gáibádusaid.',
      microphoneFailed: 'Mikrofona ii doaimman',
      microphoneInUse: 'Mikrofona lea juo eará prográmmas geavahusas.',
      microphonePermissionDenied: 'Mikrofona lohpi hilgojuvvui.',
      microphoneStartFailed: 'Ii sáhttán álggahit mikrofona badjelvurkejumi.',
      microphoneUnsupported: 'Dát runtime ii dorjo mikrofona badjelvurkejumi.',
      noMicrophone: 'Mikrofona ii gávdnan.',
      noSpeechDetected: 'Ii gávdnan sáni',
      playbackFailed: 'Jiena čuojáhus ii lihkostuvvan',
      recordingFailed: 'Jiena badjelvurkejupmi ii lihkostuvvan',
      transcriptionFailed: 'Jiena transkriberen ii lihkostuvvan',
      transcriptionUnavailable: 'Jiena transkriberen ii leat vel oažžumis.',
      tryRecordingAgain: 'Geahččal badjelvurket ođđasit.',
      unavailable: 'Jietna ii leat oažžumis'
    },
    native: {
      approvalTitle: 'Lohpi dárbbašuvvo',
      approveAction: 'Doarvo',
      rejectAction: 'Hilggo',
      inputTitle: 'Atná du čállima',
      inputBody: 'OpenAmer vuordá du vástádusa.',
      turnDoneTitle: 'OpenAmer geargan',
      turnDoneBody: 'Vástádus lea gárvvis.',
      turnErrorTitle: 'Vuorru ii lihkostuvvan',
      backgroundDoneTitle: 'Duogášdoaibma geargan',
      backgroundFailedTitle: 'Duogášdoaibma ii lihkostuvvan',
      creditsTitle: 'Kredihtat'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Software rendering lea jođus — gáidnálaš čájeheapmi gávdnon (${reason}). GPU-kiđđádeapmi lea váldojuvvon eret, vai ii šatta čuojádeapmi.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer-kredihtat nohkán',
    titleProvider: provider => `Kredihtat nohkán — ${provider}`,
    fallbackMessage: 'Du konto kredihtat leat nohkán. Lasit kredihtaid vai sáhtát joatkit.',
    openBilling: 'Raba maksima',
    addCredits: 'Lasit kredihtaid',
    dismiss: 'Gidde'
  },
  titlebar: {
    hideSidebar: 'Čiega sivdebálgá',
    showSidebar: 'Čájet sivdebálgá',
    search: 'Oza',
    searchTitle: 'Oza sessionaid, čájehusaid ja doaimmaid',
    swapSidebarSides: 'Molssut sivdebálgáid sajiid',
    swapSidebarSidesTitle: 'Molssut sessionaid ja fiilabrowsera sajiid',
    hideRightSidebar: 'Čiega olgeš sivdebálgá',
    showRightSidebar: 'Čájet olgeš sivdebálgá',
    muteHaptics: 'Jápmit haptihka',
    unmuteHaptics: 'Alddes haptihka',
    openSettings: 'Raba heivehusaid',
    openStarmap: 'Raba muittugrámma',
    openKeybinds: 'Boallo-skovit',
    layoutEditor: 'Hábmedoaimmaheaddji',
    layoutEditorTitle: 'Hábmedoaimmaheaddji — ⌘-klikken máhca hábme dábálašárvui',
    minimize: 'Unnidit',
    maximize: 'Sturidit',
    closeWindow: 'Gidde'
  },
  keybinds: {
    title: 'Boallo-skovit',
    subtitle: open => `Klikke skovi vai molssut dan · ${open} rahpo dán panela ođđasit.`,
    search: 'Oza skoviid…',
    rebind: 'Molssut skovi',
    reset: 'Máhca dábálašárvui',
    resetAll: 'Máhca buot',
    pressKey: 'Deaddil boallu…',
    set: 'bija',
    conflictWith: label => `Maiddái čadnojuvvon “${label}”`,
    categories: {
      composer: 'Čállin',
      profiles: 'Profiillat',
      session: 'Sessiid',
      navigation: 'Navigašuvdna',
      view: 'Čájeheapmi'
    },
    actions: {
      'keybinds.openPanel': 'Raba boallo-skoviid',
      'nav.commandPalette': 'Raba kommandopaletta',
      'nav.commandCenter': 'Raba kommandoguovddáža',
      'nav.settings': 'Raba heivehusaid',
      'nav.profiles': 'Raba profiillaid',
      'nav.skills': 'Raba máhtuid',
      'nav.messaging': 'Raba sáddema',
      'nav.artifacts': 'Raba artefáktáid',
      'nav.cron': 'Raba áiggebijuvvon doaimmaid',
      'nav.agents': 'Raba agenttaid',
      'session.new': 'Ođđa session',
      'session.newTab': 'Ođđa session-lihttu',
      'session.newWindow': 'Ođđa lási',
      'session.next': 'Boahtte session',
      'session.prev': 'Ovddit session',
      'session.slot.1': 'Molssut ođđaseamos session 1',
      'session.slot.2': 'Molssut ođđaseamos session 2',
      'session.slot.3': 'Molssut ođđaseamos session 3',
      'session.slot.4': 'Molssut ođđaseamos session 4',
      'session.slot.5': 'Molssut ođđaseamos session 5',
      'session.slot.6': 'Molssut ođđaseamos session 6',
      'session.slot.7': 'Molssut ođđaseamos session 7',
      'session.slot.8': 'Molssut ođđaseamos session 8',
      'session.slot.9': 'Molssut ođđaseamos session 9',
      'session.focusSearch': 'Oza sessionaid',
      'session.togglePin': 'Bija dálá session njuolgga / váldde eret',
      'workspace.newWorktree': 'Ođđa worktree',
      'composer.focus': 'Bija fokusa čállimii',
      'composer.modelPicker': 'Raba modeallaválljema',
      'composer.voice': 'Álggat / bisse jienaságastallama',
      'view.toggleSidebar': 'Čájet / čiega sessionaid sivdebálgá',
      'view.toggleRightSidebar': 'Čájet / čiega fiilabrowsera',
      'view.toggleReview': 'Čájet / čiega dárkkistandoaimma',
      'view.showFiles': 'Čájet fiilabrowsera',
      'view.showTerminal': 'Čájet / čiega terminala',
      'view.newTerminal': 'Ođđa terminal',
      'view.nextTerminal': 'Boahtte terminal',
      'view.prevTerminal': 'Ovddit terminal',
      'view.closeTerminal': 'Gidde terminala',
      'view.terminalSelection': 'Sádde terminala válljema čállimii',
      'view.closeTab': 'Gidde lihtu',
      'view.reopenTab': 'Raba giddeduvvon lihtu ođđasit',
      'view.flipPanes': 'Molssut sivdebálgáid sajiid',
      'appearance.toggleMode': 'Molssut čuovga / seavdnjadas',
      'profile.default': 'Molssut dábálašprofiillii',
      'profile.switch.1': 'Molssut profiillii 1',
      'profile.switch.2': 'Molssut profiillii 2',
      'profile.switch.3': 'Molssut profiillii 3',
      'profile.switch.4': 'Molssut profiillii 4',
      'profile.switch.5': 'Molssut profiillii 5',
      'profile.switch.6': 'Molssut profiillii 6',
      'profile.switch.7': 'Molssut profiillii 7',
      'profile.switch.8': 'Molssut profiillii 8',
      'profile.switch.9': 'Molssut profiillii 9',
      'profile.switch.10': 'Molssut profiillii 10',
      'profile.switch.11': 'Molssut profiillii 11',
      'profile.switch.12': 'Molssut profiillii 12',
      'profile.switch.13': 'Molssut profiillii 13',
      'profile.switch.14': 'Molssut profiillii 14',
      'profile.switch.15': 'Molssut profiillii 15',
      'profile.switch.16': 'Molssut profiillii 16',
      'profile.switch.17': 'Molssut profiillii 17',
      'profile.switch.18': 'Molssut profiillii 18',
      'profile.next': 'Boahtte profiil',
      'profile.prev': 'Ovddit profiil',
      'profile.toggleAll': 'Čájet / čiega buot profiillaid',
      'profile.create': 'Ráhkat profiilla',
      'composer.send': 'Sádde sáni',
      'composer.newline': 'Bija ođđa linnjá',
      'composer.steer': 'Stivre jođus leahkki vuoru',
      'composer.queue': 'Bija sáni vuordimii',
      'composer.sendQueued': 'Sádde boahtte vuordimis vuoru',
      'composer.mention': 'Referere fiillaid, mappáid, URL:aid',
      'composer.slash': 'Slash-kommandopaletta',
      'composer.help': 'Jođánis veahkki',
      'composer.history': 'Molssut popovera / historjjá',
      'composer.cancel': 'Gidde popovera · bisse jođu'
    }
  },
  language: {
    label: 'Giella',
    description: 'Vállje giela desktoppa čájeheami várás.',
    saving: 'Vurkejuvvo giella…',
    saveError: 'Giela ođasmahttin ii lihkostuvvan',
    switchTo: 'Molssut giela',
    searchPlaceholder: 'Oza gielaid…',
    noResults: 'Ii gielaid gávdnan'
  },
  skills: {
    tabSkills: 'Máhtut',
    tabToolsets: 'Neavttit',
    tabMcp: 'MCP',
    tabHub: 'Lohke hubi',
    all: 'Buot',
    searchSkills: 'Oza máhtuid...',
    searchToolsets: 'Oza neavttiid...',
    refresh: 'Viežžá máhtuid',
    refreshing: 'Viežžá máhtuid',
    loading: 'Lohkkojuvvo máhtut...',
    noSkillsTitle: 'Ii máhtuid gávdnon',
    noSkillsDesc: 'Geahččal viidásut ozamuša dahje eará kategorija.',
    noToolsetsTitle: 'Ii neavttekoarttaid gávdnon',
    noToolsetsDesc: 'Geahččal viidásut ozamuša.',
    noDescription: 'Ii govvádus.',
    configured: 'Heivehuvvon',
    needsKeys: 'Dárbbaša čoavdagiid',
    visionModelHint:
      'Vision geavaha du veahkaneavttemodeallakonfigurerejumi — gova hálddašeaddji modealla válljejuvvo dohko, ii dás fálaldaga mielde.',
    visionModelLink: 'Vállje vision-modealla Heivehusat → Modeallat',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} neavttekoartta jođus`,
    configureToolset: label => `Heive ${label}`,
    toggleToolset: label => `Molsso ${label} neavttekoartta`,
    skillsLoadFailed: 'Máhtut eai lohkkon',
    toolsetsRefreshFailed: 'Neavttekoarttat eai ođasmahtton',
    skillEnabled: 'Máhttu jođus',
    skillDisabled: 'Máhttu ii jođus',
    toolsetEnabled: 'Neavttekoartta jođus',
    toolsetDisabled: 'Neavttekoartta ii jođus',
    appliesToNewSessions: name => `${name} doaimma ođđa sessionaiguin.`,
    failedToUpdate: name => `Ii sáhttán ođasmahttit ${name}`,
    sortMostUsed: 'Geavahuvvon eanemus',
    sortAlpha: 'A–Ö',
    sortMostUsedDesc: '↓ Eanemus geavahuvvon',
    sortLeastUsedAsc: '↑ Unnimustá geavahuvvon',
    enableAll: 'Bija buot johtui',
    disableAll: 'Bija buot eret johtus',
    disableUnused: 'Bija geavahkeahttá eret johtus',
    bulkUpdated: count => `Ođasmahtton ${count} ${count === 1 ? 'item' : 'items'} ođđa sessionaide.`,
    bulkNoChange: 'Ii mihkkege molssojuvvon.',
    usageCount: count => `geavahuvvon ${count}×`,
    provenance: {
      agent: 'Oahppojuvvon',
      bundled: 'Sisabiddjon',
      hub: 'Hubb'
    },
    emptyNoneFound: noun => `Ii ${noun} gávdnon`,
    emptyNothingMatches: query => `Ii mihkkege vástida “${query}”.`,
    emptyNoneAvailable: noun => `Ii ${noun} vel oažžumis.`,
    changesApplyNewSessions: 'Molssumat doaimmahit ođđa sessionaiguin.',
    skillUpdated: 'Máhttu ođasmahttojuvvon',
    edit: 'Heive',
    archive: 'Arkiivere',
    skillArchivedTitle: 'Máhttu arkiiverejuvvon',
    skillArchivedMessage: 'Máhcahuvvo openamer curator restore bokte.',
    hub: {
      searchPlaceholder: 'Oza máhttohubis',
      search: 'Oza',
      searching: 'Ozaha...',
      connectingHubs: 'Čatná máhttohubiide...',
      connectedHubs: 'Čadnon hubit:',
      featured: 'Ovdanbuktojuvvon máhtut',
      landingHint:
        'Oza hubis vai geahččal installerejuvvon máhtuid virálalaš index:is, GitHub:is ja servošsiid gálduin.',
      noResults: 'Ii vástideaddji máhtuid gávdnon hubis.',
      resultCount: (count, ms) => `${count} bođus ${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Áigi nohkai: ${sources}`,
      installed: 'Installerejuvvon',
      install: 'Installe',
      installing: 'Installerejuvvo...',
      uninstall: 'Váldde eret',
      uninstalling: 'Váldojuvvo eret...',
      updateAll: 'Ođasmahte installerejuvvon',
      updating: 'Ođasmahttojuvvo...',
      preview: 'Ovdačájeheapmi',
      scan: 'Skane',
      scanning: 'Skanejuvvo...',
      close: 'Gidde',
      files: 'Fiillat',
      noReadme: 'Dán máhtus ii leat SKILL.md ovdačájeheapmi.',
      trust: {
        builtin: 'sisabiddjon',
        trusted: 'luohtejuvvon',
        community: 'servoš'
      },
      verdictSafe: 'Sihkkar',
      verdictCaution: 'Várro',
      verdictDangerous: 'Várálaš',
      policyAllow: 'Installeren lohpi',
      policyAsk: 'Dárkkis ovdal go installere',
      policyBlock: 'Installeren gieldojuvvon politihkain',
      findings: count => `${count} gávnnus ${count === 1 ? '' : 's'}`,
      noFindings: 'Ii sihkkarvuođa gávnnusaid.',
      installStarted: name => `${name} installerejuvvo...`,
      uninstallStarted: name => `${name} váldojuvvo eret...`,
      updateStarted: 'Installerejuvvon máhtut ođasmahttojuvvojit...',
      actionFailed: 'Máhttodoaimma ii lihkostuvvan',
      actionLog: 'Doaimmalogga',
      loadFailed: 'Máhttohub ii lohkkon',
      previewFailed: 'Máhttoovdačájeheapmi ii lihkostuvvan',
      scanFailed: 'Sihkkarvuođaskane ii lihkostuvvan',
      searchFailed: 'Hub-ozamuš ii lihkostuvvan'
    },
    tabPlugins: 'Pluginnat',
    searchPlugins: 'Oza pluginnat...',
    pluginsCount: n => `${n} pluginnat`,
    pluginsEmptyTitle: 'Eai gavdnon pluginnat',
    pluginsEmptyDesc: 'Instale ovtta Git-repositorios bajil — agentpluginnat eai doaimma ovdal go dat aktiveruvvojit.',
    pluginsNoMatch: 'Ii oktage pluginn diibmo dán ohcamii',
    pluginsLoadFailed: 'Ii sáhttán viežžat pluginnid',
    pluginsInstall: 'Instale',
    pluginsInstallOk: name => `Pluginn "${name}" instaleruvvon`,
    pluginsInstallFailed: 'Instaleren ii lihkostuvvan',
    pluginsInstallPlaceholder: 'owner/repo dahje https://github.com/owner/repo',
    pluginsRescan: 'Skanna dálá',
    pluginsRescanFailed: 'Skannamat vádjii',
    pluginsStatusDisabled: 'vuoigŋaduvvan',
    pluginsStatusEnabled: 'aktivevvan',
    pluginsSearchFailed: 'GitHub-doavvahat vádjii',
    pluginsDiscoverAction: query => `Doavva GitHub-as "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositoryat merkkaun openamer-plugin "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Gásávválaš GitHub-as "${query}" — doavvahat löyvut duottar repositoryat još ovttas lea openamer-plugin-tema, ja GitHub-doavvahat ilman kirjautumásttá leat rajoahkeat. Installear dálá daktálaš owner/repo.`,
    pluginsStatusInactive: 'inktivva',
    pluginsToggleFailed: 'Plugin-tilas eai goavvadeduvvon'
  },
  starmap: {
    title: 'Muittugrámma',
    subtitle: (nodes, clusters) => `Máhtut: ${nodes} — ${clusters} kategoriijas`,
    close: 'Gidde muittugrámma',
    refresh: 'Viežžá',
    memory: 'Muitu',
    filterAll: 'Buot',
    filterUsed: 'Geavahuvvon',
    filterLearned: 'Oahppojuvvon',
    viewGraph: 'Grámma',
    loadFailed: 'Ii sáhttán lohkat muittugrámma',
    loading: 'Lohkkojuvvo…',
    emptyTitle: 'Ii vel mihkkege oahppojuvvon',
    emptyDesc: 'Go OpenAmer ráhká máhtuid ja muittuid du barggus, dat ihtet dás.',
    share: 'Juoge grámma',
    shareHint:
      'Kopiere koda vai juogat dán grámma, dahje liibme koda vai lohkat dan. Dat sisdollet dušše hábme, ii du muittu dahje máhttoteavstta.',
    shareTitle: 'Importere / eksportere grámma',
    sharePlaceholder: 'Liibme grámmakoda…',
    copy: 'Kopiere grámmakoda',
    copied: 'Kopierejuvvon!',
    importMap: 'Importere grámma',
    importBtn: 'Lohke',
    importEmpty: 'Liibme grámmakoda vai lohkat dan.',
    importSuccess: nodes => `Grámma lohkojuvvon: ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'importerejuvvon grámma',
    resetToMine: 'Máhca mu iežas grámmii'
  },
  agents: {
    close: 'Gidde agenttaid',
    title: 'Sáddengrámma',
    subtitle: 'Dalaš vuoru subagendadoaibma.',
    emptyTitle: 'Ii dalaš subagendtat',
    emptyDesc: 'Go vuorru delegerе barggu, mánáagenttat sáddejit ovdáneami dás.',
    running: 'Jođus',
    failed: 'Ii lihkostuvvan',
    done: 'Deal',
    streaming: 'Sáddejuvvo',
    files: 'Fiillat',
    moreFiles: count => `+${count} lasse fiilla`,
    delegation: index => `Delegeren ${index}`,
    workers: count => `${count} bargi`,
    workersActive: count => `${count} aktiivva`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktiivva`,
    failedCount: count => `${count} ii lihkostuvvan`,
    toolsCount: count => `${count} neavtti`,
    filesCount: count => `${count} fiilla`,
    updatedAgo: age => `ođasmahtton ${age}`,
    ageNow: 'dál',
    ageSeconds: seconds => `${seconds}s dás ovdal`,
    ageMinutes: minutes => `${minutes}m dás ovdal`,
    ageHours: hours => `${hours}h dás ovdal`,
    ageDays: days => `${days}d dás ovdal`,
    durationSeconds: seconds => `${seconds}sek`,
    durationMinutes: (minutes, seconds) => `${minutes}min ${seconds}sek`,
    tokens: value => `${value} tokens`
  },
  commandCenter: {
    close: 'Gidde kommandoguovddáža',
    paletteTitle: 'Kommandopaletta',
    back: 'Máhca',
    searchPlaceholder: 'Oza sessionaid, čájehusaid ja doaimmaid',
    goTo: 'Mana',
    goToSession: 'Mana sessionii',
    branches: 'Branchat',
    commands: 'Komandat',
    startInBranch: branch => `Ođđa ságastallan ${branch}:as`,
    commandCenter: 'Kommandoguovddáš',
    appearance: 'Hápmi',
    settings: 'Heivehusat',
    changeTheme: 'Molssut tema',
    changeColorMode: 'Molssut ivvnemoda…',
    pets: {
      title: 'Maskotit',
      placeholder: 'Oza maskotiid…',
      loading: 'Lohkkojuvvo petdex-gallerija…',
      error: 'Ii ožžon oktavuođa petdex-gallerijai.',
      staleBackend: 'Álggat OpenAmer ođđasit vai geavahat maskotiid — backend lea boarrespii go dát doaibma.',
      empty: 'Ii vástideaddji maskotit.',
      turnOff: 'Bija eret johtus',
      turnOn: 'Bija johtui',
      installed: 'Installerejuvvon',
      generatedTag: 'Ráhkaduvvon',
      adoptFailed: 'Ii sáhttán váldit dan maskoti.',
      toggleFailed: 'Ii sáhttán molssut maskoti.',
      noneAvailable: 'Ii maskotiid oažžumis — vállje ovtta vulobealde vai installere.'
    },
    generatePet: {
      title: 'Ráhkat maskoti',
      placeholder: 'Govvát maskoti ráhkadit…',
      promptHint: 'Čále govvádusa, de deaddil Enter vai ráhkadit njeallje hámi.',
      readyHint: 'Deaddil Enter vai ráhkadit njeallje hámi du govvádusas.',
      generate: 'Ráhkat',
      generating: 'Ráhkaduvvo…',
      retry: 'Geahččal fas',
      hatch: 'Ráhkat',
      spawning: 'Ráhkaduvvo…',
      hatching: 'Du maskoti ráhkaduvvo…',
      hatchingSub: 'Dat herrojuhtá eallimii…',
      hatched: 'Dat herrojuhtai!',
      hatchRow: (_state, done, total) => `Ráhkaduvvo freimpma ${done} / ${total}…`,
      hatchComposing: 'Čoahkis ráhkaduvvo…',
      hatchSaving: 'Measta geargan…',
      namePlaceholder: 'Bija maskotii namma',
      staleBackend: 'Ođasmahte OpenAmer vai ráhkadat maskotiid.',
      backgroundHint: 'Sáhtát gidde dán — OpenAmer muitala du go geargan.',
      slowProviderHint: 'Dát sáhttá váldit moadde minuhta',
      remix: 'Molssovariánta',
      remixConfirmTitle: 'Ráhkadit dán hámi ođđasit?',
      remixConfirmBody: 'Dát ráhká ođđa hámi joavkku, geavahusas dán álgovuolgga. Sáhttá váldit moadde minuhta.',
      genericError: 'Ráhkadeapmi ii lihkostuvvan — geahččal ođđasit dahje vállje evttohusa.',
      referenceImageTooLarge: 'Refereansagovva lea boasttu stuoris. Geavat gova mii lea vuollel 16 MB.',
      referenceImageInvalid: 'Ii sáhttán lohkat dan refereansagova. Geahččal PNG, JPG, WebP dahje GIF.',
      adopt: 'Váldde',
      startOver: 'Álggat ođđasit'
    },
    installTheme: {
      title: 'Installe tema…',
      pageTitle: 'Installe tema',
      placeholder: 'Oza VS Code Marketplace:is...',
      loading: 'Ozaha Marketplace:is...',
      error: 'Ii ožžon oktavuođa Marketplace:in.',
      empty: 'Ii vástideaddji temaid.',
      install: 'Installe',
      installing: 'Installerejuvvo...',
      installed: 'Installerejuvvon',
      installs: count => `${count} installereami`
    },
    settingsFields: 'Heivehusaid giettit',
    mcpServers: 'MCP-servarat',
    archivedChats: 'Arkiiverejuvvon ságastallamat',
    sections: {
      maintenance: 'Divodeapmi',
      sessions: 'Sessionat',
      system: 'Systema',
      usage: 'Geavahus'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostihkka, vuorjegat, kurehtor ja muittudieđut',
      sessions: 'Oza ja stivre sessionaid',
      system: 'Statusa, loggat ja systemadoaimmat',
      usage: 'Tokenat, gollu ja máhttodoaimma áiggi mielde'
    },
    nav: {
      newChat: {
        title: 'Ođđa session',
        detail: 'Álggat ođđa sessiona'
      },
      settings: {
        title: 'Heivehusat',
        detail: 'Heive OpenAmer desktopa'
      },
      skills: {
        title: 'Máhtut',
        detail: 'Máhtut, neavttit ja MCP-servarat'
      },
      messaging: {
        title: 'Sáddem',
        detail: 'Heive Telegram, Slack, Discord ja eará'
      },
      artifacts: {
        title: 'Artefáktat',
        detail: 'Geahča ráhkaduvvon bođusaid'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Session-panela',
        detail: 'Oza, njuolga ja stivre sessionaid'
      },
      system: {
        title: 'System-panela',
        detail: 'Gateway-stađđu, loggat, ođđasitálggahus ja ođasmahttin'
      },
      usage: {
        title: 'Geavahuspanela',
        detail: 'Tokenat, gollu ja máhttodoaimma'
      }
    },
    providerNavigate: 'Navigere',
    providerSessions: 'Sessionat',
    refresh: 'Viežžá',
    refreshing: 'Viežžá...',
    noResults: 'Ii vástideaddji bođusaid gávdnon.',
    pinSession: 'Bija session njuolgga',
    unpinSession: 'Váldde session njuolgga eret',
    exportSession: 'Eksportere sessiona',
    deleteSession: 'Sihko sessiona',
    noSessions: 'Ii vel sessionaid.',
    gatewayRunning: 'Sáddem-gateway jođus',
    gatewayStopped: 'Sáddem-gateway bisánan',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktiivva sessionat ${count}`,
    restartGateway: 'Álggat gateway ođđasit',
    gatewayRestartFailed: 'Gateway ođđasitálggahus ii lihkostuvvan.',
    updateOpenAmer: 'Ođasmahte OpenAmer',
    actionRunning: 'jođus',
    actionDone: 'deal',
    actionFailed: 'ii lihkostuvvan',
    actionStartedWaiting: 'Doaibma álggahuvvon, vuordá statusa...',
    loadingStatus: 'Lohkkojuvvo statusa...',
    recentLogs: 'Ođđaseamos loggat',
    noLogs: 'Ii vel loggaid lohkkon.',
    days: count => `${count} dag`,
    statSessions: 'Sessionat',
    statApiCalls: 'API-jearaldagat',
    statTokens: 'Tokenat sisa/olggos',
    statCost: 'Árvideaddji gollu',
    actualCost: cost => `duođalaš ${cost}`,
    loadingUsage: 'Lohkkojuvvo geavahus...',
    noUsage: period => `Ii geavahusa maŋimustá ${period} beaivvi.`,
    retry: 'Geahččal fas',
    dailyTokens: 'Beaivválaš tokenat',
    input: 'sisa',
    output: 'olggos',
    noDailyActivity: 'Ii beaivválaš doaibma.',
    topModels: 'Deattus modeallat',
    noModelUsage: 'Ii vel modeallageavahusa.',
    topSkills: 'Deattus máhtut',
    noSkillActivity: 'Ii vel máhttodoaimma.',
    actions: count => `${count} doaimma`,
    logFile: 'Loggafiila',
    logLevel: 'Dássi',
    logSearchPlaceholder: 'Sille loggalinnjáid...',
    maintenance: {
      runOps: 'Diagnostihkka',
      doctor: 'Jođit doctor',
      doctorDesc: 'Dárkkis installema, konfigurerejumi ja fálaldagaid',
      securityAudit: 'Sihkkarvuođadárkkisteapmi',
      securityAuditDesc: 'Skane konfigurerejumi ja máhtuid riskalaš heivehusaid várás',
      backup: 'Ráhkat vuorjega',
      backupDesc: 'Zip konfigurerejumi, muittuid, máhtuid ja sessionaid',
      debugShare: 'Debug-juoge',
      debugShareDesc:
        'Bija redigerejuvvon raportta ja logggaid, oažžu juogamliŋkkaid (sihkkojuvvo automáhtalaččat 6h maŋŋá)',
      debugShareRunning: 'Debug-raporta biddjojuvvo...',
      debugShareLinks: 'Juogamliŋkkat',
      debugShareFailed: 'Debug-juoge ii lihkostuvvan',
      copyLink: 'Kopiere liŋkka',
      linkCopied: 'Liŋka kopierejuvvon',
      curator: 'Máhttokurehtor',
      curatorDesc: 'Duogášdárkkisteapmi mii arkiivere boares agenddarahkaduvvon máhtuid',
      curatorPaused: 'Bisánan',
      curatorActive: 'Aktiivva',
      curatorDisabled: 'Dulvehis',
      curatorLastRun: when => `Maŋimustá jođihuvvon ${when}`,
      curatorNeverRan: 'Ii goassege jođihuvvon',
      pause: 'Bisse',
      resume: 'Joatkke',
      runNow: 'Jođit dál',
      memoryData: 'Muittudieđut',
      memoryDataDesc: 'Sisabiddjon muittufiillat mat biddjojuvvojit juohke sessionii',
      memoryProvider: name => `Aktiivva fálaldat: ${name}`,
      builtinMemory: 'sisabiddjon',
      memoryFile: 'Agendamuitu (MEMORY.md)',
      userFile: 'Geavaheaddjiprofiila (USER.md)',
      bytes: size => size,
      empty: 'guorus',
      resetMemory: 'Máhca muittu',
      resetUser: 'Máhca profiilla',
      resetAll: 'Máhca guoktila',
      resetConfirm: target => `Sihko ${target}? Dát ii sáhte máhcahuvvot.`,
      resetDone: files => `Sihkojuvvon ${files}.`,
      resetFailed: 'Muittumáhcan ii lihkostuvvan',
      actionStarted: name => `${name} álggahuvvon — logga čuovvujuvvo...`,
      actionFailed: name => `${name} ii álggahuvvon`,
      running: 'Jođus...',
      viewLog: 'Doaimmalogga'
    }
  },
  messaging: {
    search: 'Oza sáddema...',
    loading: 'Lohkkojuvvo sáddemplatformmat...',
    loadFailed: 'Sáddemplatformmat eai lohkkon',
    states: {
      connected: 'Čadnojuvvon',
      connecting: 'Čatná',
      disabled: 'Dulvehis',
      fatal: 'Meattáhus',
      gateway_stopped: 'Sáddem-gateway bisánan',
      not_configured: 'Dárbbaša heiveheami',
      pending_restart: 'Dárbbaša ođđasitálggahusa',
      retrying: 'Geahččala ođđasit',
      startup_failed: 'Álggahus ii lihkostuvvan'
    },
    unknown: 'Ii dieđus',
    hintPendingRestart: 'Álggat gateway ođđasit statusbálgás vai dát molssun doaimma.',
    hintGatewayStopped: 'Álggat gateway statusbálgás vai čatnat.',
    credentialsSet: 'Dieđut bijahuvvon',
    needsSetup: 'Dárbbaša heiveheami',
    gatewayStopped: 'Sáddem-gateway bisánan',
    getCredentials: 'Oažžu du dieđuid',
    openSetupGuide: 'Raba heivehanrávagirjji',
    required: 'Gáibiduvvo',
    recommended: 'Rekomenderejuvvon',
    advanced: count => `Viidásut (${count})`,
    noTokenNeeded:
      'Dát platforma ii dárbbaš tokena dás. Geavat heivehanrávagirjji bajil, de bija dan johtui vulobealde.',
    enabled: 'Jođus',
    disabled: 'Dulvehis',
    unsavedChanges: 'Vurkehkeahttaš molssumat',
    saving: 'Vurkejuvvo...',
    saveChanges: 'Vurke molssumiid',
    saved: 'Vurkejuvvon',
    replaceValue: 'Buhtte dalaš árvvu',
    openDocs: 'Raba dokumeanttaid',
    clearField: key => `Čielga ${key}`,
    enableAria: name => `Bija ${name} johtui`,
    disableAria: name => `Bija ${name} eret johtus`,
    platformEnabled: name => `${name} jođus`,
    platformDisabled: name => `${name} ii jođus`,
    restartToApply: 'Dát molssun doaimma gateway ođđasitálggahusa maŋŋá.',
    setupSaved: name => `${name} heiveheapmi vurkejuvvon`,
    restartToReconnect: 'Ođđa dieđut doaimmahit gateway ođđasitálggahusa maŋŋá.',
    keyCleared: key => `${key} čielgojuvvon`,
    setupUpdated: name => `${name} heiveheapmi ođasmahttojuvvon.`,
    failedUpdate: name => `Ii sáhttán ođasmahttit ${name}`,
    failedSave: name => `Ii sáhttán vurket ${name}`,
    failedClear: key => `Ii sáhttán čielgat ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot-token',
        help: 'Ráhkat bota @BotFather:ain, de liibme dan tokena maid dat addá.',
        placeholder: 'Liibme Telegram-bot-tokena'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Lohpejuvvon Telegram-geavaheaddji-ID:t',
        help: 'Rekomenderejuvvon. Kommaiguin sirrejuvvon nummarlaš ID:t @userinfobot:is. Guđe dán, guhte beare sáhttá sáddejuvvot du bot:i.'
      },
      TELEGRAM_PROXY: {
        label: 'Proxy-URL',
        help: 'Dárbbašuvvo dušše neahtain gos Telegram lea gieldojuvvon.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bot-token',
        help: 'Ráhkat aplikasuvnna Discord Developer Portal:is, lasit bota, de liibme dan tokena.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Lohpejuvvon Discord-geavaheaddji-ID:t',
        help: 'Rekomenderejuvvon. Kommaiguin sirrejuvvon Discord-geavaheaddji-ID:t.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Vástádusstiila',
        help: 'first, all, dahje off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Lohpe buot Discord-geavaheaddjiide',
        help: 'Dušše ovddideami várás. Go true, guhte beare sáhttá DM:s sáddejuvvot bot:i guđe lohpelisttu.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Ruovttukanála-ID',
        help: 'Kanála gos bot sádde proaktiiva muitalusaid (cron-olggosboađu, muittuhusaid).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Ruovttukanála namma',
        help: 'Kanála čájehannamma loggain ja statusas.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Lohpe buot iMessage-geavaheaddjiide',
        help: 'Go true, lohpelistu BlueBubbles:is njuiket.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Lohpe buot Mattermost-geavaheaddjiide'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Ruovttukanála'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Lohpe buot QQ-geavaheaddjiide'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ ruovttukanála',
        help: 'Dábálaš kanála dahje joavku cron-sáddemii.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ ruovttukanála namma'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack bot-token',
        help: 'Geavat bot-tokena OAuth & Permissions:is go leat installeren Slack-aplikasuvnna.',
        placeholder: 'Liibme Slack bot-tokena'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack app-token',
        help: 'Geavat app-tokena mii gáibiduvvo Socket Mode várás.',
        placeholder: 'Liibme Slack app-tokena'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Lohpejuvvon Slack-geavaheaddji-ID:t',
        help: 'Rekomenderejuvvon. Kommaiguin sirrejuvvon Slack-geavaheaddji-ID:t.'
      },
      MATTERMOST_URL: {
        label: 'Server-URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot-token'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Lohpejuvvon geavaheaddji-ID:t',
        help: 'Rekomenderejuvvon. Kommaiguin sirrejuvvon Mattermost-geavaheaddji-ID:t.'
      },
      MATRIX_HOMESERVER: {
        label: 'Homeserver-URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Access-token'
      },
      MATRIX_USER_ID: {
        label: 'Bot-geavaheaddji-ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Lohpejuvvon Matrix-geavaheaddji-ID:t',
        help: 'Rekomenderejuvvon. Kommaiguin sirrejuvvon geavaheaddji-ID:t @user:server-hámis.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal-bridge-URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Jođus leahkki signal-cli REST-bridge URL.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefonnammar',
        help: 'Nammar mii lea registrerejuvvon du signal-cli-bridge:ii.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Lohpejuvvon Signal-geavaheaddjit',
        help: 'Rekomenderejuvvon. Kommaiguin sirrejuvvon Signal-identifikahtorat.'
      },
      WHATSAPP_ENABLED: {
        label: 'Bija WhatsApp-bridge johtui',
        help: 'Bidjon automáhtalaččat vulobealde molssuma bokte. Guđe dan ráhkis, jus it dieđe ahte dárbbašat dan.'
      },
      WHATSAPP_MODE: {
        label: 'Bridge-moda'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Lohpejuvvon WhatsApp-geavaheaddjit',
        help: 'Rekomenderejuvvon. Kommaiguin sirrejuvvon telefonnammarat dahje WhatsApp-ID:t.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Oza webhookaid...',
    loading: 'Lohkkojuvvo webhookat...',
    loadFailed: 'Webhookat eai lohkkon',
    subscriptions: (count: number) => `Subscriptionat (${count})`,
    hint: 'Subscriptionmolssumat lohkojuvvojit njuolgga go oažžudeaddji lea jođus. Dulvehis subscriptionat hilggojit boahtteválddi dáhpáhusaid.',
    empty: 'Ii vel webhook-subscriptione.',
    disabledTitle: 'Webhook-oažžudeaddji dulvehis',
    disabledBody:
      'Webhookat leat iežas gateway-platforma. Bija daid dás johtui vai oaččut boahtteválddi HTTP-dáhpáhusaid; ságastallankanálat dárbbašuvvojit dušše go subscription sádde Telegram, Discord, Slack dahje eará kanála.',
    enable: 'Bija webhookat johtui',
    enabling: 'Biddjojuvvo johtui...',
    enabled: (name: string) => `Jođus: "${name}"`,
    disabled: (name: string) => `Dulvehis: "${name}"`,
    enableRow: 'Bija johtui',
    disableRow: 'Bija eret johtus',
    delete: 'Sihko',
    deleting: 'Sihkojuvvo...',
    deleted: 'Webhook sihkojuvvon',
    deleteTitle: 'Sihko webhook',
    deleteDescPrefix: 'Dát váldá bissovaččat eret ',
    deleteDescSuffix: '. Dát ii sáhte máhcahuvvot.',
    deleteFailed: (name: string) => `Ii sáhttán sihkkot "${name}"`,
    toggleFailed: (name: string) => `Ii sáhttán ođasmahttit "${name}"`,
    newSubscription: 'Ođđa subscription',
    restarting: 'Gateway álggahuvvo ođđasit...',
    restartNeeded:
      'Webhookat leat jođus, muhto gateway dárbbaša ain ođđasitálggahusa ovdal go oažžudeaddji boahtá johtui.',
    restartGateway: 'Álggat gateway ođđasit',
    restartingGateway: 'Álggahuvvo ođđasit...',
    restartFailed: (detail: string) => `Gateway ođđasitálggahus ii lihkostuvvan${detail}`,
    enabledRestarting: 'Webhookat jođus; gateway álggahuvvo ođđasit...',
    all: '(buot)',
    deliverOnly: 'dušše sádde',
    createdTitle: 'Subscription ráhkaduvvon',
    createdSecretHint: 'Kopiere dieđu dál — dat čájehuvvo dušše oktii.',
    webhookUrl: 'Webhook-URL',
    secretOnce: 'Diehta (čájehuvvo oktii)',
    done: 'Deal',
    fieldName: 'Namma',
    fieldNamePlaceholder: 'omd. github-push',
    fieldDescription: 'Govvádus',
    fieldDescriptionPlaceholder: 'Mii dát webhook dahká (válljelaš)',
    fieldEvents: 'Dáhpáhusat',
    fieldEventsPlaceholder: 'kommaiguin sirrejuvvon, guđe guorus buot',
    fieldSkills: 'Máhtut',
    fieldSkillsPlaceholder: 'kommaiguin sirrejuvvon máhtonammat (válljelaš)',
    fieldDeliver: 'Sádde',
    fieldDeliverOnly: 'Sádde dušše hálbma',
    fieldPrompt: 'Promptta',
    fieldPromptPlaceholder: 'Rávvagat agendii go dát webhook čuohká (válljelaš)',
    nameRequired: 'Namma gáldo',
    create: 'Ráhkat',
    creating: 'Ráhkaduvvo...',
    created: 'Ráhkaduvvon',
    createFailed: (detail: string) => `Ii sáhttán ráhkadit: ${detail}`,
    copy: 'Kopiere',
    deliverOptions: {
      log: 'Logga',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-post',
      github_comment: 'GitHub-kommentára'
    }
  },
  profiles: {
    close: 'Gidde profiillaid',
    nameHint: 'Vuollegis bustávat, nummarat, hápmebáddit ja vuollejoat. Ferte álggahit bustávain dahje nummarain.',
    title: 'Profiillat',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Oza profiillaid...',
    loading: 'Lohkkojuvvo profiillat...',
    newProfile: 'Ođđa profiil',
    allProfiles: 'Buot profiillat',
    showAllProfiles: 'Čájet buot profiillaid',
    switchToProfile: name => `Molssut ${name}:ii`,
    manageProfiles: 'Heive profiillaid…',
    actionsFor: name => `Doaimmat ${name}:ii`,
    color: 'Ivvne…',
    colorFor: name => `Ivvne ${name}:ii`,
    setColor: color => `Bija ivnne ${color}`,
    autoColor: 'Automatiskt',
    noProfiles: 'Ii vel profiillaid.',
    selectPrompt: 'Vállje profiilla vai oainnát dan dieđuid.',
    refresh: 'Viežžá profiillaid',
    refreshing: 'Viežžá profiillaid',
    default: 'dábálaš',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'miljö',
    defaultBadge: 'Dábálaš',
    rename: 'Ođđa namma',
    renameMenu: 'Ođđa namma…',
    editSoul: 'Heive SOUL.md…',
    copySetup: 'Kopiere heivehusa',
    copying: 'Kopierejuvvo...',
    modelLabel: 'Modealla',
    skillsLabel: 'Máhtut',
    notSet: 'Ii bijahuvvon',
    soulDesc: 'System-promptta ja persovdnarávvagat mat leat biddjojuvvon dán profiilii.',
    soulOptional: 'válljelaš',
    soulPlaceholder: mode => `Dán profiili system-promptta / persovdna.
Guđe guorus, vai ${mode} dábálašárvu geavahuvvo.`,
    soulPlaceholderCloned: 'klonejuvvon',
    soulPlaceholderEmpty: 'guorus',
    unsavedChanges: 'Vurkehkeahttaš molssumat',
    loadingSoul: 'Lohkkojuvvo SOUL.md...',
    emptySoul: 'Guorus SOUL.md — álggat čállit persovnna...',
    saving: 'Vurkejuvvo...',
    saveSoul: 'Vurke SOUL.md',
    deleteTitle: 'Sihko profiilla?',
    deleteDescPrefix: 'Dát sihko ',
    deleteDescMid: ' ja váldá eret dan ',
    deleteDescSuffix: ' mappá. Dát ii sáhte máhcahuvvot.',
    deleting: 'Sihkojuvvo...',
    createDesc: 'Profiillat leat iešgárvosaš OpenAmer-birrasat: sierra konfigurerejupmi, máhtut ja SOUL.md.',
    nameLabel: 'Namma',
    cloneFrom: 'Klone das',
    cloneFromNone: 'Ii oktage (guorus)',
    cloneFromDesc: 'Kopiere konfigurerejumi, máhtuid ja SOUL.md válljejuvvon gáldoprofiilis.',
    cloneFromDefault: 'Klone dábálašprofiilis',
    cloneFromDefaultDesc: 'Kopiere konfigurerejumi, máhtuid ja SOUL.md du dábálašprofiilis.',
    invalidName: hint => `Hilggon namma. ${hint}`,
    nameRequired: 'Namma gáibiduvvo.',
    creating: 'Ráhkaduvvo...',
    createAction: 'Ráhkat profiilla',
    renameTitle: 'Ođđa namma profiilii',
    renameDescPrefix: 'Nammat ođđasit ođasmahta profiilmappá ja buot wrapper-skoviid ',
    renameDescSuffix: '.',
    newNameLabel: 'Ođđa namma',
    renaming: 'Nammat ođđasit...',
    created: 'Profiil ráhkaduvvon',
    renamed: 'Profiil nammatuvvon ođđasit',
    deleted: 'Profiil sihkojuvvon',
    setupCopied: 'Heivehankomanda kopierejuvvon',
    soulSaved: 'SOUL.md vurkejuvvon',
    failedLoad: 'Profiillat eai lohkkon',
    failedDelete: 'Ii sáhttán sihkkot profiilla',
    failedCopy: 'Klarte ikke å kopiere oppsettskommandoen',
    failedLoadSoul: 'Ii sáhttán lohkat SOUL.md',
    failedSaveSoul: 'Ii sáhttán vurket SOUL.md',
    failedCreate: 'Ii sáhttán ráhkadit profiilla',
    failedRename: 'Ii sáhttán nammat profiilla ođđasit'
  },
  statusStack: {
    agents: 'Agendtat',
    background: count => `${count} duogáš`,
    subagents: count => `${count} subagent ${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Doaimmat ${done}/${total}`,
    running: 'Jođus',
    stop: 'Bisse',
    dismiss: 'Gidde',
    exit: code => `olggos ${code}`,
    coding: {
      title: 'Bargoreivi',
      noBranch: 'Ii branch',
      detached: 'sierra',
      clean: 'Čielggas',
      changed: count => `${count} molssojuvvon`,
      ahead: count => `${count} ovddas`,
      behind: count => `${count} maŋŋá`,
      review: 'Dárkkisteapmi',
      close: 'Gidde',
      openChanges: 'Raba molssumat',
      openFile: 'Raba fiila',
      stage: 'Stáge',
      unstage: 'Váldde stágis',
      stageAll: 'Stáge buot',
      viewAsTree: 'Čájet muorran',
      viewAsList: 'Čájet listtun',
      revert: 'Máhca',
      revertAll: 'Máhca buot',
      revertConfirm: 'Hilggo dán fiilla molssumat ja máhca dan committed-stađđui? Dát ii sáhte máhcahuvvot.',
      revertAllConfirm: 'Hilggo buot molssumat ja máhca fiillaid committed-stađđui? Dát ii sáhte máhcahuvvot.',
      staged: 'Stágejuvvon',
      noChanges: 'Ii molssumat',
      notRepo: 'Ii git-repo',
      noDiff: 'Ii diffa čájehit',
      scopeUncommitted: 'Vurkehkeahttaš',
      scopeBranch: 'Gren',
      scopeLastTurn: 'Maŋimustá vuorru',
      commit: 'Čálihit',
      commitAndPush: 'Commit & push',
      commitPlaceholder: 'Sádne (⌘↵ commit:a várás)',
      generateCommitMessage: 'Ráhkat commit-sáni',
      stopGenerating: 'Bisse ráhkadeami',
      createPr: 'Ráhkat PR',
      openPr: 'Raba PR',
      ghMissing: 'Installe GitHub CLI (gh) ja čále sisa vai sáhtát rahpat PR:aid',
      agentShip: 'Jeara OpenAmer:is PR:aid rahpat',
      agentShipPrompt:
        'Dárkkis dálá molssumiid, commit daid čielggas conventional-commit-sániin, push brancha ja raba pull requesta.',
      newBranch: 'Ođđa branch',
      branchOffFrom: base => `Ođđa branch ${base}:s`,
      switchTo: branch => `Molssut ${branch}:ii`,
      switchFailed: branch => `Ii sáhttán molssut ${branch}:ii`,
      worktrees: 'Worktreat'
    }
  },
  updates: {
    stages: {
      idle: 'Ráhkaduvvo…',
      prepare: 'Ráhkaduvvo…',
      fetch: 'Viežžojuvvo…',
      pull: 'Measta geargan…',
      pydeps: 'Loahppojuvvo…',
      update: 'OpenAmer ođasmahttojuvvo…',
      rebuild: 'Desktoppa prográmma buildejuvvo ođđasit…',
      restart: 'OpenAmer álggahuvvo ođđasit…',
      done: 'Ođasmahttin geargan',
      manual: 'Ođasmahte du terminalas',
      guiSkew: 'Ođasmahte desktoppa prográmma',
      error: 'Ođasmahttin bisánan'
    },
    checking: 'Ođasmahttimiid ozaha…',
    checkFailedTitle: 'Ii sáhttán dárkkistit ođasmahttimiid',
    tryAgain: 'Geahččal ođđasit',
    notAvailableTitle: 'Ođasmahttin ii oažžumis',
    unsupportedMessage: 'Dát OpenAmer-veršuvdna ii sáhte ođasmahttit iežas prográmma siste.',
    connectionRetry: 'Dárkkis oktavuođa ja geahččal ođđasit.',
    latestBody: 'Don jođihat ođđaseamos veršuvnna.',
    latestBodyBackend: 'Backend jođiha ođđaseamos veršuvnna.',
    allSetTitle: 'Buot lea gárvvis',
    availableTitle: 'Ođđa ođasmahttin oažžumis',
    availableBody: 'Ođđa OpenAmer-veršuvdna lea gárvvis installerejuvvot.',
    availableTitleBackend: 'Backend-ođasmahttin oažžumis',
    availableBodyBackend: 'Ođđaseappos veršuvdna čadnon OpenAmer-backendas lea gárvvis installerejuvvot.',
    availableBodyNoChangelog:
      'Ođđaseappos veršuvdna lea gárvvis. Almmuhanmuittimat eai leat oažžumis dán installerenšlája várás.',
    updateNow: 'Ođasmahte dál',
    maybeLater: 'Maŋŋel',
    moreChanges: count => `+ ${count} lasse rievdat ${count === 1 ? '' : 's'} mielde.`,
    manualTitle: 'Ođasmahte du terminalas',
    manualBody:
      'Don installerejedje OpenAmer kommandolinnjás, nu ahte ođasmahttimat jođihuvvojit dohko maid. Liibme dán du terminalii:',
    manualPickedUp: 'OpenAmer váldá ođđa veršuvnna go boahtte hávi álggahat dan.',
    guiSkewTitle: 'Ođasmahte desktoppa prográmma',
    guiSkewBody:
      'Backend ođasmahttojuvvui, muhto dát desktoppa prográmmapakket ii molssojuvvon. Ođasmahte dahje installere OpenAmer desktoppa prográmma ođđasit (du AppImage / .deb / .rpm) vai dat heive.',
    copy: 'Kopiere',
    copied: 'Kopierejuvvon',
    done: 'Deal',
    applyingBody:
      'OpenAmer-ođasmahteaddji váldá stivrejumi iežas lásis ja rahpo OpenAmer automáhtalaččat go geargan. Ale raba OpenAmer ieš go dat ođasmahttojuvvo.',
    applyingBodyBackend:
      'Gáidnálaš backend bija ođasmahttima johtui ja álggahuvvo ođđasit. OpenAmer čatná ođđasit automáhtalaččat go dat boahtá ruovttoluotta.',
    applyingClose: 'Dát lási giddejuvvo go ođasmahttin jođiha, de OpenAmer rahpo iešalddis ođđasit.',
    errorTitle: 'Ođasmahttin ii geargan',
    errorBody: 'Ale huđe — mihkkege ii láhppon. Sáhtát geahččalit ođđasit dál.',
    notNow: 'Ii dál',
    applyStatus: {
      preparing: 'Backend ođasmahttojuvvo…',
      pulling: 'Backend ođasmahttojuvvo…',
      restarting: 'Backend álggahuvvo ođđasit vai viežžá ođasmahttima…',
      notAvailable: 'Ođasmahttin ii oažžumis dán backend:i.',
      failed: 'Backend-ođasmahttin ii lihkostuvvan.',
      noReturn: 'Backend ii boahtán ruovttoluotta. Ođasmahttin ii baicce geargan — dárkkis backend-hosta.'
    },
    appErrors: {
      updateLocked:
        'Ođasmahttin bisánan: eará OpenAmer-lási dahje openamer jođus leahkki terminal doallá dán installema rabas. Gidde dan ja geahččal ođđasit.',
      updateFailed: 'Ođasmahttin ii geargan. Ale huđe — mihkkege ii láhppon. Sáhtát geahččalit ođđasit dál.'
    }
  },
  modelPicker: {
    title: 'Molssut modealla',
    current: 'dalaš:',
    unknown: '(ii dieđus)',
    search: 'Sille fálaldagaid ja modeallaid...',
    noModels: 'Ii modeallaid gávdnon.',
    addProvider: 'Lasit fálaldaga',
    loadFailed: 'Ii sáhttán lohkat modeallaid',
    noAuthenticatedProviders: 'Ii duođaštuvvon fálaldagat.',
    pro: 'Professionála',
    proNeedsSubscription: 'Pro-modeallat dárbbašit máksojuvvon OpenAmer-subscriptiona.',
    free: 'Nuvttá',
    freeTier: 'Nuvttá dásse',
    priceTitle: 'Sisa- ja olggosgollu miljovnna tokena dahje',
    wasPrice: 'lei'
  },
  modelVisibility: {
    title: 'Modeallat',
    search: 'Oza modeallaid',
    noAuthenticatedProviders: 'Ii duođaštuvvon fálaldagat.',
    addProvider: 'Lasit fálaldaga…'
  },
  shell: {
    windowControls: 'Lásistivre',
    paneControls: 'Panelstivre',
    appControls: 'Prográmmastivre',
    modelMenu: {
      search: 'Oza modeallaid',
      noModels: 'Ii modeallaid gávdnon',
      editModels: 'Heive modeallaid…',
      refreshModels: 'Viežžá modeallaid',
      fast: 'Jođánis'
    },
    modelOptions: {
      noOptions: 'Ii válljemit dán modeallii',
      options: 'Válljemit',
      thinking: 'Jurddašeapmi',
      fast: 'Jođánis',
      effort: 'Váibmos',
      minimal: 'Minimála',
      low: 'Vuollegis',
      medium: 'Gaskadássi',
      high: 'Alla',
      xhigh: 'Erenoamáš alla',
      max: 'Máksimuma',
      ultra: 'Ultrá',
      updateFailed: 'Modeallaválljema ođasmahttin ii lihkostuvvan',
      fastFailed: 'Jođánis moda ođasmahttin ii lihkostuvvan'
    },
    gatewayMenu: {
      gateway: 'Gáhta',
      connected: 'Čadnojuvvon',
      connecting: 'Čatná',
      offline: 'Linnjámeahttun',
      inferenceReady: 'Inferens gárvvis',
      inferenceNotReady: 'Inferens ii gárvvis',
      checkingInference: 'Dárkkista inferenssa',
      disconnected: 'Čadnoheapmi ii leat',
      openSystem: 'Raba system-panela',
      connection: label => `Oktavuohta: ${label}`,
      recentActivity: 'Ođđaseamos doaibma',
      viewAllLogs: 'Geahča buot loggaid →',
      messagingPlatforms: 'Sáddemplatformmat'
    },
    approvalMode: {
      title: 'Doarvanmoda',
      ariaLabel: mode => `Doarvanmoda: ${mode}`,
      manual: 'Manuála',
      manualDescription: 'Jeara ovdal doaimmaid mat gáibidit doarvama',
      smart: 'Čeahpes',
      smartDescription: 'Dárkkista doaimmaid automáhtalaččat ja jeara go dárbbašuvvo',
      off: 'Ii jođus',
      offDescription: 'Jođit guđe doarvangáibádusaid'
    },
    statusbar: {
      unknown: 'ii dieđus',
      restart: 'álggahus ođđasit',
      update: 'ođasmahte',
      updateInProgress: 'Ođasmahttin jođus',
      commitsBehind: (count, branch) => `${count} commit ${count === 1 ? '' : 's'} ${branch} maŋŋá`,
      desktopVersion: version => `OpenAmer Skrivborda v${version}`,
      backendVersion: version => `Bakgirji v${version}`,
      clientLabel: version => `klient v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Gáidnálaš: ${host}`,
      connectionCloud: host => `Moln: ${host}`,
      connectionCloudTooltip: host => `Čadnojuvvon OpenAmer Cloud:ii ${host} · klikke vai stivre`,
      connectionSshTooltip: host => `Čadnojuvvon SSH:ain ${host} · klikke vai stivre`,
      connectionRemoteTooltip: host => `Čadnojuvvon gáidnálaš backend:ii ${host} · klikke vai stivre`,
      backendLabel: version => `bakgirji v${version}`,
      commit: sha => `čállin ${sha}`,
      branch: branch => `gren ${branch}`,
      closeCommandCenter: 'Gidde Kommandoguovddáža',
      openCommandCenter: 'Raba Kommandoguovddáža',
      showTerminal: 'Čájet terminala',
      hideTerminal: 'Čiega terminala',
      gateway: 'Gáhta',
      gatewayReady: 'gárvvis',
      gatewayNeedsSetup: 'dárbbaša heiveheami',
      gatewayChecking: 'dárkkista',
      gatewayConnecting: 'čatná',
      gatewayOffline: 'ođas',
      gatewayRestarting: 'álggahuvvo ođđasit…',
      gatewayTitle: 'OpenAmer inferensgateway stađđu',
      agents: 'Agendtat',
      closeAgents: 'Gidde agenttaid',
      openAgents: 'Raba agenttaid',
      subagents: count => `${count} subagent ${count === 1 ? '' : 's'}`,
      failed: count => `${count} ii lihkostuvvan`,
      running: count => `${count} jođus`,
      cron: 'Áiggeplána',
      openCron: 'Raba cron-doaimmaid',
      webhooks: 'Webhokkar',
      openWebhooks: 'Raba webhookaid',
      starmap: 'Muittugrámma',
      openStarmap: 'Raba muittugrámma',
      turnRunning: 'Jođus',
      currentTurnElapsed: 'Dalaš vuorru áigi',
      contextUsage: 'Konteavsttageavahus',
      contextUsagePanel: {
        categories: {
          conversation: 'Ságastallan',
          mcp: 'MCP',
          memory: 'Muitu',
          rules: 'Njuolggadusat',
          skills: 'Máhtut',
          subagent_definitions: 'Subagendameroštusat',
          system_prompt: 'System-promptta',
          tool_definitions: 'Neavttimeroštusat'
        },
        empty: 'Ii vel konteavstadieđuid',
        loading: 'Lohkkojuvvo juohkásan…',
        percentFull: percent => `${percent}% dievva`,
        title: 'Konteavsttageavahus',
        tokenSummary: (used, max) => `${used} / ${max} tokena`
      },
      openContextUsage: 'Raba konteavsttageavahusa juohkásan',
      session: 'Sešuvdna',
      runtimeSessionElapsed: 'Runtime-session áigi',
      yoloOn:
        'YOLO jođus — automáhtalaččat doarvo váralaš komandaid. Klikke vai bijat eret johtus. Shift-klikke molssut dan globálaččat.',
      yoloOff:
        'YOLO ii jođus — klikke vai automáhtalaččat doarvot váralaš komandaid. Shift-klikke molssut dan globálaččat.',
      modelNone: 'ii oktage',
      noModel: 'ii modealla',
      switchModel: 'Molssut modealla',
      openModelPicker: 'Raba modeallaválljema',
      modelPinned: 'don leat njuolggadan dan; ođđa ságastallamat geavahit dán Heivehusaid dábálašárvu sajis',
      modelTitle: (provider, model) => `Modealla · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Olgeš sivdebálgá',
    panelsAria: 'Olgeš sivdebálgá panelat',
    files: 'Fiilavuogádat',
    terminal: 'Terminála',
    noFolderSelected: 'Ii mappá válljejuvvon',
    changeCwdTitle: 'Molssut bargomappá',
    remotePickerTitle: 'Vállje gáidnálaš mappá',
    remotePickerDescription: 'Čájet mappáid čadnon backendas.',
    remotePickerSelect: 'Vállje mappá',
    folderTip: cwd => `${cwd} — klikke vai molssut mappá`,
    openFolder: 'Raba mappá',
    refreshTree: 'Viežžá muora',
    collapseAll: 'Oanehit buot mappáid',
    previewUnavailable: 'Ovdačájeheapmi ii oažžumis',
    couldNotPreview: path => `Ii sáhttán ovdačájehit ${path}`,
    noProjectTitle: 'Ii prošeakta',
    noProjectBody: 'Raba prošeakta vai geahččal dan fiillaid ja dárkkistit molssumiid.',
    noProjectOpen: 'Ii prošeakta rabas',
    noDiffs: 'Ii diffat',
    unreadableTitle: 'Ii lohkkon',
    unreadableBody: error => `Ii sáhttán lohkat dán mappá (${error}).`,
    emptyTitle: 'Guorus',
    emptyBody: 'Dát mappá lea guorus.',
    treeErrorTitle: 'Muorrameattáhus',
    treeErrorBody: 'Fiilamuora deaivvai meattáhusa dán mappá čájeheamis.',
    tryAgain: 'Geahččal ođđasit',
    loadingTree: 'Lohkkojuvvo fiilamuora',
    loadingFiles: 'Lohkkojuvvo fiillat',
    terminalHide: 'Čiega terminala',
    terminalsAria: 'Terminalat',
    terminalNew: 'Ođđa terminal',
    terminalCloseOthers: 'Gidde earát',
    terminalCloseAll: 'Gidde buot',
    addToChat: 'Lasit ságastallamii'
  },
  preview: {
    tab: 'Ovdačájeheapmi',
    closeTab: label => `Gidde ${label}`,
    closeOthers: 'Gidde earát',
    closeToRight: 'Gidde olgeš bealde',
    closeAll: 'Gidde buot',
    closePane: 'Gidde ovdačájehanpanela',
    loading: 'Lohkkojuvvo ovdačájeheapmi',
    unavailable: 'Ovdačájeheapmi ii oažžumis',
    opening: 'Rahpojuvvo...',
    hide: 'Čiega',
    openPreview: 'Raba ovdačájeheami',
    openInBrowser: 'Raba browseris',
    linkHint: '⌘/Ctrl-klikke ovdačájehanpanela várás',
    sourceLineTitle: 'Klikke vai válljet · shift-klikke vai viiddidit · guđe čállimii',
    source: 'GÁLDU',
    renderedPreview: 'OVDAČÁJEHEAPMI',
    diff: 'EROHUS',
    unknownSize: 'ii dieđus sturrodat',
    binaryTitle: 'Dát lea binnára fiila',
    binaryBody: label => `Ovdačájeheapmi ${label} sáhttá čájehit lohkkehahtta teavstta.`,
    largeTitle: 'Dát fiila lea stuoris',
    largeBody: (label, size) => `${label} lea ${size}. OpenAmer čájeha dušše vuosttaš 512 KB.`,
    previewAnyway: 'Ovdačájet goittotge',
    truncated: 'Čájeha vuosttaš 512 KB.',
    noInlineTitle: 'Ii siste ovdačájeheapmi',
    noInlineBody: mimeType => `${mimeType || 'This file type'} sáhttá ain čadnojuvvot konteavstan.`,
    edit: 'Heive',
    editing: 'Heivehuvvo',
    unsavedChanges: 'Vurkehkeahttaš molssumat',
    saveFailed: message => `Ii sáhttán vurket: ${message}`,
    diskChangedTitle: 'Fiila molssojuvvon diskas',
    diskChangedBody:
      'Dát fiila molssojuvvui go rahit dan. Buhtte dan du veršuvnnain, dahje hilggo du heivehusaid ja lohke ođđasit?',
    overwrite: 'Buhtte',
    discardReload: 'Hilggo ja lohke ođđasit',
    console: {
      deselect: 'Váldde válljema eret',
      select: 'Vállje elementa',
      copyFailed: 'Ii sáhttán kopieret konsoola olggosboađu',
      copyEntry: 'Kopiere dán elementa',
      sendEntry: 'Sádde dán elementa ságastallamii',
      messages: count => `${count} konsooladieđu`,
      resize: 'Rievdat ovdačájehankonsoola sturrodaga',
      title: 'Ovdačájehankonsoola',
      selected: count => `${count} válljejuvvon`,
      sendToChat: 'Sádde ságastallamii',
      copySelected: 'Kopiere válljejuvvon clipboard:ii',
      copyAll: 'Kopiere buot clipboard:ii',
      copy: 'Kopiere',
      clear: 'Čielga',
      empty: 'Ii vel konsooladieđuid.',
      promptHeader: 'Ovdačájehankonsoola:',
      sentTitle: 'Sáddejuvvon ságastallamii',
      sentMessage: count => `${count} loggaelementa ${count === 1 ? 'y' : 'ies'} lasihuvvon čállimii`
    },
    web: {
      appFailedToBoot: 'Ovdačájehanprográmma ii álgán',
      serverNotFound: 'Server ii gávdnon',
      failedToLoad: 'Ovdačájeheapmi ii lohkkon',
      tryAgain: 'Geahččal ođđasit',
      restarting: 'OpenAmer álggahuvvo ođđasit...',
      askRestart: 'Jeara OpenAmer:is servera álggahit ođđasit',
      lookingRestart: taskId => `OpenAmer ozaha ovdačájehanservera maid álggahit ođđasit (${taskId})`,
      restartingTitle: 'Ovdačájehanserver álggahuvvo ođđasit',
      restartingMessage: 'OpenAmer bargá duogážis. Čuovo ovdačájehankonsoola ovdáneami várás.',
      startRestartFailed: message => `Ii sáhttán álggahit servera ođđasit: ${message}`,
      restartFailed: 'Servera ođđasitálggahus ii lihkostuvvan',
      hideConsole: 'Čiega ovdačájehankonsoola',
      showConsole: 'Čájet ovdačájehankonsoola',
      hideDevTools: 'Čiega ovdačájehan-DevTools',
      openDevTools: 'Raba ovdačájehan-DevTools',
      finishedRestarting: message =>
        `OpenAmer geargan ovdačájehanservera álggahusas ođđasit${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Servera ođđasitálggahus ii lihkostuvvan: ${message}`,
      unknownError: 'meattáhus ii dieđus',
      restartedTitle: 'Ovdačájehanserver álggahuvvon ođđasit',
      reloadingNow: 'Ovdačájeheapmi lohkojuvvo dál ođđasit.',
      restartFailedTitle: 'Ovdačájeheami ođđasitálggahus ii lihkostuvvan',
      restartFailedMessage: 'OpenAmer ii sáhttán álggahit servera ođđasit.',
      stillWorking:
        'OpenAmer bargá ain, muhto ođđasitálggahusbođus ii leat vel boahtán. Serverkomanda sáhttá jođihit ovdanbealde.',
      workspaceReloading: 'Bargosadji molssojuvvui, ovdačájeheapmi lohkojuvvo ođđasit',
      fileChanged: url => `Fiila molssojuvvon, ovdačájeheapmi lohkojuvvo ođđasit: ${url}`,
      filesChanged: (count, url) => `${count} fiilamolssuma, ovdačájeheapmi lohkojuvvo ođđasit: ${url}`,
      watchFailed: message => `Ii sáhttán čuovvut ovdačájehanfiilla: ${message}`,
      moduleMimeDescription:
        'Moduulascriptat biddjojuvvojit olggos boasttu MIME-šlájan. Dát dábálaččat mearkkaša ahte stáhtalaš fiilaservera sádde Vite/React-prográmma, ii prošeavtta dev-servera.',
      loadFailedConsole: (code, message) => `Lohkan ii lihkostuvvan${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Ovdačájehansiidui ii ožžon oktavuođa.',
      openTarget: url => `Raba ${url}`,
      fallbackTitle: 'Ovdačájeheapmi'
    }
  },
  zones: {
    showHeader: 'Čájet bajilčála',
    hideHeader: 'Čiega bajilčála',
    minimize: 'Minimere',
    restore: 'Máhca',
    closeRunningTitle: 'Gidde jođus leahkki lihtu?',
    closeRunningBody:
      'Dát ságastallan bargá ain (dahje vuordá du čállima). Lihto giddejuvvo — session vurke ovdáneamis ja sáhttá rahpat ođđasit sivdebálgás.',
    closeRunningConfirm: 'Gidde lihtu',
    closeOthers: 'Gidde earát',
    closeToRight: 'Gidde olgeš bealde',
    closeAll: 'Gidde buot',
    newSessionTab: 'Ođđa session-lihttu',
    split: dir => `Juohke ${dir}`,
    move: dir => `Sirdde ${dir}`,
    dirUp: 'bajil',
    dirDown: 'vuolil',
    dirLeft: 'gurut',
    dirRight: 'olgeš',
    pluginDisabled: pluginId => `Plugin "${pluginId}" dulvehis`,
    pluginDisabledBody: 'Bija dan ođđasit johtui Heivehusat → Pluginat vai panel boahtá ruovttoluotta.',
    missingPane: paneId => `váilevaš panel: ${paneId}`,
    editTitle: 'Hábmet',
    editHint: 'Vállje hábme, dahje guđe paneliid zonaid gaskkas. Olgešklikke zona vai juohkit.',
    reset: 'Máhca',
    templates: 'Málleráid',
    custom: 'Iešgárvosaš',
    newGridLayout: 'Ođđa griddahápmi',
    saveCurrentAs: 'Vurke dalaš hábme mállerahkan',
    nameLayoutPlaceholder: 'Nammat dán hábme…',
    deletePreset: name => `Sihko ${name}`,
    zoneEditorTitle: 'Zonadoaimmaheaddji',
    editorHintPre: 'klikke vai juohkit · ',
    editorHintPost: ' molssut linnjá · guđe zonaid rastá vai čoahkkit · guđe oktasaš riekkis vai rievdat sturrodaga',
    templateColumns: 'Kolonnat',
    templateRows: 'Linnját',
    templateGrid: 'Gridda',
    templatePriority: 'Prioritehta',
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Čoahkkit ${count} zona`,
    customZoneName: count => `Iešgárvosaš ${count}-zona`,
    layoutNamePlaceholder: fallback => `Hábmenamma (${fallback})`,
    saveApply: 'Vurke ja bija',
    notExpressible: 'dát hápmi čadná (pinwheel) — ii sáhte čájehuvvot sisaš juohkásan dássái vel',
    zoneCount: count => `${count} zona`
  },
  assistant: {
    thread: {
      loadingSession: 'Lohkkojuvvo session',
      showEarlier: 'Čájet ovddit dieđuid',
      loadingResponse: 'OpenAmer lohká vástádusa',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Jurddaša',
      today: time => `Odne, ${time}`,
      yesterday: time => `Ikke, ${time}`,
      copy: 'Kopiere',
      refresh: 'Viežžá',
      moreActions: 'Eanet doaimmat',
      branchNewChat: 'Branch ođđa ságastallamis',
      dismissError: 'Gidde meattáhusa',
      readAloudFailed: 'Jienain lohkan ii lihkostuvvan',
      preparingAudio: 'Jietna ráhkaduvvo...',
      stopReading: 'Bisse lohkama',
      readAloud: 'Lohke jienain',
      editMessage: 'Heive sáni',
      expandMessage: 'Viiddit sáni',
      scrollToBottom: 'Guđe vuoláš',
      stop: 'Bisse',
      restorePrevious: 'Máhca ovddit checkpointa',
      restoreCheckpoint: 'Máhca checkpointa',
      restoreFromHere: 'Máhca checkpointa — jođit ođđasit dás',
      restoreTitle: 'Máhca dán checkpointii?',
      restoreBody: 'Buot dán promptta maŋŋel váldojuvvo eret ságastallamis, ja promptta jođiha ođđasit dás.',
      restoreConfirm: 'Máhca ja jođit ođđasit',
      restoreNext: 'Máhca boahtte checkpointa',
      goForward: 'Mana ovddos',
      sendEdited: 'Sádde heivehuvvon sáni',
      attachingFile: 'Čadnojuvvo…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer-gateway ii leat čadnon',
      sendFailed: 'Ii sáhttán sáddedit doarvanvástádusa',
      run: 'Jođit',
      command: 'Komanda',
      moreOptions: 'Eanet doarvanválljemit',
      allowSession: 'Lohpe dán sessionii',
      alwaysAllowMenu: 'Álo lohpe…',
      jumpToApproval: 'Doarvan gáibiduvvo',
      reject: 'Hilggo',
      alwaysTitle: 'Álo lohpe dán komanda?',
      alwaysDescription: pattern =>
        `Dát lasiha “${pattern}” -mállerá du bissovaš lohpelistui (~/.openamer/config.yaml). OpenAmer ii jeara šat dánlágan komandaid — ii dán sessionis ii boahttevaččain.`,
      alwaysAllow: 'Álo lohpe'
    },
    clarify: {
      notReady: 'Čilgenjearaldat ii leat vel gárvvis',
      gatewayDisconnected: 'OpenAmer-gateway ii leat čadnon',
      sendFailed: 'Ii sáhttán sáddedit čilgenvástádusa',
      loadingQuestion: 'Lohkkojuvvo jearaldat…',
      other: 'Eará (čále du vástádusa)',
      placeholder: 'Čále du vástádusa…',
      skip: 'Njuike',
      skipped: 'Njuikojuvvon',
      continueLabel: 'Joatkke',
      lateAnswer: (question, choice) => `Vástádus: "${question}" — mu vástádus: ${choice}`,
      lateAnswerTip: 'Ráhkat dán vástádusa lassejearaldatdieđun',
      lateAnswerHint: 'Dát promptta ii šat vuorda. Vállje válljema vai ráhkat dan lassejearaldatdieđun.'
    },
    tool: {
      code: 'Koda',
      copyCode: 'Kopiere koda',
      renderingImage: 'Govva ráhkaduvvo',
      copyOutput: 'Kopiere olggosboađu',
      copyCommand: 'Kopiere komanda',
      copyContent: 'Kopiere sisdoalu',
      copyUrl: 'Kopiere URL',
      copyResults: 'Kopiere bođusaid',
      copyQuery: 'Kopiere jearaldaga',
      copyFile: 'Kopiere fiilla',
      copyPath: 'Kopiere bálgá',
      outputAlt: 'Neavtti olggosboahti',
      rawResponse: 'Njuolga vástádus',
      copyActivity: 'Kopiere doaimma',
      recoveredOne: 'Máhcon ovtta ii lihkostuvvan mutu maŋŋá',
      recoveredMany: count => `Máhcon ${count} ii lihkostuvvan mutu maŋŋá`,
      failedOne: '1 muttu ii lihkostuvvan',
      failedMany: count => `${count} muttu ii lihkostuvvan`,
      statusRunning: 'Jođus',
      statusError: 'Meattáhus',
      statusRecovered: 'Máhcon',
      statusDone: 'Deal',
      actions: {
        read: 'Lohke',
        reading: 'Lohká',
        opened: 'Rahpojuvvon',
        opening: 'Rahpojuvvo',
        failedToOpen: 'Raba ii lihkostuvvan',
        searched: 'Ozahuvvon',
        searching: 'Ozaha',
        ran: 'Jođihuvvon',
        running: 'Jođus',
        ranCode: 'Koda jođihuvvon',
        runningCode: 'Skriptejuvvo'
      },
      prefixes: {
        browser: 'Browsar',
        web: 'Webb'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `${prefix.toLowerCase()} ${action.toLowerCase()} jođus`,
        runningTool: action => `${action.toLowerCase()} jođus`
      },
      titles: {
        browser_click: {
          done: 'Klikkejuvvon siiduelementa',
          pending: 'Klikkejuvvo siiduelementa',
          pendingAction: 'Klikkejuvvo'
        },
        browser_fill: {
          done: 'Deavddejuvvon formuleruoktu',
          pending: 'Deavddejuvvo formuleruoktu',
          pendingAction: 'Deavddejuvvo'
        },
        browser_navigate: {
          done: 'Rahpojuvvon siidu',
          pending: 'Rahpojuvvo siidu',
          pendingAction: 'Rahpojuvvo'
        },
        browser_snapshot: {
          done: 'Siiddu snapshot váldojuvvon',
          pending: 'Siiddu snapshot váldojuvvo',
          pendingAction: 'Váldojuvvo'
        },
        browser_take_screenshot: {
          done: 'Šearpma váldojuvvon',
          pending: 'Šearpma váldojuvvo',
          pendingAction: 'Váldojuvvo'
        },
        browser_type: {
          done: 'Čállojuvvon siidui',
          pending: 'Čállojuvvo siidui',
          pendingAction: 'Čállojuvvo'
        },
        clarify: {
          done: 'Jearaldat jearahuvvon',
          pending: 'Jearaldat jearahuvvo',
          pendingAction: 'Jearahuvvo'
        },
        cronjob: {
          done: 'Cron-doaimma',
          pending: 'Cron-bargobiid pláne',
          pendingAction: 'Pláne'
        },
        edit_file: {
          done: 'Doaimmahtii fiilla',
          pending: 'Doaimmaha fiilla',
          pendingAction: 'Doaimmaha'
        },
        execute_code: {
          done: 'Čađahii koda',
          pending: 'Skripte',
          pendingAction: 'Skripte'
        },
        image_generate: {
          done: 'Ráhkadii gova',
          pending: 'Ráhkada gova',
          pendingAction: 'Ráhkada'
        },
        list_files: {
          done: 'Liisttii fiillaid',
          pending: 'Liisttá fiillaid',
          pendingAction: 'Liisttá'
        },
        patch: {
          done: 'Patchii fiilla',
          pending: 'Patcha fiilla',
          pendingAction: 'Patcha'
        },
        read_file: {
          done: 'Lugai fiilla',
          pending: 'Lohká fiilla',
          pendingAction: 'Lohká'
        },
        search_files: {
          done: 'Ohcai fiillaid',
          pending: 'Ohcá fiillaid',
          pendingAction: 'Ohcá'
        },
        session_search_recall: {
          done: 'Ohcai sešuvdnahistorjjá',
          pending: 'Ohcá sešuvdnahistorjjá',
          pendingAction: 'Ohcá'
        },
        terminal: {
          done: 'Čađahii komándda',
          pending: 'Čađaha komándda',
          pendingAction: 'Čađaha'
        },
        todo: {
          done: 'Ođasmahtii bargobiid',
          pending: 'Ođasmahttá bargobiid',
          pendingAction: 'Ođasmahttá'
        },
        vision_analyze: {
          done: 'Dulkai gova',
          pending: 'Dulká gova',
          pendingAction: 'Dulká'
        },
        web_extract: {
          done: 'Lugai webbosiiddu',
          pending: 'Lohká webbosiiddu',
          pendingAction: 'Lohká'
        },
        web_search: {
          done: 'Ohcai webbas',
          pending: 'Ohcá webbas',
          pendingAction: 'Ohcá'
        },
        write_file: {
          done: 'Doaimmahtii fiilla',
          pending: 'Doaimmaha fiilla',
          pendingAction: 'Doaimmaha'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer-gateway ii leat čatnasan',
    sudoSendFailed: 'Ii sáhttán sáddet sudo-beassávuđđejeaddji',
    secretSendFailed: 'Ii sáhttán sáddet čihkkona',
    sudoTitle: 'Hálddahusa beassávuđđejeaddji',
    sudoDesc:
      'OpenAmer dárbbaša du sudo-beassávuđđejeaddji vai sáhttá čađahit geavahanvuođaid komándda. Dat sáddejuvvo dušše du bákkolaš agentii.',
    sudoPlaceholder: 'sudo-beassávuđđejeaddji',
    secretTitle: 'Čihkkon dárbbašuvvo',
    secretDesc: 'OpenAmer dárbbaša čađaheapmi-dieđuid vai joatká.',
    secretPlaceholder: 'čihkkonárvu'
  },
  desktop: {
    audioReadFailed: 'Ii sáhttán lohkat báddenjietnasis',
    sessionUnavailable: 'Sešuvdna ii leat oažžumis',
    createSessionFailed: 'Ii sáhttán ráhkadit ođđa sešuvnna',
    promptFailed: 'Jearaldat ii lihkostuvvan',
    providerCredentialRequired: 'Lasit doallogáhtu ovdalgo sáddet vuosttaš dieđáhusa.',
    emptySlashCommand: 'guoros slash-komándda',
    desktopCommands: 'Bákkolaš kománddat',
    skillCommandsAvailable: count => `${count} máhttokomándda oažžumis.`,
    warningLine: message => `váruhus: ${message}`,
    yoloArmed: 'YOLO čatnasan dán ságastallamii',
    yoloOff: 'YOLO jáddaduvvon',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} dán sešuvdnii`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Ii sáhttán molsut YOLO',
    profileStatus: current =>
      `Profiila: ${current}. Geavat /profile <name> dahje «Ođđa sešuvdna»-válljema vai álggat ságastallama eará profiillas.`,
    unknownProfile: 'Dovdameahtun profiila',
    noProfileNamed: (target, available) => `Ii leat profiila namain «${target}». Oažžumis: ${available}`,
    newChatsProfile: name => `Ođđa ságastallamat geavahit profiila ${name}.`,
    setProfileFailed: 'Profiila ásaiduvvon ii lihkostuvvan',
    sttDisabled: 'Hálbbuid-teavsttadikten lea jáddaduvvon heivehemiin.',
    stopFailed: 'Geasádeapmi ii lihkostuvvan',
    regenerateFailed: 'Ođđasatráhkadeapmi ii lihkostuvvan',
    editFailed: 'Doaimmaheapmi ii lihkostuvvan',
    resumeFailed: 'Joatkkeheapmi ii lihkostuvvan',
    resumeStrandedTitle: 'Ii sáhttán lohkat dán sešuvnna',
    resumeStrandedBody:
      'Oktavuohta dán sešuvdnii ii lihkostuvvan ja automáhtalaš geahččaleamit heitet. Dárkkis lea gateway jođus, ja geahččal ođđasit.',
    resumeRetry: 'Geahččal ođđasit',
    nothingToBranch: 'Ii leat mii juohkit',
    branchNeedsChat: 'Álggat dahje joatkke ságastallama ovdalgo juohkit.',
    sessionBusy: 'Sešuvdna lea bissus',
    branchStopCurrent: 'Geasádit dálá jorggáldaga ovdalgo juohkit dán ságastallama.',
    branchNoText: 'Dán dieđádusas ii leat teaksta mii juohkit.',
    branchTitle: n => `Skisse: Juohkin #${n}`,
    branchFailed: 'Juohkin ii lihkostuvvan',
    deleteFailed: 'Sihkkon ii lihkostuvvan',
    archived: 'Arkiiverejuvvon',
    archiveFailed: 'Arkiivereapmi ii lihkostuvvan',
    cwdChangeFailed: 'Bargokataloga molsaheapmi ii lihkostuvvan',
    cwdStagedTitle: 'Bargokatalogu lea vurkejuvvon',
    cwdStagedMessage: 'Álggat ođđasit bákkolaš backenda vai cwd-molsaheamit váldet sajádaga dán sešuvnnas.',
    modelSwitchFailed: 'Mállo molsaheapmi ii lihkostuvvan',
    sessionExported: 'Sešuvdna lea eksporterejuvvon',
    sessionExportFailed: 'Ii sáhttán eksporteret sešuvnna',
    imageSaved: 'Gova lea vurkejuvvon',
    downloadStarted: 'Viežžan álggii',
    restartToUseSaveImage: 'Álggat ođđasit OpenAmer Desktop vai geavahat Vurke gova.',
    restartToSaveImages: 'Álggat ođđasit OpenAmer Desktop vai vurket govaid',
    imageDownloadFailed: 'Gova viežžan ii lihkostuvvan',
    openImage: 'Rabas gova',
    downloadImage: 'Viečča gova',
    savingImage: 'Vurken gova',
    imagePreviewFailed: 'Gova ovdačájeheapmi ii lihkostuvvan',
    imageAttach: 'Čatna gova',
    imageWriteFailed: 'Ii sáhttán čállit gova disskii.',
    imageAttachFailed: 'Gova čatnan ii lihkostuvvan',
    attachImages: 'Čatna govaid',
    clipboard: 'clipboard',
    noClipboardImage: 'Ii gávdnon gova clipboarddas',
    clipboardPasteFailed: 'Clipboard-lidneheapmi ii lihkostuvvan',
    dropFiles: 'Lágit fiillaid',
    handoff: {
      pickPlatform: 'Vállje ollašuhttinbáikki',
      success: platform => `Sáddejuvvon ${platform}-ii. Sáhtát joatkit dáppe goas beare.`,
      systemNote: platform => `↻ Sáddejuvvon ${platform}-ii — sáhtát joatkit dáppe goas beare.`,
      failed: error => `Sáddejeapmi ii lihkostuvvan: ${error}`,
      timedOut: 'Áigi noggai go vuorddii gateway. Leago `openamer gateway` jođus?'
    }
  },
  errors: {
    genericFailure: 'Juoga ii lihkostuvvan',
    boundaryTitle: 'Juoga billai geavahanlakkis',
    boundaryDesc: 'Oaidnu oaččui vuorddameahttun meattáhusa. Du ságastallamat ja heivehemiid leat sihkkaris.',
    reloadWindow: 'Viečča lássa ođđasit',
    openLogs: 'Rabas loggaid'
  },
  ui: {
    search: {
      clear: 'Čielggat oheat'
    },
    pagination: {
      label: 'siidduheapmi',
      previous: 'Ovddit',
      previousAria: 'Mana ovddit siidui',
      next: 'Boahtte',
      nextAria: 'Mana boahtte siidui'
    },
    sidebar: {
      title: 'Siiduborda',
      description: 'Čájeha mobiila siiduborda.',
      toggle: 'Molsa siiduborda'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent leaš valmis.',
          'Mii boađat dáná beaivvái?',
          'Álgu mii davvi.',
          'Duid workplace, dálkku dálkku.',
          'Valmis ovttas vuohki.'
        ],
        bodies: [
          'Gaskat gaskat, liiduvit virhe, dahje oivá me nuvvat repo-han. Mannan luokta kodat, joavdan doabbiid ja doughan dutnu ship-at.',
          'Mártta dálkku duid svuohki. Mannan valjan doabbiid, selitan suunnallan ja gaskat riskoat.',
          'Liiduvit file-path, traceback, dahje dálkku idea. Mannan čáhe, suggestan dálkku stepid ja dálkku reversible.',
          'Searchat repo, editat fileid, runat testid, openat PR-id. Muital goal ja mannan handleat mechanical parts.',
          'Typeat task, question, dahje snippet. Mannan muistalan session, citean sources ja gaskat gaskat.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ mii hacking-at?',
          '*stretches* valmis kodaidat, nya',
          'mrrp! uusi session openat',
          'Seibi bajás, gazžat duhppon',
          'nyaaa~ OpenAmer raportere'
        ],
        bodies: [
          'pasteat file, pawat bug, dahje tossat repo. mannan pounceat failing testid ja leaveat clean diffs, nyan~',
          'describeat task. mannan patchat, testat, ja purrat duid PR. careful - mannan nipat unused imports!',
          'mannan goal ja mannan chaseat codebase-han. reads, edits, runs - all with a twitchy tail.',
          'pasteat error dahje plan. mannan debugat mii huntat: quietly, thoroughly, with the occasional zoomie.',
          'sayat word ja mannan luoktan fileid, runan testid, ja curl upan duid branch-han tidy commit-in.'
        ]
      },
      concise: {
        headlines: ['Valmis.', 'Oainnu input-han', 'Man.', 'Vuordimis', 'Duid vuohki'],
        bodies: [
          'Describeat task. Mannan doadan.',
          'Pasteat koda, errorid, dahje goal. Short answers, fast edits.',
          'Gaskat. Mannan luoktan fileid, runan testid, shipan patches. No filler.',
          'Ocit line lea enough. Mannan expandan dálkku.',
          'Command, question, dahje file path. Mannan handlean rest.'
        ]
      },
      creative: {
        headlines: [
          'Blank repo, waiting cursor',
          'Juovva gaskas, luhkkan kompilator',
          'Me boađat dálkku',
          'Uusi file, uusi possibilities',
          'Inspirasuvdna lea gaskas'
        ],
        bodies: [
          'Mii boađat? Pasteat idea, half-broken function, dahje dream. Mannan sketchan dálkku shape-in.',
          'Mannan spark - feature, refactor, wild prototype - ja mannan turnan dálkku koda-han.',
          'Describeat dálkku mii eai lean dálkku. Mannan pullan testid, fileid, ja API-id working draft-in.',
          'Bringat intent, eai spec. Me prototypeat fast, refineat later, ja rewriteat world-han margins-in.',
          'Muital mii chaseat. Mannan remixan examples, adaptan snippetid, ja leavean tidy commit.'
        ]
      },
      helpful: {
        headlines: [
          'Valmis ovttas vuohki',
          'Mii mannan doughan dáná beaivvái?',
          'Álgu me',
          'Muital mii don lea',
          'Hei, OpenAmer lea dáná'
        ],
        bodies: [
          'Gaskat mannan openan repo, runan testid, fixan bug, dahje draftan PR. Mannan walkan stepid vuohki.',
          'Pointat file-han, pasteat error, dahje describeat mii don boađat. Mannan takean dálkku.',
          'Try: reviewan diff, runan test suite, dahje explainan function. Gaskat mii don koda-han.',
          'Mannan editan fileid, runan commandid, searchan web-han, ja walkan tricky bugid. Describeat task.',
          'Shareat repo path dahje question. Mannan keepan replies clear ja linkan back fileid.'
        ]
      },
      hype: {
        headlines: [
          "LET'S GOOOO! VALMIS SHIP-AT!",
          'OPENAMER NEĐĐAS. OZAN JOAVKKU.',
          "Uusi session, infinite W's",
          'BÁRREIDU VALMISTI',
          'Valmis. Dovval valmis. Lián valmis.'
        ],
        bodies: [
          'Pasteat bug, repo, wild feature idea - MANNAN LOCKED IN. Clean diffs. Green tests. DÁLKKU.',
          'Dropat task ja oainnu mii cookan. Files read, tests run, PRs opened - me eai loseat dáná, friend.',
          "Bringat gnarliest bug. Mannan luoktan, patchan, testan, commitan mii life depends on it. LET'S GO.",
          'Describeat task. Mannan blitzan fileid, crushan failing testid, ja leavean commit mii SLAPS. Go go go.',
          'Tiny typo dahje huge refactor - eai matter. Mannan shipan clean koda dáná. Nameat task ja me WORK.'
        ]
      },
      kawaii: {
        headlines: [
          'hei! valán doarahallit! (^_^)',
          'openamer-chan lea dás! <3',
          'kooditemu svágu!! :3',
          'oainám duttá šuvvamu~',
          'valán ja buođan! (>.<)'
        ],
        bodies: [
          'liidit buga davi dätáidáid ja mun čistim dan čáppone. testit, diffit, PR-at -lašlaš dálkkas! *sparkle*',
          'muital man don ráđkát! mun ráhkistan refactorat, mánná-doahkkát ja mielleballeat repoat (>w<)',
          'liidit virhe, goal davi guovttas foldera. mun čistim dan mii lea álppá rátnu ja čáppone commit-viessu!',
          'okta rátnu gástas, čáppone árvvin! mun sáhan juohkat testit, korrigere dätáidáid ja árvvin repoa gáidnu dálá <3',
          'čáppa hei davi liidit stack trace! don nu ráttun rátnu, don nu rávvun repo. mii čistime dan svágu!'
        ]
      },
      noir: {
        headlines: [
          'Oáná repo, oáná rátnu rátnu-gáidnu',
          'Kursora ríhká. Mun ríhkán.',
          'OpenAmer. Kooda tutkistaja.',
          'Jahki-leahppi, rabba prompt',
          'Don nu ráttun rátnu'
        ],
        bodies: [
          'Muital man lea burtton. Mun luogán dätáidáid, tutkistan jalkat ja jättán diffá pöydás ráibmu sámi.',
          'Donne lea buga. Munne lea dálkkas ja terminal. Namma rátnu ja mun doahkkán dan dálá.',
          'Liidit stack trace, epäilyttá dätáidáid, alibi. Mun luogán rivvait ja dálán árvvin vuoigŋa.',
          'Juhka buga jättá jalkat. Ánnu mun repo ja jalkat - mun tutkistan, korrigeren ja čistim dätáidáid.',
          'Typo, segfault, burtton arkkitehtuura - árvvin dálkkas. Mun dálán čáppone testit.'
        ]
      },
      philosopher: {
        headlines: [
          'Koodit lea tutkistallan. Gásta.',
          'Ríhká kursora, rabba miela',
          'Álgo okta gástta gástta',
          'Árvvin kooda, dálá svágu',
          'Repo mii eai tutkistallan eai leat árvvin juohkat'
        ],
        bodies: [
          'Man problem lea duttá? Muital dan, ja mii tutkistame dan vuoigŋa, dan syyga ja dan rátnua.',
          'Juhka buga lea gástta gástta gástta. Juvvát duttá; mun luogán, árvvin ja dálán árvvin - ja patcha.',
          'Man don hállát ráhkistallit, davi humanist? Mun árvvin perustuivuin, editeren ja verifyjen testit.',
          'Muital man don hállát. Mun tutkistan dätáidáid, testit ja dokumentat, ja muitalan man mun vuoigŋa.',
          'Juvvát dätáidáid, puzzle davi principle. Mun tutkistan logiikka, proposejen muovvama ja justifyjen juhka edit.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Valán svágu repo-merre!',
          'OpenAmer ruovdi-ruovdi, arrr',
          'Man lea rátnu, kapteana?',
          'Ankkurat gáidnu, keyboard valán',
          'Yo ho! Oainám ordereit'
        ],
        bodies: [
          'Namma duttá - buga, feature, cursed test - ja mun hállán dan, matey. Diffit rátnu-árvvin.',
          'Oainám kartat (kooda) ja mun korrigeren hullan, juohkan cannonat (testit), hoistan čáppone PR.',
          'Liidit virhe davi plan, don scurvy dog. Mun navigeren stack trace ja dálán árvvin: green testit.',
          'Muital man X marks the spot. Mun luogán, editeren ja commiten crew-disipliina, arrr.',
          'Heaje mun buga, repo path davi wild idea. Mun tutkistan dokumentat ja dálán kooda mii árvvin.'
        ]
      },
      shakespeare: {
        headlines: [
          'Ráidnu, man rátnu don dálán?',
          'Hark! OpenAmer lea valán',
          'Man news lea duttá repositoryst?',
          'Stage lea valán, kursora ríhká',
          'Muital, ja mun doahkkán'
        ],
        bodies: [
          'Muital buga, dätáidáid, weary test, ja mun korrigeren dan scholar-gáidnu ja honest diff.',
          'Namma kooda mii vexeth thee. Mun luogán, revisejen ja renderen patch mii lea čáppone.',
          'Present thy stack trace davi dream. Mun traversejen dätáidáid, juohkan testit ja reporten plainest verse.',
          'Báhččat váldit, gohččat. Mii váldit branchid, dárbbaš bugid ja dárbbaš gohččat.',
          'A line of intent sufficeth. Mun luogán, editeren, commiten - ja jättán thy history unblemished.'
        ]
      },
      surfer: {
        headlines: [
          'Yo dude, man lea rátnu?',
          "Waves lookin' clean, valán koodit",
          'Heŋgen logi gohččumis',
          'Hui movttis veahkehit, viellja',
          "Tide's up, kursora ríhká"
        ],
        bodies: [
          'Drop a file, a bug, a gnarly stack trace - mun ridejen dan. Clean diffs, green tests, no wipeouts.',
          'Liidit repo path davi buga mii bumming you out. Mii paddlejen dálá, fixime dan, paddlejen mii. Easy.',
          'Muital vibe: feature, refactor, hotfix. Mun juohkan testit, shipen patch, ja keep it mellow, brah.',
          'Stuora boasttuvuohta? Unna čállinmeattáhus? Olles ođđasčállin? Dušše čujut. Mun giedahalan koda; don leat ráfis hui commitiguin.',
          'Namet barggu, ja mii álggat. Mun lohkan, rievdadan, testen ja guđán commita, mii lea sulidit go iđitpatrulja.'
        ]
      },
      teacher: {
        headlines: [
          'Oahppu lea álgán',
          'Maid mii oahppat odne?',
          'Geargan du bagadit dán čađa',
          'Bija munnje gažaldaga',
          'Mii álggat vuođđoasain'
        ],
        bodies: [
          'Jeara maid fal fiillas, doahpagis dahje meattáhusas. Mun čilgen manne, ii dušše divu, ja čájehan bargojuvvon ovdamearkka.',
          'Liibme koda dárkkistit, boasttuvuođa čielggadit dahje doahpaga čilget. Mun bagadan du lávki lávkkis.',
          'Juoge probléma. Mun juohken dan osiide, čilgen juohke oasi ja guđán du nu, ahte don máhtát čoavdit čuovvovažža ieš.',
          'Mii lohkat koda oktan, gávdnat vuođđosivvnu ja hukset mielalaš modela, maid don sáhtát geavahit boahtte hávi.',
          'Namet fáttá dahje liibme kodaoasi. Vuordde čilgehusaid, prosa-diagrammaid ja hárjehallanbágádusaid.'
        ]
      },
      technical: {
        headlines: [
          'Skálvi lea fállon. Vurdu čállaga.',
          'Agentasilkku oađđá',
          'Geargan sáddet',
          'Stdin lea rabas',
          'Reaidut álggahuvvon'
        ],
        bodies: [
          'Adde repo-bálgá, testa mii ii doaimma, dahje stack trace. Reaidut: fs, git, exec, search, patch, http.',
          'Sádde prompta vai reaidučuokkimat álggahuvvojit. Doarju máŋggafiilla rievdadusaid, testajođiheddjiid, git-doaimmaid ja web-viežžamiid.',
          'Čále doaimma. Mun plánen, gohččon reaiduid, dárkkistan bohtosa. Loggat bohtet njuolgut; diffat addojuvvojit ovdal heakka.',
          'Doarju luonddudagi čállaga dahje struktuvrralaš gohččumiid. Dábálaš proseassa: lohkat -> plánen -> patch -> test -> raport.',
          'fiilasissteema, terminala, git, neahttasearvi, ohcan. Čilge rievdadusa; mun adden diffaid ja testabohtosa.'
        ]
      },
      uwu: {
        headlines: [
          'uwu geargan veahkket!',
          'OpenAmer-san guldala',
          '*nuidnat gárvviat*',
          'čistinapmet gobbá!',
          'ođđas dárkkadus!'
        ],
        bodies: [
          'liid gárvvi heahkat dahje gárvvi~ luoge, čistte ja dárkka, mii jättán nuidnat jalkat diff-as owo',
          'muital man don hállat, eai lea gáidna liittu~ dálá čáistat ja gálssu refactor-at, nyuu~',
          'deatnu virhe-viidnu dárkkadus! ájádan syyvvi, čistten ja jättán lihku test-sarja owo',
          'anná mii repo-márkan dahje virhe ja mii čistten dan uwu. gárvvi kodaid, áihtas duttá~',
          'mii sádan juohkat testit, muokat gárvviid ja geahččat PR-at. dálá muital, čuovga uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Man muoktuut mii beaivvi?',
        'Man don ájádat?',
        'Man OpenAmerle geahččat?',
        'Mii mii alibmuit?',
        'Mii dárbbaša fuomášumi?'
      ],
      bodies: [
        'Sádde meattáhusa, oksa, plána dahje roavvas jurdaga. Geahčan repo ja dagan das čuovvovaš konkrehta lávkki.',
        'Bisut koda, jearaldaga dahje čadnon osa. Logan birrasa ovdal go rievdadan.',
        'Sádde barggu, boasttu bálgá dahje beallehápma plána. Veahkehan das dahkat doaimma.',
        'Bisut váttisvuođa, mihtu dahje fiilla. Geahčan vuos ja dagan čuovvovaš lávkki konkrehta.',
        'Sádde konteavstta mii dus lea. Veahkehan dan ordnet plánan dahje čoavddusin.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} vuohki lea alde. Maid galget bargat?',
        'Maid ${label} OpenAmer dárbbaša oaidnit?',
        '${label} vuohki lea gárvvis.',
        'Maid galgá ${label} OpenAmer čoavdit?',
        'Gos galget álgit?'
      ],
      bodies: [
        'Sádde barggu, fiilla dahje roavvas jurdaga. Geavahan du heivehuvvon jiena ja biddjan barggu dán repo vuođđui.',
        'Buađe konteksta dahje čadnon oasi. Heivehuvon du heivehuvvon persovnnalašvuhtii.',
        'Sádde problema, fiilla dahje idea. Čuovvun du heivehuvvon persovnnalašvuođa.',
        'Bija barggu dása. Mun bisuhit barggu repo:s.',
        'Addi munnje konteksta, de vásádan ${label} mohkis.'
      ]
    }
  },
  menu: {
    file: 'Fiila',
    view: 'Čájeheapmi',
    agent: 'Agentta',
    help: 'Veahkki',
    newSession: 'Ođđa sessio',
    settings: 'Heivehusat',
    sidebar: 'Siidubár',
    fileBrowser: 'Fiilablađđe',
    layoutEditor: 'Hápmedoaimmaheaddji',
    skills: 'Máhtut',
    cron: 'Áigestuvvon barggut',
    profiles: 'Profiillat',
    agents: 'Agentat',
    artifacts: 'Artifáktat',
    keybinds: 'Boallobeavde oanehisčuovggat',
    about: 'OpenAmer birra',
    search: 'Oza',
    language: 'Giella',
    theme: 'Tema',
    themeLight: 'Čuovgat',
    themeDark: 'Seavdnjat',
    themeSystem: 'Systeema'
  }
})
