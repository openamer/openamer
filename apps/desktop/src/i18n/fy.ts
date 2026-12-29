import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// fy — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const fy = defineLocale({
  settings: {
    appearance: {
      pet: {
        intro:
          "Adoptearje in animearre petdex-maskotte dy't boppe de app sweeft en reagearret op wat OpenAmer docht — rint wylst ark útfierd wurde, fiert feest by súkses, pruilet by flaters.",
        restartHint:
          "Húsdieren hawwe in flugge werstart nedich — de aktive app is startearre foardat dizze funksje tafoege waard. Slút OpenAmer ôf en iepenje it op 'e nij, kom dan hjir werom.",
        on: 'Oan',
        off: 'Ut',
        scaleTitle: 'Grutte',
        scaleDesc: 'Feroarje de grutte fan de swevende maskotte. Jildt daliks oeral.',
        roamTitle: 'Swalkje',
        roamDesc: 'Lit it húsdier sels troch it finster swalkje as it idel is.',
        chooseTitle: 'Kies in húsdier',
        chooseDesc: 'As jo ien kieze, wurdt it ynstallearre (as nedich) en aktyf makke.',
        searchPlaceholder: 'Sykje húsdieren…',
        unreachable: "Koe de petdex-gallery net berikke. Kontrolearje jo ferbining en iepenje dizze side op 'e nij.",
        installedTag: 'ynstallearre',
        generatedTag: 'Generearre',
        deleteBody: 'Dit ferwideret it húsdier permanint — it kin net opnij ynstallearre wurde.',
        deleteConfirm: 'Ferwiderje',
        renameTitle: 'Húsdier werneame',
        renamePlaceholder: 'Namme foar jo húsdier',
        renameSave: 'Bewarje',
        noneAvailable: 'Gjin húsdieren beskikber om no oan te setten.',
        turnOnFailed: 'Koe it húsdier net oansette.',
        turnOffFailed: 'Koe it húsdier net útsette.',
        title: 'Huisdier',
        noMatch: query => `Gjinne huisdieren komme oerïnens mei "${query}".`,
        countCapped: (cap, total) => `Toant ${cap} fan ${total} — typ om it te ferfine.`,
        count: n => `${n} húsdier${n === 1 ? '' : 's'}.`,
        uninstall: name => `Deïnstallear ${name}`,
        delete: name => `Ferwite ${name}`,
        deleteTitle: name => `${name} ferwite?`,
        rename: name => `Hernoem ${name}`,
        exportPet: name => `Eksportearje ${name}`,
        adoptFailed: slug => `Koude net adopteren ${slug}`,
        uninstallFailed: slug => `Koude ${slug} net deïnstallearje`,
        renameFailed: slug => `Koude ${slug} net hernoemje`,
        exportFailed: slug => `Koude ${slug} net eksportearje`
      },
      title: 'Uterlik',
      intro:
        'Dit binne skermfoarwinningen allinne foar desktop. Modus controls de ljochtsterkte; tema controls de aksentpalet en de stylering fan it chatoppervlak.',
      colorMode: 'Kleurmodus',
      colorModeDesc: 'Kies in fixe modus of lit OpenAmer jo systeemynstelling folgje.',
      toolViewTitle: 'Werktûgsoproepwerf',
      toolViewDesc: 'Produkt verbergt de ruwe gegevens fan werktûgen; Technysk toont de folsledige yn- en útvoer.',
      uiScaleTitle: 'UI-skaal',
      translucencyTitle: 'Finstertransparansje',
      translucencyDesc: 'Sjoch dyn desktop troch it hiele finster. Allinne macOS en Windows.',
      backdropTitle: 'Chatachtergrond',
      backdropDesc: 'It bytsels byld fan de statue achter it gesprek.',
      embedsTitle: 'Ynline ynbedrûnen',
      embedsDesc:
        'Rike foarbeskeningen komme fan treddepartijwebsites (YouTube, X, …). Freeg toont in替 oant jo elke ien tastean; Altyd laadt se automatysk; Uit houdt de links ienfâldich.',
      embedsAsk: 'Freeg',
      embedsAlways: 'Altyd',
      embedsOff: 'Uit',
      product: 'Produkt',
      productDesc: 'Brûkfreundlike aktiviteit fan werktûgen mei koarte gearfettings.',
      technical: 'Technysk',
      technicalDesc: 'Bevat de ruwe argumente en resultaten fan werktûgen en technyske details.',
      themeTitle: 'Tema',
      themeDesc: 'Allinne desktoppaletten. De selektearre modus sil dêr op wurde taplein.',
      installTitle: 'Fan VS Code ynstallear',
      installDesc:
        'Plak in Marketplace-útwijding-ID (byg. dracula-theme.theme-dracula) om it kleurtema yn in desktoppalet om te setten.',
      installButton: 'Ynstallear',
      installing: 'Ynstallearst…',
      installError: 'Dat tema koe net ynstalleare wurde.',
      removeTheme: 'Tema ferwiderje',
      uiScaleDesc: (percent: number) =>
        `Skaalje tekst en kontroles yn de hiele app. Cmd/Ctrl mei +, - en 0 wurket ek. Húdeds: ${percent}%.`,
      embedsReset: (count: number) => `Weromsette ${count} tastien ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Beware foar it ${profile} profyl — elk profyl behellet syn eigen tema.`,
      installPlaceholder: 'útjouwer.útwreiding',
      installed: name => `Ynstalleare “${name}”.`,
      importedBadge: 'Importearre',
      themeDescriptions: {
        cyberpunk: 'Neongrien op swart — matrixterminal',
        ember: 'Waarm karmozijn en brûns — smederijsfibes',
        midnight: 'Djip blauwefiolet mei koele aksinten',
        mono: 'Skoan griisskaal — minimaal en fokusearre',
        openamer: 'Glazen neutrale kleuren mei OpenAmer-blauwe aksints',
        'openamer-2026': 'Neutrale grizen, bytsels swart, pill-samesteller — de standaard fan 2026',
        slate: 'Koe slateblauw — tema foar ûntwikkelders mei fokus',
        'openamer-2027': 'Papiercanvas yn lagen, obsidiaan donker, ien blau sinjaal — de standert fan 2027'
      },
      themeSearchPlaceholder: 'Sykje jo themes of de VS Code Marketplace…',
      themeMarketplaceTag: 'Fan de VS Code Marketplace'
    },
    about: {
      versionUnavailable: 'Ferzje net beskikber',
      updates: 'Fernijingen',
      checkNow: 'No kontrolearje',
      checking: 'Kontrolearje…',
      seeWhatsNew: 'Sjoch wat nij is',
      updateNow: 'No fernije',
      releaseNotes: 'Utjefteopmerkingen',
      onLatest: 'Jo hawwe de nijste ferzje.',
      installing: 'Der wurdt op dit stuit in fernijing ynstallearre.',
      cantUpdate: 'Dizze ferzje kin himsels net fernije fanút de app.',
      cantReach: 'Wy koene de fernijingsserver net berikke.',
      tapCheck: 'Klik op "No kontrolearje" om nei fernijingen te sykjen.',
      justNowSuffix: '· krekt no',
      automaticUpdates: 'Automatyske fernijingen',
      automaticUpdatesDesc:
        "OpenAmer kontrolearret op de eftergrûn automatysk op fernijingen en lit jo witte wannear't ien klear is.",
      never: 'nea',
      justNow: 'krekt no',
      heading: 'OpenAmer Deskûntsje',
      version: value => `Ferzje ${value}`,
      updateReady: count => `In nije fernijing is klear (${count} feroaring${count === 1 ? '' : 's'} ynbegrepen).`,
      lastChecked: age => `Lest kontroleare ${age}`,
      branchCommit: (branch, commit) => `Tak ${branch} · Commit ${commit}`,
      minAgo: count => `${count} min lyn`,
      hoursAgo: count => `${count} oeren lyn`,
      daysAgo: count => `${count} dagen lyn`
    },
    config: {
      none: 'Geen',
      noneParen: '(neen)',
      builtinOnly: 'Allinnich yngear',
      notSet: 'Net sett',
      commaSeparated: 'Komma-splinte wearde',
      loading: "It loadt 't OpenAmer konfigurasje...",
      emptyTitle: 'Negean om te settjen',
      emptyDesc: 'Dy sektor hat gjin instellingskambear.',
      failedLoad: 'Instellingen misloaded',
      autosaveFailed: 'Autosave mislukt',
      imported: 'Konfigurasje importearre',
      invalidJson: 'Ongeldig konfigurasje JSON',
      keepAwakeTitle: 'Hâld de fjoerkryker op',
      keepAwakeDesc:
        'Stoppje mei dy enjûne fjoerkryker soargenske lang of ûnderskjûne rjoiningen kinne gjin gong. De lâste kinne noch dimme.'
    },
    credentials: {
      pasteKey: 'Kopiearje key',
      optional: 'Opsjonele',
      enterValueFirst: 'Ynsette in weardeearst.',
      couldNotSave: 'Krediet kinne net save.',
      remove: 'Wisje',
      getKey: 'Kry in key',
      saving: 'Save',
      pasteLabelKey: label => `Plakke ${label} kaai`
    },
    envActions: {
      credentialActions: 'Kredietaktiwiteiten',
      manageInKeys: 'Behearen yn API Keys',
      hideValue: 'Stekke wearde yn',
      revealValue: 'Litse wearde',
      replace: 'Oerskille',
      set: 'Sette',
      clear: 'Tichtje',
      actionsFor: label => `Aksjes foar ${label}`,
      docs: 'Dokumintaasje'
    },
    gateway: {
      loading: 'It loadt gateway-settings...',
      unavailableTitle: 'Gateway-settings ûntbunke',
      unavailableDesc: 'De fjoerkryker-IPC-brâke kinne gjin gateway-settings ynhâlden.',
      title: 'Gateway-koppling',
      envOverride: 'env-oerskille',
      intro:
        "OpenAmer Deskûntsje start syn eigen lokaal gateway yn 'e standert. Brûk in remote gateway as jo in remote gateway wolle brûke om 't app te behearen op in oare fjoerkryker of achter in treedskjin proxy. Pick in profielne bûten om der in eigen remote host foar te stellen.",
      appliesTo: 'Toerekent oan',
      allProfiles: 'Alle profielen',
      defaultConnection: "Standertkoppling foar elk profiel dy't gjin oerskille fan syn eigen har.",
      envOverrideTitle: 'Omsettingen binne behearen yn dizze fjoerkrykersessysje.',
      probing: 'Kontrolearje hoe dizze gateway autentisearret…',
      probeError:
        'Kin dizze gateway noch net berikke. Kontrolearje de URL — de autentisatiemetoade sichtbaar wurde fans jo antwurd.',
      signedIn: 'Oanmelde',
      signIn: 'Oanmelde',
      signOut: 'Ofmelde',
      authTitle: 'Autentisatie',
      authSignedInPassword:
        'Dizze gateway brûkt in brûkersnamme en wachtwurd. Jo binst oanmeld; de sesje wurdt automatysk ferniûw.',
      authSignedInOauth: 'Dizze gateway brûkt OAuth. Jo binst oanmeld; de sesje wurdt automatysk ferniûw.',
      authNeedsPassword:
        'Dizze gateway brûkt in brûkersnamme en wachtwurd. Meld jo oan om dizze desktopapp te autorisearjen.',
      tokenTitle: 'Sesjetoken',
      tokenDesc:
        'It dashboardsesjetoken dat brûkt wurdt foar REST- en WebSocket-tongong. Lit leeg om it bewarre token te behouden.',
      savedToken: 'bewarre',
      pasteSessionToken: 'Plak sesjetoken',
      testRemote: 'Remote testen',
      saveForRestart: 'Bewar foar de volgende herstart',
      saveAndReconnect: 'Bewar en ferbine',
      diagnostics: 'Diagnostyk',
      diagnosticsDesc: 'desktop.log toonje yn jo bestânbeheerder — handich wannear de gateway net start.',
      openLogs: 'Logs iepen',
      incompleteTitle: 'Remote gateway is net folledich',
      incompleteSignIn: 'Foer in remote URL en meld jo oan foar jo oer te skakelen nei remote.',
      incompleteToken: 'Foer in remote URL en sesjetoken foar jo oer te skakelen nei remote.',
      incompleteSignInTest: 'Foer in remote URL en meld jo oan foar jo te testen.',
      incompleteTokenTest: 'Foer in remote URL en sesjetoken foar jo te testen.',
      enterUrlFirst: 'Foer earst in remote URL yn.',
      restartingTitle: 'Gatewayferbinding wurdt herstart',
      savedTitle: 'Gatewayynstellingen bewarre',
      restartingMessage: 'OpenAmer Desktop sil opnij ferbine mei de bewarre ynstellingen — de shell bliuwt iepen.',
      savedMessage: 'Bewar foar de volgende herstart.',
      reachableTitle: 'Remote gateway is berikbaar',
      signedOutTitle: 'Ofmeld',
      signedOutMessage: 'Sesje fan de remote gateway wis.',
      failedLoad: 'Gatewayynstellingen koe net la wurde',
      signInFailed: 'Oanmelden mislukt',
      signOutFailed: 'Ofmelden mislukt',
      testFailed: 'Testen fan de remote gateway mislukt',
      applyFailed: 'Gatewayynstellingen koe net tapasse wurde',
      saveFailed: 'Gatewayynstellingen koe net bewarre wurde',
      sshTitle: 'Ferbine via SSH',
      sshDesc:
        'OpenAmer wurdt op de remote host oer SSH lanseard en tunnelet nei dizze app — gjin needs te starten of sels te eksposearjen. Requires wurkende sleutelgebase SSH-t gong ta de host.',
      sshTrustHint: 'De earste toandiene gasthsleutel is betrouw en fêstset; latere wizigingen wurde blokkeard.',
      sshHostTitle: 'Gasth',
      sshHostDesc: 'brûker@gasth, of in Gasth-alias út ~/.ssh/config.',
      sshHostPick: 'Selectear in gasth…',
      sshHostPickTitle: 'Gasth',
      sshHostPickDesc: 'In Gasth-alias út ~/.ssh/config, of Eigen om yn te typen.',
      sshHostCustom: 'Eigen (handmatich yntypen)…',
      sshUserTitle: 'Brûker',
      sshUserDesc: 'Leeg = ~/.ssh/config of jo hjoedige brûker.',
      sshUserPlaceholder: 'út ~/.ssh/config',
      sshPortTitle: 'Poart',
      sshPortDesc: 'Leeg = 22 of de poart yn ~/.ssh/config.',
      sshKeyTitle: 'Identifikasjefile',
      sshKeyDesc: 'Privesleutelpad. Leeg = ssh-agent of ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer-pad (optioneel)',
      sshOpenAmerPathDesc: 'Folsleden pad nei de remote openamer-binary. Leeg = automatysk detektearje.',
      sshOpenAmerPathPlaceholder: 'automatysk detektearje',
      sshTestConnection: 'SSH testen',
      sshConnect: 'Ferbine',
      sshButtonsHint: 'Bewarking wurde by de folgjende start fan wurk. Ferbine ferbineit no wer.',
      sshIncompleteHost: 'Typ in SSH-gasht foar it ferbinen.',
      sshErrUnreachable: 'Kin dat gasht net oer SSH berikke. Kontrolear it gasth, de poart en jo netwerk.',
      sshErrAuth:
        'SSH-autentikaasje miskien. Laad jo sleutel yn de ssh-agent (ssh-add) of stel in IdentityFile yn ~/.ssh/config — OpenAmer rint ssh net-interaktivt.',
      sshErrHostKey:
        'De gasthsleutel is WIZIGE sûnt jo foar it lástst ferbine hawwe. Kontrolear dat dit ferwachte is en rân dan ssh-keygen -R <host> en ferbine opnij.',
      sshErrNotInstalled:
        'OpenAmer is net ynstalld op it remote gasth. Ynstallear it dizze (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) of stel it OpenAmer-pad yn.',
      sshErrPlatform:
        'Net stienen ynienen fanskellige remote platfoarm. De SSH-modus fan OpenAmer Desktop stiet Linux-, macOS- en Windows-gasthen yn.',
      sshErrTimeout: 'De SSH-ferbine tiet út. It gasht is mooglik net berikbaar of yn sliepm.',
      sshErrUpdateRequired: 'Actualisearje OpenAmer op it remote gasht foar it mei Desktop SSH te ferbinen.',
      sshErrUnknown: 'SSH-ferbine miskien.',
      profileConnection: profile =>
        `Ferbining allinnich brûkt as “${profile}” it aktive profyl is. Kizze 'Brûk standert gateway' om it oerskriiven te ferwijen.`,
      envOverrideDesc:
        'Set OPENAMER_DESKTOP_REMOTE_URL en OPENAMER_DESKTOP_REMOTE_TOKEN út om de bewaarde ynstelling hjirûnder te brûken.',
      modeTitle: 'Ferbinningsmodus',
      localTitle: 'Lokale gateway',
      localDesc: 'Start in prive OpenAmer backend op localhost. Dit is de standert en wurket offline.',
      inheritTitle: 'Brûk standert gateway',
      inheritDesc: 'Ferwider de oerryks fan dit profiel en brûk de standertferbining.',
      remoteTitle: 'Fjergateway',
      remoteDesc: 'Ferbine dizze desktop-shell mei in remote OpenAmer-backend.',
      remoteAuthHint:
        'Hosted gateways brûke OAuth of in brûkersnamme en wachtwurd; selshoste kinne in sesjetoken brûke.',
      cloudTitle: 'OpenAmer Wolk',
      cloudDesc: "Meld jo ien kear oan by OpenAmer Cloud en kies út 'e aginten op jo akkount — gjin URL om te plakken.",
      cloudSignInTitle: 'OpenAmer Wolk',
      cloudSignIn: 'Meld jo oan by OpenAmer Cloud',
      cloudSignedIn: 'Oanmeld by OpenAmer Cloud',
      cloudNeedsSignIn: 'Meld jo oan by OpenAmer Cloud om de aginten op jo akkount te ûntdekken.',
      cloudSignedInDesc: 'Jo binne oanmeld. Kies hjirûnder in agint; de sesje fernijt automatysk.',
      cloudAgentsTitle: 'Jo aginten',
      cloudOrgPickerTitle: 'Kies in organisaasje',
      cloudOrgSelect: 'Selektearje',
      cloudOrgChange: 'Feroarje organisaasje',
      cloudOrgRole: role => `Rol: ${role}`,
      cloudLoadingAgents: 'Dyn aginten lade…',
      cloudNoAgents: {
        before: 'Gjin aginten fûn op dit akkount. Meitsje ien oan yn de ',
        linkText: 'OpenAmer-portaal',
        after: ', ferfarskje dan.'
      },
      cloudRefresh: 'Ferfarskje',
      cloudConnect: 'Ferbine',
      cloudConnecting: 'Ferbine…',
      cloudDiscoverFailed: 'Koe dyn OpenAmer Cloud-aginten net lade',
      cloudConnectFailed: 'Koe net ferbine mei dy agint',
      cloudSignInFailed: 'Oanmelden by OpenAmer Cloud mislearre',
      cloudSignedOutTitle: 'Útlogge fan OpenAmer Cloud',
      cloudSignedOutMessage: 'OpenAmer Cloud-sesje wiske.',
      cloudConnectedTitle: 'Ferbûn',
      cloudConnectedPill: 'Ferbûn',
      cloudConnectedTo: name => `Ferbûn mei ${name}.`,
      cloudAgentProvisioning: 'Tariedt…',
      cloudStatusLabel: status => `Status: ${status}`,
      remoteUrlTitle: 'URL op ôfstân',
      remoteUrlDesc:
        'Basis-URL foar de backend fan it dashboard op ôfstân. Paadfoarheaksels wurde stipe, bygelyks /openamer.',
      signInWith: provider => `Oanmelde mei ${provider}`,
      authNeedsOauth: provider =>
        `Dizze gateway brûkt OAuth. Meld oan mei ${provider} om dizze desktop-app te autorisearjen.`,
      existingToken: value => `Besteand token ${value}`,
      connectedTo: (baseUrl, version) => `Ferbûn mei ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Berikber: ${host} (${platform}) — OpenAmer fûn`
    },
    providers: {
      collapse: 'Ynslûten',
      connectAnother: 'Bûn inienen in in oare provider',
      otherProviders: 'Oare providers',
      disconnect: 'Ferbine brekje',
      disconnectInTerminal: 'Ferbine brekje (rint de wjerfmakcommand yn de terminal út)',
      removedTitle: 'Account ferwylderd',
      noProviderKeys: 'Der binne gjin API-kaaien fan providers available.',
      searchKeys: 'Providers sykje…',
      noKeysMatch: 'Gjin providers passen by jo sykterm.',
      localEndpoint: {
        title: 'Lokaal / eigen endpoint',
        description: 'Wys OpenAmer op elke OpenAI-kompatibele endpoint (Zyphra, vLLM, llama.cpp, Ollama, etc.).'
      },
      loading: 'Providers binne yn laden…',
      connectAccount: 'Ferbine in akkount',
      haveApiKey: 'Hast in API-kaai ynstee?',
      intro:
        'Meld dy oan mei in abonnemint — gjin API-kaai om te kopiearjen. OpenAmer fersoarget de browseroanmelding foar dy, hjir yn de app.',
      connected: 'Ferbûn',
      removeConfirm: provider => `${provider} fuortsmite?`,
      removeExternalGeneric: provider => `${provider} wurdt beheard troch syn eigen CLI — smyt it dêr fuort.`,
      removeKeyManaged: provider => `${provider} wurdt ynsteld fanút in API-kaai. Smyt it fuort by API-kaaien.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} loskeppelje? Dit fiert "${command}" út yn de terminal om de oanmeldgegevens te wiskjen.`,
      removeTerminalRunning: provider => `Dwaande mei ${provider} loskeppeljen yn de terminal…`,
      removedMessage: provider => `${provider} is fuortsmiten.`,
      failedRemove: provider => `Koe ${provider} net fuortsmite`
    },
    sessions: {
      loading: 'Gearrige sesjes binne yn laden…',
      archivedTitle: 'Gearrige sesjes',
      emptyArchivedTitle: 'Gjin gearrige items',
      emptyArchivedDesc: 'Gearr in chat om it hjir te ferstieren.',
      unarchive: 'Net gearrje',
      deletePermanently: 'Foaral foarwiskje',
      restored: 'Hersteld',
      archivedIntro:
        'Argivearre petearen binne net te sjen yn de sydbalke, mar behâlde al har berjochten. Ctrl/⌘-klik op in petear yn de sydbalke om it te argivearjen.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Foar altyd "${title}" wiskje? Dit kin net weromdraaid wurde.`,
      autoArchiveTitle: 'Ferâldere petearen automatysk argivearje',
      autoArchiveDesc:
        "Argivearje petearen automatysk dy't je in skoft net oanrekke hawwe. Fêstmakke petearen wurde nea argivearre, en der wurdt neat wiske — argivearre petearen ferhúzje gewoan hjirhinne.",
      autoArchiveDaysLabel: 'Argivearje nei',
      autoArchiveDaysUnit: 'dagen fan ynaktiviteit',
      autoArchiveFailed: 'Koe automatyske argivearring net bywurkje',
      defaultDirTitle: 'Standertmap foar projekt',
      defaultDirDesc:
        'Nije sesjes begjinne yn dizze map, útsein as je in oare kieze. Lit it leech om jo thúsmap te brûken.',
      defaultDirUpdated: 'Standertmap foar projekt bywurke — start in nij petear (Ctrl/⌘+N) om it yn wurking te litten',
      defaultsTo: label => `Standert is ${label}.`,
      change: 'Wizigje',
      choose: 'Kies',
      clear: 'Wiskje',
      notSet: 'Net ynsteld',
      failedLoad: 'Koe argivearre sesjes net lade',
      unarchiveFailed: 'Dearchivearjen mislearre',
      deleteFailed: 'Ferwiderjen mislearre',
      updateDirFailed: 'Koe standertmap net bywurkje',
      clearDirFailed: 'Koe standertmap net wiskje'
    },
    toolsets: {
      terminalBackend: {
        unavailable: 'Net beskikbaar',
        inUse: 'Yn gebrûk',
        selectedTitle: 'Backend selektearre',
        needsSetupHint: "Jo kinne dit backend no selektearre — kommando's sille mislukke oant de ynstalling foltôg is.",
        sectionTitle: 'Uitfieringsbackend',
        loading: 'Uitfieringsbackends kontrollearren…',
        failedLoad: 'Kin terminalbackends net lade',
        ready: 'Klear',
        needsSetup: 'Moat ynstalling hawwe',
        selectedMessage: backend => `Terminalopdrachten rinne no fia ${backend}. Jildt foar nije sesjes.`,
        failedSelect: backend => `Koe ${backend} net selektearje`
      },
      postSetupInstalled: 'Ynstalleerd',
      postSetupRunning: 'Ynstallearren…',
      postSetupStarting: 'Starten…',
      postSetupCompleteTitle: 'Ynstelling klear',
      postSetupErrorTitle: 'Ynstelling ferkliend mei foar',
      webCapabilityUnset: 'Net yn steld',
      webUseForSearch: 'Brûk foar sykje',
      webUseForExtract: 'Brûk foar ûntlediging',
      webUsedForSearch: 'Sykbackend',
      webUsedForExtract: 'Ûntledigingsbackend',
      loadingModels: 'Modelkatalogus laden…',
      modelInUse: 'Yn brûke',
      modelDefault: 'Standaard',
      modelInactiveHint: 'Kies dit backend earst om syn model te wizigjen.',
      modelSelectedTitle: 'Model selektearre',
      loadingConfig: 'Konfiguraasje lade',
      savedTitle: 'Oanmeldgegevens bewarre',
      savedMessage: key => `${key} bywurke.`,
      removedTitle: 'Oanmeldgegevens ferwidere',
      removedMessage: key => `${key} ferwidere.`,
      failedSave: key => `Koe ${key} net bewarje`,
      failedRemove: key => `Koe ${key} net fuortsmite`,
      failedReveal: key => `Koe ${key} net toane`,
      removeConfirm: key => `${key} fuortsmite út .env?`,
      set: 'Ynsteld',
      notSet: 'Net ynsteld',
      selectedTitle: 'Oanbieder selektearre',
      selectedMessage: provider => `${provider} is no aktyf.`,
      failedSelect: provider => `Koe ${provider} net selektearje`,
      failedLoad: 'Ark-konfiguraasje koe net laden wurde',
      noProviderOptions:
        'Dizze ark-set hat gjin oanbiederopsjes — skeakel it yn en it wurket mei dyn hjoeddeistige opset.',
      noProviders: 'Der binne no gjin oanbieders beskikber foar dizze ark-set.',
      ready: 'Reed',
      needsSignIn: 'Fereasket oanmelding',
      needsSetup: 'Fereasket ynstelling',
      openamerIncluded: 'Ynbegrepen by in OpenAmer-abonnemint — meld jo oan by OpenAmer Portal om te aktivearjen.',
      openamerAuthNeededTitle: 'Meld jo oan by OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} is bewarre, mar wurdt net aktivearre oant jo jo oanmelde by OpenAmer Portal.`,
      openamerAuthSignIn: 'Meld jo oan',
      openamerAuthDoneTitle: 'OpenAmer Portal ferbûn',
      openamerAuthDoneMessage: 'Jo abonnemint-backends binne no aktyf.',
      openamerAuthFailed: 'Oanmelding by OpenAmer Portal is net foltôge',
      noApiKeyRequired: 'Gjin API-kaai nedich.',
      postSetupHint: step =>
        `Dizze backend fereasket in ienmalige ynstallaasje (${step}). Rint op dizze masine — kin in pear minuten duorje.`,
      postSetupInstalledHint: 'Ynstallearre. Fier de ynstallaasje allinnich opnij út as der wat stikken is.',
      postSetupRun: 'Ynstallaasje útfiere',
      postSetupRerun: 'Ynstallaasje opnij útfiere',
      postSetupCompleteMessage: step => `${step} ynstallearre.`,
      postSetupErrorMessage: step => `Besjoch it ${step}-log.`,
      postSetupFailed: step => `Koe ${step}-ynstallaasje net útfiere`,
      webSearchActive: backend => `Sykje: ${backend}`,
      webExtractActive: backend => `Utpakke: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} behannelet no web ${capability}.`,
      failedSelectCapability: provider => `Koe ${provider} net ynstelle`,
      modelSectionTitle: 'Model',
      modelCount: count => `${count} model${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} jildt foar nije sesjes.`,
      failedSelectModel: model => `Koe ${model} net selektearje`
    },
    closeSettings: 'Ynstellingen slie',
    exportConfig: 'Konfiguraasje eksporteare',
    importConfig: 'Konfiguraasje ymporteare',
    resetToDefaults: 'Terug nei standaard',
    resetConfirm: 'Alle ynstellingen resetten nei OpenAmer-standaard?',
    exportFailed: 'Eksport mislukt',
    resetFailed: 'Reset mislukt',
    nav: {
      providers: 'Dienstverleners',
      providerApiKeys: 'API-sleutels',
      providerCustomEndpoints: 'Eigen einpunten',
      apiKeys: 'Ark & sleutels',
      keybinds: 'Toetsenbordshortcuts',
      keysTools: 'Ark',
      keysSettings: 'Ynstellingen',
      archivedChats: 'Gearrande chats',
      about: 'Oer',
      billing: 'Facturering',
      notifications: 'Notifikasjes',
      providerAccounts: 'Accounten',
      gateway: 'Tagongspoarte',
      mcp: 'MCP',
      plugins: 'Ynstekkers',
      groups: {
        chat: 'Petear & antwurden',
        connect: 'Tagong & kaaien',
        behavior: 'Gedrach',
        surface: 'Ynterface',
        system: 'Systeem'
      },
      appearanceViews: {
        display: 'Skerm',
        language: 'Taal',
        pet: 'Begelieder',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Haadmodel',
        fallback: 'Reservemodellen',
        auxiliary: 'Helpmodellen',
        subagents: 'Subaginten',
        moa: 'Mingsel fan aginten'
      }
    },
    plugins: {
      title: 'Desktopplugins',
      blurb:
        "UI-útwreidingen dy't yn dizze app laad binne — yn 'e build ynbonde, of yn de map desktop-plugins pleatst (including dy't OpenAmer skriuwt). Utskakelsen laat in plugin dalik út en bliuwt dit oer restarten hinne.",
      openFolder: 'Map mei desktopplugins iepen',
      rescan: 'Opnij syksje',
      reveal: 'In de bestânsbeheer totsjin',
      enable: 'Ynskakele',
      disable: 'Ofskakel',
      failed: 'mislukt',
      empty: 'No desktopplugins ynstallearre yet.',
      kinds: {
        bundled: 'ynbundel',
        disk: 'op disk',
        runtime: 'runtimeterm'
      },
      count: n => `${n} ynstallearre`,
      manage: 'Agent-plugins behearje'
    },
    searchPlaceholder: {
      config: 'Syk settings...',
      gateway: 'Gateway-ferbining...',
      keys: 'Syk API-sleutels...',
      mcp: 'Syk MCP-tsjoers...',
      sessions: 'Syk argivearre sessesies...',
      about: 'Oer OpenAmer Desktop'
    },
    modeOptions: {
      light: {
        label: 'Ljocht',
        description: 'Heldere desktopoppervlakken'
      },
      dark: {
        label: 'Donker',
        description: 'Werkromte mei min glans'
      },
      system: {
        label: 'Systeem',
        description: 'Folgje it OS-úterlik'
      }
    },
    keys: {
      loading: 'API-sleutels en credentialen lade...',
      failedLoad: 'API-sleutels lade miskien',
      empty: 'Nog neat yn dizze kategorie ynrich.'
    },
    mcp: {
      loading: 'MCP-tservers lade...',
      failedLoad: 'MCP-konfiguraasje lade miskien',
      nameRequiredTitle: 'Nam is ferplicht',
      nameRequiredMessage: 'Jou dizze MCP-tserver in konfiguraasjesleutel.',
      objectRequired: 'Tserverskonfiguraasje moat in JSON-objekt wêze',
      invalidJson: 'Ongeldige MCP-JSON',
      saveFailed: 'Bewarren miskien',
      removeFailed: 'Verwiderjen miskien',
      gatewayUnavailableTitle: 'Gateway net beskikber',
      gatewayUnavailableMessage: 'Ferbin de gateway opnij foardat MCP opnij laden wurdt.',
      reloadedTitle: 'MCP-ark opnij laden',
      reloadedMessage: "Nije ark-skema's jilde foar nije beurten.",
      reloadFailed: 'MCP opnij laden mislearre',
      savedTitle: 'MCP-tsjinner bewarre',
      savedMessage: name => `${name} jildt nei it opnij laden fan MCP.`,
      newServer: 'Nije tsjinner',
      reload: 'MCP opnij lade',
      reloading: 'Opnij laden...',
      emptyTitle: 'Gjin MCP-tsjinners',
      emptyDesc: 'Foeg in stdio- of HTTP-tsjer ta om MCP-arkallen tagonder te stelten.',
      disabled: 'útskakeld',
      editServer: 'Tsjer bewerkje',
      name: 'Namme',
      serverJson: 'Tsjer-JSON',
      remove: 'Fuortsmite',
      saveServer: 'Server bewarje',
      test: 'Ferbining testje',
      testing: 'Testje...',
      testOk: count => `Ferbûn — ${count} arkallen, ${count === 1 ? '' : 's'} beskikbaar`,
      testFailed: 'Ferbining mislearre',
      enableServer: name => `Skakel ${name} yn`,
      disableServer: name => `Skakel ${name} út`,
      serverEnabled: name => `${name} ynskakeld — jildt foar nije sesjes.`,
      serverDisabled: name => `${name} útskakeld — jildt foar nije sesjes.`,
      toggleFailed: name => `Koe ${name} net omskakele.`,
      tabServers: 'Tsjers',
      tabCatalog: 'Katalogus',
      catalogLoading: 'MCP-katalogus lade...',
      catalogLoadFailed: 'MCP-katalogus kon net lade',
      catalogEmpty: 'Gjin katalogusitems beskikber.',
      catalogInstalled: 'Ienstallearre',
      catalogEnabled: 'Ynskeakelje',
      catalogNeedsInstall: 'Build nedich',
      catalogInstall: 'Installearje',
      catalogInstalling: 'Installearje...',
      catalogInstallStarted: name => `Ynstallearje ${name}... jildt foar nije sesjes as klear.`,
      catalogInstallFailed: name => `Ynstallearjen fan ${name} mislearre`,
      catalogEnvPrompt: name => `${name} fereasket oanmeldgegevens`,
      catalogEnvRequired: 'Folje de fereaske wearden yn foardat jo ynstalle.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ynskeakele`,
      statusConnecting: 'Ferbine…',
      statusNeedsAuth: 'Autentikaasje nedich',
      statusError: 'Flater',
      statusOff: 'Útskeakelje',
      allServers: 'Alle serweren',
      authenticatedTitle: 'Autentisearre',
      authenticatedMessage: (server, count) => `${server}: ${count} ark`,
      waitingForBrowser: 'Wachtsje op browser…',
      authenticate: 'Autentisearje',
      unsavedConnect: 'Net bewarre — bewar mcp.json om te ferbine.',
      enableTool: tool => `Skeakel ${tool} yn`,
      disableTool: tool => `Skeakel ${tool} út`,
      noOutput: 'Noch gjin útfier.'
    },
    notifications: {
      title: 'Notifikaasjes',
      intro:
        'Native desktopnotifikaasjes, apart fan toastmeldingen yn de app. Dizze binne lokaal foar it apparaat — elke komputer hat syn eigen ynstellingen.',
      enableAll: 'Notifikaasjes ynskakelje',
      enableAllDesc: 'Hoofdskakelaar. Skakel dit út om alle notifikaasjes hjonder te dempen.',
      focusedHint: 'Voltooiingsmeldingen wurde allinne útstjoert wannear OpenAmer yn de achtergrûn is.',
      kinds: {
        approval: {
          label: 'Goedkeuring nedig',
          description: 'In kommando wachtet op jo goedkeuring of ôfwizing.'
        },
        input: {
          label: 'Ynfier nedig',
          description: 'OpenAmer hat in frage steld of hat in wachtwoord of geheim nedig.'
        },
        turnDone: {
          label: 'Antwurd klear',
          description: 'In beurt is útferdich terwyl OpenAmer yn de achtergrûn wie.'
        },
        turnError: {
          label: 'Beurt mislukt',
          description: 'In beurt is mei in fout einnekome.'
        },
        backgroundDone: {
          label: 'Achtergrûntaak útferdich',
          description: 'In terminalkommando yn de achtergrûn is foltocht.'
        },
        credits: {
          label: 'Kredietmeldingen',
          description: 'Tagong fan krediet is pauses of hersteld.'
        }
      },
      test: 'Testnotifikaasje sturen',
      testTitle: 'OpenAmer',
      testBody: 'Notifikaasjes wurkje.',
      testSent: 'Test stuurd. As der neat sichtbaar wurdt, kontrolear jo OS-meldingensrjochten en Focus/Net fersteur.',
      testUnsupported: 'Dit systeem onderstuet net native notifikaasjes.',
      completionSoundTitle: 'Voltooiingsgelûd',
      completionSoundDesc: 'Spelt as in agentbeurt einiget. Kies in foarinstelling en hear it hjir foar.',
      completionSoundPreview: 'Foarbyld'
    },
    sections: {
      chat: 'Tsjin',
      appearance: 'Uterlik',
      workspace: 'Wurkromte',
      safety: 'Feilensheid',
      memory: 'Tûjen & Kontekst',
      voice: 'Stamme',
      advanced: 'Avansearre',
      model: 'Model'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    model: {
      loading: 'Modelkonfiguraasje laad…',
      appliesDesc: 'Pas op nije sessysjes. Brûk de modelkeaper yn de komponist om de aktive chat te skifte.',
      provider: 'Oanbieder',
      model: 'Model',
      applying: 'Taanke…',
      defaultsLabel: 'Standert',
      reasoning: 'Redenen',
      reasoningOff: 'Út',
      defaultsFailed: 'Mislukke om modelstanderten te bewarjen.',
      auxiliaryTitle: 'Auxiliaire modellen',
      resetAllToMain: 'Alle op it primêre herstelle',
      auxiliaryDesc:
        'Helpopdielen rjochtsje op it primêre model standert. Wierje in dedikaat model oan elke taak om te oerskriuwen.',
      setToMain: 'Op primêr stelle',
      change: 'Wizigje',
      autoUseMain: 'auto · brûk haadmodel',
      providerDefault: '(leveransier standert)',
      fallbackAdd: 'Fallback tafoegje',
      fallbackEmpty: 'Gjin fallback-modellen — it standertmodel wurdt brûkt, as it net mislearret.',
      notInCatalog: 'is net yn de modellist fan dizze leveransier — oproppen kinne falle ôf op in reserve.',
      tasks: {
        vision: {
          label: 'Sjoch',
          hint: 'Beeldanalyse'
        },
        web_extract: {
          label: 'Webúttrekken',
          hint: 'Side-samenvatting'
        },
        compression: {
          label: 'Kompresje',
          hint: 'Kontextkompakt'
        },
        skills_hub: {
          label: 'Fertigkeitenhub',
          hint: 'Fertigheid syk'
        },
        approval: {
          label: 'Goedkarring',
          hint: 'Smarte automatyske goedkarring'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP-harkje'
        },
        title_generation: {
          label: 'Titelgen',
          hint: 'Sesje-titels'
        },
        curator: {
          label: 'Kurator',
          hint: 'Fertigheid-gebrûk oereinsjoch'
        }
      },
      moaDesc:
        "Configurearje benoemde foarinstellingen dy't as modellen ûnder de Mixture of Agents-provider ferskine. De aggregator is it aktive model - hy rint elke stap fan de tool-lus en it measte fan de kosten fan de run wurdt oan syn provider targewize.",
      staleAux: (count, names, provider) =>
        `${count} hulptaak${count === 1 ? '' : 's'} (${names}) rint noch al op ${provider}, net op jo eigen model.`,
      otherProviders: 'oare providers',
      setDefault: 'As standaard ynstelle',
      addPreset: 'Foarinstelling tafoege',
      addReference: 'Referensiemodel tafoege',
      aggregator: 'Gearfoeger'
    },
    customEndpoints: {
      title: 'Oanpaste einpunten',
      delete: 'Einpunt wiskje',
      emptyTitle: 'Gjin oanpaste einpunten',
      emptyDesc: 'Foegje hjirûnder in OpenAI-kompatibel einpunt ta.',
      providerId: 'Oanbieder-ID',
      endpointUrl: 'Einpunt-URL',
      defaultModel: 'Standertmodel',
      apiKey: 'API-kaai',
      useForNewChats: 'Brûk foar nije chats',
      discover: 'Ontdek modellen',
      newEndpoint: 'Nije endpoint'
    },
    computerUse: {
      checking: 'Computer Use-status omsit…',
      installHint: 'Ynstallear de cua-driver-backend hjoedder om dizze maskine oan te sturen.',
      screenRecording: 'Skermopname',
      driverHealth: 'Drivergezondheid',
      ready: "Computer Use is klear. Freeg de agent om in app te finen en om'te te klikken."
    },
    uninstall: {
      dangerZone: 'Gefaarzone',
      confirm: 'Uninstall bevestigje',
      action: 'OpenAmer uninstallearje',
      guiTitle: 'Allinne Chat GUI uninstallearje',
      guiDesc: 'Removear dizze desktop-app. De OpenAmer-agent, jo konfiguraasje en chats bliuwe alom.',
      guiConsequence: 'de desktop Chat GUI (dizze app en har gegevens)',
      liteTitle: 'GUI + agent uninstallearje, hâld my gegevens',
      liteDesc:
        'Removear de app en de OpenAmer-agent, mar hâld konfiguraasje, chats en secrets foar in takomstige herynstallaasje.',
      liteConsequence: 'de Chat GUI en de OpenAmer-agent (konfiguraasje, chats en secrets wurde hâlden)',
      fullTitle: 'Alles uninstallearje',
      fullDesc:
        'Removear de app, de agent en alle brûkersgegevens - konfiguraasje, chats, geplande taken, secrets, logs.',
      fullConsequence: 'ALLES - de Chat GUI, de OpenAmer-agent en al jo konfiguraasje, chats, secrets en logs'
    },
    billingUi: {
      threshold: 'Drempel',
      thresholdAria: 'Drempel foar automatysk oanvullen',
      reloadTo: 'Bytsturd nei',
      reloadToAria: 'Hoeveelheid om bytsturd te wurde by automatysk oanvullen',
      turnOffQuestion: 'Automatysk oanvullen útsette?',
      turnOff: 'Útsette',
      disable: 'Utskeakelje',
      openVerification: 'Ferifikaasjepagina iepenje',
      dismiss: 'Slute',
      waiting: 'Wachtsje op ferifikaasjelink…',
      verifyToContinue: 'Ferifiearje om troch te gean',
      openPortal: 'Portal iepenje',
      currentPlan: 'Hjoeddeistich plan',
      scheduled: 'Plend',
      downgrade: 'Ferlegje',
      backToBilling: 'Werom nei fakturearring',
      plans: 'Plannen',
      noPlans: 'Op dit stuit binne der gjin plannen beskikber om oer te stappen.',
      tryAgain: 'Besykje opnij'
    },
    memoryProvider: {
      loadFailed: error => `Ynstellings fan ûnthâldprovider koene net laden wurde: ${error}`,
      retry: 'Opnij besykje',
      loading: 'Ynstellings fan ûnthâldprovider wurde laden...',
      settingsTitle: label => `${label} ynstellings`,
      pillSet: label => `${label} ynsteld`,
      pillUnset: label => `${label} net ynsteld`,
      fullConfig: 'Folsleine konfiguraasje…'
    }
  },
  keybinds: {
    set: 'Sette',
    categories: {
      composer: 'Kompositeur',
      profiles: 'Profielfaniel',
      session: 'Sessie',
      navigation: 'Navigasjön',
      view: 'Wyze'
    },
    actions: {
      'keybinds.openPanel': 'Opnijne klavier-skrattet',
      'nav.commandPalette': 'Opnijne kommando-pallet',
      'nav.commandCenter': 'Opnijne kommando-sentrum',
      'nav.settings': 'Opnijne instellings',
      'nav.profiles': 'Opnijne profielen',
      'nav.skills': 'Opnijne vaardigheden',
      'nav.messaging': 'Opnijne kommunikasjon',
      'nav.artifacts': 'Opnijne artefakte',
      'nav.cron': 'Opnijne geplante arbeid',
      'nav.agents': 'Opnijne agente',
      'session.new': 'Nije sessie',
      'session.newTab': 'Nije sessie-tab',
      'session.newWindow': 'Nije rjoch',
      'session.next': 'Nijste sessie',
      'session.prev': 'Foarige sessie',
      'session.slot.1': 'Omskeanne nei nijste sessie 1',
      'session.slot.2': 'Omskeanne nei nijste sessie 2',
      'session.slot.3': 'Omskeanne nei nijste sessie 3',
      'session.slot.4': 'Omskeanne nei nijste sessie 4',
      'session.slot.5': 'Omskeanne nei nijste sessie 5',
      'session.slot.6': 'Omskeanne nei nijste sessie 6',
      'session.slot.7': 'Omskeanne nei nijste sessie 7',
      'session.slot.8': 'Omskeanne nei nijste sessie 8',
      'session.slot.9': 'Omskeanne nei nijste sessie 9',
      'session.focusSearch': 'Slechte sessies',
      'session.togglePin': 'Pin / oanpinnke huidige sessie',
      'workspace.newWorktree': 'Nije werkboom',
      'composer.focus': 'Fokus kompositeur',
      'composer.modelPicker': 'Opnijne model-kieskamer',
      'composer.voice': 'Start / stoppje stem-gesprek',
      'view.toggleSidebar': 'Skakel sessies-zijbalk',
      'view.toggleRightSidebar': 'Skakel bestand-kieker',
      'view.toggleReview': 'Skakel beoordelaars-venster',
      'view.showFiles': 'Wyze bestand-kieker',
      'view.showTerminal': 'Kierklaarje terminal',
      'view.newTerminal': 'Moanne terminal',
      'view.nextTerminal': 'Komekje terminal',
      'view.prevTerminal': 'Foarige terminal',
      'view.closeTerminal': 'Slute terminal',
      'view.terminalSelection': 'Send tsjinstakingne oan de skriuwer',
      'view.closeTab': 'Slute bladzijde',
      'view.reopenTab': 'Bladzijde oanstykken',
      'view.flipPanes': 'Swapte balkje siden',
      'appearance.toggleMode': 'Kierklaarje ljocht/dakke',
      'profile.default': 'Wissel nei standertprofiel',
      'profile.switch.1': 'Wissel nei profiel 1',
      'profile.switch.2': 'Wissel nei profiel 2',
      'profile.switch.3': 'Wissel nei profiel 3',
      'profile.switch.4': 'Wissel nei profiel 4',
      'profile.switch.5': 'Wissel nei profiel 5',
      'profile.switch.6': 'Wissel nei profiel 6',
      'profile.switch.7': 'Wissel nei profiel 7',
      'profile.switch.8': 'Wissel nei profiel 8',
      'profile.switch.9': 'Wissel nei profiel 9',
      'profile.switch.10': 'Wissel nei profiel 10',
      'profile.switch.11': 'Wissel nei profiel 11',
      'profile.switch.12': 'Wissel nei profiel 12',
      'profile.switch.13': 'Wissel nei profiel 13',
      'profile.switch.14': 'Wissel nei profiel 14',
      'profile.switch.15': 'Wissel nei profiel 15',
      'profile.switch.16': 'Wissel nei profiel 16',
      'profile.switch.17': 'Wissel nei profiel 17',
      'profile.switch.18': 'Wissel nei profiel 18',
      'profile.next': 'Komekje profiel',
      'profile.prev': 'Foarige profiel',
      'profile.toggleAll': 'Kierklaarje alle profielen sien',
      'profile.create': 'Bysette profiel',
      'composer.send': 'Brief sturen',
      'composer.newline': 'Yndere newline',
      'composer.steer': 'Steare it lopende touw',
      'composer.queue': 'Krappe brieve',
      'composer.sendQueued': 'Send komekje touw',
      'composer.mention': "Rifisearje feiljes, ynsearhen, URL's",
      'composer.slash': 'Slach kommando palette',
      'composer.help': 'Snelle help',
      'composer.history': 'Popover / skiednis wikkelje',
      'composer.cancel': 'Popover slie · rún annulearje'
    },
    title: 'Toetsenbordfluiken',
    search: 'Fluiken syk…',
    rebind: 'Opnij binde',
    reset: 'Opnij op standaard setten',
    resetAll: 'Alles resetten',
    pressKey: 'Druk op in toets…',
    subtitle: open => `Klik op in sneltoets om him opnij te binme · ${open} iekt dit paniel opnij.`,
    conflictWith: label => `Ek binne oan “${label}”`
  },
  common: {
    apply: 'Toepase',
    back: 'Oan',
    save: 'Opsjtte',
    saving: 'Wising…',
    cancel: 'Annulearje',
    change: 'Wisselje',
    choose: 'Kiesje',
    clear: 'Teddje',
    close: 'Slute',
    collapse: 'Foldje',
    confirm: 'Bevestigje',
    connect: 'Koppelen',
    connecting: 'Koppelje',
    continue: 'Folgje',
    copied: 'Kopieerd',
    copy: 'Kopieer',
    copyFailed: 'Kopieer mislke',
    delete: 'Wiskje',
    docs: 'Dokumenasjes',
    done: 'Gereed',
    error: 'Fout',
    expand: 'Utwiide',
    failed: 'Mislke',
    formatJson: 'Formateer JSON',
    free: 'Gratis',
    loading: 'Wising…',
    notSet: 'Neet set',
    refresh: 'Bytsje',
    remove: 'Hiele',
    replace: 'Oplje',
    retry: 'Tryje op',
    run: 'Aanstartje',
    send: 'Stjoerje',
    set: 'Sette',
    skip: 'Skipje',
    update: 'Bytsje',
    on: 'An',
    off: 'Af',
    tryHint: term => `Probear “${term}”`
  },
  fileMenu: {
    revealFinder: 'Finder yn ieeksje',
    revealExplorer: 'File Explorer yn ieeksje',
    revealFileManager: 'Bevatende mappe iepen',
    revealInSidebar: 'Toon yn bestândsboom',
    copyPath: 'Pad kopieare',
    copyRelativePath: 'Relatyf pad kopieare',
    rename: 'Herneame…',
    delete: 'Wis',
    renameTitle: 'Herneame',
    renameLabel: 'Nije naam',
    deleteBody: 'It sil yn de Prullenbak brocht wurde — jo kinne it dêr fan herstelle.',
    pathCopied: 'Pad kopiearre',
    deleteTitle: name => `${name} ferwite?`
  },
  boot: {
    failure: {
      signInIncompleteTitle: 'Minne-skrift nei nije',
      signInIncompleteMessage: 'De login-kassie is losgeslecht foardat de authenticatearining fertich is.',
      signInFailed: 'Minne-skrift mislke',
      signInToRemoteGateway: 'Minne-skrift yn in remote gateway',
      identityProvider: 'jou identiteitsleverantier',
      title: 'OpenAmer koe net starten',
      description:
        'De achtergrondgateway is net gestart. Probear ien fan de herstelstappen hjoeder. Niets hjir wiset jo chats of ynstellings.',
      remoteTitle: 'Remote gateway-aanmelding ferequired.',
      remoteDescription:
        'Jo remote-gateway-sesje is ferstreken. Meld jo opnij aan om opnij te ferbine. Niets hjir wiset jo chats of ynstellings.',
      retry: 'Noch besykje',
      repairInstall: 'Ynstallasje reparear',
      useLocalGateway: 'Lokale gateway brûken',
      gatewaySettings: 'Gateway-ynstellings',
      back: 'Terug',
      openLogs: 'Logs iepen',
      repairHint: 'Repareren rint de ynstaller opnij en kin op in nije masjiene in in pear minuten duurje.',
      signOutAndSignIn: 'Utloggen & aanmelden',
      remoteFailureHint:
        'Kontrolear de gateway-URL en de aanmelding by Gateway-ynstellings, of skakel oer nei de lokale gateway.',
      hideRecentLogs: 'Recente logs ferbergene',
      showRecentLogs: 'Recente logs toane',
      signedInTitle: 'Aanmelde',
      signedInMessage: 'Opnij ferbine mei de remote gateway…',
      remoteSignInHint: signInLabel =>
        `Logget út de bewaarde remote browser-sesje, en iekt dan ${signInLabel}. Brûk lokale gateway om oer te skakkeljen nei de bundled backend.`,
      signInWithProvider: provider => `Logge yn mei ${provider}`
    },
    ready: 'OpenAmer Desktop is klear',
    steps: {
      connectingGateway: 'Ferbine mei de live desktopgateway',
      loadingSettings: 'OpenAmer-ynstellings lade',
      loadingSessions: 'Recente sesjûns lade',
      startingDesktopConnection: 'Desktopferbine starten',
      startingOpenAmerDesktop: 'OpenAmer Desktop start…'
    },
    errors: {
      backgroundExited: 'OpenAmer-achtergrondproses is útrûn.',
      backgroundExitedDuringStartup: 'OpenAmer-achtergrondproses is by de start útrûn.',
      backendStopped: 'Backend stopset',
      desktopBootFailed: 'Desktop-opstart is mislukte.',
      gatewayConnectionLost: 'Ferbine mei de gateway ferloast.',
      gatewaySignInRequired: 'Gateway-aanmelding ferequired.',
      ipcBridgeUnavailable: 'Desktop-IPC-brug net beskikbaar.'
    },
    desktopBootFailedWithMessage: message => `Desktop boot mislukke: ${message}`
  },
  notifications: {
    region: 'Notifisjes',
    show: 'Wyke',
    clearAll: 'Gjin fan alles tekanne',
    dismiss: 'Notifisje ferstean',
    copyDetail: 'Detail kopiearje',
    copyDetailFailed: 'Konne net in notifisje-detail kopiearje',
    backendOutOfDateTitle: 'Backend is oerich',
    backendOutOfDateMessage:
      'Jou OpenAmer-backend is âldere as dizze skerm-build en kin net goed wurkje. Wjerskôgje om oaren te alinearjen.',
    installMethodUnsupportedTitle: 'Onbestênbare installasjemethode',
    updateOpenAmer: 'OpenAmer wjerskôge',
    updateReadyTitle: 'Wjerskôge klear',
    seeWhatsNew: 'Se wat nije',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT nEEd ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs negearre de API-key (401).',
      gatewayAuthFailed: 'Gateway-authentearining mislke — kontrolearje jo API_SERVER_KEY.',
      methodNotAllowed:
        'De skerm-backend negearre dizze request (405 Method nije mekanne). Startearje opniejlik OpenAmer Desktop.',
      microphonePermission: 'Minne-kanaal-ferjaring is negearre.',
      openaiRejectedApiKey: 'OpenAI negearre de API-key.',
      openaiTtsNeedsKey: 'OpenAI TTS nEEd VOICE_TOOLS_OPENAI_KEY of OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI hat de API-kaai ôfwiisd (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Ferstellje sprek-to-teksten om voice-mode te brûke.',
      couldNotStartSession: 'Konne net in voice-session starten',
      microphoneAccessDenied: 'Minne-kanaal-access is negearre.',
      microphoneConstraintsUnsupported: 'Minne-kanaal-krinsen binne net support me dizze apparaat.',
      microphoneFailed: 'Minne-kanaal mislke',
      microphoneInUse: 'Minne-kanaal is al in nije app yn brûke.',
      microphonePermissionDenied: 'Minne-kanaal-ferjaring is negearre.',
      microphoneStartFailed: 'Konne net in minne-kanaal-útspraying starten.',
      microphoneUnsupported: 'Dizze runtime kinnet minne-kanaal-útspraying net supportje.',
      noMicrophone: 'Gjin minne-kanaal is fynt.',
      noSpeechDetected: 'Gjin sprek is detectearre.',
      playbackFailed: 'Voice-útwurking mislke',
      recordingFailed: 'Voice-útspraying mislke',
      transcriptionFailed: 'Voice-oersetting mislke',
      transcriptionUnavailable: 'Stemtranskripsje is noch net beskikbaar.',
      tryRecordingAgain: 'Probearje mei it opnij recorden.',
      unavailable: 'Stem net beskikbaar'
    },
    hide: 'Ferbergje',
    native: {
      approvalTitle: 'Goedkeuring nedig',
      approveAction: 'Goedkeure',
      rejectAction: 'Ofwize',
      inputTitle: 'Ynfoer nedig',
      inputBody: 'OpenAmer wachtet op jo antwoord.',
      turnDoneTitle: 'OpenAmer is klear',
      turnDoneBody: 'It antwoord is klear.',
      turnErrorTitle: 'Beurt mislukt',
      backgroundDoneTitle: 'Achtergrondtaak is klear',
      backgroundFailedTitle: 'Achtergrondtaak is mislukt',
      creditsTitle: 'Kredieten'
    },
    more: count => `${count} mear ${count === 1 ? 'notification' : 'notifications'}`,
    details: 'Byzûnderheden',
    updateReadyMessage: count => `${count} nije feroaring${count === 1 ? '' : 's'} beskikber.`
  },
  commandCenter: {
    goToSession: 'Giet nei session',
    commands: 'Commanden',
    commandCenter: 'Commandeerhûn',
    appearance: 'Uitskien',
    settings: 'Instellings',
    changeTheme: 'Wyte feroarje',
    changeColorMode: 'Wyte kleurstand…',
    pets: {
      title: 'Pette',
      placeholder: 'Sykje pette…',
      loading: 'It loadt petdex galery…',
      error: 'Kinstearre it petdex galery net ferkeap.',
      staleBackend: 'Opsjinstelle OpenAmer om pets te brûken — de backend kômst út foar dizze feature.',
      empty: 'Geanljuichige pette.',
      turnOff: 'Takken ûnder',
      turnOn: 'Takken op',
      installed: 'Installeerd',
      generatedTag: 'Generearre',
      adoptFailed: 'Kinstearre it nije pette net neie.',
      toggleFailed: 'Kinstearre it pette net swaaien.',
      noneAvailable: 'Geanljuichige pette beskikber — kies in ûnder hear om te installeren.'
    },
    generatePet: {
      title: 'Nije pette generearre',
      placeholder: 'Omskriif in nije pette om te generearre…',
      generate: 'Generearre',
      generating: 'Genererende…',
      retry: 'Tryije',
      hatch: 'Hokke',
      spawning: 'Spawen…',
      hatching: 'Hokke pear pette…',
      hatchingSub: 'It beweist it leef.',
      hatched: 'It hokke!',
      hatchComposing: 'It kroepelet mear by elkoar…',
      hatchSaving: 'Alle moat noch.',
      namePlaceholder: 'Neam pette',
      staleBackend: 'Wearke OpenAmer om pets te generearre.',
      backgroundHint: 'Je kinne dit sluten — OpenAmer sil je informearre as it fertich is.',
      slowProviderHint: 'Dit kingearre minskeninne nimme.',
      promptHint: 'Typ in in beskrywing en druk op Enter om fjouwer foarstellen te meitsjen.',
      readyHint: 'Druk op Enter om fjouwer foarstellen út jo beskrywing te meitsjen.',
      remix: 'Opnij t Rooms',
      remixConfirmTitle: 'Dit ûnwerk opnij rooms?',
      remixConfirmBody: 'Dit makket in nij set foarstellen mei dit as útgangspunt. It kin mearere minuten dupe.',
      genericError: 'Generearjen mislûkte — probearje it nochris of kies in foarstelling.',
      referenceImageTooLarge: 'De referensjeôfbylding is te grut. Brûk in ûnder 16 MB.',
      referenceImageInvalid: 'Kin dy referensjeôfbylding net lêze. Probearje in PNG, JPG, WebP of GIF.',
      adopt: 'Overnimme',
      startOver: 'Opnij begjinne',
      hatchRow: (_state, done, total) => `Frame ${done} fan ${total} sketse...`
    },
    close: 'Slute kommandsentrum',
    paletteTitle: 'Kommandspallet',
    back: 'Ynearre',
    searchPlaceholder: 'Sjargje sessjes, synen, en aksjes',
    goTo: 'Gjinne ta',
    maintenance: {
      userFile: 'Brûkersprofyl (USER.md)',
      empty: 'leeg',
      resetMemory: 'Geheugen resetten',
      resetUser: 'Profyl resetten',
      resetAll: 'Beide resetten',
      resetFailed: 'Geheugen resetten mislukt',
      running: 'Draait...',
      viewLog: 'Aksjelog',
      runOps: 'Diagnostyk',
      doctor: 'Dokter útfiere',
      doctorDesc: 'Sûnenskontrolearje ynstallaasje, konfiguraasje en providers',
      securityAudit: 'Feiligensaudit',
      securityAuditDesc: 'Skanderje konfiguraasje en feardichheden op risikofolle ynstellingen',
      backup: 'Meitsje in reservekopy',
      backupDesc: 'Zip konfiguraasje, oantinkens, feardichheden en sesjes',
      debugShare: 'Debug diele',
      debugShareDesc:
        'Laad in anonymisearre rapport + logs op en krije dielbere keppelingen (wurdt automatysk nei 6 oeren wiske)',
      debugShareRunning: 'Debugrapport wurdt opladen...',
      debugShareLinks: 'Dielkeppelingen',
      debugShareFailed: 'Debug diele mislearre',
      copyLink: 'Kopiearje keppeling',
      linkCopied: 'Keppeling kopiearre',
      curator: 'Feardichhedenkurator',
      curatorDesc: "Eftergrûnresinsje dy't ferâldere feardichheden makke troch aginten argivearret",
      curatorPaused: 'Pauzearre',
      curatorActive: 'Aktyf',
      curatorDisabled: 'Utskeakele',
      curatorLastRun: when => `Lêste útfiering ${when}`,
      curatorNeverRan: 'Nea útfierd',
      pause: 'Pauze',
      resume: 'Ferfetsje',
      runNow: 'No útfierje',
      memoryData: 'Ûnthâldgegevens',
      memoryDataDesc: 'Ynboud ûnthâldbestannen ynjeksje yn elke sesje',
      memoryProvider: name => `Aktyf oanbieder: ${name}`,
      builtinMemory: 'ynboud',
      memoryFile: 'Agintûnthâld (MEMORY.md)',
      bytes: size => size,
      resetConfirm: target => `Fuortsmite ${target}? Dit kin net ûngedien makke wurde.`,
      resetDone: files => `${files} fuortsmiten.`,
      actionStarted: name => `${name} start — log wurdt folge...`,
      actionFailed: name => `${name} koe net starte`
    },
    branches: 'Tûken',
    installTheme: {
      title: 'Theme ynstalle…',
      pageTitle: 'Theme ynstalle',
      placeholder: 'Syk de VS Code Marketplace...',
      loading: 'De Marketplace soege...',
      error: 'Kin de Marketplace net berikke.',
      empty: 'Geen passende themes.',
      install: 'Ynstalle',
      installing: 'Ynstalle...',
      installed: 'Ynstalle',
      installs: count => `${count} ynstallaasjes`
    },
    settingsFields: 'Sinstellingen fjilden',
    mcpServers: 'MCP-tservers',
    archivedChats: 'Argive gesprekken',
    sections: {
      maintenance: 'Underhâld',
      sessions: 'Selsens',
      system: 'Systeem',
      usage: 'Brûk'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostyk, reserves, kurator en tontsgeheugens',
      sessions: 'Syk en behear selsens',
      system: 'Status, loegboeken en systeemaksjes',
      usage: 'Token-, kost- en kennisaktiviteit oer de tiid'
    },
    startInBranch: branch => `Nije konversaasje yn ${branch}`,
    nav: {
      newChat: {
        title: 'Nije sessie',
        detail: 'Start in nije sessie'
      },
      settings: {
        title: 'Ynstellingen',
        detail: 'Configurear OpenAmer desktop'
      },
      skills: {
        title: 'Mooglikheden',
        detail: 'Skills, tools, en MCP servers'
      },
      messaging: {
        title: 'Berichten',
        detail: 'Stel Telegram, Slack, Discord, en mear yn'
      },
      artifacts: {
        title: 'Artefakten',
        detail: 'Genereare outputs trochsjochje'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Sessiespaniel',
        detail: 'Sykje, pinne, en behearje fan sessies'
      },
      system: {
        title: 'Systeampaniel',
        detail: 'Gateway status, logs, herstarten/update'
      },
      usage: {
        title: 'Gebruikspaniel',
        detail: 'Token, kosten, en skill aktiviteit'
      }
    },
    providerNavigate: 'Navigearje',
    providerSessions: 'Sesjes',
    refresh: 'Opfrisje',
    refreshing: 'Refreshen...',
    noResults: 'Gjin oerestimmende resultaten fûn.',
    pinSession: 'Sessie pinne',
    unpinSession: 'Sessie ûntpinne',
    exportSession: 'Sessie eksportearje',
    deleteSession: 'Sessie ferwijdere',
    noSessions: 'Kine sessies.',
    gatewayRunning: 'Berichten gateway rint',
    gatewayStopped: 'Berichten gateway stopte',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktive sessies ${count}`,
    restartGateway: 'Gateway herstarten',
    gatewayRestartFailed: 'Gateway herstarten mislukke.',
    updateOpenAmer: 'OpenAmer bywurkje',
    actionRunning: 'rint',
    actionDone: 'klear',
    actionFailed: 'mislearre',
    actionStartedWaiting: 'Aksje start, wachtet op status...',
    loadingStatus: 'Status lade...',
    recentLogs: 'Resinte logboeken',
    noLogs: 'Noch gjin logboeken laden.',
    days: count => `${count}d`,
    statSessions: 'Sesjes',
    statApiCalls: 'API-oproppen',
    statTokens: 'Tokens yn/út',
    statCost: 'Sk. kosten',
    actualCost: cost => `werklik ${cost}`,
    loadingUsage: 'Gebrûk wurdt laden...',
    noUsage: period => `Gjin gebrûk yn 'e lêste ${period} dagen.`,
    retry: 'Opnij besykje',
    dailyTokens: 'Deistige tokens',
    input: 'ynfier',
    output: 'útfier',
    noDailyActivity: 'Gjin deistige aktiviteit.',
    topModels: 'Topmodellen',
    noModelUsage: 'Noch gjin modelgebrûk.',
    topSkills: 'Topfeardichheden',
    noSkillActivity: 'Noch gjin feardichheidsaktiviteit.',
    actions: count => `${count} aksjes`,
    logFile: 'Logbestân',
    logLevel: 'Nivo',
    logSearchPlaceholder: 'Filter logregels...'
  },
  skills: {
    skillArchivedTitle: 'Skill arkivered',
    skillArchivedMessage: 'Herstelbaar via openamer curatorherstel.',
    hub: {
      searchPlaceholder: 'Sleutel op de skill hub',
      search: 'Sleutel',
      searching: 'Bezig mei...',
      connectingHubs: 'Koppelen oan skill hubs...',
      connectedHubs: 'Konnektegearige hubs:',
      featured: 'Fearnere skills',
      landingHint:
        'Sleutel op de hub om te brûne installabele skills fan it offisjele indeks, GitHub, en gemeenskapswin.',
      noResults: 'Geanandege skills yn de hub nije.',
      installed: 'Installeard',
      install: 'Installearje',
      installing: 'Installearre...',
      uninstall: 'útinstallearje',
      uninstalling: 'útinstallearre...',
      updateAll: 'Bewarje installearre',
      updating: 'Bewarje...',
      preview: 'Foarstellje',
      scan: 'Sykje',
      scanning: 'Sykje...',
      close: 'Sluten',
      files: 'Feilings',
      noReadme: 'Dy skill hat gjin SKILL.md foarstellje.',
      trust: {
        community: 'gemeenskap',
        builtin: 'ynwiksd',
        trusted: 'fertrûwd'
      },
      verdictSafe: 'sûf',
      verdictCaution: 'Waak',
      verdictDangerous: 'Gevaarlik',
      policyAllow: 'Megelege installearje',
      policyAsk: 'Beoarbeidje foardatinstallearje',
      policyBlock: 'Troch policy blokkearje',
      noFindings: 'Gjin sikereskeininge.',
      updateStarted: 'Bewarje installearre skills...',
      actionFailed: 'Skill aktsjon mislke',
      actionLog: 'Aktsjonglêzing',
      loadFailed: 'Skill hub misleit om te lade',
      previewFailed: 'Skill foarstellje mislke',
      scanFailed: 'Sikereskeining sykje mislke',
      searchFailed: 'Hûbbesjogging misset',
      resultCount: (count, ms) => `${count} resultaat${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tid oer: ${sources}`,
      findings: count => `${count} fynst${count === 1 ? '' : 's'}`,
      installStarted: name => `Ynstallearjen fan ${name}...`,
      uninstallStarted: name => `Deïnstallearjen fan ${name}...`
    },
    tabSkills: 'Feardichheden',
    tabToolsets: 'Ark',
    tabHub: 'Hub ferneiere',
    all: 'Alle',
    searchSkills: 'Feardichheden sykje...',
    searchToolsets: 'Ark sykje...',
    refresh: 'Feardichheden ferfriskje',
    refreshing: 'Feardichheden wurde ferfriskje',
    loading: 'Mooglikheden lade...',
    noSkillsTitle: 'Gjin feardichheden fûn',
    noSkillsDesc: 'Besyk in breder sykres of in oar kategorie.',
    noToolsetsTitle: 'Gjin arktsets fûn',
    noToolsetsDesc: 'Besyk in breder sykfrage.',
    noDescription: 'Gjin beskrywing.',
    configured: 'Konfigurearre',
    provenance: {
      bundled: 'Ynwiksd',
      agent: 'Learnd',
      hub: 'Sintrum'
    },
    changesApplyNewSessions: 'Wikelinge wurde net nije selsens fan tan brûkt.',
    skillUpdated: 'Kennis bytsje',
    edit: 'Bewurkje',
    archive: 'Argive',
    needsKeys: 'Sleutels nedig',
    visionModelHint:
      'Vision brûkt jo hulpmodellkonfiguraasje — it byldfermeunstige model wurde dêr kieze, net per provider hjir.',
    visionModelLink: 'Kies selsucht model yn Ynstellingen → Modellen',
    skillsLoadFailed: 'Kin skills net lade',
    toolsetsRefreshFailed: 'Kin toolsets net opfrisse',
    skillEnabled: 'Skill ynskakeld',
    skillDisabled: 'Skill útskakeld',
    toolsetEnabled: 'Toolset ynskakeld',
    toolsetDisabled: 'Toolset útskakeld',
    sortMostUsed: 'Meast brûkt',
    sortMostUsedDesc: '↓ Meast brûkt',
    sortLeastUsedAsc: '↑ Minst brûkt',
    enableAll: 'Alle ynskakelje',
    disableAll: 'Alle útskakelje',
    disableUnused: 'Onbrûkte útskakelje',
    bulkNoChange: 'Nets om te wizigjen.',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} arkensets ynskeakele`,
    configureToolset: label => `Configurear ${label}`,
    toggleToolset: label => `Toggle ${label} toolkit`,
    appliesToNewSessions: name => `${name} jildt foar nije sesjes.`,
    failedToUpdate: name => `Update fan ${name} mislukke`,
    sortAlpha: 'A–Z',
    bulkUpdated: count => `Opdaten ${count} ${count === 1 ? 'item' : 'items'} foar nije sessies.`,
    usageCount: count => `brûkt ${count}×`,
    emptyNoneFound: noun => `Gjin ${noun} fûn`,
    emptyNothingMatches: query => `Niets komt oeriinoar mei “${query}”.`,
    emptyNoneAvailable: noun => `Gjin ${noun} noch beskikber.`,
    tabPlugins: 'Tafoegings',
    searchPlugins: 'Sykje tafoegings...',
    pluginsCount: n => `${n} tafoegings`,
    pluginsEmptyTitle: 'Gjin tafoegings fûn',
    pluginsEmptyDesc:
      'Ynstallearje ien fan in Git-opslach hjirboppe — agenttafoegings bliuwe ynaktyf oant se ynskeakele wurde.',
    pluginsNoMatch: 'Gjin tafoeging komt oerien mei dizze syktocht',
    pluginsLoadFailed: 'Koe tafoegings net lade',
    pluginsInstall: 'Ynstallearje',
    pluginsInstallOk: name => `Plugin "${name}" ynstallearre`,
    pluginsInstallFailed: 'Ynstallearjen mislukke',
    pluginsInstallPlaceholder: 'eigenaar/repo of https://github.com/eigenaar/repo',
    pluginsRescan: 'Opnyskannen',
    pluginsRescanFailed: 'Rescan mislukke',
    pluginsStatusDisabled: 'útskeakele',
    pluginsStatusEnabled: 'inskeakele',
    pluginsSearchFailed: 'GitHub syken mislukke',
    pluginsDiscoverAction: query => `Syke op GitHub nei "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositoarjes tagge mei openamer-plugin foar "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Niets op GitHub foar "${query}" — it syken fynt allinnich repositories mei it openamer-plugin topic, en net-authenticated GitHub syken hat in rate limit. Ynstallear ynstee hja in presizze eigenaar/repo boppe.`,
    pluginsStatusInactive: 'inaktief',
    pluginsToggleFailed: 'Plugin status koe net feroare wurde'
  },
  starmap: {
    title: 'Minnegraaf',
    close: 'Slute minnegraaf',
    refresh: 'Werpje',
    memory: 'Minne',
    filterAll: 'Alle',
    filterUsed: 'Gebroken',
    viewGraph: 'Graaf',
    loadFailed: 'Minnegraaf kinne net laden',
    loading: 'Laden…',
    emptyTitle: 'Nei noget learned än',
    emptyDesc: 'As OpenAmer skills en minne foar ús wurk bouwe, wize se hier.',
    share: 'Delje minnegraaf',
    shareHint:
      'Kopieer de code om dit minnegraaf te deljen, of plase iene om te loaden. It bevat allinne de layout, net ús minne of skill tekst.',
    shareTitle: 'Import / export minnegraaf',
    sharePlaceholder: 'Plase in minnegraaf code…',
    copy: 'Kopieer minnegraaf code',
    copied: 'Kopieerd!',
    importMap: 'Importearje in minnegraaf',
    importBtn: 'Loaden',
    importEmpty: 'Plase in minnegraaf code om te loaden.',
    importedBadge: 'importearre minnegraaf',
    resetToMine: 'Ynearre myn minnegraaf',
    filterLearned: 'Learnd',
    subtitle: (nodes, clusters) => `${nodes} feardichheden oer ${clusters} kategoryen`,
    importSuccess: nodes => `Kaart lade mei ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Slute agenten',
    title: 'Spawne tree',
    subtitle: 'Live subagentaktiviteit foar it hjoedich keap.',
    emptyTitle: 'Gean live subagenten',
    emptyDesc: 'As in keap wurk delege, streamen kind agenten harren ynformaasje hier.',
    running: 'Rinning',
    failed: 'Misset',
    done: 'Klearre',
    streaming: 'Streamen',
    files: 'Fleane',
    ageNow: 'no',
    moreFiles: count => `+${count} mear bestannen`,
    delegation: index => `Delegaasje ${index}`,
    workers: count => `${count} wurknimmers`,
    workersActive: count => `${count} aktyf`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktyf`,
    failedCount: count => `${count} mislearre`,
    toolsCount: count => `${count} helpmiddels`,
    filesCount: count => `${count} bestannen`,
    updatedAgo: age => `opdatere ${age}`,
    ageSeconds: seconds => `${seconds} s lyn`,
    ageMinutes: minutes => `${minutes}m lyn`,
    ageHours: hours => `${hours}o lyn`,
    ageDays: days => `${days}d lyn`,
    durationSeconds: seconds => `${seconds}s`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} s`,
    tokens: value => `${value} tokens`
  },
  messaging: {
    fieldCopy: {
      SIGNAL_ACCOUNT: {
        label: 'Foonnummer',
        help: 'It registerte nummer fanône yn jo signal-cli brêge.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Synge Signal-ûmers',
        help: 'Rjochlik. Komma-splitte Signal-identifikaanten.'
      },
      WHATSAPP_ENABLED: {
        label: 'Ynsette WhatsApp brêge',
        help: 'Set automatysk troch de toggle ûnderby. Litearre yn as jo witte dat jo it ferwaan moat.'
      },
      WHATSAPP_MODE: {
        label: 'Brêge-modus'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Synge WhatsApp-ûmers',
        help: "Rjochlik. Komma-splitte foonnummers of WhatsApp-ID's."
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot-token',
        help: "Meitsje in bot mei @BotFather en plak dan de token dy't dizze jo.",
        placeholder: 'Plak Telegram-bot-token'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: "Tastane Telegram-brûker-ID's",
        help: "Oanraden. Kommaseparate nimmerige ID's fan @userinfobot. sûnder dit kin iedereen jo bot in privê bericht sturen."
      },
      TELEGRAM_PROXY: {
        label: 'Proxy-URL',
        help: 'Allinne nedich op netwurken wêr Telegram blokkeard is.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bot-token',
        help: 'Meitsje in applikaasje yn it Discord Developer Portal, foeg in bot ta en plak dan de token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: "Tastane Discord-brûker-ID's",
        help: "Oanraden. Kommaseparate Discord-brûker-ID's."
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Antwurdstyl',
        help: 'earste, alle of út.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Alle Discord-brûkers tafan',
        help: 'Allinne foar ûntwikkeling. As dit waar is, kin iedereen de bot sûnder in allowlist in privê bericht sturen.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Thuishannel-ID',
        help: "Kanaal wêr't de bot foarút geande berichten stuurt (cron-útkomst, herinneringen)."
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Thuishannelnamme',
        help: 'Werjeffnamme foar it thuishannel yn logboeken en statusútkomsten.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Alle iMessage-brûkers tôlazaan',
        help: 'As dit waar is, sla de BlueBubbles-tôlizingslist oer.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Alle Mattermost-brûkers tôlazaan'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Startkanaal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Alle QQ-brûkers tôlazaan'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ-startkanaal',
        help: 'Standaardkanaal of -groep foar cronlevering.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Namme fan QQ-startkanaal'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack-bot-token',
        help: "Brûk de bot-token út OAuth & Permissions nei't ynstallearjen fan jo Slack-app.",
        placeholder: 'Slack-bot-token plakke'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack-app-token',
        help: "Brûk de token op appevelnivo dy't nedich is foar Socket Mode.",
        placeholder: 'Slack-app-token plakke'
      },
      SLACK_ALLOWED_USERS: {
        label: "Tôlaten Slack-brûkers-ID's",
        help: "Oanraden. Kommaframespace Slack-brûkers-ID's."
      },
      MATTERMOST_URL: {
        label: 'Server-URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot-token'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: "Tôlaten brûkers-ID's",
        help: "Oanrekommandearre. Mattermost-brûkers-ID's skieden troch komma's."
      },
      MATRIX_HOMESERVER: {
        label: 'Thússerver-URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Tagongstoken'
      },
      MATRIX_USER_ID: {
        label: 'Bot-brûkers-ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: "Tolitten Matrix-brûkers-ID's",
        help: "Oanrekommandearre. Komma-skieden brûkers-ID's yn 'e foarm @user:server."
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal-brêge-URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL fan in aktive signal-cli REST-brêge.'
      }
    },
    search: 'Berjochten soeken...',
    loading: 'Berjochtensplatforms laden...',
    loadFailed: 'Berjochtensplatforms laden mislukt',
    states: {
      connected: 'Ferbine',
      connecting: 'Ferbine',
      disabled: 'Uitskept',
      fatal: 'Flater',
      gateway_stopped: 'Berjochtensgateway stopset',
      not_configured: 'Ynstellingen nedig',
      pending_restart: 'Opnij starten nedig',
      retrying: 'Opnij probearje',
      startup_failed: 'Opskinen mislukt'
    },
    restartToReconnect: 'Nije sferensjes wurde effektief nei in skerp foar de gateway.',
    unknown: 'Ûnbekend',
    hintPendingRestart: 'Werstart de gateway fan de statusbalke om dizze feroaring ta te passen.',
    hintGatewayStopped: 'Start de gateway fan de statusbalke om te ferbinen.',
    credentialsSet: 'Ynloggegevens ynsteld',
    needsSetup: 'Ynpstelling nedich',
    gatewayStopped: 'Berjochten-gateway stoppe',
    getCredentials: 'Krij jo ynloggegevens',
    openSetupGuide: 'Iepje ynstellingsgids',
    required: 'Fereaske',
    recommended: 'Oanrieden',
    advanced: count => `Avansearre (${count})`,
    noTokenNeeded:
      'Dit platfoarm hat hjir gjin token nedich. Brûk de ynstellingsgids hjirboppe en skeakel it dêrnei hjirûnder yn.',
    enabled: 'Ynskeakele',
    disabled: 'Útskeakele',
    unsavedChanges: 'Net bewarre feroarings',
    saving: 'Bewarje...',
    saveChanges: 'Feroarings bewarje',
    saved: 'Bewarre',
    replaceValue: 'Ferfange aktuele wearde',
    openDocs: 'Iepenje dokumintaasje',
    clearField: key => `Wiskje ${key}`,
    enableAria: name => `Ynskeakelje ${name}`,
    disableAria: name => `Útskeakelje ${name}`,
    platformEnabled: name => `${name} ynskeakele`,
    platformDisabled: name => `${name} útskeakele`,
    restartToApply: 'Dizze wiziging giet yn nei it opnij starten fan de gateway.',
    setupSaved: name => `${name} ynstelling bewarre`,
    keyCleared: key => `${key} wiske`,
    setupUpdated: name => `${name} ynstelling is bywurke.`,
    failedUpdate: name => `Bywurkje fan ${name} mislearre`,
    failedSave: name => `Kin ${name} net bewarje`,
    failedClear: key => `Kin ${key} net wiskje`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Sleûk webhookjes...',
    loading: 'It loadje webhookjes...',
    loadFailed: 'Webhookjes kinne net loadje',
    hint: 'Opmakkingen tsjin-reload as de ontvanger wurdt lopen. Utskeakele opmakken neffens in âlde tsjin-reload wûndje gjin âlde eveneminten.',
    empty: 'Gjin webhook-opmakken noch.',
    disabledTitle: 'Webhook-ontvanger útskeaked',
    disabledBody:
      'Webhookjes binne eigen gateway-plattform. Ynsette se hear om âlde HTTP-eveneminten te nimme; chatkanalen binne allinnich nededich as in opmakke levering oan Telegram, Discord, Slack of in ingearich kanaal.',
    enable: 'Ynsette webhookjes',
    enabling: 'Ynsette...',
    enableRow: 'Ynsette',
    disableRow: 'Útskeakele',
    delete: 'útwiskje',
    deleting: 'útwiskje...',
    deleted: 'Webhook útwiskene',
    deleteTitle: 'útwiskje webhook',
    deleteDescPrefix: 'Dit sil permanent wiskje',
    deleteDescSuffix: '. Dit kinnet nije beoardwaan.',
    newSubscription: 'Nije opmakke',
    restarting: 'Gateway herstart...',
    restartNeeded:
      'Webhookjes binne ynsette, mar de sil nog in herstier ynearmerich foar de ontvanger om online te komme.',
    restartGateway: 'herstier gateway',
    restartingGateway: 'herstart...',
    enabledRestarting: 'Webhookjes ynsette; herstier gateway...',
    deliverOnly: 'lever doar',
    createdTitle: 'Opmakke skreaun',
    createdSecretHint: 'Kopieer it geheim no — it is allinne sien eins.',
    webhookUrl: 'Webhook-URL',
    secretOnce: 'Geheim (sien eins)',
    done: 'Gjin',
    fieldName: 'Naam',
    fieldDeliverOnly: 'Allinne de gegevens opleeverje',
    fieldPrompt: 'Opdracht',
    fieldPromptPlaceholder: 'Ynstruksjes foar de agent wannear dizze webhook aktive wurdt (opsjioneel)',
    nameRequired: 'Namme ferwies',
    create: 'Oprinne',
    creating: 'Opm wurdt...',
    created: 'Opmakke',
    copy: 'Kopiearje',
    deliverOptions: {
      log: 'Logboek',
      email: 'E-mail',
      github_comment: 'GitHub-kommentaar',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    subscriptions: (count: number) => `Abonneminten (${count})`,
    enabled: (name: string) => `Ynskeakele: "${name}"`,
    disabled: (name: string) => `Útskeakele: "${name}"`,
    deleteFailed: (name: string) => `Mislearre by it wiskjen fan "${name}"`,
    toggleFailed: (name: string) => `Mislearre by it bywurkjen fan "${name}"`,
    restartFailed: (detail: string) => `Herstart fan gateway mislearre${detail}`,
    all: '(alles)',
    fieldNamePlaceholder: 'bgl. github-push',
    fieldDescription: 'Beskriuwing',
    fieldDescriptionPlaceholder: 'Wat dizze webhook docht (opsjoneel)',
    fieldEvents: 'Eveneminten',
    fieldEventsPlaceholder: 'kommaskieden, lit leech foar alles',
    fieldSkills: 'Feardichheden',
    fieldSkillsPlaceholder: 'kommaskieden nammen fan feardichheden (opsjoneel)',
    fieldDeliver: 'Leverje oan',
    createFailed: (detail: string) => `Oanmeitsjen mislearre: ${detail}`
  },
  shell: {
    gatewayMenu: {
      inferenceNotReady: 'Oanlizening nije',
      checkingInference: 'Oanlizening wurkje',
      disconnected: 'Net ûntsjinne',
      openSystem: 'Systempanel ieffensjûn',
      recentActivity: 'Koarnyktichheden',
      viewAllLogs: 'Iechte alle logge →',
      messagingPlatforms: 'Messaging-platforms',
      gateway: 'Tagongspoarte',
      connected: 'Ferbûn',
      connecting: 'Ferbine',
      offline: 'Net ferbûn',
      inferenceReady: 'Ynferinsje klear',
      connection: label => `Ferbining: ${label}`
    },
    approvalMode: {
      title: 'Oanwurdingsmode',
      manual: 'Manuelien',
      manualDescription: "Fersjochten foar aksjes dy't oanwurdings neadich wize",
      smart: 'Slim',
      smartDescription: 'Automatysk beoarbaasje en frege as it nijt is',
      offDescription: 'Wurkje minsken nei oanwurdings',
      ariaLabel: mode => `Goedkarringsmodus: ${mode}`,
      off: 'Ut'
    },
    statusbar: {
      unknown: 'Onbekend',
      restart: 'Opstarten',
      update: 'Bytsjette',
      updateInProgress: 'Bytsje yn wurk',
      closeCommandCenter: 'Command Center ferlaten',
      openCommandCenter: 'Command Center ieffensjûn',
      showTerminal: 'Terminal yn sjen sette',
      hideTerminal: 'Terminal ferharden',
      gateway: 'Gatwjïe',
      gatewayReady: 'Klear',
      gatewayNeedsSetup: 'Nije ynstellings',
      gatewayChecking: 'Yn beoarbaasje',
      gatewayConnecting: 'Net ûntsjinne',
      gatewayOffline: 'Offline',
      gatewayRestarting: 'Opstarten…',
      gatewayTitle: 'OpenAmer oanlizening gatwjïe status',
      agents: 'Agenten',
      closeAgents: 'Agenten ferlaten',
      openAgents: 'Agenten ieffensjûn',
      cron: 'Krón',
      openCron: 'Krón-jobs ieffensjûn',
      webhooks: 'Webhookten',
      openWebhooks: 'Webhookten ieffensjûn',
      starmap: 'Graf memory',
      openStarmap: 'Graf memory ieffensjûn',
      turnRunning: 'Wurkje',
      contextUsagePanel: {
        categories: {
          subagent_definitions: 'Definysjes fan subagents',
          system_prompt: 'Systeemprompt',
          tool_definitions: 'Definysjes fan arkjes',
          conversation: 'Petear',
          mcp: 'MCP',
          memory: 'Unthâld',
          rules: 'Regels',
          skills: 'Feardichheden'
        },
        empty: 'Noch gjin kontekstgegevens',
        loading: 'Breekstikking laden…',
        title: 'Kontekstgebruik',
        percentFull: percent => `${percent}% Fol`,
        tokenSummary: (used, max) => `${used} / ${max} Tokens`
      },
      openContextUsage: 'Breekstikking fan kontekstgebruik iepenmaken',
      session: 'Sessy',
      runtimeSessionElapsed: 'Doar tiid fan sessy foarby',
      yoloOn:
        "YOLO oan — gefaarlike kommando's wurde automatysk goedkeurd. Klik om it út te skakelen. Shift+click skakelt it globaal om.",
      yoloOff: "YOLO út — klik om gefaarlike kommando's automatysk goed te keuren. Shift+click skakelt it globaal om.",
      modelNone: 'gjin',
      noModel: 'gjin model',
      switchModel: 'Model wikselje',
      openModelPicker: 'Modelkiezer iepenmaken',
      modelPinned: 'troch jo gefoetst; nije gesprekken brûke dit ynst fan de standaard yn Instellingen',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} efter ${branch}`,
      desktopVersion: version => `OpenAmer Bureaublad v${version}`,
      backendVersion: version => `Efterkant v${version}`,
      clientLabel: version => `klient v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Op ôfstân: ${host}`,
      connectionCloud: host => `Wolk: ${host}`,
      connectionCloudTooltip: host => `Ferbûn mei OpenAmer Cloud op ${host} · klik om te behearen`,
      connectionSshTooltip: host => `Ferbûn fia SSH mei ${host} · klik om te behearen`,
      connectionRemoteTooltip: host => `Ferbûn mei backend op ôfstân ${host} · klik om te behearen`,
      backendLabel: version => `efterkant v${version}`,
      commit: sha => `fêstlizzing ${sha}`,
      branch: branch => `tûke ${branch}`,
      subagents: count => `${count} subagint${count === 1 ? '' : 's'}`,
      failed: count => `${count} mislearre`,
      running: count => `${count} rint`,
      currentTurnElapsed: 'Hjoeddeistige beurt ferstrutsen',
      contextUsage: 'Kontekstgebrûk',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'Finsterscontrols',
    paneControls: 'Paneelcontrols',
    appControls: 'Appcontrols',
    modelMenu: {
      search: 'Modelle sytsje',
      noModels: 'Gjin modelle fûn',
      editModels: 'Modellen bewurkje…',
      refreshModels: 'Modellen opfrisse',
      fast: 'Snel'
    },
    modelOptions: {
      noOptions: 'Gjin opsies foar dit model',
      options: 'Opsies',
      thinking: 'Dinks',
      fast: 'Snel',
      effort: 'Ynsets',
      minimal: 'Minimalistisch',
      low: 'Laag',
      medium: 'Middel',
      high: 'Heech',
      xhigh: 'Ekstra heech',
      max: 'Maks',
      ultra: 'Ultra',
      updateFailed: 'Modelopsje bywurkje mislearre',
      fastFailed: 'Flugge modus bywurkje mislearre'
    }
  },
  assistant: {
    tool: {
      titles: {
        browser_fill: {
          pending: 'Fylling fan in ferbindingskrochten',
          pendingAction: 'Fylling',
          done: 'Formulierfjild ynfolle'
        },
        browser_navigate: {
          done: 'Oankeap',
          pending: 'Oankeap',
          pendingAction: 'Oankeap'
        },
        browser_snapshot: {
          done: 'Kaptearene side skyntsje',
          pending: 'Kaptearende side skyntsje',
          pendingAction: 'Kaptearende'
        },
        browser_take_screenshot: {
          done: 'Kaptearene flikke',
          pending: 'Kaptearende flikke',
          pendingAction: 'Kaptearende'
        },
        browser_type: {
          done: 'Typt op side',
          pending: 'Typt op side',
          pendingAction: 'Typt'
        },
        clarify: {
          done: 'Fragen in fråge',
          pending: 'Fragen in fråge',
          pendingAction: 'Fragen'
        },
        cronjob: {
          done: 'Kronjob',
          pending: 'Stetting fan kronjob',
          pendingAction: 'Stetting'
        },
        edit_file: {
          done: 'Editeren libben',
          pending: 'Editeren libben',
          pendingAction: 'Editeren'
        },
        execute_code: {
          done: 'Ried yn code',
          pending: 'Skript',
          pendingAction: 'Skript'
        },
        image_generate: {
          done: 'Generatearre ikje',
          pending: 'Genererende ikje',
          pendingAction: 'Genererende'
        },
        list_files: {
          done: 'Lysed libben',
          pending: 'Lysing fan libben',
          pendingAction: 'Lysing'
        },
        patch: {
          done: 'Patchte libben',
          pending: 'Patching libben',
          pendingAction: 'Patch'
        },
        read_file: {
          done: 'Lêst libben',
          pending: 'Lêst libben',
          pendingAction: 'Lêst'
        },
        search_files: {
          done: 'Sleedde libben',
          pending: 'Sykje libben',
          pendingAction: 'Sykje'
        },
        terminal: {
          done: 'Command útfierd',
          pending: 'Command útfieren',
          pendingAction: 'Draaft'
        },
        todo: {
          done: 'Taken bytslaan',
          pending: 'Taken bytslaan',
          pendingAction: 'Bytslaan'
        },
        vision_analyze: {
          done: 'Foar analysearreld beeld',
          pending: 'Beeld analysearje',
          pendingAction: 'Analysearje'
        },
        web_extract: {
          done: 'Webstreekje lêzen',
          pending: 'Webstreekje lêze',
          pendingAction: 'Lêze'
        },
        web_search: {
          done: 'Web trochsocht',
          pending: 'Web trochsykje',
          pendingAction: 'Trochsykje'
        },
        write_file: {
          done: 'Bestân bewurke',
          pending: 'Bestân bewurkje',
          pendingAction: 'Bewurkje'
        },
        browser_click: {
          done: 'Side-elemint klikke',
          pending: 'Side-elemint klikkjen',
          pendingAction: 'Klikkjen'
        },
        session_search_recall: {
          done: 'Sykte fergees',
          pending: 'Sykje sesje-gearich',
          pendingAction: 'Sykje'
        }
      },
      copyCommand: 'Kopie kommando',
      copyContent: 'Kopie ynhold',
      copyUrl: 'Kopie URL',
      copyResults: 'Kopie resultaten',
      copyQuery: 'Kopie sykterm',
      copyFile: 'Kopie bestân',
      copyPath: 'Kopie pad',
      outputAlt: 'Toolresultaat',
      rawResponse: 'Rûwe antwurd',
      copyActivity: 'Kopie aktiwiteit',
      recoveredOne: 'Hersteld nei 1 miskeande stap',
      failedOne: '1 stap misloed',
      statusRunning: 'Dreint',
      statusError: 'Fout',
      statusRecovered: 'Hersteld',
      statusDone: 'Klear',
      actions: {
        read: 'Lêze',
        reading: 'Lêzend',
        opened: 'Openearreld',
        opening: 'Opene',
        failedToOpen: 'Kiezen mislukke',
        searched: 'Sykte',
        searching: 'Sykje',
        ran: 'Rûn',
        running: 'Rinnend',
        ranCode: 'Kode rûn',
        runningCode: 'Skripten'
      },
      code: 'Koade',
      copyCode: 'Kode kopiaarje',
      renderingImage: 'Bilde renderje',
      copyOutput: 'Utput kopiaarje',
      recoveredMany: count => `Hersteld nei ${count} mislukte stappen`,
      failedMany: count => `${count} stappen mislearre`,
      prefixes: {
        browser: 'Blêder',
        web: 'Web'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Rinnend ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Rinnend ${action.toLowerCase()}`
      }
    },
    thread: {
      loadingSession: 'Sessie opslade',
      showEarlier: 'Eardere berjochten sjen',
      loadingResponse: 'OpenAmer is in antwurd t laden',
      thinking: "Oan't tinken",
      copy: 'Kopiear',
      refresh: 'Bywurkje',
      moreActions: 'Mear aksjes',
      branchNewChat: 'Yn in nij chat ôftakken',
      dismissError: 'Fout slute',
      readAloudFailed: 'Foarlêzen mislukt',
      preparingAudio: 'Audio t hurigen...',
      stopReading: 'Foarlêzen stoppe',
      readAloud: 'Foarlêze',
      editMessage: 'Bericht bewizigje',
      expandMessage: 'Bericht útklappen',
      scrollToBottom: 'Scroll toûn de boottom',
      stop: 'Stoppe',
      restorePrevious: 'Foarige checkpunt herstelle',
      restoreCheckpoint: 'Checkpunt herstelle',
      restoreFromHere: 'Checkpunt herstelle — opnij út dizze prompt rinne',
      restoreTitle: 'Nei dizze checkpunt herstelle?',
      restoreBody: 'Alles nei dizze prompt wurdt út it gesprek ferwiske, en de prompt rinne opnij fan hjir út.',
      restoreConfirm: 'Herstelle en opnij rinne',
      restoreNext: 'Folgjende checkpunt herstelle',
      goForward: 'Foarút gean',
      sendEdited: 'Bewurkje bericht stjoer',
      attachingFile: 'Befêstigje…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Hjoed, ${time}`,
      yesterday: time => `Ysterdeen, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway is net ferbine',
      sendFailed: 'Goedkeuringsantwurd koe net stuurd wurde',
      run: 'Rinne',
      command: 'Kommando',
      moreOptions: 'Mear goedkeuringsopsjes',
      allowSession: 'Dizze sessie tajoan',
      alwaysAllowMenu: 'Altyd tastêd…',
      jumpToApproval: 'Goedkarring nedich',
      reject: 'Ferwiderje',
      alwaysTitle: 'Altyd dizze kommando tastêd?',
      alwaysDescription: pattern =>
        `Dit füegt it “${pattern}”-patroan ta oan dyn permanente toeliste (~/.openamer/config.yaml). OpenAmer sil net wer freegje om kommando's as dizze — yn dizze sesje of yn in takomstige.`,
      alwaysAllow: 'Altyd tastêd'
    },
    clarify: {
      notReady: 'Oerbylding fersyk is noch net klear',
      gatewayDisconnected: 'OpenAmer-gatewe is net ferbûn',
      sendFailed: 'Koe net oerebylding antwurd stjoere',
      loadingQuestion: 'Fereask yn laad…',
      other: 'Oars (skriuw jo antwurd)',
      placeholder: 'Skriuw jo antwurd…',
      skip: 'Sletten',
      skipped: 'Sletten',
      continueLabel: ' trochgean',
      lateAnswer: (question, choice) => `Re: "${question}" — myn antwurd: ${choice}`,
      lateAnswerTip: 'Sk리ft dit antwurd as in folgupbericht',
      lateAnswerHint: 'Dit prompt wachtet net mear. Kizze in opsje om it as in folgupbericht te skriuven.'
    }
  },
  profiles: {
    close: 'Profielen slûte',
    nameHint: 'Kleine letters, sifers, koppeltekens en onderstreekingen. Moat mei in letter of sifer begjinne.',
    title: 'Profielen',
    search: 'Profielen sytsje...',
    loading: 'Profielen lade...',
    newProfile: 'Nij profiel',
    nameLabel: 'Namme',
    cloneFrom: 'Kloon út',
    cloneFromNone: 'Net (leeg)',
    cloneFromDesc: 'Kopieert konfiguraasje, skills en SOUL.md út it selektearre boarnprofiel.',
    cloneFromDefault: 'Kloon út it standaardprofiel',
    cloneFromDefaultDesc: 'Kopieert konfiguraasje, skills en SOUL.md út jo standaardprofiel.',
    nameRequired: 'Namme is ferplicht.',
    creating: 'Oan it meitsjen...',
    createAction: 'Profiel meitsje',
    renameTitle: 'Profiel ombenimmen',
    renameDescPrefix: 'It ombenimmen fernet de profielmap en alle wrapper-skripten yn',
    renameDescSuffix: '.',
    newNameLabel: 'Nije namme',
    renaming: 'It ombenimmen...',
    created: 'Profiel is meits',
    renamed: 'Profiel is ombenimme',
    deleted: 'Profiel is wis',
    setupCopied: 'Setupkommando is kopiearre',
    soulSaved: 'SOUL.md is opslaan',
    failedLoad: 'Koe de profielen net lade',
    failedDelete: 'Koe it profiel net wis',
    failedCopy: 'Koe de setupkommando net kopiearje',
    failedLoadSoul: 'Koe SOUL.md net lade',
    failedSaveSoul: 'Koe SOUL.md net opslaan',
    failedCreate: 'Koe it profiel net meitsje',
    failedRename: 'Koe it profiel net ombenimmen',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    allProfiles: 'Alle profilen',
    showAllProfiles: 'Toan alle profilen',
    switchToProfile: name => `Oerskeakelje nei ${name}`,
    manageProfiles: 'Profielen beheare…',
    actionsFor: name => `Aksjes foar ${name}`,
    color: 'Kleur…',
    colorFor: name => `Kleur foar ${name}`,
    setColor: color => `Kleur ynstelle ${color}`,
    autoColor: 'Automatysk',
    noProfiles: 'Noch gjin profielen.',
    selectPrompt: 'Selektearje in profyl om de details te besjen.',
    refresh: 'Profielen fernije',
    refreshing: 'Profielen wurde fernijd',
    default: 'standert',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'omjouwing',
    defaultBadge: 'Standert',
    rename: 'Kneapneame',
    renameMenu: 'Kneapneame…',
    editSoul: 'Bewurk SOUL.md…',
    copySetup: 'Setup kopiaarje',
    copying: 'Kopiaarjen...',
    modelLabel: 'Model',
    skillsLabel: 'Feardichheden',
    notSet: 'Net ynsteld',
    soulDesc: "De systeem-prompt en persona-ynstruksjes dy't yn dit profiel bakken sitte.",
    soulOptional: 'opsjonèl',
    soulPlaceholder: mode => `De systeem-prompt / persona foar dit profiel.
Lit it leeg om de standert fan ${mode} te behâlden.`,
    soulPlaceholderCloned: 'kloane',
    soulPlaceholderEmpty: 'leeg',
    unsavedChanges: 'Net opslaaide wigeande',
    loadingSoul: 'SOUL.md lade...',
    emptySoul: 'Lege SOUL.md — begjin mei it skriuwen fan de persona...',
    saving: 'Opslaanje...',
    saveSoul: 'SOUL.md bewere',
    deleteTitle: 'Profiel ferwite?',
    deleteDescPrefix: 'Dit sil ferwite ',
    deleteDescMid: ' en syn ',
    deleteDescSuffix: ' direktory ferwiere. Dit kin net ûndaan makke wurde.',
    deleting: 'Ferwieterjen...',
    createDesc: 'Profyls binne ûnôfhinklike OpenAmer omjouwings: separate konfiguraasje, vaardichheden en SOUL.md.',
    invalidName: hint => `Ongildige namme. ${hint}`
  },
  cron: {
    scheduleLabels: {
      monthly: 'Moontsels',
      hourly: 'Oersels',
      'every-15-minutes': 'Elke 15 minuten',
      custom: 'Op eigen',
      daily: 'Dei',
      weekdays: 'Wochendagen',
      weekly: 'Weklik'
    },
    scheduleHints: {
      daily: 'Elke dag om 9:00 AM',
      weekdays: 'Moandag tethers fanat 9:00 AM',
      weekly: 'Elke moandag om 9:00 AM',
      monthly: 'De earste dei fan elke moanne om 9:00 AM',
      hourly: 'Boppe elk uur',
      'every-15-minutes': 'Elke 15 minuten',
      custom: 'Cron-syntaksys of natuerlike taal'
    },
    days: {
      '0': 'Snein',
      '1': 'Moandag',
      '2': 'Tiisdei',
      '3': 'Wednessdei',
      '4': 'Donderdei',
      '5': 'Freedag',
      '6': 'Saterdei',
      '7': 'Snein'
    },
    topOfHour: 'Boppe elk uur',
    close: 'Cron slûten',
    title: 'Geplande taken',
    search: 'Sykje cron-taken...',
    loading: 'Cron-taken binne lade...',
    states: {
      enabled: 'ynûnskikt',
      scheduled: 'ynplande',
      running: 'rint',
      paused: 'pauzeerd',
      disabled: 'útskakeld',
      error: 'flater',
      completed: 'foltân'
    },
    deliveryLabels: {
      local: 'Dit desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `dei ${value}`,
    everyDayAt: time => `Elke dei om ${time}`,
    weekdaysAt: time => `Wurdagen om ${time}`,
    everyDayOfWeekAt: (day, time) => `Elke ${day} om ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Maandliks op dei ${dayOfMonth} om ${time}`,
    everyHourAt: minute => `Elke oere om :${minute}`,
    newCron: 'Nije cron',
    emptyDescNew:
      "Planje in prompt om út te fieren op in cron-útfier. OpenAmer sil it útfieren en resultaten leverje op de bestimming dy't jo kiesje.",
    emptyDescSearch: 'Probearje in bredere sykforespurning.',
    emptyTitleNew: 'Gjin plande jobs noch.',
    emptyTitleSearch: 'Gjin oerienkomsten.',
    last: 'Lêste:',
    next: 'Folgjende:',
    noRuns: 'Gjin útfier noch.',
    manage: 'Behear',
    showRuns: 'Toon útfier',
    hideRuns: 'Ferbergje útfier',
    runHistory: 'Utfierhistorje',
    actionsFor: title => `Aksjes foar ${title}`,
    actionsTitle: 'Cron-job aksjes',
    resume: 'Hâlde op cron',
    pause: 'Pauze cron',
    resumeTitle: 'Hâlde op',
    pauseTitle: 'Pauze',
    triggerNow: 'No triggerje',
    edit: 'Bewurk cron',
    deleteTitle: 'Cron-taak ferwite?',
    deleteDescPrefix: 'Dit sil ',
    deleteDescSuffix: ' permanent ferwiere. It stopet fuortendaliks mei it firen.',
    deleting: 'Ferwieterjen...',
    resumed: 'Cron wernomme',
    paused: 'Cron pause',
    triggered: 'Cron triggerd',
    deleted: 'Cron ferwiete',
    created: 'Cron oanmakke',
    updated: 'Cron opdaterd',
    failedLoad: 'Mislearre om cron-takken te lade',
    failedUpdate: 'Mislearre om cron-taak te update',
    failedTrigger: 'Mislearre om cron-taak te triggerje',
    failedDelete: 'Mislearre om cron-taak te ferwieterjen',
    failedSave: 'Mislearre om cron-taak op te slaan',
    editTitle: 'Bewurk cron-taak',
    createTitle: 'Nije cron-taak',
    editDesc: 'Update it skedule, de prompt of it leveransdoel. Wigeandingen gelde foar de folgjende run.',
    createDesc:
      'Skedulearje in prompt om automatysk te rinnen. Brûk cron-syntaks of in natuerlike frase lykas "elke 15 minuten".',
    nameLabel: 'Namme',
    namePlaceholder: 'Moarnbriefing',
    promptLabel: 'Ynstruksje',
    promptPlaceholder: 'Fatte myn ûnleasene Slack-threads zamen en stjoer my de top 5 per e-mail...',
    frequencyLabel: 'Frekwinsje',
    deliverLabel: 'Leverje oan',
    deliverNeedsHomeChannel: 'stel earst in thyskanaal yn',
    modelLabel: 'Model',
    modelDefault: 'Standert (globaal model)',
    customScheduleLabel: 'Eigen skedule',
    customPlaceholder: '0 9 * * * of wurkdagen om 9.00 oere',
    customHint: 'Cron-útdrukking, of útdrukkingen lykas "elk oere" of "wurkdagen om 9.00 oere".',
    optional: 'Opsjoneel',
    promptRequired: 'Prompt is ferplicht.',
    promptScheduleRequired: 'Prompt en skema binne ferplicht.',
    scheduleRequired: 'Skema is ferplicht.',
    scriptOnlyEditHint: 'Taak allinnich mei skript (gjin AI-prompt). Taak-id:',
    saveChanges: 'Wizigingen bewarje',
    createAction: 'Cron oanmeitsje',
    tabs: {
      jobs: 'Taken',
      blueprints: 'Blauprints'
    },
    blueprints: {
      tab: 'Blauprints',
      startFrom: 'Begjin fan',
      custom: 'Oanpast',
      subtitle: 'Kant-en-kleare automatisearrings',
      dialogDesc: 'Folje de details yn en plan it.',
      scheduleIt: 'Plan it',
      scheduling: 'Plannen...',
      scheduled: 'Blauprint pland',
      loading: 'Blauprints lade...',
      failedLoad: 'Blauprints lade mislearre',
      emptyTitle: 'Gjin blauprints beskikber',
      emptyDesc: 'Gjin automatisearringsblauprinten beskikber op dizze backend.'
    },
    runOk: 'Okee',
    runFailed: 'Mislearre'
  },
  sidebar: {
    row: {
      pin: 'Binnepin',
      unpin: 'Ofpinnen',
      copyId: 'ID kopiearje',
      export: 'Eksportearje',
      branchFrom: 'Ták',
      rename: 'Herneem',
      archive: 'Argive',
      newWindow: 'Nije finster',
      hideTabBar: 'Bânstreek fan tabbladen ferbergje',
      openInNewTab: 'In nije tabblêd iepenje',
      openInSplit: 'In split iepenje',
      copyIdFailed: 'Koe de sessie-ID net kopiearje',
      sessionActions: 'Sessie-aksjes',
      sessionRunning: 'Sessie is oan de gong',
      needsInput: 'Jo input is nedig',
      waitingForAnswer: 'Wachtet op jo antwurd',
      finishedUnread: 'Fini — net lês',
      backgroundRunning: 'Eftergrondtaken is oan de gong',
      renamed: 'Hernijd',
      renameFailed: 'Herneem mislukt',
      renameTitle: 'Sessy herneime',
      renameDesc: 'Jou dizze chat in titeken. Laat leeg om te wisen.',
      untitledPlaceholder: 'Sessy sûnder titel',
      ageNow: 'no',
      actionsFor: title => `Aksjes foar ${title}`,
      handoffOrigin: platform => `Oerdragen fan ${platform}`,
      ownedByProfile: profile => `Profyl: ${profile}`,
      untitledChat: id => `Prate ${id}`,
      ageDay: 'd',
      ageHour: 'o',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Earder hjoed',
      yesterday: 'Gister',
      thisWeek: 'Earder dizze wike',
      lastWeek: 'Foarige wike',
      thisMonth: 'Earder dizze moanne'
    },
    nav: {
      'new-session': 'Nije sesje',
      skills: 'Mooglikheden',
      messaging: 'Berjochten',
      artifacts: 'Artefakten'
    },
    searchAria: 'Sesjes sykje',
    searchPlaceholder: 'Sesjes sykje…',
    clearSearch: 'Sykjen wiskje',
    noMatch: query => `Gjin sesjes komme oerien mei “${query}”.`,
    results: 'Resultaten',
    pinned: 'Fêstset',
    sessions: 'Sesjes',
    cronJobs: 'Cron-taken',
    groupAriaGrouped: 'Sesjes as ien list toane',
    groupAriaUngrouped: 'Sesjes groepearje op wurkromte',
    showProjects: 'Projekten toane',
    showSessions: 'Sesjes toane',
    groupTitleGrouped: 'Sesjes út groep helje',
    groupTitleUngrouped: 'Groepearje op wurkromte',
    allPinned: 'Alles hjir is fêstset. Meitsje in petear los om it by resinte te toanen.',
    shiftClickHint: 'Shift-klik op in petear om it fêst te setten',
    noWorkspace: 'Gjin wurkromte',
    noProject: 'Gjin projekt',
    projectEmpty: 'Noch gjin sesjes',
    noSessions: 'Noch gjin sesjes',
    projects: {
      sectionLabel: 'Projekten',
      newButton: 'Nij projekt',
      createTitle: 'Nij projekt',
      createDesc: 'Jou in wurkromte in namme en foegje ien of mear mappen ta.',
      renameTitle: 'Projekt omneame',
      addFolderTitle: 'Map tafoegje',
      namePlaceholder: 'byg. Skunkworks',
      foldersLabel: 'Mappen',
      ideaLabel: 'Idee',
      ideaPlaceholder: 'Wêr giet dit projekt oer? (bewarre yn IDEA.md)',
      ideaGenerate: 'Idee generearje',
      ideaGenerating: 'Generearjen…',
      ideaShuffle: 'Sjabloanen trochinoarje',
      noFolders: 'Noch gjin mappen tafoege.',
      addFolder: 'Map tafoegje',
      primaryBadge: 'primêr',
      removeFolder: 'Ferwiderje',
      create: 'Oanmeitsje',
      menu: 'Projektaksjes',
      menuRename: 'Omneame',
      menuAppearance: 'Utair',
      noColor: 'Gjin kleur',
      menuAddFolder: 'Map tafoegje',
      menuSetActive: 'Aktyf meitsje',
      menuDelete: 'Fuortsmite',
      reveal: 'Toane yn map',
      copyPath: 'Paad kopiearje',
      removeFromSidebar: 'Ferbergje fan sydbalke',
      createFailed: 'Koe projekt net oanmeitsje',
      staleBackend:
        'Fernije de OpenAmer-efterkant om projekten oan te meitsjen — dyn efterkant is âlder as dizze buroblêdapp (Ynstellingen → Fernijings → Efterkant).',
      deleteConfirm:
        "Dit ferwideret it bewarre projekt út OpenAmer. Bestannen, git-repo's en wurkbeammen bliuwe ûnoantaast.",
      startWork: 'Nije wurkbeam',
      newWorktreeTitle: 'Nije wurkbeam',
      newWorktreeDesc: 'Jou de tûke in namme foar dizze wurkbeam.',
      branchPlaceholder: 'bgl. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Sykje tûken…',
      baseBranchNone: 'Gjin tûken fûn',
      startWorkFailed: 'Koe wurkbeam net oanmeitsje',
      convertBranch: 'Konvertearje in tûke…',
      convertBranchTitle: 'In tûke konvertearje',
      convertBranchDesc: 'Iepenje útcheckte tûken, of meitsje in wurkbeam foar in frije tûke.',
      convertBranchPlaceholder: 'Sykje tûken…',
      convertBranchInstead: 'In besteande tûke konvertearje',
      branchOpenExisting: 'iepen',
      branchSwitchHome: 'wikselje nei thús',
      branchCreateWorktree: 'nije wurkbeam',
      branchesLoading: 'Tûken wurde laden…',
      noBranches: 'Gjin tûken fûn',
      removeWorktree: 'Wurkbeam fuortsmite',
      removeWorktreeFailed: 'Koe de wurkbeam net fuortsmite (net-committe wizigings?)',
      removeWorktreeConfirm:
        "Smyt it fuort út git (smyt de wurkbeammap fuort; de tûke bliuwt), of ferbergje gewoan de laan yn 'e sydbalke en lit de wurkbeam op skiif stean.",
      removeWorktreeDirty:
        "Dizze worktree hat wizigings dy't noch net fêstlein binne. Twing fuortsmite (smyt dy wizigings fuort), of ferbergje gewoan de baan en hâld it op 'e skiif.",
      forceRemove: 'Twing fuortsmite',
      enter: label => `Iepenje ${label}`,
      reorder: label => `Oarderje ${label} opnij`,
      toggle: label => `Sesjes fan ${label} omskeakelje`,
      back: 'Alle projekten'
    },
    newSessionIn: label => `Nije sesje yn ${label}`,
    showMoreIn: (count, label) => `Toan ${count} mear yn ${label}`,
    loading: 'Lade…',
    loadMore: 'Mear lade',
    loadCount: step => `Lade ${step} mear`
  },
  composer: {
    message: 'Berjocht',
    placeholderStarting: 'OpenAmer start...',
    placeholderReconnecting: 'No connects mei OpenAmer…',
    placeholderFollowUp: 'Folgeberjocht stjoere',
    startVoice: 'Stimmer gesprek starten',
    queueMessage: 'Berjocht op de wacht stelle',
    steer: 'De aktive run stjoere',
    stop: 'Stoppe',
    send: 'Stûr',
    speaking: 'Sprekken',
    transcribing: 'Transkribearje',
    thinking: 'Tinken',
    muted: 'Dempt',
    listening: 'Luisterje',
    muteMic: 'Dempe de mikrofoon',
    unmuteMic: 'Net dempe de mikrofoon',
    stopListening: 'Stop mei luisteren en stûr',
    endConversation: 'Stop it stêmmegesprek',
    endShort: 'Stop',
    stopDictation: 'Stop it dictearren',
    transcribingDictation: 'Dictearren transkribearje',
    voiceDictation: 'Dictearren mei stimme',
    speakReplies: 'Antwoorden foarlês',
    stopSpeakingReplies: 'Stop mei foarlêzen fan antwoorden',
    lookupLoading: 'Sykje…',
    lookupNoMatches: 'Gjin oerkomsten.',
    lookupTry: 'Probear',
    lookupOr: 'of',
    commonCommands: "Algemiene kommando's",
    hotkeys: 'Sneltoetsen',
    helpFooter: 'opent it folledige paniel · backspace slút it',
    commandDescs: {
      '/help': "folledige list fan kommando's + sneltoetsen",
      '/clear': 'start in nije sessie',
      '/resume': 'set de foarige sessie foar',
      '/details': 'bepaal it transkriptnivo',
      '/copy': 'kopiearje de seleksje of it lêste assistintberjocht',
      '/quit': 'ferlaat OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'ferwiize fan bestannen, mappen, URLs, git',
      'composer.slash': "palet foar slachstreepkommando's",
      'composer.help': 'dizze snelle help (delete om te slûten)',
      'composer.sendNewline': 'stûr · Shift+Enter foar in nije line',
      'composer.sendQueued': 'stûr it volgende oarandeelde gebeur',
      'keybinds.openPanel': 'alle toetsenbordkôrts',
      'composer.cancel': 'slút de popover · annulear de run',
      'composer.history': 'wiksel de popover / skiednis'
    },
    attachUrlTitle: 'In URL tahefte',
    attachUrlDesc: 'OpenAmer sil de side ophelje en dizze as kontekst foar dizze turn tahefte.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'De folsle URL opnimmen, bygelyts.',
    attach: 'Tafoege',
    attachmentOnly: 'Beurt allinne mei tafoeging',
    emptyTurn: 'Lege beurt',
    editingInComposer: 'Bewurkje yn de skrivfolter',
    editingQueuedInComposer: 'Bewurkje wêzende beurt yn de skrivfolter',
    queueEdit: 'Bewurkje',
    queueSendNext: 'Folgjende',
    queueSend: 'Stuur',
    queueDelete: 'Wisk',
    queueResume: 'Hervat',
    queueResumeTip: 'Pauzeerd troch Stop — stuur de wêzende beurten fanset',
    queueStuckTitle: 'Wêzend berjocht net stuurd',
    queueStuckBody:
      'In wêzende beurt hat altyd mislukt om te sturen. It stiet noch yn de wacht — besykje it fanset te sturen.',
    previewUnavailable: 'Foarbyld net beskikbaar',
    dictating: 'Diktate',
    preparingAudio: 'Audio t prepares',
    speakingResponse: 'Antwurd útsprekke',
    readingAloud: 'Hardop lêze',
    snippets: {
      implementationPlan: {
        label: 'Implementaasjeplan',
        description: 'Bepaal foar dat jo koade oanrakke in oanpak om de diff skjin te hâlden.',
        text: 'Makk in koart implementaasjeplan foar it wizigjen fan koade.'
      },
      explainThis: {
        label: 'Explain dit',
        description: 'Rin troch hoe de selektearre koade wurket en wize nei de sleutelbestanden.',
        text: 'Explain hoe dit wurket en wize mij op de sleutelbestanden.'
      },
      codeReview: {
        label: 'Koade review',
        description: 'Kontrolear de hjoeddege wige op regressies, fergeten edge cases en miste testen.',
        text: 'Review dit asjeftalve op bugs, regressies en miste testen.'
      }
    },
    wakingProfile: profile => `${profile} wurdt wekke…`,
    newSessionPlaceholders: [
      'Wat binne wy oan it bouwen?',
      'Kie OpenAmer in task',
      'Wat is der yn dynne kop?',
      'Beskriuw watst nedich hast',
      'Wat sille wy oanpakke?',
      'Freeg wat ek mar',
      'Begin mei in doel'
    ],
    followUpPlaceholders: [
      'Stjoer in folgoefroch',
      'Voeg mear kontekst ta',
      'Ferfiine it ferzoek',
      'Wat no?',
      'Hâld it geande',
      'Push it fierder',
      'Pas oan of bliuw troch'
    ],
    stopShort: 'Ophâlde',
    queued: count => `${count} Yn de wachtrige`,
    queuedPaused: count => `${count} Yn de wachtrige — pauzearre`,
    attachments: count => `${count} taheaksel${count === 1 ? '' : 's'}`,
    previewLabel: label => `Foarbyld ${label}`,
    couldNotPreview: label => `Koe ${label} net foerbesjen`,
    removeAttachment: label => `Ferwiidere ${label}`,
    themeSuggestions: 'Desktop tema suggestjes',
    noMatchingThemes: "Gjin passende tema's.",
    themeTryPre: 'Probear ',
    themeTryPost: '.',
    attachLabel: 'Hechje oan',
    files: 'Bestannen…',
    folder: 'Map…',
    images: 'Afbyldings…',
    pasteImage: 'Plakje afbylding',
    url: 'URL…',
    promptSnippets: 'Prompt-snippets…',
    tipPre: 'Tip: typ ',
    tipPost: ' om bestannen inline te referinsjerjen.',
    snippetsTitle: 'Prompt-snippets',
    snippetsDesc: 'Kies in begjin-prompt om yn de composer te smite.',
    dropFiles: 'Smite bestannen om oan te hechjen',
    dropSession: 'Smite om dizze chat te linkjen',
    promptLab: {
      title: 'Promptlab',
      description: "Sykje, blêdzje troch tema's, of bewarje jo eigen prompts.",
      searchPlaceholder: 'Fyn prompts',
      saved: 'Bewarre prompts',
      savedEmpty: 'Noch gjin bewarre prompts',
      topicsTitle: "Tema's",
      showLess: 'Minder toane',
      showMore: 'Mear toane',
      filterAll: 'Alle',
      filterCore: 'OpenAmer',
      filterOwn: 'Myn',
      empty: 'Gjin oerienkommende prompt',
      emptyHint: 'Kies in oar tema of wiskje de sykopdracht.',
      newPrompt: 'Nije prompt',
      newPromptTitle: 'Titel',
      newPromptBody: 'Prompttekst mei [plakferfangers]',
      savePrompt: 'Prompt bewarje',
      cancelPrompt: 'Annulearje',
      bookmark: 'Prompt as blêdwizer bewarje',
      unsavePrompt: 'Blêdwizer fuortsmite',
      removePrompt: 'Prompt fuortsmite',
      suggestedByCore: 'Foarsteld troch OpenAmer',
      createdByYou: 'Troch jo makke',
      insertHint: 'op in prompt wurdt it yn de komponist ynfoege',
      topics: {
        analyze: 'Analysearje',
        ask: 'Freegje',
        assist: 'Assistearje',
        followUp: 'Opfolging',
        code: 'Koade',
        create: 'Oanmeitsje',
        edit: 'Bewurkje',
        learn: 'Learne',
        optimize: 'Optimalisearje',
        personalize: 'Personalisearje',
        prepare: 'Preparearje',
        troubleshoot: 'Problemen oplosse'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Ferlikje AI-ûnderstipe analyze mei hânmatige analyze foar [doel]: sterktes, blinde feiten, en hokker metoade wint foar hokker saak.',
          title: 'Ferlikje AI mei hânmatige analyze'
        },
        'compare-options': {
          body: 'List de foar- en neffertels fan [Opsje A] en [Opsje B] foar [projekt] tsjin de same kritear, en recommendearje dan ien mei de reden.',
          title: 'Weeg opsjes A en B tsjin elkaar'
        },
        'compare-history': {
          body: "Ferlikje hoe [projekten of oanpakken] prestearden oer [tiidsrek], en helder de leardingen dy't noch jildich binne.",
          title: 'Ferlikje eardere prestaties'
        },
        'summarize-differences': {
          body: 'Gearfje de kernferskillen tusken [tsjil 1] en [tsjil 2] foar [brûksgefall] yn in tabel: mooglikheid, kosten, ynspanning, risiko.',
          title: 'Gearfje ferskillen tusken tsjilen'
        },
        'root-cause': {
          body: "Analyzearje [symptoom] en skeid de basisoarsaak fan de efekten. Noem foar elk hypoteze de kontrole dy't it tsprûkslizings foar soe.",
          title: 'Skeid oarsaak fan symptoom'
        },
        'measure-claim': {
          body: "Myn claim is [claim]. Definiear de presize mjitting dy't it bewize of tsprûkslizings foar soe, foer it út en rapportearje it getal.",
          title: 'Turn claim yn mjitting'
        },
        'clarify-scope': {
          body: 'Foar dat jo [taak] útfierje, freeg mij de fiif fragen wêrder antwurden it ontwerp it meast sille ferwizigje.',
          title: 'Ferklearje foar it bouwen'
        },
        'challenge-assumptions': {
          body: "List alle aannames dy't dit plan makket oer [area]. Markearre hokker ferifiearre binne en hokker speculatyts.",
          title: 'Bring ferstiene aannames oan it ljocht'
        },
        'whats-missing': {
          body: 'Wat ûtbrekt hjir om [goal] dien te nean? Noem de lekkens yn bewijs, tests, dokumintaasje en foutbehanneling apart.',
          title: 'Wat ûtbrekt noch'
        },
        'decision-record': {
          body: 'Skriuw in koart beslissingstik foar [decision]: kontekst, oerwogene opsjes, keuze, gefolgen en wat it omkeare soe.',
          title: 'Skriuw in beslissingstik'
        },
        'second-opinion': {
          body: 'Doe yn as skeptysk beoardieler fan [plan of koade]. Wêr soe jy wedden dat it it earst brekt, en wat is de goedkeapste tsjerpen tsjin dat?',
          title: 'Freeg in twadde miening'
        },
        'plan-my-day': {
          body: "Sortear it iepen steande wurk yn dit projekt nei ynfloed en kies de trije dingen dy't ik hjoed moat dwaan, mei de reden foar elk.",
          title: 'Plan my deis'
        },
        'summarize-thread': {
          body: 'Gearf this gesprek gear: nommen beslissingen, iepen fragen en wat der dan ynkomt. Hâld it ûnder 150 wurden.',
          title: 'Gearf dit gesprek gear'
        },
        'draft-reply': {
          body: 'Skriuw in antwurd op [message] yn my stem: koart, feitlik, sûnder fillwurd. Noem it iene ding dat ik noch fan har nedig hawwe.',
          title: 'Skriuw in antwurd'
        },
        checklist: {
          body: 'Turn [goal] yn in oardere checklyst mei in ferifikaasjestap per item, sadat nethings sûnder bewijs as dien markeare wurde kin.',
          title: 'Turn dit yn in checklyst'
        },
        'meeting-notes': {
          body: 'Turn dizze noten yn aksjepunten mei eigener en folgjende stap, en list dan wat noch net besletten is.',
          title: 'Noten yn aksjes'
        },
        'resume-work': {
          body: 'Lês de hjoedige steat fan dit projekt en fertel my presys wêr wy bleven stân, wat ferifiearre is, en de ienige folgjende stap.',
          title: 'Fergjez wêr wy bleven stân'
        },
        'find-open-todos': {
          body: 'Syk yn dit projekt nei TODO, FIXME en halffardige koadepaden, en rangskikje se dan nei risiko as se oerlaten wurde.',
          title: 'Find de iepen einen'
        },
        'recap-session': {
          body: 'Fatymer de lêste sesje oer [topic]: wat op disk feranderde, wat allinne claimd waard, en wat noch bewijs nedig hat.',
          title: 'Fatymer de lêste sesje'
        },
        'catch-up-changes': {
          body: 'Show my wat yn dizze repo feranderd is sûnt [date of commit] en skeid gedragsferanderingen fan refactoringen en opmaak.',
          title: 'Bring by op de wizigingen'
        },
        'restore-context': {
          body: 'Bouw my kontekst foar [task] op fan de repo en de noten: wat it doet, hoe it toetsen is, en wêr it mear brekt.',
          title: 'Herstel my kontekst'
        },
        'code-review': {
          body: 'Hersjoen de huidige wiziging op regressies, wegfallen rântekens en ontbrekende toetsen. Rapportearje de bevindingen nei earnst, mei de triem en de line.',
          title: 'Koade-ôfersjoen'
        },
        'implementation-plan': {
          body: "Skriuw in koart implementaheplan foar it oanrakken fan koade: triemen, folge fan wizigingen, risiko's, en hoe elke stap ferifiearre is.",
          title: 'Implementaheplan'
        },
        'explain-this': {
          body: 'Ferklear hoe dit wurket en wize my de wichtige triemen: ynritspunt, gegevensflow en it net-ôfersichtlike part.',
          title: 'Ferklear dizze koade'
        },
        'write-tests': {
          body: "Skriuw de toetsen dy't dizze wiziging mist, yncludearje ien dy't foar de fix faalt. Run se en toon de útkom.",
          title: 'Skriuw de ontbrekende toetsen'
        },
        'find-bug': {
          body: 'Find út wêrom [symptom] bart. Formulear ien hypotees foar de tiid, bewies of ûntdek it mei in melling, en wikkel dan pas de koade.',
          title: 'Find de bug'
        },
        'tighten-diff': {
          body: "Reduseer dizze wiziging ta de lytste diff dy't it probleem oplost. List wat sêr net yn en wêrom.",
          title: 'Hâld de diff lyts'
        },
        'scaffold-feature': {
          body: 'Skaffol [feature] fan ein nei ein: gegevensmodel, ynritspunt, toetsen en dokumintaasje. Neem elk triem dat sêr oanmakket.',
          title: 'Skaffol in funksje'
        },
        'write-readme': {
          body: "Skriuw in README foar dit projekt: wat it doet, hoe't sêr draait, hoe't sêr ferifiearje is dat it wurket, en de bekende limiten.",
          title: 'Skriuw de README'
        },
        'api-endpoint': {
          body: 'Foeg in endpoint ta foar [resource]: route, falidaasje, foutgefallen en in toets per geval. Volg de besteande patroanen.',
          title: 'Foeg in endpoint ta'
        },
        'ui-component': {
          body: 'Bouw [component] mei de besteande primitieven: staten foar lade, lege, fout en fol, plus toetsenbordtoegang.',
          title: 'Bouw in UI-komponint'
        },
        'sample-data': {
          body: "Generearje realistyske samplegegevens foar [entity]: 20 rigen dy't de rântekens sichtbaar meitsje dy't de UI moat oerlibje.",
          title: 'Generearje samplegegevens'
        },
        'rename-across': {
          body: "Hearn [old name] om yn [new name] oeral wêr't it brûkt wurdt, yncludear tests, docs en config. Toon de list foar't editearren.",
          title: 'Hearn oer de hiele codebase'
        },
        'extract-function': {
          body: 'Ekstrahear [block] yn in funksje mei in namme en in test. Hâld it gedrag identiek en útleg wêrom de naam rjocht is.',
          title: 'Ekstrahear in funksje'
        },
        'migrate-api': {
          body: 'Migrear [call site] nei [new API]. List alle gedragsferskillen en dek elk mei in test.',
          title: 'Migrear nei de nije API'
        },
        'update-deps': {
          body: "Update [dependency] nei de nijste kompatibele ferzje, run de checks en rapportear wat stik brak mei de diff dy't it fixe.",
          title: 'Update de dependencies'
        },
        'format-pass': {
          body: 'Run de formatter op [path] as in aparte commit, sadat de folgjende echte feroaring lêsber is. Bewys dat de diff allinne formattearring is.',
          title: 'Allinne formattearring'
        },
        'tour-codebase': {
          body: "Geef my in lêsrondleiding troch dizze codebase: de fiif bestanden dy't it meast útlegge, yn de rjochte folger, mei foar elk in sin.",
          title: 'Rondleiding troch de codebase'
        },
        'teach-concept': {
          body: 'Lear my [concept], útstartend fan wat ik al wit oer [related thing], mei in útworked foarbyld en ien trap.',
          title: 'Lear mij it konsept'
        },
        'trace-dataflow': {
          body: "Trace [value] fan wêr't it it systeim ynkomt oant wêr't it opslagen en werand toand is. Noem elk hop neffens bestân en funksje.",
          title: 'Trace de gegevensflow'
        },
        'quiz-me': {
          body: "Quiz my oer [topic] mei fiif fragen dy't swierder wurde, en útleg dan de fragen dy't ik mis.",
          title: 'Quiz my'
        },
        'reading-list': {
          body: 'Geef my in koarte lêslist oer [topic]: earst primêre boarnen, en foar elk wat it beantwurdt en wat it net doet.',
          title: 'Gearstel in lêslist'
        },
        'profile-hotpath': {
          body: "Profile [path or function] en noem de top trije kosten mei sifers. Feroar neat foar't de meting werhert is.",
          title: 'Profile it hite paad'
        },
        'reduce-tokens': {
          body: "Halvear de tokenkosten fan [prompt or request] sûnder de dielen te ferlezen dy't it antwurd feroarje. Toon foar en nei.",
          title: 'Reduksje fan tokenkosten'
        },
        'cache-plan': {
          body: "Ontwerp de cache foar [call]: de sleutel, ynvalidisering, it risiko fan âldens en de test dy't bewijst dat in âlde lês net kin.",
          title: 'Foeg in cache ta'
        },
        'query-tuning': {
          body: 'Maken [query] fluchter en toon it plan foar en nei. As it plan net ferandert, siz dat en stop.',
          title: 'Fine-tune de query'
        },
        'bundle-size': {
          body: 'Ferklear wat [bundle] [size] groter makke hat en smurf it weg sûnder gedrag te feranderen. Bewiis it grutteferskil.',
          title: 'Make de bundle lytser'
        },
        'set-tone': {
          body: 'Fan no foar antwoord yn [tone, e.g. blunt and short]. Hâld koade en commits yn Engels.',
          title: 'Stel de toon yn'
        },
        'set-format': {
          body: 'Antwoord mei it resultaat earst, dan op it meast trije stienen tsjin. Gjin foarwurd, gjin gearfetting oan de ein.',
          title: 'Stel it antwoordformat yn'
        },
        'define-boundaries': {
          body: 'Onthâld dizze regels foar dit projekt: altyd [do this], nea [do that]. Brûk se sûnder noch te freegjen.',
          title: 'Definiear wat te dwaan en wat net'
        },
        'remember-context': {
          body: 'Bewaar dit as duurzame kontekst: [fact]. Brûk it yn takomende sesjes sûnder te freegjen.',
          title: 'Onthâld dizze kontekst'
        },
        'explain-my-style': {
          body: 'Lês myn lêste berichten en beskriuw myn wurkwize yn fiif punten, en siz my dan wat ikoan feranderje om der oan te passen.',
          title: 'Lês myn stijl'
        },
        'release-checklist': {
          body: "Skriuw de releasechecklist foar [version]: wat is ferifieard, wat komt út, wat is oankondigd, en wannear't de rollback triggeret.",
          title: 'Releasechecklist'
        },
        'migration-plan': {
          body: "Skriuw it migraasjeplan foar [change]: de oarder fan stappen, wat tûfan tûwintich kin rûn wurde sûnder problemen, en hoe't ik elke etappe ferifisearje.",
          title: 'Migraasjeplan'
        },
        'test-plan': {
          body: "Skriuw it testplan foar [feature]: de gefallen dy't ta saken binne, ien test per saak, en hokker ik earst skriuwe soe.",
          title: 'Testplan'
        },
        'risk-register': {
          body: 'List de risiken fan [plan] mei kans, ympaak en it goedkeurige earste signaal foar elk.',
          title: 'Risikoregister'
        },
        'rollback-plan': {
          body: "Skriuw it rollbackplan foar [change]: de presize stappen werom, hokker data bewarje wurde moat, en hoe't ik de rollback bewize kin.",
          title: 'Rollbackplan'
        },
        'debug-repro': {
          body: 'Bou de lytste reproduksje fan [bug] en lit sjen dat it mislearret. Gjin oplossing foardat de repro betrouber is.',
          title: 'Bou in reproduksje'
        },
        'read-stacktrace': {
          body: 'Lês dizze stacktrace, neam it earste frame dat fan ús is, en sis yn hokker steat de koade op dat punt wie.',
          title: 'Lês de stacktrace'
        },
        'flaky-test': {
          body: 'Sykje út wêrom [test] ûnbetrouber is: is it de timing, dielde steat of de omjouwing? Rapportearje it bewiis en reparearje dan de oarsaak.',
          title: 'Tem in ûnbetroubere test'
        },
        'env-diff': {
          body: "Fergelykje de omjouwing wêr't [thing] wurket mei dy wêr't it mislearret: ferzjes, paden, omjouwingsfariabelen, rjochten.",
          title: 'Fergelykje omjouwings'
        },
        'recover-state': {
          body: 'Dizze steat is stikken: [symptom]. Bepaal wat noch yntakt is, meitsje in back-up en reparearje dan mei ien ferifiearbere stap per kear.',
          title: 'Herstel in stikkene steat'
        }
      }
    }
  },
  statusStack: {
    agents: 'Aginten',
    running: 'Dreppend',
    stop: 'Stoppe',
    dismiss: 'Ofslute',
    coding: {
      title: 'Wurkboom',
      noBranch: 'Gjin tsi(j)',
      detached: 'Loskate',
      clean: 'Skjin',
      review: 'Nakijken',
      close: 'Dicht',
      openChanges: 'Wizigingen iepenmaken',
      openFile: 'Bestân iepenmaken',
      stage: 'Stagge',
      unstage: 'Stagge ûndoen',
      stageAll: 'Alles stagen',
      viewAsTree: 'As beam sjoen',
      viewAsList: 'As list sjoen',
      revert: 'Terugdraaie',
      revertAll: 'Alles terugdraaie',
      revertConfirm:
        'Wizigings oan dizze tafoe út goeie en him herstelje nei de gearcommitte steân? Dit kin net ontset wurde.',
      revertAllConfirm:
        'Alle wizigingen út goeie en de bestânden herstelje nei de gearcommitte steân? Dit kin net ontset wurde.',
      staged: 'Gestaged',
      noChanges: 'Gjin wizigingen',
      notRepo: 'Dit is net in git-repositoarium',
      noDiff: 'Gjin ferskil om te tsjinjen',
      scopeUncommitted: 'Net commite',
      scopeBranch: 'Tûken',
      scopeLastTurn: 'Lêste beurten',
      commit: 'Commitsje',
      commitAndPush: 'Commitsje & pusht',
      generateCommitMessage: 'Commitbericht generearje',
      stopGenerating: 'Stoppe mei generearren',
      createPr: 'PR meitsje',
      openPr: 'PR iepenmaken',
      ghMissing: "Ynstallear de GitHub CLI (gh) en log yn om PR's iepen te maken",
      agentShip: 'Freeg OpenAmer om in PR iepen te maken',
      agentShipPrompt:
        'Sjoch de hûdige wizigingen neffens, befêstig se mei in duidelik conventional-commit-berjocht, pûsh de tak en iepen in pull request',
      newBranch: 'Nije tak',
      worktrees: 'Werkbomen',
      changed: count => `${count} wizige`,
      ahead: count => `${count} foar`,
      behind: count => `${count} efter`,
      commitPlaceholder: 'Bericht (⌘↵ om te befestigjen)',
      branchOffFrom: base => `Nije branch fan ${base}`,
      switchTo: branch => `Switch nei ${branch}`,
      switchFailed: branch => `Koe net switchjen nei ${branch}`
    },
    background: count => `${count} Eftergrûn`,
    subagents: count => `${count} Subagint${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Taken ${done}/${total}`,
    exit: code => `ûitgong ${code}`
  },
  updates: {
    stages: {
      idle: 'It klaarmaken…',
      prepare: 'It klaarmaken…',
      fetch: 'It downloaden…',
      pull: 'Bijna klaar…',
      pydeps: 'Finalizearjen…',
      update: 'OpenAmer actualisearje…',
      rebuild: 'Desktopapp herbouwen…',
      restart: 'OpenAmer opnij starten…',
      done: 'Actualisearring klear',
      manual: 'Actualisearje fan jo terminal',
      guiSkew: 'Actualisearje de desktopapp',
      error: 'Actualisearring pauzeerd'
    },
    checking: 'Op updates sykje…',
    checkFailedTitle: 'Koe net op updates sykje',
    tryAgain: 'Probear jo nochris',
    notAvailableTitle: 'Actualisering net beskikbaar',
    unsupportedMessage: 'Dizze ferstje fan OpenAmer kin him sels net fan binnen de app actualisearje.',
    connectionRetry: 'Kontrolear jo ferbining en probear jo nochris.',
    latestBody: 'Jo brûke de lêchste ferstje.',
    latestBodyBackend: 'De backend draait de lêchste ferstje.',
    allSetTitle: 'Jo binne yn orde',
    availableTitle: 'Nieuwe actualisering beskikbaar',
    availableBody: 'In nije ferstje fan OpenAmer is klear om te ynstalen.',
    availableTitleBackend: 'Backendactualisering beskikbaar',
    availableBodyBackend: 'In nijere ferstje fan de ferbine OpenAmer-backend is klear om te ynstalen.',
    availableBodyNoChangelog:
      'In nijere ferstje is klear. Notaasjes oer de nije ferstje binne net beskikbaar foar dizze soarte ynstalling.',
    updateNow: 'Actualisear no',
    maybeLater: 'Miskien letter',
    manualTitle: 'Actualisear fan de terminal',
    manualBody:
      'Jo hawwe OpenAmer fan de kommandorige ynstalleard, dus actualisearings rûnge ek dêr. Plak dit yn jo terminal:',
    manualPickedUp: 'OpenAmer sil de nije ferstje de folgjende kear optelle as jo it starten.',
    guiSkewTitle: 'Actualisear de desktopapp',
    guiSkewBody:
      'De backend is actualisearre, mar dit pakket fan de desktopapp is net wizige. Actualisear of ynstallear de OpenAmer-desktopapp opnij (jo AppImage / .deb / .rpm) om oan te passen.',
    copy: 'Kopiear',
    moreChanges: count => `+ ${count} mear wige${count === 1 ? '' : 's'} inkludearre.`,
    copied: 'Kopieare',
    done: 'Klaar',
    applyingBody:
      'De OpenAmer updater nimt it oer yn in eigen finster en iepent OpenAmer automatysk wer as it klaar is. Please iepenje OpenAmer net sels wer terwyl it update.',
    applyingBodyBackend:
      'De remote backend past de update ta en sil herstarten. OpenAmer ferbindt automatysk wer as it wer online is.',
    applyingClose: 'Dit finster sil slute terwyl de update rint, dêrnei iepent OpenAmer himsel wer.',
    errorTitle: 'Update is net klaar',
    errorBody: 'Gjin soargen — der is neat ferlizen. Je kin it no wer probearje.',
    notNow: 'Net no',
    applyStatus: {
      preparing: 'Backend update…',
      pulling: 'Backend wurdt update…',
      restarting: 'Backend herstartet om de update te lade…',
      notAvailable: 'Update net beskikber foar dizze backend.',
      failed: 'Backend update mislukke.',
      noReturn: 'Backend is net wer online kommen. De update is miskien net foltoikend — kontrolear de backend host.'
    },
    appErrors: {
      updateLocked:
        "Update ôfbroken: in oar OpenAmer finster of in terminal dy't openamer rint hâldt dizze ynstallaasje open. Slute it en probear it opnij.",
      updateFailed: 'De fernijing is net foltôge. Gjin soargen — der is neat ferlern gien. Do kinst no opnij besykje.'
    }
  },
  install: {
    stageStates: {
      failed: 'Mislukt',
      pending: 'Wachtsje',
      running: 'Ynstelle',
      succeeded: 'Klaar',
      skipped: 'Oerslaan'
    },
    oneTimeTitle: 'OpenAmer hat in ienmalige ynstallasje nedig',
    installCommand: 'Ynstallaasjekommando',
    copyCommand: 'Kommando kopiearje',
    viewDocs: 'Ynstallaasjedokuminten besjoen',
    installTo: 'Sil ynstalleare yn',
    retryAfterRun: 'Ik haw it útfurd -- opnij try',
    setupChoiceTitle: 'OpenAmer Desktop ynstelle',
    setupChoiceDesc:
      "Ferbine dizze applikaasje mei in OpenAmer-gateway dy't jo al rúnt, of ynstallearje OpenAmer lokaal op dizze kompjûter.",
    connectExistingTitle: 'Ferbine mei bestaande OpenAmer',
    connectExistingShort: 'Ferbine mei bestaande',
    connectExistingDesc:
      'Brûk in backend op afstan mei in sesjetoken of oanmelden fia de browser. Der sil gjin lokale ynstallasje starte.',
    installLocalTitle: 'Ynstallearje OpenAmer lokaal',
    installLocalDesc: 'Download OpenAmer, meitsje in Python-miljeu en rún de backend op dizze kompjûter.',
    localStartUnavailable:
      'De lokale ynstallasje koe net starte. Start OpenAmer Desktop opnij en probearje it nochris.',
    remoteSetupTitle: 'Ferbine mei bestaande OpenAmer',
    remoteSetupDesc:
      'Yn de gateway-URL yn. OpenAmer Desktop sJoet út of der in token of oanmelden fia de browser nedig is.',
    remoteUrlTitle: 'Gateway-URL',
    remoteUrlDesc: 'Brûk de basis-URL fan de OpenAmer-gateway, mei https:// as it om in remote gateway giet.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    failedDesc:
      'Ien fan de ynstallatijestappen is mislukt. Op Windows kin dit barre as in oar OpenAmer CLI- of desktopproces rint. Stop alle rinnende OpenAmer-proses en probear it noch in. Besjoch de details hjironder of it desktoplog foar it folledige transkript.',
    activeDesc:
      'Dit is ien kear ynsetting. De OpenAmer-ynstaller is ôfhanklikheden yn downloads en stelt jo maschine yn. Lettere startsels soeje dizze stap oerslaan.',
    fetchingManifest: 'Ynstaller-manifest ophelje...',
    error: 'Fout',
    hideOutput: 'Ynstallerútfoer ferbergje',
    showOutput: 'Ynstallerútfoer toon',
    noOutput: 'Noch gjin útfoer.',
    cancelling: 'Annulearje...',
    cancelInstall: 'Ynstallasje annulearje',
    transcriptSaved: 'Volledig transkript opslugen nei',
    copiedOutput: 'Kopieëre!',
    copyOutput: 'Útfoer kopiearje',
    reloadRetry: 'Opnij lade en opnij probearje',
    unsupportedDesc: platform =>
      `Automatyske ynstallaasje by de earste start is noch net beskikber op ${platform}. Iepenje Terminal en fier it kommando hjirûnder út, start dizze app dan opnij. By folgjende starts wurdt dizze stap oerslein.`,
    probing: 'Gateway-autentikaasje detectearje...',
    probeError: 'Koe dat OpenAmer-gateway net berikke.',
    identityProvider: 'jou identiteitsprovider',
    authTitle: 'Autentikaasje',
    authNeedsOauth: provider => `Meld dy oan mei ${provider} foardat do dizze tagongspoarte testest.`,
    authSignedIn: 'Browser-ynmelding foltôge.',
    connected: 'Ferbine',
    signIn: 'Meld oan',
    signInWith: provider => `Meld dy oan mei ${provider}`,
    enterUrlFirst: 'Fier earst in gateway-URL yn.',
    signInIncomplete: 'It oanmeldingsfinster is sluten foardat autentikaasje foltôge wie.',
    tokenTitle: 'Sesje-token',
    tokenDesc: 'Plak it sesje-token fan it ferne gateway .env-bestân.',
    pasteSessionToken: 'Plak sesje-token',
    incompleteSignInTest: 'Meld oan foar it testen fan dit OAuth-gateway.',
    incompleteTokenTest: 'Fier in sesje-token yn foardat jo dit gateway test.',
    testConnection: 'Test ferbining',
    testSucceeded: (baseUrl, version) => `Ferbûn mei ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Tapasse en ferbine opnij',
    backToSetup: 'Terug',
    failedTitle: 'Installasje mislearre',
    settingUpTitle: 'Opstelle fan OpenAmer Agent',
    finishingTitle: 'Oanslach',
    progress: (completed, total) => `${completed} fan ${total} stappen foltôge`,
    currentStage: stage => ` -- no: ${stage}`,
    lines: count => `${count} rigel${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Laten wy jo ynstelle mei OpenAmer Agent',
    headerDesc: 'Ferbine in modelprovider om te begjinne selspraken. De meeste opsjes binne in klik út.',
    preparingInstall: 'OpenAmer finishet de ynstallasje. Dit duwt mearstal minder dan in minút by de earste start.',
    starting: 'OpenAmer opskakke…',
    lookingUpProviders: 'Providers opsoeken...',
    collapse: 'Ynklappe',
    otherProviders: 'Oare providers',
    getKey: 'Krijg in sleutel',
    replaceCurrent: 'Huidige wearde ferwenge',
    pasteApiKey: 'API-sleutel plakke',
    localApiKeyPlaceholder: 'API-sleutel (optioneel — allere as dyn endpoint ien freget)',
    couldNotSave: 'Koe de oanmeldingsgegevens net opslaan.',
    connecting: 'Oan it ferbine',
    update: 'Bywurkje',
    flowSubtitles: {
      pkce: 'Opent jo browser om oan te melden, en giet dan troch hjir',
      device_code: 'Opent in ferificingspage yn jo browser — OpenAmer ferbinet automatysk',
      external: 'Meld ien kear oan yn jo terminal, en kom dan terug nei de chat'
    },
    signInFailed: 'Oanmellen mislukke. Besyk it opnij.',
    pickDifferentProvider: 'Kies in oare leverancier',
    authorizeThere: 'Autorisearje OpenAmer dêr.',
    copyAuthCode: 'Kopiearje de autorisaasjekoade en plak it hjir ûnder.',
    pasteAuthCode: 'Autorisaasjekoade plakke',
    reopenAuthPage: 'Autorisaasjepage opnij iepen',
    reopenSignInPage: 'Oanmeldingspage opnij iepen',
    waitingAuthorize: 'Wachtet op jo om te autorisearjen...',
    signedIn: 'Ik haw me oangemeld',
    reopenVerification: 'Ferificingspage opnij iepen',
    haveApiKey: 'Ik haw in API-sleutel',
    chooseLater: 'Ik sil in provider letter kies',
    recommended: 'Oanbefald',
    connected: 'Ferbine',
    featuredPitch: 'Ien abonnemint, 300+ frontier-modellen — de oanbefalde manier om OpenAmer te draaien',
    fireworksPitch: 'Direkte model-API — Fireworks-hosted frontier-modellen',
    openRouterPitch: 'Ien sleutel, hûnderten modellen — in solide standert',
    apiKeyOptions: {
      fireworks: {
        short: 'direkte model-API',
        description: 'Direkte tagong ta modellen hosted by Fireworks AI.'
      },
      openrouter: {
        short: 'ien sleutel, folle modellen',
        description: 'Hostet hûnderten modellen achter ien sleutel. Goed standert foar nije installaasjes'
      },
      openai: {
        short: 'GPT-klasse modellen',
        description: 'Direkte tagong ta OpenAI-modellen.'
      },
      gemini: {
        short: 'Gemini-modellen',
        description: 'Direkte tagong ta Google Gemini-modellen.'
      },
      xai: {
        short: 'Grok-modellen',
        description: 'Direkte tagong ta xAI Grok-modellen.'
      },
      local: {
        short: 'sels hoste',
        description:
          'Wiis OpenAmer nei in lokaal of sels hostearre OpenAI-kompatibel einpunt (vLLM, llama.cpp, Ollama, ensfh.).'
      }
    },
    backToSignIn: 'Werom nei oanmelden',
    startingSignIn: provider => `Oanmelden foar ${provider} begjint...`,
    verifyingCode: provider => `Dyn koade ferifiearje mei ${provider}...`,
    connectedProvider: provider => `${provider} ferbûn`,
    connectedPicking: provider => `${provider} ferbûn. Standertmodel kieze...`,
    signInWith: provider => `Oanmelde mei ${provider}`,
    openedBrowser: provider => `Wy hawwe ${provider} yn dyn browser iepene.`,
    autoBrowser: provider =>
      `Wy hawwe ${provider} yn dyn browser iepene. Autorisearje OpenAmer dêr en do wurdst automatysk ferbûn — neat om te kopiearjen of te plakken.`,
    externalPending: provider =>
      `${provider} meldt oan fia syn eigen CLI. Fier dit kommando út yn in terminal, kom dan werom en kies "Ik haw my oanmeld":`,
    deviceCodeOpened: provider => `Wy hawwe ${provider} yn dyn browser iepene. Fier dêr dizze koade yn:`,
    copy: 'Kopiearje',
    defaultModel: 'Standertmodel',
    freeTier: 'Fergeesnivo',
    pro: 'Pro',
    free: 'Fergees',
    price: (input, output) => `${input} yn / ${output} út per Mtok`,
    change: 'Feroarje',
    startChatting: 'Begjin',
    docs: provider => `${provider} dokumintaasje`
  },
  modelVisibility: {
    title: 'Modellen',
    search: 'Modelle sytsje',
    noAuthenticatedProviders: 'Gjin authentisearre providers.',
    addProvider: 'Provider tafoege…'
  },
  rightSidebar: {
    noFolderSelected: 'Gjin map selektearre',
    changeCwdTitle: 'De wurkarrige wikkelje',
    remotePickerTitle: 'Kies in ôffremde map',
    remotePickerDescription: 'Blêder troch de mappen op de keppelde backend.',
    remotePickerSelect: 'Map selektearre',
    openFolder: 'Map iepenje',
    refreshTree: 'Bestânsbeamster opnij lade',
    collapseAll: 'Alle mappen ynklappe',
    previewUnavailable: 'Foarwertoane net beskikbaar',
    noProjectTitle: 'Gjin projekt',
    noProjectBody: 'Iepenje in projekt om de bestanden te trotsen en de wrizingen te besjoen.',
    noProjectOpen: 'Gjin projekt iepen',
    noDiffs: 'Gjin ferskillingen',
    unreadableTitle: 'Net lêsbaar',
    emptyTitle: 'Leeg',
    emptyBody: 'Dizze map is leeg.',
    treeErrorTitle: 'Fout yn de beamster',
    treeErrorBody: 'By it weergeefan fan dizze map is in fout ûnstan yn de bestânsbeamster.',
    tryAgain: 'Probear it nochris',
    loadingTree: 'Bestânsbeamster oan it laden',
    aria: 'Rechter sybalk',
    panelsAria: 'Panielen fan de rjochter sybalk',
    files: 'Bestânsysteem',
    terminal: 'Terminal',
    folderTip: cwd => `${cwd} — klik om map te feroarjen`,
    couldNotPreview: path => `Koe ${path} net foarbyldigje`,
    unreadableBody: error => `Koe dizze map net lêze (${error}).`,
    loadingFiles: 'Bestannen lade',
    terminalHide: 'Terminal ferbergje',
    terminalsAria: 'Terminalen',
    terminalNew: 'Nije terminal',
    terminalCloseOthers: 'Oaren slute',
    terminalCloseAll: 'Alles slute',
    addToChat: 'Tafoegje oan petear'
  },
  preview: {
    renderedPreview: 'FOARBYLD',
    diff: 'FERSKIL',
    unknownSize: 'onbekende grutte',
    binaryTitle: 'Dit lykt in in binaire bestân',
    largeTitle: 'Dit bestân is grut',
    previewAnyway: 'Foarbyld hoe dan ek',
    truncated: 'De earste 512 KB binne sichtbaar.',
    noInlineTitle: 'Gjin inline foarbylding',
    edit: 'Bewurk',
    editing: 'Bewurking',
    unsavedChanges: 'Onbewarre wizigingen',
    diskChangedTitle: 'Bestân is feroare op skijf',
    diskChangedBody:
      'Dit bestân is feroareder sûnder dat jo it openden. Oferskriuw it mei jo eigen ferzje, of goa jo wizigingen weg en laad it opnij?',
    overwrite: 'Oferskriuw',
    discardReload: 'Weggoa en opnij lade',
    console: {
      deselect: 'Seleksje opheffe',
      select: 'Item selektearje',
      copyFailed: 'Koe konsole-útset net kopiearje',
      copyEntry: 'Kopiearje dit item',
      sendEntry: 'Stjoer dizze yntrag nei chat',
      resize: 'Grutte oanpasse foarfoarblêd',
      title: 'Foarbyld Console',
      sendToChat: 'Stjoer nei chat',
      copySelected: 'Kopiearje selektearre nei klembord',
      copyAll: 'Kopiearje alles nei klembord',
      copy: 'Kopiearje',
      clear: 'Wiskje',
      empty: 'Noch gjin console berjochten.',
      promptHeader: 'Foarbyld console:',
      sentTitle: 'Stjoerd nei chat',
      messages: count => `${count} konsolberjochten`,
      selected: count => `${count} selektearre`,
      sentMessage: count => `${count} logregel${count === 1 ? 'y' : 'ies'} tafoege oan it ynfierfak`
    },
    web: {
      hideConsole: 'Foarbyldingskonsool ferhearje',
      showConsole: 'Foarbyldingskonsool toon',
      hideDevTools: 'Foarbyldings-DevTools ferhearje',
      openDevTools: 'Foarbyldings-DevTools iepenje',
      unknownError: 'Onbekende flater',
      restartedTitle: 'Foarbyldingsserver is opnij start',
      reloadingNow: 'Foarbylding wurdt no herladen.',
      restartFailedTitle: 'Foarbylding opnij starten mislukt',
      restartFailedMessage: 'OpenAmer koe de server net opnij starten.',
      stillWorking:
        'OpenAmer wurdt noch al wurket, mar der is noch gjin resultaat fan it opnij starten gearriveerd. It serverkommando kin miskien op de foargrûn rinne.',
      workspaceReloading: 'Wurkromme is fan wizer ferandert, foarbylding wurdt herladen',
      moduleMimeDescription:
        'Module-skriften wurde mei de wronge MIME-type tsjinjeand. Dat betekent meastal dat in statyske bestânsserver in Vite/React-app tsjinjochtet yn pl fan de ûntwikkelingsserver fan it projekt.',
      unreachableDescription: 'De foarbyldingspagina koe net berikkt wurde.',
      fallbackTitle: 'Foarbylding',
      appFailedToBoot: 'Foarbyld app kon net opstarten',
      serverNotFound: 'Server net fûn',
      failedToLoad: 'Foarbyld kon net lade',
      tryAgain: 'Besykje nochris',
      restarting: 'OpenAmer is opnij starte...',
      askRestart: 'Freegje OpenAmer om de server opnij te starten',
      restartingTitle: 'Opnij starte foarbyld server',
      restartingMessage: 'OpenAmer wurket yn de eftergrûn. Besjoch de foarbyld console foar foarbyld.',
      restartFailed: 'Server opnij starte mislearre',
      lookingRestart: taskId => `OpenAmer siket in foarbyldserver om opnij te starten (${taskId})`,
      startRestartFailed: message => `Koe it opnij starten fan de server net begjinne: ${message}`,
      finishedRestarting: message =>
        `OpenAmer is klear mei it opnij starten fan de foarbyldserver${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Opnij starten fan server mislearre: ${message}`,
      fileChanged: url => `Bestân feroare, foarbyld opnij laden: ${url}`,
      filesChanged: (count, url) => `${count} bestânsferoarings, foarbyld opnij laden: ${url}`,
      watchFailed: message => `Koe it foarbyldbestân net folgje: ${message}`,
      loadFailedConsole: (code, message) => `Laden mislearre${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Iepenje ${url}`
    },
    closeOthers: 'Oaren sluten',
    closeToRight: 'Sluten nei rjochter',
    closeAll: 'Alle sluten',
    closePane: 'Sluten foarfoarblêd',
    loading: 'Foarbyld lade',
    unavailable: 'Foarbyld net beskikber',
    opening: 'Oppen...',
    hide: 'Ferbergje',
    openPreview: 'Foarbyld iepenje',
    openInBrowser: 'Iepenje yn browser',
    sourceLineTitle: 'Klik om te selektearjen · shift-klik om te fergrutsjen · sleep nei komponint',
    source: 'BRON',
    tab: 'Foarbyld',
    closeTab: label => `Slute ${label}`,
    linkHint: '⌘/Ctrl-klik foar foarbyldpaniel',
    binaryBody: label => `It foarbyldjen fan ${label} kin ûnlêsbere tekst toane.`,
    largeBody: (label, size) => `${label} is ${size}. OpenAmer sil allinnich de earste 512 KB toane.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} kin noch altyd as kontekst tafoege wurde.`,
    saveFailed: message => `Koe net bewarje: ${message}`
  },
  zones: {
    showHeader: 'Kop toon',
    hideHeader: 'Kop ferhearje',
    minimize: 'Minimalizearje',
    restore: 'Herstelje',
    closeRunningTitle: 'Tabblêd dat noch rint slûten?',
    closeRunningBody:
      'Dit gesprek wurdt noch al útfierd (of wachtet op jo ynfo). It tabblêd slûten ferberget it — de sesje hâldt syn foarûnthâld en kin fan út de sidebalk wer geopend wurde.',
    editorHintPost: 'draait de line om · sleep oer sones om gear te foegjen · sleep gearneande rânen om te skalen',
    templateColumns: 'Kolommen',
    templateRows: 'Rigen',
    templateGrid: 'Raster',
    templatePriority: 'Prioriteit',
    saveApply: 'Sûbe & tapasse',
    notExpressible: 'dizze rangskikking slút yn (tsjiltskiver) — noch net as splitsingen ynder yn te drukken',
    closeRunningConfirm: 'Tab sluten',
    closeOthers: 'Oaren sluten',
    closeToRight: 'Sluten nei rjochter',
    closeAll: 'Alle sluten',
    newSessionTab: 'Nije sesje tab',
    dirUp: 'om',
    dirDown: 'nein',
    split: dir => `Splitsje ${dir}`,
    move: dir => `Ferpleatse ${dir}`,
    dirLeft: 'links',
    dirRight: 'rjochts',
    pluginDisabled: pluginId => `Plugin "${pluginId}" útskeakele`,
    pluginDisabledBody: 'Skeakelje it wer yn by Ynstellingen → Plugins om it paniel werom te bringen.',
    missingPane: paneId => `ûntbrekkend paniel: ${paneId}`,
    editTitle: 'Yndielings',
    editHint: 'Kies in yndieling, of sleep panielen tusken sônes. Rjochtsklik op in sône om te splitsen.',
    reset: 'Weromsette',
    templates: 'Sjablonen',
    custom: 'Oanpast',
    newGridLayout: 'Nije rjochting-ûnderbou',
    saveCurrentAs: 'Bewarje hjoeddeistige rangschikking as sjabloan',
    nameLayoutPlaceholder: 'Noem dizze lay-out…',
    deletePreset: name => `Ferwiderje ${name}`,
    zoneEditorTitle: 'Zone bewurker',
    editorHintPre: 'Klik om te splitse ·',
    zoneTag: index => `sône ${index}`,
    mergeZones: count => `Gearfoegje ${count} sônes`,
    customZoneName: count => `Oanpaste ${count}-sône`,
    layoutNamePlaceholder: fallback => `Layoutnamme (${fallback})`,
    zoneCount: count => `${count} sônes`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer-gateway is net ferbine',
    sudoSendFailed: 'Konnen sudo-wachtwurd net sturen',
    secretSendFailed: 'Kin net geheim ferstjoere',
    sudoTitle: 'Administrator wachtwurd',
    sudoDesc:
      'OpenAmer nedet jo sudo-wachtwurd om in privilezearre opdracht út te fieren. It wurdt allinnich stjoerd nei jo lokale agent.',
    sudoPlaceholder: 'sudo-wachtwurd',
    secretTitle: 'Geheim nedich',
    secretDesc: 'OpenAmer nedet in kredintje om troch te gean.',
    secretPlaceholder: 'Geheim wearde'
  },
  ui: {
    search: {
      clear: 'Syk opferje'
    },
    pagination: {
      label: 'Paginasyng',
      previous: 'Foar',
      previousAria: 'Nei foarige side',
      next: 'Folgjende',
      nextAria: 'Nei folgjende side'
    },
    sidebar: {
      title: 'Sidebalk',
      description: 'Lit mobile sidebalk sjen.',
      toggle: 'Sidebalk oan/útfankje'
    }
  },
  billingBlock: {
    titleOpenamer: 'Geen OpenAmer-kredieten mear',
    fallbackMessage: 'Jo account is leeg. Foeg kredieten ta om troch te gean.',
    openBilling: 'Facturering iepenmaken',
    addCredits: 'Kredieten tafoege',
    dismiss: 'Sluit',
    titleProvider: provider => `Kreditten op — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Sidebalk ferbergje',
    showSidebar: 'Sidebalk totsjen',
    search: 'Syk',
    searchTitle: 'Syk nei sessies, sichten en aksjes',
    swapSidebarSides: 'Sidebalkkants omwissele',
    swapSidebarSidesTitle: 'Wissel de kanten fan sessies en bestânsykker',
    hideRightSidebar: 'Rjochts sidebalk ferbergje',
    showRightSidebar: 'Rjochts sidebalk totsjen',
    muteHaptics: 'Trillingen dempe',
    unmuteHaptics: 'Trillingen yndempen',
    openSettings: 'Ynstellingen iepenmaken',
    openStarmap: 'Gearheidsgrafiek iepenmaken',
    openKeybinds: 'Toetsenbordfluiken',
    layoutEditor: 'Lay-outbewerker',
    layoutEditorTitle: 'Lay-outbewerker — ⌘-klik herstelt de lay-out',
    minimize: 'Minimalisearje',
    maximize: 'Maksimalisearje',
    closeWindow: 'Slute'
  },
  language: {
    label: 'Taal',
    description: 'Kies de taal foar de desktopynterfaas.',
    saving: 'Taal opslaan…',
    saveError: 'Taalupdate mislukt',
    switchTo: 'Taal wikkelje',
    searchPlaceholder: 'Talen sykje…',
    noResults: 'Gjin talen fûn'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Software-rendering aktive — remote display ûntdekt (${reason}). GPU-fersnelling is útskeake om flikkeren te foarkommen.`
  },
  artifacts: {
    search: 'Sykje artefakten...',
    refresh: 'Ferfarskje artefakten',
    refreshing: 'Artefakten wurde ferfarske',
    indexing: 'Resinte sesje-artefakten wurde yndekse',
    tabAll: 'Alle',
    tabImages: 'Ofbylden',
    tabFiles: 'Bestannen',
    tabLinks: 'Keppelingen',
    noArtifactsTitle: 'Gjin artefakten fûn',
    noArtifactsDesc: 'Generearre ofbylden en bestânútfieringen ferskine hjir as sesjes se produsearje.',
    failedLoad: 'Laden fan artefakten mislearre',
    openFailed: 'Iepenjen mislearre',
    itemsImage: 'ôfbylden',
    itemsLink: 'keppelings',
    itemsFile: 'bestannen',
    itemsGeneric: 'eleminten',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} fan ${total}`,
    goToPage: (itemLabel, page) => `Gean nei ${itemLabel} side ${page}`,
    colTitleLink: 'Keppelingstitel',
    colTitleFile: 'Namme',
    colTitleDefault: 'Titel / namme',
    colLocationLink: 'URL',
    colLocationFile: 'Paad',
    colLocationDefault: 'Lokaasje',
    colSession: 'Sesje',
    kindImage: 'ôfbylding',
    kindFile: 'bestân',
    kindLink: 'keppeling',
    chat: 'Petear',
    copyUrl: 'URL kopiearje',
    copyPath: 'Paad kopiearje'
  },
  modelPicker: {
    title: 'Model wikselje',
    current: 'aktyf:',
    unknown: '(ûnbekend)',
    search: 'Filter oanbieders en modellen...',
    noModels: 'Gjin modellen fûn.',
    addProvider: 'Oanbieder tafoegje',
    loadFailed: 'Koe modellen net lade',
    noAuthenticatedProviders: 'Gjin autentisearre oanbieders.',
    pro: 'Pro',
    proNeedsSubscription: 'Pro-modellen hawwe in betelle OpenAmer-abonnemint nedich.',
    free: 'Fergees',
    freeTier: 'Fergees nivo',
    priceTitle: 'Priis foar ynfier / útfier per miljoen tokens',
    wasPrice: 'wie'
  },
  desktop: {
    audioReadFailed: 'Kin net opnommen audio lêze',
    sessionUnavailable: 'Sesje net beskikber',
    createSessionFailed: 'Kin net in nije sesje oanmeitsje',
    promptFailed: 'Prompt mislearre',
    providerCredentialRequired: 'Foegje in provider kredintje ta foardat jo earste berjocht ferstjoere.',
    emptySlashCommand: 'leech slash-kommando',
    desktopCommands: "Desktop-kommando's",
    skillCommandsAvailable: count => `${count} feardigensopdrachten beskikber.`,
    warningLine: message => `warskôging: ${message}`,
    yoloArmed: 'YOLO aktiver foar dizze chat',
    yoloOff: 'YOLO útskeakelje',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} foar dizze sesje`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Koe YOLO net skakelje',
    profileStatus: current =>
      `Profil: ${current}. Brûk /profile <namme> of de "Nije sesje"-kieser om in chat yn in oar profiel te begjinnen.`,
    unknownProfile: 'Unbekend profyl',
    noProfileNamed: (target, available) => `Gjin profiel mei de namme "${target}". Beskikber: ${available}`,
    newChatsProfile: name => `Nije chats sille profiel ${name} brûke.`,
    setProfileFailed: 'Profyl net ynstelle',
    sttDisabled: 'Spraak-yn-tekst is útskeakele yn ynstellings.',
    stopFailed: 'Stoppen mislearre',
    regenerateFailed: 'Opnij generearje mislearre',
    editFailed: 'Bewurkje mislearre',
    resumeFailed: 'Hertie mislearre',
    resumeStrandedTitle: 'Koe dizze sessje net lade',
    resumeStrandedBody:
      'De ferbining mei dizze sessje mislearre en automatiske herprobeaien ferlieze. Kontrolearje dat de gateway rjochtsjitt, en probearje it nochris.',
    resumeRetry: 'Opnij probearje',
    nothingToBranch: 'Gjin fan te takken',
    branchNeedsChat: 'Start of hertearje in chat foardat takken.',
    sessionBusy: 'Sessie besyk',
    branchStopCurrent: 'Stopje de hjoeddeistige beurt foardat dizze chat takke wurdt.',
    branchNoText: 'Dizze berjocht hat gjin tekst om fan te takken.',
    branchTitle: n => `Kontekst: Branch #${n}`,
    branchFailed: 'Takken mislearre',
    deleteFailed: 'Wiskje mislearre',
    archived: 'Archiverd',
    archiveFailed: 'Archiveren mislearre',
    cwdChangeFailed: 'Werken map feroaring mislearre',
    cwdStagedTitle: 'Werken map staged',
    cwdStagedMessage: 'Restartje de backend om cwd feroaringen ta te passen op dizze aktive sessje.',
    modelSwitchFailed: 'Model skifte mislearre',
    sessionExported: 'Sessie eksportearre',
    sessionExportFailed: 'Koe gjin sessie eksportearje',
    imageSaved: 'Oansicht bewarre',
    downloadStarted: 'Download begûn',
    restartToUseSaveImage: 'Restart OpenAmer Desktop om Save Image te brûken.',
    restartToSaveImages: 'Restart OpenAmer Desktop om ôfbyldingen te bewarjen.',
    imageDownloadFailed: 'Oansicht download mislearre',
    openImage: 'Oansicht iepenje',
    downloadImage: 'Oansicht downloade',
    savingImage: 'Oansicht bewarje',
    imagePreviewFailed: 'Oansicht foar-werjaan mislearre',
    imageAttach: 'Oansicht taheakje',
    imageWriteFailed: 'Mislearre om ôfbylding op disk te skriuwen.',
    imageAttachFailed: 'Oanheak ôfbylding mislearre',
    attachImages: 'Oanheak ôfbyldingen',
    clipboard: 'Klembord',
    noClipboardImage: 'Gjin ôfbylding fûn yn klembord',
    clipboardPasteFailed: 'Klembord plakken mislearre',
    dropFiles: 'Bestannen dropje',
    handoff: {
      pickPlatform: 'Kies in bestimming',
      success: platform => `Oerdragen oan ${platform}. Resume hjir op elk momint.`,
      systemNote: platform => `↻ Oerdragen oan ${platform} — resume hjir op elk momint.`,
      failed: error => `Oerdragen mislukke: ${error}`,
      timedOut: 'Tyd út wachtend op de gateway. Is `openamer gateway` oan it wurk?'
    }
  },
  errors: {
    genericFailure: 'Iets is mislearre',
    boundaryTitle: 'Iets ferbroke yn de ynterface',
    boundaryDesc: 'De skerm stuit op in ûnferwachte flater. Jo chats en ynstellingen binne feilich.',
    reloadWindow: 'Herlaad finster',
    openLogs: 'Open logboeken'
  },
  menu: {
    file: 'Bestân',
    view: 'Kykje',
    agent: 'Agint',
    help: 'Hulp',
    newSession: 'Nije sesje',
    settings: 'Ynstellingen',
    sidebar: 'Sijbalk',
    fileBrowser: 'Bestânbrowser',
    layoutEditor: 'Layout-editor',
    skills: 'Feardichheden',
    cron: 'Plande opdrachten',
    profiles: 'Profylen',
    agents: 'Aginten',
    artifacts: 'Artefakten',
    keybinds: 'Toetsbord-sneltoetsen',
    about: 'Oer OpenAmer',
    search: 'Sykje',
    language: 'Taal',
    theme: 'Tema',
    themeLight: 'Licht',
    themeDark: ' diastere',
    themeSystem: 'Systeem'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent is klear.',
          'Wat bouwe wy hjoed?',
          'Begjin ea en ear.',
          'Dyn wurkromme, ien prompt út.',
          'Klear as doe it binst.'
        ],
        bodies: [
          'Stel in fraach, plak in foutmelding, of wiis my nei in repo. Ik kin kode lêze, tools rûnne en dy helpe mei it leverjen.',
          'Beskriuive de taak yn dyn eigen wurden. Ik kizze de goede tools, lit myn plan útlêgge en check yn foardat ik riskante stappen set.',
          'Smite in bestânspad, in traceback, of in ruw idee. Ik sil ûndersykje, folgjende stappen foarstelle en sjen dat alles weromdraaie kin.',
          "Sykje yn de repo, bestannen bewurkje, tests rûnne, PR's iepenje. Fertel my it doel en ik regel it mechanyske part.",
          'Typ in taak, fraach of snippet. Ik onthou de sesje, neam my boarne en stop om te fraegjen as ik ûnsekker bin.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ wêrop binne wy hacking?',
          '*rekket út* klear om te kodearjen, nya',
          'mrrp! nije sesje iepened',
          'stert omheech, klauwen yn',
          'nyaaa~ openamer meldet him'
        ],
        bodies: [
          'plak in bestân, krabbel nei in bug, of smite my in repo. ik spring op mislukte tests en lit skone diffs efter, nyan~',
          'beskriuive de taak. ik patch, test en purr oer dyn PR. pas op - ik knabbel oan ûnbrûkte imports!',
          'jaan my in doel en ik chase it troch de codebase. lêze, bewurkje, rûnne - alles mei in triljende stert.',
          'plak in fout of in plan. ik debug as ik jacht: stil, grundich, mei in hânfull zoomies hin en wer.',
          'siz it wurd en ik lês dyn bestannen, doch dyn tests, en krûp yn dyn branch mei in kreaze commit.'
        ]
      },
      concise: {
        headlines: ['Gereed.', 'Wachtsje op ynfier', 'Gean.', 'Yn ôfwachting', 'Dyn beurt'],
        bodies: [
          'Beskriuw de taak. Ik doch it.',
          'Plak koade, flaters of in doel. Koarte antwurden, flugge bewurkings.',
          'Freegje. Ik lês bestannen, doch tests, leverje patches. Gjin opfolling.',
          'Ien rigel is genôch. Ik wreidzje allinnich út as it fan belang is.',
          'Opdracht, fraach of bestânspad. Ik regel de rest.'
        ]
      },
      creative: {
        headlines: [
          'In leech repo, in wachtende cursor',
          'Farsk kanvas, waarme kompiler',
          'Litte we wat meitsje',
          'Nij bestân, nije mooglikheden',
          'De muze is oansletten'
        ],
        bodies: [
          'Wat sille wy bouwe? Plak in idee, in heal stikkene funksje of in dream. Ik skets it ta foarm.',
          "Jou my in fonk - in funksje, in werstrukturearring, in wyld prototype - en ik meitsje der koade fan dy'tst draaie kinst.",
          "Beskriuw it ding dat noch net bestiet. Ik helje tests, bestannen en API's byinoar ta in wurkjend konsept.",
          "Bring in bedoeling, gjin spesifikaasje. Wy kinne rap in prototype meitsje, letter ferfine, en de wrâld yn 'e marzjes oerskriuwe.",
          'Fertel my watst efternei sittest. Ik remiks foarbylden, pas koadestikjes oan en lit in skjinne commit efter.'
        ]
      },
      helpful: {
        headlines: [
          'Reed as do.',
          'Hoe kin ik hjoed helpe?',
          'Litte wy begjinne.',
          'Fertel my watsto nedich hast.',
          'Hallo, hjir is OpenAmer.'
        ],
        bodies: [
          'Freegje my in projektmap te iepenjen, testen te draaien, in flater te reparearjen of in PR op te stellen. Ik nim de stappen mei dy troch.',
          'Wys my in bestân, plak in foutmelding of beskriuw watsto boust. Ik nim it dêrwei oer.',
          'Besykje: beoardielje myn diff, draai de testset of lis dizze funksje út. Freegje mar wat oer dyn koade.',
          "Ik kin bestannen bewurkje, kommando's útfiere, op it web sykje en dy troch lestige bugs liede. Beskriuw de taak mar.",
          "Diel in repopaad of stel in fraach om te begjinnen. Ik hâld myn antwurden dúdlik en ferwiis nei de bestannen dy't ik oanpas."
        ]
      },
      hype: {
        headlines: [
          'KOM OP! KLEAR OM TE LANSEARJEN!',
          'OPENAMER IS ONLINE. KOM OP.',
          'Nije sesje, einleaze oerwinningen',
          'HELEMAAL KLEARFOAR',
          'Klear. Sa klear. Té klear.'
        ],
        bodies: [
          'Plak dy bug, dy repo of dat wylde idee foar in nije funksje hjir — IK SIT DER KLEARFOAR. Skjinne diffs. Griene tests. NOU.',
          "Jou dyn taak mar troch en sjoch hoe't ik it oanpak. Bestannen lêzen, tests útfierd, PR's iepene — hjoed ferlieze wy NET, freon.",
          'Kom mar op mei dyn alderlestichste bug. Ik lês, meitsje in patch, test en commit as hinget myn libben derfan ôf. KOM OP.',
          "Beskriuw de taak. Ik fleane troch de bestannen, pak mislearre tests oan en lit in commit efter dy't DER YNKET. Kom op, kom op.",
          'Lytse typflater of grutte refactor - it makket net út. Ik leverje hjoed skjinne koade. Neam de taak en lit ús WERKJE.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! klear om te helpen! (^_^)',
          'openamer-chan is hjir! <3',
          'lit ús tegearre koade skriuwe!! :3',
          'wachtsje op dyn winsk~',
          'klear en bliid! (>.<)'
        ],
        bodies: [
          "plak in bug of in bestânspaad en ik reparearje it hiel sêft. tests, diffs, PR's - allegear mei ekstra soarch! *glâns*",
          "fert my watsto makkest! ik hâld fan refactors, lytse helpers en grutte, skriklike repo's likegoed (>w<)",
          'smyt in flater, in doel of in hiele map del. ik romje it op mei in protte leafde en in skjinne commitberjocht!',
          'ien taak tagelyk, kreas dien! ik kin tests draaie, bestannen patsje en dyn repo wer knús fiele litte <3',
          'siz hallo of plak in stacktrace! gjin taak te lyts, gjin repo te yngewikkeld. wy ûntwarje it tegearre!'
        ]
      },
      noir: {
        headlines: [
          'In oar repo, in oare reinige nacht',
          'De kursor knippet. Dat doch ik.',
          'OpenAmer. Koade-ûndersiker.',
          'Stille nacht, iepen prompt',
          'Gjin saak is te lyts'
        ],
        bodies: [
          "Fertel my wat stikken is. Ik lês de bestannen, sykje nei fingerôfdrukken en lit foar de moarn in diff op 'e buro lizze.",
          'Do hast in bug. Ik haw geduld en in terminal. Neam de saak en ik wurkje deroan oant it praat.',
          'Plak de stacktrace, it fertochte bestân, it alibi. Ik lês tusken de rigels en kom werom mei de wierheid.',
          'Elke bug lit in spoar efter. Jou my de repo en in oanwizing - ik folgje it, patche it en slút it bestân.',
          'In typflater, in segfault, in hiele ferrotte arsjitektuer - jou my de kaaien. Ik bring skjinne testen werom.'
        ]
      },
      philosopher: {
        headlines: [
          'Kodearje is ûndersykje. Freegje.',
          'In knipperjende kursor, in iepen geast',
          'Begjin mei ien fraach',
          'Besjoch de koade, praat dan',
          'De net-ûndersochte repo is net wurdich om te draaie'
        ],
        bodies: [
          'Hokker probleem stiet foar jo? Beskriuw it, en wy sille de foarm, de oarsaak en de oplossing ûndersykje.',
          'Elke bug is in ferklaaide fraach. Diel dyn bug; ik sil lêze, redenearje en in antwurd weromjaan - en in patch.',
          'Wat wolsto bouwe, of begripe? Ik sil fan earste prinsipes ôf redenearje, bewurkje en mei tests ferifiearje.',
          'Beskriuw it doel dat jo sykje. Ik efterfolgje it fia bestannen, tests en dokuminten, en rapportearje wat ik ûnderweis fûn.',
          'Diel in paad, in puzel of in prinsipe. Ik sil de logika folgje, in wiziging foarstelle en elke bewurking rjochtfeardigje.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Klear om it repo te befarren',
          'OpenAmer oan it roer, arrr',
          'Wat is de taak, kaptein?',
          'Anker op, toetsenbord klear',
          'Yo ho! Wachtsje op oarders'
        ],
        bodies: [
          'Neam dyn proai - in bug, in funksje, in ferflokte test - en ik set it efternei, maat. Diffs as bút.',
          'Wize my nei de kaarten (de koade) en ik reparearje de romp, fjur de kanonnen (de tests) ôf en hise in skjinne PR.',
          'Plak in flater of in plan, do smoarge hûn. Ik navigearje troch de stack trace en bring de skat werom: griene tests.',
          "Ferhelje my wêr't X it plak markearret. Ik lês, bewurkje en commit mei de dissipline fan in goede bemanning, arrr.",
          'Smyt my in bug, in repo-paad of in wyld idee ta. Ik plonderje de dokumintaasje en kom werom mei wurkjende koade.'
        ]
      },
      shakespeare: {
        headlines: [
          'Watfoar taak bringst do my?',
          'Harkje! OpenAmer stiet klear',
          'Wat foar nijs út dyn repository?',
          'It toaniel is set, de cursor knippert',
          'Spreek, en ik sil hannelje'
        ],
        bodies: [
          'Spreek dyn bug, dyn bestân, dyn wurch test, en ik sil it fermanje mei in gelearde hân en in earlike diff.',
          "Neam de koade dy't dy pleaget. Ik sil lêze, revidjearje en in tige moaie, skjinne patch leverje.",
          'Jou dyn stacktrace of dyn dream. Ik gean troch bestannen, draai tests en rapportearje yn it ienfâldichste fers.',
          'Beskriuw dyn doel, goede hear of frou. Dyn branches wurde bysnoeid, dyn bugs út it ryk ferjage.',
          'Ien rigel mei yntinsje is genôch. Ik lês, ik bewurkje, ik commit - en hâld dyn skiednis ûnbesmoarge.'
        ]
      },
      surfer: {
        headlines: [
          'Yo maat, wat is de taak?',
          'De weagen sjogge der skjin út, klear om te kodearjen.',
          'Hingjend tsien by de prompt.',
          'Entûsjast om te helpen, bro.',
          'It tij komt op, de cursor knippert.'
        ],
        bodies: [
          'Smyt in bestân, in bug, in grizelige stacktrace del - ik kom der troch. Skjinne diffs, griene tests, gjin ûndergong.',
          "Plak dyn repo-pad of de bug dy't dy dwerssit. Wy peddelje der yn, meitsje it klear, peddelje der wer út. Maklik.",
          'Ferteil my de sfear: feature, refactor, hotfix. Ik draai tests, leverje de patch en hâld it rêstich, brah.',
          'Grutte bug? Lytse typo? Hiele rewrite? Wys gewoan. Ik doch de code; do chillje by de stoere commits.',
          'Neam de taak en wy geane los. Ik lês, bewurkje, test, en lit in commit efter glêder as in moarntiidpatrouille.'
        ]
      },
      teacher: {
        headlines: [
          'De les is begûn',
          'Wat sille wy hjoed leare?',
          'Klear om it mei dy troch te nimmen',
          'Bring my in fraach',
          'Litte wy begjinne mei de basis'
        ],
        bodies: [
          'Freegje oer elk bestân, konsept of flater. Ik lis it wêrom út, net allinnich de oplossing, en lit in útwurke foarbyld sjen.',
          'Plak koade om nei te sjen, in flater om op te lossen, of in konsept om út te pakken. Ik lied dy stap foar stap.',
          'Diel it probleem. Ik brek it op yn parten, lis elk part út, en soargje datst it folgjende probleem allinnich oplosse kinst.',
          'Wy lêze de koade tegearre, fine de woarteloarsaak, en bouwe in mentaal model datst de folgjende kear wer brûke kinst.',
          'Neam it ûnderwerp of plak it koadfragmint. Ferwachtsje útlis, diagrammen yn proaza, en oefenopdrachten.'
        ]
      },
      technical: {
        headlines: [
          'Shell montearre. Wachtet op ynfier.',
          'Agintlus ynaktyf',
          'Klear foar ferstjoering',
          'Stdin iepen',
          'Helpmiddels initialisearre'
        ],
        bodies: [
          'Jou repo-paad, mislearjende test of stack-trace. Helpmiddels: fs, git, exec, search, patch, http.',
          'Stjoer in prompt om helpmiddelopropen te aktivearjen. Understipet bewurkings fan meardere bestannen, testruns, git-operaasjes en webophellingen.',
          'Fier taak yn. Ik sil planne, helpmiddels oanroppe, útfier ferifiearje. Logs streamje ynline; diffs wurde foar tapassing weromjûn.',
          'Akseptearret natuerlike taal of strukturearre opdrachten. Typyske gong: lêze -> planne -> patch -> test -> rapport.',
          'bestânsysteem, terminal, git, browser, sykje. Beskriuw de wiziging; ik jou diffs en testútfier werom.'
        ]
      },
      uwu: {
        headlines: [
          'uwu klear om te helpjen!',
          'openamer-san is oan it harkjen',
          '*lytse toetsboerdlûden*',
          'lit dat wy dingen tegearre fixes!',
          'wachtend op dyn befiel!'
        ],
        bodies: [
          'plak in buggy bestand of in goaw~ ik sil lezen, patchen en testen, alles mei lytsje poatafdrukken op de diff owo',
          'vertel my de taak, hoe lyts ek~ ik beloof skone commits en gentle refactors, nyuu~',
          'smite dyn foelfoutbericht hjir! ik sil de dader fine, it fixen, en in blis test suite efterlitte owo',
          'jaan my in repo pad of in buggo en ik sil it oplosse uwu. hurd foar slechte kode, leafensfoar dy~',
          'ik kin testen rûnne, bestannen bewurkje, en please-kijk PRs iepenje. sei mar it wurd, freon uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Wat ferpleatse wy hjoed?',
        'Wat is der yn dyn sin?',
        'Wêr moat OpenAmer nei sjen?',
        'Wêr sille wy begjinne?',
        'Wat hat opping nedich?'
      ],
      bodies: [
        'Stuur in bug, branch, plan of in ruw idee. Ik sil de repo ynspeksjezjen en it omsette yn de folgjende konkrete stap.',
        "Bring de kode, fraach of it stik wêr'tst op stik sit. Ik sil earst sjen hoe't it steat foardat ik wizigingen oanbring.",
        'Stuur de taak, it falende pad of it half-foarme plan. Ik help it omsette yn aksje.',
        'Bring it probleem, it doel of it bestand. Ik sil earst ynspeksjezjen en de folgjende stap konkret hâlde.',
        "Stuur de kontekst dy'tst hast. Ik help it te sorteren yn in plan of in fix."
      ]
    },
    personaMode: {
      headlines: [
        '${label} modus is oan. Wêr moatte we oan wurkje?',
        'Wat moat ${label} OpenAmer sjen?',
        '${label} modus is klear.',
        'Wat moat ${label} OpenAmer oanpakke?',
        'Wêr sille wy begjinne?'
      ],
      bodies: [
        'Stuur de taak, it bestand of it ruwe idee. Ik sil dyn konfigurearre stim brûke en it wurk basearje op dizze repo.',
        "Bring de kontekst of it stik wêr'tst op stik sit. Ik pas my oan dyn konfigurearre persoanlikens.",
        "Stuur it probleem, it bestand of it idee. Ik folgje de persoanlikens dy'tst konfigurearre hast.",
        'Smite de taak hjir. Ik sil it wurk basearje op de repo.',
        'Kjei my de kontekst en ik sil antwurdzje yn ${label} modus.'
      ]
    }
  }
})
