import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// is — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const is = defineLocale({
  common: {
    apply: 'Beita',
    back: 'Til baka',
    save: 'Vista',
    saving: 'Vista…',
    cancel: 'Hætta við',
    change: 'Breyta',
    choose: 'Velja',
    clear: 'Hreinsa',
    close: 'Loka',
    collapse: 'Fella saman',
    confirm: 'Staðfesta',
    connect: 'Tengja',
    connecting: 'Tengist',
    continue: 'Halda áfram',
    copied: 'Afritað',
    copy: 'Afrita',
    copyFailed: 'Afritun mistuðst',
    delete: 'Eyða',
    docs: 'Skjöl',
    done: 'Lokið',
    error: 'Villa',
    expand: 'Stækka',
    failed: 'Mistókst',
    formatJson: 'Sníða JSON',
    free: 'Ókeypis',
    loading: 'Hleð inn…',
    notSet: 'Ekki stillt',
    refresh: 'Endurhlaða',
    remove: 'Fjarlægja',
    replace: 'Skipta út',
    retry: 'Reyna aftur',
    run: 'Keyra',
    send: 'Senda',
    set: 'Stilla',
    skip: 'Sleppa',
    update: 'Uppfæra',
    tryHint: term => `Prófaðu „${term}“`,
    on: 'Kveikt',
    off: 'Slökkt'
  },
  fileMenu: {
    revealFileManager: 'Opna containing folder',
    revealInSidebar: 'Sýna í skráarúmi',
    copyPath: 'Afrita slóð',
    copyRelativePath: 'Afrita hlutslóð',
    rename: 'Endurnefna…',
    delete: 'Eyða',
    renameTitle: 'Endurnefna',
    renameLabel: 'Nýtt nafn',
    deleteBody: 'Verður flutt í ruslið — þú getur endurheimt þaðan.',
    pathCopied: 'Slóð afrituð',
    revealFinder: 'Sýna í Finder',
    revealExplorer: 'Sýna í File Explorer',
    deleteTitle: name => `Eyða ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop er tilbúið',
    steps: {
      connectingGateway: 'Tengist live desktop gateway',
      loadingSettings: 'Hleð OpenAmer stillingum',
      loadingSessions: 'Hleð nýlegum setum',
      startingDesktopConnection: 'Byrjar skrifstofutengingu',
      startingOpenAmerDesktop: 'Byrjar OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Bakgrunnsferli OpenAmer lokið.',
      backgroundExitedDuringStartup: 'Bakgrunnsferli OpenAmer lokið við ræsingu.',
      backendStopped: 'Bakendi stöðvaður',
      desktopBootFailed: 'Ræsing skrifstofu mistókst',
      gatewayConnectionLost: 'Tengingin við gáttina mistókst',
      gatewaySignInRequired: 'Innskráning á gátt er nauðsynleg',
      ipcBridgeUnavailable: 'IPC-brúin fyrir skjáborð er ekki tiltæk.'
    },
    failure: {
      title: 'Ekki var hægt að ræsa OpenAmer',
      description:
        'Bakgrunnsgáttin kom ekki upp. Prófunu eitt af endurheimtur-skrefunum hér að neðan. Ekkert hér eyðir samtölum þínum eða stillingum.',
      remoteTitle: 'Innskráning á fjarlæga gátt er nauðsynleg',
      remoteDescription:
        'Setan þín á fjarlægu gáttina er útrunnin. Skráðu þig inn aftur til að tengjast. Ekkert hér eyðir samtölum þínum eða stillingum.',
      retry: 'Reyna',
      repairInstall: 'Endurheimta uppsetningu',
      useLocalGateway: 'Nota staðbundna gátt',
      gatewaySettings: 'Stillingar gáttar',
      back: 'Til baka',
      openLogs: 'Opna skrár',
      repairHint: 'Endurheimtingin keyrir uppsetningarforritið aftur og getur tekið nokkrar mínútur á nýrri tæki.',
      signOutAndSignIn: 'Skrá út og inn',
      remoteFailureHint:
        'Athugaðu URL gáttarinnar og innskráningu undir Stillingar gáttar, eða skiptu yfir í staðbundnu gáttina.',
      hideRecentLogs: 'Fela nýlegar skrár',
      showRecentLogs: 'Sýna nýlegar skrár',
      signedInTitle: 'Skráður inn',
      signedInMessage: 'Endurtengist við fjarlæga gáttina…',
      remoteSignInHint: signInLabel =>
        `Skráir út úr vistaðri lotu í fjartengda vafranum og opnar svo ${signInLabel}. Notaðu staðbundna gátt til að skipta yfir í innbyggða bakendann í staðinn.`,
      signInIncompleteTitle: 'Innskráningu ólokið',
      signInIncompleteMessage: 'Innskráningarglugganum var lokað áður en auðkenningunni lauk.',
      signInFailed: 'Innskráning mistókst',
      signInToRemoteGateway: 'Skrá inn í fjartengda gátt',
      signInWithProvider: provider => `Skrá inn með ${provider}`,
      identityProvider: 'auðkenningarþjónustuna þína'
    },
    desktopBootFailedWithMessage: message => `Ræsing skjáborðsins mistókst: ${message}`
  },
  notifications: {
    errors: {
      elevenLabsRejectedKey: 'ElevenLabs hafnaði API-lyklinum (401).',
      gatewayAuthFailed: 'Gateway-auðkenning mistókst — athugaðu API_SERVER_KEY.',
      methodNotAllowed:
        'Bakendið á skjáborðinu hafnaði beiðinni (405 Method Not Allowed). Prófaðu að endurræsa OpenAmer Desktop.',
      microphonePermission: 'Heimild til hljóðsins var hafnað.',
      openaiRejectedApiKey: 'OpenAI hafnaði API-lyklinum.',
      openaiTtsNeedsKey: 'OpenAI TTS þarf VOICE_TOOLS_OPENAI_KEY eða OPENAI_API_KEY.',
      elevenLabsNeedsKey: 'ElevenLabs STT þarf ELEVENLABS_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI hafnaði API-lyklinum (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Stilltu talaraðgerð til að nota talamóði.',
      couldNotStartSession: 'Ekki tókst að hefja talaseti',
      microphoneAccessDenied: 'Aðgangi að hljóðinu var hafnað.',
      microphoneConstraintsUnsupported: 'Þetta tæki styður ekki hljóðtakmarkanir.',
      microphoneFailed: 'Hljóðið mistókst',
      microphoneInUse: 'Hljóðið er þegar í notkun hjá öðru forriti.',
      microphonePermissionDenied: 'Heimild til hljóðsins var hafnað.',
      microphoneStartFailed: 'Ekki tókst að hefja hljóðritun.',
      microphoneUnsupported: 'Þetta keyti styður ekki hljóðritun.',
      noMicrophone: 'Enginn hljóðsgræjari fannst.',
      noSpeechDetected: 'Engin tal greindist',
      playbackFailed: 'Talafæspun mistókst',
      recordingFailed: 'Talaupptökun mistókst',
      transcriptionFailed: 'Þýðing talræða mistókst',
      transcriptionUnavailable: 'Stafsetning talmáls er ekki tiltæk yet.',
      tryRecordingAgain: 'Reyndu að taka upp aftur.',
      unavailable: 'Talmál ólægt'
    },
    native: {
      approvalTitle: 'Samþykki þarf',
      approveAction: 'Samþykkja',
      rejectAction: 'Hafna',
      inputTitle: 'Inntak þarf',
      inputBody: 'OpenAmer býð eftir svari þínu.',
      turnDoneTitle: 'OpenAmer er lokið',
      turnDoneBody: 'Svarið er tilbúið.',
      turnErrorTitle: 'Umræðan mistókst',
      backgroundDoneTitle: 'Bakgrundstarfi lokið',
      backgroundFailedTitle: 'Bakgrundstarfi mistókst',
      creditsTitle: 'Kredítir'
    },
    region: 'Tilkynningar',
    hide: 'Fela',
    show: 'Sýna',
    more: count => `${count} fleiri ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Hreinsa allt',
    dismiss: 'Loka tilkynningu',
    details: 'Nánar',
    copyDetail: 'Afrita smáatriði',
    copyDetailFailed: 'Gat ekki afritað smáatriði tilkynningar',
    backendOutOfDateTitle: 'Bakendinn er úreltur',
    backendOutOfDateMessage:
      'OpenAmer-bakendinn þinn er eldri en þessi skjáborðsútgáfa og virkar kannski ekki rétt. Uppfærðu til að samræma þá.',
    installMethodUnsupportedTitle: 'Óstudd uppsetningaraðferð',
    updateOpenAmer: 'Uppfæra OpenAmer',
    updateReadyTitle: 'Uppfærsla tilbúin',
    updateReadyMessage: count => `${count} nýjar breytingar í boði (${count === 1 ? '' : 's'}).`,
    seeWhatsNew: 'Sjá hvað er nýtt'
  },
  billingBlock: {
    titleOpenamer: 'Úr OpenAmer-kredítum',
    fallbackMessage: 'Kredítir þínar eru út. Bættu við kredítum til að halda áfram.',
    openBilling: 'Opna reikningsskrá',
    addCredits: 'Bæta við kredítum',
    dismiss: 'Loka',
    titleProvider: provider => `Inneign uppurin — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Fela hliðarstik',
    showSidebar: 'Sýna hliðarramma',
    search: 'Leita',
    searchTitle: 'Leita að setum, yfirlitum og aðgerðum',
    swapSidebarSides: 'Skipta um hliðar hliðarramma',
    swapSidebarSidesTitle: 'Skipta um hliðar seta og skráarbrúsa',
    hideRightSidebar: 'Fela hægri hliðarramma',
    showRightSidebar: 'Sýna hægri hliðarramma',
    muteHaptics: 'Slökkva á haptík',
    unmuteHaptics: 'Kveikja á haptík',
    openSettings: 'Opna stillingar',
    openStarmap: 'Opna minnisgraf',
    openKeybinds: 'Lyklaborðsstyttingar',
    layoutEditor: 'Ritstjóri útlits',
    layoutEditorTitle: 'Ritstjóri útlits — ⌘-click endurstillir útlit',
    minimize: 'Lágmarka',
    maximize: 'Hámarka',
    closeWindow: 'Loka'
  },
  keybinds: {
    set: 'Stilla',
    categories: {
      composer: 'Tónskáld',
      profiles: 'Notendasnið',
      session: 'Seta',
      navigation: 'Yfirferð',
      view: 'Sýn'
    },
    actions: {
      'keybinds.openPanel': 'Opna lyklaborðsleiðir',
      'nav.commandPalette': 'Opna stjórnborð',
      'nav.commandCenter': 'Opna stjórnmiðstöð',
      'nav.settings': 'Opna stillingar',
      'nav.profiles': 'Opna notendasnið',
      'nav.skills': 'Opna hæfni',
      'nav.messaging': 'Opna skilaboði',
      'nav.artifacts': 'Opna skrár',
      'nav.cron': 'Opna áætlað verkefni',
      'nav.agents': 'Opna agentum',
      'session.new': 'Ný seta',
      'session.newTab': 'Ný setaflipa',
      'session.newWindow': 'Ný gluggi',
      'session.next': 'Næsta seta',
      'session.prev': 'Fyrri seta',
      'session.slot.1': 'Skiptu yfir í nýlegu setu 1',
      'session.slot.2': 'Skiptu yfir í nýlegu setu 2',
      'session.slot.3': 'Skiptu yfir í nýlegu setu 3',
      'session.slot.4': 'Skiptu yfir í nýlegu setu 4',
      'session.slot.5': 'Skiptu yfir í nýlegu setu 5',
      'session.slot.6': 'Skiptu yfir í nýlegu setu 6',
      'session.slot.7': 'Skiptu yfir í nýlegu setu 7',
      'session.slot.8': 'Skiptu yfir í nýlegu setu 8',
      'session.slot.9': 'Skiptu yfir í nýlegu setu 9',
      'session.focusSearch': 'Leita í setum',
      'session.togglePin': 'Festi eða ófesta núverandi setu',
      'workspace.newWorktree': 'Nýtt vinnutré',
      'composer.focus': 'Fókusa á textasviði',
      'composer.modelPicker': 'Opna veljara líkana',
      'composer.voice': 'Byrja eða stöðva talmóttun',
      'view.toggleSidebar': 'Skipta um setusidebar',
      'view.toggleRightSidebar': 'Skipta um skráarskoðun',
      'view.toggleReview': 'Skipta um yfirfarsglug',
      'view.showFiles': 'Sýna skráarskoðun',
      'profile.switch.10': 'Skiptu yfir í notanda 10',
      'profile.switch.11': 'Skiptu yfir í notanda 11',
      'profile.switch.12': 'Skiptu yfir í notanda 12',
      'profile.switch.13': 'Skiptu yfir í notanda 13',
      'profile.switch.14': 'Skiptu yfir í notanda 14',
      'profile.switch.15': 'Skiptu yfir í notanda 15',
      'profile.switch.16': 'Skiptu yfir í notanda 16',
      'profile.switch.17': 'Skiptu yfir í notanda 17',
      'profile.switch.18': 'Skiptu yfir í notanda 18',
      'profile.next': 'Næsti notandi',
      'profile.prev': 'Fyrri notandi',
      'profile.toggleAll': 'Skiptu yfir í öllum notendum',
      'profile.create': 'Búa til notanda',
      'composer.send': 'Senda skilaboð',
      'composer.newline': 'Setja inn nýju línu',
      'composer.steer': 'Steyrja gangandi umferð',
      'composer.queue': 'Setja skilaboð í biðröð',
      'composer.sendQueued': 'Senda næstu biðraða umferð',
      'composer.mention': 'Tilvísun í skrár, mömmur og URL-slóðir',
      'composer.slash': 'Strikkommandapalett',
      'view.showTerminal': 'Skiptir um terminal',
      'view.newTerminal': 'Nýr terminali',
      'view.nextTerminal': 'Næsti terminali',
      'view.prevTerminal': 'Fyrri terminali',
      'view.closeTerminal': 'Loka terminali',
      'view.terminalSelection': 'Senda valið í terminali til textalæðis',
      'view.closeTab': 'Loka flipa',
      'view.reopenTab': 'Opna flipa aftur',
      'view.flipPanes': 'Skiptir um hliðar valmenns',
      'appearance.toggleMode': 'Kveik/slökkt á ljósu/dökku',
      'profile.default': 'Skiptir yfir í sjálfgefnan notandasnið',
      'profile.switch.1': 'Skiptir yfir í notandasnið 1',
      'profile.switch.2': 'Skiptir yfir í notandasnið 2',
      'profile.switch.3': 'Skiptir yfir í notandasnið 3',
      'profile.switch.4': 'Skiptir yfir í notandasnið 4',
      'profile.switch.5': 'Skiptir yfir í notandasnið 5',
      'profile.switch.6': 'Skiptir yfir í notandasnið 6',
      'profile.switch.7': 'Skiptir yfir í notandasnið 7',
      'profile.switch.8': 'Skiptir yfir í notandasnið 8',
      'profile.switch.9': 'Skiptir yfir í notandasnið 9',
      'composer.help': 'Fljótst hjálp',
      'composer.history': 'Skiptu yfirblás / saga',
      'composer.cancel': 'Loka yfirblási · hætta keyrslu'
    },
    title: 'Lyklaborðsstyttingar',
    search: 'Leita að styttingum…',
    rebind: 'Endurvitja',
    reset: 'Endurstilla á sjálfgefið',
    resetAll: 'Endurstilla allt',
    pressKey: 'Ýttu á lykli…',
    subtitle: open => `Smelltu á flýtileið til að endurskilgreina hana · ${open} opnar þennan glugga aftur.`,
    conflictWith: label => `Einnig bundin við „${label}“`
  },
  language: {
    label: 'Tungumál',
    description: 'Veldu tungumálið fyrir skrifborðsviðmyndarann.',
    saving: 'Vista tungumál…',
    saveError: 'Mistókst að uppfæra tungumál',
    switchTo: 'Skipta um tungumál',
    searchPlaceholder: 'Leita í tungumálum…',
    noResults: 'Engin tungumál fundust'
  },
  settings: {
    closeSettings: 'Loka stillingum',
    exportConfig: 'Flytja út stillingar',
    importConfig: 'Flytja inn stillingar',
    resetToDefaults: 'Endurstilla á sjálfgefnar',
    resetConfirm: 'Endurstilla allar stillingar á sjálfgefnar OpenAmer-gildi?',
    exportFailed: 'Útflutningur mistókst',
    resetFailed: 'Endurstilling mistókst',
    nav: {
      providers: 'Þjónustuveitendur',
      providerAccounts: 'Aðgangar',
      providerApiKeys: 'API-lyklar',
      providerCustomEndpoints: 'Sérsniðnir endapunktar',
      gateway: 'Gátt',
      apiKeys: 'Verkfæri og lyklar',
      keybinds: 'Flýtileiðir',
      keysTools: 'Verkfæri',
      keysSettings: 'Stillingar',
      mcp: 'MCP',
      archivedChats: 'Geymdar samræður',
      about: 'Um forritið',
      billing: 'Greiðslur',
      notifications: 'Tilkynningar',
      plugins: 'Viðbætur',
      groups: {
        chat: 'Spjall & svör',
        connect: 'Aðgangur & lyklar',
        behavior: 'Hegðun',
        surface: 'Viðmynd',
        system: 'Kerfi'
      },
      appearanceViews: {
        display: 'Skjár',
        language: 'Tungumál',
        pet: 'Fylgdarmaður',
        theme: 'Þema'
      },
      modelViews: {
        main: 'Aðalmodell',
        fallback: 'Varamodell',
        auxiliary: 'Aukamodell',
        subagents: 'Undiragentar',
        moa: 'Bland af agentum'
      }
    },
    appearance: {
      pet: {
        intro:
          'Veldu hægtæknandi petdex-maskot sem flýst yfir appið og bregst við því sem OpenAmer gerir — hleður þegar verkefni keyra, fagnar árangri og er fúlfúr við villur.',
        restartHint:
          'Dýr þarf að endurræstast — forritið var í gangi áður en þessi eiginleiki komst í. Hættu OpenAmer og opnaðu það aftur, komdu síðan til baka hér.',
        on: 'Kveikt',
        off: 'Slökkt',
        scaleTitle: 'Stærð',
        scaleDesc: 'Breyttu stærð fljandi maskotsins. Á allt viðkomandi.',
        roamTitle: 'Streifa',
        roamDesc: 'Leystu dýrinu fara um gluggann sjálfkrafa þegar það er í hléi.',
        chooseTitle: 'Veldu dýr',
        chooseDesc: 'Valið installast (ef þarf) og verður virkt.',
        searchPlaceholder: 'Leita í dýrum…',
        unreachable: 'Ekki tókst að tengjast galleríinu petdex. Athugaðu tenginguna og opnaðu þessa síðu aftur.',
        installedTag: 'Uppsett',
        generatedTag: 'Myndað',
        deleteBody: 'Þetta eyðir dýrinu endanlega — það er ekki hægt að setja það upp aftur.',
        deleteConfirm: 'Eyða',
        renameTitle: 'Endurnefna dýr',
        renamePlaceholder: 'Gefðu dýrinu nafn',
        renameSave: 'Vista',
        noneAvailable: 'Engin dýr er í boði til að kveikja á núna.',
        title: 'Gæludýr',
        turnOnFailed: 'Ekki tókst að kveikja á dýrinu.',
        turnOffFailed: 'Ekki tókst að slökkva á dýrinu.',
        noMatch: query => `Engin gæludýr passa við „${query}“.`,
        countCapped: (cap, total) => `Sýni ${cap} af ${total} — skrifaðu til að þrengja leitina.`,
        count: n => `${n} pet${n === 1 ? '' : 's'} skráð.`,
        uninstall: name => `Fjarlægja ${name}`,
        delete: name => `Eyða ${name}`,
        deleteTitle: name => `Eyða ${name}?`,
        rename: name => `Endurnefna ${name}`,
        exportPet: name => `Flytja ${name} út`,
        adoptFailed: slug => `Gat ekki skráð ${slug}`,
        uninstallFailed: slug => `Gat ekki fjarlægt ${slug}`,
        renameFailed: slug => `Gat ekki endurnefnt ${slug}`,
        exportFailed: slug => `Gat ekki flutt ${slug} út`
      },
      embedsTitle: 'Innfelldar innihlífar',
      embedsDesc:
        'Rík framhlið hlaðast frá öðrum vefsíðum (YouTube, X, …). Bidl sýnir staðplásu þar til þú hefur heimilt hvert og eitt; Alltaf hleður þeim sjálfkrafa; Slökkt heldur einföldum hlekkjum.',
      embedsAsk: 'Bidl',
      embedsAlways: 'Alltaf',
      embedsOff: 'Slökkt',
      product: 'Vara',
      productDesc: 'Mannleg verktyðavirkni með stuttum útdrættum.',
      technical: 'Tæknilegt',
      technicalDesc: 'Láta upprunaleg verktyðaarg og niðurstöður fylgja með, auk lágmarksupplýsinga.',
      themeTitle: 'Þema',
      themeDesc: 'Aðeins skjáborðslitapalette. Valið hamur er lagður ofan á.',
      installTitle: 'Setja upp frá VS Code',
      installDesc:
        'Límdu inn auðkenni Marketplace-extensions (t.d. dracula-theme.theme-dracula) til að breyta litaþema þess í skjáborðslitapalette.',
      installButton: 'Setja upp',
      installing: 'Set upp…',
      installError: 'Ekki tókst að setja upp það þema.',
      removeTheme: 'Fjarlægja þema',
      importedBadge: 'Innflutt',
      title: 'Útlit',
      intro:
        'Þetta eru birtustillingar sem gilda aðeins fyrir skjáborðið. Hamur stýrir birtu; þema stýrir áherslulitunum og útliti samtalssvæðisins.',
      colorMode: 'Litahamur',
      colorModeDesc: 'Veldu fastan ham eða láttu OpenAmer fylgja kerfisstillingunni.',
      toolViewTitle: 'Birting verkfærakalla',
      toolViewDesc: 'Einfalt felur hrá gögn verkfæra; Tæknilegt sýnir allt inntak og úttak.',
      uiScaleTitle: 'Kvörðun viðmóts',
      uiScaleDesc: (percent: number) =>
        `Kvarðar texta og stýrieiningar um allt forritið. Cmd/Ctrl með +, - og 0 virkar líka. Núverandi: ${percent}%.`,
      translucencyTitle: 'Gegnsæi glugga',
      translucencyDesc: 'Sjá skjáborðið í gegnum allan gluggann. Aðeins macOS og Windows.',
      backdropTitle: 'Bakgrunnur samtals',
      backdropDesc: 'Dauf myndin af styttunni bak við samræðurnar.',
      embedsReset: (count: number) => `Endurstilla ${count} leyfða ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Vistað fyrir sniðið ${profile} — hvert snið heldur sínu þema.`,
      installPlaceholder: 'útgefandi.viðbót',
      installed: name => `„${name}“ uppsett.`,
      themeDescriptions: {
        cyberpunk: 'Neongrænt á svartri — matrix-terminal',
        ember: 'Hlýr karmin og brjóm — smiðjustíl',
        midnight: 'Djúpblátt-fjólublátt með köldum áherslum',
        mono: 'Hrein grárskali — lítið og einbeitt',
        openamer: 'Glaslegar hlutlausar litir með bláum OpenAmer áherslum',
        'openamer-2026': 'Semísir grár, nær svartar aðgerðir, pillasmiður — 2026 staðallinn',
        slate: 'Kalt sláttublátt — einbeitt þróunaraðilþema',
        'openamer-2027': 'Lagskiptur pappírsstriga, obsidíansvart, eitt blátt merki — staðallinn 2027'
      },
      themeSearchPlaceholder: 'Leitaðu í þemunum þínum eða á VS Code Marketplace…',
      themeMarketplaceTag: 'Frá VS Code Marketplace'
    },
    about: {
      versionUnavailable: 'Útgáfa ekki í boði',
      updates: 'Uppfærslur',
      checkNow: 'Athuga núna',
      checking: 'Athuga…',
      seeWhatsNew: 'Hvað er nýtt',
      updateNow: 'Uppfæra núna',
      releaseNotes: 'Útgáfuáætlanir',
      onLatest: 'Þú ert á nýjustu útgáfunni.',
      installing: 'Uppfærsla er í gangi.',
      cantUpdate: 'Þessi útgáfa getur ekki uppfært sig sjálf innan app-ins.',
      cantReach: 'Við komumst ekki á uppfærsluþjóninn.',
      tapCheck: 'Ýttu á "Athuga núna" til að leita að uppfærslum.',
      justNowSuffix: '· rétt núna',
      automaticUpdates: 'Sjálfvirkar uppfærslur',
      automaticUpdatesDesc:
        'OpenAmer athugar uppfærslur sjálfkrafa í bakgrunni og lætur þig vita þegar uppfærsla er tilbúin.',
      never: 'aldrei',
      justNow: 'rétt núna',
      heading: 'OpenAmer Skjáborð',
      version: value => `Útgáfa ${value}`,
      updateReady: count => `Ný uppfærsla er tilbúin (${count} nýjung${count === 1 ? '' : 's'} í henni).`,
      lastChecked: age => `Síðast athugað ${age}`,
      branchCommit: (branch, commit) => `Grein ${branch} · Innsending ${commit}`,
      minAgo: count => `${count} mín. síðan`,
      hoursAgo: count => `fyrir ${count} klst.`,
      daysAgo: count => `fyrir ${count} dögum`
    },
    gateway: {
      sshHostPickTitle: 'Höstur',
      sshHostPickDesc: 'Hösturaliður frá ~/.ssh/config eða Veldu sérstakt til að skrifa inn.',
      sshHostCustom: 'Sérstakt (skráðu inn sjálfkrafa)…',
      sshUserTitle: 'Notandi',
      sshUserDesc: 'Autt = ~/.ssh/config eða núverandi notandi.',
      sshUserPlaceholder: 'frá ~/.ssh/config',
      sshPortTitle: 'Grott',
      sshPortDesc: 'Autt = 22 eða grott úr ~/.ssh/config.',
      sshKeyTitle: 'Auðkenniskyrill',
      sshKeyDesc: 'Slóð eink lykilsins. Autt = ssh-agent eða ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Slóð OpenAmer (valfrjálst)',
      sshOpenAmerPathDesc: 'Full slóð yfir remote openamer binary. Autt = greina sjálfkrafa.',
      sshOpenAmerPathPlaceholder: 'greina sjálfkrafa',
      sshTestConnection: 'Prófa SSH',
      sshConnect: 'Tengjast',
      sshButtonsHint: 'Vista tekur gildi við næstu keyrslu. Tengjast aftur núna.',
      sshIncompleteHost: 'Sláðu inn SSH-höst áður en þú tengst.',
      sshErrUnreachable: 'Ekki náðist í hann með SSH. Athugaðu hóst, grott og nettverk þitt.',
      sshErrAuth:
        'SSH auðkenning mistókst. Hleððu lyklinum þínum í ssh-agent (ssh-add) eða settu IdentityFile í ~/.ssh/config — OpenAmer keyrir ssh án samspils.',
      sshErrHostKey:
        'Lykill hýðarins hefur BREYTT síðan þú tengstast síðast. Staðfestu að þetta sé ætlað og keyrðu síðan ssh-keygen -R <host> og tengstu aftur.',
      sshErrNotInstalled:
        'OpenAmer er ekki uppsett á fjarlægri hlein. Settu það upp þar (`curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh`) eða stillu OpenAmer-slóð.',
      sshErrPlatform:
        'Óstudd fjarlægt kerfi. OpenAmer Desktop SSH-módið styður Linux-, macOS- og Windows-fjarlæg hýsil.',
      sshErrTimeout: 'SSH-tengingin rann út tíma. Hlutið er mögulega óaðgengilegur eða í hvíld.',
      sshErrUpdateRequired: 'Uppdateer OpenAmer á fjarlægri hlein áður en þú tengst Desktop SSH.',
      sshErrUnknown: 'Ekki tókst að tengjast með SSH.',
      loading: 'Hleð stillingum gáttar...',
      unavailableTitle: 'Stillingar gáttar ekki tiltækar',
      unavailableDesc: 'IPC-brú skjáborðsins veitir ekki aðgang að stillingum gáttar.',
      title: 'Tenging við gátt',
      envOverride: 'umhverfisbreyta hnekkir',
      intro:
        'OpenAmer Desktop ræsir sjálft staðbundna gátt að sjálfgefnu. Notaðu fjartengda gátt þegar þú vilt að forritið stýri OpenAmer-bakenda sem þegar er í keyrslu á annarri vél eða á bak við treystan milliþjón. Veldu snið hér fyrir neðan til að gefa því eigið fjartengt vistfang.',
      appliesTo: 'Gildir um',
      allProfiles: 'Öll snið',
      defaultConnection: 'Sjálfgefin tenging fyrir hvert snið sem hefur ekki sína eigin hnekkingarstillingu.',
      profileConnection: profile =>
        `Tenging sem notuð er aðeins þegar „${profile}“ er virkt snið. Veldu Nota sjálfgefna gátt til að fjarlægja hnekkinguna.`,
      envOverrideTitle: 'Umhverfisbreytur stýra þessari skjáborðslotu.',
      envOverrideDesc:
        'Fjarlægðu OPENAMER_DESKTOP_REMOTE_URL og OPENAMER_DESKTOP_REMOTE_TOKEN til að nota vistuðu stillinguna hér fyrir neðan.',
      modeTitle: 'Tengingarhamur',
      localTitle: 'Staðbundin gátt',
      localDesc:
        'Ræsir einkanlegum OpenAmer-bakenda á localhost. Þetta er sjálfgefna leiðin og virkar án nettengingar.',
      inheritTitle: 'Nota sjálfgefna gátt',
      inheritDesc: 'Fjarlægir hnekkingarstillingu þessa sniðs og notar sjálfgefnu tenginguna.',
      remoteTitle: 'Fjartengd gátt',
      remoteDesc: 'Tengir þetta skjáborðsskel við fjartengdan OpenAmer-bakenda.',
      remoteAuthHint: 'Hýstar gáttir nota OAuth eða notandanafn og lykilorð; sjálfhýstar geta notað lotulykil.',
      cloudTitle: 'OpenAmer Ský',
      cloudDesc:
        'Skráðu þig einu sinni inn í OpenAmer Cloud og veldu úr umboðsmönnunum á reikningnum þínum — enga slóð þarf að líma.',
      cloudSignInTitle: 'OpenAmer Ský',
      cloudSignIn: 'Skrá inn í OpenAmer Cloud',
      cloudSignedIn: 'Innskráning í OpenAmer Cloud tókst',
      cloudNeedsSignIn: 'Skráðu þig inn í OpenAmer Cloud til að sjá umboðsmennina á reikningnum þínum.',
      cloudSignedInDesc: 'Þú ert innskráð(ur). Veldu umboðsmann hér fyrir neðan; lotan endurnýjast sjálfkrafa.',
      cloudAgentsTitle: 'Umboðsmennirnir þínir',
      cloudOrgPickerTitle: 'Veldu stofnun',
      cloudOrgSelect: 'Velja',
      cloudOrgChange: 'Skipta um stofnun',
      cloudOrgRole: role => `Hlutverk: ${role}`,
      cloudLoadingAgents: 'Hleð umboðsmönnum þínum…',
      cloudNoAgents: {
        before: 'Engir umboðsmenn fundust á þessum reikningi. Búðu til einn í ',
        linkText: 'vefgátt OpenAmer',
        after: ', og endurhladdu svo.'
      },
      cloudRefresh: 'Endurhlaða',
      cloudConnect: 'Tengjast',
      cloudConnecting: 'Tengist…',
      cloudDiscoverFailed: 'Gat ekki hlaðið umboðsmönnum úr OpenAmer Cloud',
      cloudConnectFailed: 'Gat ekki tengst þeim umboðsmanni',
      cloudSignInFailed: 'Innskráning í OpenAmer Cloud mistókst',
      cloudSignedOutTitle: 'Útskráð(ur) úr OpenAmer Cloud',
      cloudSignedOutMessage: 'Lotunni í OpenAmer Cloud var lokað.',
      cloudConnectedTitle: 'Tengt',
      cloudConnectedPill: 'Tengt',
      cloudConnectedTo: name => `Tengt við ${name}.`,
      cloudAgentProvisioning: 'Úthluta…',
      cloudStatusLabel: status => `Staða: ${status}`,
      remoteUrlTitle: 'Fjartengd slóð',
      remoteUrlDesc: 'Grunnslóð að fjartengda mælaborðsbakendanum. Slóðarforskeyti eru studd, til dæmis /openamer.',
      probing: 'Athuga hvernig þessi gátt auðkennir…',
      probeError:
        'Ekki náðist samband við þessa gátt enn. Athugaðu slóðina — auðkenningaraðferðin birtist þegar hún svarar.',
      signedIn: 'Innskráð(ur)',
      signIn: 'Skrá inn',
      signOut: 'Skrá út',
      signInWith: provider => `Skrá inn með ${provider}`,
      authTitle: 'Auðkenning',
      authSignedInPassword:
        'Þessi gátt notar notandanafn og lykilorð. Þú ert innskráð(ur); lotan endurnýjast sjálfkrafa.',
      authSignedInOauth: 'Þessi gátt notar OAuth. Þú ert innskráð(ur); lotan endurnýjast sjálfkrafa.',
      authNeedsPassword:
        'Þessi gátt notar notandanafn og lykilorð. Skráðu þig inn til að heimila þetta skjáborðsforrit.',
      authNeedsOauth: provider =>
        `Þessi gátt notar OAuth. Skráðu þig inn með ${provider} til að heimila þetta skjáborðsforrit.`,
      tokenTitle: 'Lotulykill',
      tokenDesc:
        'Lotulykill mælaborðsins sem notaður er fyrir REST og WebSocket. Skildu eftir autt til að halda vistuðum lykli.',
      existingToken: value => `Fyrirliggjandi lykill ${value}`,
      savedToken: 'vistaður',
      pasteSessionToken: 'Líma lotulykil',
      testRemote: 'Prófa fjartengingu',
      saveForRestart: 'Vista fyrir næstu endurræsingu',
      saveAndReconnect: 'Vista og tengjast aftur',
      diagnostics: 'Greiningar',
      diagnosticsDesc: 'Sýna desktop.log í skráastjóranum — gagnlegt þegar gáttin ræsist ekki.',
      openLogs: 'Opna annála',
      incompleteTitle: 'Fjartengd gátt ófullnægjandi',
      incompleteSignIn: 'Sláðu inn fjartengda slóð og skráðu þig inn áður en skipt er yfir í fjartengingu.',
      incompleteToken: 'Sláðu inn fjartengda slóð og lotulykil áður en skipt er yfir í fjartengingu.',
      incompleteSignInTest: 'Sláðu inn fjartengda slóð og skráðu þig inn áður en prófað er.',
      incompleteTokenTest: 'Sláðu inn fjartengda slóð og lotulykil áður en prófað er.',
      enterUrlFirst: 'Sláðu fyrst inn fjartengda slóð.',
      restartingTitle: 'Tenging við gátt endurræsist',
      savedTitle: 'Stillingar gáttar vistaðar',
      restartingMessage: 'OpenAmer Desktop tengist aftur með vistuðu stillingunum — skelinn helst opinn.',
      savedMessage: 'Vistað fyrir næstu endurræsingu.',
      connectedTo: (baseUrl, version) => `Tengt við ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Fjartengd gátt aðgengileg',
      signedOutTitle: 'Útskráð(ur)',
      signedOutMessage: 'Lotunni í fjartengdu gáttinni var lokað.',
      failedLoad: 'Ekki tókst að hlaða stillingum gáttar',
      signInFailed: 'Innskráning mistókst',
      signOutFailed: 'Útskráning mistókst',
      testFailed: 'Prófun fjartengingar mistókst',
      applyFailed: 'Gat ekki beitt stillingum gáttar',
      saveFailed: 'Gat ekki vistað stillingar gáttar',
      sshTitle: 'Tengjast um SSH',
      sshDesc:
        'OpenAmer er ræst á fjarvélinni um SSH og gönguð hingað inn í forritið — ekkert sem þú þarft að ræsa eða opna sjálf(ur). Krefst virks SSH-aðgangs með lykli að vélinni.',
      sshTrustHint:
        'Fyrsta vélarlyklum sem boðið er upp á er treyst og fest; síðari breytingar mistakast í örugga átt.',
      sshHostTitle: 'Vél',
      sshHostDesc: 'notandi@vél, eða Host-alias úr ~/.ssh/config.',
      sshHostPick: 'Veldu vél…',
      sshReachable: (host, platform) => `Náanleg: ${host} (${platform}) — OpenAmer fannst`
    },
    keys: {
      loading: 'Hleð API-lykli og auðkennum...',
      failedLoad: 'Ekki tókst að hlaða API-lyklum',
      empty: 'Þessi flokkur er ekki uppsettur enn.'
    },
    mcp: {
      loading: 'Hleð MCP-þjónum...',
      failedLoad: 'Ekki tókst að hlaða MCP-stillingum',
      nameRequiredTitle: 'Nafn nauðsynlegt',
      nameRequiredMessage: 'Gefðu þessum MCP-þjóni stillingarlykil.',
      objectRequired: 'Stillingar þjónarins verða að vera JSON-objekt',
      invalidJson: 'Ógilt MCP-JSON',
      saveFailed: 'Ekki tókst að vista',
      removeFailed: 'Ekki tókst að fjarlægja',
      gatewayUnavailableTitle: 'Gateway-kerfið er ekki tiltækt',
      gatewayUnavailableMessage: 'Endurtengdu gateway áður en þú endurhleður MCP.',
      reloadedTitle: 'MCP-verkfæri endurhlað',
      reloadedMessage: 'Ný verkfæraskema gilda fyrir nýjum umferðum.',
      reloadFailed: 'Endurhleðsla MCP mistókst',
      savedTitle: 'MCP-þjónninn var vistaður',
      newServer: 'Nýr þjónn',
      reload: 'Endurhlaða MCP',
      reloading: 'Endurhleð...',
      emptyTitle: 'Engir MCP-þjónar',
      emptyDesc: 'Bættu við stdio eða HTTP þjóni til að gera MCP-verkfæri aðgengileg.',
      disabled: 'sjákt',
      editServer: 'Breyta þjóni',
      name: 'Heiti',
      serverJson: 'JSON þjóns',
      remove: 'Fjarlægja',
      saveServer: 'Vista þjón',
      test: 'Prufa tengingu',
      testing: 'Prufa...',
      testFailed: 'Tengingin mistókst',
      tabServers: 'Þjónar',
      tabCatalog: 'Skrá',
      catalogLoading: 'Hleð MCP-skrá...',
      catalogLoadFailed: 'Mistókst að hlaða MCP-skránum',
      catalogEmpty: 'Engar skrár í skránum tiltækar.',
      catalogInstalled: 'Uppsett',
      catalogEnabled: 'Kveikt',
      catalogNeedsInstall: 'Bygging vantar',
      catalogInstall: 'Setja upp',
      catalogInstalling: 'Setji upp...',
      catalogEnvRequired: 'Fyllið inn nauðsynlegar gildir áður en hægt er að setja upp.',
      statusConnecting: 'Tengist…',
      statusNeedsAuth: 'Auðkenning vantar',
      statusError: 'Villa',
      statusOff: 'Slökkt',
      allServers: 'Allir netþjónar',
      authenticatedTitle: 'Auðkenndur',
      waitingForBrowser: 'Bið eftir vafra…',
      authenticate: 'Auðkenna',
      unsavedConnect: 'Óvistað — vistaðu mcp.json til að tengjast.',
      noOutput: 'Engin úttak enn.',
      savedMessage: name => `${name} tekur gildi eftir endurhleðslu MCP.`,
      testOk: count => `Tengt — ${count} tool${count === 1 ? '' : 's'} í boði`,
      enableServer: name => `Virkja ${name}`,
      disableServer: name => `Gera ${name} óvirkt`,
      serverEnabled: name => `${name} virkt — gildir fyrir nýjar lotur.`,
      serverDisabled: name => `${name} óvirkt — gildir fyrir nýjar lotur.`,
      toggleFailed: name => `Ekki tókst að breyta stöðu ${name}`,
      catalogInstallStarted: name => `Set ${name} upp... gildir fyrir nýjar lotur þegar því lýkur.`,
      catalogInstallFailed: name => `Ekki tókst að setja ${name} upp`,
      catalogEnvPrompt: name => `${name} krefst skilríkja`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} virk`,
      authenticatedMessage: (server, count) => `${server}: ${count} verkfæri`,
      enableTool: tool => `Virkja ${tool}`,
      disableTool: tool => `Gera ${tool} óvirkt`
    },
    model: {
      loading: 'Hleð líkanastillingum...',
      appliesDesc:
        'Gildir fyrir nýjar sessur. Notaðu líkanaveldinn í ritstjóranum til að skipta strax yfir á virka samræðið.',
      provider: 'Þjónustuveitandi',
      tasks: {
        compression: {
          label: 'Þjappa',
          hint: 'Samþjöppun samhengis'
        },
        skills_hub: {
          label: 'Hubb færni',
          hint: 'Leit í færnum'
        },
        approval: {
          label: 'Samþykki',
          hint: 'Smart sjálfsamþykki'
        },
        mcp: {
          hint: 'Leiðun MCP-verkfæra',
          label: 'MCP'
        },
        title_generation: {
          label: 'Myndun titla',
          hint: 'Sessutitlar'
        },
        curator: {
          label: 'Kurator',
          hint: 'Endurskoðun á notkun færni'
        },
        vision: {
          label: 'Sjón',
          hint: 'Myndgreining'
        },
        web_extract: {
          label: 'Vefúrdráttur',
          hint: 'Samantekt vefsíðu'
        }
      },
      model: 'Líkan',
      applying: 'Beiti...',
      defaultsLabel: 'Sjálfgefin gildi',
      reasoning: 'Röksemdafærsla',
      reasoningOff: 'Slökkt',
      defaultsFailed: 'Ekki tókst að vista sjálfgefin líkansgildi',
      auxiliaryTitle: 'Hjálparlíkön',
      resetAllToMain: 'Endurstilla allt á aðallíkan',
      auxiliaryDesc: 'Hjálparverk keyra á aðallíkaninu að sjálfgefnu. Úthlutaðu sérstöku líkani til að hnekkja því.',
      setToMain: 'Setja á aðallíkan',
      change: 'Breyta',
      autoUseMain: 'sjálfvirkt · notar aðallíkan',
      providerDefault: '(sjálfgefið hjá veitanda)',
      fallbackAdd: 'Bæta við varalíkani',
      fallbackEmpty: 'Engin varalíkön — sjálfgefna líkanið er notað nema það klikki.',
      notInCatalog: 'er ekki á líkanslista þessa veitanda — köll geta fallið á varalíkan.',
      moaDesc:
        'Stilltu upp nefndar forútstillingar sem birtast sem líkön undir Mixture of Agents veitandanum. Safnarinn er virka líkanið - hann keyrir hvert skref verktyjahringinnar og mestur hluti keyriskostnaðarins er rukkaður á veitandann hans.',
      staleAux: (count, names, provider) =>
        `${count} aukaverk${count === 1 ? '' : 's'} (${names}) keyrir enn á ${provider}, ekki á aðal líkaninu þínu.`,
      otherProviders: 'aðrir veitendur',
      setDefault: 'Setja sem sjálfgefið',
      addPreset: 'Bæta við forútstillingu',
      addReference: 'Bæta við tilvísunarlíkani',
      aggregator: 'Safnari'
    },
    providers: {
      connectAccount: 'Tengja reikning',
      haveApiKey: 'Ertu með API-lykil í staðinn?',
      intro:
        'Skráðu inn með áskrift — enginn API-lykill til afritunar. OpenAmer keyrir innskráningu í vafra fyrir þig, beint í appinu.',
      connected: 'Tengdur',
      collapse: 'Fella saman',
      connectAnother: 'Tengja annan þjónustuveitanda',
      otherProviders: 'Aðrir þjónustuveitendur',
      disconnect: 'Aftengja',
      disconnectInTerminal: 'Aftengja (keyrir fjarlægingarskipunina í skjáhermi)',
      removeConfirm: provider => `Fjarlægja ${provider}?`,
      removeExternalGeneric: provider => `${provider} er stýrt af eigin CLI — fjarlægðu það þar.`,
      removeKeyManaged: provider => `${provider} er stillt með API-lykli. Fjarlægðu það í API-lyklum.`,
      removeTerminalConfirm: (provider, command) =>
        `Aftengja ${provider}? Þetta keyrir „${command}“ í skjáhermi til að hreinsa skilríkin.`,
      removeTerminalRunning: provider => `Keyri aftengingu ${provider} í skjáhermi…`,
      removedTitle: 'Reikningi fjarlægt',
      removedMessage: provider => `${provider} var fjarlægt.`,
      failedRemove: provider => `Gat ekki fjarlægt ${provider}`,
      noProviderKeys: 'Engir API-lyklar veitanda tiltækir.',
      searchKeys: 'Leita í veitendum…',
      noKeysMatch: 'Engir veitendur passa við leitina.',
      localEndpoint: {
        title: 'Staðbundinn / sérsniðinn endapunktur',
        description:
          'Beindu OpenAmer að hvaða OpenAI-samhæfða endapunkti sem er (Zyphra, vLLM, llama.cpp, Ollama o.fl.).'
      },
      loading: 'Hleð veitendum...'
    },
    plugins: {
      title: 'Viðbætur skjáborðsins',
      blurb:
        'Viðbætur við notandaviðmótið sem hlaðast inn í þetta forrit — innbyggðar í útgáfuna eða settar í desktop-plugins möppuna (þar á meðal þær sem OpenAmer skrifar). Slökkt á viðbót hleður henni úr keyrslu og varðveitist milli endurræsinga.',
      count: n => `${n} uppsettar`,
      openFolder: 'Opna möppu viðbóta',
      rescan: 'Skanna aftur',
      reveal: 'Sýna í skráastjóra',
      enable: 'Virkja',
      disable: 'Gera óvirka',
      failed: 'mistókst',
      empty: 'Engar viðbætur skjáborðsins eru uppsettar enn.',
      kinds: {
        bundled: 'innbyggð',
        disk: 'á diski',
        runtime: 'í keyrslu'
      },
      manage: 'Stýra viðbótum umboðsins'
    },
    notifications: {
      title: 'Tilkynningar',
      intro:
        'Upprunalegar tilkynningar skjáborðsins, aðskildar frá skilaboðum innan appsins. Þær eru bundnar við tækið — hver tölva heldur sínum eigin stillingum.',
      enableAll: 'Virkja tilkynningar',
      enableAllDesc: 'Aðalrofi. Slökktu á honum til að þagga allar tilkynningar hér fyrir neðan.',
      focusedHint: 'Tilkynningar um lok ferils birtast aðeins þegar OpenAmer er í bakgrunni.',
      kinds: {
        approval: {
          label: 'Samþykki þarf',
          description: 'Skipun bíður þess að þú samþykkir hana eða hafnir henni.'
        },
        input: {
          label: 'Inntak þarf',
          description: 'OpenAmer lagði spurningu eða þarf lykilorð eða leynigildi.'
        },
        turnDone: {
          label: 'Svar tilbúið',
          description: 'Ferli lauk á meðan OpenAmer var í bakgrunni.'
        },
        turnError: {
          label: 'Ferli mistókst',
          description: 'Ferli endaði með villu.'
        },
        backgroundDone: {
          label: 'Bakgrunnsverk lokið',
          description: 'Bakgrunnsskipun í skjáhermi kláraðist.'
        },
        credits: {
          label: 'Viðvaranir um inneign',
          description: 'Aðgangur að inneign er stöðvaður eða endurheimtur.'
        }
      },
      test: 'Senda prufutilkynningu',
      testTitle: 'OpenAmer',
      testBody: 'Tilkynningar virka.',
      testSent:
        'Prufa send. Ef ekkert birtist skaltu athuga tilkynningaheimildir stýrikerfisins og Focus/Do Not Disturb.',
      testUnsupported: 'Þetta kerfi styður ekki upprunalegar tilkynningar.',
      completionSoundTitle: 'Lokhljóð',
      completionSoundDesc: 'Spilast þegar ferli umboðsmanns lýkur. Veldu forstillingu og hlustaðu hér.',
      completionSoundPreview: 'Forskoðun'
    },
    sections: {
      model: 'Líkan',
      chat: 'Samtal',
      appearance: 'Útlit',
      workspace: 'Vinnusvæði',
      safety: 'Öryggi',
      memory: 'Minni og samhengi',
      voice: 'Rödd',
      advanced: 'Ítarlegt'
    },
    searchPlaceholder: {
      about: 'Um OpenAmer Desktop',
      config: 'Leita í stillingum...',
      gateway: 'Tenging við gátt...',
      keys: 'Leita í API-lyklum...',
      mcp: 'Leita í MCP-þjónum...',
      sessions: 'Leita í geymdum lotum...'
    },
    modeOptions: {
      light: {
        label: 'Ljóst',
        description: 'Bjart yfirborð skjáborðsins'
      },
      dark: {
        label: 'Dökkt',
        description: 'Vinnusvæði með litla glýju'
      },
      system: {
        label: 'Kerfið',
        description: 'Fylgja útliti stýrikerfisins'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    config: {
      none: 'Ekkert',
      noneParen: '(ekkert)',
      builtinOnly: 'Aðeins innbyggt',
      notSet: 'Ekki stillt',
      commaSeparated: 'gildi aðskilin með kommu',
      loading: 'Hleð stillingum OpenAmer...',
      emptyTitle: 'Ekkert til að stilla',
      emptyDesc: 'Þessi hluti hefur engar stillanlegar stillingar.',
      failedLoad: 'Ekki tókst að hlaða stillingum',
      autosaveFailed: 'Sjálfvirk vistun mistókst',
      imported: 'Stillingar fluttar inn',
      invalidJson: 'Ógilt JSON í stillingum',
      keepAwakeTitle: 'Halta tölvunni vakandi',
      keepAwakeDesc:
        'Kemur í veg fyrir að vélin sofni svo langar eða næturkeyrslur haldi áfram. Skjárinn getur samt dimmst.'
    },
    credentials: {
      pasteKey: 'Líma lykil',
      pasteLabelKey: label => `Líma ${label} lykil`,
      optional: 'Valfrjálst',
      enterValueFirst: 'Sláðu fyrst inn gildi.',
      couldNotSave: 'Gat ekki vistað skilríki.',
      remove: 'Fjarlægja',
      getKey: 'Fá lykil',
      saving: 'Vista…'
    },
    envActions: {
      actionsFor: label => `Aðgerðir fyrir ${label}`,
      credentialActions: 'Aðgerðir með skilríkjum',
      manageInKeys: 'Stjórna í API-lyklum',
      docs: 'Skjölun',
      hideValue: 'Fela gildi',
      revealValue: 'Sýna gildi',
      replace: 'Skipta út',
      set: 'Stilla',
      clear: 'Hreinsa'
    },
    sessions: {
      loading: 'Hleð geymdum lotum…',
      archivedTitle: 'Geymdar lotur',
      archivedIntro:
        'Geymdar samræður eru faldar í hliðarstikunni en halda öllum skilaboðum sínum. Ctrl/⌘-smelltu á samtal í hliðarstikunni til að geyma það.',
      emptyArchivedTitle: 'Ekkert geymt',
      emptyArchivedDesc: 'Geymdu samtal til að fela það hér.',
      unarchive: 'Taka úr geymslu',
      deletePermanently: 'Eyða varanlega',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'} í samræðunni`,
      restored: 'Endurheimt',
      deleteConfirm: title => `Eyða „${title}“ varanlega? Þetta er ekki hægt að afturkalla.`,
      autoArchiveTitle: 'Geyma gömul samtöl sjálfkrafa',
      autoArchiveDesc:
        'Geymir sjálfkrafa samtöl sem þú hefur ekki snert um stund. Fest samtöl eru aldrei geymd og engu er eytt — geymd samtöl flytjast bara hingað.',
      autoArchiveDaysLabel: 'Geyma eftir',
      autoArchiveDaysUnit: 'daga óvirkni',
      autoArchiveFailed: 'Gat ekki uppfært sjálfvirka geymslu',
      defaultDirTitle: 'Sjálfgefin verkefnamappa',
      defaultDirDesc: 'Nýjar lotur byrja í þessari möppu nema þú veljir aðra. Skildu óstillt til að nota heimamöppuna.',
      defaultDirUpdated: 'Sjálfgefin verkefnamappa uppfærð — byrjaðu nýja samræðu (Ctrl/⌘+N) til að hún taki gildi',
      defaultsTo: label => `Sjálfgefið: ${label}.`,
      change: 'Breyta',
      choose: 'Velja',
      clear: 'Hreinsa',
      notSet: 'Ekki stillt',
      failedLoad: 'Gat ekki hlaðið geymdum lotum',
      unarchiveFailed: 'Tókst ekki að taka úr geymslu',
      deleteFailed: 'Eyðing mistókst',
      updateDirFailed: 'Gat ekki uppfært sjálfgefna möppu',
      clearDirFailed: 'Gat ekki hreinsað sjálfgefna möppu'
    },
    toolsets: {
      loadingConfig: 'Hleð stillingum',
      savedTitle: 'Skilríki vistað',
      savedMessage: key => `${key} uppfært.`,
      removedTitle: 'Skilríki fjarlægt',
      removedMessage: key => `${key} fjarlægt.`,
      failedSave: key => `Ekki tókst að vista ${key}`,
      failedRemove: key => `Ekki tókst að fjarlægja ${key}`,
      failedReveal: key => `Ekki tókst að sýna ${key}`,
      removeConfirm: key => `Fjarlægja ${key} úr .env?`,
      set: 'Stilla',
      notSet: 'Ekki stillt',
      selectedTitle: 'Veitandi valinn',
      selectedMessage: provider => `${provider} er nú virkt.`,
      failedSelect: provider => `Ekki tókst að velja ${provider}`,
      failedLoad: 'Ekki tókst að hlaða verkfærastillingum',
      noProviderOptions:
        'Þetta verkfærasett hefur enga veitendavalkosti — virkjaðu það og það virkar með núverandi uppsetningu.',
      noProviders: 'Engir veitendur eru tiltækir fyrir þetta verkfærasett núna.',
      ready: 'Tilbúið',
      needsSignIn: 'Þarf innskráningu',
      needsSetup: 'Þarf uppsetningu',
      openamerIncluded: 'Innifalið í OpenAmer-áskrift — skráðu þig inn í OpenAmer Portal til að virkja.',
      openamerAuthNeededTitle: 'Skrá inn í OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} er vistað en virkjast ekki fyrr en þú skráir þig inn í OpenAmer Portal.`,
      openamerAuthSignIn: 'Skrá inn',
      openamerAuthDoneTitle: 'OpenAmer Portal tengt',
      openamerAuthDoneMessage: 'Áskriftarbakendarnir þínir eru nú virkir.',
      openamerAuthFailed: 'Innskráningu í OpenAmer Portal lauk ekki',
      noApiKeyRequired: 'Enginn API-lykill nauðsynlegur.',
      postSetupHint: step =>
        `Þessi bakendi þarf einskiptis uppsetningu (${step}). Keyrir á þessari vél — getur tekið nokkrar mínútur.`,
      postSetupInstalledHint: 'Uppsett. Keyrðu uppsetninguna aftur aðeins ef eitthvað er bilað.',
      postSetupRun: 'Keyra uppsetningu',
      postSetupRerun: 'Keyra uppsetningu aftur',
      postSetupInstalled: 'Uppsett',
      postSetupRunning: 'Set upp…',
      postSetupStarting: 'Ræsi…',
      postSetupCompleteTitle: 'Uppsetningu lokið',
      postSetupCompleteMessage: step => `${step} uppsett.`,
      postSetupErrorTitle: 'Uppsetningu lauk með villum',
      postSetupErrorMessage: step => `Athugaðu annál ${step}.`,
      postSetupFailed: step => `Ekki tókst að keyra uppsetningu ${step}`,
      webSearchActive: backend => `Leit: ${backend}`,
      webExtractActive: backend => `Úrdráttur: ${backend}`,
      webCapabilityUnset: 'ekki stillt',
      webUseForSearch: 'Nota fyrir leit',
      webUseForExtract: 'Nota fyrir úrdrátt',
      webUsedForSearch: 'Leitarbackend',
      webUsedForExtract: 'Úrdráttarbakendi',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} sér nú um ${capability} á vefnum.`,
      failedSelectCapability: provider => `Ekki tókst að stilla ${provider}`,
      loadingModels: 'Hleð líkansskrá...',
      modelSectionTitle: 'Líkan',
      modelCount: count => `${count} líkan${count === 1 ? '' : 's'}`,
      modelInUse: 'Í notkun',
      modelDefault: 'sjálfgefið',
      modelInactiveHint: 'Veldu þennan bakenda fyrst til að breyta líkaninu.',
      modelSelectedTitle: 'Líkan valið',
      modelSelectedMessage: model => `${model} gildir fyrir nýjar lotur.`,
      failedSelectModel: model => `Ekki tókst að velja ${model}`,
      terminalBackend: {
        sectionTitle: 'Keyrslubakendi',
        loading: 'Athuga keyrslubakenda…',
        failedLoad: 'Gat ekki hlaðið bakendum skjáhermis',
        ready: 'Tilbúið',
        needsSetup: 'Þarf uppsetningu',
        unavailable: 'Ekki tiltækt',
        inUse: 'Í notkun',
        selectedTitle: 'Bakendi valinn',
        selectedMessage: backend => `Skipanir í skjáhermi keyra nú um ${backend}. Gildir fyrir nýjar lotur.`,
        failedSelect: backend => `Ekki tókst að velja ${backend}`,
        needsSetupHint: 'Þú getur valið þennan bakenda núna — skipanir mistakast þar til uppsetningu er lokið.'
      }
    },
    customEndpoints: {
      title: 'Sérstök endapunkt',
      delete: 'Eyða endapunkti',
      emptyTitle: 'Engin sérstök endapunkt',
      emptyDesc: 'Bættu við OpenAI-samhæfðum endapunkti hér að neðan.',
      providerId: 'Auðkenni veitanda',
      endpointUrl: 'URL endapunkts',
      defaultModel: 'Sjálfgefin modell',
      apiKey: 'API-lykill',
      useForNewChats: 'Nota fyrir ný spjall',
      discover: 'Finna modeller',
      newEndpoint: 'Nýtt endapoint'
    },
    computerUse: {
      checking: 'Athuga Computer Use stöðu…',
      installHint: 'Setja upp cua-driver bakendi hér að neðan til að keyra þessa tölvu.',
      screenRecording: 'Skjámupptaka',
      driverHealth: 'Heilsa drivera',
      ready: 'Computer Use er tilbúið. Biddu agentinn að taka skjámynd af forriti og klicka í kringum.'
    },
    uninstall: {
      dangerZone: 'Hættusvæði',
      confirm: 'Staðfesta niðurtöku',
      action: 'Fjarlægja OpenAmer',
      guiTitle: 'Fjarlægja aðeins Chat GUI',
      guiDesc: 'Fjarlægja þetta skjáborðsforrit. OpenAmer agentinn, stilluingar þínar og samtölum halda í sig.',
      guiConsequence: 'skjáborðs Chat GUI (þetta forrit og gögn þess)',
      liteTitle: 'Fjarlægja GUI + agent, halda gögnum mínum',
      liteDesc:
        'Fjarlægja forritið og OpenAmer agentinn en halda stilluingum, samtölum og lykilorðum til að setja upp aftur.',
      liteConsequence: 'Chat GUI og OpenAmer agentinn (stilluingar, samtöl og lykilorð halda í sig)',
      fullTitle: 'Fjarlægja allt',
      fullDesc:
        'Fjarlægja forritið, agentinn og öll notendagögn - stilluingar, samtöl, áætlað verkefni, lykilorð, skrár.',
      fullConsequence: 'ALLT - Chat GUI, OpenAmer agentinn og allar stilluingar þínar, samtöl, lykilorð og skrár'
    },
    billingUi: {
      threshold: 'Þröskuldur',
      thresholdAria: 'Þröskuldur sjálfsviðbótar',
      reloadTo: 'Endurhlaða upp í',
      reloadToAria: 'Magn sem endurhlaða upp í við sjálfsviðbót',
      turnOffQuestion: 'Slökkva á sjálfsviðbót?',
      turnOff: 'Slökkva á',
      disable: 'Slökkva',
      openVerification: 'Opna staðfestingarsíðu',
      dismiss: 'Hafna',
      waiting: 'Bíð eftir staðfestingartengli…',
      verifyToContinue: 'Staðfestu til að halda áfram',
      openPortal: 'Opna gátt',
      currentPlan: 'Núverandi áætlun',
      scheduled: 'Áætlað',
      downgrade: 'Niðurgræða',
      backToBilling: 'Til baka í reikninga',
      plans: 'Áætlanir',
      noPlans: 'Engar áætlanir eru í boði til að breyta til núna.',
      tryAgain: 'Reyna aftur'
    },
    memoryProvider: {
      loadFailed: error => `Mistókst að hlaða stillingum minnisveitu: ${error}`,
      retry: 'Reyna aftur',
      loading: 'Hleð stillingum minnisveitu...',
      settingsTitle: label => `${label} stillingar`,
      pillSet: label => `${label} sett`,
      pillUnset: label => `${label} ekki sett`,
      fullConfig: 'Allar stillingar…'
    }
  },
  skills: {
    tabSkills: 'Færni',
    tabToolsets: 'Verkfæri',
    tabHub: 'Fletta í Hub',
    all: 'Öll',
    searchSkills: 'Leita að færni...',
    searchToolsets: 'Leita að verkfærum...',
    refresh: 'Endurhlaða færni',
    refreshing: 'Endurhleð færni',
    loading: 'Hleð hæfileikum...',
    noSkillsTitle: 'Engin færni fannst',
    noSkillsDesc: 'Tilprófaðu víðari leitarorð eða annað flokkunarflokk.',
    noToolsetsTitle: 'Engin verkfærasett fundust',
    noToolsetsDesc: 'Tilprófaðu víðari leitarorð.',
    noDescription: 'Engin lýsing.',
    configured: 'Uppsett',
    needsKeys: 'Þarf lykla',
    visionModelHint: 'Sýn notar hjálparsniðstillinguna þína — myndarhæfni-líkanið er valið þar, ekki eftir birðja hér.',
    visionModelLink: 'Veldu sýnarlíkan í Stillingar → Módel',
    skillsLoadFailed: 'Færni mistiðst að hlaða',
    skillArchivedTitle: 'Færni í geymi',
    skillArchivedMessage: 'Hægt að endurheimta með openamer curator restore.',
    hub: {
      searchPlaceholder: 'Leitaðu í hæfniskú',
      search: 'Leita',
      searching: 'Leitar...',
      connectingHubs: 'Tengist hæfniskúrum...',
      connectedHubs: 'Tengdir kúr:',
      featured: 'Úrvaldar færni',
      landingHint:
        'Leitaðu í kúrnum til að skoða uppsettanlegar færni frá opinberum skránum, GitHub og samfélagslegum áttunum.',
      noResults: 'Engar samsvarandi færni fundust í kúrnum.',
      installed: 'Uppsett',
      install: 'Setja upp',
      installing: 'Set up...',
      uninstall: 'Fjarlægja',
      uninstalling: 'Fjarlægi...',
      updateAll: 'Uppfæra uppsettu',
      updating: 'Uppfæri...',
      preview: 'Forskoða',
      scan: 'Skanna',
      scanning: 'Skannar...',
      close: 'Loka',
      files: 'Skrár',
      noReadme: 'Þessi hæfni hefur enga SKILL.md-forskoðun.',
      trust: {
        builtin: 'Innbyggt',
        trusted: 'Traust',
        community: 'Samfélag'
      },
      verdictSafe: 'Öruggt',
      verdictCaution: 'Varúð',
      verdictDangerous: 'Hættulegt',
      policyAllow: 'Uppsetning er leyfð',
      policyAsk: 'Skoða áður en þú setur upp',
      policyBlock: 'Uppsetning hindruð af stefnu',
      noFindings: 'Engar öryggisniðurstöður.',
      updateStarted: 'Uppdatear uppsettar hæfni...',
      actionFailed: 'Hæfniaðgerð mistókst',
      actionLog: 'Aðgerðarlog',
      loadFailed: 'Hæfnihubb mistókst að hlaða',
      previewFailed: 'Hæfniforskoðun mistókst',
      scanFailed: 'Öryggisskannun mistókst',
      searchFailed: 'Leit í hubbi mistókst',
      resultCount: (count, ms) => `Fann ${count} result${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}.`,
      timedOut: sources => `Tímamörk náð: ${sources}`,
      findings: count => `Niðurstöður: ${count} finding${count === 1 ? '' : 's'}`,
      installStarted: name => `Set ${name} upp...`,
      uninstallStarted: name => `Fjarlægi ${name}...`
    },
    toolsetsRefreshFailed: 'Mistókst að endurnýja verkfærastafla',
    skillEnabled: 'Hæfni virk',
    skillDisabled: 'Hæfni óvirk',
    toolsetEnabled: 'Verkfærastafli virkur',
    toolsetDisabled: 'Verkfærastafli óvirkur',
    sortMostUsed: 'Mest notað',
    sortMostUsedDesc: '↓ Mest notað',
    sortLeastUsedAsc: '↑ Minnst notað',
    enableAll: 'Virkja öll',
    disableAll: 'Slökkva á öllum',
    disableUnused: 'Slökkva á ónotuðum',
    bulkNoChange: 'Ekkert til að breyta.',
    provenance: {
      agent: 'Lært',
      bundled: 'Innbyggt',
      hub: 'Miðstöð'
    },
    changesApplyNewSessions: 'Breytingar gilda fyrir nýjar setur.',
    skillUpdated: 'Hæfni uppfærð',
    edit: 'Breyta',
    archive: 'Safna',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} verkfærasett virk`,
    configureToolset: label => `Stilla ${label}`,
    toggleToolset: label => `Kveikja/slökkva á verkfærasetti ${label}`,
    appliesToNewSessions: name => `${name} gildir fyrir nýjar lotur.`,
    failedToUpdate: name => `Ekki tókst að uppfæra ${name}`,
    sortAlpha: 'A–Ö',
    bulkUpdated: count => `Uppfært: ${count} ${count === 1 ? 'item' : 'items'} fyrir nýjar lotur.`,
    usageCount: count => `notað ${count}×`,
    emptyNoneFound: noun => `Engin ${noun} fundust`,
    emptyNothingMatches: query => `Ekkert passar við „${query}“.`,
    emptyNoneAvailable: noun => `Engin ${noun} tiltæk enn.`,
    tabPlugins: 'Viðbætur',
    searchPlugins: 'Leita að viðbótum...',
    pluginsCount: n => `${n} viðbætur`,
    pluginsEmptyTitle: 'Engar viðbætur fundust',
    pluginsEmptyDesc:
      'Uppsetja einna frá Git-geymslum hér að ofan — viðbætur umboðsins eru óvirkar þar til þær eru virkjaðar.',
    pluginsNoMatch: 'Engin viðbót samræmist þessari leit',
    pluginsLoadFailed: 'Gat ekki hlaðið viðbótum',
    pluginsInstall: 'Setja upp',
    pluginsInstallOk: name => `Viðbót „${name}“ uppsett`,
    pluginsInstallFailed: 'Uppsetning misstakist',
    pluginsInstallPlaceholder: 'eigandi/geymsla eða https://github.com/eigandi/geymsla',
    pluginsRescan: 'Skoða aftur',
    pluginsRescanFailed: 'Endurskoðun misstakist',
    pluginsStatusDisabled: 'afsett',
    pluginsStatusEnabled: 'virk',
    pluginsSearchFailed: 'Leit á GitHub misstakist',
    pluginsDiscoverAction: query => `Leita á GitHub að „${query}“`,
    pluginsDiscoverResults: (n, query) => `${n} geymslur merktar openamer-plugin fyrir "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Ekkert fundst á GitHub fyrir „${query}“ — leitin finnur aðeins geymslur með openamer-plugin merkingu, og óauðkennd leit á GitHub er takmörkuð. Uppsetja nákvæman eiganda/geymslu hér að ofan í staðinn.`,
    pluginsStatusInactive: 'óvirk',
    pluginsToggleFailed: 'Gat ekki breytt stöðu viðbótar'
  },
  starmap: {
    importEmpty: 'Settu inn kortakóða til að hlaða honum.',
    importedBadge: 'Innflutt kort',
    resetToMine: 'Til baka að mínu korti',
    title: 'Minnisgraf',
    close: 'Loka minnisgraf',
    refresh: 'Endurhlaða',
    memory: 'Minni',
    filterAll: 'Öll',
    filterUsed: 'Notað',
    filterLearned: 'Lært',
    viewGraph: 'Graf',
    loadFailed: 'Ekki tókst að hlaða minnisgraf',
    loading: 'Hleð…',
    emptyTitle: 'Enkert lært enn',
    emptyDesc: 'Þegar OpenAmer byggir færni og minni fyrir vinnu þína birtist það hér.',
    share: 'Deila korti',
    shareHint:
      'Afritaðu kóðann til að deila þessu korti eða settu inn einn til að hlaða því. Hann inniheldur aðeins uppsetningu, ekki minni- eða færnistexta þinn.',
    shareTitle: 'Flytja kort inn / út',
    sharePlaceholder: 'Settu inn kortakóða…',
    copy: 'Afrita kortakóða',
    copied: 'Afritað!',
    importMap: 'Flytja inn kort',
    importBtn: 'Hlaða',
    subtitle: (nodes, clusters) => `${nodes} færniþættir í ${clusters} flokkum`,
    importSuccess: nodes => `Hlaðið korti með ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Lokaðu agentum',
    title: 'Rækta trjá',
    subtitle: 'Lifandi undiragentastarf fyrir núverandi umferð.',
    emptyTitle: 'Engir lifandi undiragentar',
    emptyDesc: 'Þegar umferð felur verk úr, streyma afritagentar framkvæmdina hér.',
    running: 'Í gangi',
    failed: 'Mistekst',
    done: 'Lokið',
    streaming: 'Streymir',
    files: 'Skrár',
    ageNow: 'núna',
    moreFiles: count => `+${count} fleiri skrár`,
    delegation: index => `Úthlutun ${index}`,
    workers: count => `${count} vinnuþræðir`,
    workersActive: count => `${count} virkir`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} virkir`,
    failedCount: count => `${count} mistókust`,
    toolsCount: count => `${count} verkfæri`,
    filesCount: count => `${count} skrár`,
    updatedAgo: age => `uppfært ${age}`,
    ageSeconds: seconds => `${seconds} sek. síðan`,
    ageMinutes: minutes => `${minutes} mín. síðan`,
    ageHours: hours => `${hours} klst. síðan`,
    ageDays: days => `${days} d. síðan`,
    durationSeconds: seconds => `${seconds} sek.`,
    durationMinutes: (minutes, seconds) => `${minutes} mín. ${seconds} sek.`,
    tokens: value => `${value} tákn`
  },
  commandCenter: {
    close: 'Lokaðu stjórnarmiðstöð',
    paletteTitle: 'Stjórnarspjal',
    back: 'Til baka',
    searchPlaceholder: 'Leita í setum, yfirlitum og aðgerðum',
    goTo: 'Fara í',
    goToSession: 'Fara í setu',
    generatePet: {
      title: 'Búðu til dýr',
      placeholder: 'Lýstu dýri til að búa til…',
      promptHint: 'Skrifaðu lýsingu og ýttu á Enter til að búa til fjögur útlit.',
      readyHint: 'Ýttu á Enter til að búa til fjögur útlit úr lýsingunni þinni.',
      generate: 'Búa til',
      generating: 'Búi til…',
      retry: 'Reyna aftur',
      hatch: 'Klekja út',
      spawning: 'Kemur út…',
      hatching: 'Klekkja út dýrið þitt…',
      hatchingSub: 'Gef því lífi…',
      hatched: 'Það klekkti út!',
      hatchComposing: 'Setja saman…',
      hatchSaving: 'Næstu…',
      namePlaceholder: 'Nefndu dýrið þitt',
      staleBackend: 'Uppfærðu OpenAmer til að búa til dýr.',
      backgroundHint: 'Þú getur lokað þessu — OpenAmer tilkynntir þér þegar því er lokið.',
      slowProviderHint: 'Þetta getur tekið nokkrar mínútur',
      remix: 'Endurblanda',
      remixConfirmTitle: 'Endurblanda þetta útlit?',
      remixConfirmBody:
        'Þetta býr til nýtt sett af uppköstum og notar þetta sem upphafspunkt. Það getur tekið nokkrar mínútur.',
      genericError: 'Uppbygging mistuðst — tilraun aftur eða veldu tillaga.',
      referenceImageTooLarge: 'Tilvísunarmyndin er of stór. Notaðu eina sem er undir 16 MB.',
      referenceImageInvalid: 'Ekki tókst að lesa þessa tilvísunarmynd. Tilraun með PNG, JPG, WebP eða GIF.',
      adopt: 'Samþykkja',
      startOver: 'Byrja upp á nýtt',
      hatchRow: (_state, done, total) => `Teikna ramma ${done} af ${total}…`
    },
    installTheme: {
      title: 'Setja upp þema…',
      pageTitle: 'Setja upp þema',
      placeholder: 'Leita í VS Code Marketplace...',
      loading: 'Leitar í Marketplace...',
      error: 'Ekki náði sambandi við Marketplace.',
      empty: 'Engin þemu passa.',
      install: 'Setja upp',
      installing: 'Set uppi...',
      installed: 'Uppsett',
      installs: count => `${count} uppsetningar`
    },
    settingsFields: 'Stillingarfeltr',
    mcpServers: 'MCP-þjónar',
    archivedChats: 'Safnaðar spjallræður',
    sections: {
      maintenance: 'Viðhald',
      sessions: 'Setur',
      system: 'Kerfi',
      usage: 'Notkun'
    },
    branches: 'Greinar',
    commands: 'Skipanir',
    commandCenter: 'Stjórnarmiðstöð',
    appearance: 'Útlit',
    settings: 'Stillingar',
    changeTheme: 'Breyta þema',
    changeColorMode: 'Breyta litstillingu…',
    pets: {
      title: 'Dýr',
      placeholder: 'Leita að dýrum…',
      loading: 'Hleð galeríu dýra…',
      error: 'Ekki tókst að ná í gallerí dýra.',
      staleBackend: 'Endurræstu OpenAmer til að nota dýr — bakendinn er eldri en þessi eiginleiki.',
      empty: 'Engin dýr passa.',
      turnOff: 'Slökkt á',
      turnOn: 'Kveikt á',
      installed: 'Uppsett',
      generatedTag: 'Myndað',
      adoptFailed: 'Ekki tókst að ætla þetta dýr.',
      toggleFailed: 'Ekki tókst að virka dýrið.',
      noneAvailable: 'Engin dýr í boði — veldu eitt hér að neðan til að setja upp.'
    },
    actionStartedWaiting: 'Aðgerð hafinn, bið eftir stöðu...',
    loadingStatus: 'Hleð stöðu...',
    recentLogs: 'Nýjustu skrár',
    noLogs: 'Engar skrár hafa verið hleððar enn.',
    statSessions: 'Sessíur',
    statApiCalls: 'API-sími',
    statTokens: 'Tokens inn/út',
    statCost: 'Áætlaður kostnaður',
    loadingUsage: 'Hleð notkun...',
    retry: 'Reyna',
    dailyTokens: 'Tokens dagsins',
    input: 'inn',
    output: 'út',
    noDailyActivity: 'Engin dagleg virkni.',
    topModels: 'Vinsældustu módel',
    noModelUsage: 'Engin módelnotkun enn.',
    topSkills: 'Vinsældustu hæfileikar',
    noSkillActivity: 'Engin hæfileikavirkni enn.',
    logFile: 'Loggskrá',
    logLevel: 'Stig',
    startInBranch: branch => `Ný samræða í ${branch}`,
    sectionDescriptions: {
      maintenance: 'Greiningar, öryggisafrit, færniumsjón og minnisgögn',
      sessions: 'Leita í lotum og stjórna þeim',
      system: 'Staða, annálar og kerfisaðgerðir',
      usage: 'Tókar, kostnaður og færnivirkni yfir tíma'
    },
    nav: {
      newChat: {
        title: 'Ný lota',
        detail: 'Byrja nýja lotu'
      },
      settings: {
        title: 'Stillingar',
        detail: 'Stilla OpenAmer skjáborðið'
      },
      skills: {
        title: 'Færni',
        detail: 'Færni, verkfæri og MCP-þjónar'
      },
      messaging: {
        title: 'Skilaboðaþjónustur',
        detail: 'Setja upp Telegram, Slack, Discord og fleira'
      },
      artifacts: {
        title: 'Afurðir',
        detail: 'Skoða skráð úttak'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Lotuspjald',
        detail: 'Leita í lotum, festa og stjórna'
      },
      system: {
        title: 'Kerfisspjald',
        detail: 'Staða gáttar, annálar, endurræsing/uppfærsla'
      },
      usage: {
        title: 'Notkunarskjald',
        detail: 'Tókar, kostnaður og færnivirkni'
      }
    },
    providerNavigate: 'Fletta',
    providerSessions: 'Lotur',
    refresh: 'Endurhlaða',
    refreshing: 'Endurhleður...',
    noResults: 'Engar niðurstöður fundust.',
    pinSession: 'Festa lotu',
    unpinSession: 'Losa lotu',
    exportSession: 'Flytja lotu út',
    deleteSession: 'Eyða lotu',
    noSessions: 'Engar lotur enn.',
    gatewayRunning: 'Skilaboðagáttin er í keyrslu',
    gatewayStopped: 'Skilaboðagáttin er stöðvuð',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Virkar lotur ${count}`,
    restartGateway: 'Endurræsa gátt',
    gatewayRestartFailed: 'Endurræsing gáttar mistókst.',
    updateOpenAmer: 'Uppfæra OpenAmer',
    actionRunning: 'keyrir',
    actionDone: 'lokið',
    actionFailed: 'mistókst',
    days: count => `${count} d.`,
    actualCost: cost => `raunkostnaður ${cost}`,
    noUsage: period => `Engin notkun síðustu ${period} daga.`,
    actions: count => `${count} aðgerðir`,
    logSearchPlaceholder: 'Sía annálalínur...',
    maintenance: {
      runOps: 'Greiningar',
      doctor: 'Keyra doctor',
      doctorDesc: 'Heilsufarsskoðun á uppsetningu, stillingum og veitendum',
      securityAudit: 'Öryggisúttekt',
      securityAuditDesc: 'Skanna stillingar og færni fyrir áhættusömum stillingum',
      backup: 'Búa til öryggisafrit',
      backupDesc: 'Zip-a stillingar, minni, færni og lotur',
      debugShare: 'Deila greiningargögnum',
      debugShareDesc:
        'Hleður upp afmáðri skýrslu og annálum og gefur deilanlegar slóðir (eyðast sjálfkrafa eftir 6 klst.)',
      debugShareRunning: 'Hleð upp greiningarskýrslu...',
      debugShareLinks: 'Deilislóðir',
      debugShareFailed: 'Deiling greiningargagna mistókst',
      copyLink: 'Afrita slóð',
      linkCopied: 'Slóð afrituð',
      curator: 'Færniumsjón',
      curatorDesc: 'Bakgrunnsskoðun sem setur úrelta, sjálfstofnaða færni í geymslu',
      curatorPaused: 'Í hléi',
      curatorActive: 'Virkur',
      curatorDisabled: 'Óvirkur',
      curatorLastRun: when => `Síðasta keyrsla ${when}`,
      curatorNeverRan: 'Aldrei keyrð',
      pause: 'Gera hlé',
      resume: 'Halda áfram',
      runNow: 'Keyra núna',
      memoryData: 'Minnisgögn',
      memoryDataDesc: 'Innbyggðar minnisskrár sem sprautað er inn í hverja lotu',
      memoryProvider: name => `Virkur veitandi: ${name}`,
      builtinMemory: 'innbyggt',
      memoryFile: 'Minni umboðsmanns (MEMORY.md)',
      userFile: 'Notandasnið (USER.md)',
      bytes: size => size,
      empty: 'tómt',
      resetMemory: 'Endurstilla minni',
      resetUser: 'Endurstilla snið',
      resetAll: 'Endurstilla bæði',
      resetConfirm: target => `Eyða ${target}? Þetta er ekki hægt að afturkalla.`,
      resetDone: files => `Eytt: ${files}.`,
      resetFailed: 'Endurstilling minnis mistókst',
      actionStarted: name => `${name} hófst — fylgist með annálinum...`,
      actionFailed: name => `Ekki tókst að ræsa ${name}`,
      running: 'Keyrir...',
      viewLog: 'Aðgerðarannáll'
    }
  },
  messaging: {
    disabled: 'Óvirkt',
    unsavedChanges: 'Óúvistaðar breytingar',
    saving: 'Vista...',
    saveChanges: 'Vista breytingar',
    saved: 'Vistað',
    replaceValue: 'Skiptu um núverandi gildi',
    openDocs: 'Opna skjöl',
    restartToApply: 'Þessi breyting tekur gildi eftir að hleðsluþjóninum er endurræst.',
    restartToReconnect: 'Nýjar aðgangsupplýsingar taka gildi eftir að hleðsluþjóninum er endurræst.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot-token',
        help: 'Búðu til bot með @BotFather og limtu síðan tokenið sem hann gefur þér.',
        placeholder: 'Limdu Telegram bot-token'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Leyfð Telegram notanda-ID',
        help: 'Mælt með. Tölugild notanda-ID frá @userinfobot, skilin með kommu. Án þess getur hver sem helst sent þér bein skilaboð á botinn.'
      },
      TELEGRAM_PROXY: {
        label: 'Proxy-URL',
        help: 'Aðeins nauðsynlegt á netum þar sem Telegram er blokkað.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bot-token',
        help: 'Búðu til forrits í Discord-þróunarhliðinu, bættu við bot og limtu síðan tokenið.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Leyfð Discord notanda-ID',
        help: 'Mælt með. Discord notanda-ID, skilin með kommu.'
      },
      SIGNAL_ACCOUNT: {
        help: 'Númerið sem er skráð í signal-cli brúinni þinni.',
        label: 'Símanúmer'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Leyfilegir Signal-notendur',
        help: 'Mælt er með. Signal-identifikarar, með komu sem aðskiljandi.'
      },
      WHATSAPP_ENABLED: {
        label: 'Virkja WhatsApp-brú',
        help: 'Staðfest automatískt með rofanum hér að neðan. Ekki breyta nema þú vitir að þú þarft það.'
      },
      WHATSAPP_MODE: {
        label: 'Brúhamur'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Leyfilegir WhatsApp-notendur',
        help: 'Mælt er með. Símanúmer eða WhatsApp-auðkenni, með komu sem aðskiljandi.'
      },
      SLACK_APP_TOKEN: {
        help: 'Notaðu app-stafinn sem Socket Mode þarf.',
        placeholder: 'Límdu inn Slack app-staf',
        label: 'Slack-apptoken'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Leyfð Slack notendauðkenni',
        help: 'Mælt er með. Slack notendauðkenni skilin með komum.'
      },
      MATTERMOST_URL: {
        label: 'Þjónarborðs-URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot-stafur'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Leyfð notendauðkenni',
        help: 'Mælt er með. Mattermost notendauðkenni skilin með komum.'
      },
      MATRIX_HOMESERVER: {
        label: 'Heimþjónarborðs-URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Aðgangstafur'
      },
      MATRIX_USER_ID: {
        label: 'Notendauðkenni bots',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Leyfð Matrix notendauðkenni',
        help: 'Mælt er með. Notendauðkenni í forminu @notandi:server, skilin með komum.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL Signal-gagnbrúar',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL á gangandi signal-cli REST-gagnbrú.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Svarstíll',
        help: 'first, all eða off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Leyfa alla Discord-notendur',
        help: 'Aðeins fyrir þróun. Þegar satt er, getur hver sem er sent botnum skilaboð án leyfislista.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Auðkenni heimrásar',
        help: 'Rás þar sem botinn sendir frumkvæðisskilaboð (cron-úttak, áminningar).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Heiti heimrásar',
        help: 'Birtingarheiti heimrásarinnar í annálum og stöðuúttaki.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Leyfa alla iMessage-notendur',
        help: 'Þegar satt er, er leyfislista BlueBubbles sleppt.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Leyfa alla Mattermost-notendur'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Heimrás'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Leyfa alla QQ-notendur'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Heimrás QQ',
        help: 'Sjálfgefin rás eða hópur fyrir cron-sendingar.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Heiti heimrásar QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack-botntoken',
        help: 'Notaðu botntoken úr OAuth & Permissions eftir að þú setur upp Slack-appið.',
        placeholder: 'Líma Slack-botntoken'
      }
    },
    search: 'Leita í skilaboðaþjónustum...',
    loading: 'Hleð skilaboðaþjónustum...',
    loadFailed: 'Ekki tókst að hlaða skilaboðaþjónustum',
    states: {
      connected: 'Tengt',
      connecting: 'Tengist',
      disabled: 'Óvirkt',
      fatal: 'Villa',
      gateway_stopped: 'Skilaboðagáttin er stöðvuð',
      not_configured: 'Þarf uppsetningu',
      pending_restart: 'Þarf endurræsingu',
      retrying: 'Reynir aftur',
      startup_failed: 'Ræsing mistókst'
    },
    unknown: 'Óþekkt',
    hintPendingRestart: 'Endurræstu gáttina úr stöðustikunni til að beita breytingunni.',
    hintGatewayStopped: 'Ræstu gáttina úr stöðustikunni til að tengjast.',
    credentialsSet: 'Skilríki stillt',
    needsSetup: 'Þarf uppsetningu',
    gatewayStopped: 'Skilaboðagáttin er stöðvuð',
    getCredentials: 'Fáðu þér skilríki',
    openSetupGuide: 'Opna uppsetningarleiðbeiningar',
    required: 'Nauðsynlegt',
    recommended: 'Mælt með',
    advanced: count => `Ítarlegt (${count})`,
    noTokenNeeded:
      'Þessi þjónusta þarf ekkert token hér. Notaðu leiðbeiningarnar hér fyrir ofan og virkjaðu svo hér fyrir neðan.',
    enabled: 'Virkt',
    clearField: key => `Hreinsa ${key}`,
    enableAria: name => `Virkja ${name}`,
    disableAria: name => `Gera ${name} óvirkt`,
    platformEnabled: name => `${name} virkt`,
    platformDisabled: name => `${name} óvirkt`,
    setupSaved: name => `Uppsetning ${name} vistuð`,
    keyCleared: key => `${key} hreinsað`,
    setupUpdated: name => `Uppsetning ${name} var uppfærð.`,
    failedUpdate: name => `Ekki tókst að uppfæra ${name}`,
    failedSave: name => `Ekki tókst að vista ${name}`,
    failedClear: key => `Ekki tókst að hreinsa ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Leita í vefaköllunum...',
    loading: 'Hleð vefaköllunum...',
    loadFailed: 'Ekki tókst að hlaða vefaköllunum',
    hint: 'Breytingar á áskriftum endurhleðsast þegar móttakarið er í gangi. Óvirkar áskriftir hafna komandi atburðum.',
    empty: 'Engar vefaköllunaráskriftir enn.',
    disabledTitle: 'Móttakari vefaköllunar er óvirkur',
    disabledBody:
      'Vefaköllun er sitt eigið gateway-kerfi. Virkjaðu þær hér til að taka við komandi HTTP-atburðum; spjallrásir þarf aðeins þegar áskrift sendir efni í Telegram, Discord, Slack eða annað rás.',
    enable: 'Virkja vefaköllunir',
    enabling: 'Virkji...',
    enableRow: 'Virkja',
    disableRow: 'Óvirkja',
    delete: 'Eyða',
    deleting: 'Eyði...',
    deleted: 'Vefhook eytt',
    deleteTitle: 'Eytir vefhooki',
    deleteDescPrefix: 'Þetta mun fjarlægja endanlega',
    deleteDescSuffix: '. Þetta er ekki hægt að afturtaka.',
    newSubscription: 'Ný skráning',
    restarting: 'Gátey endurræst...',
    restartNeeded: 'Vefhook eru virk, en gátey þarf enn að endurræst áður en móttakinn getur orðið tiltækur.',
    restartGateway: 'Endurræstu gátey',
    restartingGateway: 'Endurræst...',
    enabledRestarting: 'Vefhook virk; gátey endurræst...',
    all: '(öll)',
    deliverOnly: 'aðeins afhenda',
    createdTitle: 'Skráning búin',
    createdSecretHint: 'Afritaðu leyndarmálinu núna — aðeins er sýnt einu sinni.',
    webhookUrl: 'URL vefhooks',
    secretOnce: 'Leyndarmál (sýnt einu sinni)',
    done: 'Lokið',
    fieldName: 'Nafn',
    fieldNamePlaceholder: 't.d. github-push',
    deliverOptions: {
      github_comment: 'GitHub-athugið',
      log: 'Annáll',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Tölvupóstur'
    },
    subscriptions: (count: number) => `Áskriftir (${count})`,
    enabled: (name: string) => `Virkjað: „${name}“`,
    disabled: (name: string) => `Gert óvirkt: „${name}“`,
    deleteFailed: (name: string) => `Ekki tókst að eyða „${name}“`,
    toggleFailed: (name: string) => `Ekki tókst að uppfæra „${name}“`,
    restartFailed: (detail: string) => `Endurræsing gáttar mistókst${detail}`,
    fieldDescription: 'Lýsing',
    fieldDescriptionPlaceholder: 'Hvað þetta webhook gerir (valfrjálst)',
    fieldEvents: 'Atburðir',
    fieldEventsPlaceholder: 'aðskilin með kommu, hafðu autt fyrir alla',
    fieldSkills: 'Færni',
    fieldSkillsPlaceholder: 'heiti færniþátta aðskilin með kommu (valfrjálst)',
    fieldDeliver: 'Senda til',
    fieldDeliverOnly: 'Senda aðeins gögnin',
    fieldPrompt: 'Kvaðning',
    fieldPromptPlaceholder: 'Leiðbeiningar fyrir umboðsmanninn þegar webhookið kviknar (valfrjálst)',
    nameRequired: 'Heiti nauðsynlegt',
    create: 'Búa til',
    creating: 'Bý til...',
    created: 'Búið til',
    createFailed: (detail: string) => `Ekki tókst að búa til: ${detail}`,
    copy: 'Afrita'
  },
  profiles: {
    close: 'Loka á notandasniðum',
    nameHint: 'Stafrékkstafir, tölur, bindstrik og undirstrik. Hefst að vera með stafi eða tölu.',
    title: 'Notandasnið',
    search: 'Leita í notandasniðum...',
    loading: 'Hleð notandasniðum...',
    newProfile: 'Nýtt notandasnið',
    allProfiles: 'Öll notandasnið',
    showAllProfiles: 'Sýna öll notandasnið',
    manageProfiles: 'Stýra notandasniðum…',
    color: 'Litur…',
    autoColor: 'Sjálfkrafa',
    noProfiles: 'Engin notandasnið enn.',
    selectPrompt: 'Veldu notandasnið til að sjá nánari upplýsingar.',
    refresh: 'Uppfæra notandasnið',
    refreshing: 'Uppfæri notandasnið',
    default: 'sjálfgefið',
    env: 'umhverfi',
    defaultBadge: 'Sjálfgefið',
    rename: 'Endurnefna',
    renameMenu: 'Endurbreyta…',
    editSoul: 'Breyta SOUL.md…',
    copySetup: 'Afrit setup',
    copying: 'Afritar...',
    modelLabel: 'Módel',
    skillsLabel: 'Færni',
    notSet: 'Ekki sett',
    soulDesc: 'Kerfisfyrirspurn og persónufyrirmæli sem eru innbyggð í þessi prófíl.',
    soulOptional: 'valfrjálst',
    soulPlaceholderCloned: 'klónað',
    soulPlaceholderEmpty: 'tómt',
    unsavedChanges: 'Ósaveddar breytingar',
    loadingSoul: 'Hleð SOUL.md...',
    emptySoul: 'SOUL.md er tómt — byrjaðu að skrifa persónuna...',
    saving: 'Vista...',
    saveSoul: 'Vista SOUL.md',
    deleteTitle: 'Eyða prófíl?',
    deleteDescPrefix: 'Þetta mun eyða',
    deleteDescMid: 'og fjarlægja',
    deleteDescSuffix: 'mömmuls. Þetta er ekki hægt að gera óafturt.',
    deleting: 'Eyði...',
    createDesc: 'Notandaprofílar eru óháðar OpenAmer umhverfi: sérstakt uppsetningsyfirlag, færni og SOUL.md.',
    nameLabel: 'Nafn',
    cloneFrom: 'Klona frá',
    cloneFromNone: 'Ekkert (autt)',
    cloneFromDesc: 'Afritar uppsetningsyfirlag, færni og SOUL.md frá valdið upprunaprófíl.',
    cloneFromDefault: 'Klona frá sjálfgegnum',
    cloneFromDefaultDesc: 'Afritar uppsetningsyfirlag, færni og SOUL.md frá sjálfgegnumsprófílinu þinni.',
    nameRequired: 'Nafn er nauðsynlegt.',
    creating: 'Býr til...',
    createAction: 'Búa til notandaprófíl',
    renameTitle: 'Endurnefna notandaprófíl',
    renameDescPrefix: 'Endurnefnun uppfærir notandaprófílaskrána og öll wrapper-skript í',
    renameDescSuffix: '.',
    newNameLabel: 'Nýtt nafn',
    renaming: 'Endurnefni...',
    created: 'Notandaprófíl stofnaður',
    renamed: 'Notandaprófíl endurnefndur',
    deleted: 'Notandaprófíl eyðdur',
    setupCopied: 'Uppsetningsskipun afrituð',
    count: count => `Snið: ${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Skipta yfir í ${name}`,
    actionsFor: name => `Aðgerðir fyrir ${name}`,
    colorFor: name => `Litur fyrir ${name}`,
    setColor: color => `Setja lit ${color}`,
    skills: count => `Færniþættir: ${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Kerfisprompt / persóna fyrir þetta snið.
Skildu autt til að halda sjálfgefnu stillingunni ${mode}.`,
    invalidName: hint => `Ógilt heiti. ${hint}`,
    soulSaved: 'SOUL.md vistað',
    failedLoad: 'Ekki tókst að hlaða sniðum',
    failedDelete: 'Ekki tókst að eyða sniði',
    failedCopy: 'Ekki tókst að afrita uppsetningarskipun',
    failedLoadSoul: 'Ekki tókst að hlaða SOUL.md',
    failedSaveSoul: 'Ekki tókst að vista SOUL.md',
    failedCreate: 'Ekki tókst að búa til snið',
    failedRename: 'Ekki tókst að endurnefna snið'
  },
  cron: {
    days: {
      '0': 'Sunnudagur',
      '1': 'Mánudagur',
      '2': 'Þriðjudagur',
      '3': 'Miðvikudagur',
      '4': 'Fimmtudagur',
      '5': 'Föstudagur',
      '6': 'Laugardagur',
      '7': 'Sunnudagur'
    },
    topOfHour: 'Á hverri klukkustund',
    newCron: 'Nýtt cron',
    emptyDescNew:
      'Skipuleggðu prompt til að keyra á cron-tímasetningu. OpenAmer keyrir hann og afhendir niðurstöðurnar á þeim áfangastad sem þú velur.',
    emptyDescSearch: 'Prófundu víðari leitarsporun.',
    emptyTitleNew: 'Engin skipulögð verkefni enn',
    emptyTitleSearch: 'Engar samsvaranir',
    last: 'Síðasta:',
    next: 'Næsta:',
    noRuns: 'Engin keyrslur enn',
    manage: 'Stjórna',
    showRuns: 'Sýna keyrslur',
    hideRuns: 'Fela keyrslur',
    runHistory: 'Keyrsluferill',
    actionsTitle: 'Aðgerðir cron-verkefna',
    resume: 'Halda cron áfram',
    pause: 'Gera cron hlé',
    resumeTitle: 'Halda áfram',
    pauseTitle: 'Gera hlé',
    triggerNow: 'Keyra núna',
    edit: 'Breyta cron',
    deleteTitle: 'Eyða cron-verki?',
    deleteDescPrefix: 'Þetta mun fjarlægja',
    deleteDescSuffix: 'endanlega. Cron-verkið mun hætta að keyra samstundis.',
    deleting: 'Eyði...',
    resumed: 'Cron haldið áfram',
    paused: 'Cron gert hlé',
    triggered: 'Cron keyrt',
    deleted: 'Cron eytt',
    created: 'Cron búið til',
    updated: 'Cron upprætt',
    failedLoad: 'Mistókst að hlaða cron-verkum',
    failedUpdate: 'Mistókst að uppfæra cron-verk',
    failedTrigger: 'Mistókst að keyra cron-verk',
    failedDelete: 'Mistókst að eyða cron-verki',
    scheduleRequired: 'Tímasetning er nauðsynleg.',
    scriptOnlyEditHint: 'Verkefni eingöngu með skriptu (enginn AI-prompt). Verkefnaauðkenni:',
    saveChanges: 'Vista breytingar',
    createAction: 'Búa til cron',
    tabs: {
      jobs: 'Verkefni',
      blueprints: 'Sniðmyndir'
    },
    blueprints: {
      tab: 'Sniðmyndir',
      startFrom: 'Byrja frá',
      custom: 'Sérstakt',
      subtitle: 'Tilbúin sjálfvirkir',
      dialogDesc: 'Fyllið inn upplýsingarnar og tímasettið það.',
      scheduleIt: 'Tímasetja það',
      scheduling: 'Tímaseti...',
      scheduled: 'Sniðmynd tímasett',
      loading: 'Hleð niður sniðmyndum...',
      failedLoad: 'Mistókst að hlaða niður sniðmyndum',
      emptyTitle: 'Enginn sniðmyndir tiltækar',
      emptyDesc: 'Enginar sjálfvirkissniðmyndir eru tiltækar á þessum bakenda.'
    },
    close: 'Loka cron',
    title: 'Tímasett verk',
    count: count => `Verk: ${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Leita í cron-verkum...',
    loading: 'Hleð cron-verkum...',
    states: {
      enabled: 'virkjað',
      scheduled: 'tímasett',
      running: 'keyrir',
      paused: 'í hléi',
      disabled: 'óvirkt',
      error: 'villa',
      completed: 'lokið'
    },
    deliveryLabels: {
      local: 'Þetta skjáborð',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Tölvupóstur'
    },
    scheduleLabels: {
      daily: 'Daglega',
      weekdays: 'Á virkum dögum',
      weekly: 'Vikulega',
      monthly: 'Mánaðarlega',
      hourly: 'Á klukkustundar fresti',
      'every-15-minutes': 'Á 15 mínútna fresti',
      custom: 'Sérsniðið'
    },
    scheduleHints: {
      daily: 'Á hverjum degi kl. 9:00',
      weekdays: 'Mánudag til föstudags kl. 9:00',
      weekly: 'Á hverjum mánudegi kl. 9:00',
      monthly: 'Fyrsta dag hvers mánaðar kl. 9:00',
      hourly: 'Á heilli klukkustund',
      'every-15-minutes': 'Á 15 mínútna fresti',
      custom: 'Cron-syntax eða venjulegt tungumál'
    },
    dayFallback: value => `dagur ${value}`,
    everyDayAt: time => `Á hverjum degi kl. ${time}`,
    weekdaysAt: time => `Á virkum dögum kl. ${time}`,
    everyDayOfWeekAt: (day, time) => `Á hverjum ${day} kl. ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mánaðarlega á degi ${dayOfMonth} kl. ${time}`,
    everyHourAt: minute => `Á hverri klukkustund mínútu :${minute}`,
    actionsFor: title => `Aðgerðir fyrir ${title}`,
    failedSave: 'Ekki tókst að vista cron-verk',
    editTitle: 'Breyta cron-verki',
    createTitle: 'Nýtt cron-verk',
    editDesc: 'Uppfærðu tímasetningu, prompt eða sendingarviðtakanda. Breytingar gilda frá næstu keyrslu.',
    createDesc:
      'Tímasettu prompt til að keyra sjálfkrafa. Notaðu cron-syntax eða venjulega setningu eins og „á 15 mínútna fresti“.',
    nameLabel: 'Heiti',
    namePlaceholder: 'Morgunyfirlit',
    promptLabel: 'Kvaðning',
    promptPlaceholder: 'Taktu saman ólesna Slack-þræði og sendu mér topp 5 í tölvupósti...',
    frequencyLabel: 'Tíðni',
    deliverLabel: 'Senda til',
    deliverNeedsHomeChannel: 'stilltu heimrás fyrst',
    modelLabel: 'Líkan',
    modelDefault: 'Sjálfgefið (altækt líkan)',
    customScheduleLabel: 'Sérsniðin tímasetning',
    customPlaceholder: '0 9 * * * eða „á virkum dögum kl. 9“',
    customHint: 'Cron-segð eða setningar eins og „á klukkustundar fresti“ eða „á virkum dögum kl. 9“.',
    optional: 'Valfrjálst',
    promptRequired: 'Prompt er nauðsynlegt.',
    promptScheduleRequired: 'Prompt og tímasetning eru nauðsynleg.',
    runOk: 'Í lagi',
    runFailed: 'Mistókst'
  },
  artifacts: {
    search: 'Leita í hleðslueyðum...',
    refresh: 'Endurhlaða hleðslueyðum',
    refreshing: 'Endurhleð afurðum',
    indexing: 'Vísar nýlegum afurðum lotna',
    tabAll: 'Allt',
    tabImages: 'Myndir',
    tabFiles: 'Skrár',
    tabLinks: 'Tenglar',
    noArtifactsTitle: 'Engar afurðir fundust',
    noArtifactsDesc: 'Myndir og skráarúttak birtast hér eftir því sem lotur framleiða þau.',
    failedLoad: 'Ekki tókst að hlaða afurðum',
    openFailed: 'Opnun mistókst',
    itemsImage: 'myndir',
    itemsLink: 'tenglar',
    itemsFile: 'skrár',
    itemsGeneric: 'atriði',
    zero: '0',
    rangeOf: (start, end, total) => `${start}–${end} af ${total}`,
    goToPage: (itemLabel, page) => `Fara á ${itemLabel} síðu ${page}`,
    colTitleLink: 'Heiti tengils',
    colTitleFile: 'Heiti',
    colTitleDefault: 'Heiti',
    colLocationLink: 'URL',
    colLocationFile: 'Slóð',
    colLocationDefault: 'Staðsetning',
    colSession: 'Lota',
    kindImage: 'mynd',
    kindFile: 'skrá',
    kindLink: 'tengill',
    chat: 'Samtal',
    copyUrl: 'Afrita URL',
    copyPath: 'Afrita slóð'
  },
  sidebar: {
    groupAriaUngrouped: 'Flokka samtöl eftir vinnusvæði',
    showProjects: 'Sýna verkefni',
    showSessions: 'Sýna samtöl',
    groupTitleGrouped: 'Taka samtöl úr flokki',
    groupTitleUngrouped: 'Flokka eftir vinnusvæði',
    allPinned: 'Allt hér er fest. Losa samtal frá festingu til að sýna það í nýlegum.',
    shiftClickHint: 'Shift-klikka á samtal til að festa það',
    noWorkspace: 'Engin vinnusvæði',
    noProject: 'Engin verkefni',
    projectEmpty: 'Engin samtöl enn',
    noSessions: 'Engin samtöl enn',
    projects: {
      sectionLabel: 'Verkefni',
      newButton: 'Nýtt verkefni',
      createTitle: 'Nýtt verkefni',
      createDesc: 'Gefðu vinnusvæði nafn og bættu við einn eða fleiri möppum.',
      renameTitle: 'Endurnefna verkefni',
      addFolderTitle: 'Bæta við mappa',
      namePlaceholder: 't.d. Skunkworks',
      foldersLabel: 'Möppur',
      ideaLabel: 'Hugmynd',
      ideaPlaceholder: 'Við hvað snýst þetta verkefni? (vistast í IDEA.md)',
      ideaGenerate: 'Búa til hugmynd',
      ideaGenerating: 'Bý til…',
      ideaShuffle: 'Stokka sniðmát',
      noFolders: 'Engar möppur bættar við enn.',
      addFolder: 'Bæta við möppu',
      primaryBadge: 'aðal',
      removeFolder: 'Fjarlægja',
      create: 'Búa til',
      menu: 'Aðgerðir verkefnis',
      menuRename: 'Endurnefna',
      menuAppearance: 'Útlit',
      noColor: 'Enginn litur',
      menuAddFolder: 'Bæta við möppu',
      menuSetActive: 'Setja virkt',
      menuDelete: 'Eyða',
      reveal: 'Sýna í möppu',
      copyPath: 'Afrita slóð',
      removeFromSidebar: 'Fela úr hliðarstiku',
      createFailed: 'Gat ekki búið til verkefni',
      staleBackend:
        'Uppfærðu OpenAmer-bakendann til að búa til verkefni — bakendinn þinn er eldri en þetta skjáborðsforrit (Stillingar → Uppfærslur → Bakendi).',
      deleteConfirm: 'Þetta fjarlægir vistaða verkefnið úr OpenAmer. Skrár, git-hirslur og vinnutré haldast ósnert.',
      startWork: 'Nýtt vinnutré',
      newWorktreeTitle: 'Nýtt vinnutré',
      newWorktreeDesc: 'Gefðu branchinu fyrir þetta vinnutré heiti.',
      branchPlaceholder: 't.d. mitt-ega',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Leita í branchum…',
      baseBranchNone: 'Engin branch fundust',
      startWorkFailed: 'Gat ekki búið til vinnutré',
      convertBranch: 'Breyta branchi…',
      convertBranchTitle: 'Breyta branchi',
      convertBranchDesc: 'Opna úttekta brancha, eða búa til vinnutré fyrir laust branch.',
      convertBranchPlaceholder: 'Leita í branchum…',
      convertBranchInstead: 'Breyta fyrirliggjandi branchi',
      branchOpenExisting: 'opna',
      branchSwitchHome: 'skipta um heima',
      branchCreateWorktree: 'nýtt vinnutré',
      branchesLoading: 'Hleð branchum…',
      noBranches: 'Engin branch fundust',
      removeWorktree: 'Fjarlægja vinnutré',
      removeWorktreeFailed: 'Gat ekki fjarlægt vinnutré (óvistaðar breytingar?)',
      removeWorktreeConfirm:
        'Fjarlægja það úr git (eyðir vinnutrémöppunni; branchið helst), eða fela bara akreinuna úr hliðarstikunni og skilja vinnutréð eftir á diski.',
      removeWorktreeDirty:
        'Þetta vinnutré hefur óvistaðar breytingar. Þvinga fjarlægingu (kastar þeim breytingum), eða feldu akreinuna og hafðu það á diski.',
      forceRemove: 'Þvinga fjarlægingu',
      enter: label => `Opna ${label}`,
      reorder: label => `Endurraða ${label}`,
      toggle: label => `Sýna/fela lotur í ${label}`,
      back: 'Öll verkefni'
    },
    nav: {
      'new-session': 'Ný lota',
      skills: 'Færni',
      messaging: 'Skilaboðaþjónustur',
      artifacts: 'Afurðir'
    },
    searchAria: 'Leita í lotum',
    searchPlaceholder: 'Leita í lotum…',
    clearSearch: 'Hreinsa leit',
    noMatch: query => `Engar lotur passa við „${query}“.`,
    results: 'Niðurstöður',
    pinned: 'Festar',
    sessions: 'Lotur',
    cronJobs: 'Cron-verk',
    groupAriaGrouped: 'Sýna lotur sem einn lista',
    newSessionIn: label => `Ný lota í ${label}`,
    showMoreIn: (count, label) => `Sýna ${count} fleiri í ${label}`,
    loading: 'Hleð…',
    loadMore: 'Hlaða fleiri',
    loadCount: step => `Hlaða ${step} fleiri`,
    row: {
      pin: 'Festa',
      unpin: 'Losa',
      copyId: 'Afrita auðkenni',
      export: 'Flytja út',
      branchFrom: 'Búa til branch',
      rename: 'Endurnefna',
      archive: 'Geyma',
      newWindow: 'Nýr gluggi',
      hideTabBar: 'Fela flipastiku',
      openInNewTab: 'Opna í nýjum flipa',
      openInSplit: 'Opna í skiptingu',
      copyIdFailed: 'Gat ekki afritað auðkenni lotu',
      actionsFor: title => `Aðgerðir fyrir ${title}`,
      sessionActions: 'Aðgerðir lotu',
      sessionRunning: 'Lota í keyrslu',
      needsInput: 'Þarf inntak frá þér',
      waitingForAnswer: 'Bíður svars frá þér',
      finishedUnread: 'Lokið — ólesið',
      backgroundRunning: 'Bakgrunnsverk í keyrslu',
      handoffOrigin: platform => `Framselt frá ${platform}`,
      ownedByProfile: profile => `Snið: ${profile}`,
      renamed: 'Endurnefnt',
      renameFailed: 'Endurnefning mistókst',
      renameTitle: 'Endurnefna lotu',
      renameDesc: 'Gefðu þessari samræðu minnisstætt heiti. Skildu autt til að hreinsa.',
      untitledPlaceholder: 'Ónefnd lota',
      untitledChat: id => `Samtal ${id}`,
      ageNow: 'nú',
      ageDay: 'd',
      ageHour: 'klst',
      ageMin: 'mín'
    },
    dateDivider: {
      today: 'Fyrr í dag',
      yesterday: 'Í gær',
      thisWeek: 'Fyrr í þessari viku',
      lastWeek: 'Í síðustu viku',
      thisMonth: 'Fyrr í þessum mánuði'
    }
  },
  composer: {
    queueStuckTitle: 'Skilaboð í biðröð ekki sent',
    queueStuckBody:
      'Skilaboð í biðröð mistiðst ítrett að sjálfkrafa. Það er enn í biðröðinni — reyndu að senda það aftur.',
    previewUnavailable: 'Forsýning ekki tiltæk',
    dictating: 'Ráfar niður',
    preparingAudio: 'Undirbý audio',
    speakingResponse: 'Talar svar',
    readingAloud: 'Les upphátt',
    themeSuggestions: 'Ábendingar um skrifborðsþema',
    noMatchingThemes: 'Engin þemu passa.',
    themeTryPre: 'Prófbaðu',
    themeTryPost: '.',
    attachLabel: 'Hengja við',
    files: 'Skrár…',
    folder: 'Mappa…',
    images: 'Myndir…',
    pasteImage: 'Lím inn mynd',
    promptSnippets: 'Afrit af leiðslum…',
    tipPre: 'Leið: skrifaðu',
    tipPost: 'til að tilvísa skrám í texta.',
    message: 'Skilaboð',
    wakingProfile: profile => `Vek ${profile}…`,
    placeholderStarting: 'Ræsi OpenAmer...',
    placeholderReconnecting: 'Tengist OpenAmer aftur…',
    placeholderFollowUp: 'Senda framhald',
    newSessionPlaceholders: [
      'Hvað erum við að byggja?',
      'Gefðu OpenAmer verkefni',
      'Hvað er á huga þínum?',
      'Lýstu því sem þú þarft',
      'Hvað eigum við að taka á?',
      'Spurðu hvað sem er',
      'Byrjaðu með markmið'
    ],
    followUpPlaceholders: [
      'Senda framhald',
      'Bæta við samhengi',
      'Fínpússa beiðnina',
      'Hvað er næst?',
      'Haltu áfram',
      'Ýttu því lengra',
      'Aðlagaðu eða haltu áfram'
    ],
    startVoice: 'Byrja raddsamtal',
    queueMessage: 'Setja skilaboð í biðröð',
    steer: 'Stýra núverandi keyrslu',
    stop: 'Stöðva',
    send: 'Senda',
    speaking: 'Talar',
    transcribing: 'Umritar',
    thinking: 'Hugsar',
    muted: 'Hljóðnemi af',
    listening: 'Hlustar',
    muteMic: 'Slökkva á hljóðnema',
    unmuteMic: 'Kveikja á hljóðnema',
    stopListening: 'Hætta að hlusta og senda',
    stopShort: 'Stöðva',
    endConversation: 'Enda raddsamtal',
    endShort: 'Enda',
    stopDictation: 'Stöðva einlestur',
    transcribingDictation: 'Umrita einlestur',
    voiceDictation: 'Raddinnsláttur',
    speakReplies: 'Lesa svör upphátt',
    stopSpeakingReplies: 'Hætta að lesa svör upphátt',
    lookupLoading: 'Leita…',
    lookupNoMatches: 'Engin samsvörun.',
    lookupTry: 'Prófa',
    lookupOr: 'eða',
    commonCommands: 'Algengar skipanir',
    hotkeys: 'Flýtilyklar',
    helpFooter: 'opnar fullt spjald · backspace lokar',
    commandDescs: {
      '/help': 'fullur listi skipana og flýtilykla',
      '/clear': 'hefja nýja lotu',
      '/resume': 'halda áfram fyrri lotu',
      '/details': 'stilla smáatriðastig umrits',
      '/copy': 'afrita val eða síðasta svar umboðsmanns',
      '/quit': 'hætta í openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'vísa í skrár, möppur, slóðir, git',
      'composer.slash': 'skipanaspjald með skástriki',
      'composer.help': 'þessi stutta hjálp (delete til að loka)',
      'composer.sendNewline': 'senda · Shift+Enter fyrir nýja línu',
      'composer.sendQueued': 'senda næsta ferli í biðröð',
      'keybinds.openPanel': 'allar flýtileiðir',
      'composer.cancel': 'loka spjaldi · hætta keyrslu',
      'composer.history': 'fletta spjaldi / ferli'
    },
    attachUrlTitle: 'Hengja við slóð',
    attachUrlDesc: 'OpenAmer sækir síðuna og notar hana sem samhengi fyrir þetta ferli.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Hafðu fulla slóð, t.d. ',
    attach: 'Hengja við',
    queued: count => `${count} í biðröð`,
    queuedPaused: count => `${count} í biðröð — í hléi`,
    attachmentOnly: 'Ferli með aðeins viðhengi',
    emptyTurn: 'Tómt ferli',
    attachments: count => `${count} viðhengi${count === 1 ? '' : 's'}`,
    editingInComposer: 'Breyti í innsláttarsvæðinu',
    editingQueuedInComposer: 'Breyti ferli í biðröð í innsláttarsvæðinu',
    queueEdit: 'Breyta',
    queueSendNext: 'Næsta',
    queueSend: 'Senda',
    queueDelete: 'Eyða',
    queueResume: 'Halda áfram',
    queueResumeTip: 'Stöðvað með Stop — haltu áfram að senda ferlin í biðröð',
    previewLabel: label => `Forskoða ${label}`,
    couldNotPreview: label => `Gat ekki forskoðað ${label}`,
    removeAttachment: label => `Fjarlægja ${label}`,
    url: 'Vefslóð…',
    snippetsTitle: 'Prompt-bútar',
    snippetsDesc: 'Veldu byrjunar-prompt til að setja í innsláttarsvæðið.',
    dropFiles: 'Slepptu skrám til að hengja við',
    dropSession: 'Slepptu til að tengja þessa samræðu',
    snippets: {
      codeReview: {
        label: 'Kóðarýni',
        description: 'Farðu yfir núverandi breytingu m.t.t. afturhvarfa, gleymdra tilvika og prófa sem vantar.',
        text: 'Farðu yfir þetta m.t.t. villna, afturhvarfa og prófa sem vantar.'
      },
      implementationPlan: {
        label: 'Framkvæmdaáætlun',
        description: 'Leggðu línurnar áður en kóði er snertur svo diffið haldist afmarkað.',
        text: 'Gerðu stutta framkvæmdaáætlun áður en þú breytir kóða.'
      },
      explainThis: {
        label: 'Útskýrðu þetta',
        description: 'Farðu yfir hvernig valdi kóðinn virkar og vísaðu í lykilskrárnar.',
        text: 'Útskýrðu hvernig þetta virkar og bentu mér á lykilskrárnar.'
      }
    },
    promptLab: {
      title: 'Promptasmiðja',
      description: 'Leitaðu, flettaðu eftir þema eða vistaðu eigin prompts.',
      searchPlaceholder: 'Finna prompts',
      saved: 'Vistaðir prompts',
      savedEmpty: 'Engir vistaðir prompts enn',
      topicsTitle: 'Þemu',
      showLess: 'Sýna færra',
      showMore: 'Sýna fleira',
      filterAll: 'Allt',
      filterCore: 'OpenAmer',
      filterOwn: 'Mínir',
      empty: 'Hvor prompt passar ekki',
      emptyHint: 'Veldu annað þema eða hreinsaðu leitina.',
      newPrompt: 'Nýr prompt',
      newPromptTitle: 'Titill',
      newPromptBody: 'Promptatekstur með [staðgengum]',
      savePrompt: 'Vista prompt',
      cancelPrompt: 'Hætta við',
      bookmark: 'Setja bókamerki á prompt',
      unsavePrompt: 'Fjarlægja bókamerki',
      removePrompt: 'Eyða prompt',
      suggestedByCore: 'Árlað af OpenAmer',
      createdByYou: 'Stofnáð af þér',
      insertHint: 'á prompt setur hann inn í ritstofann',
      topics: {
        analyze: 'Greina',
        ask: 'Spyrja',
        assist: 'Aðstoð',
        followUp: 'Eftirfylgni',
        code: 'Kóði',
        create: 'Skapa',
        edit: 'Breyta',
        learn: 'Læra',
        optimize: 'Optimala',
        personalize: 'Sérstaka',
        prepare: 'Undirbúa',
        troubleshoot: 'Greina vandamál'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Bera saman greiningu með AI-aðstoð og greiningu handvirið fyrir [purpose]: styrkleiki, blindu og hvaða aðferð er betri í hverju tilfelli.',
          title: 'Bera saman AI og handvirið greiningu'
        },
        'compare-options': {
          body: 'Listi kosti og galla [Option A] og [Option B] fyrir [project] eftir sömu viðmiðum og mæltu með öðru með ástæðu.',
          title: 'Vega valkost A og B'
        },
        'compare-history': {
          body: 'Bera saman hvernig [projects or approaches] gengu yfir [time range] og draga saman lærdóm sem enn á við.',
          title: 'Bera saman fyrri árangur'
        },
        'summarize-differences': {
          body: 'Summa helstu munurinn á [tool 1] og [tool 2] fyrir [use case] í töflu: geta, kostnaður, áhugi, áhætta.',
          title: 'Summa mun á verktygum'
        },
        'root-cause': {
          body: 'Greina [symptom] og aðgreina grunnarorsök frá aukaverkan. Fyrir hverja tilgátu tilgreina athugun sem myndi sannfæra hana.',
          title: 'Aðgreina orsök frá einkennum'
        },
        'measure-claim': {
          body: 'Fullyrðing mín er [claim]. Skilgreindu nákvæmlega mælingu sem myndi sanna eða sannfæra hana, keyrðu hana og tilgreindu töluna.',
          title: 'Bera fullyrðingu í mælingu'
        },
        'clarify-scope': {
          body: 'Áður en þú implementerar [task] biddu mig um fimm spurningar sem svörin myndu mest breyta hönnuninni.',
          title: 'Afklarðu fyrir byggingu'
        },
        'challenge-assumptions': {
          body: 'Listið allar forsendur þessarar áætlunar varðandi [area]. Merkjið hvaða eru staðfestar og hvaða eru gætningar.',
          title: 'Afhjúpa faldar forsendur'
        },
        'whats-missing': {
          body: 'Hvað vantar hér til að telja [goal] lokið? Nefnið glup í sönnum, prófunum, skjölum og villumeðhöndlun separately.',
          title: 'Hvað vantar enn'
        },
        'decision-record': {
          body: 'Ritið stutta ákvörðunarskrá fyrir [decision]: samhengi, valkostir, val, afleiðingar og hvað myndi afturkalla hana.',
          title: 'Rita ákvörðunarskrá'
        },
        'second-opinion': {
          body: 'Hagðu þér sem skeptískur umsjónarmaður [plan or code]. Hvar veðarðu að það brjótst fyrst, og hvað er ódýrasta leiðin til að koma í veg fyrir það?',
          title: 'Fá öðru álit'
        },
        'plan-my-day': {
          body: 'Röðuðu óloknum verkefnum í þessu verkefni eftir áhrifum og veldu þrjú mál sem ég ætti að gera í dag, með rökstuðning fyrir hverju.',
          title: 'Áætla daginn minn'
        },
        'summarize-thread': {
          body: 'Samlaðu þessu spjalli: ákvarðanir, ósvoruð spurningar og næstu skref. Haltu því undir 150 orðum.',
          title: 'Samlaðu þessum þræði'
        },
        'draft-reply': {
          body: 'Uppkast af svari við [message] í mínum tón: stutt, staðreyndabundið, engin óþarfa orð. Nefndu það eina sem ég þarf enn frá þeim.',
          title: 'Uppkast af svari'
        },
        checklist: {
          body: 'Breyttu [goal] í skipulagða athugaðalista með staðfestingarstigi fyrir hvern lið, svo ekkert sé merkt lokið án sanna.',
          title: 'Breyttu þessu í athugaðalista'
        },
        'meeting-notes': {
          body: 'Breyttu þessum nótum í aðgerðir með ábyrgðarmanni og næsta skrefi, og skráðu það sem er enn óákveðið.',
          title: 'Nótum í aðgerðir'
        },
        'resume-work': {
          body: 'Lestu núverandi stöðu þessa verkefnis og segðu mér nákvæmlega hvar við stöðvuðum, hvað er staðfest og eitt næsta skref.',
          title: 'Haldtu þar sem við stöðvuðum'
        },
        'find-open-todos': {
          body: 'Leitaðu að TODO, FIXME og ófullnum kóðaleiðum í þessu verkefni, og raðaðu þeim eftir áhættu ef þeim er sleppt.',
          title: 'Finna ólokna enda'
        },
        'recap-session': {
          body: 'Yfirferð á síðustu lotu um [topic]: hvað breyttist á disknum, hvað var aðeins lýst og hvað þarf enn sanna.',
          title: 'Yfirferð á síðustu lotu'
        },
        'catch-up-changes': {
          body: 'Sýndu mér hvað breyttist í þessu repo síðan [date or commit] og aðrið hegðunarbreytingar frá endurbótum og uppsetningu.',
          title: 'Uppfylgja breytingar'
        },
        'restore-context': {
          body: 'Endurbyggja samhengi mitt fyrir [task] úr repoinu og athugunum: hvað það gerir, hvernig það er prófað og hvar það brotnar oft.',
          title: 'Endurheimta samhengi mitt'
        },
        'code-review': {
          body: 'Skoða núverandi breytingu með tilliti til endurstillinga, sleppedra jaðartilfella og vantar prófa. Tilkynna niðurstöður eftir alvarleika, með skrá og línu.',
          title: 'Kóðaskoðun'
        },
        'implementation-plan': {
          body: 'Skrifa stutta framkvæmdaráætlun áður en kóða er snúið: skrár, röð breytinga, áhættur og hvernig hver skrefið er staðfest.',
          title: 'Framkvæmdaráætlun'
        },
        'explain-this': {
          body: 'Útskýra hvernig þetta virkar og visa mér í lykilskrárn: inngangsstað, gagnafljót og það sem er ekki augljóst.',
          title: 'Útskýra þennan kóða'
        },
        'write-tests': {
          body: 'Skrifa þær prófanir sem þessari breyting vantar, þar á meðal eina sem mistast fyrir lagfæringuna. Keyra þær og sýna úttakið.',
          title: 'Skrifa vantar prófanir'
        },
        'find-bug': {
          body: 'Finna hvað orsakar [symptom]. Mynda eina tilgátu í einu, reyna hana eða hraka niður með mælingu og breyta aðeins kóða eftir það.',
          title: 'Finna galla'
        },
        'tighten-diff': {
          body: 'Minnka þessa breytingu í minnsta mögulega diff sem leysir vandann. Tilgreina hvað þú myndir sleppa og hvers vegna.',
          title: 'Halda diffinu litlu'
        },
        'scaffold-feature': {
          body: 'Setja upp [feature] frá enda til enda: gagnalíkan, inngangsstað, prófanir og skjöl. Nefnir hverja skrá þú býrð.',
          title: 'Setja upp eiginleika'
        },
        'write-readme': {
          body: 'Skrifa README fyrir þetta verkefni: hvað það gerir, hvernig það er keyrt, hvernig á að staðfesta að það virki og þekktar takmarkanir.',
          title: 'Skrifa README'
        },
        'api-endpoint': {
          body: 'Bæta við endapunkti fyrir [resource]: leið, staðfesting, villutilfelli og próf fyrir hvert tilfelli. Fylgja fyrirmyndandi mynstrum.',
          title: 'Bæta við endapunkti'
        },
        'ui-component': {
          body: 'Byggja [component] með fyrirliggjandi grunneiningum: stöður fyrir hleðslu, tómt, villu og fullt, auk lyklaborðsaðgangs.',
          title: 'Byggja UI-einingu'
        },
        'sample-data': {
          body: 'Búa til raunhæft sýnigagn fyrir [entity]: 20 raðir sem sýnir jaðartilfelli sem UIð þarf að þola.',
          title: 'Búa til sýnigagn'
        },
        'rename-across': {
          body: 'Endurnefni [old name] í [new name] alls staðar þar sem það er notað, þar á meðal prófa, skjöl og stillingar. Sýndu listann áður en þú breytir.',
          title: 'Endurnefni yfir allum kóðanum'
        },
        'extract-function': {
          body: 'Extract [block] í nefnaða fall með prófi. Haltu hegðun óbreyttri og segðu hvers vegna nafnið er rétt.',
          title: 'Extracta fall'
        },
        'migrate-api': {
          body: 'Flytja [call site] yfir í [new API]. Listuðu hverja hegðarmun og hyltu hvern með prófi.',
          title: 'Flytja yfir í nýja API-ið'
        },
        'update-deps': {
          body: 'Uppfærðu [dependency] í nýjustu samhæfa útgáfuna, keyrðu athuganirnar og segðu hvað brotnaði með þeim diffi sem lagaði það.',
          title: 'Uppfæra háðar'
        },
        'format-pass': {
          body: 'Keyrðu formatterinn á [path] sem sérstaka commit svo næsta raunhverfa breyting sé læsileg. Sannreyndu að diffið sé aðeins formáting.',
          title: 'Hrein formátingarbreyting'
        },
        'tour-codebase': {
          body: 'Gefðu mér lestursferð um þetta kóðasafn: fimm skrár sem útskýra mest af því, í réttri röð, með einni setningu hver.',
          title: 'Ferð um kóðasafnið'
        },
        'teach-concept': {
          body: 'Kenndu mér [concept] byggt á því sem ég þekki þegar um [related thing], með einu útskýrðu dæmi og einum gildum.',
          title: 'Kenndu mér hugmyndina'
        },
        'trace-dataflow': {
          body: 'Rekja [value] frá því hvar það kemst inn í kerfið til þess hvar það er vistað og birt. Nefndu hver skref með skrá og falli.',
          title: 'Rekja gagnaflæðið'
        },
        'quiz-me': {
          body: 'Spyrðu mér spurningum um [topic] með fimm spurningum sem verða erfiðari, og útskýrðu síðan þær sem ég mistek.',
          title: 'Spyrðu mér spurningum'
        },
        'reading-list': {
          body: 'Gefðu mér stutta leslista á [topic]: frumheimildir fyrst, og fyrir hverja hvað hún svara og hvað hún ekki svarar.',
          title: 'Setja saman leslista'
        },
        'profile-hotpath': {
          body: 'Mældu [path or function] og nefndu þrjú helstu kostnaðarþættina með tölum. Breyttu engu fyrr en mælingin er endurtekin.',
          title: 'Mæla á hleysta ferilinn'
        },
        'reduce-tokens': {
          body: 'Skerptu tokenkostnaðinn af [prompt or request] í helming án þess að missa þá hluti sem breyta svarið. Sýndu fyrir og eftir.',
          title: 'Skerptu tokenkostnaðinn'
        },
        'cache-plan': {
          body: 'Hannaðu skemmtarann fyrir [call]: lykill, ógilding, hætta á gömlum gögnum og prófið sem sannreynir að aldrei hægt sé að lesa göml gögn.',
          title: 'Bæta við skemmi'
        },
        'query-tuning': {
          body: 'Gera [query] hraðari og sýndu áætlunina fyrir og eftir. Ef áætlunin breytist ekki, segðu það og hættu.',
          title: 'Fínstilla fyrirspurnina'
        },
        'bundle-size': {
          body: 'Útskýrðu hvað olli því að [bundle] stækkaði um [size] og fjarlægðu það án þess að breyta hegðun. Sannreyndu stærðarmuninn.',
          title: 'Minnka bundle'
        },
        'set-tone': {
          body: 'Frá þessari stundu svaraðu í [tone, e.g. blunt and short]. Halt kóða og commitum á ensku.',
          title: 'Stilla tóninn'
        },
        'set-format': {
          body: 'Svaraðu með niðurstöðunni fyrst og síðan að hámarki þremur stuðningslínum. Enginn formáli, engin samantektir í lokin.',
          title: 'Stilla svarformið'
        },
        'define-boundaries': {
          body: 'Munaðu þessar reglur fyrir þetta verkefni: alltaf [do this], aldrei [do that]. Beittu þeim án þess að spyrja aftur.',
          title: 'Skilgreina hvað á að gera og hvað ekki'
        },
        'remember-context': {
          body: 'Vistaðu þetta sem varanlegt samhengi: [fact]. Notaðu það í framtíðarsetum án þess að spyrja.',
          title: 'Muna þetta samhengi'
        },
        'explain-my-style': {
          body: 'Lestu síðustu skilaboðin mín og lýstu vinnustíl mínum í fimm punktum og segðu mér síðan hvað þú ættir að breyta til að passa hann.',
          title: 'Lesta vinnustíl mínum'
        },
        'release-checklist': {
          body: 'Skrifaðu útgáfuatlista fyrir [version]: hvað er staðfest, hvað fer í útgáfu, hvað er tilkynnt og hvað kippir niðurstuðun í bak.',
          title: 'Útgáfuatlisti'
        },
        'migration-plan': {
          body: 'Skrifaðu flutningsáætlun fyrir [change]: röð skrefa, hvað er hægt að keyra tvisvar án áhættu og hvernig á að staðfesta hvert stig.',
          title: 'Flutningsáætlun'
        },
        'test-plan': {
          body: 'Skrifaðu prófunaráætlun fyrir [feature]: tilvikkin sem skipta máli, eitt próf fyrir hvert og hvert þú myndir skrifa fyrst.',
          title: 'Prófunaráætlun'
        },
        'risk-register': {
          body: 'Settu á lista áhættur [plan] með líklegu, áhrifum og ódýrustu fyrstu merki fyrir hverja.',
          title: 'Áhættuskrá'
        },
        'rollback-plan': {
          body: 'Skrifaðu niðurstuðuáætlun fyrir [change]: nákvæm skref til baka, hvaða gögn þarf að varðveita og hvernig á að sannreyna að niðurstuðan tókst.',
          title: 'Niðurstuðuáætlun'
        },
        'debug-repro': {
          body: 'Byggðu minnstu endurtekningu af [bug] og sýndu hana bilandi. Engin lagfæring fyrr en endurtekningin er áreiðanleg.',
          title: 'Byggja endurtekningu'
        },
        'read-stacktrace': {
          body: 'Lestu þennan stakspil, nefni fyrsta ramma sem tilheyrir okkur og segðu hvaða ástand kóðinn var í á þeim stað.',
          title: 'Lesa stakspilið'
        },
        'flaky-test': {
          body: 'Finndu út hvers vegna [test] er óstöðugt: er það tímasetning, deilt ástand eða umhverfið? Taktu fram sönnunina og lagfærtu síðan orsakina.',
          title: 'Temmið óstöðuga prófun'
        },
        'env-diff': {
          body: 'Berðu saman umhverfið þar sem [thing] virkar við það þar sem það bilar: útgáfur, slóðir, umhverfisbreytur, heimildir.',
          title: 'Bera saman umhverfi'
        },
        'recover-state': {
          body: 'Þetta ástand er brotið: [symptom]. Ákvarðaðu hvað er enn óhemperað, taktu öryggisafrit af því og lagfærtu síðan eitt skref í einu sem hægt er að staðfesta.',
          title: 'Endurheimta brotið ástand'
        }
      }
    }
  },
  install: {
    installLocalDesc: 'Hlaða niður OpenAmer, búðu til Python-umhverf og keyrðu bakendið á þessari tölvu.',
    localStartUnavailable: 'Lokaluðun gafst ekki til. Endurrestartaðu OpenAmer Desktop og reyndu aftur.',
    remoteSetupTitle: 'Tengstu við OpenAmer sem er í gangi',
    remoteSetupDesc:
      'Sláðu inn gateway-vefslóð. OpenAmer Desktop mun greina hvort þarf token eða innskráningu í vafmiðli.',
    remoteUrlTitle: 'Gateway-vefslóð',
    remoteUrlDesc:
      'Notaðu grunnvefslóð gateway-ins og gakktu úr skugga um að https:// sé í henni þegar gateway er fjarlægt.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Greini gateway-autentikun...',
    probeError: 'Ekki náðist í það OpenAmer-gateway.',
    identityProvider: 'auðkennastofnun þín',
    authTitle: 'Autentikun',
    authSignedIn: 'Innskráning í vafmiðli kláráði.',
    connected: 'Tengst',
    signIn: 'Skrá inn',
    enterUrlFirst: 'Sláðu inn gateway-vefslóð fyrst.',
    signInIncomplete: 'Innskráningarglugga lokaðist áður en autentikun kláraðist.',
    tokenTitle: 'Setutoken',
    tokenDesc: 'Límdu inn setutokenið úr .env skrá fjarlæga gatewaysins.',
    pasteSessionToken: 'Límdu inn setutoken',
    incompleteSignInTest: 'Skráðu inn áður en þú prófar þetta OAuth-hliðaða gateway.',
    incompleteTokenTest: 'Slítið um session token áður en þessi gateway er prófuð.',
    testConnection: 'Prófa tengingu',
    applyRemote: 'Beita breytingum og tengja aftur',
    backToSetup: 'Til baka',
    failedTitle: 'Uppsetning mistókst',
    settingUpTitle: 'Set upp OpenAmer Agent',
    finishingTitle: 'Kláruðum',
    failedDesc:
      'Eitt af uppsetningarskrefunum mistókst. Á Windows getur þetta gerst ef annað OpenAmer CLI-tilvik eða skjáborðstilvik er í gangi. Stöðvaðu öll OpenAmer-tilvik sem eru í gangi og reyndu aftur. Skoðaðu upplýsingarnar hér fyrir neðan eða skjáborðsloggið fyrir fulla uppskrift.',
    activeDesc:
      'Þetta er einstöð uppsetning. OpenAmer uppsetningarforritið er að hlaða niður nauðsynlegum skráum og stilla tölvunni þinni. Næstu rigningar munu sleppa þessu skrefi.',
    fetchingManifest: 'Sæki uppsetningarlysingu...',
    error: 'Villa',
    hideOutput: 'Fela framleiðslu uppsetningar',
    showOutput: 'Sýna framleiðslu uppsetningar',
    noOutput: 'Engin framleiðsla enn.',
    cancelling: 'Hætti við...',
    cancelInstall: 'Hætta uppsetningu',
    transcriptSaved: 'Allur texti vistaður í',
    copiedOutput: 'Afritað!',
    copyOutput: 'Afrita framleiðslu',
    reloadRetry: 'Endurhlaða og prófa aftur',
    stageStates: {
      pending: 'Bíður',
      running: 'Set upp',
      succeeded: 'Lokið',
      skipped: 'Sleppt',
      failed: 'Mistókst'
    },
    oneTimeTitle: 'OpenAmer þarf einskiptis uppsetningu',
    unsupportedDesc: platform =>
      `Sjálfvirk uppsetning við fyrstu ræsingu er ekki tiltæk á ${platform} enn. Opnaðu skjáhermi, keyrðu skipunina hér fyrir neðan og ræstu forritið svo aftur. Síðari ræsingar sleppa þessu skrefi.`,
    installCommand: 'Uppsetningarskipun',
    copyCommand: 'Afrita skipun',
    viewDocs: 'Skoða uppsetningarskjöl',
    installTo: 'Verður sett upp í',
    retryAfterRun: 'Ég hef keyrt hana -- reyna aftur',
    setupChoiceTitle: 'Setja upp OpenAmer Desktop',
    setupChoiceDesc:
      'Tengdu þetta forrit við OpenAmer-gátt sem þú keyrir nú þegar, eða settu OpenAmer upp staðbundið á þessari tölvu.',
    connectExistingTitle: 'Tengjast fyrirliggjandi OpenAmer',
    connectExistingShort: 'Tengja fyrirliggjandi',
    connectExistingDesc:
      'Notaðu fjartengdan bakenda með lotulykli eða innskráningu í vafra. Engin staðbundin uppsetning verður ræst.',
    installLocalTitle: 'Setja OpenAmer upp staðbundið',
    authNeedsOauth: provider => `Skráðu þig inn með ${provider} áður en þú prófar þessa gátt.`,
    signInWith: provider => `Skrá inn með ${provider}`,
    testSucceeded: (baseUrl, version) => `Tengt við ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} af ${total} skrefum lokið`,
    currentStage: stage => ` -- núna: ${stage}`,
    lines: count => `${count} line${count === 1 ? '' : 's'} í útkomu`
  },
  assistant: {
    clarify: {
      lateAnswerTip: 'Útbúa þetta svar sem fylgismeldingu',
      lateAnswerHint: 'Ábendingin bíður ekki lengur. Veldu valkost til að útbúa hana sem fylgismeldingu.',
      notReady: 'Skýringarbeiðnin er ekki tilbúin enn',
      gatewayDisconnected: 'OpenAmer-gáttin er ekki tengd',
      sendFailed: 'Gat ekki sent skýringarsvar',
      loadingQuestion: 'Hleð spurningu…',
      other: 'Annað (skrifaðu svarið)',
      placeholder: 'Skrifaðu svarið…',
      skip: 'Sleppa',
      skipped: 'Sleppt',
      continueLabel: 'Halda áfram',
      lateAnswer: (question, choice) => `Varðandi „${question}“ — svar mitt: ${choice}`
    },
    tool: {
      code: 'Kóði',
      copyCode: 'Afrita kóða',
      renderingImage: 'Myndar rendering',
      copyOutput: 'Afrita úttak',
      copyCommand: 'Afrita skipun',
      copyContent: 'Afrita innihald',
      copyUrl: 'Afrita slóð',
      copyResults: 'Afrita niðurstöður',
      copyQuery: 'Afrita fyrirspurn',
      copyFile: 'Afrita skrá',
      copyPath: 'Afrita slóð',
      outputAlt: 'Úttak verkfæris',
      rawResponse: 'Ósíað svar',
      copyActivity: 'Afrita atviki',
      recoveredOne: 'Endurvakið eftir 1 misheppnað skref',
      failedOne: '1 skref misheppnaðist',
      statusRunning: 'Í gangi',
      statusError: 'Villa',
      recoveredMany: count => `Komst aftur í gang eftir ${count} misheppnuð skref`,
      failedMany: count => `${count} skref mistókust`,
      statusRecovered: 'Komst aftur í gang',
      statusDone: 'Lokið',
      actions: {
        read: 'Las',
        reading: 'Les',
        opened: 'Opnaði',
        opening: 'Opna',
        failedToOpen: 'Gat ekki opnað',
        searched: 'Leitaði',
        searching: 'Leitar',
        ran: 'Keyrði',
        running: 'Keyrir',
        ranCode: 'Keyrði kóða',
        runningCode: 'Skrifar skript'
      },
      prefixes: {
        browser: 'Vafri',
        web: 'Vefur'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} „${value}“`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Keyri ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Keyri ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Smellti á þátt síðu',
          pending: 'Smelli á þátt síðu',
          pendingAction: 'Smelli'
        },
        browser_fill: {
          done: 'Fyllti út í formreit',
          pending: 'Fylli út í formreit',
          pendingAction: 'Fylli út'
        },
        browser_navigate: {
          done: 'Opnaði síðu',
          pending: 'Opna síðu',
          pendingAction: 'Opna'
        },
        browser_snapshot: {
          done: 'Tók skyndimynd af síðu',
          pending: 'Tek skyndimynd af síðu',
          pendingAction: 'Tek skyndimynd'
        },
        browser_take_screenshot: {
          done: 'Tók skjáskot',
          pending: 'Tek skjáskot',
          pendingAction: 'Tek skjáskot'
        },
        browser_type: {
          done: 'Skrifaði á síðu',
          pending: 'Skrifa á síðu',
          pendingAction: 'Skrifa'
        },
        clarify: {
          done: 'Lagði spurningu',
          pending: 'Legg spurningu',
          pendingAction: 'Spyr'
        },
        cronjob: {
          done: 'Cron-verk',
          pending: 'Tímasetja cron-verk',
          pendingAction: 'Tímaset'
        },
        edit_file: {
          done: 'Breytti skrá',
          pending: 'Breyti skrá',
          pendingAction: 'Breyti'
        },
        execute_code: {
          done: 'Keyrði kóða',
          pending: 'Skrifar skript',
          pendingAction: 'Skrifar skript'
        },
        image_generate: {
          done: 'Bjó til mynd',
          pending: 'Bý til mynd',
          pendingAction: 'Bý til'
        },
        list_files: {
          done: 'Listaði skrár',
          pending: 'Lista skrár',
          pendingAction: 'Lista'
        },
        patch: {
          done: 'Lagaði skrá',
          pending: 'Laga skrá',
          pendingAction: 'Laga'
        },
        read_file: {
          done: 'Las skrá',
          pending: 'Les skrá',
          pendingAction: 'Les'
        },
        search_files: {
          done: 'Leitaði í skrám',
          pending: 'Leitar í skrám',
          pendingAction: 'Leitar'
        },
        session_search_recall: {
          done: 'Leitaði í lotusögu',
          pending: 'Leitar í lotusögu',
          pendingAction: 'Leitar'
        },
        terminal: {
          done: 'Keyrði skipun',
          pending: 'Keyri skipun',
          pendingAction: 'Keyri'
        },
        todo: {
          done: 'Uppfærði verkefnalista',
          pending: 'Uppfæri verkefnalista',
          pendingAction: 'Uppfæri'
        },
        vision_analyze: {
          done: 'Greindi mynd',
          pending: 'Greini mynd',
          pendingAction: 'Greini'
        },
        web_extract: {
          done: 'Las vefsíðu',
          pending: 'Les vefsíðu',
          pendingAction: 'Les'
        },
        web_search: {
          done: 'Leitaði á vefnum',
          pending: 'Leitar á vefnum',
          pendingAction: 'Leitar'
        },
        write_file: {
          done: 'Breytti skrá',
          pending: 'Breyti skrá',
          pendingAction: 'Breyti'
        }
      }
    },
    thread: {
      loadingSession: 'Hleð lotu',
      showEarlier: 'Sýna fyrri skilaboð',
      loadingResponse: 'OpenAmer er að hlaða svari',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Hugsar',
      today: time => `Í dag, ${time}`,
      yesterday: time => `Í gær, ${time}`,
      copy: 'Afrita',
      refresh: 'Endurhlaða',
      moreActions: 'Fleiri aðgerðir',
      branchNewChat: 'Búa til branch í nýju samtali',
      dismissError: 'Loka villu',
      readAloudFailed: 'Upplestur mistókst',
      preparingAudio: 'Undirbý hljóð...',
      stopReading: 'Stöðva upplestur',
      readAloud: 'Lesa upphátt',
      editMessage: 'Breyta skilaboðum',
      expandMessage: 'Stækka skilaboð',
      scrollToBottom: 'Fletta neðst',
      stop: 'Stöðva',
      restorePrevious: 'Endurheimta fyrra viðmið',
      restoreCheckpoint: 'Endurheimta viðmið',
      restoreFromHere: 'Endurheimta viðmið — keyra aftur frá þessum prompt',
      restoreTitle: 'Endurheimta að þessu viðmiði?',
      restoreBody: 'Öllu eftir þennan prompt er eytt úr samræðunni og promptið keyrir aftur héðan.',
      restoreConfirm: 'Endurheimta og keyra aftur',
      restoreNext: 'Endurheimta næsta viðmið',
      goForward: 'Fara áfram',
      sendEdited: 'Senda breytt skilaboð',
      attachingFile: 'Hengi við…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer-gáttin er ekki tengd',
      sendFailed: 'Gat ekki sent samþykkissvar',
      run: 'Keyra',
      command: 'Skipun',
      moreOptions: 'Fleiri samþykkisvalkostir',
      allowSession: 'Leyfa í þessari lotu',
      alwaysAllowMenu: 'Alltaf leyfa…',
      jumpToApproval: 'Samþykki þarf',
      reject: 'Hafna',
      alwaysTitle: 'Alltaf leyfa þessa skipun?',
      alwaysDescription: pattern =>
        `Þetta bætir mynstrinu „${pattern}“ við varanlega leyfislistann þinn (~/.openamer/config.yaml). OpenAmer spyr ekki aftur um svona skipanir — hvorki í þessari lotu né síðar.`,
      alwaysAllow: 'Alltaf leyfa'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Hugbúnaðarteiknun er virk — fjarskjár greindist (${reason}). GPU-hraðun er slökkt til að koma í veg fyrir flökt.`
  },
  statusStack: {
    agents: 'Umboðsmenn',
    background: count => `${count} í bakgrunni`,
    subagents: count => `${count} subagent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Verkefni ${done}/${total}`,
    running: 'Keyrir',
    stop: 'Stöðva',
    dismiss: 'Loka',
    exit: code => `hætta ${code}`,
    coding: {
      title: 'Vinnutré',
      noBranch: 'Ekkert branch',
      detached: 'laust',
      clean: 'Hreint',
      changed: count => `${count} breytt`,
      ahead: count => `${count} á undan`,
      behind: count => `${count} á eftir`,
      review: 'Rýni',
      close: 'Loka',
      openChanges: 'Opna breytingar',
      openFile: 'Opna skrá',
      stage: 'Stagea',
      unstage: 'Taka úr stage',
      stageAll: 'Stagea öllu',
      viewAsTree: 'Sýna sem tré',
      viewAsList: 'Sýna sem lista',
      revert: 'Afturkalla',
      revertAll: 'Afturkalla allt',
      revertConfirm:
        'Henda breytingum á þessari skrá og endurheimta hana í vistað ástand? Þetta er ekki hægt að afturkalla.',
      revertAllConfirm:
        'Henda öllum breytingum og endurheimta skrár í vistað ástand? Þetta er ekki hægt að afturkalla.',
      staged: 'Í stage',
      noChanges: 'Engar breytingar',
      notRepo: 'Ekki git-hirsla',
      noDiff: 'Ekkert diff að sýna',
      scopeUncommitted: 'Óvistað',
      scopeBranch: 'Grein',
      scopeLastTurn: 'Síðasta ferli',
      commit: 'Innsending',
      commitAndPush: 'Commit og push',
      commitPlaceholder: 'Skilaboð (⌘↵ til að commita)',
      generateCommitMessage: 'Búa til commit-skilaboð',
      stopGenerating: 'Stöðva gerð',
      createPr: 'Búa til PR',
      openPr: 'Opna PR',
      ghMissing: 'Settu upp GitHub CLI (gh) og skráðu þig inn til að opna PR',
      agentShip: 'Biðja OpenAmer að opna PR',
      agentShipPrompt:
        'Farðu yfir núverandi breytingar, commitaðu þeim með skýrum skilaboðum í conventional-commit stíl, push-aðu branchinu og opnaðu pull request.',
      newBranch: 'Nýtt branch',
      branchOffFrom: base => `Nýtt branch frá ${base}`,
      switchTo: branch => `Skipta yfir í ${branch}`,
      switchFailed: branch => `Gat ekki skipt yfir í ${branch}`,
      worktrees: 'Vinnutré'
    }
  },
  updates: {
    stages: {
      idle: 'Undirbý…',
      prepare: 'Undirbý…',
      fetch: 'Sæki…',
      pull: 'Næstum því búið…',
      pydeps: 'Klára…',
      update: 'Uppfæri OpenAmer…',
      rebuild: 'Endurbyggi skjáborðsforritið…',
      restart: 'Endurræsi OpenAmer…',
      done: 'Uppfærslu lokið',
      manual: 'Uppfærðu úr skjáhermi',
      guiSkew: 'Uppfærðu skjáborðsforritið',
      error: 'Uppfærsla í hléi'
    },
    checking: 'Leita að uppfærslum…',
    checkFailedTitle: 'Gat ekki leitað að uppfærslum',
    tryAgain: 'Reyna aftur',
    notAvailableTitle: 'Uppfærsla ekki tiltæk',
    unsupportedMessage: 'Þessi útgáfa af OpenAmer getur ekki uppfært sig innan úr forritinu.',
    connectionRetry: 'Athugaðu nettenginguna og reyndu aftur.',
    latestBody: 'Þú ert með nýjustu útgáfuna.',
    latestBodyBackend: 'Bakendinn keyrir nýjustu útgáfuna.',
    allSetTitle: 'Allt klárt',
    availableTitle: 'Ný uppfærsla í boði',
    availableBody: 'Ný útgáfa af OpenAmer er tilbúin til uppsetningar.',
    availableTitleBackend: 'Uppfærsla á bakenda í boði',
    availableBodyBackend: 'Nýrri útgáfa af tengda OpenAmer-bakendanum er tilbúin til uppsetningar.',
    availableBodyNoChangelog:
      'Nýrri útgáfa er tilbúin. Útgáfuskýrslur eru ekki tiltækar fyrir þessa tegund uppsetningar.',
    updateNow: 'Uppfæra núna',
    maybeLater: 'Kannski seinna',
    moreChanges: count => `+ ${count} fleiri commit${count === 1 ? '' : 's'} innifalin.`,
    manualTitle: 'Uppfærðu úr skjáhermi',
    manualBody: 'Þú settir OpenAmer upp úr skipanalínu, svo uppfærslur keyra þar líka. Límdu þetta í skjáherminn:',
    manualPickedUp: 'OpenAmer tekur nýju útgáfuna í notkun næst þegar þú ræsir forritið.',
    guiSkewTitle: 'Uppfærðu skjáborðsforritið',
    guiSkewBody:
      'Bakendinn var uppfærður en þessi skjáborðspakki breyttist ekki. Uppfærðu eða settu OpenAmer-skjáborðsforritið upp aftur (AppImage / .deb / .rpm) svo þau passi saman.',
    copy: 'Afrita',
    copied: 'Afritað',
    done: 'Lokið',
    applyingBody:
      'Uppfærsluforrit OpenAmer tekur yfir í eigin glugga og opnar OpenAmer sjálfkrafa aftur þegar því er lokið. Ekki opna OpenAmer sjálf(ur) á meðan uppfærslan stendur yfir.',
    applyingBodyBackend:
      'Fjartengdi bakendinn beitir uppfærslunni og endurræsist. OpenAmer tengist sjálfkrafa aftur þegar hann er kominn upp.',
    applyingClose: 'Þessi gluggi lokast á meðan uppfærslan keyrir og OpenAmer opnast svo sjálft aftur.',
    errorTitle: 'Uppfærslu lauk ekki',
    errorBody: 'Engar áhyggjur — ekkert tapaðist. Þú getur reynt aftur núna.',
    notNow: 'Ekki núna',
    applyStatus: {
      preparing: 'Uppfæri bakenda…',
      pulling: 'Bakendi uppfærist…',
      restarting: 'Bakendi endurræsist til að hlaða uppfærslunni…',
      notAvailable: 'Uppfærsla ekki tiltæk fyrir þennan bakenda.',
      failed: 'Uppfærsla bakenda mistókst.',
      noReturn: 'Bakendinn kom ekki aftur upp. Uppfærslan er kannski ekki fullkláruð — athugaðu vél bakendans.'
    },
    appErrors: {
      updateLocked:
        'Uppfærslu hætt: annar OpenAmer-gluggi eða skjáhermir með openamer heldur þessari uppsetningu opinni. Lokaðu honum og reyndu aftur.',
      updateFailed: 'Uppfærslan kláraðist ekki. Engar áhyggjur — ekkert tapaðist. Þú getur reynt aftur núna.'
    }
  },
  onboarding: {
    headerTitle: 'Setjum upp OpenAmer Agent',
    headerDesc: 'Tengdu líkansveitanda til að byrja að spjalla. Flestir valkostir eru einn smella.',
    preparingInstall: 'OpenAmer er að klára uppsetningu. Það tekur venjulega innan við mínútu við fyrstu ræsingu.',
    starting: 'Ræsi OpenAmer…',
    lookingUpProviders: 'Leita að veitendum...',
    collapse: 'Fella saman',
    otherProviders: 'Aðrir veitendur',
    haveApiKey: 'Ég er með API-lykil',
    chooseLater: 'Ég vel veitanda seinna',
    recommended: 'Mælt með',
    connected: 'Tengt',
    featuredPitch: 'Ein áskrift, 300+ fremstu líkön — ráðlögð leið til að keyra OpenAmer',
    fireworksPitch: 'Beint líkana-API — fremstu líkön hýst af Fireworks',
    openRouterPitch: 'Einn lykill, hundruð líkana — traustur sjálfgefinn kostur',
    apiKeyOptions: {
      fireworks: {
        short: 'beint líkana-API',
        description: 'Beinn aðgangur að líkönum sem Fireworks AI hýsir.'
      },
      openrouter: {
        short: 'einn lykill, mörg líkön',
        description: 'Hýsir hundruð líkana bak við einn lykil. Góður sjálfgefinn kostur fyrir nýjar uppsetningar.'
      },
      openai: {
        short: 'GPT-flokks líkön',
        description: 'Beinn aðgangur að OpenAI-líkönum.'
      },
      gemini: {
        short: 'Gemini-líkön',
        description: 'Beinn aðgangur að Google Gemini-líkönum.'
      },
      xai: {
        short: 'Grok-líkön',
        description: 'Beinn aðgangur að xAI Grok-líkönum.'
      },
      local: {
        short: 'sjálfhýst',
        description:
          'Beindu OpenAmer að staðbundnum eða sjálfhýstum OpenAI-samhæfðum endapunkti (vLLM, llama.cpp, Ollama o.fl.).'
      }
    },
    backToSignIn: 'Aftur í innskráningu',
    getKey: 'Fá lykil',
    replaceCurrent: 'Skipta út núverandi gildi',
    pasteApiKey: 'Líma API-lykil',
    localApiKeyPlaceholder: 'API-lykill (valfrjálst — aðeins ef endapunkturinn krefst hans)',
    couldNotSave: 'Gat ekki vistað skilríki.',
    connecting: 'Tengist',
    update: 'Uppfæra',
    flowSubtitles: {
      pkce: 'Opnar vafrann þinn til innskráningar og heldur svo áfram hér',
      device_code: 'Opnar staðfestingarsíðu í vafranum — OpenAmer tengist sjálfkrafa',
      external: 'Skráðu þig einu sinni inn í skjáhernum og komdu svo aftur að spjallinu'
    },
    startingSignIn: provider => `Hef innskráningu fyrir ${provider}...`,
    verifyingCode: provider => `Staðfesti kóðann þinn hjá ${provider}...`,
    connectedProvider: provider => `${provider} tengt`,
    connectedPicking: provider => `${provider} tengt. Vel sjálfgefið líkan...`,
    signInFailed: 'Innskráning mistókst. Reyndu aftur.',
    pickDifferentProvider: 'Veldu annan veitanda',
    signInWith: provider => `Skrá inn með ${provider}`,
    openedBrowser: provider => `Við opnuðum ${provider} í vafranum þínum.`,
    authorizeThere: 'Heimilaðu OpenAmer þar.',
    copyAuthCode: 'Afritaðu heimildarkóðann og límdu hann hér fyrir neðan.',
    pasteAuthCode: 'Líma heimildarkóða',
    reopenAuthPage: 'Opna heimildarsíðuna aftur',
    autoBrowser: provider =>
      `Við opnuðum ${provider} í vafranum þínum. Heimilaðu OpenAmer þar og þú tengist sjálfkrafa — ekkert þarf að afrita eða líma.`,
    reopenSignInPage: 'Opna innskráningarsíðuna aftur',
    waitingAuthorize: 'Bíð eftir heimild frá þér...',
    externalPending: provider =>
      `${provider} skráir sig inn í gegnum eigið CLI. Keyrðu þessa skipun í skjáhermi og veldu svo „Ég hef skráð mig inn“:`,
    signedIn: 'Ég hef skráð mig inn',
    deviceCodeOpened: provider => `Við opnuðum ${provider} í vafranum þínum. Sláðu inn þennan kóða þar:`,
    reopenVerification: 'Opna staðfestingarsíðuna aftur',
    copy: 'Afrita',
    defaultModel: 'Sjálfgefið líkan',
    freeTier: 'Ókeypisþrep',
    pro: 'Fag',
    free: 'Ókeypis',
    price: (input, output) => `${input} inn / ${output} út á Mtok`,
    change: 'Breyta',
    startChatting: 'Byrja',
    docs: provider => `Skjöl ${provider}`
  },
  modelPicker: {
    title: 'Skipta um líkan',
    current: 'núverandi:',
    unknown: '(óþekkt)',
    search: 'Sía veitendur og líkön...',
    noModels: 'Engin líkön fundust.',
    addProvider: 'Bæta við veitanda',
    loadFailed: 'Gat ekki hlaðið líkönum',
    noAuthenticatedProviders: 'Engir auðkenndir veitendur.',
    pro: 'Fag',
    proNeedsSubscription: 'Pro-líkön krefjast greiddrar OpenAmer-áskriftar.',
    free: 'Ókeypis',
    freeTier: 'Ókeypisþrep',
    priceTitle: 'Verð inn / út á milljón tókna',
    wasPrice: 'var'
  },
  modelVisibility: {
    title: 'Líkön',
    search: 'Leita í líkönum',
    noAuthenticatedProviders: 'Engir auðkenndir veitendur.',
    addProvider: 'Bæta við veitanda…'
  },
  shell: {
    windowControls: 'Gluggastýring',
    paneControls: 'Stýring svæða',
    appControls: 'Stýring forrits',
    modelMenu: {
      search: 'Leita í líkönum',
      noModels: 'Engin líkön fundust',
      editModels: 'Breyta líkönum…',
      refreshModels: 'Endurhlaða líkönum',
      fast: 'Hratt'
    },
    modelOptions: {
      noOptions: 'Engir valkostir fyrir þetta líkan',
      options: 'Valkostir',
      thinking: 'Hugsun',
      fast: 'Hratt',
      effort: 'Átak',
      minimal: 'Lágmark',
      low: 'Lágt',
      medium: 'Miðlungs',
      high: 'Hátt',
      xhigh: 'Mjög hátt',
      max: 'Hámark',
      ultra: 'Ofur',
      updateFailed: 'Uppfærsla líkansvalkosts mistókst',
      fastFailed: 'Uppfærsla hraðhams mistókst'
    },
    gatewayMenu: {
      gateway: 'Gátt',
      connected: 'Tengt',
      connecting: 'Tengist',
      offline: 'Ótengt',
      inferenceReady: 'Líkanakeyrsla tilbúin',
      inferenceNotReady: 'Líkanakeyrsla ekki tilbúin',
      checkingInference: 'Athuga líkanakeyrslu',
      disconnected: 'Aftengt',
      openSystem: 'Opna kerfisspjald',
      connection: label => `Tenging: ${label}`,
      recentActivity: 'Nýleg virkni',
      viewAllLogs: 'Sjá alla annála →',
      messagingPlatforms: 'Skilaboðaþjónustur'
    },
    approvalMode: {
      title: 'Samþykkishamur',
      ariaLabel: mode => `Samþykkishamur: ${mode}`,
      manual: 'Handvirkt',
      manualDescription: 'Spyrja fyrir aðgerðir sem þurfa samþykki',
      smart: 'Snjallt',
      smartDescription: 'Meta aðgerðir sjálfkrafa og spyrja þegar þarf',
      off: 'Slökkt',
      offDescription: 'Keyra án samþykkisskilaboða'
    },
    statusbar: {
      unknown: 'óþekkt',
      restart: 'endurræsa',
      update: 'uppfæra',
      updateInProgress: 'Uppfærsla í gangi',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} á eftir ${branch}`,
      desktopVersion: version => `OpenAmer Skjáborð v${version}`,
      backendVersion: version => `Bakendi v${version}`,
      clientLabel: version => `biðlari v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Fjartengt: ${host}`,
      connectionCloud: host => `Ský: ${host}`,
      connectionCloudTooltip: host => `Tengt við OpenAmer Cloud á ${host} · smelltu til að stjórna`,
      connectionSshTooltip: host => `Tengt um SSH við ${host} · smelltu til að stjórna`,
      connectionRemoteTooltip: host => `Tengt við fjartengdan bakenda ${host} · smelltu til að stjórna`,
      backendLabel: version => `bakendi v${version}`,
      commit: sha => `innsending ${sha}`,
      branch: branch => `grein ${branch}`,
      closeCommandCenter: 'Loka stjórnstöð',
      openCommandCenter: 'Opna stjórnstöð',
      showTerminal: 'Sýna skjáhermi',
      hideTerminal: 'Fela skjáhermi',
      gateway: 'Gátt',
      gatewayReady: 'tilbúin',
      gatewayNeedsSetup: 'þarf uppsetningu',
      gatewayChecking: 'athuga',
      gatewayConnecting: 'tengist',
      gatewayOffline: 'ótengd',
      gatewayRestarting: 'endurræsist…',
      gatewayTitle: 'Staða líkanagáttar OpenAmer',
      agents: 'Umboðsmenn',
      closeAgents: 'Loka umboðsmönnum',
      openAgents: 'Opna umboðsmenn',
      subagents: count => `${count} undirfulltrúi${count === 1 ? '' : 's'}`,
      failed: count => `${count} mistókust`,
      running: count => `${count} í keyrslu`,
      cron: 'Tímastýring',
      openCron: 'Opna cron-verk',
      webhooks: 'Vefkrókar',
      openWebhooks: 'Opna webhooks',
      starmap: 'Minniskort',
      openStarmap: 'Opna minniskort',
      turnRunning: 'Keyrir',
      currentTurnElapsed: 'Tími liðinn í núverandi ferli',
      contextUsage: 'Notkun samhengis',
      contextUsagePanel: {
        categories: {
          conversation: 'Samtal',
          mcp: 'MCP',
          memory: 'Minni',
          rules: 'Reglur',
          skills: 'Færni',
          subagent_definitions: 'Skilgreiningar subagenta',
          system_prompt: 'Kerfisprompt',
          tool_definitions: 'Skilgreiningar verkfæra'
        },
        empty: 'Engin samhengisgögn enn',
        loading: 'Hleð sundurliðun…',
        percentFull: percent => `${percent}% fullt`,
        title: 'Notkun samhengis',
        tokenSummary: (used, max) => `${used} / ${max} tóken`
      },
      openContextUsage: 'Opna sundurliðun á notkun samhengis',
      session: 'Lota',
      runtimeSessionElapsed: 'Tími liðinn í lotunni',
      yoloOn:
        'YOLO virkt — samþykkir hættulegar skipanir sjálfkrafa. Smelltu til að slökkva. Shift+smellur víxlar því altækt.',
      yoloOff:
        'YOLO slökkt — smelltu til að samþykkja hættulegar skipanir sjálfkrafa. Shift+smellur víxlar því altækt.',
      modelNone: 'ekkert',
      noModel: 'ekkert líkan',
      switchModel: 'Skipta um líkan',
      openModelPicker: 'Opna líkansval',
      modelPinned: 'fest af þér; ný samræða notar þetta í stað sjálfgefins gildis í stillingum',
      modelTitle: (provider, model) => `Líkan · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Hægri hliðarstika',
    panelsAria: 'Spjöld hægri hliðarstiku',
    files: 'Skráakerfi',
    terminal: 'Skjáhermir',
    noFolderSelected: 'Engin mappa valin',
    changeCwdTitle: 'Breyta vinnimöppu',
    remotePickerTitle: 'Velja fjartengda möppu',
    remotePickerDescription: 'Fletta möppum á tengda bakendanum.',
    remotePickerSelect: 'Velja möppu',
    folderTip: cwd => `${cwd} — smelltu til að breyta möppu`,
    openFolder: 'Opna möppu',
    refreshTree: 'Endurhlaða tré',
    collapseAll: 'Fella allar möppur saman',
    previewUnavailable: 'Forskoðun ekki tiltæk',
    couldNotPreview: path => `Gat ekki forskoðað ${path}`,
    noProjectTitle: 'Ekkert verkefni',
    noProjectBody: 'Opnaðu verkefni til að fletta skrám þess og skoða breytingar.',
    noProjectOpen: 'Ekkert verkefni opið',
    noDiffs: 'Engin diff',
    unreadableTitle: 'Ólæsilegt',
    unreadableBody: error => `Gat ekki lesið þessa möppu (${error}).`,
    emptyTitle: 'Tómt',
    emptyBody: 'Þessi mappa er tóm.',
    treeErrorTitle: 'Villa í tré',
    treeErrorBody: 'Skráatréð lenti í villu við að teikna þessa möppu.',
    tryAgain: 'Reyna aftur',
    loadingTree: 'Hleð skráatré',
    loadingFiles: 'Hleð skrám',
    terminalHide: 'Fela skjáhermi',
    terminalsAria: 'Skjáhermar',
    terminalNew: 'Nýr skjáhermir',
    terminalCloseOthers: 'Loka öðrum',
    terminalCloseAll: 'Loka öllum',
    addToChat: 'Bæta í samtal'
  },
  preview: {
    tab: 'Forskoðun',
    closeTab: label => `Loka ${label}`,
    closeOthers: 'Loka öðrum',
    closeToRight: 'Loka til hægri',
    closeAll: 'Loka öllum',
    closePane: 'Loka forskoðunarsvæði',
    loading: 'Hleð forskoðun',
    unavailable: 'Forskoðun ekki tiltæk',
    opening: 'Opna...',
    hide: 'Fela',
    openPreview: 'Opna forskoðun',
    openInBrowser: 'Opna í vafra',
    linkHint: '⌘/Ctrl-smellur opnar forskoðunarsvæði',
    sourceLineTitle: 'Smelltu til að velja · shift-smellur til að lengja · draga í innsláttarsvæðið',
    source: 'HEIMILD',
    renderedPreview: 'FORSKOÐUN',
    diff: 'MUNUR',
    unknownSize: 'óþekkt stærð',
    binaryTitle: 'Þetta lítur út eins og tvíundarskrá',
    binaryBody: label => `Forskoðun á ${label} gæti sýnt ólæsilegan texta.`,
    largeTitle: 'Þessi skrá er stór',
    largeBody: (label, size) => `${label} er ${size}. OpenAmer sýnir aðeins fyrstu 512 KB.`,
    previewAnyway: 'Forskoða samt',
    truncated: 'Sýni fyrstu 512 KB.',
    noInlineTitle: 'Engin innfelld forskoðun',
    noInlineBody: mimeType => `${mimeType || 'This file type'} má samt hengja við sem samhengi.`,
    edit: 'Breyta',
    editing: 'Breyti',
    unsavedChanges: 'Óvistaðar breytingar',
    saveFailed: message => `Gat ekki vistað: ${message}`,
    diskChangedTitle: 'Skrá breyttist á diski',
    diskChangedBody:
      'Þessi skrá breyttist síðan þú opnaðir hana. Skrifa yfir hana með þinni útgáfu, eða henda breytingunum þínum og endurhlaða?',
    overwrite: 'Skrifa yfir',
    discardReload: 'Henda og endurhlaða',
    console: {
      deselect: 'Afvelja færslu',
      select: 'Velja færslu',
      copyFailed: 'Gat ekki afritað útak úr stjórnborði',
      copyEntry: 'Afrita þessa færslu',
      sendEntry: 'Senda þessa færslu í samtal',
      messages: count => `${count} skilaboð í stjórnborði`,
      resize: 'Breyta stærð forskoðunarstjórnborðs',
      title: 'Forskoðunarstjórnborð',
      selected: count => `${count} valin`,
      sendToChat: 'Senda í samtal',
      copySelected: 'Afrita valið á klippiborð',
      copyAll: 'Afrita allt á klippiborð',
      copy: 'Afrita',
      clear: 'Hreinsa',
      empty: 'Engin skilaboð í stjórnborði enn.',
      promptHeader: 'Forskoðunarstjórnborð:',
      sentTitle: 'Sent í samtal',
      sentMessage: count => `${count} log entr${count === 1 ? 'y' : 'ies'} bætt við í innsláttarsvæðið`
    },
    web: {
      appFailedToBoot: 'Forskoðunarforrit ræstist ekki',
      serverNotFound: 'Þjónn fannst ekki',
      failedToLoad: 'Ekki tókst að hlaða forskoðun',
      tryAgain: 'Reyna aftur',
      restarting: 'OpenAmer er að endurræsa...',
      askRestart: 'Biðja OpenAmer að endurræsa þjóninn',
      lookingRestart: taskId => `OpenAmer leitar að forskoðunarþjóni til að endurræsa (${taskId})`,
      restartingTitle: 'Endurræsi forskoðunarþjón',
      restartingMessage: 'OpenAmer vinnur í bakgrunni. Fylgstu með framvindu í forskoðunarstjórnborðinu.',
      startRestartFailed: message => `Gat ekki hafið endurræsingu þjóns: ${message}`,
      restartFailed: 'Endurræsing þjóns mistókst',
      hideConsole: 'Fela forskoðunarstjórnborð',
      showConsole: 'Sýna forskoðunarstjórnborð',
      hideDevTools: 'Fela DevTools forskoðunar',
      openDevTools: 'Opna DevTools forskoðunar',
      finishedRestarting: message => `OpenAmer lauk endurræsingu forskoðunarþjónsins${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Endurræsing þjóns mistókst: ${message}`,
      unknownError: 'óþekkt villa',
      restartedTitle: 'Forskoðunarþjónn endurræstur',
      reloadingNow: 'Endurhleð forskoðunina núna.',
      restartFailedTitle: 'Endurræsing forskoðunar mistókst',
      restartFailedMessage: 'OpenAmer gat ekki endurræst þjóninn.',
      stillWorking:
        'OpenAmer vinnur enn, en engin niðurstaða endurræsingar hefur borist. Þjónskipunin er kannski í forgrunni.',
      workspaceReloading: 'Vinnusvæði breyttist, endurhleð forskoðun',
      fileChanged: url => `Skrá breyttist, endurhleð forskoðun: ${url}`,
      filesChanged: (count, url) => `${count} skráabreytingar, endurhleð forskoðun: ${url}`,
      watchFailed: message => `Gat ekki fylgst með forskoðunarskrá: ${message}`,
      moduleMimeDescription:
        'Module-skrár eru afhentar með röngum MIME-flokki. Það þýðir venjulega að kyrrstæður skráaþjónn afhendir Vite/React-forrit í stað þróunarþjóns verkefnisins.',
      loadFailedConsole: (code, message) => `Hleðsla mistókst${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Ekki náðist í forskoðunarsíðuna.',
      openTarget: url => `Opna ${url}`,
      fallbackTitle: 'Forskoðun'
    }
  },
  zones: {
    showHeader: 'Sýna haus',
    hideHeader: 'Fela haus',
    minimize: 'Fella niður',
    restore: 'Endurheimta',
    closeRunningTitle: 'Loka flipa sem er í keyrslu?',
    closeRunningBody:
      'Þetta samtal vinnur enn (eða bíður inntaks frá þér). Að loka flipanum felur hann — lotan heldur framvindu sinni og hægt er að opna hana aftur úr hliðarstikunni.',
    closeRunningConfirm: 'Loka flipa',
    closeOthers: 'Loka öðrum',
    closeToRight: 'Loka til hægri',
    closeAll: 'Loka öllum',
    newSessionTab: 'Nýr flipi fyrir lotu',
    split: dir => `Kljúfa ${dir}`,
    move: dir => `Færa ${dir}`,
    dirUp: 'upp',
    dirDown: 'niður',
    dirLeft: 'vinstri',
    dirRight: 'hægri',
    pluginDisabled: pluginId => `Viðbótin „${pluginId}“ var gerð óvirk`,
    pluginDisabledBody: 'Virkjaðu hana aftur í Stillingar → Viðbætur til að fá svæðið til baka.',
    missingPane: paneId => `svæði vantar: ${paneId}`,
    editTitle: 'Útlögur',
    editHint: 'Veldu útlag og dragðu svæði milli hólfa. Hægrismelltu á hólf til að kljúfa.',
    reset: 'Endurstilla',
    templates: 'Sniðmát',
    custom: 'Sérsniðið',
    newGridLayout: 'Nýtt ristútlag',
    saveCurrentAs: 'Vista núverandi fyrirkomulag sem sniðmát',
    nameLayoutPlaceholder: 'Gefðu útlaginu heiti…',
    deletePreset: name => `Eyða ${name}`,
    zoneEditorTitle: 'Ritill hólfa',
    editorHintPre: 'smelltu til að kljúfa · ',
    editorHintPost:
      ' vixlar línunni · dragðu milli hólfa til að sameina · dragðu sameiginlegar brúnir til að breyta stærð',
    templateColumns: 'Dálkar',
    templateRows: 'Raðir',
    templateGrid: 'Rist',
    templatePriority: 'Forgangur',
    zoneTag: index => `hólf ${index}`,
    mergeZones: count => `Sameina ${count} hólf`,
    customZoneName: count => `Sérsniðið ${count}-hólfa`,
    layoutNamePlaceholder: fallback => `Heiti útlags (${fallback})`,
    saveApply: 'Vista og beita',
    notExpressible:
      'þetta fyrirkomulag fléttast saman (pinwheel) — ekki hægt að setja fram sem hreiðraðar klofanir enn',
    zoneCount: count => `${count} hólf`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer-gáttin er ekki tengd',
    sudoSendFailed: 'Gat ekki sent sudo-lykilorð',
    secretSendFailed: 'Gat ekki sent leynigildi',
    sudoTitle: 'Lykilorð stjórnanda',
    sudoDesc:
      'OpenAmer þarf sudo-lykilorðið þitt til að keyra skipun með stjórnandaréttindum. Það er aðeins sent staðbundna umboðsmanninum þínum.',
    sudoPlaceholder: 'sudo-lykilorð',
    secretTitle: 'Leynigildi nauðsynlegt',
    secretDesc: 'OpenAmer þarf skilríki til að halda áfram.',
    secretPlaceholder: 'leynigildi'
  },
  desktop: {
    audioReadFailed: 'Gat ekki lesið upptekið hljóð',
    sessionUnavailable: 'Lota ekki tiltæk',
    createSessionFailed: 'Gat ekki búið til nýja lotu',
    promptFailed: 'Prompt mistókst',
    providerCredentialRequired: 'Bættu við skilríkjum veitanda áður en þú sendir fyrstu skilaboðin.',
    emptySlashCommand: 'tóm skástriksskipun',
    desktopCommands: 'Skipanir skjáborðsins',
    skillCommandsAvailable: count => `${count} færniskipanir tiltækar.`,
    warningLine: message => `viðvörun: ${message}`,
    yoloArmed: 'YOLO virkt fyrir þetta samtal',
    yoloOff: 'YOLO slökkt',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} í þessari lotu`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Gat ekki víxlað YOLO',
    profileStatus: current =>
      `Snið: ${current}. Notaðu /profile <name> eða valið „Ný lota“ til að byrja samtal í öðru sniði.`,
    unknownProfile: 'Óþekkt snið',
    noProfileNamed: (target, available) => `Ekkert snið heitir „${target}“. Tiltæk: ${available}`,
    newChatsProfile: name => `Ný samræða mun nota sniðið ${name}.`,
    setProfileFailed: 'Ekki tókst að stilla snið',
    sttDisabled: 'Tal-til-texta er slökt í stillingum.',
    stopFailed: 'Stöðvun mistókst',
    regenerateFailed: 'Endurgerð mistókst',
    editFailed: 'Breyting mistókst',
    resumeFailed: 'Endurupptaka mistókst',
    resumeStrandedTitle: 'Gat ekki hlaðið þessari lotu',
    resumeStrandedBody:
      'Tengingin við þessa lotu mistókst og sjálfvirkar tilraunir gáfust upp. Athugaðu að gáttin sé í keyrslu og reyndu svo aftur.',
    resumeRetry: 'Reyna aftur',
    nothingToBranch: 'Ekkert til að búa til branch úr',
    branchNeedsChat: 'Byrjaðu eða endurtaktu samtal áður en þú býrð til branch.',
    sessionBusy: 'Lota upptekin',
    branchStopCurrent: 'Stöðvaðu núverandi ferli áður en þú býrð til branch úr þessu samtali.',
    branchNoText: 'Þessi skilaboð hafa engan texta til að búa til branch úr.',
    branchTitle: n => `Drög: Branch #${n}`,
    branchFailed: 'Gerð branchs mistókst',
    deleteFailed: 'Eyðing mistókst',
    archived: 'Geymt',
    archiveFailed: 'Geymsla mistókst',
    cwdChangeFailed: 'Breyting vinnimöppu mistókst',
    cwdStagedTitle: 'Vinnimappa sett í bið',
    cwdStagedMessage: 'Endurræstu bakenda skjáborðsins til að beita breytingum á vinnimöppu í þessari virku lotu.',
    modelSwitchFailed: 'Skipti um líkan mistókst',
    sessionExported: 'Lota flutt út',
    sessionExportFailed: 'Gat ekki flutt lotu út',
    imageSaved: 'Mynd vistuð',
    downloadStarted: 'Niðurhal hafið',
    restartToUseSaveImage: 'Endurræstu OpenAmer Desktop til að nota Vista mynd.',
    restartToSaveImages: 'Endurræstu OpenAmer Desktop til að vista myndir',
    imageDownloadFailed: 'Niðurhal myndar mistókst',
    openImage: 'Opna mynd',
    downloadImage: 'Sækja mynd',
    savingImage: 'Vista mynd',
    imagePreviewFailed: 'Forskoðun myndar mistókst',
    imageAttach: 'Hengja við mynd',
    imageWriteFailed: 'Ekki tókst að skrifa mynd á disk.',
    imageAttachFailed: 'Að hengja við mynd mistókst',
    attachImages: 'Hengja við myndir',
    clipboard: 'Klippiborð',
    noClipboardImage: 'Engin mynd fannst á klippiborðinu',
    clipboardPasteFailed: 'Líming af klippiborði mistókst',
    dropFiles: 'Sleppa skrám',
    handoff: {
      pickPlatform: 'Veldu áfangastað',
      success: platform => `Framselt til ${platform}. Þú getur haldið áfram hér hvenær sem er.`,
      systemNote: platform => `↻ Framselt til ${platform} — þú getur haldið áfram hér hvenær sem er.`,
      failed: error => `Framsal mistókst: ${error}`,
      timedOut: 'Tímamörk náð við að bíða eftir gáttinni. Er `openamer gateway` í keyrslu?'
    }
  },
  errors: {
    genericFailure: 'Eitthvað fór úrskeiðis',
    boundaryTitle: 'Eitthvað bilaði í viðmótinu',
    boundaryDesc: 'Skjárinn lenti í óvæntri villu. Samræðurnar þínar og stillingar eru öruggar.',
    reloadWindow: 'Endurhlaða glugga',
    openLogs: 'Opna annála'
  },
  ui: {
    search: {
      clear: 'Hreinsa leit'
    },
    pagination: {
      label: 'síðuskipting',
      previous: 'Fyrri',
      previousAria: 'Fara á fyrri síðu',
      next: 'Næsta',
      nextAria: 'Fara á næstu síðu'
    },
    sidebar: {
      title: 'Hliðarstika',
      description: 'Sýnir hliðarstikuna í farsímaumslagi.',
      toggle: 'Víxla hliðarstiku'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent er tilbúinn.',
          'Hvað erum við að byggja í dag?',
          'Byrja hvar sem er.',
          'Vinnusvæðið þitt, einn fyrirspurn fjarri.',
          'Tilbúinn þegar þú ert.'
        ],
        bodies: [
          'Stelltu spurningu, límdu inn villu eða vísaðu mér í geymslu. Ég get lesið kóða, keyrt tól og hjálpað þér að senda út.',
          'Lýstu verkefninu með þínum eigin orðum. Ég vel réttu tólin, útskýri áætlunina mína og staðfesti fyrir áhættusömum skrefum.',
          'Límdu inn slóð á skrá, traceback eða hráa hugmynd. Ég mun rannsaka, benda til næstu skrefa og tryggja að breytingar séu afturkræfar.',
          'Leita í geymslu, breyta skrám, keyra prófanir, opna PR. Segðu mér markmiðið og ég sér um tæknilega hlutana.',
          'Sláðu inn verkefni, spurningu eða kóðabutta. Ég man eftir lotunni, tilvita sources og stoppar til að spyrja þegar ég er óviss.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ hvað erum við að hacka?',
          '*teygir sig* tilbúinn að koda, nya',
          'mrrp! ný lotun opnað',
          'halan uppi, klærnar í hyljum',
          'nyaaa~ OpenAmer meldar'
        ],
        bodies: [
          'límdu inn skrá, pottu í bug eða kastaðu í mig geymslu. ég mun steypa mér yfir villaðar prófanir og skilja eftir hreinar diffs, nyan~',
          'lýstu verkefninu. ég mun lapa, prófa og purra yfir PR þitt. varúð - ég bít í ónotuð imports!',
          'gefu mér markmið og ég mun elta það í gegnum kóðabaseinn. lesa, breyta, keyra - allt með titrandi hola.',
          'límdu inn villu eða áætlun. ég debugga eins og ég veiði: hljóðlega, thorough, með af og til zoomie.',
          'segðu orðið og ég les skrár þínar, keyri prófanir þínar og kurla upp í branch þinn með hreinum commit.'
        ]
      },
      concise: {
        headlines: ['Tilbúinn.', 'Bíð eftir inntaki', 'Farðu.', 'Bíð eftir', 'Þinn leikur'],
        bodies: [
          'Lýstu verkefninu. Ég skal gera það.',
          'Límdu inn kóða, villur eða markmið. Stutt svör, hraðar breytingar.',
          'Spyrðu. Ég les skrár, keyri prófanir, sendi uppfærslur. Engin óþarfa texti.',
          'Ein lína dugar. Ég útwíkka aðeins þegar það skiptir máli.',
          'Skipun, spurning eða slóð á skrá. Ég sér um resten.'
        ]
      },
      creative: {
        headlines: [
          'Tóm geymsla, bíðandi cursor',
          'Nýt canvas, hlýr compiler',
          'Gerum okkur eitthvað',
          'Ný skrá, nýjar möguleikar',
          'Músan er tengd'
        ],
        bodies: [
          'Hvað eigum við að byggja? Límdu inn hugmynd, hálfbrotið function eða draum. Ég skal teikna það upp.',
          'Gefðu mér neistann - eiginleika, refactor, villt prototype - og ég breyti því í kóða sem þú getur keyrt.',
          'Lýstu hlutnum sem ekki er til enn. Ég mun draga prófanir, skrár og API út í vinnulega uppkast.',
          'Koma með ásetning, ekki spec. Við getum prototypeð hratt, fínstillt síðar og skrifað heiminð om í marginum.',
          'Segðu mér hvað þú ert að elta. Ég mun remixa dæmi, aðlagast snippets og skilja eftir hreinan commit.'
        ]
      },
      helpful: {
        headlines: [
          'Tilbúinn þegar þú ert',
          'Hvernig get ég hjálpað í dag?',
          'Hefjumst handa',
          'Segðu mér hvað þú þarft',
          'Hæ, hér er OpenAmer'
        ],
        bodies: [
          'Biddu mig að opna repo, keyra prófanir, laga villu eða útbúa PR. Ég fer með þér í gegnum skrefin.',
          'Vísale mig á skrá, límdu inn villu eða lýsðu því sem þú ert að byggja. Ég tek við þaðraðan.',
          'Prófaðu: skoða diff, keyra prófunarsvai eða útskýra þessa fall. Spyrðu hvað sem er um kóðann þinn.',
          'Ég get breytt skrám, keyrt skipanir, leitað á vefnum og leiðbeint þér í gegnum flókna villur. Lýsðu bara verkefninu.',
          'Deildu slóð á repo eða spurningu til að byrja. Ég hald svörum skýrum og tengi til baka við skrárnar sem ég breyti.'
        ]
      },
      hype: {
        headlines: [
          'SÁTUM Í ÞAÐ! TILBÚIN TIL AÐ SENDA!',
          'OPENAMER Á LÍNU. LFG.',
          'Ný sessjon, óendanlegir sigrar',
          'ALGERLEGA FÓKUSERAÐ',
          'Tilbúin. Svo tilbúin. Of tilbúin.'
        ],
        bodies: [
          'Límdu inn villuna, repo-ið, þessa villtu eiginleika-hugmynd - ÉG ER FÓKUSERAÐ. Hrein diff. Græn próf. RÉTT NÚNA.',
          'Settu inn verkefnið þitt og horfðu á mig vinna. Skrár lesnar, próf keyrð, PR-ar opnaðir - við töpum EKKI í dag, vinur.',
          'Komdu með grimmasta villuna sem þú hefur. Ég les, laga, prófa og commit-a eins og lífið mitt ráði fyrir því. SÁTUM Í ÞAÐ.',
          'Lýsðu verkefninu. Ég rýk í skrárnar, eyðilegg villupróf og skil eftir commit sem SLÁR. Farðu farðu farðu.',
          'Lítil stafsetningarvilla eða risastór endurbygging - skiptir ekki máli. Ég send hreinan kóða í dag. Nefndu verkefnið og leyfðu okkur að VINNA.'
        ]
      },
      kawaii: {
        headlines: [
          'hæææ! tilbúin í að hjálpa! (^_^)',
          'openamer-chan er hér! <3',
          'láttu okkur koda saman!! :3',
          'bíð eftir óskum þínum~',
          'tilbúin og glöð! (>.<)'
        ],
        bodies: [
          'límdu inn villu eða slóð á skrá og ég skal laga það mjög varlega. próf, diff, PR-ar - allt með aukna umhyggju! *glit*',
          'segðu mér hvað þú ert að gera! ég elska endurbyggingar, lítla hjálpartól og stór skræmileg repo (>w<)',
          'settu inn villu, markmið eða öll möppu. ég skal hreinsa það upp með miklu ástri og hreinni commit-skilaboðum!',
          'eitt verkefni í einu, gert á hreinan hátt! ég get keyrt próf, lagað skrár og gert repo-ið þitt kósílegra aftur <3',
          'segðu sæll eða límdu inn stack trace! engin verkefni of lítil, engin repo of flökkin. við munum flækja það saman!'
        ]
      },
      noir: {
        headlines: [
          'Annað repo, önnur rignandi nótt',
          'Cursor-inn blikkar. Ég líka.',
          'OpenAmer. Kóðagreindigreind.',
          'Kyrr nótt, opinn prompt',
          'Engt mál of lítið'
        ],
        bodies: [
          'Segðu mér hvað er skemmt. Ég les skrárnar, leita fingurspor og skil diff eftir á borðinu fyrir morguninn.',
          'Þú hefur villu. Ég hef þolinmæði og terminal. Nefndu málið og ég vinn það þar til það talar.',
          'Límdu inn stack trace, grunsæla skrána, alibíið. Ég les á milli línanna og kemi aftur með sannleikanum.',
          'S hver villa skilur eftir sig spor. Gefðu mér repo-ið og vísbendingu - ég fylgi henni, laga hana og loka málinu.',
          'Stafsetningarvilla, segfault, algjörlega rotnað arkitektúr - gefðu mér lyklana. Ég kem aftur með hrein próf.'
        ]
      },
      philosopher: {
        headlines: [
          'Að koda er að spyrja. Spyrðu.',
          'Blikkandi cursor, opinn hugur',
          'Byrjaðu á einni spurningu',
          'Hugsaðu um kóðann, svo talaðu',
          'Repo sem er ekki skoðað er ekki það að keyra'
        ],
        bodies: [
          'Hvaða vandamál stendur frammi fyrir þér? Lýsðu því, og við munum skoða form þess, orsökina og lausnina.',
          'Hver villa er spurning í disguise. Deildu þinni; ég les, rökstýri og skila svari - og lagningu.',
          'Hvað viltu byggja, eða skilja? Ég rökstýri frá grunni, breyti og staðfesti með prófunum.',
          'Lýsðu endanum sem þú leitar. Ég elti hann í gegnum skrár, próf og skjöl, og skila því sem ég fann á leiðinni.',
          'Deildu slóð, púsl eða grundvöll. Ég rekki rökfræðina, legg til breytingu og réttgæti hverja úrbót.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Tilbúin til að sigla repo-ið',
          'OpenAmer við stýrinum, arrr',
          'Hvað er verkefnið, skipstjóri?',
          'Anker upp, lyklaborð tilbúið',
          'Yo ho! Bíð eftir skipunum'
        ],
        bodies: [
          'Nefndu bráðina þína - villu, eiginleika, forðuðu prófun - og ég skal veiða hana, vinur. Diff fyrir rán.',
          'Vísale mig á kortin (kóðann) og ég skal laga skrokkinn, skjóta uppstygganum (prófum), háið hreinum PR.',
          'Límdu inn villu eða áætlun, þú skurvdog. Ég sigli stack trace-inu og kem aftur með fjársjóð: græn próf.',
          'Segðu mér hvar X merkir staðinn. Ég les, breyti og commit-a með disiplínn rétturs crew, arrr.',
          'Kastaðu mér villu, repo-slóð eða villtulegri hugmynd. Ég ranið skjölunum og kem aftur með virkan kóða.'
        ]
      },
      shakespeare: {
        headlines: [
          'Segðu mér, hvaða verkefni berð þú fram?',
          'Hlýðu! OpenAmer stendur tilbúin',
          'Hvaða fréttir eru úr repo-inu þínu?',
          'Leiksviðinu er sett, cursor-inn blikkar',
          'Talaðu, og ég skal framkvæma'
        ],
        bodies: [
          'Segðu mér af villunni þinni, skrá þinni, þreytulegu prófi þínu, og ég skal laga það með hönd fræðimanns og heiðarlegri diff.',
          'Nefndu kóðann sem angrar þig. Ég les, endurbæti og skila hreinni og fagurri lagfæringu.',
          'Leggðu fram staflaslóð eða draum þinn. Ég fer yfir skrár, keyri próf og skýri frá í einfaldri vísu.',
          'Lýstu markmiði þínu, góði herra eða frú. Greinar þínar verða snyrtar og villum þínum kastað úr ríkinu.',
          'Ein lína um ætlun nægir. Ég les, breyti, skrái breytingu og læt sögu þína óblettaða.'
        ]
      },
      surfer: {
        headlines: [
          'Hæ félagi, hvað er verkefnið?',
          'Bylgjurnar líta vel út, til í að kóða.',
          'Stend á bylgjunni við promptið.',
          'Til í að hjálpa, félagi.',
          'Flóðið er komið, bendillinn blikkar.'
        ],
        bodies: [
          'Sendu skrá, villu eða svakalega staflaslóð – ég tekst á við það. Hreinir diffar, græn próf, engin óhöpp.',
          'Límdu slóðina að repo-inu eða villuna sem er að plaga þig. Við róum inn, lögum og róum út. Létt.',
          'Segðu mér hvað er í gangi: nýr eiginleiki, endurskipulagning, flýtilagfæring. Ég keyri próf, sendi lagfæringuna og held því rólegu, félagi.',
          'Stór galli? Lítil innsláttarvilla? Heildarendurskrif? Bentu bara á það. Ég sé um kóðann; þú slakar á með flottu commitunum.',
          'Nefndu verkefnið og við erum strax í gangi. Ég les, breyti, prófa og skil eftir commit sem er sléttara en morgunpatrulja.'
        ]
      },
      teacher: {
        headlines: [
          'Kennsla hafin',
          'Hvað eigum við að læra í dag?',
          'Tilbúið að leiða þig í gegnum það',
          'Komdu með spurningu',
          'Byrjum á grunnatriðunum'
        ],
        bodies: [
          'Spurðu um hvaða skrá, hugtak eða villu sem er. Ég útskýri af hverju, ekki bara lagfæringuna, og sýni unnið dæmi.',
          'Límdu kóða til yfirferðar, galla til villuleitar eða hugtak til að greina. Ég leiði þig skref fyrir skref.',
          'Deildu vandamálinu. Ég sundurliða það, útskýri hvern hluta og skil þig eftir með getu til að leysa það næsta á eigin spýtur.',
          'Við lesum kóðann saman, finnum rótorsökina og byggjum hugrænt líkan sem þú getur notað aftur næst.',
          'Nefndu efnið eða límdu kóðabrotið. Búðu þig við útskýringum, skýringarmyndum í texta og æfingaspurningum.'
        ]
      },
      technical: {
        headlines: [
          'Skelfest. Bíð eftir inntaki.',
          'Lykkja umboðsmanns í bið',
          'Tilbúið að senda',
          'Staðalinntak opið',
          'Verkfæri frumstillt'
        ],
        bodies: [
          'Gefðu slóð að kóðasafni, próf sem fellur eða staflarakningu. Verkfæri: fs, git, exec, search, patch, http.',
          'Sendu kvaðningu til að kalla á verkfæri. Styður breytingar á mörgum skrám, prófunarakstur, git-aðgerðir og vefsóknir.',
          'Sláðu inn verkefni. Ég skipulegg, kalla á verkfæri og staðfesti úttak. Annálar streyma innfellt; diff skilað fyrir beitingu.',
          'Tekur við náttúrulegu máli eða skipulögðum skipunum. Dæmigert ferli: lesa -> skipuleggja -> plástra -> prófa -> tilkynna.',
          'skráarkerfi, stjórnstöð, git, vafri, leit. Lýstu breytingunni; ég skila breytingum og prófunarúttaki.'
        ]
      },
      uwu: {
        headlines: [
          'uwu tilbúin að hjálpa!',
          'OpenAmer-san er að hlusta',
          '*pínulítil lyklaborðshljóð*',
          'við lögum þetta saman!',
          'bíð eftir skipun þinni!'
        ],
        bodies: [
          'límdu skrá með villu eða mark~ ég les, laga og prófa, allt með pínulitlum loðfótum á diffinu owo',
          'segðu mér verkefnið, sama hversu smátt~ ég lofa hreinum commitum og mildum endurskipulagningum, nyuu~',
          'skelltu villuskilaboðunum þínum hér! ég finn sökudólginn, laga og skil eftir glatt prófasett owo',
          'gefðu mér slóð á repo eða villu og ég sé um það uwu. harður við slæman kóða, góður við þig~',
          'ég get keyrt prófanir, breytt skrám og opnað PRs til skoðunar. segðu bara orðið, vinur uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Hvað erum við að færa í dag?',
        'Hvað er á þínum huga?',
        'Hvað á OpenAmer að skoða?',
        'Hvar eigum við að byrja?',
        'Hvað þarf athygli?'
      ],
      bodies: [
        'Sendu villu, grein, áætlun eða grófa hugmynd. Ég skoða repóið og breyti því í næsta skref.',
        'Komdu með kóðann, spurninguna eða það sem stendur á. Ég les í aðstæður áður en ég breyti.',
        'Sendu verkefnið, slóð sem bregst eða hálfkláraða áætlun. Ég hjálpa að breyta því í aðgerð.',
        'Komdu með vandamálið, markmiðið eða skrána. Ég skoða fyrst og geri næsta skref áþreifanlegt.',
        'Sendu samhengið sem þú hefur. Ég hjálpa að raða því í áætlun eða lagfæringu.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} hamur er virkur. Hvað eigum við að vinna að?',
        'Hvað þarf ${label} OpenAmer að sjá?',
        '${label} hamur er tilbúinn.',
        'Hvað á ${label} OpenAmer að takast á við?',
        'Hvar eigum við að byrja?'
      ],
      bodies: [
        'Sendu verkefnið, skrána eða grófa hugmynd. Ég nota röddina sem þú hefur stillt og held vinnunni innan þessa repós.',
        'Komdu með samhengið eða þann hluta sem stendur á. Ég aðlagast stilltu persónuleikanum þínum.',
        'Sendu vandamálið, skrána eða hugmyndina. Ég fylgi persónuleikanum sem þú hefur stillt.',
        'Settu verkefnið hér. Ég byggi vinnuna á repo-inu.',
        'Gefðu mér samhengið og ég svara í ${label} ham.'
      ]
    }
  },
  menu: {
    file: 'Skrá',
    view: 'Skoða',
    agent: 'Umboðsmaður',
    help: 'Hjálp',
    newSession: 'Ný lota',
    settings: 'Stillingar',
    sidebar: 'Hliðarstika',
    fileBrowser: 'Skráavafari',
    layoutEditor: 'Útlitsritill',
    skills: 'Færni',
    cron: 'Tímasett verk',
    profiles: 'Prófílar',
    agents: 'Agentar',
    artifacts: 'Artefakt',
    keybinds: 'Lyklaborðsflýtileiðir',
    about: 'Um OpenAmer',
    search: 'Leita',
    language: 'Tungumál',
    theme: 'Þema',
    themeLight: 'Ljóst',
    themeDark: 'Dökkt',
    themeSystem: 'Kerfi'
  }
})
