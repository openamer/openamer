import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// eu — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const eu = defineLocale({
  common: {
    error: 'Errore',
    expand: 'Zabaldu',
    failed: 'Hutsik',
    formatJson: 'JSON-formatua',
    free: 'Doakoa',
    loading: 'Kargatzen…',
    notSet: 'Ezarrita',
    refresh: 'Berritu',
    remove: 'Kendu',
    replace: 'Ordezkatu',
    retry: 'Saiatu berriro',
    run: 'Exekutatu',
    send: 'Bidali',
    set: 'Ezarri',
    skip: 'Saltatu',
    update: 'Eguneratu',
    on: 'Aktibo',
    off: 'Inaktibo',
    apply: 'Aplikatu',
    back: 'Atzera',
    save: 'Gorde',
    saving: 'Gorde…',
    cancel: 'Utzi',
    change: 'Aldatu',
    choose: 'Aukeratu',
    clear: 'Garbitu',
    close: 'Itxi',
    collapse: 'Tolestu',
    confirm: 'Berretsi',
    connect: 'Konektatu',
    connecting: 'Konektatzen',
    continue: 'Jarraitu',
    copied: 'Kopiatuta',
    copy: 'Kopiatu',
    copyFailed: 'Kopiatzea huts egin da',
    delete: 'Ezabatu',
    docs: 'Dokumentuak',
    done: 'Eginda',
    tryHint: term => `Probatu “${term}”`
  },
  fileMenu: {
    revealFinder: 'Erakusi Finder-en',
    revealExplorer: 'Erakusi File Explorer-en',
    revealFileManager: 'Ireki karpeta barruan',
    revealInSidebar: 'Erakutsi fitxategi-zuhaitzean',
    copyPath: 'Kopiatu bidea',
    copyRelativePath: 'Kopiatu errelative bidea',
    rename: 'Aldatu izena…',
    delete: 'Ezabatu',
    renameTitle: 'Izena aldatu',
    renameLabel: 'Izena berria',
    deleteBody: 'Zakurbetira mugituko da — handik berrezkurri dezakezu.',
    pathCopied: 'Bidea kopiatuta',
    deleteTitle: name => `${name} ezabatu?`
  },
  boot: {
    ready: 'OpenAmer Desktop prest dago',
    steps: {
      connectingGateway: 'Zuzeneko mahaigatewaya konektatzen',
      loadingSettings: 'OpenAmer ezarpenak kargatzen',
      loadingSessions: 'Azken saioak kargatzen',
      startingDesktopConnection: 'Mahai-konexioa hasten',
      startingOpenAmerDesktop: 'OpenAmer Desktop abiarazten…'
    },
    errors: {
      backgroundExited: 'OpenAmer atzeko prozesua amaitu da.',
      backgroundExitedDuringStartup: 'OpenAmer atzeko prozesua abiaraztean amaitu da.',
      backendStopped: 'Atzeko zerbitzua gelditu da',
      desktopBootFailed: 'Mahaiaren abiaraztea huts egin du',
      gatewayConnectionLost: 'Gatewayarekin konexioa galdu da',
      gatewaySignInRequired: 'Gatewayan saioa hasi behar da',
      ipcBridgeUnavailable: 'Mahaiko IPC zubia ez dago eskuragarri.'
    },
    failure: {
      title: 'OpenAmer ezin izan da abiarazi',
      description:
        'Atzeko gatewaya ez da abian jarri. Saiatu berreskuratzeko urratsetako bat. Honek ez ditu zure txatak edo ezarpenak ezabatzen.',
      remoteTitle: 'Urruneko gatewayan saioa hasi behar da',
      remoteDescription:
        'Urruneko gateway-saioa amaitu da. Saioa hasi berriro konektatzeko. Honek ez ditu zure txatak edo ezarpenak ezabatzen.',
      retry: 'Saiatu berriro',
      repairInstall: 'Instalazioa konpontu',
      useLocalGateway: 'Erabili tokiko gatewaya',
      gatewaySettings: 'Gateway ezarpenak',
      back: 'Atzera',
      openLogs: 'Ireki loguak',
      repairHint:
        'Konpontzeak instalatzailea berriro exekutatzen du eta minutu batzuk har ditzake makina berri batean.',
      signOutAndSignIn: 'Amaitu saioa & hasi saioa',
      remoteFailureHint: 'Egiaztatu gatewayaren URL-a eta hasi saioa Gateway ezarpenetan, edo aldatu tokiko gatewayra.',
      hideRecentLogs: 'Ezkutatu azken loguak',
      showRecentLogs: 'Erakutsi azken loguak',
      signedInTitle: 'Saioa hasita',
      signedInMessage: 'Urruneko gatewayarekin konektatzen…',
      signInIncompleteTitle: 'Saio-hasiera ez da osatu',
      signInIncompleteMessage: 'Saioaren leihoa itxi zen autentikazioa amaitu baino lehen.',
      signInFailed: 'Saio-hasiera huts egin da',
      signInToRemoteGateway: 'Saioa egin urruneko gateway-ean',
      identityProvider: 'zure identitatearen hornitzailea',
      remoteSignInHint: signInLabel =>
        `Saiodistantzia egiten du gordeHako urruneko nabigatzaile saioa, eta ondoren ${signInLabel} irekitzen du. Erabili gateway lokala bundled backend-era aldatzeko.`,
      signInWithProvider: provider => `Sartu ${provider}-(r)ekin`
    },
    desktopBootFailedWithMessage: message => ` la boot-desktop fallatu da: ${message}`
  },
  notifications: {
    region: 'Jakinarazpenak',
    hide: 'Ezkutatu',
    show: 'Erakutsi',
    clearAll: 'Garbitu guztia',
    dismiss: 'Jakinarazpena uko',
    details: 'Xehetasunak',
    copyDetail: 'Kopiatu xehetasuna',
    copyDetailFailed: 'Ezin izan da jakinarazpenaren xehetasuna kopiatu',
    backendOutOfDateTitle: 'Atzealdeko softwarea zaharragatik',
    backendOutOfDateMessage:
      'Zure OpenAmer atzealdeko softwarea desktop bertsio honek baino zaharragoa da eta baliteke ondo funtzionatzea. Eguneratu, bien bat etor zitezen.',
    installMethodUnsupportedTitle: 'Sostapen ez-onartutako instalazio-metodoa',
    updateOpenAmer: 'Eguneratu OpenAmer',
    updateReadyTitle: 'Eguneraketa prest',
    seeWhatsNew: 'Ikusi berrienak',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT-ak `ELEVENLABS_API_KEY` behar du.',
      elevenLabsRejectedKey: 'ElevenLabs API gakoa onartu ez zuen (401).',
      gatewayAuthFailed: 'Atearen autentikazioak huts egin du — egiaztatu zure API_SERVER_KEY.',
      methodNotAllowed:
        'OpenAmer Desktop backendak eskaera hori onartu ez zuen (405 Metodoa Ez Baimatuta). Saiatu OpenAmer Desktop berreiniciatzen.',
      microphonePermission: 'Mikrofonoaren baimena ukutu zen.',
      openaiRejectedApiKey: 'OpenAI API gakoa onartu ez zuen.',
      openaiTtsNeedsKey: 'OpenAI TTS-k VOICE_TOOLS_OPENAI_KEY edo OPENAI_API_KEY behar ditu.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI-k API gakoa bazatu du (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Konfiguratu hitz-etetik testurako ahots modua erabiltzeko.',
      couldNotStartSession: 'Ahots saioa hasieraz ezin izan da',
      microphoneAccessDenied: 'Mikrofonoaren sarbidea ukutu zen.',
      microphoneConstraintsUnsupported: 'Mikrofonoaren mugatzeak ez dira gailu honek onartzen.',
      microphoneFailed: 'Mikrofonoak huts egin du',
      microphoneInUse: 'Mikrofonoa beste aplikazio batek erabiltzen ari da.',
      microphonePermissionDenied: 'Mikrofonoaren baimena ukutu zen.',
      microphoneStartFailed: 'Mikrofonoaren grabaketa ezin izan da hasi.',
      microphoneUnsupported: 'Runtime honek ez du onartzen mikrofonoaren grabaketa.',
      noMicrophone: 'Mikrofonorik aurkitu ez zen.',
      noSpeechDetected: 'Ez da ahotsik hautemendu',
      playbackFailed: 'Ahotsen erreprodukzioak huts egin du',
      recordingFailed: 'Ahotsen grabaketak huts egin du',
      transcriptionFailed: 'Ahotsen transkribizioak huts egin du',
      transcriptionUnavailable: 'Ahots bihurtzea ez dago oraindik eskuragarri.',
      tryRecordingAgain: 'Saiatu berriro grabatzen.',
      unavailable: 'Ahotsa ez dago eskuragarri'
    },
    native: {
      approvalTitle: 'Onartzea behar da',
      approveAction: 'Onartu',
      rejectAction: 'Atzera bota',
      inputTitle: 'Sarrera behar da',
      inputBody: 'OpenAmer zure erantzunaren zain dago.',
      turnDoneTitle: 'OpenAmer amaitu da',
      turnDoneBody: 'Erantzuna prest dago.',
      turnErrorTitle: 'Txanda huts egin da',
      backgroundDoneTitle: 'Atzeko zerega amaitu da',
      backgroundFailedTitle: 'Atzeko zerega huts egin da',
      creditsTitle: 'Kredituak'
    },
    more: count => `${count} ${count === 1 ? 'notification' : 'notifications'} gehiago`,
    updateReadyMessage: count => `${count} aldaketa berri${count === 1 ? '' : 's'} eskuragarri.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer kredituak agortu dira',
    fallbackMessage: 'Zure kontuaren kredituak agortu dira. Gehituz jarraitu.',
    openBilling: 'Fakturazioa ireki',
    addCredits: 'Kredituak gehitu',
    dismiss: 'Utzi',
    titleProvider: provider => `Kredituak agututa — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Alboko barra ezkutatu',
    showSidebar: 'Erakutsi barra laterala',
    search: 'Bilatu',
    searchTitle: 'Bilatu saioak, ikuspegia eta ekintzak',
    swapSidebarSides: 'Trukat alderantzizko barra lateralak',
    swapSidebarSidesTitle: 'Trukat saioen eta fitxategen arakatzailearen aldeak',
    hideRightSidebar: 'Ezkutatu eskuin barra laterala',
    showRightSidebar: 'Erakutsi eskuin barra laterala',
    muteHaptics: 'Isilarazi haptikoak',
    unmuteHaptics: 'Aktibatu haptikoak',
    openSettings: 'Ireki ezarpenak',
    openStarmap: 'Ireki memoria grafikoa',
    openKeybinds: 'Laster teklarteak',
    layoutEditor: 'Kantailaren editorea',
    layoutEditorTitle: 'Kutxaren editzailea — ⌘-klikak layout-a berresetzen du',
    minimize: 'Minimizatu',
    maximize: 'Maximizatu',
    closeWindow: 'Itxi'
  },
  keybinds: {
    title: 'Laster teklarteak',
    search: 'Bilatu laster teklarteak…',
    rebind: 'Berrebindatu',
    reset: 'Berrezarri lehenetsira',
    resetAll: 'Berrezarri guztiak',
    pressKey: 'Sakatu tekla bat…',
    set: 'ezarri',
    categories: {
      composer: 'Konposatzailea',
      profiles: 'Profilak',
      session: 'Saioa',
      navigation: 'Navegazioa',
      view: 'Ikusi'
    },
    actions: {
      'keybinds.openPanel': 'Ireki tekutako lasterbideak',
      'nav.commandPalette': 'Ireki komando paleta',
      'nav.commandCenter': 'Ireki komando zentroa',
      'nav.settings': 'Ireki ezarpenak',
      'nav.profiles': 'Ireki profilak',
      'nav.skills': 'Ireki gaitasunak',
      'nav.messaging': 'Ireki mezuak',
      'nav.artifacts': 'Ireki artefaktuak',
      'nav.cron': 'Ireki programatutako lanak',
      'nav.agents': 'Ireki agentEAK',
      'session.new': 'Saio berria',
      'session.newTab': 'Saioaren fitxa berria',
      'session.newWindow': 'Leiho berria',
      'session.next': 'Hurrengo saioa',
      'view.showTerminal': 'Termuala txandizkatu',
      'view.newTerminal': 'Terminal berria',
      'view.nextTerminal': 'Terminalaren hurrengoa',
      'view.prevTerminal': 'Aurreko terminala',
      'view.closeTerminal': 'Itxi terminala',
      'view.terminalSelection': 'Bidali terminalaren hautapena konpositziora',
      'view.closeTab': 'Itxi fitxa',
      'view.reopenTab': 'Berriro ireki itxitako fitxa',
      'view.flipPanes': 'Trukatu sidebarren aldeak',
      'appearance.toggleMode': 'Txandizkatu argia/iluna',
      'profile.default': 'Aldatu profile lehenetsira',
      'profile.switch.1': 'Aldatu 1. profilera',
      'profile.switch.2': 'Aldatu 2. profilera',
      'profile.switch.3': 'Aldatu 3. profilera',
      'profile.switch.4': 'Aldatu 4. profilera',
      'profile.switch.5': 'Aldatu 5. profilera',
      'profile.switch.6': 'Aldatu 6. profilera',
      'profile.switch.7': 'Aldatu 7. profilera',
      'profile.switch.8': 'Aldatu 8. profilera',
      'profile.switch.9': 'Aldatu 9. profilera',
      'session.prev': 'Aurreko saioa',
      'session.slot.1': 'Azkenezko saio 1era joan',
      'session.slot.2': 'Azkenezko saio 2ra joan',
      'session.slot.3': 'Azkenezko saio 3ra joan',
      'session.slot.4': 'Azkenezko saio 4ra joan',
      'session.slot.5': 'Azkenezko saio 5era joan',
      'session.slot.6': 'Azkenezko saio 6ra joan',
      'session.slot.7': 'Azkenezko saio 7ra joan',
      'session.slot.8': 'Azkenezko saio 8ra joan',
      'session.slot.9': 'Azkenezko saio 9ra joan',
      'session.focusSearch': 'Bilatu saioak',
      'session.togglePin': 'Uneko saioa pinatu / unpintatu',
      'workspace.newWorktree': 'Zuhaitz lan berria',
      'composer.focus': 'Fokuztu idazketa-erlaxia',
      'composer.modelPicker': 'Ireki modelo-hautzailea',
      'composer.voice': 'Hasi / gelditu ahots elkarrizketa',
      'view.toggleSidebar': 'Txikitu saioen albokoa',
      'view.toggleRightSidebar': 'Txikitu fitxategi-arakatzailea',
      'view.toggleReview': 'Txikitu berrikuspuntu-panela',
      'view.showFiles': 'Erakutsi fitxategi-arakatzailea',
      'profile.switch.10': 'Aldatu 10. profilera',
      'profile.switch.11': 'Aldatu 11. profilera',
      'profile.switch.12': 'Aldatu 12. profilera',
      'profile.switch.13': 'Aldatu 13. profilera',
      'profile.switch.14': 'Aldatu 14. profilera',
      'profile.switch.15': 'Aldatu 15. profilera',
      'profile.switch.16': 'Aldatu 16. profilera',
      'profile.switch.17': 'Aldatu 17. profilera',
      'profile.switch.18': 'Aldatu 18. profilera',
      'profile.next': 'Hurrengo profila',
      'profile.prev': 'Aurreko profila',
      'profile.toggleAll': 'Txikitu edo irekatu profil guztien ikuspegia',
      'profile.create': 'Sortu profila',
      'composer.send': 'Bidal mezua',
      'composer.newline': 'Txertatu lerroke break',
      'composer.steer': 'Zuzendu exekutatzen ari den txanda',
      'composer.queue': 'Jarri mezua txandaren ilaran',
      'composer.sendQueued': 'Bidali ilarako hurrengo txanda',
      'composer.mention': 'Erreferentziatu fitxategiak, karpetak eta URLak',
      'composer.slash': 'Barra-komandoen paleta',
      'composer.help': 'Lagun azkarra',
      'composer.history': 'Popover / historiaren ziklatzea',
      'composer.cancel': 'Itxi popovera · bertan utzi exekuzioa'
    },
    subtitle: open => `Klik egin shortcut batean berbindatzeko · ${open}-(r)ak panel hau berriz irekitzen du.`,
    conflictWith: label => `“${label}” (r)ekin ere bindatuta`
  },
  language: {
    label: 'Hizkuntza',
    description: 'Aukeratu desktoparen interfazearen hizkuntza.',
    saving: 'Hizkuntza gordetzen…',
    saveError: 'Hizkuntzaren egunerakuntza huts egin du',
    switchTo: 'Aldatu hizkuntza',
    searchPlaceholder: 'Bilatu hizkuntzak…',
    noResults: 'Ez da hizkuntzarik aurkitu'
  },
  settings: {
    closeSettings: 'Itxi ezarpenak',
    exportConfig: 'Esportatu konfigurazioa',
    importConfig: 'Inportatu konfigurazioa',
    resetToDefaults: 'Berrezarri lehenetsietara',
    resetConfirm: 'Berrezarri ezarpen guztiak OpenAmeren lehenetsietara?',
    exportFailed: 'Esportazioak huts egin du',
    resetFailed: 'Berrezarriak huts egin du',
    nav: {
      providers: 'Hornitzaileak',
      providerAccounts: 'Kontuak',
      providerApiKeys: 'API gakoak',
      providerCustomEndpoints: 'Endpontu pertsonalizatuak',
      apiKeys: 'Tresnak eta gakoak',
      keybinds: 'Laster-tekak',
      keysTools: 'Tresnak',
      keysSettings: 'Ezarpenak',
      archivedChats: 'Txatak artxibatuta',
      about: 'Honi buruz',
      billing: 'Fakturazioa',
      notifications: 'Jakinarazpenak',
      plugins: 'Plug-inak',
      gateway: 'Atebidea',
      mcp: 'MCP',
      groups: {
        chat: 'Txata eta erantzunak',
        connect: 'Sarbidea eta gakoak',
        behavior: 'Portaera',
        surface: 'Interfazea',
        system: 'Sistema'
      },
      appearanceViews: {
        display: 'Bistaratzea',
        language: 'Hizkuntza',
        pet: 'Laguntzailea',
        theme: 'Gaia'
      },
      modelViews: {
        main: 'Modelo nagusia',
        fallback: 'Ordezko modeloak',
        auxiliary: 'Modelo lagungarriak',
        subagents: 'Azpiagenteak',
        moa: 'Agenteen nahasketa'
      }
    },
    plugins: {
      title: 'Mahaigaineko plug-inak',
      blurb:
        'Aplikazio honetara kargatutako UI hedapenak — eraikuntzarekin batera etorriak edo `desktop-plugins` karpetan jarritakoak (OpenAmer idatzi dituenak barne). Desgaitzeak plug-in bat unean kargatzen kendetzen du eta abioei bizirik irauteko.',
      openFolder: 'Ireki plug-inen karpeta',
      rescan: 'Eskaneatu berriro',
      reveal: 'Erakutsi fitxategi-kudeatzailean',
      enable: 'Gaitu',
      disable: 'Desgaitu',
      failed: 'huts egina',
      empty: 'Oraindik ez da mahai-plugina instalatuta.',
      kinds: {
        bundled: 'paketatuta',
        disk: 'diskoan',
        runtime: 'exekuzio-ingurunea'
      },
      count: n => `${n} instalatuta`,
      manage: 'Kudeatu agenteen pluginak'
    },
    notifications: {
      title: 'Jakinarazpenak',
      intro:
        'Mahaioko jakinarazpen natiboak, aplikazioaren barruko toast-etatik bereiz. Hauek gailu lokalak dira — ordenagailu bakoitzak bere ezarpenak mantentzen ditu.',
      enableAll: 'Gaitu jakinarazpenak',
      enableAllDesc: 'Kontu nagusia. Desaktibatu hau beheko jakinarazpen guztiak isilarazteko.',
      focusedHint: 'Amaitze-abisuak soilik gertatzen dira OpenAmer atzealdean dagoenean.',
      kinds: {
        approval: {
          label: 'Onartu behar da',
          description: 'Komando batek zure onartu edo uko egitea eskatzen du.'
        },
        input: {
          label: 'Sarrera behar da',
          description: 'OpenAmer-k galdera bat egin du edo pasahitza edo sekretua behar du.'
        },
        turnDone: {
          label: 'Erantzuna prest',
          description: 'Txanda bat amaitu da OpenAmer atzealdean zeenean.'
        },
        turnError: {
          label: 'Txanda errorearekin amaitu da',
          description: 'Txanda batek errorearekin amaitu du.'
        },
        backgroundDone: {
          label: 'Atzealdeko zerega amaituta',
          description: 'Atzealdean exekutatutako terminal-komandoa amaitu da.'
        },
        credits: {
          label: 'Kreditu-abisuak',
          description: 'Kreditu-eskubidea pausatuta edo berrezkurrituta dago.'
        }
      },
      test: 'Proba-notifikazioa bidali',
      testTitle: 'OpenAmer',
      testBody: 'Notifikazioak funtzionatzen ari dira.',
      testSent:
        'Proba bidalita. Ez bada ezer agertzen, egiaztu zure sistema operatzailearen notifikazio-baimenak eta Fokua/Ez pert ur bezalako modua.',
      testUnsupported: 'Sistema honek ez du natibo den notifikaziorik onartzen.',
      completionSoundTitle: 'Amenatze-soina',
      completionSoundDesc: 'Agentearen txanda amaitzean jotzen da. Aukeratu preset bat eta aurreikusi hemen.',
      completionSoundPreview: 'Aurreikusi'
    },
    sections: {
      model: 'Modeloa',
      chat: 'Txat',
      appearance: 'Itxura',
      workspace: 'Lan-ingurua',
      safety: 'Segurtasuna',
      memory: 'Memoria & Testuingurua',
      voice: 'Ahotsa',
      advanced: 'Aurrerapena'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop aplikazioari buruz',
      config: 'Ezarpenak bilatu...',
      gateway: 'Ate-irubidearen konexioa...',
      keys: 'Bilatu API gakoak...',
      mcp: 'Bilatu MCP zerbitzariak...',
      sessions: 'Bilatu arhivatutako saioak...'
    },
    modeOptions: {
      light: {
        label: 'Argia',
        description: 'Mahai gain argiak'
      },
      dark: {
        label: 'Iluna',
        description: 'Glare gutxiko lan-ingurua'
      },
      system: {
        label: 'Sistema',
        description: 'Jarraiti OSaren itxura'
      }
    },
    appearance: {
      title: 'Itxura',
      intro:
        'Hona hauek mahaiak baino ikusten diren bistaratze hobespenak dira. Moduak argitasuna kontrolatzen du; gaiak azentuen paleta eta txataren azaleko estiloa kontrolatzen ditu.',
      colorMode: 'Kolore modua',
      colorModeDesc: 'Aukeratu modu fiksoa edo utzi OpenAmer sistemaren ezarpenari jarraitzeko.',
      toolViewTitle: 'Erramenduko deuen bistaratzea',
      toolViewDesc:
        'Produktuak erramenduko kargu gordinak ezkutatzen ditu; Teknikak sarrera/irteera osoa erakusten du.',
      uiScaleTitle: 'UI eskala',
      translucencyTitle: 'Leiho translukentzioa',
      translucencyDesc: 'Ikusi zure mahaiak leiho osoan zehar. soilik macOS eta Windows.',
      backdropTitle: 'Txat atzealdea',
      backdropDesc: 'Elkarrizketaren atzealdeko Estatua irudi ahula.',
      embedsTitle: 'Txertatuak linean',
      embedsDesc:
        'Aurreikusi aberatsak hirugarrenen guneetatik kargatzen dira (YouTube, X, …). Galdetu erakusteko zirriborr bat agertzen da bakoitzari baimena ematen until; Always automatikoki kargatzen ditu; Off estekatu soilik gordetzen ditu.',
      embedsAsk: 'Galdetu',
      embedsAlways: 'Beteta',
      embedsOff: 'Itzali',
      product: 'Produktua',
      productDesc: 'Jarduera erabilgarria, laburpenak dituztenak.',
      technical: 'Teknikoa',
      technicalDesc: 'Sartu argumentu emaitza gordinak eta xehetasun maila baxukoak.',
      themeTitle: 'Gaia',
      themeDesc: 'Mahaiko paleta soilik. Hautatutako modua gainean aplikatzen da.',
      installTitle: 'Instalatu VS Code-etik',
      installDesc:
        'Itsatsi Marketplacearen luzapen-id bat (adib. dracula-theme.theme-dracula), bere kolore gaia mahaiko paletara bihurtzeko.',
      installButton: 'Instalatu',
      installing: 'Instalatzen…',
      installError: 'Ezin izan da gaia instalatu.',
      removeTheme: 'Kendu gaia',
      importedBadge: 'Inportatuta',
      pet: {
        title: 'Mascota',
        intro:
          'Adopatu animatutako petdex maskota bat, aplikazioaren gaineko flotatzen dena eta OpenAmerrek egiten duenaren arabera erreakzionatzen duena — tresnak exekutatzen direnean korrika egiten, arrakastan ospatzen eta erroreetan suminagarri.',
        restartHint:
          'Petsiak azkar berriz hasi behar du — exekutatzen ari den aplikazioa ezaugarri hau gehitu baino lehen hasi zen. Irten eta berriro ireki OpenAmer, eta itzuli hemen.',
        on: 'Aktiboa',
        off: 'Itzalita',
        scaleTitle: 'Tamaina',
        scaleDesc: 'Aldatu flotatzen den maskotaren tamaina. Bat-batukada aplikatzen da.',
        roamTitle: 'Kaidatu',
        roamDesc: 'Utzi petak leihoan bakarka ibil dadin lanik gabeko unean.',
        chooseTitle: 'Aukeratu pet bat',
        chooseDesc: 'Hautatzeak instalatzen du (beharrezkoa bada) eta aktibatzen du.',
        searchPlaceholder: 'Bilatu pets…',
        unreachable: 'Ezin izan du petdex galeriarik aurkitu. Egiaztatu zure konexioa eta berriro ireki orri hau.',
        installedTag: 'instalatuta',
        generatedTag: 'Sortuta',
        deleteBody: 'Hau betirako ezabatzen du pet-a — ezin da berriro instalatu.',
        deleteConfirm: 'Ezabatu',
        renameTitle: 'Izendatu pet-a',
        renamePlaceholder: 'Izendatu zure pet-a',
        renameSave: 'Gorde',
        noneAvailable: 'Oraindik ez dago aktibatu daitekeen petik.',
        turnOnFailed: 'Ezin izan da maskota piztu.',
        turnOffFailed: 'Ezin izan da maskota itzali.',
        noMatch: query => `Ez da "${query}" hitzekin bat egiten duten mascotaik`,
        countCapped: (cap, total) => `${cap} / ${total} erakutsita — idatsi filtratzeko.`,
        count: n => `${n} maskota${n === 1 ? '' : 's'}.`,
        uninstall: name => `Desinstalatu ${name}`,
        delete: name => `Ezabatu ${name}`,
        deleteTitle: name => `${name} ezabatu?`,
        rename: name => `Izendatu ${name}`,
        exportPet: name => `Esportatu ${name}`,
        adoptFailed: slug => `Ezin izan da ${slug} adoptedu`,
        uninstallFailed: slug => `Ezin izan da ${slug} uninstall egin`,
        renameFailed: slug => `Ezin izan da ${slug} izendatu`,
        exportFailed: slug => `Ezin izan da ${slug} exportatu`
      },
      uiScaleDesc: (percent: number) =>
        `Testua eta kontrolak eskalaratzen ditu aplikazio osoan. Cmd/Ctrl +, - eta 0 ere funtzionatzen dute. Gaur egungo: ${percent}%.`,
      embedsReset: (count: number) => `Berrezarri baimendutako ${count} ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `${profile} profilerentzat gordatua — profile bakoitzak bere tema gordetzen du.`,
      installPlaceholder: 'argitaratzailea.hedapena',
      installed: name => `“${name}” instalatua.`,
      themeDescriptions: {
        cyberpunk: 'Neon berdea beltzaren gainean — matrize terminala',
        ember: 'Gorri beroa eta brontzea — forja-giroa',
        midnight: 'Urdin-bioleta sakona, azentu freskoekin',
        mono: 'Griseskala garbia — minimalista eta fokatua',
        openamer: 'Beira neutroak OpenAmer urdinaren azentuekin',
        'openamer-2026': 'Gris neutralak, ekintzak ia beltzak, pilula konposatzailea — 2026ko estandarra',
        slate: 'Urdin arbel lasterratsua — garatzaileentzat fokuzatutako gaia',
        'openamer-2027': 'Papela zerrenda zerrendik, obsidian gora, zuri zirkulua bat — estandar 2027ekoa'
      },
      themeSearchPlaceholder: 'Bilatu zure gaiak edo VS Code Marketplace…',
      themeMarketplaceTag: 'VS Code Marketplace-etik'
    },
    about: {
      versionUnavailable: 'Bertsioa eskuragarri ez dago',
      updates: 'Eguneraketak',
      checkNow: 'Egiaztatu orain',
      checking: 'Egiaztatzen…',
      seeWhatsNew: 'Ikusi berrienak',
      updateNow: 'Eguneratu orain',
      releaseNotes: 'Bertsio oharrak',
      onLatest: 'Azken bertsioa erabiltzen ari zara.',
      installing: 'Eguneraketa bat instalatzen ari da.',
      cantUpdate: 'Bertsio honek ezin du bere burua aplikazioaren barruan eguneratu.',
      cantReach: 'Ezin izan guzti eguneraketa zerbitzarrera iritsi.',
      tapCheck: 'Sakatu "Egiaztatu orain" eguneraketak bilatzeko.',
      justNowSuffix: '· orain',
      automaticUpdates: 'Eguneraketa automatikoak',
      automaticUpdatesDesc:
        'OpenAmer atzibeki eguneraketak automatikoki bilatzen ditu eta jakinarazten dizu bat prest dagoenean.',
      never: 'inoiz ez',
      justNow: 'orain',
      heading: 'OpenAmer mahaigaina',
      version: value => `${value} bertsioa`,
      updateReady: count => `Eguneratze berri bat prest dago (${count} aldaketa${count === 1 ? '' : 's'} barne).`,
      lastChecked: age => `Azken aldiz egiaztatua ${age}`,
      branchCommit: (branch, commit) => `Adarra: ${branch} · Bidalketa: ${commit}`,
      minAgo: count => `Duela ${count} min`,
      hoursAgo: count => `Duela ${count} ordu`,
      daysAgo: count => `Duela ${count} egun`
    },
    config: {
      none: 'Bat ere ez',
      noneParen: '(bat ere ez)',
      builtinOnly: 'Integratutakoak soilik',
      notSet: 'Ez ezarrita',
      commaSeparated: 'Komaz bereizitako balioak',
      loading: 'OpenAmer konfigurazioa kargatzen...',
      emptyTitle: 'Konfiguratzeko ezerik ez',
      emptyDesc: 'Atal honek ez ditu doitu daitekeen ezarpenik.',
      failedLoad: 'Ezarpenak kargatzea huts egin du',
      autosaveFailed: 'Autogordetzea huts egin du',
      imported: 'Konfigurazioa inportatuta',
      invalidJson: 'Konfigurazioaren JSON-a baliogabea',
      keepAwakeTitle: 'Mantendu ordenagailua esirik',
      keepAwakeDesc:
        'Eman ordenagailuari lo egitea, denbora luzeko edo gaueroko lanek jarraitu dezaten. Pantaila oraindik apaldu daiteke.'
    },
    credentials: {
      pasteKey: 'Itsatsi gakoa',
      optional: 'Aukerakoa',
      enterValueFirst: 'Sartu balio bat lehenik.',
      couldNotSave: 'Kredentziala gorde ezin izan da.',
      remove: 'Kendu',
      getKey: 'Lortu gakoa',
      saving: 'Gordatzen',
      pasteLabelKey: label => `Paste ${label} gakoa`
    },
    envActions: {
      credentialActions: 'Kredentzial-ekintzak',
      manageInKeys: 'API gakoetan kudeatu',
      docs: 'Dokumentazioa',
      hideValue: 'Balioa ezkutatu',
      revealValue: 'Balioa erakutsi',
      replace: 'Ordezkatu',
      set: 'Ezarri',
      clear: 'Garbitu',
      actionsFor: label => `Ekintzak ${label}-(r)entzat`
    },
    gateway: {
      loading: 'Gateway-ezarpenak kargatzen...',
      unavailableTitle: 'Gateway-ezarpenak ez daude eskuragarri',
      unavailableDesc: 'Masaipuaren IPC zubiak ez ditu gateway-ezarpenak eskura uzten.',
      title: 'Gateway-konexioa',
      envOverride: 'Ingurukoornuko gainescritura',
      intro:
        'OpenAmer Desktop-ek lehenetsiz bere lokal gateway-a abiarazten du. Erabili urruneko gatewaya beste makina batean edo proxy fidatu baten atzean dagoen OpenAmer backend-eko bat kontrolatzeko. Hautatu beheko profila bere urruneko ostalia izateko.',
      appliesTo: 'Aplikatu egiten zaie',
      allProfiles: 'Profilo guztiak',
      defaultConnection: 'Hasierako konexioa profil bakoitzarentzat, zeinak bere gainescritura propioa ez duen.',
      envOverrideTitle: 'Ingurukoornoek mahaipuaren saio hau kontrolatzen dute.',
      envOverrideDesc:
        'Utzi OPENAMER_DESKTOP_REMOTE_URL eta OPENAMER_DESKTOP_REMOTE_TOKEN ezarrita gabe eta erabili beheko ezarpen gordea.',
      modeTitle: 'Konexio modua',
      localTitle: 'Tokiko ateizaina',
      localDesc:
        'Abiarazi OpenAmer backend pribatua localhost-en. Hau da lehenetsia eta lineaz kanpo ere funtzionatzen du.',
      inheritTitle: 'Erabili lehenetsitako ateizaina',
      inheritDesc: 'Kendu profil honen gainescritura eta erabili lehenetsitako konexioa.',
      remoteTitle: 'Urruneko ateizaina',
      remoteDesc: 'Konekta masauneko shell hau urruneko OpenAmer backend batera.',
      remoteAuthHint:
        'Ospatutako ateizainek OAuth edo erabiltzaile-izena eta pasahitza erabiltzen dituzte; erakundean bertan instalatutakoek saio-tokena erabil dezakete.',
      cloudDesc: 'Hasi saioa OpenAmer Cloud-en eta aukeratu zure kontuko agentuetatik — URL-rik itsatsi beharrik ez.',
      cloudSignIn: 'Hasi saioa OpenAmer Cloud-en',
      cloudSignedIn: 'Saioa hasita OpenAmer Cloud-en',
      cloudNeedsSignIn: 'Hasi saioa OpenAmer Cloud-en zure kontuko agentuak aurkitzeko.',
      cloudSignedInDesc: 'Saioa hasita zara. Aukeratu agentu bat behean; saioa automatikoki freskatzen da.',
      cloudAgentsTitle: 'Zure agentuak',
      cloudOrgPickerTitle: 'Aukeratu erakunde bat',
      cloudOrgSelect: 'Hautatu',
      cloudOrgChange: 'Aldatu erakundea',
      cloudLoadingAgents: 'Zure agentuak kargatzen…',
      cloudNoAgents: {
        before: 'Ez da agentzurik aurkitu kontu honetan. Sortu bat',
        linkText: 'OpenAmer portalaren',
        after: ', eta freskatu.'
      },
      cloudRefresh: 'Freskatu',
      cloudConnect: 'Konektatu',
      cloudConnecting: 'Konektatzen…',
      cloudDiscoverFailed: 'Ez da izan posible OpenAmer Cloud-eko agentzuak kargatzea',
      cloudConnectFailed: 'Ezin izan zen hori agentearekin konektatu',
      cloudSignInFailed: 'OpenAmer Cloud-eko saioa hasteak huts egin du',
      cloudSignedOutTitle: 'Saioa itxita OpenAmer Cloud-en',
      cloudSignedOutMessage: 'OpenAmer Cloud-eko saioa ezabatu da.',
      cloudConnectedTitle: 'Konektatuta',
      cloudConnectedPill: 'Konektatuta',
      cloudAgentProvisioning: 'Aprovisionatzen…',
      remoteUrlTitle: 'Remoteko URLa',
      remoteUrlDesc:
        'Remote dashboardaren backendaren oinarrizko URLa. Bideen prefixoak onartzen dira, adibidez /openamer.',
      probing: 'Gateway honek nola autentikatzen duen egiaztatzen…',
      probeError:
        'Gateway honetara oraindik ezin izan da iritsi. Egiaztatu URLa — erantzutean autentikazio-metodoa agertuko da.',
      signedIn: 'Saioa hasita',
      signIn: 'Hasi saioa',
      signOut: 'Saioa itxi',
      authTitle: 'Autentikazioa',
      authSignedInPassword:
        'Gateway honek erabiltzaile-izena eta pasahitza erabiltzen ditu. Saioa hasi duzu; saioa automatikoki berritzen da.',
      authSignedInOauth: 'Gateway honek OAuth erabiltzen du. Saioa hasi duzu; saioa automatikoki berritzen da.',
      authNeedsPassword:
        'Gateway honek erabiltzaile-izena eta pasahitza erabiltzen ditu. Hasi saioa mahai-gune aplikazio honek baimena emateko.',
      tokenTitle: 'Saio-tokena',
      tokenDesc: 'REST eta WebSocket Sarbiderako erabiltzen den saio-tokena. Utzi hutsik gordetako tokena mantentzeko.',
      savedToken: 'gordea',
      pasteSessionToken: 'Itsatsi saio-tokena',
      testRemote: 'Probatu urruneko gatewaya',
      saveForRestart: 'Gorde hurrengo abiarazteko',
      saveAndReconnect: 'Gorde eta berriro konektatu',
      diagnostics: 'Diagnostikoa',
      diagnosticsDesc:
        'Erakutsi desktop.log fitxategi-kudeatzailean — erabilgarri dago gatewaya hasteko hutsik dagoenean.',
      openLogs: 'Ireki loguak',
      incompleteTitle: 'Urruneko gatewaya osatuta ez dago',
      incompleteSignIn: 'Sartu urruneko URL bat eta hasi saioa urruneko modura aldatu aurretik.',
      incompleteToken: 'Sartu urruneko URL bat eta saio-token bat urruneko modura aldatu aurretik.',
      incompleteSignInTest: 'Sartu urruneko URL bat eta hasi saioa probatzeko aurretik.',
      incompleteTokenTest: 'Sartu urruneko URL bat eta saio-token bat probatzeko aurretik.',
      enterUrlFirst: 'Lehenik, sartu urrun URL bat.',
      restartingTitle: 'Atebidearen konexioa berrez hasten',
      savedTitle: 'Atebidearen ezarpenak gordeak',
      restartingMessage:
        'OpenAmer Desktop-ek gordeko ezarpenak erabiliz berrez konektatuko da — shell-a irekita egongo da.',
      savedMessage: 'Gordea hurrengo berrezhasteko.',
      reachableTitle: 'Urrun atebidea eskuragarri',
      signedOutTitle: 'Saioa itxita',
      signedOutMessage: 'Urrun atebidearen saioa garbituta.',
      failedLoad: 'Atebidearen ezarpenak kargatzeak huts egin du',
      signInFailed: 'Saioa hasteak huts egin du',
      signOutFailed: 'Saioa ixteak huts egin du',
      testFailed: 'Urrun atebidearen probak huts egin du',
      applyFailed: 'Atebidearen ezarpenak aplikatu ezin izan ditzute',
      saveFailed: 'Atebidearen ezarpenak gorde ezin izan ditzute',
      sshTitle: 'Konektatu SSH bidez',
      sshDesc:
        'OpenAmer SSH bidez urrun ostalduan abiarazi eta tunel bidez aplikazio honetara bidaltzen da — ez duzu ezer abiarazi edo erakusgarri beharrik. Ostalduarekiko funtzionatzen duen gakoetan oinarritutako SSH saioa behar du.',
      sshTrustHint:
        'Lehenik aurkeztutako ostaldu gakoa fidatzen eta itsasten da; ondorengo aldaketek blokeatu egiten dute.',
      sshHostTitle: 'Ostaldia',
      sshHostDesc: 'user@host, edo ~/.ssh/config fitxategiko Ostaldearen aliasa.',
      sshHostPick: 'Aukeratu ostaldu bat…',
      sshHostPickTitle: 'Ostatua',
      sshHostPickDesc: '`~/.ssh/config`-eko ostatuaren aliasa edo Eskuzkoa, bat idatzeko.',
      sshHostCustom: 'Eskuzkoa (sartu eskuz)…',
      sshUserTitle: 'Erabiltzailea',
      sshUserDesc: 'Hutsik = `~/.ssh/config` edo uneko erabiltzailea.',
      sshUserPlaceholder: '`~/.ssh/config`-tik',
      sshPortTitle: 'Portua',
      sshPortDesc: 'Hutsik = 22 edo `~/.ssh/config`-ko portua.',
      sshKeyTitle: 'Identitate-fitxategia',
      sshKeyDesc: 'Gako pribatuaren ibilbidea. Hutsik = ssh-agent edo `~/.ssh/config`.',
      sshOpenAmerPathTitle: 'OpenAmer ibilbidea (aukerakoa)',
      sshOpenAmerPathDesc: 'Urruneko openamer binaryaren ibilbide osoa. Hutsik = automatikoki detektatu.',
      sshOpenAmerPathPlaceholder: 'automatikoki detektatu',
      sshTestConnection: 'Probatu SSH',
      sshConnect: 'Konektatu',
      sshButtonsHint: 'Gordetzeak hurrengo abiarazpenean aplikatzen dira. Konektatzeak orain berriro konektatzen du.',
      sshIncompleteHost: 'Sartu SSH ostatua konektatu aurretik.',
      sshErrUnreachable: 'Ezin izan da ostatura SSH bidez iritsi. Egiaztatu ostatua, portua eta zure sarea.',
      sshErrAuth:
        'SSH autentikazioak huts egin du. Kargatu zure gakoa ssh-agent-ean (ssh-add) edo ezarri IdentityFile bat `~/.ssh/config`-en — OpenAmer-ek ssh modu ez-interaktiboan exekutatzen du.',
      sshErrHostKey:
        'Ostatuaren gakoa aldatu da azken konexioaren ondoren. Egiaztatu hori espero zitekeela, ondoren exekutatu ssh-keygen -R <host> eta konektatu berriro.',
      sshErrNotInstalled:
        'OpenAmer ez dago instalatuta urruneko ostalarian. Instalatu han edo ezarri OpenAmerren bidea (`curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh`).',
      sshErrPlatform:
        'Ezagutzen ez den urruneko plataforma. OpenAmer Desktop SSH moduak Linux, macOS eta Windows urruneko ostalariak onartzen ditu.',
      sshErrTimeout: 'SSH konexioaren denbora amaitu da. Ostalaria iritzezina edo loan egon daiteke.',
      sshErrUpdateRequired: 'Eguneratu OpenAmer urruneko ostalarian Desktop SSH bidez konektatu aurretik.',
      sshErrUnknown: 'SSH konexioa huts egin du.',
      profileConnection: profile =>
        `Konexioa “${profile}” profil aktiboa denean bakarrik erabiltzen da. Aukeratu 'Use default gateway' override-a kentzeko.`,
      cloudTitle: 'OpenAmer hodeia',
      cloudSignInTitle: 'OpenAmer hodeia',
      cloudOrgRole: role => `Rola: ${role}`,
      cloudConnectedTo: name => `Konektatuta ${name}-(r)ekin.`,
      cloudStatusLabel: status => `Egoera: ${status}`,
      signInWith: provider => `Sartu ${provider}-(r)ekin`,
      authNeedsOauth: provider =>
        `Gateway honek OAuth erabiltzen du. Sartu ${provider}-(r)ekin aplikazio desktop hau baimendatzeko.`,
      existingToken: value => `Token existentea ${value}`,
      connectedTo: (baseUrl, version) => `Konektatuta ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Irizgarria: ${host} (${platform}) — OpenAmer aurkituta`
    },
    mcp: {
      reloadFailed: 'MCP berrkargatzea huts egin du',
      savedTitle: 'MCP zerbitzorea gorde da',
      newServer: 'Zerbitzore berria',
      reload: 'MCP berrkargatu',
      reloading: 'Berrkargatzen...',
      emptyTitle: 'MCP zerbitzorerik ez dago',
      emptyDesc: 'Gehitu stdio edo HTTP zerbitzorea MCP tresnak eskaltzeko.',
      disabled: 'desaktibatuta',
      editServer: 'Editatu zerbitzorea',
      name: 'Izena',
      serverJson: 'Zerbitzorearen JSON-a',
      remove: 'Kendu',
      saveServer: 'Gorde zerbitzorea',
      test: 'Probatu konexioa',
      testing: 'Probatzen...',
      testFailed: 'Konexioak huts egin du',
      tabServers: 'Zerbitzoreak',
      tabCatalog: 'Katalogoa',
      catalogLoading: 'MCP katalogoa kargatzen...',
      catalogLoadFailed: 'MCP katalogoa kargatzeak huts egin du',
      loading: 'MCP zerbitzariak kargatzen...',
      failedLoad: 'MCP konfigurazioa ez da kargatu',
      nameRequiredTitle: 'Izena behar da',
      nameRequiredMessage: 'MCP zerbitzari honi eman konfigurazio gakoa.',
      objectRequired: 'Zerbitzariaren konfigurazioa JSON objektu bat izan behar da',
      invalidJson: 'MCP JSON baliogabea',
      saveFailed: 'Gordetzea huts egin du',
      removeFailed: 'Kentzea huts egin du',
      gatewayUnavailableTitle: 'Ate-irugilea ez dago eskuragarri',
      gatewayUnavailableMessage: 'Ate-irugilea berriro konektatu MCPa berriro kargatu aurretik.',
      reloadedTitle: 'MCP tresnak berriro kargatu dira',
      reloadedMessage: 'Tresna-eskema berriak txanda berrietarako aplikatzen dira.',
      catalogEmpty: 'Ez da katalogoko sarririk eskuragarri.',
      catalogInstalled: 'Instalatuta',
      catalogEnabled: 'Gaituta',
      catalogNeedsInstall: 'Eraikitzea behar du',
      catalogInstall: 'Instalatu',
      catalogInstalling: 'Instalatzen...',
      catalogEnvRequired: 'Instalatu aurretik, bete beharrezko balioak.',
      statusConnecting: 'Konektatzen…',
      statusNeedsAuth: 'Autentikazioa behar du',
      statusError: 'Errorea',
      statusOff: 'Desaktibatuta',
      allServers: 'Zerbitzari guztiak',
      authenticatedTitle: 'Autentikatuta',
      waitingForBrowser: 'Browserra zain…',
      authenticate: 'Autentikatu',
      unsavedConnect: 'Gorde gabe — konektatzeko, gorde mcp.json.',
      noOutput: 'Oraindik ez da irteirik.',
      savedMessage: name => `${name} MCP birkargatu ondoren aplikatuko da.`,
      testOk: count => `Konektatuta — ${count} tresna${count === 1 ? '' : 's'} erabilgarri`,
      enableServer: name => `Aktibatu ${name}`,
      disableServer: name => `Desaktibatu ${name}`,
      serverEnabled: name => `${name} gaituta — saio berrietan aplikatuko da.`,
      serverDisabled: name => `${name} desgaituta — saio berriei aplikatzen zaie.`,
      toggleFailed: name => `Fallatu egin du ${name} aldatzea`,
      catalogInstallStarted: name => `Instalatzen ${name}... saio berriei aplikatuko zaizkio amaitu ethane.`,
      catalogInstallFailed: name => `Fallatu egin du ${name} instalatzea`,
      catalogEnvPrompt: name => `${name} erabiltzeko kredentzialak behar dira`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} gaituta`,
      authenticatedMessage: (server, count) => `${server}: ${count} tresna`,
      enableTool: tool => `Aktibatu ${tool}`,
      disableTool: tool => `Desaktibatu ${tool}`
    },
    keys: {
      loading: 'API gakoak eta kredentzialak kargatzen...',
      failedLoad: 'API gakoak ez dira kargatu',
      empty: 'Kategoria honetan oraindik ezer ez dago konfiguratuta.'
    },
    model: {
      loading: 'Modeluaren konfigurazioa kargatzen...',
      appliesDesc:
        'Sessione berriei aplikatzen zaie. Aktibo dagoen txataren modeloa berehala aldatzeko, erabili mezua idatzeko eremuko modelua hautatzailea.',
      provider: 'Hornitzailea',
      model: 'Modelua',
      applying: 'Aplikatzen...',
      defaultsLabel: 'Lehenetsiak',
      reasoning: 'Arrazamendua',
      reasoningOff: 'Desaktibatuta',
      defaultsFailed: 'Modeluaren lehenetsiak ezin izan dira gorde',
      auxiliaryTitle: 'Modelu laguntzaileak',
      resetAllToMain: 'Berrezarri guztiak nagusiari',
      auxiliaryDesc:
        'Laguntza-zereak nagusiko modeluan exekutatzen dira lehenetsiz. Zere bati modelu dedikatu bat esleitzeko, lehenetsia gainidatuko duzu.',
      setToMain: 'Eman nagusiko modeluari',
      change: 'Aldatu',
      autoUseMain: 'auto · erabili nagusiko modelua',
      providerDefault: '(hornitzailearen lehenetsia)',
      fallbackAdd: 'Gehitu ordezkoa',
      fallbackEmpty: 'Ordezko modelurik ez dago — lehenetsiko modelua erabiliko da hutsik egiten badu.',
      notInCatalog: 'ez dago hornitzailearen modeloen zerrendan — deiek modelu laguntzaile batean erora dezakete.',
      tasks: {
        vision: {
          label: 'Ikusmena',
          hint: 'Irudien azterketa'
        },
        web_extract: {
          label: 'Webetik ateratzea',
          hint: 'Orrialaren laburpena'
        },
        compression: {
          label: 'Konpresioa',
          hint: 'Kontekstuaren txikenketa'
        },
        skills_hub: {
          label: 'Eskumen zentruma',
          hint: 'Eskumen bilaketa'
        },
        approval: {
          label: 'Onarpena',
          hint: 'Autoonarpen adimutsu'
        },
        mcp: {
          hint: 'MCP tresnen bideratzea',
          label: 'MCP'
        },
        title_generation: {
          label: 'Izenburuaren generazioa',
          hint: 'Saioen izenburua'
        },
        curator: {
          label: 'Kuratora',
          hint: 'Eskumen erabileraren berrikuspena'
        }
      },
      moaDesc:
        'Konfiguratu izeneko aurredefinituak, Mixture of Agents hornitzailearen erabiltzaile gisa agertzen direnak. Agregatzailea da eragiten duen modeloa - tresna-looparen urrats guztiak exekutatzen ditu eta exekuzioaren kostuaren gehiengoa bere hornitzaileari fakturatzen zaio.',
      staleAux: (count, names, provider) =>
        `${count} laguntza-zeregina${count === 1 ? '' : 's'} (${names}) oraindik ${provider}n exekutatzen da, ez zure modelo nagusian.`,
      otherProviders: 'beste hornitzaileak',
      setDefault: 'Ezarri lehenetsia',
      addPreset: 'Gehitu aurredefinitua',
      addReference: 'Gehitu erreferentzia modeloa',
      aggregator: 'Agregatzailea'
    },
    providers: {
      connectAccount: 'Konektatu kontu bat',
      haveApiKey: 'Zer baduzu API giltza?',
      intro:
        'Hasi saioa harpidapenarekin — API giltzarik kopiatu beharrik gabe. OpenAmer-ek browserreko saio-hasierako prozesua zuzenean aplikazio honen barruan egiten dizu.',
      connected: 'Konektatuta',
      collapse: 'Txikendu',
      connectAnother: 'Konektatu beste hornitzaile bat',
      otherProviders: 'Beste hornitzaileak',
      disconnect: 'Deskonektatu',
      disconnectInTerminal: 'Deskonektatu (kentze-agindua terminalean exekutatzen du)',
      removedTitle: 'Kontua kenduta',
      noProviderKeys: 'Ez da hornitzaileen API gakorik erabilgarri.',
      searchKeys: 'Hornitzaileak bilatu…',
      noKeysMatch: 'Ez da bilaketarekin bat datorren hornitzailerik.',
      localEndpoint: {
        title: 'Tokiko / pertsonalizatako amaiera-puntua',
        description:
          'Eman OpenAmer-era edozein OpenAI-rekin bateragarri amaiera-punturi (Zyphra, vLLM, llama.cpp, Ollama, etab.).'
      },
      loading: 'Hornitzaileak kargatzen...',
      removeConfirm: provider => `${provider} kendu?`,
      removeExternalGeneric: provider => `${provider} bere CLI bidez kudeatzen da — kendu bertan.`,
      removeKeyManaged: provider => `${provider} API gako baten bidez konfiguratuta dago. Kendu API gakoetatik.`,
      removeTerminalConfirm: (provider, command) =>
        `Deskonektatu ${provider}? Honek "${command}" korritzen du terminalean kredentzialak garbitzeko.`,
      removeTerminalRunning: provider => `Korritzen ${provider} disconnect terminalean…`,
      removedMessage: provider => `${provider} kendu da.`,
      failedRemove: provider => `Ezin izan da ${provider} kendu`
    },
    sessions: {
      loading: 'Artxibatutako saioak kargatzen…',
      archivedTitle: 'Artxibatutako saioak',
      emptyArchivedTitle: 'Ez dago artxibatutako ezerik',
      emptyArchivedDesc: 'Artxibatu txat bat hemen ezkutatzeko.',
      unarchive: 'Desartxibatu',
      deletePermanently: 'Behin betirako ezabatu',
      restored: 'Berrezenduta',
      autoArchiveTitle: 'Artxibatu automatikoki zahartutako txatak',
      autoArchiveDesc:
        'Denbora asko eragitzeko ez duzun txatak automatikoki artxibatzen ditu. Txat fokatuek ez dira inoiz artxibatzen, eta ez da ezer ezabatzen — artxibatutako txatak hemara baina mugitzen dira.',
      autoArchiveDaysLabel: 'Artxibatu ondoren',
      autoArchiveDaysUnit: 'inaktibitateko egunetan',
      autoArchiveFailed: 'Auto-arkibatzea eguneratu ezin izan da',
      defaultDirTitle: 'Proiektu direktorio lehenetsia',
      defaultDirDesc:
        'Saio berriak karpet honetan hasten dira, beste bat aukeratzen baduzu. Ezarri gabe utzi zure direktorio nagusia erabiltzeko.',
      change: 'Aldatu',
      choose: 'Aukeratu',
      clear: 'Garbitu',
      notSet: 'Ezarrita ez',
      failedLoad: 'Arkitatutako saioak kargatu ezin izan ditu',
      unarchiveFailed: 'Desarkibatzeak huts egin du',
      deleteFailed: 'Ezabatzeak huts egin du',
      updateDirFailed: 'Direktorio lehenetsia eguneratu ezin izan da',
      clearDirFailed: 'Direktorio lehenetsia garbitu ezin izan da',
      archivedIntro:
        'Arkibatutako txat-ak sidebar-etik ezkutatzen dira baina mezu guztiak gordetzen dituzte. Ctrl/⌘-klik egin sidebar-eko txat batean arkibatzeko.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Permanentean ezabatu "${title}"? Ezin da honi bide atzera egin.`,
      defaultDirUpdated:
        'Proiekturen direktorio lehenetsua eguneratua — hasi txat berri bat (Ctrl/⌘+N) efektua izateko',
      defaultsTo: label => `Lehenetsua ${label}.`
    },
    toolsets: {
      loadingConfig: 'Konfiguratzailea kargatzen',
      savedTitle: 'Kredentziala gorde da',
      removedTitle: 'Kredentziala kendu da',
      set: 'Ezarri',
      notSet: 'Ezarrita ez',
      selectedTitle: 'Hornitzailea hautatu da',
      failedLoad: 'Tresnaren konfigurazioa kargatu ezin izan da',
      noProviderOptions:
        'Tresneria honek hornitzaile aukerarik ez du — aktibatu eta zuneko konfigurazioarekin funtzionatuko du.',
      noProviders: 'Une honetan tresneria honentzat hornitzailerik ez dago.',
      ready: 'Prest',
      needsSignIn: 'Saioa behar du',
      needsSetup: 'Konfigurazioa behar du',
      openamerIncluded: 'OpenAmer harpidetzarekin batera dago — aktibatzeko, saioa hasi OpenAmer Portal-en.',
      openamerAuthNeededTitle: 'OpenAmer Portal-en saioa hasi',
      openamerAuthSignIn: 'Saioa hasi',
      openamerAuthDoneTitle: 'OpenAmer Portal konektatuta',
      openamerAuthDoneMessage: 'Zure harpidetzaren atzeko zerbitzuak aktibo daude orain.',
      openamerAuthFailed: 'OpenAmer Portal-eko saioa ez da osatu',
      noApiKeyRequired: 'API gakoa ez da beharrezkoa.',
      postSetupInstalledHint: 'Instalatu da. Zerbaio gaizki badago, berriro exekutatu konfigurazioa.',
      postSetupRun: 'Konfigurazioa exekutatu',
      postSetupRerun: 'Konfigurazioa berriro exekutatu',
      postSetupInstalled: 'Instalatu',
      postSetupRunning: 'Instalatzen…',
      postSetupStarting: 'Hasiten…',
      postSetupCompleteTitle: 'Konfigurazioa osatuta',
      postSetupErrorTitle: 'Konfigurazioa erroreekin amaitu da',
      webCapabilityUnset: 'ezarri gabe',
      webUseForSearch: 'Erabili bilaketarako',
      webUseForExtract: 'Erabili erauzketarako',
      webUsedForSearch: 'Bilaketaren backend-a',
      webUsedForExtract: 'Erauzketaren backend-a',
      loadingModels: 'Model-katalogoa kargatzen...',
      modelSectionTitle: 'Modelua',
      modelInUse: 'Erabilera',
      modelDefault: 'lehenetsia',
      modelInactiveHint: 'Hautatu lehenik backend hau bere modelua aldatzeko.',
      modelSelectedTitle: 'Modelua hautatuta',
      terminalBackend: {
        sectionTitle: 'Exekuziorako backend-a',
        loading: 'Exekuzio-backendak egiaztatzen…',
        failedLoad: 'Terminal-backendak ezin izan dira kargatu',
        ready: 'Prest',
        needsSetup: 'Konfigurazioa behar du',
        unavailable: 'Erabilgarria ez',
        inUse: 'Erabilera',
        selectedTitle: 'Backend-a hautatuta',
        needsSetupHint: 'Backend hau orain hautatu dezakezu — konfigurazioa osatu arte, komandoak huts egingo dituzte.',
        selectedMessage: backend =>
          `Terminaleko komandoak ${backend} bidez exekutatzen dira orain. Saio berriei aplikatzen zaie.`,
        failedSelect: backend => `Ezin izan da ${backend} hautatu`
      },
      savedMessage: key => `${key} eguneratu da.`,
      removedMessage: key => `${key} kendu da.`,
      failedSave: key => `Fallatu egin du ${key} gordestea`,
      failedRemove: key => `Fallatu egin du ${key} kentzea`,
      failedReveal: key => `Fallatu egin du ${key} agertzea`,
      removeConfirm: key => `Kendu ${key} .env-tik?`,
      selectedMessage: provider => `${provider} aktibo dago orain.`,
      failedSelect: provider => `Fallatu egin du ${provider} hautatzea`,
      openamerAuthNeededMessage: provider =>
        `${provider} gordeta dago, baina ez da aktibatuko OpenAmer atarian saioa hasi arte.`,
      postSetupHint: step =>
        `Backend honek instalazio bakarra behar du (${step}). Makina honetan korrika jartzen da — minutu batzuk hartu ditzake.`,
      postSetupCompleteMessage: step => `${step} instalatuta.`,
      postSetupErrorMessage: step => `Begiratu ${step} erregistroa.`,
      postSetupFailed: step => `Ezin izan da ${step} konfigurazioa exekutatu`,
      webSearchActive: backend => `Bilatu: ${backend}`,
      webExtractActive: backend => `Erauzi: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} orain webeko ${capability} kudeatzen du.`,
      failedSelectCapability: provider => `Ezin izan da ${provider} ezarri`,
      modelCount: count => `${count} eredua${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} saio berriei aplikatzen zaie.`,
      failedSelectModel: model => `Ezin izan da ${model} hautatu`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Endpoint pertsonalizatuak',
      delete: 'Ezabatu endpoint-a',
      emptyTitle: 'Ez dago endpoint pertsonalizaturik',
      emptyDesc: 'Gehitu OpenAI-rekin bateragarria den endpoint bat behean.',
      providerId: 'Hornitzailearen IDa',
      endpointUrl: 'Endpoint URLa',
      defaultModel: 'Modelo lehenetsia',
      apiKey: 'API gakoa',
      useForNewChats: 'Erabili txat berrietarako',
      discover: 'Aurkitu modeloak',
      newEndpoint: 'Amaiera-puntu berria'
    },
    computerUse: {
      checking: 'Ordenagailuaren erabileraren egoera egiaztatzen…',
      installHint: 'Instalatu beheko cua-driver backend-a makin hau gidatzeko.',
      screenRecording: 'Pantaila-grabaketa',
      driverHealth: 'Driverraren osasuna',
      ready: 'Ordenagailuaren erabilera prest dago. Eskatu agenteari aplikazio bat grabatzeko eta klik egiteko.'
    },
    uninstall: {
      dangerZone: 'Arrisku-eremua',
      confirm: 'Berretsi desinstalazioa',
      action: 'Desinstalatu OpenAmer',
      guiTitle: 'Desinstalatu Txat GUIa soilik',
      guiDesc:
        'Kendu mahaigaineko aplikazio hau. OpenAmer agentea, zure konfigurazioa eta txatak mantendu egiten dira.',
      guiConsequence: 'mahaigaineko Txat GUIa (aplikazio hau eta bere datuak)',
      liteTitle: 'Desinstalatu GUIa + agentea, mantendu nire datuak',
      liteDesc:
        'Kendu aplikazioa eta OpenAmer agentea, baina mantendu konfigurazioa, txatak eta sekretuak etorkizunean berriro instalatzeko.',
      liteConsequence: 'Txat GUIa eta OpenAmer agentea (konfigurazioa, txatak eta sekretuak mantendu egiten dira)',
      fullTitle: 'Desinstalatu dena',
      fullDesc:
        'Kendu aplikazioa, agentea eta erabiltzailearen datu guztiak - konfigurazioa, txatak, programatutako lanak, sekretuak, erregistroak.',
      fullConsequence: 'DENA - Txat GUIa, OpenAmer agentea eta zure konfigurazio, txat, sekretu eta erregistro guztiak'
    },
    billingUi: {
      threshold: 'Atalasea',
      thresholdAria: 'Berriz betetze automatikoaren atalasea',
      reloadTo: 'Bete honaino',
      reloadToAria: 'Berriz betetze automatikoaren helburu-kopurua',
      turnOffQuestion: 'Desaktibatu berriz betetze automatikoa?',
      turnOff: 'Desaktibatu',
      disable: 'Desgaitu',
      openVerification: 'Ireki egiaztapen-orria',
      dismiss: 'Baztertu',
      waiting: 'Egiaztapen-esteka zain…',
      verifyToContinue: 'Egiaztatu jarraitzeko',
      openPortal: 'Ireki ataria',
      currentPlan: 'Uneko plana',
      scheduled: 'Programatuta',
      downgrade: 'Maila jaitsi',
      backToBilling: 'Itzuli fakturaziora',
      plans: 'Planak',
      noPlans: 'Ez dago planik aldatzeko une honetan.',
      tryAgain: 'Saiatu berriro'
    },
    memoryProvider: {
      loadFailed: error => `Memoria-hornitzailearen ezarpenak ezin izan dira kargatu: ${error}`,
      retry: 'Saiatu berriro',
      loading: 'Memoria-hornitzailearen ezarpenak kargatzen...',
      settingsTitle: label => `${label} ezarpenak`,
      pillSet: label => `${label} ezarrita`,
      pillUnset: label => `${label} ez dago ezarrita`,
      fullConfig: 'Konfigurazio osoa…'
    }
  },
  skills: {
    tabSkills: 'Gaitasunak',
    tabToolsets: 'Tresnak',
    tabHub: 'Arakatu hub-a',
    all: 'Denak',
    searchSkills: 'Bilatu gaitasunak...',
    searchToolsets: 'Bilatu tresnak...',
    refresh: 'Freskatu gaitasunak',
    refreshing: 'Gaitasunak freskatzen',
    loading: 'F|gauntzuneak kargatzen...',
    noSkillsTitle: 'Gaitasunik aurkitu ez da',
    noSkillsDesc: 'Saiatu zabalagoa edo beste kategoria bat.',
    noToolsetsTitle: 'Tresna multzorik aurkitu ez da',
    noToolsetsDesc: 'Saiatu bilaketa zabalagoa.',
    noDescription: 'Deskribapenorik gabe.',
    configured: 'Konfiguratuta',
    needsKeys: 'Gakoak behar ditu',
    visionModelHint:
      'Ikusmenak laguntzailearen modeloaren konfigurazioa erabiltzen du — irudiak ahal izan dezaketen modeloa han hautatzen da, ez hemen hornitzailearen arabera.',
    visionModelLink: 'Hautatu ikusmenaren modeloa Ezarpenak → Modeluak atalean',
    skillsLoadFailed: 'Gaitasunak kargatzeak huts egin du',
    toolsetsRefreshFailed: 'Ezin izan da tresna multzoak berritu.',
    skillEnabled: 'Trekin gaituta',
    skillDisabled: 'Trekin gaitasun gabe',
    toolsetEnabled: 'Tresna multzoa gaituta',
    toolsetDisabled: 'Tresna multzoa gaitasun gabe',
    sortMostUsed: 'Gehien erabilita',
    sortMostUsedDesc: '↓ Gehien erabilita',
    sortLeastUsedAsc: '↑ Gutxien erabilita',
    enableAll: 'Gaitu guztiak',
    disableAll: 'Desgaitu guztiak',
    disableUnused: 'Desgaitu erabiliko ez direnak',
    bulkNoChange: 'Ez dago aldatzeko.',
    provenance: {
      agent: 'Ikasita',
      bundled: 'Integratuta',
      hub: 'Gunea'
    },
    changesApplyNewSessions: 'Aldaketak saio berriei aplikatzen zaizkie.',
    skillUpdated: 'Trekinua eguneratuta',
    edit: 'Editatu',
    archive: 'Artxibatu',
    skillArchivedTitle: 'Gaitasuna artxibatuta',
    skillArchivedMessage: 'Gaitasuna berrezargarri daiteke openamer curator restore bidez.',
    hub: {
      searchPlaceholder: 'Bilatu gaitasunaren hub-a',
      search: 'Bilatu',
      searching: 'Bilatzen...',
      connectingHubs: 'Gaitasun hub-ekin konektatzen...',
      connectedHubs: 'Konektatutako hub-ak:',
      featured: 'Nabarmendu gaitasunak',
      landingHint:
        'Bilatu hub-ean instalagarri dauden gaitasunak indexe ofizialean, GitHub-en eta komunitatearen iturrietan ikusteko.',
      noResults: 'Ez da gaitasun bat aurkitu hub-ean.',
      installed: 'Instalatuta',
      install: 'Instalatu',
      installing: 'Instalatzen...',
      uninstall: 'Desinstalatu',
      uninstalling: 'Desinstalatzen...',
      updateAll: 'Eguneratu instalazioia',
      updating: 'Eguneratzen...',
      preview: 'Aurreikusi',
      scan: 'Eskaneatu',
      scanning: 'Eskaneatzen...',
      close: 'Itxi',
      files: 'Fitxategiak',
      noReadme: 'Trebetasun honek ez du SKILL.md aurreikustenik.',
      trust: {
        builtin: 'Integratua',
        trusted: 'Fidatuta',
        community: 'Komunitatea'
      },
      verdictSafe: 'Segurra',
      verdictCaution: 'Kontu',
      verdictDangerous: 'Arriskutsu',
      policyAllow: 'Instalazioa onartuta',
      policyAsk: 'Berrikusi instalatu aurretik',
      policyBlock: 'Instalazioa politikaagatik blokeatuta',
      noFindings: 'Ez da segurtasun aurkikuntzarik.',
      updateStarted: 'Instalatutako trebetasunak eguneratzen...',
      actionFailed: 'Trebetasunaren ekzioak huts egin du',
      actionLog: 'Ekzioen erregistroa',
      loadFailed: 'Trebe-hubaren kargak huts egin du',
      previewFailed: 'Trebetasunaren aurreikusiak huts egin du',
      scanFailed: 'Segurtasun eskaneak huts egin du',
      searchFailed: 'Trebe-hubaren bilaketak huts egin du',
      resultCount: (count, ms) => `${count} emaitza${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Denbora-muga gainditu da: ${sources}`,
      findings: count => `${count} aurkikuntza${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} instalatzen...`,
      uninstallStarted: name => `${name} desinstalatzen...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} tresna-multzo gaituta`,
    configureToolset: label => `Konfiguratu ${label}`,
    toggleToolset: label => `Gaitu/desgaitu ${label} tresna-multzoa`,
    appliesToNewSessions: name => `${name} saio berriei aplikatzen zaie.`,
    failedToUpdate: name => `Ezin izan da ${name} eguneratu`,
    sortAlpha: 'A–Z',
    bulkUpdated: count => `${count} ${count === 1 ? 'item' : 'items'} eguneratu da saio berrietarako.`,
    usageCount: count => `${count}× erabilita`,
    emptyNoneFound: noun => `Ez da ${noun} aurkitu`,
    emptyNothingMatches: query => `Ez dago “${query}” bilaketarekin bat datorrenik.`,
    emptyNoneAvailable: noun => `Oraindik ez dago ${noun} erabilgarri.`,
    tabPlugins: 'Pluginak',
    searchPlugins: 'Bilatu pluginak...',
    pluginsCount: n => `${n} plugin`,
    pluginsEmptyTitle: 'Pluginik ez da aurkitu',
    pluginsEmptyDesc: 'Instalatu bat goiko Git biltegitik — agenteen pluginak inaktibo egongo dira gaituta egon arte.',
    pluginsNoMatch: 'Pluginik ez dator bilaketa honetara',
    pluginsLoadFailed: 'Ezin izan da pluginak kargatu',
    pluginsInstall: 'Instalatu',
    pluginsInstallOk: name => `Plugin "${name}" instalatuta`,
    pluginsInstallFailed: 'Instalazioak huts egin du',
    pluginsInstallPlaceholder: 'jabea/errepoa edo https://github.com/jabea/errepoa',
    pluginsRescan: 'Berriro eskaneatu',
    pluginsRescanFailed: 'Berriro eskaneatzeak huts egin du',
    pluginsStatusDisabled: 'desgaituta',
    pluginsStatusEnabled: 'gaituta',
    pluginsSearchFailed: 'GitHub bilaketa huts egin du',
    pluginsDiscoverAction: query => `Bilatu GitHub-en "${query}"`,
    pluginsDiscoverResults: (n, query) => `openamer-plugin etiketa duten ${n} biltegi "${query}" bilaketarako`,
    pluginsDiscoverEmpty: query =>
      `Ez dago ezer GitHub-en "${query}" - bilaketak soilik openamer-plugin gai duen biltegiak aurkitzen ditu, eta autentifikatu gabeko GitHub bilaketa mugatua da. Instalatu jabea/errepoa zehatza goikoan.`,
    pluginsStatusInactive: 'inaktibo',
    pluginsToggleFailed: 'Ezin izan da pluginaren egoera aldatu'
  },
  starmap: {
    title: 'Memoria-grafoa',
    close: 'Itxi memoria-grafoa',
    refresh: 'Freskatu',
    memory: 'Memoria',
    filterAll: 'Denak',
    filterUsed: 'Erabilita',
    filterLearned: 'Ikasita',
    viewGraph: 'Grafikoa',
    loadFailed: 'Ezin izan da memoria-grafoa kargatu',
    loading: 'Kargatzen…',
    emptyTitle: 'Oraindik ez da ezer ikasita',
    emptyDesc: 'OpenAmer zure lanarako gaitasunak eta memoriak sortzen dituzun heine, hemen agertuko dira.',
    share: 'Mapan partekatu',
    shareHint:
      'Kopiatu kode hau mapa partekatzeko, edo itsasi bat kargatzeko. kodeak baino ez du barne hartzen, ez zure memoria edo gaitasun testua.',
    shareTitle: 'Mapatu / esportatu',
    sharePlaceholder: 'Itsasi maparen kodea…',
    copy: 'Kopiatu maparen kodea',
    copied: 'Kopiatuta!',
    importMap: 'Mapatu',
    importBtn: 'Kargatu',
    importEmpty: 'Itsasi kode bat itsasi mapea kargatzeko.',
    importedBadge: 'importatutako mapa',
    resetToMine: 'Nire mapara itzuli',
    subtitle: (nodes, clusters) => `${nodes} trebetasun ${clusters} kategoriatan`,
    importSuccess: nodes => `Mapa bat kargatu da ${nodes} ${nodes === 1 ? 'node' : 'nodes'} erabiliz.`
  },
  agents: {
    close: 'Agenteak itxi',
    title: 'Zuhaitza sortu',
    subtitle: 'Une honetako azp-agenteen jarduera zuzenean.',
    emptyTitle: 'Azp-agente zuzenik ez dago',
    emptyDesc: 'Turnu batek lana delegatzen duenean, haurren agenteak hemen ematen dituzte beren aurrerapena.',
    running: 'Lanean',
    failed: 'Huts egin du',
    done: 'Amatuta',
    streaming: 'Zuzentzean',
    files: 'Fitxategiak',
    ageNow: 'orain',
    moreFiles: count => `+${count} fitxategi gehiago`,
    delegation: index => `${index} eskuordetzea`,
    workers: count => `${count} langile`,
    workersActive: count => `${count} aktibo`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktibo`,
    failedCount: count => `${count} huts eginda`,
    toolsCount: count => `${count} tresna`,
    filesCount: count => `${count} fitxategi`,
    updatedAgo: age => `${age} eguneratua`,
    ageSeconds: seconds => `duela ${seconds} s`,
    ageMinutes: minutes => `duela ${minutes} min`,
    ageHours: hours => `duela ${hours} h`,
    ageDays: days => `duela ${days} egun`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} s`,
    tokens: value => `${value} token`
  },
  commandCenter: {
    close: 'Agindu-zentroa itxi',
    paletteTitle: 'Agindu-paleta',
    back: 'Atzera',
    searchPlaceholder: 'Bilatu saioak, ikuspegiak eta ekintzak',
    goTo: 'Joan hona',
    goToSession: 'Sailora joan',
    branches: 'Adarrak',
    commands: 'Komandoak',
    commandCenter: 'Komando-zentroa',
    appearance: 'Itxura',
    settings: 'Ezarpenak',
    changeTheme: 'Aldatu gaia',
    changeColorMode: 'Aldatu kolore-modua…',
    pets: {
      title: 'Maskolak',
      placeholder: 'Bilatu maskolak…',
      loading: 'Petdex galeria kargatzen…',
      error: 'Ezin izan da Petdex galeriara iritsi.',
      staleBackend: 'Berrabikatu OpenAmer maskolak erabilzeko — atzeko zerbitzua ezaugarri honen aurretikkoa da.',
      empty: 'Ez da bat datorren maskolorik.',
      turnOff: 'Itzali',
      turnOn: 'Piztu',
      installed: 'Instalatuta',
      generatedTag: 'Sortuta',
      adoptFailed: 'Ezin izan da maskol hori adoptatu.',
      toggleFailed: 'Ezin izan da maskola txandakatu.',
      noneAvailable: 'Ez dago maskolik eskuragarri — aukeratu bat instalatzeko hemengo behean.'
    },
    generatePet: {
      title: 'Sortu petsia',
      placeholder: 'Deskribatu petsia sortzeko…',
      promptHint: 'Idatzi deskribapena, ondoren sakatu Enter lauk itxura zirriborratzeko.',
      readyHint: 'Sakatu Enter zure deskribapenetik lauk itxura zirriborratzeko.',
      generate: 'Generatu',
      generating: 'Generatzen…',
      retry: 'Saiatu berriro',
      hatch: 'Txioa',
      spawning: 'Agertzen…',
      hatching: 'Zure petsia txioatzen…',
      hatchingSub: 'Bizitza ematen…',
      hatched: 'Txioatu da!',
      hatchComposing: 'Piezatzen…',
      hatchSaving: 'Ia prest…',
      namePlaceholder: 'Izendatu zure petsia',
      staleBackend: 'Eguneratu OpenAmer petsiak sortzeko.',
      backgroundHint: 'Hau itxi dezakezu — OpenAmer jakinaraziko dizu amaitzean.',
      slowProviderHint: 'Hau minutu asko iraun dezake',
      remix: 'Berriremixa',
      remixConfirmTitle: 'Itxura hau berriremixatu?',
      remixConfirmBody:
        'Honek ziberuko idatzi-zerrenda berri bat sortzen du, honen abiapuntuan oinarrituta. Baliteka minutu batzuk iraun ditza.',
      genericError: 'Generazioa huts egin du — berriro saiatu edo iradokizun bat hautatu.',
      referenceImageTooLarge: 'Erreferentziaren irudia handiegia da. Erabili 16 MB baino txikiagoa.',
      referenceImageInvalid:
        'Erreferentziaren irudia ezin izan da irakurri. Saiatu PNG, JPG, WebP edo GIF formatuarekin.',
      adopt: 'Adopta',
      startOver: 'Berriro hasi',
      hatchRow: (_state, done, total) => `${done}/${total} fotogramaren zirriborroa egiten…`
    },
    installTheme: {
      title: 'Gaia instalatu…',
      pageTitle: 'Gaia instalatu',
      placeholder: 'Bilatu VS Code Marketplace...',
      loading: 'Marketplace-a bilatzen...',
      error: 'Marketplace-a ezin izan da eskuratzea.',
      empty: 'Ez dago bat datorren gaiarik.',
      install: 'Instalatu',
      installing: 'Instalatzen...',
      installed: 'Instalatuta',
      installs: count => `${count} instalazio`
    },
    settingsFields: 'Ezarpenen eremuak',
    mcpServers: 'MCP zerbitzariak',
    archivedChats: 'Artxibatutako txatak',
    sections: {
      maintenance: 'Mantentzea',
      sessions: 'Saioak',
      system: 'Sistema',
      usage: 'Erabilera'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostika, segurtasun kopias, kuratore eta memoria datuak',
      sessions: 'Saioak bilatu eta kudeatu',
      system: 'Egoera, erregistroak eta sistemaren ekintzak',
      usage: 'Tokenen, kostuen eta gaitasunen jarduera denboran zehar'
    },
    nav: {
      newChat: {
        title: 'Saio berria',
        detail: 'Saio berri bat hasi'
      },
      settings: {
        title: 'Ezarpenak',
        detail: '`OpenAmer` mahaigainua konfiguretu'
      },
      skills: {
        title: 'Funtzionalitateak',
        detail: 'Gaitasunak, tresnak eta MCP zerbitzariak'
      },
      messaging: {
        title: 'Mesuentzak',
        detail: 'Telegram, Slack, Discord eta gehiago konfiguretu'
      },
      artifacts: {
        title: 'Artefaktuak',
        detail: 'Sortutako irteerak arakatu'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Saioen panela',
        detail: 'Saioak bilatu, apatu eta kudeatu'
      },
      system: {
        title: 'Sistemaren panela',
        detail: 'Gateway egoera, erregistroak, berrabiarazi eguneratu'
      },
      usage: {
        title: 'Erabilera panela',
        detail: 'Token-, kostu- eta gaitasun-jarduerak'
      }
    },
    providerNavigate: 'Joan',
    providerSessions: 'Saioak',
    refresh: 'Freskatu',
    refreshing: 'Freskatzen...',
    noResults: 'Ez da batdatorik aurkitu.',
    pinSession: 'Saioa finkoan jarri',
    unpinSession: 'Saioa finkoan kendu',
    exportSession: 'Saioa esportatu',
    deleteSession: 'Saioa ezabatu',
    noSessions: 'Oraindik saiorik ez dago.',
    gatewayRunning: 'Mezuen ataria martxarian',
    gatewayStopped: 'Mezuen ataria geldituta',
    restartGateway: 'Ataria berrabiarazi',
    gatewayRestartFailed: 'Atzarraren berrabiaraztea huts egin da.',
    updateOpenAmer: 'Eguneratu `OpenAmer`',
    actionRunning: 'martxarian',
    actionDone: 'eginda',
    actionFailed: 'huts egin du',
    actionStartedWaiting: 'Ekintza hasi, egoeraren zain...',
    loadingStatus: 'Egoera kargatzen...',
    recentLogs: 'Azken loguak',
    noLogs: 'Oraindik ez da logurik kargatu.',
    statSessions: 'Saioak',
    statApiCalls: 'API deiak',
    statTokens: 'Sarrera/irtereko tokenak',
    statCost: 'Est. kostua',
    loadingUsage: 'Erabilera kargatzen...',
    retry: 'Berriro saiatu',
    dailyTokens: 'Eguneko tokenak',
    input: 'sarrera',
    output: 'irtera',
    noDailyActivity: 'Eguneko jarduerarik ez.',
    topModels: 'Gehien erabilitako modeloak',
    noModelUsage: 'Oraindik ez da modeloen erabilerarik.',
    topSkills: 'Gehien erabilitako gaitasunak',
    noSkillActivity: 'Oraindik ez da gaitasunen jarduerarik.',
    logFile: 'Log fitxategia',
    logLevel: 'Maila',
    logSearchPlaceholder: 'Iragazi log-lerroak...',
    maintenance: {
      runOps: 'Diagnostikoa',
      doctor: 'Exekutatu diagnostika',
      doctorDesc: 'Eman ikusi instalazioari, konfigurazioari eta hornitzaileei',
      securityAudit: 'Segurtzun auditoritza',
      securityAuditDesc: 'Bildu konfigurazioa eta gaitasunak ezarpen arriskutsuez',
      backup: 'Sortu babeskopia',
      backupDesc: 'Bildu konfigurazioa, memorietak, gaitasunak eta saioak zip batean',
      debugShare: 'Arazketa partekatzea',
      debugShareDesc:
        'Kargatu txosten eta logen bat iluntzatuta, lortu partekatzeko estekak (6h-tan automatikoki ezabatzen da)',
      debugShareRunning: 'Arazketa txostena kargatzen...',
      debugShareLinks: 'Partekatze-estekak',
      debugShareFailed: 'Arazketa partekatzea huts egon da',
      copyLink: 'Kopiatu esteka',
      linkCopied: 'Esteka kopiatuta',
      curator: 'Gaitasun kudeatzailea',
      curatorDesc: 'Atzeko berrikuspena, agenteak sortutako gaitasun zaharren artxibatzea',
      curatorPaused: 'Pausatuta',
      curatorActive: 'Martxan',
      curatorDisabled: 'Desaktibatuta',
      curatorNeverRan: 'Ez da inoiz exekutatu',
      pause: 'Pausatu',
      resume: 'Jarraitu',
      runNow: 'Exekutatu orain',
      memoryData: 'Memoriako datuak',
      memoryDataDesc: 'Saio bakoitzean txertatutako barneko memoria-fitxategiak',
      builtinMemory: 'barneko',
      memoryFile: 'Agentearen memoria (MEMORY.md)',
      userFile: 'Erabiltzailearen profila (USER.md)',
      empty: 'hutsik',
      resetMemory: 'Berrezarri memoria',
      resetUser: 'Berrezarri profila',
      resetAll: 'Berrezarri biak',
      resetFailed: 'Memoriak berrezarri ezin izan du',
      running: 'Exekutatzen...',
      viewLog: 'Ekintzen erregistroa',
      curatorLastRun: when => `Azken exekuzioa: ${when}`,
      memoryProvider: name => `Hornitzaile aktiboa: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} ezabatu? Ezin da desegin.`,
      resetDone: files => `${files} ezabatu da.`,
      actionStarted: name => `${name} abiarazi da — erregistroaren jarraipena egiten...`,
      actionFailed: name => `Ezin izan da ${name} abiarazi`
    },
    startInBranch: branch => `Elkarrizketa berria hemen: ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Saio aktiboak: ${count}`,
    days: count => `${count} e`,
    actualCost: cost => `benetakoa ${cost}`,
    noUsage: period => `Ez da erabili azken ${period} egunetan.`,
    actions: count => `${count} ekintza`
  },
  messaging: {
    search: 'Bilatu mezuak...',
    loading: 'Mezuen plataforma kargatzen...',
    loadFailed: 'Mezuen plataformak kargatzeak huts egin du',
    states: {
      connected: 'Konektatuta',
      connecting: 'Konektatzen',
      disabled: 'Desgaituta',
      fatal: 'Errorea',
      gateway_stopped: 'Mezuen pasarela geldituta',
      not_configured: 'Konfigurazioa behar du',
      pending_restart: 'Berrabiarazketa behar du',
      retrying: 'Berriro saiatzen',
      startup_failed: 'Hasiera huts egin du'
    },
    unknown: 'Ezaguna',
    hintPendingRestart: 'Aplikatu aldaketa hau, berriro abiarazteko pasarela egoera barran.',
    hintGatewayStopped: 'Konektatzeko, abiarazi pasarela egoera barran.',
    credentialsSet: 'Kredentzialak ezarriak',
    needsSetup: 'Konfigurazioa behar du',
    gatewayStopped: 'Mezuen pasarela geldituta',
    getCredentials: 'Lortu zure kredentzialak',
    openSetupGuide: 'Ireki konfigurazio gida',
    required: 'Beharrezkoa',
    recommended: 'Gomendatua',
    noTokenNeeded: 'Plataforma honek ez du tokenik behar hemen. Erabili goiko konfigurazio gida, ondoren gaitu hemen.',
    enabled: 'Gaituta',
    disabled: 'Desaktibatuta',
    unsavedChanges: 'Gorde gabeko aldaketak',
    saving: 'Gordetzen...',
    saveChanges: 'Aldaketak gorde',
    saved: 'Gordeta',
    replaceValue: 'Ordezkatu uneko balioa',
    openDocs: 'Ireki dokumentazioa',
    restartToApply: 'Aldaketa hau aplikatzeko, gatewaya berrezarri behar da.',
    restartToReconnect: 'Kredentzial berriak aplikatzeko, gatewaya berrezarri behar da.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Boteko tokena',
        help: 'Sortu bot bat @BotFather-ekin, eta itsatsi ematen dizun tokena.',
        placeholder: 'Itsatsi Telegram botaren tokena'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Baimatutako Telegram erabiltzaileen IDak',
        help: 'Gomendatua. Zenbakizko IDak, komaz bereizita, @userinfobot-etik. Horri gabe, edonorrek zure botari DMak bidal ditzake.'
      },
      TELEGRAM_PROXY: {
        label: 'Proxyaren URL-a',
        help: 'Beharrezkoa soilik Telegram blokeatuta dagoen sareetan.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Boteko tokena',
        help: 'Sortu aplikazio bat Discord Developer Portal-en, gehitu bot bat, eta itsatsi bere tokena.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Baimatutako Discord erabiltzaileen IDak',
        help: 'Gomendatua. Komaz bereizitako Discord erabiltzaileen IDak.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Erantzun-estiloa',
        help: 'lehena, guztiak edo desaktibatuta'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Baimendu Discord erabiltzaile guztiak',
        help: 'Garapen bakarrik. Aktibatuta dagoenean, edozeinek botari DM bidaldu ahal izango du baimen-zerrendarik gabe.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Etxeko kanalaren IDa',
        help: 'Kanala non botak mezuak bidalzen ditu (cron emaitza, gogoratzeak).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Etxeko kanalaren izena',
        help: 'Etxeko kanala logetan eta egoeraren irteerako erakusteko izena.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Baimendu iMessage erabiltzaile guztiak',
        help: 'Aktibatuta dagoenean, saio egin BlueBubbles baimen-zerrendari.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Baimendu Mattermost erabiltzaile guztiak'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Etxeko kanala'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Baimendu QQ erabiltzaile guztiak'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQko etxeko kanala',
        help: 'Cron bidalgarriaren kanal edo talde lehenetsia.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQko etxeko kanalaren izena'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack bot token-a',
        help: 'Erabili zure Slack aplikazioa instalatu ondoren OAuth & Permissions atalean dagoen bot token-a.',
        placeholder: 'Itsatsi Slack bot token-a'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack app token-a',
        help: 'Erabili Socket Moderarentzat beharrezko aplikazio-tokena.',
        placeholder: 'Slack aplikazio-tokena itsatsi'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Baimendutako Slack erabiltzaile-IDak',
        help: 'Gomendatua. Komaz bereizitako Slack erabiltzaile-IDak.'
      },
      MATTERMOST_URL: {
        label: 'Zerbitzariaren URL-a',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot-tokena'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Baimendutako erabiltzaile-IDak',
        help: 'Gomendatua. Komaz bereizitako Mattermost erabiltzaile-IDak.'
      },
      MATRIX_HOMESERVER: {
        label: 'Etxeko zerbitzariaren URL-a',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Sarbide-tokena'
      },
      MATRIX_USER_ID: {
        label: 'Botaren erabiltzaile-IDa',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Baimendutako Matrix erabiltzaile-IDak',
        help: 'Gomendatua. Komaz bereizitako erabiltzaile-IDak @user:server formatuan.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal bridgearen URL-a',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Funtzionatzeko dagoen signal-cli REST bridgearen URL-a.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefono zenbakia',
        help: 'Zure signal-cli bridgearekin erregistratutako zenbakia.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Baimendutako Signal erabiltzaileak',
        help: 'Gomendatua. Signal identifikatzaileak komaz bereizita.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp bridgea gaitu',
        help: 'Beheko kontrol automatikoz ezartzen da. Ez aldatu, beharra badakizun.'
      },
      WHATSAPP_MODE: {
        label: 'Bridge modua'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Baimendutako WhatsApp erabiltzaileak',
        help: 'Gomendatua. Telefono zenbakiak edo WhatsApp IDak komaz bereizita.'
      }
    },
    advanced: count => `Aurreratua (${count})`,
    clearField: key => `Garbitu ${key}`,
    enableAria: name => `Gaitu ${name}`,
    disableAria: name => `Desgaitu ${name}`,
    platformEnabled: name => `${name} gaituta`,
    platformDisabled: name => `${name} desgaituta`,
    setupSaved: name => `${name} konfigurazioa gordeta`,
    keyCleared: key => `${key} garbituta`,
    setupUpdated: name => `${name} konfigurazioa eguneratu da.`,
    failedUpdate: name => `Ezin izan da ${name} eguneratzea`,
    failedSave: name => `Ezin izan da ${name} gorde`,
    failedClear: key => `Ezin izan da ${key} garbitu`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Webhooks bilatzen...',
    loading: 'Webhooks kargatzen...',
    loadFailed: 'Webhooks kargatzea hutsik egin da',
    hint: 'Harpidetzen aldaketak berriz kargatzen dira jaszailea martxan dagoenean. Desaktibatutako harpidetzek sarrerako gertakariak uko egiten diote.',
    empty: 'Oraindik ez dago webhook harpidetzik.',
    disabledTitle: 'Webhook jaszailea desaktibatuta dago',
    disabledBody:
      'Webhooks-eak gateway plataforma propioa dira. Gaitu hemen sarrerako HTTP gertakariak onartzeko; txat kanaleak Telegramera, Discordera, Slackera edo beste kanal batera bidaltzen duten harpidetsuetan bakarrik behar dira.',
    enable: 'Webhooks gaitu',
    enabling: 'Gaitzen...',
    enableRow: 'Gaitu',
    disableRow: 'Desgaitu',
    delete: 'Ezabatu',
    deleting: 'Ezabatzen...',
    deleted: 'Webhook-a ezabatuta',
    deleteTitle: 'Webhook-a ezabatu',
    deleteDescPrefix: 'Honek betirako kenduko du',
    deleteDescSuffix: '. Hau ezin da itzuli.',
    newSubscription: 'Subskripzio berria',
    restarting: 'Gateway-a berrabatzen...',
    restartNeeded: 'Webhook-ak gaituta daude, baina gateway-ak berriz hastea behar du jaszaileak online izateko.',
    restartGateway: 'Gateway-a berrabottezi',
    restartingGateway: 'Berrabatzen...',
    enabledRestarting: 'Webhook-ak gaituta; gateway-a berrabatzen...',
    all: '(denak)',
    deliverOnly: 'bidali bakarrik',
    createdTitle: 'Subskripzioa sortuta',
    createdSecretHint: 'Kopiatu sekretua orain — behin bakarrik bistaratzen da.',
    webhookUrl: 'Webhook-aren URL-a',
    secretOnce: 'Sekretua (behin bistaratzen da)',
    done: 'Eginda',
    fieldName: 'Izena',
    fieldNamePlaceholder: 'adib. github-push',
    fieldDescription: 'Deskribapena',
    fieldDescriptionPlaceholder: 'Zer webhook honek egiten du (aukerakoa)',
    fieldEvents: 'Gertakizunak',
    fieldEventsPlaceholder: 'koma bereizita, utzi hutsik guztientzako',
    fieldSkills: 'Gaitasunak',
    fieldSkillsPlaceholder: 'koma bereizitako gaitasunen izenak (aukerakoa)',
    fieldDeliver: 'Bidali hona',
    fieldDeliverOnly: 'Bidali datu-paketaria soilik',
    fieldPrompt: 'Agindua',
    fieldPromptPlaceholder: 'Agenteari emandako argibideak webhook hau abiatzean (aukerakoa)',
    nameRequired: 'Izena beharrezkoa',
    create: 'Sortu',
    creating: 'Sortzen...',
    created: 'Sortuta',
    copy: 'Kopiatu',
    deliverOptions: {
      log: 'Erregistroa',
      email: 'E-posta',
      github_comment: 'GitHub iruzkina',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    subscriptions: (count: number) => `Izakintzak (${count})`,
    enabled: (name: string) => `Gaituta: "${name}"`,
    disabled: (name: string) => `Desgaituta: "${name}"`,
    deleteFailed: (name: string) => `Ezin izan da "${name}" ezabatu`,
    toggleFailed: (name: string) => `Ezin izan da "${name}" eguneratu`,
    restartFailed: (detail: string) => `Pasigateen berrabakadura huts egin du${detail}`,
    createFailed: (detail: string) => `Ezin izan da sortu: ${detail}`
  },
  profiles: {
    close: 'Itxi profiliak',
    nameHint: 'Letra minuskulak, zenbakiak, marrak eta azpikoak. Letter edo digitu batekin hasi behar da.',
    title: 'Profilak',
    search: 'Bilatu profiliak...',
    loading: 'Profiliak kargatzen...',
    newProfile: 'Profil berria',
    allProfiles: 'Profil guztiak',
    showAllProfiles: 'Erakutsi profil guztiak',
    manageProfiles: 'Kudeatu profiliak…',
    color: 'Kolorea…',
    autoColor: 'Automatikoa',
    noProfiles: 'Oraindik ez dago profilik.',
    selectPrompt: 'Hautatu profil bat bere xehetasunak ikusteko.',
    refresh: 'Freskatu profiliak',
    refreshing: 'Profiliak freskatzen',
    default: 'defektua',
    env: 'ingurunea',
    defaultBadge: 'Lehenetsia',
    rename: 'Berriz izendatu',
    renameMenu: 'Izendatu…',
    editSoul: 'Editatu SOUL.md…',
    copySetup: 'Kopiatu ezarpena',
    copying: 'Kopiatzen...',
    modelLabel: 'Modeloa',
    skillsLabel: 'Gaitasunak',
    notSet: 'Ezarrita',
    soulDesc: 'Profilo honetan txertatutako sistema-promptua eta pertsonaren instrukzioak.',
    soulOptional: 'aukerakoa',
    soulPlaceholderCloned: 'klonatuta',
    soulPlaceholderEmpty: 'hutsia',
    unsavedChanges: 'Gorde gabeko aldaketak',
    loadingSoul: 'SOUL.md kargatzen...',
    emptySoul: 'SOUL.md hutsik — hasi idatzen pertsonaren izaera...',
    saving: 'Gorde...',
    saveSoul: 'Gorde SOUL.md',
    deleteTitle: 'Profiloa ezabatu?',
    deleteDescPrefix: 'Honek ezabatuko du',
    deleteDescMid: 'eta kenduko bere',
    deleteDescSuffix: 'direktorioa. Hori ezin da itzuli.',
    deleting: 'Ezabatzen...',
    createDesc: 'Profanak OpenAmer ingurune independenteak dira: konfigurazioa, gaitasunak eta SOUL.md bereiz daude.',
    nameLabel: 'Izena',
    cloneFrom: 'Klonatu hemendik',
    cloneFromNone: 'Bat ere (hutsik)',
    cloneFromDesc: 'Aukeratutako iturri profiletik konfigurazioa, gaitasunak eta SOUL.md kopiatzen ditu.',
    cloneFromDefault: 'Klonatu profil lehenetsitik',
    cloneFromDefaultDesc: 'Zure profil lehenetsitik konfigurazioa, gaitasunak eta SOUL.md kopiatzen ditu.',
    nameRequired: 'Izena beharrezkoa da.',
    creating: 'Sortzen...',
    createAction: 'Profila sortu',
    renameTitle: 'Profilaren izena aldatu',
    renameDescPrefix: 'Izena aldatzeak profilaren direktorioa eta hemen dauden edozein zango script eguneratzen ditu',
    renameDescSuffix: '.',
    newNameLabel: 'Izena berria',
    renaming: 'Izena aldatzen...',
    created: 'Profila sortu da',
    renamed: 'Profilaren izena aldatu da',
    deleted: 'Profila ezabatu da',
    setupCopied: 'Konfigurazio komandoa kopiatu da',
    soulSaved: 'SOUL.md gorde da',
    failedLoad: 'Ez da profilarik kargatu',
    failedDelete: 'Ez da profila ezabatu',
    failedCopy: 'Ez da konfigurazio komandoa kopiatu',
    failedLoadSoul: 'Ez da SOUL.md kargatu',
    failedSaveSoul: 'Ez da SOUL.md gorde',
    failedCreate: 'Ez da profila sortu',
    failedRename: 'Ez da profila berrizendatu',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Pasatu ${name}-(r)a`,
    actionsFor: name => `${name} rakuen ekintzak`,
    colorFor: name => `Kolorea ${name} rarentzat`,
    setColor: color => `Setatu kolorea ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Profil honen sistemaren prompta / persona.
Utzi hutsik ${mode} lehenestekoa mantentzeko.`,
    invalidName: hint => `Izen ezaguna. ${hint}`
  },
  cron: {
    close: 'Itxi cron',
    title: 'Programatutako lanak',
    search: 'Bilatu cron lanak...',
    loading: 'Cron lanak kargatzen...',
    states: {
      enabled: 'gaituta',
      scheduled: 'programatuta',
      running: 'exekutatzen',
      paused: 'pausatuta',
      disabled: 'desgaituta',
      error: 'errorea',
      completed: 'osatuta'
    },
    deliveryLabels: {
      local: 'Mahaia hau',
      email: 'Emaila',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    days: {
      '0': 'Igandea',
      '1': 'Astelehena',
      '2': 'Asteartea',
      '3': 'Asteazkena',
      '4': 'Osteguna',
      '5': 'Ostirala',
      '6': 'Larunbata',
      '7': 'Igandea'
    },
    topOfHour: 'Ordu bakoitzean, orduro',
    newCron: 'Cron berria',
    emptyDescNew:
      'Programatu ariketa bat cron adierazpenean exekutatzeko. OpenAmer exekutatu eta emaitzak aukeratutako helmugarera bidaliko ditu.',
    emptyDescSearch: 'Probatu bilaketa kontsulta orokorragoa.',
    emptyTitleNew: 'Oraindik ez daude programatutako lanik',
    emptyTitleSearch: 'Bat datorrenik ez',
    last: 'Azkena:',
    next: 'Hurrengoa:',
    noRuns: 'Oraindik ez da exekutzerik izan',
    manage: 'Kudeatu',
    showRuns: 'Erakutsi exekuzioak',
    hideRuns: 'Ezkutatu exekuzioak',
    runHistory: 'Exekuzioen historia',
    actionsTitle: 'Cron lanen ekintzak',
    scheduleLabels: {
      daily: 'Egunero',
      weekdays: 'Lanegunetan',
      weekly: 'Astean behin',
      monthly: 'Hilero',
      hourly: 'Orduro',
      'every-15-minutes': '15 minuturo',
      custom: 'Pertsonalizatuta'
    },
    scheduleHints: {
      daily: 'Egunero 09:00etan',
      weekdays: 'Astelehenetik ostegunera 09:00etan',
      weekly: 'Astelehen guztietan 09:00etan',
      monthly: 'Hilabete bakoitzeko lehen egunean 09:00etan',
      hourly: 'Ordu bakoitzeko lehen minutuan',
      'every-15-minutes': '15 minuturo',
      custom: 'Cron sintaxia edo hizkuntza naturala'
    },
    resume: 'Berresmatu cron',
    pause: 'Pausatu cron',
    resumeTitle: 'Berresmatu',
    pauseTitle: 'Pausatu',
    triggerNow: 'Exekutatu orain',
    edit: 'Editatu cron',
    deleteTitle: 'Cron lanik ezabatu?',
    deleteDescPrefix: 'Hau ezabatuko du',
    deleteDescSuffix: 'behin betanik. Berehala exekutatzen utziko du.',
    deleting: 'Ezabatzen...',
    resumed: 'Cron berresmatuta',
    paused: 'Cron pausatuta',
    triggered: 'Cron exekutatuta',
    deleted: 'Cron ezabatuta',
    created: 'Cron sortuta',
    updated: 'Cron eguneratuta',
    failedLoad: 'Cron lanak kargatzea huts egin du',
    failedUpdate: 'Cron lana eguneratzea huts egin du',
    failedTrigger: 'Cron lana exekutatzea huts egin du',
    failedDelete: 'Cron lana ezabatzea huts egin du',
    failedSave: 'Kron lana gordea huts da',
    editTitle: 'Editatu kron lana',
    createTitle: 'Kron berria',
    editDesc: 'Eguneratu ordutegia, prompta edo bidalketa helburua. Aldaketak hurrengo exekuzioan aplikatzen dira.',
    createDesc:
      'Programatu prompt bat automatikki exekutatzeko. Erabili kron sintaxia edo esaldi naturala, adibidez "15 minutuan behin".',
    nameLabel: 'Izena',
    namePlaceholder: 'Goizeko laburpena',
    promptLabel: 'Prompta',
    promptPlaceholder: 'Laburtu nire Slack hariak iragazte gabeak eta bidali niri email bidezko 5 onenak...',
    frequencyLabel: 'Maiztasuna',
    deliverLabel: 'Helburura bidali',
    deliverNeedsHomeChannel: 'lehenik etxeko kanal bat ezarri',
    modelLabel: 'Eredua',
    modelDefault: 'Lehenetsia (global eredu)',
    customScheduleLabel: 'Ordutegi pertsonala',
    customPlaceholder: '0 9 * * * edo astelehenetan 9etan',
    customHint: 'Kron adierazpena, edo "orduro behin" edo "astelehenetan 9etan" esaldiak.',
    optional: 'Aukerakoa',
    promptRequired: 'Prompta beharrezkoa da.',
    promptScheduleRequired: 'Prompta eta ordutegia beharrezkoak dira.',
    scheduleRequired: 'Esanahioa beharrezkoa da.',
    scriptOnlyEditHint: 'Script bakarreko lana (AI prompturik gabe). Lanaren id:',
    saveChanges: 'Gorde aldaketak',
    createAction: 'Crona sortu',
    tabs: {
      jobs: 'Lanak',
      blueprints: 'Blueprintek'
    },
    blueprints: {
      tab: 'Blueprintek',
      startFrom: 'Hasi hemenik',
      custom: 'Pertsonalizatua',
      subtitle: 'Prestatutako automatismoak',
      dialogDesc: 'Bete xehetasunak eta programatu.',
      scheduleIt: 'Programatu',
      scheduling: 'Programatzen...',
      scheduled: 'Blueprint programatuta',
      loading: 'Blueprintek kargatzen...',
      failedLoad: 'Ezin izan da blueprintek kargatu',
      emptyTitle: 'Ez da blueprintenik eskuragarri',
      emptyDesc: 'Ez da inolako automatismo blueprintenik eskuragarri gune honetako backend-ean.'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `eguna ${value}`,
    everyDayAt: time => `Egunero ${time}-(r)an`,
    weekdaysAt: time => `Asteko egunetan ${time}-(r)an`,
    everyDayOfWeekAt: (day, time) => ` \`${day}\`ro every ${time}-(r)an`,
    monthlyOnDayAt: (dayOfMonth, time) => `Hilabeteko ${dayOfMonth}. egunean ${time}-(r)an`,
    everyHourAt: minute => `Oraren bakoitzean :${minute}-(r)an`,
    actionsFor: title => `${title} rakuen ekintzak`,
    runOk: 'Ados',
    runFailed: 'Huts egin du'
  },
  artifacts: {
    search: 'Bilatu artefaktuak...',
    refresh: 'Eguneratu artefaktuak',
    refreshing: 'Artefaktuak freskatzen',
    indexing: 'Azken saioaren artefaktuak indexatzen',
    tabAll: 'Denak',
    tabImages: 'Irudiak',
    tabFiles: 'Fitxategiak',
    tabLinks: 'Estekak',
    noArtifactsTitle: 'Ez da artefakturik aurkitu',
    noArtifactsDesc:
      'Sortutako irudiak eta fitxategien emaitzak hemen agertuko dira saioek horiek sortzen dituztenean.',
    failedLoad: 'Artefaktuak kargatzeak huts egin du',
    openFailed: 'Irekiteak huts egin du',
    itemsImage: 'irudiak',
    itemsLink: 'estekak',
    itemsFile: 'fitxategiak',
    itemsGeneric: 'elementuak',
    zero: '0',
    colTitleLink: 'Estekaren izenburua',
    colTitleFile: 'Izena',
    colTitleDefault: 'Izenburua / izena',
    colLocationLink: 'URL',
    colLocationFile: 'Bidea',
    colLocationDefault: 'Kokapena',
    colSession: 'Saioa',
    kindImage: 'irudia',
    kindFile: 'fitxategia',
    kindLink: 'esteka',
    chat: 'Txat',
    copyUrl: 'Kopiatu URL',
    copyPath: 'Kopiatu bidea',
    rangeOf: (start, end, total) => `${start}-${end} / ${total}`,
    goToPage: (itemLabel, page) => `Joan ${itemLabel} orrialde ${page}-(r)a`
  },
  sidebar: {
    nav: {
      'new-session': 'Saio berria',
      skills: 'Gaitasunak',
      messaging: 'Mezuentzuna',
      artifacts: 'Artefaktuak'
    },
    searchAria: 'Bilatu saioak',
    searchPlaceholder: 'Bilatu saioak…',
    clearSearch: 'Garbitu bilaketa',
    results: 'Emaitzak',
    pinned: 'Itsasita',
    sessions: 'Saioak',
    cronJobs: 'Cron lanak',
    groupAriaGrouped: 'Erakutsi saioak zerrenda bakar batean',
    projects: {
      ideaPlaceholder: 'Zer honi buruz duen ideia? (IDEA.md)',
      ideaGenerate: 'Ideia sortu',
      ideaGenerating: 'Sortzen…',
      ideaShuffle: 'Txantajenak nahastu',
      noFolders: 'Oraindik ez da karpetarik gehituta.',
      addFolder: 'Karpeta gehitu',
      primaryBadge: 'nagusia',
      removeFolder: 'Kendu',
      create: 'Sortu',
      menu: 'Proiektuaren ekintzak',
      menuRename: 'Berrizendatu',
      menuAppearance: 'Itxura',
      noColor: 'Koloreik ez',
      menuAddFolder: 'Karpeta gehitu',
      menuSetActive: 'Aktibo gisa ezarri',
      menuDelete: 'Ezabatu',
      reveal: 'Karpetan erakutsi',
      copyPath: 'Bidea kopiatu',
      removeFromSidebar: 'Alboko barrutik ezkutatu',
      createFailed: 'Ezin izan da sortu',
      sectionLabel: 'Proiektuak',
      newButton: 'Proiektu berria',
      createTitle: 'Proiektu berria',
      createDesc: 'Izendatu lanlekua eta gehitu karpeta bat edo gehiago.',
      renameTitle: 'Izena aldatu',
      addFolderTitle: 'Gehitu karpeta',
      namePlaceholder: 'adib. Skunkworks',
      foldersLabel: 'Karpetak',
      ideaLabel: 'Ideia',
      staleBackend:
        'Eguneratu OpenAmer backenda — zure backenda desktop aplikazio honek baino zaharragoa da (Ezarpenak → Eguneraketak → Backend).',
      deleteConfirm:
        'Honek OpenAmer-eko gorderatutako proiektua kentzen du. Fitxategiak, git biltegiak eta lan zuhaitzak ez dira ukituko.',
      startWork: 'Lan zuhaitz berria',
      newWorktreeTitle: 'Lan zuhaitz berria',
      newWorktreeDesc: 'Izendatu adarra lan zuhaitz honetarako.',
      branchPlaceholder: 'adib. my-feature',
      baseBranchPlaceholder: 'Bilatu adarrak…',
      baseBranchNone: 'Ez da adarrak aurkitu',
      startWorkFailed: 'Ezin izan da lan zuhaitza sortu',
      convertBranch: 'Bihurtu adar bat…',
      convertBranchTitle: 'Bihurtu adarra',
      convertBranchDesc: 'Ireki egoan dauden adarrak, edo sortu lan zuhaitza libre dagoen adar batean.',
      convertBranchPlaceholder: 'Bilatu adarrak…',
      convertBranchInstead: 'Bihurtu dagoen adar bat',
      branchOpenExisting: 'ireki',
      branchSwitchHome: 'joan etxera',
      branchCreateWorktree: 'lan zuhaitz berria',
      branchesLoading: 'Adarrak kargatzen…',
      noBranches: 'Ez da adarrak aurkitu',
      removeWorktree: 'Kendu lan zuhaitza',
      removeWorktreeFailed: 'Ezin izan da lan-zuhaitza kendu (aldatuak gorde gabe?)',
      removeWorktreeConfirm:
        'Kendu Git-etik (lan-zuhaitzaren direktorioa ezabatzen du; adarra mantendua egon da), edo besterik ez egin, izekinetik lanea ezkutatu eta lan-zuhaitza diskoan utzi.',
      removeWorktreeDirty:
        'Lan-zuhaitz honek aldatuak gorde gabe ditu. Indartsu kendu (aldatu horiek ezabatzen ditu), edo besterik ez egin, lanea ezkutatu eta diskoan utzi.',
      forceRemove: 'Indartsu kendu',
      back: 'Projektu guztiak',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Ireki ${label}`,
      reorder: label => `Ordenatu ${label}`,
      toggle: label => `Aktibatu/desaktibatu ${label} saioak`
    },
    groupAriaUngrouped: 'Bildu saioak lanlekuaren arabera',
    showProjects: 'ErakutsiAldizkarrak',
    showSessions: 'Erakutsi saioak',
    groupTitleGrouped: 'Desbildu saioak',
    groupTitleUngrouped: 'Taldekatu lanlekuaren arabera',
    allPinned: 'Hemen dagoena guztia itsatsita dago. Txat bat azkenetan erakusteko, kendu itsatsipena.',
    shiftClickHint: 'Txat bat itsatsitzeko, klizkatu Shift-ez',
    noWorkspace: 'Lanlekurik gabe',
    noProject: 'Proiekturik gabe',
    projectEmpty: 'Oraindik ez da saiorik',
    noSessions: 'Oraindik ez da saiorik',
    loading: 'Kargatzen…',
    loadMore: 'Gehiago kargatu',
    row: {
      pin: 'Fijasun jarri',
      unpin: 'Fijasun kendu',
      copyId: 'ID-a kopiatu',
      export: 'Esportatu',
      branchFrom: 'Adarra',
      rename: 'Berriz izendatu',
      archive: 'Artxibatu',
      newWindow: 'Lehen berria',
      hideTabBar: 'Fitxen barra ezkutatu',
      openInNewTab: 'Fitxa berrian ireki',
      openInSplit: 'Zatituan ireki',
      copyIdFailed: 'Ezin izan da saioaren ID-a kopiatu',
      sessionActions: 'Saioaren ekintzak',
      sessionRunning: 'Saioa exekutatzen',
      needsInput: 'Zure edizioa behar du',
      waitingForAnswer: 'Zure erantzunaren zain',
      finishedUnread: 'Amaitu — irakurri gabe',
      backgroundRunning: 'Atzeko zerega exekutatzen',
      renamed: 'Izena aldatu da',
      renameFailed: 'Izena aldatzea huts egin du',
      renameTitle: 'Saioari izena aldatu',
      renameDesc: 'Emai honi gogoragarri izena eman. Hutsik utzi ezerezko.',
      untitledPlaceholder: 'Izendatu gabe saioa',
      ageNow: 'orain',
      ageDay: 'e',
      actionsFor: title => `${title} rakuen ekintzak`,
      handoffOrigin: platform => `${platform}-(r)en eskuetara pasatu`,
      ownedByProfile: profile => `Profila: ${profile}`,
      untitledChat: id => `Txat ${id}`,
      ageHour: 'o',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Gaur goiz',
      yesterday: 'Atzo',
      thisWeek: 'Aste honetan lehenago',
      lastWeek: 'Joan den astea',
      thisMonth: 'Hilabete honetan lehenago'
    },
    noMatch: query => `Ez dagoenik “${query}”rekin bat egiten duten saioik.`,
    newSessionIn: label => `Saio berria ${label}-(r)an`,
    showMoreIn: (count, label) => `Erakutsi ${count} gehiago ${label}-(r)an`,
    loadCount: step => `Kargatu ${step} gehiago`
  },
  composer: {
    message: 'Mezuak',
    placeholderStarting: 'OpenAmer abiaraztea...',
    placeholderReconnecting: 'OpenAmerera berriz konektatzen…',
    placeholderFollowUp: 'Erantzun bidal send',
    startVoice: 'Ahots bidezko elkarrizketa hasi',
    queueMessage: 'Mezuia ilaran jarri',
    steer: 'Uneko exekuzioa doitu',
    stop: 'Gelditu',
    send: 'Bidal',
    speaking: 'Mintzatzen',
    transcribing: 'Transkribatzen',
    thinking: 'Pentsatzen',
    muted: 'Mikrofonoa itzalita',
    listening: 'Entzuten',
    muteMic: 'Mikrofonoa itzali',
    unmuteMic: 'Mikrofonoa itzalita desegin',
    stopListening: 'Entzumeni utzi eta bidal',
    stopShort: 'Gelditu',
    endConversation: 'Ahots bidezko elkarrizketa amaitu',
    endShort: 'Amaitu',
    stopDictation: 'Diktazioa gelditu',
    transcribingDictation: 'Dictatzea transkribatzen',
    voiceDictation: 'Ahots bidezko diktazioa',
    speakReplies: 'Erantzunak ozenki irakurri',
    stopSpeakingReplies: 'Erantzunak ozenki irakurtzeari utzi',
    lookupLoading: 'Bilatzen…',
    lookupNoMatches: 'Bat ere ez da aurkitu.',
    lookupTry: 'Saiatu',
    lookupOr: 'edo',
    commonCommands: 'Ohiko komandoak',
    hotkeys: 'Laster-teklas',
    helpFooter: 'panel osoa irekitzen du · atzera tekla baliogaitz egiten du',
    commandDescs: {
      '/help': 'komandoen + laster-teklen zerrenda osoa',
      '/clear': 'saio berri bat hastea',
      '/resume': 'aurreko saio bat berresumatzea',
      '/details': 'transkribiptaren xehetasun maila kontrolatzea',
      '/copy': 'hautapena edo azken laguntzaile mezua kopiatzea',
      '/quit': 'OpenAmer-etik irtzea'
    },
    hotkeyDescs: {
      'composer.mention': 'fitxategi, karpeta, URL eta git erreferentziak',
      'composer.slash': 'lerro-komandoen paleta',
      'composer.help': 'laguntza hau azkarra (ezabatzean desagertzen da)',
      'composer.sendNewline': 'bidaldu · Shift+Enter leru berri bat',
      'composer.sendQueued': 'bidaldu hurrengo zerezpila',
      'keybinds.openPanel': 'klavieruko laster-tekla guztiak',
      'composer.cancel': 'itxi pop-upa · utzi exekuzioa',
      'composer.history': 'txandertu pop-upa / historikoa'
    },
    attachUrlTitle: 'Gehitu URL bat',
    attachUrlDesc: 'OpenAmer orriala jaso eta testuinguru gisa txertatuko du bidalaldi honetarako.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Sartu URL osoa, adib.',
    attach: 'Gehitu',
    attachmentOnly: 'Atxikapen bakarreko txanda',
    emptyTurn: 'Txanda hutsa',
    editingInComposer: 'Editatzen idatzaildean',
    editingQueuedInComposer: 'Editatzen zerezpila idatzaildean',
    queueEdit: 'Editatu',
    queueSendNext: 'Hurrengoa',
    queueSend: 'Bidali',
    queueDelete: 'Ezabatu',
    queueResume: 'Jarraitu',
    queueResumeTip: 'Gelditu bidez pausatuta — jarraitu zerezpilen bidaltzea',
    queueStuckTitle: 'Mezua pilan utzi da, bidal gabe',
    queueStuckBody:
      'Pilako txanda batek bidaltzen huts egin zuen. Hain gabe dago oraindik pilan — berriro bidali saiatu.',
    previewUnavailable: 'Ezin izan da aurreikusia lortu',
    dictating: 'Diktatzen',
    preparingAudio: 'Audioa prestatzen',
    speakingResponse: 'Erantzuna hitzetan',
    readingAloud: 'Osoz irakurtzen',
    themeSuggestions: 'Mahaiaren gaiharen iradokizunak',
    noMatchingThemes: 'Ez dago bat datorren gairik.',
    themeTryPre: 'Proba',
    themeTryPost: '.',
    attachLabel: 'Gehitu',
    files: 'Fitxategiak…',
    folder: 'Karpeta…',
    images: 'Irudiak…',
    pasteImage: 'Irudia itsatsi',
    promptSnippets: 'Promptaren zatik…',
    tipPre: 'Aholua: idatzi',
    tipPost: 'fitxategiak mezuan zuzenean aipatzeko.',
    snippetsTitle: 'Prompt-zatiak',
    snippetsDesc: 'Aukeratu hasierako prompt bat kompositzorean jartzeko.',
    dropFiles: 'Arrastatu fitxategiak itsatsi',
    dropSession: 'Arrastatu txat honi estekatzeko',
    snippets: {
      codeReview: {
        label: 'Kode berrikusia',
        description: 'Aztertu uneko aldaketa, regressioak, bazter utzitako kasuak eta falta dauden probak bilatuz.',
        text: 'Mesedez, aztertu hau akatsei, regressioei eta falta dauden probei begiratzeko.'
      },
      implementationPlan: {
        label: 'Inplementazio-plana',
        description: 'Eman ikerpe bat kodea aldatu baino lehen, diff-a zehatza izan dadin.',
        text: 'Mesedez, egin inplementazio-plan labur bat kodea aldatu baino lehen.'
      },
      explainThis: {
        label: 'Azaldu hau',
        description: 'Azaldu hautatutako kodea nola funtzionatzen duen eta estekutu zutazko fitxategietara.',
        text: 'Mesedez, azaldu nola funtzionatzen duen eta erakutsi zutazko fitxategiak.'
      }
    },
    wakingProfile: profile => `Esnatzen ari da ${profile}…`,
    newSessionPlaceholders: [
      'Zer eraikitzen ari gara?',
      'Eman OpenAmer-ri zeregin bat',
      'Zein da zure buruan?',
      'Deskribatu zer behar duzun',
      'Zer konpontu behar dugu?',
      'Galdetu edozerra',
      'Hasi helburu batekin'
    ],
    followUpPlaceholders: [
      'Bidali jarraipen bat',
      'Gehitu testuinguru gehiago',
      'Hobetu eskaera',
      'Zein da hurrengoa?',
      'Mantendu jarraitu',
      'Bultzatu gehiago',
      'Doitu edo jarraitu'
    ],
    queued: count => `${count} Ilaran`,
    queuedPaused: count => `${count} Ilaran — pausatuta`,
    attachments: count => `${count} eranskin${count === 1 ? '' : 's'}`,
    previewLabel: label => `Aurreikusi ${label}`,
    couldNotPreview: label => `Ezin izan da ${label} aurreikustea`,
    removeAttachment: label => `Kendu ${label}`,
    url: 'URL…',
    promptLab: {
      title: 'Prompt laborategia',
      description: 'Bilatu, arakatu gaiaren arabera edo gorde zure promptak.',
      searchPlaceholder: 'Aurkitu promptak',
      saved: 'Gordetako promptak',
      savedEmpty: 'Oraindik ez dago gordetako promptik',
      topicsTitle: 'Gaiak',
      showLess: 'Erakutsi gutxiago',
      showMore: 'Erakutsi gehiago',
      filterAll: 'Guztiak',
      filterCore: 'OpenAmer',
      filterOwn: 'Nireak',
      empty: 'Ez dago bat datorren promptik',
      emptyHint: 'Aukeratu beste gai bat edo garbitu bilaketa.',
      newPrompt: 'Prompt berria',
      newPromptTitle: 'Izenburua',
      newPromptBody: 'Prompt testua [leku-markekin]',
      savePrompt: 'Gorde prompta',
      cancelPrompt: 'Utzi',
      bookmark: 'Markatu prompta',
      unsavePrompt: 'Kendu laster-marka',
      removePrompt: 'Ezabatu prompta',
      suggestedByCore: 'OpenAmer-ek iradokita',
      createdByYou: 'Zuk sortua',
      insertHint: 'prompt batean, konposatzailean txertatzen du',
      topics: {
        analyze: 'Aztertu',
        ask: 'Galdetu',
        assist: 'Lagundu',
        followUp: 'Jarraipena',
        code: 'Kodea',
        create: 'Sortu',
        edit: 'Editatu',
        learn: 'Ikasi',
        optimize: 'Optimizatu',
        personalize: 'Pertsonalizatu',
        prepare: 'Prestatu',
        troubleshoot: 'Arazoak konpondu'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Konparatu AI bidezko analisia eskuzko analisiarekin [purpose] helbururako: indarguneak, itsu-puntuak eta zein metodo nagusitzen den kasu bakoitzean.',
          title: 'Konparatu AI eta eskuzko analisia'
        },
        'compare-options': {
          body: 'Zerrendatu [Option A] eta [Option B] aukeren abantailak eta eragozpenak [project] proiekturako irizpide berberen arabera, eta gomendatu bat arrazoiarekin.',
          title: 'Pisatu A eta B aukerak'
        },
        'compare-history': {
          body: 'Konparatu [projects or approaches] nola funtzionatu zuten [time range] tartean eta atera oraindik balio duten ikasgaiak.',
          title: 'Konparatu iraganeko errendimendua'
        },
        'summarize-differences': {
          body: 'Laburbildu [tool 1] eta [tool 2] tresnen arteko desberdintasun nagusiak [use case] erabilerarako taula batean: gaitasuna, kostua, ahalegina, arriskua.',
          title: 'Laburbildu tresnen desberdintasunak'
        },
        'root-cause': {
          body: 'Analizatu [symptom] eta bereizi erro-kausa albo-ondoriotik. Hipotesi bakoitzerako, aipatu hura faltsutuko lukeen egiaztapena.',
          title: 'Bereizi kausa sintomagandik'
        },
        'measure-claim': {
          body: 'Nire aldarrikapena [claim] da. Zehaztu hura frogatu edo ezeztatuko lukeen neurketa zehatza, gero exekutatu eta eman kopurua.',
          title: 'Bihurtu aldarrikapena neurketa'
        },
        'clarify-scope': {
          body: 'Inplementatu [task] baino lehen, galdetu niri erantzunek diseinua gehien aldatuko luketen bost galderak.',
          title: 'Argitu eraiki aurretik'
        },
        'challenge-assumptions': {
          body: 'Zerrenda plan honek [area] gaiari buruz egiten dituen suposizio guztiak. Markatu zein dauden egiaztatuta eta zein diren susmoak.',
          title: 'Erakutsi ezkutatutako suposizioak'
        },
        'whats-missing': {
          body: 'Zer falta da hemen [goal] amaitutzat joteko? Izendatu banaka zein diren hutsuneak frogetan, probetan, dokumentazioan eta erroreen kudeaketan.',
          title: 'Zer falta da oraindik'
        },
        'decision-record': {
          body: 'Idatzi [decision] erabaki txosten laburra: testuingurua, kontsideratutako aukerak, aukera, ondorioak eta zer aldatuko lukea.',
          title: 'Idatzi erabaki txostena'
        },
        'second-opinion': {
          body: 'Jutza ezagutu gisa arit zaitez [plan or code] berrikusiz. Non apurtuko litzateke lehenik, eta zein da horren aurkako babes merkeena?',
          title: 'Eman bigarren iritzia'
        },
        'plan-my-day': {
          body: 'Ordenatu lan irekia eraginkortasunaren arabera eta hautatu hiru gauza egun egin beharko dituzunak, bakoitzeko arrazoiarekin.',
          title: 'Planifikatu nire eguna'
        },
        'summarize-thread': {
          body: 'Laburtatu elkarrizketa hau: hartutako erabakiak, irekiko galderak eta hurrengoa. 150 hitz baino gutxiago.',
          title: 'Laburtatu hari hau'
        },
        'draft-reply': {
          body: 'Idatzi erantzun bat [message] mezuaren arabera nire ahotsarekin: laburra, faktuala, betelekirik gabe. Izendatu oraindik beraiek eskatzen didaten gauza bakarra.',
          title: 'Idatzi erantzun bat'
        },
        checklist: {
          body: 'Bihurtu [goal] zerrenda ordenatu batean, elementu bakoitzeko egiaztapen urrats batekin, ezer amaitutzat marka ez daiteke frogarik gabe.',
          title: 'Bihurtu hau zerrenda bat'
        },
        'meeting-notes': {
          body: 'Bihurtu ohar hauek ekintza-elementuetan, erantzukizunekoa eta hurrengo urratsa adierazita, eta zerrendatu oraindik erabakitu gabe dagoena.',
          title: 'Oharak ekintzetan'
        },
        'resume-work': {
          body: 'Irakurri projektu honen uneko egoera eta esan iezadazu zehazki non gelditu ginen, zer dagoen egiaztatuta eta hurrengo urrats bakarra.',
          title: 'Berresuma non gelditu ginen'
        },
        'find-open-todos': {
          body: 'Bilatu projektu honetan TODO, FIXME eta erdiz amaitutako kodigo bideak, eta sailkatu arriskuaren arabera utzi gabe.',
          title: 'Aurkitu amaierik gabeko lanak'
        },
        'recap-session': {
          body: 'Laburtatu azken saioa [topic] gaiari buruz: zer aldatu den diskoan, zer izan den soilik aipatuta, eta zerrek oraindik froga behar duen.',
          title: 'Laburtatu azken saioa'
        },
        'catch-up-changes': {
          body: 'Erakutsi zer aldatu den repo honetan [date or commit] datatik, eta bereiztu portaera aldaketak birantzeekin eta formatu aldaketekin.',
          title: 'Jarri haria aldaketen berri'
        },
        'restore-context': {
          body: 'Berrezarri nire testuingurua [task] biltegitik eta oharrak: zer egiten du, nola probatzen da, eta non hausten da normalean.',
          title: 'Berrezarri nire testuingurua'
        },
        'code-review': {
          body: 'Berrikusi uneko aldaketa erregresio, bazterik galdu eta proba falta bilatzeko. Aurkituak larritasunaren arabera biltzen, fitxategia eta lerroa adierazita.',
          title: 'Kode berrikuspena'
        },
        'implementation-plan': {
          body: 'Idatzi inplementazio plan laburra kodea ukitu aurretik: fitxategiak, aldaketen hurruntza, arriskuak eta nola egiaztatzen den pauso bakoitza.',
          title: 'Inplementazio plana'
        },
        'explain-this': {
          body: 'Azaldu nola funtzionatzen duen eta erakutsi gako fitxategiak: sarrera puntua, datu fluxua eta ez-argia dena.',
          title: 'Azaldu kode hau'
        },
        'write-tests': {
          body: 'Idatzi aldaketa honi falta zaizkion probak, konponketa aurretik huts egiten duen bat barne. Exekutatu eta erakutsi emaitza.',
          title: 'Idatzi falta diren probak'
        },
        'find-bug': {
          body: 'Aurkitu zergatik gertatzen den [symptom]. Formatu hipotesi bat aldi bakoitzean, frogatu edo hildu neurketa baten bidez, eta soilik ondoren aldatu kodea.',
          title: 'Aurkitu akatsa'
        },
        'tighten-diff': {
          body: 'Murriztu aldaketa hau arazoa konpontzen duen txikiesten differa. Zerrendatu zer utziko zukezun eta zergatik.',
          title: 'Mantendu diffa txikia'
        },
        'scaffold-feature': {
          body: 'Eman egitura [feature] funtzioan: datu eredua, sarrera puntua, probak eta dokumentazioa. Aipatu sortzen duzun fitxategi bakoitza.',
          title: 'Eman egitura funtzio bati'
        },
        'write-readme': {
          body: 'Idatzi README bat honetarako: zer egiten du, nola exekutatzen den, nola egiaztatzen den funtzionatzen duela, eta zein muga ezagun dituen.',
          title: 'Idatzi READMEa'
        },
        'api-endpoint': {
          body: 'Gehitu [resource] baliabidearen endpointa: ibilbidea, balidazioa, errore kasuak eta kasu bakoitzeko proba. Jarraitu dauden patronei.',
          title: 'Gehitu endpoint bat'
        },
        'ui-component': {
          body: 'Eraiki [component] dauden primitibekin: kargatzen, hutsik, errore eta bete egoerak, plus teklatuaren bidezko sarbidea.',
          title: 'Eraiki UI osagai bat'
        },
        'sample-data': {
          body: 'Sortu lagun datu errealistikoak [entity] entitatearentzat: 20 errenkada UIak bizirik egin beharreko bazter kasuak agerian uzten dituztenak.',
          title: 'Sortu lagun datuak'
        },
        'rename-across': {
          body: 'Aldatu [old name] [new name] -ra, erabilitako non den, testak, dokumentazioa eta konfigurazioa barne. Erakutsi zerrenda editatu aurretik.',
          title: 'Aldatu kodean zehar'
        },
        'extract-function': {
          body: 'Aukeratu [block] funtzio izendaturiko testarekin. Mantendu portaera berdina eta azaldu izenaren egokia.',
          title: 'Aukeratu funtzioa'
        },
        'migrate-api': {
          body: 'Migraitu [call site] [new API]ra. Zerrendatu portaera desberdintasun guztiak eta testekin beti.',
          title: 'Migraitu API berrira'
        },
        'update-deps': {
          body: 'Eguneratu [dependency] bertsio berrien bateragarriagoa, egiaztapenak exekutatu eta zer huts egin du eta konpondu duen diff-a jakinarazi.',
          title: 'Eguneratu dependentziak'
        },
        'format-pass': {
          body: 'Exekutatu formatzailea [path]en banakako commit batean, hurrengo aldaketa irakurgarria izateko. Egiaztatu diff-a soilik formatzea dela.',
          title: 'Formatzailea bakarrik'
        },
        'tour-codebase': {
          body: 'Eman irakurketa bidaia kode honen: bost fitxategi, ordena egokia, esaldi bakar batekin.',
          title: 'Bidaia kodean'
        },
        'teach-concept': {
          body: 'Elaburatu [concept] nire [related thing] ezagutza hasierako, adibide bat eta harrapaldia.',
          title: 'Elaburatu kontzeptua'
        },
        'trace-dataflow': {
          body: 'Jarraitu [value] sarrera-tik biltegiratze eta errendatze arte. Izenbatu salto bakoitza fitxategi eta funtzio bidez.',
          title: 'Jarraitu datu-fluxua'
        },
        'quiz-me': {
          body: 'Galdera bost [topic]z, hurrenekoak zailagoak, eta azaldu erronkatuak.',
          title: 'Galdu'
        },
        'reading-list': {
          body: 'Eman zerrenda labur [topic]rako: iturburu nagusiak lehen, bakoitzaren erantzuna eta ez duena.',
          title: 'Kudeatu irakurketa zerrenda'
        },
        'profile-hotpath': {
          body: 'Profilatu [path or function] eta izenbatu hiru kostu nagusiak zenbakiekin. Ez aldatu ezer erabakiz.',
          title: 'Profilatu bide beroa'
        },
        'reduce-tokens': {
          body: 'Erantsi [prompt or request] token-kostua erdira, erantzuna aldatzen duten zatia galtzen ezik. Erakutsi aurre eta ondorengo.',
          title: 'Murriztu token-kostua'
        },
        'cache-plan': {
          body: 'Diseinatu cachea [call]rako: gakoa, baliogabetzea, zaharpen arriskua eta test bat, zahar irakurketa ez daitekeela adierazteko.',
          title: 'Gehitu cachea'
        },
        'query-tuning': {
          body: 'Egin [query] azkarrago eta erakutsi plana aurretik eta ondoren. Plana ez bada aldatzen, esan eta gelditu.',
          title: 'Ajustatu kontsulta'
        },
        'bundle-size': {
          body: 'Azaldu zer bultzatu [bundle] [size] handiz haztea eta kendu jarrera aldatu gabe. Froga tamainaren diferentzia.',
          title: 'Txikotu bundlea'
        },
        'set-tone': {
          body: 'Hemendik aurrera erantzun [tone, e.g. blunt and short] moduan. Mantendu kodea eta commitak ingeleraz.',
          title: 'Ezarri tonua'
        },
        'set-format': {
          body: 'Eman emaitza lehenik, gero gehienez hiru leru laguntzaile. Aurreko hitzik ez, laburpena ez amaieran.',
          title: 'Ezarri erantzunaren formatua'
        },
        'define-boundaries': {
          body: 'Gorde arau hauek projektu honetarako: beti [do this], inoiz ez [do that]. Aplikatu berriro galdeteko gabe.',
          title: 'Definitu egin eta ez egin'
        },
        'remember-context': {
          body: 'Gorde hau testuinguru iraunkor gisa: [fact]. Erabili itxaroak gabe etorkizuneko saioetan.',
          title: 'Gorde testuinguru hau'
        },
        'explain-my-style': {
          body: 'Irakurri nire azken mezuak eta deskribatu nire lan-estiloa bost puntuan, gero esan zer aldatu beharko den horra egokitzeko.',
          title: 'Irakurri nire estiloa'
        },
        'release-checklist': {
          body: 'Idatzi [version] berrikuntzaren zerrenda: zer egiaztatu den, zer bidaliko den, zer iragarri den eta zein den atzera egiteko abiarazlea.',
          title: 'Berrikuntzaren zerrenda'
        },
        'migration-plan': {
          body: 'Idatzi [change] migrazio-plana: pausuaren hurrenkera, zer dagoen segurki bi aldiz exekutatzeko, eta nola egiaztatu etapa bakoitza.',
          title: 'Migrazio-plana'
        },
        'test-plan': {
          body: 'Idatzi [feature] proba-plana: garrantzitsuak diren kasuak, test bat kasu bakoitzeko, eta zein idatziko zuke lehenik.',
          title: 'Proba-plana'
        },
        'risk-register': {
          body: 'Zerrendatu [plan] arriskuak, probabilitatearekin, eraginarekin eta seinale goiztiarren merkeena bakoitzeko.',
          title: 'Arriskuen erregistroa'
        },
        'rollback-plan': {
          body: 'Idatzi [change] atzera-egiteko plana: zein urrats zehatz, zer datu gorde behar den, eta nola frogarazi atzera-egitea funtzionatu duen.',
          title: 'Atzera-egiteko plana'
        },
        'debug-repro': {
          body: 'Sortu [bug] akatsaren erreprodukzio txikiena eta erakutsi huts egiten duela. Ez konpondu erreprodukzioa fidagarria izan arte.',
          title: 'Sortu erreprodukzio bat'
        },
        'read-stacktrace': {
          body: 'Irakurri pila-arrasto hau, izendatu gurea den lehen markoa eta esan kodea zer egoeratan zegoen une horretan.',
          title: 'Irakurri pila-arrastoa'
        },
        'flaky-test': {
          body: 'Aurkitu zergatik den [test] ezegonkorra: denborazkoa, egoera partekatua ala ingurunea da? Eman frogak eta gero konpondu kausa.',
          title: 'Menderatu proba ezegonkor bat'
        },
        'env-diff': {
          body: 'Konparatu [thing] funtzionatzen duen ingurunea huts egiten duenarekin: bertsioak, bideak, ingurune-aldagaiak, baimenak.',
          title: 'Konparatu inguruneak'
        },
        'recover-state': {
          body: 'Egoera hau hondatuta dago: [symptom]. Zehaztu zer dagoen oraindik osorik, egin babeskopia, eta gero konpondu urrats egiaztagarri bat aldi bakoitzean.',
          title: 'Berreskuratu hondatutako egoera bat'
        }
      }
    }
  },
  statusStack: {
    agents: 'AgentEAK',
    running: 'Exekutatzen',
    stop: 'Gelditu',
    dismiss: 'Utzi',
    coding: {
      title: 'Lan-zuhaitza',
      noBranch: 'Adarrrik ez',
      detached: 'Bereizita',
      clean: 'Garbitu',
      review: 'Berrikusi',
      close: 'Itxi',
      openChanges: 'Ireki aldaketak',
      openFile: 'Ireki fitxategia',
      stage: 'Gehitu',
      unstage: 'Kendu',
      stageAll: 'Gehitu guztiak',
      viewAsTree: 'Zuhaitza gisa ikusi',
      viewAsList: 'Zerrenda gisa ikusi',
      revert: 'Berrezteratzea',
      revertAll: 'Berrezteratu guztiak',
      revertConfirm:
        'Fitxategi honetako aldaketak baztutu eta commit-eko egoerara berrezteratzea? Hori ezin da desegin.',
      revertAllConfirm:
        'Aldaketa guztiak baztutu eta fitxategiak commit-eko egoerara berrezteratzea? Hori ezin da desegin.',
      staged: 'Gordailuan',
      noChanges: 'Aldaketak ez daude',
      notRepo: 'Ez da git repositoriorik',
      noDiff: 'Erakusteko diferentziarik ez dago',
      scopeUncommitted: 'Commitgabe',
      scopeBranch: 'Adarra',
      scopeLastTurn: 'Azken txanda',
      commit: 'Eman commit-a',
      commitAndPush: 'Eman commit eta push',
      generateCommitMessage: 'Sortu commit mezua',
      stopGenerating: 'Gelditu generatzen',
      createPr: 'Sortu PR-a',
      openPr: 'Ireki PR-a',
      ghMissing: 'Instalatu GitHub CLI-a (gh) eta hasi saioan PR-ak irekeko',
      agentShip: 'Eskatu OpenAmer-ek PR-a ireki',
      agentShipPrompt:
        'Berrikusi uneko aldaketak, egin commit-a conventional-commit mezu argi batekin, push adarra eta ireki pull request-a.',
      newBranch: 'Adar berria',
      worktrees: 'Lan zuhaitzak',
      changed: count => `${count} aldatuta`,
      ahead: count => `${count} aurreratuta`,
      behind: count => `${count} atzeratuta`,
      commitPlaceholder: 'Mezua (⌘↵ bidaltzeko)',
      branchOffFrom: base => `Adar berria ${base}-(r)en`,
      switchTo: branch => `Pasatu ${branch}-(r)a`,
      switchFailed: branch => `Ezin izan da ${branch}-(r)a aldatu`
    },
    background: count => `${count} Atzeko planoa`,
    subagents: count => `${count} Azpiagentea${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Zereginak ${done}/${total}`,
    exit: code => `irteera ${code}`
  },
  updates: {
    stages: {
      idle: 'Prestatzen…',
      prepare: 'Prestatzen…',
      fetch: 'Deskargatzen…',
      pull: 'Ia prest!',
      pydeps: 'Amaitzen…',
      update: 'OpenAmer eguneratzen…',
      rebuild: 'Mahaigaineko aplikazioa berriro eraikitzen…',
      restart: 'OpenAmer berrriro abian jartzen…',
      done: 'Eguneraketa osatuta',
      manual: 'Eguneratu terminaletik',
      guiSkew: 'Eguneratu mahai aplikazioa',
      error: 'Eguneraketa pausatuta'
    },
    checking: 'Eguneraketak bilatzen…',
    checkFailedTitle: 'Eguneraketak ezin izan ditu egiaztatu',
    tryAgain: 'Saiatu berriro',
    notAvailableTitle: 'Eguneraketa ez dago eskuragarri',
    unsupportedMessage: 'OpenAmer aplikazioaren barruan ezin da bere burua eguneratu.',
    connectionRetry: 'Egiaztatu zure konexioa eta saiatu berriro.',
    latestBody: 'Azken bertsioa erabiltzen ari zara.',
    latestBodyBackend: 'Atzealdeko zerbitzuak azken bertsioa erabiltzen du.',
    allSetTitle: 'Denak prest',
    availableTitle: 'Eguneraketa berria eskuragarri',
    availableBody: 'OpenAmer-en bertsio berria instalatzeko prest dago.',
    availableTitleBackend: 'Atzealdeko zerbitzuaren eguneraketa eskuragarri',
    availableBodyBackend: 'Konektatutako OpenAmer atzealdeko zerbitzuaren bertsio berri bat instalatzeko prest dago.',
    availableBodyNoChangelog:
      'Bertsio berri bat instalatzeko prest dago. Bertsio oharrak ez daude eskuragarri instalazio mota honetarako.',
    updateNow: 'Eguneratu orain',
    maybeLater: 'Agian geroago',
    manualTitle: 'Eguneratu terminaletik',
    manualBody:
      'OpenAmer komando lerotik instalatu zenuen, beraz eguneraketak ere han egiten dira. Itsasi hau terminalera:',
    manualPickedUp: 'OpenAmer-ek bertsio berria hurrengo aldiz abiaraztean hartu egingo du.',
    guiSkewTitle: 'Eguneratu mahai aplikazioa',
    guiSkewBody:
      'Atzealdekoa eguneratu zen, baina mahai aplikazioaren paketea ez zen aldatu. Eguneratu edo berreinstalatu OpenAmer mahai aplikazioa (zure AppImage / .deb / .rpm) bat datorrekin.',
    copy: 'Kopiatu',
    copied: 'Kopiatuta',
    done: 'Eginda',
    applyingBody:
      'OpenAmer eguneratzaileak bere leiho batean hartzen du esku eta amaitzean OpenAmer automatikoki irekitzen du. Mesedez, ez ireki OpenAmer berriro eguneratzen ari den bitartean.',
    applyingBodyBackend:
      'Atzealdeko zerbitzariak eguneraket aplikatzen du eta berriderrituko da. OpenAmer automatikoki berriro konektatuko da itzuli duenean.',
    applyingClose:
      'Leiho hau itxiko da eguneraketak funtzionatzen duen bitartean, eta gero OpenAmer bere kabiez irekitako da.',
    errorTitle: 'Eguneraketa amaitu gabe',
    errorBody: 'Lasai — ezer galdu ez zen. Orain berriro saia zaitezke.',
    notNow: 'Oraind ez',
    applyStatus: {
      preparing: 'Atzealdekoa eguneratzen…',
      pulling: 'Atzealdekoa eguneratzen…',
      restarting: 'Atzealdekoa berriderritzen eguneraketak kargatzeko…',
      notAvailable: 'Eguneraketa ez dago eskuragarri atzealdeko zerbitzari honek.',
      failed: 'Atzealdeko zerbitzariaren eguneraketa huts egin du.',
      noReturn:
        'Zerbitzariak ez du berriro linean etorri. Eguneraketa ez da osatu dugunean — egiaztatu zerbitzariaren ostalaria.'
    },
    appErrors: {
      updateLocked:
        'Eguneraketa bertan behera utzi da: beste OpenAmer leiho batek edo `openamer` terminal bat exekutatzen ari denak instalazio hau irekita mantentz du. Itxi eta saiatu berriro.',
      updateFailed: 'Eguneraketa ez da osatu. Ez kezkatu — ezer ez da galdu. Orain saiatu zaitezke berriro.'
    },
    moreChanges: count => `+ ${count} aldaketa${count === 1 ? '' : 's'} gehiago barne.`
  },
  install: {
    stageStates: {
      pending: 'Zain',
      running: 'Instalatzen',
      succeeded: 'Eginda',
      skipped: 'Saltatuta',
      failed: 'Hutsik'
    },
    oneTimeTitle: 'OpenAmer-ek behin-behineko instalazioa behar du',
    installCommand: 'Instalatzeko komandoa',
    copyCommand: 'Kopiatzeko komandoa',
    viewDocs: 'Instalatzeko dokumentazioa ikusi',
    installTo: 'Honetan instalatuko da',
    retryAfterRun: 'Exekutatu dut -- berriro saiatu',
    setupChoiceTitle: 'OpenAmer Desktop-a konfiguratu',
    setupChoiceDesc:
      'Konektatu aplikazio hau jada exekutatzen ari zaren OpenAmer gateway batera, edo instalatu OpenAmer lokalki ordenagailu honetan.',
    connectExistingTitle: 'Konektatu existitzen den OpenAmer-era',
    connectExistingShort: 'Existitzen denarekin konektatu',
    connectExistingDesc:
      'Erabili saio-token baten edo browserreko saioaren bidezko urruneko zerbitzari bat. Ez da lokaleko instalaziorik hasiko.',
    installLocalTitle: 'Instalatu OpenAmer lokalki',
    installLocalDesc: 'Download OpenAmer, sortu bere Python ingurunea eta exekutatu backend-a ordenagailu honetan.',
    localStartUnavailable: 'Hasiera ez izan daiteke abian. Berrezarri OpenAmer Desktop eta saiatu berriro.',
    remoteSetupTitle: 'Konektatu existitzen den OpenAmer-era',
    remoteSetupDesc:
      'Sartu zure gateway URL-a. OpenAmer Desktop-ek detektatuko du token edo browserreko saioa behar duen.',
    remoteUrlTitle: 'Gateway URL-a',
    remoteUrlDesc: 'Erabili OpenAmer gatewayaren oinarrizko URL-a, barneko sarbidean https:// barne.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Gateway-autentifikazioa detektatzen...',
    probeError: 'Ezin izan da OpenAmer gateway horretara iritsi.',
    identityProvider: 'zure identitatearen hornitzailea',
    authTitle: 'Autentifikazioa',
    authSignedIn: 'Browserreko saioa amaitu da.',
    connected: 'Konektatuta',
    signIn: 'Saioa hasi',
    enterUrlFirst: 'Lehenik, sartu gateway URL bat.',
    signInIncomplete: 'Saioaren leihoa itxi da autentifikazioa amaitu baino lehen.',
    tokenTitle: 'Saio token-a',
    tokenDesc: 'Itsatsi saio token-a urruneko gateway-aren .env fitxategitik.',
    pasteSessionToken: 'Itsatsi saio token-a',
    incompleteSignInTest: 'Saioa hasi OAuth bidezko atzitzen duen gateway hau probatu aurretik.',
    incompleteTokenTest: 'Sartu saio-tokena pasagunea probatu aurretik.',
    testConnection: 'Probatu konexioa',
    applyRemote: 'Ezarri eta berriro konektatu',
    backToSetup: 'Atzera',
    failedTitle: 'Instalazioak huts egin du',
    settingUpTitle: 'OpenAmer Agentea konfiguratzen',
    finishingTitle: 'Amaintzen',
    failedDesc:
      'Instalazioaren urratsetako bat huts egin du. Windows-en, beste OpenAmer CLI edo mahaigaineko instantzia bat exekutatzen ari bada gertatu daiteke. Gelditzu exekutatzen ari diren OpenAmer instantziak, eta saiatu berriro. Ikusi detaileak behean edo mahaigaineko log-ean transkripzio osoa.',
    activeDesc:
      'Hau behin beteko konfigurazioa da. OpenAmer instalatzailea dependentziak deskargatzen eta zure makinan konfiguratzen ari da. Hurrengo abiaraztek ezabatuko du urrats hau.',
    fetchingManifest: 'Instalatzailearen manifestua jasotzen...',
    error: 'Errorea',
    hideOutput: 'Ezkutatu instalatzailearen irteera',
    showOutput: 'Erakutsi instalatzailearen irteera',
    noOutput: 'Oraindik irteerarik ez.',
    cancelling: 'Bertan behera uzten...',
    cancelInstall: 'Utzi instalazioa',
    transcriptSaved: 'Transkripzio osoa honetan gorde da:',
    copiedOutput: 'Kopiatuta!',
    copyOutput: 'Kopiatu irteera',
    reloadRetry: 'Kargatu berriro eta saiatu berriro',
    unsupportedDesc: platform =>
      `Lehen abiarazteko instalazio automatikoa ez dago erabilgarri ${platform} plataforman oraindik. Ireki terminala eta exekutatu beheko komandoa; ondoren, abiarazi berriro aplikazio hau. Hurrengo abiarazteetan urrats hau saltatuko da.`,
    authNeedsOauth: provider => `Hasi saioa ${provider} zerbitzuan atebide hau probatu aurretik.`,
    signInWith: provider => `Hasi saioa ${provider} zerbitzuan`,
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} zerbitzura konektatuta.`,
    progress: (completed, total) => `${completed} / ${total} urrats osatuta`,
    currentStage: stage => ` -- orain: ${stage}`,
    lines: count => `${count} lerro${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Ezartzeko OpenAmer Agent-ekin konfiguratuko dugu',
    headerDesc: 'Konektatu modeloaren hornitzaile bat txat baten hasteko. Aukera gehienak klik batean egiten dira.',
    preparingInstall: 'OpenAmer instalatzen amitzen ari da. Lehen aldiz normalean minutu bat baino gutxiago izaten da.',
    starting: 'OpenAmer hastea…',
    lookingUpProviders: 'Hornitzaileak bilatzen…',
    collapse: 'Bildu',
    otherProviders: 'Beste hornitzaileak',
    haveApiKey: 'API gakoa dut',
    chooseLater: 'Hornitzailea geroago aukeratuko dut',
    recommended: 'Gomendatuta',
    connected: 'Konektatuta',
    featuredPitch: 'Sailkapide bat, 300+ mugarri modelo — OpenAmer erabiltzeko gomendatutako modua',
    fireworksPitch: 'Zuzeneko modelo APIa — Fireworks-en ostatutako mugarri modeloak',
    openRouterPitch: 'Gako bat, ehun modelo — aukera sendoa',
    apiKeyOptions: {
      fireworks: {
        short: 'zuzeneko modelo APIa',
        description: 'Fireworks AI-etan ostatutako modeloekan zuzeneko sarbidea.'
      },
      openrouter: {
        short: 'gako bat, asko modelo',
        description: 'Ehun modelo ostatzen ditu gako bakarrean. Aukera ona instalazio berrietarako.'
      },
      openai: {
        short: 'GPT mailako modeloak',
        description: 'OpenAI modeloekan zuzeneko sarbidea.'
      },
      gemini: {
        short: 'Gemini modeloak',
        description: 'Google Gemini modeletara zuzeneko sarbidea.'
      },
      xai: {
        short: 'Grok modeloak',
        description: 'xAI Grok modeletara zuzeneko sarbidea.'
      },
      local: {
        short: 'Ostatuan ohiratuta',
        description:
          'Eman OpenAmer-ri tokiko edo ostatuan ohiratutako OpenAI bateragarriko endpoint bat (vLLM, llama.cpp, Ollama, etc.).'
      }
    },
    backToSignIn: 'Itzuli saio-hasierara',
    getKey: 'Lortu gakoa',
    replaceCurrent: 'Ordezkatu uneko balioa',
    pasteApiKey: 'Itsasi API gakoa',
    localApiKeyPlaceholder: 'API gakoa (aukerakoa — zure endpointak bat eskatzen badu)',
    couldNotSave: 'Ezin izan da kredentziala gorde.',
    connecting: 'Konektatzen',
    update: 'Eguneratu',
    flowSubtitles: {
      pkce: 'Irekitzen du zure nabigadorea saioa hasteko, eta gero hemen jarraitzen du',
      device_code: 'Irekitzen du zure nabigadorean egiaztapen-orri bat — OpenAmer automatikoki konektatzen da',
      external: 'Saioa hasi behin zure terminalean, eta itzuli txatetara'
    },
    signInFailed: 'Saio-hasteak huts egin du. Saiatu berriro.',
    pickDifferentProvider: 'Aukeratu beste hornitzaile bat',
    authorizeThere: 'Baimendu OpenAmer hango.',
    copyAuthCode: 'Kopiatu autorizazio-kodea eta itsatsi behealde.',
    pasteAuthCode: 'Itsatsi autorizazio-kodea',
    reopenAuthPage: 'Ireki berriro autorizazio-orrialdea',
    reopenSignInPage: 'Ireki berriro saio-hasiera-orrialdea',
    waitingAuthorize: 'Zure autorizazioa zainik...',
    signedIn: 'Saioa egin dut',
    reopenVerification: 'Ireki berriro egiaztapen-orrialdea',
    copy: 'Kopiatu',
    defaultModel: 'Lehenetsitako modeloa',
    freeTier: 'Doako maila',
    free: 'Doako',
    change: 'Aldatu',
    startChatting: 'Hasi',
    startingSignIn: provider => `${provider} zerbitzuan saioa hasten...`,
    verifyingCode: provider => `Zure kodea ${provider} zerbitzuarekin egiaztatzen...`,
    connectedProvider: provider => `${provider} konektatuta`,
    connectedPicking: provider => `${provider} konektatuta. Eredu lehenetsia hautatzen...`,
    signInWith: provider => `Hasi saioa ${provider} bidez`,
    openedBrowser: provider => `${provider} ireki dugu zure arakatzailean.`,
    autoBrowser: provider =>
      `${provider} ireki dugu zure arakatzailean. Eman baimena OpenAmer-i bertan eta automatikoki konektatuko zara; ez duzu ezer kopiatu edo itsatsi behar.`,
    externalPending: provider =>
      `${provider} zerbitzuak bere CLI propioa erabiltzen du saioa hasteko. Exekutatu komando hau terminal batean, itzuli eta hautatu "Saioa hasi dut":`,
    deviceCodeOpened: provider => `${provider} ireki dugu zure arakatzailean. Sartu kode hau bertan:`,
    pro: 'Profesionala',
    price: (input, output) => `${input} sarreran / ${output} irteeran Mtok bakoitzeko`,
    docs: provider => `${provider} dokumentazioa`
  },
  modelPicker: {
    title: 'Aldatu modeloa',
    current: 'unekoa:',
    unknown: 'ezaguna',
    search: 'Iragazi hornitzaileak eta modeloak...',
    noModels: 'Ez da modeloenik aurkitu.',
    addProvider: 'Gehitu hornitzailea',
    loadFailed: 'Ezin izan da modeloak kargatu',
    noAuthenticatedProviders: 'Ez dago autentikaturako hornitzailerik.',
    proNeedsSubscription: 'Pro modeloek OpenAmer harpidetura ordaindu bat behar dute.',
    free: 'Doan',
    freeTier: 'Doako maila',
    priceTitle: 'Sarrera/Irteera prezioa milioi tokeneko',
    wasPrice: 'zen',
    pro: 'Profesionala'
  },
  modelVisibility: {
    title: 'Modeloak',
    search: 'Bilatu modeloak',
    noAuthenticatedProviders: 'Ez dago autentikaturako hornitzailerik.',
    addProvider: 'Gehitu hornitzailea…'
  },
  shell: {
    windowControls: 'Leihoen kontrolak',
    paneControls: 'Panelen kontrolak',
    appControls: 'Aplikazioaren kontrolak',
    modelMenu: {
      search: 'Bilatu modeloak',
      noModels: 'Ez da modelo aurkiturik',
      editModels: 'Editatu modeloak…',
      refreshModels: 'Berritsi modeloak',
      fast: 'Bizkorra'
    },
    modelOptions: {
      noOptions: 'Modelorentzik aukerarik ez',
      options: 'Aukerak',
      thinking: 'Pentsatzen',
      fast: 'Azkarra',
      effort: 'Esfortzua',
      minimal: 'Gutxienekoa',
      low: 'Txikia',
      medium: 'Ertaina',
      high: 'Handia',
      xhigh: 'Extra handia',
      max: 'Gehienezkoa',
      updateFailed: 'Ezin izan da modelaren aukera eguneratu',
      fastFailed: 'Ezin izan da azkarreko modua eguneratu',
      ultra: 'Gorena'
    },
    gatewayMenu: {
      gateway: 'Ate-irarbidea',
      connected: 'Konektatuta',
      connecting: 'Konektatzen',
      offline: 'Konexiorik gabe',
      inferenceReady: 'Inferentzia prest',
      inferenceNotReady: 'Inferentzia ez prest',
      checkingInference: 'Inferentzia egiaztatzen',
      disconnected: 'Deskonektatuta',
      openSystem: 'Sistem panelera ireki',
      recentActivity: 'Azken jarduera',
      viewAllLogs: 'Ikusi erregistro guztiak →',
      messagingPlatforms: 'Mensajezko plataformak',
      connection: label => `Konexioa: ${label}`
    },
    approvalMode: {
      title: 'Onarpen modua',
      manual: 'Esku manuala',
      manualDescription: 'Eman ondorren jarduerak onartu aurretik',
      smart: 'Adimena',
      smartDescription: 'Automatikoki ebaluatu eta beharrezkoa denean galdetu',
      off: 'Itzalita',
      offDescription: 'Onarpen-eskaerak gabe exekutatu',
      ariaLabel: mode => `Onarpen modua: ${mode}`
    },
    statusbar: {
      unknown: 'Ezezaguna',
      restart: 'Berrabiarazi',
      update: 'Eguneratu',
      updateInProgress: 'Eguneraketa egiten',
      closeCommandCenter: 'Command Center itxi',
      openCommandCenter: 'Command Center ireki',
      showTerminal: 'Terminala erakutsi',
      hideTerminal: 'Terminala ezkutatu',
      gateway: 'Ate-irubidea',
      gatewayReady: 'prest',
      gatewayNeedsSetup: 'konfigurazioa behar du',
      gatewayChecking: 'egiaztatzen',
      gatewayConnecting: 'konektatzen',
      gatewayOffline: 'linean kanpo',
      gatewayRestarting: 'berresten…',
      gatewayTitle: 'OpenAmer inferentzia-ate-irubidearen egoera',
      agents: 'Agenteak',
      closeAgents: 'Itxsi agenteak',
      openAgents: 'Ireki agenteak',
      openCron: 'Ireki cron lanak',
      webhooks: 'Webhookak',
      openWebhooks: 'Ireki webhookak',
      starmap: 'Memoria-grafoa',
      openStarmap: 'Ireki memoria-grafoa',
      turnRunning: 'Exekutatzen',
      currentTurnElapsed: 'Txanda honetan igorritako denbora',
      contextUsage: 'Kontextuaren erabilera',
      contextUsagePanel: {
        categories: {
          conversation: 'Elkarrizketa',
          memory: 'Memoria',
          rules: 'Arauak',
          skills: 'Gaitasunak',
          subagent_definitions: 'Azpiordeko definizioak',
          system_prompt: 'Sistemaren prompt',
          tool_definitions: 'Tresnen definizioak',
          mcp: 'MCP'
        },
        empty: 'Oraindik ez dago kontextuko daturik',
        loading: 'Xehapena kargatzen…',
        title: 'Kontextuaren erabilera',
        percentFull: percent => `${percent}% beteta`,
        tokenSummary: (used, max) => `${used} / ${max} token`
      },
      openContextUsage: 'Ireki kontextuaren erabilera-xehapena',
      session: 'Saioa',
      runtimeSessionElapsed: 'Exekuzio-saioaren iraupena',
      modelNone: 'bat ere ez',
      noModel: 'modelorik ez',
      switchModel: 'Modeloa aldatu',
      openModelPicker: 'Ireki modelo-hautzailea',
      modelPinned: 'zuk itsosia; txat berriek hau erabiliko dute ezarpenen ordezko gisa',
      commitsBehind: (count, branch) => `${count} bidalketa${count === 1 ? '' : 's'} atzetik: ${branch}`,
      desktopVersion: version => `OpenAmer mahaigaina, ${version} bertsioa`,
      backendVersion: version => `Atzealdea, ${version} bertsioa`,
      clientLabel: version => `Bezeroa, ${version} bertsioa`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Urrunekoa: ${host}`,
      connectionCloud: host => `Hodeia: ${host}`,
      connectionCloudTooltip: host => `OpenAmer hodeira konektatuta: ${host} · egin klik kudeatzeko`,
      connectionSshTooltip: host => `SSH bidez konektatuta: ${host} · egin klik kudeatzeko`,
      connectionRemoteTooltip: host => `Urruneko atzealdera konektatuta: ${host} · egin klik kudeatzeko`,
      backendLabel: version => `Atzealdea, ${version} bertsioa`,
      commit: sha => `Bidalketa: ${sha}`,
      branch: branch => `adarra ${branch}`,
      subagents: count => `${count} azpiagente${count === 1 ? '' : 's'}`,
      failed: count => `${count} huts eginda`,
      running: count => `${count} martxan`,
      cron: 'Programazioa',
      yoloOn:
        'YOLO aktibatuta — komando arriskutsuak automatikoki onartzen dira. Egin klik desaktibatzeko. Maius+klik eginez, globalki aktibatu edo desaktibatzen da.',
      yoloOff:
        'YOLO desaktibatuta — egin klik komando arriskutsuak automatikoki onartzeko. Maius+klik eginez, globalki aktibatu edo desaktibatzen da.',
      modelTitle: (provider, model) => `Eredua · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Eskuin barra',
    panelsAria: 'Eskuin barren panelak',
    files: 'Fitxategi sistema',
    terminal: 'Terminala',
    noFolderSelected: 'Ez da karpetarik hautatuta',
    changeCwdTitle: 'Aldatu lan-direktorioa',
    remotePickerTitle: 'Aukeratu karpeta urrunekoa',
    remotePickerDescription: 'Arrigoratu karpetak konektatutako atzealdean.',
    remotePickerSelect: 'Hautatu karpeta',
    openFolder: 'Ireki karpeta',
    refreshTree: 'Freskatu zuhaitza',
    collapseAll: 'Bildu karpeta guztiak',
    previewUnavailable: 'Aurreikusiak ez daude eskuragarri',
    noProjectTitle: 'Proiekturik ez',
    noProjectBody: 'Ireki proyektu bat bere fitxategiak aratzeko eta aldaketak berrazteratzeko.',
    noProjectOpen: 'Ez dago projekturik irekita',
    noDiffs: 'Aldaketarik ez',
    unreadableTitle: 'Irakurgaitza',
    emptyTitle: 'Hutsik',
    emptyBody: 'Paper hau hutsik dago.',
    treeErrorTitle: 'Zuhaitz-akatsa',
    treeErrorBody: 'Karpeta hau bistaratzean, fitxategi-zuhaitzak errore bat izan du.',
    tryAgain: 'Saiatu berriro',
    loadingTree: 'Fitxategi-zuhaitza kargatzen',
    loadingFiles: 'Fitxategiak kargatzen',
    terminalHide: 'Terminala ezkutatu',
    terminalsAria: 'Terminalak',
    terminalNew: 'Terminal berria',
    terminalCloseOthers: 'Besteak itxi',
    terminalCloseAll: 'Denak itxi',
    addToChat: 'Txatetara gehitu',
    folderTip: cwd => `${cwd} — egin klik karpeta aldatzeko`,
    couldNotPreview: path => `Ezin izan da ${path} aurreikusi`,
    unreadableBody: error => `Ezin izan da karpeta hau irakurri (${error}).`
  },
  preview: {
    tab: 'Aurreikusi',
    closeOthers: 'Besteak itxi',
    closeToRight: 'Eskumara itxi',
    closeAll: 'Denak itxi',
    closePane: 'Aurreikusizko panelia itxi',
    loading: 'Aurreikusia kargatzen',
    unavailable: 'Aurreikusia ez da eskuragarri',
    opening: 'Ikitzen...',
    hide: 'Ezkutatu',
    openPreview: 'Aurreikusketa ireki',
    openInBrowser: 'Arakatzailearen ireki',
    sourceLineTitle: 'Aukeratzeko klik egin · shift-click egin hedatzeko · arrastatu konpositziora',
    source: 'ITURRIA',
    renderedPreview: 'AURREIKUSKETA',
    diff: 'DIFERENTZIA',
    unknownSize: 'Tamaina ezezaguna',
    binaryTitle: 'Hau fitxategi bitarria izan daiteke',
    largeTitle: 'Fitxategi hau handia da',
    previewAnyway: 'Aurreikusketa egin oraindik',
    truncated: 'Lehenengo 512 KB erakusten dira.',
    noInlineTitle: 'Lerro barruko aurreikusketarik ez dago',
    edit: 'Editatu',
    editing: 'Editatzen',
    unsavedChanges: 'Gorde gabeko aldaketak',
    diskChangedTitle: 'Fitxategia diskoan aldatu da',
    diskChangedBody:
      'Fitxategi hau aldatu da ireki zinutetik. Zure bertsioare gainidatzi nahi duzu, edo zure aldaketak baztutu eta berriro kargatu?',
    overwrite: 'Gainez idatzi',
    discardReload: 'Uko egin eta berriz kargatu',
    console: {
      deselect: 'Desegin hautapena',
      select: 'Hautatu sarrera',
      copyFailed: 'Ezin izan da kontsolearen irteiera kopiatu',
      copyEntry: 'Kopiatu sarrera hau',
      sendEntry: 'Bidali sarrera hau txatera',
      resize: 'Aldatu kontsolearen aurreikuskizaren tamaina',
      title: 'Kontsolearen aurreikuskiza',
      sendToChat: 'Bidali txatera',
      copySelected: 'Kopiatu hautapena arbelera',
      copyAll: 'Kopiatu dena arbelera',
      copy: 'Kopiatu',
      clear: 'Garbitu',
      empty: 'Oraindik ez da kontsole mezurik.',
      promptHeader: 'Kontsolearen aurreikuskiza:',
      sentTitle: 'Txatera bidalita',
      messages: count => `${count} kontsola-mezu`,
      selected: count => `${count} hautatuta`,
      sentMessage: count => `${count} erregistro-sarrera${count === 1 ? 'y' : 'ies'} gehitu dira idazketa-eremura`
    },
    web: {
      appFailedToBoot: 'Aurreikuskizaren aplikazioak ezin izan du abiarazi',
      serverNotFound: 'Zerbitzaria aurkitu ez da',
      failedToLoad: 'Aurreikuskiza kargatu ezin izan da',
      tryAgain: 'Saiatu berriro',
      restarting: 'OpenAmer berrrestartatzen...',
      askRestart: 'Eskatu OpenAmer-ek zerbitzaria berrrestartatzea',
      restartingTitle: 'Aurreikuskizuneko zerbitzaria berrrestartatzen',
      restartingMessage: 'OpenAmer atzealdean lan egiten ari da. Jarraitu aurreikuskizuneko kontsolaren aurrerapena.',
      restartFailed: 'Zerbitzariaren berrrestartatzea hutsun egin du',
      hideConsole: 'Ezkutatu aurreikuskizuneko kontsola',
      showConsole: 'Erakutsi aurreikuskizuneko kontsola',
      hideDevTools: 'Ezkutatu aurreikuskizuneko DevTools',
      openDevTools: 'Ireki aurreikuskizuneko DevTools',
      unknownError: 'egin ezagututako errorea',
      restartedTitle: 'Aurreikuskizuneko zerbitzaria berrrestartatu da',
      reloadingNow: 'Aurreikuskizuna orain birkargatzen.',
      restartFailedTitle: 'Aurreikuskizunaren berrrestartatzea hutsun egin du',
      restartFailedMessage: 'OpenAmer-ek ezin izan du zerbitzaria berrrestartatu.',
      stillWorking:
        'OpenAmer oraindik lanean dago, baina berrrestartatzearen emaitzarik ez da oraindik iritsi. Zerbitzariaren komandoa aurreko planan egiten egon daiteke.',
      workspaceReloading: 'Laneko area aldatu da, aurreikuskizuna birkargatzen',
      moduleMimeDescription:
        'Moduluen script-ak MIME mota okerreaz zerbitzatu dira. Honek normalean esan nahi duen estatikako fitxategi zerbitzari bat Vite/React aplikazioa zerbitzatu dela, ez ordenuko garapen zerbitzaria.',
      unreachableDescription: 'Aurreikuskizuneko ordua ezin izan da hartu.',
      fallbackTitle: 'Aurreikuskizuna',
      lookingRestart: taskId => `OpenAmer berrabiarazteko aurrebista-zerbitzari baten bila dabil (${taskId})`,
      startRestartFailed: message => `Ezin izan da zerbitzariaren berrabiaraztea hasi: ${message}`,
      finishedRestarting: message =>
        `OpenAmer-ek aurrebista-zerbitzaria berrabiarazi du${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Zerbitzaria berrabiarazteak huts egin du: ${message}`,
      fileChanged: url => `Fitxategia aldatu da, aurrebista birkargatzen: ${url}`,
      filesChanged: (count, url) => `${count} fitxategi-aldaketa, aurrebista birkargatzen: ${url}`,
      watchFailed: message => `Ezin izan da aurrebista-fitxategia monitorizatu: ${message}`,
      loadFailedConsole: (code, message) => `Kargatzeak huts egin du${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Ireki ${url}`
    },
    closeTab: label => `Itxi ${label}`,
    linkHint: '⌘/Ctrl-klik aurrebista-panela ikusteko',
    binaryBody: label => `${label} aurreikustean testu irakurgaitza ager daiteke.`,
    largeBody: (label, size) =>
      `${label} fitxategiak ${size} ditu. OpenAmer-ek lehen 512 KB-ak soilik erakutsiko ditu.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} testuinguru gisa erants daiteke oraindik.`,
    saveFailed: message => `Ezin izan da gorde: ${message}`
  },
  zones: {
    showHeader: 'Erakutsi gobalaria',
    hideHeader: 'Ezkutatu gobalaria',
    minimize: 'Minimizatu',
    restore: 'Lehenera itzuli',
    closeRunningTitle: 'Itxi une honetan exekutatzen ari den fitxa?',
    closeRunningBody:
      'Txat honek oraindik lan egiten du (edo zure erantzunaren zain dago). Fitxa itxita, ezkutatuko da — saioak bere aurrerapena gorde eta aldeko barran berri ireki dezakezu.',
    closeRunningConfirm: 'Itxi fitxa',
    closeOthers: 'Itxi besteak',
    closeToRight: 'Itxi eskuinaldekoak',
    closeAll: 'Itxi denak',
    newSessionTab: 'Saio berriko fitxa',
    dirUp: 'gora',
    dirDown: 'behera',
    dirLeft: 'ezkerra',
    dirRight: 'eskuina',
    pluginDisabledBody: 'Berriro aktibatu ezazu Ezarpenak → Pluginak atalean, panela berrezkuratzeko.',
    editTitle: 'Kokapenak',
    editHint: 'Hautatu kokapena edo arrastatu panelak eremuen artean. Eremu bat zatitzeko, eskuin klik egin.',
    reset: 'Berrezarri',
    templates: 'Txantiloiak',
    custom: 'Pertsonalizatua',
    newGridLayout: 'Berri grid-egitura',
    saveCurrentAs: 'Gorde uneko antolaketa txantiloi gisa',
    nameLayoutPlaceholder: 'Izendatu layout hau…',
    zoneEditorTitle: 'Zonen editorea',
    editorHintPre: 'klik zatitzeko ·',
    editorHintPost: 'linea biratzen du · zonetan zehar arrastatu elkartu · elkako ertzak arrastatu tamainatzeko',
    templateColumns: 'Sutik',
    templateRows: 'Errenkada',
    templateGrid: 'Sarea',
    templatePriority: 'Lehenatasuna',
    saveApply: 'Gorde eta aplikatu',
    notExpressible: 'antolaketa honek pinwheel moduan elkarlotzen du — oraindik ez da adierazgarri gisa adierazi',
    split: dir => `Zatitu ${dir}`,
    move: dir => `Mugitu ${dir}`,
    pluginDisabled: pluginId => `"${pluginId}" plugina desgaituta`,
    missingPane: paneId => `panela falta da: ${paneId}`,
    deletePreset: name => `Ezabatu ${name}`,
    zoneTag: index => `${index} eremua`,
    mergeZones: count => `Batu ${count} eremu`,
    customZoneName: count => `${count} eremuko pertsonalizatua`,
    layoutNamePlaceholder: fallback => `Diseinuaren izena (${fallback})`,
    zoneCount: count => `${count} eremu`
  },
  assistant: {
    thread: {
      loadingSession: 'Saioa kargatzen',
      showEarlier: 'Erakutsi lehenagoko mezuak',
      loadingResponse: 'OpenAmer erantzuna kargatzen ari da',
      thinking: 'Pentsatzen',
      copy: 'Kopiatu',
      refresh: 'Berriro kargatu',
      moreActions: 'Ekintza gehiago',
      branchNewChat: 'Adar berrian',
      dismissError: 'Errorea baztertu',
      readAloudFailed: 'Osoz irakurtzea huts egin du',
      preparingAudio: 'Audioa prestatzen…',
      stopReading: 'Irakurtzeari utzi',
      readAloud: 'Osoz irakurri',
      editMessage: 'Mezua editatu',
      expandMessage: 'Mezua zabaldu',
      scrollToBottom: 'Joan azkarrera',
      stop: 'Gelditu',
      restorePrevious: 'Aurreko egonlekua berrezarri',
      restoreCheckpoint: 'Egonlekua berrezarri',
      restoreFromHere: 'Egonlekua berrezarri — berrerri emanaldi honetatik',
      restoreTitle: 'Egonleku honetara berrezarri?',
      restoreBody:
        'Emanaldi honen ondoren dagoen guztia ezabatzen da elkarrizketatik, eta emanaldiak hemendik berriro hasten dira.',
      restoreConfirm: 'Berrezarri eta berrerri',
      restoreNext: 'Hurrengo egonlekua berrezarri',
      goForward: 'Joan aurrera',
      sendEdited: 'Editatutako mezua bidali',
      attachingFile: 'Atxikitzen…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Gaur, ${time}`,
      yesterday: time => `Atzo, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gatewaya ez dago konektatuta',
      sendFailed: 'Ezin izan da baimen-erantzuna bidali',
      run: 'Exekutatu',
      command: 'Komandoa',
      moreOptions: 'Baimen-estu gehiago',
      allowSession: 'Baimendu saio hau',
      alwaysAllowMenu: 'Bai, beti baimendu…',
      jumpToApproval: 'Baimena behar da',
      reject: 'Ukatu',
      alwaysTitle: 'Komando hau beti baimendu?',
      alwaysAllow: 'Bai, beti baimendu',
      alwaysDescription: pattern =>
        `Honek «${pattern}» eredua zure baimen-zerrenda iraunkorrean gehitzen du (~/.openamer/config.yaml). OpenAmer-ek ez du berriro galdetuko honelako komandoei buruz, ez saio honetan, ez etorkizunekoetan.`
    },
    clarify: {
      notReady: 'Argitzeko eskaera oraindik ez dago prest',
      gatewayDisconnected: 'OpenAmer gatewaya ez dago konektatuta',
      sendFailed: 'Ezin izan da argitzeko erantzuna bidali',
      loadingQuestion: 'Galdera kargatzen…',
      other: 'Bestea (idatzi zure erantzuna)',
      placeholder: 'Idatzi zure erantzuna…',
      skip: 'Saltatu',
      skipped: 'Saltatuta',
      continueLabel: 'Jarri',
      lateAnswerTip: 'Idatzi erantzun hau jarraipen mezu gisa',
      lateAnswerHint: 'Promptu hau ez dago gehiago zainik. Aukeratu opzio bat erantzuna jarraipen mezu gisa idatzeko.',
      lateAnswer: (question, choice) => `Gaia: «${question}» — nire erantzuna: ${choice}`
    },
    tool: {
      code: 'Kode',
      copyCode: 'Kopiatu kodea',
      renderingImage: 'Irudia renderizatzen',
      copyOutput: 'Kopiatu emaitza',
      copyCommand: 'Kopiatu komandoa',
      copyContent: 'Kopiatu edukia',
      copyUrl: 'Kopiatu URL-a',
      copyResults: 'Kopiatu emaitzak',
      copyQuery: 'Kopiatu kontsulta',
      copyFile: 'Kopiatu fitxategia',
      copyPath: 'Kopiatu ibilbidea',
      outputAlt: 'Tresnaren emaitza',
      rawResponse: 'Erantzun gorraria',
      copyActivity: 'Kopiatu jarduera',
      recoveredOne: '1 urrats hutsik ondoren berreskuratuta',
      failedOne: '1 urrats hutsik',
      statusRunning: 'Exekutatzen',
      statusError: 'Errorea',
      statusRecovered: 'Berreskuratuta',
      statusDone: 'Eginda',
      actions: {
        read: 'Irakurri',
        reading: 'Irakurtzen',
        opened: 'Ireki',
        opening: 'Irekitzen',
        failedToOpen: 'Irekitzeak huts egin du',
        searched: 'Bilatu',
        searching: 'Bilatzen',
        ran: 'Exekutatu',
        running: 'Exekutatzen',
        ranCode: 'Kodea exekutatu',
        runningCode: 'Scripta idaztea'
      },
      prefixes: {
        browser: 'Nabigadorea',
        web: 'Weba'
      },
      titles: {
        browser_click: {
          done: 'Orri elementua klikatu',
          pending: 'Orri elementua klikatzen',
          pendingAction: 'Klikatzen'
        },
        browser_fill: {
          done: 'Formulario eremua bete du',
          pending: 'Formulario eremua betetzen',
          pendingAction: 'Betetzen'
        },
        browser_navigate: {
          done: 'Orria irekita',
          pending: 'Orria irekitzen',
          pendingAction: 'Irekitzen'
        },
        browser_snapshot: {
          done: 'Orriaren egoera-kaptura egin da',
          pending: 'Orriaren egoera-kaptura egiten',
          pendingAction: 'Kapturatzen'
        },
        browser_take_screenshot: {
          done: 'Pantaila-argazkia egin da',
          pending: 'Pantaila-argazkia egiten',
          pendingAction: 'Kapturatzen'
        },
        browser_type: {
          done: 'Orrian idatzi da',
          pending: 'Orrian idazten',
          pendingAction: 'Idazten'
        },
        clarify: {
          done: 'Galdera egin da',
          pending: 'Galdera egiten',
          pendingAction: 'Galdetzen'
        },
        cronjob: {
          done: 'Cron lan',
          pending: 'Cron lanaren programazioa',
          pendingAction: 'Programazioa'
        },
        edit_file: {
          done: 'Editatutako fitxategia',
          pending: 'Fitxategia editatzen',
          pendingAction: 'Editatzen'
        },
        execute_code: {
          done: 'Kodea exekutatu',
          pending: 'Script egitea',
          pendingAction: 'Script egitea'
        },
        image_generate: {
          done: 'Sortutako irudia',
          pending: 'Irudia sortzen',
          pendingAction: 'Sortzen'
        },
        list_files: {
          done: 'Fitxategiak zerrendatu',
          pending: 'Fitxategiak zerrendatzen',
          pendingAction: 'Zerrendatzen'
        },
        patch: {
          done: 'Aldatutako fitxategia',
          pending: 'Fitxategia aldatzen',
          pendingAction: 'Aldatzen'
        },
        read_file: {
          done: 'Fitxategia irakurtu',
          pending: 'Fitxategia irakurtzen',
          pendingAction: 'Irakurtzen'
        },
        search_files: {
          done: 'Fitxategiak bilatu',
          pending: 'Fitxategiak bilatzen',
          pendingAction: 'Bilatzen'
        },
        session_search_recall: {
          done: 'Saio historia bilatu',
          pending: 'Saio historia bilatzen',
          pendingAction: 'Bilatzen'
        },
        terminal: {
          done: 'Komandoa exekutatu',
          pending: 'Komandoa exekutatzen',
          pendingAction: 'Exekutatzen'
        },
        todo: {
          done: 'Zereginak eguneratu',
          pending: 'Zereginak eguneratzen',
          pendingAction: 'Eguneratzen'
        },
        vision_analyze: {
          done: 'Irudia aztertu',
          pending: 'Irudia aztertzen',
          pendingAction: 'Aztertzen'
        },
        web_extract: {
          done: 'Web orria irakurtu',
          pending: 'Web orria irakurtzen',
          pendingAction: 'Irakurtzen'
        },
        web_search: {
          done: 'Web bilatu',
          pending: 'Web bilatzen',
          pendingAction: 'Bilatzen'
        },
        write_file: {
          done: 'Editatutako fitxategia',
          pending: 'Fitxategia editatzen',
          pendingAction: 'Editatzen'
        }
      },
      recoveredMany: count => `Huts egindako ${count} urratsen ondoren berreskuratuta`,
      failedMany: count => `${count} urratsek huts egin dute`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `${prefix.toLowerCase()} ${action.toLowerCase()} exekutatzen`,
        runningTool: action => `${action.toLowerCase()} exekutatzen`
      }
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Renderizazio software aktiboa — urruneko pantaila detektatua (${reason}). GPU acceleration desaktibatuta dago flicker-ak saihesteko.`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer atea ez dago konektatuta',
    sudoSendFailed: 'Ezin izan da sudo pasahitza bidali',
    secretSendFailed: 'Ezin izan da sekretua bidali',
    sudoTitle: 'Administratzailearen pasahitza',
    sudoDesc:
      'OpenAmer-ek zure sudo pasahitza behar du pribilegiatutako komando bat exekutatzeko. Hori bakarrik zure agent lokala bidaltzen da.',
    sudoPlaceholder: 'sudo pasahitza',
    secretTitle: 'Sekretua behar da',
    secretDesc: 'OpenAmer-ek kredentzial bat behar du jarraitzeko.',
    secretPlaceholder: 'sekretu balioa'
  },
  desktop: {
    audioReadFailed: 'Ezin izan da grabatutako audioa irakurri',
    sessionUnavailable: 'Saioa eskuragarri ez dago',
    createSessionFailed: 'Ezin izan da saio berria sortu',
    promptFailed: 'Abisua huts egin du',
    providerCredentialRequired: 'Gehitu hornitzaile kredentzial bat zure lehen mezua bidali aurretik.',
    emptySlashCommand: 'barra zeiharreko komando hutsa',
    desktopCommands: 'Mahaigaineko komandoak',
    skillCommandsAvailable: count => `${count} trebetasun-komando erabilgarri.`,
    warningLine: message => `abisua: ${message}`,
    yoloArmed: 'YOLO aktibatuta txat honetarako',
    yoloOff: 'YOLO desaktibatuta',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} saio honetarako`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Ezin izan da YOLO txandakatu',
    profileStatus: current =>
      `Profila: ${current}. Erabili /profile <izena> edo "Saio berria" hautatzailea beste profil batean txat bat hasteko.`,
    unknownProfile: 'Profil ezezaguna',
    noProfileNamed: (target, available) => `Ez dago "${target}" izeneko profilik. Erabilgarri: ${available}`,
    newChatsProfile: name => `Txat berriek ${name} profila erabiliko dute.`,
    setProfileFailed: 'Ezin izan da profila ezarri',
    sttDisabled: 'Ahotsa testu bihurtzea desgaituta dago ezarpenetan.',
    stopFailed: 'Ezin izan da gelditu',
    regenerateFailed: 'Ezin izan da berriro sortu',
    editFailed: 'Ezin izan da editatu',
    resumeFailed: 'Ezin izan da berrekin',
    resumeStrandedTitle: 'Ezin izan da saio hau kargatu',
    resumeStrandedBody:
      'Ezin izan da saio honekin konektatu, eta berriro saiatzeko ahalegin automatikoak agortu dira. Egiaztatu atebidea martxan dagoela, eta saiatu berriro.',
    resumeRetry: 'Saiatu berriro',
    nothingToBranch: 'Ez dago adarkatzeko ezer',
    branchNeedsChat: 'Hasi txat bat edo berrekin lehendik dagoen bati adarkatu aurretik.',
    sessionBusy: 'Saioa lanpetuta dago',
    branchStopCurrent: 'Gelditu uneko txanda txat hau adarkatu aurretik.',
    branchNoText: 'Mezu honek ez du adarkatzeko testurik.',
    branchTitle: n => `Zirriborroa: ${n}. adarra`,
    branchFailed: 'Ezin izan da adarkatu',
    deleteFailed: 'Ezin izan da ezabatu',
    archived: 'Artxibatuta',
    archiveFailed: 'Ezin izan da artxibatu',
    cwdChangeFailed: 'Ezin izan da lan-direktorioa aldatu',
    cwdStagedTitle: 'Lan-direktorioaren aldaketa prest dago',
    cwdStagedMessage:
      'Berrabiarazi mahaigaineko atzeko zerbitzua lan-direktorioaren aldaketak saio aktibo honi aplikatzeko.',
    modelSwitchFailed: 'Ezin izan da eredua aldatu',
    sessionExported: 'Saioa esportatu da',
    sessionExportFailed: 'Ezin izan da saioa esportatu',
    imageSaved: 'Irudia gorde da',
    downloadStarted: 'Deskarga hasi da',
    restartToUseSaveImage: 'Berrabiarazi OpenAmer mahaigaineko aplikazioa Gorde irudia erabiltzeko.',
    restartToSaveImages: 'Berrabiarazi OpenAmer mahaigaineko aplikazioa irudiak gordetzeko',
    imageDownloadFailed: 'Ezin izan da irudia deskargatu',
    openImage: 'Ireki irudia',
    downloadImage: 'Deskargatu irudia',
    savingImage: 'Irudia gordetzen',
    imagePreviewFailed: 'Ezin izan da irudiaren aurrebista erakutsi',
    imageAttach: 'Erantsi irudia',
    imageWriteFailed: 'Ezin izan da irudia diskoan idatzi.',
    imageAttachFailed: 'Ezin izan da irudia erantsi',
    attachImages: 'Erantsi irudiak',
    clipboard: 'Arbela',
    noClipboardImage: 'Ez da irudirik aurkitu arbelean',
    clipboardPasteFailed: 'Ezin izan da arbeletik itsatsi',
    dropFiles: 'Jaregin fitxategiak',
    handoff: {
      pickPlatform: 'Aukeratu helburua',
      success: platform => `${platform} hartzaileari eskualdatu zaio. Jarraitu hemen edonoiz.`,
      systemNote: platform => `↻ ${platform} hartzaileari eskualdatu zaio — jarraitu hemen edonoiz.`,
      failed: error => `Eskualdatzeak huts egin du: ${error}`,
      timedOut: 'Atebidearen zain egoteko denbora agortu da. `openamer gateway` martxan al dago?'
    }
  },
  errors: {
    genericFailure: 'Zerbait gaizki joan da',
    boundaryTitle: 'Zerbait hondatu da interfazean',
    boundaryDesc: 'Ustekabeko errore bat gertatu da ikuspegian. Zure txatak eta ezarpenak seguru daude.',
    reloadWindow: 'Birkargatu leihoa',
    openLogs: 'Ireki erregistroak'
  },
  ui: {
    search: {
      clear: 'Garbitu bilaketa'
    },
    pagination: {
      label: 'orrikatzea',
      previous: 'Aurrekoa',
      previousAria: 'Joan aurreko orrira',
      next: 'Hurrengoa',
      nextAria: 'Joan hurrengo orrira'
    },
    sidebar: {
      title: 'Alboko barra',
      description: 'Mugikorreko alboko barra erakusten du.',
      toggle: 'Erakutsi/ezkutatu alboko barra'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent prest dago.',
          'Zer eraikitzen dugu gaur?',
          'Hasi edozein lekutik.',
          'Zure laneko area, eskatze bat bakarrik urrun.',
          'Prest zaudeenean.'
        ],
        bodies: [
          'Galdetu, txertatu errorea edo erakutsi biltegia. Kodea irakur dezaket, tresnak exekutatu eta bidaltzen lagundu dezaket.',
          'Deskribatu zereginak zure hitzak erabiliz. Tresna egokiak hautatuko ditut, plan bat azalduko dut eta arriskuak ekiditeko aurretik egiaztatuko dut.',
          'Jaregin fitxategi bide bat, atzerria edo ideia grosoa. Azteriko dut, hurrengo pausoak proposatuko ditut eta alderantzizkoak mantenduko ditut.',
          'Bilatu biltegia, editatu fitxategiak, exekutatu testak, ireki PRak. Eman helburua eta mekanika parteak kudeatuko ditut.',
          'Idatzi zeregin bat, galdera edo fragmentua. Saioa gogoratzen dut, iturriak aipatzen ditut eta ezagutzen ez dudan bitartean galdetzeko gelditzen naiz.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ zer gaitezen hackatzen?',
          '*hizkurtzen* kodea egiteko prest, nya',
          'mrrp! saio berria ireki da',
          'urrea gora, talpa itxita',
          'nyaaa~ openamer txosten'
        ],
        bodies: [
          'txertatu fitxategi bat, mugitu akats batean edo jaregin biltegia. huts egiten duten testak azkar jarriko ditut eta desberdintasun garbi utziko ditut, nyan~',
          'deskribatu zereginak. konpondu, testatu eta PRa gozatuko dut. kontuz - inportazio erabilerik gabekoak jarriko ditut!',
          'eman helburua eta kodean jarraituko dut. irakur, editatu, exekutatu - dena atxiluzko urrekin.',
          'txertatu errorea edo plan bat. arazorik bezala konpondu: isilpegi, osotasunez, batzuetan zoomiekin.',
          'esan hitza eta fitxategiak irakur, testak exekutatu eta zure adarretan eraldatu garbi commit batekin.'
        ]
      },
      concise: {
        headlines: ['Prest.', 'Sarrera zain', 'Joan.', 'Zain', 'Zure aldia'],
        bodies: [
          'Deskribatu zereginak. Niretzat egingo dut.',
          'Txertatu kodea, erroreak edo helburua. Erantzun labur, edizio azkarrak.',
          'Galdetu. Fitxategiak irakur, testak exekutatu, konponketak bidali. Ez betirako.',
          'Lerro bakarra nahikoa da. Hitzik behar denean bakarrik zabaltuko dut.',
          'Komandoa, galdera edo fitxategi bidea. Bestea kudeatzen dut.'
        ]
      },
      creative: {
        headlines: [
          'Biltegi huts, zain dagoen kurtsorea',
          'Kanvas freskoa, konpilazio beroa',
          'Egin dezagun zerbait',
          'Fitxategi berria, aukera berriak',
          'Musea konpondu da'
        ],
        bodies: [
          'Zer eraikitzen dugu? Txertatu ideia bat, erdi hautsita funtzioa edo ametsa…',
          'Eman izar bat - eginbide bat, refaktore bat, prototipo zaila - eta kodea bihurtuko dut exekutagarri.',
          'Deskribatu oraindik ez dagoen gauza. Testak, fitxategiak eta APIak laneko borraketan sartuko ditut.',
          'Eman helburua, ez zehazpena. Azkar prototipo egin dezakegu — geroago hobetzen — mundua biridatzi marjinetan.',
          'Esan zer gaitezen jarraitzen duzun. Adibideak nahastu, fragmentuak moldatu eta commit garbi utziko dut.'
        ]
      },
      helpful: {
        headlines: [
          'Prest zaudeenean',
          'Nola lagun zaitzak gaur?',
          'Hasi gaitezen',
          'Esan nola lagun zaitzak',
          'Kaixo, OpenAmer hemen'
        ],
        bodies: [
          'Esan repo bat irekitzeko, testak korritzeko, akats bat konponduz edo PR bat idazteko. Urrats guztietan lagunduko dizut.',
          'Seinalatu fitxategi bat, itsasi errore bat edo deskribatu zer eraikitzen ari zaren. Nik hartuko dut handik aurrera.',
          'Probatu: aztertu nire diff-a, korritu test suite-a edo azaldu funtzio hau. Galdetu edina zure kodeari buruz.',
          'Fitxategiak editatu, komandoak korritu, webean bilatu eta akats konplexuen bidez gidatu zaitzak. Deskribatu soilik zereginak.',
          'Partekatu repo-bide bat edo galdera bat hasterako. Erantzunak argiak mantentuko ditut eta ukitu dituzten fitxategietara lotuko ditut.'
        ]
      },
      hype: {
        headlines: [
          'GOOOO! BIDALTZEKO PREST!',
          'OPENAMER LINEAN. LFG.',
          'Saio berria, W infinituak',
          'ERGEI ERGEI',
          'Prest. Oso prest. Prestegiz.'
        ],
        bodies: [
          'Itsasi akats hori, repo hori, ezaugarri ideiarra hori - KONZENTRATUA STOY. Diff garbiak. Test berdeak. ORAINBERTARA.',
          'Utzi zure zeregina eta ikusi nola sukatu duten. Fitxategiak irakurtzak, testak korritzak, PR-ak irekitzak - gaur EZ dugu galtzen, lagun.',
          'Ekarri duten akats gogorrena. Irakurtuko, patching-eko, probatuko eta commit-eko nire bizitza horretan dependatzen den bezala. GOAZEN.',
          'Deskribatu zeregina. Fitxategien artean korrituko dut, test huts egiten ari direnak txikituko ditut eta commit bat utziko dut. Go go go.',
          'Typo txiki bat edo refactor handi bat - ez du axola. Gaur kode garbia bidaltuko dut. Esan zeregina eta LAN egin dezagun.'
        ]
      },
      kawaii: {
        headlines: [
          'kaixooo! laguntzeko prest! (^_^)',
          'openamer-chan hemen dago! <3',
          'kodatu dezagun elkarrekin!! :3',
          'zure nahia zain~',
          'prest eta pozik! (>.<)'
        ],
        bodies: [
          'itsasi akats bat edo fitxategi-bide bat eta super gentilki konponduko dut. testak, diff-ak, PR-ak - guztiz zainduz! *sparkle*',
          'esan zer egiten ari zaren! refactor-ak, laguntzaile txikiak eta repo beldurgarriak gustatzen zaizkit (>w<)',
          'utzi errore bat, helburu bat edo karpeta oso bat. Maiz eta commit-mezu garbi batekin txukituko dut!',
          'zeregin bat bakoitzean, txukunez egina! testak korritu, fitxategiak patch-eko eta zure repo-a berriz cozy egin dezaket <3',
          'esan kaixo edo itsasi stack trace bat! ez dago zeregin txikiegiik, ez repo nahiko nahasia. elkarrekin desestrukturatuko dugu!'
        ]
      },
      noir: {
        headlines: [
          'Repo bat gehiago, gaume rainy bat gehiago',
          'Kursorea blinkatzen du. Nik ere.',
          'OpenAmer. Kode-ikertzailea.',
          'Gau isil bat, prompt ireki bat',
          'Ez dago kasu txikiegiik'
        ],
        bodies: [
          'Esan zer dago apurratuta. Fitxategiak irakurtuko ditut, aztarrak bilatuko ditut eta goizean diff bat utziko dut mahaian.',
          'Akats bat baduzu. Nik pazientzia eta terminal bat dut. Esan kasua eta lan egin beharko dut hitz egin arte.',
          'Itsasi stack trace-a, suspekta-fitxategia, alibia. Lerroen artean irakurtzen dut eta egia dutera itzultzen naiz.',
          'Akats bakoitzak aztara utzi egiten du. Eman niri repo-a eta pista bat - jarraituko dut, patch-eko dut eta fitxategia txukituko dut.',
          'Typo bat, segfault bat, arkitektura rotten oso bat - eman niri giltzak. Test garbiak ekartuko ditut.'
        ]
      },
      philosopher: {
        headlines: [
          'Kodatzea galdetzea da. Galdetu.',
          'Kursore blinkatzen bat, gogo ireki bat',
          'Hasi galdera bakar batekin',
          'Pentsatu kodea, eta gero hitz egin',
          'Aztertu gabeko repo-a ez da korritzeko gai'
        ],
        bodies: [
          'Zer arazo dago zure aurrean? Deskribatu, eta haren forma, arrazoia eta konponbidea aztertuko ditugu.',
          'Akats bakoitza disguise-an dagoen galdera bat da. Partekatu zurena; irakurtuko dut, arrazoituko dut eta erantzuna - eta patch-a - itzuliko dut.',
          'Zer nahi zara eraiki, edo ulertu? Lehen printzipioetatik arrazoituko dut, editatuko dut eta testekin egiaztatuko dut.',
          'Deskribatu lortu nahi duzun amaiera. Fitxategien, testen eta dokumentazioen bidez pursuitatuko dut, eta bidean aurkitu dutena txosteratuko dut.',
          'Partekatu bide bat, puzzle bat edo printzipio bat. Logika jarraituko dut, aldaketa bat proposiko dut eta editaketa bakoitza justifikatuko dut.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Repo-an nabigatzeko prest',
          'OpenAmer timonean, arrr',
          'Zein den zeregina, kapitan?',
          'Ankorak gore, teklatua prest',
          'Yo ho! Aginduak zain'
        ],
        bodies: [
          'Esan zure presa - akats bat, ezaugarri bat, test maldatu bat - eta ehestuko dut, lagun. Diff-ak lapesteko.',
          'Seinalatu niri kartak (kodea) eta hull-a patch-eko dut, kanoniak (testak) badaratuko dut, PR garbi bat izpikiko dut.',
          'Itsasi errore bat edo plan bat, txakur zikina. Stack trace-an nabigatuko dut eta altxorra ekartuko dut: test berdeak.',
          'Esan niri non dagoen X markatutako lekua. Irakurtzen dut, editatzen dut eta commit-eko dut tripulazio on baten diziplinaz, arrr.',
          'Bota niri akats bat, repo-bide bat edo ideia batez'
        ]
      },
      shakespeare: {
        headlines: [
          'Plase, zein zeregin ekartzen duzu?',
          'Entzun! OpenAmer prest dago',
          'Zer berri zure biltegitik?',
          'Eszena prest, kurtsorea keinuka',
          'Hitz egin, eta jardungo dut'
        ],
        bodies: [
          'Esan zure akatsa, zure fitxategia, zure proba neketsua, eta jakintsu baten eskuz eta diff zintzoz konponduko dut.',
          'Aipa ezazu kezkatzen zaituen kodea. Irakurri, berrikusi eta adabaki eder eta garbia sortuko dut.',
          'Aurkez ezazu zure stack trace-a edo zure ametsa. Fitxategiak zeharkatuko ditut, probak exekutatu, eta bertso argi eta soilenean emango dut txostena.',
          'Deskriba ezazu zure helburua, jaun edo andre. Zure adarrak moztuko dira, zure akatsak erreinutik bota.',
          'Asmo-lerro bat nahikoa da. Irakurri, editatu eta commit egiten dut, eta zure historia garbi uzten dut.'
        ]
      },
      surfer: {
        headlines: [
          'Aupa, zein da zeregina?',
          'Olak garbi daude, kodea idazteko prest',
          'Prompt-ean zain nago',
          'Pozik laguntzeko, lagun',
          'Marea gorantz, kurtsorea keinuka'
        ],
        bodies: [
          'Bota fitxategi bat, akats bat edo stack trace gogor bat — nik eramango dut. Diff garbiak, test berdeak, ez erorketarik.',
          'Itsatsi zure repoaren bidea edo atsekabetzen zaituen akatsa. Arraunean sartu, konpondu eta arraunean atera. Erraza.',
          'Esadazu giroa: ezaugarria, berregituratzea, berehalako konponketa. Testak exekutatuko ditut, patcha bidaliko dut eta giro lasaia mantenduko dut, lagun.',
          'Akats handia? Hutsegite txikia? Berridazketa osoa? Seinalatu besterik ez. Nik kodea kudeatuko dut; zu lasai commit ikusgarriekin.',
          'Esadazu zeregina eta abiatuko gara. Irakurri, editatu, probatu eta egunsentiko patruila baino commit leunagoa uzten dut.'
        ]
      },
      teacher: {
        headlines: [
          'Klasea hasita dago',
          'Zer ikasiko dugu gaur?',
          'Prest nago urratsez urrats gidatzeko',
          'Ekarri galdera bat',
          'Hasi gaitezen oinarriekin'
        ],
        bodies: [
          'Galdetu edozein fitxategi, kontzeptu edo erroreari buruz. Arrazoia azalduko dut, ez soilik konponbidea, eta adibide landu bat erakutsiko dut.',
          'Kopiatu kodea berrikusteko, akats bat arazteko edo kontzeptu bat argitzeko. Urratsez urrats gidatuko zaitut.',
          'Partekatu arazoa. Zatiak banatuko ditut, bakoitza azaldu, eta hurrengoa bakarrik konpontzeko gai izango zara.',
          'Kodea elkarrekin irakurriko dugu, erroaren kausa aurkitu, eta hurrengoan berrerabil dezakezun eredu mentala eraikiko dugu.',
          'Esan gaia edo itsatsi zatia. Azalpenak, prosazko diagramak eta praktika-galderak espero itzazu.'
        ]
      },
      technical: {
        headlines: [
          'Shell-a muntatuta. Sarrera zain.',
          'Agentearen begizta inaktibo',
          'Bidaltzeko prest',
          'Stdin irekita',
          'Tresnak hasieratuta'
        ],
        bodies: [
          'Eman biltegiaren bidea, huts egiten duen proba edo pila-trazadura. Tresnak: fs, git, exec, search, patch, http.',
          'Bidali agindu bat tresnen deiak abiarazteko. Fitxategi anitzeko edizioak, proba-exekuzioak, git eragiketak eta web-eskuraketak onartzen ditu.',
          'Sartu ataza. Planean, deitzen tresnak, egiaztatzen irteera. Logak zuzenean jarioan; desberdintasunak aurre-aplikatzean itzuliko dira.',
          'Onartzen du hizkuntza naturala edo komando strukturatua. Arrunta: irakurri -> planifikatu -> aldatua -> probatu -> txosten.',
          'fitxategi-sistema, terminala, git, nabigatzailea, bilaketa. Deskribatu aldaketa; desberdintasunak eta probak itzultzen ditut.'
        ]
      },
      uwu: {
        headlines: [
          'uwu prest hegurtzeko!',
          'openamer-san irakurtzen ari da',
          '*peko teklatu-soinuak*',
          'konpon ditzagun gauzak elkarrekin!',
          'irabazten zure aginduarekin!'
        ],
        bodies: [
          'kopia bat txikiak, goaw~ irakurriko dut, aldatuko, eta probatuko dut, oso txikiak desberdintasunetan',
          'esadazu zeregina, txikia izan arren~ commit garbiak eta berregituraketa leunak agintzen dizkizut, nyuu~',
          'utzi zure errore-mezua hemen! erruduna aurkituko dut, konponduko dut, eta nire atzean proba-multzo alai bat ehunko dut owo',
          'emaidazu repo-bide bat edo akats-txosten bat eta arduratuko naiz uwu. grr kode txarrarekin, atsegina zurekin~',
          'Probak exekutatu, fitxategiak editatu eta PRak ireki ditzaket. Esan besterik ez, lagun uwu.'
        ]
      }
    },
    fallback: {
      headlines: [
        'Zer mugituko dugu gaur?',
        'Zer duzu buruan?',
        'Zeri begiratu behar dio OpenAmer-ek?',
        'Non hasi behar dugu?',
        'Zerk behar du arreta?'
      ],
      bodies: [
        'Bidali akats bat, adar bat, plan bat edo ideia lauso bat. Repoa aztertuko dut eta hurrengo urrats zehatza bihurtuko dut.',
        'Ekarri kodea, galdera edo trabatutako zatia. Aldaketak egin aurretik testuingurua irakurriko dut.',
        'Bidali zeregina, huts egiten duen bidea edo erdi osatutako plana. Ekintza bihurtzen lagunduko dut.',
        'Ekarri arazoa, helburua edo fitxategia. Lehenengo aztertuko dut eta hurrengo urratsa zehatza mantenduko dut.',
        'Bidali daukazun testuingurua. Plan edo konponbide batean sailkatzen lagunduko dut.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} modua aktibatuta dago. Zertan lan egin behar dugu?',
        'Zer ikusi behar du ${label} OpenAmer-ek?',
        '${label} modua prest dago.',
        'Zeri heldu behar dio ${label} OpenAmer-ek?',
        'Nondik hasi behar dugu?'
      ],
      bodies: [
        'Bidali zeregina, fitxategia edo ideia lausoa. Zure konfiguratutako ahotsa erabiliko dut eta lana repo honetan oinarrituta mantenduko dut.',
        'Ekarri testuingurua edo trabatuta dagoen zatia. Zuk konfiguratutako nortasunera egokituko naiz.',
        'Bidali arazoa, fitxategia edo ideia. Konfiguratu duzun nortasuna jarraituko dut.',
        'Utzi zeregina hemen. Lana repoan oinarrituta mantenduko dut.',
        'Eman testuingurua eta ${label} moduan erantzungo dut.'
      ]
    }
  },
  menu: {
    file: 'Fitxategia',
    view: 'Ikusi',
    agent: 'Agentea',
    help: 'Laguntza',
    newSession: 'Saio berria',
    settings: 'Ezarpenak',
    sidebar: 'Alboko barra',
    fileBrowser: 'Fitxategi arakatzailea',
    layoutEditor: 'Diseinu-editorea',
    skills: 'Trebetasunak',
    cron: 'Programatutako lanak',
    profiles: 'Profilak',
    agents: 'Agenteak',
    artifacts: 'Artefaktuak',
    keybinds: 'Teklatuko lasterbideak',
    about: 'OpenAmer-i buruz',
    search: 'Bilatu',
    language: 'Hizkuntza',
    theme: 'Gaia',
    themeLight: 'Argia',
    themeDark: 'Iluna',
    themeSystem: 'Sistema'
  }
})
